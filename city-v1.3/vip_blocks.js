/* Avery 堆木星積木（12-22 家長確認分鏡；Avery 單人，一般動作，約 20 秒，不用場景）
   一開始照草地野餐的坐法坐在地上（腿往前伸、張開），塔在兩腿中間 → 疊第二、三塊 → 站起來放第四塊，塔開始搖 → 停住鬆口氣 → 踮腳放上小木星 → 退一步拍手 → 收起來。
   座標：Avery 自己的比例，原點是兩腳中間、+z 是面向的方向。手腳固定長度，只轉關節；手要真的碰到積木兩側。 */
import {createSkirt} from './vip_skirt.js?v=blocks5';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const {sin,cos,PI,max,min,abs,sqrt,exp}=Math, V=(...p)=>new THREE.Vector3(...p);
const ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), clamp=THREE.MathUtils.clamp, lerp=THREE.MathUtils.lerp;
const HIP=.26, A=.12, B=.083, ANK=HIP-A-B, SC=.448, TZ=.252;   // TZ：塔離身體多遠
export const BLOCKS_SECONDS=20;
/* 四塊積木＋小木星：寬、高、顏色、一開始放的角度（正前方是 0，正的在她左手邊）、伸手→抓住→放好→放手的時間 */
const IT=[
  {w:.116,h:.115,c:'#f4b6c6',s:'star',  a:0,    r:TZ,   t:[-2,-1,-.5,0]},               // 第一塊本來就擺好
  {w:.104,h:.095,c:'#a9d8c4',s:'moon',  a:-1.16,r:.284,on:2,t:[2.45,3.05,4.15,4.50]},   // 右邊三塊疊成一堆，從上面拿
  {w:.100,h:.092,c:'#b9b2ea',s:'cloud', a:-1.16,r:.284,on:3,t:[4.85,5.45,6.65,7.00]},
  {w:.092,h:.160,c:'#f8d38c',s:'star',  a:-1.16,r:.284,  t:[7.35,7.95,9.62,9.92]},      // 高的柱子積木，蹲著才拿得到
  {w:.078,h:.078,jup:1,base:.118,       a:1.10, r:.240,  t:[12.70,13.35,15.95,16.45]}]; // 小木星放在小底座上
{ let y=0; const base=q=>q.on?base(IT[q.on])+IT[q.on].h:q.base||0; for(const q of IT){ q.y0=base(q)+q.h/2; q.y1=y+q.h/2; y+=q.h; } }
const TURN=[.05,-.09,.07,-.04,0];                       // 每塊疊好後歪一點點，才像小朋友疊的
const SHAKE=9.67, CALM=11.7;
/* 東西在時間 t 的位置（角度、離身體多遠、高度、轉向） */
function where(i,t){ const q=IT[i],[,g,p]=q.t; const u=clamp((t-g)/(p-g),0,1);
  if(i===0){ const k=ease(0,1,u); return {a:q.a*(1-k),r:lerp(q.r,TZ,k),y:q.y0,yaw:lerp(.34,TURN[0],k)}; }
  const side=ease(.27,.78,u), top=max(q.y1+.040,q.on?q.y0+.050:0), up=ease(0,.42,u), down=ease(.76,1,u);
  return {a:q.a*(1-side),r:lerp(q.r,TZ,side)+(i===3?.075*sin(PI*side):0),y:lerp(lerp(q.y0,top,up),q.y1,down),yaw:lerp(q.a,TURN[i],side)}; }
/* 手抓的高度：盡量抓上半部 */
const grip=(q,y)=>y+min(q.h/2-.020,max(q.jup?0:.010,.150-y));
/* 眼睛和身體跟著的點 */
function focus(t){ let prev={t:0,a:0,y:.62};
  for(let i=0;i<IT.length;i++){ const [s,g,p,e]=IT[i].t; if(t<g){ if(t<IT[1].t[0]-.35) return {a:0,y:.28}; const n=where(i,g), t0=max(prev.t,i===0?.25:s-.60), k=ease(t0,i===4?g-.18:g,t), k2=i===4?ease(lerp(t0,g,.42),g,t):k; return {a:lerp(prev.a,n.a,k),y:lerp(prev.y,grip(IT[i],n.y),k2)+(i<4?.055*sin(PI*k):0)}; }
    if(t<=p){ const n=where(i,t); return {a:n.a,y:grip(IT[i],n.y)}; } prev={t:e,a:0,y:max(.26,grip(IT[i],IT[i].y1))}; }
  return {a:0,y:lerp(grip(IT[4],IT[4].y1),.62,ease(16.35,16.95,t))}; }
