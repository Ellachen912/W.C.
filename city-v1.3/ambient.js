/* 建築環境音（家長 12-05 08:33：1～6 條規則都要，第 7 條家長音量設定不用）
   1. 同一時間只播一棟：鏡頭看著的、離畫面中心最近的那一棟；換棟時舊的淡出 0.5 秒、新的再淡入。
   2. 拉遠就安靜：超過距離淡成 0；看全城時只剩很小聲的海浪、鳥叫。
   3. 不會一直響：每 6～12 秒才響一下；同一個聲音 30 秒內最多一次（點建築的聲音也是，見 tapOk）。
   4. 音量偏小、有上限（master 上限＋壓縮器）；警笛、救護車用圓圓軟軟的 sine，不用尖的 square。
   5. 不蓋掉其他聲音：點建築、升級慶祝、船、飛機、音樂廳響的時候，環境音先降下來（duck）。
   6. 可以關：右上角喇叭按鈕（記在 localStorage）；手機第一次觸碰前不出聲；「減少動態」預設只關環境音；切到背景自動停。
   全部用 WebAudio 即時合成，不用音檔。 */
import { activeFestival } from './festival.js';
const XMAS_TAP=new Set(['plaza','hall','mayor']), XMAS_SMP=null;   // 12-11 家長：聖誕期間點市民廣場、市長的家、市政廳 → 聖誕音樂安靜段
const KEY='wc_sound', KEY_AMB='wc_amb';
let ctx=null, master=null, comp=null, noiseBuf=null, ambG=null, bgG=null;
let muted=false, ambOn=true;
try{ muted=localStorage.getItem(KEY)==='off'; const a=localStorage.getItem(KEY_AMB); ambOn=a?a==='on':!matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){}
window.__wcMuted=muted;
const listeners=[];
export const isMuted=()=>muted;
export function onMute(f){ listeners.push(f); }
export function setMuted(m){ muted=!!m; window.__wcMuted=muted; session(); try{ localStorage.setItem(KEY,muted?'off':'on'); }catch(e){}
  if(master&&ctx) master.gain.setTargetAtTime(muted?0:1,ctx.currentTime,.08); listeners.forEach(f=>f(muted)); }

/* 12-26 11:16 家長：iPhone 聽不到音樂。iPhone、iPad 開靜音模式時，網頁遊戲的聲音預設會一起被關掉（影片、音樂 App 不會）。
   改成跟音樂 App 一樣：遊戲的喇叭開著就有聲音；要安靜就按遊戲裡的喇叭，這時也不佔用手機的聲音。iOS 17 以上才有，其他裝置略過 */
const session=()=>{ try{ if(navigator.audioSession) navigator.audioSession.type=muted?'auto':'playback'; }catch(e){} };
export function unlock(){ if(ctx){ if(ctx.state!=='running'&&!document.hidden) ctx.resume().catch(()=>{}); return; }
  const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return;
  session(); ctx=new AC(); comp=ctx.createDynamicsCompressor(); comp.threshold.value=-24; comp.ratio.value=6; comp.connect(ctx.destination);
  master=ctx.createGain(); master.gain.value=muted?0:1; master.connect(comp);
  duckG=ctx.createGain(); duckG.gain.value=1; duckG.connect(master);
  ambG=ctx.createGain(); ambG.gain.value=0; ambG.connect(duckG);
  bgG=ctx.createGain(); bgG.gain.value=0; bgG.connect(duckG);
  noiseBuf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate); const d=noiseBuf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
  preloadAll(); }   // 12-06 家長：點了要馬上響 → 第一次碰螢幕就把所有音效先載好
document.addEventListener('pointerdown',unlock,{passive:true}); document.addEventListener('keydown',unlock);
document.addEventListener('visibilitychange',()=>{ if(!ctx) return; if(document.hidden) ctx.suspend().catch(()=>{}); else ctx.resume().catch(()=>{}); });

