/* 12-25 購物組放在哪裡（動作在 vip_shop.js）。五棟的組名都叫 vipShop，還沒排進平常的行程（OPEN 沒有這幾棟），由「去這裡玩」叫。
   at＝兩人秀戰利品的地方（中間那一點）；from＝一開始站的地方（門口旁邊）和走進去的路；way＝出來走到秀的地方的路，倒過來寫（最後一點在門裡面、看不到了；市場＝攤位前面）；face＝市場看攤位的方向；go＝從人行道走進來經過的點。都是建築自己的座標，實際量過（12-25）。 */
import { xmasAct } from './xmas-acts.js?v=harvest1254';
const PI=Math.PI, same=w=>({m:w,a:w});
const SPOT={
  clothing:{act:'xShopClothing',1:{door:[0.96,1.66],go:[],at:[0.96,1.24],fade:.19,deep:.06,
    from:{m:[[.67,.99],[0.96,.64],[0.96,-.205]],a:[[1.25,1.13],[0.96,.71],[0.96,-.205]]},
    way:{m:[[0.73,.91],[0.96,.63],[0.96,-.205]],a:[[1.19,.91],[0.96,.63],[0.96,-.205]]}}},
  shoe:{act:'xShopShoe',1:{door:[0,1.66],go:[],at:[0,1.24],fade:.19,deep:.06,
    from:{m:[[-0.29,.99],[0,.64],[0,-.205]],a:[[0.29,1.13],[0,.71],[0,-.205]]},
    way:{m:[[-0.23,.91],[0,.63],[0,-.205]],a:[[0.23,.91],[0,.63],[0,-.205]]}}},
  bookstore:{act:'xShopBook',1:{door:[0,3.2],go:[[0,2.85]],at:[0,2.25],from:{m:[[-.22,1.86],[0,1.52],[0,1.0]],a:[[.28,1.92],[.02,1.60],[0,1.0]]},way:same([[0,1.62],[0,1.30],[0,1.0]])}},
  stationery:{act:'xShopStat',1:{door:[.172,1.45],go:[],at:[.02,1.14],from:{m:[[-.14,.84],[.13,.48],[.172,.10],[.172,-.46]],a:[[.17,1.12],[.172,.60],[.172,.10],[.172,-.46]]},way:{m:[[.14,.66],[.172,.10],[.172,-.46]],a:[[.15,.98],[.165,.62],[.172,.10],[.172,-.46]]}}},
  library:{act:'xShopLib',1:{fade:.16,deep:.14,door:[0,3.4],go:[[0,2.5]],at:[0,1.72],from:{m:[[-.24,1.34],[0,1.0],[0,.19]],a:[[.28,1.42],[.03,1.08],[0,.19]]},way:same([[0,1.28],[0,.80],[0,.19]])},3:{fade:.16,deep:.14,door:[0,3.4],go:[[-.1,2.6]],at:[-.1,1.72],from:{m:[[-.24,1.34],[0,1.0],[0,.19]],a:[[.28,1.42],[.03,1.08],[0,.19]]},way:same([[0,1.28],[0,.80],[0,.19]])}},
  /* 市場：兩人去同一個攤位，才會一起在畫面裡；站位避開棚子的桿子、紅磚柱 */
  market:{act:'xShopMarket',   // Lv3 從中間拱門走進去（家長 12-25 畫箭頭）
    1:{door:[-.10,3.2],go:[[-.1,2.4]],at:[-.25,1.42],from:{m:[[-.80,1.30],[-.95,1.0]],a:[[-.26,1.36],[-.45,1.0]]},way:{m:[[-.95,1.0]],a:[[-.26,1.27],[-.45,1.0]]}},
    2:{door:[0,3.2],go:[[0,2.5]],at:[-.35,1.86],from:{m:[[-1.12,1.74],[-1.45,1.50]],a:[[-.60,1.74],[-.92,1.50]]},way:{m:[[-1.45,1.50]],a:[[-.92,1.50]]},face:{m:PI,a:-2.35}},
    3:{enter:true,fade:.16,deep:.10,door:[-.55,3.38],go:[[0,2.8]],at:[.05,1.95],from:{m:[[-.24,1.24],[0,.88],[0,.27]],a:[[.28,1.32],[.03,.95],[0,.27]]},way:same([[0,1.35],[0,.70],[0,.27]])}},
  /* 美食組（動作在 vip_food.js，組名 vipFood）：避開門前的小圓桌、椅子、推車 */
  icecream:{act:'xFoodIce',1:{fade:.16,deep:.05,door:[.85,1.50],go:[],at:[.93,1.40],from:{m:[[.70,.62],[.70,.32],[.70,-.05]],a:[[1.08,.80],[.80,.46],[.70,-.05]]},way:same([[.80,.86],[.70,.36],[.70,-.05]])}},
  donut:{act:'xFoodDonut',1:{fade:.16,deep:.05,door:[1.10,1.50],go:[],at:[1.17,1.40],from:{m:[[1.00,.62],[.80,.28],[.75,-.05]],a:[[1.36,.78],[.96,.42],[.75,-.05]]},way:same([[1.08,.92],[.94,.44],[.76,.14],[.75,-.05]])}},
  mall:{act:'xShopMall',1:{door:[-.2,3.5],go:[[-.2,3.05]],at:[0,2.72],fade:.16,deep:.05,from:{m:[[-.62,2.30],[-.768,2.04],[-.768,1.74]],a:[[-.10,2.30],[-.55,2.06],[-.75,1.94],[-.768,1.74]]},way:same([[-.45,2.26],[-.768,2.04],[-.768,1.74]])}},
};
export function shopVisit(type,lv){ const T=SPOT[type], p=T[lv]||T[1], [cx,cz]=p.at, L=w=>w.map(([x,z])=>[+(x-cx).toFixed(3),+(z-cz).toFixed(3)]);
  return {[T.act.startsWith('xFood')?'vipFood':'vipShop']:xmasAct(T.act,[cx,cz,0],{door:p.door,go:p.go,info:{type,lv,way:{m:L(p.way.m),a:L(p.way.a)},from:{m:L(p.from.m),a:L(p.from.a)},face:p.face,enter:p.enter,deep:p.deep,fade:p.fade},extra:{pool:'special'}})}; }
