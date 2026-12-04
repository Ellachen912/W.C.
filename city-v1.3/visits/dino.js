/* 恐龍博物館（s2_dino.js 不用；實際是 dinosaur-park.js 兩格共用單色廣場）。
   座標：兩格中間為原點，正門朝 +z。公園格中心 (-3.84,+2.22)、博物館格中心 (+3.84,-2.22)；兩格南邊都是馬路。
   家長 12-02：沒有長椅、化石桌，也不坐下，只有「走進博物館淡掉」和「站著抬頭看」。 */
import { BALLOON_STANDS } from '../visit-balloon.js';
/* 這塊地的畫圖座標是「世界座標軸」（建築畫在 anchor 上，anchor 反轉了這塊地的 30° 旋轉）；
   路線檔要用這塊地自己的座標，所以下面把世界軸的座標轉 +30°。 */
const T=Math.PI/6, rot=(x,z)=>[+(x*Math.cos(T)-z*Math.sin(T)).toFixed(2),+(x*Math.sin(T)+z*Math.cos(T)).toFixed(2)];
const P=[-3.84,2.22], M=[3.84,-2.22];
const p=(x,z)=>rot(P[0]+x,P[1]+z), m=(x,z)=>rot(M[0]+x,M[1]+z);
const ALL=['大人','小孩','背包','老師','小黃帽＋書包','畫家'], NO=['嬰兒車','遛狗'];
const door=m(0,3.43), inPath=[m(0,2.9),m(0,2.2),m(0,1.85),m(0,1.55),m(0,1.3),m(0,1.0)];
const museum={who:[...ALL,'市長','Avery'],no:NO,max:2,inside:true,stairs:true,door,in:inPath,out:inPath.slice(0,-1).reverse(),
  childPickup:{kind:'dino',after:4,via:[m(-.35,2.17),m(-.88,2.19)],face:m(...BALLOON_STANDS.dino),leave:[m(-.50,2.57)]}
};
/* 站在石台前抬頭看（up＝頭抬起的角度） */
const spot=(at,face,dx,dz)=>({who:ALL,no:['市長','Avery'],max:1,sec:[6,12],door:p(dx,dz),in:[at],out:[at],stay:[{at,act:'look',face,up:.32}]});
const trex=spot(p(-.9,.5),p(-1.62,.43),-.9,3.43), tri=spot(p(1.0,.85),p(1.62,.59),1.0,3.43), brach=spot(p(.2,-.75),p(.12,-1.72),0,3.43);
const ptero=spot(m(1.0,1.75),m(1.53,2.24),1.0,3.43);
export default {t:'dino',lv:{1:{groups:{museum,trex,tri,brach,ptero}}}};
