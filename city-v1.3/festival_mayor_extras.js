/* 市長的家聖誕布置的「活的」部分（12-09 家長要求）：
   1. 拉雪橇的麋鹿：用動物園的鹿模型（zoo-test/models/stag.glb，CC BY 4.0 EdwinRC，動物園原本就在用），
      加上聖誕裝飾（紅鼻子、鈴鐺項圈、紅綠格紋圍巾、鹿角上的小燈和裝飾球、背上的紅色挽具、拉雪橇的繩子）。
   2. 漂浮的聖誕老公公大氣球：像恐龍博物館的氣球一樣，用繩子拴在地上，慢慢飄動。 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { colorAnimal } from '../zoo-test/animal-color.js';
import { ROOT, mat, anims, canvasTex, NIGHT } from './lib.js';

/* 柔和的放射狀光暈貼圖（中間亮、邊緣慢慢淡掉，沒有硬邊） */
let glowT = null;
export const softGlowTex = () => glowT || (glowT = (() => { const t = canvasTex((g, n) => { const r = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.35, 'rgba(255,255,255,.45)'); r.addColorStop(.7, 'rgba(255,255,255,.12)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, n, n); }, 128); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; })());
export function glowSprite(color, size) { const m = new THREE.SpriteMaterial({ map: softGlowTex(), color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }); m.userData.keep = true; const sp = new THREE.Sprite(m); sp.scale.set(size, size, 1); sp.userData.noRay = true; sp.renderOrder = 6; return sp; }

const GOLD = '#e2b04c', RED = '#c9372f', GREEN = '#2f7a4a';
const goldMat = () => mat(GOLD, { roughness: .35, metalness: .45 });

/* ---------- 麋鹿 ---------- */
let stagPromise = null;
const loadStag = () => stagPromise || (stagPromise = new GLTFLoader()
  .loadAsync(new URL('../zoo-test/models/stag.glb', import.meta.url).href)
  .then(({ scene }) => { scene.updateMatrixWorld(true); colorAnimal(scene, 'stag'); return scene; }));

const STAG_FORWARD = [.40, .92];   // zoo-test/motion.js profiles.stag.forward（鹿面向的方向，x,z）
let plaidTex = null;
const plaid = () => plaidTex || (plaidTex = canvasTex((g, s) => {
  g.fillStyle = '#b32d2b'; g.fillRect(0, 0, s, s);
  g.fillStyle = 'rgba(30,90,50,.6)'; for (let i = 0; i < 4; i++) { g.fillRect(i * s / 4 + s / 16, 0, s / 12, s); g.fillRect(0, i * s / 4 + s / 16, s, s / 12); }
  g.fillStyle = 'rgba(245,215,120,.85)'; for (let i = 0; i < 4; i++) { g.fillRect(i * s / 4, 0, 3, s); g.fillRect(0, i * s / 4, s, 3); }
}, 128));

const sph = (r, color, opts = {}) => new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshStandardMaterial({ color, roughness: .5, ...opts }));
function glowMat(color, k = 1) { const m = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: k, roughness: .4 }); m.userData.keep = true; return m; }
function tube(a, b, r, material) {   // 兩點之間的一條細圓柱（繩子）
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), len = A.distanceTo(B);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 5), material);
  m.position.copy(A).lerp(B, .5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); return m;
}

