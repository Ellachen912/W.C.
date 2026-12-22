import * as THREE from 'three';
import { SEASONAL } from './festival.js?v=1ef';
import { kit } from './s1_kit.js';
import { installChristmasLights } from './christmas_lights.js?v=19';
import { brickBeds } from './plaza_brick_beds.js?v=1222';
import { poinsettias, removeFlatFlowers } from './poinsettia.js?v=1222';
import { addCuteSanta } from './santa_cute.js?v=11';

const plazaLights = new Map([
  ['Warm white lights', 2.5],
  ['Cottage • tiny warm bulbs', 3.2],
  ['Cottage • warm windowlight', 1.5],
]);

const FIELD_Y = .074;   // 廣場地面的高度
function snowField(group) {
  const n = 72, rings = 9, pos = [], idx = [], R = a => 1 + .045 * Math.sin(a * 3 + .6) + .035 * Math.sin(a * 5 + 2) + .018 * Math.sin(a * 9);
  pos.push(0, .009, 0);
  for (let j = 1; j <= rings; j++) for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, u = j / rings, r = u * R(a), edge = Math.min(1, (1 - u) * 5);
    pos.push(Math.cos(a) * r * .74, .009 * Math.sqrt(edge), Math.sin(a) * r * .60);
  }
  for (let i = 0; i < n; i++) idx.push(0, 1 + (i + 1) % n, 1 + i);
  for (let j = 0; j < rings - 1; j++) for (let i = 0; i < n; i++) {
    const a = 1 + j * n + i, b = 1 + j * n + (i + 1) % n; idx.push(a, b, a + n, b, b + n, a + n);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xf6fafd, roughness: .95 }));
  m.name = '堆雪人雪地'; m.receiveShadow = true; m.userData.noMerge = 1;
  m.position.set(2.05 + .06 * Math.sin(-.45), FIELD_Y, 1.50 + .06 * Math.cos(-.45)); m.rotation.y = -.45;
  group.add(m);
}

SEASONAL.xmas = (group, base) => {
  const lights = installChristmasLights(plazaLights);
  base.floor(group);
  base.sculpture();
  brickBeds(group);
  poinsettias(group);   // 12-22 家長：聖誕紅從上面看太扁 → 立體的

  // 尖塔兩側的光束在上半段會合，減緩遠端衰減讓暖光到達塔尖。
  for (const [x, z, height, strength] of [[1.82, 1.58, 6.7, 16], [-1.85, -.86, 6.0, 13]]) {
    lights.addProjector(group, {
      position: [x, .13, z],
      target: [0, height, 0],
      strength,
      range: 12,
      angle: .48,
      decay: .75,
    });
  }

  // 聖誕老人用一盞獨立的燈。另一盞用寬光束同時照亮小屋和雪人。
  lights.addProjector(group, {
    position: [.47, .18, 2.65],
    target: [0, .79, 1.36],
    strength: 3.4,
    range: 2.7,
    angle: .48,
    decay: 1.55,
  });
  lights.addProjector(group, {
    position: [.14, .20, 3.13],
    target: [.12, .74, 1.16],
    strength: 12,
    range: 4.4,
    angle: 1.04,
    decay: .85,
  });

  /* 12-22 家長：堆雪人那一塊地一直都有雪，不會做動作時才忽然出現（市長、Avery 堆雪人的舞台在這裡） */
  snowField(group);

  kit('models/civic/plaza-christmas2.glb?v=lowpot3', 0, 0, {
    parent: group,
    then: model => {
      // 保留 Blender 對齊的廣場原點和高度。
      model.parent.position.set(0, 0, 0);
      removeFlatFlowers(model);
      lights.apply(model);
      addCuteSanta(model);
    },
  });
};
