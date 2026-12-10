/* 農曆年（新年元宵）市民廣場布置（家長 12-11）：跟聖誕版一樣「集中布置」，全部圍在雕塑附近，外圍留空。
   規劃：羊年主題——前方（正面）一大一小兩隻花燈羊放一起；雕塑後方鞭炮＋元寶一大組；雕塑頂的燈籠串拉向六個角。
   目前做到：大羊（會亮）。其餘一項一項加。 */
import * as THREE from 'three';
import { SEASONAL } from './festival.js?v=1ef';
import { makeGoatLantern } from './goat_lantern.js?v=g2';

SEASONAL.cny = (group, base) => {
  base.floor(group);
  base.sculpture();
  makeGoatLantern({ x: -.35, z: 1.75, h: 1.1, rot: .12, parent: group });
};
