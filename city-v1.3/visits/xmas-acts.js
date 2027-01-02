/* 12-22 聖誕節雙人動作放在哪裡。站位直接照動作檔（vip_xmas_*.js）的起點算，不用寫兩次。
   stage＝[x, z, 轉向]：動作的舞台原點在這棟建築裡的位置；go＝從門口走過去經過的點。 */
import { XDEF, playSec } from '../vip_xmas_acts.js?v=bakery0102c';
export function xmasAct(act,stage,{door,go=[],info,extra={}}){
  const d=typeof XDEF[act]==='function'?XDEF[act](info):XDEF[act], [sx,sz,r=0]=stage, c=Math.cos(r), s=Math.sin(r);
  const stay=['m','a'].map(k=>{ const [x,z,yaw]=d.move[k][0], X=sx+x*c+z*s, Z=sz-x*s+z*c; return {at:[X,Z],act,face:[X+Math.sin(yaw+r),Z+Math.cos(yaw+r)],go:go.map(([a,b,same])=>[a+(same?0:k==='m'?-.13:.13),b])   /* 第三個寫 1＝兩個人都走這一點（窄路，一前一後） */}; });
  return {pool:'festival',who:['市長','Avery'],max:2,door,in:[],out:[],fixed:true,sync:true,byRole:true,sec:[playSec(d),playSec(d)],stage,stageInfo:info,stay,...extra}; }
