/* ★ 城市回憶錄的相片都從這裡存、從這裡拿（12-24 家長：之後開放「城市回憶錄」要用）★
   相片放在兩個地方：
   ① 小朋友自己玩的時候拍的 → 存在那一台 iPad／手機裡，名字 winston-city-memories（和遊戲存檔分開，重新開始遊戲也不會不見）。
      清除 Safari 資料會不見；匯出存檔的文字也不含相片。
   ② 備份 → 資料夾 city-v1.3/memories/，同一個代號的 .jpg，永遠都在。
   之後做回憶錄：import { MEMORIES, memoryList } from './memories.js'，memoryList() 會給全部相片，沒有①就自動用②。
   新增一張：MEMORIES 加一行，再叫 takePhoto({id,…})。 */
import * as THREE from 'three';
export const MEMORIES=[
  {id:'2026-12-31-countdown',date:'2026-12-31',title:'跨年倒數'},
  {id:'2027-01-01-photo-1',date:'2027-01-01',title:'新年大合照 第一張'},
  {id:'2027-01-01-photo-2',date:'2027-01-01',title:'新年大合照 第二張'},
  {id:'2027-01-01-photo-3',date:'2027-01-01',title:'新年大合照 第三張'},
];
const KEY='winston-city-memories', TEST=()=>{ const q=new URLSearchParams(location.search); return q.has('review')||q.has('nyday')||q.get('dev')==='1'; }, key=()=>KEY+(TEST()?'-test':'');   // 測試頁存在另一個名字，不會蓋掉小朋友的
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
  o.after?.(); off.forEach(x=>x.visible=true); renderer.setViewport(old); renderer.render(scene,camera); renderer.shadowMap.autoUpdate=sh;   // 馬上畫回原本的畫面，不會閃一下
  if(o.id) saveMemory(o.id,c.toDataURL('image/jpeg',.82)); o.done?.(c); if(o.show) showPhoto(c,o.show); }

/* ---------- 相片跳出來給小朋友看 ---------- */
let zt=x=>x, timer=0; export function setText(f){ zt=f; }
export function showPhoto(c,{text='',sec=3,big=false,tilt=-3}={}){ let el=document.getElementById('wcPhoto'); if(!el){ el=document.createElement('div'); el.id='wcPhoto'; document.body.append(el);
    const s=document.createElement('style'); s.textContent=`#wcPhoto{position:fixed;left:50%;top:calc(76px + env(safe-area-inset-top));z-index:9998;pointer-events:none;background:#fffdf7;padding:10px 10px 6px;border-radius:6px;box-shadow:0 10px 30px rgba(30,25,45,.38);transform:translateX(-50%) scale(.3) rotate(var(--r));opacity:0;transition:transform .38s cubic-bezier(.2,1.5,.4,1),opacity .2s;width:min(66vw,42vh,330px)}
#wcPhoto.xl{width:min(84vw,58vh,520px)}#wcPhoto.on{transform:translateX(-50%) scale(1) rotate(var(--r));opacity:1}#wcPhoto canvas{display:block;width:100%;border-radius:3px}#wcPhoto p{margin:6px 0 4px;text-align:center;font:700 19px/1.3 Huninn,"PingFang TC",sans-serif;color:#4a3f5c}
@media(prefers-reduced-motion:reduce){#wcPhoto{transition:opacity .2s}}`; document.head.append(s); }
  el.classList.remove('on'); el.classList.toggle('xl',big); el.style.setProperty('--r',tilt+'deg'); el.replaceChildren(c); const p=document.createElement('p'); p.innerHTML=zt(text); el.append(p); void el.offsetWidth; el.classList.add('on'); clearTimeout(timer); timer=setTimeout(()=>el.classList.remove('on'),sec*1000/(window.__review?.speed||1)); }
export function hidePhoto(){ document.getElementById('wcPhoto')?.classList.remove('on'); }
