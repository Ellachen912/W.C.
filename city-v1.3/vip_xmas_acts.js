/* 12-22 聖誕節雙人動作（家長同意的分鏡，每個 40 秒；廣場、市政廳、市長的家）。這個檔是共用的「演出引擎」，每個動作寫在 vip_xmas_*.js。
   ・全部在真正的城市裡演：st.stage＝這個動作在那棟建築裡的位置（路線檔的 G.stage 換算成世界座標），樹、麋鹿、茶桌都用場景本來的。
   ・舞台座標：原點＝stage，+z 是面向小朋友的方向，單位和城市一樣（市長身高約 .5）。
   ・兩個人共用同一個時鐘（以市長為準）。人走路用遊戲本來的走路；手、腿長度固定（poseHandV6、固定腿長），不會伸長。
   ・手的目標寫 [x,y,z] ＝自己身體的座標（跟著身體彎）；寫函式＝舞台座標（跟著道具）。 */
import * as THREE from 'three';
import { createSkirt } from './vip_skirt.js?v=x1';
import { faceAt, playFx } from './vip_act_fx.js?v=x1';
import { PLAZA } from './vip_xmas_plaza.js?v=x1';
import { HALL } from './vip_xmas_hall.js?v=x1';
import { YARD } from './vip_xmas_yard.js?v=x1';
const {sin,cos,PI,hypot,min,max,abs}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), clamp=(x,a=0,b=1)=>max(a,min(b,x));
const ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), near=(a,b)=>{ const d=((b-a+PI)%(2*PI)+2*PI)%(2*PI)-PI; return a+d; };
export const XMAS_SECONDS=40;
export const XDEF={...PLAZA,...HALL,...YARD};
export const XMAS_ACTS=new Set(Object.keys(XDEF));
const SC={m:.56,a:.448};

/* 走位：[從幾秒, 到幾秒, x, z, 面向]。走遠一點時先轉向要走的方向，到了再轉回來 */
export function where(list,t){ let [x,z,yaw]=list[0], len=0, v=0;
  for(let i=1;i<list.length;i++){ const [t0,t1,X,Z,Y0]=list[i]; if(t<=t0) break; const Y=near(yaw,Y0), u=clamp((t-t0)/(t1-t0)), D=hypot(X-x,Z-z), far=D>.16&&!list[i][5], e=far?ease(.14,.90,u):ease(0,1,u);
    let y=yaw+(Y-yaw)*e; if(far){ const go=near(yaw,Math.atan2(X-x,Z-z)), Yb=near(go,Y); y=u<.5?yaw+(go-yaw)*ease(0,.24,u):go+(Yb-go)*ease(.78,1,u); }
    len+=D*e; if(u<1){ const e2=far?ease(.14,.90,u+.01):ease(0,1,u+.01); v=D*abs(e2-e)/(.01*(t1-t0)); }
    x+=(X-x)*e; z+=(Z-z)*e; yaw=u<1?y:Y; if(u<1) break; }
  return {x,z,yaw,len,v}; }
/* 分段目標：[從幾秒, 到幾秒, 目標, 弧線高度]。回傳 {p, w}（w＝有沒有目標） */
export const win=(list,t)=>{ let s=0; for(const [a,b,c,d,k=1] of list||[]) s+=k*(ease(a,b,t)-ease(c,d,t)); return s; };
function seg(list,t,at){ let from=null,to=null,k=1,arc=0; for(const s of list||[]){ if(t<s[0]) break; from=to; to=s[2]; k=ease(s[0],s[1],t); arc=s[3]||0; }
  const A=from?at(from):null, B=to?at(to):null; if(A&&B) return {p:A.lerp(B,k).add(V(0,arc*sin(PI*k),0)),w:1}; if(B) return {p:B,w:k}; if(A) return {p:A,w:1-k}; return {p:null,w:0}; }

