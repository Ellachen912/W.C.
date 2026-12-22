/* Avery 堆木星積木（12-22 家長確認分鏡；Avery 單人，一般動作，約 20 秒，不用場景）
   在小矮桌上：微蹲扶正第一塊 → 疊第二、三塊 → 站直放第四塊，塔開始搖 → 停住鬆口氣 → 踮腳放上小木星 → 退一步拍手 → 收起來。
   座標：Avery 自己的比例，原點是兩腳中間、+z 是面向的方向。手腳固定長度，只轉關節；手要真的碰到積木兩側。 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const {sin,cos,PI,max,min,abs,sqrt,exp}=Math, V=(...p)=>new THREE.Vector3(...p);
const ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), clamp=THREE.MathUtils.clamp, lerp=THREE.MathUtils.lerp;
const HIP=.26, A=.12, B=.083, ANK=HIP-A-B, SC=.448, TZ=.268, TY=.16;   // TZ：塔離身體多遠、TY：小矮桌高度（手短，積木放地上要整個人折下去，看不到臉）
export const BLOCKS_SECONDS=20;
/* 四塊積木＋小木星：寬、高、顏色、一開始放的角度（正前方是 0，正的在她左手邊）、伸手→抓住→放好→放手的時間 */
const IT=[
  {w:.104,h:.082,c:'#f4b6c6',s:'star',  a:.17,  r:TZ+.004,t:[1.35,1.80,2.45,2.80]},
  {w:.102,h:.080,c:'#a9d8c4',s:'moon',  a:-.92, r:.268,on:2,t:[2.80,3.40,4.45,4.80]},   // 右邊三塊疊成一堆，從上面拿
  {w:.100,h:.078,c:'#b9b2ea',s:'cloud', a:-.92, r:.268,on:3,t:[5.05,5.65,6.80,7.15]},
  {w:.098,h:.076,c:'#f8d38c',s:'star',  a:-.92, r:.268,  t:[7.45,8.10,9.50,9.80]},
  {w:.078,h:.078,jup:1,                 a:.86,  r:.256,  t:[12.75,13.40,15.95,16.45]}];
{ let y=TY; const base=q=>q.on?base(IT[q.on])+IT[q.on].h:TY; for(const q of IT){ q.y0=base(q)+q.h/2; q.y1=y+q.h/2; y+=q.h; } }
const TURN=[.05,-.09,.07,-.04,0];                       // 每塊疊好後歪一點點，才像小朋友疊的
const SHAKE=9.55, CALM=11.7;
/* 東西在時間 t 的位置（角度、離身體多遠、高度、轉向） */
function where(i,t){ const q=IT[i],[,g,p]=q.t; const u=clamp((t-g)/(p-g),0,1);
  if(i===0){ const k=ease(0,1,u); return {a:q.a*(1-k),r:lerp(q.r,TZ,k),y:q.y0,yaw:lerp(.34,TURN[0],k)}; }
  const side=ease(.16,.74,u), top=q.y1+.040, up=ease(0,.42,u), down=ease(.76,1,u);
  return {a:q.a*(1-side),r:lerp(q.r,TZ,side),y:lerp(lerp(q.y0,top,up),q.y1,down),yaw:lerp(q.a,TURN[i],side)}; }
/* 眼睛和身體跟著的點 */
function focus(t){ let prev={t:0,a:0,y:.62};
  for(let i=0;i<IT.length;i++){ const [s,g,p,e]=IT[i].t; if(t<g){ const n=where(i,g), k=ease(max(prev.t,i===0?.25:s-.55),g,t); return {a:lerp(prev.a,n.a,k),y:lerp(prev.y,n.y,k)}; }
    if(t<=p){ const n=where(i,t); return {a:n.a,y:n.y}; } prev={t:e,a:0,y:IT[i].y1+.02}; }
  return {a:0,y:lerp(IT[4].y1,.62,ease(16.35,16.95,t))}; }
