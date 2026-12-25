/* 百貨飯店（12-03 家長給的 Blender 模型 Jupiter-Osaka：樓下木星百貨公司、樓上木星飯店）
   模型本來就是城市尺寸（六角底 R=4.2、高約 5.8），不縮放，保留匯出時的原點，底座頂面剛好貼地。 */
import * as THREE from 'three';
import { kit } from './s1_kit.js';
import { ROOT, mat, rbox } from './lib.js';
import { shopEntrance } from './visit-doors.js?v=fd5';

const modelUrl=new URL('./models/mall/jupiter-mall.glb?v=2',import.meta.url);

function mall(){
  kit(modelUrl.href,0,0,{then:model=>{ model.parent.position.set(0,0,0); }});
  /* 12-25 家長：中間兩片玻璃門改成會滑開的；門口擋路的矮燈柱已經從模型刪掉（台階降低、雨棚抬高 .03，市長的帽子才不會穿過去） */
  shopEntrance(ROOT,rbox,{x:-.768,y:.118,z:1.694,width:.546,height:.585,kind:'shop',style:'slide',frame:'#4a2e1c',glass:mat('#8fc4cf',{transparent:true,opacity:.62,depthWrite:false,roughness:.2,userData:{noNightGlow:true}})});
}
export const MALL_LV=[['mall','百貨飯店',mall,'whole']];
export const MALL_TOP=[0,6.0];
