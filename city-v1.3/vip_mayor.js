import { create2027Headband } from './vip_2027_headband.js?v=glow1';
import { countdownHeadwear } from './vip_countdown.js?v=cd2';
import { BAT_LOOP } from './vip_v6.js?v=v6d';
import * as THREE from 'three';
import { M, add } from './people.js';
import { wrapUp, preserveVipJoints, installVipActions } from './vip_common.js?v=pair25';
import { buildExpressions, expressionController, makeProudPose, makeStartleFace } from './vip_expressions.js';
import { activeFestival } from './festival.js?v=1ef';
import { mayorKnitMaterial, mayorTreePrint, mayorDenimMaterial, addMayorWinterLeg } from './vip_mayor_xmas.js?v=v6a';
import { MAYOR_DAILY_PALETTE, mayorDailyJupiterPrint, mayorDailyCotton, mayorCapTwill } from './vip_mayor_daily.js?v=v6a';

import { createMayorChristmasHeadwear } from './vip_mayor_headwear.js?v=3';

import { dailyHolidayHeadwear } from './vip_holiday_rotation.js';

import { createNewYearHeadband, createClassicOrbit, createJupiterLantern, newYearFabric, newYearLanternPrint } from './vip_mayor_new_year.js?v=nocollar6';

const daily=MAYOR_DAILY_PALETTE;

export function makeMayor({countdown=countdownHeadwear(),newYear=['cny','lantern'].includes(activeFestival()), christmas=countdown||activeFestival()==='xmas', christmasHat=dailyHolidayHeadwear('mayorHat',['santa','reindeer']),roundChin=false}={}){
const mSkin=M('#f6c9ab',{roughness:.82}), mShirt=newYear?newYearFabric('pique'):christmas?mayorKnitMaterial():mayorDailyCotton(),
  mTrim=M(newYear?'#773d48':christmas?'#39482f':daily.trim,{roughness:.55}), mDenim=mayorDenimMaterial(),
  mInk=M('#25212a',{roughness:.48}), mLip=M('#a8523f');

/* ---------- 做一個人：每個部位是一塊硬零件，關節只會轉 ---------- */
const person=new THREE.Group();
const body=new THREE.Group(); person.add(body);
const mSleeve=newYear?newYearFabric('sleeve'):christmas?mayorKnitMaterial(true):mayorDailyCotton(true);
const mTrouserLeg=mayorDenimMaterial(true);
const lathe=(pts,seg=36)=>new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),seg);
const shirtProfile=[[.29,.126],[.32,.136],[.45,.13],[.5,.106],[.525,.06]];
const shirtRadius=y=>{
  for(let i=1;i<shirtProfile.length;i++){
    const [top,radius]=shirtProfile[i];
    if(y<=top){
      const [bottom,baseRadius]=shirtProfile[i-1];
      return THREE.MathUtils.lerp(baseRadius,radius,(y-bottom)/(top-bottom));
    }
  }
  return shirtProfile.at(-1)[1];
};
const shirt=lathe([[0,.29],...shirtProfile.map(([y,r])=>[r,y]),[0,.525]]);
if(newYear||!christmas){
  const {position,uv}=shirt.attributes;
  for(let i=0;i<uv.count;i++)uv.setY(i,(position.getY(i)-.29)/.235);
}
add(body,shirt,mShirt,[0,0,0],[0,0,0],[1,1,.8]);
add(body,lathe([[0,.215],[.086,.216],[.113,.225],[.132,.25],[.136,.3],[0,.3]]),mDenim,[0,0,0],[0,0,0],[1,1,.8]);
if(christmas) add(body,lathe([[.125,.291],[.132,.294],[.134,.306],[.131,.313]]),mTrim,[0,0,0],[0,0,0],[1,1,.8]);
add(body,new THREE.CylinderGeometry(.043,.048,.06,16),mSkin,[0,.535,0]);
add(body,new THREE.TorusGeometry(.054,.009,8,28),mTrim,[0,.521,0],[Math.PI/2,0,0],[1,.85,1]);
// 將節慶或平日圖樣貼合原有短袖的前胸弧面。
{
  const tx=newYear?newYearLanternPrint():christmas?mayorTreePrint():mayorDailyJupiterPrint(); tx.anisotropy=4;
  const m=new THREE.MeshStandardMaterial({map:tx,transparent:true,roughness:.7,polygonOffset:true,polygonOffsetFactor:-4});
  // 用一小片貼著衣服的弧面當貼紙
  // 從正面投影貼在衣服上：每個點都貼著上衣表面，往上移也不會被肩膀切掉

  const N=24, WD=newYear?.101:christmas?.215:.17, HT=newYear?.092:christmas?.198:.17, CY=newYear?.406:christmas?.41:.418, pos=[], uv=[], idx=[];
  for(let j=0;j<=N;j++) for(let i=0;i<=N;i++){ const u=i/N, v=j/N, x=(u-.5)*WD+(newYear?.065:0), y=CY+(v-.5)*HT, r=shirtRadius(y)+.003; pos.push(x,y,Math.sqrt(Math.max(0,r*r-x*x))); uv.push(u,v); }
  for(let j=0;j<N;j++) for(let i=0;i<N;i++){ const p=j*(N+1)+i; idx.push(p,p+1,p+N+1, p+1,p+N+2,p+N+1); }
  const gg=new THREE.BufferGeometry(); gg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); gg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); gg.setIndex(idx); gg.computeVertexNormals();
  const mesh=new THREE.Mesh(gg,m); mesh.scale.set(1,1,.8); body.add(mesh); }
