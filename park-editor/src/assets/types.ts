export type ProceduralLevel = 'high' | 'mid' | 'low';

/**
 * LOD 档位质量序（高质量 → 低质量）：档位寻址、缺档就近回退与档位排序的
 * 单一序源（Task 3 LOD 契约——命名全链统一 level 族，不设旧式双词命名）。
 */
export const PROCEDURAL_LEVEL_ORDER: readonly ProceduralLevel[] = ['high', 'mid', 'low'];

/**
 * 程序化资产 id：开放字符串（承接后续 91 个资产迁移，不逐资产扩展封闭联合）。
 * id 域的单一真相源是 ASSET_CATALOG（catalog.ts）与几何定义注册表
 * （geometryRegistry.ts）；两者的一致性由运行时守卫（buildAssetGeometry /
 * createArtifactMaterials 对未知 id 显式报错）与 catalog 一致性测试
 * （tests/unit/assetCatalog.test.ts）共同保证，不依赖编译期穷尽检查。
 */
export type ProceduralAssetId = string;

/** 花坛散布可消费的草本资产 id（开放字符串；实际成员由花坛 SPECIES 固定清单约束）。 */
export type HerbAssetId = ProceduralAssetId;

/**
 * 资产预设 id：开放字符串。'default' / 'foliage' 为阶段 1 已消费字面量；
 * 每个资产实际支持的预设域由几何/材质工厂（parseHerbPreset 等）与
 * ASSET_CATALOG 条目的 presets 清单共同约束。
 */
export type AssetPresetId = string;

export interface AssetGeometryRequest {
  assetId: ProceduralAssetId;
  preset: string;
  level: ProceduralLevel;
  seed: number;
}

/**
 * 默认卡 id 单一真相源（全资产统一 'default'）。值逐字复自旧区
 * src/domain/assets/AssetDescriptor.ts 的同名常量（乔木批迁移引入——
 * 12 个秋卡树材质本体的值导入改指向本模块；语义注释见旧区原文
 * 「= 现行材质基调，D44 #1」）。
 */
export const DEFAULT_COLOR_PRESET_ID = 'default';

/**
 * 旧区程序化资产 meta 的适配类型面（本批树桩单体资产复制所需的已消费字段子集，
 * 结构逐字段对照旧区 src/domain/assets/AssetDescriptor.ts 的
 * AssetCommonMeta / ProceduralVariants / AssetColorPresetMeta /
 * ProceduralAssetMeta）：只承载复制本体 `export const meta` 的类型引用，
 * 不引入旧区注册表/变体掷骰运行时。放置姿态与预设字段与 catalog 条目同构。
 */
export interface ProceduralAssetMeta {
  id: ProceduralAssetId;
  name: string;
  category: string;
  tags: string[];
  defaultScale: { x: number; y: number; z: number };
  defaultRotation: { x: number; y: number; z: number };
  variants?: { scaleJitter?: number; rotationJitter?: number; hueJitter?: number };
  shapeFamily?: { size: number };
  taxonomy?: { category: string; family?: string };
  presets: { id: string; label: string; swatch: string }[];
  triangleCount?: number;
  proceduralProfile?: { heightRange: { min: number; max: number }; widthRange: { min: number; max: number } };
  /**
   * LOD 构建档声明（设施批迁移引入——streetlamp 旧 meta 携带 [{id:'high'},
   * {id:'low'}] 两档字段，本批起进入复制面；结构对照旧区 AssetCommonMeta 同名
   * 可选字段，只承载 meta 类型引用，不引入旧区档位调度运行时）。
   */
  levels?: { id: string }[];
  /** Runtime 表示能力声明（旧 meta 可选字段的类型引用，同 levels 批次引入）。 */
  representations?: string[];
}

/**
 * 旧区 build 入参（结构对照旧区 src/runtime/procedural/types.ts 同名接口的
 * 已消费字段）：seed = morphSeed（形态槽派生）；preset = 色卡 id；
 * level = LOD 构建档位，缺省 'high'。
 */
export interface ProceduralBuildParams {
  seed?: number;
  preset?: string;
  level?: ProceduralLevel;
}

/**
 * 旧区实例源的最小形状（结构对照旧区 src/runtime/instancing/
 * InstancedAssetPool.ts 同名接口的几何/材质两字段；N017 边界——池本体不迁，
 * 仅保留复制 build 函数的类型引用；depthMaterial 旧区可选，本区不消费）。
 */
export interface InstanceSource {
  geometry: import('three').BufferGeometry;
  material: import('three').Material | import('three').Material[];
}
