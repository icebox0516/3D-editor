import * as THREE from 'three';
import type { ProceduralAssetId, ProceduralLevel } from './types';
import { buildMiscanthusMaterials } from './legacy/tree/miscanthus/miscanthusMaterials';
import { buildZephyranthesMaterials } from './legacy/tree/zephyranthes/zephyranthesMaterials';
import {
  createCamphorBarkMaterial,
  createCamphorLeafDepthMaterial,
  createCamphorLeafMaterial,
} from './legacy/tree/camphor/camphorMaterials';
import { materialClock } from './materialClock';
import { hashString } from './legacy/core/random';

export interface ArtifactMaterialDescriptor {
  id: string;
  role: 'soil' | 'border' | 'paving' | 'curb' | 'plant';
  assetId?: ProceduralAssetId;
  preset?: string;
  level?: ProceduralLevel;
}

export interface ArtifactMaterials {
  materials: THREE.Material[];
  depthMaterial?: THREE.Material;
  dispose(): void;
}

function herbPreset(preset: string | undefined): 'default' | 'foliage' {
  if (preset === undefined || preset === 'default') return 'default';
  if (preset === 'foliage') return 'foliage';
  throw new Error(`Unsupported plant material preset: ${preset}`);
}

function camphorPreset(preset: string | undefined): 'default' {
  if (preset === undefined || preset === 'default') return 'default';
  throw new Error(`Unsupported camphor material preset: ${preset}`);
}

interface SolidNoiseOptions {
  baseColor: [number, number, number];
  colorNoise: number;
  roughness: number;
  roughnessNoise: number;
  bumpScale: number;
  repeat: number;
  side?: THREE.Side;
}

/** seed 驱动的 64×64 噪波 MeshStandardMaterial：颜色/粗糙度/凹凸共享同一确定性噪声场。 */
function createSolidNoiseMaterial(seed: number, options: SolidNoiseOptions): {
  material: THREE.MeshStandardMaterial;
  dispose(): void;
} {
  const size = 64;
  const colorData = new Uint8Array(size * size * 4);
  const rawData = new Uint8Array(size * size * 4);
  let state = seed >>> 0;
  for (let i = 0; i < size * size; i += 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const n = (state / 4294967296 - 0.5) * 2;
    const [r, g, b] = options.baseColor;
    colorData[i * 4] = THREE.MathUtils.clamp(r + n * options.colorNoise, 0, 255);
    colorData[i * 4 + 1] = THREE.MathUtils.clamp(g + n * options.colorNoise, 0, 255);
    colorData[i * 4 + 2] = THREE.MathUtils.clamp(b + n * options.colorNoise, 0, 255);
    colorData[i * 4 + 3] = 255;
    // 粗糙度/凹凸纹理读 green 通道，写入同一噪声值。
    const roughness = THREE.MathUtils.clamp(
      (options.roughness + n * options.roughnessNoise) * 255, 0, 255,
    );
    rawData[i * 4 + 1] = roughness;
    rawData[i * 4 + 3] = 255;
  }
  const colorTexture = new THREE.DataTexture(colorData, size, size, THREE.RGBAFormat);
  const dataTexture = new THREE.DataTexture(rawData, size, size, THREE.RGBAFormat);
  for (const texture of [colorTexture, dataTexture]) {
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(options.repeat, options.repeat);
    texture.needsUpdate = true;
  }
  colorTexture.colorSpace = THREE.SRGBColorSpace;
  dataTexture.colorSpace = THREE.NoColorSpace;
  const material = new THREE.MeshStandardMaterial({
    map: colorTexture,
    roughnessMap: dataTexture,
    bumpMap: dataTexture,
    bumpScale: options.bumpScale,
    roughness: 1,
    side: options.side ?? THREE.FrontSide,
  });
  return {
    material,
    dispose: () => {
      colorTexture.dispose();
      dataTexture.dispose();
      material.dispose();
    },
  };
}

function createSoilMaterials(descriptor: ArtifactMaterialDescriptor): ArtifactMaterials {
  const seed = hashString(descriptor.id);
  const top = createSolidNoiseMaterial(seed, {
    baseColor: [74, 58, 42], colorNoise: 16, roughness: 0.94, roughnessNoise: 0.05,
    bumpScale: 0.02, repeat: 2,
  });
  // 侧面稍暗（土体背光面），与顶面共享噪声族但取独立流。
  const side = createSolidNoiseMaterial(seed ^ 0x9e3779b9, {
    baseColor: [58, 45, 33], colorNoise: 14, roughness: 0.96, roughnessNoise: 0.05,
    bumpScale: 0.015, repeat: 2, side: THREE.DoubleSide,
  });
  const materials: THREE.Material[] = [top.material, side.material];
  return {
    materials,
    dispose: () => {
      top.dispose();
      side.dispose();
    },
  };
}

function createBorderMaterials(descriptor: ArtifactMaterialDescriptor): ArtifactMaterials {
  const stone = createSolidNoiseMaterial(hashString(descriptor.id), {
    baseColor: [138, 134, 126], colorNoise: 20, roughness: 0.86, roughnessNoise: 0.08,
    bumpScale: 0.008, repeat: 0.5,
  });
  return {
    materials: [stone.material],
    dispose: stone.dispose,
  };
}

/** 透水砖纹理周期：0.4m = 两行 200×100 砖错缝铺设（UV 以世界米为单位）。 */
const PAVER_TEXTURE_PERIOD_M = 0.4;

/**
 * 程序生成的透水砖纹理（色图 + 高度图）：256×256 代表 0.4m×0.4m 区域，
 * 每 0.1m 一行砖、相邻行错缝半块，砖缝 8mm 深色进纹理。
 * ShapeGeometry 的 UV 即世界米坐标，repeat = 1/周期 换算成每米砖数。
 */
