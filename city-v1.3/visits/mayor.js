import { deerSites, sleighDepthOffset, teaSite } from '../xmas-layout.js';
const frontDoor=[0,3.43];
/* mayor.js M1–M5: use the villa front door. Lv2+ paths go around
   the fountain; Lv5 also keeps the original white gazebo bench. */
import { activeFestival } from '../festival.js?v=1';
import { DOG_PLAY } from '../mayor_pets.js?v=n1210b';
/* 12-10 家長：小狗只在右邊靠樹的空地活動；市長、Avery 要跟小狗玩就走到那邊站著（小狗會跑過來跳、握手、繞圈跑），比較不會跟其他人衝突。養了小狗（Lv3 起）才有這條。 */
const dogPlay=lv=>{ const p=DOG_PLAY[lv]; return {who:['市長','Avery'],max:1,door:frontDoor,in:[],out:[],stay:[{at:p.at,act:'pat',face:p.face,go:p.go,sec:[12,18]}]}; };   // 蹲下來摸小狗的頭（vip_common.js 的 pat）
const christmasGroups=lv=>{
  if(activeFestival()!=='xmas')return {};
  const deer=deerSites[1], deerZ=deer.z+sleighDepthOffset(lv);
  const pet=[deer.x+deer.reachX,deerZ+deer.reachZ];
  const teaSeats=[-.52,.52].map(dx=>{
    const x=teaSite.x+dx, stand=[x,teaSite.z+.295];
    return {at:[x,teaSite.z-.065],act:'sit',treat:'gingerbread',seat:.32,face:[teaSite.x,teaSite.z],
      stand,go:[[.55,3.09],[-.52,2.46],stand],sec:[12,16]};
  });
  const common={who:['市長','Avery'],door:frontDoor,in:[],out:[],max:1};
  return {
    ...(lv>=3?{
      xmasSwing:{...common,stay:[{at:[1.91,1.26],act:'sit',seat:.35,face:[1.91,2.5],stand:[1.91,1.83],go:[[.7,3.05],[1.62,2.62],[1.91,1.83]],sec:[11,16]}]},
      xmasDeer:{...common,stay:[{at:pet,act:'pat',face:[deer.x,deerZ],go:[[.34,3.1],[-.27,2.61],pet],sec:[8,12]}]}
    }:{}),
    ...(lv>=4?{xmasGingerbread:{...common,max:2,stay:teaSeats}}:{})
  };
};
const withDog=(lv,base)=>({ get groups(){ const g=base.groups; return {...g,...christmasGroups(lv),...(window.__wcMayorDog?{dogPlay:dogPlay(lv)}:{})}; } });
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
  1:home([[0,2.77],[0,1.65]]),
  2:home([[0,2.95],[.82,2.57],[.86,1.49],[.49,1.02]]),
  3:withDog(3,home([[0,3.00],[.91,2.62],[.93,1.46],[.51,1.02]])),
  4:withDog(4,home([[0,3.05],[1.01,2.65],[1.02,1.45],[.51,1.03]])),
  /* 12-09：聖誕期間 Lv5 的雪橇和麋鹿放在前院左前方，剛好擋住「大門→涼亭」的路，所以聖誕期間不去涼亭（和市政廳聖誕期間不坐長椅同樣做法） */
  5:(()=>{ const pts=[[0,3.10],[1.08,2.67],[1.11,1.88],[.96,1.29],[.50,1.01]], withBench=home(pts,true), plain=home(pts,false);
    return withDog(5,{ get groups(){ return activeFestival()==='xmas'?plain.groups:withBench.groups; } }); })(),
}};
