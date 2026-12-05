/* 建築環境音（家長 12-05 08:33：1～6 條規則都要，第 7 條家長音量設定不用）
   1. 同一時間只播一棟：鏡頭看著的、離畫面中心最近的那一棟；換棟時舊的淡出 0.5 秒、新的再淡入。
   2. 拉遠就安靜：超過距離淡成 0；看全城時只剩很小聲的海浪、鳥叫。
   3. 不會一直響：每 6～12 秒才響一下；同一個聲音 30 秒內最多一次（點建築的聲音也是，見 tapOk）。
   4. 音量偏小、有上限（master 上限＋壓縮器）；警笛、救護車用圓圓軟軟的 sine，不用尖的 square。
   5. 不蓋掉其他聲音：點建築、升級慶祝、船、飛機、音樂廳響的時候，環境音先降下來（duck）。
   6. 可以關：右上角喇叭按鈕（記在 localStorage）；手機第一次觸碰前不出聲；「減少動態」預設只關環境音；切到背景自動停。
   全部用 WebAudio 即時合成，不用音檔。 */
const KEY='wc_sound', KEY_AMB='wc_amb';
let ctx=null, master=null, comp=null, noiseBuf=null, ambG=null, bgG=null;
let muted=false, ambOn=true;
try{ muted=localStorage.getItem(KEY)==='off'; const a=localStorage.getItem(KEY_AMB); ambOn=a?a==='on':!matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){}
window.__wcMuted=muted;
const listeners=[];
export const isMuted=()=>muted;
export function onMute(f){ listeners.push(f); }
export function setMuted(m){ muted=!!m; window.__wcMuted=muted; try{ localStorage.setItem(KEY,muted?'off':'on'); }catch(e){}
  if(master&&ctx) master.gain.setTargetAtTime(muted?0:1,ctx.currentTime,.08); listeners.forEach(f=>f(muted)); }

export function unlock(){ if(ctx){ if(ctx.state==='suspended'&&!document.hidden) ctx.resume().catch(()=>{}); return; }
  const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return;
  ctx=new AC(); comp=ctx.createDynamicsCompressor(); comp.threshold.value=-24; comp.ratio.value=6; comp.connect(ctx.destination);
  master=ctx.createGain(); master.gain.value=muted?0:1; master.connect(comp);
  duckG=ctx.createGain(); duckG.gain.value=1; duckG.connect(master);
  ambG=ctx.createGain(); ambG.gain.value=0; ambG.connect(duckG);
  bgG=ctx.createGain(); bgG.gain.value=0; bgG.connect(duckG);
  noiseBuf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate); const d=noiseBuf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; }
document.addEventListener('pointerdown',unlock,{passive:true}); document.addEventListener('keydown',unlock);
document.addEventListener('visibilitychange',()=>{ if(!ctx) return; if(document.hidden) ctx.suspend().catch(()=>{}); else ctx.resume().catch(()=>{}); });

/* ---- 5. 讓位：別的聲音響的時候，環境音降到 15%，結束後 1 秒回來 ---- */
let duckG=null, duckUntil=0;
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

