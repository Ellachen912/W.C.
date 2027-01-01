import { xmasAct } from './xmas-acts.js?v=planet0102b';
/* s1_farm.js: keep on the unplanted strips around the raised beds. */
function level(door,fieldPath,field,frontPath,look){
  // A farmer carries a basket; keep a standing stop for the current canDo rules.
  const workRoute={who:['農夫'],max:1,sec:[30,60],door,in:fieldPath,out:fieldPath.slice().reverse()};
  const fieldStop={at:field,face:[.3,.55]};
  return {groups:{
    farmer:{...workRoute,stay:[{...fieldStop,act:'stand'}]},
    farmerCrouch:{...workRoute,stay:[{...fieldStop,act:'crouch'}]},
    visitors:{who:'*',no:['農夫','市長','Avery'],max:1,door,in:frontPath,out:frontPath.slice().reverse(),
      stay:[{at:look,act:'look',face:[.65,1.2],sec:[6,12]}]},
  }};
}
/* 12-30 家長：Lv2 兩人一起拔南瓜（vip_pumpkin.js），站在番茄和南瓜中間的走道、面向鏡頭。actionOnly：家長驗收、排進行程以前只有 ?vipgo=vipPumpkin 會做 */
const withPumpkin=(v,lv=2)=>{ if(lv>=2) v.groups.vipPumpkin=xmasAct('xPickPumpkin',[-.294,.80,0],{door:[0,3.40],go:[[0,2.95,1],[-.50,2.25,1],[-1.06,1.50,1],[-1.12,1.05,1],[-1.05,.84,1]],extra:{pool:'special',actionOnly:true,leaveAt:true,jogIn:true}});
  /* 12-31：兩個都站在番茄和南瓜中間的走道（vip_pick.js） */
  const IN=[[0,2.95,1],[-.50,2.25,1],[-1.06,1.50,1],[-1.12,1.05,1]], extra={pool:'special',actionOnly:true,leaveAt:true,jogIn:true}, R=-15*Math.PI/180;
  v.groups.vipTomato=xmasAct('xPickTomato',[-.20,.68,0],{door:[0,3.40],go:[...IN,[-1.05,.80,1],[-.70,.72,1]],extra});
  if(lv>=2) v.groups.vipEggplant=xmasAct('xPickEggplant',[.76,.80,R],{door:[0,3.40],go:[...IN,[-1.05,.84,1],[.30,.77,1]],extra});
  /* 南瓜正常版：一人站一顆前面；紅蘿蔔兩個版本：站在紅蘿蔔那排後面、面向鏡頭（12-31） */
  v.groups.vipGarden=xmasAct('xGarden',[-.36,2.42,0],{door:[0,3.40],go:[[-.05,2.95,1]],extra});   // 整趟：入口待機 → 點菜園 → 推車 → 倉庫
  const CA=[...IN,[-1.10,.40,1],[-1.0,-.20,1],[-.76,-.68,1]];
  if(lv>=2) v.groups.vipPumpkin2=xmasAct('xPickPumpkin2',[-.1215,.80,0],{door:[0,3.40],go:[...IN,[-1.05,.84,1]],extra});
  v.groups.vipCarrot=xmasAct('xPickCarrot',[-.25,-.74,0],{door:[0,3.40],go:CA,extra});
  v.groups.vipCarrot2=xmasAct('xPickCarrot2',[-.25,-.74,0],{door:[0,3.40],go:CA,extra});
  return v; };
export default {t:'garden',lv:{
  1:withPumpkin(level([0,3.40],[[0,2.95],[-.32,2.60],[-.58,1.44],[-.88,.85]],[-.87,.43],
    [[0,2.61]],[.4,2.05]),1),
  2:withPumpkin(level([0,3.40],[[0,2.97],[0,2.13],[0,1.68],[-1.05,1.68],[-1.05,.98],[-.95,.62]],[-.85,.31],   // 12-06 家長：農夫不要穿過麥子和推車
    [[0,3.03]],[.23,3.05])),
}};