/* 做一隻聖誕麋鹿：面向 +x，腳踩在 y=0，身體中心大約在原點，長度 length（鹿的座標，單位和雪橇一樣）。 */
function makeReindeer(source, length, { rudolph = false } = {}) {
  const pivot = new THREE.Group(); pivot.name = rudolph ? '聖誕麋鹿（魯道夫）' : '聖誕麋鹿';
  const model = source.clone();
  const holder = new THREE.Group(); holder.add(model); pivot.add(holder);   // holder 負責把鹿轉成面向 +x；裝飾放在 pivot 底下，不跟著轉
  holder.rotation.y = Math.PI / 2 - Math.atan2(STAG_FORWARD[0], STAG_FORWARD[1]);
  pivot.updateMatrixWorld(true);
  const pts = [], v = new THREE.Vector3();
  model.traverse(m => {
    if (!m.isMesh) return;
    const p = m.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) pts.push(v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).clone());
  });
  const box = new THREE.Box3().setFromPoints(pts), size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
  const k = length / size.x, k0 = .5 / size.x;       // k0：量測時的比例（長 .5）；下面的位置都以長 .5 的鹿來量，再乘 k/k0
  holder.position.set(-c.x * k, -box.min.y * k, -c.z * k); holder.scale.setScalar(k);
  model.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  const u = k / k0;                                      // 1 = 長 .5 的鹿
  const deco = new THREE.Group(); deco.scale.setScalar(u); pivot.add(deco);   // 裝飾用「長 .5 的鹿」的座標畫，整組縮放
  const red = '#d6403a', gold = GOLD;
  /* 鈴鐺項圈 + 紅綠格紋圍巾（脖子大約在 x≈.09、y≈.37，往前上方斜） */
  const neck = new THREE.Vector3(.082, .338, .004), axis = new THREE.Vector3(.67, .74, 0).normalize();
  const ringQ = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), axis);
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(.04, .016, 6, 14), new THREE.MeshStandardMaterial({ map: plaid(), roughness: .95 }));
  scarf.position.copy(neck); scarf.quaternion.copy(ringQ); scarf.scale.set(1.05, .9, 1); deco.add(scarf);
  for (const [dz, len] of [[.02, .13], [-.02, .09]]) {
    const tail = new THREE.Mesh(new THREE.BoxGeometry(.032, len, .012), new THREE.MeshStandardMaterial({ map: plaid(), roughness: .95 }));
    tail.position.set(neck.x - .01, neck.y - .03 - len / 2 + .02, neck.z + .042); tail.rotation.z = .12; deco.add(tail);
  }
  const collar = new THREE.Mesh(new THREE.TorusGeometry(.052, .006, 5, 16), goldMat()); collar.position.copy(neck).addScaledVector(axis, -.06); collar.quaternion.copy(ringQ); deco.add(collar);
  for (const a of [-.9, -.3, .3, .9]) {   // 胸前掛幾顆金鈴鐺
    const bell = sph(.009, gold, { metalness: .5, roughness: .35 });
    const p = new THREE.Vector3(Math.cos(a) * .052, Math.sin(a) * .052, 0).applyQuaternion(ringQ).add(neck).addScaledVector(axis, -.06); bell.position.copy(p); deco.add(bell);
  }
  /* 背上的紅色挽具（繞過身體）和金色扣環 */
  const trunk = new THREE.Mesh(new THREE.TorusGeometry(1, .09, 5, 18), mat(red, { roughness: .6 }));
  trunk.scale.set(.062, .072, .062 * 0 + 1); trunk.scale.set(.0, 0, 0); trunk.visible = false;   // （佔位，下面用橢圓環）
  const harness = new THREE.Mesh(new THREE.TorusGeometry(1, .012, 5, 20), mat(red, { roughness: .6 }));
  harness.rotation.y = Math.PI / 2; harness.scale.set(1, .078, .075); harness.position.set(-.07, .265, .03); harness.scale.set(.075, .078, 1);
  harness.rotation.set(0, Math.PI / 2, 0); deco.add(harness);
  const buckle = sph(.016, gold, { metalness: .5, roughness: .35 }); buckle.position.set(-.07, .34, .03); deco.add(buckle);
  /* 鼻子：魯道夫是會發光的紅鼻子，其他麋鹿鼻頭加一點點紅 */
  const nose = new THREE.Mesh(new THREE.SphereGeometry(rudolph ? .03 : .016, 10, 8), rudolph ? glowMat('#ff3b30', 1.1) : mat('#c0463d')); nose.position.set(.262, .365, .012); deco.add(nose);
  if (rudolph) { const halo = new THREE.Mesh(new THREE.SphereGeometry(.048, 10, 8), new THREE.MeshBasicMaterial({ color: '#ff5a4a', transparent: true, opacity: .22, depthWrite: false })); halo.position.copy(nose.position); deco.add(halo); anims.push(t => { halo.material.opacity = .18 + .08 * Math.sin(t * 3); }); }
  /* 鹿角：小燈和裝飾球（用鹿角最高的幾個點，一紅一金一燈輪流） */
  const tips = P_ANT.map((q, i) => ({ q, i }));
  tips.forEach(({ q, i }) => {
    const kind = i % 3;
    const b = kind === 2 ? new THREE.Mesh(new THREE.OctahedronGeometry(.012, 0), glowMat(['#fff0a8', '#86e39a', '#82c8ff'][i % 3 === 2 ? (i % 2 ? 1 : 0) : 0], 1)) : sph(kind ? .014 : .016, kind ? red : gold, { metalness: kind ? .1 : .5, roughness: .35 });
    b.position.set(q[0], q[1] + .004, q[2]); deco.add(b);
  });
  return { group: pivot, deco, k, u };
}
/* 鹿角上掛裝飾的位置（長 .5 的鹿的座標）；從量測資料挑出分散的鹿角尖端 */
const P_ANT = [[.153, .613, .1], [.135, .608, -.099], [.194, .557, .077], [.182, .553, -.081], [.157, .529, .048], [.15, .527, -.045]];

/* 拉雪橇的麋鹿隊：兩隻並排，前面是魯道夫；用紅色挽繩接到雪橇前面的滑板上。
   parent 是雪橇隊的群組（車頭朝 +x）；frontX 是麋鹿中心離雪橇原點的距離。 */