/* ---------- 給動作檔用的小工具 ---------- */
const mats=new Map(), M=(c,r=.8)=>{ const k=c+'|'+r; if(!mats.has(k)) mats.set(k,new THREE.MeshStandardMaterial({color:c,roughness:r})); return mats.get(k); };
const ballGeo=new THREE.SphereGeometry(1,20,14);
export const K={ V,ease,clamp,M,win,sin,cos,PI,THREE,
  group(p,x=0,y=0,z=0){ const g=new THREE.Group(); p.add(g); g.position.set(x,y,z); return g; },
  put(p,geo,mat,x=0,y=0,z=0){ const o=new THREE.Mesh(geo,mat&&mat.isMaterial?mat:M(mat)); o.position.set(x,y,z); o.castShadow=true; p.add(o); return o; },
  oval(p,c,x,y,z,a,b=a,d=a){ const o=K.put(p,ballGeo,c,x,y,z); o.scale.set(a,b,d); return o; },
  cyl(p,c,x,y,z,r,h,r2=r){ return K.put(p,new THREE.CylinderGeometry(r,r2,h,20),c,x,y,z); },
  box(p,c,x,y,z,w,h,d){ return K.put(p,new THREE.BoxGeometry(w,h,d),c,x,y,z); },
  glow:(c,o=1)=>new THREE.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o>=1}),
  /* 一把散開的小東西（雪花、亮片、雪粉），每次都一樣，不會亂跳 */
  puff(p,n,make){ const g=K.group(p), L=Array.from({length:n},(_,i)=>{ const o=make(g,i), a=i*2.39996, u=((i*.618)%1)*2-1, r=Math.sqrt(1-u*u); o.dir=V(r*cos(a),u,r*sin(a)); o.k=.6+.4*((i*.377)%1); o.s0=o.scale.clone(); return o; }); g.visible=false;
    g.at=(age,pos,{v=.3,g:grav=.5,life=1,up=0,size=1,drag=0,sway=0}={})=>{ g.visible=age>0&&age<life; if(!g.visible) return; const e=drag?(1-Math.exp(-drag*age))/drag:age; L.forEach((o,i)=>{ o.position.set(pos.x+o.dir.x*v*o.k*e+sway*sin(age*2.1+i),max(.004,pos.y+(o.dir.y*v*o.k+up)*e-(drag?grav*age:.5*grav*age*age)),pos.z+o.dir.z*v*o.k*e+sway*cos(age*1.7+i*2)); const z=size*ease(0,.08,age)*(1-ease(life*.72,life,age)); o.scale.copy(o.s0).multiplyScalar(max(1e-4,z)); o.rotation.y=age*2+i; }); };
    g.items=L; return g; },
  flakeTex(){ if(K._f) return K._f; const c=document.createElement('canvas'); c.width=c.height=96; const g=c.getContext('2d'); g.translate(48,48); g.lineCap='round'; const draw=()=>{ g.beginPath(); for(let i=0;i<6;i++){ g.save(); g.rotate(i*PI/3); g.moveTo(0,0); g.lineTo(0,-36); for(const [y,w] of [[-15,9],[-26,7]]){ g.moveTo(-w,y-7); g.lineTo(0,y); g.lineTo(w,y-7); } g.restore(); } g.stroke(); }; g.strokeStyle='#8cc4ea'; g.lineWidth=8; draw(); g.strokeStyle='#ffffff'; g.lineWidth=4.5; draw(); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return K._f=t; },
  flake(p,s=.03){ const o=new THREE.Sprite(new THREE.SpriteMaterial({map:K.flakeTex(),transparent:true,depthWrite:false})); o.scale.setScalar(s); p.add(o); return o; },
  star(p,c,s){ const o=K.put(p,new THREE.OctahedronGeometry(1,0),K.glow(c)); o.scale.set(s,s*1.35,s*.6); o.castShadow=false; return o; },
  gem(p,c,r){ const o=K.oval(p,new THREE.MeshStandardMaterial({color:c,roughness:.22,metalness:.35}),0,0,0,r); return o; } };
export const keepAll=o=>o.traverse(x=>{ x.userData.noMerge=1; x.userData.keep=1; x.userData.noRay=true; });

/* ---------- 一場演出（兩個人共用） ---------- */
const PP={}; let show=null;
function open(act,st,parent){ if(show?.act===act&&show.key===st.stage.key) return show; close(); const raw=XDEF[act], def=typeof raw==='function'?raw(st.stage.info||{}):raw, S=new THREE.Group(); S.name='聖誕演出 '+act; parent.add(S);
  S.position.set(st.stage.x,st.stage.y,st.stage.z); S.rotation.y=st.stage.yaw; S.updateMatrixWorld(true);
  show={act,key:st.stage.key,def,S,t:0,info:st.stage.info||{},yard:st.stage.yard||null,lot:st.stage.lot,users:new Set()};
  show.V=V; const pos=(k,t=show.t)=>where(def.move[k],t);
  /* 某人身體前面的一點（舞台座標）：x 往他的左手邊、y 高度、z 前面，都用他自己的比例 */
  show.front=(k,x,y,z,t=show.t)=>{ const q=pos(k,t), s=SC[k], c=cos(q.yaw), n=sin(q.yaw); return V(q.x+(x*c+z*n)*s,y*s+(PP[k]?.lift||0),q.z+(-x*n+z*c)*s); };
  show.pos=pos; show.palm=(k,i)=>S.worldToLocal(PP[k].rigs[i].palm.getWorldPosition(V())); show.palms=k=>show.palm(k,0).lerp(show.palm(k,1),.5);
  show.track=(list,t)=>seg(list,t,f=>typeof f==='function'?f(t):V(...f));
  show.props=def.build?def.build(S,show,K)||{}:{}; keepAll(S); return show; }
