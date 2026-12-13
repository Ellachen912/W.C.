import * as THREE from 'three';
import { addChristmasTrain } from './festival_hall_train.js?v=1';
import { activeFestival } from './festival.js?v=1ef';
import { kit } from './s1_kit.js';
import { installChristmasLights } from './christmas_lights.js?v=19';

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

const layouts = {
  1: { tree: [-1.23, 2.00, 1.6], roof: [2.2, 1.4, -.45, 1.49], porch: [1.2, .5, .95], dome: [-.45, .42, .25] },
  2: { tree: [-1.38, 2.04, 1.9], roof: [2.7, 1.5, -.5, 1.69], porch: [1.7, .58, 1.12], dome: [-.5, .6, .35] },
  3: { tree: [-1.23, 2.11, 2.2], roof: [3, 1.6, -.55, 1.74], porch: [2.1, .62, 1.2], dome: [-.6, .75, .45], wing: [-.45, 1.39] },
  4: { tree: [-1.36, 1.75, 2.55], roof: [3, 1.6, -.6, 2.34], porch: [2.2, .64, 1.75], dome: [-.65, .78, .5], wing: [-.5, 1.94] },
  5: { tree: [-1.51, 1.48, .8984 * 3.5] },
};

function smallerHallDrifts(level, drift) {
  const { tree: [x, z, height], roof, porch, dome, wing } = layouts[level];
  const [width, depth, roofZ, roofY] = roof;
  const [porchWidth, porchDepth, columnHeight] = porch;
  const [domeZ, domeRadius, drum] = dome;
  const stoneTop = () => roofY;
  const roofFront = roofZ + depth / 2;
  const porchZ = roofFront + porchDepth / 2;
  const halfGable = (porchWidth + .16) / 2;
  const porchFloor = .38 + columnHeight + (level === 4 ? .04 : 0);
  const tiles = px => porchFloor + (.18 + porchWidth * .12) *
    Math.max(0, 1 - Math.abs(px) / halfGable);
  const shell = (px, pz) => roofY + .1 + drum + (domeRadius - .02) * 1.05 *
    Math.sqrt(Math.max(0, 1 - (px * px + (pz - domeZ) ** 2) / (domeRadius - .02) ** 2));

  drift(ground, x, z, height * .23, .35, .060);
  drift(ground, x - .41, z + .37, .31, .17, .040);
  drift(ground, -.59, 2.60, .26, .14, .026);
  drift(ground, .83, 2.65, .34, .21, .045);
  drift(ground, 1.56, 2.30, .40, .21, .063);
  drift(ground, 1.44, .91, .29, .18, .043);
  drift(ground, -1.70, .50, .28, .20, .055);
  drift(ground, .56, 1.66, .16, .18, .024);

  drift(tiles, -.035, porchZ, halfGable * .58, porchDepth * .28, .065);
  drift(tiles, -halfGable * .79, porchZ + .035, halfGable * .23, porchDepth * .42, .056);
  drift(tiles, halfGable * .79, porchZ + .04, halfGable * .18, porchDepth * .38, .051);
  drift(shell, .015, domeZ, domeRadius * .51, domeRadius * .49, .065);
  for (const side of [-1, 1]) {
    drift(stoneTop, side * width * .36, roofFront - .11, width * .13, .15, .066);
    drift(stoneTop, side * width * .42, roofZ - .20, width * .075, depth * .27, .066);
    if (wing) {
      drift(() => wing[1], side * 1.89, wing[0] + .50, .24, .20, .063);
      drift(() => wing[1], side * 1.93, wing[0] - .16, .20, .36, .062);
    }
  }
}

function makeHallSnow(level) {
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

  if (level < 5) {
    smallerHallDrifts(level, drift);
  } else {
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
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

const snowByLevel = new Map();
const treeLights = new Map([['燈串｜暖白燈泡', 3.2]]);

export function addHallChristmasTree(parent, level = 5) {
  if (!hallChristmasActive()) return false;
  const [x, z, height] = layouts[level].tree;
  const lights = installChristmasLights(treeLights);
  // 各級依前庭大小選擇樹高，樹頂星星統一朝正面（+z）。
  const tree = kit('models/civic/hall-christmas-tree.glb', x, z, {
    parent, h: height, y0: .05, rot: Math.PI / 6, then: lights.apply,
  });
  tree.name = '市政廳聖誕樹';
  addChristmasTrain(parent,x,z,level);
  // 投射範圍隨樹高調整，把暖光收在樹身與樹腳。
  lights.addProjector(parent, {
    position: [x + .38, .12, z + .90],
    target: [x, height * .60, z],
    strength: 2.45 * height ** 2,
    range: 1.15 * height + .6,
    angle: .62,
    decay: 1.55,
  });
  if (!snowByLevel.has(level)) snowByLevel.set(level, makeHallSnow(level));
  const snow = new THREE.Mesh(snowByLevel.get(level), SNOW);
  snow.name = '市政廳積雪';
  snow.receiveShadow = true;
  snow.userData.noRay = true;
  snow.userData.noBake = true;
  parent.add(snow);
  return true;
}
