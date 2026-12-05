import * as THREE from 'three';
export function M(color, options={}) { return new THREE.MeshStandardMaterial({color, ...options}); }
export function add(parent, geometry, material, position, rotation, scale) {
  const mesh = new THREE.Mesh(geometry, material);
  if (position) mesh.position.set(...position);
  if (rotation) mesh.rotation.set(...rotation);
  if (scale) mesh.scale.set(...scale);
  parent.add(mesh);
  return mesh;
}
