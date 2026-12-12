/* 飛天雪橇出現的期間（家長 12-12）：聖誕跨年期間裡，只到 12/25 為止；12/26 起不再飛。
   其他都是固定裝飾（廣場老公公、老公公氣球、麋鹿、積雪…），照原本期間（到 1/1），不用消失。網址 ?festival=xmas 測試時一直出現。 */
import { activeFestival } from './festival.js?v=1ef';
export function santaSeason(d = new Date()) {
  if (activeFestival(d) !== 'xmas') return false;
  if (typeof location !== 'undefined' && new URLSearchParams(location.search).get('festival')) return true;   // 測試：指定節日就一直出現
  return d.getMonth() === 11 && d.getDate() <= 25;   // 12/15～12/25
}