/* ---- 5. 讓位：別的聲音響的時候，環境音降到 15%，結束後 1 秒回來 ---- */
let duckG=null, duckUntil=0;
export const audioOut=()=>ctx&&{ctx,master}, ducked=()=>!!ctx&&ctx.currentTime<duckUntil, sleighOn=()=>!!sleighSrc;   // 背景音樂（bgm.js）用
export function duck(sec=2){ if(!ctx) return; const now=ctx.currentTime, end=Math.max(duckUntil,now+sec); duckUntil=end;
  duckG.gain.cancelScheduledValues(now); duckG.gain.setTargetAtTime(.15,now,.08); duckG.gain.setTargetAtTime(1,end,.35); }

/* ---- 3. 同一個聲音 30 秒內最多一次（點建築的聲音也用這個） ---- */
const lastPlay=new Map();
export function tapOk(key,sec=30){ const now=performance.now()/1000, l=lastPlay.get(key); if(l!=null&&now-l<sec) return false; lastPlay.set(key,now); return true; }

/* ---- 合成小工具（out 是要接到的 gain） ---- */
function env(g,t,a,peak,hold,rel){ g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(peak,t+a); g.gain.setValueAtTime(peak,t+a+hold); g.gain.exponentialRampToValueAtTime(.0005,t+a+hold+rel); return t+a+hold+rel; }
function osc(out,type,f,t,a,peak,hold,rel,f2,lp){ const o=ctx.createOscillator(), g=ctx.createGain(); o.type=type; o.frequency.setValueAtTime(f,t); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t+a+hold+rel*.6);
  let n=o; if(lp){ const fl=ctx.createBiquadFilter(); fl.type='lowpass'; fl.frequency.value=lp; o.connect(fl); n=fl; } n.connect(g); g.connect(out); const end=env(g,t,a,peak,hold,rel); o.start(t); o.stop(end+.05); return o; }
function noise(out,t,a,peak,hold,rel,type='lowpass',f=800,q=.7,f2){ const s=ctx.createBufferSource(), fl=ctx.createBiquadFilter(), g=ctx.createGain(); s.buffer=noiseBuf; s.loop=true;
  fl.type=type; fl.frequency.setValueAtTime(f,t); if(f2) fl.frequency.exponentialRampToValueAtTime(f2,t+a+hold+rel); fl.Q.value=q; s.connect(fl); fl.connect(g); g.connect(out); const end=env(g,t,a,peak,hold,rel); s.start(t,Math.random()); s.stop(end+.05); }
function vib(o,t,rate,depth,dur){ const l=ctx.createOscillator(), g=ctx.createGain(); l.frequency.value=rate; g.gain.value=depth; l.connect(g); g.connect(o.frequency); l.start(t); l.stop(t+dur); }

/* ---- 真的錄音（家長 12-05 13:02 從 Pixabay 下載，放 sfx/；不用標註出處，感謝名單有寫） ---- */
const SFX_V='12', bufs=new Map(), loading=new Map();
function load(name){ if(bufs.has(name)||loading.has(name)||!ctx) return; loading.set(name,1);
  fetch('./sfx/'+name+'.mp3?v='+SFX_V).then(r=>r.arrayBuffer()).then(a=>new Promise((ok,no)=>ctx.decodeAudioData(a,ok,no))).then(b=>bufs.set(name,b)).catch(()=>{}).finally(()=>loading.delete(name)); }
function playBuf(out,name,t,gain=1,rate=1){ const b=bufs.get(name); if(!b){ load(name); return false; }
  const s=ctx.createBufferSource(), g=ctx.createGain(); s.buffer=b; s.playbackRate.value=rate; g.gain.value=gain; s.connect(g); g.connect(out); s.start(t); return b.duration/rate; }
