/* 12-22 家長：實景驗收模式。畫面是真正的城市、真正的程式，只是：
   ① 要看的建築先蓋好 ② 走路的部分直接快轉，一打開就是動作開始 ③ 鏡頭自動靠近、跟著兩個人
   ④ 點人、點建築都不會說話，其他按鈕和居民都收起來 ⑤ 做完自動重播。
   只有網址有 review=… 才會載入，正式遊戲完全不受影響。 */
import * as THREE from 'three';
import { createActView, createCine, whereIs, closeUp, CLOSE } from './act_view.js?v=harvest1262';
import { actHolding, actGo, xmasShow } from './vip_xmas_acts.js?v=fd5';
import { gardenTap, gardenMode, pickCrop } from './vip_cart.js?v=tea0102l';
import { teaTap } from './vip_tea.js?v=tea0102l';
import { LIVE, FEST, reviewUrl } from './review-list.js?v=tea0102l';
const R=window.__review, q=new URLSearchParams(location.search), A=LIVE.find(x=>x.k===R.key)||LIVE[0], lv=+q.get('nllv')||A.lv.at(-1), fest=q.get('festival')||'none';
const css=document.createElement('style'); css.textContent=`
html.review body>*:not(#c):not(#rv){display:none!important}
#rv{position:fixed;inset:0;pointer-events:none;z-index:9999;font:700 16px/1.2 system-ui,"PingFang TC",sans-serif;color:#23423a}
#rv button{pointer-events:auto;font:inherit;border:0;border-radius:999px;padding:11px 15px;background:rgba(255,253,246,.93);color:#23423a;box-shadow:0 1px 5px rgba(0,0,0,.18)}
#rv button.on{background:#2f6b57;color:#fff}
#rvT{position:absolute;left:10px;top:calc(10px + env(safe-area-inset-top));padding:9px 14px;border-radius:14px;background:rgba(255,253,246,.93);box-shadow:0 1px 5px rgba(0,0,0,.18)}#rvT small{display:block;font-weight:500;font-size:13px;color:#5d6f69;margin-top:3px}
#rvM{position:absolute;right:10px;top:calc(10px + env(safe-area-inset-top))}
#rvB{position:absolute;left:0;right:0;bottom:calc(12px + env(safe-area-inset-bottom));display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:0 8px}
/* 01-02 家長：時間軸，拉到哪裡就看哪裡 */
#tlK{box-sizing:border-box;width:100%;max-width:820px;pointer-events:auto;background:rgba(255,253,246,.93);border-radius:18px;padding:8px 12px 6px;box-shadow:0 1px 5px rgba(0,0,0,.18);display:none}
#tlC{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;-webkit-overflow-scrolling:touch}#tlC button{flex:none;padding:7px 11px;font-size:14px;background:#eee8dc;box-shadow:none}
#tlN{display:flex;align-items:center;gap:10px}#tlN button{flex:none;padding:9px 12px;font-size:14px;background:#eee8dc;box-shadow:none}#tlG{flex:1;min-width:0;height:40px;margin:0;accent-color:#2f6b57;touch-action:none}#tlE{flex:none;min-width:86px;text-align:right;font-size:14px;font-variant-numeric:tabular-nums}
#rvW{position:absolute;left:50%;top:45%;transform:translate(-50%,-50%);padding:16px 22px;border-radius:18px;background:rgba(255,253,246,.96);text-align:center}
#rvL{position:absolute;inset:0;background:rgba(255,253,246,.97);pointer-events:auto;overflow:auto;padding:16px 14px 40px;display:none}#rvL h3{margin:18px 4px 8px;font-size:15px;color:#5d6f69}#rvL .r{display:flex;flex-wrap:wrap;gap:8px}#rvL button{background:#eee8dc;box-shadow:none}`;
document.head.append(css);
const ui=document.createElement('div'); ui.id='rv'; ui.innerHTML=`<div id="rvT">${A.label}<small>${FEST[fest]}・Lv${lv}・<span id="rvS"></span></small></div><button id="rvM">換動作</button><div id="rvW">城市準備中…</div>
<div id="rvB"><div id="tlK"><div id="tlC"></div><div id="tlN"><button data-j="-5">−5 秒</button><input id="tlG" type="range" min="0" max="100" step="0.1" value="0" aria-label="時間軸"><button data-j="5">+5 秒</button><span id="tlE"></span></div></div><button id="rvTurn">轉一邊</button><button id="rvP">暫停</button><button id="rvSl">慢動作</button><button id="rvR">重播</button>${A.t==='garden'?'<button data-f="barn">看倉庫</button><button data-f="b">看兩人</button><button id="rvD">開／關倉庫門</button><button id="rvF">先裝滿兩袋</button>':''}<button id="rvG" class="on" style="display:none">點推車</button><button id="rvK">跳過走路</button></div><div id="rvL"></div>`;
document.body.append(ui); const $=s=>ui.querySelector(s);
/* 換動作、換等級、換節慶 */
const L=$('#rvL'); function list(){ const row=(t,items)=>`<h3>${t}</h3><div class="r">${items}</div>`, b=(h,x,on)=>`<button data-u="${h}" class="${on?'on':''}">${x}</button>`;
  L.innerHTML=row('等級',A.lv.map(n=>b(reviewUrl(A,fest,n),'Lv'+n,n===lv)).join(''))+(A.fest.length>1?row('節慶',A.fest.map(f=>b(reviewUrl(A,f,lv),FEST[f],f===fest)).join('')):'')+row('動作',LIVE.map(a=>b(reviewUrl(a,a.fest.includes(fest)?fest:a.fest[0],a.lv.includes(lv)?lv:a.lv.at(-1)),a.label+(a.tag?'（'+a.tag+'）':''),a===A)).join(''))+'<h3></h3><button id="rvX">關閉</button>';
  L.querySelectorAll('[data-u]').forEach(x=>x.onclick=()=>location.href=x.dataset.u); L.querySelector('#rvX').onclick=()=>L.style.display='none'; }
