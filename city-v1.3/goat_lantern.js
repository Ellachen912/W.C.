/* 羊年花燈（家長 12-11 農曆年市民廣場）：低多邊形的紅色紙燈籠羊，金色捲角。
   模型 models/festival/goat-lantern.glb 由 blender/sdf_goat.py 產生（身體用距離場吹出一整個曲面再簡化成面板，角是沿螺旋曲線掃出來的圓管，不是球疊）。
   光：「燈籠裡面放光源」。不用真的點光源（iPad 會慢），用三層假光：
     1. 羊身體自己發暖紅光（emissive）
     2. 身體中心一團柔柔的光暈（加色混合貼圖，永遠面向鏡頭），像光從燈籠裡透出來
     3. 腳下地面一圈暖紅色光池
   用法：const G = makeGoatLantern({ x, z, h, rot, parent }); 夜晚亮度由 night_glow.js 每格呼叫 setNight(0～1)（這裡自己登記進去）。 */
import * as THREE from 'three';
import { kit } from './s1_kit.js';

let HALO = null, POOL = null;
function radial(stops, size = 128) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d');
  const gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [o, col] of stops) gr.addColorStop(o, col);
  g.fillStyle = gr; g.fillRect(0, 0, size, size); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const haloTex = () => HALO || (HALO = radial([[0, 'rgba(255,150,110,.95)'], [.3, 'rgba(255,110,80,.45)'], [.65, 'rgba(255,90,60,.12)'], [1, 'rgba(255,80,50,0)']]));
const poolTex = () => POOL || (POOL = radial([[0, 'rgba(255,140,100,.9)'], [.5, 'rgba(255,100,70,.35)'], [1, 'rgba(255,90,60,0)']]));

export function makeGoatLantern({ x = 0, z = 0, h = 1.1, rot = 0, parent, glow = 1 } = {}) {
  const grp = new THREE.Group(); grp.name = '羊年花燈'; grp.position.set(x, 0, z); (parent || null)?.add(grp);
  const mats = [];
  kit('models/festival/goat-lantern.glb?v=g1', 0, 0, { h, rot, parent: grp, then: o => {
    o.traverse(m => {
      if (!m.isMesh) return;
      const old = m.material;
      const mt = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6, metalness: 0 });
      m.material = mt; mats.push(mt); old.dispose?.();
    });
  } });
  // 家長 12-11：不要發光（看起來像妖怪）→ 沒有光暈、光池、自發光，也不登記進夜晚系統；跟別的物件一樣，晚上只是變暗。
  function setNight() {}
  return { group: grp, setNight };
}
