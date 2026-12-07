import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { ASSET_CATALOG, morphSeedOf } from '../../src/assets/catalog';
import { buildAssetGeometry } from '../../src/assets/geometryRegistry';
import { bufferGeometryToData, geometryDataToBuffer } from '../../src/assets/geometryData';
import { createArtifactMaterials } from '../../src/assets/materialRegistry';
import {
  OFFICE_DISPLAY_EXPOSURE,
  OFFICE_FACADE_USER_DATA_KEY,
  OFFICE_RIBBED_TOWER_FIN_PAINT,
  OFFICE_SOLID_USER_DATA_KEY,
} from '../../src/assets/building/officeMaterials';
import { OFFICE_BAND_BLOCK_ROOF_TOP, OFFICE_BAND_BLOCK_TOTAL_HEIGHT } from '../../src/assets/building/officeBandBlock';
import { OFFICE_GLASS_TOWER_ROOF_TOP, OFFICE_GLASS_TOWER_TOTAL_HEIGHT } from '../../src/assets/building/officeGlassTower';
import { OFFICE_PODIUM_ROOF_TOP, OFFICE_PODIUM_TOTAL_HEIGHT } from '../../src/assets/building/officePodiumComplex';
import { OFFICE_RIBBED_TOWER_FIN, OFFICE_RIBBED_TOWER_FOOTPRINT, OFFICE_RIBBED_TOWER_ROOF_TOP, OFFICE_RIBBED_TOWER_TOTAL_HEIGHT } from '../../src/assets/building/officeRibbedTower';
import { PROJECT_TONE_MAPPING_EXPOSURE } from '../../src/runtime/projectColor';
import type { GeometryData } from '../../src/domain/generation';
import type { ProceduralLevel } from '../../src/assets/types';

/**
 * 中国大城市写字楼 4 资产（新区原创批）测试：
 * catalog 一致性（跨注册表三处同源）、几何确定性（seed 不消费——静态直构）、
 * LOD 连续性（四轮：玻璃塔/板楼/裙楼综合体三档同构逐位相同、竖纹塔 mid=high
 * + low 减配 84 三角形）与面数预算、bbox 记档带（四轮起三档一致——桅杆/机盒
 * 顶恒在；竖纹塔 low 无桅杆单列）、groups × 材质数组下标域对位、geometryData
 * 往返属性保全、材质消费矩阵（4 id × 全 preset × 3 level）、shader 移植的
 * uniforms 在场/曝光单源/卡间差异/雨棚归组/翼板画法互证（uDetail 已删——
 * 四轮 A2）、程序缓存键按幕墙/solid 变体收敛为两键 + GLSL 等价守卫（五轮 A2）
 * 与 dispose 幂等。
 */

interface OfficeAssetExpectation {
  id: string;
  label: string;
  presets: readonly string[];
  /** 材质数组长度（组序对位几何 groups——glass/ribbed/band 2 组、podium 3 组）。 */
  materials: number;
  /** 各档 groups 数（四轮 LOD 连续性：三档组数一致）。 */
  groups: Record<ProceduralLevel, number>;
  /** y.max 记档带（±0.5）：四轮起三档一致（桅杆/机盒顶恒在——LOD 连续性）。 */
  maxYBand: readonly [number, number];
  /** low 档专属 y.max 带（竖纹塔 low 无桅杆——冠圈顶 108）。 */
  lowMaxYBand?: readonly [number, number];
  recordedHeight: number;
}

/** 期望值单源（catalog.ts 同批注释与各构建器文件头「面数账目/体量定档」同源）。 */
const OFFICE_ASSETS: readonly OfficeAssetExpectation[] = [
  {
    id: 'asset_office_glass_tower', label: '玻璃幕墙塔楼',
    presets: ['default', 'smoke', 'dusk'], materials: 2,
    groups: { high: 2, mid: 2, low: 2 }, recordedHeight: 99.6,
    // 三轮 B6 桅杆 + 四轮 LOD 连续性：三档 y.max = 桅杆顶 109.4（±0.5 记档）。
    maxYBand: [108.9, 109.9],
  },
  {
    id: 'asset_office_ribbed_tower', label: '竖纹幕墙塔楼',
    presets: ['default', 'champagne'], materials: 2,
    groups: { high: 2, mid: 2, low: 2 }, recordedHeight: 108,
    // 三轮 B2 桅杆 + 四轮 mid=high 同构：high/mid y.max = 桅杆顶 114.2（±0.5）。
    maxYBand: [113.7, 114.7],
    // 四轮 low 减配（无桅杆）：y.max = 冠部收头圈顶 108（±0.5 记档）。
    lowMaxYBand: [107.5, 108.5],
  },
  {
    id: 'asset_office_band_block', label: '横带窗板楼',
    presets: ['default', 'white'], materials: 2,
    groups: { high: 2, mid: 2, low: 2 }, recordedHeight: 45,
    // 四轮三档同构：y.max = 机盒顶 48.2（±0.5；二轮 P1-9③ 机盒 1.4→3.2 出顶）。
    maxYBand: [47.7, 48.7],
  },
  {
    id: 'asset_office_podium_complex', label: '裙楼综合体',
    presets: ['default', 'grey'], materials: 3,
    groups: { high: 3, mid: 3, low: 3 }, recordedHeight: 83,
    // 四轮三档同构：y.max = 塔顶机盒顶 84.6（±0.5 记档）。
    maxYBand: [84.1, 85.1],
  },
];

