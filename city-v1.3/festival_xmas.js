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