function close(){ if(!show) return; show.def.end?.(show,K); show.S.removeFromParent(); show.S.traverse(o=>{ if(o.isMesh&&o.geometry!==ballGeo) o.geometry.dispose(); }); show=null; }
export const xmasShow=()=>show;   // 檢查用
globalThis.__xshow=()=>({show,PP});

export function installXmasActs(out,ctx){
  const {avery,body,head,legs,knees,ankles,rigs,dress,poseHand}=ctx, k=avery?'a':'m', s=SC[k];
  const A=PP[k]={out,rigs,head,body,legs,knees,ankles,el:0,on:null,lift:0,s,err:[0,0]};
  const base=out.anim; let skirt=null, lookP=null, lookW=0, baseY=0, from=null, extra=null;
  /* 鏡頭意識（12-22 家長）：主鏡頭在正前方，頭最多轉到側面（CAM），不會把後腦勺對著鏡頭；要看後面的東西就用側臉帶過 */
  function look(world,w,yMax=1.0,pMax=.55,facing=0,CAM=1.3){ if(!world||w<=.001) return; const par=head.parent; par.updateMatrixWorld(true); const l=par.worldToLocal(world.clone()).sub(head.position).sub(V(0,.1,0));
    const f=near(0,facing), lo=-CAM-f, hi=CAM-f, yaw=clamp(clamp(Math.atan2(l.x,l.z),-yMax,yMax),Math.min(lo,yMax),Math.max(hi,-yMax)), pit=clamp(-Math.atan2(l.y,hypot(l.x,l.z)),-.62,pMax); head.rotation.x+=(pit-head.rotation.x)*w; head.rotation.y+=(yaw-head.rotation.y)*w; }
  function stop(){ if(!A.on) return; A.on=null; A.snap=A.mix=null; A.was=undefined; skirt?.restore(); A.lift=0; if(!avery&&out.jupiter){ out.jupiter.jup.scale.setScalar(1); out.jupiter.orbit.root.visible=true; } out.obj.position.y=baseY; body.rotation.set(0,0,0); body.position.set(0,0,0); legs.forEach(l=>l.rotation.set(0,0,0)); knees.forEach(q=>q.rotation.set(0,0,0)); ankles.forEach(q=>q.rotation.set(0,0,0)); rigs.forEach(r=>poseHand(r,null,0));
    if(show){ show.def.actorEnd?.(k,A,show,K); show.users.delete(k); if(!show.users.size) close(); } }
  out.anim=(dt,st)=>{
    const act=!st.walk&&XMAS_ACTS.has(st.act)&&st.stage?st.act:null;
    if(act!==A.on){ if(A.on) stop(); if(act){ A.on=act; A.el=0; baseY=out.obj.position.y; from=null; lookP=null; lookW=0; open(act,st,out.obj.parent).users.add(k); if(dress&&!skirt) skirt=createSkirt(dress); } }
    if(!act){ base(dt,st); return; }
    const mate=PP[avery?'m':'a']; A.el=avery&&mate?.on===act?mate.el:min(XMAS_SECONDS,A.el+dt); const t=A.el, H=show, d=H.def, S=H.S; H.t=t;
    const faces=d.face[k], face=faceAt(faces,t), sit=!!d.sit, q=where(d.move[k],t), going=!sit&&q.v>.012&&win(d.squat?.[k],t)<.25;
    base(dt,{...st,act:undefined,stage:undefined,walk:going||undefined,ph:q.len*25/s,stopBlend:going?1-clamp((q.v-.012)/.07):undefined,face});
    const o=out.obj, jump=win(d.jump?.[k],t)*.10+(d.hop?d.hop(k,t):0);
    if(!sit){ let p=S.localToWorld(V(q.x,0,q.z)), yaw=S.rotation.y+q.yaw; if(!from) from={p:o.position.clone(),yaw:o.rotation.y}; const b=ease(0,.45,t); p=from.p.clone().lerp(p,b); o.position.set(p.x,baseY+jump,p.z); o.rotation.y=from.yaw+(near(from.yaw,yaw)-from.yaw)*b+(d.spin?d.spin(k,t):0); A.lift=jump; }
    /* 身體：蹲（跟小狗玩的蹲法）、前傾、側歪 */
    const sq=win(d.squat?.[k],t), lean=win(d.lean?.[k],t), roll=win(d.tilt?.[k],t), twist=win(d.twist?.[k],t);
    if(sit){ body.rotation.x+=lean; body.rotation.y+=twist; if(d.slide) out.obj.children[0].position.z=d.slide(k,t); legs.forEach(l=>{ l.rotation.x-=lean; l.rotation.y-=twist; }); }
    else if(!going){ const a=.77*sq,a2=.78*sq,c0=V(0,.26,0), breath=.012*sin(t*1.9+(avery?1:0))*(1-sq); body.rotation.set(lean+.105*sq+breath*.5,twist,roll,'YXZ'); body.position.copy(c0).sub(c0.clone().applyQuaternion(body.quaternion)).add(V(0,-(.203-.12*cos(a)-.083*cos(a2)),-(.12*sin(a)-.083*sin(a2))));
      const inv=body.quaternion.clone().invert(); legs.forEach((l,i)=>{ l.quaternion.copy(inv).multiply(new THREE.Quaternion().setFromAxisAngle(V(1,0,0),-a)); knees[i].rotation.set(a+a2,0,0); ankles[i].rotation.set(-a2+(d.toe?d.toe(k,t)*11:0),0,0); }); body.position.y+=d.toe?d.toe(k,t):0; }
    else { body.rotation.x+=lean; }
    head.rotation.set(0,0,0); o.updateMatrixWorld(true);
    /* 開始走、停下來的那一刻：從上一格的姿勢接過去，手腳不會跳 */
    if(going!==A.was&&A.snap){ A.mixT=t; A.mix=A.snap; } A.was=going; const mixW=A.mix&&!sit?1-ease(A.mixT,A.mixT+.34,t):0; const parts=[rigs[0].arm,rigs[1].arm,...legs,...knees,...ankles];
    if(mixW>.001) parts.forEach((p,i)=>p.quaternion.slerp(A.mix[i],mixW)); A.snap=parts.map(p=>p.quaternion.clone());
    /* 手 */
    const toBody=f=>typeof f==='function'?body.worldToLocal(S.localToWorld(f(t))):V(...f);
    for(const i of [0,1]){ const h=seg(d.hands[k][i],t,toBody); A.err[i]=0; if(!h.p||h.w<.001) continue; out.easeHand&&h.w<1?out.easeHand(rigs[i],h.p,h.w,V((i?-1:1)*.75,-1,-.25)):poseHand(rigs[i],h.p,h.w,true,V((i?-1:1)*.75,-1,-.25)); if(h.w>.999) A.err[i]=rigs[i].palm.position.clone().applyQuaternion(rigs[i].arm.quaternion).add(rigs[i].arm.position).distanceTo(h.p)*s; }
    if(skirt&&!sit){ if(going) skirt.restore(); else skirt.drape({body,legs,knees,sit:0,t}); }
    o.updateMatrixWorld(true);
    /* 眼睛看哪裡 */
    let L=null; for(const [a,f] of d.look[k]) if(t>=a) L=f; else break;
    const want=L==='mate'?H.front(avery?'m':'a',0,avery?.78:.70,.05):L==='cam'?H.front(k,0,.8,0).add(V(.15*sin(t*.5),.05,1.2)):typeof L==='function'?L(t):L?V(...L):null;
    lookW+=((want?1:0)-lookW)*(1-Math.exp(-dt*7)); if(want){ const w=S.localToWorld(want); lookP=lookP?lookP.lerp(w,1-Math.exp(-dt*6)):w; } look(lookP,lookW,1.0,.55,sit?0:o.rotation.y+twist-S.rotation.y,sit?9:d.cam||1.3);
    let raw='normal'; for(const [a,f] of faces) if(t>=a) raw=f; else break;
    head.rotation.x+=(raw==='talk'?.045*sin(t*5.2):0)+win(d.nod?.[k],t); head.rotation.z+=roll*.6+(raw==='laugh'?.035*sin(t*9):0)+win(d.headTilt?.[k],t); if(raw==='laugh') head.rotation.x-=.07;
    d.actor?.(k,t,A,H,K); playFx(out,d.fx[k],t);
    o.updateMatrixWorld(true); d.props?.(t,H,K,H.props);
    if(!avery&&out.jupiter&&!sit){ const z=1-ease(0,.5,t); out.jupiter.jup.scale.setScalar(max(.001,z)); out.jupiter.orbit.root.visible=z>.5; }   // 演出時胸前繞圈的小木星先收起來，不會擋住手上的東西、也不會穿過 Avery；演完再出現
    A.moving=going;
  };
  out.xmasOn=()=>A.on;
}