/* smp('檔名',音量)：變成一個「聲音」；names 給預先載入用 */
const smp=(name,gain=1,again)=>{ const f=(o,t)=>{ const ok=playBuf(o,name,t,gain); if(ok&&again) playBuf(o,name,t+again,gain*.8); return ok&&again?Math.max(ok,again+ok):ok; }; f.names=[name]; return f; };
/* 點建築的招牌聲（船、直升機、飛機）：不經過環境音的讓位，但靜音鍵一樣有效 */
export function playOnce(name,gain=.8,delay=0,tries=0){ if(!ctx||muted) return; const b=bufs.get(name); if(!b){ load(name); if(tries<8) setTimeout(()=>playOnce(name,gain,0,tries+1),Math.max(400,delay*1000)); return; }
  if(delay>=1){ setTimeout(()=>playOnce(name,gain,0,tries),delay*1000); return; }
  playBuf(master,name,ctx.currentTime+delay,gain); }
window.__wcSfx=playOnce;
export function preload(names){ if(ctx) names.forEach(load); }

/* ---- 每種建築的聲音（每個 [名字, 函式]；函式拿到 out 和開始時間 t） ---- */
const birds=(o,t)=>{ for(let i=0;i<3+Math.random()*3|0;i++){ const s=t+i*.16+Math.random()*.06, f=2400+Math.random()*1400; osc(o,'sine',f,s,.01,.05,.03,.08,f*1.35); } };
const SHOPBELL=[['門鈴',smp('shop-doorbell-a',.8)],['門鈴二',smp('shop-doorbell-b',.8)]];
const SFX={
  /* 12-05 13:02 家長：只有早餐店、學校的合成聲音合格，其他換成真的錄音。海生館沒有錄音檔，先不放 */
  zoo:[['小鹿',smp('zoo-deer',.9)],['大象',smp('zoo-elephant',.8)]],   // 12-05 家長：動物園只要小鹿叫聲
  aquarium:[['水聲',smp('aquarium-underwater',.7)]],
  dino:[['恐龍吼',smp('dino-growl',.8)]],
  ranch:[['牛',smp('ranch-cow',.9)],['雞',smp('ranch-chicken',.7)]],
  train:[['火車',smp('train',.8)]],
  firestation:[['消防車',smp('fire-siren',.45)]],
  policebox:[['警車',smp('police-siren',.45)]],
  hospital:[['救護車',smp('hospital-ambulance',.45)]],
  school:[['鐘聲',(o,t)=>{ [659,523,587,392].forEach((f,i)=>{ osc(o,'sine',f,t+i*.55,.005,.05,.05,1.1); osc(o,'sine',f*2,t+i*.55,.005,.012,.05,.6); }); return 2.8; }]],   // 12-05 家長：學校只要鐘聲（回傳聲音長度，算間隔用）
  library:[['翻書',smp('page-turn',1)],['翻兩頁',smp('page-turn',1,.55)]],
  bookstore:[['翻書',smp('page-turn',1)],['翻兩頁',smp('page-turn',1,.55)]],
  breakfast:[['煎台',(o,t)=>{ noise(o,t,.15,.035,1.6,.5,'highpass',3500,.7); for(let i=0;i<14;i++) noise(o,t+Math.random()*2,.001,.014,.004,.02,'highpass',5000,1); return 2.25; }]],
  hotpot:[['滾湯',smp('hotpot-boil',.9)]],
  temple:[['廟鐘',smp('temple-bell',.75)]],
  nightmarket:null,   // 12-06 家長：人聲全部拿掉，夜市改用早餐店的煎台聲（下面接）
  agri:[['蟲鳴',smp('park-crickets',.8)],['鳥叫',smp('bird-cardinal',.7)],['田野鳥叫',smp('bird-field',.7)]],   // 12-05 家長：農業用小鳥、蟋蟀這種野外聲音
  orchard:[['鳥叫',smp('bird-cardinal',.7)]], tea:[['鳥叫',smp('bird-cardinal',.7)]], garden:[['鳥叫',smp('bird-cardinal',.7)]],   // 12-05 家長：果園、茶園、菜園放單純鳥叫
  /* 12-05 家長給的新音效：店面都用進門鈴聲，有特別聲音的例外 */
  hall:[['號角',smp('hall-fanfare',.8)]], plaza:[['號角',smp('hall-fanfare',.8)]],   // 12-07 家長：市民廣場先用市政廳的號角聲
  gym:[['歡呼',smp('gym-cheer',.8)]],
  power:[['電流',smp('power-hum',.8)]], water:[['水滴',smp('water-drops',.9)]], sewage:[['抽水',smp('water-pump',.8)]], trash:[['垃圾車',smp('trash-truck',.8)]],   // 12-06 家長：自來水廠用家長給的水滴聲；污水廠用抽水聲
  observatory:[['星星',smp('space-sparkle',.7)]],
  icecream:[['搖冰塊',smp('ice-shake',.8)]], boba:[['搖冰塊',smp('ice-shake',.8)]],
  bank:[['硬幣',smp('coin-drop',.9)]],
  home:SHOPBELL, bakery:SHOPBELL, conv:[['全家入店音',smp('conv-chime',.8)]], stationery:SHOPBELL, clinic:SHOPBELL, burger:SHOPBELL, japanese:SHOPBELL, donut:SHOPBELL,
  art:[['腳步聲',smp('art-footsteps',1)]],
  mayor:[['鳥叫和狗叫',smp('mayor-dog-a',.8)]],   // 12-05 家長：只用 22～26.5 秒那一段
  pier:[['海鷗',smp('pier-seagull',.8)]],
  airport:[['機場廣播',smp('airport-announce',.8)]],   // 12-05 家長：點碼頭、機場建築本身也要有聲音（點船、點飛機原本的聲音不變）
  mall:[['收銀',smp('coin-drop',.9)]],   // 12-06 家長：人聲拿掉，百貨公司改成收銀聲
  market:[['收銀',smp('coin-drop',.9)]],   // 12-06 家長：人聲全部拿掉（市場家長沒指定，先用收銀聲）
  park:[['蟲鳴',smp('park-crickets',.8)],['鳥叫',smp('bird-cardinal',.6)]],
};
/* 看全城：很小聲的海浪、偶爾鳥叫 */
SFX.nightmarket=SFX.breakfast;
const BG=[['海浪',smp('sea-waves',.8)],['遠處鳥叫',smp('bird-cardinal',.35)]];
/* 消防總局、警察總部用消防站、派出所的聲音 */
const ALIAS={firedept:'firestation',police:'policebox'};
for(const k in ALIAS) SFX[k]=SFX[ALIAS[k]];
export const HAS=t=>!!SFX[t];

