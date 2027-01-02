import {xmasAct} from './xmas-acts.js?v=planet0102c';
/* s1_more.js: all three floors retain the front door and portico.
   Source coordinates multiplied by the model's 1.3 scale. Lv3 stays left of the bookmobile. */
import { shopVisit } from './shop-acts.js?v=fd5';   // 12-25 購物組
const door=[0,3.40];
function level(approach,lv=1){
  const inPath=[...approach,[0,.94],[0,.72],[0,.08]];
  const read=place=>xmasAct('xShopLib',place===2?[-1.29,1.83,0]:[1.10,2.91,0],{
    door,go:place===2?[[-1.24,2.48]]:[[.44,3.10]],info:{lv:place,type:'library'},extra:{pool:'special'}});
  // The upgraded building contains both stations. Keep level one out of automatic visits.
  const vip=lv===1?shopVisit('library',lv):{vipShop:read(lv)};
  if(lv===1) vip.vipShop.actionOnly=true;
  if(lv===3){ vip.vipShelf=read(2); vip.vipDoor={...shopVisit('library',1).vipShop,actionOnly:true}; }   // vipDoor：出去玩點圖書館建築＝從大門進去借書（門廊和 Lv1 一樣）
  return {groups:{...vip,
    readers:{who:['小黃帽＋書包','老師','背包','奶奶','爺爺'],max:2,
      inside:true,stairs:true,door,in:inPath,out:inPath.slice(0,-1).reverse()},
    returnBooks:{who:['郵差'],max:1,sec:[4,8],door,in:approach,
      stay:[{at:[.05,1.16],act:'stand',face:[0,.26]}],out:[...approach].reverse()},
  }};
}

export default {t:'library',lv:{
  1:level([[0,2.66],[0,1.88],[0,1.30]]),
  2:level([[0,2.64],[0,1.76],[0,1.29]],2),
  3:level([[-.10,2.65],[-.10,1.78],[0,1.29]],3),
}};
