/* Winston City 節慶系統（第五階段）。
   規則（家長 12-09）：到了節日的顯示期間，市民廣場自動換上節日布置；期間以外一律是平常的市民廣場。
   日期讀 iPad 的日期（跨年也可以，例如 12/15～1/4）。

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
  /* 家長 12-10 改：前 10 天～節日當天（當天一過就撤掉，不再保留後 3 天；新年元宵（特例）：初一前 5 天～元宵當天；聖誕跨年：聖誕前 10 天～元旦當天）；期間不重疊。
     year＝這個期間「開始那年」（農曆節日、復活節每年日期不同，只在那一年有效；沒寫 year 的每年都一樣）。 */
  {id:'xmas',name:'聖誕跨年',from:[12,15],to:[1,1]},                  // 聖誕 12/25＋元旦 1/1，算一個活動
  {id:'cny',name:'新年元宵',from:[2,1],to:[2,20],year:2027},           // 初一 2/6（前 5 天開始，特例）、元宵 2/20
  {id:'easter',name:'復活節',from:[3,18],to:[3,28],year:2027},         // 復活節 3/28
  {id:'dragonboat',name:'端午節',from:[5,30],to:[6,9],year:2027},     // 端午 6/9
  {id:'qixi',name:'七夕情人節',from:[7,29],to:[8,8],year:2027},       // 七夕 8/8
  {id:'midautumn',name:'中秋節',from:[9,5],to:[9,15],year:2027},       // 中秋 9/15
  {id:'national',name:'國慶日',from:[9,30],to:[10,10]},                // 國慶 10/10
  {id:'halloween',name:'萬聖節',from:[10,21],to:[10,31]},               // 萬聖節 10/31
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
  for(const f of FESTIVALS){ if(!inRange(f,k)) continue;
    if(f.year){ const wrap=f.from[0]*100+f.from[1]>f.to[0]*100+f.to[1], y=d.getFullYear()-(wrap&&k<=f.to[0]*100+f.to[1]?1:0); if(y!==f.year) continue; }
    return f.id; }
  return null;
}
