/**
 * tests/runtime/procedural/assets/asset_herb_ophiopogon.test.ts —— 麦冬资产
 * 入口 meta 声明面 + build 路由烟测（T015.3 Step 3a——分件组织对称
 * asset_herb_hemerocallis 先例〔本任务入口测试归 3a 消费〕；族级一致性断言
 * 全部走 herbFamilyHarness〔D49 #2/#4——本件零复制〕，基线 JSON 成员行已
 * 回填（T015.3 实测——triSweep 400/300/152 ∥ 160/80/32 / rngLedger 581 /
 * tubeTopology 120 恒三档 / dualCard / presets 全成员资格）。
 *
 * 覆盖（零 mock——真实 build；材质三件套消费 3b 交付的
 * buildOphiopogonMaterials〔冻结接口 { scape; canopy; canopyDepth }〕——
 * 本件不触材质文件，仅锁入口返回契约）：
 * - meta 声明面：id/name/category/taxonomy（**family `herb` 第三消费者**
 *   ——地被/草本族第三成员·轻轨首例消费者；天门冬科 Asparagaceae 新科在
 *   tags 承载〔APG 口径——FRPS/FOC 百合科 Liliaceae 口径分置记档〕）/
 *   shapeFamily 8 槽 / levels 三档（D27 首版最小化 [{id}]）/
 *   representations（canopy 链声明——canopy 源行归 3c 注册面接线）/
 *   triangleCount = slot-0 High default 探针实数 400（卡面 140×2 = 280 +
 *   管面 5×24 = 120）/ variants 族先例量级；
 *   **presetSplitsGeometry = true**（双卡几何互异〔总面互异型 400 vs 160〕
 *   即 D44 #3 结构级变体必声明——iris 502/70 ∥ hem 1470/126 同型第三例；
 *   散布路径恒 default 卡记档）；
 * - presets 双卡（D44）：恰 default + foliage（恰卡集断言由基线对账承证
 *   ——assertPresetsAgainstBaseline / herbFamilyHarness，成员行已回填）、
 *   default 居首、label 非空、swatch 合法 hex 且与 profile 色锚单源
 *   （OPHIOPOGON_PRESET_COLOR_ANCHORS.crownBlossom/crownFoliage——零手写
 *   十六进制；speciesRegistry crownPresets 双行同源对账归 3c）；无
 *   autumn/winter/clipped/变体卡；
 * - proceduralProfile 实测带（Step 3a 探针 2026-10-24：h 0.203–0.320 / w
 *   0.119–0.340——双卡合读，低出型叶丛主导包络；外沿取整对账）；
 * - build 路由烟测：无参缺省 = slot-0 锚点形态（与显式 seed/level/preset
 *   逐位一致）；preset 尾参路由（default ∥ foliage geometry 互异——
 *   presetSplitsGeometry 的行为面 + **foliage 管组空 count 0 组仍在**〔D15〕
 *   ——葶系统全链路由关闭型的入口行为面）；level 透传（low 档管面 120 =
 *   全站点发射〔vs iris/hem Low 隔站抽稀的麦冬差分〕+ **果面壳不烘焙**
 *   〔亚像素判定制〕）；slot 路由（slot-1 ≠ slot-0 涌现——profileForSeed
 *   八槽查表）；返回 InstanceSource 契约（geometry 恰 2 组 + material
 *   双件 [scape, canopy] 契约序 + customDepthMaterial 通道——T009.5 立契，
 *   canopyDepth 不随卡分叉）。
 * 边界：构建产物 afterEach 统一 dispose（material 一并 dispose——D17 所有权
 *      随调用移交）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import { build, meta } from '../../../../src/runtime/procedural/assets/asset_herb_ophiopogon.asset';
import { OPHIOPOGON_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/ophiopogon/ophiopogonShapeProfile';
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

describe('meta 声明面（D19/D27/D44——入口收口锁）', () => {
  it('id/name/category/taxonomy（family herb 第三消费者——地被/草本族第三成员·轻轨首例消费者；Asparagaceae 新科在 tags）/shapeFamily 8 槽/levels 三档/representations canopy 链/variants 族先例量级', () => {
    expect(meta.id).toBe('asset_herb_ophiopogon');
    expect(meta.name).toBe('麦冬');
    expect(meta.category).toBe('plant');
    expect(meta.taxonomy, 'taxonomy.family = herb（草本族第三成员——HerbShapeProfile 转正定稿后纯消费第一例：23 字段全锚点零缺口；注册面计数对账归 3c）').toEqual({ category: 'plant', family: 'herb' });
    expect(meta.shapeFamily, 'D19：8 形态槽（体量 × 叶:果层比例 × 疏密三差异轴——低出型密丛最小端谱系）').toEqual({ size: 8 });
    expect(meta.levels, 'LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量）').toEqual([{ id: 'high' }, { id: 'mid' }, { id: 'low' }]);
    expect(meta.representations, 'Runtime 表示能力（canopy 链 High → Mid → Canopy → Culled——草本第三例入链；canopy 源行 3c 注册面接线）').toEqual(['high', 'mid', 'canopy']);
    expect(meta.variants, 'variants 族先例量级（D13 无新增依赖——iris/hemerocallis 同值）').toEqual({ scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 });
    expect(meta.tags, 'tags 应含天门冬科 Asparagaceae 新科标签（APG 口径——FRPS/FOC 百合科 Liliaceae 口径分置记档消费无影响）').toContain('Asparagaceae');
    expect(meta.tags, 'tags 应含 herb 族标签').toContain('herb');
  });

  it('triangleCount = slot-0 High default 探针实数 400（卡面 140×2 = 280 + 管面 5×24 = 120——卡面 = fan 80 + 苞片 20 + 果 40；多档起声明面取细模档；High ⊂ ≤ 2000 草本带内记档——细卡构型）+ presetSplitsGeometry = true（双卡几何互异〔总面互异型 400 vs 160〕即 D44 #3 结构级变体必声明——iris/hemerocallis 同型第三例·葶系统全链路由关闭型第三例）', () => {
    expect(meta.triangleCount, 'triangleCount = 细档实数（Step 3a 探针 2026-10-24；基线 triSweep.members.ophiopogon.metaTriangleCount 同值对账）').toBe(400);
    expect(meta.presetSplitsGeometry, 'presetSplitsGeometry = true（D44 #3 共享键含卡段——ProceduralSourceCache 读本字段）').toBe(true);
  });

  it('presets 双卡（D44）：恰 default + foliage（恰卡集断言由基线对账承证——assertPresetsAgainstBaseline / herbFamilyHarness，成员行已回填）、default 居首、label 非空、swatch 合法 hex 且与 profile 色锚单源（零手写十六进制）；无 autumn/winter/clipped/变体卡（\'Nana\' 矮型/彩叶品种/山麦冬属域外记档归族门变体线——iris f. alba 判例链第四例）', () => {
    assertPresetsAgainstBaseline('ophiopogon', meta.presets.map((p) => p.id));
    const defaultSwatch = `#${OPHIOPOGON_PRESET_COLOR_ANCHORS.crownBlossom.toString(16).padStart(6, '0')}`;
    const foliageSwatch = `#${OPHIOPOGON_PRESET_COLOR_ANCHORS.crownFoliage.toString(16).padStart(6, '0')}`;
    for (const preset of meta.presets) {
      expect(typeof preset.label === 'string' && preset.label !== '', `${preset.id} label 非空`).toBe(true);
      expect(preset.swatch, `${preset.id} swatch 合法 hex`).toMatch(HEX_COLOR);
    }
    expect(meta.presets[0]!.swatch, 'default swatch = ANCHORS.crownBlossom 单源（盛果钴蓝密丛远距混相 #2e5342——蓝果点 × 深绿密丛；**蓝键登账承载行**〔herb 族真钴蓝冠色行首例——speciesRegistry crownPresets default 行同源，3c 双行接线承证〕）').toBe(defaultSwatch);
    expect(meta.presets[1]!.swatch, 'foliage swatch = ANCHORS.crownFoliage 单源（纯叶深绿毯 #428046——族内冠色绿最暗端〔深绿荫生远读〕；speciesRegistry crownPresets foliage 行同源）').toBe(foliageSwatch);
  });

  it('proceduralProfile 实测带（Step 3a 探针 2026-10-24：h 0.203–0.320 / w 0.119–0.340——双卡合读〔低出型：整株包络顶恒为叶丛顶——近直立微弯叶顶 ≈ 1.12-1.22×株高涌现〕；config 域全槽 ⊆ 园艺带 [0.15, 0.30]m——NC State Dimensions 0.5-1 ft 单源·族内最小端成员）', () => {
    const p = meta.proceduralProfile!;
    expect(p, 'proceduralProfile 应声明（实测带）').toBeDefined();
    expect(p.heightRange, 'heightRange 应声明').toBeDefined();
    expect(p.widthRange, 'widthRange 应声明').toBeDefined();
    const h = p.heightRange!;
    const w = p.widthRange!;
    expect(h.min, 'heightRange.min = 实测下沿外沿取整（0.2027 → 0.20）').toBeLessThanOrEqual(0.2027 + 1e-9);
    expect(h.min).toBeGreaterThanOrEqual(0.19);
    expect(h.max, 'heightRange.max = 实测上沿外沿取整（0.3195 → 0.32）').toBeGreaterThanOrEqual(0.3195 - 1e-9);
    expect(h.max, 'heightRange.max 应覆盖全部 8 槽涌现（slot-2 上端）').toBeLessThanOrEqual(0.33);
    expect(w.min, 'widthRange.min = 实测下沿外沿取整（0.1187 → 0.11 向下）').toBeLessThanOrEqual(0.1187 + 1e-9);
    expect(w.min).toBeGreaterThanOrEqual(0.1);
    expect(w.max, 'widthRange.max = 实测上沿外沿取整（0.3397 → 0.34 向上）').toBeGreaterThanOrEqual(0.3397 - 1e-9);
    expect(w.max).toBeLessThanOrEqual(0.35);
  });
});

describe('build 路由烟测（InstanceSource 契约——T009.5 customDepthMaterial 通道；材质三件套 { scape; canopy; canopyDepth } 的入口消费行为面）', () => {
  it('无参缺省 = slot-0 锚点形态：与显式 seed/level/preset 逐位一致（无参路径 = 缓存路径 = 同一棵锚点株）', () => {
    const a = buildTracked();
    const b = buildTracked({ seed: morphSeedOf(meta.id, 0), level: 'high', preset: 'default' });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
  }, 60000);

  it('InstanceSource 契约：geometry 恰 2 组（管 0 / 卡 1——D15）+ material 双件（[scape, canopy] 契约序——3b buildOphiopogonMaterials 三件套的 scape/canopy 两位）+ customDepthMaterial 通道（canopyDepth 第三件——不随卡分叉，两卡共享深度链）+ foliage 管组空 count 0 组仍在（葶系统全链路由关闭型的入口行为面——dualCard.scapeClosesAtAlt 结构性声明的组账面）', () => {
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

  it('preset 尾参路由：default ∥ foliage geometry 互异（presetSplitsGeometry 的行为面）+ level 透传（low 档管面 120 = 全站点发射〔vs iris/hem 隔站抽稀的麦冬差分〕+ Low 果面壳不烘焙〔亚像素判定制——观果远读身份归 3c crownBlossom 冠色行〕）+ slot 路由（slot-1 ≠ slot-0 涌现——profileForSeed 八槽查表）', () => {
    const d = buildTracked({ preset: 'default' });
    const f = buildTracked({ preset: 'foliage' });
    expect(d.geometry.getAttribute('position').array, '双卡 geometry 应互异（卡内容分源——葶系统全链路由关闭型第三例：default 400 vs foliage 160 总面互异型）').not.toEqual(f.geometry.getAttribute('position').array);
    const low = buildTracked({ level: 'low' });
    expect(low.geometry.groups[0]!.count / 3, 'low 档管面 = 120（level 透传发射计划——全站点：5 管 × radial 4 × segs 3；与基线 tubeTopology.default.low 同源）').toBe(120);
    const s0 = buildTracked({ seed: morphSeedOf(meta.id, 0) });
    const s1 = buildTracked({ seed: morphSeedOf(meta.id, 1) });
    s0.geometry.computeBoundingBox();
    s1.geometry.computeBoundingBox();
    expect(
      Math.abs(s1.geometry.boundingBox!.max.y - s0.geometry.boundingBox!.max.y) > 0.005,
      'slot-1（小体量端域 [0.15, 0.20]——涌现 ~0.23）应 ≠ slot-0（锚——涌现 0.277）：八槽查表路由生效（绝对差 > 5mm 防浮点噪声）',
    ).toBe(true);
  }, 120000);
});
