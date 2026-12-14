import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Explicitly selected decorations. Preserve vertex data and the original material.
export function mergeDecorations(root, excluded = []) {
  const keep = new Set(excluded);
  const batches = new Map();
  const inverse = root.matrixWorld.clone();
  root.updateWorldMatrix(true, true);
  inverse.copy(root.matrixWorld).invert();
  root.traverseVisible(mesh => {
    const { geometry, material } = mesh;
    if (!mesh.isMesh || mesh.isSkinnedMesh || mesh.isInstancedMesh || mesh.children.length ||
        mesh.userData.noBake || mesh.userData.moving || Array.isArray(material) ||
        !material || material.transparent || material.transmission || material.isShaderMaterial ||
        mesh.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender ||
        Object.keys(geometry.morphAttributes).length || geometry.drawRange.start !== 0 ||
        geometry.drawRange.count !== Infinity) return;
    for (let node = mesh; node !== root; node = node.parent) {
      if (keep.has(node)) return;
    }
    const matrix = inverse.clone().multiply(mesh.matrixWorld);
    if (matrix.determinant() <= 0) return;
    const layout = Object.entries(geometry.attributes).sort().map(([name, attr]) => {
      if (attr.isInterleavedBufferAttribute) return '';
      return [name, attr.itemSize, attr.normalized, attr.array.constructor.name].join(':');
    });
    if (layout.includes('')) return;
    const key = [material.uuid, !!geometry.index, ...layout, mesh.castShadow,
      mesh.receiveShadow, mesh.renderOrder, mesh.frustumCulled, mesh.layers.mask].join('|');
    if (!batches.has(key)) batches.set(key, []);
    batches.get(key).push({ mesh, matrix });
  });
  for (const entries of batches.values()) {
    if (entries.length < 2) continue;
    const transformed = entries.map(({ mesh, matrix }) => mesh.geometry.clone().applyMatrix4(matrix));
    const geometry = mergeGeometries(transformed);
    transformed.forEach(source => source.dispose());
    if (!geometry) continue;
    const first = entries[0].mesh;
    const batch = new THREE.Mesh(geometry, first.material);
    batch.castShadow = first.castShadow;
    batch.receiveShadow = first.receiveShadow;
    batch.renderOrder = first.renderOrder;
    batch.frustumCulled = first.frustumCulled;
    batch.layers.mask = first.layers.mask;
    batch.userData.baked = entries.length;
    root.add(batch);
    for (const { mesh } of entries) {
      mesh.removeFromParent();
      mesh.geometry.dispose();
    }
  }
}

// Instance the actual loaded wheat mesh and keep each original sway transform.
export function instanceWheat(root, plants) {
  const buckets = new Map();
  for (const plant of plants) plant.traverseVisible(mesh => {
    const { material, geometry } = mesh;
    if (!mesh.isMesh || mesh.isSkinnedMesh || mesh.isInstancedMesh || mesh.children.length ||
        !material || Array.isArray(material) || material.transparent || material.transmission ||
        Object.keys(geometry.morphAttributes).length) return;
    const key = geometry.uuid + ':' + material.uuid + ':' + mesh.receiveShadow;
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(mesh);
  });
  const matrix = new THREE.Matrix4();
  const inverse = new THREE.Matrix4();
  const ready = [];
  for (const sources of buckets.values()) {
    if (sources.length < 2) continue;
    const first = sources[0];
    const batch = new THREE.InstancedMesh(first.geometry, first.material, sources.length);
    batch.receiveShadow = first.receiveShadow;
    batch.frustumCulled = false;
    batch.userData.baked = sources.length;
    root.add(batch);
    sources.forEach(source => { source.visible = false; });
    ready.push({ sources, batch });
  }
  if (!ready.length) return;
  const sync = () => {
    root.updateWorldMatrix(true, false);
    for (const plant of plants) plant.updateWorldMatrix(false,true);
    inverse.copy(root.matrixWorld).invert();
    for (const { sources, batch } of ready) {
      sources.forEach((source, index) => {
        matrix.multiplyMatrices(inverse, source.matrixWorld);
        batch.setMatrixAt(index, matrix);
      });
      batch.instanceMatrix.needsUpdate = true;
    }
  };
  sync();
  return sync;
}

// Preserve every attribute bit and the order of the submitted triangles.
export function compactBakedVertices(root) {
  root.traverseVisible(mesh => {
    const geometry = mesh.geometry;
    if (!mesh.userData.baked || !geometry || mesh.isInstancedMesh) return;
    const attributes = Object.entries(geometry.attributes);
    const count = geometry.attributes.position.count;
    if (count < 256 || attributes.some(([, attr]) =>
      attr.isInterleavedBufferAttribute || attr.array.BYTES_PER_ELEMENT !== 4)) return;
    const views = attributes.map(([, attr]) =>
      new Uint32Array(attr.array.buffer, attr.array.byteOffset, attr.array.length));
    const ids = new Uint32Array(count);
    const unique = [];
    const seen = new Map();
    for (let i = 0; i < count; i++) {
      let key = '';
      attributes.forEach(([, attr], j) => {
        for (let k = 0; k < attr.itemSize; k++) key += views[j][i*attr.itemSize+k] + ',';
      });
      let id = seen.get(key);
      if (id === undefined) {
        id = unique.length;
        unique.push(i);
        seen.set(key,id);
      }
      ids[i] = id;
    }
    const index = geometry.index;
    const IndexArray = unique.length <= 65536 ? Uint16Array : Uint32Array;
    const indexCount = index?.count ?? count;
    const bytesPerVertex = attributes.reduce((sum,[,attr]) => sum+attr.itemSize*4,0);
    const saved = (count-unique.length)*bytesPerVertex + (index?.array.byteLength??0) -
      indexCount*IndexArray.BYTES_PER_ELEMENT;
    if (saved <= 0) return;
    const newIndex = new IndexArray(indexCount);
    for (let i=0;i<indexCount;i++) newIndex[i]=ids[index?index.array[i]:i];
    geometry.dispose();
    for (const [j,[name,attr]] of attributes.entries()) {
      const array = new attr.array.constructor(unique.length*attr.itemSize);
      const bits = new Uint32Array(array.buffer);
      for (let i=0;i<unique.length;i++) for(let k=0;k<attr.itemSize;k++){
        bits[i*attr.itemSize+k]=views[j][unique[i]*attr.itemSize+k];
      }
      geometry.setAttribute(name,new THREE.BufferAttribute(array,attr.itemSize,attr.normalized));
    }
    geometry.setIndex(new THREE.BufferAttribute(newIndex,1));
  });
}