const fitDenimKnees=[];
function leg(x){
  const g=new THREE.Group();
  g.position.set(x,.26,0);
  body.add(g);
  fitDenimKnees.push(addMayorWinterLeg(g,mTrouserLeg,lathe));
  return g;
}
const legL=leg(.064), legR=leg(-.064);
// 牛仔褲前口袋的車線。
const seamMat=M('#a68053',{roughness:.95});
for(const sign of [-1,1]){ const pts=[[.105,.285,.070],[.091,.271,.083],[.075,.258,.091]].map(([x,y,z])=>new THREE.Vector3(sign*x,y,z)); add(body,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),12,.0022,6,false),seamMat); }
// 手臂：短袖＋手（手臂細一點，手有一點手掌的樣子）
function arm(x){ const g=new THREE.Group(); g.position.set(x,.482,0); body.add(g);
  add(g,new THREE.SphereGeometry(.047,14,10),mShirt);
  add(g,new THREE.CylinderGeometry(.047,.05,.08,16),mSleeve,[0,-.04,0]);
  add(g,new THREE.TorusGeometry(.05,.0075,8,24),mTrim,[0,-.078,0],[Math.PI/2,0,0]);   // 袖口白邊
  if(newYear){
    add(g,new THREE.CylinderGeometry(.047,.046,.024,20),newYearFabric('linen'),[0,-.092,0]);
    add(g,new THREE.TorusGeometry(.046,.0032,6,20),newYearFabric('linen'),[0,-.103,0],[Math.PI/2,0,0]);
    add(g,new THREE.TorusGeometry(.0505,.0017,5,24),M('#eeb55e'),[0,-.067,0],[Math.PI/2,0,0]);
  }
  add(g,new THREE.CapsuleGeometry(.03,.13,4,12),mSkin,[0,-.115,0]);
  add(g,new THREE.SphereGeometry(1,14,10),mSkin,[0,-.222,.004],[0,0,0],[.034,.046,.04]);
  add(g,new THREE.SphereGeometry(1,10,8),mSkin,[x>0?.02:-.02,-.205,.022],[0,0,0],[.011,.026,.012]); return g; }
const armL=arm(.138), armR=arm(-.138);

// 頭
const head=new THREE.Group(); head.position.set(0,.76,0); body.add(head);
const face=new THREE.Group(); head.add(face); face.scale.set(1.05,.97,1);
if(roundChin){ face.scale.set(1.0,.98,1); face.position.y=.026; }   // 12-22 測試：臉不要那麼扁寬，並露出一點脖子
const HR=.23;
const smoothHead=x=>{x=THREE.MathUtils.clamp(x,0,1);return x*x*(3-2*x);};
const shapeHeadPoint=v=>{ const ny=THREE.MathUtils.clamp(v.y/HR,-1,1);
  // 12-22 圓潤臉型（測試中，roundChin:true 才用）：臉稍長、臉頰飽滿、嘴和下巴往前有厚度；整條是連續的圓弧，不方不尖。眼睛高度以上不動。
  if(roundChin){ const flow=x=>{ x=THREE.MathUtils.clamp(x,0,1); return x*x*x*(x*(6*x-15)+10); };
    const front=Math.max(0,v.z/HR), jaw=flow((-ny-.08)/.60);
    v.x*=1+.085*flow((-ny+.35)/1.05); v.y*=1+.045*flow((-ny-.10)/.90);
    v.z*=1+.02*flow((-ny-.10)/.90); v.z+=HR*.105*jaw*front*(2-front); return v; }
  const lower=smoothHead((-ny-.02)/.52), chin=smoothHead((-ny-.60)/.30), cheek=lower*(1-chin); v.x*=1+.10*cheek+.12*chin; v.z*=1+.04*cheek+.05*chin; return v; };
