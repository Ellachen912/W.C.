/* 12-20 家長：把「盪鞦韆、下午茶、望遠鏡、跟小狗玩、摸麋鹿、看舞獅、發紅包、收賀卡、放天燈」放進同一個測試頁。
   做法：直接開真正的遊戲（index.html?dev=1…&vipgo=組名），讓市長和 Avery 馬上去做那一組；用的就是遊戲裡的程式，沒有另一份。
   新增：在下面 LIVE 加一行（組名＝visits/*.js 裡的 groups 名稱）。 */
import {LIVE as LIST,FEST,reviewUrl} from './review-list.js?v=all1224d';   // 12-22 清單搬到 review-list.js；實景改用驗收模式（review.js）
const LIVE=[{k:'handWalk',label:'走路牽手',handwalk:true,t:'mayor',lv:[3,4,5],fest:['none','xmas','cny','lantern']},
  {k:'dogFetch',label:'小狗・撿球',go:'dogFetch',t:'mayor',lv:[3,4,5],fest:['none','xmas','cny','lantern']},
  {k:'dogSnack',label:'小狗・點心時間',go:'dogSnack',t:'mayor',lv:[3,4,5],fest:['none','xmas','cny','lantern']},
  {k:'dogTug',label:'小狗・拔河',go:'dogTug',t:'mayor',lv:[3,4,5],fest:['none','xmas','cny','lantern']},
  {k:'dogBath',label:'小狗・洗澡',go:'dogBath',t:'mayor',lv:[3,4,5],fest:['none','cny','lantern']},
  {k:'dogDig',label:'小狗・挖寶',go:'dogDig',t:'mayor',lv:[3,4,5],fest:['none','xmas','cny','lantern']},
  {k:'dogHide',label:'小狗・躲貓貓',go:'dogHide',t:'mayor',lv:[3,4,5],fest:['none','xmas','cny','lantern']},
  ...LIST.filter(a=>!a.k.startsWith('dog'))];
const $=id=>document.getElementById(id);
const S={a:LIVE[1],fest:'none',lv:3};
const mk=(box,items,cur,on,dis)=>{ box.innerHTML=''; for(const [v,label] of items){ const b=document.createElement('button'); b.textContent=label; if(String(v)===String(cur)) b.className='on'; if(dis&&dis(v)) b.classList.add('dis'); b.onclick=()=>on(v); box.appendChild(b); } };
function render(){
  mk($('liveActs'),LIVE.map(a=>[a.k,a.label+(a.tag?'（'+a.tag+'）':'')]),S.a.k,k=>{ S.a=LIVE.find(x=>x.k===k); if(!S.a.fest.includes(S.fest)) S.fest=S.a.fest[0]; if(!S.a.lv.includes(S.lv)) S.lv=S.a.lv.includes(5)&&S.lv>=5?5:S.a.lv[0]; run(); });
  mk($('liveFest'),Object.entries(FEST),S.fest,v=>{ if(!S.a.fest.includes(v)) return; S.fest=v; run(); },v=>!S.a.fest.includes(v));
  mk($('liveLv'),[1,2,3,4,5].map(n=>[n,'Lv'+n]),S.lv,v=>{ if(!S.a.lv.includes(v)) return; S.lv=v; run(); },v=>!S.a.lv.includes(v));
  $('liveBriefT').textContent='目前：'+S.a.label+' · '+FEST[S.fest]+' · Lv'+S.lv+'（按右上「展開清單」換動作）';
  $('liveInfo').textContent=S.a.handwalk?'Avery 從後面走上來牽手，兩人沿著人行道一直走（會轉彎、過馬路）。鏡頭可以拖、可以捏。':'「'+S.a.label+'」· '+FEST[S.fest]+' · Lv'+S.lv+'（灰色的選項這個動作沒有）。鏡頭會自動跟著他們，手指可以轉、可以縮放。一打開兩人就在門口，走進去就開始。';
}
function run(){
  render();
  const q=new URLSearchParams({dev:'1',nl:'all',types:S.a.t,nllv:S.lv,festival:S.fest,dog:'1',_:Date.now()});
  const own=S.a.handwalk||S.a.k.startsWith('dog');   // 牽手、小狗用遊戲原本的畫面
  if(S.a.handwalk) q.set('handwalk','1'); else { q.set('clean','1'); q.set('vipgo',S.a.go); }
  const fr=$('liveFrame'); fr.src=own?'./index.html?'+q:reviewUrl(S.a,S.fest,S.lv); if(!own) return;
  /* 強制白天（遊戲晚上市長會去睡覺），遊戲載入好之後設一次 */
  let n=0; const iv=setInterval(()=>{ try{ const w=fr.contentWindow, L=w.__life&&w.__life(); if(L&&L.setNight){ L.setNight(0); if(++n>8) clearInterval(iv); } }catch(e){} if(++n>200) clearInterval(iv); },1500);
}
function mode(live){ document.body.classList.toggle('liveMode',live); $('tabStage').className=live?'':'on'; $('tabLive').className=live?'on':''; if(live&&!$('liveFrame').src) run(); }
$('tabStage').onclick=()=>mode(false); $('tabLive').onclick=()=>mode(true); $('liveAgain').onclick=run; $('liveAgain2').onclick=run;
if(location.hash.startsWith('#live')){ const k=location.hash.slice(6); const a=LIVE.find(x=>x.k===k); if(a){ S.a=a; S.fest=a.fest[0]; S.lv=a.lv[0]; } mode(true); } else render();

/* 12-20 家長：清單太長會擠掉畫面 → 「收起／展開清單」按鈕（兩個分頁共用，記住上次的選擇） */
function fold(on){ document.body.classList.toggle('fold',on); $('fold').textContent=on?'▼ 展開清單':'▲ 收起清單'; try{ localStorage.setItem('vipTestFold',on?'1':'0'); }catch(e){} }
$('fold').onclick=()=>fold(!document.body.classList.contains('fold'));
try{ fold(localStorage.getItem('vipTestFold')==='1'); }catch(e){}