const walkUI=()=>{ $('#rvK').style.display=phase==='walk'||doneT>0?'':'none'; }; $('#rvK').onclick=()=>{ skip=true; };
/* 菜園：看倉庫和推車的模型、開關門（只有驗收頁有） */
let doorU=0, doorTo=0; if($('#rvD')) $('#rvD').onclick=()=>{ doorTo=doorTo?0:1; };
const door=dt=>{ if(!$('#rvD')||doorU===doorTo) return; const s=window.__life?.()?.reviewState?.(), g=window.__wc?.groupOf[(s?.mv||s?.av)?.pid], d=g?.getObjectByName('倉庫門'); if(!d) return; doorU+=Math.sign(doorTo-doorU)*Math.min(Math.abs(doorTo-doorU),dt/1.4); d.userData.open(doorU*doorU*(3-2*doorU)); };
if($('#rvF')) $('#rvF').onclick=()=>{ globalThis.__cartN=2; $('#rvR').click(); };   /* 直接看第三袋和推進倉庫 */
$('#rvG').onclick=()=>actGo();   /* 待機動作：推車還沒做，先用按鈕代替 */
$('#rvM').onclick=()=>{ list(); L.style.display='block'; };
/* 狀態 */
// 鞋服展示沿用採買分鏡。手動轉向只關閉自動選角，特寫結束後回到玩家角度。
const fashion=A.k==='shoe'||A.k==='clothing';
let phase='load', tries=0, doneT=0, focus=A.f||'b', paused=false, slow=false, picked=false, touched=false, T0=0, snap=true, skip=false, stuck=false, jumped=false; const az0=(A.view?.[1]??-18)*Math.PI/180;
let size='mid', zoom=A.view?.[0]||1.9, az=(A.view?.[1]??-18)*Math.PI/180, el=(A.view?.[2]??17)*Math.PI/180;
const mark=()=>{ ui.querySelectorAll('[data-f]').forEach(b=>b.classList.toggle('on',b.dataset.f===focus)); ui.querySelectorAll('[data-z]').forEach(b=>b.classList.toggle('on',b.dataset.z===size)); $('#rvP').textContent=paused?'繼續':'暫停'; $('#rvSl').classList.toggle('on',slow); $('#rvSl').textContent=slow?'慢動作中（按一下恢復）':'慢動作'; R.speed=paused?0:slow?.35:1; }; mark();
ui.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{ focus=b.dataset.f; if(focus==='barn'){ touched=true; az=-front+(window.__wc.groupOf[window.__life().reviewState().mv?.pid]?.rotation.y||0)+.35; el=.5; zoom=3.2; } fit(); place(true); mark(); });
ui.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{ size=b.dataset.z; fit(); place(true); mark(); });
/* 01-02 19:50 家長：滑動、縮放後畫面會跳掉 → 手指一碰就把「現在看到的畫面」交給手動鏡頭，從這裡接著轉；沒拖就照舊 */
let held=0; function takeOver(){ const a=globalThis.__actClose, C=window.__wc; if(touched||!C||!a?.cine||a.k<.02||phase!=='play') return; cine.clear(); C.controls.target.copy(a.at); held=1; }
let defNow=null; function newPart(){ const d=window.__xshow?.()?.show?.def||null; if(d!==defNow){ defNow=d; if(touched&&d){ touched=false; } held=0; } }   /* 換下一段：鏡頭自己轉回正面 */
/* 手指拖曳才算自己轉鏡頭；只是點一下＝點東西（待機時點推車） */
{ const cv=document.querySelector('#c'); let p=null; cv.addEventListener('pointerdown',e=>{ p=[e.clientX,e.clientY]; takeOver(); },true); cv.addEventListener('wheel',()=>{ takeOver(); touched=true; },{capture:true,passive:true}); cv.addEventListener('pointermove',e=>{ if(p&&Math.hypot(e.clientX-p[0],e.clientY-p[1])>10){ touched=true; p=null; } }); cv.addEventListener('pointerup',e=>{ if(!p) return; p=null; if(!actHolding()) return; const s=window.__life().reviewState(), g=window.__wc.groupOf[(s.mv||s.av)?.pid]; if(!g) return; const r=cv.getBoundingClientRect(), C=window.__wc.camera;  ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),C); gardenTap(ray.ray,g); teaTap(ray.ray); }); } $('#rvTurn').onclick=()=>{ touched=true; az+=Math.PI/4; place(true); }; $('#rvP').onclick=()=>{ paused=!paused; mark(); }; $('#rvSl').onclick=()=>{ slow=!slow; mark(); }; $('#rvR').onclick=()=>{ if(fashion){ cine.pre(window.__wc.camera,window.__wc.controls); cine.clear(); touched=false; picked=false; } phase='start'; tries=0; paused=false; mark(); };
/* ---------- 時間軸（01-02 家長）：拖到哪裡就直接到那一秒，可以往回拉；也可以點段落。
   分鏡動作（vip_xmas_acts.js 那一套）每一秒的樣子都由秒數決定，所以直接改秒數；段落寫在動作檔的 sections:[[秒,名稱],…] ---------- */
