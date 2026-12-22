/* 12-18 17:15 家長：市長、Avery 坐上長椅像被椅子吸上去 → 改成小朋友爬上高椅子：
   走到椅子前面（離坐位中心 .25）→ 轉身背對椅子 → 往後退到小腿碰到椅子前緣（.16）→ 手往後撐在椅面上、踮腳 → 撐一下跳上去，往後挪到坐位（偏前 .045）→ 腿往前抬、膝蓋彎下、手放回腿上。
   m＝上椅子的進度 0～1（vip_common.js 的 out.mountK，1.8 秒）：0～.2 退到椅邊、.04～.27 踮腳、.2～.44 撐高到椅面高度、.42～.7 腿往前抬平、.62～.9 往後挪到坐位。手腳長度都不變（只轉關節）。遊戲（visit.js）和測試頁共用這裡的位置。下椅子照原本（先往前挪再下來）。 */
export const SEAT_FRONT=.25, SEAT_TOUCH=.16, SEAT_SIT=.045;
const sm=x=>x*x*(3-2*x), cl=x=>Math.min(1,Math.max(0,x));
const W4=(a,b,c,d,x)=>sm(cl((x-a)/(b-a)))-sm(cl((x-c)/(d-c)));
/* 椅子：c＝坐位中心（世界 x、z）、f＝面向（單位向量 x、z） */
export const seatPoint=(c,f,d)=>({x:c.x+f.x*d,z:c.z+f.z*d});
export function climbXZ(c,f,m){
  const F=seatPoint(c,f,SEAT_FRONT), T=seatPoint(c,f,SEAT_TOUCH), S=seatPoint(c,f,SEAT_SIT);
  /* 12-18 17:24 家長：上去時腳好像變短（其實是腿切進椅子、被椅子遮住）→ 順序改成：在椅子前面先撐高到椅面高度、腿往前抬平，最後才往後挪 */
  const u1=sm(cl(m/.2)), u2=sm(cl((m-.62)/.28)), x=F.x+(T.x-F.x)*u1, z=F.z+(T.z-F.z)*u1;
  return {x:x+(S.x-x)*u2,z:z+(S.z-z)*u2};
}
/* 高度：踮腳 .012、撐起跳一下 .02，再落在坐的高度 */
export const climbY=(ground,sitY,m)=>ground+(sitY-ground)*sm(cl((m-.2)/.24))+.012*W4(.04,.14,.2,.27,m)+.01*Math.sin(Math.PI*cl((m-.2)/.3));
/* 兩隻手撐的位置：椅面前緣往裡 .04、身體兩側 */
export function seatHands(c,f,seatTopY,avery,V3){
  const p=seatPoint(c,f,.06), s=avery?.085:.1;
  return [new V3(p.x+f.z*s,seatTopY+.008,p.z-f.x*s),new V3(p.x-f.z*s,seatTopY+.008,p.z+f.x*s)];
}

/* 12-22 家長：下午茶的椅子很高，原本整個人像電梯一樣從椅子裡面升上去 → 站在椅子旁邊，先蹲一下，跳起來、在空中收腿轉坐，落在椅面上。下來時倒過來跳下。
   m＝vip_common.js 的 mountK（0～1）；A＝站的地方、B＝坐的地方；ground、sitY＝人物原點的高度 */
/* 12-23 家長：跳上椅子、鞦韆時身體和腳還是會穿過椅子（邊往後移邊升高，一定會切過坐墊前緣）→ 順序分開：
   先原地往上跳，腳底高過椅面 → 在椅面上方收好腿、往後（或往旁邊）移 → 最後才往下坐。下來時照原路倒回去。top＝椅面的高度 */
export const HOP0=.30, HOP1=.76;
export function hopSeat(A,B,ground,sitY,top,m){ const u=cl((m-HOP0)/(HOP1-HOP0)), v=sm(cl((u-.30)/.42)), H=Math.max(top,sitY)+.030, up=Math.sin(Math.PI/2*cl(u/.42)), dn=cl((u-.70)/.30), y=u<.70?ground+(H-ground)*up:H+(sitY-H)*(1-Math.cos(Math.PI/2*dn));
  return {x:A.x+(B.x-A.x)*v,z:A.z+(B.z-A.z)*v,y}; }
