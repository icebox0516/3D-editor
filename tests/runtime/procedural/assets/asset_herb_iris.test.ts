/**
 * tests/runtime/procedural/assets/asset_herb_iris.test.ts —— 鸢尾资产入口
 * meta 声明面 + build 路由烟测（T015.1 Step 3a 补缺轮——分件组织对称
 * asset_shrub_nerium 先例：族先例「资产入口契约归收尾 Step 对账」的 3a 侧
 * 前置锁——meta 声明值与 build 路由行为在 3a 交付时即锁，收尾 Step（3c/主会话）
 * 做注册面整表对账〔speciesRegistry 行 + assetColorPresets 整表锁——registry
 * 行归 3c，本件不触共享注册表；基线 JSON 成员行已回填（T015.1h
 * herb-engineering-baseline——presets 恰卡集对账走 herbFamilyHarness〕）。
 *
 * 覆盖（零 mock——真实 build；材质三件套消费 3b 交付的 buildIrisMaterials
 * 〔冻结接口 { scape; canopy; canopyDepth }——已落地；本件不触材质文件，仅锁
 * 入口返回契约〕）：
 * - meta 声明面：id/name/category/taxonomy（**family `herb` 首消费者**——地被/
 *   草本族首成员；鸢尾科 Iridaceae 新科在 tags 承载）/ shapeFamily 8 槽 /
 *   levels 三档（D27 首版最小化 [{id}]）/ representations（canopy 链声明——
 *   canopy 源行归 3c 注册面）/ triangleCount = slot-0 High default 探针实数
 *   502（管 360 + 卡 142）/ variants 族先例量级；**presetSplitsGeometry =
 *   true**（双卡几何互异〔总面互异型 502 vs 70〕即 D44 #3 结构级变体必声明
 *   ——19+ 资产先例链；散布路径恒 default 卡记档）；
 * - presets 双卡（D44）：恰 default + foliage、default 居首、label 非空、
 *   swatch 合法 hex 且与 profile 色锚单源（IRIS_PRESET_COLOR_ANCHORS.
 *   crownBlossom/crownFoliage——零手写十六进制）；无 autumn/winter/clipped/
 *   变体卡；
 * - proceduralProfile 实测带（Step 3a 探针 2026-10-22：h 0.319–0.465 / w
 *   0.261–0.525——外沿取整对账）；
 * - build 路由烟测：无参缺省 = slot-0 锚点形态（与显式 seed/level/preset
 *   逐位一致）；preset 尾参路由（default ∥ foliage geometry 互异——
 *   presetSplitsGeometry 的行为面）；level 透传（low 档管面 144）；slot
 *   路由（slot-1 ≠ slot-0 涌现——profileForSeed 八槽查表）；返回
 *   InstanceSource 契约（geometry 恰 2 组 + material 双件 [scape, canopy]
 *   契约序 + customDepthMaterial 通道——T009.5 立契，canopyDepth 不随卡
 *   分叉——材质三件套 { scape; canopy; canopyDepth } 的入口消费行为面）。
 * 边界：构建产物 afterEach 统一 dispose（material 一并 dispose——D17 所有权
 *      随调用移交）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import { build, meta } from '../../../../src/runtime/procedural/assets/asset_herb_iris.asset';
import { IRIS_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/iris/irisShapeProfile';
import { assertPresetsAgainstBaseline } from '../../../support/procedural-tree/herbFamilyHarness';

const HEX_COLOR = /^#[0-9a-f]{6}$/i;
const tracked: InstanceSource[] = [];

function buildTracked(params?: Parameters<typeof build>[0]): InstanceSource {
  const source = build(params);
  tracked.push(source);
  return source;
}

afterEach(() => {
  for (const s of tracked.splice(0)) {
    s.geometry.dispose();
    const materials = Array.isArray(s.material) ? s.material : [s.material];
    for (const m of materials) m.dispose();
    s.customDepthMaterial?.dispose();
  }
});

describe('meta 声明面（D19/D27/D44——3a 入口交付锁）', () => {
  it('id/name/category/taxonomy（family herb 首消费者——地被/草本族首成员；Iridaceae 新科在 tags）/shapeFamily 8 槽/levels 三档/representations canopy 链/variants 族先例量级', () => {
    expect(meta.id).toBe('asset_herb_iris');
    expect(meta.name).toBe('鸢尾');
    expect(meta.category).toBe('plant');
    expect(meta.taxonomy, 'taxonomy.family = herb（草本族首成员——家族契约 HerbShapeProfile 草案第一实例化；注册面计数对账归 3c）').toEqual({ category: 'plant', family: 'herb' });
    expect(meta.shapeFamily, 'D19：8 形态槽（体量 × 叶:葶比例 × 疏密三差异轴）').toEqual({ size: 8 });
    expect(meta.levels, 'LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量）').toEqual([{ id: 'high' }, { id: 'mid' }, { id: 'low' }]);
    expect(meta.representations, 'Runtime 表示能力（canopy 链 High → Mid → Canopy → Culled——草本首例入链；canopy 源行归 3c 注册面）').toEqual(['high', 'mid', 'canopy']);
    expect(meta.variants, 'variants 族先例量级（D13 无新增依赖）').toEqual({ scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 });
    expect(meta.tags, 'tags 应含鸢尾科 Iridaceae 新科标签（族内第十三科——项目级新科）').toContain('Iridaceae');
    expect(meta.tags, 'tags 应含 herb 族标签').toContain('herb');
  });

  it('triangleCount = slot-0 High default 探针实数 502（管 9×40 = 360 + 卡面 71×2 = 142；多档起声明面取细模档；High 结构性越草本候选带下界 ~3300 记档——少大卡构型，报主代理不自行调带）+ presetSplitsGeometry = true（双卡几何互异〔总面互异型 502 vs 70〕即 D44 #3 结构级变体必声明——观花子域先例链草本首例）', () => {
    expect(meta.triangleCount, 'triangleCount = 细档实数（Step 3a 探针 2026-10-22）').toBe(502);
    expect(meta.presetSplitsGeometry, 'presetSplitsGeometry = true（D44 #3 共享键含卡段——ProceduralSourceCache 读本字段）').toBe(true);
  });

  it('presets 双卡（D44）：恰 default + foliage、default 居首（恰卡集断言由基线对账承证——assertPresetsAgainstBaseline / herbFamilyHarness）、label 非空、swatch 合法 hex 且与 profile 色锚单源（零手写十六进制）；无 autumn/winter/clipped/变体卡（白花 f. alba 承载机制否决——域外记档归族门变体线）', () => {
    assertPresetsAgainstBaseline('iris', meta.presets.map((p) => p.id));
    const defaultSwatch = `#${IRIS_PRESET_COLOR_ANCHORS.crownBlossom.toString(16).padStart(6, '0')}`;
    const foliageSwatch = `#${IRIS_PRESET_COLOR_ANCHORS.crownFoliage.toString(16).padStart(6, '0')}`;
    for (const preset of meta.presets) {
      expect(typeof preset.label === 'string' && preset.label !== '', `${preset.id} label 非空`).toBe(true);
      expect(preset.swatch, `${preset.id} swatch 合法 hex`).toMatch(HEX_COLOR);
    }
    expect(meta.presets[0]!.swatch, 'default swatch = ANCHORS.crownBlossom 单源（盛花蓝紫花簇远距混相 #798579——蓝紫键登账承载行〔3c 键级计数对账实数回填承载位〕）').toBe(defaultSwatch);
    expect(meta.presets[1]!.swatch, 'foliage swatch = ANCHORS.crownFoliage 单源（纯叶黄绿丛 #8baf54——族内既有冠色绿最亮黄绿端）').toBe(foliageSwatch);
  });

  it('proceduralProfile 实测带（Step 3a 探针 2026-10-22：h 0.319–0.465 / w 0.261–0.525——外沿取整对账；涌现上探 = 葶顶 + 花位上移的整株包络，config 域全槽 ⊆ 园艺带 [0.30, 0.45]）', () => {
    const p = meta.proceduralProfile!;
    expect(p, 'proceduralProfile 应声明（实测带）').toBeDefined();
    expect(p.heightRange, 'heightRange 应声明').toBeDefined();
    expect(p.widthRange, 'widthRange 应声明').toBeDefined();
    const h = p.heightRange!;
    const w = p.widthRange!;
    expect(h.min, 'heightRange.min = 实测下沿外沿取整（0.3189 → 0.32）').toBeLessThanOrEqual(0.32 + 1e-9);
    expect(h.min).toBeGreaterThanOrEqual(0.3);
    expect(h.max, 'heightRange.max = 实测上沿外沿取整（0.4653 → 0.47）').toBeGreaterThanOrEqual(0.465 - 1e-9);
    expect(h.max, 'heightRange.max 应覆盖全部 8 槽涌现（slot-4 default 0.4653 上端）').toBeLessThanOrEqual(0.48);
    expect(w.min, 'widthRange.min = 实测下沿外沿取整（0.2606 → 0.26）').toBeLessThanOrEqual(0.261 + 1e-9);
    expect(w.max, 'widthRange.max = 实测上沿外沿取整（0.5255 → 0.53）').toBeGreaterThanOrEqual(0.525 - 1e-9);
    expect(w.max).toBeLessThanOrEqual(0.54);
  });
});

describe('build 路由烟测（InstanceSource 契约——T009.5 customDepthMaterial 通道；材质三件套 { scape; canopy; canopyDepth } 的入口消费行为面）', () => {
  it('无参缺省 = slot-0 锚点形态：与显式 seed/level/preset 逐位一致（无参路径 = 缓存路径 = 同一棵锚点株）', () => {
    const a = buildTracked();
    const b = buildTracked({ seed: morphSeedOf(meta.id, 0), level: 'high', preset: 'default' });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
  }, 60000);

  it('InstanceSource 契约：geometry 恰 2 组（管 0 / 卡 1——D15）+ material 双件（[scape, canopy] 契约序——3b buildIrisMaterials 三件套的 scape/canopy 两位）+ customDepthMaterial 通道（canopyDepth 第三件——不随卡分叉，两卡共享深度链）', () => {
    const d = buildTracked();
    expect(d.geometry.groups, '恰 2 组').toHaveLength(2);
    expect(d.geometry.groups[0]!.materialIndex).toBe(0);
    expect(d.geometry.groups[1]!.materialIndex).toBe(1);
    expect(d.material, 'material 双件（[scape, canopy]——契约序，草本无 bark → scape）').toHaveLength(2);
    expect(d.customDepthMaterial, 'customDepthMaterial 通道（T009.5 立契——档位匹配）').toBeDefined();
    const f = buildTracked({ preset: 'foliage' });
    expect(f.customDepthMaterial, 'canopyDepth 不随卡分叉（两卡共享深度链——SDF alpha 与表面材质共享同一 GLSL 源）').toBeDefined();
  }, 60000);

  it('preset 尾参路由：default ∥ foliage geometry 互异（presetSplitsGeometry 的行为面）+ level 透传（low 档管面 144 = 9 管 × 16——radial 4 × 隔站抽稀）+ slot 路由（slot-1 小体量端 ≠ slot-0 锚——profileForSeed 八槽查表）', () => {
    const d = buildTracked({ preset: 'default' });
    const f = buildTracked({ preset: 'foliage' });
    expect(d.geometry.getAttribute('position').array, '双卡 geometry 应互异（卡内容分源——葶系统全链路由关闭型）').not.toEqual(f.geometry.getAttribute('position').array);
    const low = buildTracked({ level: 'low' });
    expect(low.geometry.groups[0]!.count / 3, 'low 档管面 = 144（level 透传发射计划——radial 4 + stationStep 2）').toBe(144);
    const s0 = buildTracked({ seed: morphSeedOf(meta.id, 0) });
    const s1 = buildTracked({ seed: morphSeedOf(meta.id, 1) });
    s0.geometry.computeBoundingBox();
    s1.geometry.computeBoundingBox();
    expect(
      s1.geometry.boundingBox!.max.y - s1.geometry.boundingBox!.min.y,
      'slot-1（小体量端 ≈0.32m 域——涌现 ~0.40）应 ≠ slot-0（锚 ≈0.39m——涌现 0.446）：八槽查表路由生效',
    ).not.toBeCloseTo(s0.geometry.boundingBox!.max.y - s0.geometry.boundingBox!.min.y, 2);
  }, 120000);
});