/* ---- 1、2、3：每格呼叫一次 tick ---- */
const played=[];
let cur=null, nextAt=0, bgNext=0, lastBg=-1;
const NEAR_FULL=.6;   // 鏡頭距離 < 門檻×0.6 就是全音量
let lastV=new Map();
function pickVariant(t){ const list=SFX[t]; if(!list.length) return null; let ok=list.length>1?list.filter(v=>v[0]!==lastV.get(t)):list; const v=ok[Math.random()*ok.length|0]; lastV.set(t,v[0]); played.push(t+':'+v[0]+'@'+(performance.now()/1000).toFixed(0)); return v; }   // 12-05 家長：每點一次都響，不再有 30 秒限制（只避免連續兩次同一個）
/* cam、focus：鏡頭位置和看著的點；list：[{t,x,z,r,thr}]（r：建築半徑，thr：鏡頭距離門檻）；quiet：音樂廳在響、或別的事情要環境音先停 */
export function tick(cam,focus,list,quiet){
  return null;   /* 12-05 家長：靠近就響太吵，改成只有點擊建築才響（見 tap） */
  if(!ctx||ctx.state!=='running') return null;
  const now=ctx.currentTime, camD=cam.distanceTo(focus);
  let best=null, bd=1e9;
  if(ambOn&&!quiet) for(const b of list){ if(!SFX[b.t]||camD>b.thr) continue; const d=Math.hypot(b.x-focus.x,b.z-focus.z); if(d<b.r&&d<bd){ bd=d; best=b; } }
  const key=best?best.key:null;
  if(key!==(cur&&cur.key)){ ambG.gain.cancelScheduledValues(now); ambG.gain.setTargetAtTime(0,now,.15);   // 舊的 0.5 秒淡出
    cur=best; nextAt=now+.8; if(cur) SFX[cur.t].forEach(v=>v[1].names&&preload(v[1].names)); }                                                                              // 新的 0.8 秒後才響第一下
  if(cur){ const vol=Math.max(0,Math.min(1,(cur.thr-camD)/(cur.thr*(1-NEAR_FULL))));
    if(now>nextAt-.6) ambG.gain.setTargetAtTime(vol*.9,now,.25);
    if(now>=nextAt){ const v=pickVariant(cur.t); if(v&&v[1](ambG,now+.02)===false){ lastPlay.delete(cur.t+':'+v[0]); nextAt=now+1; } else nextAt=now+6+Math.random()*6; } }
  /* 看全城（鏡頭很遠）：小聲的海浪、鳥叫，14～24 秒一下 */
  const far=ambOn&&!quiet&&!cur&&camD>55;
  bgG.gain.setTargetAtTime(far?.5:0,now,.4);
  if(far&&now>=bgNext){ const i=(lastBg+1)%BG.length; lastBg=i; if(BG[i][1](bgG,now+.02)===false){ bgNext=now+1; return cur?cur.t:null; } played.push('bg:'+BG[i][0]); bgNext=now+14+Math.random()*10; }
  return cur?cur.t:null; }

