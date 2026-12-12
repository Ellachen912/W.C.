/* 市民廣場聖誕老公公（12-12 家長：更可愛、修細緻）。舊的聖誕老人已從 plaza-christmas2.glb 拿掉，這裡用平滑的形狀重做：
   圓圓的梨形身體、大頭、一整團鬍子、軟軟垂下來的帽子、圓手套。顏色沿用模型裡原本的材質（皮膚、紅、白毛、黑）。 */
import * as THREE from 'three';

// 廣場用：從廣場模型的材質建立；飛天雪橇用：buildCuteSanta(自備材質, {seated:true}) 回傳 {group, wave}（wave＝揮手的那隻手臂，外面每格轉它）
export function addCuteSanta(model) {
  const M = {};
  model.traverse(o => { if (o.isMesh) for (const m of [].concat(o.material)) M[m.name] = M[m.name] || m; });
  const r = buildCuteSanta(M, { face: 'real' }); if (!r) return;
  r.group.position.set(-.035, 0, 1.383); model.add(r.group);
}

export function buildCuteSanta(M, { seated = false, face = 'cute' } = {}) {
  const skin = M['Santa warm skin'], red = M['Red velvet ribbons'], white = M['Fresh snow'], black = M['Coal'], gold = M['Champagne brass'];
  if (!skin || !red || !white || !black) return;
  const cheekMat = new THREE.MeshStandardMaterial({ color: 0xf08a80, roughness: .9 });
  const g = new THREE.Group(); g.name = '聖誕老公公';
  const mesh = (geo, m, x, y, z, sx = 1, sy = 1, sz = 1, parent = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = true; parent.add(o); return o; };
  const S = (r, w = 24, h = 16) => new THREE.SphereGeometry(r, w, h);

  // 身體：一整個圓滾滾的梨形（旋轉成形，不是疊球）
  const prof = [[0, .4], [.28, .4], [.37, .44], [.41, .52], [.41, .6], [.37, .8], [.3, .96], [.22, 1.04], [0, 1.07]].map(([r, y]) => new THREE.Vector2(r, y));
  mesh(new THREE.LatheGeometry(prof, 36), red, 0, 0, 0);
  // 下擺白毛邊、胸前白毛條
  mesh(new THREE.TorusGeometry(.37, .07, 14, 40), white, 0, .42, 0, 1, 1, 1).rotation.x = Math.PI / 2;
  mesh(new THREE.CapsuleGeometry(.05, .3, 6, 14), white, 0, .62, .385, 1, 1, .25).rotation.x = -.1;   // 胸前白毛條：貼著肚子，不凸出來
  // 皮帶＋金色扣
  mesh(new THREE.TorusGeometry(.41, .05, 10, 40), black, 0, .58, 0, 1, 1, 1).rotation.x = Math.PI / 2;
  if (gold) mesh(new THREE.BoxGeometry(.15, .13, .05), gold, 0, .58, .43);
  for (const y of [.8, .9]) mesh(S(.028, 12, 8), black, 0, y, .36 - (y - .8) * .6);
  // 小短腳（紅褲子）＋圓圓的黑靴子，從下擺下面露出來
  for (const s of [-1, 1]) {
    if (seated) {   // 坐姿：腿往前平伸，靴子踩在前面
      const th = mesh(new THREE.CapsuleGeometry(.1, .26, 6, 12), red, s * .17, .4, .2); th.rotation.x = Math.PI / 2;
      mesh(S(.115, 18, 14), white, s * .17, .38, .39, 1, 1, .6);
      mesh(S(.14, 22, 16), black, s * .17, .37, .5, 1, .8, 1.35);
      continue;
    }
    mesh(new THREE.CapsuleGeometry(.085, .1, 6, 12), red, s * .16, .36, .06);
    mesh(S(.14, 22, 16), black, s * .16, .26, .12, 1, .72, 1.45);
  }

  // 頭
  const head = new THREE.Group(); head.position.set(0, 1.22, .02); g.add(head);
  mesh(S(.31, 32, 22), skin, 0, 0, 0, 1, .95, .95, head);
  if (face === 'real') {
    // 參考「更像真的聖誕老公公」：小小的眼睛、白色濃眉、圓圓紅鼻子、又大又往上翹的白鬍子蓋住嘴巴、下面一大把尖尖的長鬍子、耳邊白鬢角
    const noseM = new THREE.MeshStandardMaterial({ color: 0xe0785f, roughness: .7 });
    for (const s of [-1, 1]) {
      mesh(S(.03, 14, 10), black, s * .105, .05, .282, 1, 1.15, .6, head);                   // 小眼睛
      mesh(S(.009, 8, 6), white, s * .105 + .01, .062, .298, 1, 1, 1, head);                  // 眼睛亮點
      mesh(new THREE.CapsuleGeometry(.03, .1, 4, 8), white, s * .115, .14, .27, 1, 1, .7, head).rotation.z = Math.PI / 2 - s * .1;   // 濃眉，外側微微下垂（慈祥）
      mesh(S(.06, 14, 10), cheekMat, s * .185, -.035, .235, 1, .7, .4, head);                // 腮紅
      mesh(S(.075, 14, 12), skin, s * .31, -.02, .0, .6, 1, 1, head);                        // 耳朵
      const burn = mesh(S(.1, 16, 12), white, s * .27, -.1, .08, .8, 1.5, 1, head); burn.rotation.z = s * .1;   // 鬢角
      const mu = mesh(S(.115, 20, 14), white, s * .1, -.1, .275, 1.35, .62, .8, head); mu.rotation.z = s * .28;   // 大鬍子（兩撇，尾巴往上）
      mesh(S(.05, 12, 10), white, s * .235, -.065, .225, 1.2, 1, .9, head);                  // 鬍子尖尖往上翹
    }
    mesh(S(.075, 18, 14), noseM, 0, -.025, .3, 1, .9, .95, head);                             // 圓圓的紅鼻子
    mesh(S(.3, 32, 22), white, 0, -.3, .09, 1.0, 1.1, .92, head);                           // 下面長長的一大把鬍子
    mesh(S(.16, 20, 14), white, 0, -.52, .14, .95, 1.25, .8, head);                          // 鬍子尖端
    mesh(S(.028, 12, 8), cheekMat, 0, -.17, .285, 1.5, .6, .5, head);                        // 鬍子底下露出一點點嘴
  } else {
    for (const s of [-1, 1]) {
      mesh(S(.04, 14, 10), black, s * .11, .03, .275, 1, 1.25, .6, head);                 // 眼睛
      mesh(S(.012, 8, 6), white, s * .105 + .01, .05, .296, 1, 1, 1, head);                  // 眼睛亮點
      mesh(S(.052, 14, 10), cheekMat, s * .19, -.06, .23, 1, .75, .4, head);               // 腮紅
      mesh(new THREE.CapsuleGeometry(.025, .07, 4, 8), white, s * .125, .125, .28, .85, 1, .6, head).rotation.z = Math.PI / 2 + s * .03;   // 眉毛
    }
    mesh(S(.062, 16, 12), cheekMat, 0, -.03, .305, 1, .9, .9, head);                         // 紅鼻子
    // 鬍子：一大團圓圓的，包住下巴；兩撇小鬍子
    mesh(S(.3, 32, 22), white, 0, -.19, .1, 1.02, .8, .95, head);
    for (const s of [-1, 1]) mesh(S(.085, 16, 12), white, s * .085, -.09, .28, 1.25, .7, .75, head);
    mesh(S(.03, 12, 8), cheekMat, 0, -.145, .275, 1.6, .7, .5, head);                        // 小嘴巴

  }

  // 帽子：圓錐往後軟軟彎下來＋白帽簷＋白毛球
  const H = .62, cone = new THREE.ConeGeometry(.31, H, 32, 12, true); cone.translate(0, H / 2, 0);
  const p = cone.attributes.position;
  for (let i = 0; i < p.count; i++) { const t = p.getY(i) / H; p.setX(i, p.getX(i) - .34 * t * t); p.setZ(i, p.getZ(i) - .22 * t * t); p.setY(i, p.getY(i) - .12 * t * t); }
  cone.computeVertexNormals();
  const hat = mesh(cone, red, 0, .22, 0, 1, 1, 1, head); red.side === THREE.DoubleSide || (hat.material = red.clone(), hat.material.side = THREE.DoubleSide);
  mesh(new THREE.TorusGeometry(.305, .075, 16, 44), white, 0, .22, 0, 1, 1, 1, head).rotation.x = Math.PI / 2;
  mesh(S(.09, 20, 14), white, -.34, .22 + H - .12, -.22, 1, 1, 1, head);

  // 手：袖子（膠囊）＋白袖口＋圓手套。右手舉起來揮手，左手放在肚子旁
  const arm = (s, up) => {
    const a = new THREE.Group(); a.position.set(s * .34, .85, .06); g.add(a);
    a.rotation.z = s * (up ? 2.45 : .8); a.rotation.x = up ? 0 : -.2;
    const sl = mesh(new THREE.CapsuleGeometry(.1, .3, 6, 14), red, 0, -.2, 0, 1, 1, 1, a);
    mesh(new THREE.TorusGeometry(.098, .04, 10, 24), white, 0, -.42, 0, 1, 1, 1, a).rotation.x = Math.PI / 2;
    a.userData.hand = mesh(S(.11, 18, 14), white, 0, -.52, 0, 1, 1, 1, a);
    return a;
  };
  const armL = arm(-1, false), wave = arm(1, true);
  return { group: g, wave, armL, armR: wave };
}