/* ---- 每種建築的聲音（每個 [名字, 函式]；函式拿到 out 和開始時間 t） ---- */
const birds=(o,t)=>{ for(let i=0;i<3+Math.random()*3|0;i++){ const s=t+i*.16+Math.random()*.06, f=2400+Math.random()*1400; osc(o,'sine',f,s,.01,.05,.03,.08,f*1.35); } };
const SFX={
  zoo:[['鳥叫',birds],
       ['大象',(o,t)=>{ const x=osc(o,'sawtooth',420,t,.12,.07,.5,.4,620,1300); vib(x,t,6,18,1.1); }]],   /* 12-05：園裡只有大象、長頸鹿、鴕鳥、鹿，獅子、猴子拿掉 */
  dino:[['恐龍吼',(o,t)=>{ const x=osc(o,'sawtooth',110,t,.3,.1,.6,.9,55,520); vib(x,t,9,6,1.8); noise(o,t,.3,.06,.6,.9,'bandpass',300,1.2,160); }],
        ['腳步',(o,t)=>{ for(let i=0;i<2;i++){ osc(o,'sine',62,t+i*.7,.005,.16,.05,.4,40); noise(o,t+i*.7,.005,.04,.02,.2,'lowpass',200); } }]],
  ranch:[['牛',(o,t)=>{ const x=osc(o,'sawtooth',135,t,.15,.08,.55,.35,105,700); vib(x,t,4,3,1); }],
         ['豬',(o,t)=>{ for(let i=0;i<2;i++){ const x=osc(o,'sawtooth',190,t+i*.32,.02,.07,.12,.08,150,900); noise(o,t+i*.32,.02,.025,.12,.08,'bandpass',500,2); } }],   /* 12-05：牧場沒有羊，換成豬 */
         ['雞',(o,t)=>{ for(let i=0;i<4;i++) osc(o,'square',650+Math.random()*250,t+i*.11,.005,.025,.03,.05,900,1800); }]],
  train:[['汽笛',(o,t)=>{ osc(o,'sine',370,t,.08,.07,.7,.4); osc(o,'sine',466,t,.08,.06,.7,.4); osc(o,'triangle',740,t,.08,.015,.7,.4); }],
         ['喀噠',(o,t)=>{ for(let i=0;i<4;i++) for(const d of [0,.12]) noise(o,t+i*.42+d,.003,.08,.01,.06,'bandpass',1800,2); }]],
  /* 12-05 09:35 家長：消防、派出所、醫院還是要有（聲音用軟的 sine、音量小） */
  firestation:[['消防車',(o,t)=>{ for(let i=0;i<3;i++){ osc(o,'sine',660,t+i*.8,.04,.05,.3,.06); osc(o,'sine',550,t+i*.8+.4,.04,.05,.3,.06); } }],
               ['鈴',(o,t)=>{ for(let i=0;i<5;i++){ osc(o,'sine',1568,t+i*.09,.002,.05,.01,.25); osc(o,'sine',2350,t+i*.09,.002,.02,.01,.15); } }]],
  policebox:[['警笛',(o,t)=>{ const x=osc(o,'sine',520,t,.15,.05,1.3,.3); x.frequency.setValueAtTime(520,t); x.frequency.linearRampToValueAtTime(720,t+.6); x.frequency.linearRampToValueAtTime(520,t+1.2); }],
             ['哨子',(o,t)=>{ for(const [d,l] of [[0,.12],[.22,.3]]){ const x=osc(o,'sine',2100,t+d,.01,.04,l,.05); vib(x,t+d,28,60,l+.1); } }]],
  hospital:[['救護車',(o,t)=>{ for(let i=0;i<2;i++){ osc(o,'sine',880,t+i*1.0,.04,.045,.42,.05); osc(o,'sine',700,t+i*1.0+.5,.04,.045,.42,.05); } }],
            ['心跳機',(o,t)=>{ for(let i=0;i<3;i++) osc(o,'sine',1000,t+i*.8,.005,.035,.08,.05); }]],
  school:[['鐘聲',(o,t)=>{ [659,523,587,392].forEach((f,i)=>{ osc(o,'sine',f,t+i*.55,.005,.05,.05,1.1); osc(o,'sine',f*2,t+i*.55,.005,.012,.05,.6); }); }],
          ['粉筆',(o,t)=>{ for(let i=0;i<5;i++) noise(o,t+i*.16+Math.random()*.05,.003,.04,.02,.03,'bandpass',2600,4); }]],
  library:[['翻書',(o,t)=>{ noise(o,t,.02,.05,.06,.12,'highpass',1800,.7,5000); noise(o,t+.05,.01,.02,.03,.08,'bandpass',3500,1); }],['翻兩頁',(o,t)=>{ const f=(o,t)=>{ noise(o,t,.02,.05,.06,.12,'highpass',1800,.7,5000); noise(o,t+.05,.01,.02,.03,.08,'bandpass',3500,1); }; f(o,t); f(o,t+.5); }]],
  bookstore:[['翻書',(o,t)=>{ noise(o,t,.02,.05,.06,.12,'highpass',1800,.7,5000); noise(o,t+.05,.01,.02,.03,.08,'bandpass',3500,1); }],['翻兩頁',(o,t)=>{ const f=(o,t)=>{ noise(o,t,.02,.05,.06,.12,'highpass',1800,.7,5000); noise(o,t+.05,.01,.02,.03,.08,'bandpass',3500,1); }; f(o,t); f(o,t+.5); }]],
  breakfast:[['煎台',(o,t)=>{ noise(o,t,.15,.035,1.6,.5,'highpass',3500,.7); for(let i=0;i<14;i++) noise(o,t+Math.random()*2,.001,.014,.004,.02,'highpass',5000,1); }]],
  hotpot:[['滾湯',(o,t)=>{ noise(o,t,.3,.02,1.5,.5,'lowpass',260); for(let i=0;i<12;i++){ const s=t+i*.17+Math.random()*.08, f=160+Math.random()*180; osc(o,'sine',f,s,.004,.07,.01,.06,f*2.2); } }]],
  temple:[['木魚',(o,t)=>{ for(let i=0;i<4;i++){ osc(o,'sine',720,t+i*.42,.002,.1,.01,.12,600); noise(o,t+i*.42,.002,.03,.005,.05,'bandpass',900,3); } }],
          ['鐘',(o,t)=>{ for(const [f,g] of [[196,.08],[392,.03],[523,.02],[784,.012]]) osc(o,'sine',f,t,.005,g,.05,3.2); }]],
  nightmarket:[['熱鬧',(o,t)=>{ for(let i=0;i<3;i++){ const s=t+i*.55; noise(o,s,.15,.05,.25,.3,'bandpass',700+Math.random()*500,1.5); } }],
               ['遊戲攤',(o,t)=>{ for(let i=0;i<3;i++) osc(o,'triangle',1320+i*220,t+i*.12,.005,.05,.04,.2); }]],
  aquarium:[['泡泡',(o,t)=>{ for(let i=0;i<5;i++){ const f=280+Math.random()*200; osc(o,'sine',f,t+i*.18+Math.random()*.08,.005,.06,.02,.08,f*2.6); } }],
            ['海豚',(o,t)=>{ const x=osc(o,'sine',3200,t,.03,.035,.35,.15,5200); vib(x,t,9,250,.6); }]],
  park:[['鳥叫',birds],
        ['蟲鳴',(o,t)=>{ for(let k=0;k<2;k++) for(let i=0;i<7;i++) osc(o,'sine',4300,t+k*.7+i*.045,.005,.02,.015,.02); }]],
};
/* 看全城：很小聲的海浪、偶爾鳥叫 */
const BG=[['海浪',(o,t)=>noise(o,t,1.4,.05,.4,1.8,'lowpass',380,.7,900)],['遠處鳥叫',birds]];
/* 消防總局、警察總部用消防站、派出所的聲音 */
const ALIAS={firedept:'firestation',police:'policebox'};
for(const k in ALIAS) SFX[k]=SFX[ALIAS[k]];
export const HAS=t=>!!SFX[t];