export async function addReindeerTeam(parent, { frontX = 1.2, length = .55 } = {}) {
  const source = await loadStag();
  source.traverse(m => { if (m.isMesh && m.material && !m.material.userData.tinted) { m.material.userData.tinted = true; m.material.color.multiply(new THREE.Color('#f0c9a4')); } });
  const team = new THREE.Group(); team.name = '聖誕麋鹿隊'; team.position.set(frontX, 0, 0); parent.add(team);
  const defs = [{ z: .17, rudolph: true, yaw: .05, len: length }, { z: -.17, rudolph: false, yaw: -.06, len: length * .94 }];
  const rope = mat('#8a2a2a', { roughness: .7 });
  for (const d of defs) {
    const r = makeReindeer(source, d.len, { rudolph: d.rudolph });
    r.group.position.set(0, 0, d.z); r.group.rotation.y += d.yaw; team.add(r.group);
    // 挽繩：從鹿身體兩側到雪橇滑板前端（在雪橇隊座標，不在 team 座標）
    const u = r.u, sideZ = d.z * .8;
    parent.add(tube([frontX - .09 * u, .27, d.z], [.6, .16, Math.sign(d.z) * .235], .008, rope));
    parent.add(tube([frontX - .09 * u, .24, d.z - Math.sign(d.z) * .03], [.6, .12, Math.sign(d.z) * .235], .006, rope));
  }
  // 兩隻鹿之間的牽繩（同一條，掛一排小鈴鐺）
  parent.add(tube([frontX - .08, .30, .17], [frontX - .08, .30, -.17], .006, rope));
  return team;
}


/* ---------- 聖誕老公公大氣球：像恐龍博物館的氣球，用繩子拴在地上、慢慢飄 ----------
   模型是用 Blender 做的（blender/santa_balloon.py → models/santa-balloon.glb）：圓滾滾的充氣造型，面向 +z。 */
let balloonPromise = null;
const loadBalloon = () => balloonPromise || (balloonPromise = new GLTFLoader().loadAsync(new URL('./models/santa-balloon.glb', import.meta.url).href).then(({ scene }) => {
  scene.traverse(m => { if (m.isMesh) { m.castShadow = false; m.receiveShadow = false; } });
  return scene;
}));
export function addSantaBalloon(anchor = [-1.2, 0, -3.0], hover = [-1.3, 4.3, -2.9], scale = 1.15) {
  const G = new THREE.Group(); G.name = '聖誕老公公氣球'; G.userData.moving = true; G.position.set(...hover); G.scale.setScalar(scale); ROOT.add(G);
  const bmats = [];
  loadBalloon().then(scene => { const c = scene.clone(); c.traverse(o => { if (o.isMesh && o.material) { o.material = o.material.clone(); if (o.material.color) { o.material.emissive = o.material.color.clone(); o.material.emissiveIntensity = 0; o.material.userData.keep = true; bmats.push(o.material); } } }); G.add(c); });
  /* 晚上：地上一盞小投射燈往上打氣球，氣球自己也微微發亮，外面一圈柔光 */
  const flood = new THREE.Group(); flood.position.set(anchor[0] + .45, 0, anchor[2] + .5); ROOT.add(flood);
  const fb = new THREE.Mesh(new THREE.CylinderGeometry(.06, .08, .06, 8), mat('#3a3f48', { roughness: .5 })); fb.position.y = .03; fb.userData.noRay = true; flood.add(fb);
  const fl = new THREE.MeshStandardMaterial({ color: '#fff2c0', emissive: '#ffd98a', emissiveIntensity: .6 }); fl.userData.keep = true;
  const lens = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), fl); lens.position.y = .08; lens.userData.noRay = true; flood.add(lens);
  const fg = glowSprite('#ffd98a', .5); fg.position.y = .1; flood.add(fg);
  const bg = glowSprite('#ffcf8a', 4.2 * scale); bg.userData.moving = true; ROOT.add(bg);
  /* 拴在地上：小木樁 + 金環 + 一條繩子（每一幀把繩子拉到氣球肚子下面的小結） */
  const stake = new THREE.Mesh(new THREE.CylinderGeometry(.1, .13, .1, 8), mat('#b27c48')); stake.position.set(anchor[0], .05, anchor[2]); ROOT.add(stake);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.05, .014, 5, 10), goldMat()); ring.position.set(anchor[0], .13, anchor[2]); ring.rotation.x = Math.PI / 2; ROOT.add(ring);
  const stringMesh = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, 1, 5), mat('#d5a762')); stringMesh.userData.moving = true; ROOT.add(stringMesh);
  const up = new THREE.Vector3(0, 1, 0), A = new THREE.Vector3(anchor[0], .13, anchor[2]), B = new THREE.Vector3();
  anims.push(t => {
    G.position.set(hover[0] + Math.sin(t * .6) * .12, hover[1] + Math.sin(t * 1.15) * .14, hover[2] + Math.cos(t * .5) * .06);
    G.rotation.y = Math.sin(t * .45) * .35; G.rotation.z = Math.sin(t * .7) * .035;
    const k = NIGHT.k; bg.visible = fg.visible = k > .02; bg.material.opacity = k * .38; fg.material.opacity = k * .6; fl.emissiveIntensity = .5 + k * 2; bg.position.copy(G.position);
    for (const m of bmats) m.emissiveIntensity = k * .32;
    B.set(G.position.x, G.position.y - .74 * scale, G.position.z);   // 小結在氣球中心下面 .74
    const line = B.clone().sub(A); stringMesh.scale.y = line.length(); stringMesh.position.copy(A).lerp(B, .5); stringMesh.quaternion.setFromUnitVectors(up, line.normalize());
  });
  return G;
}
