/* s2_japanese.js：從三塊踏腳石到門檻，紅布長板凳座面為 .37。 */
import { xmasAct } from './xmas-acts.js?v=planet0102d';
const entrance = {
  inside:true, stairs:true, door:[.10,1.52],
  in:[[.10,1.35],[0,1.0],[.06,.65],[.06,.34],[.06,-.26]],
  out:[[.06,.34],[.06,.65],[0,1.0],[.10,1.35]],
};

// Same doorway and ground as ordinary visitors; snack stage left of the bench.
const center=[-.36,1.47], rel=L=>L.map(([x,z])=>[x-center[0],z-center[1]]), insideM=[-.10,-.46],insideA=[.22,-.26];
const snack=xmasAct('xFoodJapanese',[...center,0],{door:entrance.door,info:{type:'japanese',lv:1,fade:.16,deep:.08,
 from:{m:rel([[-.20,1.22],[.06,.83],[.06,.34],[.06,.05],insideM]),a:rel([[.32,1.39],[.10,.94],[.06,.34],[.06,.06],insideA])},
 way:{m:rel([[-.49,1.15],[-.22,.86],[.06,.63],[.06,.34],[.06,.05],insideM]),a:rel([[.10,1.15],[.06,.65],[.06,.34],[.06,.06],insideA])}},
 extra:{pool:'special'}});
/* 12-31 家長：紅布長板凳坐著吃三色丸子。站位：椅子前面跳上去、跳下來 */
const sc=[.97,1.15], sr=L=>L.map(([x,z])=>[+(x-sc[0]).toFixed(3),+(z-sc[1]).toFixed(3)]), IM=insideM, IA=insideA;   // 門裡面和站著吃同一點
const sit=xmasAct('xFoodJapaneseSit',[...sc,0],{door:entrance.door,go:[],info:{type:'japanese',lv:1,fade:.16,deep:.08,front:.32,
 seat:{x:.23,y:.37,table:.37,fwd:.095,yaw:.25,sink:{m:.110,a:.095}},
 from:{m:sr([[-.20,1.22],[.06,.83],[.06,.34],[.06,.05],IM]),a:sr([[.32,1.39],[.10,.94],[.06,.34],[.06,.06],IA])},
 way:{m:sr([[.74,1.46],[.45,1.45],[.10,1.15],[.06,.65],[.06,.34],[.06,.05],IM]),a:sr([[1.20,1.46],[.81,1.47],[.45,1.45],[.10,1.15],[.06,.65],[.06,.34],[.06,.06],IA])}},
 extra:{pool:'special',clears:['bench']}});
export default {t:'japanese', lv:{1:{groups:{
  vipJapanese:snack,
  vipJapaneseSit:sit,
  work:{...entrance,who:['廚師'],max:1,sec:[30,60]},
  guests:{...entrance,who:'*',no:['廚師'],max:2},
  bench:{who:'*',no:['廚師'],max:2,door:[1.0,1.55],in:[[1.0,1.48]],
    stay:[
      {at:[.82,1.15],act:'sit',face:[.82,1.52],seat:.37,pair:'red-bench',stand:[.60,1.47],go:[[.82,1.47]]},
      {at:[1.16,1.15],act:'sit',face:[1.16,1.52],seat:.37,pair:'red-bench',stand:[1.44,1.45],go:[[1.16,1.47]]},
    ],out:[[1.0,1.48]]},
}}}};
