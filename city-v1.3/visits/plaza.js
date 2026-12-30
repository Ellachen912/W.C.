/* 市民廣場（s2_plaza.js，整格，1 級；家長 12-07 23:01 要居民也會去）。
   座標：格子中心為原點、正門朝 +z。地面六角半徑 3.9，每一邊中間的花台之間有入口（花台在邊的 ±1.25，寬 1.02）。
   中間的行星雕塑底座半徑約 0.6，上面的軌道環很高（4 以上），人站在半徑 1.1～1.3 的地方抬頭看。
   路線：從前面入口 (0,3.38) 直直走進來，繞雕塑半圈到後面看，再照原路回去。 */
import { activeFestival, SEASONAL } from '../festival.js?v=1ef';
import { xmasAct } from './xmas-acts.js?v=harvest1237';
import { countdownHeadwear } from '../vip_countdown.js?v=cd2';
import { lanternPhase } from '../festival_lantern.js?v=spring13';

const R=1.2, P=a=>[+(Math.sin(a)*R).toFixed(2),+(Math.cos(a)*R).toFixed(2)];
const door=[0,3.38], walkIn=[[0,2.6],[0,1.7]], back=walkIn.slice().reverse();
const look=a=>({at:P(a),act:'look',face:[0,0],sec:[8,14]});
// 繞雕塑：右邊、後面、左邊三個點，路線沿著圓走過去
const arc=(a0,a1,n=4)=>Array.from({length:n},(_,i)=>P(a0+(a1-a0)*(i+1)/n));
const ring=a=>({...look(a),go:[P(0),...arc(0,a)]});
const vip=['市長','Avery'];
const regular = {
  front:{who:'*',no:['清潔隊員',...vip],max:3,door,in:walkIn,out:back,
    stay:[look(0),look(.5),look(-.5)]},
  around:{who:'*',no:['清潔隊員','嬰兒車',...vip],max:2,door,in:walkIn,out:back,
    stay:[ring(Math.PI*.6),ring(Math.PI),ring(-Math.PI*.6)]},
  kids:{who:['小孩','小女孩'],no:vip,max:2,door,in:walkIn,out:back,
    stay:[{at:[1.1,2.5],act:'crouch',face:[1.25,3.08],sec:[6,10]},{at:[-1.1,2.5],act:'crouch',face:[-1.25,3.08],sec:[6,10]}]},   // 蹲下來看花台
  sweep:{who:['清潔隊員'],max:1,door,in:walkIn,out:back,stay:[{at:[.9,2.0],act:'sweep',face:[0,1.2]}]},
  vip:{who:vip,max:2,door,in:walkIn,out:back,stay:[look(.35),look(-.35)]},
};

const christmasApproach = [[0, 2.75]];
const christmasLook = (x, z, act = 'look') => ({ at: [x, z], act, face: [0, 0], sec: [8, 14] });
const christmasGroup = (group, stay) => ({
  ...group, in: christmasApproach, out: christmasApproach, stay,
});
const christmas = {
  front: christmasGroup(regular.front, [christmasLook(0, 2.2), christmasLook(-.38, 2.35), christmasLook(.38, 2.35)]),
  kids: christmasGroup(regular.kids, [christmasLook(-.62, 2.34, 'crouch'), christmasLook(.66, 2.34, 'crouch')]),
  sweep: christmasGroup(regular.sweep, [christmasLook(.8, 2.28, 'sweep')]),
  vip: christmasGroup(regular.vip, [christmasLook(-.48, 2.2), christmasLook(.48, 2.2)]),
  /* 12-22 家長：廣場的聖誕動作（右邊、左邊的空地，場景量過沒有東西） */
  xmasSnowman: xmasAct('xSnowman',[2.05,1.50,-.45],{door,go:[[.25,2.95],[1.1,2.35]]}),
  xmasSnowball: xmasAct('xSnowball',[2.15,1.12,-.40],{door,go:[[.25,2.95],[1.1,2.35]]}),
  xmasSanta: xmasAct('xSanta',[-2.15,1.50],{door,go:[[-.25,2.95],[-1.1,2.35]]}),
};

/* 12-24 家長：跨年倒數。只有 12/31 的提示卡片會叫（newyear_event.js），平常不會自己演 → actionOnly。
   居民兩個兩個一對（第三個數字一樣的會互相擁抱），站在左右，中間留給主角 */
const newYear={ ...christmas,
  newYearCount: xmasAct('xCount',[0,2.44],{door,go:[],extra:{actionOnly:true,crowd:{n:8,from:.4,gap:.5,free:true,look:[0,2.7],at:[[-.70,2.36,0],[.70,2.36,1],[-.98,2.28,0],[.98,2.28,1],[-.86,1.98,2],[.86,1.98,3],[-1.16,1.94,2],[1.16,1.94,3]],
    claps:[[7.6,18.4],[32.6,38.0],[49.5,52.7]],raise:[[18.9,20.2],[44.8,47.9],[59.7,63.1]],
    party:{skyAt:[0,-6],sky:[[20.0,50.5]],camAt:[0,9],cam:[[5.6,20.0],[59.1,65.1]],hug:[54.1,58.5],
      fx:[[19.6,0,'laugh'],[19.9,3,'star'],[32.9,1,'star'],[33.3,2,'laugh'],[46.7,0,'cheer'],[47,5,'star'],[47.3,3,'laugh'],[55.1,0,'flower'],[55.4,3,'star'],[56.1,4,'laugh'],[56.7,1,'flower'],[59.9,2,'star'],[60.2,5,'laugh']]}}}}),
};
export const lanternSite={x:0,y:.065,z:-1.91};
export const lanternSpots=[.342,-.311];
const festivalLantern = { pool:"festival",
  who:vip, max:2, door:[0,-3.38], in:[], out:[], gardenAction:'lantern', fixed:true,   /* 12-17 家長：不用點，市長和 Avery 自己會去放天燈（點天燈仍可叫他們馬上去） */
  stay:lanternSpots.map(x=>({
    at:[lanternSite.x+x,lanternSite.z-.028],act:'stand',face:[lanternSite.x,lanternSite.z],
    go:[[x,-2.72]],sec:[22.4,22.4],
  })),
};
export default {t:'plaza',lv:{1:{
  get groups() { if(lanternPhase())return {...regular,festivalLantern};
    return activeFestival() === 'xmas' && SEASONAL.xmas ? (countdownHeadwear() ? newYear : christmas) : regular; },
}}};
