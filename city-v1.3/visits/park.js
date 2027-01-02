import { parkLayout } from '../park-layout.js?v=park0103';
import { xmasAct } from './xmas-acts.js?v=park0103';
/* s1_more.js draws the park at 1.3 scale and adds .085 before scaling.
   Bench positions, orientation and seat height follow that transform. */
const vip=['市長','Avery'];
const noBench=['嬰兒車','遛狗','清潔隊員',...vip];
const door=[0,3.38];
function level(path,bench,benchPath,lookStops,sweepStop){
  const [x,z,yaw]=bench;
  const fx=Math.sin(yaw), fz=Math.cos(yaw);
  const seats=[-.17,.17].map(i=>{
    const at=[x+Math.cos(yaw)*i,z-fx*i];
    const front=d=>[at[0]+fx*d,at[1]+fz*d];
    return {at,act:'sit',seat:(.085+.21)*1.3,face:front(1),pair:'park-bench',
      stand:front(.43),go:[...benchPath,front(.43)],sec:[12,24]};
  });
  const entry={door,in:path,out:path.slice().reverse()};
  return {groups:{
    stroll:{...entry,who:'*',no:['清潔隊員',...vip],max:2,
      stay:[{at:lookStops[0],act:'stand',face:lookStops[2]}]},
    bench:{...entry,who:'*',no:noBench,max:2,stay:seats},
    birds:{...entry,who:['小孩','小女孩'],no:['嬰兒車','遛狗',...vip],max:1,
      stay:[{at:lookStops[0],act:'crouch',face:lookStops[2]}]},
    sweep:{...entry,who:['清潔隊員'],max:1,stay:[{at:sweepStop,act:'sweep',face:lookStops[2]}]},
    vipBench:{...entry,who:vip,max:2,stay:seats},
    vipBirds:{...entry,pool:'general',who:vip,max:2,   /* 12-17 家長：餵鳥是一般動作（實際動作沒有蹲下），還在暫停中，要先給家長看測試頁 */stay:lookStops.slice(0,2).map(at=>({
      at,act:'crouch',face:lookStops[2],sec:[7,12],
    }))},
  }};
}
function parkVisit(lv){
  const {trail,left}=parkLayout(lv);
  const x=lv===1?.04:-.32;
  const file=level(trail.slice(0,3),left,trail.slice(3,6).concat([[lv===1?-.59:-.91,lv===1?-1.22:-1.69]]),
    [[x-.18,1.19],[x+.2,1.45],[.195,1.235]],[x,1.85]);
  /* 01-02 去這裡玩（vip_park.js）：堆沙堡、搖搖鴨和搖搖馬（Lv1）、溜滑梯（Lv2） */
  const play=act=>xmasAct(act,[0,0,0],{door,info:{lv},extra:{pool:'special',actionOnly:true,leaveAt:true}});
  file.groups.parkSand=play('xParkSand'); if(lv===1) file.groups.parkRide=play('xParkRide'); else file.groups.parkSlide=play('xParkSlide');
  return file;
}
export default {t:'park',lv:{1:parkVisit(1),2:parkVisit(2)}};
