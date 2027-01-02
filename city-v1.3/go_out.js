/* 階段15：帶主角出去玩（家長 12-24）。第一步只有介面：
   ・建築卡上的「去這裡玩」按鈕、「帶小狗一起去」打勾
   ・右上角三顆木星：每天補滿，美食店、便利商店、文具店用 0.5 顆、其他用 1 顆（程式用整數記：一顆＝2，總共 6）
   ・市政廳 Lv4 第一次開放的說明卡片和指引；家長頁可以手動補滿
   主角還不會跳過去：之後把 onGo(pid,{dog}) 接上 life.js 就好。
   規則：專案《Winston City 階段15 按鈕帶主角出去玩》。文字全部要有注音，新句子加在 zy.js 最後面。 */
import { placeOf } from './go_places.js?v=planet0102d';
export const HALL_LV=4, FULL=2;   // 12-31 家長：每天只有一顆木星（程式記兩個 0.5）
/* 已經接好遊玩動作的地方才放按鈕（go_places.js 的地方表）。*/
const READY=r=>!!placeOf(r.t,r.lv);
const DEMO=typeof location!=='undefined'&&new URLSearchParams(location.search).has('goout');   // 示範網址固定白天，家長半夜也能看
import { SB as SBX } from './data.js?v=m1211';   // SB.play＝遊玩模式：不限木星、不管幾點、市政廳幾級都能玩
const NIGHT=()=>{ const d=new Date(), m=d.getHours()*60+d.getMinutes(); return !DEMO&&!SBX.play&&(m>=21*60+30||m<7*60); };
/* 12-24 18:07～18:09 家長：蓋好的建築都有「去這裡玩」，包含一開始開放的三個；不分群組，每一棟各自獨立。
   用幾個 0.5 顆：三個開放的地方不用木星、美食區和便利商店、文具店 0.5 顆、其他 1 顆 */
const FREE=['plaza','hall','mayor'], FOOD=['breakfast','bakery','icecream','burger','japanese','donut','boba','hotpot','nightmarket'];
const SMALL=['conv','stationery'];   // 12-24 家長：便利商店、文具店（半格）也用 0.5 顆
export const costOf=t=>FREE.includes(t)?0:FOOD.includes(t)||SMALL.includes(t)?1:2;
/* 不適合玩的地方：一樣有按鈕，按了說明為什麼，不扣木星、主角不會去（一句話、給 7 歲小朋友看，要有注音） */
export const NO={ power:'這裡有很強的電，很危險。', water:'這裡的水池很深，很危險。', sewage:'這裡的水髒髒的，不能玩。', agri:'這裡在做吃的東西，要保持乾淨，不能進去玩。',
  hospital:'生病的人要安靜休息。', clinic:'生病的人要安靜休息。', firedept:'消防員要準備去救火。', firestation:'消防員要準備去救火。', police:'警察正在忙著工作。', policebox:'警察正在忙著工作。',
  home:'這是別人的家，不能隨便進去。' };
/* 第一次指引先帶去這些比較好玩的地方 */
const FUN=[...FOOD];   // 01-01 家長：「點這裡試試看」放在早餐店；沒蓋早餐店就換其他已經能玩的店

