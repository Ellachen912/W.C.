/* 農曆年（新年元宵）市民廣場布置（家長 12-11）：跟聖誕版一樣「集中布置」，全部圍在雕塑附近，外圍留空。
   規劃：羊年主題——前方（正面）一大一小兩隻花燈羊放一起；雕塑後方鞭炮＋元寶一大組；雕塑頂的燈籠串拉向六個角。
   目前做到：大羊（會亮）。其餘一項一項加。 */
import * as THREE from 'three';
import { SEASONAL } from './festival.js?v=1ef';
import { makeSheep } from './cny_sheep.js?v=s10';
import { addCnyDeco, STAGE } from './festival_cny_deco.js?v=d14';

SEASONAL.cny = (group, base) => {
  base.floor(group);
  base.sculpture();
  addCnyDeco(group);
  const y = .064 + STAGE.h + .012;   // 羊站在舞台台面上，前半部
  makeSheep({ x: -.28, z: STAGE.z + .30, y, h: 1.0, rot: .15, parent: group });   // 大羊（左）
  makeSheep({ x: .34, z: STAGE.z + .40, y, h: .62, rot: -.2, parent: group });    // 小羊（右，貼著大羊）
};
