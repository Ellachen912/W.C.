/* Winston City 1 發電廠：家長 2026-11-11 12:41 改成 3 級。
   新 Lv1＝舊 Lv2（兩根煙囪、屋頂太陽能板、控制室）；新 Lv2＝舊 Lv4（冷卻塔、風車、儲能電池、海上風機）；新 Lv3＝舊 Lv5（木星觀景塔、浮動太陽能板、海浪發電、能源教室）。
   模型本體在 stage1.js 的 power(lv)，這裡只做等級對照。2026-11-11 17:21：屋頂和海上太陽能板換成 Kenney（models/ind），風車維持原本。 */
import { power2, power4, power5, win, POWER } from './stage1.js';
import { rbox } from './lib.js';
import { flatRoof, corners, plinth, lintel, hood, wallText } from './trim_kit.js?v=1222';
/* 12-22 家長「全部改」：能源教室像白盒子 → 加橘黃收邊屋頂、轉角柱、字牌；主廠房和控制室補背面窗、轉角壁柱、深色牆腳（只加零件，原本的不動） */
function trims(){ const W='#fbfaf6', D='#8f8a7d';
  plinth(-.45,-.55,2.4,1.6,.16,D,.1); corners(-.45,-.55,2.4,1.6,.16,1.2,'#f1eee6',.12);
  for(const x of [-1.2,-.45,.3]){ win(x,.5,-1.36,.34,.38,Math.PI); lintel(x,.92,-1.36,.34,W,Math.PI); } for(const x of [.1,.55]) lintel(x,.92,.26,.34,W);
  plinth(-1.5,.95,1.0,.75,.16,D,.08); corners(-1.5,.95,1.0,.75,.16,.7,'#f1eee6',.09); hood(-1.75,.7,1.33,.28,POWER.main,0,null,.18); }
function classTrim(x,z){ const Y=POWER.main;
  for(const sx of [-1,1]) for(const sz of [-1,1]) rbox(.09,.6,.09,'#fbfaf6',x+sx*.55,.12,z+sz*.35,.012); for(const s of [-1,1]) rbox(1.1,.1,.04,'#8f8a7d',x,.12,z+s*.35,.008);
  rbox(1.42,.05,1.02,Y,x,.835,z,.014); for(const s of [-1,1]){ rbox(1.42,.1,.05,'#fbfaf6',x,.88,z+s*.485,.01); rbox(.05,.1,.92,'#fbfaf6',x+s*.685,.88,z,.01); rbox(1.45,.03,.08,Y,x,.98,z+s*.485,.008); rbox(.08,.03,.89,Y,x+s*.685,.98,z,.008); }
  rbox(1.26,.01,.88,'#c9c4b8',x,.886,z,.004);
  wallText('能源教室',.66,.16,x,.68,z+.52,{bg:'#f2c230',fg:'#4a4335',frame:'#fbfaf6'}); }
const withTrim=(fn,cls)=>()=>{ fn(); trims(); if(cls) classTrim(-.85,2.45); };
export const POWER_MAP=[0,2,4,5];          // 新等級 → 舊 power(lv)
export const POWER_LV=[['power','發電廠 Lv1',withTrim(power2),'whole'],['power2','發電廠 Lv2',withTrim(power4),'whole'],['power3','發電廠 Lv3',withTrim(power5,true),'whole']];
