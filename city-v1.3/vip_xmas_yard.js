/* 市長家院子的聖誕動作清單：摸麋鹿＋餵紅蘿蔔（vip_xmas_deer.js，Lv1～5）、薑餅人下午茶和一般下午茶（vip_xmas_tea.js，Lv4、5）。引擎在 vip_xmas_acts.js。 */
import { deerAct } from './vip_xmas_deer.js?v=xm1223';
import { teaAct, TEA_TURN } from './vip_xmas_tea.js?v=tea1224';
import { teaDayAct, TEA_DAY_SEC } from './vip_tea_day.js?v=tea1224';
export { TEA_TURN, TEA_DAY_SEC };
export const YARD={xDeer:deerAct,xTea:teaAct,xTeaDay:teaDayAct};