/* 手的高度 → 膝蓋彎多少、上身前傾多少（負的膝蓋＝踮腳） */
const PY=[.10,.20,.28,.36,.44,.52,.62], DROP=[.06,.034,.026,.016,.004,-.026,0], LEAN=[.90,.66,.49,.35,.25,.21,.0];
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
  let root=null, table3d=null, items=[]; const restLegs=legs.map(l=>l.position.clone());
  function build(){ root=new THREE.Group(); root.scale.setScalar(SC); out.obj.add(root);
    for(const q of IT){ const g=new THREE.Group(); root.add(g); g.userData.glow=[];
      const M=(c,o={})=>{ const m=new THREE.MeshStandardMaterial({color:c,roughness:.62,emissive:new THREE.Color(c),emissiveIntensity:0,...o}); g.userData.glow.push(m); return m; };
      if(q.jup){ const tx=jupiterTex(), m=new THREE.Mesh(new THREE.SphereGeometry(q.h/2,40,28),M('#ffffff',{map:tx,emissiveMap:tx,roughness:.5})); m.rotation.set(.12,-1.2,0); g.add(m); }
      else { g.add(new THREE.Mesh(new RoundedBoxGeometry(q.w,q.h,q.w,5,.014),M(q.c))); const dg=decal(q.s), dm=M('#fffaf0'), k=q.h*(q.s==='cloud'?.27:.25);
        for(let f=0;f<4;f++){ const p=new THREE.Group(); p.rotation.y=f*PI/2; const m=new THREE.Mesh(dg,dm); m.scale.set(k,k,.018); m.position.z=q.w/2-.0008; p.add(m); g.add(p); } }
      g.traverse(o=>{ o.userData.noMerge=1; o.userData.keep=1; if(o.isMesh) o.castShadow=true; }); items.push(g); }
    table3d=new THREE.Group(); root.add(table3d); const wood=new THREE.MeshStandardMaterial({color:'#f2dcb8',roughness:.7}), leg=new THREE.MeshStandardMaterial({color:'#f6b9a8',roughness:.7});
    const top=new THREE.Mesh(new RoundedBoxGeometry(.58,.024,.27,5,.011),wood); top.position.set(0,TY-.012,.283); table3d.add(top);
    for(const x of [-1,1]) for(const z of [-1,1]){ const m=new THREE.Mesh(new THREE.CylinderGeometry(.017,.013,TY-.024,16),leg); m.position.set(x*.255,(TY-.024)/2,.283+z*.098); m.rotation.z=x*.07; table3d.add(m); }
    table3d.traverse(o=>{ o.userData.noMerge=1; o.userData.keep=1; if(o.isMesh) o.castShadow=o.receiveShadow=true; });
    root.userData.noMerge=1; root.visible=false; }
  const inv=new THREE.Quaternion(), DOWNX=V();
  function pose(t){
    if(!root) build();
    const f=focus(t), act=ease(.25,.85,t)*(1-ease(19.5,19.95,t));
    /* 塔搖晃：越上面搖越多，慢慢停下來 */
    const sh=t-SHAKE, amp=sh>0?.095*ease(0,.35,sh)*(1-ease(1.0,CALM-SHAKE,sh)):0, sway=amp*sin(sh*7.2);
    const step=ease(16.75,17.35,t), backZ=-.10*step*(1-ease(19.45,19.95,t));
    const breathe=ease(11.75,12.1,t)-ease(12.3,12.75,t), clapK=ease(17.3,17.6,t)-ease(18.9,19.2,t), guard=ease(9.72,10.0,t)-ease(11.6,12.1,t);
    let drop=table(DROP,f.y)*act, lean=table(LEAN,f.y)*act;
    const bounce=clapK*abs(sin((t-17.3)*PI*2.6))*.010;
    drop+=-.010*breathe+.012*guard-bounce; lean+=-.06*breathe+.05*guard;
    const yaw=f.a*.78, hipYaw=f.a*.36, tiltK=[4.75,7.1].reduce((s,a)=>s+ease(a-.15,a+.2,t)-ease(a+.45,a+.8,t),0);
    body.rotation.set(lean,yaw,0,'YXZ'); const c=V(0,HIP,0), away=ease(.2,.8,abs(f.a))*ease(6.9,7.6,t)*(1-ease(15.2,15.6,t)), rz=-.012*ease(.3,.6,lean)-.045*away+backZ;
    body.position.copy(c).sub(c.clone().applyQuaternion(body.quaternion)).add(V((.034+.026*away)*sin(f.a),-drop,rz));
    inv.copy(body.quaternion).invert(); const local=p=>p.clone().sub(body.position).applyQuaternion(inv);
    if(dress){ dress.morphTargetInfluences[0]=clamp(drop/.10,0,1); dress.scale.z=1; }
    /* 腳：站定；最後往後退一小步（一腳先、一腳後） */
    legs.forEach((leg,i)=>{ const g=i?-1:1, u=i?ease(16.75,17.08,t):ease(17.05,17.38,t), u2=ease(i?19.45:19.65,i?19.7:19.92,t), z=-.10*u*(1-u2), air=.022*(sin(PI*u)+sin(PI*u2)), toe=max(0,-drop);
      const crouch=clamp(drop/.10,0,1), foot=V(g*(.064+.010*crouch),ANK+air+toe*1.02,z+toe*.25);
      leg.position.copy(restLegs[i]).sub(c).applyAxisAngle(V(0,1,0),hipYaw).applyQuaternion(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),-yaw)).add(c);
      const hip=leg.position.clone().applyQuaternion(body.quaternion).add(body.position), d0=foot.sub(hip), len=clamp(d0.length(),.05,.2029), ax=d0.normalize(), fy=g*(.14+.10*crouch), fwd=V(sin(fy)+g*.15*crouch,0,cos(fy)); fwd.addScaledVector(ax,-ax.dot(fwd)).normalize();
      const a=clamp((len*len+A*A-B*B)/(2*len),-A,A), th=ax.clone().multiplyScalar(a).addScaledVector(fwd,sqrt(max(0,A*A-a*a))), sk=ax.clone().multiplyScalar(len).sub(th);
      const frame=dir=>{ const y=dir.clone().normalize().negate(), x=y.clone().cross(fwd).normalize(), zz=x.clone().cross(y); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,zz)); };
      const tq=frame(th), sq=frame(sk); leg.quaternion.copy(inv).multiply(tq); knees[i].quaternion.copy(tq).invert().multiply(sq);
      ankles[i].quaternion.copy(sq).invert().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(toe*11+.10*crouch*0,fy,0,'YXZ'))); });
    /* 積木 */
    root.visible=t<19.8; const tb=ease(.25,.62,t)*(1-ease(19.5,19.78,t)); table3d.scale.set(max(.001,tb),max(.001,tb*(1+.10*sin(PI*clamp((t-.25)/.5,0,1)))),max(.001,tb)); table3d.position.z=.283*(1-tb);
    items.forEach((g,i)=>{ const q=IT[i], w=where(i,t), born=.55+i*.13, pop=ease(born,born+.32,t)*(1+.14*sin(PI*clamp((t-born)/.42,0,1))), end=1-ease(19.15+.07*(4-i),19.5+.07*(4-i),t), placed=i<4&&t>=q.t[2];
      const k=placed?Math.pow(max(0,q.y1-TY-.02)/.27,1.25):0; g.position.set(w.r*sin(w.a)+sway*k,w.y,w.r*cos(w.a)); g.rotation.set(0,w.yaw,placed?-sway*.9*k:0,'ZYX'); if(q.jup&&t>q.t[2]) g.rotation.y=w.yaw+(t-q.t[2])*.55*ease(q.t[3],q.t[3]+.5,t);
      if(end<1) g.position.y=lerp(TY,q.y1,end); g.scale.setScalar(max(.001,pop*end)); const gl=ease(18.55,18.85,t)*(1-ease(19.1,19.4,t)); for(const m of g.userData.glow) m.emissiveIntensity=.55*gl+(q.jup?.22*ease(15.9,16.3,t):0); });
    /* 手：抓積木兩側；沒拿東西時放在膝蓋前面 */
    rigs.forEach((r,i)=>{ const g=i?-1:1, low=ease(.35,.65,lean), rest=V(g*lerp(.135,.158,low),lerp(.365,.410,low),lerp(.115,.075,low)); let p=rest.clone(), w=act;
      IT.forEach((q,n)=>{ const [a,b,c1,d]=q.t, k=ease(a,b-.03,t)-ease(c1+.02,d,t); if(k<=0) return; const o=where(n,t), half=q.w/2+.031, open=.026*(1-ease(b-.22,b,t))+.022*ease(c1,c1+.2,t), x=g*(half+open);
        p.lerp(local(V(o.r*sin(o.a)+x*cos(o.yaw),o.y+(q.jup?.0:.012)+(q.jup?.03:.10)*sin(PI*k)*(1-.5*k),o.r*cos(o.a)-x*sin(o.yaw))),k); });
      if(guard>0) p.lerp(local(V(g*(.135+.012*sin(t*9+i)),.385+.012*sin(t*8.1+i*2),TZ-.045)),guard);
      if(clapK>0) p.lerp(V(g*(.037+.050*abs(cos((t-17.3)*PI*2.6))),.405,.165),clapK);
      if(t>16.5&&t<17.5) p.lerp(V(g*.165,.40,.10),ease(16.45,16.7,t)*(1-ease(17.2,17.5,t))*(1-clapK));
      poseHand(r,p,w,true,V(g*lerp(.42,.22,low),lerp(-.8,-.25,low),lerp(-.6,-1,low))); });
    /* 頭：看著手上的東西；放好後歪頭看看有沒有歪 */
    const look=local(V(TZ*sin(f.a),f.y,TZ*cos(f.a))).sub(head.position), dist=sqrt(look.x**2+look.z**2), want=clamp(Math.atan2(-look.y,dist)*.60-.24,-.50,.26), scared=ease(9.6,9.85,t)-ease(11.6,12.0,t);
    const h=act*(1-clapK*.7); head.rotation.set(lerp(head.rotation.x,want-.10*scared,h),lerp(head.rotation.y,clamp(Math.atan2(look.x,look.z),-.5,.5)*.5+.16*sway*8*scared,h),.20*tiltK-.10*breathe*0+clapK*.06*sin((t-17.3)*PI*1.3));
    return {}; }
  function end(){ if(!root) return; root.visible=false; body.rotation.set(0,0,0); body.position.set(0,0,0); if(dress) dress.morphTargetInfluences[0]=0; legs.forEach((l,i)=>{ l.position.copy(restLegs[i]); l.rotation.set(0,0,0); }); }
  return {pose,end,debug:{IT,where,get items(){return items},SC,TZ}}; }
export function blocksFace(t){ if(t<1.4) return 'smile'; if(t<4.5) return 'normal'; if(t<5.2) return 'smile'; if(t<6.9) return 'normal'; if(t<7.5) return 'smile'; if(t<SHAKE+.05) return 'normal'; if(t<SHAKE+.75) return 'sayB'; if(t<CALM+.1) return 'normal'; if(t<13.2) return 'smile'; if(t<16.5) return 'normal'; if(t<19.1) return 'laugh'; return 'smile'; }