const X=()=>{ const x=window.__xshow?.(), h=x?.show; return h?.def&&!h.def.endless&&h.def.seconds&&(x.PP.m?.on||x.PP.a?.on)?{h,PP:x.PP,sec:h.def.seconds,pre:x.PP.m.el-h.t}:null; };
let drag=false, want_=null, shown=null ; const G_=$('#tlG');
function seek(s){ const x=X(); if(!x) return; want_=Math.max(0,Math.min(x.sec-.3,s)); snap=true; }
function track(dt){ newPart(); const x=phase==='play'||phase==='start'?X():null; $('#tlK').style.display=x?'block':'none'; if(!x) return; const H=x.h, hs=H.def.holds||(H.def.hold!=null?[H.def.hold]:[]);
  if(want_!=null){ for(const k of ['m','a']) x.PP[k].el=Math.max(0,want_+x.pre); H.goN=hs.filter(v=>want_>=v).length; H.holding=false; H.hT=0; T0=want_; want_=null; }
  const key=H.def; if(shown!==key){ shown=key; G_.max=x.sec; $('#tlC').innerHTML=(H.def.sections||[]).map(([s,n])=>`<button data-s="${s}">${n}</button>`).join(''); $('#tlC').style.display=H.def.sections?'flex':'none'; $('#tlC').querySelectorAll('button').forEach(b=>b.onclick=()=>{ touched=false; seek(+b.dataset.s+.05); }); }
  const t=Math.max(0,H.t); if(!drag) G_.value=t; $('#tlE').textContent=(drag?+G_.value:t).toFixed(1)+' / '+Math.round(x.sec); const B=[...$('#tlC').children]; let on=-1; B.forEach((b,i)=>{ if(t>=+b.dataset.s) on=i; }); B.forEach((b,i)=>{ const c=i===on; if(c!==b.classList.contains('on')){ b.classList.toggle('on',c); if(c) b.parentNode.scrollTo({left:b.offsetLeft-60,behavior:'smooth'}); } }); }
