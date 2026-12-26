/* 12-26 08:08 家長：整個遊戲的背景音樂（鋼琴，104 秒循環）。小聲，墊在後面。
   ・第一次碰螢幕以後才開始（iPad、iPhone 規定）；右上角喇叭關掉就停；切到別的 App 就暫停，回來接著播。
   ・別的聲音在響時自己讓開：音樂廳、飛天雪橇有自己的音樂 → 完全安靜；點建築的音效 → 變小聲。
   ・12-26 10:27 家長在手機上聽不到：改成和點建築的音效同一種播法（整首讀進來再播），不靠 <audio>；
     並且在手指放開時再叫醒一次聲音（iPhone 只認「放開」，不認「按下」）；音量 .17 → .34。
   ・12-26 11:47 家長：太小聲 → .34 → .9（量起來大聲 7 分貝，比點建築的音效再大一點點；音效響時音樂會自己變小）。
   音量改 LEVEL。 */
import * as AMB from './ambient.js?v=sl1';
let LEVEL=.9; let src=null, g=null, want=0, last=-1, loading=false, buf=null, tries=0, err='';
function start(){ AMB.unlock(); const A=AMB.audioOut(); if(!A) return;
  if(A.ctx.state!=='running'&&!document.hidden) A.ctx.resume().catch(()=>{});
  if(!g){ g=A.ctx.createGain(); g.gain.value=0; g.connect(A.master); }
  if(!buf){ if(loading||tries>5) return; loading=true; tries++;
    fetch('./sfx/bgm-golden-sunset.mp3?v=2').then(r=>{ if(!r.ok) throw Error(r.status); return r.arrayBuffer(); }).then(b=>new Promise((ok,no)=>A.ctx.decodeAudioData(b,ok,no))).then(b=>{ buf=b; loading=false; play(A); }).catch(e=>{ err=String(e); loading=false; console.warn('背景音樂載入失敗',e); }); }
  else play(A); }
function play(A){ if(src) return; src=A.ctx.createBufferSource(); src.buffer=buf; src.loop=true; src.connect(g); src.start(); }
for(const ev of ['pointerup','touchend','click','keydown']) document.addEventListener(ev,start,{passive:true,capture:true});
/* 每一格叫一次。quiet：音樂廳在響 */
export function bgmTick(quiet){ if(!src) return; const other=quiet||AMB.sleighOn(); want=other?0:AMB.busyLeft()>1||AMB.ducked()?LEVEL*.3:LEVEL; if(want===last) return;
  const t=AMB.audioOut().ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(want,t,last<0?1.2:want>last?1.2:.25); last=want; }
/* 測試用：網址加 snd=1，畫面下方寫出聲音現在卡在哪一步（家長截圖給我看） */
if(new URLSearchParams(location.search).get('snd')==='1'){ const d=document.createElement('div'); d.style.cssText='position:fixed;left:8px;right:8px;top:50%;z-index:99;padding:8px 12px;border-radius:10px;background:rgba(30,30,45,.85);color:#fff;font:14px/1.6 system-ui;pointer-events:none;white-space:pre-wrap'; document.body.appendChild(d); d.style.top='38%';
  const box=document.createElement('div'); box.style.cssText='position:fixed;left:8px;right:8px;top:calc(38% + 128px);z-index:100;display:flex;gap:8px'; document.body.appendChild(box);
  [['1',.34],['2',.6],['3',.9],['4',1.3]].forEach(([n,v])=>{ const b=document.createElement('button'); b.type='button'; b.dataset.v=v; b.textContent='音量 '+n; b.style.cssText='flex:1;min-height:54px;border:3px solid #fff;border-radius:16px;font:700 18px system-ui;color:#3b3550;background:#fff'; const paint=()=>{ for(const x of box.children) x.style.background=+x.dataset.v===LEVEL?'#ffb35c':'#fff'; }; b.onclick=()=>{ LEVEL=v; paint(); }; box.appendChild(b); paint(); });
  let an=null,data,peak=0,touch=0;
  document.addEventListener('touchend',()=>touch++,true);
  setInterval(()=>{ const A=AMB.audioOut(); if(A&&g&&!an){ an=A.ctx.createAnalyser(); an.fftSize=1024; data=new Uint8Array(1024); A.master.connect(an); } if(an){ an.getByteTimeDomainData(data); peak=0; for(const v of data) peak=Math.max(peak,Math.abs(v-128)); }
    d.textContent=`聲音檢查（請截圖給 Claude）\n點了 ${touch} 下｜遊戲喇叭：${AMB.isMuted()?'關':'開'}\n聲音系統：${A?A.ctx.state:'還沒開始'}｜模式：${navigator.audioSession?.type||'沒有'}\n音樂檔：${buf?'讀好了':loading?'讀取中':err||'還沒讀'}｜播放：${src?'有':'沒有'}｜音量 ${g?g.gain.value.toFixed(2):0}｜輸出 ${peak}`; },400); }
window.__bgm=()=>({playing:!!src,ctx:AMB.audioOut()?.ctx.state,gain:g?+g.gain.value.toFixed(3):0,want,err});