const CSS=`
.goR{display:flex;flex-direction:column;align-items:flex-end;gap:8px}
#goPill{border:0;font:inherit;color:var(--ink);background:var(--card);border-radius:20px;padding:6px 14px 9px;box-shadow:0 6px 18px rgba(59,53,80,.12);cursor:pointer;text-align:center}
#goPill[hidden]{display:none}body:has(.tree) #goPill,body:has(.sheet.tall.on) #goPill,body:has(.sheet.pw.on) #goPill{display:none}#goPill b{display:block;font-size:16px;margin-bottom:3px;white-space:nowrap}
.goJ{display:flex;gap:7px;justify-content:center}.goJ svg{width:42px;height:42px;display:block;overflow:visible}
body.goOn #sndBtn{top:calc(max(14px,env(safe-area-inset-top)) + 162px)}
@media(max-width:600px){#goPill{padding:5px 7px 7px;border-radius:16px}#goPill b{font-size:12px}#goPill .goJ{gap:5px}#goPill .goJ svg{width:31px;height:31px}body.goOn #vipNow{width:200px;max-width:calc(100vw - 178px)}body.goOn #sndBtn{top:calc(max(14px,env(safe-area-inset-top)) + 142px)}body.goOn #leaveB{top:calc(max(14px,env(safe-area-inset-top)) + 192px)}}
.goBox{background:#eef8fd;border-radius:16px;padding:10px 12px;margin:8px 0}.sheet .goBox .go{margin-top:0;min-height:54px;font-size:21px;font-weight:700}
.goDog{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;margin-bottom:8px;padding:4px 12px;border:3px solid #d7dbe6;border-radius:16px;background:#fff;font:inherit;font-size:17px;font-weight:600;color:var(--ink);cursor:pointer;text-align:left}.goDog>span:not(.bx){white-space:nowrap}.goBox{container-type:inline-size}.goBox .goDog{font-size:13px;padding:4px 5px;gap:6px}.goBox .goDog img{display:none}@container(min-width:290px){.goBox .goDog{font-size:16px;padding:4px 8px;gap:8px}}@container(min-width:330px){.goBox .goDog img{display:block}}@media(max-width:600px){.goM .goDog{font-size:min(16px,4.1vw);padding:4px 8px;gap:8px}}
.goDog .bx{width:32px;height:32px;flex:none;border-radius:9px;border:3px solid #8d86a6;display:grid;place-items:center}.goDog .bx svg{width:20px;height:20px;opacity:0}.goDog img{height:42px;margin-left:auto}
.goDog[aria-checked=true]{border-color:var(--accent);background:#fff4e6}.goDog[aria-checked=true] .bx{background:var(--accent);border-color:var(--accent)}.goDog[aria-checked=true] .bx svg{opacity:1}
.goHint{animation:goP 1.6s ease-in-out infinite}@keyframes goP{50%{box-shadow:0 0 0 9px rgba(255,159,67,.3)}}
#goSay{position:fixed;left:50%;top:max(96px,22%);transform:translateX(-50%);z-index:20;background:#fff;color:var(--ink);border-radius:22px;padding:14px 22px;font-size:24px;font-weight:700;line-height:1.9;text-align:center;box-shadow:0 10px 30px rgba(59,53,80,.32);width:max-content;max-width:94vw;box-sizing:border-box}
#goSay[hidden]{display:none}#goSay .eq{white-space:nowrap}#goSay div{text-wrap:balance}@media(max-width:600px){#goSay{font-size:min(20px,4.9vw);padding:12px 14px;top:230px}}
#goTip{position:fixed;z-index:6;transform:translate(-50%,-100%);background:var(--accent);color:#fff;border-radius:18px;padding:8px 16px;font-size:21px;font-weight:700;white-space:nowrap;pointer-events:none;box-shadow:0 5px 16px rgba(59,53,80,.3)}
#goTip[hidden]{display:none}#goTip::after{content:"";position:absolute;left:50%;bottom:-10px;transform:translateX(-50%);border:11px solid transparent;border-bottom:0;border-top-color:var(--accent)}
body:has(.lvup) #goTip,body:has(.lvup) #goSay,body.nyshow #goPill{display:none}
.goC{width:min(400px,100%);background:#fff;border-radius:28px;padding:22px 18px 18px;box-sizing:border-box;text-align:center;display:flex;flex-direction:column;min-height:min(560px,86vh);box-shadow:0 12px 40px rgba(0,0,0,.35)}
.goC h3{font-size:25px;line-height:1.7;margin:0;text-wrap:balance}.goC p{font-size:19px;line-height:2;margin:2px 0;text-wrap:balance}
.goPic{flex:1;display:flex;align-items:center;justify-content:center;gap:10px;padding:8px 0}.goPic img{width:128px;height:128px;object-fit:contain}.goPic .goJ svg{width:76px;height:76px}.goPic .goJ{gap:16px}
.goM{background:#eef8fc;border-radius:22px;padding:10px 14px 14px;width:100%;box-sizing:border-box}.goM img{height:104px}.goM .two{display:flex;justify-content:center}.goM .two img+img{width:96px;height:88px;align-self:end}.goM .goDog{justify-content:center;margin:0}.goM .off{opacity:.18}
.goFake{display:grid;place-items:center;min-height:52px;border-radius:18px;background:var(--accent);color:#fff;font-size:22px;font-weight:700}
.goRule{display:grid;gap:10px;width:100%}.goRule>div{display:grid;grid-template-columns:66px 1fr 54px;align-items:center;gap:8px;background:#eef8fc;border-radius:20px;padding:8px 12px;text-align:left;font-size:20px;font-weight:700;line-height:2}.goRule img{width:64px;height:64px}.goRule svg{width:50px;height:50px;overflow:visible}
.goDots{display:flex;gap:8px;justify-content:center;margin:6px 0 12px}.goDots u{width:11px;height:11px;border-radius:9px;background:#d7dbe6}.goDots .on{background:var(--accent)}
.goNav{display:flex;gap:10px}.goNav button{flex:1;border:0;border-radius:18px;min-height:54px;padding:0 6px;font:inherit;font-size:19px;font-weight:700;color:#fff;background:var(--accent);cursor:pointer;white-space:nowrap}.goNav .bk{flex:.8;background:#eef1f7;color:var(--ink);font-size:17px;font-weight:400}
@media(prefers-reduced-motion:reduce){.goHint{animation:none}}`;