/* ---- 1、2、3：每格呼叫一次 tick ---- */
const played=[];
let cur=null, nextAt=0, bgNext=0, lastBg=-1;
const NEAR_FULL=.6;   // 鏡頭距離 < 門檻×0.6 就是全音量
function pickVariant(t){ const list=SFX[t], now=performance.now()/1000, ok=list.filter(v=>{ const l=lastPlay.get(t+':'+v[0]); return l==null||now-l>=30; });
  if(!ok.length) return null; const v=ok[Math.random()*ok.length|0]; lastPlay.set(t+':'+v[0],now); played.push(t+':'+v[0]+'@'+now.toFixed(0)); return v; }
/* cam、focus：鏡頭位置和看著的點；list：[{t,x,z,r,thr}]（r：建築半徑，thr：鏡頭距離門檻）；quiet：音樂廳在響、或別的事情要環境音先停 */
export function tick(cam,focus,list,quiet){
  if(!ctx||ctx.state!=='running') return null;
  const now=ctx.currentTime, camD=cam.distanceTo(focus);
  let best=null, bd=1e9;
  if(ambOn&&!quiet) for(const b of list){ if(!SFX[b.t]||camD>b.thr) continue; const d=Math.hypot(b.x-focus.x,b.z-focus.z); if(d<b.r&&d<bd){ bd=d; best=b; } }
  const key=best?best.key:null;
  if(key!==(cur&&cur.key)){ ambG.gain.cancelScheduledValues(now); ambG.gain.setTargetAtTime(0,now,.15);   // 舊的 0.5 秒淡出
    cur=best; nextAt=now+.8; }                                                                              // 新的 0.8 秒後才響第一下
  if(cur){ const vol=Math.max(0,Math.min(1,(cur.thr-camD)/(cur.thr*(1-NEAR_FULL))));
    if(now>nextAt-.6) ambG.gain.setTargetAtTime(vol*.9,now,.25);
    if(now>=nextAt){ const v=pickVariant(cur.t); if(v) v[1](ambG,now+.02); nextAt=now+6+Math.random()*6; } }
  /* 看全城（鏡頭很遠）：小聲的海浪、鳥叫，14～24 秒一下 */
  const far=ambOn&&!quiet&&!cur&&camD>55;
  bgG.gain.setTargetAtTime(far?.5:0,now,.4);
  if(far&&now>=bgNext){ const i=(lastBg+1)%BG.length; lastBg=i; BG[i][1](bgG,now+.02); played.push('bg:'+BG[i][0]); bgNext=now+14+Math.random()*10; }
  return cur?cur.t:null; }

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
