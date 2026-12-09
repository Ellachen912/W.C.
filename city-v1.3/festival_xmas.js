import { SEASONAL } from './festival.js?v=1';
import { kit } from './s1_kit.js';

SEASONAL.xmas = (group, base) => {
  base.floor(group);
  base.sculpture();

  kit('models/civic/plaza-christmas.glb', 0, 0, {
    parent: group,
    then: model => {
      // 保留 Blender 對齊的廣場原點和高度。
      model.parent.position.set(0, 0, 0);
    },
  });
};