/* 一顆木星：left＝還剩幾個 0.5（0、1、2）。用掉的地方：土黃色虛線、裡面淡黃，不要全白（家長 12-24 17:45） */
const BANDS=['#f1dcc0','#d8a064','#f4e6cf','#c98a55','#ecc79c','#b87a4a','#f0d9b8','#cf9560']; let uid=0;
export function planet(left){ const id='goj'+(uid++), body=BANDS.map((c,i)=>`<rect x="-44" y="${-44+i*11}" width="88" height="11.6" fill="${c}"/>`).join('')+'<ellipse cx="14" cy="13" rx="13" ry="7" fill="#c4573a"/>';
  const half=(k,on)=>{ const arc=k?'M0-44A44 44 0 0 1 0 44':'M0-44A44 44 0 0 0 0 44';
    return on?`<clipPath id="${id}${k}"><path d="${arc}Z"/></clipPath><g clip-path="url(#${id}${k})">${body}</g><path d="${arc}" fill="none" stroke="#a9743f" stroke-width="3"/>`:`<path d="${arc}Z" fill="#f7e7bd" stroke="#b98f4a" stroke-width="3.5" stroke-dasharray="8 7"/>`; };
  return `<svg viewBox="-48 -48 96 96" aria-hidden="true">${half(0,left>=1)}${half(1,left>=2)}</svg>`; }
const row=p=>`<span class="goJ">${[0].map(i=>planet(Math.max(0,Math.min(2,p-i*2)))).join('')}</span>`;
const num=p=>p/2+' 顆', TICK='<span class="bx"><svg viewBox="0 0 24 24"><path d="M4 13l5 5L20 6" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';

