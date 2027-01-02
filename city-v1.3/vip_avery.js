import { create2027Headband } from './vip_2027_headband.js?v=glow1';
import { countdownHeadwear } from './vip_countdown.js?v=cd2';
import * as THREE from 'three';
import { M, add } from './people.js';
import { VSCALE, wrapUp, pickA, preserveVipJoints, installVipActions } from './vip_common.js?v=pair25';
import { buildExpressions, expressionController, makeProudPose, makeFocusBrows, makeStartleFace , CALM, SQUEEZE} from './vip_expressions.js';
import { activeFestival } from './festival.js?v=1ef';
import { createMayorChristmasHeadwear } from './vip_mayor_headwear.js?v=3';
import { createAveryGingerbreadBow } from './vip_avery_headwear.js?v=redBow1';
import { averyChristmasClothes } from './vip_avery_xmas.js';
import { addAveryDailyDress, addAveryDailySleeve, addAveryDailyShoes, createAveryRabbitBand } from './vip_avery_daily.js?v=v6a';

import { createNewYearHeadband, createJupiterLantern } from './vip_mayor_new_year.js?v=clipClean4';
import { averyNewYearClothes } from './vip_avery_new_year.js?v=matchedRed3';
import { dailyHolidayHeadwear } from './vip_holiday_rotation.js';

export function makeAvery({countdown=countdownHeadwear(),newYear=['cny','lantern'].includes(activeFestival()),newYearHeadwear=dailyHolidayHeadwear('averyNewYearHeadwear',['clip','band']),christmas:festive=countdown||activeFestival()==='xmas',christmasHeadwear=dailyHolidayHeadwear('averyHeadwear',['bow','reindeer'])}={}){
const christmas=newYear?averyNewYearClothes():festive?averyChristmasClothes():null;
const mSkin=M('#f2c4a2',{roughness:.6})   /* 家長 11-27 12:54：原本 #ffdcc6 太白，改成居民清單的膚色 */, mHair=M('#503b32',{roughness:.78,side:THREE.DoubleSide}),
  mInk=M('#22202a',{roughness:.3}), mLip=M('#c0604f'),
  mFur=M('#fdeef2',{roughness:1}), mPink=M('#f58fa6',{roughness:.9});

/* ---------- 做一個人：每個部位是一塊硬零件，關節只會轉 ---------- */
const person=new THREE.Group();
const body=new THREE.Group(); person.add(body);
const lathe=(pts,seg=36)=>new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),seg);
// 洋裝（A 字裙，一整塊硬的，腿在裡面擺）
const dress=christmas?.torso(body,lathe)??addAveryDailyDress(body,lathe);
// Lower only the skirt hem in the crouch, keeping the fitted bodice in place.
const skirtPositions=dress.geometry.attributes.position;
const loweredHem=skirtPositions.clone();
for(let i=0;i<skirtPositions.count;i++){
  const y=skirtPositions.getY(i);
  const t=THREE.MathUtils.clamp((.40-y)/.13,0,1);
  const coverage=t*t*(3-2*t);
  loweredHem.setXYZ(i,skirtPositions.getX(i)*(1+.045*coverage),y-.078*coverage,
    skirtPositions.getZ(i)*(1+.13*coverage));
}
dress.geometry.morphAttributes.position=[loweredHem];
dress.updateMorphTargets();
add(body,new THREE.CylinderGeometry(.045,.05,.06,16),mSkin,[0,.535,0]);   // 脖子
// 腿＋襪子＋鞋子（鞋上有小花）
function leg(x){ const g=new THREE.Group(); g.position.set(x,.26,0); body.add(g);
  add(g,new THREE.CapsuleGeometry(.042,.12,4,14),mSkin,[0,-.06,0]);
  if(christmas){ christmas.boots(g,Math.sign(x)); return g; }
  addAveryDailyShoes(g,Math.sign(x));
  return g; }
const legL=leg(.062), legR=leg(-.062);
// 手臂與袖口
function arm(x){ const g=new THREE.Group(); g.position.set(x,.485,0); body.add(g);
  add(g,new THREE.SphereGeometry(.034,12,10),mSkin);
  add(g,new THREE.CapsuleGeometry(.034,.15,4,12),mSkin,[0,-.1,0]);
  add(g,new THREE.SphereGeometry(1,14,10),mSkin,[0,-.215,0],[0,0,0],[.036,.044,.04]);
  if(christmas) christmas.sleeve(g,lathe);
  else addAveryDailySleeve(g);
  return g; }
