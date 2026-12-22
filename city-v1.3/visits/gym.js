/* B-5 運動中心（s3_gym.js；2 格）。座標：兩格中間為原點，x 沿兩格排列方向、正門朝 +z；左格中心 (-4.44,0)、右格 (4.44,0)，中間是路（x -.8～.8）。
   左格運動公園：從中間那條路接進來的直步道（z .05，高 .14）。
   - 泳池：池畔木平台高 .45，台階在 x -4.4～-3.8、z -.3～-.7，一階一階走上去，站在平台上看泳池（池水在 z -1.5～-2.6）。
   - 足球場（12-22，原本網球場）：見下面 soccer；地燈 bollard 在 z .42（x -6.14、-5.04、-3.84、-2.74）。
   右格：Lv1 草地上的長椅 (3.44,1.9)（轉 .3，座面 .30）；Lv2 棒球場，從中間的路走到正門口（x 1.1 附近的開口）進去。 */
const D=[-1.05,.05];
const pool={who:['大人','小孩'],no:['嬰兒車','遛狗'],max:2,stairs:true,sec:[8,15],door:D,
  in:[[-2.2,.05],[-4.1,.05],[-4.1,-.3],[-4.1,-.5],[-4.1,-.7],[-4.1,-.95]],
  out:[[-4.1,-.7],[-4.1,-.5],[-4.1,-.3],[-4.1,.05],[-2.2,.05]],
  stay:[{at:[-4.35,-1.25],act:'look',face:[-4.6,-2.1]},{at:[-3.75,-1.25],act:'look',face:[-3.5,-2.1]}]};
/* 12-22 網球場改足球場（x -6.19～-2.69、z .55～2.7，後面和兩側有圍網，正面沒有）：居民從前面的人行道進來，站在場邊看 */
const soccer={who:['大人','小孩'],max:2,sec:[8,15],door:[-2.95,3.08],in:[],out:[],
  stay:[{at:[-3.25,2.95],act:'look',face:[-4.2,1.6]},{at:[-3.62,3.0],act:'look',face:[-4.5,1.6]}]};
/* 12-22 家長：市長在足球場踢足球（vip_dribble.js，40 秒），Avery 在場邊看；踢完市長揮手，Avery 走過去會合。
   市長站 (-4.99,1.47) 面向 +x：運球、繞三角錐、挑球都在場內（量過腳和球的範圍 .64×1.21） */
const vipSoccer={who:['市長','Avery'],max:2,byRole:true,sync:true,fixed:true,split:true,pool:'special',meetAt:[-4.99,1.93],sec:[40,40],door:[-3.54,3.1],in:[],out:[],
  stay:[{at:[-4.99,1.47],act:'dribble',face:[-3.99,1.47],go:[[-3.75,2.4],[-5.25,1.75]],sec:[40,40]},{at:[-4.94,2.52],act:'look',face:[-4.6,1.4],go:[[-3.75,2.5]],sec:[40,40]}]};
const yaw=.3, fx=Math.sin(yaw), fz=Math.cos(yaw);
const bench={who:['大人','小孩'],max:2,door:[1.25,2.3],in:[],out:[],
  stay:[-.14,.14].map(o=>{ const x=3.44+Math.cos(yaw)*o, z=1.9-fx*o, sx=x+fx*.45, sz=z+fz*.45;
    return {at:[x,z],seat:.30,act:'sit',pair:'gym-bench',face:[x+fx,z+fz],stand:[sx,sz],go:[[sx-.3,sz+.05],[sx,sz]],sec:[10,16]}; })};
const ballpark={who:['大人','小孩'],no:['遛狗'],max:2,inside:true,sec:[8,20],door:[-.6,0],in:[[.8,0],[1.25,0]],out:[[.8,0]]};
/* vipSoccer 放第一個：剛開遊戲時市長和 Avery 從這一組的門口（球場前面）開始 */
export default {t:'gym',lv:{1:{groups:{vipSoccer,pool,soccer,bench}},2:{groups:{vipSoccer,pool,soccer,ballpark}}}};
