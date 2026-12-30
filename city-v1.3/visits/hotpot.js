/* s2_hotpot.js：雙開門在 x=.80（門檻 z≈-.06）。市長與 Avery 依真實樓梯到二樓用餐；其他客人維持原路線；
   市長、Avery 站在店門口往屋頂的大鴛鴦鍋看。沒有店員、不做櫃台動作。避開：立牌(1.85,.55)、青菜箱(-2.05,-.05)、盆栽。 */
import { xmasAct } from './xmas-acts.js?v=harvest1237';
import {HOTPOT_TABLE} from '../hotpot-table.js?v=bh1228r6focus';
const hotpotShow=xmasAct('xFoodHotpot',[...HOTPOT_TABLE.at,0],{door:[.80,1.53],info:{},extra:{pool:'special',clears:['guests','bench','vip']}});
// 路線起點／終點都在門外；動作中的樓梯及桌位由同一份室內尺寸決定。
hotpotShow.stay[0].at=[.51,.82];hotpotShow.stay[0].face=[.85,1.22];
hotpotShow.stay[1].at=[1.06,1.05];hotpotShow.stay[1].face=[.72,1.46];
const entrance = {
  inside:true, stairs:true, door:[.80,1.50],
  in:[[.80,1.10],[.80,.40],[.80,.02],[.80,-.30]],
  out:[[.80,.02],[.80,.40],[.80,1.10]],
};

export default {t:'hotpot', lv:{1:{groups:{
  vipFood:hotpotShow,
  guests:{...entrance,who:['小孩','小女孩','小黃帽＋書包','大人'],no:['市長','Avery'],max:2,sec:[20,40]},
  bench:{who:['小孩','小女孩','大人'],no:['市長','Avery'],max:2,door:[-1.05,1.50],in:[[-1.05,1.05]],
    stay:[-1,1].map(side=>({at:[-1.05+side*.2,.58],act:'sit',face:[-1.05+side*.2,1.2],seat:.34,pair:'hotpot-bench',
      go:[[-1.05+side*.2,1.0]],stand:[-1.05+side*.2,1.0],sec:[10,20]})),
    out:[[-1.05,1.05]]},
  vip:{who:['市長','Avery'],max:2,sec:[10,18],door:[.25,1.53],in:[[.25,1.45]],
    stay:[
      {at:[.0,1.15],act:'look',face:[.55,-.8],pair:'hotpot-vip'},
      {at:[.5,1.15],act:'look',face:[.55,-.8],pair:'hotpot-vip'},
    ],out:[[.25,1.45]]},
}}}};


