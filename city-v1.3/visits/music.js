/* 音樂廳（s2_music.js；1 格，正門朝 +z；模型是烘好的一整塊，座標用畫面對位量出來）。
   玻璃大門和「音樂廳」招牌在 x -.5、z 1.5 附近；門前是石板廣場，正對門口有一池淺水（x -2.2～1.6、z 2.2～2.8），
   水裡兩塊白色踏石在 x -1.8 和 0、z 2.5；兩側各一棵櫻花樹（x ±2.4、z 2.4，花圃圈起來）。
   - visitors：人行道 → 踏石 → 玻璃大門，淡掉。
   - facade：站在池前抬頭看建築和招牌。 */
const ALL=['大人','小孩','背包','老師','小黃帽＋書包','畫家'], NO=['嬰兒車','遛狗','市長','Avery'];
const inPath=[[0,3.05],[0,2.5],[-.3,2.0],[-.5,1.7],[-.5,1.35]];
const visitors={who:ALL,no:NO,max:3,inside:true,stairs:true,door:[0,3.43],in:inPath,out:inPath.slice(0,-1).reverse()};
const facade={who:[...ALL,'嬰兒車','奶奶','爺爺'],no:['市長','Avery'],max:2,sec:[6,12],door:[1.0,3.43],in:[[1.0,3.0]],out:[[1.0,3.0]],
  stay:[{at:[1.0,3.0],act:'look',face:[-.5,1.5],up:.3}]};
export default {t:'music',lv:{1:{groups:{visitors,facade}}}};