const headGeo=new THREE.SphereGeometry(HR,48,32), hp=headGeo.attributes.position;
for(let i=0;i<hp.count;i++){ const v=shapeHeadPoint(new THREE.Vector3(hp.getX(i),hp.getY(i),hp.getZ(i))); hp.setXYZ(i,v.x,v.y,v.z); }
hp.needsUpdate=true; headGeo.computeVertexNormals(); add(face,headGeo,mSkin);
const P=(yaw,pitch,rad=HR)=>shapeHeadPoint(new THREE.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(rad));
function onHead(obj,yaw,pitch,rad=HR){ const p=P(yaw,pitch,rad); obj.position.copy(p); obj.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),p.clone().normalize()); face.add(obj); return obj; }
const wrap=(m,rz=0)=>{ const g=new THREE.Group(), i=new THREE.Group(); i.add(m); i.rotation.z=rz; g.add(i); return g; };
const eyes=[], eyeVariants=[],normalBrows=[];
const eyeInk=new THREE.MeshBasicMaterial({color:'#302923'}), eyeWhite=new THREE.MeshBasicMaterial({color:'#fff9ec'}), eyeShine=new THREE.MeshBasicMaterial({color:'#ffffff'});
// Curved patches projected onto the actual spherical face, rather than protruding eyeballs.
function eyePatch(parent,yaw,pitch,rx,ry,dx,dy,mat,depth,shape='oval'){
 const n=P(yaw,pitch,1), q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),n);
 const center=n.clone().multiplyScalar(HR), pos=[], idx=[], rings=4, seg=28;
 for(let j=0;j<=rings;j++)for(let i=0;i<=seg;i++){
  const a=i/seg*Math.PI*2,r=j/rings, c=Math.cos(a),t=Math.sin(a);
  const x=dx+rx*r*c*(shape==='round'?(.92+.12*t):1), y=dy+ry*r*(shape==='arch'?Math.max(t,-.48):t);
  const v=new THREE.Vector3(x,y,0).applyQuaternion(q).add(center).normalize().multiplyScalar(HR+depth);
  pos.push(v.x,v.y,v.z);
 }
 for(let j=0;j<rings;j++)for(let i=0;i<seg;i++){const a=j*(seg+1)+i,b=a+seg+1;idx.push(a,b,a+1,a+1,b,b+1);}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
 const mesh=new THREE.Mesh(geo,mat);mesh.material.side=THREE.DoubleSide;parent.add(mesh);
}
for(const s of [-1,1]){
 const yaw=s*.33,pitch=-.03;
 /* 家長 11-26：市長的眼睛用「F 圓眼微調」 */
 const g=new THREE.Group();face.add(g);
 const patch=(rx,ry,dx,dy,mat,d,shape)=>eyePatch(g,yaw,pitch,rx,ry,dx,dy,mat,d,shape);
 {const outer=new THREE.MeshBasicMaterial({color:'#49342e'}),iris=new THREE.MeshBasicMaterial({color:'#765342'}),inner=new THREE.MeshBasicMaterial({color:'#513b32'}),pupil=new THREE.MeshBasicMaterial({color:'#302629'});patch(.027,.033,0,0,outer,.0015,'round');patch(.0235,.029,0,0,iris,.0023,'round');patch(.019,.024,0,.001,inner,.0031,'round');patch(.014,.019,0,.002,pupil,.0039,'round');patch(.007,.009,-.009,.011,eyeShine,.0047);patch(.0025,.003,.010,-.014,new THREE.MeshBasicMaterial({color:'#b08a6e'}),.0047);}
 const lid=new THREE.Group();face.add(lid);eyePatch(lid,yaw,pitch,.024,.003,0,0,eyeInk,.002);
 // 沿臉部球面移動瞳孔與反光，保持眼框和眼皮的位置。
 const gaze=g.children.slice(2,6);
 eyeVariants.push({eye:g,lid,gaze});
  // 眉毛：細細彎彎的，往外微微下垂，看起來親切
  const b=new THREE.Mesh(new THREE.TorusGeometry(.06,.0085,12,32,Math.PI*.36),M('#51403a',{roughness:.85})); b.rotation.z=Math.PI/2-Math.PI*.18; b.position.y=-.06; b.scale.z=.6; normalBrows.push(onHead(wrap(b,s*.1),s*.33,.19,HR*.995));
  const blushCanvas=document.createElement('canvas');blushCanvas.width=blushCanvas.height=128;const ctx=blushCanvas.getContext('2d');const gradient=ctx.createRadialGradient(64,64,4,64,64,62);gradient.addColorStop(0,'rgba(231,122,105,0.36)');gradient.addColorStop(.5,'rgba(231,122,105,0.23)');gradient.addColorStop(1,'rgba(231,122,105,0)');ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);const tex=new THREE.CanvasTexture(blushCanvas);tex.colorSpace=THREE.SRGBColorSpace;const k=new THREE.Mesh(new THREE.PlaneGeometry(.087,.052),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));onHead(k,s*.58,-.22,HR*1.002);
  // 耳朵：貼在頭的兩側，立體的耳殼＋裡面的凹
  const ear=new THREE.Group(); ear.position.set(s*HR*1.0,-.035,-.004); ear.rotation.y=s*.28; face.add(ear);
  add(ear,new THREE.SphereGeometry(1,16,12),mSkin,[s*.004,0,0],[0,0,0],[.016,.05,.04]);
  add(ear,new THREE.SphereGeometry(1,12,10),M('#e6b196'),[s*.013,.002,.002],[0,0,0],[.005,.028,.02]);
}
{const shape=new THREE.Shape();shape.moveTo(-.016,-.018);shape.quadraticCurveTo(-.019,-.018,-.017,-.013);shape.lineTo(-.003,.023);shape.quadraticCurveTo(0,.028,.003,.023);shape.lineTo(.017,-.013);shape.quadraticCurveTo(.019,-.018,.014,-.018);shape.closePath();const geo=new THREE.ExtrudeGeometry(shape,{depth:.007,bevelEnabled:true,bevelThickness:.003,bevelSize:.003,bevelSegments:3,steps:1,curveSegments:12});const nose=new THREE.Mesh(geo,M('#dc925e'));onHead(nose,0,-.15,HR*.997);}
const originalMouth=(()=>{const arc=Math.PI*.6;
  if(roundChin){   // 新臉型：同一條微笑弧線，順著臉的弧度貼上去（原本是平的，會陷進臉裡）
    const c=new THREE.Vector3(0,Math.sin(-.27),Math.cos(.27)).multiplyScalar(HR), q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),c.clone().normalize());
    const pts=Array.from({length:17},(_,i)=>{ const u=(i/16-.5)*arc, d=new THREE.Vector3(.046*Math.sin(u),-.046*Math.cos(u),0).applyQuaternion(q).add(c).normalize(); return P(Math.atan2(d.x,d.z),Math.asin(d.y),HR*1.001); });
    const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),32,.0055,8,false),mLip), g=wrap(m,0); face.add(g); return g; }
  const m=new THREE.Mesh(new THREE.TorusGeometry(.046,.0055,8,24,arc),mLip);m.rotation.z=Math.PI+(Math.PI-arc)/2;return onHead(wrap(m,0),0,-.27,HR*.994);})();