function createPavingMaterials(): ArtifactMaterials {
  const size = 256;
  const periodPx = size; // 一张纹理 = 一个 0.4m 周期。
  const brickHeightPx = periodPx / 4; // 每行 0.1m。
  const brickLengthPx = periodPx / 2; // 每块 0.2m。
  const gapPx = Math.max(2, Math.round(periodPx * (0.008 / PAVER_TEXTURE_PERIOD_M))); // 8mm 缝。
  const colorData = new Uint8Array(size * size * 4);
  const heightData = new Uint8Array(size * size * 4);
  let state = 0x5f3a_71c4;
  const noiseAt = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296 - 0.5;
  };
  for (let y = 0; y < size; y += 1) {
    const row = Math.floor(y / brickHeightPx);
    const rowStart = row * brickHeightPx;
    const yInBrick = y - rowStart;
    const inGapRow = yInBrick < gapPx || yInBrick >= brickHeightPx;
    // 相邻行错缝半块。
    const offset = row % 2 === 0 ? 0 : brickLengthPx / 2;
    for (let x = 0; x < size; x += 1) {
      const shifted = (x + offset) % brickLengthPx;
      const inGap = inGapRow || shifted < gapPx;
      const noise = noiseAt() * 10;
      const index = (y * size + x) * 4;
      if (inGap) {
        // 砖缝：深灰 + 高度低。
        colorData[index] = 62 + noise * 0.4;
        colorData[index + 1] = 60 + noise * 0.4;
        colorData[index + 2] = 57 + noise * 0.4;
        heightData[index + 1] = 40;
      } else {
        // 砖面：暖灰红透水砖 + 逐像素噪波。
        colorData[index] = 186 + noise;
        colorData[index + 1] = 172 + noise;
        colorData[index + 2] = 155 + noise;
        heightData[index + 1] = 235 + noise * 0.5;
      }
      colorData[index + 3] = 255;
      heightData[index + 3] = 255;
    }
  }
  const colorTexture = new THREE.DataTexture(colorData, size, size, THREE.RGBAFormat);
  const heightTexture = new THREE.DataTexture(heightData, size, size, THREE.RGBAFormat);
  const repeat = 1 / PAVER_TEXTURE_PERIOD_M;
  for (const texture of [colorTexture, heightTexture]) {
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(repeat, repeat);
    texture.needsUpdate = true;
  }
  colorTexture.colorSpace = THREE.SRGBColorSpace;
  heightTexture.colorSpace = THREE.NoColorSpace;
  const material = new THREE.MeshStandardMaterial({
    map: colorTexture,
    bumpMap: heightTexture,
    bumpScale: 0.012,
    roughness: 0.92,
  });
  return {
    materials: [material],
    dispose: () => {
      colorTexture.dispose();
      heightTexture.dispose();
      material.dispose();
    },
  };
}

function createCurbMaterials(descriptor: ArtifactMaterialDescriptor): ArtifactMaterials {
  const concrete = createSolidNoiseMaterial(hashString(descriptor.id), {
    baseColor: [168, 164, 155], colorNoise: 14, roughness: 0.88, roughnessNoise: 0.06,
    bumpScale: 0.006, repeat: 0.8,
  });
  return {
    materials: [concrete.material],
    dispose: concrete.dispose,
  };
}

export function createArtifactMaterials(descriptor: ArtifactMaterialDescriptor): ArtifactMaterials {
  if (descriptor.role === 'soil') return createSoilMaterials(descriptor);
  if (descriptor.role === 'border') return createBorderMaterials(descriptor);
  if (descriptor.role === 'paving') return createPavingMaterials();
  if (descriptor.role === 'curb') return createCurbMaterials(descriptor);
  if (descriptor.role !== 'plant' || !descriptor.assetId) {
    throw new Error(`Artifact material role is not implemented: ${descriptor.role}`);
  }

  const level = descriptor.level ?? 'high';
  const bundle = (() => {
    switch (descriptor.assetId) {
      case 'asset_herb_miscanthus': {
        const herb = buildMiscanthusMaterials(level, herbPreset(descriptor.preset));
        return { materials: [herb.scape, herb.canopy] as THREE.Material[], depthMaterial: herb.canopyDepth };
      }
      case 'asset_herb_zephyranthes': {
        const herb = buildZephyranthesMaterials(level, herbPreset(descriptor.preset));
        return { materials: [herb.scape, herb.canopy] as THREE.Material[], depthMaterial: herb.canopyDepth };
      }
      case 'asset_tree_camphor': {
        // 阶段 1 香樟薄适配（Task 7）：主线程保留 bark、leaf、leafDepth 三个实际材质。
        camphorPreset(descriptor.preset);
        return {
          materials: [
            createCamphorBarkMaterial(level),
            createCamphorLeafMaterial(level),
          ] as THREE.Material[],
          depthMaterial: createCamphorLeafDepthMaterial(level),
        };
      }
    }
  })();
  // 资产 id 为开放字符串（承接后续 91 个资产）：未注册的植物 id 在此显式报错，
  // 不落入对 undefined 的隐式 TypeError。
  if (!bundle) throw new Error(`Unsupported plant asset id: ${descriptor.assetId}`);

  const materials: THREE.Material[] = bundle.materials;
  const depthMaterial: THREE.Material = bundle.depthMaterial;
  materialClock.register(...materials, depthMaterial);
  return {
    materials,
    depthMaterial,
    dispose: () => {
      materialClock.unregister(...materials, depthMaterial);
      for (const material of materials) material.dispose();
      depthMaterial.dispose();
    },
  };
}