const armL=arm(.118), armR=arm(-.118);

// 頭
const head=new THREE.Group(); head.position.set(0,.76,0); body.add(head);
const face=new THREE.Group(); head.add(face); face.scale.set(1.05,.97,1);
const HR=.23;
const smoothHead=x=>{x=THREE.MathUtils.clamp(x,0,1);return x*x*(3-2*x);};
const shapeHeadPoint=v=>{ const ny=THREE.MathUtils.clamp(v.y/HR,-1,1), lower=smoothHead((-ny-.02)/.52), chin=smoothHead((-ny-.60)/.30), cheek=lower*(1-chin); v.x*=1+.10*cheek+.12*chin; v.z*=1+.04*cheek+.05*chin; return v; };
const headGeo=new THREE.SphereGeometry(HR,48,32), hp=headGeo.attributes.position;
for(let i=0;i<hp.count;i++){ const v=shapeHeadPoint(new THREE.Vector3(hp.getX(i),hp.getY(i),hp.getZ(i))); hp.setXYZ(i,v.x,v.y,v.z); }
hp.needsUpdate=true; headGeo.computeVertexNormals(); add(face,headGeo,mSkin);
const P=(yaw,pitch,rad=HR)=>shapeHeadPoint(new THREE.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(rad));
function onHead(obj,yaw,pitch,rad=HR){ const p=P(yaw,pitch,rad); obj.position.copy(p); obj.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),p.clone().normalize()); face.add(obj); return obj; }
const wrap=(m,rz=0)=>{ const g=new THREE.Group(); g.add(m); g.rotation.z=rz; return g; };
const eyes=[],normalLashes=[],normalBrows=[];
for(const s of [-1,1]){
  const e=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),M('#4b3430',{roughness:.76})); e.scale.set(.024,.034,.012); onHead(e,s*.33,-.02,HR*.995); eyes.push(e);
  for(const [c,p,sc] of [['#634638',[0,-.10,.75],[.69,.77,.26]],['#302629',[0,.02,.96],[.47,.59,.12]],['#fff9ef',[-.26,.32,1.02],[.19,.15,.10]]]){const m=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),new THREE.MeshBasicMaterial({color:c}));m.position.set(...p);m.scale.set(...sc);e.add(m);}
  {const pts=[];for(let i=0;i<=16;i++){const t=i/16;pts.push(P(s*(.405+.10*t),.015+.055*t*t,HR+.006));}normalLashes.push(add(face,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),20,.0035,8,false),mInk));}
  {const pos=[],idx=[],N=48,K=8;for(let i=0;i<=N;i++){const t=i/N,x=(t-.5)*.054,cy=.009*Math.sin(Math.PI*t)-.001*t,w=.006*Math.pow(Math.sin(Math.PI*t),.48)*(1-.43*t);for(let j=0;j<=K;j++){const u=j/K*2-1;const p=P(s*.33+s*x/HR,.21+(cy+w*u)/HR,HR+.004+.0018*(1-u*u));pos.push(p.x,p.y,p.z);}}for(let i=0;i<N;i++)for(let j=0;j<K;j++){const a=i*(K+1)+j,b=a+K+1;idx.push(a,b,a+1,b,b+1,a+1);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();normalBrows.push(add(face,g,new THREE.MeshBasicMaterial({color:'#49352e',side:THREE.DoubleSide})));}
  {const pos=[],uv=[],idx=[],N=48,K=12;for(let i=0;i<=K;i++){const r=i/K;for(let j=0;j<=N;j++){const a=j*2*Math.PI/N,x=.041*r*Math.cos(a),y=.025*r*Math.sin(a);const p=P(s*.55+x/HR,-.2+y/HR,HR+.0015);pos.push(p.x,p.y,p.z);uv.push(.5+.5*r*Math.cos(a),.5+.5*r*Math.sin(a));}}for(let i=0;i<K;i++)for(let j=0;j<N;j++){const a=i*(N+1)+j,b=a+N+1;idx.push(a,b,a+1,b,b+1,a+1);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);const c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64);grad.addColorStop(0,'rgba(239,128,133,0.48)');grad.addColorStop(.45,'rgba(239,128,133,0.30)');grad.addColorStop(1,'rgba(239,128,133,0)');ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);add(face,g,new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,side:THREE.DoubleSide}));}
  add(face,new THREE.SphereGeometry(1,14,10),mSkin,[s*HR*1.0,-.035,0],[0,0,0],[.028,.046,.036]);
}
{const shape=new THREE.Shape();shape.moveTo(-.016,-.018);shape.quadraticCurveTo(-.019,-.018,-.017,-.013);shape.lineTo(-.003,.023);shape.quadraticCurveTo(0,.028,.003,.023);shape.lineTo(.017,-.013);shape.quadraticCurveTo(.019,-.018,.014,-.018);shape.closePath();const nose=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:.007,bevelEnabled:true,bevelThickness:.003,bevelSize:.003,bevelSegments:3,steps:1,curveSegments:12}),M('#dc925e'));nose.scale.set(.85,.85,.85);onHead(nose,0,-.15,HR*.997);}
let originalMouth;{ const arc=Math.PI*.62, m=new THREE.Mesh(new THREE.TorusGeometry(.036,.0052,8,20,arc),mLip); m.rotation.z=Math.PI+(Math.PI-arc)/2; originalMouth=onHead(wrap(m),0,-.24,HR*.994); }

