import { xmasAct } from './xmas-acts.js?v=tea0102l';
/* s2_farm2.js: the three stone treads lead to a terrace; the front
   cylindrical tea seat is .32 + .22 high. */
const door=[-.94,3.36];
const path=[[-.90,2.95],[-.45,2.70],[-.05,2.35],[.20,1.90],[.25,1.35],[.22,.75]];
const treads=[[.38,.45],[.58,.45],[.78,.45],[1.02,.64]];
function tea(farm,hedge,platform){
  // A farmer carries a basket; keep a standing stop for the current canDo rules.
  const workRoute={who:['農夫'],max:1,sec:[30,60],door,in:farm,out:farm.slice().reverse()};
  const fieldStop={at:hedge,face:[hedge[0]-.66,hedge[1]-.14]};
  return {groups:{
    farmer:{...workRoute,stay:[{...fieldStop,act:'stand'}]},
    farmerCrouch:{...workRoute,stay:[{...fieldStop,act:'crouch'}]},
    teaSeat:{who:'*',no:['農夫','市長','Avery'],max:1,door,stairs:true,
      in:platform,out:platform.slice().reverse(),stay:[{at:[2.01,-.165],act:'sit',face:[2.01,.15],
        seat:.52,stand:[2.01,-.38],sec:[12,23]}]},
  }};
}
/* 01-02 家長：茶園整趟（vip_tea.js）。先在入口等，點梯田才走過去採茶；後面走路、站位都寫在動作檔 */
const withPick=(lv,v)=>{ v.groups.vipTeaPick=xmasAct('xTea',[0,0,0],{door,go:[[-.90,2.95,1],[-.45,2.70,1]],info:{lv},extra:{pool:'special',actionOnly:true,jogIn:true}}); return v; };
const seatWay=[...path,...treads.slice(0,3),[1.05,.45],[1.56,.40],[1.60,-.30],[1.80,-.38]];
export default {t:'tea',lv:{
  1:withPick(1,tea(path.slice(0,-1),[-.07,1.30],seatWay)),
  2:withPick(2,tea([...path.slice(0,4),[.40,1.48]],[.38,1.27],seatWay)),
}};
