import * as THREE from 'three';
import { activeFestival } from './festival.js?v=1';
import { kit } from './s1_kit.js';

export const hallChristmasActive = () => activeFestival() === 'xmas';

const SNOW = new THREE.MeshStandardMaterial({ color: 0xf3f8ff, roughness: .94 });
const ground = () => .052;
const flatRoof = () => 2.54;
const wingRoof = () => 2.14;
const gable = x => 2.37 + .456 * Math.max(0, 1 - Math.abs(x) / 1.23);
const dome = (x, z) => 3.19 + .819 * Math.sqrt(1 - (x * x + (z + .95) ** 2) / .78 ** 2);

// 座標是各塊積雪的中心、半寬、半深和最厚處。前庭的路面留出主要步行線。
const pavingDrifts = [
  [-1.54, 1.53, .64, .44, .081], [-2.19, 2.56, .35, .29, .066],
  [-2.5, 1.56, .22, .47, .072], [-1.18, 2.75, .38, .21, .035],
  [-.67, 2.94, .22, .14, .021], [-1.43, .93, .31, .18, .046],
  [1.45, .96, .34, .17, .049], [1.98, 1.39, .35, .26, .076],
  [2.51, 1.67, .19, .43, .085], [1.98, 2.63, .38, .29, .094],
  [1.35, 2.67, .36, .21, .056], [.9, 2.98, .25, .12, .027],
  [.57, 2.17, .27, .15, .032], [-.63, 2.20, .26, .13, .026],
  [2.19, 2.22, .22, .15, .037], [-2.21, .76, .24, .19, .041],
];

function makeHallSnow() {
  const positions = [], indices = [];
  const segments = 20;
  let patch = 0;

  function drift(surface, x, z, rx, rz, height) {
    const first = positions.length / 3;
    const phase = ++patch * 2.39996;
    positions.push(x, surface(x, z) + height, z);

    for (const radius of [.34, .68, 1]) {
      for (let i = 0; i < segments; i++) {
        const angle = i * Math.PI * 2 / segments;
        const edge = 1 + .13 * Math.sin(3 * angle + phase) + .06 * Math.cos(5 * angle - phase);
        const px = x + Math.cos(angle) * rx * radius * edge;
        const pz = z + Math.sin(angle) * rz * radius * edge;
        const thickness = height * (1 - radius ** 2) * (1 + .14 * Math.sin(angle + phase));
        positions.push(px, surface(px, pz) + .004 + thickness, pz);
      }
    }

    for (let i = 0; i < segments; i++) {
      const next = (i + 1) % segments;
      indices.push(first, first + 1 + next, first + 1 + i);
      for (let ring = 0; ring < 2; ring++) {
        const inside = first + 1 + ring * segments;
        const outside = inside + segments;
        indices.push(inside + i, inside + next, outside + i, inside + next, outside + next, outside + i);
      }
    }
  }

  for (const shape of pavingDrifts) drift(ground, ...shape);

  // 門廊斜面的雪順著瓦片落下，靠近兩側簷口形成較厚的雪邊。
  drift(gable, -.025, .29, .57, .24, .087);
  drift(gable, -.65, .36, .36, .17, .064);
  drift(gable, .55, .31, .34, .21, .058);
  drift(gable, -1.09, .25, .15, .34, .076);
  drift(gable, 1.10, .37, .13, .23, .061);
  drift(gable, .91, .49, .21, .12, .044);

  for (const side of [-1, 1]) {
    // 主樓露台和翼樓石簷保留一段原色，雪從外緣向內漸薄。
    drift(flatRoof, side * 1.15, -.10, .36, .13, .081);
    drift(flatRoof, side * 1.37, -.54, .19, .38, .073);
    drift(flatRoof, side * 1.29, -1.35, .24, .39, .072);
    drift(wingRoof, side * 1.90, -.19, .33, .16, .077);
    drift(wingRoof, side * 1.98, -.73, .24, .42, .075);
    drift(wingRoof, side * 1.85, -1.29, .28, .24, .056);
  }
  drift(dome, .015, -.94, .34, .34, .078);
  drift(dome, -.22, -.80, .17, .17, .058);
  drift(dome, .21, -.89, .16, .14, .041);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

const snowGeometry = makeHallSnow();

export function addHallChristmasTree(parent) {
  if (!hallChristmasActive()) return false;
  // 原高 0.8984，等比放大 3.5 倍。樹頂星星朝向市政廳正面（+z）。
  const tree = kit('models/civic/hall-christmas-tree.glb', -1.51, 1.48, {
    parent, h: .8984 * 3.5, y0: .05, rot: Math.PI / 6,
  });
  tree.name = '市政廳聖誕樹';
  const snow = new THREE.Mesh(snowGeometry, SNOW);
  snow.name = '市政廳積雪';
  snow.receiveShadow = true;
  snow.userData.noRay = true;
  snow.userData.noBake = true;
  parent.add(snow);
  return true;
}
