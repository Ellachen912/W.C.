/* 12-31 13:11 家長：比較複雜的場景，一開始用一張卡片介紹可以做什麼、怎麼玩（簡單的場景不用卡片）。
   introCard('garden',{host,zy,onClose})：第一次自動出現；之後按左上角的「？」再看。還沒做好的線寫 soon:true，會淡淡的、寫「快要開放了」。 */
import { ZY } from './zy.js?v=mayorNow1220b';
export const SCENES={ garden:{ title:'菜園可以做什麼', items:[['thumbs/garden-pick.jpg?v=1','採收'],['thumbs/garden-water.jpg?v=1','澆水',true],['thumbs/garden-flour.jpg?v=1','製麵粉',true]], how:'點一點發亮的地方' } };
const css=`
.icB{position:fixed;inset:0;z-index:60;display:grid;place-items:center;background:rgba(59,53,80,.28);pointer-events:auto;padding:16px;box-sizing:border-box;font-family:inherit}
.icC{width:min(400px,100%);max-height:100%;overflow:auto;box-sizing:border-box;background:rgba(255,255,255,.98);border-radius:26px;padding:18px 16px 16px;color:#3b3550;text-align:center;box-shadow:0 8px 30px rgba(40,30,70,.25);animation:icIn .28s ease-out}
@keyframes icIn{from{transform:translateY(16px) scale(.96);opacity:0}}
.icC h2{margin:0 0 12px;font-size:clamp(17px,5.3vw,24px);line-height:1.5;white-space:nowrap}.icT{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;position:relative}
.icT figure{margin:0;position:relative}.icT img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:18px}
.icT figcaption{font-size:clamp(15px,4.35vw,21px);font-weight:700;margin-top:7px;white-space:nowrap}.icT .soon img{opacity:.45;filter:saturate(.7)}.icT .soon figcaption{color:#8b859c}
.icT>em{position:absolute;left:67.5%;top:calc((100% - 38px)/2);transform:translate(-50%,-50%);background:#fff;border-radius:999px;padding:4px 14px;font-style:normal;font-size:15px;font-weight:600;white-space:nowrap;color:#5b546f;box-shadow:0 1px 5px rgba(0,0,0,.14)}
.icH{display:flex;align-items:center;justify-content:center;gap:12px;margin:16px 0 14px;font-size:clamp(15px,4.4vw,20px);font-weight:700;white-space:nowrap}
.icG{position:relative;width:58px;height:44px;flex:none}.icG i{position:absolute;inset:3px 8px 3px 2px;border-radius:11px;background:#a9724a;box-shadow:0 0 0 3px #ffdf94,0 0 12px 5px rgba(255,207,110,.75);animation:icGlow 2.4s ease-in-out infinite}
@keyframes icGlow{50%{box-shadow:0 0 0 3px #ffe9b8,0 0 5px 2px rgba(255,207,110,.35)}}
.icG svg{position:absolute;right:-6px;bottom:-12px;width:36px;height:36px;animation:icTap 2.4s ease-in-out infinite}@keyframes icTap{0%,30%,70%,100%{transform:translate(5px,5px)}45%,55%{transform:translate(-3px,-3px) scale(.92)}}
.icC button.icGo{font:inherit!important;font-size:22px!important;font-weight:700!important;width:100%;min-height:54px;border:0;border-radius:18px!important;background:#ff9f43!important;color:#fff!important;box-shadow:none!important;outline-offset:3px;cursor:pointer}
.icQ{position:fixed;left:max(14px,env(safe-area-inset-left));top:calc(max(14px,env(safe-area-inset-top)) + 72px);z-index:55;width:46px;height:46px;border:0;border-radius:50%;background:rgba(255,255,255,.94);color:#3b3550;font:700 24px/1 inherit;font-family:inherit;box-shadow:0 2px 8px rgba(0,0,0,.18);pointer-events:auto;cursor:pointer}
.icB .zy .c,.icQ .zy .c{display:inline-flex;align-items:center;vertical-align:middle;margin:0 .5px}
@media (prefers-reduced-motion:reduce){.icC,.icG i,.icG svg{animation:none}}
@media (max-height:480px){.icC{width:min(560px,100%);padding:12px 16px}.icT img{aspect-ratio:1.5}.icC h2{margin-bottom:8px}.icH{margin:10px 0}}`;
/* 注音：和 ui.js 的 ruby 同一種直排 */
function ruby(text,on=true){ const z=on&&ZY[text]; if(!z) return text; const zs=z.split(' '); return `<span class="zy">${[...text].map((ch,i)=>{ const y=zs[i]; if(!y) return ch; const light=y.includes('˙'), b=y.replace('˙',''), tone='ˊˇˋ'.includes(b.slice(-1))?b.slice(-1):'', body=tone?b.slice(0,-1):b; return `<span class="c"><span class="h">${ch}</span><span class="z">${light?'<b class="l">˙</b>':''}${[...body].map((s,k,A)=>`<i>${s}${tone&&k===A.length-1?`<b class="t">${tone}</b>`:''}</i>`).join('')}</span></span>`; }).join('')}</span>`; }
let styled=false;
export function introCard(name,{host=document.body,zy=true,onClose}={}){ const S=SCENES[name]; if(!S) return null; if(!styled){ styled=true; const s=document.createElement('style'); s.textContent=css; document.head.append(s); }
  const b=document.createElement('div'); b.className='icB'; b.setAttribute('role','dialog'); b.setAttribute('aria-modal','true'); b.setAttribute('aria-label',S.title);
  b.innerHTML=`<div class="icC"><h2>${ruby(S.title,zy)}？</h2><div class="icT">${S.items.map(([img,t,soon])=>`<figure class="${soon?'soon':''}"><img src="${img}" alt="${t}"><figcaption>${ruby(t,zy)}</figcaption></figure>`).join('')}${S.items.some(q=>q[2])?`<em>${ruby('快要開放了',zy)}</em>`:''}</div>
<div class="icH"><span class="icG"><i></i><svg viewBox="0 0 36 36" aria-hidden="true"><path d="M13 33c-2-4-6-8-8-11-1.300-2.200 1-4.200 3-2.600l4 3.300V7.500a2.800 2.800 0 0 1 5.600 0v8.300l1-.2c1.600-.3 2.600.4 3 1.500 1.600-.6 3 0 3.600 1.400 1.700-.4 3.200.6 3.300 2.600.2 4-.6 8.500-2.500 11.900z" fill="#ffe3c8" stroke="#3b3550" stroke-width="1.800" stroke-linejoin="round"/></svg></span><span>${ruby(S.how,zy)}</span></div><button type="button" class="icGo">${ruby('開始',zy)}</button></div>`;
  const close=()=>{ b.remove(); removeEventListener('keydown',key); onClose?.(); }, key=e=>{ if(e.key==='Escape') close(); }; b.querySelector('button').onclick=close; b.addEventListener('pointerdown',e=>e.stopPropagation()); addEventListener('keydown',key); host.append(b); b.querySelector('button').focus({preventScroll:true}); return {close,el:b}; }
/* 左上角的「？」：想再看一次 */
export function helpButton(name,o={}){ const q=document.createElement('button'); q.type='button'; q.className='icQ'; q.textContent='？'; q.setAttribute('aria-label','怎麼玩'); let open=null; q.onclick=()=>{ if(!open) open=introCard(name,{...o,onClose:()=>{ open=null; }}); }; (o.host||document.body).append(q); return q; }
