/**
 * tests/runtime/procedural/assets/asset_herb_hemerocallis.test.ts —— 萱草资产入口
 * meta 声明面 + build 路由烟测（T015.2 Step 3c——分件组织对称 asset_herb_iris
 * 先例：资产入口契约归收尾 Step 对账；族级一致性断言全部走 herbFamilyHarness
 * 〔D49 #2/#4——本件零复制〕，基线 JSON 成员行已回填（T015.2 实测——triSweep/
 * rngLedger 818/tubeTopology/dualCard/presets 全成员资格）。
 *
 * 覆盖（零 mock——真实 build；材质三件套消费 3b 交付的
 * buildHemerocallisMaterials〔冻结接口 { scape; canopy; canopyDepth }〕——
 * 本件不触材质文件，仅锁入口返回契约）：
 * - meta 声明面：id/name/category/taxonomy（**family `herb` 第二消费者**——
 *   地被/草本族第二成员·HerbShapeProfile 转正定稿后第一消费例；阿福花科
 *   Asphodelaceae 新科在 tags 承载）/ shapeFamily 8 槽 / levels 三档（D27
 *   首版最小化 [{id}]）/ representations（canopy 链声明——canopy 源行已归
 *   3c 注册面接线）/ triangleCount = slot-0 High default 探针实数 1470（管面
 *   24×50 = 1200 + 卡面 135×2 = 270）/ variants 族先例量级；
 *   **presetSplitsGeometry = true**（双卡几何互异〔总面互异型 1470 vs 126〕
 *   即 D44 #3 结构级变体必声明——iris 502/70 同型第二例；散布路径恒 default
 *   卡记档）；
 * - presets 双卡（D44）：恰 default + foliage（恰卡集断言由基线对账承证——
 *   assertPresetsAgainstBaseline / herbFamilyHarness，成员行已回填）、default
 *   居首、label 非空、swatch 合法 hex 且与 profile 色锚单源
 *   （HEMEROCALLIS_PRESET_COLOR_ANCHORS.crownBlossom/crownFoliage——零手写
 *   十六进制；speciesRegistry crownPresets 双行同源对账归 treeCanopyChain/
 *   assetColorPresets 锁面）；无 autumn/winter/clipped/变体卡；
 * - proceduralProfile 实测带（Step 3a 探针 2026-10-23：h 0.444–1.369 / w
 *   0.464–0.865——双卡合读，default 葶阵主导 / foliage 丛高折减；外沿取整
 *   对账）；
 * - build 路由烟测：无参缺省 = slot-0 锚点形态（与显式 seed/level/preset
 *   逐位一致）；preset 尾参路由（default ∥ foliage geometry 互异——
 *   presetSplitsGeometry 的行为面 + **foliage 管组空 count 0 组仍在**〔D15〕
 *   ——葶系统全链路由关闭型的入口行为面）；level 透传（low 档管面 144 = 葶
 *   管 only radial 4 × 隔站 2）；slot 路由（slot-1 ≠ slot-0 涌现——
 *   profileForSeed 八槽查表）；返回 InstanceSource 契约（geometry 恰 2 组 +
 *   material 双件 [scape, canopy] 契约序 + customDepthMaterial 通道——
 *   T009.5 立契，canopyDepth 不随卡分叉）。
 * 边界：构建产物 afterEach 统一 dispose（material 一并 dispose——D17 所有权
 *      随调用移交）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import { build, meta } from '../../../../src/runtime/procedural/assets/asset_herb_hemerocallis.asset';
import { HEMEROCALLIS_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/hemerocallis/hemerocallisShapeProfile';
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

describe('meta 声明面（D19/D27/D44——3c 入口收口锁）', () => {
  it('id/name/category/taxonomy（family herb 第二消费者——地被/草本族第二成员·HerbShapeProfile 转正定稿后第一消费例；Asphodelaceae 新科在 tags）/shapeFamily 8 槽/levels 三档/representations canopy 链/variants 族先例量级', () => {
    expect(meta.id).toBe('asset_herb_hemerocallis');
    expect(meta.name).toBe('萱草');
    expect(meta.category).toBe('plant');
    expect(meta.taxonomy, 'taxonomy.family = herb（草本族第二成员——HerbShapeProfile 转正定稿 D37.2 后第一消费例：23 字段全消费 + 三谱位承重；注册面计数对账已由 3c registry 行接线承证）').toEqual({ category: 'plant', family: 'herb' });
    expect(meta.shapeFamily, 'D19：8 形态槽（体量 × 葶高出幅度 × 疏密三差异轴——高出型大丛谱系）').toEqual({ size: 8 });
    expect(meta.levels, 'LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量）').toEqual([{ id: 'high' }, { id: 'mid' }, { id: 'low' }]);
    expect(meta.representations, 'Runtime 表示能力（canopy 链 High → Mid → Canopy → Culled——草本第二例入链；canopy 源行 3c 注册面已接线）').toEqual(['high', 'mid', 'canopy']);
    expect(meta.variants, 'variants 族先例量级（D13 无新增依赖——iris 同值）').toEqual({ scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 });
    expect(meta.tags, 'tags 应含阿福花科 Asphodelaceae 新科标签（APG 口径——FOC 百合科 Liliaceae 口径分置记档消费无影响）').toContain('Asphodelaceae');
    expect(meta.tags, 'tags 应含 herb 族标签').toContain('herb');
  });

  it('triangleCount = slot-0 High default 探针实数 1470（管面 24×50 = 1200 + 卡面 135×2 = 270——卡面 = fan 63 + 苞片 30 + 花 42；多档起声明面取细模档；High ⊂ ≤ 2000 草本带内记档）+ presetSplitsGeometry = true（双卡几何互异〔总面互异型 1470 vs 126〕即 D44 #3 结构级变体必声明——iris 502/70 同型第二例·葶系统全链路由关闭型第二例）', () => {
    expect(meta.triangleCount, 'triangleCount = 细档实数（Step 3a 探针 2026-10-23；基线 triSweep.members.hemerocallis.metaTriangleCount 同值对账）').toBe(1470);
    expect(meta.presetSplitsGeometry, 'presetSplitsGeometry = true（D44 #3 共享键含卡段——ProceduralSourceCache 读本字段）').toBe(true);
  });

  it('presets 双卡（D44）：恰 default + foliage（恰卡集断言由基线对账承证——assertPresetsAgainstBaseline / herbFamilyHarness，成员行已回填）、default 居首、label 非空、swatch 合法 hex 且与 profile 色锚单源（零手写十六进制）；无 autumn/winter/clipped/变体卡（kwanso 重瓣承载机制否决——域外记档归族门变体线，iris f. alba 判例第三例复制）', () => {
    assertPresetsAgainstBaseline('hemerocallis', meta.presets.map((p) => p.id));
    const defaultSwatch = `#${HEMEROCALLIS_PRESET_COLOR_ANCHORS.crownBlossom.toString(16).padStart(6, '0')}`;
    const foliageSwatch = `#${HEMEROCALLIS_PRESET_COLOR_ANCHORS.crownFoliage.toString(16).padStart(6, '0')}`;
    for (const preset of meta.presets) {
      expect(typeof preset.label === 'string' && preset.label !== '', `${preset.id} label 非空`).toBe(true);
      expect(preset.swatch, `${preset.id} swatch 合法 hex`).toMatch(HEX_COLOR);
    }
    expect(meta.presets[0]!.swatch, 'default swatch = ANCHORS.crownBlossom 单源（盛花橙红高葶远距混相 #8c9340——族内橙红花冠色行的人口〔speciesRegistry crownPresets default 行同源——3c 双行接线承证〕）').toBe(defaultSwatch);
    expect(meta.presets[1]!.swatch, 'foliage swatch = ANCHORS.crownFoliage 单源（纯叶亮绿丛 #65ba57——族内既有冠色绿全列最亮绿端；speciesRegistry crownPresets foliage 行同源）').toBe(foliageSwatch);
  });

  it('proceduralProfile 实测带（Step 3a 探针 2026-10-23：h 0.444–1.369 / w 0.464–0.865——双卡合读〔default 葶阵主导 1.001–1.369 / foliage 丛高折减 0.444–0.570〕；config 域全槽 ⊆ 园艺带 [0.90, 1.80]m——NC State Dimensions 单源）', () => {
    const p = meta.proceduralProfile!;
    expect(p, 'proceduralProfile 应声明（实测带）').toBeDefined();
    expect(p.heightRange, 'heightRange 应声明').toBeDefined();
    expect(p.widthRange, 'widthRange 应声明').toBeDefined();
    const h = p.heightRange!;
    const w = p.widthRange!;
    expect(h.min, 'heightRange.min = 实测下沿外沿取整（0.444 → 0.44）').toBeLessThanOrEqual(0.444 + 1e-9);
    expect(h.min).toBeGreaterThanOrEqual(0.43);
    expect(h.max, 'heightRange.max = 实测上沿外沿取整（1.3697 → 1.37）').toBeGreaterThanOrEqual(1.369 - 1e-9);
    expect(h.max, 'heightRange.max 应覆盖全部 8 槽涌现（slot-7 default 1.3697 上端）').toBeLessThanOrEqual(1.38);
    expect(w.min, 'widthRange.min = 实测下沿外沿取整（0.464 → 0.46）').toBeLessThanOrEqual(0.464 + 1e-9);
    expect(w.max, 'widthRange.max = 实测上沿外沿取整（0.8653 → 0.87）').toBeGreaterThanOrEqual(0.865 - 1e-9);
    expect(w.max).toBeLessThanOrEqual(0.88);
  });
});

describe('build 路由烟测（InstanceSource 契约——T009.5 customDepthMaterial 通道；材质三件套 { scape; canopy; canopyDepth } 的入口消费行为面）', () => {
  it('无参缺省 = slot-0 锚点形态：与显式 seed/level/preset 逐位一致（无参路径 = 缓存路径 = 同一棵锚点株）', () => {
    const a = buildTracked();
    const b = buildTracked({ seed: morphSeedOf(meta.id, 0), level: 'high', preset: 'default' });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
  }, 60000);

  it('InstanceSource 契约：geometry 恰 2 组（管 0 / 卡 1——D15）+ material 双件（[scape, canopy] 契约序——3b buildHemerocallisMaterials 三件套的 scape/canopy 两位）+ customDepthMaterial 通道（canopyDepth 第三件——不随卡分叉，两卡共享深度链）+ foliage 管组空 count 0 组仍在（葶系统全链路由关闭型的入口行为面——dualCard.scapeClosesAtAlt 结构性声明的组账面）', () => {
    const d = buildTracked();
    expect(d.geometry.groups, '恰 2 组').toHaveLength(2);
    expect(d.geometry.groups[0]!.materialIndex).toBe(0);
    expect(d.geometry.groups[1]!.materialIndex).toBe(1);
    expect(d.material, 'material 双件（[scape, canopy]——契约序，草本无 bark → scape）').toHaveLength(2);
    expect(d.customDepthMaterial, 'customDepthMaterial 通道（T009.5 立契——档位匹配）').toBeDefined();
    const f = buildTracked({ preset: 'foliage' });
    expect(f.geometry.groups, 'foliage 恰 2 组（管组空组仍在——D15 免组膨胀）').toHaveLength(2);
    expect(f.geometry.groups[0]!.count, 'foliage 管组 count 0（葶系统全链路由关闭——scape 件不随卡，管拓扑恒 0 与基线 tubeTopology.foliage 全 0 行同源）').toBe(0);
    expect(f.customDepthMaterial, 'canopyDepth 不随卡分叉（两卡共享深度链——SDF alpha 与表面材质共享同一 GLSL 源）').toBeDefined();
  }, 60000);

  it('preset 尾参路由：default ∥ foliage geometry 互异（presetSplitsGeometry 的行为面）+ level 透传（low 档管面 144 = 葶管 only radial 4 × 隔站 2——观花资产花面壳全量 42 人口的 Low 侧）+ slot 路由（slot-1 ≠ slot-0 涌现——profileForSeed 八槽查表）', () => {
    const d = buildTracked({ preset: 'default' });
    const f = buildTracked({ preset: 'foliage' });
    expect(d.geometry.getAttribute('position').array, '双卡 geometry 应互异（卡内容分源——葶系统全链路由关闭型第二例：default 1470 vs foliage 126 总面互异型）').not.toEqual(f.geometry.getAttribute('position').array);
    const low = buildTracked({ level: 'low' });
    expect(low.geometry.groups[0]!.count / 3, 'low 档管面 = 144（level 透传发射计划——葶管 only：radial 4 + 隔站 2；与基线 tubeTopology.default.low 同源）').toBe(144);
    const s0 = buildTracked({ seed: morphSeedOf(meta.id, 0) });
    const s1 = buildTracked({ seed: morphSeedOf(meta.id, 1) });
    s0.geometry.computeBoundingBox();
    s1.geometry.computeBoundingBox();
    expect(
      s1.geometry.boundingBox!.max.y - s1.geometry.boundingBox!.min.y,
      'slot-1（体量下沿域——涌现 ~1.01）应 ≠ slot-0（锚——涌现 1.153）：八槽查表路由生效',
    ).not.toBeCloseTo(s0.geometry.boundingBox!.max.y - s0.geometry.boundingBox!.min.y, 2);
  }, 120000);
});
