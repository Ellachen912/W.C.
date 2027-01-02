/* 12-24 家長：元旦的「提示制度」。只有這兩天會跳卡片問，每一種最多玩 3 次：
   2026/12/31 → 跨年倒數（市民廣場）；2027/1/1 → 升市旗＋新年大合照（市政廳）。平常不會自己演。
   按「等一下」或還有次數時，畫面下面留一個小按鈕。蝴蝶結：升完旗以後掛在旗子上到 1/1，1/2 就沒有（家長 12-24 11:33）。
   測試網址：?nyday=1231 或 ?nyday=0101（要和 countdown=2027&festival=xmas 一起），測試時次數不存檔。 */
import { K } from './vip_xmas_acts.js?v=xm1223';
import { makeBow, BOW_AT } from './vip_newyear.js?v=astro0102w';
import { shotOf, directorTick, restore } from './act_director.js?v=dir1';
import * as MEM from './memories.js?v=mem4';
import { preloadDog, dogStay } from './dog_watch.js?v=astro0102w';
import * as THREE from 'three';
const q=new URLSearchParams(location.search), FAKE=q.get('nyday'), KEY='winston-city-newyear2027', MAX=3;
let mem={}; const load=()=>{ if(FAKE) return mem; try{ return JSON.parse(localStorage.getItem(KEY)||'{}')||{}; }catch(e){ return mem; } }, store=o=>{ mem=o; if(!FAKE) try{ localStorage.setItem(KEY,JSON.stringify(o)); }catch(e){} };
const today=()=>{ if(FAKE) return FAKE; const d=new Date(), y=d.getFullYear(), k=String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0'); return (y===2026&&k==='1231')||(y===2027&&k<='0101')?k:''; };
const EV={ '1231':{id:'count',title:'今天是 2026 最後一天了',ask:'要不要一起倒數呢？',yes:'來倒數',again:'再倒數一次',acts:['newYearCount'],need:'plaza',miss:'蓋好市民廣場，就可以一起倒數'},
  '0101':{id:'hall',title:'今天是元旦了',ask:'要不要升旗和拍大合照呢？',askNoFlag:'要不要拍大合照呢？',yes:'一起去',again:'再玩一次',acts:['newYearFlag','newYearPhoto'],need:'hall',miss:''} };

export function initNewYear(ctx){   // {life(),UI,scene,camera,controls,renderer,groupOf,curB,stopFollow,busy()}
  MEM.initCamera(ctx); MEM.setText(ctx.UI.zt); const zt=ctx.UI.zt; let card=null, pill=null, asked='', run=null, tick=0, bow=null;
  const css=document.createElement('style'); css.textContent=`#nyPill{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(max(14px,env(safe-area-inset-bottom)) + 74px);z-index:30;border:0;border-radius:999px;padding:11px 20px;font:inherit;font-size:18px;color:#fff;background:#c2303a;box-shadow:0 4px 14px rgba(59,53,80,.3);cursor:pointer;white-space:nowrap;max-width:92vw}#nyPill small{display:block;font-size:14px;opacity:.92}
body:has(.sheet.on) #nyPill,body:has(.lvup) #nyPill,body.nyshow #nyPill{display:none}
#nyVeil{position:fixed;inset:0;z-index:9990;background:#fff7e6;opacity:0;pointer-events:none;transition:opacity .45s;display:grid;place-items:center;font-size:24px;color:#4a3f5c;text-align:center}#nyVeil button{display:block;margin:26px auto 0;border:0;border-radius:999px;padding:14px 30px;font:inherit;font-size:20px;color:#fff;background:#c2303a;box-shadow:0 4px 14px rgba(59,53,80,.3);cursor:pointer}#nyVeil.on{opacity:1;pointer-events:auto}
#nyLeave{position:fixed;right:14px;top:calc(14px + env(safe-area-inset-top));z-index:9992;border:0;border-radius:999px;padding:9px 16px;font:inherit;font-size:16px;color:#4a3f5c;background:rgba(255,253,246,.9);display:none;cursor:pointer}body.nyshow #nyLeave{display:block}
#nyBlock{position:fixed;inset:0;z-index:9980;display:none}body.nyshow #nyBlock{display:block}
body.nyshow>*:not(canvas):not(#nyVeil):not(#nyLeave):not(#nyBlock):not(#wcPhoto):not(#rv){visibility:hidden}
.nyart{display:block;margin:0 auto 6px;width:min(230px,58vw)}`; document.head.append(css);
  const el=(t,id,h='')=>{ const o=document.createElement(t); o.id=id; o.innerHTML=h; if(t==='button') o.type='button'; document.body.append(o); return o; }, veil=el('div','nyVeil'), block=el('div','nyBlock'), leave=el('button','nyLeave',zt('離開'));
  const ev=()=>EV[today()], left=e=>MAX-(load()[e.id]||0), has=gn=>!!ctx.life()?.hasGroup?.(gn), built=e=>Object.values(ctx.curB()).some(r=>r.t===e.need);
  function ask(e){ if(card) return; if(e.id==='hall') preloadDog(); const ok=built(e), flag=e.id!=='hall'||has('newYearFlag'); card=document.createElement('div'); card.className='lvup'; card.setAttribute('role','dialog'); card.setAttribute('aria-modal','true');
    card.innerHTML=`<div class="lvsc" style="width:min(380px,100%)"><div class="lvbox">${art(e.id)}<div class="lvt">${zt(e.title)}</div><div class="lvc" style="font-size:20px">${zt(ok?(flag?e.ask:e.askNoFlag):e.miss)}</div>${ok?`<button class="go" type="button" data-y>${zt(e.yes)}</button><button class="go" type="button" data-n style="background:#f1eef7;color:var(--ink)">${zt('等一下')}</button>`:`<button class="go" type="button" data-n>${zt('知道了')}</button>`}</div></div>`;
    document.body.append(card); const close=()=>{ card.remove(); card=null; pillOn(); }; card.querySelector('[data-y]')?.addEventListener('click',()=>{ close(); play(e); }); card.querySelector('[data-n]').onclick=close; (card.querySelector('[data-y]')||card.querySelector('[data-n]')).focus({preventScroll:true}); }
  function pillOn(){ const e=ev(), n=e?left(e):0; if(!e||n<1||!built(e)||asked!==today()||run){ pill?.remove(); pill=null; return; } pill??=(()=>{ const b=el('button','nyPill'); b.onclick=()=>play(ev()); return b; })(); const h=zt(n===MAX?e.yes:e.again)+(n===MAX?'':`<small>${zt(`還有 ${n} 次`)}</small>`); if(pill._h!==h) pill.innerHTML=pill._h=h; }
  function play(e){ if(run||!e||left(e)<1) return; const acts=e.acts.filter(has); if(!acts.length){ ctx.UI.toast('等一下再試試看'); return; } ctx.UI.closeSheet(); ctx.UI.cancelMove?.(); ctx.stopFollow(); run={e,acts,i:0,phase:'veil',t:0,cam:[ctx.camera.position.clone(),ctx.controls.target.clone()]}; pillOn(); veil.innerHTML=zt('準備出發'); veil.classList.add('on'); document.body.classList.add('nyshow'); }
  leave.onclick=()=>{ if(run) finish(); };
  function finish(){ const r=run; run=null; MEM.hidePhoto(); restore(); document.body.classList.remove('nyshow'); veil.classList.remove('on'); ctx.controls.enabled=true; ctx.life().eventEnd(); const s=ctx.life().reviewState().m?.P.obj.position; if(s){ ctx.controls.target.y=.8; ctx.flyTo({x:s.x,z:s.z}); } pillOn(); if(r.phase==='done') ctx.UI.toast('相片放進城市回憶錄了'); }
  /* 每一格：回傳 true＝鏡頭由導演控制 */
  function frame(dt){ if(!run) return false; const life=ctx.life(), r=run, sh=globalThis.__xshow?.().show; r.t+=dt;
    if(r.phase==='veil'&&r.t>.5){ if(r.pid=life.eventStart(r.acts[r.i])){ r.phase='go'; r.t=0; } else if(r.t>9){ finish(); ctx.UI.toast('等一下再試試看'); return false; } }
    else if(r.phase==='go'){ life.reviewSnap(); if(sh&&shotOf(sh)){ r.phase='play'; r.show=sh; r.t=0; if(!r.i){ const s=load(); s[r.e.id]=(s[r.e.id]||0)+1; store(s); } } else if(r.t>12){ finish(); ctx.UI.toast('等一下再試試看'); return false; } }
    else if(r.phase==='play'){ if(r.t>.25) veil.classList.remove('on'); if(sh!==r.show){ r.i++; r.t=0; if(r.i<r.acts.length){ r.phase='wait'; veil.innerHTML=`<div>${zt('接著來拍大合照')}<button type="button">${zt('點一下繼續')}</button></div>`; veil.classList.add('on'); const b=veil.querySelector('button'); b.focus({preventScroll:true}); veil.onclick=()=>{ if(run!==r||r.phase!=='wait') return; veil.onclick=null; b.remove(); r.phase='veil'; r.t=0; };   /* 要點一下才接著拍（家長 12-24 11:33） */ } else { r.phase='done'; finish(); return false; } } }
    if(r.show&&sh===r.show){ directorTick(sh,dt,{...ctx,snap:true}); ctx.camera.lookAt(ctx.controls.target); return true; } return !!r.show; }
  function after(dt,t){ MEM.photoTick(); bowTick(t); dogStay(dt,ctx.camera,!!run); tick+=dt; if(tick<1) return; tick=0; if(run||card||window.__review) return; if(document.body.classList.contains('playT')){ pill?.remove(); pill=null; return; }   /* 01-01 遊玩模式：元旦卡片不要跳出來 */ const e=ev(); if(!e){ pillOn(); return; } if(asked!==today()){ if(left(e)<1||!ctx.life()?.eventReady?.()||ctx.busy()||document.querySelector('.lvup,.sheet.on')) return; asked=today(); ask(e); return; } pillOn(); }
  /* 旗子上的蝴蝶結：建築重畫（升級、搬家）時會自己補回來 */
  const bowOn=()=>{ const d=today(); return d==='0101'&&((load().hall||0)>0)||q.get('bow')==='1'; };
  function bowTick(t){ if(!bow&&!bowOn()) return;   /* 12-24 優化：不是元旦就不用每格去找旗桿 */
    const sh=globalThis.__xshow?.().show, B=ctx.curB(), pid=Object.keys(B).find(p=>B[p].t==='hall'), g=pid&&ctx.groupOf[pid], info=ctx.life()?.poleOf?.(pid); if(bow&&(bow.g!==g||!bowOn())){ bow.P.rb.removeFromParent(); bow=null; }
    if(!bow&&g&&info&&bowOn()&&sh?.act!=='xFlag'){ let f=null,bd=.4; const v=new THREE.Vector3(); g.updateMatrixWorld(true); g.traverse(o=>{ const im=o.isMesh&&o.material?.map?.image; if(!im||im.width!==550||im.height!==340) return; g.worldToLocal(o.getWorldPosition(v)); const d=Math.hypot(v.x-info[0],v.z-info[1]); if(d<bd){ bd=d; f=o; } }); if(f){ const P=makeBow(K,f.parent); P.rb.name='元旦蝴蝶結'; P.rb.traverse(o=>{ o.userData.noMerge=1; o.userData.keep=1; o.raycast=()=>{}; }); bow={g,f,P}; } }
    if(bow){ bow.P.rb.visible=sh?.act!=='xFlag'; if(bow.P.rb.visible){ bow.P.rb.position.set(...BOW_AT(bow.f,t)); bow.P.wave(t,1); } } }
  return {frame,after,hold:MEM.photoOpen,ask:()=>ask(ev()),play:()=>play(ev()),get run(){ return run; }}; }
/* 卡片上的小圖 */
const art=id=>id==='count'?`<svg class="nyart" viewBox="0 0 230 120" aria-hidden="true"><rect width="230" height="120" rx="18" fill="#2f3564"/>${[[52,46,'#ffc93c'],[176,38,'#ff7aa8'],[120,30,'#7cc8f0']].map(([x,y,c])=>Array.from({length:12},(_,i)=>{ const a=i*Math.PI/6; return `<line x1="${x+8*Math.cos(a)}" y1="${y+8*Math.sin(a)}" x2="${x+(i%2?20:26)*Math.cos(a)}" y2="${y+(i%2?20:26)*Math.sin(a)}" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`; }).join('')).join('')}<text x="115" y="106" text-anchor="middle" font-family="Huninn,PingFang TC,sans-serif" font-weight="900" font-size="38" fill="#fff3c4">3 2 1</text></svg>`
  :`<svg class="nyart" viewBox="0 0 230 120" aria-hidden="true"><rect width="230" height="120" rx="18" fill="#cfeaf7"/><path d="M0 96 Q60 78 120 94 T230 88 V102 Q230 120 212 120 H18 Q0 120 0 102Z" fill="#8fd06a"/><rect x="58" y="16" width="6" height="88" rx="3" fill="#8c8aa0"/><circle cx="61" cy="14" r="6" fill="#e9b949"/><path d="M64 22 Q90 14 116 24 T160 22 V62 Q138 72 114 62 T64 62Z" fill="#fffdf7" stroke="#2f7d63" stroke-width="4"/><circle cx="110" cy="42" r="12" fill="#dba869"/><path d="M76 60 l-12 -9 v18z M76 60 l12 -9 v18z" fill="#f3b92f"/><g transform="translate(176 74)"><rect x="-20" y="-14" width="40" height="28" rx="5" fill="#a9713f"/><circle r="9" fill="#e6b347"/><circle r="5" fill="#24435a"/></g></svg>`;
