/* 羊年玩偶羊（家長 12-11 農曆年市民廣場）。模型 models/festival/sheep.glb 由 blender/sdf_sheep2.py 產生。
   毛球使用 Newt 的「Cute Sheep」（Sketchfab，CC BY 4.0，https://sketchfab.com/3d-models/cute-sheep-2d7689003081441596ead936ffe49b15），
   已縮成參考圖比例、改成奶油白；臉、耳朵、短腿、紅帽、紅披背、紅圍巾、紅包是另外畫的。
   用法：makeSheep({ x, z, h, rot, parent })；大羊小羊用同一個模型，小羊縮小。沒有發光。 */
import * as THREE from 'three';
import { kit } from './s1_kit.js';
import { dressSheep } from './sheep_outfit.js?v=o15';
export function makeSheep({ x = 0, z = 0, y = 0, h = 1, rot = 0, parent } = {}) {
  const grp = new THREE.Group(); grp.name = '羊年玩偶羊'; grp.position.set(x, y, z); (parent || null)?.add(grp);
  kit('models/festival/sheep.glb?v=s7', 0, 0, { h, rot, parent: grp, then: o => {
    o.traverse(m => { if (!m.isMesh) return; const old = m.material; m.material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85, metalness: 0 }); old.dispose?.(); });
    dressSheep(o);
  } });
  return grp;
}
