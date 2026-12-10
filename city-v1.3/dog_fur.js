/* 小狗的短毛（12-10 家長：柴犬是短毛，稍微有一點毛茸茸就好，不要太誇張）
   模型沒有貼圖座標，所以毛是用「模型座標」算出來的：
   1. 本體材質：柔光（sheen，像絨布邊緣亮亮的）＋很細的毛色深淺斑點
   2. 外面加兩層很薄的「毛殼」：同一份幾何，往外推一點點，只留下一根一根的小點（其他丟掉），
      而且只留在輪廓邊緣（正對鏡頭的地方不長，臉、眼睛才不會花花的），邊緣看起來就有一點毛毛的。毛殼和本體在同一個節點底下，所以跟著頭、腳、尾巴一起動。
   眼睛、鼻子（很深色）、紅項圈、金牌子不長毛。
   iPad：只有一隻狗，多兩層殼、不投影子，負擔很小。 */
import * as THREE from 'three';

const NOISE = `
float furHash(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
bool noFur(vec3 c){ float l = dot(c, vec3(.3, .59, .11)); return l < .06 || (c.r > .4 && c.g < .14) || (c.g > .38 && c.b < .06); }
`;

export function furDog(model, size) {
  // size：模型高度（模型自己的單位）
  const cell = size / 380;            // 毛的粗細
  const base = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .88, sheen: .55, sheenRoughness: .55, sheenColor: new THREE.Color('#fff1dd') });
  base.onBeforeCompile = sh => {
    sh.uniforms.uCell = { value: cell };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vFurP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFurP = position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vFurP; uniform float uCell;' + NOISE)
      .replace('#include <color_fragment>', `#include <color_fragment>
        { float h = furHash(floor(vFurP / uCell)); if (!noFur(diffuseColor.rgb)) diffuseColor.rgb *= .97 + .05 * h; }`);
  };
  base.customProgramCacheKey = () => 'dogfur-base';

  const shell = (layer, off, keep) => {
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95 });
    m.onBeforeCompile = sh => {
      sh.uniforms.uCell = { value: cell }; sh.uniforms.uOff = { value: off };
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vFurP; uniform float uOff;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFurP = position; transformed += normalize(objectNormal) * uOff;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vFurP; uniform float uCell;' + NOISE)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float face = abs(dot(normalize(vNormal), normalize(vViewPosition)));   // 1＝正對鏡頭，0＝邊緣
          if (noFur(diffuseColor.rgb) || face > .42 || furHash(floor(vFurP / uCell) + ${layer}.0 * 17.0) > ${keep.toFixed(2)} * (1.0 - face * 1.6)) discard;
          diffuseColor.rgb *= ${(0.97 + layer * 0.03).toFixed(2)};`);
    };
    m.customProgramCacheKey = () => 'dogfur-shell' + layer;
    return m;
  };
  const shells = [shell(1, size * .003, .55), shell(2, size * .006, .28)];

  const meshes = []; model.traverse(o => { if (o.isMesh) meshes.push(o); });
  for (const o of meshes) {
    o.material = base;
    for (const sm of shells) {
      const s = new THREE.Mesh(o.geometry, sm); s.castShadow = false; s.receiveShadow = true;
      s.userData.noRay = true; s.userData.noBake = true; s.userData.fur = true; o.add(s);
    }
  }
  return base;
}
