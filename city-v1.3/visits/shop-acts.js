/* 12-25 購物組放在哪裡（動作在 vip_shop.js）。五棟的組名都叫 vipShop，還沒排進平常的行程（OPEN 沒有這幾棟），由「去這裡玩」叫。
   at＝兩人秀戰利品的地方（中間那一點）；way＝從那裡走進去經過的點（最後一點在門裡面、看不到了；市場＝攤位前面）；face＝市場看攤位的方向；go＝從人行道走進來經過的點。都是建築自己的座標，實際量過（12-25）。 */
import { xmasAct } from './xmas-acts.js?v=sh1';
const PI=Math.PI, same=w=>({m:w,a:w});
const SPOT={
  bookstore:{act:'xShopBook',1:{door:[0,3.2],go:[[0,2.85]],at:[0,2.25],way:same([[0,1.62],[0,1.30],[0,1.0]])}},
  stationery:{act:'xShopStat',1:{door:[.172,1.45],go:[],at:[.02,1.14],way:{m:[[.14,.66],[.172,.10],[.172,-.46]],a:[[.15,.98],[.165,.62],[.172,.10],[.172,-.46]]}}},
  library:{act:'xShopLib',1:{door:[0,3.4],go:[[0,2.5]],at:[0,1.72],way:same([[0,1.28],[0,.80],[0,.12]])},3:{door:[0,3.4],go:[[-.1,2.6]],at:[-.1,1.72],way:same([[0,1.28],[0,.80],[0,.12]])}},
  /* 市場：兩人去同一個攤位，才會一起在畫面裡；站位避開棚子的桿子、紅磚柱 */
  market:{act:'xShopMarket',1:{door:[-.10,3.2],go:[[-.1,2.4]],at:[-.25,1.42],way:{m:[[-.95,1.0]],a:[[-.26,1.27],[-.45,1.0]]}},
    2:{door:[0,3.2],go:[[0,2.5]],at:[-.35,1.86],way:{m:[[-1.45,1.50]],a:[[-.92,1.50]]},face:{m:PI,a:-2.35}},
    3:{door:[-.55,3.38],go:[[0,2.8]],at:[.35,1.95],way:{m:[[.33,1.2]],a:[[.86,1.2]]}}},
  mall:{act:'xShopMall',1:{door:[-.2,3.5],go:[[-.2,3.05]],at:[0,2.72],way:same([[-.45,2.08],[-.75,1.78],[-.75,1.45]])}},
};
export function shopVisit(type,lv){ const T=SPOT[type], p=T[lv]||T[1], [cx,cz]=p.at, L=w=>w.map(([x,z])=>[+(x-cx).toFixed(3),+(z-cz).toFixed(3)]);
  return {vipShop:xmasAct(T.act,[cx,cz,0],{door:p.door,go:p.go,info:{type,lv,way:{m:L(p.way.m),a:L(p.way.a)},face:p.face},extra:{pool:'special'}})}; }