G_.addEventListener('pointerdown',()=>{ drag=true; touched=false; }); G_.addEventListener('input',()=>{ drag=true; seek(+G_.value); }); for(const e of ['pointerup','pointercancel','change']) G_.addEventListener(e,()=>{ drag=false; });
ui.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{ const x=X(); if(x) seek(Math.max(0,x.h.t)+ +b.dataset.j); });
/* 鏡頭：跟著人移動；手指拖曳、兩指縮放照樣可以用 */
const at=new THREE.Vector3(), want=new THREE.Vector3(), last=new THREE.Vector3();
function mid(out){ const s=window.__life?.()?.reviewState?.(); if(!s?.m||!s.a) return null; if(focus==='barn'){ const g=window.__wc.groupOf[(s.mv||s.av)?.pid]; if(g) return g.localToWorld(out.set(-1.64,.35,-.30)); } const m=whereIs({obj:s.m.P.obj,body:s.m.P.actBody},new THREE.Vector3()),a=whereIs({obj:s.a.P.obj,body:s.a.P.actBody},new THREE.Vector3()); if(focus==='m') out.copy(m).y+=.33; else if(focus==='a') out.copy(a).y+=.27; else out.copy(m).lerp(a,.5).y+=.27; return out; }
/* 遠近：兩個人剛好都放得進畫面；看單人時靠得更近 */
function fit(){ if(A.view) return; const C=window.__wc, s=window.__life().reviewState(), c=C.camera, k=Math.tan(c.fov*Math.PI/360)*Math.min(1,c.aspect), d=focus==='b'?s.m.P.obj.position.distanceTo(s.a.P.obj.position):0; zoom=Math.min(5,Math.max(focus==='b'?1.45:1.15,(d+.42)/(2*k)*1.12))*({near:.66,mid:1,far:1.7}[size]); }
/* 自動挑角度：兩個人的臉都看得到、中間沒有東西擋住 */
const ray=new THREE.Raycaster();
function best(){ const C=window.__wc, s=window.__life().reviewState(), g=C.groupOf[(s.mv||s.av)?.pid]; if(!g) return; g.updateMatrixWorld(true); const c0=mid(new THREE.Vector3()); let top=-9, win=null; ray.camera=C.camera; fit(); const D=zoom;
  for(const e of [24,32]) for(let i=-4;i<=4;i++){ /* 12-22 家長：主鏡頭在建築正前方，只在正前方左右 48 度內挑 */ const y=front+i*Math.PI/15, E=e*Math.PI/180, eye=new THREE.Vector3(c0.x+Math.sin(y)*Math.cos(E)*D,c0.y+Math.sin(E)*D,c0.z+Math.cos(y)*Math.cos(E)*D); let v=-(e-24)*.012-.55*Math.abs(y-front);
    let lowF=1; for(const w of [s.m,s.a]){ const o=w.P.obj, h=w===s.m?.42:.34; const f=Math.cos(y-o.rotation.y); lowF=Math.min(lowF,f); v+=.18*f; for(const k of [.55,1]){ const p=o.position.clone(); p.y+=h*k; const d=eye.clone().sub(p), L=d.length(); ray.set(p,d.normalize()); ray.near=.16; ray.far=L-.05; if(ray.intersectObject(g,true).some(x=>x.object.visible&&x.object.material?.visible!==false&&!x.object.isSprite)) v-=.9; } }
    v+=.75*lowF; if(v>top){ top=v; win=[y,E]; } } if(win){ az=win[0]-front; el=win[1]; } }
