/* Winston City 節慶系統（第五階段）。
   規則（家長 12-09）：到了節日的顯示期間，市民廣場自動換上節日布置；期間以外一律是平常的市民廣場。
   日期讀 iPad 的日期（跨年也可以，例如 12/15～1/5）。

   ★ 怎麼加一個節日的布置（給接手的 AI）
   1. 在下面 FESTIVALS 加一筆（id、名字、from、to，都是 [月,日]）。
   2. 另開一個檔（例如 festival_xmas.js）：import { SEASONAL } from './festival.js?v=1'，然後
        SEASONAL.xmas=(g,base)=>{ ... };
      g 是廣場的 group；base 有 { floor(g), planters(g), sculpture() }：
        floor(g)      畫平常的地磚（要的話就呼叫）
        planters(g)   畫平常的六邊花台（聖誕布置自己有花台就不要呼叫）
        sculpture()   裝行星雕塑（會動、晚上發光；要的話就呼叫，建議一定要）
      布置自己的東西全部畫進 g。沒有登記 SEASONAL.xmas 時，就畫平常的廣場（所以先上傳也不會換掉現在的廣場）。
   3. 在 index.html 的 s2_plaza.js 那行下面 import 這個新檔（版號 ?v= 要跟著改）。
   測試：測試模式的「節慶」按鈕（自動 → 聖誕節 → 不布置）、或網址加 ?festival=xmas（?festival=none 不布置）。
   農曆節日每年日期不同：之後每年補下一年的日期（在 from／to 前加年份欄位即可）。 */
export const FESTIVALS=[
  {id:'xmas',name:'聖誕節',from:[12,15],to:[1,5]},   // 12/15～隔年 1/5（聖誕節 12/25）
];
export const SEASONAL={};   // id → 畫節日廣場的函式（見上面說明）
let forced;   // undefined＝照日期；null＝不布置；'xmas'＝指定
export function forceFestival(v){ forced=v; }
export function festivalForced(){ return forced; }
const inRange=(f,k)=>{ const a=f.from[0]*100+f.from[1], b=f.to[0]*100+f.to[1]; return a<=b?(k>=a&&k<=b):(k>=a||k<=b); };   // 跨年：12/15～1/5 ＝ ≥1215 或 ≤105
export function activeFestival(d=new Date()){
  if(forced!==undefined) return forced;
  const q=typeof location!=='undefined'&&new URLSearchParams(location.search).get('festival'); if(q) return q==='none'?null:q;
  const k=(d.getMonth()+1)*100+d.getDate();
  for(const f of FESTIVALS){ if(inRange(f,k)) return f.id; }
  return null;
}
