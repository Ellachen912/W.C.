import { xmasAct } from './xmas-acts.js?v=tea0101d';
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
      in:platform,out:platform.slice().reverse(),stay:[{at:[2.10,.67],act:'sit',face:[2.10,.25],
        seat:.54,stand:[1.78,.73],sec:[12,23]}]},
  }};
}
/* 12-30 家長：兩人採茶（vip_teapick.js）。站在茶樹後面那條小路、朝上坡（鏡頭也在上坡那邊），手才碰得到茶樹。
   梯田群組：中心 TG、轉 .5；第 i 排在 z=-1.45+i*D，小路在 z+.2（一步最多爬 .3，太高的排走不上去）。actionOnly：排進行程以前只有 ?vipgo=vipTeaPick 會做 */
const PICK_AT={1:{TG:[-1.4,-.75],D:.55*1.05,i:2,go:[[.27,.95],[.34,.10],[.30,-.70],[.10,-1.32],[-.45,-1.38,1]]},2:{TG:[-1.45,-.35],D:.55,i:5,go:[[.40,1.10],[.65,.80],[.65,.42],[.26,.42,1]]}};
const withPick=(lv,v)=>{ const {TG,D,i,go}=PICK_AT[lv], c=Math.cos(.5), s=Math.sin(.5), x=.2, z=-1.45+i*D+.2;
  v.groups.vipTeaPick=xmasAct('xPickTea',[TG[0]+x*c+z*s,TG[1]-x*s+z*c,.5+Math.PI],{door,go:[...path.slice(0,-1),...go].map(([a,b])=>[a,b,1]),   /* 走道很窄：全程一前一後，Avery 在前（12-31：並排跑會在茶樹中間互相穿過） */extra:{pool:'special',actionOnly:true,stairs:true,leaveAt:true,jogIn:true}}); v.groups.vipTeaPick.stageInfo={lv}; return v; };
export default {t:'tea',lv:{
  1:withPick(1,tea(path.slice(0,-1),[-.07,1.30],[...path,...treads,[1.62,.70],[1.82,.70]])),
  2:withPick(2,tea([...path.slice(0,4),[.40,1.48]],[.38,1.27],
    [...path.slice(0,4),[.60,1.35],[.60,.88],[.60,.56],[.79,.54],
      [.85,.72],[1.12,.76],[1.65,.77],[1.82,.73]])),
}};