/* c：{S,SB,save,todayKey,bestLv,nameOfT,text（加注音）,setHi,flyTo,plotPos,camera,isMoving,thumb} */
export function createGoOut(c){
  const {S,SB,text}=c, $=i=>document.getElementById(i);
  document.head.append(Object.assign(document.createElement('style'),{textContent:CSS}));
  const mk=(tag,id)=>{ const e=document.createElement(tag); e.id=id; e.hidden=true; if(tag==='button') e.type='button'; return e; };
  const stars=$('bStars'), right=document.createElement('div'), pill=mk('button','goPill'), say=mk('div','goSay'), tip=mk('div','goTip'); right.className='goR'; stars.replaceWith(right); right.append(stars,pill); say.setAttribute('role','status'); document.body.append(say,tip);

  /* ---- 今天的三顆木星（跟著存檔走；換日就補滿） ---- */
  const go=()=>{ const g=S.go||(S.go={d:'',left:FULL,dog:false,seen:0,dogSeen:0,done:0}), t=c.todayKey(); if(g.d!==t){ g.d=t; g.left=FULL; c.save(); } return g; };
  const open=()=>SB.play||c.bestLv(S.b,'hall')>=HALL_LV, built=()=>Object.keys(S.b).filter(p=>costOf(S.b[p].t)&&!NO[S.b[p].t]), ready=()=>open()&&built().length>0;
  const dogOK=()=>false;   // 12-31 家長：先不帶小狗
  let shown='';
  function refresh(){ const on=ready(); document.body.classList.toggle('goOn',on); pill.hidden=!on; if(!on) return; const g=go(), k=g.left+'|'+S.zy; if(k===shown) return; shown=k; pill.innerHTML=`<b>${text('今天出去玩')}</b>${row(g.left)}`; pill.setAttribute('aria-label',`今天出去玩，還有 ${num(g.left)}木星，點一下看說明`); }
  let sayT=0; function tell(...L){ say.innerHTML=L.map(t=>`<div${t.includes('＝')?' class="eq"':''}>${text(t)}</div>`).join(''); say.hidden=false; clearTimeout(sayT); sayT=setTimeout(()=>say.hidden=true,4200); }

  /* ---- 建築卡 ---- */
  function cardHtml(pid){ const r=S.b[pid]; if(!r||!open()||!(READY(r)||NO[r.t])) return ''; const g=go();
    return `<div class="goBox">${dogOK()&&!NO[r.t]?`<button class="goDog" id="goDog" type="button" role="checkbox" aria-checked="${!!g.dog}">${TICK}<span>${text('帶小狗一起去')}</span><img src="thumbs/dog.png?v=1" alt=""></button>`:''}<button class="go${g.done||NO[r.t]||!costOf(r.t)?'':' goHint'}" id="goGo" type="button">${text('去這裡玩')}</button></div>`; }
  function wire(pid){ const b=$('goGo'); if(!b) return; endTip(); const g=go(), d=$('goDog');
    if(d) d.onclick=()=>{ g.dog=!g.dog; d.setAttribute('aria-checked',String(g.dog)); c.save(); };
    b.onclick=()=>press(pid);
    if(d&&g.seen&&!g.dogSeen) intro([DOG]); }   // 說明看過以後才養小狗：第一次看到打勾時補教一次
  function press(pid){ const g=go(), r=S.b[pid], cost=SB.play?0:costOf(r.t), name=c.nameOfT(r.t);
    if(NO[r.t]){ tell('這裡不適合玩。',NO[r.t]); return; }
    if(NIGHT()){ tell('太晚了，','明天再出來玩'); return; }
    if(cost&&!g.left){ tell('今天已經很累了，','明天再出來玩'); return; }
    if(g.left<cost){ tell(name+'要 1 顆，','現在只有 0.5 顆，','可以去美食店'); return; }
    const ok=api.onGo?.(pid); if(ok==='rain'){ tell('下雨了，','雨停再出來玩'); return; }
    if(!ok){ tell('市長正在忙，','等一下再去'); return; }
    g.left-=cost; g.done=1; c.save(); refresh(); $('goGo')?.classList.remove('goHint');
    c.closeSheet(); c.setHi([]); }   // 01-01 家長：不出現計算式
  function refill(){ go().left=FULL; c.save(); refresh(); }

  /* ---- 說明卡片 ---- */
  const im=t=>`<img src="${c.thumb(t)}" alt="">`;
  const DOG={id:'dog',h:'想帶小狗一起去嗎？',p:'打勾，小狗就一起去。',g:()=>{ const on=!!go().dog; return `<div class="goM"><div class="two">${im('zoo')}<img src="thumbs/dog.png?v=1" alt="" class="${on?'':'off'}"></div><button class="goDog" type="button" role="checkbox" aria-checked="${on}">${TICK}<span>${text('帶小狗一起去')}</span></button><p>${text(on?'不用多花木星。':'小狗留在家裡。')}</p></div>`; }};
  const pages=()=>[
    {h:'可以出去玩了！',p:'市長和 Avery 想去你蓋的地方玩。',g:()=>im('zoo')+im('park')},
    {h:'點一棟蓋好的建築',p:'再按「去這裡玩」。',g:()=>`<div class="goM" style="width:auto">${im('zoo')}<span class="goFake">${text('去這裡玩')}</span></div>`},
    ...(dogOK()?[DOG]:[]),
    {h:'每天有一顆木星',p:'去玩會用掉木星。',g:()=>`<div class="goRule"><div>${im('zoo')}<span>${text('動物園')}<br>${text('用 1 顆')}</span>${planet(2)}</div><div>${im('bakery')}<span>${text('小店')}<br>${text('用 0.5 顆')}</span>${planet(1)}</div></div>`},
    {h:'用完就休息',p:'明天又有一顆木星！',g:()=>row(FULL)}];
  let card=null;
  function intro(P=pages(),first=false){ if(card) return; let i=0; card=document.createElement('div'); card.className='lvup'; card.setAttribute('role','dialog'); card.setAttribute('aria-modal','true'); card.setAttribute('aria-labelledby','goH'); document.body.append(card);
    const draw=()=>{ const p=P[i], last=i===P.length-1; card.innerHTML=`<div class="goC"><h3 id="goH">${text(p.h)}</h3><p>${text(p.p)}</p><div class="goPic">${p.g()}</div>${P.length>1?`<div class="goDots">${P.map((_,k)=>`<u class="${k===i?'on':''}"></u>`).join('')}</div>`:''}<div class="goNav">${i?`<button class="bk" type="button" data-d="-1">${text('上一頁')}</button>`:''}<button type="button" data-d="1">${text(last?(first?'開始玩':'好了'):'下一頁')}</button></div></div>`;
      if(p.id==='dog'){ go().dogSeen=1; const d=card.querySelector('.goDog'); d.onclick=()=>{ const g=go(); g.dog=!g.dog; c.save(); draw(); card.querySelector('.goDog').focus({preventScroll:true}); $('goDog')?.setAttribute('aria-checked',String(g.dog)); }; }
      card.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{ i+=+b.dataset.d; if(i<P.length){ draw(); return; } card.remove(); card=null; const g=go(); if(P.length>1) g.seen=1; c.save(); if(first) startTip(); });
      card.querySelector('[data-d="1"]').focus({preventScroll:true}); };
    draw(); }
  pill.onclick=()=>intro();

  /* ---- 第一次帶著玩：飛到一棟可以去的建築，寫「點這裡試試看」 ---- */
  let tipPid=null;
  function startTip(){ const L=built().filter(p=>READY(S.b[p])); if(!L.length||go().done) return; const rk=p=>{ const i=FUN.indexOf(S.b[p].t); return i<0?99:i; }; tipPid=L.sort((a,b)=>rk(a)-rk(b))[0]; c.setHi([tipPid]); c.flyTo(c.plotPos(tipPid,S.b[tipPid]),S.b[tipPid].t,tipPid); tip.innerHTML=text('點這裡試試看'); requestAnimationFrame(tipTick); }
  function endTip(){ if(tipPid==null) return; tipPid=null; tip.hidden=true; c.setHi([]); }
  function tipTick(){ if(tipPid==null) return; const r=S.b[tipPid]; if(!r||c.isMoving()){ endTip(); return; } const p=c.plotPos(tipPid,r), v=c.camera.position.clone().set(p.x,2.6,p.z).project(c.camera); const on=v.z<1&&Math.abs(v.x)<.95&&Math.abs(v.y)<.95; tip.hidden=!on; if(on){ tip.style.left=(v.x+1)/2*innerWidth+'px'; tip.style.top=(1-v.y)/2*innerHeight+'px'; } requestAnimationFrame(tipTick); }

  /* 每秒看一次：換日補滿、升到 Lv4 後找空檔出說明（正在蓋、搬家、開著卡片、別的活動卡片時不出現） */
  let calm=0;
  setInterval(()=>{ refresh(); const g=S.go; if(!ready()||SB.on||g?.seen||card||window.__review||document.body.matches('.clean,.nyshow')||document.querySelector('.lvup,.sheet.on,.tree')||c.isMoving()){ calm=0; return; } if(++calm>=4) intro(pages(),true); },1000);
  const api={cardHtml,wire,refresh,refill,open,left:()=>num(go().left),onGo:null}; return api;
}
