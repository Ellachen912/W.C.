/* 海生館（s2_aquarium.js；1 格，正門朝 +z）。
   座標是用畫面對位量出來的：玻璃大門和「木星海生館」招牌在 x -.65、z .44；門前是木頭平台，鯨魚水池在 x .6、z 1.5 附近
   （池半徑約 1.1），石板斜坡從 x -.65 往南接到人行道（z 3.43）；平台左右各有一張長椅和圓花盆（家長 12-02：不坐，只站著看）。
   - visitors：從斜坡走到平台、繞過水池左邊，進玻璃大門淡掉。
   - whaleL／whaleR：站在水池邊朝鯨魚方向站著看（頭稍微抬起）。 */
import { BALLOON_STANDS } from '../visit-balloon.js';
const ALL=['大人','小孩','背包','老師','小黃帽＋書包'], NO=['嬰兒車','遛狗'];
const inPath=[[-.65,3.0],[-.95,2.3],[-1.1,1.5],[-.95,.95],[-.65,.65],[-.65,.3]];
const visitors={who:[...ALL,'市長','Avery'],no:NO,max:2,inside:true,stairs:true,door:[-.65,3.43],in:inPath,out:inPath.slice(0,-1).reverse(),
  childPickup:{kind:'aquarium',after:4,via:[[-1.08,2.68]],face:BALLOON_STANDS.aquarium,leave:[[-.90,2.93]]}
};
const look=(at,face)=>({who:[...ALL,'嬰兒車'],no:['市長','Avery'],max:1,sec:[6,12],door:[at[0],3.43],in:[[at[0],3.0],at],out:[[at[0],3.0]],stay:[{at,act:'look',face,up:.2}]});
export default {t:'aquarium',lv:{1:{groups:{
  visitors,
  whaleL:look([-.95,2.1],[.6,1.5]),
  whaleR:look([1.9,2.6],[.6,1.5]),
}}}};