const LEVELS: readonly ProceduralLevel[] = ['high', 'mid', 'low'];

const catalogEntry = (id: string) => {
  const entry = ASSET_CATALOG.find((candidate) => candidate.id === id);
  expect(entry, `catalog 缺条目 ${id}`).toBeDefined();
  return entry!;
};

const buildData = (id: string, preset: string, level: ProceduralLevel): GeometryData => buildAssetGeometry({
  assetId: id, preset, level, seed: morphSeedOf(id, 0),
}).geometry;

/** 三角形数（索引几何 = index/3；非索引几何 = 顶点数/3——本批合并输出非索引）。 */
const triangleCountOf = (data: GeometryData): number =>
  (data.index ? data.index.length : data.attributes.position!.array.length / 3) / 3;

const boundsOf = (data: GeometryData): { min: number[]; max: number[] } => data.bounds;

/** 几何数据逐位比较（五轮 C3）：position/normal/uv 数组与 index 逐元素相同。 */
const expectSameGeometry = (left: GeometryData, right: GeometryData, label: string): void => {
  for (const attribute of ['position', 'normal', 'uv'] as const) {
    expect(left.attributes[attribute]!.array, `${label} ${attribute}`).toEqual(right.attributes[attribute]!.array);
  }
  expect(left.index, `${label} index`).toEqual(right.index);
};

describe('office building catalog consistency（跨注册表三处同源）', () => {
  it('4 id 在 ASSET_CATALOG，category/label/levels 三档声明与期望逐条一致', () => {
    for (const expected of OFFICE_ASSETS) {
      const entry = catalogEntry(expected.id);
      expect(entry.label, expected.id).toBe(expected.label);
      expect(entry.category, expected.id).toBe('building');
      expect(entry.presets, expected.id).toEqual(expected.presets);
      expect(entry.level, expected.id).toBe('high');
      expect(entry.levels, expected.id).toEqual(LEVELS);
    }
  });

  it('presets 与几何 parser 域一致：全卡可构建、未知卡显式报错（几何侧）', () => {
    for (const expected of OFFICE_ASSETS) {
      for (const preset of expected.presets) {
        const data = buildData(expected.id, preset, 'high');
        expect(triangleCountOf(data), `${expected.id}/${preset}`).toBeGreaterThan(0);
      }
      expect(() => buildData(expected.id, 'not-a-card', 'high'))
        .toThrowError(/Unsupported .* preset: not-a-card/);
    }
  });

  it('presets 与材质 parser 域一致：全卡可消费、未知卡显式报错（材质侧）', () => {
    for (const expected of OFFICE_ASSETS) {
      for (const preset of expected.presets) {
        const bundle = createArtifactMaterials({
          id: `plant:${expected.id}:${preset}`, role: 'plant', assetId: expected.id, preset, level: 'high',
        });
        expect(bundle.materials.length, `${expected.id}/${preset}`).toBe(expected.materials);
        bundle.dispose();
      }
      expect(() => createArtifactMaterials({
        id: `plant:${expected.id}:bad`, role: 'plant', assetId: expected.id, preset: 'not-a-card', level: 'high',
      })).toThrowError(/Unsupported .* preset: not-a-card/);
    }
  });
});

describe('office building geometry determinism（seed 不消费——静态直构）', () => {
  it('同 level 同 seed 两次构建：几何数据逐位相同（position/normal/uv 数组与 index，五轮 C3）', () => {
    for (const expected of OFFICE_ASSETS) {
      for (const level of LEVELS) {
        const first = buildData(expected.id, 'default', level);
        const second = buildData(expected.id, 'default', level);
        expectSameGeometry(first, second, `${expected.id}/${level}`);
        expect(boundsOf(first), `${expected.id}/${level}`).toEqual(boundsOf(second));
        // seed 变体不改变几何（静态直构——任意 seed 同几何，逐位）。
        const otherSeed = buildAssetGeometry({
          assetId: expected.id, preset: 'default', level, seed: morphSeedOf(expected.id, 3),
        }).geometry;
        expectSameGeometry(first, otherSeed, `${expected.id}/${level}/seed`);
      }
    }
  });

  it('跨 preset 同 level 几何逐位恒等（色卡资产——几何跨卡恒等，五轮 C3）', () => {
    for (const expected of OFFICE_ASSETS) {
      const baseline = buildData(expected.id, expected.presets[0]!, 'high');
      for (const preset of expected.presets.slice(1)) {
        const data = buildData(expected.id, preset, 'high');
        expectSameGeometry(baseline, data, `${expected.id}/${preset}`);
      }
    }
  });
});

