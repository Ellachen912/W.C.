/* 12-26 08:08 家長：整個遊戲的背景音樂（鋼琴，104 秒循環）。很小聲，墊在後面。
   ・第一次碰螢幕以後才開始（iPad 規定）；右上角喇叭關掉就停；切到別的 App 就暫停，回來接著播。
   ・別的聲音在響時自己讓開：音樂廳、飛天雪橇有自己的音樂 → 完全安靜；點建築的音效 → 變小聲。
   ・邊播邊讀檔，不用把整首解開放在記憶體。音量改 LEVEL。 */
import * as AMB from './ambient.js?v=sl1';
const LEVEL=.17; let el=null, g=null, want=0, last=-1;
const on=()=>!AMB.isMuted()&&!document.hidden;
function start(){ const A=AMB.audioOut(); if(!A||!on()) return;
  if(!el){ el=new Audio('./sfx/bgm-golden-sunset.mp3?v=1'); el.loop=true; el.preload='auto'; el.setAttribute('playsinline',''); g=A.ctx.createGain(); g.gain.value=0; A.ctx.createMediaElementSource(el).connect(g); g.connect(A.master); }
  if(el.paused) el.play().catch(()=>{}); }
for(const ev of ['pointerup','touchend','click','keydown']) document.addEventListener(ev,start,{passive:true});   // iPad 要在手指放開的那一刻才准播；沒播成下次碰再試
const sync=()=>{ if(on()) start(); else el?.pause(); };
document.addEventListener('visibilitychange',sync); addEventListener('pagehide',()=>el?.pause()); AMB.onMute(sync);
/* 每一格叫一次。quiet：音樂廳在響 */
export function bgmTick(quiet){ if(!g) return; const other=quiet||AMB.sleighOn(); want=other?0:AMB.busyLeft()>1||AMB.ducked()?LEVEL*.3:LEVEL; if(want===last) return;
  const t=AMB.audioOut().ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(want,t,last<0?1.6:want>last?1.2:.25); last=want; }
window.__bgm=()=>({playing:!!el&&!el.paused,t:el?+el.currentTime.toFixed(1):0,gain:g?+g.gain.value.toFixed(3):0,want});