let front=0; function place(keep){ const C=window.__wc; if(!C||!mid(want)) return; const c=C.controls; c.enabled=true; c.minDistance=.35; c.maxPolarAngle=1.5; c.minPolarAngle=.15; at.copy(want); last.copy(want); c.target.copy(at);
  const y=front+az, p=1; C.camera.position.set(at.x+Math.sin(y)*Math.cos(el)*zoom*p,at.y+Math.sin(el)*zoom*p,at.z+Math.cos(y)*Math.cos(el)*zoom*p); }
/* 12-24 家長：鏡頭被東西擋住時自己慢慢轉開（和遊戲的跟隨鏡頭同一份 act_view.js）；手指轉過之後就不再自己轉 */
const view=createActView(), cine=createCine(fashion?{maxDistance:Infinity}:undefined); let near=1;   // near：鏡頭拉近到幾成
function autoTurn(dt,C){ if((phase!=='play'&&phase!=='walk')||touched||paused) return; const s=window.__life().reviewState(), v=s.mv||s.av, g=v&&C.groupOf[v.pid]; if(!g||v.G.inside) return; const all=[s.m,s.a].filter(w=>w.P.obj.visible&&(focus==='b'||w===(focus==='m'?s.m:s.a))); if(!all.length) return;
  const w=view.tick(dt,{groups:[g],people:all.map(q=>({obj:q.P.obj,body:q.P.actBody,mayor:q===s.m})),at:C.controls.target,front,dist:zoom,id:phase==='walk'?v.pts:v,from:phase==='play'&&v.G.stage?front+az:null}); az=w.yaw-front; el=w.el; const t=C.controls.target, z=C.camera.position.distanceTo(t); C.camera.position.set(t.x+Math.sin(w.yaw)*Math.cos(w.el)*z,t.y+Math.sin(w.el)*z,t.z+Math.cos(w.yaw)*Math.cos(w.el)*z); C.camera.lookAt(t); }
