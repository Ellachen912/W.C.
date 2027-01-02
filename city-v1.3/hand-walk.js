/* 市長和 Avery 走路牽手（家長 2026-12-22 確認分鏡）。散步（life.js）和從一棟走去另一棟（visit.js）共用這一份。
   Avery 走在市長旁邊、只後面一點點（旁 .28、後 .08），兩隻手掌才碰得到；她走靠建築那一側，不會走到馬路上。
   人行道靠建築那邊有樹叢，所以兩人一起走時，Avery 走人行道中間（平常的路線），市長走在她外側（馬路那邊）。
   只管站位、步調和手的目標點；手臂長度固定（vip_common.js 的 holdHand）。 */
export const HAND_SIDE=.28, HAND_BACK=.08, HAND_Y=.19, TURN=.5, OUT=.22;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const local=(p,yaw,a)=>{const x=a.x-p.x,z=a.z-p.z,c=Math.cos(yaw),s=Math.sin(yaw);return {lat:x*c-z*s,fwd:x*s+z*c};};
const world=(p,yaw,lat,fwd)=>{const c=Math.cos(yaw),s=Math.sin(yaw);return {x:p.x+lat*c+fwd*s,z:p.z-lat*s+fwd*c};};
/* 牽手的位置：side=1 在市長左手邊，-1 在右手邊 */
export const handSpot=(p,yaw,side)=>world(p,yaw,side*HAND_SIDE,-HAND_BACK);
/* 靠建築那一側（在格子的人行道上才有；過馬路時回傳 0＝照原來那一側） */
export function innerSide(p,ux,uz,hexes){
  let best=null,bd=4.6;for(const h of hexes){const d=Math.hypot(h.x-p.x,h.z-p.z);if(d<bd){bd=d;best=h;}}
  if(!best)return 0;return Math.sign((best.x-p.x)*uz-(best.z-p.z)*ux);
}
/* 市長走在外側：人行道的點往馬路那一側移 OUT（hex＝那一格的中心，3.507＝中心到人行道的距離） */
export const outer=(q,hex)=>hex?{x:hex.x+(q.x-hex.x)*(1+OUT/3.507),z:hex.z+(q.z-hex.z)*(1+OUT/3.507)}:{x:q.x,z:q.z};
/* Avery 下一步要往哪裡走：在另一側時從市長後面繞過去，不會穿過市長 */
export function handStep(p,yaw,side,a){
  const q=local(p,yaw,a),spot=handSpot(p,yaw,side),d=Math.hypot(spot.x-a.x,spot.z-a.z),k=q.lat*side;
  if(k>=.17||d<.06)return {...spot,d};
  const e=q.lat<0?-1:1;
  if(Math.abs(q.lat)<.25&&q.fwd>-.2)return {...world(p,yaw,e*.28,q.fwd),d};        // 太靠近市長：先往旁邊讓開
  if(q.fwd>-.29)return {...world(p,yaw,Math.abs(q.lat)<.25?q.lat:e*.28,-.34),d};   // 再走到市長後面
  return {...world(p,yaw,side*.24,-.34),d};
}
/* 市長的步調：轉彎先慢下來，Avery 還沒跟上就等她 */
export const turnPace=q=>clamp(1-Math.abs(q)/.3,0,1);
export const waitPace=(d,swap)=>Math.max(swap?.45:0,clamp(1-(d-.015)/.05,0,1));
/* Avery 正在換到另一側（從市長後面走過去）：這時市長慢慢走，不用整個停下來 */
export const swapping=(p,yaw,side,a)=>{const q=local(p,yaw,a);return q.lat*side<.17&&q.fwd>-.6;};
export const turnBy=(yaw,to,dt)=>{const q=wrap(to-yaw);return yaw+clamp(q*Math.min(1,dt*6),-dt*TURN,dt*TURN);};
export const angle=wrap;
/* 手：約 .5 秒伸出去、約 .5 秒放下來；牽著時跟著腳步輕輕前後擺，剛牽到時互看微笑一下 */
export function handTick(h,M,A,dt,{near,side,ph,moving,target}){
  h.w=clamp((h.w||0)+(near?dt:-dt)*2,0,1);
  if(near&&side)h.side=side;
  if(h.w<=0){h.on=false;h.look=9;h.swing=0;return 0;}
  if(h.w>=1&&!h.on){h.on=true;h.look=0;M.react?.('微笑',1.6);A.react?.('微笑',1.6);}
  h.look=(h.look??9)+dt;
  h.swing=(h.swing||0)+((moving?1:0)-(h.swing||0))*Math.min(1,dt*5);
  const w=h.w*h.w*(3-2*h.w),m=M.obj.position,a=A.obj.position,y=M.obj.rotation.y,f=.016*Math.sin(ph)*h.swing;
  target.set((m.x+a.x)/2+Math.sin(y)*f,m.y+HAND_Y,(m.z+a.z)/2+Math.cos(y)*f);
  M.holdHand(h.side,target,w,true);A.holdHand(-h.side,target,w);
  const u=clamp(h.look/.35,0,1)*clamp((1.5-h.look)/.35,0,1),k=u*u*(3-2*u);
  if(k>0){M.glance?.(.5*h.side*k,.10*k);A.glance?.(-.5*h.side*k,-.12*k);}
  return w;
}
