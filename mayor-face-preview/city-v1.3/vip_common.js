import * as THREE from 'three';
export const VSCALE = .56;
export const SHIRT = {橘:['#f7882a','#ffffff'],白:['#f7f4ee','#f7882a']};
export const pickCap = () => '藍';
export const pickA = items => items[0];
export function wrapUp(person) {
  const obj = new THREE.Group(), inner = new THREE.Group();
  inner.scale.setScalar(VSCALE); inner.add(person); obj.add(inner);
  return {obj, hit:null, h:.56};
}
export function preserveVipJoints() {}
export function installVipActions() {}
