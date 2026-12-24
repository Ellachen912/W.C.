import { TEA_TURN } from '../vip_xmas_yard.js?v=xm1223';
import {XMAS_SWING_SECONDS} from '../vip_xmas_swing.js?v=sw1223';
import { deerSites, sleighDepthOffset, teaSite } from '../xmas-layout.js?v=back1218';
const frontDoor=[0,3.43];
/* mayor.js M1–M5: use the villa front door. Lv2+ paths go around
   the fountain; Lv5 also keeps the original white gazebo bench. */
import { activeFestival } from '../festival.js?v=1ef';
import { dogStand, dogPlaySeconds } from '../dog_play.js?v=1';
/* 12-23 家長：市長、Avery 和小狗一起玩，六組各約 40 秒（動作在 dog_acts_a.js、dog_acts_b.js）。站的位置直接用動作的第一個走位，這裡只寫從大門怎麼走過去
   （避開小狗的起點、水盆、狗屋）。洗澡聖誕期間不排（下雪會冷）。 */
/* 12-23 家長：路線自己量最好的 → 從大門到站位量過，最短、最多轉一次彎，離對方站的位置 .33 以上（Avery 先進、直直走過去） */
const DOG_GO={
  dogFetch:{a:[],m:[[1.24,2.55]]},
  dogSnack:{a:[],m:[[1.18,2.50]]},
  dogTug:{a:[],m:[[.64,2.75]]},
  dogBath:{a:[],m:[]},
  dogDig:{a:[[1.0,2.40]],m:[]},
  dogHide:{a:[[1.24,2.65]],m:[]},
};
const dogGroups=()=>{ const f=activeFestival(), out={};
  for(const [act,go] of Object.entries(DOG_GO)){ if(act==='dogBath'&&f==='xmas') continue; const sec=dogPlaySeconds(act)+.1;
    const stay=k=>{ const [x,z,yaw]=dogStand(act,k); return {at:[x,z],act,face:[x+.5*Math.sin(yaw),z+.5*Math.cos(yaw)],go:go[k],sec:[sec,sec]}; };
    out[act]={family:'dog',pool:f?'festival':'special',fixed:true,sync:true,byRole:true,who:['市長','Avery'],max:2,door:frontDoor,in:[],out:[],stay:[stay('m'),stay('a')]}; }
  /* 12-24 家長：帶小狗出門，先在家裡扣牽繩（不列入六組輪流，由 life.js 的 tripTick 叫） */
  if(!f){ const act='dogLeash', sec=dogPlaySeconds(act)+.1, stay=k=>{ const [x,z,yaw]=dogStand(act,k); return {at:[x,z],act,face:[x+.5*Math.sin(yaw),z+.5*Math.cos(yaw)],go:[],sec:[sec,sec]}; };
    out[act]={family:'dog',pool:'special',actionOnly:true,fixed:true,sync:true,byRole:true,who:['市長','Avery'],max:2,door:frontDoor,in:[],out:[],stay:[stay('m'),stay('a')]}; }
  return out; };