const {mouths,smileEyes,calmEyes,squeezeEyes}=buildExpressions({originalMouth,P,HR,face,mInk,mouthPitch:-0.24,lashes:true});

// Sculpted bob: raised forehead clearance, rounded volume and directional locks.
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
function hairline(y){const f=Math.abs(y),pts=[[0,.49],[.45,.48],[.72,.43],[.95,.31],[1.18,-.10],[1.5,-.43],[2.2,-.56],[Math.PI,-.58]];let v=-.58;for(let i=1;i<pts.length;i++)if(f<=pts[i][0]){v=pts[i-1][1]+(pts[i][1]-pts[i-1][1])*smooth((f-pts[i-1][0])/(pts[i][0]-pts[i-1][0]));break;}return v+(1-smooth(f/1.0))*(.065*Math.sin(3*y+.4)+.025*Math.cos(7*y))+.045*smooth((f-1)/.6)*Math.cos(6*y);}
{const pos=[],idx=[],N=96,K=32;for(let i=0;i<=N;i++){const y=-Math.PI+2*Math.PI*i/N,hl=hairline(y);for(let j=0;j<=K;j++){const t=j/K,p=hl+(Math.PI/2-hl)*t;const edge=.018+.082*smooth(t/.12),flow=.023*Math.sin(Math.PI*t)*Math.cos(9*y+3*t);const back=smooth((Math.abs(y)-.95)/1.5);const volume=back*Math.pow(Math.sin(Math.PI*t),.8)*(.095+.025*Math.cos(11*y+2.4*t));const sweep=y+.48*t;const ridges=.014*Math.sin(Math.PI*t)*Math.cos(18*sweep);const front=1-smooth(Math.abs(y)/1.4);const locks=.033*front*Math.sin(Math.PI*t)*Math.cos(5*(y+.65*t));const r=HR*(1+edge+flow+volume+ridges+locks);const v=P(y,p,r);pos.push(v.x,v.y,v.z);}}for(let i=0;i<N;i++)for(let j=0;j<K;j++){const a=i*(K+1)+j,b=a+K+1;idx.push(a,b,a+1,b,b+1,a+1);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();add(face,g,mHair);}
function sweptLock(y0,p0,y1,p1,w){const pos=[],idx=[],N=40,K=20;for(let i=0;i<=N;i++){const t=i/N,y=y0+(y1-y0)*t,p=p0+(p1-p0)*t;const width=w*Math.pow(Math.sin(Math.PI*t),.65);for(let j=0;j<=K;j++){const u=j/K*2-1,yy=y+u*width;const rad=HR*(1.095+.065*Math.sin(Math.PI*t)*Math.sqrt(Math.max(0,1-u*u)));const v=P(yy,p,rad);pos.push(v.x,v.y,v.z);}}for(let i=0;i<N;i++)for(let j=0;j<K;j++){const a=i*(K+1)+j,b=a+K+1;idx.push(a,b,a+1,b,b+1,a+1);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();add(face,g,mHair);}
// Hair flow integrated into continuous shell to eliminate overlapping seams.
const {band,ears}=createAveryRabbitBand(HR);
face.add(band);

// Small white rabbit clip on the side of the fringe.
const clip=new THREE.Group();onHead(clip,.72,.65,HR*1.08);clip.rotation.z=-.25;
add(clip,new THREE.SphereGeometry(1,20,14),mFur,[0,0,.014],[0,0,0],[.038,.03,.014]);
for(const s of [-1,1]){add(clip,new THREE.SphereGeometry(1,14,10),mFur,[s*.017,.037,.012],[0,0,-s*.22],[.012,.027,.009]);add(clip,new THREE.SphereGeometry(1,12,8),mPink,[s*.017,.038,.020],[0,0,-s*.22],[.006,.017,.004]);add(clip,new THREE.SphereGeometry(.004,10,8),mInk,[s*.012,.003,.027]);}add(clip,new THREE.SphereGeometry(.004,10,8),mPink,[0,-.009,.028]);
  /* 家長 11-26：髮飾（兔夾或兔耳，一定戴）、表情都隨機；表情過一陣子會換 */
  const ear=pickA(['兔夾','兔耳']);   /* 家長 11-26 19:10：平日戴兔子髮夾或兔耳髮箍。 */
  band.visible=!newYear&&!festive&&ear==='兔耳';
  clip.visible=!newYear&&!festive&&ear==='兔夾';
  let headwear=band.visible?band:clip;
  const newYearBand=countdown?create2027Headband():newYear?createNewYearHeadband():null;
  let newYearClip;
  if(newYear){
    face.add(newYearBand);
    newYearBand.visible=newYearHeadwear==='band';newYearBand.userData.keep=1;
    newYearClip=new THREE.Group();newYearClip.userData.keep=1;
    const charm=createJupiterLantern({suspension:false});charm.position.set(-.014,.035,.006);charm.scale.set(1.15,1.15,.16);newYearClip.add(charm);
    add(newYearClip,new THREE.BoxGeometry(.082,.009,.006),M('#d8aa56'),[0,0,.006]);
    const star=new THREE.Shape();
    for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?.006:.019;const x=.031+Math.cos(a)*r,y=.005+Math.sin(a)*r;i?star.lineTo(x,y):star.moveTo(x,y);}
    star.closePath();
    add(newYearClip,new THREE.ExtrudeGeometry(star,{depth:.002,bevelEnabled:false}),M('#e8b44d'),[0,0,.008]);
    onHead(newYearClip,.72,.83,HR*1.105);
    newYearClip.visible=newYearHeadwear!=='band';
    headwear=newYearHeadwear==='band'?newYearBand:newYearClip;
  }
  if(countdown){face.add(newYearBand);band.visible=false;clip.visible=false;headwear=newYearBand;}
  if(!countdown&&!newYear&&festive){
    if(christmasHeadwear==='reindeer'){
      headwear=createMayorChristmasHeadwear('reindeer');
      headwear.scale.set(1.05,1,1.04);
      headwear.position.set(0,.016,.011);
      face.add(headwear);
    }else{
      headwear=onHead(createAveryGingerbreadBow(),.72,.65,HR*1.10);
      headwear.rotateZ(-.21);
    }
  }
  const live=[...new Set(Object.values(mouths)),...smileEyes,...calmEyes,...squeezeEyes,...normalBrows,...eyes,...normalLashes];
  for(const o of live){ o.userData.keep=1; o.traverse(x=>{ x.userData.noMerge=1; x.userData.keep=1; }); }
  let expr='原版'; const setExpr=e=>{ expr=e; for(const m of calmEyes) m.visible=CALM.has(e); for(const m of squeezeEyes) m.visible=SQUEEZE.has(e); const happy=e==='微笑'||e==='開心大笑'||e==='sipSmile'; for(const m of new Set(Object.values(mouths))) m.visible=m===mouths[e]; for(const m of smileEyes) m.visible=happy&&!CALM.has(e)&&!SQUEEZE.has(e); for(const m of normalLashes) m.visible=!happy&&!CALM.has(e)&&!SQUEEZE.has(e); for(const m of eyes) m.visible=!happy&&!CALM.has(e)&&!SQUEEZE.has(e); };
  const expressions=expressionController(setExpr);
  const proudPose=makeProudPose(face,eyes,normalBrows,normalLashes),focusBrows=makeFocusBrows(normalBrows,true); let proudWeight=0;
  const pupilRest=eyes.map(e=>e.children.map(m=>m.position.y));
  let T=0, blinkT=3.47;
  preserveVipJoints([armL,armR],[legL,legR],dress);
  const OUT=wrapUp(person,{avery:true},.98,VSCALE*.8);   // 家長 11-18：Avery 年紀比較小，縮小一點
  mouths.blow.geometry.computeBoundingBox();
  const lipCenter=mouths.blow.geometry.boundingBox.getCenter(new THREE.Vector3());
  OUT.blowPoint=()=>mouths.blow.localToWorld(lipCenter.clone());
  const startleFace=makeStartleFace({face,eyes,brows:normalBrows,lashes:normalLashes,mouths,hide:()=>[...smileEyes,...calmEyes,...squeezeEyes],show:()=>[...eyes,...normalBrows,...normalLashes],restore:()=>setExpr(expr)});
  { mouths.blow.geometry.computeBoundingBox(); const c=mouths.blow.geometry.boundingBox.getCenter(new THREE.Vector3()); OUT.sipPoint=()=>mouths.blow.localToWorld(c.clone()); }   // 嘴的正中間（吸管對這裡）
  OUT.react=expressions.react; OUT.startleFace=startleFace;
  OUT.setHeadwear=style=>{
    if(!newYear)return;
    newYearBand.visible=style==='band';newYearClip.visible=style!=='band';
  };
  OUT.anim=(dt,st)=>{ T+=dt; startleFace(0); newYearBand?.userData.animate?.(T,st.walk); const walk=st.walk, wave=st.wave, sw=walk?Math.sin(st.ph):0;
    legL.rotation.x=sw*.5; legR.rotation.x=-sw*.5;
    body.position.y=walk?Math.abs(Math.cos(st.ph))*.02:Math.sin(T*2)*.004; body.rotation.z=walk?Math.sin(st.ph)*.03:0;
    dress.rotation.y=walk?Math.sin(st.ph)*.06:0;
    armL.rotation.y=armR.rotation.y=0;   // 12-24 16:12 家長：手多甩一下。上一格抬手留下的扭轉沒歸零，抬手、放手的途中手會往後繞
    armL.rotation.x=-sw*.45; armL.rotation.z=.28;   // 12-24 手變長、肩膀變窄：垂下時往外一點，不陷進衣服
    armR.rotation.x=wave?-.5:sw*.45; armR.rotation.z=wave?-2.2+Math.sin(T*9)*.3:-.28;   /* 家長 11-27 19:58：揮手舉手的角度比照市長 */
    head.rotation.z=wave?Math.sin(T*4.5)*.05:0; head.rotation.y=walk||wave?0:Math.sin(T*.6)*.12;
    const wob=walk?Math.sin(st.ph*2)*.05:Math.sin(T*2)*.015; ears[0].rotation.x=wob; ears[1].rotation.x=wob*.8;
    blinkT-=dt; const closed=blinkT<0; if(blinkT<-.12) blinkT=2.5+Math.random()*2.5;
    proudWeight=st.proudWeight??THREE.MathUtils.damp(proudWeight,expr==='proudSmile'?1:0,12,dt);
    for(const [i,e] of eyes.entries()){e.scale.y=closed?.004:.034;e.children.forEach((m,j)=>m.position.y=pupilRest[i][j]-.10*proudWeight);}
    proudPose(proudWeight,closed||expr==='微笑'||expr==='開心大笑'||CALM.has(expr)||SQUEEZE.has(expr)); if(expr==='專注表情')focusBrows(); };
  installVipActions(OUT,{body,head,arms:[armL,armR],legs:[legL,legR],skin:mSkin,
    avery:true,expressions,face,headwear,radius:HR,dress});
  return OUT; }
