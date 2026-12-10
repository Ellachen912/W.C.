/* 元宵特別期（家長 12-10 定）：元宵是農曆新年的最後一天，所以「新年元宵」(cny) 整段共用同一套新年裝飾；
   元宵專屬的特殊裝置／裝飾，只從元宵前 3 天才開始出現（2027：2/17～2/20，含元宵當天）。
   進入元宵特別期後，原本的新年裝飾照舊保留，除非家長特別說要換掉。
   用法（做元宵專屬東西的 AI）：import { lanternPhase } from './festival_lantern.js?v=1'；
     if(lanternPhase()) { …畫元宵專屬的東西… }   // 新年布置本身不要用它擋，只有元宵專屬的才用
   測試：網址 ?festival=lantern 會直接進元宵特別期；?festival=cny 是平常的新年（看不到元宵專屬）。 */
import { activeFestival } from './festival.js?v=1ef';
export const LANTERN_DAY=[2,20];      // 2027 元宵（每年要依農曆重算，同 festival.js 的 cny）
export const LANTERN_DAYS_BEFORE=3;   // 前 3 天開始
export function lanternPhase(d=new Date()){
  const id=activeFestival(d);
  if(id==='lantern') return true;
  if(id!=='cny') return false;
  const m=d.getMonth()+1, day=d.getDate();
  return m===LANTERN_DAY[0] && day>=LANTERN_DAY[1]-LANTERN_DAYS_BEFORE && day<=LANTERN_DAY[1];
}