/* ---- 點建築：播一次（同時只一個、同一個聲音 30 秒內不重複） ---- */
/* 12-06 家長：點了要馬上響；一個聲音播完後再過 1 秒才可以播下一個（不管是哪一棟） */
let busyUntil=0;
function preloadAll(){ for(const list of Object.values(SFX)) if(list) for(const v of list) for(const n of (v[1].names||[])) load(n); if(activeFestival()==='xmas'){ load('xmas-quiet'); load('sleigh-jingle'); } for(const n of ['boat-horn','heli','airplane-takeoff','airplane-landing']) load(n); }
const wall=()=>performance.now()/1000;   // 用真實時間算間隔（音訊時鐘在背景、切換分頁時可能停住）
export function busyLeft(){ return Math.max(0,busyUntil-wall()); }
export function tap(t,_retry){ if(!ctx||muted||!SFX[t]) return false; unlock();
  if(XMAS_TAP.has(t)&&activeFestival()==='xmas') return tapXmas();
  const now=ctx.currentTime; if(wall()<busyUntil) return false;
  const v=pickVariant(t); if(!v) return false;
  ambG.gain.cancelScheduledValues(now); ambG.gain.setValueAtTime(.9,now);
  const d=v[1](ambG,now+.005);
  if(d===false){ busyUntil=wall()+.25; const names=v[1].names||[]; let n=0; const wait=()=>{ if(names.every(x=>bufs.has(x))){ busyUntil=0; tap(t,1); } else if(++n<40) setTimeout(wait,50); }; if(!_retry) setTimeout(wait,50); return false; }
  busyUntil=wall()+(typeof d==='number'?d:2.5)+1; return true; }

/* ---- 6. 喇叭按鈕 ---- */
export function mountButton(parent){
  const b=document.createElement('button'); b.id='sndBtn'; b.type='button';
  const draw=()=>{ b.setAttribute('aria-label',muted?'打開聲音':'關掉聲音'); b.setAttribute('aria-pressed',String(muted));
    b.innerHTML=`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#4a5a68"/>${muted?'<path d="M16 9l5 6M21 9l-5 6" stroke="#d0574a" stroke-width="2.2" stroke-linecap="round"/>':'<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="#4a5a68" stroke-width="2" fill="none" stroke-linecap="round"/>'}</svg>`; };
  b.onclick=e=>{ e.stopPropagation(); unlock(); setMuted(!muted); draw(); };
  draw(); parent.appendChild(b); return b; }
