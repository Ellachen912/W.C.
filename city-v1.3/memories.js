/* ★ 城市回憶錄的相片都從這裡存、從這裡拿（12-24 家長：之後開放「城市回憶錄」要用）★
   相片放在兩個地方：
   ① 小朋友自己玩的時候拍的 → 存在那一台 iPad／手機裡，名字 winston-city-memories（和遊戲存檔分開，重新開始遊戲也不會不見）。
      清除 Safari 資料會不見；匯出存檔的文字也不含相片。
   ② 備份 → 資料夾 city-v1.3/memories/，同一個代號的 .jpg，永遠都在。
   之後做回憶錄：import { MEMORIES, memoryList } from './memories.js?v=nb1224d'，memoryList() 會給全部相片，沒有①就自動用②。
   新增一張：MEMORIES 加一行，再叫 takePhoto({id,…})。 */
import * as THREE from 'three';
export const MEMORIES=[
  {id:'2026-12-31-countdown',date:'2026-12-31',title:'跨年倒數'},
  {id:'2027-01-01-photo-1',date:'2027-01-01',title:'新年大合照 第一張'},
  {id:'2027-01-01-photo-2',date:'2027-01-01',title:'新年大合照 第二張'},
  {id:'2027-01-01-photo-3',date:'2027-01-01',title:'新年大合照 第三張'},
];
const KEY='winston-city-memories', TEST=()=>{ const q=new URLSearchParams(location.search); return q.has('review')||q.has('nyday')||q.get('dev')==='1'; }, key=()=>KEY+(TEST()?'-test2':'');   // 測試頁存在另一個名字，不會蓋掉小朋友的
const read=()=>{ try{ return JSON.parse(localStorage.getItem(key())||'{}')||{}; }catch(e){ return {}; } };
export function saveMemory(id,img){ const all=read(); all[id]={img,at:new Date().toISOString()}; try{ localStorage.setItem(key(),JSON.stringify(all)); return true; }catch(e){ console.warn('相片存不下',e); return false; } }
export function memoryList(){ const all=read(); return MEMORIES.map(m=>({...m,img:all[m.id]?.img||'memories/'+m.id+'.jpg',mine:!!all[m.id]})); }

/* ---------- 拍照：把遊戲那一刻真正的畫面拍下來 ---------- */
let G=null; const queue=[]; const W=640,H=480;
export function initCamera(ctx){ G=ctx; }   // {renderer,scene,camera}
/* pos、look＝世界座標；fov＝視角；hide＝這張相片裡不要出現的東西；done(canvas)＝洗好了 */
export function takePhoto(o){ queue.push(o); }
export function photoTick(){ if(!G||!queue.length) return; const o=queue.shift(), {renderer,scene,camera}=G, el=renderer.domElement, old=renderer.getViewport(new THREE.Vector4()), pr=renderer.getPixelRatio();
  let w=el.width,h=Math.round(w*H/W); if(h>el.height){ h=el.height; w=Math.round(h*W/H); }
  const cam=new THREE.PerspectiveCamera(o.fov||44,W/H,.05,320); cam.position.copy(o.pos); cam.lookAt(o.look); cam.updateMatrixWorld(true);
  o.before?.(); const off=(o.hide||[]).filter(x=>x&&x.visible); off.forEach(x=>x.visible=false); const sh=renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate=false;
  renderer.setViewport(0,0,w/pr,h/pr); renderer.render(scene,cam);
  const c=document.createElement('canvas'); c.width=W; c.height=H; { const g=c.getContext('2d'), q=g.createLinearGradient(0,0,0,H), cs=(getComputedStyle(document.body).backgroundImage.match(/rgba?\([^)]*\)/g)||['#8fd3f5','#bfe8fa','#e3f6fd']); cs.forEach((x,i)=>q.addColorStop(cs.length>2?[0,.5,1][i]??1:i,x)); g.fillStyle=q; g.fillRect(0,0,W,H); }   /* 天空是網頁的底色，自己補上 */ c.getContext('2d').drawImage(el,0,el.height-h,w,h,0,0,W,H);
  /* dim：主角太亮時，同一刻用低一點的曝光再拍一次，只把主角那一塊柔柔地疊上去（只改相片，場景的燈不動；家長 12-24 13:53） */
  if(o.dim){ const D=o.dim, ex=renderer.toneMappingExposure; renderer.toneMappingExposure=ex*D.k; renderer.render(scene,cam); renderer.toneMappingExposure=ex;
    const m=document.createElement('canvas'); m.width=W; m.height=H; const g=m.getContext('2d'); g.drawImage(el,0,el.height-h,w,h,0,0,W,H); g.globalCompositeOperation='destination-in'; g.save(); g.translate(D.x*W,D.y*H); g.scale(D.rx*W,D.ry*H); const r=g.createRadialGradient(0,0,D.in??.45,0,0,1); r.addColorStop(0,'rgba(0,0,0,1)'); r.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=r; g.fillRect(-20,-20,40,40); g.restore(); c.getContext('2d').drawImage(m,0,0); }
  o.after?.(); off.forEach(x=>x.visible=true); renderer.setViewport(old); renderer.render(scene,camera); renderer.shadowMap.autoUpdate=sh;   // 馬上畫回原本的畫面，不會閃一下
  if(o.id) saveMemory(o.id,c.toDataURL('image/jpeg',.82)); o.done?.(c); if(o.show) showPhoto(c,o.show); }

