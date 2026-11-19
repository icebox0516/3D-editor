import * as THREE from 'three';

const isTexture = (value: unknown): value is THREE.Texture =>
  typeof value === 'object' && value !== null && (value as THREE.Texture).isTexture === true;

function collectTextures(values: Iterable<unknown>, textures: Set<THREE.Texture>): void {
  for (const value of values) {
    if (Array.isArray(value)) collectTextures(value, textures);
    else if (isTexture(value)) textures.add(value);
  }
}

export function disposeMaterial(material: THREE.Material | THREE.Material[]): void {
  const materials = Array.isArray(material) ? material : [material];
  const textures = new Set<THREE.Texture>();
  for (const item of materials) {
    collectTextures(Object.values(item as unknown as Record<string, unknown>), textures);
  }
  for (const texture of textures) texture.dispose();
  for (const item of materials) item.dispose();
}

export function disposeObject3D(root: THREE.Object3D): void {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();

  root.traverse((object) => {
    const geometry = (object as THREE.Mesh).geometry;
    if (geometry?.isBufferGeometry) geometries.add(geometry);
    const material = (object as THREE.Mesh).material;
    if (!material) return;
    for (const item of Array.isArray(material) ? material : [material]) {
      if (!materials.has(item)) {
        materials.add(item);
        collectTextures(Object.values(item as unknown as Record<string, unknown>), textures);
      }
    }
  });

  for (const geometry of geometries) geometry.dispose();
  for (const texture of textures) texture.dispose();
  for (const material of materials) material.dispose();
}