/* 測試用：看目前在播哪一棟、播了哪些聲音 */
window.__amb={ state:()=>({ctx:ctx&&ctx.state,cur:cur&&cur.t,muted,ambOn,amb:ambG&&+ambG.gain.value.toFixed(3),bg:bgG&&+bgG.gain.value.toFixed(3),duck:duckG&&+duckG.gain.value.toFixed(3),played:played.slice(-12)}) };
/* 試聽用：把某種建築的每個聲音依序錄成一段（中間空 1 秒），回傳 Float32Array */
export async function renderClip(t){ const list=t==='bg'?BG:SFX[t]; if(!list) return null; const sr=44100, sec=list.length*4.2, oc=new OfflineAudioContext(1,Math.ceil(sr*sec),sr);
  const save=[ctx,noiseBuf]; ctx=oc; noiseBuf=oc.createBuffer(1,sr*2,sr); const d=noiseBuf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
  const c=oc.createDynamicsCompressor(); c.threshold.value=-24; c.ratio.value=6; c.connect(oc.destination); const g=oc.createGain(); g.gain.value=t==='bg'?.5:.9; g.connect(c);
  list.forEach((v,i)=>v[1](g,.1+i*4.2)); const buf=await oc.startRendering(); [ctx,noiseBuf]=save; return buf.getChannelData(0); }

/* 聖誕期間：點市民廣場、市長的家、市政廳 → 播聖誕歌安靜的前奏段（xmas-quiet.mp3，約 9 秒，一次點擊一次） */
function tapXmas(){ const now=ctx.currentTime; if(wall()<busyUntil) return false;
  const b=bufs.get('xmas-quiet'); if(!b){ load('xmas-quiet'); busyUntil=wall()+.25; let n=0; const wait=()=>{ if(bufs.has('xmas-quiet')){ busyUntil=0; tapXmas(); } else if(++n<40) setTimeout(wait,50); }; setTimeout(wait,50); return false; }
  ambG.gain.cancelScheduledValues(now); ambG.gain.setValueAtTime(.9,now);
  playBuf(ambG,'xmas-quiet',now+.005,.75); busyUntil=wall()+b.duration+1; return true; }

/* ---- 飛天雪橇的配樂（家長 12-12）：雪橇在飛的時候播 Jingle Bells；離鏡頭近比較清楚、拉遠比較小聲但還聽得到，整體不大聲。
   level＝0～1（離越近越大）、flying＝雪橇現在有沒有在飛。每次起飛從頭播（約 36 秒）。 */
let sleighG=null, sleighSrc=null;
export function sleighMusic(level,flying){ if(!ctx) return;
  if(!sleighG){ sleighG=ctx.createGain(); sleighG.gain.value=0; sleighG.connect(duckG); window.__sleighG=sleighG; }
  const now=ctx.currentTime;
  if(flying&&!muted&&!sleighSrc){ const b=bufs.get('sleigh-jingle'); if(!b){ load('sleigh-jingle'); return; }
    const s=ctx.createBufferSource(); s.buffer=b; s.connect(sleighG); s.onended=()=>{ if(sleighSrc===s) sleighSrc=null; }; s.start(); sleighSrc=s; }
  if((!flying||muted)&&sleighSrc){ const s=sleighSrc; sleighSrc=null; sleighG.gain.setTargetAtTime(0,now,.25); setTimeout(()=>{ try{ s.stop(); }catch(e){} },900); return; }
  sleighG.gain.setTargetAtTime(flying&&!muted&&sleighSrc?level*.3:0,now,.3); }
