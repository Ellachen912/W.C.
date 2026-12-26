/* 12-26 22:16 測試版專用（網址有 fps=1 才會載入，正式遊戲不會）：按一次「測速度」，自動跟著市長，換 6 種畫法各量幾秒，
   家長截圖一次就知道是哪一段拖慢：iPad 省電模式／畫素太多／遠處建築太多／晚上的燈／計算太久 */
export function initSpeedTest({renderer,camera,controls,lots,life,tap,home,setNear,getNear,setPR,getPR}){
  const css='position:fixed;z-index:99998;font:700 17px/1.6 system-ui;border-radius:16px;';
  const b=document.createElement('button'); b.type='button'; b.id='spB'; b.textContent='測速度（約 1 分鐘）'; b.style.cssText=css+'left:50%;transform:translateX(-50%);bottom:110px;min-height:56px;padding:0 24px;border:3px solid #fff;background:#f7882a;color:#fff;box-shadow:0 5px 16px rgba(0,0,0,.35)'; document.body.appendChild(b);
  const o=document.createElement('div'); o.id='spO'; o.hidden=true; o.style.cssText=css+'left:12px;right:12px;top:28%;max-width:560px;margin:auto;padding:14px 18px;background:rgba(30,30,45,.9);color:#fff;white-space:pre-wrap;pointer-events:none;font-weight:600'; document.body.appendChild(o);
  /* 跟著人的時候要畫多遠，家長自己選 */
  const box=document.createElement('div'); box.style.cssText=css+'left:12px;right:12px;bottom:178px;max-width:560px;margin:auto;display:flex;gap:8px'; document.body.appendChild(box); const paint=()=>{ for(const x of box.children) x.style.background=+x.dataset.r===getNear()?'#ffb35c':'#fff'; };
  for(const [n,v] of [['很近',11],['附近',18],['遠一點',24],['全部畫',0]]){ const q=document.createElement('button'); q.type='button'; q.dataset.r=v; q.textContent=n; q.style.cssText='flex:1;min-height:50px;border:3px solid #fff;border-radius:16px;font:700 17px system-ui;color:#3b3550;background:#fff'; q.onclick=()=>{ setNear(v); paint(); }; box.appendChild(q); } paint();
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  b.onclick=async()=>{ b.hidden=true; box.hidden=true; box.style.display='none'; const nr0=getNear(); o.hidden=false; const L=life(), m=L?.walkers.find(w=>w.P.mayor); const S=window.__bench={n:0,ms:0,draw:true}, pr0=getPR(), rows=[];
    const measure=async(name,settle=1200,ms=3000)=>{ o.textContent=rows.join('\n')+'\n正在量：'+name+'⋯'; await wait(settle); S.n=0; S.ms=0; const t=performance.now(); await wait(ms); const s=(performance.now()-t)/1000, f=Math.round(S.n/s); const i=renderer.info.render; rows.push(`${name}：${f}（算 ${(S.ms/Math.max(1,S.n)).toFixed(1)} 毫秒${S.draw?`，${i.calls} 次，${Math.round(i.triangles/1000)} 千面`:''}）`); return f; };
    try{ if(m) tap(m.P); await wait(2500);
      const now=await measure('1 現在這樣（'+(box.querySelector(`[data-r="${nr0}"]`)?.textContent||nr0)+'）'); S.draw=false; const idle=await measure('2 只算不畫',600); S.draw=true;
      setPR(1); const p1=await measure('3 畫質低一點'); setPR(.6); const p2=await measure('4 畫質很低'); setPR(pr0);
      S.all=true; const near=await measure('5 遠的也全部畫'); S.all=false;
      L?.setNight(1); const nt=await measure('6 晚上',5000); L?.setNight(0); home(); const all=await measure('7 看全城',5000);
      const why=idle<40?'不畫也只有 '+idle+' → iPad 自己限制在 30（請看設定裡的「低耗電模式」有沒有打開）':now>=50?(all<40?'看動作順，看全城太重':nt<40?'白天順，晚上的燈太重':'都順'):p1-now>=8||p2-now>=12?'畫素太多':now-near>=5?'只畫附近有幫助':'要再看數字';
      o.textContent=`測速度結果（請截圖給 Claude）\n${rows.join('\n')}\n畫質 ${pr0.toFixed(2)}｜螢幕 ${innerWidth}×${innerHeight}×${devicePixelRatio}\n看起來是：${why}`;
    }catch(e){ o.textContent='測速度出錯：'+e.message; }
    setPR(pr0); window.__bench=null; b.textContent='再測一次'; b.hidden=false; box.style.display='flex'; };
}
