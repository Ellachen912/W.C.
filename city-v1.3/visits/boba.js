/* 外帶窗口在正面。訪客在騎樓外停留，留出玻璃門與窗前通道。 */
import { xmasAct } from './xmas-acts.js?v=planet0102c';
const bobaShow=xmasAct('xFoodBoba',[0,1.25,0],{door:[.26,1.58],info:{},extra:{pool:'special',clears:['guests']}});
export default {t:'boba',lv:{1:{groups:{
  vipFood:bobaShow,
  guests:{
    who:['小孩','小女孩','小黃帽＋書包','大人','市長','Avery'],
    max:2,
    door:[.26,1.58],
    in:[[.26,1.24]],
    stay:[
      {at:[-.10,.98],act:'stand',face:[.22,.30],go:[[-.10,1.24]],sec:[8,16]},
      {at:[.60,.98],act:'stand',face:[.30,.30],go:[[.60,1.24]],sec:[8,16]},
    ],
    out:[[.26,1.24]],
  },
}}}};

