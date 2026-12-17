import { deerSites, sleighDepthOffset, teaSite } from '../xmas-layout.js';
const frontDoor=[0,3.43];
/* mayor.js M1–M5: use the villa front door. Lv2+ paths go around
   the fountain; Lv5 also keeps the original white gazebo bench. */
import { activeFestival } from '../festival.js?v=1ef';
import { DOG_PLAY } from '../mayor_pets.js?v=n1210b';
/* 12-10 家長：小狗只在右邊靠樹的空地活動；市長、Avery 要跟小狗玩就走到那邊站著（小狗會跑過來跳、握手、繞圈跑），比較不會跟其他人衝突。養了小狗（Lv3 起）才有這條。 */
const dogPlay=lv=>{ const p=DOG_PLAY[lv]; return {family:'dog',pool:'special',who:['市長','Avery'],max:1,door:frontDoor,in:[],out:[],stay:[{at:p.at,act:'pat',face:p.face,go:p.go,sec:[12,18]}]}; };   // 蹲下來摸小狗的頭（vip_common.js 的 pat）
const courtyardGroups=lv=>{
  const festival=activeFestival(), christmas=festival==='xmas';
  /* 12-17 家長：春節、元宵的庭院鞦韆、茶座也要接進城裡（新春場景的鞦韆、茶座座標和一般版相同：鞦韆 1.91,1.26；茶座 -1.76,1.935）。舞獅在城裡沒有動畫，先不接。 */
  const common={who:['市長','Avery'],door:frontDoor,in:[],out:[],max:2};
  const groups={};
  if(lv>=3){
    const yaw=-.22, cx=1.91, cz=1.26;
    const at=dx=>[cx+dx*Math.cos(yaw),cz-dx*Math.sin(yaw)];
    groups.yardSwing={...common,gardenAction:'swing',pool:'special',stay:[-.16,.16].map(dx=>{
      const seat=at(dx), stand=[seat[0],1.89];
      return {at:seat,act:'sit',seat:christmas?.36:lv>=4?.35:.31,
        face:[seat[0]+Math.sin(yaw),seat[1]+Math.cos(yaw)],stand,
        go:[[.7,3.05],[1.62,2.62],stand],sec:[11,16]};
    })};
  }
  if(christmas){
    const offset=sleighDepthOffset(lv);
    groups.yardDeer={...common,gardenAction:'pet',pool:'festival',stay:deerSites.map((deer,i)=>{
      const z=deer.z+offset, pet=[deer.x+deer.reachX,z+deer.reachZ];
      return {at:pet,act:'pat',face:[deer.x,z],go:[[.34,3.10],[-.24,2.91],pet],sec:[8,12],deer:i};
    })};
  }
  if(lv>=4){
    const z=christmas?teaSite.z:1.935;
    groups.yardTea={...common,gardenAction:'tea',pool:christmas?'festival':'special',stay:[-.52,.52].map(dx=>{
      const x=teaSite.x+dx, stand=[x,z+.295];
      return {at:[x,z-.065],act:'sit',...(festival==='lantern'?{}:{treat:christmas?'gingerbread':'tea'}),
        seat:.32,face:[teaSite.x,z],stand,go:[[.55,3.09],[-.52,2.46],stand],sec:[12,16]};
    })};
  }
  return groups;
};
const withYard=(lv,base)=>({ get groups(){
  const out={...base.groups,...courtyardGroups(lv),...(window.__wcMayorDog?{dogPlay:dogPlay(lv)}:{})};
  if(activeFestival()==='xmas'&&lv>=3) delete out.vipHome;   /* 家長 12-16：聖誕期間市長、Avery 來這裡就玩鞦韆／麋鹿／薑餅人，不進屋裡（看不到） */
  return out;
} });
const steps=[[0,.31],[0,.24],[0,.12],[0,-.23]];
function home(approach,withBench=false){
  const porch=[...approach,[0,.72]];
  const inside={door:frontDoor,in:[...porch,...steps],
    out:[...porch,...steps.slice(0,-1)].reverse(),stairs:true,inside:true,max:1};
  const common={door:frontDoor,in:porch,out:[...porch].reverse(),max:1};
  return {groups:{
    vipHome:{...inside,who:['市長','Avery'],sec:[15,30]},
    averyDoor:{...common,who:['Avery'],sec:[7,14],stay:[{at:[-.24,.76],act:'waitdoor',face:[-.24,2.76]}]},
    mail:{...common,who:['郵差'],sec:[4,8],stay:[{at:[.25,.85],act:'stand',face:[0,.16]}]},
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
  3:withYard(3,home([[0,3.00],[.91,2.62],[.93,1.46],[.51,1.02]])),
  4:withYard(4,home([[0,3.05],[1.01,2.65],[1.02,1.45],[.51,1.03]])),
  5:withYard(5,home([[0,3.10],[1.08,2.67],[1.11,1.88],[.96,1.29],[.50,1.01]])),
}};
