import * as THREE from 'three';
import type { GeometryData, TypedArrayData } from '../domain/generation';

export function bufferGeometryToData(geometry: THREE.BufferGeometry): GeometryData {
  if (!geometry.boundingBox) geometry.computeBoundingBox();
  const box = geometry.boundingBox!;
  const attributes: GeometryData['attributes'] = {};
  for (const name of Object.keys(geometry.attributes)) {
    const attribute = geometry.getAttribute(name) as THREE.BufferAttribute & { array: TypedArrayData };
    attributes[name] = { array: attribute.array, itemSize: attribute.itemSize };
  }
  const sourceIndex = geometry.index;
  const index = sourceIndex
    ? sourceIndex.array instanceof Uint32Array
      ? sourceIndex.array
      : new Uint32Array(sourceIndex.array)
    : undefined;
  return {
    attributes,
    index,
    groups: geometry.groups.map((group) => ({
      start: group.start,
      count: group.count,
      materialIndex: group.materialIndex ?? 0,
    })),
    bounds: {
      min: box.min.toArray() as [number, number, number],
      max: box.max.toArray() as [number, number, number],
    },
  };
}

export function geometryDataToBuffer(data: GeometryData): THREE.BufferGeometry {
  const geometry = new THREE.BufferGeometry();
  for (const [name, attribute] of Object.entries(data.attributes)) {
    geometry.setAttribute(name, new THREE.BufferAttribute(attribute.array, attribute.itemSize));
  }
  if (data.index) geometry.setIndex(new THREE.BufferAttribute(data.index, 1));
  for (const group of data.groups) geometry.addGroup(group.start, group.count, group.materialIndex);
  geometry.boundingBox = new THREE.Box3(
    new THREE.Vector3(...data.bounds.min),
    new THREE.Vector3(...data.bounds.max),
  );
  return geometry;
}