const courtyardGroups=lv=>{
  const festival=activeFestival(), christmas=festival==='xmas';
  /* 12-17 家長：春節、元宵的庭院鞦韆、茶座也要接進城裡（各節慶使用與一般版相同的分級鞦韆座標；茶座 -1.76,1.935）。舞獅在城裡沒有動畫，先不接。 */
  const common={who:['市長','Avery'],door:frontDoor,in:[],out:[],max:2};
  const groups={};
  if(lv>=3){
    const yaw=lv===5?-.08:-.50, cx=lv===5?1.91:2.12, cz=lv===5?.44:.58;
    const at=dx=>[cx+dx*Math.cos(yaw),cz-dx*Math.sin(yaw)];
    groups.yardSwing={...common,gardenAction:'swing',...(christmas||!festival?{xmasSwing:true,fixed:true}:{}),pool:festival?'festival':'special',   /* 12-17 家長：節慶時盪鞦韆也算節慶・特殊 */stay:[-.16,.16].map(dx=>{
      const seat=at(dx), stand=[seat[0]+Math.sin(yaw)*.63,seat[1]+Math.cos(yaw)*.63];
      return {at:seat,act:'sit',seat:.21,   /* 12-20 家長：鞦韆改低，和長椅一樣高（實際高度 visit.js 量椅墊） */
        face:[seat[0]+Math.sin(yaw),seat[1]+Math.cos(yaw)],stand,
        go:[[.7,3.05],[1.12,2.66],[1.18,1.9],stand],sec:christmas||!festival?[XMAS_SWING_SECONDS,XMAS_SWING_SECONDS]:[11,16]};
    })};
  }
  if(christmas){
    const offset=sleighDepthOffset(lv);
    groups.yardDeer={...common,gardenAction:'xdeer',pool:'festival',stay:deerSites.map((deer,i)=>{   // 12-22 家長：40 秒版，加餵紅蘿蔔（vip_xmas_yard.js）
      const z=deer.z+offset, pet=[deer.x+deer.reachX,z+deer.reachZ];
      return {at:pet,act:'xDeer',face:[deer.x,z],go:[[.34,3.10],[-.24,2.91],pet],sec:[44,44],deer:i};
    }),fixed:true,sync:true,byRole:true,sec:[44,44],stage:[0,offset]};
  }
  if(festival==='cny'&&lv>=3){
    /* 12-17 春節：舞獅看拜年。路線、站位、座標照新春場景 spring/mayor.js 的 lion 演出（march 市長走去打鼓、watch Avery 走去看）；打鼓、獅子、拍手由 spring/mayor.js 的 __wcAfterWalkers 擺。 */
    const sx=lv<4?-1.28:-.136, sz=lv<4?-.963:-.134, endX=-1.247+sx, endZ=2.87+sz;
    const march=lv<4?[[1.51,1.71],[1.06,2.31],[.42,2.78],[-.71,2.82],[-1.65,2.59],[-2.15,2.39],[-2.43,2.18]]:[[1.51,1.71],[1.06,2.31],[.55,2.86],[-.14,3.2],[-.91,3.18],[-1.31,3.04]];
    const watch=lv<4?[[1.89,1.74],[1.15,1.95],[.71,2.34],[-.04,2.47],[-.76,2.38]]:[[1.89,1.74],[1.13,1.94],[.78,2.47],[.51,2.86]];
    const lead=[[.7,3.05],[1.62,2.62]], lion=[-.362+sx,2.945+sz];
    groups.yardLion={...common,pool:'festival',sync:true,fixed:true,byRole:true,gardenAction:'lion',sec:[10,11],stay:[
      {at:[endX,endZ],act:'stand',face:[-.932+sx,2.837+sz],go:[...lead,...march]},
      {at:[.165+sx,3.144+sz],act:'stand',face:lion,go:[...lead,...watch]}]};
  }
  if(lv>=4){
    var z=christmas?teaSite.z:1.935+HOUSE_BACK;   /* 12-18：茶桌跟著房子往後（只有 Lv4 起有茶桌） */
    const turn=TEA_TURN;
    groups.yardTea={...common,gardenAction:'tea',pool:(christmas||festival==='lantern')?'festival':'special',   /* 元宵吃湯圓是元宵專屬 */stay:[-.52,.52].map(dx=>{
      const x=teaSite.x+dx, stand=[x,z+.295];
      return {at:[x,z-.065],act:'sit',...(festival==='lantern'?{}:{treat:christmas?'gingerbread':'tea'}),
        seat:.32,face:!christmas?[teaSite.x,z]:[x+(dx<0?1:-1)*Math.cos(turn),z-.065+Math.sin(turn)],stand,go:[[.55,3.09],[-.52,2.46],stand],sec:[12,16]};
    })};
  }
  if(lv>=4&&christmas) Object.assign(groups.yardTea,{fixed:true,sync:true,byRole:true,sec:[40,40],stage:[teaSite.x,z]});   /* 12-23：腿伸平以後正對桌子會踢到桌子 → 斜斜坐，腿朝鏡頭那邊 */   // 12-22 家長：聖誕下午茶 40 秒版（vip_xmas_yard.js）
  /* 12-17 家長：春節（不是元宵）的茶座照新春場景 teaTime 原樣演 23 秒（喝茶、吃桃花糕、Avery 起身拿點心遞給市長、再回座），由 spring/mayor.js 的 yard.script.teaCny 接手位置和動作 */
  if(lv>=4&&festival==='cny') groups.yardTea={...groups.yardTea,script:'teaCny',sync:true,byRole:true,fixed:true,pool:'festival',sec:[30,30]};
  /* 12-17 家長：Lv5 望遠鏡（新春場景／日常版按鈕「望遠鏡」）搬進城裡：市長從門口進屋、到屋頂走到望遠鏡看一看、再下來；Avery 在門口等。聖誕版房子沒有望遠鏡，所以聖誕不做 */
  if(lv>=5&&!christmas) groups.yardScope={who:['市長','Avery'],max:2,door:frontDoor,in:[],out:[],pool:'special',script:'scope',sync:true,byRole:true,fixed:true,sec:[16,16],
    stay:[{at:[0,.80+HOUSE_BACK],act:'stand',face:[0,.2+HOUSE_BACK],go:[[0,3.10],[1.08,2.67],[1.11,1.88],[.96,1.29],[.50,1.01],[0,.8+HOUSE_BACK]]},
          {at:[.24,.76+HOUSE_BACK],act:'stand',face:[0,.2+HOUSE_BACK],go:[[0,3.10],[1.08,2.67],[1.11,1.88],[.96,1.29],[.50,1.01],[.24,.76+HOUSE_BACK]]}]};   // 12-19 22:28：Avery 原本先走到 -.24 再橫穿市長走到 .24（會穿過市長）→ 直接走到自己的位置
  return groups;
};
const withYard=(lv,base)=>({ get groups(){
  const out={...base.groups,...courtyardGroups(lv),...(lv>=3&&window.__wcMayorDog?dogGroups():{})};
  /* 12-18 23:26 家長：取消 12-16「聖誕期間不進屋」——市長他們也要進屋休息 */
  /* 12-18 23:16 家長：聖誕節、春節（元宵同一個新春庭院）Lv3 起，市長的家站點取消（見 visits/stations.js FEST_ST），院子裡只剩節慶動作（接續動作照常，23:20 家長）；進屋休息、Avery 等門、望遠鏡照留 */
  if(['xmas','cny','lantern'].includes(activeFestival())&&lv>=3){
    for(const k of Object.keys(out)){ const G=out[k]; if(['mail','vipHome','averyDoor','yardScope'].includes(k)) continue; if(G.pool!=='festival') delete out[k]; }   // 23:20 家長：進屋休息、Avery 等門、望遠鏡照留
  }
  return out;
} });
const steps0=[[0,.31],[0,.24],[0,.12],[0,-.23]];
/* 12-18 家長：Lv4、Lv5 房子往後挪 .35（spring/mayor.js、xmas_villa.js 的 HOUSE_BACK），門口、台階、Avery 等門、郵差的位置一起往後 */
const HOUSE_BACK=-.35;
function home(approach,withBench=false,dz=0){
  const steps=steps0.map(([x,z])=>[x,z+dz]);
  const porch=[...approach,[0,.72+dz]];
  const inside={door:frontDoor,in:[...porch,...steps],
    out:[...porch,...steps.slice(0,-1)].reverse(),stairs:true,inside:true,max:1};
  const common={door:frontDoor,in:porch,out:[...porch].reverse(),max:1};
  return {groups:{
    vipHome:{...inside,who:['市長','Avery'],sec:[15,30]},
    averyDoor:{...common,who:['Avery'],sec:[7,14],stay:[{at:[-.24,.76+dz],act:'waitdoor',face:[-.24,2.76]}]},
    mail:{...common,who:['郵差'],sec:[4,8],stay:[{at:[.25,.85+dz],act:'stand',face:[0,.16+dz]}]},
    ...(withBench?{vipBench:{who:['市長','Avery'],max:2,door:[-.22,3.43],in:[],out:[],
      stay:[
        {at:[-2.27,1.48],act:'sit',seat:.315,face:[-2.27,2.1],pair:'gazebo',stand:[-2.27,2.04],
          go:[[-.9,3.2],[-1.9,2.62],[-2.24,2.24],[-2.27,2.04]],sec:[10,10]},
        {at:[-1.93,1.48],act:'sit',seat:.315,face:[-1.93,2.1],pair:'gazebo',stand:[-1.93,2.04],
          go:[[-.72,2.95],[-1.72,2.45],[-1.96,2.24],[-1.93,2.04]],sec:[10,10]},
      ]}}:{}),
  }};
}

export default {t:'mayor',lv:{
  1:withYard(1,home([[0,2.77],[0,1.65]])),
  2:withYard(2,home([[0,2.95],[.82,2.57],[.86,1.49],[.49,1.02]])),
  3:withYard(3,home([[0,3.00],[.91,2.62],[.93,1.46],[.51,1.02]],false,HOUSE_BACK)),
  4:withYard(4,home([[0,3.05],[1.01,2.65],[1.02,1.45],[.51,1.03]],false,HOUSE_BACK)),
  5:withYard(5,home([[0,3.10],[1.08,2.67],[1.11,1.88],[.96,1.29],[.50,1.01]],false,HOUSE_BACK)),
}};