const {mouths,smileEyes,calmEyes}=buildExpressions({originalMouth,P,HR,face,mInk,mouthPitch:-0.27,lashes:false});

// Smooth continuous sculpted hair shell, including fringe and sideburns.
const HRH=HR*1.05;
const sstep=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
function hairBase(yaw){
 const f=Math.abs(yaw),pts=[[0,.285],[.65,.29],[1.05,.25],[1.28,.10],[1.52,.23],[1.76,.20],[2.0,-.03],[2.35,-.36],[2.75,-.50],[Math.PI,-.55]];
 for(let i=1;i<pts.length;i++)if(f<=pts[i][0]){const [a,p]=pts[i-1],[b,q]=pts[i];return p+(q-p)*sstep(a,b,f);}return -.55;
}
function hairline(yaw){const f=Math.abs(yaw),fade=1-sstep(.8,1.28,f);return hairBase(yaw)+fade*(.035*Math.cos(3.4*yaw-.7)+.024*Math.sin(7*yaw-.5));}
function ridge(yaw,pitch){const t=(pitch-hairline(yaw))/(Math.PI/2-hairline(yaw)),fade=Math.sin(Math.PI*Math.max(0,Math.min(1,t)));return fade*(.009*Math.cos(5*yaw+2.2*t)+.005*Math.cos(9*yaw+3*t));}
{const NY=96,NP=28,pos=[],idx=[];
 for(let i=0;i<=NY;i++){const yaw=-Math.PI+2*Math.PI*i/NY,hl=hairline(yaw);
 for(let j=0;j<=NP;j++){const t=j/NP,pitch=hl+(Math.PI/2-hl)*t;const back=sstep(.9,2.4,Math.abs(yaw));const fade=Math.sin(Math.PI*t);const rad=HR*(1+.014+.067*sstep(0,.13,t)+ridge(yaw,pitch)+fade*(back*.055+.014*Math.cos(12*(yaw+.45*t))));const p=P(yaw,pitch,rad);pos.push(p.x,p.y,p.z);}}
 for(let i=0;i<NY;i++)for(let j=0;j<NP;j++){const a=i*(NP+1)+j,b=a+NP+1;idx.push(a,b,a+1,b,b+1,a+1);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
 const colors=[];for(let i=0;i<=NY;i++){const y=-Math.PI+2*Math.PI*i/NY;for(let j=0;j<=NP;j++){const t=j/NP,f=.25+.65*Math.sin(Math.PI*t)*(.5+.5*Math.cos(9*(y+.45*t)));const c=new THREE.Color('#24232a').lerp(new THREE.Color('#393740'),f);colors.push(c.r,c.g,c.b);}}g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,side:THREE.DoubleSide}));m.castShadow=true;m.userData.noMerge=1;face.add(m);}   /* 頭髮有深淺（頂點顏色），不能合併，不然會變白色 */
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
const FRINGE=[];
// Two tapered, curved hair locks: broad roots buried in the existing shell, rounded tips.
function crownLock(start,mid,end,w,depth){
 const curve=new THREE.QuadraticBezierCurve3(new THREE.Vector3(...start),new THREE.Vector3(...mid),new THREE.Vector3(...end));
 const pos=[],idx=[],N=32,K=24;
 for(let i=0;i<=N;i++){const t=i/N,p=curve.getPoint(t),v=curve.getTangent(t).normalize(),side=new THREE.Vector3(0,0,1).cross(v).normalize(),normal=v.clone().cross(side).normalize();const taper=Math.pow(1-t,.85)*(.85+.35*Math.sin(Math.PI*t));
 for(let j=0;j<=K;j++){const a=j/K*Math.PI*2,q=p.clone().addScaledVector(side,Math.cos(a)*w*taper).addScaledVector(normal,Math.sin(a)*depth*taper);pos.push(q.x,q.y,q.z);}}
 for(let i=0;i<N;i++)for(let j=0;j<K;j++){const a=i*(K+1)+j,b=a+K+1;idx.push(a,a+1,b,b,a+1,b+1);}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
 const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:'#24232a',roughness:.85,side:THREE.DoubleSide}));m.castShadow=true;face.add(m);FRINGE.push(m);
}
crownLock([-.075,.205,.025],[-.085,.251,.016],[-.127,.272,.005],.040,.030);
crownLock([-.012,.224,.005],[-.024,.270,-.002],[-.065,.294,-.015],.038,.027);

