/* 市民廣場聖誕布置的禮物（家長 12-09 要市長的家雪橇的禮物「抄市民廣場的」）：
   直接從廣場的 plaza-christmas.glb 取出那 11 個小禮物（含緞帶、蝴蝶結，材質一模一樣），
   依三角形位置分給各個禮物，每個重新放到原點（底面中心），再縮小放進雪橇裡。 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const GIFT_MATS = new Set(['香檳金箔', '莓果紅箔', '寶石藍箔', '珍珠白緞帶', '祖母綠箔', '暖黃箔']);
/* 廣場模型裡 11 個小禮物的範圍：[最小 x, 最小 y, 最小 z, 寬, 高, 深]（從模型量出來的） */
const BOXES = [
  [-.01, .10, -1.33, .17, .16, .18], [-.15, .20, -1.16, .29, .16, .30], [-.73, .10, -1.13, .16, .10, .14],
  [.62, .10, -1.11, .21, .12, .21], [.22, .19, -1.08, .28, .25, .28], [-.47, .20, -1.01, .17, .13, .16],
  [.52, .20, -.90, .30, .14, .29], [-.85, .19, -.85, .28, .19, .25], [.80, .20, -.56, .21, .15, .21],
  [1.09, .10, -.47, .17, .16, .16], [.89, .20, -.18, .23, .18, .20],
];
let promise = null;
export const loadPlazaGifts = () => promise || (promise = new GLTFLoader().loadAsync(new URL('./models/civic/plaza-christmas.glb', import.meta.url).href).then(({ scene }) => {
  const meshes = []; scene.updateMatrixWorld(true);
  scene.traverse(m => { if (m.isMesh && m.material && GIFT_MATS.has(m.material.name)) meshes.push(m); });
  const out = BOXES.map(() => ({ group: new THREE.Group(), parts: new Map() }));
  const v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], n = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], c = new THREE.Vector3();
  const lo = BOXES.map(b => [b[0] - .012, b[1] - .006, b[2] - .012]), hi = BOXES.map(b => [b[0] + b[3] + .012, b[1] + b[4] + .075, b[2] + b[5] + .012]), vol = BOXES.map(b => b[3] * b[4] * b[5]);
  for (const m of meshes) {
    const g = m.geometry, pos = g.attributes.position, nor = g.attributes.normal, idx = g.index ? g.index.array : null, cnt = idx ? idx.length : pos.count;
    for (let t = 0; t < cnt; t += 3) {
      const i3 = [0, 1, 2].map(k => idx ? idx[t + k] : t + k);
      c.set(0, 0, 0); i3.forEach((ix, k) => { v[k].fromBufferAttribute(pos, ix).applyMatrix4(m.matrixWorld); c.add(v[k]); }); c.multiplyScalar(1 / 3);
      let best = -1; for (let b = 0; b < BOXES.length; b++) if (c.x >= lo[b][0] && c.x <= hi[b][0] && c.y >= lo[b][1] && c.y <= hi[b][1] && c.z >= lo[b][2] && c.z <= hi[b][2] && (best < 0 || vol[b] < vol[best])) best = b;
      if (best < 0) continue;
      let part = out[best].parts.get(m.material); if (!part) out[best].parts.set(m.material, part = { p: [], n: [] });
      i3.forEach((ix, k) => { part.p.push(v[k].x, v[k].y, v[k].z); if (nor) { n[k].fromBufferAttribute(nor, ix).transformDirection(m.matrixWorld); part.n.push(n[k].x, n[k].y, n[k].z); } });
    }
  }
  return out.map((o, b) => {
    const cx = BOXES[b][0] + BOXES[b][3] / 2, cz = BOXES[b][2] + BOXES[b][5] / 2, y0 = BOXES[b][1], root = new THREE.Group(); root.name = '市民廣場禮物';
    for (const [mat, part] of o.parts) {
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(part.p, 3));
      if (part.n.length) geo.setAttribute('normal', new THREE.Float32BufferAttribute(part.n, 3)); else geo.computeVertexNormals();
      geo.translate(-cx, -y0, -cz); root.add(new THREE.Mesh(geo, mat));
    }
    root.userData.size = Math.max(BOXES[b][3], BOXES[b][5], BOXES[b][4]);
    return root;
  });
}));

/* 雪橇裡的禮物位置（雪橇的座標：車底 y=.11、車身長 x −.43～.38、寬 z ±.17、座椅在 x −.28～0）。
   越高級越多，Lv5 堆滿；[x, y, z, 哪一個禮物, 轉角, 大小] */
const SLOTS = [
  [.29, .11, -.07, 4, .3, .125], [.30, .11, .09, 6, -.4, .11],
  [.17, .11, .09, 0, .5, .105], [.18, .11, -.09, 8, -.2, .115],
  [.06, .11, -.08, 9, .6, .095], [.05, .11, .08, 3, .1, .1],
  [.34, .21, .0, 2, .5, .08], [.24, .22, .0, 10, -.3, .09], [.12, .21, 0, 5, .4, .08],
  [-.14, .18, .08, 7, -.5, .1], [-.14, .18, -.08, 1, .2, .1],
  [.40, .13, -.1, 9, 1.0, .08], [.28, .32, -.02, 3, .2, .075],
  [-.05, .11, .0, 5, .7, .1], [.16, .32, .02, 8, -.6, .08], [.38, .30, .06, 10, .4, .07],
  [.10, .22, .1, 1, .9, .08], [.22, .33, -.09, 6, -.2, .07], [-.14, .28, 0, 4, .3, .08], [.34, .13, .13, 2, 1.2, .07],
];
const COUNT = [3, 6, 9, 14, 20];   // Lv5 堆滿
export function fillSleighGifts(sleigh, lv) {
  loadPlazaGifts().then(gifts => {
    const root = new THREE.Group(); root.name = '雪橇禮物'; sleigh.add(root);
    SLOTS.slice(0, COUNT[Math.max(0, Math.min(4, lv - 1))]).forEach(([x, y, z, gi, rot, size]) => {
      const gft = gifts[gi].clone(); gft.scale.setScalar(size * 1.2 / gifts[gi].userData.size); gft.position.set(x, y, z); gft.rotation.y = rot; root.add(gft);
    });
  });
}