/* 坐在店外小桌吃（組名 vipFoodSit）：at＝小桌中間；seat.x＝椅子離桌子多遠、y＝座面、table＝桌面高度；way 第一點＝椅子後面，走到那裡再跳上去坐；front＝吃完往前跳下來。clears＝這時候別人不能坐這一桌（visit.js） */
const SIT={
  icecream:{act:'xFoodIceSit',at:[.15,1.10],seat:{x:.29,y:.352,table:.52,fwd:.050,sink:{m:.110,a:.095}},front:.36,fade:.16,deep:.05,door:[.85,1.50],from:SPOT.icecream[1].from,way:{m:[[-.14,.78],[.12,.68],[.52,.52],[.70,.28],[.70,-.05]],a:[[.46,.78],[.60,.56],[.70,.28],[.70,-.05]]}},
  donut:{act:'xFoodDonutSit',at:[.45,1.05],seat:{x:.30,y:.384,table:.525,fwd:.095,sink:{m:.110,a:.095}},front:.40,fade:.16,deep:.05,door:[1.10,1.50],from:SPOT.donut[1].from,way:{m:[[.15,.70],[.38,.62],[.62,.44],[.75,.22],[.75,-.05]],a:[[.78,.70],[.80,.44],[.76,.20],[.75,-.05]]}},
};
export function sitVisit(type){ const p=SIT[type], [cx,cz]=p.at, L=w=>w.map(([x,z])=>[+(x-cx).toFixed(3),+(z-cz).toFixed(3)]);
  return {vipFoodSit:xmasAct(p.act,[cx,cz,0],{door:p.door,go:[],info:{type,lv:1,way:{m:L(p.way.m),a:L(p.way.a)},from:{m:L(p.from.m),a:L(p.from.a)},seat:p.seat,front:p.front,deep:p.deep,fade:p.fade},extra:{pool:'special',clears:['rightTable']}})}; }
