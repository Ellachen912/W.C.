import * as THREE from 'three';

export const christmasLights = [];

export function installChristmasLights(strengths) {
  const materials = new Map();
  const projectors = [];
  let previousNight;

  function update(night) {
    const key = night + (window.__wcRain ? 'r' : '') + (window.__xmasSpots ? 's' : ''); if (key === previousNight) return;
    previousNight = key;
    const brightness = Math.max(THREE.MathUtils.smoothstep(night, .25, .85), window.__wcRain ? .45 : 0);   /* 白天關掉，下雨才亮 */
    for (const { material, strength } of materials.values()) {
      material.emissiveIntensity = strength * brightness;
    }
    for (const { light, strength } of projectors) {
      light.intensity = strength * brightness * .8;   /* 12-09 家長：三棟聖誕投射燈再降 20% */
      light.visible = window.__xmasSpots ?? brightness > 0;   /* 12-24 優化：聖誕的燈全部同一刻開關（還沒亮時亮度是 0）。燈的數量每變一次，整座城市的材質都要重新準備，會頓一下 */
    }
  }

  // 同步登記更新函式，重畫地塊時由城市一起移除。
  christmasLights.push(update);

  return {
    apply(model) {
      function withLighting(source) {
        const strength = strengths.get(source.name);
        if (strength === undefined) return source;
        if (!materials.has(source)) {
          materials.set(source, { material: source.clone(), strength });
        }
        return materials.get(source).material;
      }

      model.traverse(mesh => {
        if (!mesh.isMesh) return;
        const originals = [].concat(mesh.material);
        const lit = originals.map(withLighting);
        if (lit.every((material, i) => material === originals[i])) return;
        mesh.material = Array.isArray(mesh.material) ? lit : lit[0];
        mesh.userData.noBake = true;
      });
      previousNight = undefined;
      update(window.__wcNight ?? 0);
    },
    addProjector(parent, { position, target, strength, range, angle, decay = 2 }) {
      const light = new THREE.SpotLight(0xffd7a3, 0, range, angle, 1, decay);
      light.name = '聖誕地面投射燈';
      light.position.set(...position);
      light.target.position.set(...target);
      light.visible = false;
      parent.add(light, light.target);
      projectors.push({ light, strength });
    },
  };
}