describe('office building LOD continuity（四轮：档间几何跳变收敛）', () => {
  /** 各资产三档三角形数（构建器文件头「面数账目」同源）。 */
  const EXPECTED_TRIANGLE_COUNTS: Record<string, number> = {
    asset_office_glass_tower: 272,
    asset_office_ribbed_tower: 1160,
    asset_office_band_block: 252,
    asset_office_podium_complex: 312,
  };
  /** 三档同构资产（查看器按距离切档下 low 占远景多数画面——档间跳变收敛为 0）。 */
  const UNIFORM_ASSETS = ['asset_office_glass_tower', 'asset_office_band_block', 'asset_office_podium_complex'] as const;
  const LOD_ATTRIBUTES = ['position', 'normal', 'uv'] as const;

  it('LOD 连续性：玻璃塔/板楼/裙楼综合体三档 position/normal/uv 逐位相同（272/252/312 三角形，各档 ≤400）；竖纹塔 mid 与 high 逐位相同、low = 84 三角形 < high；预算 high ≤8000 / mid ≤2600 / low ≤400', () => {
    for (const id of UNIFORM_ASSETS) {
      const high = buildData(id, 'default', 'high');
      for (const attribute of LOD_ATTRIBUTES) {
        expect(buildData(id, 'default', 'mid').attributes[attribute]!.array, `${id} mid ${attribute}`).toEqual(high.attributes[attribute]!.array);
        expect(buildData(id, 'default', 'low').attributes[attribute]!.array, `${id} low ${attribute}`).toEqual(high.attributes[attribute]!.array);
      }
      for (const level of LEVELS) {
        expect(triangleCountOf(buildData(id, 'default', level)), `${id}/${level} 三角形数`).toBe(EXPECTED_TRIANGLE_COUNTS[id]);
        expect(triangleCountOf(buildData(id, 'default', level)), `${id}/${level} low 档预算`).toBeLessThanOrEqual(400);
      }
    }
    // 竖纹塔：mid 与 high 同构（翼板 1008 三角形 ≤ mid 预算 2600——辨识度本体
    // 不能丢）；low 减配为体量组（塔身+冠圈+机盒+roof slab = 84 三角形）。
    const ribbedHigh = buildData('asset_office_ribbed_tower', 'default', 'high');
    for (const attribute of LOD_ATTRIBUTES) {
      expect(buildData('asset_office_ribbed_tower', 'default', 'mid').attributes[attribute]!.array, `竖纹塔 mid ${attribute}`).toEqual(ribbedHigh.attributes[attribute]!.array);
    }
    expect(triangleCountOf(ribbedHigh), '竖纹塔 high').toBe(EXPECTED_TRIANGLE_COUNTS.asset_office_ribbed_tower);
    expect(triangleCountOf(buildData('asset_office_ribbed_tower', 'default', 'mid')), '竖纹塔 mid').toBe(EXPECTED_TRIANGLE_COUNTS.asset_office_ribbed_tower);
    expect(triangleCountOf(buildData('asset_office_ribbed_tower', 'default', 'low')), '竖纹塔 low = 塔身 12 + 冠圈 48 + 机盒 12 + slab 12').toBe(84);
    // 面数预算（全资产 × 全档）。
    for (const expected of OFFICE_ASSETS) {
      expect(triangleCountOf(buildData(expected.id, 'default', 'high')), `${expected.id} high 预算`).toBeLessThanOrEqual(8000);
      expect(triangleCountOf(buildData(expected.id, 'default', 'mid')), `${expected.id} mid 预算`).toBeLessThanOrEqual(2600);
      expect(triangleCountOf(buildData(expected.id, 'default', 'low')), `${expected.id} low 预算`).toBeLessThanOrEqual(400);
    }
  });

  it('bbox：y.min≈0（贴地）、y.max 落记档带（四轮起三档一致——竖纹塔 low 无桅杆单列）、xz 居中（檐口出挑容差）', () => {
    for (const expected of OFFICE_ASSETS) {
      for (const level of LEVELS) {
        // 桅杆/机盒顶三档恒在（四轮 LOD 连续性）：玻璃塔 109.4、竖纹塔
        // high/mid 114.2、板楼 48.2、裙楼 84.6；竖纹塔 low 冠圈顶 108。
        const maxYBand = level === 'low' && expected.lowMaxYBand ? expected.lowMaxYBand : expected.maxYBand;
        const bounds = boundsOf(buildData(expected.id, 'default', level));
        expect(bounds.min[1], `${expected.id}/${level} y.min`).toBeGreaterThanOrEqual(-1e-3);
        expect(bounds.min[1], `${expected.id}/${level} y.min`).toBeLessThanOrEqual(1e-3);
        expect(bounds.max[1], `${expected.id}/${level} y.max`).toBeGreaterThanOrEqual(maxYBand[0]);
        expect(bounds.max[1], `${expected.id}/${level} y.max`).toBeLessThanOrEqual(maxYBand[1]);
        const xCenter = (bounds.min[0] + bounds.max[0]) / 2;
        const zCenter = (bounds.min[2] + bounds.max[2]) / 2;
        expect(Math.abs(xCenter), `${expected.id}/${level} x 居中`).toBeLessThanOrEqual(1e-3);
        expect(Math.abs(zCenter), `${expected.id}/${level} z 居中（雨棚出挑记档容差）`).toBeLessThanOrEqual(2.5);
      }
    }
    // 记档值带锚面：期望表 recordedHeight 与构建器导出总高常量逐一互证
    // （五轮 C1——构建器为单源，期望表不是恒真自比）。
    const builderTotalHeight: Record<string, number> = {
      asset_office_glass_tower: OFFICE_GLASS_TOWER_TOTAL_HEIGHT,
      asset_office_ribbed_tower: OFFICE_RIBBED_TOWER_TOTAL_HEIGHT,
      asset_office_band_block: OFFICE_BAND_BLOCK_TOTAL_HEIGHT,
      asset_office_podium_complex: OFFICE_PODIUM_TOTAL_HEIGHT,
    };
    for (const expected of OFFICE_ASSETS) {
      expect(expected.recordedHeight, `${expected.id} recordedHeight = 构建器导出总高`).toBe(builderTotalHeight[expected.id]);
    }
  });
});

