/* 12-18 17:15 家長：市長、Avery 坐上長椅像被椅子吸上去 → 改成小朋友爬上高椅子：
   走到椅子前面（離坐位中心 .25）→ 轉身背對椅子 → 往後退到小腿碰到椅子前緣（.16）→ 手往後撐在椅面上、踮腳 → 撐一下跳上去，往後挪到坐位（偏前 .045）→ 腿往前抬、膝蓋彎下、手放回腿上。
   m＝上椅子的進度 0～1（vip_common.js 的 out.mountK，1.6 秒）。遊戲（visit.js）和測試頁共用這裡的位置。下椅子照原本（先往前挪再下來）。 */
export const SEAT_FRONT=.25, SEAT_TOUCH=.16, SEAT_SIT=.045;
const sm=x=>x*x*(3-2*x), cl=x=>Math.min(1,Math.max(0,x));
const W4=(a,b,c,d,x)=>sm(cl((x-a)/(b-a)))-sm(cl((x-c)/(d-c)));
/* 椅子：c＝坐位中心（世界 x、z）、f＝面向（單位向量 x、z） */
export const seatPoint=(c,f,d)=>({x:c.x+f.x*d,z:c.z+f.z*d});
export function climbXZ(c,f,m){
  const F=seatPoint(c,f,SEAT_FRONT), T=seatPoint(c,f,SEAT_TOUCH), S=seatPoint(c,f,SEAT_SIT);
  const u1=sm(cl(m/.22)), u2=sm(cl((m-.32)/.33)), x=F.x+(T.x-F.x)*u1, z=F.z+(T.z-F.z)*u1;
  return {x:x+(S.x-x)*u2,z:z+(S.z-z)*u2};
}
/* 高度：踮腳 .012、撐起跳一下 .02，再落在坐的高度 */
export const climbY=(ground,sitY,m)=>ground+(sitY-ground)*sm(cl((m-.3)/.3))+.012*W4(.06,.18,.3,.38,m)+.02*Math.sin(Math.PI*cl((m-.3)/.35));
/* 兩隻手撐的位置：椅面前緣往裡 .04、身體兩側 */
export function seatHands(c,f,seatTopY,avery,V3){
  const p=seatPoint(c,f,.06), s=avery?.085:.1;
  return [new V3(p.x+f.z*s,seatTopY+.008,p.z-f.x*s),new V3(p.x-f.z*s,seatTopY+.008,p.z+f.x*s)];
}