/* ---------- 相片跳出來給小朋友看 ----------
   家長 12-24 10:04：要點一下才會消失。相片還在的時候，遊戲先停在那一刻等小朋友看完（index.html 看 photoOpen()） */
let zt=x=>x, open=false; export function setText(f){ zt=f; } export const photoOpen=()=>open;
export function showPhoto(c,{text='',tilt=-3}={}){ let el=document.getElementById('wcPhoto'); if(!el){ el=document.createElement('div'); el.id='wcPhoto'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); el.tabIndex=-1; el.innerHTML='<div class="pf"><div class="pc"></div><p class="pt"></p></div><button type="button" class="pn"></button>'; document.body.append(el);
    el.addEventListener('click',()=>{ if(performance.now()-el._t>450) hidePhoto(); }); el.addEventListener('keydown',e=>{ if(e.key==='Escape') hidePhoto(); });
    const s=document.createElement('style'); s.textContent=`#wcPhoto{position:fixed;inset:0;z-index:10000;display:grid;align-content:center;justify-items:center;gap:22px;background:rgba(40,34,58,.42);opacity:0;visibility:hidden;transition:opacity .22s,visibility .22s;cursor:pointer;outline:none}#wcPhoto.on{opacity:1;visibility:visible}
#wcPhoto .pf{background:#fffdf7;padding:12px 12px 8px;border-radius:8px;box-shadow:0 14px 40px rgba(30,25,45,.45);width:min(88vw,74vh,680px);box-sizing:border-box;transform:scale(.35) rotate(var(--r));transition:transform .42s cubic-bezier(.2,1.4,.4,1)}#wcPhoto.on .pf{transform:scale(1) rotate(var(--r))}
#wcPhoto canvas{display:block;width:100%;border-radius:4px}#wcPhoto .pt{margin:9px 0 5px;text-align:center;text-wrap:balance;font:700 clamp(17px,4.5vw,27px)/1.4 Huninn,"PingFang TC",sans-serif;color:#4a3f5c}
#wcPhoto .pn{font:700 18px/1.3 Huninn,"PingFang TC",sans-serif;border:0;border-radius:99px;padding:11px 24px;background:#fffdf7;color:#4a3f5c;box-shadow:0 4px 14px rgba(30,25,45,.3);cursor:pointer}
@media(prefers-reduced-motion:reduce){#wcPhoto .pf{transition:none;transform:rotate(var(--r))}}`; document.head.append(s); }
  el.style.setProperty('--r',tilt+'deg'); el.querySelector('.pc').replaceChildren(c); el.querySelector('.pt').innerHTML=zt(text); el.querySelector('.pn').innerHTML=zt('點一下繼續'); el._t=performance.now(); void el.offsetWidth; el.classList.add('on'); el.focus({preventScroll:true}); open=true; }
export function hidePhoto(){ open=false; document.getElementById('wcPhoto')?.classList.remove('on'); }