/* ---------- 腳下的小星光（家長 11-19：金色光圈、擴散光環拿掉，只留 8 顆慢慢飄上來的小星光）＋繞著市長轉的小木星 ---------- */
function canvasTex(size,draw){ const c=document.createElement('canvas'); c.width=c.height=size; draw(c.getContext('2d'),size); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t; }
const radial=(stops)=>canvasTex(256,(g,n)=>{ const gr=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2); for(const [o,c] of stops) gr.addColorStop(o,c); g.fillStyle=gr; g.fillRect(0,0,n,n); });
const glow=new THREE.Group(); glow.position.y=.004; person.add(glow);
const glowMat=(map)=>new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:false});
const disc=new THREE.Mesh(new THREE.CircleGeometry(.5,56),glowMat(radial([[0,'rgba(255,226,120,.95)'],[.4,'rgba(255,200,70,.6)'],[.75,'rgba(255,176,46,.22)'],[1,'rgba(255,170,40,0)']])));
disc.rotation.x=-Math.PI/2;   // 不再加進場景
const ringTex=radial([[0,'rgba(255,200,70,0)'],[.7,'rgba(255,200,70,0)'],[.86,'rgba(255,232,140,.95)'],[.94,'rgba(255,196,64,.5)'],[1,'rgba(255,190,50,0)']]);
const rings=[0,1].map(i=>{ const m=new THREE.Mesh(new THREE.CircleGeometry(.5,56),glowMat(ringTex.clone())); m.material.map.needsUpdate=true; m.rotation.x=-Math.PI/2; m.position.y=.002; return m; });   // 不再加進場景
const star=canvasTex(64,(g,n)=>{ const gr=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2); gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(.25,'rgba(255,236,150,.9)'); gr.addColorStop(1,'rgba(255,200,60,0)'); g.fillStyle=gr; g.fillRect(0,0,n,n);
  g.fillStyle='rgba(255,246,200,.95)'; for(const [w,h] of [[3,60],[60,3]]){ g.beginPath(); g.ellipse(n/2,n/2,w/2,h/2,0,0,7); g.fill(); } });
const sparks=[]; for(let i=0;i<8;i++){ const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:star,transparent:true,depthWrite:false,toneMapped:false})); sp.userData={a:rnd()*6.283,r:.24+rnd()*.26,ph:rnd(),sp:.28+rnd()*.25,sz:.035+rnd()*.035}; glow.add(sp); sparks.push(sp); }
/* 小木星：大約市長頭的一半大，橘白條紋＋大紅斑；在肩膀到頭的高度繞圈（約 3 秒一圈），一邊自轉、一邊輕輕上下浮，後面拖一小段金色亮點；揮手時轉快 */
const jup=new THREE.Group(); person.add(jup);
{ const cv=document.createElement('canvas'); cv.width=512; cv.height=256; const g=cv.getContext('2d');
  g.fillStyle='#ecc28a'; g.fillRect(0,0,512,256);
  const B=[[0,22,'#b8743d'],[22,18,'#f6e3bd'],[40,26,'#d08a4c'],[66,16,'#faecd0'],[82,26,'#c27a45'],[108,22,'#f6e0b6'],[130,26,'#d9935a'],[156,16,'#faecd0'],[172,26,'#bf7c47'],[198,20,'#f4dcae'],[218,38,'#b5703a']];
  for(const [y,h,c] of B){ g.fillStyle=c; g.beginPath(); g.moveTo(0,y); for(let x=0;x<=512;x+=32) g.lineTo(x,y+Math.sin(x/40+y)*2.5); g.lineTo(512,y+h); for(let x=512;x>=0;x-=32) g.lineTo(x,y+h+Math.sin(x/37+y)*2.5); g.closePath(); g.fill(); }
  g.fillStyle='#c9503a'; g.beginPath(); g.ellipse(330,150,40,17,0,0,7); g.fill(); g.strokeStyle='#f6e3bd'; g.lineWidth=5; g.stroke();
  const tx=new THREE.CanvasTexture(cv); tx.colorSpace=THREE.SRGBColorSpace; tx.anisotropy=4;
  const ball=new THREE.Mesh(new THREE.SphereGeometry(.068,32,20),new THREE.MeshStandardMaterial({map:tx,roughness:.55,emissive:'#5a3410',emissiveIntensity:.25}));
  ball.rotation.z=.05; ball.castShadow=true; jup.add(ball); jup.userData.ball=ball; }
const classicOrbit=createClassicOrbit(person,jup);
const lantern=newYear?createJupiterLantern():null;
if(lantern) jup.userData.ball.add(lantern);
if(newYear) glow.visible=false;
function setJupiterStyle(style){
  if(lantern)lantern.visible=style==='lantern';
}
let jupA=0, jupBoost=0, dogSpace=0;
const JR=.44, JY=.39;
const jupAt=(a,t)=>[Math.cos(a)*JR, JY+Math.sin(t*1.8)*.025+Math.sin(a*2)*.02, Math.sin(a)*(JR-.15*dogSpace)-.20*dogSpace];
function jupTick(dt,t,waving){
  jupBoost=waving?Math.min(1,jupBoost+dt*2):Math.max(0,jupBoost-dt);
  jupA+=dt*(2.1+jupBoost*4.2);
  jup.position.set(...jupAt(jupA,t));
  jup.userData.ball.rotation.y+=dt*2.2;
  classicOrbit.tick(jupA,t,jupAt);
}
function glowTick(t){
  disc.scale.setScalar(.9+.07*Math.sin(t*2.4)); disc.material.opacity=.85+.15*Math.sin(t*2.4);
  rings.forEach((m,i)=>{ const k=((t*.45+i*.5)%1); m.scale.setScalar(.45+k*.95); m.material.opacity=Math.sin(Math.PI*Math.min(1,k*1.05))*.9; });
  for(const sp of sparks){ const d=sp.userData, k=(t*d.sp+d.ph)%1, a=d.a+t*.5;
    sp.position.set(Math.cos(a)*d.r,.03+k*.62,Math.sin(a)*d.r); const f=Math.sin(Math.PI*k); sp.scale.setScalar(d.sz*(.4+f)*(1+.25*Math.sin(t*9+d.ph*20))); sp.material.opacity=f; }
}