/* 手的高度 → 膝蓋彎多少、上身前傾多少（負的膝蓋＝踮腳） */
const PY=[.150,.195,.28,.36,.42,.51,.62], DROP=[.096,.084,.062,.046,.012,-.022,0], LEAN=[.50,.41,.25,.18,.17,.20,.0];
/* 坐著（野餐坐法）：屁股離地 .074；手越低上身越往前 */
const SITH=.074, SY=[.145,.20,.27,.34], SL=[.60,.52,.36,.14];
const sitAt=t=>ease(.12,1.10,t)*(1-ease(8.12,9.15,t));
const seatLean=y=>{ if(y<=SY[0]) return SL[0]; for(let i=1;i<SY.length;i++) if(y<SY[i]) return lerp(SL[i-1],SL[i],(y-SY[i-1])/(SY[i]-SY[i-1])); return SL.at(-1); };
const table=(T,y)=>{ if(y<=PY[0]) return T[0]; for(let i=1;i<PY.length;i++) if(y<PY[i]){ const u=(y-PY[i-1])/(PY[i]-PY[i-1]); return lerp(T[i-1],T[i],u*u*(3-2*u)*.5+u*.5); } return T.at(-1); };

function decal(kind){ const s=new THREE.Shape(); if(kind==='star'){ for(let i=0;i<10;i++){ const r=i%2?.45:1,a=i*PI/5; s[i?'lineTo':'moveTo'](r*sin(a),r*cos(a)); } }
  else if(kind==='moon'){ s.absarc(0,0,1,.9,2*PI-.9,false); s.absarc(.62,0,.78,2*PI-1.55,1.55,true); }
  else { s.absarc(-.55,-.15,.45,PI*.5,PI*1.5,false); s.lineTo(.55,-.6); s.absarc(.55,-.15,.45,PI*1.5,PI*2.45,false); s.absarc(0,.2,.55,.25,PI-.25,false); }
  s.closePath(); return new THREE.ExtrudeGeometry(s,{depth:.10,bevelEnabled:true,bevelThickness:.05,bevelSize:.06,bevelSegments:3,curveSegments:20}); }
function jupiterTex(){ const c=document.createElement('canvas'); c.width=512; c.height=256; const g=c.getContext('2d'); g.fillStyle='#f0cb97'; g.fillRect(0,0,512,256);
  for(const [y,h,k] of [[14,20,'#d99a63'],[48,14,'#fbe9c8'],[74,24,'#cf8a55'],[112,16,'#fdeed3'],[140,26,'#dc9d68'],[182,14,'#fbe6c2'],[206,22,'#c98350']]){ g.fillStyle=k; g.beginPath(); g.moveTo(0,y); for(let x=0;x<=512;x+=16) g.lineTo(x,y+sin(x/512*4*PI+y)*3); for(let x=512;x>=0;x-=16) g.lineTo(x,y+h+sin(x/512*4*PI+y+1)*3); g.fill(); }
  g.fillStyle='#d4614b'; g.beginPath(); g.ellipse(140,152,30,15,0,0,7); g.fill(); g.strokeStyle='#fbe6c2'; g.lineWidth=5; g.stroke(); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; return t; }