R.frame=dt=>{ const C=window.__wc; door(dt||.016); if(!C||phase==='load'||!mid(want)) return; cine.pre(C.camera,C.controls); if(snap){ place(); snap=false; near=1; return; } const cu=!touched&&closeUp(); if(cu) want.lerp(cu.at,cu.k*.85); at.lerp(want,1-Math.exp(-(dt||.016)*7)); const c=C.controls; const d=at.clone().sub(last); if(d.lengthSq()>1){ snap=true; return; } last.copy(at); c.target.add(d); C.camera.position.add(d); { const f=1-(cu?cu.k*(1-CLOSE):0), g=near+(f-near)*(1-Math.exp(-(dt||.016)*7)); if(Math.abs(g-near)>1e-5) C.camera.position.sub(c.target).multiplyScalar(g/near).add(c.target); near=g; } autoTurn(dt||.016,C); cine.post(C.camera,C.controls,dt||.016,(fashion||!touched)&&phase==='play'); };
/* 遊戲的時間：走路那段快轉，其他照正常 */
const say=x=>{ $('#rvW').style.display=x?'':'none'; if(x) $('#rvW').textContent=x; };
R.life=(life,dt,t,...rest)=>{
  const s=life.reviewState(); life.setNight?.(0);
  if(phase==='load'){ life.update(dt,t,...rest); if(window.__nlAll?.[A.t]&&s.m&&s.a&&++tries>20){ phase='start'; tries=0; } return; }
  if(phase==='start'){ life.update(dt||.016,t,...rest); if(++tries%12!==1) return; const r=life.reviewStart(A.go); if(r){ const g=window.__wc.groupOf[r.pid]; front=(g?g.rotation.y:0); phase='walk'; tries=0; T0=0; skip=!!A.jump; stuck=false; jumped=false; if(life.reviewState().mv?.G.stage) az=az0; snap=true; say(''); walkUI(); } else if(tries>500) say('這個動作現在開不起來，請告訴我是哪一個、哪一級'); return; }
  /* 12-31 家長：不要直接到點，從大門口用真正的速度走過去；按「跳過走路」才直接到點 */
  if(phase==='walk'){ if(!tries++) life.reviewGate(); if(skip){ skip=false; jumped=true; life.reviewSnap(); } life.update(dt,t,...rest); T0+=dt; $('#rvS').textContent='走過去 '+T0.toFixed(1)+' 秒'; const v=life.reviewState(); if(!v.mv||!v.av){ phase='start'; tries=0; return; }
    if(v.mv.phase!=='go'&&v.av.phase!=='go'){ phase='play'; T0=0; walkUI(); const g=window.__wc.groupOf[v.mv.pid], sg=v.mv.G.stage; if(sg){ const f=(g?g.rotation.y:0)+(sg[2]||0); az+=front-f; front=f; }   /* 走進去用平常的方向看；開始做動作才轉到看得到臉的那一面 */
      if(!A.view&&!picked){ try{ best(); picked=true; }catch(e){ console.warn(e); } } if(jumped&&sg) az=az0; if(jumped||!sg) snap=true; } else if(T0>150&&!stuck){ stuck=true; say('走太久了，可能卡住了，請告訴我是哪一個、哪一級'); } return; }
  track(dt); life.update(drag?0:dt,t,...rest); if(phase!=='play') return; T0+=drag?0:dt; { const gm=gardenMode(), h=gm==='cart'||gm==='barn'||gm==='mill'?'':'none', b=$('#rvG'); if(h==='') b.textContent=gm==='mill'?'點風車':gm==='cart'?'點推車':'點倉庫'; if(b.style.display!==h) b.style.display=h; } if(T0>1.6&&T0-dt<=1.6&&!A.view&&!touched&&!life.reviewState().mv?.G.stage){ const s=life.reviewState(), C=window.__wc.camera.position, bad=[s.m,s.a].some(w=>{ const p=w.P.obj; return Math.cos(Math.atan2(C.x-p.position.x,C.z-p.position.z)-p.rotation.y)<.1; }); if(bad){ try{ best(); snap=true; }catch(e){} } } { const X=xmasShow(), seg=X?.def?.label; /* 01-01 果園：每一段各自從 0 秒算，和分鏡一樣 */ $('#rvS').textContent=seg?(actHolding()?seg+'：待機中，請點光框':seg+' '+Math.max(0,X.t).toFixed(1)+' 秒'):actHolding()?'待機中，等小朋友點'+({crops:'菜園',cart:'推車',barn:'倉庫'}[gardenMode()]||''):T0.toFixed(1)+' 秒'; }
  const v=life.reviewState(); const off=q=>!q||q.phase==='out'||q.phase==='go'; if(off(v.mv)&&off(v.av)){ doneT+=dt; if(doneT===dt){ skip=false; walkUI(); } $('#rvS').textContent='走出去 '+doneT.toFixed(1)+' 秒'; const next=v.mv?.phase==='go'||v.av?.phase==='go'; if(skip||(next?doneT>4:doneT>90||life.reviewLeft())){ skip=false; doneT=0; phase='start'; tries=0; say('準備重播…'); } } else doneT=0; };
window.__rv={pick:pickCrop,mode:gardenMode,get phase(){return phase},get T(){return T0},see(){return view.see},get cam(){return [az,el,zoom]},A,place,set(z,a,e){ zoom=z; az=a; el=e; place(); }};   // 自動檢查用