// 戴帽子時：帽簷下面露出一排短短的瀏海
const CAPFRINGE=[]; // Continuous hair shell already supplies the fringe under the cap.

/* ---------- 棒球帽：貼著頭的六片帽身、往前伸又微微彎的帽簷、頭頂扣子、透氣孔、後面的調整帶、正面小木星 ---------- */
const cap=new THREE.Group(); face.add(cap); cap.position.set(0,.022,-.008); cap.rotation.x=-.17;
{ const mC=mayorCapTwill('#B7A273'), mD=M('#927A50',{roughness:.8}), mU=M('#D6C294',{roughness:.82});
  const visor=[mayorCapTwill('#927A50'),mayorCapTwill('#D6C294')];
  const CR=HR*1.1, TH=1.27, ey=CR*Math.cos(TH), er=CR*Math.sin(TH);
  const crown=new THREE.SphereGeometry(CR,64,24,0,Math.PI*2,0,TH);
  { const p=crown.attributes.position; for(let i=0;i<p.count;i++){ const z=p.getZ(i), y=p.getY(i); if(z>0) p.setZ(i,z*(1+.05*Math.max(0,y/CR))); } crown.computeVertexNormals(); }   // 前面稍微挺一點
  { const p=crown.attributes.position, id=crown.index.array, keep=[], p0=Math.PI/2-TH;
    const cut=i=>{ const x=p.getX(i), y=p.getY(i), z=p.getZ(i), yaw=Math.abs(Math.atan2(x,z)), pitch=Math.asin(Math.max(-1,Math.min(1,y/CR))), h=(pitch-p0)/.36; return h<1 && (Math.PI-yaw)<.44*Math.sqrt(Math.max(0,1-h*h)); };
    for(let i=0;i<id.length;i+=3){ if(cut(id[i])&&cut(id[i+1])&&cut(id[i+2])) continue; keep.push(id[i],id[i+1],id[i+2]); } crown.setIndex(keep); }   // 後面的半圓開口
  const cm=new THREE.Mesh(crown,mC); cm.castShadow=true; cap.add(cm);
  const PC=(yaw,pitch,r=CR)=>{ const v=P(yaw,pitch,r); if(v.z>0) v.z*=1+.05*Math.max(0,v.y/CR); return v; };
  for(let i=0;i<6;i++){ const yaw=Math.PI/6+i*Math.PI/3, pts=[]; for(let k=0;k<=14;k++) pts.push(PC(yaw,Math.PI/2-TH+(TH-.05)*k/14,CR*1.004));   // 接縫（正中間沒有，留給圖案）
    add(cap,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),24,.0026,5,false),mD); }
  for(let i=0;i<6;i++) onHeadIn(cap,new THREE.Mesh(new THREE.CircleGeometry(.008,14),mU),i*Math.PI/3,1.0,CR*1.006,PC);   // 透氣孔
  add(cap,new THREE.SphereGeometry(1,16,10),mC,[0,CR,0],[0,0,0],[.022,.012,.022]);                                       // 頭頂扣子
  // 帽簷：內緣貼著帽子的邊，外緣是橢圓，往前伸、往下傾、兩邊往下彎
  { const a=.235, bz=.41, sh=new THREE.Shape(), N=40;
    const z0=Math.sqrt(Math.max(0,(er*er-a*a)/(1-a*a/(bz*bz)))), x0=Math.sqrt(Math.max(0,er*er-z0*z0)), t0=Math.asin(Math.min(1,z0/bz));
    for(let k=0;k<=N;k++){ const t=t0+(Math.PI-2*t0)*k/N; const x=a*Math.cos(t), z=bz*Math.sin(t); k?sh.lineTo(x,z):sh.moveTo(x,z); }
    const u0=Math.atan2(z0,-x0), u1=Math.atan2(z0,x0); for(let k=1;k<N;k++){ const u=u0+(u1-u0)*k/N; sh.lineTo(er*.985*Math.cos(u),er*.985*Math.sin(u)); }
    sh.closePath();
    const g=new THREE.ExtrudeGeometry(sh,{depth:.012,bevelEnabled:true,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:8,steps:1}); g.rotateX(Math.PI/2);
    const p=g.attributes.position, uv=g.attributes.uv;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i), z=p.getZ(i), d=Math.max(0,Math.hypot(x,z)-er*.97);
      p.setY(i,p.getY(i)-.2*d-1.2*x*x*Math.min(1,d/.1));
      uv.setXY(i,x*.68+.5,z*1.02);
    }
    g.computeVertexNormals(); const br=new THREE.Mesh(g,visor); br.position.y=ey+.004; br.castShadow=true; cap.add(br); }
  // 後面的調整帶：橫過開口的下緣
  { const pts=[]; for(let k=0;k<=10;k++) pts.push(PC(Math.PI-.42+.84*k/10,Math.PI/2-TH+.045,CR*1.0)); add(cap,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),20,.011,6,false),mD); }
  // 正面的白色 W
  const lg=canvasTex(128,(g,n)=>{ g.clearRect(0,0,n,n); g.fillStyle='#ffffff'; g.font='900 96px Arial Black, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('W',n/2,n/2+5); });
  onHeadIn(cap,new THREE.Mesh(new THREE.PlaneGeometry(.095,.095),new THREE.MeshStandardMaterial({map:lg,transparent:true,roughness:.7,polygonOffset:true,polygonOffsetFactor:-2})),0,.6,CR*1.012,PC);
   }
function onHeadIn(parent,obj,yaw,pitch,rad,fn){ const p=fn(yaw,pitch,rad), n=p.clone().normalize(); obj.position.copy(p); obj.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),n); parent.add(obj); return obj; }

