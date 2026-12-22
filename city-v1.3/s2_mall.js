/* 百貨飯店（12-03 家長給的 Blender 模型 Jupiter-Osaka：樓下木星百貨公司、樓上木星飯店）
   模型本來就是城市尺寸（六角底 R=4.2、高約 5.8），不縮放，保留匯出時的原點，底座頂面剛好貼地。 */
import * as THREE from 'three';
import { kit } from './s1_kit.js';
import { textTexture } from './trim_kit.js?v=1222';

const modelUrl=new URL('./models/mall/jupiter-mall.glb?v=1',import.meta.url);

function mall(){
  kit(modelUrl.href,0,0,{then:model=>{ model.parent.position.set(0,0,0);
    /* 12-22 招牌全部改中文：拿掉模型裡的英文立體字，貼上同樣金色的中文字 */
    const old=[]; model.traverse(o=>{ if(/^JUPITER/.test(o.name||'')) old.push(o); }); old.forEach(o=>o.removeFromParent());
    for(const [t,x,y,z,w,h] of [['木星百貨',-.77,.872,1.590,.86,.21],['木星飯店',1.74,.853,1.585,.8,.16]]){
      const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:textTexture(t,512,Math.round(512*h/w),{fg:'#f3e0b4',size:.86,space:.12}),transparent:true,roughness:.6,emissive:new THREE.Color('#f3e0b4'),emissiveIntensity:0}));
      m.position.set(x,y,z); m.userData.noBake=1; model.parent.add(m); } }});
}
export const MALL_LV=[['mall','百貨飯店',mall,'whole']];
export const MALL_TOP=[0,6.0];
