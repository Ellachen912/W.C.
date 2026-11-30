import { kit } from './s1_kit.js';

function bookstore(){
  // Blender 的六角底座寬 7.52，保留原比例和朝向。
  kit('models/bookstore/bookstore.glb',0,0,{w:7.52,y0:-.025});
}

export const BOOKSTORE_LV=[['bookstore','書店',bookstore,'whole']];
export const BOOKSTORE_TOP=[0,4.13];