describe('office building groups × materials domain（材质数组下标域对位）', () => {
  it('每档 groups 数符合期望，materialIndex 全部落在材质数组的下标域内', () => {
    for (const expected of OFFICE_ASSETS) {
      for (const level of LEVELS) {
        const data = buildData(expected.id, 'default', level);
        expect(data.groups.length, `${expected.id}/${level} groups`).toBe(expected.groups[level]);
        const bundle = createArtifactMaterials({
          id: `plant:${expected.id}:default`, role: 'plant', assetId: expected.id, preset: 'default', level,
        });
        expect(bundle.materials.length, `${expected.id}/${level} materials`).toBe(expected.materials);
        for (const group of data.groups) {
          expect(group.materialIndex, `${expected.id}/${level} materialIndex`).toBeLessThan(expected.materials);
          expect(group.materialIndex, `${expected.id}/${level} materialIndex`).toBeGreaterThanOrEqual(0);
        }
        bundle.dispose();
      }
    }
  });

  it('geometryData 往返（bufferGeometryToData → geometryDataToBuffer）不丢属性与分组', () => {
    for (const expected of OFFICE_ASSETS) {
      const data = buildData(expected.id, 'default', 'high');
      const buffer = geometryDataToBuffer(data);
      expect(buffer.getAttribute('position'), expected.id).toBeDefined();
      expect(buffer.getAttribute('normal'), expected.id).toBeDefined();
      expect(buffer.getAttribute('uv'), expected.id).toBeDefined();
      expect(buffer.getAttribute('position')!.itemSize, expected.id).toBe(3);
      expect(buffer.getAttribute('normal')!.itemSize, expected.id).toBe(3);
      expect(buffer.getAttribute('uv')!.itemSize, expected.id).toBe(2);
      expect(buffer.groups.length, expected.id).toBe(data.groups.length);
      const roundTrip = bufferGeometryToData(buffer);
      expect(roundTrip.groups, expected.id).toEqual(data.groups);
      expect(roundTrip.attributes.position!.array, expected.id).toEqual(data.attributes.position!.array);
      expect(roundTrip.attributes.normal!.array, expected.id).toEqual(data.attributes.normal!.array);
      expect(roundTrip.attributes.uv!.array, expected.id).toEqual(data.attributes.uv!.array);
    }
  });
});

