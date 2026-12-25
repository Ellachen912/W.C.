/* s2_donut.js：木門在 x=.75（門檻 z≈-.07）。兩張小圓桌在 (-1.2,1.05)、(.45,1.05)，桌子兩側是甜甜圈小圓凳（x±.30）；
   客人進店（淡入店裡）或坐在門口小桌；市長、Avery 站在桌邊。沒有店員、不做櫃台動作。避開：立牌(1.75,.5)、盆栽。 */
import { shopVisit, sitVisit } from './shop-acts.js?v=fd5';   // 12-25 美食組
const entrance = {
  inside:true, stairs:true, door:[.75,1.50],
  in:[[.75,1.45],[1.05,1.05],[1.05,.45],[.75,.10],[.75,-.30]],
  out:[[.75,.10],[1.05,.45],[1.05,1.05],[.75,1.45]],
};

function table(x,pair){
  return {
    who:['小孩','小女孩','小黃帽＋書包','大人'],no:['市長','Avery'],max:2,door:[x,1.55],in:[[x,1.50]],
    stay:[-1,1].map(side=>({
      at:[x+side*.30,1.05],act:'sit',face:[x,1.05],seat:.37,pair,
      go:[[x+side*.30,1.48]],stand:[x+side*.38,1.43],sec:[12,25],
    })),out:[[x,1.50]],
  };
}

export default {t:'donut', lv:{1:{groups:{...shopVisit('donut',1),...sitVisit('donut'),
  guests:{...entrance,who:['小孩','小女孩','小黃帽＋書包','大人'],no:['市長','Avery'],max:1,sec:[20,40]},
  leftTable:table(-1.2,'donut-left'),
  rightTable:table(.45,'donut-right'),
  vip:{who:['市長','Avery'],max:2,sec:[12,25],door:[-.4,1.55],in:[[-.4,1.50]],
    stay:[
      {at:[-.75,1.45],act:'stand',face:[-1.2,1.05],pair:'donut-vip'},
      {at:[-.05,1.45],act:'stand',face:[.45,1.05],pair:'donut-vip'},
    ],out:[[-.4,1.50]]},
}}}};
