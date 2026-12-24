/* 12-23 道具出現、收走時「跳的是人，不是道具」：單人、雙人動作共用。
   原本動作的時間表（inner）前後各接一跳：跳起來的時候道具出現（pop 0→1），最後再跳一下、道具收走（pop 1→0）。
   H：from＝原本時間從幾秒開始，to＝做到幾秒就跳，end＝全部結束的原本秒數；pre:false＝開頭不跳；run＝最後那一跳時原本的時間繼續走（飄著的東西才不會停住）。 */
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), sm=(a,b,t)=>{ const u=cl((t-a)/(b-a)); return u*u*(3-2*u); };
export const HOP_T=1.4;
/* 12-24 16:12 家長：道具出現、收走那一跳，手不要甩。全部動作共用：手只往旁邊、往上抬一點，落地後慢慢放下（u＝跳了幾秒） */
export const HOP_HAND=i=>[i?-.23:.23,.355,.052], hopArm=u=>u==null?0:sm(.24,.68,u)-sm(.76,1.24,u);
export const HOP={
  pretendPitch:{from:.30,to:44.1,end:45.0},
  bunny:{from:.10,to:40.0,end:40.6},
  trike:{from:.90,to:41.0,end:41.3},
  blocks:{from:0,to:36.6,end:37.4},
  splash:{from:0,to:39.85,end:40.0,pre:false},
  bubbles:{from:.25,to:45.1,end:45.3,run:true},
  singAvery:{from:.35,to:42.0,end:42.1,run:true},
};
HOP.singMayor=HOP.singAvery;
const pre=H=>H.pre===false?0:HOP_T;
export const hopSeconds=k=>{ const H=HOP[k]; return +(pre(H)+H.end-H.from+HOP_T).toFixed(1); };
/* el＝實際秒數 → {t 原本的秒數, u 跳到第幾秒（沒在跳＝null）, pop 道具大小 0～1, arm 手上有東西的程度 0～1, after 跳完幾秒} */
export function hopMap(k,el){ const H=HOP[k], P=pre(H), a=P+H.to-H.from, b=a+HOP_T;
  if(el<P) return {t:H.from,u:el,pop:sm(.50,.78,el),arm:sm(.30,.70,el),after:0};
  if(el<a) return {t:H.from+el-P,u:null,pop:1,arm:1,after:0};
  if(el<b) return {t:H.run?H.to+el-a:H.to,u:el-a,pop:1-sm(.50,.78,el-a),arm:1-sm(.55,1.15,el-a),after:0};
  return {t:Math.min(H.run?99:H.end,H.to+el-(H.run?a:b)),u:null,pop:0,arm:0,after:el-b}; }
/* 跳一下的姿勢（和草地野餐的 jump 同一條曲線）：air 離地 0～1，bend 膝蓋彎多少 */
export function hopShape(u){ if(u==null) return {air:0,bend:0}; const k=sm(.32,.99,u), W=(a,b,c,d)=>sm(a,b,u)-sm(c,d,u); return {air:4*k*(1-k),bend:.62*(W(0,.24,.24,.36)+W(.95,1.08,1.08,1.38))}; }