describe('office building materials（消费矩阵 / 缓存键 / dispose）', () => {
  it('4 id × 全 preset × 3 level 不抛错，材质数恒定，facade/solid uniforms 挂 userData', () => {
    for (const expected of OFFICE_ASSETS) {
      for (const preset of expected.presets) {
        for (const level of LEVELS) {
          const bundle = createArtifactMaterials({
            id: `plant:${expected.id}:${preset}:${level}`, role: 'plant', assetId: expected.id, preset, level,
          });
          expect(bundle.materials.length, `${expected.id}/${preset}/${level}`).toBe(expected.materials);
          // 幕墙 facade 材质（0 组；podium 组 1 同款）uniforms 经 userData 暴露。
          for (const facadeIndex of expected.materials === 3 ? [0, 1] : [0]) {
            const uniforms = bundle.materials[facadeIndex]!.userData[OFFICE_FACADE_USER_DATA_KEY] as
              | Record<string, { value: unknown }>
              | undefined;
            expect(uniforms, `${expected.id}/${preset}/${level} facade uniforms`).toBeDefined();
            expect(uniforms!.uPanel, expected.id).toBeDefined();
            expect(uniforms!.uFinPaint, expected.id).toBeDefined();
            expect(uniforms!.uLobbyHeight, expected.id).toBeDefined();
          }
          // solid 伴材（末位材质）uniforms 经 userData 暴露（三轮 d）。
          const solidUniforms = bundle.materials[bundle.materials.length - 1]!.userData[OFFICE_SOLID_USER_DATA_KEY] as
            | Record<string, { value: unknown }>
            | undefined;
          expect(solidUniforms, `${expected.id}/${preset}/${level} solid uniforms`).toBeDefined();
          bundle.dispose();
        }
      }
    }
  }, 30_000);

  it('同 preset 两次构建：材质数恒定，逐材质 uniforms 表键集相同、值深相等（五轮 C5）', () => {
    // 值深相等：number 全等；Color/Vector2 用自带 equals（逐分量精确相等）。
    const uniformValueEquals = (a: unknown, b: unknown): boolean => {
      if (typeof a === 'number' && typeof b === 'number') return a === b;
      const withEquals = a as { equals?: (other: unknown) => boolean } | null;
      return typeof withEquals?.equals === 'function' && withEquals.equals(b);
    };
    const uniformsTableOf = (material: THREE.Material): Record<string, { value: unknown }> => {
      const key = OFFICE_FACADE_USER_DATA_KEY in material.userData
        ? OFFICE_FACADE_USER_DATA_KEY
        : OFFICE_SOLID_USER_DATA_KEY;
      const uniforms = material.userData[key] as Record<string, { value: unknown }> | undefined;
      expect(uniforms, key).toBeDefined();
      return uniforms!;
    };
    for (const expected of OFFICE_ASSETS) {
      const first = createArtifactMaterials({
        id: `plant:${expected.id}:default`, role: 'plant', assetId: expected.id, preset: 'default', level: 'high',
      });
      const second = createArtifactMaterials({
        id: `plant:${expected.id}:default`, role: 'plant', assetId: expected.id, preset: 'default', level: 'high',
      });
      expect(second.materials.length, expected.id).toBe(first.materials.length);
      for (const [index, material] of first.materials.entries()) {
        const left = uniformsTableOf(material);
        const right = uniformsTableOf(second.materials[index]!);
        expect(Object.keys(left).sort(), `${expected.id}#${index} uniforms 键集`).toEqual(Object.keys(right).sort());
        for (const [name, uniform] of Object.entries(left)) {
          expect(uniformValueEquals(uniform.value, right[name]!.value), `${expected.id}#${index} uniforms.${name}`).toBe(true);
        }
      }
      first.dispose();
      second.dispose();
    }
  });

  it('customProgramCacheKey 按幕墙/solid 变体收敛为两键（五轮 A2）；同变体全 style×preset×level 组合注入 GLSL 逐字相同（GLSL 等价守卫）', () => {
    const facadeKeys = new Set<string>();
    const solidKeys = new Set<string>();
    const facadeShaders = new Set<string>();
    const solidShaders = new Set<string>();
    let total = 0;
    // GLSL 等价守卫（键粒度的依据）：用桩 shader 调 onBeforeCompile（injectOfficeShader
    // 只读 uniforms/vertexShader/fragmentShader 三字段，renderer 形参不被实现消费——
    // 桩传空对象），取注入后的源码串。此守卫失败 = 注入 GLSL 存在变体内差异，
    // 缓存键必须恰好编码该差异、不多不少——不得放宽本断言，停下报告。
    interface ShaderStub {
      vertexShader: string;
      fragmentShader: string;
      uniforms: Record<string, { value: unknown }>;
    }
    const injectedShaderOf = (material: THREE.Material): string => {
      const shader: ShaderStub = {
        vertexShader: THREE.ShaderLib.standard.vertexShader,
        fragmentShader: THREE.ShaderLib.standard.fragmentShader,
        uniforms: THREE.UniformsUtils.clone(THREE.ShaderLib.standard.uniforms) as ShaderStub['uniforms'],
      };
      (material.onBeforeCompile as unknown as (shader: ShaderStub, renderer: unknown) => void)(shader, {});
      return `${shader.vertexShader}\n────\n${shader.fragmentShader}`;
    };
    for (const expected of OFFICE_ASSETS) {
      for (const preset of expected.presets) {
        for (const level of LEVELS) {
          const bundle = createArtifactMaterials({
            id: `plant:${expected.id}:${preset}:${level}`, role: 'plant', assetId: expected.id, preset, level,
          });
          for (const material of bundle.materials) {
            const keyOf = material.customProgramCacheKey as (() => string) | undefined;
            expect(keyOf, `${expected.id}/${preset}/${level}`).toBeDefined();
            const key = keyOf!();
            expect(key.length, expected.id).toBeGreaterThan(0);
            const isFacade = OFFICE_FACADE_USER_DATA_KEY in material.userData;
            if (isFacade) {
              expect(key, `幕墙键：${expected.id}/${preset}/${level}`).toBe('office-facade');
              facadeKeys.add(key);
              facadeShaders.add(injectedShaderOf(material));
            } else {
              expect(key, `solid 键：${expected.id}/${preset}/${level}`).toBe('office-solid');
              solidKeys.add(key);
              solidShaders.add(injectedShaderOf(material));
            }
            total += 1;
          }
          bundle.dispose();
        }
      }
    }
    expect(total).toBeGreaterThan(0);
    // 两键：同类材质同键（跨 style/preset/level 共享 GL 程序——uniform 值随材质
    // 各带，不进键）、非空且互异。
    expect(facadeKeys, '幕墙材质全部同键').toEqual(new Set(['office-facade']));
    expect(solidKeys, 'solid 材质全部同键').toEqual(new Set(['office-solid']));
    expect(facadeShaders.size, '全部幕墙组合注入 GLSL 逐字相同').toBe(1);
    expect(solidShaders.size, '全部 solid 组合注入 GLSL 逐字相同').toBe(1);
    expect([...facadeShaders][0]).not.toBe([...solidShaders][0]);
  }, 30_000);

  it('dispose 幂等：重复调用不抛', () => {
    for (const expected of OFFICE_ASSETS) {
      const bundle = createArtifactMaterials({
        id: `plant:${expected.id}:default`, role: 'plant', assetId: expected.id, preset: 'default', level: 'high',
      });
      bundle.dispose();
      expect(() => bundle.dispose(), expected.id).not.toThrow();
    }
  });
});

