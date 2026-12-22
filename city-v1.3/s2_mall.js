/* 百貨飯店（12-03 家長給的 Blender 模型 Jupiter-Osaka：樓下木星百貨公司、樓上木星飯店）
   模型本來就是城市尺寸（六角底 R=4.2、高約 5.8），不縮放，保留匯出時的原點，底座頂面剛好貼地。 */
import { kit } from './s1_kit.js';

const modelUrl=new URL('./models/mall/jupiter-mall.glb?v=1',import.meta.url);

function mall(){
  kit(modelUrl.href,0,0,{then:model=>{ model.parent.position.set(0,0,0); }});
}
export const MALL_LV=[['mall','百貨飯店',mall,'whole']];
export const MALL_TOP=[0,6.0];
