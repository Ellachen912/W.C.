/* s1_more.js：遊戲 Lv1 使用大型店面。座標乘 1.25；桌面及椅面共用 breakfast-layout.js。
   正門由最左桌外側繞入，避開左側座位與煎台。 */
import { xmasAct } from './xmas-acts.js?v=harvest1260';
import { BREAKFAST_LAYOUT as BL } from '../breakfast-layout.js?v=bf4';
const entrance = {
  inside:true, stairs:true, door:[-1.93,1.56],
  in:[[-2.10,1.19],[-1.92,.74],[-1.2875,.40],[-1.2875,-.28125],[-1.2875,-.59]],
  out:[[-1.2875,-.28125],[-1.2875,.40],[-1.92,.74],[-2.10,1.19]],
};

/* 正式左桌：桌面與椅面按正式模型；正式半格 fit 只壓縮 z (.853)，舞台內的走位用實際距離。 */
const cx=-1.3125,cz=1.1875,fit=BL.fitZ,L=w=>w.map(([x,z])=>[x-cx,(z-cz)*fit]);
const from={
  m:L([[-2.07,1.51],[-2.10,1.19],[-1.92,.74],[-1.2875,.40],[-1.2875,-.28125],[-1.2875,-.59]]),
  a:L([[-1.70,1.63],[-2.10,1.19],[-1.92,.74],[-1.2875,.40],[-1.2875,-.28125],[-1.2875,-.59]])};
const way={
  m:L([[-1.3125,1.444],[-1.84,1.60],[-2.10,1.19],[-1.92,.74],[-1.2875,.40],[-1.2875,-.28125],[-1.2875,-.59]]),
  a:L([[-1.3125,1.444],[-1.84,1.65],[-2.10,1.19],[-1.92,.74],[-1.2875,.40],[-1.2875,-.28125],[-1.2875,-.59]])};
const breakfast=xmasAct('xFoodBreakfast',[cx,cz,0],{door:entrance.door,info:{type:'breakfast',lv:1,from,way,fade:.18,deep:.12,table:{y:BL.tableHeight},seat:{x:.4,y:BL.chairHeight,sink:{m:.116,a:.095}}},extra:{pool:'special',clears:['table']}});
/* xmasAct 產生的 stand 在舞台座標；路線進場會再套 fit，這裡轉回建築圖紙座標。 */
for(const st of breakfast.stay){st.at[1]=cz+(st.at[1]-cz)/fit;st.face[1]=cz+(st.face[1]-cz)/fit;}
export default {t:'breakfast', lv:{1:{groups:{
  vipBreakfast:breakfast,
  work:{...entrance,who:['廚師'],max:1,sec:[30,60]},
  guests:{...entrance,who:'*',no:['廚師'],max:2},
  table:{who:'*',no:['廚師'],max:2,door:[-1.31,1.60],in:[[-1.31,1.57]],
    stay:[
      {at:[-1.7125,1.1875],act:'sit',face:[-1.3125,1.1875],seat:BL.chairHeight,pair:'breakfast-table',
        stand:[-1.83,1.56],go:[[-1.7125,1.57]],sec:[12,25]},
      {at:[-.9125,1.1875],act:'sit',face:[-1.3125,1.1875],seat:BL.chairHeight,pair:'breakfast-table',
        stand:[-.80,1.56],go:[[-.9125,1.57]],sec:[12,25]},
    ],out:[[-1.31,1.57]]},
}}}};