export function installBlocks(ctx){
  const {out,body,head,legs,knees,ankles,rigs,dress,poseHand}=ctx;
  let root=null, stand=null, items=[], skirt=null; const restLegs=legs.map(l=>l.position.clone());
  function build(){ if(dress) skirt=createSkirt(dress); root=new THREE.Group(); root.scale.setScalar(SC); out.obj.add(root);
    for(const q of IT){ const g=new THREE.Group(); root.add(g); g.userData.glow=[];
      const M=(c,o={})=>{ const m=new THREE.MeshStandardMaterial({color:c,roughness:.62,emissive:new THREE.Color(c),emissiveIntensity:0,...o}); g.userData.glow.push(m); return m; };
      if(q.jup){ const tx=jupiterTex(), m=new THREE.Mesh(new THREE.SphereGeometry(q.h/2,40,28),M('#ffffff',{map:tx,emissiveMap:tx,roughness:.5})); m.rotation.set(.12,-1.2,0); g.add(m); }
      else { g.add(new THREE.Mesh(new RoundedBoxGeometry(q.w,q.h,q.w,5,.014),M(q.c))); const dg=decal(q.s), dm=M('#fffaf0'), k=q.h*(q.s==='cloud'?.27:.25);
        for(let f=0;f<4;f++){ const p=new THREE.Group(); p.rotation.y=f*PI/2; const m=new THREE.Mesh(dg,dm); m.scale.set(k,k,.018); m.position.z=q.w/2-.0008; p.add(m); g.add(p); } }
      g.traverse(o=>{ o.userData.noMerge=1; o.userData.keep=1; if(o.isMesh) o.castShadow=true; }); items.push(g); }
    stand=new THREE.Group(); root.add(stand); { const m=new THREE.Mesh(new THREE.LatheGeometry([[0,0],[.040,0],[.041,.010],[.024,.026],[.021,.080],[.034,.104],[.036,.118],[.026,.112],[0,.106]].map(v=>new THREE.Vector2(...v)),40),new THREE.MeshStandardMaterial({color:'#fff3e2',roughness:.65,side:THREE.DoubleSide})); m.castShadow=true; m.userData.noMerge=m.userData.keep=1; stand.add(m); stand.position.set(IT[4].r*sin(IT[4].a),0,IT[4].r*cos(IT[4].a)); }
    root.userData.noMerge=1; root.visible=false; }
  const inv=new THREE.Quaternion(), DOWNX=V();
  function pose(t){
    if(!root) build();
    const f=focus(t), act=ease(.25,.85,t)*(1-ease(19.5,19.95,t));
    /* 塔搖晃：越上面搖越多，慢慢停下來 */
    const sh=t-SHAKE, amp=sh>0?.095*ease(0,.35,sh)*(1-ease(1.0,CALM-SHAKE,sh)):0, sway=amp*sin(sh*7.2);
    const step=ease(16.75,17.35,t), B1=.036, backZ=-B1*ease(8.45,9.25,t)*(1-ease(19.45,19.95,t))-.055*step*(1-ease(19.45,19.95,t));
    const breathe=ease(11.75,12.1,t)-ease(12.3,12.75,t), clapK=ease(17.3,17.6,t)-ease(18.9,19.2,t), guard=ease(9.72,10.0,t)-ease(11.6,12.1,t);
    const sit=sitAt(t); let drop=table(DROP,f.y)*act, lean=table(LEAN,f.y)*act; drop=lerp(drop,HIP-SITH,sit); lean=lerp(lean,seatLean(f.y),sit);
    const bounce=clapK*abs(sin((t-17.3)*PI*2.6))*.010;
    drop+=-.010*breathe+.012*guard-bounce; lean+=-.06*breathe+.05*guard; if(t<2.6) lean=lerp(.07*sit+.22*sin(PI*sit)*(t<1.2?1:0),lean,ease(2.1,2.65,t));   // 坐下、站起來時上身往前帶一下
    const yaw=f.a*.74, hipYaw=f.a*.34*(1-sit), tiltK=[1.35,4.5,7.0].reduce((s,a)=>s+ease(a-.15,a+.2,t)-ease(a+.45,a+.8,t),0);
    body.rotation.set(lean,yaw,0,'YXZ'); const c=V(0,HIP,0), rz=-.022*ease(.3,.9,abs(f.a))*(1-sit)+backZ;
    body.position.copy(c).sub(c.clone().applyQuaternion(body.quaternion)).add(V(.062*sin(f.a)*(1-.75*sit),-drop,rz));
    inv.copy(body.quaternion).invert(); const local=p=>p.clone().sub(body.position).applyQuaternion(inv);
    /* 腳：站定；最後往後退一小步（一腳先、一腳後） */
    legs.forEach((leg,i)=>{ const g=i?-1:1, u=i?ease(16.75,17.08,t):ease(17.05,17.38,t), u0=ease(8.45,9.25,t), u2=ease(i?19.45:19.65,i?19.7:19.92,t), z=-(B1*u0+.055*u)*(1-u2), air=.022*(sin(PI*u)+sin(PI*u2)+0), toe=max(0,-drop);
      const crouch=clamp(drop/.058,0,1)*(1-sit), sp=.50, foot=V(g*(.064+.004*crouch),ANK+air+toe*1.02,z+toe*.25+.022*crouch).lerp(V(g*(.062+.2005*sin(sp)),.079,.2005*cos(sp)*.985),sit); foot.y+=.012*sin(PI*sit);
      leg.position.copy(restLegs[i]).sub(c).applyAxisAngle(V(0,1,0),hipYaw).applyQuaternion(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),-yaw)).add(c);
      const hip=leg.position.clone().applyQuaternion(body.quaternion).add(body.position), d0=foot.sub(hip), len=clamp(d0.length(),.05,.2029), ax=d0.normalize(), fy=g*lerp(.14-.04*crouch,sp*.8,sit), fwd=V(sin(fy)+g*.16*crouch+g*.35*sin(PI*sit),1.6*sit,cos(fy)); fwd.addScaledVector(ax,-ax.dot(fwd)).normalize();
      const a=clamp((len*len+A*A-B*B)/(2*len),-A,A), th=ax.clone().multiplyScalar(a).addScaledVector(fwd,sqrt(max(0,A*A-a*a))), sk=ax.clone().multiplyScalar(len).sub(th);
      const frame=dir=>{ const y=dir.clone().normalize().negate(), x=y.clone().cross(fwd).normalize(), zz=x.clone().cross(y); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,zz)); };
      const tq=frame(th), sq=frame(sk); leg.quaternion.copy(inv).multiply(tq); knees[i].quaternion.copy(tq).invert().multiply(sq);
      ankles[i].quaternion.copy(sq).invert().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(toe*11-.98*ease(.35,1,sit),fy,0,'YXZ'))); });
    /* 積木 */
    root.visible=t<19.8;
    items.forEach((g,i)=>{ const q=IT[i], w=where(i,t), born=1.0+i*.10, pop=ease(born,born+.32,t)*(1+.14*sin(PI*clamp((t-born)/.42,0,1))), end=1-ease(19.15+.07*(4-i),19.5+.07*(4-i),t), placed=i<4&&t>=q.t[2];
      const k=placed?Math.pow(max(0,q.y1-.03)/.40,1.25):0; g.position.set(w.r*sin(w.a)+sway*k,w.y,w.r*cos(w.a)); g.rotation.set(0,w.yaw,placed?-sway*.9*k:0,'ZYX'); if(q.jup&&t>q.t[2]) g.rotation.y=w.yaw+(t-q.t[2])*.55*ease(q.t[3],q.t[3]+.5,t);
      if(end<1) g.position.y=lerp(0,q.y1,end); g.scale.setScalar(max(.001,pop*end)); const gl=ease(18.55,18.85,t)*(1-ease(19.1,19.4,t)); for(const m of g.userData.glow) m.emissiveIntensity=.55*gl+(q.jup?.22*ease(15.9,16.3,t):0); });
    skirt?.drape({body,legs,knees,sit,t,things:items.filter((g,i)=>i<4&&g.scale.x>.05).map(g=>{ const q=IT[items.indexOf(g)],k=min(1,g.scale.x); return {p:g.position,r:(q.w*.5+.012)*1.12*k,h:(q.h/2+.004)*k}; })});
    stand.scale.setScalar(max(.001,ease(1.3,1.6,t)*(1-ease(19.2,19.55,t))));
    /* 手：抓積木兩側；沒拿東西時放在膝蓋前面 */
    rigs.forEach((r,i)=>{ const g=i?-1:1, low=ease(.30,.48,lean), rest=V(g*lerp(.135,.158,low),lerp(.365,.410,low),lerp(.115,.075,low)); const flower=ease(.5,1.1,t)*(1-ease(2.15,2.55,t)); let p=rest.clone().lerp(V(g*.128,.292,.135),max(flower,.0)), w=act;
      IT.forEach((q,n)=>{ const [a,b,c1,d]=q.t, k=ease(a,b-.03,t)-ease(c1+.02,d,t); if(k<=0) return; const o=where(n,t), half=q.w/2+.031, open=.026*(1-ease(b-.22,b,t))+.022*ease(c1,c1+.2,t), x=g*(half+open);
        p.lerp(local(V(o.r*sin(o.a)+x*cos(o.yaw),grip(q,o.y)+(q.jup?.03:n===3?.20:.13)*sin(PI*k)*(1-.4*k),o.r*cos(o.a)-x*sin(o.yaw))),k); });
      if(guard>0) p.lerp(local(V(g*(.135+.012*sin(t*9+i)),.37+.012*sin(t*8.1+i*2),TZ-.045)),guard);
      if(clapK>0) p.lerp(V(g*(.037+.050*abs(cos((t-17.3)*PI*2.6))),.405,.165),clapK);
      if(t>16.5&&t<17.5) p.lerp(V(g*.165,.40,.10),ease(16.45,16.7,t)*(1-ease(17.2,17.5,t))*(1-clapK));
      poseHand(r,p,w,true,V(g*lerp(.42,.22,low),lerp(-.8,-.25,low),lerp(-.6,-1,low))); });
    /* 小木星捧在兩手正中間（手構不到的那一點點差距，用小木星去配合手，不拉長手） */
    { const q=IT[4], hk=ease(q.t[1]-.04,q.t[1]+.14,t)-ease(q.t[2]-.25,q.t[2],t); if(hk>0){ const m=V(); for(const r of rigs) m.add(r.palm.position.clone().applyQuaternion(r.arm.quaternion).add(r.arm.position)); m.multiplyScalar(.5).applyQuaternion(body.quaternion).add(body.position); const o=where(4,t); m.y-=grip(q,o.y)-o.y; items[4].position.lerp(m,hk); } }
    /* 頭：看著手上的東西；放好後歪頭看看有沒有歪 */
    const look=local(V(TZ*sin(f.a),f.y,TZ*cos(f.a))).sub(head.position), dist=sqrt(look.x**2+look.z**2), want=clamp(Math.atan2(-look.y,dist)*.62-.22-lean*.25,-.50,.30), scared=ease(9.6,9.85,t)-ease(11.6,12.0,t);
    const h=act*(1-clapK*.7); head.rotation.set(lerp(head.rotation.x,want-.10*scared,h),lerp(head.rotation.y,clamp(Math.atan2(look.x,look.z),-.5,.5)*.5+.16*sway*8*scared,h),.20*tiltK-.17*(ease(1.8,2.05,t)-ease(2.2,2.5,t))-.10*breathe*0+clapK*.06*sin((t-17.3)*PI*1.3));
    return {}; }
  function end(){ if(!root) return; root.visible=false; body.rotation.set(0,0,0); body.position.set(0,0,0); skirt?.restore(); legs.forEach((l,i)=>{ l.position.copy(restLegs[i]); l.rotation.set(0,0,0); }); }
  return {pose,end,debug:{get skirt(){return skirt},IT,where,get items(){return items},SC,TZ}}; }
export function blocksFace(t){ if(t<2.4) return 'smile'; if(t<4.2) return 'normal'; if(t<5.0) return 'smile'; if(t<6.9) return 'normal'; if(t<7.5) return 'smile'; if(t<SHAKE+.05) return 'normal'; if(t<SHAKE+.75) return 'sayB'; if(t<CALM+.1) return 'normal'; if(t<13.2) return 'smile'; if(t<16.5) return 'normal'; if(t<19.1) return 'laugh'; return 'smile'; }
