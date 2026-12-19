var Kr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yd=0,Fl=1,Zd=2,Bc=1,Jd=2,Qi=3,br=0,li=1,Et=2,gr=0,Aa=1,Bl=2,Hl=3,kl=4,Kd=5,Nr=100,Qd=101,$d=102,Gl=103,Vl=104,ep=200,tp=201,ip=202,rp=203,Vo=204,Wo=205,ap=206,np=207,sp=208,op=209,lp=210,hp=211,cp=212,up=213,dp=214,pp=0,fp=1,mp=2,hs=3,gp=4,vp=5,_p=6,xp=7,Hc=0,yp=1,Mp=2,vr=0,Sp=1,bp=2,Tp=3,Ep=4,wp=5,Ap=6,kc=300,Ca=301,Pa=302,Xo=303,jo=304,Ms=306,Gi=1e3,Li=1001,qo=1002,oi=1003,Wl=1004,Xs=1005,Mi=1006,Rp=1007,on=1008,_r=1009,Cp=1010,Pp=1011,hl=1012,Gc=1013,fr=1014,mr=1015,ln=1016,Vc=1017,Wc=1018,Br=1020,Lp=1021,Ii=1023,Ip=1024,Up=1025,Hr=1026,La=1027,Dp=1028,Xc=1029,Np=1030,jc=1031,qc=1033,js=33776,qs=33777,Ys=33778,Zs=33779,Xl=35840,jl=35841,ql=35842,Yl=35843,Yc=36196,Zl=37492,Jl=37496,Kl=37808,Ql=37809,$l=37810,eh=37811,th=37812,ih=37813,rh=37814,ah=37815,nh=37816,sh=37817,oh=37818,lh=37819,hh=37820,ch=37821,Js=36492,uh=36494,dh=36495,Op=36283,ph=36284,fh=36285,mh=36286,cs=2300,us=2301,Ks=2302,gh=2400,vh=2401,_h=2402,Zc=3e3,kr=3001,zp=3200,Fp=3201,Jc=0,Bp=1,Si="",vt="srgb",ir="srgb-linear",cl="display-p3",Ss="display-p3-linear",ds="linear",Lt="srgb",ps="rec709",fs="p3",$r=7680,xh=519,Hp=512,kp=513,Gp=514,Kc=515,Vp=516,Wp=517,Xp=518,jp=519,Yo=35044,qp=35048,yh="300 es",Zo=1035,tr=2e3,ms=2001,Xr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mh=1234567,en=Math.PI/180,hn=180/Math.PI;function ki(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ii[e&255]+ii[e>>8&255]+ii[e>>16&255]+ii[e>>24&255]+"-"+ii[t&255]+ii[t>>8&255]+"-"+ii[t>>16&15|64]+ii[t>>24&255]+"-"+ii[i&63|128]+ii[i>>8&255]+"-"+ii[i>>16&255]+ii[i>>24&255]+ii[r&255]+ii[r>>8&255]+ii[r>>16&255]+ii[r>>24&255]).toLowerCase()}function Gt(e,t,i){return Math.max(t,Math.min(i,e))}function ul(e,t){return(e%t+t)%t}function Yp(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function Zp(e,t,i){return e!==t?(i-e)/(t-e):0}function tn(e,t,i){return(1-i)*e+i*t}function Jp(e,t,i,r){return tn(e,t,1-Math.exp(-i*r))}function Kp(e,t=1){return t-Math.abs(ul(e,t*2)-t)}function Qp(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function $p(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function ef(e,t){return e+Math.floor(Math.random()*(t-e+1))}function tf(e,t){return e+Math.random()*(t-e)}function rf(e){return e*(.5-Math.random())}function af(e){e!==void 0&&(Mh=e);let t=Mh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nf(e){return e*en}function sf(e){return e*hn}function Jo(e){return(e&e-1)===0&&e!==0}function of(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function gs(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function lf(e,t,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),h=n((t+r)/2),c=s((t+r)/2),u=n((t-r)/2),d=s((t-r)/2),p=n((r-t)/2),g=s((r-t)/2);switch(a){case"XYX":e.set(o*c,l*u,l*d,o*h);break;case"YZY":e.set(l*d,o*c,l*u,o*h);break;case"ZXZ":e.set(l*u,l*d,o*c,o*h);break;case"XZX":e.set(o*c,l*g,l*p,o*h);break;case"YXY":e.set(l*p,o*c,l*g,o*h);break;case"ZYZ":e.set(l*g,l*p,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Bi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function At(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Tt={DEG2RAD:en,RAD2DEG:hn,generateUUID:ki,clamp:Gt,euclideanModulo:ul,mapLinear:Yp,inverseLerp:Zp,lerp:tn,damp:Jp,pingpong:Kp,smoothstep:Qp,smootherstep:$p,randInt:ef,randFloat:tf,randFloatSpread:rf,seededRandom:af,degToRad:nf,radToDeg:sf,isPowerOfTwo:Jo,ceilPowerOfTwo:of,floorPowerOfTwo:gs,setQuaternionFromProperEuler:lf,normalize:At,denormalize:Bi},xe=class Qc{constructor(t=0,i=0){Qc.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Gt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class $c{constructor(t,i,r,a,n,s,o,l,h){$c.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h)}set(t,i,r,a,n,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],c=r[4],u=r[7],d=r[2],p=r[5],g=r[8],v=a[0],m=a[3],f=a[6],y=a[1],x=a[4],M=a[7],C=a[2],E=a[5],U=a[8];return n[0]=s*v+o*y+l*C,n[3]=s*m+o*x+l*E,n[6]=s*f+o*M+l*U,n[1]=h*v+c*y+u*C,n[4]=h*m+c*x+u*E,n[7]=h*f+c*M+u*U,n[2]=d*v+p*y+g*C,n[5]=d*m+p*x+g*E,n[8]=d*f+p*M+g*U,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return i*s*c-i*o*h-r*n*c+r*o*l+a*n*h-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*s-o*h,d=o*l-c*n,p=h*n-s*l,g=i*u+r*d+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(a*h-c*r)*v,t[2]=(o*r-a*s)*v,t[3]=d*v,t[4]=(c*i-a*l)*v,t[5]=(a*n-o*i)*v,t[6]=p*v,t[7]=(r*l-h*i)*v,t[8]=(s*i-r*n)*v,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(Qs.makeScale(t,i)),this}rotate(t){return this.premultiply(Qs.makeRotation(-t)),this}translate(t,i){return this.premultiply(Qs.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qs=new mt;function eu(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function vs(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function hf(){let e=vs("canvas");return e.style.display="block",e}var Sh={};function rn(e){e in Sh||(Sh[e]=!0,console.warn(e))}var bh=new mt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Th=new mt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),En={[ir]:{transfer:ds,primaries:ps,toReference:e=>e,fromReference:e=>e},[vt]:{transfer:Lt,primaries:ps,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[Ss]:{transfer:ds,primaries:fs,toReference:e=>e.applyMatrix3(Th),fromReference:e=>e.applyMatrix3(bh)},[cl]:{transfer:Lt,primaries:fs,toReference:e=>e.convertSRGBToLinear().applyMatrix3(Th),fromReference:e=>e.applyMatrix3(bh).convertLinearToSRGB()}},cf=new Set([ir,Ss]),Rt={enabled:!0,_workingColorSpace:ir,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!cf.has(e))throw new Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,i){if(this.enabled===!1||t===i||!t||!i)return e;let r=En[t].toReference,a=En[i].fromReference;return a(r(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return En[e].primaries},getTransfer:function(e){return e===Si?ds:En[e].transfer}};function Ra(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function $s(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var ea,tu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ea===void 0&&(ea=vs("canvas")),ea.width=e.width,ea.height=e.height;let i=ea.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ea}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Ra(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ra(t[i]/255)*255):t[i]=Ra(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},uf=0,iu=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=ki(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(eo(r[n].image)):a.push(eo(r[n]))}else a=eo(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function eo(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?tu.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var df=0,gi=class as extends Xr{constructor(t=as.DEFAULT_IMAGE,i=as.DEFAULT_MAPPING,r=Li,a=Li,n=Mi,s=on,o=Ii,l=_r,h=as.DEFAULT_ANISOTROPY,c=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=ki(),this.name="",this.source=new iu(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(rn("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===kr?vt:Si),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gi:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gi:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return rn("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===vt?kr:Zc}set encoding(t){rn("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===kr?vt:Si}};gi.DEFAULT_IMAGE=null;gi.DEFAULT_MAPPING=kc;gi.DEFAULT_ANISOTROPY=1;var ai=class ru{constructor(t=0,i=0,r=0,a=1){ru.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],u=s[5],d=s[9],p=s[2],g=s[6],v=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-p)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+p)<.1&&Math.abs(d+g)<.1&&Math.abs(o+u+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let f=(o+1)/2,y=(u+1)/2,x=(v+1)/2,M=(l+c)/4,C=(h+p)/4,E=(d+g)/4;return f>y&&f>x?f<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(f),a=M/r,n=C/r):y>x?y<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(y),r=M/a,n=E/a):x<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(x),r=C/n,a=E/n),this.set(r,a,n,i),this}let m=Math.sqrt((g-d)*(g-d)+(h-p)*(h-p)+(c-l)*(c-l));return Math.abs(m)<.001&&(m=1),this.x=(g-d)/m,this.y=(h-p)/m,this.z=(c-l)/m,this.w=Math.acos((o+u+v-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pf=class extends Xr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ai(0,0,e,t),this.scissorTest=!1,this.viewport=new ai(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(rn("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===kr?vt:Si),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new gi(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new iu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gr=class extends pf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},au=class extends gi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=oi,this.minFilter=oi,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ff=class extends gi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=oi,this.minFilter=oi,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],u=a[n+0],d=a[n+1],p=a[n+2],g=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(s===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=g;return}if(c!==g||o!==u||l!==d||h!==p){let v=1-s,m=o*u+l*d+h*p+c*g,f=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let M=Math.sqrt(y),C=Math.atan2(M,m*f);v=Math.sin(v*C)/M,s=Math.sin(s*C)/M}let x=s*f;if(o=o*v+u*x,l=l*v+d*x,h=h*v+p*x,c=c*v+g*x,v===1-s){let M=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=M,l*=M,h*=M,c*=M}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],u=a[n+1],d=a[n+2],p=a[n+3];return e[t]=s*p+h*c+o*d-l*u,e[t+1]=o*p+h*u+l*c-s*d,e[t+2]=l*p+h*d+s*u-o*c,e[t+3]=h*p-s*c-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),u=o(i/2),d=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=u*h*c+l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c-u*d*p;break;case"YXZ":this._x=u*h*c+l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c+u*d*p;break;case"ZXY":this._x=u*h*c-l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c-u*d*p;break;case"ZYX":this._x=u*h*c-l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c+u*d*p;break;case"YZX":this._x=u*h*c+l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c-u*d*p;break;case"XZY":this._x=u*h*c-l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],u=i+s+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>s&&i>c){let d=2*Math.sqrt(1+i-s-c);this._w=(h-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>c){let d=2*Math.sqrt(1+s-i-c);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+c-i-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,n=this._w,s=n*e._w+i*e._x+r*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=i,this._y=r,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-t;return this._w=d*n+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,s),c=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=n*c+this._w*u,this._x=i*c+this._x*u,this._y=r*c+this._y*u,this._z=a*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(a),i*Math.cos(a),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class nu{constructor(t=0,i=0,r=0){nu.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Eh.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Eh.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*r),c=2*(o*i-n*a),u=2*(n*r-s*i);return this.x=i+l*h+s*u-o*c,this.y=r+l*c+o*h-n*u,this.z=a+l*u+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return to.copy(this).projectOnVector(t),this.sub(to)}reflect(t){return this.sub(to.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Gt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,i=Math.random()*Math.PI*2,r=Math.sqrt(1-t**2);return this.x=r*Math.cos(i),this.y=r*Math.sin(i),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},to=new R,Eh=new bi,mn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Ai):Ai.fromBufferAttribute(a,n),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wn.copy(i.boundingBox)),wn.applyMatrix4(e.matrixWorld),this.union(wn)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ka),An.subVectors(this.max,ka),ta.subVectors(e.a,ka),ia.subVectors(e.b,ka),ra.subVectors(e.c,ka),or.subVectors(ia,ta),lr.subVectors(ra,ia),Cr.subVectors(ta,ra);let t=[0,-or.z,or.y,0,-lr.z,lr.y,0,-Cr.z,Cr.y,or.z,0,-or.x,lr.z,0,-lr.x,Cr.z,0,-Cr.x,-or.y,or.x,0,-lr.y,lr.x,0,-Cr.y,Cr.x,0];return!io(t,ta,ia,ra,An)||(t=[1,0,0,0,1,0,0,0,1],!io(t,ta,ia,ra,An))?!1:(Rn.crossVectors(or,lr),t=[Rn.x,Rn.y,Rn.z],io(t,ta,ia,ra,An))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},qi=[new R,new R,new R,new R,new R,new R,new R,new R],Ai=new R,wn=new mn,ta=new R,ia=new R,ra=new R,or=new R,lr=new R,Cr=new R,ka=new R,An=new R,Rn=new R,Pr=new R;function io(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Pr.fromArray(e,n);let o=a.x*Math.abs(Pr.x)+a.y*Math.abs(Pr.y)+a.z*Math.abs(Pr.z),l=t.dot(Pr),h=i.dot(Pr),c=r.dot(Pr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var mf=new mn,Ga=new R,ro=new R,dl=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):mf.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ga.subVectors(e,this.center);let t=Ga.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ga,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ga.copy(e.center).add(ro)),this.expandByPoint(Ga.copy(e.center).sub(ro))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yi=new R,ao=new R,Cn=new R,hr=new R,no=new R,Pn=new R,so=new R,su=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ao.copy(e).add(t).multiplyScalar(.5),Cn.copy(t).sub(e).normalize(),hr.copy(this.origin).sub(ao);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Cn),s=hr.dot(this.direction),o=-hr.dot(Cn),l=hr.lengthSq(),h=Math.abs(1-n*n),c,u,d,p;if(h>0)if(c=n*o-s,u=n*s-o,p=a*h,c>=0)if(u>=-p)if(u<=p){let g=1/h;c*=g,u*=g,d=c*(c+n*u+2*s)+u*(n*c+u+2*o)+l}else u=a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u=-a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u<=-p?(c=Math.max(0,-(-n*a+s)),u=c>0?-a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l):u<=p?(c=0,u=Math.min(Math.max(-a,-o),a),d=u*(u+2*o)+l):(c=Math.max(0,-(n*a+s)),u=c>0?a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l);else u=n>0?-a:a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(ao).addScaledVector(Cn,u),d}intersectSphere(e,t){Yi.subVectors(e.center,this.origin);let i=Yi.dot(this.direction),r=Yi.dot(Yi)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,n=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,n=(e.min.y-u.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-u.z)*c,o=(e.max.z-u.z)*c):(s=(e.max.z-u.z)*c,o=(e.min.z-u.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,i,r,a){no.subVectors(t,e),Pn.subVectors(i,e),so.crossVectors(no,Pn);let n=this.direction.dot(so),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;hr.subVectors(this.origin,e);let o=s*this.direction.dot(Pn.crossVectors(hr,Pn));if(o<0)return null;let l=s*this.direction.dot(no.cross(hr));if(l<0||o+l>n)return null;let h=-s*hr.dot(so);return h<0?null:this.at(h/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class Ko{constructor(t,i,r,a,n,s,o,l,h,c,u,d,p,g,v,m){Ko.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,u,d,p,g,v,m)}set(t,i,r,a,n,s,o,l,h,c,u,d,p,g,v,m){let f=this.elements;return f[0]=t,f[4]=i,f[8]=r,f[12]=a,f[1]=n,f[5]=s,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ko().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,a=1/aa.setFromMatrixColumn(t,0).length(),n=1/aa.setFromMatrixColumn(t,1).length(),s=1/aa.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let d=s*c,p=s*u,g=o*c,v=o*u;i[0]=l*c,i[4]=-l*u,i[8]=h,i[1]=p+g*h,i[5]=d-v*h,i[9]=-o*l,i[2]=v-d*h,i[6]=g+p*h,i[10]=s*l}else if(t.order==="YXZ"){let d=l*c,p=l*u,g=h*c,v=h*u;i[0]=d+v*o,i[4]=g*o-p,i[8]=s*h,i[1]=s*u,i[5]=s*c,i[9]=-o,i[2]=p*o-g,i[6]=v+d*o,i[10]=s*l}else if(t.order==="ZXY"){let d=l*c,p=l*u,g=h*c,v=h*u;i[0]=d-v*o,i[4]=-s*u,i[8]=g+p*o,i[1]=p+g*o,i[5]=s*c,i[9]=v-d*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let d=s*c,p=s*u,g=o*c,v=o*u;i[0]=l*c,i[4]=g*h-p,i[8]=d*h+v,i[1]=l*u,i[5]=v*h+d,i[9]=p*h-g,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,p=s*h,g=o*l,v=o*h;i[0]=l*c,i[4]=v-d*u,i[8]=g*u+p,i[1]=u,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=p*u+g,i[10]=d-v*u}else if(t.order==="XZY"){let d=s*l,p=s*h,g=o*l,v=o*h;i[0]=l*c,i[4]=-u,i[8]=h*c,i[1]=d*u+v,i[5]=s*c,i[9]=p*u-g,i[2]=g*u-p,i[6]=o*c,i[10]=v*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gf,t,vf)}lookAt(t,i,r){let a=this.elements;return di.subVectors(t,i),di.lengthSq()===0&&(di.z=1),di.normalize(),cr.crossVectors(r,di),cr.lengthSq()===0&&(Math.abs(r.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),cr.crossVectors(r,di)),cr.normalize(),Ln.crossVectors(di,cr),a[0]=cr.x,a[4]=Ln.x,a[8]=di.x,a[1]=cr.y,a[5]=Ln.y,a[9]=di.y,a[2]=cr.z,a[6]=Ln.z,a[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],u=r[5],d=r[9],p=r[13],g=r[2],v=r[6],m=r[10],f=r[14],y=r[3],x=r[7],M=r[11],C=r[15],E=a[0],U=a[4],N=a[8],T=a[12],b=a[1],F=a[5],G=a[9],ee=a[13],D=a[2],z=a[6],W=a[10],$=a[14],re=a[3],Q=a[7],_e=a[11],fe=a[15];return n[0]=s*E+o*b+l*D+h*re,n[4]=s*U+o*F+l*z+h*Q,n[8]=s*N+o*G+l*W+h*_e,n[12]=s*T+o*ee+l*$+h*fe,n[1]=c*E+u*b+d*D+p*re,n[5]=c*U+u*F+d*z+p*Q,n[9]=c*N+u*G+d*W+p*_e,n[13]=c*T+u*ee+d*$+p*fe,n[2]=g*E+v*b+m*D+f*re,n[6]=g*U+v*F+m*z+f*Q,n[10]=g*N+v*G+m*W+f*_e,n[14]=g*T+v*ee+m*$+f*fe,n[3]=y*E+x*b+M*D+C*re,n[7]=y*U+x*F+M*z+C*Q,n[11]=y*N+x*G+M*W+C*_e,n[15]=y*T+x*ee+M*$+C*fe,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+n*l*u-a*h*u-n*o*d+r*h*d+a*o*p-r*l*p)+v*(+i*l*p-i*h*d+n*s*d-a*s*p+a*h*c-n*l*c)+m*(+i*h*u-i*o*p-n*s*u+r*s*p+n*o*c-r*h*c)+f*(-a*o*c-i*l*u+i*o*d+a*s*u-r*s*d+r*l*c)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],y=u*m*h-v*d*h+v*l*p-o*m*p-u*l*f+o*d*f,x=g*d*h-c*m*h-g*l*p+s*m*p+c*l*f-s*d*f,M=c*v*h-g*u*h+g*o*p-s*v*p-c*o*f+s*u*f,C=g*u*l-c*v*l-g*o*d+s*v*d+c*o*m-s*u*m,E=i*y+r*x+a*M+n*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/E;return t[0]=y*U,t[1]=(v*d*n-u*m*n-v*a*p+r*m*p+u*a*f-r*d*f)*U,t[2]=(o*m*n-v*l*n+v*a*h-r*m*h-o*a*f+r*l*f)*U,t[3]=(u*l*n-o*d*n-u*a*h+r*d*h+o*a*p-r*l*p)*U,t[4]=x*U,t[5]=(c*m*n-g*d*n+g*a*p-i*m*p-c*a*f+i*d*f)*U,t[6]=(g*l*n-s*m*n-g*a*h+i*m*h+s*a*f-i*l*f)*U,t[7]=(s*d*n-c*l*n+c*a*h-i*d*h-s*a*p+i*l*p)*U,t[8]=M*U,t[9]=(g*u*n-c*v*n-g*r*p+i*v*p+c*r*f-i*u*f)*U,t[10]=(s*v*n-g*o*n+g*r*h-i*v*h-s*r*f+i*o*f)*U,t[11]=(c*o*n-s*u*n-c*r*h+i*u*h+s*r*p-i*o*p)*U,t[12]=C*U,t[13]=(c*v*a-g*u*a+g*r*d-i*v*d-c*r*m+i*u*m)*U,t[14]=(g*o*a-s*v*a-g*r*l+i*v*l+s*r*m-i*o*m)*U,t[15]=(s*u*a-c*o*a+c*r*l-i*u*l-s*r*d+i*o*d)*U,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,u=o+o,d=n*h,p=n*c,g=n*u,v=s*c,m=s*u,f=o*u,y=l*h,x=l*c,M=l*u,C=r.x,E=r.y,U=r.z;return a[0]=(1-(v+f))*C,a[1]=(p+M)*C,a[2]=(g-x)*C,a[3]=0,a[4]=(p-M)*E,a[5]=(1-(d+f))*E,a[6]=(m+y)*E,a[7]=0,a[8]=(g+x)*U,a[9]=(m-y)*U,a[10]=(1-(d+v))*U,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements,n=aa.set(a[0],a[1],a[2]).length(),s=aa.set(a[4],a[5],a[6]).length(),o=aa.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],Ri.copy(this);let l=1/n,h=1/s,c=1/o;return Ri.elements[0]*=l,Ri.elements[1]*=l,Ri.elements[2]*=l,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=c,Ri.elements[9]*=c,Ri.elements[10]*=c,i.setFromRotationMatrix(Ri),r.x=n,r.y=s,r.z=o,this}makePerspective(t,i,r,a,n,s,o=tr){let l=this.elements,h=2*n/(i-t),c=2*n/(r-a),u=(i+t)/(i-t),d=(r+a)/(r-a),p,g;if(o===tr)p=-(s+n)/(s-n),g=-2*s*n/(s-n);else if(o===ms)p=-s/(s-n),g=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=tr){let l=this.elements,h=1/(i-t),c=1/(r-a),u=1/(s-n),d=(i+t)*h,p=(r+a)*c,g,v;if(o===tr)g=(s+n)*u,v=-2*u;else if(o===ms)g=n*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},aa=new R,Ri=new Yt,gf=new R(0,0,0),vf=new R(1,1,1),cr=new R,Ln=new R,di=new R,wh=new Yt,Ah=new bi,ou=class lu{constructor(t=0,i=0,r=0,a=lu.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],u=a[2],d=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Gt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wh,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ou.DEFAULT_ORDER="XYZ";var hu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_f=0,Rh=new R,na=new bi,Zi=new Yt,In=new R,Va=new R,xf=new R,yf=new bi,Ch=new R(1,0,0),Ph=new R(0,1,0),Lh=new R(0,0,1),Mf={type:"added"},Sf={type:"removed"},ci=class ns extends Xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ns.DEFAULT_UP.clone();let t=new R,i=new ou,r=new bi,a=new R(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Yt},normalMatrix:{value:new mt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=ns.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ns.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return na.setFromAxisAngle(t,i),this.quaternion.multiply(na),this}rotateOnWorldAxis(t,i){return na.setFromAxisAngle(t,i),this.quaternion.premultiply(na),this}rotateX(t){return this.rotateOnAxis(Ch,t)}rotateY(t){return this.rotateOnAxis(Ph,t)}rotateZ(t){return this.rotateOnAxis(Lh,t)}translateOnAxis(t,i){return Rh.copy(t).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Ch,t)}translateY(t){return this.translateOnAxis(Ph,t)}translateZ(t){return this.translateOnAxis(Lh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?In.copy(t):In.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Va,In,this.up):Zi.lookAt(In,Va,this.up),this.quaternion.setFromRotationMatrix(Zi),a&&(Zi.extractRotation(a.matrixWorld),na.setFromRotationMatrix(Zi),this.quaternion.premultiply(na.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Mf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Sf)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,t,xf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++){let n=i[r];(n.matrixWorldAutoUpdate===!0||t===!0)&&n.updateMatrixWorld(t)}}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),i===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++){let o=a[n];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxGeometryCount=this._maxGeometryCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),u=s(t.shapes),d=s(t.skeletons),p=s(t.animations),g=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),p.length>0&&(r.animations=p),g.length>0&&(r.nodes=g)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};ci.DEFAULT_UP=new R(0,1,0);ci.DEFAULT_MATRIX_AUTO_UPDATE=!0;ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new R,Ji=new R,oo=new R,Ki=new R,sa=new R,oa=new R,Ih=new R,lo=new R,ho=new R,co=new R,Un=!1,Qa=class Ur{constructor(t=new R,i=new R,r=new R){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Ci.subVectors(t,i),a.cross(Ci);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Ci.subVectors(a,i),Ji.subVectors(r,i),oo.subVectors(t,i);let s=Ci.dot(Ci),o=Ci.dot(Ji),l=Ci.dot(oo),h=Ji.dot(Ji),c=Ji.dot(oo),u=s*h-o*o;if(u===0)return n.set(0,0,0),null;let d=1/u,p=(h*l-o*c)*d,g=(s*c-o*l)*d;return n.set(1-p-g,g,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getUV(t,i,r,a,n,s,o,l){return Un===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Un=!0),this.getInterpolation(t,i,r,a,n,s,o,l)}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Ki.x),l.addScaledVector(s,Ki.y),l.addScaledVector(o,Ki.z),l)}static isFrontFacing(t,i,r,a){return Ci.subVectors(r,i),Ji.subVectors(t,i),Ci.cross(Ji).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),Ci.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ur.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Ur.getBarycoord(t,this.a,this.b,this.c,i)}getUV(t,i,r,a,n){return Un===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Un=!0),Ur.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}getInterpolation(t,i,r,a,n){return Ur.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return Ur.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ur.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;sa.subVectors(a,r),oa.subVectors(n,r),lo.subVectors(t,r);let l=sa.dot(lo),h=oa.dot(lo);if(l<=0&&h<=0)return i.copy(r);ho.subVectors(t,a);let c=sa.dot(ho),u=oa.dot(ho);if(c>=0&&u<=c)return i.copy(a);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return s=l/(l-c),i.copy(r).addScaledVector(sa,s);co.subVectors(t,n);let p=sa.dot(co),g=oa.dot(co);if(g>=0&&p<=g)return i.copy(n);let v=p*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),i.copy(r).addScaledVector(oa,o);let m=c*g-p*u;if(m<=0&&u-c>=0&&p-g>=0)return Ih.subVectors(n,a),o=(u-c)/(u-c+(p-g)),i.copy(a).addScaledVector(Ih,o);let f=1/(m+v+d);return s=v*f,o=d*f,i.copy(r).addScaledVector(sa,s).addScaledVector(oa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ur={h:0,s:0,l:0},Dn={h:0,s:0,l:0};function uo(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var dt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Rt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Rt.workingColorSpace){if(e=ul(e,1),t=Gt(t,0,1),i=Gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=uo(n,a,e+1/3),this.g=uo(n,a,e),this.b=uo(n,a,e-1/3)}return Rt.toWorkingColorSpace(this,r),this}setStyle(e,t=vt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let i=cu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return Rt.fromWorkingColorSpace(ri.copy(this),e),Math.round(Gt(ri.r*255,0,255))*65536+Math.round(Gt(ri.g*255,0,255))*256+Math.round(Gt(ri.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.fromWorkingColorSpace(ri.copy(this),t);let i=ri.r,r=ri.g,a=ri.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=Rt.workingColorSpace){return Rt.fromWorkingColorSpace(ri.copy(this),t),e.r=ri.r,e.g=ri.g,e.b=ri.b,e}getStyle(e=vt){Rt.fromWorkingColorSpace(ri.copy(this),e);let t=ri.r,i=ri.g,r=ri.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ur),this.setHSL(ur.h+e,ur.s+t,ur.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ur),e.getHSL(Dn);let i=tn(ur.h,Dn.h,t),r=tn(ur.s,Dn.s,t),a=tn(ur.l,Dn.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new dt;dt.NAMES=cu;var bf=0,Ua=class extends Xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Aa,this.side=br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=Wo,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Aa&&(i.blending=this.blending),this.side!==br&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vo&&(i.blendSrc=this.blendSrc),this.blendDst!==Wo&&(i.blendDst=this.blendDst),this.blendEquation!==Nr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$r&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$r&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$r&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Bt=class extends Ua{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ft=new R,Nn=new xe,hi=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=mr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXY(t,Nn.x,Nn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),r=At(r,this.array),a=At(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yo&&(e.usage=this.usage),e}},uu=class extends hi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},du=class extends hi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},rt=class extends hi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Tf=0,xi=new Yt,po=new ci,la=new R,pi=new mn,Wa=new mn,jt=new R,xt=class pu extends Xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eu(t)?du:uu)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new mt().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,i,r){return xi.makeTranslation(t,i,r),this.applyMatrix4(xi),this}scale(t,i,r){return xi.makeScale(t,i,r),this.applyMatrix4(xi),this}lookAt(t){return po.lookAt(t),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(la).negate(),this.translate(la.x,la.y,la.z),this}setFromPoints(t){let i=[];for(let r=0,a=t.length;r<a;r++){let n=t[r];i.push(n.x,n.y,n.z||0)}return this.setAttribute("position",new rt(i,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];pi.setFromBufferAttribute(n),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dl);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new R,1/0);return}if(t){let r=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Wa.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(pi.min,Wa.min),pi.expandByPoint(jt),jt.addVectors(pi.max,Wa.max),pi.expandByPoint(jt)):(pi.expandByPoint(Wa.min),pi.expandByPoint(Wa.max))}pi.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)jt.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(jt));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)jt.fromBufferAttribute(o,h),l&&(la.fromBufferAttribute(t,h),jt.add(la)),a=Math.max(a,r.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=t.array,a=i.position.array,n=i.normal.array,s=i.uv.array,o=a.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hi(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,h=[],c=[];for(let b=0;b<o;b++)h[b]=new R,c[b]=new R;let u=new R,d=new R,p=new R,g=new xe,v=new xe,m=new xe,f=new R,y=new R;function x(b,F,G){u.fromArray(a,b*3),d.fromArray(a,F*3),p.fromArray(a,G*3),g.fromArray(s,b*2),v.fromArray(s,F*2),m.fromArray(s,G*2),d.sub(u),p.sub(u),v.sub(g),m.sub(g);let ee=1/(v.x*m.y-m.x*v.y);isFinite(ee)&&(f.copy(d).multiplyScalar(m.y).addScaledVector(p,-v.y).multiplyScalar(ee),y.copy(p).multiplyScalar(v.x).addScaledVector(d,-m.x).multiplyScalar(ee),h[b].add(f),h[F].add(f),h[G].add(f),c[b].add(y),c[F].add(y),c[G].add(y))}let M=this.groups;M.length===0&&(M=[{start:0,count:r.length}]);for(let b=0,F=M.length;b<F;++b){let G=M[b],ee=G.start,D=G.count;for(let z=ee,W=ee+D;z<W;z+=3)x(r[z+0],r[z+1],r[z+2])}let C=new R,E=new R,U=new R,N=new R;function T(b){U.fromArray(n,b*3),N.copy(U);let F=h[b];C.copy(F),C.sub(U.multiplyScalar(U.dot(F))).normalize(),E.crossVectors(N,F);let G=E.dot(c[b])<0?-1:1;l[b*4]=C.x,l[b*4+1]=C.y,l[b*4+2]=C.z,l[b*4+3]=G}for(let b=0,F=M.length;b<F;++b){let G=M[b],ee=G.start,D=G.count;for(let z=ee,W=ee+D;z<W;z+=3)T(r[z+0]),T(r[z+1]),T(r[z+2])}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new hi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,p=r.count;d<p;d++)r.setXYZ(d,0,0,0);let a=new R,n=new R,s=new R,o=new R,l=new R,h=new R,c=new R,u=new R;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);a.fromBufferAttribute(i,g),n.fromBufferAttribute(i,v),s.fromBufferAttribute(i,m),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,v),h.fromBufferAttribute(r,m),o.add(c),l.add(c),h.add(c),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,p=i.count;d<p;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)jt.fromBufferAttribute(t,i),jt.normalize(),t.setXYZ(i,jt.x,jt.y,jt.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*c;for(let f=0;f<c;f++)d[g++]=h[p++]}return new hi(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new pu,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],p=t(d,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone(i));let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],u=n[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let u=s[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uh=new Yt,Lr=new su,On=new dl,Dh=new R,ha=new R,ca=new R,ua=new R,fo=new R,zn=new R,Fn=new xe,Bn=new xe,Hn=new xe,Nh=new R,Oh=new R,zh=new R,kn=new R,Gn=new R,et=class extends ci{constructor(e=new xt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){zn.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],c=a[o];h!==0&&(fo.fromBufferAttribute(c,e),n?zn.addScaledVector(fo,h):zn.addScaledVector(fo.sub(t),h))}t.add(zn)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),On.copy(i.boundingSphere),On.applyMatrix4(a),Lr.copy(e.ray).recast(e.near),!(On.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(On,Dh)===null||Lr.origin.distanceToSquared(Dh)>(e.far-e.near)**2))&&(Uh.copy(a).invert(),Lr.copy(e.ray).applyMatrix4(Uh),!(i.boundingBox!==null&&Lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Lr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,u=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,g=u.length;p<g;p++){let v=u[p],m=n[v.materialIndex],f=Math.max(v.start,d.start),y=Math.min(s.count,Math.min(v.start+v.count,d.start+d.count));for(let x=f,M=y;x<M;x+=3){let C=s.getX(x),E=s.getX(x+1),U=s.getX(x+2);r=Vn(this,m,e,i,l,h,c,C,E,U),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),g=Math.min(s.count,d.start+d.count);for(let v=p,m=g;v<m;v+=3){let f=s.getX(v),y=s.getX(v+1),x=s.getX(v+2);r=Vn(this,n,e,i,l,h,c,f,y,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,g=u.length;p<g;p++){let v=u[p],m=n[v.materialIndex],f=Math.max(v.start,d.start),y=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let x=f,M=y;x<M;x+=3){let C=x,E=x+1,U=x+2;r=Vn(this,m,e,i,l,h,c,C,E,U),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let v=p,m=g;v<m;v+=3){let f=v,y=v+1,x=v+2;r=Vn(this,n,e,i,l,h,c,f,y,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function Ef(e,t,i,r,a,n,s,o){let l;if(t.side===li?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===br,o),l===null)return null;Gn.copy(o),Gn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Gn);return h<i.near||h>i.far?null:{distance:h,point:Gn.clone(),object:e}}function Vn(e,t,i,r,a,n,s,o,l,h){e.getVertexPosition(o,ha),e.getVertexPosition(l,ca),e.getVertexPosition(h,ua);let c=Ef(e,t,i,r,ha,ca,ua,kn);if(c){a&&(Fn.fromBufferAttribute(a,o),Bn.fromBufferAttribute(a,l),Hn.fromBufferAttribute(a,h),c.uv=Qa.getInterpolation(kn,ha,ca,ua,Fn,Bn,Hn,new xe)),n&&(Fn.fromBufferAttribute(n,o),Bn.fromBufferAttribute(n,l),Hn.fromBufferAttribute(n,h),c.uv1=Qa.getInterpolation(kn,ha,ca,ua,Fn,Bn,Hn,new xe),c.uv2=c.uv1),s&&(Nh.fromBufferAttribute(s,o),Oh.fromBufferAttribute(s,l),zh.fromBufferAttribute(s,h),c.normal=Qa.getInterpolation(kn,ha,ca,ua,Nh,Oh,zh,new R),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new R,materialIndex:0};Qa.getNormal(ha,ca,ua,u.normal),c.face=u}return c}var Er=class fu extends xt{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],d=0,p=0;g("z","y","x",-1,-1,r,i,t,s,n,0),g("z","y","x",1,-1,r,i,-t,s,n,1),g("x","z","y",1,1,t,r,i,a,s,2),g("x","z","y",1,-1,t,r,-i,a,s,3),g("x","y","z",1,-1,t,i,r,a,n,4),g("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(u,2));function g(v,m,f,y,x,M,C,E,U,N,T){let b=M/U,F=C/N,G=M/2,ee=C/2,D=E/2,z=U+1,W=N+1,$=0,re=0,Q=new R;for(let _e=0;_e<W;_e++){let fe=_e*F-ee;for(let Y=0;Y<z;Y++){let oe=Y*b-G;Q[v]=oe*y,Q[m]=fe*x,Q[f]=D,h.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[f]=E>0?1:-1,c.push(Q.x,Q.y,Q.z),u.push(Y/U),u.push(1-_e/N),$+=1}}for(let _e=0;_e<N;_e++)for(let fe=0;fe<U;fe++){let Y=d+fe+z*_e,oe=d+fe+z*(_e+1),Re=d+(fe+1)+z*(_e+1),De=d+(fe+1)+z*_e;l.push(Y,oe,De),l.push(oe,Re,De),re+=6}o.addGroup(p,re,T),p+=re,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fu(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ia(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function si(e){let t={};for(let i=0;i<e.length;i++){let r=Ia(e[i]);for(let a in r)t[a]=r[a]}return t}function wf(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function mu(e){return e.getRenderTarget()===null?e.outputColorSpace:Rt.workingColorSpace}var Af={clone:Ia,merge:si},Rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tr=class extends Ua{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rf,this.fragmentShader=Cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ia(e.uniforms),this.uniformsGroups=wf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},gu=class extends ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=tr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=class extends gu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(en*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hn*2*Math.atan(Math.tan(en*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(en*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},da=-90,pa=1,Pf=class extends ci{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pi(da,pa,e,t);r.layers=this.layers,this.add(r);let a=new Pi(da,pa,e,t);a.layers=this.layers,this.add(a);let n=new Pi(da,pa,e,t);n.layers=this.layers,this.add(n);let s=new Pi(da,pa,e,t);s.layers=this.layers,this.add(s);let o=new Pi(da,pa,e,t);o.layers=this.layers,this.add(o);let l=new Pi(da,pa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===tr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===ms)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,n),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(c,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},vu=class extends gi{constructor(e,t,i,r,a,n,s,o,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Ca,super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lf=class extends Gr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(rn("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===kr?vt:Si),this.texture=new vu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Er(5,5,5),a=new Tr({name:"CubemapFromEquirect",uniforms:Ia(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:li,blending:gr});a.uniforms.tEquirect.value=t;let n=new et(r,a),s=t.minFilter;return t.minFilter===on&&(t.minFilter=Mi),new Pf(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},mo=new R,If=new R,Uf=new mt,dr=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=mo.subVectors(i,t).cross(If.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(mo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Uf.getNormalMatrix(e),r=this.coplanarPoint(mo).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ir=new dl,Wn=new R,pl=class{constructor(e=new dr,t=new dr,i=new dr,r=new dr,a=new dr,n=new dr){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=tr){let i=this.planes,r=e.elements,a=r[0],n=r[1],s=r[2],o=r[3],l=r[4],h=r[5],c=r[6],u=r[7],d=r[8],p=r[9],g=r[10],v=r[11],m=r[12],f=r[13],y=r[14],x=r[15];if(i[0].setComponents(o-a,u-l,v-d,x-m).normalize(),i[1].setComponents(o+a,u+l,v+d,x+m).normalize(),i[2].setComponents(o+n,u+h,v+p,x+f).normalize(),i[3].setComponents(o-n,u-h,v-p,x-f).normalize(),i[4].setComponents(o-s,u-c,v-g,x-y).normalize(),t===tr)i[5].setComponents(o+s,u+c,v+g,x+y).normalize();else if(t===ms)i[5].setComponents(s,c,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(e){return Ir.center.set(0,0,0),Ir.radius=.7071067811865476,Ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Wn.x=r.normal.x>0?e.max.x:e.min.x,Wn.y=r.normal.y>0?e.max.y:e.min.y,Wn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _u(){let e=null,t=!1,i=null,r=null;function a(n,s){i(n,s),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Df(e,t){let i=t.isWebGL2,r=new WeakMap;function a(h,c){let u=h.array,d=h.usage,p=u.byteLength,g=e.createBuffer();e.bindBuffer(c,g),e.bufferData(c,u,d),h.onUploadCallback();let v;if(u instanceof Float32Array)v=e.FLOAT;else if(u instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(i)v=e.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=e.SHORT;else if(u instanceof Uint32Array)v=e.UNSIGNED_INT;else if(u instanceof Int32Array)v=e.INT;else if(u instanceof Int8Array)v=e.BYTE;else if(u instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:h.version,size:p}}function n(h,c,u){let d=c.array,p=c._updateRange,g=c.updateRanges;if(e.bindBuffer(u,h),p.count===-1&&g.length===0&&e.bufferSubData(u,0,d),g.length!==0){for(let v=0,m=g.length;v<m;v++){let f=g[v];i?e.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):e.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}c.clearUpdateRanges()}p.count!==-1&&(i?e.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):e.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),c.onUploadCallback()}function s(h){return h.isInterleavedBufferAttribute&&(h=h.data),r.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let c=r.get(h);c&&(e.deleteBuffer(c.buffer),r.delete(h))}function l(h,c){if(h.isGLBufferAttribute){let d=r.get(h);(!d||d.version<h.version)&&r.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let u=r.get(h);if(u===void 0)r.set(h,a(h,c));else if(u.version<h.version){if(u.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,h,c),u.version=h.version}}return{get:s,remove:o,update:l}}var xr=class xu extends xt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,u=t/o,d=i/l,p=[],g=[],v=[],m=[];for(let f=0;f<c;f++){let y=f*d-s;for(let x=0;x<h;x++){let M=x*u-n;g.push(M,-y,0),v.push(0,0,1),m.push(x/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let x=y+h*f,M=y+h*(f+1),C=y+1+h*(f+1),E=y+1+h*f;p.push(x,M,E),p.push(M,C,E)}this.setIndex(p),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xu(t.width,t.height,t.widthSegments,t.heightSegments)}},Nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Of=`#ifdef USE_ALPHAHASH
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
#endif`,zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vf=`#ifdef USE_BATCHING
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
#endif`,Wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yf=`#ifdef USE_IRIDESCENCE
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
#endif`,Zf=`#ifdef USE_BUMPMAP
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,n0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,s0=`vec3 transformedNormal = objectNormal;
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
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u0="gl_FragColor = linearToOutputTexel( gl_FragColor );",d0=`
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
}`,p0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S0=`#ifdef USE_GRADIENTMAP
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
}`,b0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,T0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U0=`PhysicalMaterial material;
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
#endif`,D0=`struct PhysicalMaterial {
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
}`,N0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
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
#endif`,k0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,G0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X0=`#if defined( USE_POINTS_UV )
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
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Z0=`#ifdef USE_MORPHNORMALS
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
#endif`,J0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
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
#endif`,Q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rm=`#ifdef USE_NORMALMAP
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
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sm=`#ifdef USE_CLEARCOATMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fm=`float roughnessFactor = roughness;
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
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform samplerCube tCube;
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
}`,km=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,Vm=`#define DISTANCE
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
}`,jm=`uniform float scale;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#define LAMBERT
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
}`,Qm=`#define MATCAP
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
}`,$m=`#define MATCAP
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ig=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,ag=`#define STANDARD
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
}`,ng=`#define STANDARD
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
}`,sg=`#define TOON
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
}`,hg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,ug=`uniform vec3 color;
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
}`,dg=`uniform float rotation;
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
}`,pg=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Nf,alphahash_pars_fragment:Of,alphamap_fragment:zf,alphamap_pars_fragment:Ff,alphatest_fragment:Bf,alphatest_pars_fragment:Hf,aomap_fragment:kf,aomap_pars_fragment:Gf,batching_pars_vertex:Vf,batching_vertex:Wf,begin_vertex:Xf,beginnormal_vertex:jf,bsdfs:qf,iridescence_fragment:Yf,bumpmap_pars_fragment:Zf,clipping_planes_fragment:Jf,clipping_planes_pars_fragment:Kf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:$f,color_fragment:e0,color_pars_fragment:t0,color_pars_vertex:i0,color_vertex:r0,common:a0,cube_uv_reflection_fragment:n0,defaultnormal_vertex:s0,displacementmap_pars_vertex:o0,displacementmap_vertex:l0,emissivemap_fragment:h0,emissivemap_pars_fragment:c0,colorspace_fragment:u0,colorspace_pars_fragment:d0,envmap_fragment:p0,envmap_common_pars_fragment:f0,envmap_pars_fragment:m0,envmap_pars_vertex:g0,envmap_physical_pars_fragment:R0,envmap_vertex:v0,fog_vertex:_0,fog_pars_vertex:x0,fog_fragment:y0,fog_pars_fragment:M0,gradientmap_pars_fragment:S0,lightmap_fragment:b0,lightmap_pars_fragment:T0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:w0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:P0,lights_phong_fragment:L0,lights_phong_pars_fragment:I0,lights_physical_fragment:U0,lights_physical_pars_fragment:D0,lights_fragment_begin:N0,lights_fragment_maps:O0,lights_fragment_end:z0,logdepthbuf_fragment:F0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:k0,map_fragment:G0,map_pars_fragment:V0,map_particle_fragment:W0,map_particle_pars_fragment:X0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:q0,morphcolor_vertex:Y0,morphnormal_vertex:Z0,morphtarget_pars_vertex:J0,morphtarget_vertex:K0,normal_fragment_begin:Q0,normal_fragment_maps:$0,normal_pars_fragment:em,normal_pars_vertex:tm,normal_vertex:im,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:sm,iridescence_pars_fragment:om,opaque_fragment:lm,packing:hm,premultiplied_alpha_fragment:cm,project_vertex:um,dithering_fragment:dm,dithering_pars_fragment:pm,roughnessmap_fragment:fm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:vm,shadowmap_vertex:_m,shadowmask_pars_fragment:xm,skinbase_vertex:ym,skinning_pars_vertex:Mm,skinning_vertex:Sm,skinnormal_vertex:bm,specularmap_fragment:Tm,specularmap_pars_fragment:Em,tonemapping_fragment:wm,tonemapping_pars_fragment:Am,transmission_fragment:Rm,transmission_pars_fragment:Cm,uv_pars_fragment:Pm,uv_pars_vertex:Lm,uv_vertex:Im,worldpos_vertex:Um,background_vert:Dm,background_frag:Nm,backgroundCube_vert:Om,backgroundCube_frag:zm,cube_vert:Fm,cube_frag:Bm,depth_vert:Hm,depth_frag:km,distanceRGBA_vert:Gm,distanceRGBA_frag:Vm,equirect_vert:Wm,equirect_frag:Xm,linedashed_vert:jm,linedashed_frag:qm,meshbasic_vert:Ym,meshbasic_frag:Zm,meshlambert_vert:Jm,meshlambert_frag:Km,meshmatcap_vert:Qm,meshmatcap_frag:$m,meshnormal_vert:eg,meshnormal_frag:tg,meshphong_vert:ig,meshphong_frag:rg,meshphysical_vert:ag,meshphysical_frag:ng,meshtoon_vert:sg,meshtoon_frag:og,points_vert:lg,points_frag:hg,shadow_vert:cg,shadow_frag:ug,sprite_vert:dg,sprite_frag:pg},Pe={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Fi={basic:{uniforms:si([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:si([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new dt(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:si([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:si([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:si([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new dt(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:si([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:si([Pe.points,Pe.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:si([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:si([Pe.common,Pe.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:si([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:si([Pe.sprite,Pe.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:si([Pe.common,Pe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:si([Pe.lights,Pe.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Fi.physical={uniforms:si([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var Xn={r:0,b:0,g:0};function fg(e,t,i,r,a,n,s){let o=new dt(0),l=n===!0?0:1,h,c,u=null,d=0,p=null;function g(m,f){let y=!1,x=f.isScene===!0?f.background:null;x&&x.isTexture&&(x=(f.backgroundBlurriness>0?i:t).get(x)),x===null?v(o,l):x&&x.isColor&&(v(x,1),y=!0);let M=e.xr.getEnvironmentBlendMode();M==="additive"?r.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||y)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ms)?(c===void 0&&(c=new et(new Er(1,1,1),new Tr({name:"BackgroundCubeMaterial",uniforms:Ia(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,E,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=Rt.getTransfer(x.colorSpace)!==Lt,(u!==x||d!==x.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,p=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new et(new xr(2,2),new Tr({name:"BackgroundMaterial",uniforms:Ia(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:br,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=Rt.getTransfer(x.colorSpace)!==Lt,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,p=e.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null))}function v(m,f){m.getRGB(Xn,mu(e)),r.buffers.color.setClear(Xn.r,Xn.g,Xn.b,f,s)}return{getClearColor:function(){return o},setClearColor:function(m,f=1){o.set(m),l=f,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,v(o,l)},render:g}}function mg(e,t,i,r){let a=e.getParameter(e.MAX_VERTEX_ATTRIBS),n=r.isWebGL2?null:t.get("OES_vertex_array_object"),s=r.isWebGL2||n!==null,o={},l=m(null),h=l,c=!1;function u(D,z,W,$,re){let Q=!1;if(s){let _e=v($,W,z);h!==_e&&(h=_e,p(h.object)),Q=f(D,$,W,re),Q&&y(D,$,W,re)}else{let _e=z.wireframe===!0;(h.geometry!==$.id||h.program!==W.id||h.wireframe!==_e)&&(h.geometry=$.id,h.program=W.id,h.wireframe=_e,Q=!0)}re!==null&&i.update(re,e.ELEMENT_ARRAY_BUFFER),(Q||c)&&(c=!1,N(D,z,W,$),re!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,i.get(re).buffer))}function d(){return r.isWebGL2?e.createVertexArray():n.createVertexArrayOES()}function p(D){return r.isWebGL2?e.bindVertexArray(D):n.bindVertexArrayOES(D)}function g(D){return r.isWebGL2?e.deleteVertexArray(D):n.deleteVertexArrayOES(D)}function v(D,z,W){let $=W.wireframe===!0,re=o[D.id];re===void 0&&(re={},o[D.id]=re);let Q=re[z.id];Q===void 0&&(Q={},re[z.id]=Q);let _e=Q[$];return _e===void 0&&(_e=m(d()),Q[$]=_e),_e}function m(D){let z=[],W=[],$=[];for(let re=0;re<a;re++)z[re]=0,W[re]=0,$[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:W,attributeDivisors:$,object:D,attributes:{},index:null}}function f(D,z,W,$){let re=h.attributes,Q=z.attributes,_e=0,fe=W.getAttributes();for(let Y in fe)if(fe[Y].location>=0){let oe=re[Y],Re=Q[Y];if(Re===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(Re=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(Re=D.instanceColor)),oe===void 0||oe.attribute!==Re||Re&&oe.data!==Re.data)return!0;_e++}return h.attributesNum!==_e||h.index!==$}function y(D,z,W,$){let re={},Q=z.attributes,_e=0,fe=W.getAttributes();for(let Y in fe)if(fe[Y].location>=0){let oe=Q[Y];oe===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(oe=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(oe=D.instanceColor));let Re={};Re.attribute=oe,oe&&oe.data&&(Re.data=oe.data),re[Y]=Re,_e++}h.attributes=re,h.attributesNum=_e,h.index=$}function x(){let D=h.newAttributes;for(let z=0,W=D.length;z<W;z++)D[z]=0}function M(D){C(D,0)}function C(D,z){let W=h.newAttributes,$=h.enabledAttributes,re=h.attributeDivisors;W[D]=1,$[D]===0&&(e.enableVertexAttribArray(D),$[D]=1),re[D]!==z&&((r.isWebGL2?e:t.get("ANGLE_instanced_arrays"))[r.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,z),re[D]=z)}function E(){let D=h.newAttributes,z=h.enabledAttributes;for(let W=0,$=z.length;W<$;W++)z[W]!==D[W]&&(e.disableVertexAttribArray(W),z[W]=0)}function U(D,z,W,$,re,Q,_e){_e===!0?e.vertexAttribIPointer(D,z,W,re,Q):e.vertexAttribPointer(D,z,W,$,re,Q)}function N(D,z,W,$){if(r.isWebGL2===!1&&(D.isInstancedMesh||$.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let re=$.attributes,Q=W.getAttributes(),_e=z.defaultAttributeValues;for(let fe in Q){let Y=Q[fe];if(Y.location>=0){let oe=re[fe];if(oe===void 0&&(fe==="instanceMatrix"&&D.instanceMatrix&&(oe=D.instanceMatrix),fe==="instanceColor"&&D.instanceColor&&(oe=D.instanceColor)),oe!==void 0){let Re=oe.normalized,De=oe.itemSize,Fe=i.get(oe);if(Fe===void 0)continue;let Ae=Fe.buffer,Ke=Fe.type,Le=Fe.bytesPerElement,$e=r.isWebGL2===!0&&(Ke===e.INT||Ke===e.UNSIGNED_INT||oe.gpuType===Gc);if(oe.isInterleavedBufferAttribute){let L=oe.data,be=L.stride,he=oe.offset;if(L.isInstancedInterleavedBuffer){for(let ge=0;ge<Y.locationSize;ge++)C(Y.location+ge,L.meshPerAttribute);D.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let ge=0;ge<Y.locationSize;ge++)M(Y.location+ge);e.bindBuffer(e.ARRAY_BUFFER,Ae);for(let ge=0;ge<Y.locationSize;ge++)U(Y.location+ge,De/Y.locationSize,Ke,Re,be*Le,(he+De/Y.locationSize*ge)*Le,$e)}else{if(oe.isInstancedBufferAttribute){for(let L=0;L<Y.locationSize;L++)C(Y.location+L,oe.meshPerAttribute);D.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let L=0;L<Y.locationSize;L++)M(Y.location+L);e.bindBuffer(e.ARRAY_BUFFER,Ae);for(let L=0;L<Y.locationSize;L++)U(Y.location+L,De/Y.locationSize,Ke,Re,De*Le,De/Y.locationSize*L*Le,$e)}}else if(_e!==void 0){let Re=_e[fe];if(Re!==void 0)switch(Re.length){case 2:e.vertexAttrib2fv(Y.location,Re);break;case 3:e.vertexAttrib3fv(Y.location,Re);break;case 4:e.vertexAttrib4fv(Y.location,Re);break;default:e.vertexAttrib1fv(Y.location,Re)}}}}E()}function T(){G();for(let D in o){let z=o[D];for(let W in z){let $=z[W];for(let re in $)g($[re].object),delete $[re];delete z[W]}delete o[D]}}function b(D){if(o[D.id]===void 0)return;let z=o[D.id];for(let W in z){let $=z[W];for(let re in $)g($[re].object),delete $[re];delete z[W]}delete o[D.id]}function F(D){for(let z in o){let W=o[z];if(W[D.id]===void 0)continue;let $=W[D.id];for(let re in $)g($[re].object),delete $[re];delete W[D.id]}}function G(){ee(),c=!0,h!==l&&(h=l,p(h.object))}function ee(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:G,resetDefaultState:ee,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:F,initAttributes:x,enableAttribute:M,disableUnusedAttributes:E}}function gg(e,t,i,r){let a=r.isWebGL2,n;function s(c){n=c}function o(c,u){e.drawArrays(n,c,u),i.update(u,n,1)}function l(c,u,d){if(d===0)return;let p,g;if(a)p=e,g="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](n,c,u,d),i.update(u,n,d)}function h(c,u,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d;g++)this.render(c[g],u[g]);else{p.multiDrawArraysWEBGL(n,c,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v];i.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function vg(e,t,i){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function n(U){if(U==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&e.constructor.name==="WebGL2RenderingContext",o=i.precision!==void 0?i.precision:"highp",l=n(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let h=s||t.has("WEBGL_draw_buffers"),c=i.logarithmicDepthBuffer===!0,u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),f=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,M=s||t.has("OES_texture_float"),C=x&&M,E=s?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:s,drawBuffers:h,getMaxAnisotropy:a,getMaxPrecision:n,precision:o,logarithmicDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:M,floatVertexTextures:C,maxSamples:E}}function _g(e){let t=this,i=null,r=0,a=!1,n=!1,s=new dr,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||r!==0||a;return a=d,r=u.length,p},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){i=c(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=e.get(u);if(!a||g===null||g.length===0||n&&!m)n?c(null):h();else{let y=n?0:r,x=y*4,M=f.clippingState||null;l.value=M,M=c(g,d,x,p);for(let C=0;C!==x;++C)M[C]=i[C];f.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(u,d,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=p+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,M=p;x!==v;++x,M+=4)s.copy(u[x]).applyMatrix4(y,o),s.normal.toArray(m,M),m[M+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function xg(e){let t=new WeakMap;function i(s,o){return o===Xo?s.mapping=Ca:o===jo&&(s.mapping=Pa),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===Xo||o===jo)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let h=new Lf(l.height/2);return h.fromEquirectangularTexture(e,s),t.set(s,h),s.addEventListener("dispose",a),i(h.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:r,dispose:n}}var fl=class extends gu{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sa=4,Fh=[.125,.215,.35,.446,.526,.582],Or=20,go=new fl,Bh=new dt,vo=null,_o=0,xo=0,Dr=(1+Math.sqrt(5))/2,fa=1/Dr,Hh=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,Dr,fa),new R(0,Dr,-fa),new R(fa,0,Dr),new R(-fa,0,Dr),new R(Dr,fa,0),new R(-Dr,fa,0)],kh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){vo=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vo,_o,xo),e.scissorTest=!1,jn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ca||e.mapping===Pa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vo=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:ln,format:Ii,colorSpace:ir,depthBuffer:!1},r=Gh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gh(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yg(a)),this._blurMaterial=Mg(a,e,t)}return r}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,go)}_sceneToCubeUV(e,t,i,r){let a=new Pi(90,1,t,i),n=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,h=o.toneMapping;o.getClearColor(Bh),o.toneMapping=vr,o.autoClear=!1;let c=new Bt({name:"PMREM.Background",side:li,depthWrite:!1,depthTest:!1}),u=new et(new Er,c),d=!1,p=e.background;p?p.isColor&&(c.color.copy(p),e.background=null,d=!0):(c.color.copy(Bh),d=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(a.up.set(0,n[g],0),a.lookAt(s[g],0,0)):v===1?(a.up.set(0,0,n[g]),a.lookAt(0,s[g],0)):(a.up.set(0,n[g],0),a.lookAt(0,0,s[g]));let m=this._cubeSize;jn(r,v*m,g>2?m:0,m,m),o.setRenderTarget(r),d&&o.render(u,a),o.render(e,a)}u.geometry.dispose(),u.material.dispose(),o.toneMapping=h,o.autoClear=l,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ca||e.mapping===Pa;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vh());let a=r?this._cubemapMaterial:this._equirectMaterial,n=new et(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;jn(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,go)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),n=Hh[(r-1)%Hh.length];this._blur(e,r-1,r,a,n)}t.autoClear=i}_blur(e,t,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new et(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*Or-1),g=a/p,v=isFinite(a)?1+Math.floor(h*g):Or;v>Or&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Or}`);let m=[],f=0;for(let E=0;E<Or;++E){let U=E/g,N=Math.exp(-U*U/2);m.push(N),E===0?f+=N:E<v&&(f+=2*N)}for(let E=0;E<m.length;E++)m[E]=m[E]/f;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=n==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-i;let x=this._sizeLods[r],M=3*x*(r>y-Sa?r-y+Sa:0),C=4*(this._cubeSize-x);jn(t,M,C,3*x,2*x),o.setRenderTarget(t),o.render(c,go)}};function yg(e){let t=[],i=[],r=[],a=e,n=e-Sa+1+Fh.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);i.push(o);let l=1/o;s>e-Sa?l=Fh[s-e+Sa-1]:s===0&&(l=0),r.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,g=6,v=3,m=2,f=1,y=new Float32Array(v*g*p),x=new Float32Array(m*g*p),M=new Float32Array(f*g*p);for(let E=0;E<p;E++){let U=E%3*2/3-1,N=E>2?0:-1,T=[U,N,0,U+2/3,N,0,U+2/3,N+1,0,U,N,0,U+2/3,N+1,0,U,N+1,0];y.set(T,v*g*E),x.set(d,m*g*E);let b=[E,E,E,E,E,E];M.set(b,f*g*E)}let C=new xt;C.setAttribute("position",new hi(y,v)),C.setAttribute("uv",new hi(x,m)),C.setAttribute("faceIndex",new hi(M,f)),t.push(C),a>Sa&&a--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function Gh(e,t,i){let r=new Gr(e,t,i);return r.texture.mapping=Ms,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function jn(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function Mg(e,t,i){let r=new Float32Array(Or),a=new R(0,1,0);return new Tr({name:"SphericalGaussianBlur",defines:{n:Or,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:ml(),fragmentShader:`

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
		`,blending:gr,depthTest:!1,depthWrite:!1})}function Vh(){return new Tr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ml(),fragmentShader:`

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
		`,blending:gr,depthTest:!1,depthWrite:!1})}function Wh(){return new Tr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gr,depthTest:!1,depthWrite:!1})}function ml(){return`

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
	`}function Sg(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,h=l===Xo||l===jo,c=l===Ca||l===Pa;if(h||c)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return i===null&&(i=new kh(e)),u=h?i.fromEquirectangular(o,u):i.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(h&&u&&u.height>0||c&&u&&a(u)){i===null&&(i=new kh(e));let d=h?i.fromEquirectangular(o):i.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",n),d.texture}else return null}}}return o}function a(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function n(o){let l=o.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function bg(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(r){r.isWebGL2?(i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance")):(i("WEBGL_depth_texture"),i("OES_texture_float"),i("OES_texture_half_float"),i("OES_texture_half_float_linear"),i("OES_standard_derivatives"),i("OES_element_index_uint"),i("OES_vertex_array_object"),i("ANGLE_instanced_arrays")),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture")},get:function(r){let a=i(r);return a===null&&console.warn("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function Tg(e,t,i,r){let a={},n=new WeakMap;function s(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)t.remove(v[m])}d.removeEventListener("dispose",s),delete a[d.id];let p=n.get(d);p&&(t.remove(p),n.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(u,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,i.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],e.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let m=0,f=v.length;m<f;m++)t.update(v[m],e.ARRAY_BUFFER)}}function h(u){let d=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let y=p.array;v=p.version;for(let x=0,M=y.length;x<M;x+=3){let C=y[x+0],E=y[x+1],U=y[x+2];d.push(C,E,E,U,U,C)}}else if(g!==void 0){let y=g.array;v=g.version;for(let x=0,M=y.length/3-1;x<M;x+=3){let C=x+0,E=x+1,U=x+2;d.push(C,E,E,U,U,C)}}else return;let m=new(eu(d)?du:uu)(d,1);m.version=v;let f=n.get(u);f&&t.remove(f),n.set(u,m)}function c(u){let d=n.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return n.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function Eg(e,t,i,r){let a=r.isWebGL2,n;function s(p){n=p}let o,l;function h(p){o=p.type,l=p.bytesPerElement}function c(p,g){e.drawElements(n,g,o,p*l),i.update(g,n,1)}function u(p,g,v){if(v===0)return;let m,f;if(a)m=e,f="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](n,g,o,p*l,v),i.update(g,n,v)}function d(p,g,v){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<v;f++)this.render(p[f]/l,g[f]);else{m.multiDrawElementsWEBGL(n,g,0,o,p,0,v);let f=0;for(let y=0;y<v;y++)f+=g[y];i.update(f,n,1)}}this.setMode=s,this.setIndex=h,this.render=c,this.renderInstances=u,this.renderMultiDraw=d}function wg(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Ag(e,t){return e[0]-t[0]}function Rg(e,t){return Math.abs(t[1])-Math.abs(e[1])}function Cg(e,t,i){let r={},a=new Float32Array(8),n=new WeakMap,s=new ai,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,c,u){let d=h.morphTargetInfluences;if(t.isWebGL2===!0){let p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=p!==void 0?p.length:0,v=n.get(c);if(v===void 0||v.count!==g){let y=function(){ee.dispose(),n.delete(c),c.removeEventListener("dispose",y)};v!==void 0&&v.texture.dispose();let x=c.morphAttributes.position!==void 0,M=c.morphAttributes.normal!==void 0,C=c.morphAttributes.color!==void 0,E=c.morphAttributes.position||[],U=c.morphAttributes.normal||[],N=c.morphAttributes.color||[],T=0;x===!0&&(T=1),M===!0&&(T=2),C===!0&&(T=3);let b=c.attributes.position.count*T,F=1;b>t.maxTextureSize&&(F=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let G=new Float32Array(b*F*4*g),ee=new au(G,b,F,g);ee.type=mr,ee.needsUpdate=!0;let D=T*4;for(let z=0;z<g;z++){let W=E[z],$=U[z],re=N[z],Q=b*F*4*z;for(let _e=0;_e<W.count;_e++){let fe=_e*D;x===!0&&(s.fromBufferAttribute(W,_e),G[Q+fe+0]=s.x,G[Q+fe+1]=s.y,G[Q+fe+2]=s.z,G[Q+fe+3]=0),M===!0&&(s.fromBufferAttribute($,_e),G[Q+fe+4]=s.x,G[Q+fe+5]=s.y,G[Q+fe+6]=s.z,G[Q+fe+7]=0),C===!0&&(s.fromBufferAttribute(re,_e),G[Q+fe+8]=s.x,G[Q+fe+9]=s.y,G[Q+fe+10]=s.z,G[Q+fe+11]=re.itemSize===4?s.w:1)}}v={count:g,texture:ee,size:new xe(b,F)},n.set(c,v),c.addEventListener("dispose",y)}let m=0;for(let y=0;y<d.length;y++)m+=d[y];let f=c.morphTargetsRelative?1:1-m;u.getUniforms().setValue(e,"morphTargetBaseInfluence",f),u.getUniforms().setValue(e,"morphTargetInfluences",d),u.getUniforms().setValue(e,"morphTargetsTexture",v.texture,i),u.getUniforms().setValue(e,"morphTargetsTextureSize",v.size)}else{let p=d===void 0?0:d.length,g=r[c.id];if(g===void 0||g.length!==p){g=[];for(let x=0;x<p;x++)g[x]=[x,0];r[c.id]=g}for(let x=0;x<p;x++){let M=g[x];M[0]=x,M[1]=d[x]}g.sort(Rg);for(let x=0;x<8;x++)x<p&&g[x][1]?(o[x][0]=g[x][0],o[x][1]=g[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(Ag);let v=c.morphAttributes.position,m=c.morphAttributes.normal,f=0;for(let x=0;x<8;x++){let M=o[x],C=M[0],E=M[1];C!==Number.MAX_SAFE_INTEGER&&E?(v&&c.getAttribute("morphTarget"+x)!==v[C]&&c.setAttribute("morphTarget"+x,v[C]),m&&c.getAttribute("morphNormal"+x)!==m[C]&&c.setAttribute("morphNormal"+x,m[C]),a[x]=E,f+=E):(v&&c.hasAttribute("morphTarget"+x)===!0&&c.deleteAttribute("morphTarget"+x),m&&c.hasAttribute("morphNormal"+x)===!0&&c.deleteAttribute("morphNormal"+x),a[x]=0)}let y=c.morphTargetsRelative?1:1-f;u.getUniforms().setValue(e,"morphTargetBaseInfluence",y),u.getUniforms().setValue(e,"morphTargetInfluences",a)}}return{update:l}}function Pg(e,t,i,r){let a=new WeakMap;function n(l){let h=r.render.frame,c=l.geometry,u=t.get(l,c);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return u}function s(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:n,dispose:s}}var yu=class extends gi{constructor(e,t,i,r,a,n,s,o,l,h){if(h=h!==void 0?h:Hr,h!==Hr&&h!==La)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Hr&&(i=fr),i===void 0&&h===La&&(i=Br),super(null,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:oi,this.minFilter=o!==void 0?o:oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mu=new gi,Su=new yu(1,1);Su.compareFunction=Kc;var bu=new au,Tu=new ff,Eu=new vu,Xh=[],jh=[],qh=new Float32Array(16),Yh=new Float32Array(9),Zh=new Float32Array(4);function Da(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=Xh[a];if(n===void 0&&(n=new Float32Array(a),Xh[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Vt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Wt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function bs(e,t){let i=jh[t];i===void 0&&(i=new Int32Array(t),jh[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Lg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Ig(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Vt(i,t))return;e.uniform2fv(this.addr,t),Wt(i,t)}}function Ug(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Vt(i,t))return;e.uniform3fv(this.addr,t),Wt(i,t)}}function Dg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Vt(i,t))return;e.uniform4fv(this.addr,t),Wt(i,t)}}function Ng(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Vt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Wt(i,t)}else{if(Vt(i,r))return;Zh.set(r),e.uniformMatrix2fv(this.addr,!1,Zh),Wt(i,r)}}function Og(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Vt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Wt(i,t)}else{if(Vt(i,r))return;Yh.set(r),e.uniformMatrix3fv(this.addr,!1,Yh),Wt(i,r)}}function zg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Vt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Wt(i,t)}else{if(Vt(i,r))return;qh.set(r),e.uniformMatrix4fv(this.addr,!1,qh),Wt(i,r)}}function Fg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function Bg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Vt(i,t))return;e.uniform2iv(this.addr,t),Wt(i,t)}}function Hg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Vt(i,t))return;e.uniform3iv(this.addr,t),Wt(i,t)}}function kg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Vt(i,t))return;e.uniform4iv(this.addr,t),Wt(i,t)}}function Gg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Vg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Vt(i,t))return;e.uniform2uiv(this.addr,t),Wt(i,t)}}function Wg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Vt(i,t))return;e.uniform3uiv(this.addr,t),Wt(i,t)}}function Xg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Vt(i,t))return;e.uniform4uiv(this.addr,t),Wt(i,t)}}function jg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n=this.type===e.SAMPLER_2D_SHADOW?Su:Mu;i.setTexture2D(t||n,a)}function qg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Tu,a)}function Yg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||Eu,a)}function Zg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||bu,a)}function Jg(e){switch(e){case 5126:return Lg;case 35664:return Ig;case 35665:return Ug;case 35666:return Dg;case 35674:return Ng;case 35675:return Og;case 35676:return zg;case 5124:case 35670:return Fg;case 35667:case 35671:return Bg;case 35668:case 35672:return Hg;case 35669:case 35673:return kg;case 5125:return Gg;case 36294:return Vg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Zg}}function Kg(e,t){e.uniform1fv(this.addr,t)}function Qg(e,t){let i=Da(t,this.size,2);e.uniform2fv(this.addr,i)}function $g(e,t){let i=Da(t,this.size,3);e.uniform3fv(this.addr,i)}function e1(e,t){let i=Da(t,this.size,4);e.uniform4fv(this.addr,i)}function t1(e,t){let i=Da(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function i1(e,t){let i=Da(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function r1(e,t){let i=Da(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function a1(e,t){e.uniform1iv(this.addr,t)}function n1(e,t){e.uniform2iv(this.addr,t)}function s1(e,t){e.uniform3iv(this.addr,t)}function o1(e,t){e.uniform4iv(this.addr,t)}function l1(e,t){e.uniform1uiv(this.addr,t)}function h1(e,t){e.uniform2uiv(this.addr,t)}function c1(e,t){e.uniform3uiv(this.addr,t)}function u1(e,t){e.uniform4uiv(this.addr,t)}function d1(e,t,i){let r=this.cache,a=t.length,n=bs(i,a);Vt(r,n)||(e.uniform1iv(this.addr,n),Wt(r,n));for(let s=0;s!==a;++s)i.setTexture2D(t[s]||Mu,n[s])}function p1(e,t,i){let r=this.cache,a=t.length,n=bs(i,a);Vt(r,n)||(e.uniform1iv(this.addr,n),Wt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||Tu,n[s])}function f1(e,t,i){let r=this.cache,a=t.length,n=bs(i,a);Vt(r,n)||(e.uniform1iv(this.addr,n),Wt(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||Eu,n[s])}function m1(e,t,i){let r=this.cache,a=t.length,n=bs(i,a);Vt(r,n)||(e.uniform1iv(this.addr,n),Wt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||bu,n[s])}function g1(e){switch(e){case 5126:return Kg;case 35664:return Qg;case 35665:return $g;case 35666:return e1;case 35674:return t1;case 35675:return i1;case 35676:return r1;case 5124:case 35670:return a1;case 35667:case 35671:return n1;case 35668:case 35672:return s1;case 35669:case 35673:return o1;case 5125:return l1;case 36294:return h1;case 36295:return c1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return m1}}var v1=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Jg(t.type)}},_1=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g1(t.type)}},x1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},yo=/(\w+)(\])?(\[|\.)?/g;function Jh(e,t){e.seq.push(t),e.map[t.id]=t}function y1(e,t,i){let r=e.name,a=r.length;for(yo.lastIndex=0;;){let n=yo.exec(r),s=yo.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){Jh(i,h===void 0?new v1(o,e,t):new _1(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new x1(o),Jh(i,c)),i=c}}}var ss=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),n=e.getUniformLocation(t,a.name);y1(a,n,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function Kh(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var M1=37297,S1=0;function b1(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}function T1(e){let t=Rt.getPrimaries(Rt.workingColorSpace),i=Rt.getPrimaries(e),r;switch(t===i?r="":t===fs&&i===ps?r="LinearDisplayP3ToLinearSRGB":t===ps&&i===fs&&(r="LinearSRGBToLinearDisplayP3"),e){case ir:case Ss:return[r,"LinearTransferOETF"];case vt:case cl:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",e),[r,"LinearTransferOETF"]}}function Qh(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=e.getShaderInfoLog(t).trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+b1(e.getShaderSource(t),s)}else return a}function E1(e,t){let i=T1(t);return`vec4 ${e}( vec4 value ) { return ${i[0]}( ${i[1]}( value ) ); }`}function w1(e,t){let i;switch(t){case Sp:i="Linear";break;case bp:i="Reinhard";break;case Tp:i="OptimizedCineon";break;case Ep:i="ACESFilmic";break;case Ap:i="AgX";break;case wp:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function A1(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ba).join(`
`)}function R1(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ba).join(`
`)}function C1(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function P1(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function ba(e){return e!==""}function $h(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ec(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var L1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qo(e){return e.replace(L1,U1)}var I1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function U1(e,t){let i=ht[t];if(i===void 0){let r=I1.get(t);if(r!==void 0)i=ht[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Qo(i)}var D1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tc(e){return e.replace(D1,N1)}function N1(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function ic(e){let t="precision "+e.precision+` float;
precision `+e.precision+" int;";return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function O1(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Bc?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Jd?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Qi&&(t="SHADOWMAP_TYPE_VSM"),t}function z1(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ca:case Pa:t="ENVMAP_TYPE_CUBE";break;case Ms:t="ENVMAP_TYPE_CUBE_UV";break}return t}function F1(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Pa&&(t="ENVMAP_MODE_REFRACTION"),t}function B1(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Hc:t="ENVMAP_BLENDING_MULTIPLY";break;case yp:t="ENVMAP_BLENDING_MIX";break;case Mp:t="ENVMAP_BLENDING_ADD";break}return t}function H1(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function k1(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=O1(i),h=z1(i),c=F1(i),u=B1(i),d=H1(i),p=i.isWebGL2?"":A1(i),g=R1(i),v=C1(n),m=a.createProgram(),f,y,x=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(ba).join(`
`),f.length>0&&(f+=`
`),y=[p,"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(ba).join(`
`),y.length>0&&(y+=`
`)):(f=[ic(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors&&i.isWebGL2?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),y=[p,ic(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==vr?"#define TONE_MAPPING":"",i.toneMapping!==vr?ht.tonemapping_pars_fragment:"",i.toneMapping!==vr?w1("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,E1("linearToOutputTexel",i.outputColorSpace),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ba).join(`
`)),s=Qo(s),s=$h(s,i),s=ec(s,i),o=Qo(o),o=$h(o,i),o=ec(o,i),s=tc(s),o=tc(o),i.isWebGL2&&i.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,y=["precision mediump sampler2DArray;","#define varying in",i.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let M=x+f+s,C=x+y+o,E=Kh(a,a.VERTEX_SHADER,M),U=Kh(a,a.FRAGMENT_SHADER,C);a.attachShader(m,E),a.attachShader(m,U),i.index0AttributeName!==void 0?a.bindAttribLocation(m,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(m,0,"position"),a.linkProgram(m);function N(G){if(e.debug.checkShaderErrors){let ee=a.getProgramInfoLog(m).trim(),D=a.getShaderInfoLog(E).trim(),z=a.getShaderInfoLog(U).trim(),W=!0,$=!0;if(a.getProgramParameter(m,a.LINK_STATUS)===!1)if(W=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,m,E,U);else{let re=Qh(a,E,"vertex"),Q=Qh(a,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(m,a.VALIDATE_STATUS)+`

Program Info Log: `+ee+`
`+re+`
`+Q)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(D===""||z==="")&&($=!1);$&&(G.diagnostics={runnable:W,programLog:ee,vertexShader:{log:D,prefix:f},fragmentShader:{log:z,prefix:y}})}a.deleteShader(E),a.deleteShader(U),T=new ss(a,m),b=P1(a,m)}let T;this.getUniforms=function(){return T===void 0&&N(this),T};let b;this.getAttributes=function(){return b===void 0&&N(this),b};let F=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=a.getProgramParameter(m,M1)),F},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(m),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=S1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=U,this}var G1=0,V1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new W1(e),t.set(e,i)),i}},W1=class{constructor(e){this.id=G1++,this.code=e,this.usedTimes=0}};function X1(e,t,i,r,a,n,s){let o=new hu,l=new V1,h=[],c=a.isWebGL2,u=a.logarithmicDepthBuffer,d=a.vertexTextures,p=a.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return T===0?"uv":`uv${T}`}function m(T,b,F,G,ee){let D=G.fog,z=ee.geometry,W=T.isMeshStandardMaterial?G.environment:null,$=(T.isMeshStandardMaterial?i:t).get(T.envMap||W),re=$&&$.mapping===Ms?$.image.height:null,Q=g[T.type];T.precision!==null&&(p=a.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let _e=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,fe=_e!==void 0?_e.length:0,Y=0;z.morphAttributes.position!==void 0&&(Y=1),z.morphAttributes.normal!==void 0&&(Y=2),z.morphAttributes.color!==void 0&&(Y=3);let oe,Re,De,Fe;if(Q){let _t=Fi[Q];oe=_t.vertexShader,Re=_t.fragmentShader}else oe=T.vertexShader,Re=T.fragmentShader,l.update(T),De=l.getVertexShaderID(T),Fe=l.getFragmentShaderID(T);let Ae=e.getRenderTarget(),Ke=ee.isInstancedMesh===!0,Le=ee.isBatchedMesh===!0,$e=!!T.map,L=!!T.matcap,be=!!$,he=!!T.aoMap,ge=!!T.lightMap,q=!!T.bumpMap,ie=!!T.normalMap,ue=!!T.displacementMap,ce=!!T.emissiveMap,w=!!T.metalnessMap,_=!!T.roughnessMap,A=T.anisotropy>0,k=T.clearcoat>0,j=T.iridescence>0,J=T.sheen>0,Me=T.transmission>0,le=A&&!!T.anisotropyMap,de=k&&!!T.clearcoatMap,Se=k&&!!T.clearcoatNormalMap,Ce=k&&!!T.clearcoatRoughnessMap,ae=j&&!!T.iridescenceMap,I=j&&!!T.iridescenceThicknessMap,te=J&&!!T.sheenColorMap,se=J&&!!T.sheenRoughnessMap,pe=!!T.specularMap,Ee=!!T.specularColorMap,Oe=!!T.specularIntensityMap,ke=Me&&!!T.transmissionMap,at=Me&&!!T.thicknessMap,st=!!T.gradientMap,Z=!!T.alphaMap,P=T.alphaTest>0,Te=!!T.alphaHash,we=!!T.extensions,We=!!z.attributes.uv1,Ge=!!z.attributes.uv2,ut=!!z.attributes.uv3,Mt=vr;return T.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(Mt=e.toneMapping),{isWebGL2:c,shaderID:Q,shaderType:T.type,shaderName:T.name,vertexShader:oe,fragmentShader:Re,defines:T.defines,customVertexShaderID:De,customFragmentShaderID:Fe,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Le,instancing:Ke,instancingColor:Ke&&ee.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Ae===null?e.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:ir,map:$e,matcap:L,envMap:be,envMapMode:be&&$.mapping,envMapCubeUVHeight:re,aoMap:he,lightMap:ge,bumpMap:q,normalMap:ie,displacementMap:d&&ue,emissiveMap:ce,normalMapObjectSpace:ie&&T.normalMapType===Bp,normalMapTangentSpace:ie&&T.normalMapType===Jc,metalnessMap:w,roughnessMap:_,anisotropy:A,anisotropyMap:le,clearcoat:k,clearcoatMap:de,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,iridescence:j,iridescenceMap:ae,iridescenceThicknessMap:I,sheen:J,sheenColorMap:te,sheenRoughnessMap:se,specularMap:pe,specularColorMap:Ee,specularIntensityMap:Oe,transmission:Me,transmissionMap:ke,thicknessMap:at,gradientMap:st,opaque:T.transparent===!1&&T.blending===Aa,alphaMap:Z,alphaTest:P,alphaHash:Te,combine:T.combine,mapUv:$e&&v(T.map.channel),aoMapUv:he&&v(T.aoMap.channel),lightMapUv:ge&&v(T.lightMap.channel),bumpMapUv:q&&v(T.bumpMap.channel),normalMapUv:ie&&v(T.normalMap.channel),displacementMapUv:ue&&v(T.displacementMap.channel),emissiveMapUv:ce&&v(T.emissiveMap.channel),metalnessMapUv:w&&v(T.metalnessMap.channel),roughnessMapUv:_&&v(T.roughnessMap.channel),anisotropyMapUv:le&&v(T.anisotropyMap.channel),clearcoatMapUv:de&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:Se&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:I&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:te&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:se&&v(T.sheenRoughnessMap.channel),specularMapUv:pe&&v(T.specularMap.channel),specularColorMapUv:Ee&&v(T.specularColorMap.channel),specularIntensityMapUv:Oe&&v(T.specularIntensityMap.channel),transmissionMapUv:ke&&v(T.transmissionMap.channel),thicknessMapUv:at&&v(T.thicknessMap.channel),alphaMapUv:Z&&v(T.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ie||A),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,vertexUv1s:We,vertexUv2s:Ge,vertexUv3s:ut,pointsUvs:ee.isPoints===!0&&!!z.attributes.uv&&($e||Z),fog:!!D,useFog:T.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:ee.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Y,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:T.dithering,shadowMapEnabled:e.shadowMap.enabled&&F.length>0,shadowMapType:e.shadowMap.type,toneMapping:Mt,useLegacyLights:e._useLegacyLights,decodeVideoTexture:$e&&T.map.isVideoTexture===!0&&Rt.getTransfer(T.map.colorSpace)===Lt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Et,flipSided:T.side===li,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionDerivatives:we&&T.extensions.derivatives===!0,extensionFragDepth:we&&T.extensions.fragDepth===!0,extensionDrawBuffers:we&&T.extensions.drawBuffers===!0,extensionShaderTextureLOD:we&&T.extensions.shaderTextureLOD===!0,extensionClipCullDistance:we&&T.extensions.clipCullDistance&&r.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||r.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||r.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||r.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()}}function f(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let F in T.defines)b.push(F),b.push(T.defines[F]);return T.isRawShaderMaterial===!1&&(y(b,T),x(b,T),b.push(e.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function y(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function x(T,b){o.disableAll(),b.isWebGL2&&o.enable(0),b.supportsVertexTextures&&o.enable(1),b.instancing&&o.enable(2),b.instancingColor&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),T.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.skinning&&o.enable(4),b.morphTargets&&o.enable(5),b.morphNormals&&o.enable(6),b.morphColors&&o.enable(7),b.premultipliedAlpha&&o.enable(8),b.shadowMapEnabled&&o.enable(9),b.useLegacyLights&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),T.push(o.mask)}function M(T){let b=g[T.type],F;if(b){let G=Fi[b];F=Af.clone(G.uniforms)}else F=T.uniforms;return F}function C(T,b){let F;for(let G=0,ee=h.length;G<ee;G++){let D=h[G];if(D.cacheKey===b){F=D,++F.usedTimes;break}}return F===void 0&&(F=new k1(e,b,T,n),h.push(F)),F}function E(T){if(--T.usedTimes===0){let b=h.indexOf(T);h[b]=h[h.length-1],h.pop(),T.destroy()}}function U(T){l.remove(T)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:C,releaseProgram:E,releaseShaderCache:U,programs:h,dispose:N}}function j1(){let e=new WeakMap;function t(n){let s=e.get(n);return s===void 0&&(s={},e.set(n,s)),s}function i(n){e.delete(n)}function r(n,s,o){e.get(n)[s]=o}function a(){e=new WeakMap}return{get:t,remove:i,update:r,dispose:a}}function q1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function rc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function ac(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u,d,p,g,v,m){let f=e[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},e[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function o(u,d,p,g,v,m){let f=s(u,d,p,g,v,m);p.transmission>0?r.push(f):p.transparent===!0?a.push(f):i.push(f)}function l(u,d,p,g,v,m){let f=s(u,d,p,g,v,m);p.transmission>0?r.unshift(f):p.transparent===!0?a.unshift(f):i.unshift(f)}function h(u,d){i.length>1&&i.sort(u||q1),r.length>1&&r.sort(d||rc),a.length>1&&a.sort(d||rc)}function c(){for(let u=t,d=e.length;u<d;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:l,finish:c,sort:h}}function Y1(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new ac,e.set(r,[s])):a>=n.length?(s=new ac,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function Z1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new R,color:new dt};break;case"SpotLight":i={position:new R,direction:new R,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new R,color:new dt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new R,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":i={color:new dt,position:new R,halfWidth:new R,halfHeight:new R};break}return e[t.id]=i,i}}}function J1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var K1=0;function Q1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function $1(e,t){let i=new Z1,r=J1(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)a.probe.push(new R);let n=new R,s=new Yt,o=new Yt;function l(c,u){let d=0,p=0,g=0;for(let G=0;G<9;G++)a.probe[G].set(0,0,0);let v=0,m=0,f=0,y=0,x=0,M=0,C=0,E=0,U=0,N=0,T=0;c.sort(Q1);let b=u===!0?Math.PI:1;for(let G=0,ee=c.length;G<ee;G++){let D=c[G],z=D.color,W=D.intensity,$=D.distance,re=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=z.r*W*b,p+=z.g*W*b,g+=z.b*W*b;else if(D.isLightProbe){for(let Q=0;Q<9;Q++)a.probe[Q].addScaledVector(D.sh.coefficients[Q],W);T++}else if(D.isDirectionalLight){let Q=i.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity*b),D.castShadow){let _e=D.shadow,fe=r.get(D);fe.shadowBias=_e.bias,fe.shadowNormalBias=_e.normalBias,fe.shadowRadius=_e.radius,fe.shadowMapSize=_e.mapSize,a.directionalShadow[v]=fe,a.directionalShadowMap[v]=re,a.directionalShadowMatrix[v]=D.shadow.matrix,M++}a.directional[v]=Q,v++}else if(D.isSpotLight){let Q=i.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(z).multiplyScalar(W*b),Q.distance=$,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,a.spot[f]=Q;let _e=D.shadow;if(D.map&&(a.spotLightMap[U]=D.map,U++,_e.updateMatrices(D),D.castShadow&&N++),a.spotLightMatrix[f]=_e.matrix,D.castShadow){let fe=r.get(D);fe.shadowBias=_e.bias,fe.shadowNormalBias=_e.normalBias,fe.shadowRadius=_e.radius,fe.shadowMapSize=_e.mapSize,a.spotShadow[f]=fe,a.spotShadowMap[f]=re,E++}f++}else if(D.isRectAreaLight){let Q=i.get(D);Q.color.copy(z).multiplyScalar(W),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),a.rectArea[y]=Q,y++}else if(D.isPointLight){let Q=i.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity*b),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let _e=D.shadow,fe=r.get(D);fe.shadowBias=_e.bias,fe.shadowNormalBias=_e.normalBias,fe.shadowRadius=_e.radius,fe.shadowMapSize=_e.mapSize,fe.shadowCameraNear=_e.camera.near,fe.shadowCameraFar=_e.camera.far,a.pointShadow[m]=fe,a.pointShadowMap[m]=re,a.pointShadowMatrix[m]=D.shadow.matrix,C++}a.point[m]=Q,m++}else if(D.isHemisphereLight){let Q=i.get(D);Q.skyColor.copy(D.color).multiplyScalar(W*b),Q.groundColor.copy(D.groundColor).multiplyScalar(W*b),a.hemi[x]=Q,x++}}y>0&&(t.isWebGL2?e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Pe.LTC_FLOAT_1,a.rectAreaLTC2=Pe.LTC_FLOAT_2):(a.rectAreaLTC1=Pe.LTC_HALF_1,a.rectAreaLTC2=Pe.LTC_HALF_2):e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Pe.LTC_FLOAT_1,a.rectAreaLTC2=Pe.LTC_FLOAT_2):e.has("OES_texture_half_float_linear")===!0?(a.rectAreaLTC1=Pe.LTC_HALF_1,a.rectAreaLTC2=Pe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),a.ambient[0]=d,a.ambient[1]=p,a.ambient[2]=g;let F=a.hash;(F.directionalLength!==v||F.pointLength!==m||F.spotLength!==f||F.rectAreaLength!==y||F.hemiLength!==x||F.numDirectionalShadows!==M||F.numPointShadows!==C||F.numSpotShadows!==E||F.numSpotMaps!==U||F.numLightProbes!==T)&&(a.directional.length=v,a.spot.length=f,a.rectArea.length=y,a.point.length=m,a.hemi.length=x,a.directionalShadow.length=M,a.directionalShadowMap.length=M,a.pointShadow.length=C,a.pointShadowMap.length=C,a.spotShadow.length=E,a.spotShadowMap.length=E,a.directionalShadowMatrix.length=M,a.pointShadowMatrix.length=C,a.spotLightMatrix.length=E+U-N,a.spotLightMap.length=U,a.numSpotLightShadowsWithMaps=N,a.numLightProbes=T,F.directionalLength=v,F.pointLength=m,F.spotLength=f,F.rectAreaLength=y,F.hemiLength=x,F.numDirectionalShadows=M,F.numPointShadows=C,F.numSpotShadows=E,F.numSpotMaps=U,F.numLightProbes=T,a.version=K1++)}function h(c,u){let d=0,p=0,g=0,v=0,m=0,f=u.matrixWorldInverse;for(let y=0,x=c.length;y<x;y++){let M=c[y];if(M.isDirectionalLight){let C=a.directional[d];C.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(n),C.direction.transformDirection(f),d++}else if(M.isSpotLight){let C=a.spot[g];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(n),C.direction.transformDirection(f),g++}else if(M.isRectAreaLight){let C=a.rectArea[v];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(f),o.identity(),s.copy(M.matrixWorld),s.premultiply(f),o.extractRotation(s),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let C=a.point[p];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let C=a.hemi[m];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(f),m++}}}return{setup:l,setupView:h,state:a}}function nc(e,t){let i=new $1(e,t),r=[],a=[];function n(){r.length=0,a.length=0}function s(c){r.push(c)}function o(c){a.push(c)}function l(c){i.setup(r,c)}function h(c){i.setupView(r,c)}return{init:n,state:{lightsArray:r,shadowsArray:a,lights:i},setupLights:l,setupLightsView:h,pushLight:s,pushShadow:o}}function ev(e,t){let i=new WeakMap;function r(n,s=0){let o=i.get(n),l;return o===void 0?(l=new nc(e,t),i.set(n,[l])):s>=o.length?(l=new nc(e,t),o.push(l)):l=o[s],l}function a(){i=new WeakMap}return{get:r,dispose:a}}var tv=class extends Ua{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},iv=class extends Ua{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,av=`uniform sampler2D shadow_pass;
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
}`;function nv(e,t,i){let r=new pl,a=new xe,n=new xe,s=new ai,o=new tv({depthPacking:Fp}),l=new iv,h={},c=i.maxTextureSize,u={[br]:li,[li]:br,[Et]:Et},d=new Tr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:rv,fragmentShader:av}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new xt;g.setAttribute("position",new hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new et(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bc;let f=this.type;this.render=function(E,U,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let T=e.getRenderTarget(),b=e.getActiveCubeFace(),F=e.getActiveMipmapLevel(),G=e.state;G.setBlending(gr),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let ee=f!==Qi&&this.type===Qi,D=f===Qi&&this.type!==Qi;for(let z=0,W=E.length;z<W;z++){let $=E[z],re=$.shadow;if(re===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(re.autoUpdate===!1&&re.needsUpdate===!1)continue;a.copy(re.mapSize);let Q=re.getFrameExtents();if(a.multiply(Q),n.copy(re.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/Q.x),a.x=n.x*Q.x,re.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/Q.y),a.y=n.y*Q.y,re.mapSize.y=n.y)),re.map===null||ee===!0||D===!0){let fe=this.type!==Qi?{minFilter:oi,magFilter:oi}:{};re.map!==null&&re.map.dispose(),re.map=new Gr(a.x,a.y,fe),re.map.texture.name=$.name+".shadowMap",re.camera.updateProjectionMatrix()}e.setRenderTarget(re.map),e.clear();let _e=re.getViewportCount();for(let fe=0;fe<_e;fe++){let Y=re.getViewport(fe);s.set(n.x*Y.x,n.y*Y.y,n.x*Y.z,n.y*Y.w),G.viewport(s),re.updateMatrices($,fe),r=re.getFrustum(),M(U,N,re.camera,$,this.type)}re.isPointLightShadow!==!0&&this.type===Qi&&y(re,N),re.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(T,b,F)};function y(E,U){let N=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Gr(a.x,a.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(U,null,N,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(U,null,N,p,v,null)}function x(E,U,N,T){let b=null,F=N.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)b=F;else if(b=N.isPointLight===!0?l:o,e.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let G=b.uuid,ee=U.uuid,D=h[G];D===void 0&&(D={},h[G]=D);let z=D[ee];z===void 0&&(z=b.clone(),D[ee]=z,U.addEventListener("dispose",C)),b=z}if(b.visible=U.visible,b.wireframe=U.wireframe,T===Qi?b.side=U.shadowSide!==null?U.shadowSide:U.side:b.side=U.shadowSide!==null?U.shadowSide:u[U.side],b.alphaMap=U.alphaMap,b.alphaTest=U.alphaTest,b.map=U.map,b.clipShadows=U.clipShadows,b.clippingPlanes=U.clippingPlanes,b.clipIntersection=U.clipIntersection,b.displacementMap=U.displacementMap,b.displacementScale=U.displacementScale,b.displacementBias=U.displacementBias,b.wireframeLinewidth=U.wireframeLinewidth,b.linewidth=U.linewidth,N.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let G=e.properties.get(b);G.light=N}return b}function M(E,U,N,T,b){if(E.visible===!1)return;if(E.layers.test(U.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Qi)&&(!E.frustumCulled||r.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,E.matrixWorld);let G=t.update(E),ee=E.material;if(Array.isArray(ee)){let D=G.groups;for(let z=0,W=D.length;z<W;z++){let $=D[z],re=ee[$.materialIndex];if(re&&re.visible){let Q=x(E,re,T,b);E.onBeforeShadow(e,E,U,N,G,Q,$),e.renderBufferDirect(N,null,G,Q,E,$),E.onAfterShadow(e,E,U,N,G,Q,$)}}}else if(ee.visible){let D=x(E,ee,T,b);E.onBeforeShadow(e,E,U,N,G,D,null),e.renderBufferDirect(N,null,G,D,E,null),E.onAfterShadow(e,E,U,N,G,D,null)}}let F=E.children;for(let G=0,ee=F.length;G<ee;G++)M(F[G],U,N,T,b)}function C(E){E.target.removeEventListener("dispose",C);for(let U in h){let N=h[U],T=E.target.uuid;T in N&&(N[T].dispose(),delete N[T])}}}function sv(e,t,i){let r=i.isWebGL2;function a(){let P=!1,Te=new ai,we=null,We=new ai(0,0,0,0);return{setMask:function(Ge){we!==Ge&&!P&&(e.colorMask(Ge,Ge,Ge,Ge),we=Ge)},setLocked:function(Ge){P=Ge},setClear:function(Ge,ut,Mt,_t,Jt){Jt===!0&&(Ge*=_t,ut*=_t,Mt*=_t),Te.set(Ge,ut,Mt,_t),We.equals(Te)===!1&&(e.clearColor(Ge,ut,Mt,_t),We.copy(Te))},reset:function(){P=!1,we=null,We.set(-1,0,0,0)}}}function n(){let P=!1,Te=null,we=null,We=null;return{setTest:function(Ge){Ge?Le(e.DEPTH_TEST):$e(e.DEPTH_TEST)},setMask:function(Ge){Te!==Ge&&!P&&(e.depthMask(Ge),Te=Ge)},setFunc:function(Ge){if(we!==Ge){switch(Ge){case pp:e.depthFunc(e.NEVER);break;case fp:e.depthFunc(e.ALWAYS);break;case mp:e.depthFunc(e.LESS);break;case hs:e.depthFunc(e.LEQUAL);break;case gp:e.depthFunc(e.EQUAL);break;case vp:e.depthFunc(e.GEQUAL);break;case _p:e.depthFunc(e.GREATER);break;case xp:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}we=Ge}},setLocked:function(Ge){P=Ge},setClear:function(Ge){We!==Ge&&(e.clearDepth(Ge),We=Ge)},reset:function(){P=!1,Te=null,we=null,We=null}}}function s(){let P=!1,Te=null,we=null,We=null,Ge=null,ut=null,Mt=null,_t=null,Jt=null;return{setTest:function(ct){P||(ct?Le(e.STENCIL_TEST):$e(e.STENCIL_TEST))},setMask:function(ct){Te!==ct&&!P&&(e.stencilMask(ct),Te=ct)},setFunc:function(ct,wi,X){(we!==ct||We!==wi||Ge!==X)&&(e.stencilFunc(ct,wi,X),we=ct,We=wi,Ge=X)},setOp:function(ct,wi,X){(ut!==ct||Mt!==wi||_t!==X)&&(e.stencilOp(ct,wi,X),ut=ct,Mt=wi,_t=X)},setLocked:function(ct){P=ct},setClear:function(ct){Jt!==ct&&(e.clearStencil(ct),Jt=ct)},reset:function(){P=!1,Te=null,we=null,We=null,Ge=null,ut=null,Mt=null,_t=null,Jt=null}}}let o=new a,l=new n,h=new s,c=new WeakMap,u=new WeakMap,d={},p={},g=new WeakMap,v=[],m=null,f=!1,y=null,x=null,M=null,C=null,E=null,U=null,N=null,T=new dt(0,0,0),b=0,F=!1,G=null,ee=null,D=null,z=null,W=null,$=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,Q=0,_e=e.getParameter(e.VERSION);_e.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(_e)[1]),re=Q>=1):_e.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(_e)[1]),re=Q>=2);let fe=null,Y={},oe=e.getParameter(e.SCISSOR_BOX),Re=e.getParameter(e.VIEWPORT),De=new ai().fromArray(oe),Fe=new ai().fromArray(Re);function Ae(P,Te,we,We){let Ge=new Uint8Array(4),ut=e.createTexture();e.bindTexture(P,ut),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Mt=0;Mt<we;Mt++)r&&(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)?e.texImage3D(Te,0,e.RGBA,1,1,We,0,e.RGBA,e.UNSIGNED_BYTE,Ge):e.texImage2D(Te+Mt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ge);return ut}let Ke={};Ke[e.TEXTURE_2D]=Ae(e.TEXTURE_2D,e.TEXTURE_2D,1),Ke[e.TEXTURE_CUBE_MAP]=Ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(Ke[e.TEXTURE_2D_ARRAY]=Ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ke[e.TEXTURE_3D]=Ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Le(e.DEPTH_TEST),l.setFunc(hs),ce(!1),w(Fl),Le(e.CULL_FACE),ie(gr);function Le(P){d[P]!==!0&&(e.enable(P),d[P]=!0)}function $e(P){d[P]!==!1&&(e.disable(P),d[P]=!1)}function L(P,Te){return p[P]!==Te?(e.bindFramebuffer(P,Te),p[P]=Te,r&&(P===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=Te),P===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=Te)),!0):!1}function be(P,Te){let we=v,We=!1;if(P)if(we=g.get(Te),we===void 0&&(we=[],g.set(Te,we)),P.isWebGLMultipleRenderTargets){let Ge=P.texture;if(we.length!==Ge.length||we[0]!==e.COLOR_ATTACHMENT0){for(let ut=0,Mt=Ge.length;ut<Mt;ut++)we[ut]=e.COLOR_ATTACHMENT0+ut;we.length=Ge.length,We=!0}}else we[0]!==e.COLOR_ATTACHMENT0&&(we[0]=e.COLOR_ATTACHMENT0,We=!0);else we[0]!==e.BACK&&(we[0]=e.BACK,We=!0);We&&(i.isWebGL2?e.drawBuffers(we):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(we))}function he(P){return m!==P?(e.useProgram(P),m=P,!0):!1}let ge={[Nr]:e.FUNC_ADD,[Qd]:e.FUNC_SUBTRACT,[$d]:e.FUNC_REVERSE_SUBTRACT};if(r)ge[Gl]=e.MIN,ge[Vl]=e.MAX;else{let P=t.get("EXT_blend_minmax");P!==null&&(ge[Gl]=P.MIN_EXT,ge[Vl]=P.MAX_EXT)}let q={[ep]:e.ZERO,[tp]:e.ONE,[ip]:e.SRC_COLOR,[Vo]:e.SRC_ALPHA,[lp]:e.SRC_ALPHA_SATURATE,[sp]:e.DST_COLOR,[ap]:e.DST_ALPHA,[rp]:e.ONE_MINUS_SRC_COLOR,[Wo]:e.ONE_MINUS_SRC_ALPHA,[op]:e.ONE_MINUS_DST_COLOR,[np]:e.ONE_MINUS_DST_ALPHA,[hp]:e.CONSTANT_COLOR,[cp]:e.ONE_MINUS_CONSTANT_COLOR,[up]:e.CONSTANT_ALPHA,[dp]:e.ONE_MINUS_CONSTANT_ALPHA};function ie(P,Te,we,We,Ge,ut,Mt,_t,Jt,ct){if(P===gr){f===!0&&($e(e.BLEND),f=!1);return}if(f===!1&&(Le(e.BLEND),f=!0),P!==Kd){if(P!==y||ct!==F){if((x!==Nr||E!==Nr)&&(e.blendEquation(e.FUNC_ADD),x=Nr,E=Nr),ct)switch(P){case Aa:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Bl:e.blendFunc(e.ONE,e.ONE);break;case Hl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case kl:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Aa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Bl:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Hl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case kl:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}M=null,C=null,U=null,N=null,T.set(0,0,0),b=0,y=P,F=ct}return}Ge=Ge||Te,ut=ut||we,Mt=Mt||We,(Te!==x||Ge!==E)&&(e.blendEquationSeparate(ge[Te],ge[Ge]),x=Te,E=Ge),(we!==M||We!==C||ut!==U||Mt!==N)&&(e.blendFuncSeparate(q[we],q[We],q[ut],q[Mt]),M=we,C=We,U=ut,N=Mt),(_t.equals(T)===!1||Jt!==b)&&(e.blendColor(_t.r,_t.g,_t.b,Jt),T.copy(_t),b=Jt),y=P,F=!1}function ue(P,Te){P.side===Et?$e(e.CULL_FACE):Le(e.CULL_FACE);let we=P.side===li;Te&&(we=!we),ce(we),P.blending===Aa&&P.transparent===!1?ie(gr):ie(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),l.setFunc(P.depthFunc),l.setTest(P.depthTest),l.setMask(P.depthWrite),o.setMask(P.colorWrite);let We=P.stencilWrite;h.setTest(We),We&&(h.setMask(P.stencilWriteMask),h.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),h.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),A(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Le(e.SAMPLE_ALPHA_TO_COVERAGE):$e(e.SAMPLE_ALPHA_TO_COVERAGE)}function ce(P){G!==P&&(P?e.frontFace(e.CW):e.frontFace(e.CCW),G=P)}function w(P){P!==Yd?(Le(e.CULL_FACE),P!==ee&&(P===Fl?e.cullFace(e.BACK):P===Zd?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):$e(e.CULL_FACE),ee=P}function _(P){P!==D&&(re&&e.lineWidth(P),D=P)}function A(P,Te,we){P?(Le(e.POLYGON_OFFSET_FILL),(z!==Te||W!==we)&&(e.polygonOffset(Te,we),z=Te,W=we)):$e(e.POLYGON_OFFSET_FILL)}function k(P){P?Le(e.SCISSOR_TEST):$e(e.SCISSOR_TEST)}function j(P){P===void 0&&(P=e.TEXTURE0+$-1),fe!==P&&(e.activeTexture(P),fe=P)}function J(P,Te,we){we===void 0&&(fe===null?we=e.TEXTURE0+$-1:we=fe);let We=Y[we];We===void 0&&(We={type:void 0,texture:void 0},Y[we]=We),(We.type!==P||We.texture!==Te)&&(fe!==we&&(e.activeTexture(we),fe=we),e.bindTexture(P,Te||Ke[P]),We.type=P,We.texture=Te)}function Me(){let P=Y[fe];P!==void 0&&P.type!==void 0&&(e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function le(){try{e.compressedTexImage2D.apply(e,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function de(){try{e.compressedTexImage3D.apply(e,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Se(){try{e.texSubImage2D.apply(e,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ce(){try{e.texSubImage3D.apply(e,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ae(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function I(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function te(){try{e.texStorage2D.apply(e,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function se(){try{e.texStorage3D.apply(e,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pe(){try{e.texImage2D.apply(e,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ee(){try{e.texImage3D.apply(e,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Oe(P){De.equals(P)===!1&&(e.scissor(P.x,P.y,P.z,P.w),De.copy(P))}function ke(P){Fe.equals(P)===!1&&(e.viewport(P.x,P.y,P.z,P.w),Fe.copy(P))}function at(P,Te){let we=u.get(Te);we===void 0&&(we=new WeakMap,u.set(Te,we));let We=we.get(P);We===void 0&&(We=e.getUniformBlockIndex(Te,P.name),we.set(P,We))}function st(P,Te){let we=u.get(Te).get(P);c.get(Te)!==we&&(e.uniformBlockBinding(Te,we,P.__bindingPointIndex),c.set(Te,we))}function Z(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),r===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},fe=null,Y={},p={},g=new WeakMap,v=[],m=null,f=!1,y=null,x=null,M=null,C=null,E=null,U=null,N=null,T=new dt(0,0,0),b=0,F=!1,G=null,ee=null,D=null,z=null,W=null,De.set(0,0,e.canvas.width,e.canvas.height),Fe.set(0,0,e.canvas.width,e.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:Le,disable:$e,bindFramebuffer:L,drawBuffers:be,useProgram:he,setBlending:ie,setMaterial:ue,setFlipSided:ce,setCullFace:w,setLineWidth:_,setPolygonOffset:A,setScissorTest:k,activeTexture:j,bindTexture:J,unbindTexture:Me,compressedTexImage2D:le,compressedTexImage3D:de,texImage2D:pe,texImage3D:Ee,updateUBOMapping:at,uniformBlockBinding:st,texStorage2D:te,texStorage3D:se,texSubImage2D:Se,texSubImage3D:Ce,compressedTexSubImage2D:ae,compressedTexSubImage3D:I,scissor:Oe,viewport:ke,reset:Z}}function ov(e,t,i,r,a,n,s){let o=a.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return p?new OffscreenCanvas(w,_):vs("canvas")}function v(w,_,A,k){let j=1;if((w.width>k||w.height>k)&&(j=k/Math.max(w.width,w.height)),j<1||_===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let J=_?gs:Math.floor,Me=J(j*w.width),le=J(j*w.height);u===void 0&&(u=g(Me,le));let de=A?g(Me,le):u;return de.width=Me,de.height=le,de.getContext("2d").drawImage(w,0,0,Me,le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+Me+"x"+le+")."),de}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function m(w){return Jo(w.width)&&Jo(w.height)}function f(w){return o?!1:w.wrapS!==Li||w.wrapT!==Li||w.minFilter!==oi&&w.minFilter!==Mi}function y(w,_){return w.generateMipmaps&&_&&w.minFilter!==oi&&w.minFilter!==Mi}function x(w){e.generateMipmap(w)}function M(w,_,A,k,j=!1){if(o===!1)return _;if(w!==null){if(e[w]!==void 0)return e[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let J=_;if(_===e.RED&&(A===e.FLOAT&&(J=e.R32F),A===e.HALF_FLOAT&&(J=e.R16F),A===e.UNSIGNED_BYTE&&(J=e.R8)),_===e.RED_INTEGER&&(A===e.UNSIGNED_BYTE&&(J=e.R8UI),A===e.UNSIGNED_SHORT&&(J=e.R16UI),A===e.UNSIGNED_INT&&(J=e.R32UI),A===e.BYTE&&(J=e.R8I),A===e.SHORT&&(J=e.R16I),A===e.INT&&(J=e.R32I)),_===e.RG&&(A===e.FLOAT&&(J=e.RG32F),A===e.HALF_FLOAT&&(J=e.RG16F),A===e.UNSIGNED_BYTE&&(J=e.RG8)),_===e.RGBA){let Me=j?ds:Rt.getTransfer(k);A===e.FLOAT&&(J=e.RGBA32F),A===e.HALF_FLOAT&&(J=e.RGBA16F),A===e.UNSIGNED_BYTE&&(J=Me===Lt?e.SRGB8_ALPHA8:e.RGBA8),A===e.UNSIGNED_SHORT_4_4_4_4&&(J=e.RGBA4),A===e.UNSIGNED_SHORT_5_5_5_1&&(J=e.RGB5_A1)}return(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function C(w,_,A){return y(w,A)===!0||w.isFramebufferTexture&&w.minFilter!==oi&&w.minFilter!==Mi?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function E(w){return w===oi||w===Wl||w===Xs?e.NEAREST:e.LINEAR}function U(w){let _=w.target;_.removeEventListener("dispose",U),T(_),_.isVideoTexture&&c.delete(_)}function N(w){let _=w.target;_.removeEventListener("dispose",N),F(_)}function T(w){let _=r.get(w);if(_.__webglInit===void 0)return;let A=w.source,k=d.get(A);if(k){let j=k[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(w),Object.keys(k).length===0&&d.delete(A)}r.remove(w)}function b(w){let _=r.get(w);e.deleteTexture(_.__webglTexture);let A=w.source,k=d.get(A);delete k[_.__cacheKey],s.memory.textures--}function F(w){let _=w.texture,A=r.get(w),k=r.get(_);if(k.__webglTexture!==void 0&&(e.deleteTexture(k.__webglTexture),s.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let J=0;J<A.__webglFramebuffer[j].length;J++)e.deleteFramebuffer(A.__webglFramebuffer[j][J]);else e.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)e.deleteFramebuffer(A.__webglFramebuffer[j]);else e.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&e.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&e.deleteRenderbuffer(A.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let j=0,J=_.length;j<J;j++){let Me=r.get(_[j]);Me.__webglTexture&&(e.deleteTexture(Me.__webglTexture),s.memory.textures--),r.remove(_[j])}r.remove(_),r.remove(w)}let G=0;function ee(){G=0}function D(){let w=G;return w>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+a.maxTextures),G+=1,w}function z(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function W(w,_){let A=r.get(w);if(w.isVideoTexture&&ue(w),w.isRenderTargetTexture===!1&&w.version>0&&A.__version!==w.version){let k=w.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{De(A,w,_);return}}i.bindTexture(e.TEXTURE_2D,A.__webglTexture,e.TEXTURE0+_)}function $(w,_){let A=r.get(w);if(w.version>0&&A.__version!==w.version){De(A,w,_);return}i.bindTexture(e.TEXTURE_2D_ARRAY,A.__webglTexture,e.TEXTURE0+_)}function re(w,_){let A=r.get(w);if(w.version>0&&A.__version!==w.version){De(A,w,_);return}i.bindTexture(e.TEXTURE_3D,A.__webglTexture,e.TEXTURE0+_)}function Q(w,_){let A=r.get(w);if(w.version>0&&A.__version!==w.version){Fe(A,w,_);return}i.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+_)}let _e={[Gi]:e.REPEAT,[Li]:e.CLAMP_TO_EDGE,[qo]:e.MIRRORED_REPEAT},fe={[oi]:e.NEAREST,[Wl]:e.NEAREST_MIPMAP_NEAREST,[Xs]:e.NEAREST_MIPMAP_LINEAR,[Mi]:e.LINEAR,[Rp]:e.LINEAR_MIPMAP_NEAREST,[on]:e.LINEAR_MIPMAP_LINEAR},Y={[Hp]:e.NEVER,[jp]:e.ALWAYS,[kp]:e.LESS,[Kc]:e.LEQUAL,[Gp]:e.EQUAL,[Xp]:e.GEQUAL,[Vp]:e.GREATER,[Wp]:e.NOTEQUAL};function oe(w,_,A){if(A?(e.texParameteri(w,e.TEXTURE_WRAP_S,_e[_.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,_e[_.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,_e[_.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,fe[_.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,fe[_.minFilter])):(e.texParameteri(w,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(w,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(_.wrapS!==Li||_.wrapT!==Li)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),e.texParameteri(w,e.TEXTURE_MAG_FILTER,E(_.magFilter)),e.texParameteri(w,e.TEXTURE_MIN_FILTER,E(_.minFilter)),_.minFilter!==oi&&_.minFilter!==Mi&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),_.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,Y[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let k=t.get("EXT_texture_filter_anisotropic");if(_.magFilter===oi||_.minFilter!==Xs&&_.minFilter!==on||_.type===mr&&t.has("OES_texture_float_linear")===!1||o===!1&&_.type===ln&&t.has("OES_texture_half_float_linear")===!1)return;(_.anisotropy>1||r.get(_).__currentAnisotropy)&&(e.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,a.getMaxAnisotropy())),r.get(_).__currentAnisotropy=_.anisotropy)}}function Re(w,_){let A=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",U));let k=_.source,j=d.get(k);j===void 0&&(j={},d.set(k,j));let J=z(_);if(J!==w.__cacheKey){j[J]===void 0&&(j[J]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,A=!0),j[J].usedTimes++;let Me=j[w.__cacheKey];Me!==void 0&&(j[w.__cacheKey].usedTimes--,Me.usedTimes===0&&b(_)),w.__cacheKey=J,w.__webglTexture=j[J].texture}return A}function De(w,_,A){let k=e.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(k=e.TEXTURE_2D_ARRAY),_.isData3DTexture&&(k=e.TEXTURE_3D);let j=Re(w,_),J=_.source;i.bindTexture(k,w.__webglTexture,e.TEXTURE0+A);let Me=r.get(J);if(J.version!==Me.__version||j===!0){i.activeTexture(e.TEXTURE0+A);let le=Rt.getPrimaries(Rt.workingColorSpace),de=_.colorSpace===Si?null:Rt.getPrimaries(_.colorSpace),Se=_.colorSpace===Si||le===de?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ce=f(_)&&m(_.image)===!1,ae=v(_.image,Ce,!1,a.maxTextureSize);ae=ce(_,ae);let I=m(ae)||o,te=n.convert(_.format,_.colorSpace),se=n.convert(_.type),pe=M(_.internalFormat,te,se,_.colorSpace,_.isVideoTexture);oe(k,_,I);let Ee,Oe=_.mipmaps,ke=o&&_.isVideoTexture!==!0&&pe!==Yc,at=Me.__version===void 0||j===!0,st=C(_,ae,I);if(_.isDepthTexture)pe=e.DEPTH_COMPONENT,o?_.type===mr?pe=e.DEPTH_COMPONENT32F:_.type===fr?pe=e.DEPTH_COMPONENT24:_.type===Br?pe=e.DEPTH24_STENCIL8:pe=e.DEPTH_COMPONENT16:_.type===mr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===Hr&&pe===e.DEPTH_COMPONENT&&_.type!==hl&&_.type!==fr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=fr,se=n.convert(_.type)),_.format===La&&pe===e.DEPTH_COMPONENT&&(pe=e.DEPTH_STENCIL,_.type!==Br&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=Br,se=n.convert(_.type))),at&&(ke?i.texStorage2D(e.TEXTURE_2D,1,pe,ae.width,ae.height):i.texImage2D(e.TEXTURE_2D,0,pe,ae.width,ae.height,0,te,se,null));else if(_.isDataTexture)if(Oe.length>0&&I){ke&&at&&i.texStorage2D(e.TEXTURE_2D,st,pe,Oe[0].width,Oe[0].height);for(let Z=0,P=Oe.length;Z<P;Z++)Ee=Oe[Z],ke?i.texSubImage2D(e.TEXTURE_2D,Z,0,0,Ee.width,Ee.height,te,se,Ee.data):i.texImage2D(e.TEXTURE_2D,Z,pe,Ee.width,Ee.height,0,te,se,Ee.data);_.generateMipmaps=!1}else ke?(at&&i.texStorage2D(e.TEXTURE_2D,st,pe,ae.width,ae.height),i.texSubImage2D(e.TEXTURE_2D,0,0,0,ae.width,ae.height,te,se,ae.data)):i.texImage2D(e.TEXTURE_2D,0,pe,ae.width,ae.height,0,te,se,ae.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ke&&at&&i.texStorage3D(e.TEXTURE_2D_ARRAY,st,pe,Oe[0].width,Oe[0].height,ae.depth);for(let Z=0,P=Oe.length;Z<P;Z++)Ee=Oe[Z],_.format!==Ii?te!==null?ke?i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,Ee.width,Ee.height,ae.depth,te,Ee.data,0,0):i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,pe,Ee.width,Ee.height,ae.depth,0,Ee.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?i.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,Ee.width,Ee.height,ae.depth,te,se,Ee.data):i.texImage3D(e.TEXTURE_2D_ARRAY,Z,pe,Ee.width,Ee.height,ae.depth,0,te,se,Ee.data)}else{ke&&at&&i.texStorage2D(e.TEXTURE_2D,st,pe,Oe[0].width,Oe[0].height);for(let Z=0,P=Oe.length;Z<P;Z++)Ee=Oe[Z],_.format!==Ii?te!==null?ke?i.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,Ee.width,Ee.height,te,Ee.data):i.compressedTexImage2D(e.TEXTURE_2D,Z,pe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?i.texSubImage2D(e.TEXTURE_2D,Z,0,0,Ee.width,Ee.height,te,se,Ee.data):i.texImage2D(e.TEXTURE_2D,Z,pe,Ee.width,Ee.height,0,te,se,Ee.data)}else if(_.isDataArrayTexture)ke?(at&&i.texStorage3D(e.TEXTURE_2D_ARRAY,st,pe,ae.width,ae.height,ae.depth),i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,te,se,ae.data)):i.texImage3D(e.TEXTURE_2D_ARRAY,0,pe,ae.width,ae.height,ae.depth,0,te,se,ae.data);else if(_.isData3DTexture)ke?(at&&i.texStorage3D(e.TEXTURE_3D,st,pe,ae.width,ae.height,ae.depth),i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,te,se,ae.data)):i.texImage3D(e.TEXTURE_3D,0,pe,ae.width,ae.height,ae.depth,0,te,se,ae.data);else if(_.isFramebufferTexture){if(at)if(ke)i.texStorage2D(e.TEXTURE_2D,st,pe,ae.width,ae.height);else{let Z=ae.width,P=ae.height;for(let Te=0;Te<st;Te++)i.texImage2D(e.TEXTURE_2D,Te,pe,Z,P,0,te,se,null),Z>>=1,P>>=1}}else if(Oe.length>0&&I){ke&&at&&i.texStorage2D(e.TEXTURE_2D,st,pe,Oe[0].width,Oe[0].height);for(let Z=0,P=Oe.length;Z<P;Z++)Ee=Oe[Z],ke?i.texSubImage2D(e.TEXTURE_2D,Z,0,0,te,se,Ee):i.texImage2D(e.TEXTURE_2D,Z,pe,te,se,Ee);_.generateMipmaps=!1}else ke?(at&&i.texStorage2D(e.TEXTURE_2D,st,pe,ae.width,ae.height),i.texSubImage2D(e.TEXTURE_2D,0,0,0,te,se,ae)):i.texImage2D(e.TEXTURE_2D,0,pe,te,se,ae);y(_,I)&&x(k),Me.__version=J.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Fe(w,_,A){if(_.image.length!==6)return;let k=Re(w,_),j=_.source;i.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+A);let J=r.get(j);if(j.version!==J.__version||k===!0){i.activeTexture(e.TEXTURE0+A);let Me=Rt.getPrimaries(Rt.workingColorSpace),le=_.colorSpace===Si?null:Rt.getPrimaries(_.colorSpace),de=_.colorSpace===Si||Me===le?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Se=_.isCompressedTexture||_.image[0].isCompressedTexture,Ce=_.image[0]&&_.image[0].isDataTexture,ae=[];for(let Z=0;Z<6;Z++)!Se&&!Ce?ae[Z]=v(_.image[Z],!1,!0,a.maxCubemapSize):ae[Z]=Ce?_.image[Z].image:_.image[Z],ae[Z]=ce(_,ae[Z]);let I=ae[0],te=m(I)||o,se=n.convert(_.format,_.colorSpace),pe=n.convert(_.type),Ee=M(_.internalFormat,se,pe,_.colorSpace),Oe=o&&_.isVideoTexture!==!0,ke=J.__version===void 0||k===!0,at=C(_,I,te);oe(e.TEXTURE_CUBE_MAP,_,te);let st;if(Se){Oe&&ke&&i.texStorage2D(e.TEXTURE_CUBE_MAP,at,Ee,I.width,I.height);for(let Z=0;Z<6;Z++){st=ae[Z].mipmaps;for(let P=0;P<st.length;P++){let Te=st[P];_.format!==Ii?se!==null?Oe?i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,P,0,0,Te.width,Te.height,se,Te.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,P,Ee,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,P,0,0,Te.width,Te.height,se,pe,Te.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,P,Ee,Te.width,Te.height,0,se,pe,Te.data)}}}else{st=_.mipmaps,Oe&&ke&&(st.length>0&&at++,i.texStorage2D(e.TEXTURE_CUBE_MAP,at,Ee,ae[0].width,ae[0].height));for(let Z=0;Z<6;Z++)if(Ce){Oe?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ae[Z].width,ae[Z].height,se,pe,ae[Z].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ee,ae[Z].width,ae[Z].height,0,se,pe,ae[Z].data);for(let P=0;P<st.length;P++){let Te=st[P].image[Z].image;Oe?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,P+1,0,0,Te.width,Te.height,se,pe,Te.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,P+1,Ee,Te.width,Te.height,0,se,pe,Te.data)}}else{Oe?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,se,pe,ae[Z]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ee,se,pe,ae[Z]);for(let P=0;P<st.length;P++){let Te=st[P];Oe?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,P+1,0,0,se,pe,Te.image[Z]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,P+1,Ee,se,pe,Te.image[Z])}}}y(_,te)&&x(e.TEXTURE_CUBE_MAP),J.__version=j.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Ae(w,_,A,k,j,J){let Me=n.convert(A.format,A.colorSpace),le=n.convert(A.type),de=M(A.internalFormat,Me,le,A.colorSpace);if(!r.get(_).__hasExternalTextures){let Se=Math.max(1,_.width>>J),Ce=Math.max(1,_.height>>J);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?i.texImage3D(j,J,de,Se,Ce,_.depth,0,Me,le,null):i.texImage2D(j,J,de,Se,Ce,0,Me,le,null)}i.bindFramebuffer(e.FRAMEBUFFER,w),ie(_)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,k,j,r.get(A).__webglTexture,0,q(_)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,k,j,r.get(A).__webglTexture,J),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Ke(w,_,A){if(e.bindRenderbuffer(e.RENDERBUFFER,w),_.depthBuffer&&!_.stencilBuffer){let k=o===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(A||ie(_)){let j=_.depthTexture;j&&j.isDepthTexture&&(j.type===mr?k=e.DEPTH_COMPONENT32F:j.type===fr&&(k=e.DEPTH_COMPONENT24));let J=q(_);ie(_)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,J,k,_.width,_.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,J,k,_.width,_.height)}else e.renderbufferStorage(e.RENDERBUFFER,k,_.width,_.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,w)}else if(_.depthBuffer&&_.stencilBuffer){let k=q(_);A&&ie(_)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,k,e.DEPTH24_STENCIL8,_.width,_.height):ie(_)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,k,e.DEPTH24_STENCIL8,_.width,_.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,w)}else{let k=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let j=0;j<k.length;j++){let J=k[j],Me=n.convert(J.format,J.colorSpace),le=n.convert(J.type),de=M(J.internalFormat,Me,le,J.colorSpace),Se=q(_);A&&ie(_)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se,de,_.width,_.height):ie(_)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se,de,_.width,_.height):e.renderbufferStorage(e.RENDERBUFFER,de,_.width,_.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Le(w,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),W(_.depthTexture,0);let A=r.get(_.depthTexture).__webglTexture,k=q(_);if(_.depthTexture.format===Hr)ie(_)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,A,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,A,0);else if(_.depthTexture.format===La)ie(_)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,A,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,A,0);else throw new Error("Unknown depthTexture format")}function $e(w){let _=r.get(w),A=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!_.__autoAllocateDepthBuffer){if(A)throw new Error("target.depthTexture not supported in Cube render targets");Le(_.__webglFramebuffer,w)}else if(A){_.__webglDepthbuffer=[];for(let k=0;k<6;k++)i.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[k]),_.__webglDepthbuffer[k]=e.createRenderbuffer(),Ke(_.__webglDepthbuffer[k],w,!1)}else i.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer=e.createRenderbuffer(),Ke(_.__webglDepthbuffer,w,!1);i.bindFramebuffer(e.FRAMEBUFFER,null)}function L(w,_,A){let k=r.get(w);_!==void 0&&Ae(k.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),A!==void 0&&$e(w)}function be(w){let _=w.texture,A=r.get(w),k=r.get(_);w.addEventListener("dispose",N),w.isWebGLMultipleRenderTargets!==!0&&(k.__webglTexture===void 0&&(k.__webglTexture=e.createTexture()),k.__version=_.version,s.memory.textures++);let j=w.isWebGLCubeRenderTarget===!0,J=w.isWebGLMultipleRenderTargets===!0,Me=m(w)||o;if(j){A.__webglFramebuffer=[];for(let le=0;le<6;le++)if(o&&_.mipmaps&&_.mipmaps.length>0){A.__webglFramebuffer[le]=[];for(let de=0;de<_.mipmaps.length;de++)A.__webglFramebuffer[le][de]=e.createFramebuffer()}else A.__webglFramebuffer[le]=e.createFramebuffer()}else{if(o&&_.mipmaps&&_.mipmaps.length>0){A.__webglFramebuffer=[];for(let le=0;le<_.mipmaps.length;le++)A.__webglFramebuffer[le]=e.createFramebuffer()}else A.__webglFramebuffer=e.createFramebuffer();if(J)if(a.drawBuffers){let le=w.texture;for(let de=0,Se=le.length;de<Se;de++){let Ce=r.get(le[de]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=e.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&ie(w)===!1){let le=J?_:[_];A.__webglMultisampledFramebuffer=e.createFramebuffer(),A.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let de=0;de<le.length;de++){let Se=le[de];A.__webglColorRenderbuffer[de]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,A.__webglColorRenderbuffer[de]);let Ce=n.convert(Se.format,Se.colorSpace),ae=n.convert(Se.type),I=M(Se.internalFormat,Ce,ae,Se.colorSpace,w.isXRRenderTarget===!0),te=q(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,te,I,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,A.__webglColorRenderbuffer[de])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(A.__webglDepthRenderbuffer=e.createRenderbuffer(),Ke(A.__webglDepthRenderbuffer,w,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(j){i.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture),oe(e.TEXTURE_CUBE_MAP,_,Me);for(let le=0;le<6;le++)if(o&&_.mipmaps&&_.mipmaps.length>0)for(let de=0;de<_.mipmaps.length;de++)Ae(A.__webglFramebuffer[le][de],w,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+le,de);else Ae(A.__webglFramebuffer[le],w,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);y(_,Me)&&x(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(J){let le=w.texture;for(let de=0,Se=le.length;de<Se;de++){let Ce=le[de],ae=r.get(Ce);i.bindTexture(e.TEXTURE_2D,ae.__webglTexture),oe(e.TEXTURE_2D,Ce,Me),Ae(A.__webglFramebuffer,w,Ce,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,0),y(Ce,Me)&&x(e.TEXTURE_2D)}i.unbindTexture()}else{let le=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?le=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),i.bindTexture(le,k.__webglTexture),oe(le,_,Me),o&&_.mipmaps&&_.mipmaps.length>0)for(let de=0;de<_.mipmaps.length;de++)Ae(A.__webglFramebuffer[de],w,_,e.COLOR_ATTACHMENT0,le,de);else Ae(A.__webglFramebuffer,w,_,e.COLOR_ATTACHMENT0,le,0);y(_,Me)&&x(le),i.unbindTexture()}w.depthBuffer&&$e(w)}function he(w){let _=m(w)||o,A=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let k=0,j=A.length;k<j;k++){let J=A[k];if(y(J,_)){let Me=w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,le=r.get(J).__webglTexture;i.bindTexture(Me,le),x(Me),i.unbindTexture()}}}function ge(w){if(o&&w.samples>0&&ie(w)===!1){let _=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],A=w.width,k=w.height,j=e.COLOR_BUFFER_BIT,J=[],Me=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=r.get(w),de=w.isWebGLMultipleRenderTargets===!0;if(de)for(let Se=0;Se<_.length;Se++)i.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let Se=0;Se<_.length;Se++){J.push(e.COLOR_ATTACHMENT0+Se),w.depthBuffer&&J.push(Me);let Ce=le.__ignoreDepthValues!==void 0?le.__ignoreDepthValues:!1;if(Ce===!1&&(w.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),de&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,le.__webglColorRenderbuffer[Se]),Ce===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[Me]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[Me])),de){let ae=r.get(_[Se]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ae,0)}e.blitFramebuffer(0,0,A,k,0,0,A,k,j,e.NEAREST),h&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,J)}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),de)for(let Se=0;Se<_.length;Se++){i.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.RENDERBUFFER,le.__webglColorRenderbuffer[Se]);let Ce=r.get(_[Se]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.TEXTURE_2D,Ce,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}}function q(w){return Math.min(a.maxSamples,w.samples)}function ie(w){let _=r.get(w);return o&&w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ue(w){let _=s.render.frame;c.get(w)!==_&&(c.set(w,_),w.update())}function ce(w,_){let A=w.colorSpace,k=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Zo||A!==ir&&A!==Si&&(Rt.getTransfer(A)===Lt?o===!1?t.has("EXT_sRGB")===!0&&k===Ii?(w.format=Zo,w.minFilter=Mi,w.generateMipmaps=!1):_=tu.sRGBToLinear(_):(k!==Ii||j!==_r)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",A)),_}this.allocateTextureUnit=D,this.resetTextureUnits=ee,this.setTexture2D=W,this.setTexture2DArray=$,this.setTexture3D=re,this.setTextureCube=Q,this.rebindTextures=L,this.setupRenderTarget=be,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=ie}function lv(e,t,i){let r=i.isWebGL2;function a(n,s=Si){let o,l=Rt.getTransfer(s);if(n===_r)return e.UNSIGNED_BYTE;if(n===Vc)return e.UNSIGNED_SHORT_4_4_4_4;if(n===Wc)return e.UNSIGNED_SHORT_5_5_5_1;if(n===Cp)return e.BYTE;if(n===Pp)return e.SHORT;if(n===hl)return e.UNSIGNED_SHORT;if(n===Gc)return e.INT;if(n===fr)return e.UNSIGNED_INT;if(n===mr)return e.FLOAT;if(n===ln)return r?e.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(n===Lp)return e.ALPHA;if(n===Ii)return e.RGBA;if(n===Ip)return e.LUMINANCE;if(n===Up)return e.LUMINANCE_ALPHA;if(n===Hr)return e.DEPTH_COMPONENT;if(n===La)return e.DEPTH_STENCIL;if(n===Zo)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(n===Dp)return e.RED;if(n===Xc)return e.RED_INTEGER;if(n===Np)return e.RG;if(n===jc)return e.RG_INTEGER;if(n===qc)return e.RGBA_INTEGER;if(n===js||n===qs||n===Ys||n===Zs)if(l===Lt)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===js)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ys)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===js)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qs)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ys)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zs)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===jl||n===ql||n===Yl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Xl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ql)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yc)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===Zl||n===Jl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Zl)return l===Lt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Jl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kl||n===Ql||n===$l||n===eh||n===th||n===ih||n===rh||n===ah||n===nh||n===sh||n===oh||n===lh||n===hh||n===ch)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Kl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ql)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$l)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eh)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===th)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ih)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rh)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ah)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nh)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sh)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oh)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lh)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hh)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ch)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Js||n===uh||n===dh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Js)return l===Lt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Op||n===ph||n===fh||n===mh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Js)return o.COMPRESSED_RED_RGTC1_EXT;if(n===ph)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Br?r?e.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):e[n]!==void 0?e[n]:null}return{convert:a}}var hv=class extends Pi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Be=class extends ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},cv={type:"move"},Mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let g of e.hand.values()){let v=t.getJointPose(g,i),m=this._getHandJoint(l,g);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(cv)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Be;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},uv=class extends Xr{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,u=null,d=null,p=null,g=t.getContextAttributes(),v=null,m=null,f=[],y=[],x=new xe,M=null,C=new Pi;C.layers.enable(1),C.viewport=new ai;let E=new Pi;E.layers.enable(2),E.viewport=new ai;let U=[C,E],N=new hv;N.layers.enable(1),N.layers.enable(2);let T=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let oe=f[Y];return oe===void 0&&(oe=new Mo,f[Y]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Y){let oe=f[Y];return oe===void 0&&(oe=new Mo,f[Y]=oe),oe.getGripSpace()},this.getHand=function(Y){let oe=f[Y];return oe===void 0&&(oe=new Mo,f[Y]=oe),oe.getHandSpace()};function F(Y){let oe=y.indexOf(Y.inputSource);if(oe===-1)return;let Re=f[oe];Re!==void 0&&(Re.update(Y.inputSource,Y.frame,l||n),Re.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",ee);for(let Y=0;Y<f.length;Y++){let oe=y[Y];oe!==null&&(y[Y]=null,f[Y].disconnect(oe))}T=null,b=null,e.setRenderTarget(v),d=null,u=null,c=null,r=null,m=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",G),r.addEventListener("inputsourceschange",ee),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let oe={antialias:r.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new Gr(d.framebufferWidth,d.framebufferHeight,{format:Ii,type:_r,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let oe=null,Re=null,De=null;g.depth&&(De=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=g.stencil?La:Hr,Re=g.stencil?Br:fr);let Fe={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:a};c=new XRWebGLBinding(r,t),u=c.createProjectionLayer(Fe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),m=new Gr(u.textureWidth,u.textureHeight,{format:Ii,type:_r,depthTexture:new yu(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});let Ae=e.properties.get(m);Ae.__ignoreDepthValues=u.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),fe.setContext(r),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function ee(Y){for(let oe=0;oe<Y.removed.length;oe++){let Re=Y.removed[oe],De=y.indexOf(Re);De>=0&&(y[De]=null,f[De].disconnect(Re))}for(let oe=0;oe<Y.added.length;oe++){let Re=Y.added[oe],De=y.indexOf(Re);if(De===-1){for(let Ae=0;Ae<f.length;Ae++)if(Ae>=y.length){y.push(Re),De=Ae;break}else if(y[Ae]===null){y[Ae]=Re,De=Ae;break}if(De===-1)break}let Fe=f[De];Fe&&Fe.connect(Re)}}let D=new R,z=new R;function W(Y,oe,Re){D.setFromMatrixPosition(oe.matrixWorld),z.setFromMatrixPosition(Re.matrixWorld);let De=D.distanceTo(z),Fe=oe.projectionMatrix.elements,Ae=Re.projectionMatrix.elements,Ke=Fe[14]/(Fe[10]-1),Le=Fe[14]/(Fe[10]+1),$e=(Fe[9]+1)/Fe[5],L=(Fe[9]-1)/Fe[5],be=(Fe[8]-1)/Fe[0],he=(Ae[8]+1)/Ae[0],ge=Ke*be,q=Ke*he,ie=De/(-be+he),ue=ie*-be;oe.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ue),Y.translateZ(ie),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert();let ce=Ke+ie,w=Le+ie,_=ge-ue,A=q+(De-ue),k=$e*Le/w*ce,j=L*Le/w*ce;Y.projectionMatrix.makePerspective(_,A,k,j,ce,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}function $(Y,oe){oe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(oe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;N.near=E.near=C.near=Y.near,N.far=E.far=C.far=Y.far,(T!==N.near||b!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),T=N.near,b=N.far);let oe=Y.parent,Re=N.cameras;$(N,oe);for(let De=0;De<Re.length;De++)$(Re[De],oe);Re.length===2?W(N,C,E):N.projectionMatrix.copy(C.projectionMatrix),re(Y,N,oe)};function re(Y,oe,Re){Re===null?Y.matrix.copy(oe.matrixWorld):(Y.matrix.copy(Re.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(oe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=hn*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(Y){o=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)};let Q=null;function _e(Y,oe){if(h=oe.getViewerPose(l||n),p=oe,h!==null){let Re=h.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let De=!1;Re.length!==N.cameras.length&&(N.cameras.length=0,De=!0);for(let Fe=0;Fe<Re.length;Fe++){let Ae=Re[Fe],Ke=null;if(d!==null)Ke=d.getViewport(Ae);else{let $e=c.getViewSubImage(u,Ae);Ke=$e.viewport,Fe===0&&(e.setRenderTargetTextures(m,$e.colorTexture,u.ignoreDepthValues?void 0:$e.depthStencilTexture),e.setRenderTarget(m))}let Le=U[Fe];Le===void 0&&(Le=new Pi,Le.layers.enable(Fe),Le.viewport=new ai,U[Fe]=Le),Le.matrix.fromArray(Ae.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Ae.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Fe===0&&(N.matrix.copy(Le.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),De===!0&&N.cameras.push(Le)}}for(let Re=0;Re<f.length;Re++){let De=y[Re],Fe=f[Re];De!==null&&Fe!==void 0&&Fe.update(De,oe,l||n)}Q&&Q(Y,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),p=null}let fe=new _u;fe.setAnimationLoop(_e),this.setAnimationLoop=function(Y){Q=Y},this.dispose=function(){}}};function dv(e,t){function i(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function r(m,f){f.color.getRGB(m.fogColor.value,mu(e)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,y,x,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?n(m,f):f.isMeshToonMaterial?(n(m,f),u(m,f)):f.isMeshPhongMaterial?(n(m,f),c(m,f)):f.isMeshStandardMaterial?(n(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(n(m,f),g(m,f)):f.isMeshDepthMaterial?n(m,f):f.isMeshDistanceMaterial?(n(m,f),v(m,f)):f.isMeshNormalMaterial?n(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,x):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,i(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===li&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,i(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===li&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,i(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,i(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=t.get(f).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;let x=e._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*x,i(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=x*.5,f.map&&(m.map.value=f.map,i(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,m.roughnessMapTransform)),t.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===li&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function pv(e,t,i,r){let a={},n={},s=[],o=i.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,x){let M=x.program;r.uniformBlockBinding(y,M)}function h(y,x){let M=a[y.id];M===void 0&&(g(y),M=c(y),a[y.id]=M,y.addEventListener("dispose",m));let C=x.program;r.updateUBOMapping(y,C);let E=t.render.frame;n[y.id]!==E&&(d(y),n[y.id]=E)}function c(y){let x=u();y.__bindingPointIndex=x;let M=e.createBuffer(),C=y.__size,E=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,C,E),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,M),M}function u(){for(let y=0;y<o;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=a[y.id],M=y.uniforms,C=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let E=0,U=M.length;E<U;E++){let N=Array.isArray(M[E])?M[E]:[M[E]];for(let T=0,b=N.length;T<b;T++){let F=N[T];if(p(F,E,T,C)===!0){let G=F.__offset,ee=Array.isArray(F.value)?F.value:[F.value],D=0;for(let z=0;z<ee.length;z++){let W=ee[z],$=v(W);typeof W=="number"||typeof W=="boolean"?(F.__data[0]=W,e.bufferSubData(e.UNIFORM_BUFFER,G+D,F.__data)):W.isMatrix3?(F.__data[0]=W.elements[0],F.__data[1]=W.elements[1],F.__data[2]=W.elements[2],F.__data[3]=0,F.__data[4]=W.elements[3],F.__data[5]=W.elements[4],F.__data[6]=W.elements[5],F.__data[7]=0,F.__data[8]=W.elements[6],F.__data[9]=W.elements[7],F.__data[10]=W.elements[8],F.__data[11]=0):(W.toArray(F.__data,D),D+=$.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,G,F.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(y,x,M,C){let E=y.value,U=x+"_"+M;if(C[U]===void 0)return typeof E=="number"||typeof E=="boolean"?C[U]=E:C[U]=E.clone(),!0;{let N=C[U];if(typeof E=="number"||typeof E=="boolean"){if(N!==E)return C[U]=E,!0}else if(N.equals(E)===!1)return N.copy(E),!0}return!1}function g(y){let x=y.uniforms,M=0,C=16;for(let U=0,N=x.length;U<N;U++){let T=Array.isArray(x[U])?x[U]:[x[U]];for(let b=0,F=T.length;b<F;b++){let G=T[b],ee=Array.isArray(G.value)?G.value:[G.value];for(let D=0,z=ee.length;D<z;D++){let W=ee[D],$=v(W),re=M%C;re!==0&&C-re<$.boundary&&(M+=C-re),G.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=M,M+=$.storage}}}let E=M%C;return E>0&&(M+=C-E),y.__size=M,y.__cache={},this}function v(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let M=s.indexOf(x.__bindingPointIndex);s.splice(M,1),e.deleteBuffer(a[x.id]),delete a[x.id],delete n[x.id]}function f(){for(let y in a)e.deleteBuffer(a[y]);s=[],a={},n={}}return{bind:l,update:h,dispose:f}}var wu=class{constructor(e={}){let{canvas:t=hf(),context:i=null,depth:r=!0,stencil:a=!0,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=n;let d=new Uint32Array(4),p=new Int32Array(4),g=null,v=null,m=[],f=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vt,this._useLegacyLights=!1,this.toneMapping=vr,this.toneMappingExposure=1;let y=this,x=!1,M=0,C=0,E=null,U=-1,N=null,T=new ai,b=new ai,F=null,G=new dt(0),ee=0,D=t.width,z=t.height,W=1,$=null,re=null,Q=new ai(0,0,D,z),_e=new ai(0,0,D,z),fe=!1,Y=new pl,oe=!1,Re=!1,De=null,Fe=new Yt,Ae=new xe,Ke=new R,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function $e(){return E===null?W:1}let L=i;function be(S,H){for(let O=0;O<S.length;O++){let B=S[O],V=t.getContext(B,H);if(V!==null)return V}return null}try{let S={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",Z,!1),t.addEventListener("webglcontextcreationerror",P,!1),L===null){let H=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&H.shift(),L=be(H,S),L===null)throw be(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let he,ge,q,ie,ue,ce,w,_,A,k,j,J,Me,le,de,Se,Ce,ae,I,te,se,pe,Ee,Oe;function ke(){he=new bg(L),ge=new vg(L,he,e),he.init(ge),pe=new lv(L,he,ge),q=new sv(L,he,ge),ie=new wg(L),ue=new j1,ce=new ov(L,he,q,ue,ge,pe,ie),w=new xg(y),_=new Sg(y),A=new Df(L,ge),Ee=new mg(L,he,A,ge),k=new Tg(L,A,ie,Ee),j=new Pg(L,k,A,ie),I=new Cg(L,ge,ce),Se=new _g(ue),J=new X1(y,w,_,he,ge,Ee,Se),Me=new dv(y,ue),le=new Y1,de=new ev(he,ge),ae=new fg(y,w,_,q,j,u,o),Ce=new nv(y,j,ge),Oe=new pv(L,ie,ge,q),te=new gg(L,he,ie,ge),se=new Eg(L,he,ie,ge),ie.programs=J.programs,y.capabilities=ge,y.extensions=he,y.properties=ue,y.renderLists=le,y.shadowMap=Ce,y.state=q,y.info=ie}ke();let at=new uv(y,L);this.xr=at,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=he.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=he.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(D,z,!1))},this.getSize=function(S){return S.set(D,z)},this.setSize=function(S,H,O=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=S,z=H,t.width=Math.floor(S*W),t.height=Math.floor(H*W),O===!0&&(t.style.width=S+"px",t.style.height=H+"px"),this.setViewport(0,0,S,H)},this.getDrawingBufferSize=function(S){return S.set(D*W,z*W).floor()},this.setDrawingBufferSize=function(S,H,O){D=S,z=H,W=O,t.width=Math.floor(S*O),t.height=Math.floor(H*O),this.setViewport(0,0,S,H)},this.getCurrentViewport=function(S){return S.copy(T)},this.getViewport=function(S){return S.copy(Q)},this.setViewport=function(S,H,O,B){S.isVector4?Q.set(S.x,S.y,S.z,S.w):Q.set(S,H,O,B),q.viewport(T.copy(Q).multiplyScalar(W).floor())},this.getScissor=function(S){return S.copy(_e)},this.setScissor=function(S,H,O,B){S.isVector4?_e.set(S.x,S.y,S.z,S.w):_e.set(S,H,O,B),q.scissor(b.copy(_e).multiplyScalar(W).floor())},this.getScissorTest=function(){return fe},this.setScissorTest=function(S){q.setScissorTest(fe=S)},this.setOpaqueSort=function(S){$=S},this.setTransparentSort=function(S){re=S},this.getClearColor=function(S){return S.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor.apply(ae,arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha.apply(ae,arguments)},this.clear=function(S=!0,H=!0,O=!0){let B=0;if(S){let V=!1;if(E!==null){let me=E.texture.format;V=me===qc||me===jc||me===Xc}if(V){let me=E.texture.type,Ue=me===_r||me===fr||me===hl||me===Br||me===Vc||me===Wc,Ie=ae.getClearColor(),Je=ae.getClearAlpha(),je=Ie.r,qe=Ie.g,Qe=Ie.b;Ue?(d[0]=je,d[1]=qe,d[2]=Qe,d[3]=Je,L.clearBufferuiv(L.COLOR,0,d)):(p[0]=je,p[1]=qe,p[2]=Qe,p[3]=Je,L.clearBufferiv(L.COLOR,0,p))}else B|=L.COLOR_BUFFER_BIT}H&&(B|=L.DEPTH_BUFFER_BIT),O&&(B|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Z,!1),t.removeEventListener("webglcontextcreationerror",P,!1),le.dispose(),de.dispose(),ue.dispose(),w.dispose(),_.dispose(),j.dispose(),Ee.dispose(),Oe.dispose(),J.dispose(),at.dispose(),at.removeEventListener("sessionstart",_t),at.removeEventListener("sessionend",Jt),De&&(De.dispose(),De=null),ct.stop()};function st(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Z(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let S=ie.autoReset,H=Ce.enabled,O=Ce.autoUpdate,B=Ce.needsUpdate,V=Ce.type;ke(),ie.autoReset=S,Ce.enabled=H,Ce.autoUpdate=O,Ce.needsUpdate=B,Ce.type=V}function P(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Te(S){let H=S.target;H.removeEventListener("dispose",Te),we(H)}function we(S){We(S),ue.remove(S)}function We(S){let H=ue.get(S).programs;H!==void 0&&(H.forEach(function(O){J.releaseProgram(O)}),S.isShaderMaterial&&J.releaseShaderCache(S))}this.renderBufferDirect=function(S,H,O,B,V,me){H===null&&(H=Le);let Ue=V.isMesh&&V.matrixWorld.determinant()<0,Ie=He(S,H,O,B,V);q.setMaterial(B,Ue);let Je=O.index,je=1;if(B.wireframe===!0){if(Je=k.getWireframeAttribute(O),Je===void 0)return;je=2}let qe=O.drawRange,Qe=O.attributes.position,St=qe.start*je,ot=(qe.start+qe.count)*je;me!==null&&(St=Math.max(St,me.start*je),ot=Math.min(ot,(me.start+me.count)*je)),Je!==null?(St=Math.max(St,0),ot=Math.min(ot,Je.count)):Qe!=null&&(St=Math.max(St,0),ot=Math.min(ot,Qe.count));let Ct=ot-St;if(Ct<0||Ct===1/0)return;Ee.setup(V,B,Ie,O,Je);let Kt,bt=te;if(Je!==null&&(Kt=A.get(Je),bt=se,bt.setIndex(Kt)),V.isMesh)B.wireframe===!0?(q.setLineWidth(B.wireframeLinewidth*$e()),bt.setMode(L.LINES)):bt.setMode(L.TRIANGLES);else if(V.isLine){let lt=B.linewidth;lt===void 0&&(lt=1),q.setLineWidth(lt*$e()),V.isLineSegments?bt.setMode(L.LINES):V.isLineLoop?bt.setMode(L.LINE_LOOP):bt.setMode(L.LINE_STRIP)}else V.isPoints?bt.setMode(L.POINTS):V.isSprite&&bt.setMode(L.TRIANGLES);if(V.isBatchedMesh)bt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)bt.renderInstances(St,Ct,V.count);else if(O.isInstancedBufferGeometry){let lt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Hs=Math.min(O.instanceCount,lt);bt.renderInstances(St,Ct,Hs)}else bt.render(St,Ct)};function Ge(S,H,O){S.transparent===!0&&S.side===Et&&S.forceSinglePass===!1?(S.side=li,S.needsUpdate=!0,ze(S,H,O),S.side=br,S.needsUpdate=!0,ze(S,H,O),S.side=Et):ze(S,H,O)}this.compile=function(S,H,O=null){O===null&&(O=S),v=de.get(O),v.init(),f.push(v),O.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(v.pushLight(V),V.castShadow&&v.pushShadow(V))}),S!==O&&S.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(v.pushLight(V),V.castShadow&&v.pushShadow(V))}),v.setupLights(y._useLegacyLights);let B=new Set;return S.traverse(function(V){let me=V.material;if(me)if(Array.isArray(me))for(let Ue=0;Ue<me.length;Ue++){let Ie=me[Ue];Ge(Ie,O,V),B.add(Ie)}else Ge(me,O,V),B.add(me)}),f.pop(),v=null,B},this.compileAsync=function(S,H,O=null){let B=this.compile(S,H,O);return new Promise(V=>{function me(){if(B.forEach(function(Ue){ue.get(Ue).currentProgram.isReady()&&B.delete(Ue)}),B.size===0){V(S);return}setTimeout(me,10)}he.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let ut=null;function Mt(S){ut&&ut(S)}function _t(){ct.stop()}function Jt(){ct.start()}let ct=new _u;ct.setAnimationLoop(Mt),typeof self<"u"&&ct.setContext(self),this.setAnimationLoop=function(S){ut=S,at.setAnimationLoop(S),S===null?ct.stop():ct.start()},at.addEventListener("sessionstart",_t),at.addEventListener("sessionend",Jt),this.render=function(S,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(H),H=at.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,H,E),v=de.get(S,f.length),v.init(),f.push(v),Fe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Y.setFromProjectionMatrix(Fe),Re=this.localClippingEnabled,oe=Se.init(this.clippingPlanes,Re),g=le.get(S,m.length),g.init(),m.push(g),wi(S,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort($,re),this.info.render.frame++,oe===!0&&Se.beginShadows();let O=v.state.shadowsArray;if(Ce.render(O,S,H),oe===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset(),ae.render(g,S),v.setupLights(y._useLegacyLights),H.isArrayCamera){let B=H.cameras;for(let V=0,me=B.length;V<me;V++){let Ue=B[V];X(g,S,Ue,Ue.viewport)}}else X(g,S,H);E!==null&&(ce.updateMultisampleRenderTarget(E),ce.updateRenderTargetMipmap(E)),S.isScene===!0&&S.onAfterRender(y,S,H),Ee.resetDefaultState(),U=-1,N=null,f.pop(),f.length>0?v=f[f.length-1]:v=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function wi(S,H,O,B){if(S.visible===!1)return;if(S.layers.test(H.layers)){if(S.isGroup)O=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(H);else if(S.isLight)v.pushLight(S),S.castShadow&&v.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Y.intersectsSprite(S)){B&&Ke.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Fe);let me=j.update(S),Ue=S.material;Ue.visible&&g.push(S,me,Ue,O,Ke.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Y.intersectsObject(S))){let me=j.update(S),Ue=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ke.copy(S.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ke.copy(me.boundingSphere.center)),Ke.applyMatrix4(S.matrixWorld).applyMatrix4(Fe)),Array.isArray(Ue)){let Ie=me.groups;for(let Je=0,je=Ie.length;Je<je;Je++){let qe=Ie[Je],Qe=Ue[qe.materialIndex];Qe&&Qe.visible&&g.push(S,me,Qe,O,Ke.z,qe)}}else Ue.visible&&g.push(S,me,Ue,O,Ke.z,null)}}let V=S.children;for(let me=0,Ue=V.length;me<Ue;me++)wi(V[me],H,O,B)}function X(S,H,O,B){let V=S.opaque,me=S.transmissive,Ue=S.transparent;v.setupLightsView(O),oe===!0&&Se.setGlobalState(y.clippingPlanes,O),me.length>0&&K(V,me,H,O),B&&q.viewport(T.copy(B)),V.length>0&&ve(V,H,O),me.length>0&&ve(me,H,O),Ue.length>0&&ve(Ue,H,O),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function K(S,H,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;let V=ge.isWebGL2;De===null&&(De=new Gr(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")?ln:_r,minFilter:on,samples:V?4:0})),y.getDrawingBufferSize(Ae),V?De.setSize(Ae.x,Ae.y):De.setSize(gs(Ae.x),gs(Ae.y));let me=y.getRenderTarget();y.setRenderTarget(De),y.getClearColor(G),ee=y.getClearAlpha(),ee<1&&y.setClearColor(16777215,.5),y.clear();let Ue=y.toneMapping;y.toneMapping=vr,ve(S,O,B),ce.updateMultisampleRenderTarget(De),ce.updateRenderTargetMipmap(De);let Ie=!1;for(let Je=0,je=H.length;Je<je;Je++){let qe=H[Je],Qe=qe.object,St=qe.geometry,ot=qe.material,Ct=qe.group;if(ot.side===Et&&Qe.layers.test(B.layers)){let Kt=ot.side;ot.side=li,ot.needsUpdate=!0,Ne(Qe,O,B,St,ot,Ct),ot.side=Kt,ot.needsUpdate=!0,Ie=!0}}Ie===!0&&(ce.updateMultisampleRenderTarget(De),ce.updateRenderTargetMipmap(De)),y.setRenderTarget(me),y.setClearColor(G,ee),y.toneMapping=Ue}function ve(S,H,O){let B=H.isScene===!0?H.overrideMaterial:null;for(let V=0,me=S.length;V<me;V++){let Ue=S[V],Ie=Ue.object,Je=Ue.geometry,je=B===null?Ue.material:B,qe=Ue.group;Ie.layers.test(O.layers)&&Ne(Ie,H,O,Je,je,qe)}}function Ne(S,H,O,B,V,me){S.onBeforeRender(y,H,O,B,V,me),S.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(y,H,O,B,S,me),V.transparent===!0&&V.side===Et&&V.forceSinglePass===!1?(V.side=li,V.needsUpdate=!0,y.renderBufferDirect(O,H,B,V,S,me),V.side=br,V.needsUpdate=!0,y.renderBufferDirect(O,H,B,V,S,me),V.side=Et):y.renderBufferDirect(O,H,B,V,S,me),S.onAfterRender(y,H,O,B,V,me)}function ze(S,H,O){H.isScene!==!0&&(H=Le);let B=ue.get(S),V=v.state.lights,me=v.state.shadowsArray,Ue=V.state.version,Ie=J.getParameters(S,V.state,me,H,O),Je=J.getProgramCacheKey(Ie),je=B.programs;B.environment=S.isMeshStandardMaterial?H.environment:null,B.fog=H.fog,B.envMap=(S.isMeshStandardMaterial?_:w).get(S.envMap||B.environment),je===void 0&&(S.addEventListener("dispose",Te),je=new Map,B.programs=je);let qe=je.get(Je);if(qe!==void 0){if(B.currentProgram===qe&&B.lightsStateVersion===Ue)return tt(S,Ie),qe}else Ie.uniforms=J.getUniforms(S),S.onBuild(O,Ie,y),S.onBeforeCompile(Ie,y),qe=J.acquireProgram(Ie,Je),je.set(Je,qe),B.uniforms=Ie.uniforms;let Qe=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Qe.clippingPlanes=Se.uniform),tt(S,Ie),B.needsLights=nt(S),B.lightsStateVersion=Ue,B.needsLights&&(Qe.ambientLightColor.value=V.state.ambient,Qe.lightProbe.value=V.state.probe,Qe.directionalLights.value=V.state.directional,Qe.directionalLightShadows.value=V.state.directionalShadow,Qe.spotLights.value=V.state.spot,Qe.spotLightShadows.value=V.state.spotShadow,Qe.rectAreaLights.value=V.state.rectArea,Qe.ltc_1.value=V.state.rectAreaLTC1,Qe.ltc_2.value=V.state.rectAreaLTC2,Qe.pointLights.value=V.state.point,Qe.pointLightShadows.value=V.state.pointShadow,Qe.hemisphereLights.value=V.state.hemi,Qe.directionalShadowMap.value=V.state.directionalShadowMap,Qe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Qe.spotShadowMap.value=V.state.spotShadowMap,Qe.spotLightMatrix.value=V.state.spotLightMatrix,Qe.spotLightMap.value=V.state.spotLightMap,Qe.pointShadowMap.value=V.state.pointShadowMap,Qe.pointShadowMatrix.value=V.state.pointShadowMatrix),B.currentProgram=qe,B.uniformsList=null,qe}function Ze(S){if(S.uniformsList===null){let H=S.currentProgram.getUniforms();S.uniformsList=ss.seqWithValue(H.seq,S.uniforms)}return S.uniformsList}function tt(S,H){let O=ue.get(S);O.outputColorSpace=H.outputColorSpace,O.batching=H.batching,O.instancing=H.instancing,O.instancingColor=H.instancingColor,O.skinning=H.skinning,O.morphTargets=H.morphTargets,O.morphNormals=H.morphNormals,O.morphColors=H.morphColors,O.morphTargetsCount=H.morphTargetsCount,O.numClippingPlanes=H.numClippingPlanes,O.numIntersection=H.numClipIntersection,O.vertexAlphas=H.vertexAlphas,O.vertexTangents=H.vertexTangents,O.toneMapping=H.toneMapping}function He(S,H,O,B,V){H.isScene!==!0&&(H=Le),ce.resetTextureUnits();let me=H.fog,Ue=B.isMeshStandardMaterial?H.environment:null,Ie=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ir,Je=(B.isMeshStandardMaterial?_:w).get(B.envMap||Ue),je=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,qe=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Qe=!!O.morphAttributes.position,St=!!O.morphAttributes.normal,ot=!!O.morphAttributes.color,Ct=vr;B.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ct=y.toneMapping);let Kt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,bt=Kt!==void 0?Kt.length:0,lt=ue.get(B),Hs=v.state.lights;if(oe===!0&&(Re===!0||S!==N)){let _i=S===N&&B.id===U;Se.setState(B,S,_i)}let ks=!1;B.version===lt.__version?(lt.needsLights&&lt.lightsStateVersion!==Hs.state.version||lt.outputColorSpace!==Ie||V.isBatchedMesh&&lt.batching===!1||!V.isBatchedMesh&&lt.batching===!0||V.isInstancedMesh&&lt.instancing===!1||!V.isInstancedMesh&&lt.instancing===!0||V.isSkinnedMesh&&lt.skinning===!1||!V.isSkinnedMesh&&lt.skinning===!0||V.isInstancedMesh&&lt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&lt.instancingColor===!1&&V.instanceColor!==null||lt.envMap!==Je||B.fog===!0&&lt.fog!==me||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==Se.numPlanes||lt.numIntersection!==Se.numIntersection)||lt.vertexAlphas!==je||lt.vertexTangents!==qe||lt.morphTargets!==Qe||lt.morphNormals!==St||lt.morphColors!==ot||lt.toneMapping!==Ct||ge.isWebGL2===!0&&lt.morphTargetsCount!==bt)&&(ks=!0):(ks=!0,lt.__version=B.version);let Ar=lt.currentProgram;ks===!0&&(Ar=ze(B,H,V));let Ol=!1,Ha=!1,Gs=!1,ti=Ar.getUniforms(),Rr=lt.uniforms;if(q.useProgram(Ar.program)&&(Ol=!0,Ha=!0,Gs=!0),B.id!==U&&(U=B.id,Ha=!0),Ol||N!==S){ti.setValue(L,"projectionMatrix",S.projectionMatrix),ti.setValue(L,"viewMatrix",S.matrixWorldInverse);let _i=ti.map.cameraPosition;_i!==void 0&&_i.setValue(L,Ke.setFromMatrixPosition(S.matrixWorld)),ge.logarithmicDepthBuffer&&ti.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ti.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),N!==S&&(N=S,Ha=!0,Gs=!0)}if(V.isSkinnedMesh){ti.setOptional(L,V,"bindMatrix"),ti.setOptional(L,V,"bindMatrixInverse");let _i=V.skeleton;_i&&(ge.floatVertexTextures?(_i.boneTexture===null&&_i.computeBoneTexture(),ti.setValue(L,"boneTexture",_i.boneTexture,ce)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}V.isBatchedMesh&&(ti.setOptional(L,V,"batchingTexture"),ti.setValue(L,"batchingTexture",V._matricesTexture,ce));let Vs=O.morphAttributes;if((Vs.position!==void 0||Vs.normal!==void 0||Vs.color!==void 0&&ge.isWebGL2===!0)&&I.update(V,O,Ar),(Ha||lt.receiveShadow!==V.receiveShadow)&&(lt.receiveShadow=V.receiveShadow,ti.setValue(L,"receiveShadow",V.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Rr.envMap.value=Je,Rr.flipEnvMap.value=Je.isCubeTexture&&Je.isRenderTargetTexture===!1?-1:1),Ha&&(ti.setValue(L,"toneMappingExposure",y.toneMappingExposure),lt.needsLights&&Xe(Rr,Gs),me&&B.fog===!0&&Me.refreshFogUniforms(Rr,me),Me.refreshMaterialUniforms(Rr,B,W,z,De),ss.upload(L,Ze(lt),Rr,ce)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ss.upload(L,Ze(lt),Rr,ce),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ti.setValue(L,"center",V.center),ti.setValue(L,"modelViewMatrix",V.modelViewMatrix),ti.setValue(L,"normalMatrix",V.normalMatrix),ti.setValue(L,"modelMatrix",V.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let _i=B.uniformsGroups;for(let Ws=0,qd=_i.length;Ws<qd;Ws++)if(ge.isWebGL2){let zl=_i[Ws];Oe.update(zl,Ar),Oe.bind(zl,Ar)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ar}function Xe(S,H){S.ambientLightColor.needsUpdate=H,S.lightProbe.needsUpdate=H,S.directionalLights.needsUpdate=H,S.directionalLightShadows.needsUpdate=H,S.pointLights.needsUpdate=H,S.pointLightShadows.needsUpdate=H,S.spotLights.needsUpdate=H,S.spotLightShadows.needsUpdate=H,S.rectAreaLights.needsUpdate=H,S.hemisphereLights.needsUpdate=H}function nt(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(S,H,O){ue.get(S.texture).__webglTexture=H,ue.get(S.depthTexture).__webglTexture=O;let B=ue.get(S);B.__hasExternalTextures=!0,B.__hasExternalTextures&&(B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||he.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,H){let O=ue.get(S);O.__webglFramebuffer=H,O.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(S,H=0,O=0){E=S,M=H,C=O;let B=!0,V=null,me=!1,Ue=!1;if(S){let Ie=ue.get(S);Ie.__useDefaultFramebuffer!==void 0?(q.bindFramebuffer(L.FRAMEBUFFER,null),B=!1):Ie.__webglFramebuffer===void 0?ce.setupRenderTarget(S):Ie.__hasExternalTextures&&ce.rebindTextures(S,ue.get(S.texture).__webglTexture,ue.get(S.depthTexture).__webglTexture);let Je=S.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Ue=!0);let je=ue.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(je[H])?V=je[H][O]:V=je[H],me=!0):ge.isWebGL2&&S.samples>0&&ce.useMultisampledRTT(S)===!1?V=ue.get(S).__webglMultisampledFramebuffer:Array.isArray(je)?V=je[O]:V=je,T.copy(S.viewport),b.copy(S.scissor),F=S.scissorTest}else T.copy(Q).multiplyScalar(W).floor(),b.copy(_e).multiplyScalar(W).floor(),F=fe;if(q.bindFramebuffer(L.FRAMEBUFFER,V)&&ge.drawBuffers&&B&&q.drawBuffers(S,V),q.viewport(T),q.scissor(b),q.setScissorTest(F),me){let Ie=ue.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ie.__webglTexture,O)}else if(Ue){let Ie=ue.get(S.texture),Je=H||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ie.__webglTexture,O||0,Je)}U=-1},this.readRenderTargetPixels=function(S,H,O,B,V,me,Ue){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ue.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ie=Ie[Ue]),Ie){q.bindFramebuffer(L.FRAMEBUFFER,Ie);try{let Je=S.texture,je=Je.format,qe=Je.type;if(je!==Ii&&pe.convert(je)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Qe=qe===ln&&(he.has("EXT_color_buffer_half_float")||ge.isWebGL2&&he.has("EXT_color_buffer_float"));if(qe!==_r&&pe.convert(qe)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(qe===mr&&(ge.isWebGL2||he.has("OES_texture_float")||he.has("WEBGL_color_buffer_float")))&&!Qe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=S.width-B&&O>=0&&O<=S.height-V&&L.readPixels(H,O,B,V,pe.convert(je),pe.convert(qe),me)}finally{let Je=E!==null?ue.get(E).__webglFramebuffer:null;q.bindFramebuffer(L.FRAMEBUFFER,Je)}}},this.copyFramebufferToTexture=function(S,H,O=0){let B=Math.pow(2,-O),V=Math.floor(H.image.width*B),me=Math.floor(H.image.height*B);ce.setTexture2D(H,0),L.copyTexSubImage2D(L.TEXTURE_2D,O,0,0,S.x,S.y,V,me),q.unbindTexture()},this.copyTextureToTexture=function(S,H,O,B=0){let V=H.image.width,me=H.image.height,Ue=pe.convert(O.format),Ie=pe.convert(O.type);ce.setTexture2D(O,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment),H.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,B,S.x,S.y,V,me,Ue,Ie,H.image.data):H.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,B,S.x,S.y,H.mipmaps[0].width,H.mipmaps[0].height,Ue,H.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,B,S.x,S.y,Ue,Ie,H.image),B===0&&O.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),q.unbindTexture()},this.copyTextureToTexture3D=function(S,H,O,B,V=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let me=S.max.x-S.min.x+1,Ue=S.max.y-S.min.y+1,Ie=S.max.z-S.min.z+1,Je=pe.convert(B.format),je=pe.convert(B.type),qe;if(B.isData3DTexture)ce.setTexture3D(B,0),qe=L.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)ce.setTexture2DArray(B,0),qe=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);let Qe=L.getParameter(L.UNPACK_ROW_LENGTH),St=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ot=L.getParameter(L.UNPACK_SKIP_PIXELS),Ct=L.getParameter(L.UNPACK_SKIP_ROWS),Kt=L.getParameter(L.UNPACK_SKIP_IMAGES),bt=O.isCompressedTexture?O.mipmaps[V]:O.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,bt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,bt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,S.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,S.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,S.min.z),O.isDataTexture||O.isData3DTexture?L.texSubImage3D(qe,V,H.x,H.y,H.z,me,Ue,Ie,Je,je,bt.data):O.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),L.compressedTexSubImage3D(qe,V,H.x,H.y,H.z,me,Ue,Ie,Je,bt.data)):L.texSubImage3D(qe,V,H.x,H.y,H.z,me,Ue,Ie,Je,je,bt),L.pixelStorei(L.UNPACK_ROW_LENGTH,Qe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ot),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ct),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Kt),V===0&&B.generateMipmaps&&L.generateMipmap(qe),q.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?ce.setTextureCube(S,0):S.isData3DTexture?ce.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ce.setTexture2DArray(S,0):ce.setTexture2D(S,0),q.unbindTexture()},this.resetState=function(){M=0,C=0,E=null,q.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===cl?"display-p3":"srgb",t.unpackColorSpace=Rt.workingColorSpace===Ss?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===vt?kr:Zc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===kr?vt:ir}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},fv=class extends wu{};fv.prototype.isWebGL1Renderer=!0;var mv=class Au{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new dt(t),this.density=i}clone(){return new Au(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},gv=class extends ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},vv=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ni=new R,sc=class Ru{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)ni.fromBufferAttribute(this,i),ni.applyMatrix4(t),this.setXYZ(i,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)ni.fromBufferAttribute(this,i),ni.applyNormalMatrix(t),this.setXYZ(i,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)ni.fromBufferAttribute(this,i),ni.transformDirection(t),this.setXYZ(i,ni.x,ni.y,ni.z);return this}setX(t,i){return this.normalized&&(i=At(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=At(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=At(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=At(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Bi(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Bi(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Bi(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Bi(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=At(i,this.array),r=At(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=At(i,this.array),r=At(r,this.array),a=At(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=At(i,this.array),r=At(r,this.array),a=At(a,this.array),n=At(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new hi(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ru(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},gl=class extends Ua{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ma,Xa=new R,ga=new R,va=new R,_a=new xe,ja=new xe,Cu=new Yt,qn=new R,qa=new R,Yn=new R,oc=new xe,So=new xe,lc=new xe,Pu=class extends ci{constructor(e=new gl){if(super(),this.isSprite=!0,this.type="Sprite",ma===void 0){ma=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new vv(t,5);ma.setIndex([0,1,2,0,2,3]),ma.setAttribute("position",new sc(i,3,0,!1)),ma.setAttribute("uv",new sc(i,2,3,!1))}this.geometry=ma,this.material=e,this.center=new xe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ga.setFromMatrixScale(this.matrixWorld),Cu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),va.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ga.multiplyScalar(-va.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let n=this.center;Zn(qn.set(-.5,-.5,0),va,n,ga,r,a),Zn(qa.set(.5,-.5,0),va,n,ga,r,a),Zn(Yn.set(.5,.5,0),va,n,ga,r,a),oc.set(0,0),So.set(1,0),lc.set(1,1);let s=e.ray.intersectTriangle(qn,qa,Yn,!1,Xa);if(s===null&&(Zn(qa.set(-.5,.5,0),va,n,ga,r,a),So.set(0,1),s=e.ray.intersectTriangle(qn,Yn,qa,!1,Xa),s===null))return;let o=e.ray.origin.distanceTo(Xa);o<e.near||o>e.far||t.push({distance:o,point:Xa.clone(),uv:Qa.getInterpolation(Xa,qn,qa,Yn,oc,So,lc,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Zn(e,t,i,r,a,n){_a.subVectors(e,i).addScalar(.5).multiply(r),a!==void 0?(ja.x=n*_a.x-a*_a.y,ja.y=a*_a.x+n*_a.y):ja.copy(_a),e.copy(t),e.x+=ja.x,e.y+=ja.y,e.applyMatrix4(Cu)}var vi=class extends gi{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],c=i[r+1]-h,u=(n-h)/c;return(r+u)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new xe:new R);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new R,r=[],a=[],n=[],s=new R,o=new Yt;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new R)}a[0]=new R,n[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),u<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(Gt(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,p))}n[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(Gt(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],d*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},vl=class extends Vi{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t){let i=t||new xe,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*h-d*c+this.aX,l=u*c+d*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_v=class extends vl{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function _l(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,u){let d=(s-n)/h-(o-n)/(h+c)+(o-s)/c,p=(o-s)/c-(l-s)/(c+u)+(l-o)/u;d*=c,p*=c,a(s,o,d,p)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var Jn=new R,bo=new _l,To=new _l,Eo=new _l,It=class extends Vi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new R){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(Jn.subVectors(r[0],r[1]).add(r[0]),l=Jn);let c=r[s%a],u=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(Jn.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=Jn),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),v<1e-4&&(v=g),bo.initNonuniformCatmullRom(l.x,c.x,u.x,h.x,p,g,v),To.initNonuniformCatmullRom(l.y,c.y,u.y,h.y,p,g,v),Eo.initNonuniformCatmullRom(l.z,c.z,u.z,h.z,p,g,v)}else this.curveType==="catmullrom"&&(bo.initCatmullRom(l.x,c.x,u.x,h.x,this.tension),To.initCatmullRom(l.y,c.y,u.y,h.y,this.tension),Eo.initCatmullRom(l.z,c.z,u.z,h.z,this.tension));return i.set(bo.calc(o),To.calc(o),Eo.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new R().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hc(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function xv(e,t){let i=1-e;return i*i*t}function yv(e,t){return 2*(1-e)*e*t}function Mv(e,t){return e*e*t}function an(e,t,i,r){return xv(e,t)+yv(e,i)+Mv(e,r)}function Sv(e,t){let i=1-e;return i*i*i*t}function bv(e,t){let i=1-e;return 3*i*i*e*t}function Tv(e,t){return 3*(1-e)*e*e*t}function Ev(e,t){return e*e*e*t}function nn(e,t,i,r,a){return Sv(e,t)+bv(e,i)+Tv(e,r)+Ev(e,a)}var Lu=class extends Vi{constructor(e=new xe,t=new xe,i=new xe,r=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new xe){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(nn(e,r.x,a.x,n.x,s.x),nn(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wv=class extends Vi{constructor(e=new R,t=new R,i=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new R){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(nn(e,r.x,a.x,n.x,s.x),nn(e,r.y,a.y,n.y,s.y),nn(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Iu=class extends Vi{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ts=class extends Vi{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uu=class extends Vi{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(an(e,r.x,a.x,n.x),an(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends Vi{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(an(e,r.x,a.x,n.x),an(e,r.y,a.y,n.y),an(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends Vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return i.set(hc(s,o.x,l.x,h.x,c.x),hc(s,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new xe().fromArray(r))}return this}},_s=Object.freeze({__proto__:null,ArcCurve:_v,CatmullRomCurve3:It,CubicBezierCurve:Lu,CubicBezierCurve3:wv,EllipseCurve:vl,LineCurve:Iu,LineCurve3:Ts,QuadraticBezierCurve:Uu,QuadraticBezierCurve3:xl,SplineCurve:yl}),Av=class extends Vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _s[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new _s[r.type]().fromJSON(r))}return this}},$o=class extends Av{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Iu(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Uu(this.currentPoint.clone(),new xe(e,t),new xe(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new Lu(this.currentPoint.clone(),new xe(e,t),new xe(i,r),new xe(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new yl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new vl(e,t,i,r,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ml=class Du extends xt{constructor(t=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=Gt(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],c=1/i,u=new R,d=new xe,p=new R,g=new R,v=new R,m=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let y=0;y<=i;y++){let x=r+y*c*a,M=Math.sin(x),C=Math.cos(x);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*M,u.y=t[E].y,u.z=t[E].x*C,s.push(u.x,u.y,u.z),d.x=y/i,d.y=E/(t.length-1),o.push(d.x,d.y);let U=l[3*E+0]*M,N=l[3*E+1],T=l[3*E+0]*C;h.push(U,N,T)}}for(let y=0;y<i;y++)for(let x=0;x<t.length-1;x++){let M=x+y*t.length,C=M,E=M+t.length,U=M+t.length+1,N=M+1;n.push(C,E,N),n.push(U,N,E)}this.setIndex(n),this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(o,2)),this.setAttribute("normal",new rt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Du(t.points,t.segments,t.phiStart,t.phiLength)}},cn=class Nu extends Ml{constructor(t=1,i=1,r=4,a=8){let n=new $o;n.absarc(0,-i/2,t,Math.PI*1.5,0),n.absarc(0,i/2,t,0,Math.PI*.5),super(n.getPoints(r),a),this.type="CapsuleGeometry",this.parameters={radius:t,length:i,capSegments:r,radialSegments:a}}static fromJSON(t){return new Nu(t.radius,t.length,t.capSegments,t.radialSegments)}},wo=class Ou extends xt{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new R,c=new xe;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=i;u++,d+=3){let p=r+u/i*a;h.x=t*Math.cos(p),h.y=t*Math.sin(p),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[d]/t+1)/2,c.y=(s[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=i;u++)n.push(u,u+1,0);this.setIndex(n),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ou(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mi=class zu extends xt{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],u=[],d=[],p=[],g=0,v=[],m=r/2,f=0;y(),s===!1&&(t>0&&x(!0),i>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(p,2));function y(){let M=new R,C=new R,E=0,U=(i-t)/r;for(let N=0;N<=n;N++){let T=[],b=N/n,F=b*(i-t)+t;for(let G=0;G<=a;G++){let ee=G/a,D=ee*l+o,z=Math.sin(D),W=Math.cos(D);C.x=F*z,C.y=-b*r+m,C.z=F*W,u.push(C.x,C.y,C.z),M.set(z,U,W).normalize(),d.push(M.x,M.y,M.z),p.push(ee,1-b),T.push(g++)}v.push(T)}for(let N=0;N<a;N++)for(let T=0;T<n;T++){let b=v[T][N],F=v[T+1][N],G=v[T+1][N+1],ee=v[T][N+1];c.push(b,F,ee),c.push(F,G,ee),E+=6}h.addGroup(f,E,0),f+=E}function x(M){let C=g,E=new xe,U=new R,N=0,T=M===!0?t:i,b=M===!0?1:-1;for(let G=1;G<=a;G++)u.push(0,m*b,0),d.push(0,b,0),p.push(.5,.5),g++;let F=g;for(let G=0;G<=a;G++){let ee=G/a*l+o,D=Math.cos(ee),z=Math.sin(ee);U.x=T*z,U.y=m*b,U.z=T*D,u.push(U.x,U.y,U.z),d.push(0,b,0),E.x=D*.5+.5,E.y=z*.5*b+.5,p.push(E.x,E.y),g++}for(let G=0;G<a;G++){let ee=C+G,D=F+G;M===!0?c.push(D,D+1,ee):c.push(D+1,D,ee),N+=3}h.addGroup(f,N,M===!0?1:2),f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fu=class Bu extends mi{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new Bu(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zt=class extends $o{constructor(e){super(e),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new $o().fromJSON(r))}return this}},Rv={triangulate:function(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=Hu(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h,c,u,d,p;if(r&&(n=Uv(e,t,n,i)),e.length>80*i){o=h=e[0],l=c=e[1];for(let g=i;g<a;g+=i)u=e[g],d=e[g+1],u<o&&(o=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);p=Math.max(h-o,c-l),p=p!==0?32767/p:0}return un(n,s,i,o,l,p,0),s}};function Hu(e,t,i,r,a){let n,s;if(a===Wv(e,t,i,r)>0)for(n=t;n<i;n+=r)s=cc(n,e[n],e[n+1],s);else for(n=i-r;n>=t;n-=r)s=cc(n,e[n],e[n+1],s);return s&&Es(s,s.next)&&(pn(s),s=s.next),s}function Vr(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(Es(i,i.next)||Dt(i.prev,i,i.next)===0)){if(pn(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function un(e,t,i,r,a,n,s){if(!e)return;!s&&n&&Fv(e,r,a,n);let o=e,l,h;for(;e.prev!==e.next;){if(l=e.prev,h=e.next,n?Pv(e,r,a,n):Cv(e)){t.push(l.i/i|0),t.push(e.i/i|0),t.push(h.i/i|0),pn(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=Lv(Vr(e),t,i),un(e,t,i,r,a,n,2)):s===2&&Iv(e,t,i,r,a,n):un(Vr(e),t,i,r,a,n,1);break}}}function Cv(e){let t=e.prev,i=e,r=e.next;if(Dt(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,h=r.y,c=a<n?a<s?a:s:n<s?n:s,u=o<l?o<h?o:h:l<h?l:h,d=a>n?a>s?a:s:n>s?n:s,p=o>l?o>h?o:h:l>h?l:h,g=r.next;for(;g!==t;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=p&&Ta(a,o,n,l,s,h,g.x,g.y)&&Dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Pv(e,t,i,r){let a=e.prev,n=e,s=e.next;if(Dt(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,u=n.y,d=s.y,p=o<l?o<h?o:h:l<h?l:h,g=c<u?c<d?c:d:u<d?u:d,v=o>l?o>h?o:h:l>h?l:h,m=c>u?c>d?c:d:u>d?u:d,f=el(p,g,t,i,r),y=el(v,m,t,i,r),x=e.prevZ,M=e.nextZ;for(;x&&x.z>=f&&M&&M.z<=y;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==a&&x!==s&&Ta(o,c,l,u,h,d,x.x,x.y)&&Dt(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=p&&M.x<=v&&M.y>=g&&M.y<=m&&M!==a&&M!==s&&Ta(o,c,l,u,h,d,M.x,M.y)&&Dt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==a&&x!==s&&Ta(o,c,l,u,h,d,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=y;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=m&&M!==a&&M!==s&&Ta(o,c,l,u,h,d,M.x,M.y)&&Dt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Lv(e,t,i){let r=e;do{let a=r.prev,n=r.next.next;!Es(a,n)&&ku(a,r,r.next,n)&&dn(a,n)&&dn(n,a)&&(t.push(a.i/i|0),t.push(r.i/i|0),t.push(n.i/i|0),pn(r),pn(r.next),r=e=n),r=r.next}while(r!==e);return Vr(r)}function Iv(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&kv(s,o)){let l=Gu(s,o);s=Vr(s,s.next),l=Vr(l,l.next),un(s,t,i,r,a,n,0),un(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function Uv(e,t,i,r){let a=[],n,s,o,l,h;for(n=0,s=t.length;n<s;n++)o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,h=Hu(e,o,l,r,!1),h===h.next&&(h.steiner=!0),a.push(Hv(h));for(a.sort(Dv),n=0;n<a.length;n++)i=Nv(a[n],i);return i}function Dv(e,t){return e.x-t.x}function Nv(e,t){let i=Ov(e,t);if(!i)return t;let r=Gu(i,e);return Vr(r,r.next),Vr(i,i.next)}function Ov(e,t){let i=t,r=-1/0,a,n=e.x,s=e.y;do{if(s<=i.y&&s>=i.next.y&&i.next.y!==i.y){let d=i.x+(s-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=n&&d>r&&(r=d,a=i.x<i.next.x?i:i.next,d===n))return a}i=i.next}while(i!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0,u;i=a;do n>=i.x&&i.x>=l&&n!==i.x&&Ta(s<h?n:r,s,l,h,s<h?r:n,s,i.x,i.y)&&(u=Math.abs(s-i.y)/(n-i.x),dn(i,e)&&(u<c||u===c&&(i.x>a.x||i.x===a.x&&zv(a,i)))&&(a=i,c=u)),i=i.next;while(i!==o);return a}function zv(e,t){return Dt(e.prev,e,t.prev)<0&&Dt(t.next,e,e.next)<0}function Fv(e,t,i,r){let a=e;do a.z===0&&(a.z=el(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,Bv(a)}function Bv(e){let t,i,r,a,n,s,o,l,h=1;do{for(i=e,e=null,n=null,s=0;i;){for(s++,r=i,o=0,t=0;t<h&&(o++,r=r.nextZ,!!r);t++);for(l=h;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(a=i,i=i.nextZ,o--):(a=r,r=r.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;i=r}n.nextZ=null,h*=2}while(s>1);return e}function el(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Hv(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function Ta(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function kv(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Gv(e,t)&&(dn(e,t)&&dn(t,e)&&Vv(e,t)&&(Dt(e.prev,e,t.prev)||Dt(e,t.prev,t))||Es(e,t)&&Dt(e.prev,e,e.next)>0&&Dt(t.prev,t,t.next)>0)}function Dt(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function Es(e,t){return e.x===t.x&&e.y===t.y}function ku(e,t,i,r){let a=Qn(Dt(e,t,i)),n=Qn(Dt(e,t,r)),s=Qn(Dt(i,r,e)),o=Qn(Dt(i,r,t));return!!(a!==n&&s!==o||a===0&&Kn(e,i,t)||n===0&&Kn(e,r,t)||s===0&&Kn(i,e,r)||o===0&&Kn(i,t,r))}function Kn(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Qn(e){return e>0?1:e<0?-1:0}function Gv(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&ku(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function dn(e,t){return Dt(e.prev,e,e.next)<0?Dt(e,t,e.next)>=0&&Dt(e,e.prev,t)>=0:Dt(e,t,e.prev)<0||Dt(e,e.next,t)<0}function Vv(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function Gu(e,t){let i=new tl(e.i,e.x,e.y),r=new tl(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function cc(e,t,i,r){let a=new tl(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function pn(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function tl(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Wv(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var os=class Vu{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return Vu.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];uc(t),dc(r,t);let s=t.length;i.forEach(uc);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,dc(r,i[l]);let o=Rv.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function uc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function dc(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var Hi=class Wu extends xt{constructor(t=new Zt([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new rt(a,3)),this.setAttribute("uv",new rt(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,u=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,g=i.bevelSize!==void 0?i.bevelSize:p-.1,v=i.bevelOffset!==void 0?i.bevelOffset:0,m=i.bevelSegments!==void 0?i.bevelSegments:3,f=i.extrudePath,y=i.UVGenerator!==void 0?i.UVGenerator:Xv,x,M=!1,C,E,U,N;f&&(x=f.getSpacedPoints(c),M=!0,d=!1,C=f.computeFrenetFrames(c,!1),E=new R,U=new R,N=new R),d||(m=0,p=0,g=0,v=0);let T=o.extractPoints(h),b=T.shape,F=T.holes;if(!os.isClockWise(b)){b=b.reverse();for(let L=0,be=F.length;L<be;L++){let he=F[L];os.isClockWise(he)&&(F[L]=he.reverse())}}let G=os.triangulateShape(b,F),ee=b;for(let L=0,be=F.length;L<be;L++){let he=F[L];b=b.concat(he)}function D(L,be,he){return be||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(be,he)}let z=b.length,W=G.length;function $(L,be,he){let ge,q,ie,ue=L.x-be.x,ce=L.y-be.y,w=he.x-L.x,_=he.y-L.y,A=ue*ue+ce*ce,k=ue*_-ce*w;if(Math.abs(k)>Number.EPSILON){let j=Math.sqrt(A),J=Math.sqrt(w*w+_*_),Me=be.x-ce/j,le=be.y+ue/j,de=he.x-_/J,Se=he.y+w/J,Ce=((de-Me)*_-(Se-le)*w)/(ue*_-ce*w);ge=Me+ue*Ce-L.x,q=le+ce*Ce-L.y;let ae=ge*ge+q*q;if(ae<=2)return new xe(ge,q);ie=Math.sqrt(ae/2)}else{let j=!1;ue>Number.EPSILON?w>Number.EPSILON&&(j=!0):ue<-Number.EPSILON?w<-Number.EPSILON&&(j=!0):Math.sign(ce)===Math.sign(_)&&(j=!0),j?(ge=-ce,q=ue,ie=Math.sqrt(A)):(ge=ue,q=ce,ie=Math.sqrt(A/2))}return new xe(ge/ie,q/ie)}let re=[];for(let L=0,be=ee.length,he=be-1,ge=L+1;L<be;L++,he++,ge++)he===be&&(he=0),ge===be&&(ge=0),re[L]=$(ee[L],ee[he],ee[ge]);let Q=[],_e,fe=re.concat();for(let L=0,be=F.length;L<be;L++){let he=F[L];_e=[];for(let ge=0,q=he.length,ie=q-1,ue=ge+1;ge<q;ge++,ie++,ue++)ie===q&&(ie=0),ue===q&&(ue=0),_e[ge]=$(he[ge],he[ie],he[ue]);Q.push(_e),fe=fe.concat(_e)}for(let L=0;L<m;L++){let be=L/m,he=p*Math.cos(be*Math.PI/2),ge=g*Math.sin(be*Math.PI/2)+v;for(let q=0,ie=ee.length;q<ie;q++){let ue=D(ee[q],re[q],ge);Fe(ue.x,ue.y,-he)}for(let q=0,ie=F.length;q<ie;q++){let ue=F[q];_e=Q[q];for(let ce=0,w=ue.length;ce<w;ce++){let _=D(ue[ce],_e[ce],ge);Fe(_.x,_.y,-he)}}}let Y=g+v;for(let L=0;L<z;L++){let be=d?D(b[L],fe[L],Y):b[L];M?(U.copy(C.normals[0]).multiplyScalar(be.x),E.copy(C.binormals[0]).multiplyScalar(be.y),N.copy(x[0]).add(U).add(E),Fe(N.x,N.y,N.z)):Fe(be.x,be.y,0)}for(let L=1;L<=c;L++)for(let be=0;be<z;be++){let he=d?D(b[be],fe[be],Y):b[be];M?(U.copy(C.normals[L]).multiplyScalar(he.x),E.copy(C.binormals[L]).multiplyScalar(he.y),N.copy(x[L]).add(U).add(E),Fe(N.x,N.y,N.z)):Fe(he.x,he.y,u/c*L)}for(let L=m-1;L>=0;L--){let be=L/m,he=p*Math.cos(be*Math.PI/2),ge=g*Math.sin(be*Math.PI/2)+v;for(let q=0,ie=ee.length;q<ie;q++){let ue=D(ee[q],re[q],ge);Fe(ue.x,ue.y,u+he)}for(let q=0,ie=F.length;q<ie;q++){let ue=F[q];_e=Q[q];for(let ce=0,w=ue.length;ce<w;ce++){let _=D(ue[ce],_e[ce],ge);M?Fe(_.x,_.y+x[c-1].y,x[c-1].x+he):Fe(_.x,_.y,u+he)}}}oe(),Re();function oe(){let L=a.length/3;if(d){let be=0,he=z*be;for(let ge=0;ge<W;ge++){let q=G[ge];Ae(q[2]+he,q[1]+he,q[0]+he)}be=c+m*2,he=z*be;for(let ge=0;ge<W;ge++){let q=G[ge];Ae(q[0]+he,q[1]+he,q[2]+he)}}else{for(let be=0;be<W;be++){let he=G[be];Ae(he[2],he[1],he[0])}for(let be=0;be<W;be++){let he=G[be];Ae(he[0]+z*c,he[1]+z*c,he[2]+z*c)}}r.addGroup(L,a.length/3-L,0)}function Re(){let L=a.length/3,be=0;De(ee,be),be+=ee.length;for(let he=0,ge=F.length;he<ge;he++){let q=F[he];De(q,be),be+=q.length}r.addGroup(L,a.length/3-L,1)}function De(L,be){let he=L.length;for(;--he>=0;){let ge=he,q=he-1;q<0&&(q=L.length-1);for(let ie=0,ue=c+m*2;ie<ue;ie++){let ce=z*ie,w=z*(ie+1),_=be+ge+ce,A=be+q+ce,k=be+q+w,j=be+ge+w;Ke(_,A,k,j)}}}function Fe(L,be,he){l.push(L),l.push(be),l.push(he)}function Ae(L,be,he){Le(L),Le(be),Le(he);let ge=a.length/3,q=y.generateTopUV(r,a,ge-3,ge-2,ge-1);$e(q[0]),$e(q[1]),$e(q[2])}function Ke(L,be,he,ge){Le(L),Le(be),Le(ge),Le(be),Le(he),Le(ge);let q=a.length/3,ie=y.generateSideWallUV(r,a,q-6,q-3,q-2,q-1);$e(ie[0]),$e(ie[1]),$e(ie[3]),$e(ie[1]),$e(ie[2]),$e(ie[3])}function Le(L){a.push(l[L*3+0]),a.push(l[L*3+1]),a.push(l[L*3+2])}function $e(L){n.push(L.x),n.push(L.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return jv(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new _s[a.type]().fromJSON(a)),new Wu(r,t.options)}},Xv={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new xe(n,s),new xe(o,l),new xe(h,c)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],u=t[r*3+2],d=t[a*3],p=t[a*3+1],g=t[a*3+2],v=t[n*3],m=t[n*3+1],f=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new xe(s,1-l),new xe(h,1-u),new xe(d,1-g),new xe(v,1-f)]:[new xe(o,1-l),new xe(c,1-u),new xe(p,1-g),new xe(m,1-f)]}};function jv(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var gt=class Xu extends xt{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],u=new R,d=new R,p=[],g=[],v=[],m=[];for(let f=0;f<=r;f++){let y=[],x=f/r,M=0;f===0&&s===0?M=.5/i:f===r&&l===Math.PI&&(M=-.5/i);for(let C=0;C<=i;C++){let E=C/i;u.x=-t*Math.cos(a+E*n)*Math.sin(s+x*o),u.y=t*Math.cos(s+x*o),u.z=t*Math.sin(a+E*n)*Math.sin(s+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+M,1-x),y.push(h++)}c.push(y)}for(let f=0;f<r;f++)for(let y=0;y<i;y++){let x=c[f][y+1],M=c[f][y],C=c[f+1][y],E=c[f+1][y+1];(f!==0||s>0)&&p.push(x,M,E),(f!==r-1||l<Math.PI)&&p.push(M,C,E)}this.setIndex(p),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xu(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},zt=class ju extends xt{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n},r=Math.floor(r),a=Math.floor(a);let s=[],o=[],l=[],h=[],c=new R,u=new R,d=new R;for(let p=0;p<=r;p++)for(let g=0;g<=a;g++){let v=g/a*n,m=p/r*Math.PI*2;u.x=(t+i*Math.cos(m))*Math.cos(v),u.y=(t+i*Math.cos(m))*Math.sin(v),u.z=i*Math.sin(m),o.push(u.x,u.y,u.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/a),h.push(p/r)}for(let p=1;p<=r;p++)for(let g=1;g<=a;g++){let v=(a+1)*p+g-1,m=(a+1)*(p-1)+g-1,f=(a+1)*(p-1)+g,y=(a+1)*p+g;s.push(v,m,y),s.push(m,f,y)}this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ju(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Ut=class qu extends xt{constructor(t=new xl(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new R,l=new R,h=new xe,c=new R,u=[],d=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(p,2));function v(){for(let x=0;x<i;x++)m(x);m(n===!1?i:0),y(),f()}function m(x){c=t.getPointAt(x/i,c);let M=s.normals[x],C=s.binormals[x];for(let E=0;E<=a;E++){let U=E/a*Math.PI*2,N=Math.sin(U),T=-Math.cos(U);l.x=T*M.x+N*C.x,l.y=T*M.y+N*C.y,l.z=T*M.z+N*C.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+r*l.x,o.y=c.y+r*l.y,o.z=c.z+r*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let x=1;x<=i;x++)for(let M=1;M<=a;M++){let C=(a+1)*(x-1)+(M-1),E=(a+1)*x+(M-1),U=(a+1)*x+M,N=(a+1)*(x-1)+M;g.push(C,E,N),g.push(E,U,N)}}function y(){for(let x=0;x<=i;x++)for(let M=0;M<=a;M++)h.x=x/i,h.y=M/a,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new qu(new _s[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},ei=class extends Ua{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function $n(e,t,i){return!e||!i&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function qv(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var ws=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yv=class extends ws{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case vh:a=e,s=2*t-i;break;case _h:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case vh:n=e,o=2*i-t;break;case _h:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),g=p*p,v=g*p,m=-u*v+2*u*g-u*p,f=(1+u)*v+(-1.5-2*u)*g+(-.5+u)*p+1,y=(-1-d)*v+(1.5+d)*g+.5*p,x=d*v-d*g;for(let M=0;M!==s;++M)a[M]=m*n[h+M]+f*n[l+M]+y*n[o+M]+x*n[c+M];return a}},Zv=class extends ws{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let u=0;u!==s;++u)a[u]=n[l+u]*c+n[o+u]*h;return a}},Jv=class extends ws{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rr=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$n(t,this.TimeBufferType),this.values=$n(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:$n(e.times,Array),values:$n(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Jv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yv(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case cs:t=this.InterpolantFactoryMethodDiscrete;break;case us:t=this.InterpolantFactoryMethodLinear;break;case Ks:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cs;case this.InterpolantFactoryMethodLinear:return us;case this.InterpolantFactoryMethodSmooth:return Ks}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&qv(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ks,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,u=c-i,d=c+i;for(let p=0;p!==i;++p){let g=t[c+p];if(g!==t[u+p]||g!==t[d+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,u=n*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};rr.prototype.TimeBufferType=Float32Array;rr.prototype.ValueBufferType=Float32Array;rr.prototype.DefaultInterpolation=us;var gn=class extends rr{};gn.prototype.ValueTypeName="bool";gn.prototype.ValueBufferType=Array;gn.prototype.DefaultInterpolation=cs;gn.prototype.InterpolantFactoryMethodLinear=void 0;gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Kv=class extends rr{};Kv.prototype.ValueTypeName="color";var Qv=class extends rr{};Qv.prototype.ValueTypeName="number";var $v=class extends ws{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)bi.slerpFlat(a,0,n,l-s,n,l,o);return a}},Sl=class extends rr{InterpolantFactoryMethodLinear(e){return new $v(this.times,this.values,this.getValueSize(),e)}};Sl.prototype.ValueTypeName="quaternion";Sl.prototype.DefaultInterpolation=us;Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var vn=class extends rr{};vn.prototype.ValueTypeName="string";vn.prototype.ValueBufferType=Array;vn.prototype.DefaultInterpolation=cs;vn.prototype.InterpolantFactoryMethodLinear=void 0;vn.prototype.InterpolantFactoryMethodSmooth=void 0;var e_=class extends rr{};e_.prototype.ValueTypeName="vector";var t_=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,u=l.length;c<u;c+=2){let d=l[c],p=l[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},i_=new t_,r_=class{constructor(e){this.manager=e!==void 0?e:i_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};r_.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yu=class extends ci{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},a_=class extends Yu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ao=new Yt,pc=new R,fc=new R,n_=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new ai(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;pc.setFromMatrixPosition(e.matrixWorld),t.position.copy(pc),fc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fc),t.updateMatrixWorld(),Ao.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ao),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ao)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},s_=class extends n_{constructor(){super(new fl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},o_=class extends Yu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new s_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bl="\\[\\]\\.:\\/",l_=new RegExp("["+bl+"]","g"),Tl="[^"+bl+"]",h_="[^"+bl.replace("\\.","")+"]",c_=/((?:WC+[\/:])*)/.source.replace("WC",Tl),u_=/(WCOD+)?/.source.replace("WCOD",h_),d_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),p_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),f_=new RegExp("^"+c_+u_+d_+p_+"$"),m_=["material","materials","bones","map"],g_=class{constructor(e,t,i){let r=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class Ma{constructor(t,i,r){this.path=i,this.parsedPath=r||Ma.parseTrackName(i),this.node=Ma.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Ma.Composite(t,i,r):new Ma(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(l_,"")}static parseTrackName(t){let i=f_.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);m_.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=Ma.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=g_;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cx=new Float32Array(1),mc=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Gt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var gc={type:"change"},Ro={type:"start"},vc={type:"end"},es=new su,_c=new dr,v_=Math.cos(70*Tt.DEG2RAD),__=class extends Xr{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Kr.ROTATE,MIDDLE:Kr.DOLLY,RIGHT:Kr.PAN},this.touches={ONE:Qr.ROTATE,TWO:Qr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return s.phi},this.getAzimuthalAngle=function(){return s.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(I){I.addEventListener("keydown",j),this._domElementKeyEvents=I},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",j),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(gc),i.update(),a=r.NONE},this.update=(function(){let I=new R,te=new bi().setFromUnitVectors(e.up,new R(0,1,0)),se=te.clone().invert(),pe=new R,Ee=new bi,Oe=new R,ke=2*Math.PI;return function(at=null){let st=i.object.position;I.copy(st).sub(i.target),I.applyQuaternion(te),s.setFromVector3(I),i.autoRotate&&a===r.NONE&&b(N(at)),i.enableDamping?(s.theta+=o.theta*i.dampingFactor,s.phi+=o.phi*i.dampingFactor):(s.theta+=o.theta,s.phi+=o.phi);let Z=i.minAzimuthAngle,P=i.maxAzimuthAngle;isFinite(Z)&&isFinite(P)&&(Z<-Math.PI?Z+=ke:Z>Math.PI&&(Z-=ke),P<-Math.PI?P+=ke:P>Math.PI&&(P-=ke),Z<=P?s.theta=Math.max(Z,Math.min(P,s.theta)):s.theta=s.theta>(Z+P)/2?Math.max(Z,s.theta):Math.min(P,s.theta)),s.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,s.phi)),s.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(h,i.dampingFactor):i.target.add(h),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&C||i.object.isOrthographicCamera?s.radius=re(s.radius):s.radius=re(s.radius*l),I.setFromSpherical(s),I.applyQuaternion(se),st.copy(i.target).add(I),i.object.lookAt(i.target),i.enableDamping===!0?(o.theta*=1-i.dampingFactor,o.phi*=1-i.dampingFactor,h.multiplyScalar(1-i.dampingFactor)):(o.set(0,0,0),h.set(0,0,0));let Te=!1;if(i.zoomToCursor&&C){let we=null;if(i.object.isPerspectiveCamera){let We=I.length();we=re(We*l);let Ge=We-we;i.object.position.addScaledVector(x,Ge),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){let We=new R(M.x,M.y,0);We.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),Te=!0;let Ge=new R(M.x,M.y,0);Ge.unproject(i.object),i.object.position.sub(Ge).add(We),i.object.updateMatrixWorld(),we=I.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;we!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(we).add(i.object.position):(es.origin.copy(i.object.position),es.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(es.direction))<v_?e.lookAt(i.target):(_c.setFromNormalAndCoplanarPoint(i.object.up,i.target),es.intersectPlane(_c,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),Te=!0);return l=1,C=!1,Te||pe.distanceToSquared(i.object.position)>n||8*(1-Ee.dot(i.object.quaternion))>n||Oe.distanceToSquared(i.target)>0?(i.dispatchEvent(gc),pe.copy(i.object.position),Ee.copy(i.object.quaternion),Oe.copy(i.target),!0):!1}})(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",le),i.domElement.removeEventListener("pointerdown",ue),i.domElement.removeEventListener("pointercancel",w),i.domElement.removeEventListener("wheel",k),i.domElement.removeEventListener("pointermove",ce),i.domElement.removeEventListener("pointerup",w),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",j),i._domElementKeyEvents=null)};let i=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},a=r.NONE,n=1e-6,s=new mc,o=new mc,l=1,h=new R,c=new xe,u=new xe,d=new xe,p=new xe,g=new xe,v=new xe,m=new xe,f=new xe,y=new xe,x=new R,M=new xe,C=!1,E=[],U={};function N(I){return I!==null?2*Math.PI/60*i.autoRotateSpeed*I:2*Math.PI/60/60*i.autoRotateSpeed}function T(I){let te=Math.abs(I)/(100*(window.devicePixelRatio|0));return Math.pow(.95,i.zoomSpeed*te)}function b(I){o.theta-=I}function F(I){o.phi-=I}let G=(function(){let I=new R;return function(te,se){I.setFromMatrixColumn(se,0),I.multiplyScalar(-te),h.add(I)}})(),ee=(function(){let I=new R;return function(te,se){i.screenSpacePanning===!0?I.setFromMatrixColumn(se,1):(I.setFromMatrixColumn(se,0),I.crossVectors(i.object.up,I)),I.multiplyScalar(te),h.add(I)}})(),D=(function(){let I=new R;return function(te,se){let pe=i.domElement;if(i.object.isPerspectiveCamera){let Ee=i.object.position;I.copy(Ee).sub(i.target);let Oe=I.length();Oe*=Math.tan(i.object.fov/2*Math.PI/180),G(2*te*Oe/pe.clientHeight,i.object.matrix),ee(2*se*Oe/pe.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(G(te*(i.object.right-i.object.left)/i.object.zoom/pe.clientWidth,i.object.matrix),ee(se*(i.object.top-i.object.bottom)/i.object.zoom/pe.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}})();function z(I){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l/=I:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function W(I){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l*=I:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function $(I,te){if(!i.zoomToCursor)return;C=!0;let se=i.domElement.getBoundingClientRect(),pe=I-se.left,Ee=te-se.top,Oe=se.width,ke=se.height;M.x=pe/Oe*2-1,M.y=-(Ee/ke)*2+1,x.set(M.x,M.y,1).unproject(i.object).sub(i.object.position).normalize()}function re(I){return Math.max(i.minDistance,Math.min(i.maxDistance,I))}function Q(I){c.set(I.clientX,I.clientY)}function _e(I){$(I.clientX,I.clientX),m.set(I.clientX,I.clientY)}function fe(I){p.set(I.clientX,I.clientY)}function Y(I){u.set(I.clientX,I.clientY),d.subVectors(u,c).multiplyScalar(i.rotateSpeed);let te=i.domElement;b(2*Math.PI*d.x/te.clientHeight),F(2*Math.PI*d.y/te.clientHeight),c.copy(u),i.update()}function oe(I){f.set(I.clientX,I.clientY),y.subVectors(f,m),y.y>0?z(T(y.y)):y.y<0&&W(T(y.y)),m.copy(f),i.update()}function Re(I){g.set(I.clientX,I.clientY),v.subVectors(g,p).multiplyScalar(i.panSpeed),D(v.x,v.y),p.copy(g),i.update()}function De(I){$(I.clientX,I.clientY),I.deltaY<0?W(T(I.deltaY)):I.deltaY>0&&z(T(I.deltaY)),i.update()}function Fe(I){let te=!1;switch(I.code){case i.keys.UP:I.ctrlKey||I.metaKey||I.shiftKey?F(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):D(0,i.keyPanSpeed),te=!0;break;case i.keys.BOTTOM:I.ctrlKey||I.metaKey||I.shiftKey?F(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):D(0,-i.keyPanSpeed),te=!0;break;case i.keys.LEFT:I.ctrlKey||I.metaKey||I.shiftKey?b(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):D(i.keyPanSpeed,0),te=!0;break;case i.keys.RIGHT:I.ctrlKey||I.metaKey||I.shiftKey?b(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):D(-i.keyPanSpeed,0),te=!0;break}te&&(I.preventDefault(),i.update())}function Ae(I){if(E.length===1)c.set(I.pageX,I.pageY);else{let te=ae(I),se=.5*(I.pageX+te.x),pe=.5*(I.pageY+te.y);c.set(se,pe)}}function Ke(I){if(E.length===1)p.set(I.pageX,I.pageY);else{let te=ae(I),se=.5*(I.pageX+te.x),pe=.5*(I.pageY+te.y);p.set(se,pe)}}function Le(I){let te=ae(I),se=I.pageX-te.x,pe=I.pageY-te.y,Ee=Math.sqrt(se*se+pe*pe);m.set(0,Ee)}function $e(I){i.enableZoom&&Le(I),i.enablePan&&Ke(I)}function L(I){i.enableZoom&&Le(I),i.enableRotate&&Ae(I)}function be(I){if(E.length==1)u.set(I.pageX,I.pageY);else{let se=ae(I),pe=.5*(I.pageX+se.x),Ee=.5*(I.pageY+se.y);u.set(pe,Ee)}d.subVectors(u,c).multiplyScalar(i.rotateSpeed);let te=i.domElement;b(2*Math.PI*d.x/te.clientHeight),F(2*Math.PI*d.y/te.clientHeight),c.copy(u)}function he(I){if(E.length===1)g.set(I.pageX,I.pageY);else{let te=ae(I),se=.5*(I.pageX+te.x),pe=.5*(I.pageY+te.y);g.set(se,pe)}v.subVectors(g,p).multiplyScalar(i.panSpeed),D(v.x,v.y),p.copy(g)}function ge(I){let te=ae(I),se=I.pageX-te.x,pe=I.pageY-te.y,Ee=Math.sqrt(se*se+pe*pe);f.set(0,Ee),y.set(0,Math.pow(f.y/m.y,i.zoomSpeed)),z(y.y),m.copy(f);let Oe=(I.pageX+te.x)*.5,ke=(I.pageY+te.y)*.5;$(Oe,ke)}function q(I){i.enableZoom&&ge(I),i.enablePan&&he(I)}function ie(I){i.enableZoom&&ge(I),i.enableRotate&&be(I)}function ue(I){i.enabled!==!1&&(E.length===0&&(i.domElement.setPointerCapture(I.pointerId),i.domElement.addEventListener("pointermove",ce),i.domElement.addEventListener("pointerup",w)),de(I),I.pointerType==="touch"?J(I):_(I))}function ce(I){i.enabled!==!1&&(I.pointerType==="touch"?Me(I):A(I))}function w(I){Se(I),E.length===0&&(i.domElement.releasePointerCapture(I.pointerId),i.domElement.removeEventListener("pointermove",ce),i.domElement.removeEventListener("pointerup",w)),i.dispatchEvent(vc),a=r.NONE}function _(I){let te;switch(I.button){case 0:te=i.mouseButtons.LEFT;break;case 1:te=i.mouseButtons.MIDDLE;break;case 2:te=i.mouseButtons.RIGHT;break;default:te=-1}switch(te){case Kr.DOLLY:if(i.enableZoom===!1)return;_e(I),a=r.DOLLY;break;case Kr.ROTATE:if(I.ctrlKey||I.metaKey||I.shiftKey){if(i.enablePan===!1)return;fe(I),a=r.PAN}else{if(i.enableRotate===!1)return;Q(I),a=r.ROTATE}break;case Kr.PAN:if(I.ctrlKey||I.metaKey||I.shiftKey){if(i.enableRotate===!1)return;Q(I),a=r.ROTATE}else{if(i.enablePan===!1)return;fe(I),a=r.PAN}break;default:a=r.NONE}a!==r.NONE&&i.dispatchEvent(Ro)}function A(I){switch(a){case r.ROTATE:if(i.enableRotate===!1)return;Y(I);break;case r.DOLLY:if(i.enableZoom===!1)return;oe(I);break;case r.PAN:if(i.enablePan===!1)return;Re(I);break}}function k(I){i.enabled===!1||i.enableZoom===!1||a!==r.NONE||(I.preventDefault(),i.dispatchEvent(Ro),De(I),i.dispatchEvent(vc))}function j(I){i.enabled===!1||i.enablePan===!1||Fe(I)}function J(I){switch(Ce(I),E.length){case 1:switch(i.touches.ONE){case Qr.ROTATE:if(i.enableRotate===!1)return;Ae(I),a=r.TOUCH_ROTATE;break;case Qr.PAN:if(i.enablePan===!1)return;Ke(I),a=r.TOUCH_PAN;break;default:a=r.NONE}break;case 2:switch(i.touches.TWO){case Qr.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;$e(I),a=r.TOUCH_DOLLY_PAN;break;case Qr.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;L(I),a=r.TOUCH_DOLLY_ROTATE;break;default:a=r.NONE}break;default:a=r.NONE}a!==r.NONE&&i.dispatchEvent(Ro)}function Me(I){switch(Ce(I),a){case r.TOUCH_ROTATE:if(i.enableRotate===!1)return;be(I),i.update();break;case r.TOUCH_PAN:if(i.enablePan===!1)return;he(I),i.update();break;case r.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;q(I),i.update();break;case r.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;ie(I),i.update();break;default:a=r.NONE}}function le(I){i.enabled!==!1&&I.preventDefault()}function de(I){E.push(I.pointerId)}function Se(I){delete U[I.pointerId];for(let te=0;te<E.length;te++)if(E[te]==I.pointerId){E.splice(te,1);return}}function Ce(I){let te=U[I.pointerId];te===void 0&&(te=new xe,U[I.pointerId]=te),te.set(I.pageX,I.pageY)}function ae(I){let te=I.pointerId===E[0]?E[1]:E[0];return U[te]}i.domElement.addEventListener("contextmenu",le),i.domElement.addEventListener("pointerdown",ue),i.domElement.addEventListener("pointercancel",w),i.domElement.addEventListener("wheel",k,{passive:!1}),this.update()}},Ya=new R;function yi(e,t,i,r,a,n){let s=2*Math.PI*a/4,o=Math.max(n-2*a,0),l=Math.PI/4;Ya.copy(t),Ya[r]=0,Ya.normalize();let h=.5*s/(s+o),c=1-Ya.angleTo(e)/l;return Math.sign(Ya[i])===1?c*h:o/(s+o)+h+h*(1-c)}var qt=class extends Er{constructor(e=1,t=1,i=1,r=2,a=.1){if(r=r*2+1,a=Math.min(e/2,t/2,i/2,a),super(1,1,1,r,r,r),r===1)return;let n=this.toNonIndexed();this.index=null,this.attributes.position=n.attributes.position,this.attributes.normal=n.attributes.normal,this.attributes.uv=n.attributes.uv;let s=new R,o=new R,l=new R(e,t,i).divideScalar(2).subScalar(a),h=this.attributes.position.array,c=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,p=new R,g=.5/r;for(let v=0,m=0;v<h.length;v+=3,m+=2)switch(s.fromArray(h,v),o.copy(s),o.x-=Math.sign(o.x)*g,o.y-=Math.sign(o.y)*g,o.z-=Math.sign(o.z)*g,o.normalize(),h[v+0]=l.x*Math.sign(s.x)+o.x*a,h[v+1]=l.y*Math.sign(s.y)+o.y*a,h[v+2]=l.z*Math.sign(s.z)+o.z*a,c[v+0]=o.x,c[v+1]=o.y,c[v+2]=o.z,Math.floor(v/d)){case 0:p.set(1,0,0),u[m+0]=yi(p,o,"z","y",a,i),u[m+1]=1-yi(p,o,"y","z",a,t);break;case 1:p.set(-1,0,0),u[m+0]=1-yi(p,o,"z","y",a,i),u[m+1]=1-yi(p,o,"y","z",a,t);break;case 2:p.set(0,1,0),u[m+0]=1-yi(p,o,"x","z",a,e),u[m+1]=yi(p,o,"z","x",a,i);break;case 3:p.set(0,-1,0),u[m+0]=1-yi(p,o,"x","z",a,e),u[m+1]=1-yi(p,o,"z","x",a,i);break;case 4:p.set(0,0,1),u[m+0]=1-yi(p,o,"x","y",a,e),u[m+1]=1-yi(p,o,"y","x",a,t);break;case 5:p.set(0,0,-1),u[m+0]=yi(p,o,"x","y",a,e),u[m+1]=1-yi(p,o,"y","x",a,t);break}}},x_=null,xc={};function yr(e,t={}){let i=e+JSON.stringify(t);return xc[i]||(xc[i]=new ei({color:e,roughness:.78,metalness:0,...t}))}function Wr(e,t){return e.castShadow=!0,e.receiveShadow=!0,(t||x_).add(e),e}function El(e,t=256){let i=document.createElement("canvas");i.width=i.height=t,e(i.getContext("2d"),t);let r=new vi(i);return r.colorSpace=vt,r.wrapS=r.wrapT=Gi,r.anisotropy=4,r}var ux=El((e,t)=>{e.fillStyle="#e9d6c4",e.fillRect(0,0,t,t);let i=t/8,r=t/4;for(let a=0;a<8;a++)for(let n=-1;n<5;n++){let s=n*r+(a%2?r/2:0),o=(a*7+n*13)%5;e.fillStyle=["#d9785e","#d26f56","#de8266","#cf6b52","#d97b60"][(o+5)%5],e.beginPath(),e.roundRect(s+2,a*i+2,r-4,i-4,3),e.fill()}});function y_(e,t){return El((i,r)=>{i.fillStyle=e,i.fillRect(0,0,r,r),i.strokeStyle=t,i.lineWidth=2;let a=r/4,n=r/2;for(let s=0;s<4;s++){i.beginPath(),i.moveTo(0,s*a),i.lineTo(r,s*a),i.stroke();for(let o=0;o<3;o++){let l=o*n+(s%2?n/2:0);i.beginPath(),i.moveTo(l,s*a),i.lineTo(l,s*a+a),i.stroke()}}})}var dx=y_("#f1e2c4","rgba(170,140,100,.35)"),px=El((e,t)=>{let i=t/4;for(let r=0;r<4;r++)for(let a=0;a<4;a++)e.fillStyle=(r+a)%2?"#8fd06a":"#9ad874",e.fillRect(r*i,a*i,i,i);for(let r=0;r<260;r++)e.fillStyle=r%3?"rgba(70,140,50,.18)":"rgba(255,255,255,.18)",e.fillRect(r*97%t,r*61%t,2,3)}),M_="#a8dcf0",fx=yr(M_,{roughness:.15,metalness:.1,emissive:1919580,emissiveIntensity:.15}),S_="#7cc8f0";function b_(e,t,i,r){e.save(),e.beginPath(),e.arc(t,i,r,0,Math.PI*2),e.clip();let a=[["#f4e4c4",0],["#d9a36a",.16],["#f0d6ab",.27],["#c98a55",.38],["#f6e8cc",.5],["#d39a62",.62],["#ecd0a3",.72],["#c7884f",.82],["#f1dcb5",.9]];a.forEach(([s,o],l)=>{let h=i-r+o*2*r,c=i-r+(a[l+1]||[0,1])[1]*2*r;e.fillStyle=s,e.beginPath(),e.moveTo(t-r,h);for(let u=0;u<=2*r;u+=8)e.lineTo(t-r+u,h+Math.sin(u*.05+l)*3);e.lineTo(t+r,c+4),e.lineTo(t-r,c+4),e.closePath(),e.fill()}),e.fillStyle="#c4573d",e.beginPath(),e.ellipse(t+r*.32,i+r*.3,r*.22,r*.12,-.08,0,Math.PI*2),e.fill(),e.fillStyle="#e48a6c",e.beginPath(),e.ellipse(t+r*.3,i+r*.29,r*.12,r*.06,-.08,0,Math.PI*2),e.fill();let n=e.createRadialGradient(t-r*.4,i-r*.45,r*.1,t,i,r*1.05);n.addColorStop(0,"rgba(255,255,255,.35)"),n.addColorStop(.6,"rgba(255,255,255,0)"),n.addColorStop(1,"rgba(90,50,30,.35)"),e.fillStyle=n,e.fillRect(t-r,i-r,2*r,2*r),e.restore(),e.beginPath(),e.arc(t,i,r,0,Math.PI*2),e.lineWidth=10,e.strokeStyle="#ffffff",e.stroke()}var T_=(()=>{let e=document.createElement("canvas");e.width=550,e.height=340;let t=e.getContext("2d");t.fillStyle=S_,t.fillRect(0,0,550,340),t.strokeStyle="#ffffff",t.lineWidth=14,t.strokeRect(7,7,536,326),b_(t,275,170,112);let i=new vi(e);return i.colorSpace=vt,i.anisotropy=4,i})(),mx=(()=>{let e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d"),i=[["#f4e4c4",0],["#d9a36a",.14],["#f0d6ab",.26],["#c98a55",.37],["#f6e8cc",.48],["#d39a62",.6],["#ecd0a3",.71],["#c7884f",.81],["#f1dcb5",.9]];i.forEach(([a,n],s)=>{let o=n*256,l=(i[s+1]||[0,1])[1]*256;t.fillStyle=a,t.beginPath(),t.moveTo(0,o);for(let h=0;h<=512;h+=8)t.lineTo(h,o+Math.sin(h*.04+s*1.7)*3);t.lineTo(512,l+4),t.lineTo(0,l+4),t.closePath(),t.fill()}),t.fillStyle="#c4573d",t.beginPath(),t.ellipse(330,168,34,16,0,0,Math.PI*2),t.fill(),t.fillStyle="#e48a6c",t.beginPath(),t.ellipse(328,167,18,8,0,0,Math.PI*2),t.fill();let r=new vi(e);return r.colorSpace=vt,r.anisotropy=4,r})(),gx=new ei({map:T_,side:Et,roughness:.8}),wl={dino:"#e98561",aquarium:"#509fb4",zoo:"#e7ad58"},Zu={dino:[.051,-.118],aquarium:[-.029,-.119],zoo:[.038,-.121]};function xa(e,t,i,r,a,n,s,o,l){let h=Wr(new et(new gt(1,12,8),yr(t,l)),e);return h.position.set(i,r,a),h.scale.set(n,s,o),h}var il=.38,rl=.49,Ju=-.19,Ku=-.16,$i={roughness:.3,metalness:.13},yc,Co,Mc;function Qu(e,[t,i,r,a]){let n=new Hi(e,{curveSegments:8,depth:.037,bevelEnabled:!0,bevelSegments:3,bevelSize:.012,bevelThickness:.025,steps:1});n.translate(0,0,-.0185);let s=n.getAttribute("position"),o=n.getAttribute("uv");for(let l=0;l<s.count;l++)o.setXY(l,(s.getX(l)-t)/r,(s.getY(l)-i)/a);return n}function er(e,t,i){e.fillStyle=t,e.beginPath(),i(e),e.closePath(),e.fill()}function Ea(e,t,i,r,a,n){er(e,t,s=>s.ellipse(i,r,a,n,0,0,Math.PI*2))}function E_([e,t,i,r],a,n){let s=document.createElement("canvas");s.width=384,s.height=320;let o=s.getContext("2d");o.fillStyle=a,o.fillRect(0,0,s.width,s.height),o.translate(-e*s.width/i,s.height+t*s.height/r),o.scale(s.width/i,-s.height/r),n(o);let l=new vi(s);return l.colorSpace=vt,new ei({map:l,...$i})}function $u(e,t,i,r){return[Qu(e,t),E_(t,i,r)]}var w_={};function A_(){let e=new Zt;return e.moveTo(-.218,.045),e.bezierCurveTo(-.164,.025,-.131,.053,-.084,.065),e.quadraticCurveTo(-.028,.093,.014,.076),e.quadraticCurveTo(.039,.093,.054,.126),e.quadraticCurveTo(.078,.159,.129,.151),e.quadraticCurveTo(.145,.151,.151,.141),e.bezierCurveTo(.192,.143,.219,.137,.22,.107),e.quadraticCurveTo(.226,.082,.206,.074),e.quadraticCurveTo(.221,.064,.202,.052),e.quadraticCurveTo(.168,.033,.123,.044),e.quadraticCurveTo(.1,.045,.093,.013),e.lineTo(.128,-.007),e.quadraticCurveTo(.145,-.026,.119,-.026),e.lineTo(.07,-.015),e.quadraticCurveTo(.062,-.039,.041,-.05),e.lineTo(.059,-.088),e.quadraticCurveTo(.091,-.095,.083,-.109),e.quadraticCurveTo(.066,-.126,.034,-.114),e.lineTo(.009,-.089),e.lineTo(-.005,-.062),e.lineTo(-.037,-.087),e.quadraticCurveTo(-.016,-.098,-.025,-.109),e.quadraticCurveTo(-.046,-.123,-.076,-.108),e.quadraticCurveTo(-.088,-.1,-.079,-.082),e.lineTo(-.061,-.035),e.quadraticCurveTo(-.089,-.021,-.093,.002),e.quadraticCurveTo(-.151,-.009,-.219,.028),e.quadraticCurveTo(-.233,.037,-.218,.045),$u(e,[-.25,-.145,.5,.33],wl.dino,t=>{er(t,"#ffbc7e",i=>{i.moveTo(-.081,.008),i.bezierCurveTo(-.032,-.016,.064,.001,.107,.051),i.bezierCurveTo(.128,.038,.147,.036,.169,.038),i.bezierCurveTo(.125,.03,.097,.023,.083,-.008),i.bezierCurveTo(.057,-.056,-.01,-.071,-.062,-.037)});for(let[i,r,a]of[[-.146,.033,.01],[-.11,.044,.012],[-.072,.06,.015],[-.036,.072,.018],[.001,.07,.016]])er(t,"#ab4e40",n=>{n.moveTo(i-a,r+.012),n.quadraticCurveTo(i,r-.031,i+a,r+.01),n.quadraticCurveTo(i,r+.02,i-a,r+.012)});er(t,"#663841",i=>{i.moveTo(.208,.088),i.quadraticCurveTo(.16,.079,.128,.064),i.quadraticCurveTo(.164,.042,.207,.069),i.quadraticCurveTo(.212,.076,.208,.088)});for(let[i,r]of[[.158,.072],[.175,.077],[.192,.081]])er(t,"#fff0c6",a=>{a.moveTo(i-.007,r),a.lineTo(i+.006,r+.004),a.lineTo(i+.003,r-.01)});Ea(t,"#fff0c6",.133,.109,.017,.015),Ea(t,"#452f36",.138,.109,.01,.011),Ea(t,"#fff6e3",.141,.113,.003,.003),Ea(t,"#8e4540",.197,.109,.006,.004),er(t,"#bc5542",i=>{i.moveTo(.021,-.004),i.quadraticCurveTo(.034,-.023,.062,-.016),i.quadraticCurveTo(.074,-.025,.062,-.03),i.quadraticCurveTo(.031,-.034,.021,-.004)})})}function R_(){let e=new Zt;return e.moveTo(.215,.045),e.bezierCurveTo(.221,.005,.184,-.03,.132,-.053),e.quadraticCurveTo(.095,-.068,.056,-.064),e.quadraticCurveTo(.02,-.102,-.02,-.112),e.quadraticCurveTo(-.055,-.121,-.048,-.101),e.quadraticCurveTo(-.047,-.081,-.017,-.057),e.bezierCurveTo(-.079,-.048,-.134,-.02,-.16,.017),e.quadraticCurveTo(-.205,.019,-.229,.049),e.quadraticCurveTo(-.235,.062,-.214,.059),e.quadraticCurveTo(-.176,.054,-.159,.059),e.quadraticCurveTo(-.155,.082,-.117,.105),e.quadraticCurveTo(-.096,.116,-.104,.096),e.quadraticCurveTo(-.106,.064,-.129,.038),e.bezierCurveTo(-.081,.005,-.044,.021,-.018,.044),e.quadraticCurveTo(-.012,.061,-.026,.076),e.quadraticCurveTo(-.012,.085,.013,.063),e.bezierCurveTo(.08,.098,.208,.104,.215,.045),$u(e,[-.25,-.15,.5,.29],wl.aquarium,t=>{er(t,"#bde7df",i=>{i.moveTo(-.183,.023),i.bezierCurveTo(-.11,-.022,.012,-.041,.089,-.036),i.quadraticCurveTo(.17,-.033,.217,.024),i.lineTo(.231,-.134),i.lineTo(-.183,-.135)}),er(t,"#277184",i=>{i.moveTo(.085,-.03),i.quadraticCurveTo(.054,-.086,-.027,-.112),i.quadraticCurveTo(-.067,-.125,-.041,-.089),i.quadraticCurveTo(-.017,-.049,.044,-.025),i.quadraticCurveTo(.066,-.017,.085,-.03)}),er(t,"#7ac8d4",i=>{i.moveTo(.015,.04),i.quadraticCurveTo(.095,.093,.174,.058),i.quadraticCurveTo(.194,.048,.185,.042),i.quadraticCurveTo(.1,.068,.015,.04)}),t.strokeStyle="#286778",t.lineWidth=.004,t.lineCap="round",t.beginPath(),t.moveTo(.202,.016),t.quadraticCurveTo(.158,-.019,.105,-.007),t.stroke(),Ea(t,"#224d5e",.126,.024,.01,.012),Ea(t,"#ecf9ec",.13,.028,.003,.004)})}function C_(){let e=new Zt;return e.moveTo(-.151,.027),e.quadraticCurveTo(-.17,.073,-.126,.088),e.bezierCurveTo(-.086,.106,-.043,.077,-.004,.087),e.bezierCurveTo(.028,.098,.039,.176,.052,.227),e.quadraticCurveTo(.057,.246,.071,.253),e.quadraticCurveTo(.054,.291,.087,.278),e.quadraticCurveTo(.099,.273,.104,.26),e.quadraticCurveTo(.139,.27,.144,.249),e.quadraticCurveTo(.169,.251,.174,.23),e.quadraticCurveTo(.179,.206,.145,.202),e.quadraticCurveTo(.127,.196,.106,.207),e.bezierCurveTo(.096,.161,.074,.079,.062,.034),e.quadraticCurveTo(.057,.009,.054,-.017),e.lineTo(.058,-.108),e.quadraticCurveTo(.039,-.125,.018,-.112),e.lineTo(.005,-.025),e.quadraticCurveTo(-.035,-.039,-.078,-.027),e.lineTo(-.097,-.111),e.quadraticCurveTo(-.116,-.125,-.135,-.11),e.lineTo(-.125,-.018),e.quadraticCurveTo(-.146,-.006,-.151,.027),Qu(e,[Ju,Ku,il,rl])}function P_(){let e=document.createElement("canvas");e.width=256,e.height=320;let t=e.getContext("2d");t.fillStyle="#ffc65e",t.fillRect(0,0,256,320),t.save(),t.translate(-Ju*256/il,320+Ku*320/rl),t.scale(256/il,-320/rl),t.fillStyle="#a75d38";for(let[a,[n,s,o,l]]of[[-.119,.053,.023,.019],[-.067,.064,.021,.017],[-.022,.053,.019,.015],[-.09,.022,.025,.017],[-.043,.015,.018,.019],[.006,.012,.019,.016],[.035,.059,.015,.019],[.05,.099,.015,.018],[.065,.131,.014,.017],[.074,.172,.015,.019],[.083,.2,.012,.012],[-.113,-.054,.01,.017],[.03,-.054,.011,.017],[-.125,.014,.015,.013]].entries()){let h=Array.from({length:6},(c,u)=>{let d=(u+a*.13)*Math.PI/3,p=.82+.16*Math.sin(u*4.21+a*1.3);return[n+o*Math.cos(d)*p,s+l*Math.sin(d)*p]});t.beginPath();for(let c=0;c<h.length;c++){let[u,d]=h[c],[p,g]=h[(c+1)%h.length];if(c===0){let v=h.at(-1);t.moveTo((u+v[0])/2,(d+v[1])/2)}t.quadraticCurveTo(u,d,(u+p)/2,(d+g)/2)}t.fill()}let i=(a,n,s,o,l)=>{t.fillStyle=a,t.beginPath(),t.ellipse(n,s,o,l,0,0,Math.PI*2),t.fill()};i("#ffe3a4",.154,.223,.023,.014),i("#52372d",.12,.244,.008,.009),i("#fff6d7",.122,.247,.0027,.003),i("#a05f43",.165,.225,.0037,.0028),t.restore();let r=new vi(e);return r.colorSpace=vt,new ei({map:r,...$i})}function L_(e){yc??=C_(),Co??=P_(),Wr(new et(yc,[Co,Co]),e);let t="#e9a84b",i="#9b5c3a";for(let[a,n,s]of[[-.069,-.057,-.07],[-.011,-.057,.11]]){let o=xa(e,t,a,n,-.036,.016,.06,.019,$i);o.rotation.z=s,xa(e,i,a,-.111,-.036,.019,.014,.02,$i)}for(let a of[-.117,.038])xa(e,i,a,-.109,.002,.02,.014,.026,$i);for(let[a,n,s]of[[.108,.271,.02],[.13,.267,-.021]])xa(e,t,a,n+.012,s,.009,.024,.01,$i),xa(e,i,a,n+.031,s,.01,.01,.011,$i);let r=new It([new R(-.137,.052,0),new R(-.166,.034,0),new R(-.177,-.004,0)]);Wr(new et(new Ut(r,7,.007,5,!1),yr(t,$i)),e),xa(e,i,-.177,-.004,0,.011,.016,.01,$i)}function I_(e,t){Mc??=new Ut(new It([new R(0,0,0),new R(.022,.25,.012),new R(-.017,.57,-.014),new R(.009,.84,.008),new R(0,1,0)]),11,.0033,5,!1);let i=new et(Mc,yr("#f3e6c8",{roughness:.88}));return i.scale.set(t,e,t),i}function U_(e){let t=new Be;if(e==="zoo")L_(t);else{let[n,s]=w_[e]??=e==="aquarium"?R_():A_();Wr(new et(n,[s,s]),t)}let i=Wr(new et(new Fu(.015,.026,6),yr(wl[e])),t),[r,a]=Zu[e];return i.position.set(r,a,0),t.traverse(n=>{n.castShadow=!1,n.receiveShadow=!1,n.userData.noRay=!0}),t}function D_(e,t=1){let i=new Be,[r,a]=Zu[e],n=I_(.57+a-.013,.83);i.add(n),n.castShadow=!1;let s=U_(e);return s.position.set(-r,.57,0),i.add(s),i.position.z=.025,i.scale.setScalar(t),i}function N_(e){let t=new Be,i=Wr(new et(new zt(e,.018,7,22,Math.PI*.91),yr("#aa785b")),t);i.rotation.z=.045*Math.PI,i.position.z=.018;let r=yr("#8a6043"),a=yr("#ad825c");for(let n of[-1,1]){let s=(l,h,c)=>new R(n*l*e,h*e,c*e),o=(l,h,c)=>{let u=new It(l.map(d=>s(...d)));Wr(new et(new Ut(u,7,h*e,5,!1),c),t)};o([[.47,.88,.07],[.7,1.17,.01],[.86,1.48,-.13],[.88,1.79,-.17]],.087,r),o([[.72,1.23,.01],[1.03,1.3,-.07],[1.16,1.51,-.12]],.064,a),o([[.83,1.43,-.08],[.6,1.53,-.13],[.56,1.73,-.17]],.058,a)}return t.traverse(n=>{n.castShadow=!1,n.receiveShadow=!1}),t}var O_=[{id:"xmas",name:"\u8056\u8A95\u8DE8\u5E74",from:[12,15],to:[1,1]},{id:"cny",name:"\u65B0\u5E74\u5143\u5BB5",from:[2,1],to:[2,20],year:2027},{id:"easter",name:"\u5FA9\u6D3B\u7BC0",from:[3,18],to:[3,28],year:2027},{id:"dragonboat",name:"\u7AEF\u5348\u7BC0",from:[5,30],to:[6,9],year:2027},{id:"qixi",name:"\u4E03\u5915\u60C5\u4EBA\u7BC0",from:[7,29],to:[8,8],year:2027},{id:"midautumn",name:"\u4E2D\u79CB\u7BC0",from:[9,5],to:[9,15],year:2027},{id:"national",name:"\u570B\u6176\u65E5",from:[9,30],to:[10,10]},{id:"halloween",name:"\u842C\u8056\u7BC0",from:[10,21],to:[10,31]}],Sc,z_=(e,t)=>{let i=e.from[0]*100+e.from[1],r=e.to[0]*100+e.to[1];return i<=r?t>=i&&t<=r:t>=i||t<=r};function fn(e=new Date){if(Sc!==void 0)return Sc;let t=typeof location<"u"&&new URLSearchParams(location.search).get("festival");if(t)return t==="none"?null:t;let i=(e.getMonth()+1)*100+e.getDate();for(let r of O_)if(z_(r,i)){if(r.year){let a=r.from[0]*100+r.from[1]>r.to[0]*100+r.to[1];if(e.getFullYear()-(a&&i<=r.to[0]*100+r.to[1]?1:0)!==r.year)continue}return r.id}return null}function F_(e,t=!1){let i=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),n={},s={},o=e[0].morphTargetsRelative,l=new xt,h=0;for(let c=0;c<e.length;++c){let u=e[c],d=0;if(i!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;n[p]===void 0&&(n[p]=[]),n[p].push(u.attributes[p]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!a.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.morphAttributes[p])}if(t){let p;if(i)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,c),h+=p}}if(i){let c=0,u=[];for(let d=0;d<e.length;++d){let p=e[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+c);c+=e[d].attributes.position.count}l.setIndex(u)}for(let c in n){let u=bc(n[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in s){let u=s[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<s[c].length;++v)p.push(s[c][v][d]);let g=bc(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function bc(e){let t,i,r,a=-1,n=0;for(let h=0;h<e.length;++h){let c=e[h];if(c.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=c.itemSize),i!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=c.normalized),r!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=c.gpuType),a!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=c.array.length}let s=new t(n),o=0;for(let h=0;h<e.length;++h)s.set(e[h].array,o),o+=e[h].array.length;let l=new hi(s,i,r);return a!==void 0&&(l.gpuType=a),l}var ye=(e,t={})=>new ei({color:e,roughness:.8,metalness:0,...t});function ne(e,t,i,r=[0,0,0],a=[0,0,0],n=[1,1,1]){let s=new et(t,i);return s.position.set(...r),s.rotation.set(...a),s.scale.set(...n),s.castShadow=!0,s.receiveShadow=!0,e.add(s),s}var B_=(e,t=.55)=>ye(e,{roughness:t}),vx=new Bt({color:"#77382e",side:Et}),_x=ye("#22202a",{roughness:.3}),xx=ye("#f7a0a0",{transparent:!0,opacity:.35}),yx=ye("#b5533f"),Mx=B_("#3b3036",.5),Sx=(()=>{let e=new yl([new xe(0,0),new xe(0,.3),new xe(.05,.61),new xe(.17,.88),new xe(.39,1.1),new xe(.65,1.13),new xe(.81,1.04)]),t=[1.02,.84,.66,.48,.29,.15,.065],i=12,r=18,a=[],n=[];for(let c=0;c<=i;c++){let u=c/i,d=e.getPoint(u),p=e.getTangent(u),g=u*(t.length-1),v=Math.min(Math.floor(g),t.length-2),m=Tt.lerp(t[v],t[v+1],g-v);for(let f=0;f<r;f++){let y=f/r*Math.PI*2,x=m*Math.cos(y);if(a.push(d.x+p.y*x,d.y-p.x*x,m*Math.sin(y)),c<i){let M=c*r+f,C=c*r+(f+1)%r;n.push(M,M+r,C,C,M+r,C+r)}}}let s=(i+1)*r,o=s+1,l=e.getPoint(1);a.push(0,0,0,l.x,l.y,0);for(let c=0;c<r;c++){let u=(c+1)%r;n.push(s,c,u,o,i*r+u,i*r+c)}let h=new xt;return h.setAttribute("position",new rt(a,3)),h.setIndex(n),h.computeVertexNormals(),{cloth:h,tip:l}})(),bx=ye("#f5c234",{roughness:.35}),Tx=ye("#f27a24",{roughness:.6,side:Et}),Ex=ye("#eef3f6",{roughness:.25,metalness:.3}),wx=ye("#e2c98c",{roughness:.9,flatShading:!0}),Ax=ye("#b99a5a",{roughness:.9}),Rx=ye("#fbfbf8",{roughness:.7}),Cx=ye("#ffffff",{roughness:.55,side:Et,emissive:"#6a6e72"}),Px=ye("#d9dde2",{roughness:.6}),Lx=ye("#9aa3ad",{roughness:.4}),H_=new ei({vertexColors:!0,roughness:.7,side:Et});function k_(e){let t=[];e.traverse(i=>{i!==e&&!i.visible&&!i.userData.keep&&t.push(i)});for(let i of t)i.parent&&i.parent.remove(i)}function G_(e){let t=[];e.traverse(i=>t.push(i));for(let i of t){let r=i.children.filter(o=>o.isMesh&&!o.isSprite&&!o.userData.noMerge&&!o.children.length&&o.material&&!Array.isArray(o.material)&&!o.material.map&&!o.material.transparent&&o.visible);if(r.length<2)continue;let a=[];for(let o of r){o.updateMatrix();let l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();for(let p of Object.keys(l.attributes))p!=="position"&&p!=="normal"&&l.deleteAttribute(p);l.applyMatrix4(o.matrix);let h=o.material.color,c=o.material.emissive||h,u=l.attributes.position.count,d=new Float32Array(u*3);for(let p=0;p<u;p++)d[p*3]=Math.min(1,h.r+c.r*.5),d[p*3+1]=Math.min(1,h.g+c.g*.5),d[p*3+2]=Math.min(1,h.b+c.b*.5);l.setAttribute("color",new hi(d,3)),a.push(l)}let n=F_(a,!1);if(!n)continue;for(let o of r)i.remove(o);let s=new et(n,H_);s.castShadow=!0,s.receiveShadow=!0,i.add(s)}}var Ix=new R(0,-1,0);function Al(e,t){let i=document.createElement("canvas");return i.width=i.height=e,t(i.getContext("2d"),e),new vi(i)}var Po=new Map;function wa(e){if(Po.has(e))return Po.get(e);let t=e==="linen",i=e==="sleeve",r=Al(96,(n,s)=>{n.fillStyle=t?"#e8e8e8":"#c2c2c2",n.fillRect(0,0,s,s);for(let o=0;o<s;o+=8)for(let l=0;l<s;l+=8){n.fillStyle=t?"#d1d1d1":"#909090";let h=(l+(o%16?4:0))%s;n.fillRect(h,o,4,5),n.fillStyle=t?"#fff":"#ddd",n.fillRect(h,o,4,2)}});r.wrapS=r.wrapT=Gi,r.anisotropy=4,r.repeat.set(t?4:i?5:10,t?4:i?2:3);let a=new ei({color:t?"#fff0d5":"#a34c59",map:r,bumpMap:r,bumpScale:t?65e-5:.0014,roughness:.95});return Po.set(e,a),a}function V_(){let e=Al(256,t=>{t.lineCap="round",t.lineJoin="round",t.strokeStyle="#f8ca6a",t.fillStyle="#eeb24e",t.lineWidth=8,t.beginPath(),t.ellipse(111,109,69,58,0,0,2*Math.PI),t.stroke();for(let i of[25,48])t.beginPath(),t.ellipse(111,109,i,58,0,0,2*Math.PI),t.stroke();t.beginPath(),t.arc(111,33,11,0,2*Math.PI),t.stroke();for(let[i,r,a,n]of[[87,45,48,9],[84,167,54,9],[101,178,20,8]])t.fillRect(i,r,a,n);for(let i=-2;i<=2;i++)t.beginPath(),t.moveTo(111+3*i,187),t.lineTo(111+8*i,225),t.stroke();t.beginPath();for(let i=0;i<8;i++){let r=i*Math.PI/4-Math.PI/2,a=i%2?8:23,n=201+Math.cos(r)*a,s=45+Math.sin(r)*a;i?t.lineTo(n,s):t.moveTo(n,s)}t.closePath(),t.fill(),t.fillStyle="#fff0a8";for(let i=0;i<35;i++){let r=i*Math.PI*2/35;t.fillRect(111+69*Math.cos(r),109+58*Math.sin(r),2,2)}});return e.colorSpace=vt,e}var W_=new gt(1,14,10),Ui=ye("#e9a94e",{roughness:.42,metalness:.28}),ed=ye("#a62527",{roughness:.8}),Za=ye("#fff2d9",{roughness:1}),Tc=ye("#f4c5a5",{roughness:.92}),Ec=ye("#80543b"),Lo=ye("#39231c"),Qt=(e,t,i,r)=>ne(e,W_,t,i,[0,0,0],r),Mr=(e,t,i,r,a=Math.max(12,t.length*2))=>ne(e,new Ut(new It(t.map(n=>new R(...n))),a,i,6,!1),r);function X_(){let e=new Be;Qt(e,Za,[0,.032,0],[.049,.05,.036]),Qt(e,Za,[0,.089,.005],[.064,.061,.048]),Qt(e,Tc,[0,.085,.045],[.045,.042,.017]);for(let t of[-1,1]){let i=Qt(e,Tc,[t*.057,.083,.01],[.025,.013,.018]);i.rotation.z=t*-.35,Qt(e,Za,[t*.051,.111,.024],[.021,.024,.022]),Qt(e,Lo,[t*.016,.087,.059],[.0048,.0065,.003]),Qt(e,Za,[t*.017-.001,.089,.062],[.0018,.0018,.001]),Qt(e,ye("#df8e82"),[t*.027,.079,.056],[.007,.004,.0025]),Qt(e,Ec,[t*.025,-.01,.012],[.014,.012,.015]),Qt(e,Ec,[t*.045,.025,.016],[.014,.016,.011]);let r=[];for(let a=0;a<=21;a++){let n=a/21,s=.35+n*Math.PI*1.68,o=.022*(1-.78*n);r.push([t*(.049+o*Math.cos(s)),.12+o*Math.sin(s),.019+n*.01])}Mr(e,r,.008,Ui)}for(let[t,i,r]of[[-.03,.13,.038],[-.01,.143,.029],[.012,.144,.029],[.033,.131,.038]])Qt(e,Za,[t,i,r],[.018,.018,.016]);Qt(e,ed,[0,.028,.015],[.046,.032,.03]),Mr(e,[[0,.005,.041],[0,.041,.046],[0,.054,.039]],.0018,Ui);for(let t of[.023,.039]){Qt(e,Ui,[0,t,.046],[.0055,.003,.0026]);for(let i of[-1,1]){let r=Qt(e,Ui,[i*.009,t,.045],[.006,.0028,.002]);r.rotation.z=.35*i}}return Qt(e,Lo,[0,.077,.061],[.0032,.0023,.002]),Mr(e,[[-.008,.072,.06],[-.004,.07,.061],[0,.075,.062],[.004,.07,.061],[.008,.072,.06]],.0014,Lo),e}function j_(){let e=new Be;e.name="\u7D05\u8863\u96D9\u7F8A\u9AEE\u7B8D";let t=a=>new R(.245*Math.cos(a),.038+.218*Math.sin(a),.074+.012*Math.sin(a)),i=Array.from({length:37},(a,n)=>t(-.2+n*(Math.PI+.4)/36).toArray());Mr(e,i,.015,wa("sleeve"));let r=[];for(let a of[-1,1]){let n=t(a<0?2.17:.97),s=new Be;s.position.copy(n),s.userData.keep=1,e.add(s);let o=[];for(let u=0;u<=28;u++){let d=u/28,p=d*7*Math.PI;o.push([.011*Math.cos(p)+a*.027*d,.054*d,.011*Math.sin(p)])}Mr(s,o,.0031,Ui);let l=X_();l.position.set(a*.028,.071,0),s.add(l);let h=t(a<0?2.87:.27),c=ne(e,new mi(.016,.016,.005,14),Ui,[h.x,h.y-.014,h.z+.018],[Math.PI/2,0,0]);ne(c,new qt(.009,.009,.001,1,3e-4),ed,[0,.003,0],[Math.PI/2,0,0]),r.push({pivot:s,s:a})}return e.userData.animate=(a,n)=>{r.forEach(({pivot:s,s:o})=>{s.rotation.z=-o*.19+Math.sin(a*(n?9:3.4)+o*.8)*(n?.14:.038),s.rotation.x=Math.sin(a*4+o)*.047})},e}function Io(e){let t=Al(96,(i,r)=>{let a=r/2;if(e==="halo"){let n=i.createRadialGradient(a,a,8,a,a,a);n.addColorStop(0,"rgba(255,201,111,.53)"),n.addColorStop(.42,"rgba(255,177,80,.29)"),n.addColorStop(1,"rgba(255,151,47,0)"),i.fillStyle=n,i.fillRect(0,0,r,r);return}if(i.fillStyle="#ffe5a0",e==="plum"){for(let n=0;n<5;n++){let s=n*Math.PI*2/5-Math.PI/2;i.beginPath(),i.ellipse(a+17*Math.cos(s),a+17*Math.sin(s),17,12,s,0,Math.PI*2),i.fill()}i.fillStyle="#cb7236",i.beginPath(),i.arc(a,a,8,0,Math.PI*2),i.fill()}else{i.beginPath();for(let n=0;n<8;n++){let s=n*Math.PI/4,o=n%2?7:34,l=a+Math.cos(s)*o,h=a+Math.sin(s)*o;n?i.lineTo(l,h):i.moveTo(l,h)}i.closePath(),i.fill()}});return t.colorSpace=vt,t}function q_(e,t){let i=new Be;i.name="\u4E00\u822C\u6728\u661F\u5149\u5C3E",e.add(i);let r=23,a=(d,p,g)=>{let v=new xt,m=new Float32Array((r+1)*6),f=[],y=[];for(let E=0;E<=r;E++)if(f.push(E/r,0,E/r,1),E<r){let U=E*2;y.push(U,U+2,U+1,U+2,U+3,U+1)}let x=new hi(m,3).setUsage(qp);v.setAttribute("position",x),v.setAttribute("uv",new rt(f,2)),v.setIndex(y);let M=new Tr({side:Et,transparent:!0,depthWrite:!1,uniforms:{tint:{value:new dt(d)}},vertexShader:"varying vec2 trailUV; void main(){trailUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 trailUV; uniform vec3 tint; void main(){
        float edge=1.-abs(2.*trailUV.y-1.);
        float alpha=pow(edge,1.5)*pow(1.-trailUV.x,1.45)*smoothstep(0.,.09,trailUV.x);
        gl_FragColor=vec4(tint,alpha);
        #include <colorspace_fragment>
      }`}),C=new et(v,M);return C.frustumCulled=!1,i.add(C),{attribute:x,offset:p,width:g}},n=[a("#ffe3a0",.003,.014),a("#df6948",-.013,.019)],s=(d,p=i)=>{let g=new Pu(new gl({map:d,transparent:!0,depthWrite:!1,toneMapped:!1}));return p.add(g),g},o=s(Io("halo"),t);o.scale.setScalar(.29);let l=Io("star"),h=[s(l),s(l),s(l)],c=s(Io("plum")),u=Array.from({length:5},()=>s(l));return{root:i,halo:o,tick(d,p,g){for(let{attribute:C,offset:E,width:U}of n){for(let N=0;N<=r;N++){let T=N/r,b=d-.84*T,[F,G,ee]=g(b,p-.35*T),D=U*(1-.87*T);C.setXYZ(N*2,F+Math.cos(b)*D,G+E+D*.4,ee+Math.sin(b)*D),C.setXYZ(N*2+1,F-Math.cos(b)*D,G+E-D*.4,ee-Math.sin(b)*D)}C.needsUpdate=!0}h.forEach((C,E)=>{let[U,N,T]=g(d-.22-E*.22,p-.13*E);C.position.set(U,N+.039*Math.sin(p*3+E),T),C.scale.setScalar(.026-.004*E),C.material.opacity=.4+.22*Math.sin(p*4+E*1.8)});let v=(p+1.1)%6.8,m=v<.83;c.visible=m;for(let C of u)C.visible=m;if(!m)return;let[f,y,x]=g(d-.47,p-.22),M=Math.sin(Math.PI*v/.83);c.position.set(f,y+.052+v*.033,x),c.scale.setScalar(.051+v*.026),c.material.opacity=.87*M,u.forEach((C,E)=>{let U=E*Math.PI*2/5,N=.026+v*.082;C.position.set(f+N*Math.cos(U),y+.053+N*Math.sin(U),x+.012),C.scale.setScalar(.013),C.material.opacity=.52*M})}}}function Y_({suspension:e=!0}={}){let t=new Be;t.name="\u6728\u661F\u4E0B\u7684\u5C0F\u7D05\u71C8\u7C60",t.position.y=-.066;let i=new Be;t.add(i);let r=ye("#e84229",{roughness:.62,emissive:"#9c2412",emissiveIntensity:.32});e&&Mr(t,[[0,0,0],[0,-.011,0],[0,-.025,0]],.0021,Ui),i.position.y=-.024,Qt(i,r,[0,-.028,0],[.029,.025,.029]);for(let a of[-.008,-.048])ne(i,new mi(.015,.015,.006,16),Ui,[0,a,0]);for(let a=0;a<8;a++){let n=a*Math.PI/4,s=[];for(let o=0;o<=10;o++){let l=.21*Math.PI+o*.58*Math.PI/10,h=.0295*Math.sin(l);s.push([h*Math.cos(n),-.028+.025*Math.cos(l),h*Math.sin(n)])}Mr(i,s,.00135,Ui)}Qt(i,Ui,[0,-.054,0],[.006,.005,.006]);for(let a=0;a<5;a++){let n=a/5*Math.PI*2;Mr(i,[[.003*Math.cos(n),-.055,.003*Math.sin(n)],[.005*Math.cos(n),-.067,.005*Math.sin(n)]],.0012,Ui)}return t}var zr=ye("#f4ca72",{metalness:.25,roughness:.4,emissive:"#ffb844",emissiveIntensity:1.15}),wc=ye("#553420",{roughness:.85});function sn(e,t,i,r=zr,a=!1){let n=new It(t.map(s=>new R(...s)),a);return ne(e,new Ut(n,Math.max(16,t.length*3),i,6,a),r)}function Z_(e,t,i,r){let a={2:[[-.018,.048],[-.016,.062],[0,.068],[.017,.058],[.016,.041],[-.018,.003],[.02,.003]],7:[[-.02,.066],[.022,.066],[.011,.045],[-.011,0]]};if(t===0){let n=Array.from({length:24},(s,o)=>{let l=o*Math.PI/12;return[i+.02*Math.cos(l),r+.034+.034*Math.sin(l),.088]});sn(e,n,.0048,zr,!0)}else sn(e,a[t].map(([n,s])=>[i+n,r+s,.088]),.0048);sn(e,[[i,r-.003,.085],[i,r-.022,.08]],.0024)}function td(){let e=new Be;e.name="2027\u91D1\u661F\u9234\u943A\u9AEE\u7B8D";let t=wa("sleeve").clone();t.color.set("#963b4a");let i=h=>[.247*Math.cos(h),.035+.225*Math.sin(h),.074];sn(e,Array.from({length:43},(h,c)=>i(-.18+c*(Math.PI+.36)/42)),.013,t);let r=[];for(let h of[-1,1]){let c=h<0?2.23:.91,u=i(c),d=new Be;d.position.set(...u),d.userData.keep=1,e.add(d);let p=Array.from({length:37},(m,f)=>{let y=f/36,x=y*Math.PI*8;return[h*.027*y+.009*Math.cos(x),y*.055,.009*Math.sin(x)]});sn(d,p,.0025);let g=new Zt;for(let m=0;m<10;m++){let f=m*Math.PI/5+Math.PI/2,y=m%2?.021:.045,x=Math.cos(f)*y,M=Math.sin(f)*y;m?g.lineTo(x,M):g.moveTo(x,M)}g.closePath(),ne(d,new Hi(g,{depth:.009,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:1,steps:1}),zr,[h*.027,.099,-.003]),r.push({pivot:d,side:h});let v=new Be;v.position.set(...i(h<0?2.91:.23)),e.add(v),ne(v,new zt(.007,.002,5,12),zr,[0,-.017,.009]),ne(v,new gt(.017,16,10),zr,[0,-.04,.009],[0,0,0],[1,1.08,1]),ne(v,new zt(.017,.002,5,16),zr,[0,-.044,.009],[Math.PI/2,0,0]),ne(v,new Er(.0025,.012,.001),wc,[0,-.047,.0255]),ne(v,new gt(.0036,8,6),wc,[0,-.042,.0255])}[2,0,2,7].forEach((h,c)=>Z_(e,h,-.086+c*.057,.277-Math.abs(c-1.5)*.005)),e.traverse(h=>{h.isMesh&&h.material===zr&&(h.userData.noMerge=1)});let a=document.createElement("canvas");a.width=a.height=64;let n=a.getContext("2d"),s=n.createRadialGradient(32,32,2,32,32,32);s.addColorStop(0,"rgba(255,212,116,.33)"),s.addColorStop(.38,"rgba(255,190,69,.13)"),s.addColorStop(1,"rgba(255,176,47,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let o=new vi(a),l=new Bt({map:o,transparent:!0,depthWrite:!1,toneMapped:!1,side:Et});for(let{pivot:h,side:c}of r)ne(h,new xr(.145,.145),l,[c*.027,.099,-.013]);for(let h=0;h<4;h++)ne(e,new xr(.09,.11),l,[-.086+h*.057,.307,.072]);return e.userData.animate=(h,c)=>{for(let{pivot:u,side:d}of r)u.rotation.z=-d*.17+Math.sin(h*(c?8:3)+d)*(c?.11:.035),u.rotation.x=Math.sin(h*3.2+d)*.032},e}function id(e=new Date){let t=fn(e);if(t==="newyear")return!0;if(t!=="xmas")return!1;if((typeof location>"u"?null:new URLSearchParams(location.search))?.get("countdown")==="2027")return!0;let i=e.getFullYear(),r=e.getMonth(),a=e.getDate();return i===2026&&r===11&&a>=26||i===2027&&r===0&&a===1}var rd=.56;function ad(e,t,i,r=rd){k_(e),G_(e);let a=new Be,n=new Be;n.scale.setScalar(r),n.add(e),a.add(n);let s=i*r,o=new et(new Er(s*.55,s,s*.55),new Bt({visible:!1}));return o.position.y=s/2,a.add(o),{obj:a,hit:o,h:s,...t}}var J_=e=>e[Math.floor(Math.random()*e.length)],K_={clap:2.6,handshake:1.5,proud:4,pray:4,pat:6,nyGive:14,nyGet:14},Q_=new Set(["clap","handshake","proud","crouch","pray","waitdoor","dance","pat","nyGive","nyGet"]),Ac=new Set(["chat","icecream","gingerbread","tea"]),ts=e=>e*e*(3-2*e),zi=Tt.clamp;function nd(e,t,i){let r=new Map;function a(n){if(!n.isMesh||n.material.map||n.material.transparent)return;n.userData.noMerge=1;let s=n.material;if(!r.has(s)){let o=s.color.clone().add((s.emissive??s.color).clone().multiplyScalar(.5));o.r=Math.min(1,o.r),o.g=Math.min(1,o.g),o.b=Math.min(1,o.b),r.set(s,ye(o,{roughness:.7,side:Et}))}n.material=r.get(s)}for(let n of e)for(let s of n.children)(s.position.y<-.19||s.geometry?.type==="CapsuleGeometry")&&a(s);for(let n of t)for(let s of n.children)s.position.y<=-.149&&a(s);i&&a(i)}var ya={},Uo=(e,t,i)=>Tt.smoothstep(e,t,t+i);function sd(e,{body:t,head:i,arms:r,legs:a,skin:n,avery:s,expressions:o,face:l,radius:h,dress:c,headwear:u}){ya[s?"avery":"mayor"]=e,e.bowBody=t;let d=[],p=()=>s&&ya.mayor&&ya.mayor.nyTime!=null?ya.mayor.nyTime:e.nyTime||0,g=null;function v(q,ie,ue){let ce=(se,pe)=>Uo(q,se,pe),w=(se,pe)=>Math.sin(Math.PI*ce(se,pe)),_=w(7.23,.77),A=s?ue:e,k=s?e:ue,j=A.obj.getWorldPosition(y(0,0,0)),J=k.obj.getWorldPosition(y(0,0,0)),Me=J.clone().sub(j).setY(0);if(Me.lengthSq()<1e-6)return;Me.normalize();let le=y(-Me.z,0,Me.x),de=(se,pe,Ee)=>Me.clone().multiplyScalar(se).add(y(0,pe,0)).addScaledVector(le,Ee),Se=j.clone().add(J).multiplyScalar(.5).add(y(0,.233,0)).addScaledVector(le,.02),Ce=s?{h:.8,k:ce(1.23,.48)-ce(3.22,.54),n:w(1.77,1.02)+_,drop:ce(3.03,.56)}:{h:1,k:ce(1.84,.55)-ce(3.65,.36),n:w(2.47,.94)+.42*w(7.46,.62),drop:ce(3.46,.54)};if(t.rotation.x+=.19*Ce.n*ie,s&&(e.nyYaw=2.61*ce(8.19,.94)*ie),Ce.k>0)for(let se of[-1,1]){let pe=y(se*(.013+.069*Ce.drop)*Ce.h,(.249+.012*se-.072*Ce.drop)*Ce.h,(.115+.013*Ce.n)*Ce.h);d.push([se,e.obj.localToWorld(pe),Ce.k*ie])}let ae=ce(4.17,.97)-ce(6.02,.51),I=ce(4.59,.8)-ce(8.04,.61),te=ce(4.65,.65)-ce(6.35,.76);for(let se of[-1,1])!s&&ae>0&&d.push([se,Se.clone().add(de(-.025,.017-.101*ce(5.78,.58),-se*(.038+.049*ce(5.78,.54)))),ae*ie]),s&&I>0&&d.push([se,e.obj.localToWorld(y(se*.034,.193-.009*_,.092+.021*_)).lerp(Se.clone().add(de(.024,-.018,se*.036)),te),I*ie]);if(!s){if(!g){let Oe=ye("#e6b64d"),ke=new Be,at=new et(new qt(.069,.103,.012,2,.005),ye("#cc3023"));at.position.y=-.052,ke.add(at);let st=new et(new gt(.018,10,8),Oe);st.position.set(0,.008,.008),st.scale.z=.2,ke.add(st);let Z=new et(new qt(.06,.005,.004,2,.001),Oe);Z.position.set(0,.033,.008),ke.add(Z),ke.traverse(P=>{P.userData.noMerge=1,P.userData.keep=1,P.castShadow=!1}),g=ke}let se=e.obj.parent;se&&g.parent!==se&&se.add(g);let pe=Oe=>Oe.obj.getObjectByName("VIP palm +X").getWorldPosition(y(0,0,0)).lerp(Oe.obj.getObjectByName("VIP palm -X").getWorldPosition(y(0,0,0)),.5),Ee=pe(A).add(de(.024,-.012,0)).lerp(pe(k).add(de(-.018,.018,0)),ce(5.35,.35));se&&g.position.copy(se.worldToLocal(Ee)),g.rotation.set(0,.88-1.69*ce(5.19,.76)+Math.atan2(Me.x,Me.z)-Math.PI/2-(se?se.rotation.y:0),-.11+.22*_),g.scale.setScalar(Math.max(.001,.86*(ce(4.24,.41)-ce(8.01,.28)))),g.visible=q>4.24&&q<8.19}}let m=e.anim,f=new R(0,-1,0),y=(q,ie,ue)=>new R(q,ie,ue),x=r.map((q,ie)=>{let ue=s?-.215:-.222,ce=new Be;ce.name=ie===0?"VIP palm +X":"VIP palm -X",ce.position.y=ue;let w=q.children.filter(j=>j.position.y<-.19);q.add(ce);for(let j of w)j.position.y-=ue,ce.add(j);let _=q.children.find(j=>j.geometry?.type==="CapsuleGeometry"),A=_?.position.y,k=ne(q,new cn(s?.032:.028,.064,4,12),_?.material??n);return k.visible=!1,{arm:q,palm:ce,handY:ue,upper:_,restY:A,forearm:k,side:ie===0?1:-1}}),M=a.map(q=>q.position.clone()),C=new R(0,0,1),E=y(0,M[0].y,0),U=new bi,N=a.map(q=>{let ie=new Be;ie.position.y=-.12;let ue=q.children.filter(ce=>ce.position.y<=-.149);if(q.add(ie),s){let ce=new et(new cn(.039,.037,3,12),n);ce.position.y=-.0185,ce.userData.noMerge=!0,ie.add(ce)}for(let ce of ue)ce.position.y+=.12,ie.add(ce);return ie}),T=N.map(q=>{let ie=new Be;ie.position.y=-.083;for(let ue of[...q.children])ue.position.y>-.073||(ue.position.y+=.083,ie.add(ue));return q.add(ie),ie}),b=new Be;x[1].palm.add(b),ne(b,new Fu(.038,.096,14),ye("#bb8268"),[0,.012,.038],[0,0,Math.PI]),ne(b,new gt(.043,16,12),ye("#ebafbc"),[0,.071,.038]),b.scale.setScalar(s?.83:1),b.visible=!1;let F=new Be;x[1].palm.add(F),e.dogPalm=F,e.dogEyePoint=new R;let G=new R,ee=0,D=0,z=0,W=new Be;x[1].palm.add(W),W.position.set(0,0,.04);let $=ye("#b97945"),re=ye("#fff3da");ne(W,new gt(.038,8,6),$,[0,0,0]);for(let q of[-.032,.032])ne(W,new gt(.014,6,5),$,[q,-.041,0]);for(let q of[-.035,.035])ne(W,new gt(.014,6,5),$,[q,.032,0]);ne(W,new gt(.019,8,6),$,[0,.052,0]);for(let q of[-.008,.008])ne(W,new gt(.003,5,4),re,[q,.056,.018]);W.visible=!1;let Q=new Be;x[1].palm.add(Q),ne(Q,new mi(.028,.021,.038,12),ye("#fff0da"),[0,.014,.037]),ne(Q,new mi(.024,.024,.004,12),ye("#967346"),[0,.034,.037]),Q.visible=!1;let _e=new Map,fe,Y,oe=0,Re=!1;function De(){Y&&(Y.visible=!1,Y===fe&&u&&(u.visible=Re))}e.receiveVisitSouvenir=q=>{if(De(),q==="antlers")fe||(fe=N_(h*(s?1.24:1.16)),i.add(fe)),Re=u?.visible??!1,u&&(u.visible=!1),Y=fe;else{if(!_e.has(q)){let ie=D_(q,s?1.03:1.13);F.add(ie),_e.set(q,ie)}Y=_e.get(q)}return Y.visible=!0,oe=36,!0};let Fe=0,Ae,Ke=0,Le=0,$e,L=0,be=0,he=0;function ge(q,ie,ue,ce=!1){let{arm:w,palm:_,handY:A,upper:k,restY:j,forearm:J,side:Me}=q;if(_.position.set(0,A,0),_.quaternion.identity(),k&&(k.position.y=j,k.scale.y=1),J.visible=!!(ie&&ue>.001),!J.visible)return;let le=_.position.clone().applyQuaternion(w.quaternion).add(w.position).lerp(ie,ue),de;if(ce){let se=s?.112:.115,pe=-A-se,Ee=le.clone().sub(w.position),Oe=zi(Ee.length(),.097,se+pe-2e-4-.005*ue),ke=Ee.normalize();le.copy(w.position).addScaledVector(ke,Oe);let at=Tt.smoothstep(-ke.z,0,.75),st=y(Me*(.42+.84*at),-ke.z,ke.y);st.addScaledVector(ke,-st.dot(ke)).normalize();let Z=(se**2-pe**2+Oe**2)/(2*Oe),P=Math.sqrt(Math.max(0,se**2-Z**2));de=w.position.clone().addScaledVector(ke,Z).addScaledVector(st,P)}else de=w.position.clone().lerp(le,.43),de.x+=Me*.08*ue,de.y-=.075*ue,de.z+=.04*ue;let Se=de.clone().sub(w.position);w.quaternion.setFromUnitVectors(f,Se.clone().normalize());let Ce=w.quaternion.clone().invert(),ae=le.sub(w.position).applyQuaternion(Ce),I=Se.applyQuaternion(Ce),te=ae.clone().sub(I);k&&(k.position.y=Tt.lerp(j,-Se.length()/2,ce?1:ue),k.scale.y=Tt.lerp(1,Se.length()/.17,ce?1:ue)),J.position.copy(I).addScaledVector(te,.5),J.quaternion.setFromUnitVectors(f,te.clone().normalize()),J.scale.y=te.length()/.12,_.position.copy(ae),_.quaternion.copy(Ce)}e.r={body:t,legs:a,knees:N,ankles:T,head:i,rigs:x,poseHand:ge,dress:c,skin:n},e.canHoldHand=q=>q>0||!(oe>0&&Y!==fe),e.holdHand=(q,ie,ue)=>{ge(x[q>0?0:1],t.worldToLocal(ie.clone()),ue,!0)},e.sitDrop=.125,e.sitK=0,e.anim=(q,ie)=>{!s&&e.nyTime!=null&&Uo(e.nyTime,7.84,.5)-Uo(e.nyTime,8.6,.4)>.35&&(ie={...ie,wave:!0});let ue=ie.act??(ie.cheer?"clap":void 0),ce=(Q_.has(ue)||Ac.has(ue))&&(s?!["handshake","proud","nyGive"].includes(ue):!["waitdoor","nyGet"].includes(ue))&&!ie.walk&&(!ie.sit&&Fe===0||Ac.has(ue))?ue:void 0;ce!==$e&&($e=void 0),!Ae&&ce&&ce!==$e&&(Ae=ce,$e=ce,Ke=0),Ae&&(Ke+=q);let w=K_[Ae]??1/0,_=ce===Ae&&!!Ae&&Ke<w;Le=zi(Le+(_?q:-q)/.45,0,1);let A=ts(Le);!_&&Le===0&&(Ae=void 0);let k=Math.min(Ke,w);if(W.visible=Ae==="gingerbread"&&A>.05,Q.visible=Ae==="tea"&&A>.05,W.visible){let Z=Ke%5.2;W.scale.setScalar(Tt.smoothstep(Z,0,.4)-Tt.smoothstep(Z,2.1,3.05))}let j=Ae==="chat",J=ie.cover&&!j,Me=J?"laugh":_?{clap:"laugh",handshake:"smile",proud:"smile",crouch:"laugh",pat:"laugh",pray:"calm",chat:"smile",dance:"smile",nyGive:"smile",nyGet:p()>5.83?"laugh":"smile"}[Ae]:void 0,le=e.dogGesture?.food&&ue==="pat"&&!ie.walk,de=ie.dogPlay&&!ie.walk;z=de?z+q:0;let Se=(z+(s?0:.23))%5.7,Ce=de&&!le&&(Se>.58&&Se<1.34||Se>4.64&&Se<5.25);if(o.tick(q,ie.wave,de?Ce?"smile":"normal":ie.face,Me),m(q,ie),de&&(t.position.y=0,t.rotation.z=0),t.position.x=0,t.rotation.x=t.rotation.y=i.rotation.x=0,a.forEach((Z,P)=>{Z.position.copy(M[P]),Z.rotation.y=Z.rotation.z=0}),Fe=zi(Fe+(ie.sit?q:-q)/.9,0,1),e.sitK=ts(Fe),e.sitK>0){for(let Z of a)Z.rotation.x=Tt.lerp(Z.rotation.x,-1.48,e.sitK);t.position.y+=.115*e.sitK;for(let Z of r)Z.rotation.x-=.35*e.sitK}let ae=0;if(ie.look&&["chat","handshake","crouch","waitdoor","pat"].includes(Ae)){let Z=e.obj.getWorldPosition(y(0,0,0)),P=e.obj.getWorldQuaternion(new bi).invert(),Te=y(ie.look.x-Z.x,0,ie.look.z-Z.z).applyQuaternion(P);ae=zi(Math.atan2(Te.x,Te.z),-.9,.9)}he=Tt.damp(he,ae,7,q),t.rotation.y=he*.24*A,i.rotation.y+=he*.7*A;let I,te;L=zi(L+(J?q:-q)/.45,0,1),be=zi(be+(ie.talk?q:-q)/.45,0,1);let se=A,pe=s?.45:.46;for(let Z of N)Z.rotation.x=0;switch(c&&(c.morphTargetInfluences[0]=Ae==="crouch"||Ae==="pat"?A:0),d=[],s&&Ae!=="nyGet"&&(e.nyYaw=0),Ae!=="nyGive"&&(e.nyTime=null,g&&(g.visible=!1)),Ae){case"clap":{let Z=.036+.065*(.5+.5*Math.cos(k*Math.PI*4));I=y(Z,pe,.207),te=y(-Z,pe,.207);break}case"handshake":{let Z=Math.sin(k*Math.PI*4/1.5);r[1].rotation.x-=A*(1.05+.14*Z),r[1].rotation.z+=A*.16;break}case"proud":I=y(.163,.348,.048),te=y(-.163,.348,.048),i.rotation.x=-.14*A;break;case"icecream":te=y(s?-.16:-.178,.345+.063*(.5+.5*Math.sin(k*1.5)),.143);break;case"crouch":t.position.y-=.068*A;for(let Z of a)Z.rotation.x-=.77*A;for(let Z of N)Z.rotation.x=1.55*A;i.rotation.x=.18*A,I=y(.122,.294,.155),te=y(-.122,.294,.155);break;case"pat":{t.position.y-=.068*A;for(let Z of a)Z.rotation.x-=.77*A;for(let Z of N)Z.rotation.x=1.55*A;i.rotation.x=.26*A,I=y(.122,.294,.155),te=y(-.07,.25+.03*(.5+.5*Math.sin(k*6)),.27);break}case"tea":{let Z=Tt.smoothstep(k%5.4,1,1.8)-Tt.smoothstep(k%5.4,2.9,3.7);te=y(-.13+.07*Z,.3+.23*Z,.12+.062*Z),i.rotation.x=.32*A*Z,Q.rotation.x=.19*Z;break}case"gingerbread":{let Z=Ke%5.2,P=Tt.smoothstep(Z,1.05,1.95)-Tt.smoothstep(Z,3.1,4);te=y(-.13+.07*P,.3+.225*P,.12+.065*P),i.rotation.x=.33*A*P;break}case"nyGive":case"nyGet":{let Z=s?ya.mayor:ya.avery;s||(e.nyTime=k),Z&&v(s?p():k,A,Z);break}case"pray":{I=y(.035,pe+.044,.175),te=y(-.035,pe+.044,.175),i.rotation.x=.27*A*(.5-.5*Math.cos(k*Math.PI*1.5));break}case"waitdoor":{let Z=.5-.5*Math.cos(k*.68);i.rotation.y+=A*(.42*Math.sin(k*1.6)*(1-Z)+he*.25*Z);break}case"chat":t.rotation.z+=.026*A*Math.sin(k*2+(s?Math.PI:0)),i.rotation.z-=he*.15*A*(1-be),i.rotation.x=A*(.045+.028*be)*Math.sin(k*2.6);break;case"dance":{let Z=k*2.55+(s?.34:0),P=A*.23*Math.sin(Z),Te=t.rotation.z;t.position.add(E.clone().sub(E.clone().applyAxisAngle(C,P)).applyAxisAngle(C,Te)),t.rotation.z+=P,U.setFromAxisAngle(C,-P);for(let We of a)We.position.sub(E).applyQuaternion(U).add(E),We.quaternion.premultiply(U);i.rotation.z-=P*.34;let we=Math.cos(Z);r[0].rotation.z+=A*(.25+.17*we),r[1].rotation.z-=A*(.25-.17*we),r[0].rotation.x-=A*(.16+.2*we),r[1].rotation.x-=A*(.16-.2*we);break}}let Ee=ts(L);if(Ee>0){i.rotation.x+=Ee*.17,i.rotation.z-=Ee*.07;let Z=l.localToWorld(y(-h*.6,-h*.69,h*.78));te=t.worldToLocal(Z),se=Ee}if(oe>0&&(oe-=q,oe<=0&&De()),oe>0&&Y!==fe||ie.balloonReach>0){let Z=ie.balloonReach||0;te=y(s?-.147:-.157,.24+.045*Z,.105+.085*Z),se=1}let Oe=e.dogGesture;if(Oe&&ue==="pat"&&!ie.walk){let{age:Z,food:P,reach:Te}=Oe,we=(ut,Mt)=>ts(zi((Z-ut)/(Mt-ut),0,1)),We=we(.12,.58)-we(.6,.96),Ge=P?we(.18,.94)-we(1.25,1.88):we(.58,.91)-we(.99,1.43);if(se=Math.max(Te,we(0,.27)*(1-we(P?1.45:1.05,P?1.94:1.48))),se>0){let ut=y(-.13+.09*(Ge+Te),.31+(P?.21*Ge:.3*We+.12*Ge)-.02*Te,.085+(P?.14:.145)*(Ge+Te)-(P?0:.16*We));te=(te||ut).lerp(ut,se),se=Math.max(A,se)}else se=A}let ke=(Ae==="pat"||ue==="pat")&&(ie.dogPlay||!!Oe);if(t.position.z=0,ke){let Z=A*(.105+(le?.085*Math.sin(Math.PI*zi(Oe.age/2.8,0,1)):0));t.rotation.x=Z,t.position.z=-E.y*Math.sin(Z),t.position.y+=E.y*(1-Math.cos(Z));for(let P of a)P.rotation.x-=Z;i.rotation.x-=Z}for(let Z of T)Z.rotation.x=ke?-.78*A:0;ke&&(t.position.y+=.068*A-.12*(1-Math.cos(.77*A))-.083*(1-Math.cos(.78*A)));let at=0,st=0;if(de&&e.yardDogHead&&(e.yardDogHead.localToWorld(G.set(0,.195,.208)),t.worldToLocal(G).sub(i.position),at=zi(-Math.atan2(G.y,Math.hypot(G.x,G.z))-.02,-.52,.56)-i.rotation.x,st=zi(Math.atan2(G.x,G.z),-.76,.76)-i.rotation.y),ee=Tt.damp(ee,at,14,q),D=Tt.damp(D,st,12,q),i.rotation.x+=ee,i.rotation.y+=D,de?i.localToWorld(e.dogEyePoint.set(0,-.006,.22)):e.yardDogHead=null,Ae==="pat"&&ie.patDog&&e.yardDogHead){let Z=Math.sin((ie.patAge-1.3)*5),P=e.yardDogHead.localToWorld(y(.055,.276+.015*Z,.086+.025*Z));te=t.worldToLocal(P)}ge(x[0],I,A,ke),ge(x[1],te,se,ke||Ae==="gingerbread"||Ae==="tea"||Ee>0);for(let[Z,P,Te]of d)ge(x[Z>0?0:1],t.worldToLocal(P.clone()),Te,!0);F.quaternion.copy(x[1].arm.quaternion).multiply(x[1].palm.quaternion).invert(),oe>0&&Y!==fe&&(Y.rotation.z=.12+Math.sin(ie.ph||0)*.06),b.visible=ue==="icecream"&&Ae==="icecream"&&_}}function od({originalMouth:e,P:t,HR:i,face:r,mInk:a,mouthPitch:n,lashes:s=!1}){function o(m,f,y){r.updateWorldMatrix(!0,!0);let x=r.matrixWorld.clone().invert();m.traverse(M=>{if(!M.isMesh)return;let C=x.clone().multiply(M.matrixWorld),E=C.clone().invert(),U=M.geometry.attributes.position,N=new R;for(let T=0;T<U.count;T++){N.fromBufferAttribute(U,T);let b=y?N.z:0;N.applyMatrix4(C);let F=Math.asin(Math.max(-1,Math.min(1,N.y/i))),G=t(Math.PI/2,F).x,ee=t(0,F).z;N.z=ee*Math.sqrt(Math.max(0,1-(N.x/G)**2))+f+b,N.applyMatrix4(E),U.setXYZ(T,N.x,N.y,N.z)}U.needsUpdate=!0,M.geometry.computeBoundingSphere()})}o(e,.0022,!0);let l={\u539F\u7248:e,\u5FAE\u7B11:e,\u9589\u773C:e};function h(m,f,y,x,M=.003){let C=t(m,f),E=new bi().setFromUnitVectors(new R(0,0,1),C.clone().normalize());return new R(y,x,0).applyQuaternion(E).add(C).normalize().multiplyScalar(i+M)}function c(m,f,y,x,M){let C=y.map(b=>new xe(...b));C[0].distanceTo(C.at(-1))<1e-7&&C.pop();let E=os.triangulateShape(C,[]),U=[];for(let b of E){let F=function(W,$){let re=W/z,Q=$/z;return h(m,f,G.x+(ee.x-G.x)*re+(D.x-G.x)*Q,G.y+(ee.y-G.y)*re+(D.y-G.y)*Q,M).toArray()},[G,ee,D]=b.map(W=>C[W]),z=8;for(let W=0;W<z;W++)for(let $=0;$<z-W;$++)U.push(...F(W,$),...F(W+1,$),...F(W,$+1)),W+$<z-1&&U.push(...F(W+1,$),...F(W+1,$+1),...F(W,$+1))}let N=new xt;N.setAttribute("position",new rt(U,3)),N.computeVertexNormals();let T=new et(N,new Bt({color:x,side:Et}));return r.add(T),T}function u(m,f){let y=new Be;r.add(y);let x=c(0,n,m,"#793b2c",.004);if(y.add(x),o(x,.0026,!1),f){let M=c(0,n,f,"#e77e68",.005);y.add(M),o(M,.0036,!1)}return y}let d=new Zt;d.moveTo(-.042,-.018),d.quadraticCurveTo(0,-.032,.042,-.018),d.bezierCurveTo(.039,-.052,.022,-.072,0,-.073),d.bezierCurveTo(-.022,-.072,-.039,-.052,-.042,-.018),d.closePath();let p=new Zt;p.moveTo(-.025,-.057),p.quadraticCurveTo(0,-.043,.025,-.057),p.quadraticCurveTo(.015,-.07,0,-.07),p.quadraticCurveTo(-.015,-.07,-.025,-.057),p.closePath(),l.\u958B\u5FC3\u5927\u7B11=u(d.getPoints(24).map(m=>[m.x,m.y]),p.getPoints(24).map(m=>[m.x,m.y]));let g=[];for(let m of[-1,1]){let f=Array.from({length:25},(x,M)=>{let C=(M/24*2-1)*.023;return h(m*.33,-.03,C,.014*(1-(C/.023)**2)-.005,.006)}),y=new et(new Ut(new It(f),32,.0045,8,!1),a);if(r.add(y),g.push(y),s){let x=[h(m*.33,-.03,m*.021,-.004,.006),h(m*.33,-.03,m*.031,.003,.006),h(m*.33,-.03,m*.036,.009,.006)],M=new et(new Ut(new It(x),12,.003,8,!1),a);r.add(M),g.push(M)}}let v=[-1,1].map(m=>{let f=Array.from({length:17},(x,M)=>{let C=M/8-1;return h(m*.33,-.03,C*.024,.012*C*C-.009,.007)}),y=new et(new Ut(new It(f),20,.0038,6,!1),a);return r.add(y),y});return{mouths:l,smileEyes:g,calmEyes:v}}var Do={normal:"\u539F\u7248",smile:"\u5FAE\u7B11",laugh:"\u958B\u5FC3\u5927\u7B11",calm:"\u9589\u773C"};function ld(e){let t="\u539F\u7248",i="\u539F\u7248",r=0;return e(t),{react(a,n=3){Object.values(Do).includes(a)&&(r=Math.max(0,n),i=t=a,e(t))},tick(a,n,s,o){r=Math.max(0,r-a);let l=Do[s]??Do[o]??(n?"\u958B\u5FC3\u5927\u7B11":r>0?i:"\u539F\u7248");l!==t&&(t=l,e(l))}}}var $_="#3e4c32",ls="#f1dfb7",No=new Map;function Rl(e,t){if(!No.has(e)){let i=document.createElement("canvas");i.width=i.height=256,t(i.getContext("2d"));let r=window.preTex(e==="\u725B\u4ED4\u8932\u7BA1"?"legs":"waist",i);r.colorSpace=vt,No.set(e,r)}return No.get(e)}function hd(e,t,i,r){e.save(),e.translate(t,i),e.strokeStyle=ls,e.lineWidth=Math.max(2,r*.15),e.lineCap="round",e.beginPath();for(let a=0;a<6;a++)e.moveTo(0,0),e.lineTo(0,-r),e.moveTo(-r*.28,-r*.69),e.lineTo(0,-r*.45),e.lineTo(r*.28,-r*.69),e.rotate(Math.PI/3);e.stroke(),e.restore()}function Rc(e=!1){let t=Rl(e?"\u8896\u91DD\u7E54":"\u8863\u8EAB\u91DD\u7E54",i=>{i.fillStyle=$_,i.fillRect(0,0,256,256);let r=e?8:4;for(let a=0;a<256;a+=r){i.fillStyle=a%(r*4)===0?"#465338":"#34432d",i.fillRect(a,0,1,256),i.strokeStyle="rgba(201,216,169,.10)",i.lineWidth=1,i.beginPath();for(let n=0;n<256;n+=8)i.moveTo(a+1,n+2),i.lineTo(a+r*.5,n+6),i.lineTo(a+r-1,n+2);i.stroke()}if(e)for(let a of[32,96,160,224])i.save(),i.translate(a,85),i.scale(.38,1),hd(i,0,0,30),i.restore()});return ye("#ffffff",{map:t,roughness:.87})}function e2(){return Rl("\u8056\u8A95\u6A39\u8207\u96EA\u82B1",e=>{for(let[t,i]of[[29,12],[72,15],[128,20],[184,15],[227,12]])hd(e,t,47,i);e.fillStyle="#81613c",e.fillRect(117,191,22,25);for(let[t,i,r,a]of[[145,66,59,"#73874c"],[119,53,58,"#819653"],[96,41,53,"#92a462"]])e.fillStyle=a,e.beginPath(),e.moveTo(128,t),e.quadraticCurveTo(128-i*.4,t+r*.55,128-i,t+r*.86),e.quadraticCurveTo(128,t+r*1.18,128+i,t+r*.86),e.quadraticCurveTo(128+i*.4,t+r*.55,128,t),e.fill();e.fillStyle="#eac270",e.beginPath();for(let t=0;t<10;t++){let i=-Math.PI/2+t*Math.PI/5,r=t%2?7:15,a=128+Math.cos(i)*r,n=90+Math.sin(i)*r;t===0?e.moveTo(a,n):e.lineTo(a,n)}e.closePath(),e.fill();for(let[t,i,r]of[[119,126,"#b75649"],[145,142,ls],[126,162,ls],[96,183,ls],[153,178,"#a9473f"]])e.fillStyle=r,e.beginPath(),e.arc(t,i,6,0,Math.PI*2),e.fill()})}function Cc(e=!1){let t=Rl(e?"\u725B\u4ED4\u8932\u7BA1":"\u725B\u4ED4\u8932\u8170",i=>{let r=i.createLinearGradient(0,0,256,0);for(let[a,n]of[[0,"#536e8b"],[.17,"#415d79"],[.25,"#304964"],[.5,"#425e7b"],[.75,"#304964"],[.83,"#415d79"],[1,"#536e8b"]])r.addColorStop(a,n);if(i.fillStyle=r,i.fillRect(0,0,256,256),e)for(let a of[0,256]){i.save(),i.translate(a,115),i.scale(1,1.55);let n=i.createRadialGradient(0,0,0,0,0,45);n.addColorStop(0,"rgba(153,182,205,.30)"),n.addColorStop(1,"rgba(153,182,205,0)"),i.fillStyle=n,i.fillRect(-45,-45,90,90),i.restore()}for(let[a,n]of[[0,"rgba(189,208,225,.16)"],[1,"rgba(15,33,58,.19)"]]){i.strokeStyle=n,i.lineWidth=1,i.beginPath();for(let s=-256+a;s<256;s+=4)i.moveTo(s,256),i.lineTo(s+256,0);i.stroke()}if(e){i.strokeStyle="rgba(32,47,62,.62)",i.lineWidth=3;for(let a of[64,192])i.beginPath(),i.moveTo(a,0),i.lineTo(a,256),i.stroke();i.strokeStyle="#be9b70",i.lineWidth=1.15,i.setLineDash([4,4]);for(let a of[62,66,190,194])i.beginPath(),i.moveTo(a,0),i.lineTo(a,256),i.stroke();i.setLineDash([])}});return ye("#ffffff",{map:t,roughness:.88})}function t2(e,t,i){let r=ye("#3c2b21",{roughness:.72}),a=ye("#684832",{roughness:.7}),n=ye("#76543b",{roughness:.68}),s=ye("#793d34",{roughness:.86}),o=ne(e,i([[0,-.191],[.042,-.191],[.045,-.177],[.048,-.154],[.05,-.132],[.052,-.113],[.055,-.092],[.06,-.066],[.064,-.04],[.066,-.012],[.064,.016],[0,.016]],28),t,[0,0,0],[0,0,0],[1,1,.9]);o.userData.noMerge=1;let l=o.geometry.attributes.position.array.slice(),h=ne(e,new qt(.107,.025,.163,3,.01),r,[0,-.248,.026]);ne(e,new qt(.103,.054,.151,4,.025),a,[0,-.224,.027]),ne(e,new qt(.083,.085,.086,4,.023),a,[0,-.19,-.004]),ne(e,new qt(.096,.038,.065,4,.017),n,[0,-.224,.067]);for(let[u,d,p]of[[0,-.179,.043],[1,-.189,.047],[2,-.197,.054]]){let g=u%2?.004:-.004,v=new Ts(new R(-.025,d+.2+g,p),new R(.025,d+.2-g,p));ne(e,new Ut(v,1,.0028,6),s,[0,-.2,0])}let c=0;return function(){let u=h.parent.parent===e?h.parent:h.parent.parent,d=u.quaternion.toArray().join(",");if(d===c)return;c=d;let{geometry:p}=o,g=p.attributes.position,v=u.position.y,m=new R;for(let f=0;f<l.length;f+=3){let y=l[f+1],x=l[f+2],M=y-v,C=1-Tt.smoothstep(y,v-.025,v+.025);m.set(l[f],M,x*.9).applyQuaternion(u.quaternion),g.array[f]=l[f]+C*(m.x-l[f]),g.array[f+1]=y+C*(m.y-M),g.array[f+2]=x+C*(m.z/.9-x)}g.needsUpdate=!0,p.computeVertexNormals()}}var cd={shirt:"#849879",trim:"#f1e5ce"},Ja;function i2(){if(Ja)return Ja;let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.save(),t.translate(128,128),t.beginPath(),t.ellipse(0,0,99,94,0,0,Math.PI*2),t.clip(),t.rotate(-.15),t.fillStyle="#efc99b",t.fillRect(-130,-110,260,220);for(let[i,r,a]of[[-99,26,"#b77a51"],[-76,24,"#f1d6ac"],[-58,23,"#dc9c6b"],[-37,16,"#f7e2bc"],[-23,26,"#ad704d"],[-4,24,"#e9ba89"],[16,16,"#f6dcb2"],[32,25,"#ce8e64"],[57,20,"#f5d9ad"],[75,28,"#b77a51"]])t.fillStyle=a,t.beginPath(),t.moveTo(-120,i),t.bezierCurveTo(-62,i-13,60,i+10,120,i-2),t.lineTo(120,i+r-2),t.bezierCurveTo(60,i+r+10,-62,i+r-13,-120,i+r),t.closePath(),t.fill();for(let[i,r,a,n,s]of[[36,34,32,13,"#f9ddb5"],[39,34,24,10,"#bd6550"],[41,35,14,5,"#d68564"]])t.beginPath(),t.ellipse(i,r,a,n,.07,0,Math.PI*2),t.fillStyle=s,t.fill();return t.restore(),t.strokeStyle="#885638",t.lineWidth=3,t.beginPath(),t.ellipse(128,128,99,94,0,0,Math.PI*2),t.stroke(),Ja=window.preTex("print",e),Ja.colorSpace=vt,Ja}var Oo=new Map;function al(e,t,i){let r=[e,t,i].join(":");if(Oo.has(r))return Oo.get(r);let a=document.createElement("canvas"),n=96;a.width=a.height=n;let s=a.getContext("2d");if(s.fillStyle="#f4f4f4",s.fillRect(0,0,n,n),e==="twill"){for(let l=-n;l<n;l+=8)s.strokeStyle="rgba(255,255,255,.58)",s.lineWidth=2,s.beginPath(),s.moveTo(l+1,n),s.lineTo(l+n+1,0),s.stroke(),s.strokeStyle="rgba(53,53,53,.14)",s.lineWidth=2,s.beginPath(),s.moveTo(l+4,n),s.lineTo(l+n+4,0),s.stroke();for(let l=2;l<n;l+=4)s.fillStyle="rgba(75,75,75,.09)",s.fillRect(l,0,1,n)}else for(let l=0;l<12;l++)for(let h=0;h<12;h++){let c=h*8,u=l*8,d=(l+h)%2===0;s.fillStyle="rgba(46,46,46,.09)",s.fillRect(c+(d?0:5),u+(d?5:0),d?8:2,d?2:8),s.fillStyle="rgba(255,255,255,.56)",s.fillRect(c+(d?0:2),u+(d?2:0),d?8:2,d?2:8),s.fillStyle="rgba(83,83,83,.07)",s.fillRect(c+6,u+6,1,1)}let o=window.preTex(e,a);return o.colorSpace=vt,o.wrapS=o.wrapT=Gi,o.repeat.set(t,i),o.anisotropy=4,Oo.set(r,o),o}function Pc(e=!1){let t=e?al("cotton",4,1.2):al("cotton",11,3.4);return new ei({color:cd.shirt,map:t,bumpMap:t,bumpScale:17e-5,roughness:.84})}function zo(e){let t=al("twill",12,8);return new ei({color:e,map:t,bumpMap:t,bumpScale:24e-5,roughness:.85,side:Et})}var nl=ye("#ae292f",{roughness:.88}),Lc=ye("#fff0d7",{roughness:.9}),r2=ye("#b78158",{roughness:.83}),a2=ye("#e7af96",{roughness:.86}),Ic=ye("#986543",{roughness:.8}),Uc=ye("#416d43",{roughness:.79,side:Et}),n2=ye("#bc3038",{roughness:.56}),s2=new gt(1,18,12);function xs(e,t,i,r,a=0){return ne(e,s2,t,i,[0,0,a],r)}function ud(e,t,i,r,a,n=0){let s=new Be;s.position.set(t,i,r),s.scale.setScalar(a),e.add(s);let o=new Zt;o.moveTo(0,0);for(let[h,c]of[[-.2,.15],[-.61,.28],[-.38,.41],[-.62,.63],[-.32,.69],[0,1],[.31,.69],[.59,.62],[.37,.43],[.56,.28],[.19,.15],[0,0]])o.lineTo(h,c);let l=new Hi(o,{depth:.045,bevelEnabled:!0,bevelThickness:.026,bevelSize:.024,bevelSegments:2});ne(s,l,Uc,[0,0,0],[0,0,.56+n]),ne(s,l,Uc,[0,0,0],[0,0,-.82+n],[.91,.87,1]);for(let[h,c]of[[-.16,.01],[.16,.09],[.02,-.2]])xs(s,n2,[h,c,.13],[.16,.16,.13]);return s}function o2(){let e=new Be;e.name="\u8056\u8A95\u8EDF\u5E3D";let t=[];for(let c=0;c<=44;c++){let u=c/44*Math.PI*2;t.push(new R(.207*Math.cos(u),.122+.012*Math.sin(u),.201*Math.sin(u)))}ne(e,new Ut(new It(t.slice(0,-1),!0),60,.026,12,!0),Lc);let i=[[[0,.124,0],.212,.205,0],[[0,.155,0],.222,.216,0],[[-.005,.201,.003],.216,.206,0],[[-.017,.246,.005],.198,.179,.08],[[-.046,.286,.008],.164,.148,.16],[[-.09,.313,.01],.119,.112,.38],[[-.145,.323,.013],.08,.078,.81],[[-.191,.314,.017],.054,.056,1.4],[[-.229,.285,.024],.038,.043,1.9],[[-.253,.25,.033],.025,.03,2.2],[[-.263,.218,.04],.012,.017,2.38]],r=new It(i.map(([c])=>new R(...c)),!1,"catmullrom"),a=new It(i.map(([,c,u,d])=>new R(c,u,d)),!1,"catmullrom"),n=[],s=[],o=40,l=35;for(let c=0;c<=l;c++){let u=c/l,d=r.getPoint(u),{x:p,y:g,z:v}=a.getPoint(u),m=new R(Math.cos(v),Math.sin(v),0);for(let f=0;f<o;f++){let y=f/o*Math.PI*2,x=d.clone().addScaledVector(m,p*Math.cos(y));if(x.z+=g*Math.sin(y),n.push(x.x,x.y,x.z),c===0)continue;let M=(c-1)*o+f,C=(c-1)*o+(f+1)%o;s.push(M,M+o,C,C,M+o,C+o)}}let h=new xt;return h.setAttribute("position",new rt(n,3)),h.setIndex(s),h.computeVertexNormals(),ne(e,h,nl),xs(e,Lc,[-.269,.2,.044],[.043,.04,.04]),ud(e,.082,.17,.207,.087,-.17).rotation.set(-.54,.37,0),e}function l2(e,t){let i=new Zt;i.moveTo(.003,-.009),i.bezierCurveTo(.025,-.023,.069,-.012,.098,.012),i.bezierCurveTo(.125,.035,.132,.063,.137,.087),i.bezierCurveTo(.138,.094,.135,.097,.13,.096),i.bezierCurveTo(.108,.091,.083,.091,.054,.074),i.bezierCurveTo(.026,.058,.009,.033,.001,.014),i.bezierCurveTo(-.004,.004,-.003,-.005,.003,-.009);let r=i.getSpacedPoints(32).slice(0,-1),a=new xe(.066,.035),n=[[0,-.025],[.65,-.023],[.93,-.011],[1,0],[.91,.01],[.76,.013],[.64,.009],[.38,.001],[0,-.002]],s=[],o=[],l=new xt,h=r.length;for(let[u,[d,p]]of n.entries())for(let[g,v]of r.entries()){let m=Tt.lerp(a.x,v.x,d),f=Tt.lerp(a.y,v.y,d);if(s.push(t*(.199+m),.133+f,.064+p-.16*m+.15*f),u===0)continue;let y=(u-1)*h+g,x=(u-1)*h+(g+1)%h;t>0?o.push(y,x,y+h,x,x+h,y+h):o.push(y,y+h,x,x,y+h,x+h)}let c=5*h*6;l.addGroup(0,c,0),l.addGroup(c,o.length-c,1),l.setAttribute("position",new rt(s,3)),l.setIndex(o),l.computeVertexNormals(),ne(e,l,[r2,a2])}function h2(){let e=new Be;e.name="\u8056\u8A95\u9E8B\u9E7F\u9AEE\u7B8D";let t=new zt(.253,.013,9,44,Math.PI*1.04);ne(e,t,nl,[0,.005,.045],[0,0,-.02]);let i=(r,a,n)=>{let s=new It(a.map(([c,u,d])=>new R(r*c,u,d)));ne(e,new Ut(s,9,n,7,!1),Ic);let[o,l,h]=a.at(-1);xs(e,Ic,[r*o,l,h],[n,n,n])};for(let r of[-1,1])l2(e,r),i(r,[[.145,.188,.042],[.165,.235,.033],[.177,.287,.016],[.17,.34,.005]],.018),i(r,[[.167,.248,.029],[.207,.264,.025],[.225,.292,.022]],.014),i(r,[[.176,.282,.017],[.145,.301,.025],[.137,.327,.027]],.012),ud(e,r*.16,.18,.068,.054,r*.3),xs(e,nl,[r*.157,.174,.089],[.026,.009,.009],r*.31);return e}function dd(e){return e==="reindeer"?h2():o2()}function sl(e,t,i=new Date){let r=typeof location>"u"?null:new URLSearchParams(location.search).get(e);if(t.includes(r))return r;let a=Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())/864e5;return t[(a%t.length+t.length)%t.length]}var c2=cd;function u2({countdown:e=id(),newYear:t=["cny","lantern"].includes(fn()),christmas:i=e||fn()==="xmas",christmasHat:r=sl("mayorHat",["santa","reindeer"])}={}){let a=ye("#f6c9ab",{roughness:.82}),n=t?wa("pique"):i?Rc():Pc(),s=ye(t?"#773d48":i?"#39482f":c2.trim,{roughness:.55}),o=Cc(),l=ye("#25212a",{roughness:.48}),h=ye("#a8523f"),c=new Be,u=new Be;c.add(u);let d=t?wa("sleeve"):i?Rc(!0):Pc(!0),p=Cc(!0),g=(X,K=36)=>new Ml(X.map(([ve,Ne])=>new xe(ve,Ne)),K),v=[[.29,.126],[.32,.136],[.45,.13],[.5,.106],[.525,.06]],m=X=>{for(let K=1;K<v.length;K++){let[ve,Ne]=v[K];if(X<=ve){let[ze,Ze]=v[K-1];return Tt.lerp(Ze,Ne,(X-ze)/(ve-ze))}}return v.at(-1)[1]},f=g([[0,.29],...v.map(([X,K])=>[K,X]),[0,.525]]);if(t||!i){let{position:X,uv:K}=f.attributes;for(let ve=0;ve<K.count;ve++)K.setY(ve,(X.getY(ve)-.29)/.235)}ne(u,f,n,[0,0,0],[0,0,0],[1,1,.8]),ne(u,g([[0,.215],[.086,.216],[.113,.225],[.132,.25],[.136,.3],[0,.3]]),o,[0,0,0],[0,0,0],[1,1,.8]),i&&ne(u,g([[.125,.291],[.132,.294],[.134,.306],[.131,.313]]),s,[0,0,0],[0,0,0],[1,1,.8]),ne(u,new mi(.043,.048,.06,16),a,[0,.535,0]),ne(u,new zt(.054,.009,8,28),s,[0,.521,0],[Math.PI/2,0,0],[1,.85,1]);{let X=t?V_():i?e2():i2();X.anisotropy=4;let K=new ei({map:X,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-4}),ve=24,Ne=t?.101:i?.215:.17,ze=t?.092:i?.198:.17,Ze=t?.406:i?.41:.418,tt=[],He=[],Xe=[];for(let H=0;H<=ve;H++)for(let O=0;O<=ve;O++){let B=O/ve,V=H/ve,me=(B-.5)*Ne+(t?.065:0),Ue=Ze+(V-.5)*ze,Ie=m(Ue)+.003;tt.push(me,Ue,Math.sqrt(Math.max(0,Ie*Ie-me*me))),He.push(B,V)}for(let H=0;H<ve;H++)for(let O=0;O<ve;O++){let B=H*(ve+1)+O;Xe.push(B,B+1,B+ve+1,B+1,B+ve+2,B+ve+1)}let nt=new xt;nt.setAttribute("position",new rt(tt,3)),nt.setAttribute("uv",new rt(He,2)),nt.setIndex(Xe),nt.computeVertexNormals();let S=new et(nt,K);S.scale.set(1,1,.8),u.add(S)}let y=[];function x(X){let K=new Be;return K.position.set(X,.26,0),u.add(K),y.push(t2(K,p,g)),K}let M=x(.064),C=x(-.064),E=ye("#a68053",{roughness:.95});for(let X of[-1,1]){let K=[[.105,.285,.07],[.091,.271,.083],[.075,.258,.091]].map(([ve,Ne,ze])=>new R(X*ve,Ne,ze));ne(u,new Ut(new It(K),12,.0022,6,!1),E)}function U(X){let K=new Be;return K.position.set(X,.482,0),u.add(K),ne(K,new gt(.047,14,10),n),ne(K,new mi(.047,.05,.08,16),d,[0,-.04,0]),ne(K,new zt(.05,.0075,8,24),s,[0,-.078,0],[Math.PI/2,0,0]),t&&(ne(K,new mi(.047,.046,.024,20),wa("linen"),[0,-.092,0]),ne(K,new zt(.046,.0032,6,20),wa("linen"),[0,-.103,0],[Math.PI/2,0,0]),ne(K,new zt(.0505,.0017,5,24),ye("#eeb55e"),[0,-.067,0],[Math.PI/2,0,0])),ne(K,new cn(.03,.13,4,12),a,[0,-.115,0]),ne(K,new gt(1,14,10),a,[0,-.222,.004],[0,0,0],[.034,.046,.04]),ne(K,new gt(1,10,8),a,[X>0?.02:-.02,-.205,.022],[0,0,0],[.011,.026,.012]),K}let N=U(.138),T=U(-.138),b=new Be;b.position.set(0,.76,0),u.add(b);let F=new Be;b.add(F),F.scale.set(1.05,.97,1);let G=.23,ee=X=>(X=Tt.clamp(X,0,1),X*X*(3-2*X)),D=X=>{let K=Tt.clamp(X.y/G,-1,1),ve=ee((-K-.02)/.52),Ne=ee((-K-.6)/.3),ze=ve*(1-Ne);return X.x*=1+.1*ze+.12*Ne,X.z*=1+.04*ze+.05*Ne,X},z=new gt(G,48,32),W=z.attributes.position;for(let X=0;X<W.count;X++){let K=D(new R(W.getX(X),W.getY(X),W.getZ(X)));W.setXYZ(X,K.x,K.y,K.z)}W.needsUpdate=!0,z.computeVertexNormals(),ne(F,z,a);let $=(X,K,ve=G)=>D(new R(Math.sin(X)*Math.cos(K),Math.sin(K),Math.cos(X)*Math.cos(K)).multiplyScalar(ve));function re(X,K,ve,Ne=G){let ze=$(K,ve,Ne);return X.position.copy(ze),X.quaternion.setFromUnitVectors(new R(0,0,1),ze.clone().normalize()),F.add(X),X}let Q=(X,K=0)=>{let ve=new Be,Ne=new Be;return Ne.add(X),Ne.rotation.z=K,ve.add(Ne),ve},_e=[],fe=[],Y=new Bt({color:"#302923"}),oe=new Bt({color:"#fff9ec"}),Re=new Bt({color:"#ffffff"});function De(X,K,ve,Ne,ze,Ze,tt,He,Xe,nt="oval"){let S=$(K,ve,1),H=new bi().setFromUnitVectors(new R(0,0,1),S),O=S.clone().multiplyScalar(G),B=[],V=[],me=4,Ue=28;for(let je=0;je<=me;je++)for(let qe=0;qe<=Ue;qe++){let Qe=qe/Ue*Math.PI*2,St=je/me,ot=Math.cos(Qe),Ct=Math.sin(Qe),Kt=Ze+Ne*St*ot*(nt==="round"?.92+.12*Ct:1),bt=tt+ze*St*(nt==="arch"?Math.max(Ct,-.48):Ct),lt=new R(Kt,bt,0).applyQuaternion(H).add(O).normalize().multiplyScalar(G+Xe);B.push(lt.x,lt.y,lt.z)}for(let je=0;je<me;je++)for(let qe=0;qe<Ue;qe++){let Qe=je*(Ue+1)+qe,St=Qe+Ue+1;V.push(Qe,St,Qe+1,Qe+1,St,St+1)}let Ie=new xt;Ie.setAttribute("position",new rt(B,3)),Ie.setIndex(V),Ie.computeVertexNormals();let Je=new et(Ie,He);Je.material.side=Et,X.add(Je)}for(let X of[-1,1]){let K=X*.33,ve=-.03,Ne=new Be;F.add(Ne);let ze=(B,V,me,Ue,Ie,Je,je)=>De(Ne,K,ve,B,V,me,Ue,Ie,Je,je);{let B=new Bt({color:"#49342e"}),V=new Bt({color:"#765342"}),me=new Bt({color:"#513b32"}),Ue=new Bt({color:"#302629"});ze(.027,.033,0,0,B,.0015,"round"),ze(.0235,.029,0,0,V,.0023,"round"),ze(.019,.024,0,.001,me,.0031,"round"),ze(.014,.019,0,.002,Ue,.0039,"round"),ze(.007,.009,-.009,.011,Re,.0047),ze(.0025,.003,.01,-.014,new Bt({color:"#b08a6e"}),.0047)}let Ze=new Be;F.add(Ze),De(Ze,K,ve,.024,.003,0,0,Y,.002),fe.push({eye:Ne,lid:Ze});let tt=new et(new zt(.06,.0085,12,32,Math.PI*.36),ye("#51403a",{roughness:.85}));tt.rotation.z=Math.PI/2-Math.PI*.18,tt.position.y=-.06,tt.scale.z=.6,re(Q(tt,X*.1),X*.33,.19,G*.995);let He=document.createElement("canvas");He.width=He.height=128;let Xe=He.getContext("2d"),nt=Xe.createRadialGradient(64,64,4,64,64,62);nt.addColorStop(0,"rgba(231,122,105,0.36)"),nt.addColorStop(.5,"rgba(231,122,105,0.23)"),nt.addColorStop(1,"rgba(231,122,105,0)"),Xe.fillStyle=nt,Xe.fillRect(0,0,128,128);let S=new vi(He);S.colorSpace=vt;let H=new et(new xr(.087,.052),new Bt({map:S,transparent:!0,depthWrite:!1}));re(H,X*.58,-.22,G*1.002);let O=new Be;O.position.set(X*G*1,-.035,-.004),O.rotation.y=X*.28,F.add(O),ne(O,new gt(1,16,12),a,[X*.004,0,0],[0,0,0],[.016,.05,.04]),ne(O,new gt(1,12,10),ye("#e6b196"),[X*.013,.002,.002],[0,0,0],[.005,.028,.02])}{let X=new Zt;X.moveTo(-.016,-.018),X.quadraticCurveTo(-.019,-.018,-.017,-.013),X.lineTo(-.003,.023),X.quadraticCurveTo(0,.028,.003,.023),X.lineTo(.017,-.013),X.quadraticCurveTo(.019,-.018,.014,-.018),X.closePath();let K=new Hi(X,{depth:.007,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:3,steps:1,curveSegments:12}),ve=new et(K,ye("#dc925e"));re(ve,0,-.15,G*.997)}let Fe=(()=>{let X=Math.PI*.6,K=new et(new zt(.046,.0055,8,24,X),h);return K.rotation.z=Math.PI+(Math.PI-X)/2,re(Q(K,0),0,-.27,G*.994)})(),{mouths:Ae,smileEyes:Ke,calmEyes:Le}=od({originalMouth:Fe,P:$,HR:G,face:F,mInk:l,mouthPitch:-.27,lashes:!1}),$e=G*1.05,L=(X,K,ve)=>{let Ne=Math.min(1,Math.max(0,(ve-X)/(K-X)));return Ne*Ne*(3-2*Ne)};function be(X){let K=Math.abs(X),ve=[[0,.285],[.65,.29],[1.05,.25],[1.28,.1],[1.52,.23],[1.76,.2],[2,-.03],[2.35,-.36],[2.75,-.5],[Math.PI,-.55]];for(let Ne=1;Ne<ve.length;Ne++)if(K<=ve[Ne][0]){let[ze,Ze]=ve[Ne-1],[tt,He]=ve[Ne];return Ze+(He-Ze)*L(ze,tt,K)}return-.55}function he(X){let K=Math.abs(X),ve=1-L(.8,1.28,K);return be(X)+ve*(.035*Math.cos(3.4*X-.7)+.024*Math.sin(7*X-.5))}function ge(X,K){let ve=(K-he(X))/(Math.PI/2-he(X));return Math.sin(Math.PI*Math.max(0,Math.min(1,ve)))*(.009*Math.cos(5*X+2.2*ve)+.005*Math.cos(9*X+3*ve))}{let X=[],K=[];for(let Ze=0;Ze<=96;Ze++){let tt=-Math.PI+2*Math.PI*Ze/96,He=he(tt);for(let Xe=0;Xe<=28;Xe++){let nt=Xe/28,S=He+(Math.PI/2-He)*nt,H=L(.9,2.4,Math.abs(tt)),O=Math.sin(Math.PI*nt),B=G*(1+.014+.067*L(0,.13,nt)+ge(tt,S)+O*(H*.055+.014*Math.cos(12*(tt+.45*nt)))),V=$(tt,S,B);X.push(V.x,V.y,V.z)}}for(let Ze=0;Ze<96;Ze++)for(let tt=0;tt<28;tt++){let He=Ze*29+tt,Xe=He+28+1;K.push(He,Xe,He+1,Xe,Xe+1,He+1)}let ve=new xt;ve.setAttribute("position",new rt(X,3)),ve.setIndex(K),ve.computeVertexNormals();let Ne=[];for(let Ze=0;Ze<=96;Ze++){let tt=-Math.PI+2*Math.PI*Ze/96;for(let He=0;He<=28;He++){let Xe=He/28,nt=.25+.65*Math.sin(Math.PI*Xe)*(.5+.5*Math.cos(9*(tt+.45*Xe))),S=new dt("#24232a").lerp(new dt("#393740"),nt);Ne.push(S.r,S.g,S.b)}}ve.setAttribute("color",new rt(Ne,3));let ze=new et(ve,new ei({vertexColors:!0,roughness:.85,side:Et}));ze.castShadow=!0,ze.userData.noMerge=1,F.add(ze)}let q=11,ie=()=>(q=q*16807%2147483647,q/2147483647),ue=[];function ce(X,K,ve,Ne,ze){let Ze=new xl(new R(...X),new R(...K),new R(...ve)),tt=[],He=[],Xe=32,nt=24;for(let O=0;O<=Xe;O++){let B=O/Xe,V=Ze.getPoint(B),me=Ze.getTangent(B).normalize(),Ue=new R(0,0,1).cross(me).normalize(),Ie=me.clone().cross(Ue).normalize(),Je=Math.pow(1-B,.85)*(.85+.35*Math.sin(Math.PI*B));for(let je=0;je<=nt;je++){let qe=je/nt*Math.PI*2,Qe=V.clone().addScaledVector(Ue,Math.cos(qe)*Ne*Je).addScaledVector(Ie,Math.sin(qe)*ze*Je);tt.push(Qe.x,Qe.y,Qe.z)}}for(let O=0;O<Xe;O++)for(let B=0;B<nt;B++){let V=O*(nt+1)+B,me=V+nt+1;He.push(V,V+1,me,me,V+1,me+1)}let S=new xt;S.setAttribute("position",new rt(tt,3)),S.setIndex(He),S.computeVertexNormals();let H=new et(S,new ei({color:"#24232a",roughness:.85,side:Et}));H.castShadow=!0,F.add(H),ue.push(H)}ce([-.075,.205,.025],[-.085,.251,.016],[-.127,.272,.005],.04,.03),ce([-.012,.224,.005],[-.024,.27,-.002],[-.065,.294,-.015],.038,.027);function w(X,K){let ve=document.createElement("canvas");ve.width=ve.height=X,K(ve.getContext("2d"),X);let Ne=window.preTex("glow"+X,ve);return Ne.colorSpace=vt,Ne}let _=X=>w(256,(K,ve)=>{let Ne=K.createRadialGradient(ve/2,ve/2,0,ve/2,ve/2,ve/2);for(let[ze,Ze]of X)Ne.addColorStop(ze,Ze);K.fillStyle=Ne,K.fillRect(0,0,ve,ve)}),A=new Be;A.position.y=.004,c.add(A);let k=X=>new Bt({map:X,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!1}),j=new et(new wo(.5,56),k(_([[0,"rgba(255,226,120,.95)"],[.4,"rgba(255,200,70,.6)"],[.75,"rgba(255,176,46,.22)"],[1,"rgba(255,170,40,0)"]])));j.rotation.x=-Math.PI/2;let J=_([[0,"rgba(255,200,70,0)"],[.7,"rgba(255,200,70,0)"],[.86,"rgba(255,232,140,.95)"],[.94,"rgba(255,196,64,.5)"],[1,"rgba(255,190,50,0)"]]),Me=[0,1].map(X=>{let K=new et(new wo(.5,56),k(J.clone()));return K.material.map.needsUpdate=!0,K.rotation.x=-Math.PI/2,K.position.y=.002,K}),le=w(64,(X,K)=>{let ve=X.createRadialGradient(K/2,K/2,0,K/2,K/2,K/2);ve.addColorStop(0,"rgba(255,255,255,1)"),ve.addColorStop(.25,"rgba(255,236,150,.9)"),ve.addColorStop(1,"rgba(255,200,60,0)"),X.fillStyle=ve,X.fillRect(0,0,K,K),X.fillStyle="rgba(255,246,200,.95)";for(let[Ne,ze]of[[3,60],[60,3]])X.beginPath(),X.ellipse(K/2,K/2,Ne/2,ze/2,0,0,7),X.fill()}),de=[];for(let X=0;X<8;X++){let K=new Pu(new gl({map:le,transparent:!0,depthWrite:!1,toneMapped:!1}));K.userData={a:ie()*6.283,r:.24+ie()*.26,ph:ie(),sp:.28+ie()*.25,sz:.035+ie()*.035},A.add(K),de.push(K)}let Se=new Be;c.add(Se);{let X=document.createElement("canvas");X.width=512,X.height=256;let K=X.getContext("2d");K.fillStyle="#ecc28a",K.fillRect(0,0,512,256);let ve=[[0,22,"#b8743d"],[22,18,"#f6e3bd"],[40,26,"#d08a4c"],[66,16,"#faecd0"],[82,26,"#c27a45"],[108,22,"#f6e0b6"],[130,26,"#d9935a"],[156,16,"#faecd0"],[172,26,"#bf7c47"],[198,20,"#f4dcae"],[218,38,"#b5703a"]];for(let[Ze,tt,He]of ve){K.fillStyle=He,K.beginPath(),K.moveTo(0,Ze);for(let Xe=0;Xe<=512;Xe+=32)K.lineTo(Xe,Ze+Math.sin(Xe/40+Ze)*2.5);K.lineTo(512,Ze+tt);for(let Xe=512;Xe>=0;Xe-=32)K.lineTo(Xe,Ze+tt+Math.sin(Xe/37+Ze)*2.5);K.closePath(),K.fill()}K.fillStyle="#c9503a",K.beginPath(),K.ellipse(330,150,40,17,0,0,7),K.fill(),K.strokeStyle="#f6e3bd",K.lineWidth=5,K.stroke();let Ne=window.preTex("orbit",X);Ne.colorSpace=vt,Ne.anisotropy=4;let ze=new et(new gt(.068,32,20),new ei({map:Ne,roughness:.55,emissive:"#5a3410",emissiveIntensity:.25}));ze.rotation.z=.05,ze.castShadow=!0,Se.add(ze),Se.userData.ball=ze}let Ce=Se.userData.flightTrail=q_(c,Se),ae=t?Y_():null;ae&&Se.userData.ball.add(ae),t&&(A.visible=!1);function I(X){ae&&(ae.visible=X==="lantern")}let te=0,se=0,pe=0,Ee=.44,Oe=.39,ke=(X,K)=>[Math.cos(X)*Ee,Oe+Math.sin(K*1.8)*.025+Math.sin(X*2)*.02,Math.sin(X)*(Ee-.15*pe)-.2*pe];function at(X,K,ve){se=ve?Math.min(1,se+X*2):Math.max(0,se-X),te+=X*(2.1+se*4.2),Se.position.set(...ke(te,K)),Se.userData.ball.rotation.y+=X*2.2,Ce.tick(te,K,ke)}function st(X){j.scale.setScalar(.9+.07*Math.sin(X*2.4)),j.material.opacity=.85+.15*Math.sin(X*2.4),Me.forEach((K,ve)=>{let Ne=(X*.45+ve*.5)%1;K.scale.setScalar(.45+Ne*.95),K.material.opacity=Math.sin(Math.PI*Math.min(1,Ne*1.05))*.9});for(let K of de){let ve=K.userData,Ne=(X*ve.sp+ve.ph)%1,ze=ve.a+X*.5;K.position.set(Math.cos(ze)*ve.r,.03+Ne*.62,Math.sin(ze)*ve.r);let Ze=Math.sin(Math.PI*Ne);K.scale.setScalar(ve.sz*(.4+Ze)*(1+.25*Math.sin(X*9+ve.ph*20))),K.material.opacity=Ze}}let Z=[],P=new Be;F.add(P),P.position.set(0,.022,-.008),P.rotation.x=-.17;{let X=zo("#B7A273"),K=ye("#927A50",{roughness:.8}),ve=ye("#D6C294",{roughness:.82}),Ne=[zo("#927A50"),zo("#D6C294")],ze=G*1.1,Ze=1.27,tt=ze*Math.cos(Ze),He=ze*Math.sin(Ze),Xe=new gt(ze,64,24,0,Math.PI*2,0,Ze);{let O=Xe.attributes.position;for(let B=0;B<O.count;B++){let V=O.getZ(B),me=O.getY(B);V>0&&O.setZ(B,V*(1+.05*Math.max(0,me/ze)))}Xe.computeVertexNormals()}{let O=Xe.attributes.position,B=Xe.index.array,V=[],me=Math.PI/2-Ze,Ue=Ie=>{let Je=O.getX(Ie),je=O.getY(Ie),qe=O.getZ(Ie),Qe=Math.abs(Math.atan2(Je,qe)),St=Math.asin(Math.max(-1,Math.min(1,je/ze))),ot=(St-me)/.36;return ot<1&&Math.PI-Qe<.44*Math.sqrt(Math.max(0,1-ot*ot))};for(let Ie=0;Ie<B.length;Ie+=3)Ue(B[Ie])&&Ue(B[Ie+1])&&Ue(B[Ie+2])||V.push(B[Ie],B[Ie+1],B[Ie+2]);Xe.setIndex(V)}let nt=new et(Xe,X);nt.castShadow=!0,P.add(nt);let S=(O,B,V=ze)=>{let me=$(O,B,V);return me.z>0&&(me.z*=1+.05*Math.max(0,me.y/ze)),me};for(let O=0;O<6;O++){let B=Math.PI/6+O*Math.PI/3,V=[];for(let me=0;me<=14;me++)V.push(S(B,Math.PI/2-Ze+(Ze-.05)*me/14,ze*1.004));ne(P,new Ut(new It(V),24,.0026,5,!1),K)}for(let O=0;O<6;O++)Te(P,new et(new wo(.008,14),ve),O*Math.PI/3,1,ze*1.006,S);ne(P,new gt(1,16,10),X,[0,ze,0],[0,0,0],[.022,.012,.022]);{let O=new Zt,B=40,V=Math.sqrt(Math.max(0,(He*He-.235*.235)/(1-.235*.235/(.41*.41)))),me=Math.sqrt(Math.max(0,He*He-V*V)),Ue=Math.asin(Math.min(1,V/.41));for(let ot=0;ot<=B;ot++){let Ct=Ue+(Math.PI-2*Ue)*ot/B,Kt=.235*Math.cos(Ct),bt=.41*Math.sin(Ct);ot?O.lineTo(Kt,bt):O.moveTo(Kt,bt)}let Ie=Math.atan2(V,-me),Je=Math.atan2(V,me);for(let ot=1;ot<B;ot++){let Ct=Ie+(Je-Ie)*ot/B;O.lineTo(He*.985*Math.cos(Ct),He*.985*Math.sin(Ct))}O.closePath();let je=new Hi(O,{depth:.012,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:8,steps:1});je.rotateX(Math.PI/2);let qe=je.attributes.position,Qe=je.attributes.uv;for(let ot=0;ot<qe.count;ot++){let Ct=qe.getX(ot),Kt=qe.getZ(ot),bt=Math.max(0,Math.hypot(Ct,Kt)-He*.97);qe.setY(ot,qe.getY(ot)-.2*bt-1.2*Ct*Ct*Math.min(1,bt/.1)),Qe.setXY(ot,Ct*.68+.5,Kt*1.02)}je.computeVertexNormals();let St=new et(je,Ne);St.position.y=tt+.004,St.castShadow=!0,P.add(St)}{let O=[];for(let B=0;B<=10;B++)O.push(S(Math.PI-.42+.84*B/10,Math.PI/2-Ze+.045,ze*1));ne(P,new Ut(new It(O),20,.011,6,!1),K)}let H=w(128,(O,B)=>{O.clearRect(0,0,B,B),O.fillStyle="#ffffff",O.font="900 96px Arial Black, Arial, sans-serif",O.textAlign="center",O.textBaseline="middle",O.fillText("W",B/2,B/2+5)});Te(P,new et(new xr(.095,.095),new ei({map:H,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2})),0,.6,ze*1.012,S)}function Te(X,K,ve,Ne,ze,Ze){let tt=Ze(ve,Ne,ze),He=tt.clone().normalize();return K.position.copy(tt),K.quaternion.setFromUnitVectors(new R(0,0,1),He),X.add(K),K}let we=new Be;F.add(we);{let X=function(tt,He,Xe){let nt=new Zt,S=tt/2,H=tt/2*.82;return nt.moveTo(-S+Xe,He/2),nt.lineTo(S-Xe,He/2),nt.quadraticCurveTo(S,He/2,S,He/2-Xe),nt.lineTo(H,-He/2+Xe*1.4),nt.quadraticCurveTo(H*.9,-He/2,H-Xe*1.6,-He/2),nt.lineTo(-H+Xe*1.6,-He/2),nt.quadraticCurveTo(-H*.9,-He/2,-H,-He/2+Xe*1.4),nt.lineTo(-S,He/2-Xe),nt.quadraticCurveTo(-S,He/2,-S+Xe,He/2),nt},K=ye("#14151b",{roughness:.35}),ve=new ei({color:"#1b2233",roughness:.06,metalness:.55}),Ne=.112,ze=.074;for(let tt of[-1,1]){let He=new Be;He.rotation.order="YXZ",He.rotation.set(.04,tt*.34,0),we.add(He);let Xe=new et(new Hi(X(Ne+.018,ze+.016,.018),{depth:.008,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2}),K);Xe.position.z=G*1.035,Xe.castShadow=!0,He.add(Xe);let nt=new et(new Hi(X(Ne,ze,.014),{depth:.004,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:2}),ve);nt.position.z=G*1.035+.008,He.add(nt);let S=new et(new xr(.014,.07),new Bt({color:"#ffffff",transparent:!0,opacity:.45}));S.rotation.z=-.6,S.position.set(-.018,.006,G*1.035+.0145),He.add(S);let H=S.clone();H.scale.set(.45,.6,1),H.position.x=.004,He.add(H);let O=new It([$(tt*.59,.07,G*1.04),$(tt*.9,.09,G*1.03),$(tt*1.2,.09,G*1.012),$(tt*1.42,.07,G*.99)]);ne(we,new Ut(O,20,.0075,8,!1),K)}let Ze=new It([$(-.105,.05,G*1.045),$(0,.075,G*1.05),$(.105,.05,G*1.045)]);ne(we,new Ut(Ze,12,.0075,8,!1),K)}let We=e?td():t?j_():i?dd(r):P;P.visible=!e&&!t&&!i,(e||t||i)&&F.add(We);for(let X of ue)X.visible=!1;we.visible=!1;let Ge=[...new Set(Object.values(Ae)),...Ke,...Le,...fe.flatMap(X=>[X.eye,X.lid])];for(let X of Ge)X.userData.keep=1,X.traverse(K=>{K.userData.noMerge=1,K.userData.keep=1});let ut="\u539F\u7248",Mt=ld(X=>{ut=X;for(let K of Le)K.visible=X==="\u9589\u773C";for(let K of new Set(Object.values(Ae)))K.visible=K===Ae[X];for(let K of Ke)K.visible=X==="\u5FAE\u7B11"||X==="\u958B\u5FC3\u5927\u7B11"}),_t=0,Jt=2;nd([N,T],[M,C]);let ct=ad(c,{mayor:!0},1);ct.react=Mt.react,ct.setJupiterStyle=I,I(t?"lantern":"classic"),ct.anim=(X,K)=>{_t+=X,st(_t);let ve=K.walk,Ne=K.wave,ze=ve?Math.sin(K.ph)*(K.stride??1):0;pe=Tt.damp(pe,K.dogPlay?1:0,10,X),at(X,_t,Ne),We.userData.animate?.(_t,ve),M.rotation.x=ze*.5,C.rotation.x=-ze*.5,u.position.y=ve?(1-Math.cos(K.ph*2))*.007:Math.sin(_t*2)*.003,u.rotation.z=ve?Math.sin(K.ph)*.022:Math.sin(_t*1.2)*.004,N.rotation.x=-ze*.5,N.rotation.z=.18,T.rotation.x=Ne?-.5:ze*.5,T.rotation.z=Ne?-2.2+Math.sin(_t*9)*.3:-.18,b.rotation.z=Ne?Math.sin(_t*4.5)*.05:ve?-Math.sin(K.ph)*.012:Math.sin(_t*.8)*.009,b.rotation.y=ve||Ne?0:Math.sin(_t*.6)*.12,Jt-=X;let Ze=Jt<0;Jt<-.12&&(Jt=2.5+Math.random()*2.5);let tt=ut==="\u5FAE\u7B11"||ut==="\u958B\u5FC3\u5927\u7B11"||ut==="\u9589\u773C";for(let{eye:He,lid:Xe}of fe)He.visible=!tt&&!Ze,Xe.visible=!tt&&Ze},sd(ct,{body:u,head:b,arms:[N,T],legs:[M,C],skin:a,avery:!1,expressions:Mt,face:F,headwear:We,radius:G});let wi=ct.anim;return ct.fit=()=>{for(let X of y)X()},ct}function pd(e,t,i){return new Hi(e,{depth:t,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:2,curveSegments:8})}var is;function d2(){if(is)return is;let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#bc3443",t.fillRect(0,0,128,128);for(let r=8;r<128;r+=29)t.fillStyle="rgba(107,27,43,.52)",t.fillRect(r,0,11,128),t.fillRect(0,r,128,11),t.fillStyle="rgba(252,172,165,.68)",t.fillRect(r+14,0,2,128),t.fillRect(0,r+14,128,2);let i=new vi(e);return i.colorSpace=vt,is=ye("#ffffff",{map:i,roughness:.82}),is}function Dc(e){let t=pd(e,.13,.05),i=t.attributes.position,r=t.attributes.uv;for(let a=0;a<i.count;a++)r.setXY(a,(i.getX(a)+1.28)/2.56,(i.getY(a)+.82)/1.54);return t}function p2(){let e=new Zt;return e.moveTo(-.17,.16),e.bezierCurveTo(-.56,.45,-.37,.86,0,.85),e.bezierCurveTo(.37,.86,.56,.45,.17,.16),e.bezierCurveTo(.39,.14,.65,.25,.66,.02),e.quadraticCurveTo(.66,-.13,.33,-.19),e.quadraticCurveTo(.29,-.24,.44,-.52),e.bezierCurveTo(.55,-.8,.24,-.92,.1,-.68),e.lineTo(0,-.5),e.lineTo(-.1,-.68),e.bezierCurveTo(-.24,-.92,-.55,-.8,-.44,-.52),e.quadraticCurveTo(-.29,-.24,-.33,-.19),e.quadraticCurveTo(-.66,-.13,-.66,.02),e.bezierCurveTo(-.65,.25,-.39,.14,-.17,.16),e}function f2(){let e=new Be;e.name="Avery \u8591\u9905\u4EBA\u8774\u8776\u7D50\u9AEE\u593E",e.scale.setScalar(.058);let t=d2(),i=ye("#b97945",{roughness:.79}),r=ye("#fff0db",{roughness:.82}),a=ye("#d58da9",{roughness:.73}),n=new gt(1,12,8);for(let l of[-1,1]){let h=new Zt;h.moveTo(0,0),h.bezierCurveTo(l*.4,.22,l*.78,.63,l*1.13,.6),h.quadraticCurveTo(l*1.35,.23,l*1.11,-.22),h.quadraticCurveTo(l*.68,-.31,0,0),ne(e,Dc(h),t,[0,0,.16]);let c=new Zt;c.moveTo(l*.2,.04),c.quadraticCurveTo(l*.72,-.15,l*1,-.62),c.lineTo(l*.7,-.55),c.lineTo(l*.57,-.76),c.quadraticCurveTo(l*.43,-.28,0,-.13),c.closePath(),ne(e,Dc(c),t,[0,0,.09])}let s=new Be;e.add(s),s.position.set(.01,-.02,.29),s.rotation.z=.1,s.scale.setScalar(.86),ne(s,pd(p2(),.13,.045),i);let o=(l,h,c,u)=>ne(s,n,u,[l,h,.166],[0,0,0],[c,c,c*.43]);o(-.13,.55,.048,r),o(.13,.55,.048,r),o(0,-.07,.06,a),o(0,-.25,.053,r);for(let l of[[[-.14,.39],[0,.32],[.14,.39]],[[-.53,.09],[-.48,.025],[-.51,-.064]],[[.53,.09],[.48,.025],[.51,-.064]],[[-.4,-.59],[-.31,-.64],[-.22,-.62]],[[.4,-.59],[.31,-.64],[.22,-.62]]]){let h=new It(l.map(([c,u])=>new R(c,u,.166)));ne(s,new Ut(h,9,.024,6),r)}return e}var fi={shirt:"#bf8eaf",rib:"#aa759c",skirt:"#754461",check:"#54354f",line:"#d19cbd",green:"#495a55",lace:"#dcaede"},Fo=new Map;function ol(e,t,i,r,a){e.save(),e.translate(t,i),e.strokeStyle=a,e.lineWidth=Math.max(1.3,r*.17),e.lineCap="round",e.beginPath();for(let n=0;n<6;n++)e.moveTo(0,0),e.lineTo(0,-r),e.moveTo(-r*.26,-r*.71),e.lineTo(0,-r*.47),e.lineTo(r*.26,-r*.71),e.rotate(Math.PI/3);e.stroke(),e.restore()}function m2(e){e.fillStyle="#8a5d40",e.fillRect(-7,125,14,18);for(let[t,i,r]of[[92,56,"#536e48"],[70,45,"#617b50"],[48,34,"#708957"]])e.fillStyle=r,e.beginPath(),e.moveTo(0,t),e.quadraticCurveTo(i*.4,t+25,i,t+37),e.quadraticCurveTo(i*.76,t+48,0,t+44),e.quadraticCurveTo(-i*.76,t+48,-i,t+37),e.quadraticCurveTo(-i*.4,t+25,0,t),e.fill(),e.strokeStyle="#f0d4a6",e.lineWidth=2.8,e.setLineDash([2,3]),e.beginPath(),e.moveTo(-i*.66,t+36),e.quadraticCurveTo(0,t+42,i*.63,t+24),e.stroke(),e.setLineDash([]);e.fillStyle="#f2c76e",e.beginPath();for(let t=0;t<10;t++){let i=t*Math.PI/5-Math.PI/2,r=t%2?5.4:11;t===0?e.moveTo(r*Math.cos(i),44+r*Math.sin(i)):e.lineTo(r*Math.cos(i),44+r*Math.sin(i))}e.closePath(),e.fill();for(let[t,i,r]of[[-13,74,"#eaa3af"],[16,91,"#f1c773"],[-23,108,"#dd859b"],[26,124,"#edb6c5"],[-5,130,"#f1c773"]])e.fillStyle=r,e.beginPath(),e.arc(t,i,4.2,0,Math.PI*2),e.fill()}function Cl(e,t){if(!Fo.has(e)){let i=document.createElement("canvas");i.width=512,i.height=256,t(i.getContext("2d"));let r=new vi(i);r.colorSpace=vt,r.wrapS=Gi,r.anisotropy=4,Fo.set(e,r)}return ye("#ffffff",{map:Fo.get(e),roughness:.89,side:Et})}function g2(){return Cl("shirt",e=>{e.fillStyle=fi.shirt,e.fillRect(0,0,512,256),e.fillStyle=fi.rib,e.fillRect(0,0,512,21),e.fillRect(0,232,512,24);for(let t=2;t<512;t+=6){e.fillStyle="rgba(96,51,67,.08)",e.fillRect(t,0,1,256),e.strokeStyle="rgba(255,239,232,.15)",e.lineWidth=1,e.beginPath();for(let i=24;i<230;i+=7)e.moveTo(t-1,i),e.lineTo(t+1,i+4),e.lineTo(t+3,i);e.stroke()}for(let t of[0,512])e.save(),e.translate(t,28),e.scale(.82,1.12),ol(e,-51,59,13,"#fff1dc"),ol(e,51,59,13,"#fff1dc"),m2(e),e.restore()})}function v2(){return Cl("skirt",e=>{e.fillStyle=fi.skirt,e.fillRect(0,0,512,256);for(let t=0;t<512;t+=64)e.fillStyle=fi.check,e.fillRect(t,0,24,256),e.fillStyle=fi.green,e.globalAlpha=.76,e.fillRect(t+28,0,9,256),e.globalAlpha=1,e.fillStyle=fi.line,e.fillRect(t+12,0,2,256),e.fillRect(t+48,0,2,256);for(let t=5;t<256;t+=51)e.globalAlpha=.43,e.fillStyle=fi.check,e.fillRect(0,t,512,23),e.fillStyle=fi.green,e.fillRect(0,t+25,512,10),e.globalAlpha=.85,e.fillStyle=fi.line,e.fillRect(0,t+43,512,2),e.fillRect(0,t+48,512,1);e.globalAlpha=1;for(let t=0;t<256;t+=3)e.fillStyle="rgba(250,231,222,.045)",e.fillRect(0,t,512,1)})}function _2(){let e=[],t=[],i=[],r=[[.128,.392,0],[.14,.359,.006],[.154,.325,.011],[.17,.278,.016],[.18,.231,.02],[.182,.21,.021],[.17,.208,.012]],a=[0,.3,.63,.92,1,.57,.15,0];for(let[s,[o,l,h]]of r.entries())for(let c=0;c<=96;c++){let u=c/96*2*Math.PI,d=o+h*a[c%8];if(e.push(d*Math.sin(u),l+.004*a[c%8]*h/.021,.81*d*Math.cos(u)),t.push(c/96,(l-.208)/.184),s===0||c===96)continue;let p=(s-1)*97+c,g=p+96+1;i.push(p,g,p+1,g,g+1,p+1)}let n=new xt;return n.setAttribute("position",new rt(e,3)),n.setAttribute("uv",new rt(t,2)),n.setIndex(i),n.computeVertexNormals(),n}function x2(){let e=g2(),t=ye(fi.rib,{roughness:.88}),i=ye(fi.shirt,{roughness:.88}),r=ye("#a9754d",{roughness:.74}),a=ye("#b98457",{roughness:.7}),n=ye("#60422f",{roughness:.82}),s=ye(fi.lace,{roughness:.86}),o=Cl("boot-snowflake",l=>{l.scale(2,1),ol(l,128,128,105,fi.lace)});return o.transparent=!0,o.depthWrite=!1,{torso(l,h){ne(l,h([[0,.375],[.134,.375],[.142,.389],[.139,.421],[.127,.472],[.111,.503],[.064,.523],[.048,.524],[0,.523]]),e,[0,0,0],[0,0,0],[1,1,.8]).name="Avery Christmas shirt",ne(l,new zt(.053,.006,8,36),t,[0,.521,0],[Math.PI/2,0,0],[1,.8,1]);let c=ne(l,_2(),v2());return c.name="Avery Christmas plaid skirt",c},sleeve(l,h){ne(l,h([[0,-.089],[.047,-.089],[.052,-.08],[.053,-.027],[.047,.013],[.032,.034],[0,.04]],22),i,[0,0,0],[0,0,0],[1,1,1.04]),ne(l,new zt(.047,.006,8,22),t,[0,-.083,0],[Math.PI/2,0,0],[1,1.04,1])},boots(l,h){ne(l,new qt(.111,.021,.147,3,.009),n,[0,-.249,.024]).name="Avery Christmas boots",ne(l,new qt(.106,.052,.139,4,.025),r,[0,-.224,.024]),ne(l,new qt(.097,.043,.075,4,.02),a,[0,-.222,.06]),ne(l,new qt(.087,.088,.088,4,.022),r,[0,-.176,-.004]),ne(l,new zt(.041,.004,8,24),r,[0,-.151,-.005],[Math.PI/2,0,0]);for(let[c,u]of[[-.16,.043],[-.172,.044],[-.184,.047],[-.196,.054]])for(let d of[-1,1]){let p=new Ts(new R(-.023,-.004*d,0),new R(.023,.004*d,0));ne(l,new Ut(p,1,.0024,6),s,[0,c,u+d*7e-4])}for(let c of[-1,1]){let u=new It([[0,0,0],[.014,.007,0],[.026,.008,-.003],[.021,-.003,-.003],[0,0,0]].map(([d,p,g])=>new R(c*d,p,g)));ne(l,new Ut(u,10,.0025,6),s,[0,-.156,.053])}ne(l,new xr(.024,.024),o,[h*.04,-.179,.036],[0,h*.68,0])}}}var $a=ye("#fff4e7",{roughness:.86}),fd=ye("#a994cb",{roughness:.86}),y2=ye("#dd9aaf",{roughness:.72}),M2=ye("#aa737e",{roughness:.86}),Nc=ye("#edb1c1",{roughness:.58}),S2=ye("#c7b5e6",{roughness:.89}),b2=ye("#fde5e5",{roughness:.7}),md=ye("#ecc382",{roughness:.55,metalness:.12}),T2=ye("#fff0e9",{roughness:.91}),E2=ye("#d997aa",{roughness:.94}),pr=new gt(1,16,10),rs;function w2(e,t,i,r){e.fillStyle="#faf0ee";for(let a=0;a<5;a++){let n=a*Math.PI*2/5;e.beginPath(),e.ellipse(t+Math.cos(n)*r*.51,i+Math.sin(n)*r*.51,r*.45,r*.29,n,0,Math.PI*2),e.fill()}e.fillStyle="#e7ba78",e.beginPath(),e.arc(t,i,r*.25,0,Math.PI*2),e.fill()}function A2(){if(rs)return rs;let e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d");t.fillStyle="#c7b5e6",t.fillRect(0,0,512,256);for(let r=0;r<512;r+=4)t.fillStyle=r%16===0?"rgba(255,255,255,.12)":"rgba(112,80,153,.05)",t.fillRect(r,0,1,256);for(let r=0;r<256;r+=5)t.fillStyle="rgba(253,242,255,.10)",t.fillRect(0,r,512,1);t.fillStyle="#f1e5f4",t.fillRect(0,238,512,18),t.strokeStyle="#9e83bd",t.lineWidth=1.2,t.beginPath(),t.moveTo(0,240),t.lineTo(512,240),t.stroke();for(let r=0;r<=512;r+=16)t.fillStyle="#d0badb",t.beginPath(),t.arc(r,254,2,0,Math.PI*2),t.fill();for(let[r,a,n]of[[14,208,8],[40,190,6],[68,217,7],[103,194,8],[130,216,6],[160,193,7],[186,216,7],[220,192,6],[244,218,8],[276,192,6],[309,215,8],[340,193,7],[368,216,6],[396,192,8],[424,215,7],[453,193,6],[485,215,8]])w2(t,r,a,n);let i=window.preTex("dress",e);return i.colorSpace=vt,i.wrapS=Gi,i.anisotropy=4,rs=ye("#ffffff",{map:i,roughness:.9,side:Et}),rs}function R2(e,t){let i=t([[0,.219],[.165,.219],[.183,.228],[.185,.243],[.168,.286],[.149,.333],[.124,.369],[.118,.386],[.126,.413],[.118,.455],[.107,.49],[.072,.515],[.054,.525],[0,.525]],90),r=i.attributes.position,a=i.attributes.uv;for(let s=0;s<r.count;s++){let o=r.getX(s),l=r.getY(s),h=r.getZ(s),c=Math.atan2(o,h),u=1-Tt.smoothstep(l,.228,.378),d=1+u*(.047*Math.cos(10*c)+.011*Math.sin(20*c));r.setXYZ(s,o*d,l+u*.003*Math.cos(10*c),h*.81*d),a.setY(s,(l-.219)/(.525-.219))}i.computeVertexNormals();let n=ne(e,i,A2());n.name="Avery daily lavender dress";for(let s of[-1,1])ne(n,pr,$a,[s*.032,.491,.077],[.13,s*.26,s*.28],[.035,.014,.017]);for(let[s,o]of[[.453,.098],[.429,.105]])ne(n,pr,md,[0,s,o],[0,0,0],[.006,.006,.003]);return n}function C2(e){ne(e,pr,S2,[0,-.008,0],[0,0,0],[.045,.046,.046]).userData={averySleeve:!0,noMerge:1,keep:1},ne(e,new zt(.037,.005,7,20),fd,[0,-.043,0],[Math.PI/2,0,0]).userData={averySleeve:!0,noMerge:1,keep:1}}function P2(e,t){ne(e,new mi(.045,.044,.069,20),$a,[0,-.181,0]),ne(e,new zt(.045,.005,8,24),$a,[0,-.153,0],[Math.PI/2,0,0]);for(let o=0;o<12;o++){let l=Math.PI*2*o/12;ne(e,pr,$a,[.043*Math.cos(l),-.15,.043*Math.sin(l)],[0,0,0],[.006,.006,.006])}let i=new qt(.111,.111,.139,4,.035);i.scale(1,.19,1);let r=ne(e,i,M2,[0,-.249,.026]);r.name="Avery daily Mary Janes";let a=new qt(.106,.106,.131,4,.032);a.scale(1,.46,1),ne(e,a,Nc,[0,-.227,.026]),ne(e,pr,Nc,[0,-.216,-.018],[0,0,0],[.047,.025,.03]);let n=new It([[-.046,-.214,.031],[-.038,-.197,.037],[0,-.187,.051],[.038,-.197,.037],[.046,-.214,.031]].map(([o,l,h])=>new R(o,l+.195,h)));ne(e,new Ut(n,14,.0065,8),y2,[0,-.195,0]);for(let o=-3;o<=3;o++){let l=o*.009;ne(e,pr,b2,[l,-.203-36e-5*o*o,.066-.00105*o*o],[0,0,0],[.0025,.0011,.0011])}let s=new Be;s.position.set(t*.044,-.196,.039),s.rotation.y=t*.63,e.add(s);for(let o=0;o<5;o++){let l=o*Math.PI*2/5;ne(s,pr,$a,[Math.cos(l)*.007,Math.sin(l)*.007,0],[0,0,l],[.006,.004,.0028])}ne(s,pr,md,[0,0,.0025],[0,0,0],[.004,.004,.0026])}function L2(){let e=new Zt;e.moveTo(-.02,0),e.bezierCurveTo(-.04,.039,-.054,.108,-.049,.158),e.bezierCurveTo(-.046,.199,-.025,.238,-.004,.241),e.bezierCurveTo(.022,.248,.046,.219,.052,.178),e.bezierCurveTo(.063,.112,.045,.063,.023,.004),e.quadraticCurveTo(0,-.009,-.02,0);let t=e.getSpacedPoints(36).slice(0,-1),i=[[0,-.03],[.62,-.03],[.91,-.018],[1,-.004],[.95,.012],[.78,.017],[.65,.011],[.38,.002],[0,-.002]],r=[],a=[],n=new xt,s=t.length;for(let[l,[h,c]]of i.entries())for(let[u,d]of t.entries()){let p=d.x*h,g=.119+(d.y-.119)*h;if(r.push(p,g,c-.46*g*g+.09*p),l===0)continue;let v=(l-1)*s+u,m=(l-1)*s+(u+1)%s;a.push(v,v+s,m,m,v+s,m+s)}let o=5*s*6;return n.addGroup(0,o,0),n.addGroup(o,a.length-o,1),n.setAttribute("position",new rt(r,3)),n.setIndex(a),n.computeVertexNormals(),n}function I2(e){let t=new Be;t.name="Avery daily rabbit ears",t.position.set(0,.002,.057),t.rotation.x=.05;let i=e*1.1;ne(t,new zt(i,.012,9,44,Math.PI*.96),fd,[0,0,0],[0,0,Math.PI*.02]);let r=L2(),a=[];for(let n of[-1,1]){let s=new Be;s.position.set(n*.084,Math.sqrt(i*i-.084**2)-.004,0),s.rotation.set(0,n*.1,-n*(n>0?.23:.16)),s.scale.setScalar(n>0?.93:1),ne(s,r,[T2,E2]),t.add(s),a.push(s)}return{band:t,ears:a}}function U2(e,t){let i=document.createElement("canvas");return i.width=i.height=e,t(i.getContext("2d"),e),new vi(i)}var Bo=new Map;function D2(e){if(Bo.has(e))return Bo.get(e);let t=e==="linen",i=e==="sleeve",r=U2(96,(n,s)=>{n.fillStyle=t?"#e8e8e8":"#c2c2c2",n.fillRect(0,0,s,s);for(let o=0;o<s;o+=8)for(let l=0;l<s;l+=8){n.fillStyle=t?"#d1d1d1":"#909090";let h=(l+(o%16?4:0))%s;n.fillRect(h,o,4,5),n.fillStyle=t?"#fff":"#ddd",n.fillRect(h,o,4,2)}});r.wrapS=r.wrapT=Gi,r.anisotropy=4,r.repeat.set(t?4:i?5:10,t?4:i?2:3);let a=new ei({color:t?"#fff0d5":"#a34c59",map:r,bumpMap:r,bumpScale:t?65e-5:.0014,roughness:.95});return Bo.set(e,a),a}var N2=new gt(1,14,10),Di=ye("#e9a94e",{roughness:.42,metalness:.28}),gd=ye("#a62527",{roughness:.8}),Ka=ye("#fff2d9",{roughness:1}),Oc=ye("#f4c5a5",{roughness:.92}),zc=ye("#80543b"),Ho=ye("#39231c"),$t=(e,t,i,r)=>ne(e,N2,t,i,[0,0,0],r),Sr=(e,t,i,r,a=Math.max(12,t.length*2))=>ne(e,new Ut(new It(t.map(n=>new R(...n))),a,i,6,!1),r);function O2(){let e=new Be;$t(e,Ka,[0,.032,0],[.049,.05,.036]),$t(e,Ka,[0,.089,.005],[.064,.061,.048]),$t(e,Oc,[0,.085,.045],[.045,.042,.017]);for(let t of[-1,1]){let i=$t(e,Oc,[t*.057,.083,.01],[.025,.013,.018]);i.rotation.z=t*-.35,$t(e,Ka,[t*.051,.111,.024],[.021,.024,.022]),$t(e,Ho,[t*.016,.087,.059],[.0048,.0065,.003]),$t(e,Ka,[t*.017-.001,.089,.062],[.0018,.0018,.001]),$t(e,ye("#df8e82"),[t*.027,.079,.056],[.007,.004,.0025]),$t(e,zc,[t*.025,-.01,.012],[.014,.012,.015]),$t(e,zc,[t*.045,.025,.016],[.014,.016,.011]);let r=[];for(let a=0;a<=21;a++){let n=a/21,s=.35+n*Math.PI*1.68,o=.022*(1-.78*n);r.push([t*(.049+o*Math.cos(s)),.12+o*Math.sin(s),.019+n*.01])}Sr(e,r,.008,Di)}for(let[t,i,r]of[[-.03,.13,.038],[-.01,.143,.029],[.012,.144,.029],[.033,.131,.038]])$t(e,Ka,[t,i,r],[.018,.018,.016]);$t(e,gd,[0,.028,.015],[.046,.032,.03]),Sr(e,[[0,.005,.041],[0,.041,.046],[0,.054,.039]],.0018,Di);for(let t of[.023,.039]){$t(e,Di,[0,t,.046],[.0055,.003,.0026]);for(let i of[-1,1]){let r=$t(e,Di,[i*.009,t,.045],[.006,.0028,.002]);r.rotation.z=.35*i}}return $t(e,Ho,[0,.077,.061],[.0032,.0023,.002]),Sr(e,[[-.008,.072,.06],[-.004,.07,.061],[0,.075,.062],[.004,.07,.061],[.008,.072,.06]],.0014,Ho),e}function z2(){let e=new Be;e.name="\u7D05\u8863\u96D9\u7F8A\u9AEE\u7B8D";let t=a=>new R(.245*Math.cos(a),.038+.218*Math.sin(a),.074+.012*Math.sin(a)),i=Array.from({length:37},(a,n)=>t(-.2+n*(Math.PI+.4)/36).toArray());Sr(e,i,.015,D2("sleeve"));let r=[];for(let a of[-1,1]){let n=t(a<0?2.17:.97),s=new Be;s.position.copy(n),s.userData.keep=1,e.add(s);let o=[];for(let u=0;u<=28;u++){let d=u/28,p=d*7*Math.PI;o.push([.011*Math.cos(p)+a*.027*d,.054*d,.011*Math.sin(p)])}Sr(s,o,.0031,Di);let l=O2();l.position.set(a*.028,.071,0),s.add(l);let h=t(a<0?2.87:.27),c=ne(e,new mi(.016,.016,.005,14),Di,[h.x,h.y-.014,h.z+.018],[Math.PI/2,0,0]);ne(c,new qt(.009,.009,.001,1,3e-4),gd,[0,.003,0],[Math.PI/2,0,0]),r.push({pivot:s,s:a})}return e.userData.animate=(a,n)=>{r.forEach(({pivot:s,s:o})=>{s.rotation.z=-o*.19+Math.sin(a*(n?9:3.4)+o*.8)*(n?.14:.038),s.rotation.x=Math.sin(a*4+o)*.047})},e}function F2({suspension:e=!0}={}){let t=new Be;t.name="\u6728\u661F\u4E0B\u7684\u5C0F\u7D05\u71C8\u7C60",t.position.y=-.066;let i=new Be;t.add(i);let r=ye("#e84229",{roughness:.62,emissive:"#9c2412",emissiveIntensity:.32});e&&Sr(t,[[0,0,0],[0,-.011,0],[0,-.025,0]],.0021,Di),i.position.y=-.024,$t(i,r,[0,-.028,0],[.029,.025,.029]);for(let a of[-.008,-.048])ne(i,new mi(.015,.015,.006,16),Di,[0,a,0]);for(let a=0;a<8;a++){let n=a*Math.PI/4,s=[];for(let o=0;o<=10;o++){let l=.21*Math.PI+o*.58*Math.PI/10,h=.0295*Math.sin(l);s.push([h*Math.cos(n),-.028+.025*Math.cos(l),h*Math.sin(n)])}Sr(i,s,.00135,Di)}$t(i,Di,[0,-.054,0],[.006,.005,.006]);for(let a=0;a<5;a++){let n=a/5*Math.PI*2;Sr(i,[[.003*Math.cos(n),-.055,.003*Math.sin(n)],[.005*Math.cos(n),-.067,.005*Math.sin(n)]],.0012,Di)}return t}var Fr={shirt:"#d68e9c",rib:"#ba7284",skirt:"#a34c59",check:"#a34c59",line:"#f1cc77",green:"#a34c59",lace:"#a34c59"},ko=new Map;function ll(e,t,i,r,a){e.fillStyle=a,e.beginPath();for(let n=0;n<10;n++){let s=n*Math.PI/5-Math.PI/2,o=n%2?r*.43:r,l=t+Math.cos(s)*o,h=i+Math.sin(s)*o;n?e.lineTo(l,h):e.moveTo(l,h)}e.closePath(),e.fill()}function ys(e,t,i,r,a){e.strokeStyle=a,e.lineWidth=1.5;for(let n=0;n<12;n++){let s=n*Math.PI/6;e.beginPath(),e.moveTo(t+Math.cos(s)*r*.25,i+Math.sin(s)*r*.25),e.lineTo(t+Math.cos(s)*r,i+Math.sin(s)*r),e.stroke()}}function B2(e){ys(e,0,88,33,"#f8d486"),ll(e,-36,135,8,"#f8d486"),ll(e,31,44,7,"#f8d486")}function Pl(e,t){if(!ko.has(e)){let i=document.createElement("canvas");i.width=512,i.height=256,t(i.getContext("2d"));let r=new vi(i);r.colorSpace=vt,r.wrapS=Gi,r.anisotropy=4,ko.set(e,r)}return ye("#ffffff",{map:ko.get(e),roughness:.89,side:Et})}function H2(){return Pl("shirt",e=>{e.fillStyle=Fr.shirt,e.fillRect(0,0,512,256),e.fillStyle=Fr.rib,e.fillRect(0,0,512,21),e.fillRect(0,232,512,24);for(let t=2;t<512;t+=6){e.fillStyle="rgba(96,51,67,.08)",e.fillRect(t,0,1,256),e.strokeStyle="rgba(255,239,232,.15)",e.lineWidth=1,e.beginPath();for(let i=24;i<230;i+=7)e.moveTo(t-1,i),e.lineTo(t+1,i+4),e.lineTo(t+3,i);e.stroke()}for(let t of[0,512])e.save(),e.translate(t,28),e.scale(.82,1.12),ys(e,-51,59,13,"#fff1dc"),ys(e,51,59,13,"#fff1dc"),B2(e),e.restore()})}function k2(){return Pl("skirt",e=>{e.fillStyle=Fr.skirt,e.fillRect(0,0,512,256);for(let t=24;t<512;t+=70)for(let i=30;i<235;i+=62)ll(e,t+(i%2?12:0),i,7,"#f2cf80");e.fillStyle="#e9bc67",e.fillRect(0,0,512,8);for(let t=0;t<256;t+=3)e.fillStyle="rgba(250,231,222,.045)",e.fillRect(0,t,512,1)})}function G2(){let e=[],t=[],i=[],r=[[.128,.392,0],[.14,.359,.006],[.154,.325,.011],[.17,.278,.016],[.18,.231,.02],[.182,.21,.021],[.17,.208,.012]],a=[0,.3,.63,.92,1,.57,.15,0];for(let[s,[o,l,h]]of r.entries())for(let c=0;c<=96;c++){let u=c/96*2*Math.PI,d=o+h*a[c%8];if(e.push(d*Math.sin(u),l+.004*a[c%8]*h/.021,.81*d*Math.cos(u)),t.push(c/96,(l-.208)/.184),s===0||c===96)continue;let p=(s-1)*97+c,g=p+96+1;i.push(p,g,p+1,g,g+1,p+1)}let n=new xt;return n.setAttribute("position",new rt(e,3)),n.setAttribute("uv",new rt(t,2)),n.setIndex(i),n.computeVertexNormals(),n}function V2(){let e=H2(),t=ye(Fr.rib,{roughness:.88}),i=ye(Fr.shirt,{roughness:.88}),r=ye("#bd9b7a",{roughness:.74}),a=ye("#cbaa88",{roughness:.7}),n=ye("#60422f",{roughness:.82}),s=ye(Fr.lace,{roughness:.86}),o=Pl("boot-snowflake",l=>{l.scale(2,1),ys(l,128,128,105,Fr.lace)});return o.transparent=!0,o.depthWrite=!1,{torso(l,h){ne(l,h([[0,.375],[.134,.375],[.142,.389],[.139,.421],[.127,.472],[.111,.503],[.064,.523],[.048,.524],[0,.523]]),e,[0,0,0],[0,0,0],[1,1,.8]).name="Avery Christmas shirt",ne(l,new zt(.053,.006,8,36),t,[0,.521,0],[Math.PI/2,0,0],[1,.8,1]);let c=ne(l,G2(),k2());return c.name="Avery Christmas plaid skirt",c},sleeve(l,h){ne(l,h([[0,-.089],[.047,-.089],[.052,-.08],[.053,-.027],[.047,.013],[.032,.034],[0,.04]],22),i,[0,0,0],[0,0,0],[1,1,1.04]),ne(l,new zt(.047,.006,8,22),t,[0,-.083,0],[Math.PI/2,0,0],[1,1.04,1])},boots(l,h){ne(l,new qt(.111,.021,.147,3,.009),n,[0,-.249,.024]).name="Avery Christmas boots",ne(l,new qt(.106,.052,.139,4,.025),r,[0,-.224,.024]),ne(l,new qt(.097,.043,.075,4,.02),a,[0,-.222,.06]),ne(l,new qt(.087,.088,.088,4,.022),r,[0,-.176,-.004]),ne(l,new zt(.041,.004,8,24),r,[0,-.151,-.005],[Math.PI/2,0,0]);for(let[c,u]of[[-.16,.043],[-.172,.044],[-.184,.047],[-.196,.054]])for(let d of[-1,1]){let p=new Ts(new R(-.023,-.004*d,0),new R(.023,.004*d,0));ne(l,new Ut(p,1,.0024,6),s,[0,c,u+d*7e-4])}for(let c of[-1,1]){let u=new It([[0,0,0],[.014,.007,0],[.026,.008,-.003],[.021,-.003,-.003],[0,0,0]].map(([d,p,g])=>new R(c*d,p,g)));ne(l,new Ut(u,10,.0025,6),s,[0,-.156,.053])}ne(l,new xr(.024,.024),o,[h*.04,-.179,.036],[0,h*.68,0])}}}function W2({countdown:e=id(),newYear:t=["cny","lantern"].includes(fn()),newYearHeadwear:i=sl("averyNewYearHeadwear",["clip","band"]),christmas:r=e||fn()==="xmas",christmasHeadwear:a=sl("averyHeadwear",["bow","reindeer"])}={}){let n=t?V2():r?x2():null,s=ye("#f2c4a2",{roughness:.6}),o=ye("#503b32",{roughness:.78,side:Et}),l=ye("#22202a",{roughness:.3}),h=ye("#c0604f"),c=ye("#fdeef2",{roughness:1}),u=ye("#f58fa6",{roughness:.9}),d=new Be,p=new Be;d.add(p);let g=(_,A=36)=>new Ml(_.map(([k,j])=>new xe(k,j)),A),v=n?.torso(p,g)??R2(p,g),m=v.geometry.attributes.position,f=m.clone();for(let _=0;_<m.count;_++){let A=m.getY(_),k=Tt.clamp((.4-A)/.13,0,1),j=k*k*(3-2*k);f.setXYZ(_,m.getX(_)*(1+.045*j),A-.078*j,m.getZ(_)*(1+.13*j))}v.geometry.morphAttributes.position=[f],v.updateMorphTargets(),ne(p,new mi(.045,.05,.06,16),s,[0,.535,0]);function y(_){let A=new Be;return A.position.set(_,.26,0),p.add(A),ne(A,new cn(.042,.12,4,14),s,[0,-.06,0]),n?(n.boots(A,Math.sign(_)),A):(P2(A,Math.sign(_)),A)}let x=y(.062),M=y(-.062);function C(_){let A=new Be;return A.position.set(_,.485,0),p.add(A),ne(A,new gt(.04,12,10),s),ne(A,new cn(.034,.15,4,12),s,[0,-.1,0]),ne(A,new gt(1,14,10),s,[0,-.215,0],[0,0,0],[.036,.044,.04]),n?n.sleeve(A,g):C2(A),A}let E=C(.118),U=C(-.118),N=new Be;N.position.set(0,.76,0),p.add(N);let T=new Be;N.add(T),T.scale.set(1.05,.97,1);let b=.23,F=_=>(_=Tt.clamp(_,0,1),_*_*(3-2*_)),G=_=>{let A=Tt.clamp(_.y/b,-1,1),k=F((-A-.02)/.52),j=F((-A-.6)/.3),J=k*(1-j);return _.x*=1+.1*J+.12*j,_.z*=1+.04*J+.05*j,_},ee=new gt(b,48,32),D=ee.attributes.position;for(let _=0;_<D.count;_++){let A=G(new R(D.getX(_),D.getY(_),D.getZ(_)));D.setXYZ(_,A.x,A.y,A.z)}D.needsUpdate=!0,ee.computeVertexNormals(),ne(T,ee,s);let z=(_,A,k=b)=>G(new R(Math.sin(_)*Math.cos(A),Math.sin(A),Math.cos(_)*Math.cos(A)).multiplyScalar(k));function W(_,A,k,j=b){let J=z(A,k,j);return _.position.copy(J),_.quaternion.setFromUnitVectors(new R(0,0,1),J.clone().normalize()),T.add(_),_}let $=(_,A=0)=>{let k=new Be;return k.add(_),k.rotation.z=A,k},re=[],Q=[];for(let _ of[-1,1]){let A=new et(new gt(1,16,12),ye("#4b3430",{roughness:.76}));A.scale.set(.024,.034,.012),W(A,_*.33,-.02,b*.995),re.push(A);for(let[k,j,J]of[["#634638",[0,-.1,.75],[.69,.77,.26]],["#302629",[0,.02,.96],[.47,.59,.12]],["#fff9ef",[-.26,.32,1.02],[.19,.15,.1]]]){let Me=new et(new gt(1,24,16),new Bt({color:k}));Me.position.set(...j),Me.scale.set(...J),A.add(Me)}{let k=[];for(let j=0;j<=16;j++){let J=j/16;k.push(z(_*(.405+.1*J),.015+.055*J*J,b+.006))}Q.push(ne(T,new Ut(new It(k),20,.0035,8,!1),l))}{let k=[],j=[];for(let Me=0;Me<=48;Me++){let le=Me/48,de=(le-.5)*.054,Se=.009*Math.sin(Math.PI*le)-.001*le,Ce=.006*Math.pow(Math.sin(Math.PI*le),.48)*(1-.43*le);for(let ae=0;ae<=8;ae++){let I=ae/8*2-1,te=z(_*.33+_*de/b,.21+(Se+Ce*I)/b,b+.004+.0018*(1-I*I));k.push(te.x,te.y,te.z)}}for(let Me=0;Me<48;Me++)for(let le=0;le<8;le++){let de=Me*9+le,Se=de+8+1;j.push(de,Se,de+1,Se,Se+1,de+1)}let J=new xt;J.setAttribute("position",new rt(k,3)),J.setIndex(j),J.computeVertexNormals(),ne(T,J,new Bt({color:"#49352e",side:Et}))}{let k=[],j=[],J=[];for(let Ce=0;Ce<=12;Ce++){let ae=Ce/12;for(let I=0;I<=48;I++){let te=I*2*Math.PI/48,se=.041*ae*Math.cos(te),pe=.025*ae*Math.sin(te),Ee=z(_*.55+se/b,-.2+pe/b,b+.0015);k.push(Ee.x,Ee.y,Ee.z),j.push(.5+.5*ae*Math.cos(te),.5+.5*ae*Math.sin(te))}}for(let Ce=0;Ce<12;Ce++)for(let ae=0;ae<48;ae++){let I=Ce*49+ae,te=I+48+1;J.push(I,te,I+1,te,te+1,I+1)}let Me=new xt;Me.setAttribute("position",new rt(k,3)),Me.setAttribute("uv",new rt(j,2)),Me.setIndex(J);let le=document.createElement("canvas");le.width=le.height=128;let de=le.getContext("2d"),Se=de.createRadialGradient(64,64,0,64,64,64);Se.addColorStop(0,"rgba(239,128,133,0.48)"),Se.addColorStop(.45,"rgba(239,128,133,0.30)"),Se.addColorStop(1,"rgba(239,128,133,0)"),de.fillStyle=Se,de.fillRect(0,0,128,128),ne(T,Me,new Bt({map:new vi(le),transparent:!0,depthWrite:!1,side:Et}))}ne(T,new gt(1,14,10),s,[_*b*1,-.035,0],[0,0,0],[.028,.046,.036])}{let _=new Zt;_.moveTo(-.016,-.018),_.quadraticCurveTo(-.019,-.018,-.017,-.013),_.lineTo(-.003,.023),_.quadraticCurveTo(0,.028,.003,.023),_.lineTo(.017,-.013),_.quadraticCurveTo(.019,-.018,.014,-.018),_.closePath();let A=new et(new Hi(_,{depth:.007,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:3,steps:1,curveSegments:12}),ye("#dc925e"));A.scale.set(.85,.85,.85),W(A,0,-.15,b*.997)}let _e;{let _=Math.PI*.62,A=new et(new zt(.036,.0052,8,20,_),h);A.rotation.z=Math.PI+(Math.PI-_)/2,_e=W($(A),0,-.24,b*.994)}let{mouths:fe,smileEyes:Y,calmEyes:oe}=od({originalMouth:_e,P:z,HR:b,face:T,mInk:l,mouthPitch:-.24,lashes:!0}),Re=_=>(_=Math.max(0,Math.min(1,_)),_*_*(3-2*_));function De(_){let A=Math.abs(_),k=[[0,.49],[.45,.48],[.72,.43],[.95,.31],[1.18,-.1],[1.5,-.43],[2.2,-.56],[Math.PI,-.58]],j=-.58;for(let J=1;J<k.length;J++)if(A<=k[J][0]){j=k[J-1][1]+(k[J][1]-k[J-1][1])*Re((A-k[J-1][0])/(k[J][0]-k[J-1][0]));break}return j+(1-Re(A/1))*(.065*Math.sin(3*_+.4)+.025*Math.cos(7*_))+.045*Re((A-1)/.6)*Math.cos(6*_)}{let _=[],A=[];for(let j=0;j<=96;j++){let J=-Math.PI+2*Math.PI*j/96,Me=De(J);for(let le=0;le<=32;le++){let de=le/32,Se=Me+(Math.PI/2-Me)*de,Ce=.018+.082*Re(de/.12),ae=.023*Math.sin(Math.PI*de)*Math.cos(9*J+3*de),I=Re((Math.abs(J)-.95)/1.5)*Math.pow(Math.sin(Math.PI*de),.8)*(.095+.025*Math.cos(11*J+2.4*de)),te=J+.48*de,se=.014*Math.sin(Math.PI*de)*Math.cos(18*te),pe=.033*(1-Re(Math.abs(J)/1.4))*Math.sin(Math.PI*de)*Math.cos(5*(J+.65*de)),Ee=b*(1+Ce+ae+I+se+pe),Oe=z(J,Se,Ee);_.push(Oe.x,Oe.y,Oe.z)}}for(let j=0;j<96;j++)for(let J=0;J<32;J++){let Me=j*33+J,le=Me+32+1;A.push(Me,le,Me+1,le,le+1,Me+1)}let k=new xt;k.setAttribute("position",new rt(_,3)),k.setIndex(A),k.computeVertexNormals(),ne(T,k,o)}function Fe(_,A,k,j,J){let Me=[],le=[];for(let Se=0;Se<=40;Se++){let Ce=Se/40,ae=_+(k-_)*Ce,I=A+(j-A)*Ce,te=J*Math.pow(Math.sin(Math.PI*Ce),.65);for(let se=0;se<=20;se++){let pe=se/20*2-1,Ee=ae+pe*te,Oe=b*(1.095+.065*Math.sin(Math.PI*Ce)*Math.sqrt(Math.max(0,1-pe*pe))),ke=z(Ee,I,Oe);Me.push(ke.x,ke.y,ke.z)}}for(let Se=0;Se<40;Se++)for(let Ce=0;Ce<20;Ce++){let ae=Se*21+Ce,I=ae+20+1;le.push(ae,I,ae+1,I,I+1,ae+1)}let de=new xt;de.setAttribute("position",new rt(Me,3)),de.setIndex(le),de.computeVertexNormals(),ne(T,de,o)}let{band:Ae,ears:Ke}=I2(b);T.add(Ae);let Le=new Be;W(Le,.72,.65,b*1.08),Le.rotation.z=-.25,ne(Le,new gt(1,20,14),c,[0,0,.014],[0,0,0],[.038,.03,.014]);for(let _ of[-1,1])ne(Le,new gt(1,14,10),c,[_*.017,.037,.012],[0,0,-_*.22],[.012,.027,.009]),ne(Le,new gt(1,12,8),u,[_*.017,.038,.02],[0,0,-_*.22],[.006,.017,.004]),ne(Le,new gt(.004,10,8),l,[_*.012,.003,.027]);ne(Le,new gt(.004,10,8),u,[0,-.009,.028]);let $e=J_(["\u5154\u593E","\u5154\u8033"]);Ae.visible=!t&&!r&&$e==="\u5154\u8033",Le.visible=!t&&!r&&$e==="\u5154\u593E";let L=Ae.visible?Ae:Le,be=e?td():t?z2():null,he;if(t){T.add(be),be.visible=i==="band",be.userData.keep=1,he=new Be,he.userData.keep=1;let _=F2({suspension:!1});_.position.set(-.014,.035,.006),_.scale.set(1.15,1.15,.16),he.add(_),ne(he,new Er(.082,.009,.006),ye("#d8aa56"),[0,0,.006]);let A=new Zt;for(let k=0;k<8;k++){let j=k*Math.PI/4,J=k%2?.006:.019,Me=.031+Math.cos(j)*J,le=.005+Math.sin(j)*J;k?A.lineTo(Me,le):A.moveTo(Me,le)}A.closePath(),ne(he,new Hi(A,{depth:.002,bevelEnabled:!1}),ye("#e8b44d"),[0,0,.008]),W(he,.72,.83,b*1.105),he.visible=i!=="band",L=i==="band"?be:he}e&&(T.add(be),Ae.visible=!1,Le.visible=!1,L=be),!e&&!t&&r&&(a==="reindeer"?(L=dd("reindeer"),L.scale.set(1.05,1,1.04),L.position.set(0,.016,.011),T.add(L)):(L=W(f2(),.72,.65,b*1.1),L.rotateZ(-.21)));let ge=[...new Set(Object.values(fe)),...Y,...oe,...re,...Q];for(let _ of ge)_.userData.keep=1,_.traverse(A=>{A.userData.noMerge=1,A.userData.keep=1});let q="\u539F\u7248",ie=ld(_=>{q=_;for(let k of oe)k.visible=_==="\u9589\u773C";let A=_==="\u5FAE\u7B11"||_==="\u958B\u5FC3\u5927\u7B11";for(let k of new Set(Object.values(fe)))k.visible=k===fe[_];for(let k of Y)k.visible=A&&_!=="\u9589\u773C";for(let k of Q)k.visible=!A&&_!=="\u9589\u773C";for(let k of re)k.visible=!A&&_!=="\u9589\u773C"}),ue=0,ce=2;nd([E,U],[x,M],v);let w=ad(d,{avery:!0},.98,rd*.8);return w.react=ie.react,w.setHeadwear=_=>{t&&(be.visible=_==="band",he.visible=_!=="band")},w.anim=(_,A)=>{ue+=_,be?.userData.animate?.(ue,A.walk);let k=A.walk,j=A.wave,J=k?Math.sin(A.ph):0;x.rotation.x=J*.5,M.rotation.x=-J*.5,p.position.y=k?Math.abs(Math.cos(A.ph))*.02:Math.sin(ue*2)*.004,p.rotation.z=k?Math.sin(A.ph)*.03:0,v.rotation.y=k?Math.sin(A.ph)*.06:0,E.rotation.x=-J*.45,E.rotation.z=.2,U.rotation.x=j?-.5:J*.45,U.rotation.z=j?-2.2+Math.sin(ue*9)*.3:-.2,N.rotation.z=j?Math.sin(ue*4.5)*.05:0,N.rotation.y=k||j?0:Math.sin(ue*.6)*.12;let Me=k?Math.sin(A.ph*2)*.05:Math.sin(ue*2)*.015;Ke[0].rotation.x=Me,Ke[1].rotation.x=Me*.8,ce-=_;let le=ce<0;ce<-.12&&(ce=2.5+Math.random()*2.5);for(let de of re)de.scale.y=le?.004:.034},sd(w,{body:p,head:N,arms:[E,U],legs:[x,M],skin:s,avery:!0,expressions:ie,face:T,headwear:L,radius:b,dress:v}),w}var Wi=e=>document.querySelector(e),_n=Wi("main"),Ht=new gv,Ti=new fl(-1,1,1,-1,.01,40),Xi=new wu({antialias:!0,precision:"highp"}),Ni=new __(Ti,Xi.domElement);_n.append(Xi.domElement);Xi.setPixelRatio(Math.min(2,devicePixelRatio));Ni.enablePan=!1;Ni.maxPolarAngle=1.54;Ni.minZoom=.6;Ni.maxZoom=4;var{sin:Ve,cos:wt,PI:it}=Math,yt=(...e)=>new R(...e),ji=(e,t,i)=>Tt.smoothstep(i,e,t),vd=new o_(16773333,2.1);vd.position.set(-3,6,4);Ht.add(vd,new a_(16776190,16772051,1.65));Ht.background=new dt(12183278);Ht.fog=new mv(13495274,.105);function Ot(e,t=0,i=0,r=0){let a=new Be;return e.add(a),a.position.set(t,i,r),a}var X2=new gt(1,16,12),Go=new Map;function pt(e,t,i,r,a,n,s=n,o=n,l=X2){Go.has(t)||Go.set(t,t.isMaterial?t:new ei({color:t}));let h=new et(l,Go.get(t));return h.scale.set(n,s,o),h.position.set(i,r,a),e.add(h),h}var Fc=[7649152,5347700,10144889],j2=[16746086,16775391,16758182];pt(Ht,11982988,0,-.15,0,25,.15,25);function q2(e,t,i,r,a,n){let s=Ot(e,t,i,r);for(let o=0;o<5;o++){let l=o*1.257;pt(s,n,a*Ve(l),a*wt(l),0,a*.78,a,a*.54).rotation.z=-l}return pt(s,16761675,0,0,a*.4,a*.68),s}for(let e=0;e<36;e++){let t=e*it/18,i=1.4*Ve(t),r=1.4*wt(t);pt(Ht,Fc[e%3],i,0,r,.28,.19+.09*Ve(e*7),.28),e%3===0&&r<-.6&&(pt(Ht,9792329,i,.29,r,.055,.54,.055),pt(Ht,Fc[(e+1)%3],i,.82+.14*Ve(e),r,.37,.46,.37)),pt(Ht,5802321,1.12*Ve(t),.017,1.12*wt(t),.005,.036,.005);let a=q2(Ht,1.12*Ve(t),.045,1.12*wt(t),.027,j2[e%3]);a.rotation.y=t+it,a.rotation.x=-.5}for(let e=0;e<16;e++){let t=e*2.4;pt(Ht,10209141,.47*Ve(t),0,.47*wt(t),.048,.004,.019).rotation.y=t}var _d=new Map;await Promise.all("dress cotton waist legs print glow256 glow64 orbit twill glow128".split(" ").map(async e=>{let t=new Image;t.src="../garden/dist/"+e+".png";try{await t.decode(),_d.set(e,t)}catch{}}));window.preTex=(e,t)=>{let i=new gi(_d.get(e)||t);return i.needsUpdate=!0,i.anisotropy=1,i};var xd={christmas:!1,newYear:!1,countdown:!1},Xt=W2(xd),Pt=u2(xd);function kt(e,t,i,r,a,n,s,o){return pt(e,t,i,r,a,1,1,1,new Er(n,s,o))}function ui(e,t,i,r,a,n,s){return pt(e,t,i,r,a,1,1,1,new mi(n,n,s,28))}function xn(e,t,i,r,a,n,s){return pt(e,t,i,r,a,1,1,1,new zt(n,s,8,32))}var Rd=["\u5E02\u9577\u5531\u6B4C","Avery \u5531\u6B4C","\u756B\u5E02\u6C11\u5EE3\u5834","\u4E00\u8D77\u770B\u66F8","\u9577\u51F3\u9EDE\u5FC3","\u8349\u5730\u91CE\u9910","\u6728\u661F\u65C5\u884C"];var Mn=[14,14,26,16,20,46.5,21],Oa=[1,1,1.25,1,1.25,1,1.5],Y2=Ht.children.filter(e=>!e.isLight&&Math.hypot(e.position.x,e.position.z)>.94);function Dl(){for(let e of Y2)e.visible=e.position.y<.25&&e.position.dot(Ti.position)<.54}Ni.addEventListener("change",Dl);var Cd=Rd.map(()=>Ot(Ht)),[Z2,J2,Pd,Ld,Rs,Cs]=Cd,jr=16772541,Ps=15295050,Sn=2391696,bn=11363643,za=16761418,K2=2636121,Tn=(e,t,i,r,a)=>{let n=r.clone().sub(i),s=ui(e,t,0,0,0,a,n.length());return s.position.copy(i).lerp(r,.5),s.quaternion.setFromUnitVectors(yt(0,1,0),n.normalize()),s},Q2=[Z2,J2].map((e,t)=>{let i=Ot(e);ui(i,K2,0,0,0,.012,.069),ui(i,t?Ps:Sn,0,.023,0,.013,.018),pt(i,5525607,0,.05,0,.025),ui(i,za,0,.049,0,.026,.004);let r=Array.from({length:5},(a,n)=>{let s=Ot(e),o=[za,Ps,Sn][n%3];return pt(s,o,0,0,0,.016,.011,.007).rotation.z=.36,kt(s,o,.012,.025,0,.006,.054,.005),kt(s,o,.021,.048,0,.022,.009,.005).rotation.z=-.4,s});return{mic:i,notes:r}}),Zr=Ot(Pd,0,0,-.09),sr=Ot(Pd);for(let e of[-1,1])Tn(Zr,bn,yt(e*.12,0,0),yt(e*.03,.6,0),.011);Tn(Zr,bn,yt(0,0,-.18),yt(0,.53,0),.012);kt(Zr,bn,0,.347,0,.283,.38,.026);var $2=kt(Zr,16777215,0,.347,.016,.26,.354,.009);kt(Zr,15048273,0,.152,.018,.31,.022,.05);kt(Zr,za,0,.532,.026,.066,.025,.012);function Us(e,t){let i=document.createElement("canvas");return i.width=e,i.height=t,i.getContext("2d")}function Ba(e,t){let i=new gi(t.canvas);return i.colorSpace="srgb",i.anisotropy=4,i.needsUpdate=!0,e.material=e.material.clone(),e.material.map=i,i}var Id=Us(660,900),ex=Ba($2,Id),yd=-1,Md=[[330,200,120],[150,520,70],[330,770,110],[330,430,46],[350,330,40],[150,690,58],[510,690,58],[470,190,80]],tx=["\u5929\u7A7A","\u5C71\u4E18","\u5730\u78DA","\u5C16\u5854","\u5C16\u5854\u7684\u5149\u5F71","\u5DE6\u908A\u7684\u82B1\u53F0","\u53F3\u908A\u7684\u82B1\u53F0","\u5929\u4E0A\u7684\u8ECC\u9053"];function Ds(e){let t=e>>>0;return()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function Ei(e,t,i,r,a,n,s,o,l,h){let c=Ds(i),u=Math.floor(n*t);e.strokeStyle=a,e.lineCap="round";for(let d=0;d<u;d++){let p=r[0]+c()*r[2],g=r[1]+c()*r[3],v=o+(c()-.5)*.35,m=s*(.6+.6*c());h&&!h(p,g)||(e.globalAlpha=.32+.3*c(),e.lineWidth=l*(.7+.6*c()),e.beginPath(),e.moveTo(p-wt(v)*m/2,g-Ve(v)*m/2),e.quadraticCurveTo(p+(c()-.5)*3,g+(c()-.5)*3,p+wt(v)*m/2,g+Ve(v)*m/2),e.stroke())}e.globalAlpha=1}function Na(e,t,i,r,a,n,s){let o=Ds(n),l=t.length-(s?0:1),h=l*i;e.strokeStyle=r,e.lineWidth=a,e.lineJoin=e.lineCap="round",e.globalAlpha=.85;for(let c=0;c<2;c++){e.beginPath();for(let u=0;u<=Math.min(l,Math.ceil(h));u++){let d=t[u%t.length],p=t[(u+1)%t.length],g=u<Math.floor(h)?1:h-Math.floor(h),v=d[0]+(o()-.5)*2.2,m=d[1]+(o()-.5)*2.2;if(u===0?e.moveTo(v,m):e.lineTo(v,m),u===Math.floor(h)&&g<1){e.lineTo(d[0]+(p[0]-d[0])*g,d[1]+(p[1]-d[1])*g);break}}e.stroke()}e.globalAlpha=1}var Sd=[[302,620],[315,262],[330,200],[345,262],[358,620]],Ll=(e,t)=>t>200&&t<620&&Math.abs(e-330)<(t<262?15*(t-200)/62:15+13*(t-262)/358),As=(e,t,i,r)=>t-i*Math.max(0,Ve(e/660*it*1.2+r));function bd(e,t,i){if(!(i<=0)){if(t===0&&(Ei(e,i,11,[0,0,660,560],"#8fc8ec",1700,34,-.55,3.6,(r,a)=>ix(r,a)),Ei(e,i,12,[0,0,660,300],"#6fb2e2",800,30,-.55,3),e.globalAlpha=.9*i,e.fillStyle="#ffe28a",e.beginPath(),e.arc(560,110,38,0,2*it),e.fill(),e.globalAlpha=1,Ei(e,i,13,[520,72,80,76],"#ffb84d",120,14,.8,2.4,(r,a)=>Math.hypot(r-560,a-110)<38)),t===1&&(Ei(e,i,21,[0,380,660,240],"#9ed37f",1700,30,-.3,3.6,(r,a)=>a>As(r,520,150,.2)&&a<640),Ei(e,i,22,[0,430,660,210],"#5fae60",1300,28,.4,3.4,(r,a)=>a>As(r,580,120,1.6)&&a<640),Na(e,Array.from({length:23},(r,a)=>[a*30,As(a*30,520,150,.2)]),i,"#4c8a4e",2.4,23)),t===2){Ei(e,i,31,[0,600,660,300],"#e3d3b4",2e3,26,0,3.4);for(let[r,a]of[[300,"#c9a87c"],[210,"#d8bf96"],[120,"#c9a87c"]])Na(e,Array.from({length:41},(n,s)=>[330+r*wt(s*it/20),640+r*.32*Ve(s*it/20)]),i,a,3,r,!0);Ei(e,i,32,[120,600,420,90],"#d6c09c",300,18,0,2.4,(r,a)=>((r-330)/210)**2+((a-640)/67)**2<1)}if(t===3&&(e.globalAlpha=Math.min(1,i*1.4),e.fillStyle="#fbfaf4",e.beginPath(),Sd.forEach(([r,a],n)=>n?e.lineTo(r,a):e.moveTo(r,a)),e.closePath(),e.fill(),e.globalAlpha=1,Ei(e,i,41,[300,200,60,420],"#dcdad0",700,16,1.45,3,Ll),Na(e,Sd,i,"#7d8794",3,41),e.globalAlpha=.85*i,e.fillStyle="#f4f1e8",e.beginPath(),e.ellipse(330,624,58,14,0,0,2*it),e.fill(),e.globalAlpha=1,Na(e,Array.from({length:25},(r,a)=>[330+58*wt(a*it/12),624+14*Ve(a*it/12)]),i,"#8f96a0",2.4,43,!0)),t===4&&(Ei(e,i,51,[330,200,30,420],"#8d9db0",520,14,1.5,2.8,(r,a)=>Ll(r,a)&&r>332),Ei(e,i,52,[304,262,24,360],"#ffffff",180,16,1.5,2.4,(r,a)=>Ll(r,a)&&r<322),Ei(e,i,53,[260,630,170,30],"#b7ad9a",120,20,0,2.6,(r,a)=>a>628&&Math.abs(r-360)<70)),t===5||t===6){let r=t===5?60:420,a=t*10;e.globalAlpha=.9*i,e.fillStyle="#e9e4d6",e.fillRect(r,690,180,42),e.globalAlpha=1,Na(e,[[r,690],[r+180,690],[r+180,732],[r,732]],i,"#9a9483",2.6,a,!0),Ei(e,i,a+1,[r,676,180,18],"#6aa35a",220,12,-.4,3);let n=["#f28c8c","#ffd15c","#ffffff","#f6a6c8"];for(let s=0;s<6&&!(s/6>i);s++){let o=r+16+s*30,l=640+s%2*8;e.strokeStyle="#4f8a46",e.lineWidth=3,e.beginPath(),e.moveTo(o,688),e.quadraticCurveTo(o+4,666,o,l),e.stroke();for(let h=0;h<5;h++)e.fillStyle=n[(s+t)%4],e.globalAlpha=.85,e.beginPath(),e.ellipse(o+9*wt(h*1.257),l+9*Ve(h*1.257),7,5,h*1.257,0,2*it),e.fill();e.globalAlpha=1,e.fillStyle="#f2a73b",e.beginPath(),e.arc(o,l,4.5,0,2*it),e.fill()}}if(t===7){for(let[a,n,s,o]of[[230,60,"#c9a7e8",71],[170,42,"#f5b7c8",72]])Na(e,Array.from({length:41},(l,h)=>[330+a*wt(h*it/20),250+n*Ve(h*it/20)]),i,s,2.6,o,!0);let r=Ds(77);for(let a=0;a<14*i;a++){e.fillStyle=["#ffd15c","#ffffff","#f6a6c8"][a%3];let n=40+r()*580,s=30+r()*300;e.beginPath(),e.arc(n,s,3+r()*3,0,2*it),e.fill()}i>.8&&(e.globalAlpha=(i-.8)*5,e.fillStyle="#53627a",e.font="italic 30px serif",e.fillText("W.",590,872),e.globalAlpha=1)}}}var ix=(e,t)=>t<As(e,560,150,.2),Il=Us(660,900),Td=-1;function rx(e){e.fillStyle="#fffdf6",e.fillRect(0,0,660,900);let t=Ds(5);e.fillStyle="#e9e2cf";for(let i=0;i<2600;i++)e.globalAlpha=.25+.3*t(),e.fillRect(t()*660,t()*900,1.2,1.2);e.globalAlpha=1}function ax(e){if(Math.abs(yd-e)<.004)return;yd=e;let t=Math.min(8,Math.floor(e));if(t!==Td){rx(Il);for(let r=0;r<t;r++)bd(Il,r,1);Td=t}let i=Id;i.drawImage(Il.canvas,0,0),t<8&&bd(i,t,ji(0,.88,e-t)),ex.needsUpdate=!0}sr.clear();ui(sr,3837910,0,.03,0,.0075,.11);ui(sr,15979426,0,.093,0,.0045,.018);pt(sr,3108784,0,.105,0,.0025,.008,.0025);ui(sr,15909198,0,-.026,0,.0076,.004);for(let e of[Ld,Rs]){for(let t=0;t<4;t++)kt(e,12020536,0,.093,-.069+.046*t,.77,.019,.041);for(let t=0;t<3;t++)kt(e,14128462,0,.15+.05*t,-.104,.77,.044,.02);for(let t of[-1,1]){for(let i of[-.065,.065])kt(e,3170645,t*.32,.046,i,.034,.092,.032);kt(e,3170645,t*.32,.17,-.119,.025,.2,.025)}}var nx=[0,1].map(e=>{let t=Ot(Ld),i=Ot(t,0,.015,0);for(let r of[-1,1]){let a=Ot(t);if(a.rotation.z=.19*r,kt(a,e?Ps:Sn,r*.044,0,0,.089,.009,.114),r===1){pt(a,za,.045,-.006,0,.024,.001,.024),xn(a,jr,.045,-.008,0,.031,.002).rotation.x=it/2;for(let n=0;n<3;n++)pt(a,jr,.023+.019*n,-.007,.039,.003)}kt(a,jr,r*.044,.007,0,.081,.008,.105),pt(a,r===1?za:9162153,r*.043,.012,.019,.019,.001,.019);for(let n=0;n<3;n++)kt(a,bn,r*.044,.012,-.01-n*.012,.051,.001,.003)}kt(i,16774875,.043,0,0,.081,.003,.105);for(let r of[-1,1]){pt(i,r>0?za:9162153,.043,r*.002,.019,.019,.001,.019);for(let a=0;a<3;a++)kt(i,bn,.043,r*.002,-.01-a*.012,.051,8e-4,.003)}return{g:t,page:i}});function Ls(e){let t=Ot(e);for(let i=0;i<3;i++){let r=(i-1)*.016;pt(t,15377485,r,0,0,.013,i===1?.031:.025,.009);for(let a of[-1,1])pt(t,7682859,r,.012*a,.008,.004)}return t}var wr=Ot(Cs,0,0,.047);function Ud(e){let t=Us(512,512);for(let i=0;i<e;i++)for(let r=0;r<e;r++)t.fillStyle=["#fff4dc","#f59887","#df5c54"][r%2+i%2],t.fillRect(r*512/e,i*512/e,512/e,512/e);return t}Ba(kt(wr,16777215,0,.006,0,1.06,.012,1.06),Ud(16));var Jr=Ot(wr,0,.015,-.254);Jr.rotation.y=-.27;var nr=Us(512,256);nr.fillStyle="#87461f";nr.fillRect(0,0,512,256);for(let e=0;e<11;e++)for(let t=-1;t<12;t++){let i=e*24,r=t*48+24*(e%2),a=nr.createLinearGradient(r,i,r,i+23);a.addColorStop(0,"#ae612c"),a.addColorStop(.3,"#f7c47a"),a.addColorStop(.65,"#dc9147"),a.addColorStop(1,"#8e4921"),nr.fillStyle=a,nr.beginPath(),nr.roundRect(r,i,47,23,8),nr.fill()}var Dd=ui(Jr,16777215,0,.065,0,.135,.123);Dd.scale.z=.68;Ba(Dd,nr);for(let e of[.012,.12,.136]){let t=xn(Jr,12151344,0,e,0,.132,.007);t.rotation.x=it/2,t.scale.y=.685}var Nd=ui(Jr,16777215,0,.134,0,.13,.009);Nd.scale.z=.68;Ba(Nd,nr);for(let e=0;e<20;e++){let t=i=>yt(.119*wt(i),.13+.154*Ve(i),0);Tn(Jr,e%2?12416055:14127438,t(e*it/20),t((e+1)*it/20),.01)}var Od=Ud(6);Ba(kt(Jr,16777215,-.009,.144,.047,.108,.006,.114),Od);var zd=kt(Jr,16777215,-.009,.105,.098,.108,.09,.006);zd.rotation.x=-.14;Ba(zd,Od);var Fd=[],Bd=[],Hd=[];for(let e of[-1,1]){let t=Ot(wr,e*.331,.016,.044);ui(t,e>0?15698818:16035151,0,.057,0,.042,.112),ui(t,16775654,0,.114,0,.047,.011),ui(t,jr,0,.02,0,.0425,.006),Tn(t,Sn,yt(0,.117,0),yt(.012*e,.177,0),.005),Tn(t,Sn,yt(.012*e,.177,0),yt(.038*e,.187,0),.005),t.scale.setScalar(.8),Fd.push(t);let i=t.clone();Rs.add(i),Bd.push(i),t.userData.home=t.position.clone()}var Ns=Ot(wr,0,.021,.216);ui(Ns,11890998,0,0,0,.133,.017);xn(Ns,15114837,0,.01,0,.131,.007).rotation.x=it/2;function sx(e,t,i,r){let a=kt(e,t,0,i,0,.113,r,.102),n=a.geometry.attributes.position;for(let s=0;s<n.count;s++)n.getZ(s)<0&&n.setX(s,n.getX(s)*.03);n.needsUpdate=!0,a.geometry.computeVertexNormals()}for(let e of[-1,1]){let t=Ot(Ns,.054*e,.012,0);t.rotation.y=e*.52,t.rotation.z=-e*.17,Hd.push(t),t.userData.home=t.position.clone(),[14390094,jr,8041798,Ps,16764245,jr,14127430].forEach((i,r)=>sx(t,i,.007+r*.012,.013))}var Os=Ot(wr,.192,.019,.338);pt(Os,13075267,0,.032,0,.092,.045,.092);xn(Os,15381112,0,.054,0,.088,.007).rotation.x=it/2;for(let e=0;e<7;e++){let t=e*1.047,i=Ot(Os,e===6?0:.052*Ve(t),e===6?.095:.072,e===6?0:.052*wt(t));i.rotation.z=.55*wt(t),pt(i,e%2?15481653:13903399,0,0,0,.028,.034,.028);for(let r=0;r<5;r++){let a=r*1.257;pt(i,5472827,.011*Ve(a),.031,.011*wt(a),.009,.004,.01),pt(i,jr,.026*Ve(a),.006*wt(2*a),.026*wt(a),.002,.003,.002)}}var qr=Ot(Cs),Fa=Ot(qr,0,.04,0),Yr=Ot(Fa,0,.022,.025),kd=[];pt(Fa,4688830,0,0,0,.034,.033,.052);pt(Fa,16770723,0,-.006,.014,.031,.029,.04);pt(Yr,5479884,0,0,0,.034,.033,.034);pt(Yr,16772816,0,-.009,.012,.032,.023,.026);pt(Yr,16227376,0,-.005,.041,.009,.022,.009).rotation.x=it/2;for(let e of[-1,1]){pt(Yr,2108482,.022*e,.003,.025,.006),pt(Yr,16777215,.024*e,.005,.029,.002),pt(Fa,2447749,e*.009,.006,-.052,.012,.008,.044).rotation.x=.24;let t=Ot(Fa,.027*e,.009,-.006);kd.push(t),pt(t,2584222,.033*e,0,0,.045,.009,.025);for(let i=0;i<3;i++)pt(t,5414350,.061*e,0,-.02+i*.015,.03,.006,.009);pt(qr,15308856,e*.012,.012,0,.003,.013,.003),pt(qr,15308856,e*.012,.003,.003,.004,.003,.012)}qr.scale.setScalar(.92);var ox=Os.children[7];function lx(e){let t=(l,h)=>ji(l,h,e),i=t(33.6,35.55),r=t(39.4,41.87),a=1-i+r,n=l=>t(l,l+.28)-t(l+.34,l+.68),s=n(35.91)+n(36.84)+n(37.72);qr.visible=e>=33.6&&e<41.87,qr.position.set(.105-.99*(1-i)+1.03*r,.077+.424*a+.065*Ve(it*a),.429+.18*a),qr.rotation.y=1.62+.49*t(35,35.8)-1.56*t(38.72,39.51),Fa.rotation.x=.43*s-.16*a,Yr.rotation.x=.32*s-.14*t(38.35,38.78),Yr.rotation.z=.23*(t(38.36,38.66)-t(39,39.32));let o=1-t(35.34,35.75)+t(39.13,39.6);kd.forEach((l,h)=>l.rotation.set(0,(h?1:-1)*1.48*(1-o),(h?1:-1)*(-.17*(1-o)+o*Ve(e*34)*.97),"YXZ")),ox.scale.setScalar(Math.max(0,1-.3*t(36.17,36.32)-.32*t(37.14,37.3)-.38*t(38,38.14)))}var hx=[Ls(Rs),Ls(Rs)],Ed=[Ls(Cs),Ls(Cs)];for(let e of[Pt,Xt])e.hips=e.r.legs.map(t=>t.position.clone()),Ht.add(e.obj),e.sh=pt(Ht,9615213,0,.002,0,.12,.002,.067),e.s=e===Xt?.448:.56;var ft=0,Ye=0,zs=!1,Ul=!1,Nl=0,Is=Wi("input"),Gd=e=>e.getWorldPosition(yt()),ar=(e,t)=>Gd(e.r.rigs[t].palm);function Oi(e,t,i,r,a,n){e.r.poseHand(e.r.rigs[t],yt(i,r,a),n,!0)}var yn;Pt.obj.traverse(e=>{e.userData.ball?.isMesh&&e.userData.flightTrail&&(yn=e)});function wd(e,t){let i=2*it,r=(c,u)=>yt(-.274+.2464*wt(u),.2184+.014*Ve(1.8*c)+.0112*Ve(2*u+.5),.2464*Ve(u)),a=c=>r(c,-1.36+2.1*(c-2.1)),n=c=>r(c,it/2+2.1*(c-18.7)),s=c=>{let u=(c-3.6)/2.6,d=-it/2+i*(u+u*u-u*u*u);return t.clone().add(yt(.042*wt(d),.009*Ve(d*2),.039*Ve(d)))},o=c=>{let u=it+i*(c-9)/3;return yt(.26+.206*wt(u),.288+.044*Ve(u+.34)+.013*Ve(2*u),.194*Ve(u))},l=c=>t.clone().add(yt(0,-.012+.003*wt((c-16.6)*3.7),0));function h(c,u,d,p){let g=(e-c)/(u-c),v=1-g,m=(f,y)=>f(y+.001).sub(f(y-.001)).multiplyScalar((u-c)*500);return d(c).multiplyScalar(v*v*(1+2*g)).addScaledVector(p(u),g*g*(3-2*g)).addScaledVector(m(d,c),g*v*v).addScaledVector(m(p,u),-g*g*v)}return e<2.1?a(e):e<3.6?h(2.1,3.6,a,s):e<6.2?s(e):e<7.6?s(6.2):e<9?h(7.6,9,()=>s(6.2),o):e<15?o(e):e<16.6?h(15,16.6,o,l):e<17.65?l(e):e<18.7?h(17.65,18.7,l,n):n(e)}function Vd(e){let t=(u,d)=>ji(u,d,Ye),i=(u,d,p,g)=>t(u,d)-t(p,g),r=Mn[ft],a=i(0,.55,r-.55,r),n=Ve(Ye*it*2),s=(...u)=>{Wi("b").textContent=u.filter((d,p)=>p%2===0)[u.filter((d,p)=>p%2&&Ye>d).length]};for(let[u,d]of[Pt,Xt].entries()){let{head:p,body:g,legs:v,knees:m,ankles:f,dress:y}=d.r;d.obj.position.set(u?.188:-.188,0,0),d.obj.rotation.y=(u?-1:1)*.25,d.r.legs.forEach((x,M)=>x.position.copy(d.hips[M])),d.anim(e,{walk:!1,ph:Ye,face:ft===5&&!u&&Ye>38.38&&Ye<39.86||ft===6&&u&&Ye>8.6&&Ye<15.65?"laugh":ft<2&&ft===u&&Ye>1.4&&Ye<12?Ve(12*Ye)>.12?"laugh":"normal":ft===3&&Ye<11?"normal":a>.3?"smile":"normal"}),p.rotation.set(0,0,0),g.position.set(0,.004*Ve(3*Ye+u),0),g.rotation.set(0,0,0),v.forEach((x,M)=>{x.rotation.set(0,0,0),m[M].rotation.set(0,0,0),f[M].rotation.set(0,0,0)}),y&&(y.scale.z=1,y.morphTargetInfluences[0]=0)}function o(u,d){let p=ji(d+.32,d+.99,Ye),g=4*p*(1-p),v=.62*(i(d,d+.24,d+.24,d+.36)+i(d+.95,d+1.08,d+1.08,d+1.38));u.obj.position.y+=g*.103,u.r.body.position.y-=.203*(1-wt(v)),u.r.legs.forEach((m,f)=>{m.rotation.x=-v,u.r.knees[f].rotation.x=2*v,u.r.ankles[f].rotation.x=-v});for(let m of[0,1])Oi(u,m,m?-.28:.28,.49,.05,g)}function l(u,d,p){for(let g of[0,1])Oi(u,g,(g?-1:1)*(.028+.073*(1+wt(p))),.445+.021*Ve(p),.153,d);u.r.head.rotation.x+=.093*d*(1-wt(p))}function h(u,d,p){let{body:g,legs:v,knees:m,ankles:f,dress:y}=u.r;g.position.y+=((p?.051:.115)/u.s-.26)*d,v.forEach((x,M)=>{x.rotation.x=-(p?1.41:1.54)*d,x.rotation.z=(M?-1:1)*(p?.29:.04)*d,m[M].rotation.x=(p?.25:1.48)*d,f[M].rotation.x=p?.22*d:.06*d}),y&&(y.morphTargetInfluences[0]=d,y.scale.z=1+.18*d)}function c(u,d,p,g){let v=(x,M)=>ji(x,M,p),m=x=>v(x,x+.69)-v(x+1.05,x+1.62),f=m(1)+m(3.2)+m(5.4),y=v(0,.9)-v(6.6,7.52);Oi(u,0,.133-.073*f,.335+.157*f,.146+.039*f,y),u.r.head.rotation.x+=.17*f+.025*Ve(14*p)*y+.245*Ve(it*v(7.14,7.94))+.135*Ve(it*v(7.94,8.62)),g.position.copy(ar(u,0)).add(yt(-.019,.022+.028*f,.012)),g.scale.setScalar(v(.36,.86)),g.rotation.z=-.45*f,g.children.forEach((x,M)=>x.visible=p<1.96+M*2.2)}if(ft===6){s("\u5E02\u9577\u4F38\u51FA\u624B",2.1,"\u6728\u661F\u98DB\u5411\u638C\u5FC3",3.6,"\u638C\u4E0A\u7E5E\u4E00\u5708",6.2,"\u5E02\u9577\u9EDE\u982D",7.6,"\u98DB\u5411 Avery",9,"\u7E5E Avery \u7B2C\u4E00\u5708",12,"\u7E5E Avery \u7B2C\u4E8C\u5708",15,"\u98DB\u56DE\u638C\u5FC3",16.6,"\u56DE\u5230\u638C\u5FC3",17.65,"\u56DE\u5230\u539F\u4F86\u7684\u8ECC\u9053",18.7,"\u7E7C\u7E8C\u7E5E\u8457\u5E02\u9577\u8F49"),Pt.obj.position.x=-.274,Xt.obj.position.x=.26,Pt.r.body.position.y=0;let u=i(.72,2.94,18.26,19.62);Oi(Pt,0,.236,.538,.112,u);let d=ar(Pt,0).add(yt(.018,.069,.022)),p=wd(Ye,d),g=yn.parent;g.updateWorldMatrix(!0,!1);let v=g.matrixWorld.clone().invert();yn.position.copy(p).applyMatrix4(v),yn.userData.ball.rotation.y=2.2*Ye,yn.userData.flightTrail.tick(2.1*Ye,Ye,(M,C)=>wd(Ye+(M-2.1*Ye)/2.1,d).applyMatrix4(v).toArray());let m=i(.5,2.6,18.1,19.78);Pt.r.head.rotation.y=m*(.75+.36*i(7.65,9.1,14.9,16.4)),Pt.r.head.rotation.x=m*(.084-(p.y-.32)*.96)+.29*Ve(it*t(6.37,7.44));let f=i(8.15,8.97,15.23,16.12);Xt.r.head.rotation.y=-.65*m*(1-f)+.79*f*wt(it+(Ye-9)*it*2/3),Xt.r.head.rotation.x=m*(-.21+.14*f+.12*f*Ve((Ye-9)*it*2/3));for(let M of[9.15,11.19,13.27])Ye>=M&&Ye<M+1.4&&o(Xt,M);let y=(Ye-9.83)*it*2/.69,x=Xt.obj.position.y/.103;for(let M of[0,1])Oi(Xt,M,(M?-1:1)*(.029+.081*(1-wt(y))),.436+.096*x,.151,f)}else if(ft<2){let u=ft?Xt:Pt,d=ft?Pt:Xt,{mic:p,notes:g}=Q2[ft];s("\u62FF\u8D77\u9EA5\u514B\u98A8",1.4,"\u5531\u4E00\u6BB5\uFF0C\u8DDF\u8457\u62CD",6.4,"\u63DB\u4E00\u6BB5\u65CB\u5F8B",12,"\u6700\u5F8C\u4E00\u62CD",13,"\u653E\u4E0B\u9EA5\u514B\u98A8");let v=i(1,1.55,11.82,12.55),m=(Ye-1.4)*it*3.4,f=i(.32,1.39,12.11,13.45),y=ft?-1:1;Oi(u,ft,.073*y,.469+.009*Ve(m),.193,f),p.position.copy(ar(u,ft)),p.rotation.set(.34*f,0,y*.39*f),p.scale.setScalar(i(.12,.6,13.26,13.86)),Oi(u,1-ft,-y*.275,.452+.098*Ve(m/2),.075,v),u.r.body.rotation.z=.059*v*Ve(m/4),u.r.head.rotation.x=-.114*v+.056*Ve(m)*v,d.r.head.rotation.y=-y*.69*a,l(d,v,m),g.forEach((x,M)=>{let C=(Ye+M*.49)%2.45/2.45;x.position.set(u.obj.position.x+y*(.14+.14*C),.37+.33*C+(ft?-.072:0),.126+.025*Ve(m)),x.scale.setScalar(v*Ve(it*C)),x.rotation.z=.22*Ve(m*.4+M)})}else if(ft===2){let u=Math.max(0,Math.min(8,(Ye-2.4)/2)),d=Math.min(7,Math.floor(u)),p=u-d;s("\u4E00\u8D77\u8DF3\u8D77\u4F86",.68,"\u67B6\u597D\u756B\u67B6",2.4,"\u756B"+tx[d],18.4,"\u9000\u5F8C\u770B\u4E00\u770B",19.63,"\u6B23\u8CDE\u5E02\u6C11\u5EE3\u5834",20.38,"\u5E02\u9577\u9EDE\u9EDE\u982D",23,"\u8DF3\u8D77\u6536\u756B\u67B6",24.5,"\u5B8C\u6210"),Zr.scale.setScalar(i(.57,.92,23.55,23.95));let g=i(1.48,2.39,18.47,19.86),v=i(19.48,19.93,21.53,21.96);ax(u);let[m,f,y]=Md[d],x=Md[Math.min(7,d+1)],M=ji(.84,1,p),C=y*.78*ji(0,.85,p),E=(m+C*wt(4*it*p))*(1-M)+M*x[0],U=(f+C*Ve(4*it*p))*(1-M)+M*x[1],N=yt((E-330)*.354/900,.347+(.5-U/900)*.354,-.069),T=(m+(x[0]-m)*ji(.6,1,p)-150)*.354/900,b=.36*Ve(T*it*18)*g;Pt.obj.position.set(-.35+g*(.099+T),.006*Math.abs(b),.084),Xt.obj.position.x=.354,Pt.obj.rotation.y=1.11+g*.1,Xt.obj.rotation.y=-.92;let F=t(18.47,19.86),G=.37*Ve(4*it*F);Pt.obj.position.y+=.012*Math.abs(G),Pt.r.legs[0].rotation.x=b+G,Pt.r.legs[1].rotation.x=-b-G;let ee=i(19.05,19.8,22.35,22.98);Pt.r.head.rotation.z=-.119*i(19.45,20.14,20.6,21.22),Pt.r.head.rotation.y=.74*g+ee*(.57+.18*Ve(3.22*(Ye-19.76))),Xt.r.head.rotation.y=-.43*a+.57*v,Pt.r.head.rotation.x=(.29-N.y)*2*g+.31*Ve(it*t(20.43,21.36))+.19*Ve(it*t(21.47,22.32))-.046*ee;let D=Gd(Pt.r.rigs[0].arm),z=N.clone().sub(D),W=z.length();z.normalize();let $=yt(0,-1,0).addScaledVector(z,z.y).normalize(),re=(W*W+.121**2-.119**2)/(2*W),Q=N.clone().addScaledVector(z,-re).addScaledVector($,Math.sqrt(Math.max(0,.121**2-re**2)));if(Pt.holdHand(1,Q,g),sr.position.copy(ar(Pt,0)),sr.visible=Ye>1.63&&Ye<19.19,sr.quaternion.setFromUnitVectors(yt(0,1,0),N.clone().sub(sr.position).normalize()),l(Xt,v,it*4*(Ye-19)),Ye<1.4||Ye>=23)for(let _e of[Pt,Xt])o(_e,Ye<1.4?0:23)}else{let u=ft===5,d=ft===3;u?(s("\u4E00\u8D77\u8DF3\u8D77\u4F86",.64,"\u92EA\u597D\u91CE\u9910\u588A",1.56,"\u8D70\u5230\u588A\u5B50\u4E0A",4.6,"\u5750\u4E0B",6.4,"\u4E00\u8D77\u5403\u9905\u4E7E",13.94,"\u597D\u5403\u55CE\uFF1F",15.5,"\u62FF\u4E09\u660E\u6CBB",17,"\u4E00\u8D77\u5403\u4E09\u660E\u6CBB",22.6,"\u76F8\u8996\u5FAE\u7B11",24,"\u62FF\u8D77\u98F2\u6599",25.7,"\u4E00\u8D77\u8209\u676F",27.4,"\u559D\u98F2\u6599",30.8,"\u653E\u4E0B\u676F\u5B50",32,"\u9EDE\u982D\u5FAE\u7B11",33.6,"\u5C0F\u9CE5\u98DB\u4F86\u4E86",35.9,"\u5077\u5403\u4E00\u9846\u8349\u8393",38.36,"\u5E02\u9577\u7B11\u4E86",39.4,"\u5C0F\u9CE5\u98DB\u8D70\u4E86",42.35,"\u8D77\u8EAB",44.4,"\u8DF3\u8D77\u6536\u62FE",45.9,"\u5B8C\u6210"),lx(Ye),wr.scale.setScalar(i(.55,.98,44.94,45.36))):d?s("\u5750\u4E0A\u9577\u51F3",2.5,"\u6253\u958B\u66F8",4,"\u4E00\u8D77\u95B1\u8B80",7,"\u7FFB\u4E00\u9801",10,"\u95D4\u4E0A\u66F8",11.45,"\u76F8\u8996\u800C\u7B11",13.82,"\u4E00\u8D77\u8D77\u8EAB"):s("\u5750\u4E0A\u9577\u51F3",2.25,"\u62FF\u8D77\u98F2\u6599\u548C\u9905\u4E7E",3.4,"\u559D\u4E00\u53E3",5.48,"\u54AC\u4E00\u53E3",7.6,"\u518D\u559D\u4E00\u53E3",9.68,"\u518D\u54AC\u4E00\u53E3",11.8,"\u559D\u6700\u5F8C\u4E00\u53E3",13.88,"\u5403\u5B8C\u9905\u4E7E",15.95,"\u76F8\u8996\u5FAE\u7B11",16.56,"\u597D\u5403\uFF0C\u9EDE\u9EDE\u982D",17.8,"\u4E00\u8D77\u8D77\u8EAB");for(let[p,g]of[Pt,Xt].entries()){let v=p?-1:1,m=u?i(4.52,6.18,42.35,44.23):i(.28,2.2,r-2.28,r-.28);if(g.obj.rotation.y=u?v*.32*m:0,g.obj.position.z=.2-.174*m,u){let f=t(1.5,4.5),y=Ve(f*6*it);g.obj.position.set(-v*(.229-.032*f),.016*f+.014*Math.abs(y),-.635+.657*f),g.r.legs.forEach((x,M)=>{x.rotation.x=(M?-1:1)*y*.44,g.r.rigs[M].arm.rotation.x=(M?1:-1)*y*.34}),(Ye<1.4||Ye>=44.4)&&o(g,Ye<1.4?0:44.4)}if(m>0&&h(g,m,u),d){let{g:f,page:y}=nx[p],x=i(2.2,3.35,10.13,11.25),M=i(11.23,12.04,13.31,13.92);g.r.head.rotation.set(.387*x+v*.13*M,v*.94*M+.12*x*Ve(Ye*2.1),.05*v*M);for(let E of[0,1])Oi(g,E,E?-.152:.152,.383,.166,x);f.position.copy(ar(g,0)).lerp(ar(g,1),.5).add(yt(0,.019,.012)),f.rotation.x=-.81,f.scale.setScalar(x);let C=t(6.89+p*.3,8.19+p*.3);y.visible=C>0&&C<1,y.rotation.z=.19+(it-.38)*C,f.children.slice(1).forEach((E,U)=>E.rotation.z=(U?1:-1)*(.19+1.27*(1-x)))}else{let f=.48*i(2,3.45,5.1,7.55)+.69*i(6.55,8.85,10.46,12.95)+.37*i(12.12,13.9,15.15,17.7),y=u?Ye-p*.19:Ye-(p?.19:0)-(p?1:-.66)*f,x=(ee,D)=>ji(ee,D,y),M=(ee,D,z,W)=>x(ee,D)-x(z,W),C=ee=>.25*Ve(it*x(ee,ee+.68))+.125*Ve(it*x(ee+.67,ee+1.22)),E=g.r.head,U=g.r.body;if(u){let ee=.066*Ve(2.75*Ye+p*.48)*m;U.rotation.z=ee,U.position.x=.26*Ve(ee),E.rotation.y=v*.84*(M(13.52,14.12,15.05,15.56)+M(22.21,22.79,23.61,24.28)+M(25,25.76,26.75,27.31)+M(31.59,32.24,33.22,33.79));let D=i(33.65,35.4,41.46,42.25);if(E.rotation.y+=D*((p?.09:.42)-.86*(1-t(33.78,35.4))+.76*t(39.4,41.48)),E.rotation.x+=D*(.34*i(34.21,35.53,39.4,41.36)-.12),!p){let Q=i(38.28,38.59,39.51,39.94);E.rotation.z+=.12*Q,E.rotation.x-=.37*Q,E.rotation.y-=.26*Q,U.position.y+=.015*Q*(1-wt(12*(Ye-38.28)))}Ye>5&&Ye<15.52?c(g,p,y-6.68,Ed[p]):Ed[p].scale.setScalar(0);let z=Hd[p],W=x(15.92,16.86),$=M(17,17.82,18.27,18.94)+M(19.1,19.85,20.25,20.88)+M(20.97,21.58,21.94,22.52),re=M(15.34,15.99,16.11,16.83);U.rotation.x=.38*re,E.rotation.x+=.21*re+.16*$+C(22.52),y>15.31&&y<23.64&&Oi(g,p,v*(.148-.087*$),.348-.066*re+.144*$,.157+.035*$,M(15.32,15.96,22.18,23.48)),z.position.copy(z.userData.home),W>0&&y<22.3&&z.position.lerp(Ns.worldToLocal(ar(g,p).add(yt(.013*v,.004+.018*$,.01))),W),z.rotation.set(-.63*$,-v*.52*(1-W),.17*v*(1-W)),z.scale.setScalar(1-.18*W-.19*x(18,18.24)-.23*x(20,20.26)-.4*x(21.72,21.96))}let N=u?Fd[p]:Bd[p],T=u?M(24.25,25.26,30.48,31.59):M(2.25,3.24,16.33,17.48),b=u?M(27.13,28.02,29.68,30.48):M(3.38,4.1,4.81,5.42)+M(7.58,8.3,9.01,9.62)+M(11.78,12.5,13.21,13.82),F=u?M(25.23,25.98,26.62,27.18):0;if(!u){let ee=M(2.1,3.48,16.7,17.7)*((p?.054:.042)*Ve((p?2.17:1.83)*Ye+p*1.9)+.016*Ve(3.26*Ye+p))*(1-.6*b);U.rotation.z=ee,U.position.x=.26*Ve(ee),E.rotation.z=-.32*ee;let D=hx[p],z=M(5.48,6.18,6.65,7.36)+M(9.68,10.38,10.85,11.56)+M(13.88,14.58,15.05,15.76),W=M(6.5,6.72,7.25,7.52)+M(10.7,10.92,11.45,11.72)+M(14.9,15.12,15.75,16.05);E.rotation.y=v*.81*M(15.81,16.38,17.1,17.69),E.rotation.x+=.24*z+.035*Ve(15*y)*W,Oi(g,p,v*(.152-.111*z),.363+.166*z,.142+.046*z,M(2.25,3.24,15.26,16.03));let $=E.localToWorld(yt(.014*v,p?-.067:-.094,.243));D.position.copy(ar(g,p)).add(yt(-v*.011,.021,.009)).lerp($,.38*z),D.rotation.z=-v*1.32,D.scale.setScalar((p?.84:1)*x(2.36,3.08)),D.children.forEach((re,Q)=>re.visible=y<6.44+Math.floor(Q/3)*4.2)}E.rotation.x+=.132*b+C(u?32:16.36);let G=u?M(23.84,24.45,30.97,31.97):T;if(G>0){Oi(g,1-p,-v*(.15-.061*b-.123*F),.323+.078*b+.146*F,.153+.031*b,G);let ee=ar(g,1-p).add(yt(v*.026,-.042,.018));u?N.position.copy(N.userData.home).lerp(wr.worldToLocal(ee),T):N.position.copy(ee)}else u&&N.position.copy(N.userData.home);if(N.rotation.set(-.19*b,it,v*.08*F,"YXZ"),N.scale.setScalar((p?.69:.81)*(u?1:T)),b>0){let ee=E.localToWorld(yt(0,p?-.067:-.094,.228)),D=yt(-v*.038,.187,0).multiplyScalar(N.scale.x).applyQuaternion(N.quaternion),z=ee.sub(D),W=z.clone().add(yt(-v*.027,.049,-.018));g.holdHand(-v,W,b),N.position.lerp(u?wr.worldToLocal(z):z,b)}}}}for(let u of[Pt,Xt])u.sh.position.set(u.obj.position.x,.002,u.obj.position.z);Is.value=Ye/Oa[ft],Wi("time").textContent=(Ye/Oa[ft]).toFixed(1)+" / "+ +(r/Oa[ft]).toFixed(1)+" s",Ni.update(),Dl(),Xi.render(Ht,Ti)}function Wd(){let e=_n.clientWidth,t=_n.clientHeight,i=Math.max(ft===6?.46:ft===5?.62:.46,(ft===6?.63:ft===5?.76:ft===2?.59:.52)*t/e)/(Nl===2?1.18:1);Object.assign(Ti,{left:-i*e/t,right:i*e/t,top:i,bottom:-i}),Ti.updateProjectionMatrix(),Xi.setSize(e,t),Xi.render(Ht,Ti)}Ni.addEventListener("change",()=>{zs&&Xi.render(Ht,Ti)});function Xd(e){Nl=e,Ti.zoom=1,Ni.target.set(0,.26,0),Ti.position.set(ft===5&&e!==1?.84:0,e===1?2.6:ft===5?2.25:1.12,3),Wd(),Ni.update(),Dl(),Xi.render(Ht,Ti)}function Fs(e){zs=e,Wi("#play").textContent=e?"\u7E7C\u7E8C":"\u66AB\u505C"}function Bs(e){ft=e,Ye=0,Is.max=Mn[e]/Oa[e],Cd.forEach((t,i)=>t.visible=i===e),document.querySelectorAll("nav button").forEach((t,i)=>t.classList.toggle("on",e===i)),Xd(Nl),Fs(!1)}Rd.forEach((e,t)=>{if(t!==2)return;let i=document.createElement("button");t===6&&(i.style.gridColumn="1/-1"),i.textContent=e,i.onclick=()=>Bs(t),document.querySelectorAll("nav")[t<3?0:1].append(i)});["front","topview","near"].forEach((e,t)=>Wi("#"+e).onclick=()=>Xd(t));Wi("#play").onclick=()=>Ye>=Mn[ft]?Bs(ft):Fs(!zs);Wi("#again").onclick=()=>Bs(ft);Wi("#slow").onclick=e=>e.target.classList.toggle("on",Ul=!Ul);Is.oninput=()=>{Fs(!0),Ye=+Is.value*Oa[ft],Vd(0)};new ResizeObserver(Wd).observe(_n);Bs(2);location.hash==="#bird"&&(Ye=32.8);location.hash==="#admire"&&(Ye=18.4);var Ad=performance.now();function jd(e){let t=Math.min(.06,(e-Ad)/1e3);Ad=e,zs?Ni.update()&&Xi.render(Ht,Ti):(Ye=Math.min(Mn[ft],Ye+t*(Ul?.43:1)*Oa[ft]),Vd(t),Ye>=Mn[ft]&&Fs(!0)),requestAnimationFrame(jd)}requestAnimationFrame(jd);
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