describe('office building shader port（uniforms 全表 / 曝光单源 / 卡间差异 / 雨棚归组 / 四轮翼板画法）', () => {
  /** 幕墙 userData 必备 uniform（三轮 C⑤ 清单 + 四轮 A2 删 uDetail、A3 加翼板画法六项）。 */
  const FACADE_REQUIRED_UNIFORMS = [
    'uF0', 'uCoatTint', 'uInterior', 'uBlindRate', 'uLitRate', 'uBacking', 'uSpandrelGlass',
    'uTiltAmp', 'uPanelVar', 'uGlassRough', 'uLobbyF', 'uLobbyGlow',
    'uEnvZenith', 'uEnvHorizon', 'uEnvGround', 'uExposure', 'uPanel',
    'uFinPaint', 'uFinSolid', 'uFinSpecRough', 'uFinEnvRough', 'uFinPitch', 'uFinHalfWidth',
  ] as const;
  /** solid userData 必备 uniform（三轮 C⑤——任务书面清单）。 */
  const SOLID_REQUIRED_UNIFORMS = ['uSolidF0', 'uSolidSpecRough', 'uRoofAlbedo', 'uRoofMinY'] as const;

  const bundleOf = (assetId: string, preset: string, level: ProceduralLevel) => createArtifactMaterials({
    id: `plant:${assetId}:${preset}:${level}`, role: 'plant', assetId, preset, level,
  });

  const uniformsOf = (material: { userData: Record<string, unknown> }, key: string) => {
    const uniforms = material.userData[key] as Record<string, { value: unknown }> | undefined;
    expect(uniforms, `${key}`).toBeDefined();
    return uniforms!;
  };

  const hexOf = (value: unknown) => (value as { getHex(): number }).getHex();

  it('幕墙/solid uniforms 全表在场（C⑤）', () => {
    for (const expected of OFFICE_ASSETS) {
      const bundle = bundleOf(expected.id, expected.presets[0]!, 'high');
      for (const facadeIndex of expected.materials === 3 ? [0, 1] : [0]) {
        const uniforms = uniformsOf(bundle.materials[facadeIndex]!, OFFICE_FACADE_USER_DATA_KEY);
        for (const name of FACADE_REQUIRED_UNIFORMS) {
          expect(uniforms[name], `${expected.id} facade ${name}`).toBeDefined();
        }
      }
      const solidUniforms = uniformsOf(bundle.materials[bundle.materials.length - 1]!, OFFICE_SOLID_USER_DATA_KEY);
      for (const name of SOLID_REQUIRED_UNIFORMS) {
        expect(solidUniforms[name], `${expected.id} solid ${name}`).toBeDefined();
      }
      bundle.dispose();
    }
  }, 30_000);

  it('分格细节不再按档降位（四轮 A2/A3）：幕墙 uniforms 不含 uDetail；竖纹塔 low 档 uFinPaint=1、其余全部组合=0；uFinPitch/uFinHalfWidth 与几何侧翼板常量互证、uFinSolid=卡 solid 色', () => {
    // uDetail 已删、uFinPaint 只在竖纹塔 low 档=1（其余 style×preset×level 组合全 0）。
    for (const expected of OFFICE_ASSETS) {
      for (const preset of expected.presets) {
        for (const level of LEVELS) {
          const bundle = bundleOf(expected.id, preset, level);
          for (const facadeIndex of expected.materials === 3 ? [0, 1] : [0]) {
            const uniforms = uniformsOf(bundle.materials[facadeIndex]!, OFFICE_FACADE_USER_DATA_KEY);
            expect(uniforms.uDetail, `${expected.id}/${preset}/${level} uDetail 已删`).toBeUndefined();
            const finExpected = expected.id === 'asset_office_ribbed_tower' && level === 'low' ? 1 : 0;
            expect(uniforms.uFinPaint!.value, `${expected.id}/${preset}/${level} uFinPaint`).toBe(finExpected);
          }
          bundle.dispose();
        }
      }
    }
    // 翼板画法常量与几何侧构建器常量互证（材质文件禁 import 几何——查看器 raw
    // 闭包不含几何模块；「复制 + 单测」先例同 OFFICE_DISPLAY_EXPOSURE）。
    // 实际节距 = 立面长 / round(长/spacing)：±Z 面 36/24、±X 面 (28−1)/18。
    const { spacing, width } = OFFICE_RIBBED_TOWER_FIN;
    const { width: faceWidth, depth: faceDepth } = OFFICE_RIBBED_TOWER_FOOTPRINT;
    const pitchAlongX = faceWidth / Math.round(faceWidth / spacing);
    const pitchAlongZ = (faceDepth - 1) / Math.round((faceDepth - 1) / spacing);
    expect(OFFICE_RIBBED_TOWER_FIN_PAINT.pitch, '画法节距 = ±Z 面实际节距（36/24）').toBe(pitchAlongX);
    expect(OFFICE_RIBBED_TOWER_FIN_PAINT.pitch, '画法节距 = ±X 面实际节距（27/18）').toBe(pitchAlongZ);
    expect(OFFICE_RIBBED_TOWER_FIN_PAINT.halfWidth, '画法半宽 = 几何翼板宽/2').toBe(width / 2);
    // 装配位：uFinPitch/uFinHalfWidth 来自 FIN_PAINT 单源；uFinSolid 与 solid
    // 伴材 uSolidF0 同源（卡 solid 色——champagne 香槟金非 default，防误配 default）。
    const bundle = bundleOf('asset_office_ribbed_tower', 'champagne', 'low');
    const facade = uniformsOf(bundle.materials[0]!, OFFICE_FACADE_USER_DATA_KEY);
    const solid = uniformsOf(bundle.materials[bundle.materials.length - 1]!, OFFICE_SOLID_USER_DATA_KEY);
    expect(facade.uFinPitch!.value, 'uFinPitch 装配自 FIN_PAINT').toBe(OFFICE_RIBBED_TOWER_FIN_PAINT.pitch);
    expect(facade.uFinHalfWidth!.value, 'uFinHalfWidth 装配自 FIN_PAINT').toBe(OFFICE_RIBBED_TOWER_FIN_PAINT.halfWidth);
    expect(hexOf(facade.uFinSolid!.value), 'uFinSolid = 卡 solid 色（与 uSolidF0 同源）').toBe(hexOf(solid.uSolidF0!.value));
    expect(facade.uFinSpecRough!.value, 'uFinSpecRough = solid 档共享粗糙度').toBe(solid.uSolidSpecRough!.value);
    bundle.dispose();
  }, 30_000);

  it('曝光单源：OFFICE_DISPLAY_EXPOSURE 与全部 uExposure === PROJECT_TONE_MAPPING_EXPOSURE（C⑦）', () => {
    // assets 层禁止 import runtime——officeMaterials 内复制常量，测试 import 两边断言相等。
    expect(OFFICE_DISPLAY_EXPOSURE).toBe(PROJECT_TONE_MAPPING_EXPOSURE);
    for (const expected of OFFICE_ASSETS) {
      const bundle = bundleOf(expected.id, expected.presets[0]!, 'high');
      for (const material of bundle.materials) {
        for (const key of [OFFICE_FACADE_USER_DATA_KEY, OFFICE_SOLID_USER_DATA_KEY]) {
          const uniforms = material.userData[key] as Record<string, { value: unknown }> | undefined;
          if (!uniforms) continue;
          expect(uniforms.uExposure!.value, `${expected.id}/${key}`).toBe(PROJECT_TONE_MAPPING_EXPOSURE);
        }
      }
      bundle.dispose();
    }
  }, 30_000);

  it('uRoofMinY 每资产 = 最低屋面板顶面高（solid 雨棚/屋面分区锚——三轮 A3b；期望值取构建器导出常量互证，五轮 C2）', () => {
    // 「复制 + 单测互证」先例（OFFICE_DISPLAY_EXPOSURE 同型）：band block /
    // podium 的 ROOF_TOP 常量五轮起由构建器导出（五轮 B2/B3），glass/ribbed 原有导出。
    const roofMinY: Record<string, number> = {
      asset_office_glass_tower: OFFICE_GLASS_TOWER_ROOF_TOP,
      asset_office_ribbed_tower: OFFICE_RIBBED_TOWER_ROOF_TOP,
      asset_office_band_block: OFFICE_BAND_BLOCK_ROOF_TOP,
      asset_office_podium_complex: OFFICE_PODIUM_ROOF_TOP,
    };
    for (const expected of OFFICE_ASSETS) {
      const bundle = bundleOf(expected.id, expected.presets[0]!, 'high');
      const solidUniforms = uniformsOf(bundle.materials[bundle.materials.length - 1]!, OFFICE_SOLID_USER_DATA_KEY);
      expect(solidUniforms.uRoofMinY!.value, expected.id).toBe(roofMinY[expected.id]);
      bundle.dispose();
    }
  }, 30_000);

  it('卡间差异：coat / litRate / solidF0 / podium 裙楼段 spandrelAlbedo（C⑨）', () => {
    // default 与 smoke 的 uCoatTint 不等（玻璃塔镀膜色）。
    {
      const a = bundleOf('asset_office_glass_tower', 'default', 'high');
      const b = bundleOf('asset_office_glass_tower', 'smoke', 'high');
      expect(hexOf(uniformsOf(a.materials[0]!, OFFICE_FACADE_USER_DATA_KEY).uCoatTint!.value))
        .not.toBe(hexOf(uniformsOf(b.materials[0]!, OFFICE_FACADE_USER_DATA_KEY).uCoatTint!.value));
      a.dispose();
      b.dispose();
    }
    // default 与 dusk 的 uLitRate 不等（玻璃塔点亮格率）。
    {
      const a = bundleOf('asset_office_glass_tower', 'default', 'high');
      const b = bundleOf('asset_office_glass_tower', 'dusk', 'high');
      expect(uniformsOf(a.materials[0]!, OFFICE_FACADE_USER_DATA_KEY).uLitRate!.value)
        .not.toBe(uniformsOf(b.materials[0]!, OFFICE_FACADE_USER_DATA_KEY).uLitRate!.value);
      a.dispose();
      b.dispose();
    }
    // ribbed default 与 champagne 的 uSolidF0 不等（翼板金属 F0）。
    {
      const a = bundleOf('asset_office_ribbed_tower', 'default', 'high');
      const b = bundleOf('asset_office_ribbed_tower', 'champagne', 'high');
      expect(hexOf(uniformsOf(a.materials[a.materials.length - 1]!, OFFICE_SOLID_USER_DATA_KEY).uSolidF0!.value))
        .not.toBe(hexOf(uniformsOf(b.materials[b.materials.length - 1]!, OFFICE_SOLID_USER_DATA_KEY).uSolidF0!.value));
      a.dispose();
      b.dispose();
    }
    // podium default 与 grey 的裙楼段（1 号材质）uSpandrelAlbedo 不等（石材色）。
    {
      const a = bundleOf('asset_office_podium_complex', 'default', 'high');
      const b = bundleOf('asset_office_podium_complex', 'grey', 'high');
      expect(hexOf(uniformsOf(a.materials[1]!, OFFICE_FACADE_USER_DATA_KEY).uSpandrelAlbedo!.value))
        .not.toBe(hexOf(uniformsOf(b.materials[1]!, OFFICE_FACADE_USER_DATA_KEY).uSpandrelAlbedo!.value));
      a.dispose();
      b.dispose();
    }
  }, 30_000);

  it('雨棚/门框/屋顶设备/桅杆三档同在 solid 组（四轮 LOD 连续性）：三个盒体资产各档 solid 组三角形数相同；竖纹塔 low 的 metal 组 = 72 三角形（冠部圈 48 + 机盒 12 + roof slab 12）', () => {
    const solidTriangleCountOf = (data: GeometryData): number => data.groups[data.groups.length - 1]!.count / 3;
    for (const expected of OFFICE_ASSETS) {
      if (expected.id === 'asset_office_ribbed_tower') {
        // 竖纹塔 low 减配体的 metal 组账目（构建器文件头同源）。
        expect(solidTriangleCountOf(buildData(expected.id, 'default', 'low')), '竖纹塔 low metal 组').toBe(72);
        continue;
      }
      const highCount = solidTriangleCountOf(buildData(expected.id, 'default', 'high'));
      const midCount = solidTriangleCountOf(buildData(expected.id, 'default', 'mid'));
      const lowCount = solidTriangleCountOf(buildData(expected.id, 'default', 'low'));
      expect(highCount, `${expected.id} solid 组 high = mid`).toBe(midCount);
      expect(midCount, `${expected.id} solid 组 mid = low`).toBe(lowCount);
    }
  });
});
