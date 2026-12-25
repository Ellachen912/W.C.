/* 12-26 家長：玩一玩忽然放大，之後縮不回來。
   原因：iPad 有時候沒有告訴遊戲「手指離開了」（通知、系統手勢、手掌碰到邊邊）。遊戲以為那根手指還在，
   下一次用一指轉畫面就被當成兩指縮放，一下子放到最大；之後三根手指的縮放也不理。
   做法：手指真的都離開、或新的一根是唯一的一根時，把「以為還在」的手指補一個取消，鏡頭和其他手勢一起恢復正常。 */
export function guardTouches(canvas){
  const on=new Map();
  const rel=canvas.releasePointerCapture.bind(canvas); canvas.releasePointerCapture=id=>{ try{ rel(id); }catch{} };   // 手指早就不在了，放開會出錯，忽略就好
  const drop=ids=>{ for(const id of ids){ if(!on.delete(id)) continue; canvas.dispatchEvent(new PointerEvent('pointercancel',{pointerId:id,pointerType:'touch',bubbles:true})); } };
  addEventListener('pointerdown',e=>{ if(e.pointerType!=='touch') return; if(e.isPrimary) drop([...on.keys()]); if(e.target===canvas) on.set(e.pointerId,1); },true);
  for(const ev of ['pointerup','pointercancel']) addEventListener(ev,e=>{ if(e.isTrusted) on.delete(e.pointerId); },true);
  /* touches 是螢幕上真正還在的手指；記得的比真正的多，就把最舊的丟掉 */
  const sync=e=>{ const n=e.touches.length; if(on.size>n) drop([...on.keys()].slice(0,on.size-n)); };
  for(const ev of ['touchstart','touchend','touchcancel']) addEventListener(ev,sync,{passive:true});
  const all=()=>drop([...on.keys()]);
  addEventListener('blur',all); addEventListener('pagehide',all); document.addEventListener('visibilitychange',()=>{ if(document.hidden) all(); });
  /* Safari 自己的「整頁放大」也關掉：畫布不讓網頁縮放，放大了就沒有地方可以縮回來 */
  for(const ev of ['gesturestart','gesturechange']) document.addEventListener(ev,e=>e.preventDefault(),{passive:false});
}
