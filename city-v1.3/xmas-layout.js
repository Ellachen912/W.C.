// Local coordinates shared by the Christmas courtyard and resident visits.
export const teaSite = { x:-1.76, z:1.355 };   // 12-18 家長：Lv4、Lv5 房子往後挪，茶桌也往後 .2（原本 1.555）
export const deerSites = [
  { x:-1.217, z:3.077, yaw:1.17, reachX:.335, reachZ:.057 },
  { x:-.972, z:2.63, yaw:1.10, reachX:.39, reachZ:.082 },
];
export const sleighDepthOffset = level => level<4 ? -.42 : 0;

/* 12-18 家長：Lv4、Lv5 房子往後挪 .35（spring/mayor.js、xmas_villa.js、visits/mayor.js 也用同一個數字） */
export const HOUSE_BACK = -.35;