/* ---------- 墨鏡：方圓形鏡片（上寬下窄）、粗黑框、鼻樑、鏡片上的反光、鏡腳收到耳朵前面 ---------- */
const shades=new THREE.Group(); face.add(shades);
{ const mF=M('#14151b',{roughness:.35}), mL=new THREE.MeshStandardMaterial({color:'#1b2233',roughness:.06,metalness:.55});
  function lensShape(w,h,r){ const s=new THREE.Shape(), tw=w/2, bw=w/2*.82; s.moveTo(-tw+r,h/2); s.lineTo(tw-r,h/2); s.quadraticCurveTo(tw,h/2,tw,h/2-r);
    s.lineTo(bw,-h/2+r*1.4); s.quadraticCurveTo(bw*.9,-h/2,bw-r*1.6,-h/2); s.lineTo(-bw+r*1.6,-h/2); s.quadraticCurveTo(-bw*.9,-h/2,-bw,-h/2+r*1.4); s.lineTo(-tw,h/2-r); s.quadraticCurveTo(-tw,h/2,-tw+r,h/2); return s; }
  const W=.112, H=.074;
  for(const s of [-1,1]){
    const piv=new THREE.Group(); piv.rotation.order='YXZ'; piv.rotation.set(.04,s*.34,0); shades.add(piv);
    const fr=new THREE.Mesh(new THREE.ExtrudeGeometry(lensShape(W+.018,H+.016,.018),{depth:.008,bevelEnabled:true,bevelThickness:.003,bevelSize:.003,bevelSegments:2}),mF); fr.position.z=HR*1.035; fr.castShadow=true; piv.add(fr);
    const ln=new THREE.Mesh(new THREE.ExtrudeGeometry(lensShape(W,H,.014),{depth:.004,bevelEnabled:true,bevelThickness:.002,bevelSize:.002,bevelSegments:2}),mL); ln.position.z=HR*1.035+.008; piv.add(ln);
    const hl=new THREE.Mesh(new THREE.PlaneGeometry(.014,.07),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.45})); hl.rotation.z=-.6; hl.position.set(-.018,.006,HR*1.035+.0145); piv.add(hl);
    const hl2=hl.clone(); hl2.scale.set(.45,.6,1); hl2.position.x=.004; piv.add(hl2);
    // 鏡腳：從鏡框外側往後，收進頭髮、停在耳朵前面
    const arm=new THREE.CatmullRomCurve3([P(s*.59,.07,HR*1.04),P(s*.9,.09,HR*1.03),P(s*1.2,.09,HR*1.012),P(s*1.42,.07,HR*.99)]);
    add(shades,new THREE.TubeGeometry(arm,20,.0075,8,false),mF); }
  const bridge=new THREE.CatmullRomCurve3([P(-.105,.05,HR*1.045),P(0,.075,HR*1.05),P(.105,.05,HR*1.045)]);
  add(shades,new THREE.TubeGeometry(bridge,12,.0075,8,false),mF); }

  const headwear=countdown?create2027Headband():newYear?createNewYearHeadband():christmas?createMayorChristmasHeadwear(christmasHat):cap;
  cap.visible=!countdown&&!newYear&&!christmas;
  if(countdown||newYear||christmas) face.add(headwear);
  for(const mesh of FRINGE) mesh.visible=false;
  shades.visible=false;
  // 原版嘴巴的旋轉中心高於笑弧，取實際頂點在臉部座標的高度中心。
  const smileMesh=originalMouth.children[0].children[0];
  smileMesh.updateWorldMatrix(true,false);
  const toFace=face.matrixWorld.clone().invert().multiply(smileMesh.matrixWorld);
  const smileBox=new THREE.Box3(), vertex=new THREE.Vector3();
  const positions=smileMesh.geometry.attributes.position;
  for(let i=0;i<positions.count;i++)smileBox.expandByPoint(vertex.fromBufferAttribute(positions,i).applyMatrix4(toFace));
  const lipPitch=Math.asin(smileBox.getCenter(vertex).y/(HR*1.005));
  const lipPoints=Array.from({length:9},(_,i)=>P((i-4)*.031,lipPitch,HR*1.005));
  const pressed=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lipPoints),12,.0038,8,false),new THREE.MeshBasicMaterial({color:0x56362c}));
  pressed.name='Mayor baseball lips'; pressed.visible=false; face.add(pressed);
  const live=[pressed,...new Set(Object.values(mouths)),...smileEyes,...calmEyes,...normalBrows,...eyeVariants.flatMap(v=>[v.eye,v.lid])];
  for(const o of live){ o.userData.keep=1; o.traverse(x=>{ x.userData.noMerge=1; x.userData.keep=1; }); }
  let expr='原版'; const setExpr=e=>{ expr=e; for(const m of calmEyes) m.visible=e==='閉眼'; for(const m of new Set(Object.values(mouths))) m.visible=m===mouths[e]; for(const m of smileEyes) m.visible=e==='微笑'||e==='開心大笑'; };
  const expressions=expressionController(setExpr);
  const proudPose=makeProudPose(face,eyeVariants.map(v=>v.eye),normalBrows); let proudWeight=0;
  let T=0, blinkT=2;
  preserveVipJoints([armL,armR],[legL,legR]);
  const OUT=wrapUp(person,{mayor:true},1.0);
  const startleFace=makeStartleFace({face,eyes:eyeVariants.map(v=>v.eye),brows:normalBrows,mouths,hide:()=>[...smileEyes,...calmEyes,...eyeVariants.map(v=>v.lid)],show:()=>[...eyeVariants.map(v=>v.eye),...normalBrows],restore:()=>setExpr(expr)});
  OUT.react=expressions.react; OUT.startleFace=startleFace;
  OUT.setJupiterStyle=setJupiterStyle;
  OUT.jupiter={jup,orbit:classicOrbit,at:jupAt,angle:()=>jupA,time:()=>T};   // 12-18 木星旅行（vip_pair.js）要用：原本的木星、光尾、軌道位置（只讀，不改原本的繞圈）
  setJupiterStyle(newYear?'lantern':'classic');
  OUT.anim=(dt,st)=>{ T+=dt; startleFace(0); glowTick(T); const walk=st.walk, wave=st.wave, sw=walk?Math.sin(st.ph)*(st.stride??1):0; dogSpace=THREE.MathUtils.damp(dogSpace,st.dogPlay?1:0,10,dt); jupTick(dt,T,wave);
    headwear.userData.animate?.(T,walk);
    legL.rotation.x=sw*.5; legR.rotation.x=-sw*.5;
    body.position.y=walk?(1-Math.cos(st.ph*2))*.007:Math.sin(T*2)*.003; body.rotation.z=walk?Math.sin(st.ph)*.022:Math.sin(T*1.2)*.004;
    armL.rotation.x=-sw*.5; armL.rotation.z=.18;
    armR.rotation.x=wave?-.5:sw*.5; armR.rotation.z=wave?-2.2+Math.sin(T*9)*.3:-.18;
    head.rotation.z=wave?Math.sin(T*4.5)*.05:walk?-Math.sin(st.ph)*.012:Math.sin(T*.8)*.009; head.rotation.y=walk||wave?0:Math.sin(T*.6)*.12;
    blinkT-=dt; const closed=blinkT<0; if(blinkT<-.12) blinkT=2.5+Math.random()*2.5;
    proudWeight=st.proudWeight??THREE.MathUtils.damp(proudWeight,expr==='proudSmile'?1:0,12,dt);
    const happy=expr==='微笑'||expr==='開心大笑'||expr==='閉眼'; for(const {eye,lid,gaze} of eyeVariants){
      const down=Math.max(st.planetGaze||0,proudWeight);
      for(let j=0;j<gaze.length;j++)gaze[j].rotation.x=down*(j===0?.004:.008)/HR;
      eye.visible=!happy&&!closed; lid.visible=!happy&&closed; } proudPose(proudWeight,closed||happy); };
  installVipActions(OUT,{body,head,arms:[armL,armR],legs:[legL,legR],skin:mSkin,
    avery:false,expressions,face,headwear,radius:HR});
  const animate=OUT.anim;
  const browRest=normalBrows.map(b=>b.quaternion.clone());
  function baseballFace(){
    const act=OUT.v6Active();
    if(act!=='pretendPitch'&&act!=='batSwing')return;
    const {el}=OUT.v6State(), pitch=act==='pretendPitch';
    const t=pitch||el<9.32?el:el-BAT_LOOP;
    const focus=sstep(.25,.85,t)-(pitch?sstep(11.65,12.5,t):sstep(8.4,9.24,t)*(el>9.32?1:0));
    if(focus<.001)return;
    const effort=pitch?sstep(5.4,9.55,t)-sstep(10.35,11.8,t):sstep(4.9,5.77,t)-sstep(6.45,7.7,t);
    const blink=eyeVariants[0].lid.visible;
    proudPose(effort,blink);
    normalBrows.forEach((b,i)=>{
      b.quaternion.copy(browRest[i]);
      b.rotateZ((i?1:-1)*(.15*focus+.21*effort));
    });
    if(focus<.5)return;
    pressed.visible=true;
    for(const m of smileEyes)m.visible=false;
    for(const m of calmEyes)m.visible=false;
    for(const m of Object.values(mouths))m.visible=false;
    for(const {eye} of eyeVariants)eye.visible=!blink;
  }
  OUT.anim=(dt,state)=>{
    if(pressed.visible){ pressed.visible=false; setExpr(expr); }
    animate(dt,state);
    baseballFace();
    for(const fit of fitDenimKnees) fit();
  };
  return OUT; }
