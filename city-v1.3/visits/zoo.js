/* 動物園（zoo-test/site.js；2 格，兩格中間為原點，入口朝 +z）。
   家長 12-02：動物園在外面看就好。整個園區用透明柵欄圍起來，人站在柵欄外的人行道上，看裡面的動物，不進去。 */
import { BALLOON_STANDS } from '../visit-balloon.js?v=cityReview1';
const WHO=['大人','小孩','背包','老師','小黃帽＋書包','奶奶','爺爺','遛狗','嬰兒車'];
const at=(x,z,fx,fz,sec)=>({who:WHO,no:['市長','Avery'],max:1,sec:sec||[6,12],door:[x+(x<0?-.15:x>0?.15:0),z+.45],in:[[x,z]],out:[[x,z]],stay:[{at:[x,z],act:'look',face:[fx,fz]}]});
/* 家長 12-04：飼育員是居民——上班就從大門走進園區（園區裡的飼育員這時才出現工作），下班在城市裡逛 */
const work={who:['飼育員'],max:1,inside:true,sec:[50,90],door:[0,3.4],in:[[0,2.95],[0,2.45],[0,1.95]],out:[[0,2.45],[0,2.95]]};
export default {t:'zoo',lv:{1:{groups:{
  work,
  gate:{...at(0,2.9,1.05,.13),            // 在大門外看長頸鹿，領完氣球回人行道
    who:[...WHO,'市長','Avery'],no:[],max:2,
    stay:[{at:[.24,2.92],act:'look',face:[1.05,.13]},{at:[-.24,2.93],act:'look',face:[1.05,.13]}],
    childPickup:{kind:'zoo',vipKinds:['zoo','antlers'],after:1,via:[[-.17,2.35],[-.20,1.76],[-.49,1.48]],face:BALLOON_STANDS.zoo,leave:[[-.17,1.78],[-.17,2.35],[0,3.35]]}
  },
  southL:at(-2.3,3.7,-3.5,1.6),            // 左邊柵欄外看大象
  southR:at(2.3,3.7,3.4,2.2),              // 右邊柵欄外看鴕鳥
}}}};
