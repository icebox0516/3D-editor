/**
 * tests/runtime/procedural/assets/asset_shrub_syringa.test.ts —— 紫丁香资产
 * 入口 meta 声明面 + build 路由烟测（T014.11 Step 3a 入口 meta 分件——族先例
 * 「资产入口契约归收尾 Step 对账」的 3a 侧前置锁：几何/入口契约面在 3a 交付
 * 时即锁 meta 声明值与 build 路由行为，收尾 Step（3c/主会话）做注册面整表
 * 对账〔speciesRegistry 行 + assetColorPresets 整表锁——registry 行归 3c，
 * 本件不触共享注册表〕）。
 *
 * 覆盖（零 mock——真实 build；材质三件套消费 3b 交付的
 * buildSyringiaMaterials〔冻结接口——入口 import 按派遣简报冻结名〕）：
 * - meta 声明面：id/name/category/taxonomy（**shrub family 第十一消费者**）/
 *   shapeFamily 8 槽 / levels 三档（D27 首版最小化 [{id}]）/ representations
 *   （canopy 链声明——canopy 源行归 3c 注册面）/ presetSplitsGeometry: true
 *   （D19.2/D44 双卡分源几何激活位——仅此一处）/ triangleCount = slot-0
 *   High default 探针实数 8862 / variants 族先例量级；
 * - presets 双卡（D44）：恰 default + foliage、default 居首、label 非空、
 *   swatch 合法 hex 且与 profile 色锚单源（SYRINGA_PRESET_COLOR_ANCHORS.
 *   crownBlossom/crownLeaf——零手写十六进制）；无 autumn/clipped/变体卡；
 * - proceduralProfile 实测带（Step 3a 探针 2026-10-18：h 2.048–3.408 /
 *   w 2.205–3.952——外沿取整对账 ⊆ 工程主窗 [2.0, 4.0]）；
 * - build 路由烟测：无参缺省 = slot-0 锚点形态（与显式 seed/level/preset
 *   逐位一致）；preset 尾参路由（default ∥ foliage geometry 互异——
 *   presetSplitsGeometry 的行为面）；level 透传（low 档皮面 492）；slot
 *   路由（slot-5 ≠ slot-0 涌现——profileForSeed 八槽查表）；返回
 *   InstanceSource 契约（geometry 恰 2 组 + material 双件 +
 *   customDepthMaterial 通道——T009.5 立契，canopyDepth 不随卡分叉）。
 * 边界：构建产物 afterEach 统一 dispose（material 一并 dispose——D17 所有权
 *      随调用移交）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import { build, meta } from '../../../../src/runtime/procedural/assets/asset_shrub_syringa.asset';
import { SYRINGA_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/syringa/syringaShapeProfile';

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
  it('id/name/category/taxonomy（shrub family 第十一消费者）/shapeFamily 8 槽/levels 三档/representations canopy 链/variants 族先例量级', () => {
    expect(meta.id).toBe('asset_shrub_syringa');
    expect(meta.name).toBe('紫丁香');
    expect(meta.category).toBe('plant');
    expect(meta.taxonomy, 'taxonomy.family = shrub（灌木族第十一成员——注册面计数对账归 3c）').toEqual({ category: 'plant', family: 'shrub' });
    expect(meta.shapeFamily, 'D19：8 形态槽（体量 × 冠形 × 密度 × 偏丛四差异轴）').toEqual({ size: 8 });
    expect(meta.levels, 'LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量）').toEqual([{ id: 'high' }, { id: 'mid' }, { id: 'low' }]);
    expect(meta.representations, 'Runtime 表示能力（canopy 链 High → Mid → Canopy → Culled——canopy 源行归 3c 注册面）').toEqual(['high', 'mid', 'canopy']);
    expect(meta.variants, 'variants 族先例量级（D13 无新增依赖）').toEqual({ scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 });
  });

  it('presetSplitsGeometry: true（D19.2/D44 双卡分源几何激活位——仅此一处）+ triangleCount = slot-0 High default 探针实数 8862（皮 3252 + 对列叶 2780×2 + 序卡 25×2——双卡同值置换守恒）', () => {
    expect(meta.presetSplitsGeometry, '双卡分源几何激活位（default ∥ foliage geometry 不同——Low 侧亦互异）').toBe(true);
    expect(meta.triangleCount, 'triangleCount = 细档实数（多档起声明面取细模档；Step 3a 探针 2026-10-18）').toBe(8862);
  });

  it('presets 双卡（D44）：恰 default + foliage、default 居首、label 非空、swatch 合法 hex 且与 profile 色锚单源（零手写十六进制）；无 autumn/clipped/变体卡', () => {
    expect(meta.presets.map((p) => p.id), '卡集应恰 [default, foliage]（卡序惯例第七例——无 autumn〔裁定 8〕/clipped/变体卡〔裁定 5〕）').toEqual(['default', 'foliage']);
    const expectSwatch = `#${SYRINGA_PRESET_COLOR_ANCHORS.crownBlossom.toString(16).padStart(6, '0')}`;
    const foliageSwatch = `#${SYRINGA_PRESET_COLOR_ANCHORS.crownLeaf.toString(16).padStart(6, '0')}`;
    for (const preset of meta.presets) {
      expect(typeof preset.label === 'string' && preset.label !== '', `${preset.id} label 非空`).toBe(true);
      expect(preset.swatch, `${preset.id} swatch 合法 hex`).toMatch(HEX_COLOR);
    }
    expect(meta.presets[0]!.swatch, 'default swatch = ANCHORS.crownBlossom 单源（族内首蓝紫主导冠色行 #6d7a7f）').toBe(expectSwatch);
    expect(meta.presets[1]!.swatch, 'foliage swatch = ANCHORS.crownLeaf 单源（#3c765f）').toBe(foliageSwatch);
  });

  it('proceduralProfile 实测带（Step 3a 探针 2026-10-18：h 2.048–3.408 / w 2.205–3.952——外沿取整对账 ⊆ 工程主窗 [2.0, 4.0]）', () => {
    const p = meta.proceduralProfile!;
    expect(p, 'proceduralProfile 应声明（实测带）').toBeDefined();
    expect(p.heightRange, 'heightRange 应声明').toBeDefined();
    expect(p.widthRange, 'widthRange 应声明').toBeDefined();
    const h = p.heightRange!;
    const w = p.widthRange!;
    expect(h.min, 'heightRange.min = 实测下沿外沿取整').toBeLessThanOrEqual(2.048 + 1e-9);
    expect(h.min).toBeGreaterThanOrEqual(2.0);
    expect(h.max, 'heightRange.max = 实测上沿外沿取整（3.408 → 3.41）').toBeGreaterThanOrEqual(3.408 - 1e-9);
    expect(h.max).toBeLessThanOrEqual(4.0);
    expect(w.min).toBeLessThanOrEqual(2.205 + 1e-9);
    expect(w.max).toBeGreaterThanOrEqual(3.952 - 1e-9);
  });
});

describe('build 路由烟测（InstanceSource 契约——T009.5 customDepthMaterial 通道）', () => {
  it('无参缺省 = slot-0 锚点形态：与显式 seed/level/preset 逐位一致（无参路径 = 缓存路径 = 同一棵锚点株）', () => {
    const a = buildTracked();
    const b = buildTracked({ seed: morphSeedOf(meta.id, 0), level: 'high', preset: 'default' });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
  }, 60000);

  it('InstanceSource 契约：geometry 恰 2 组（皮 0 / 卡 1——D15）+ material 双件 + customDepthMaterial 通道（canopyDepth 不随卡分叉——两卡共享深度链）', () => {
    const d = buildTracked();
    expect(d.geometry.groups, '恰 2 组').toHaveLength(2);
    expect(d.geometry.groups[0]!.materialIndex).toBe(0);
    expect(d.geometry.groups[1]!.materialIndex).toBe(1);
    expect(d.material, 'material 双件（[bark, canopy]——契约序）').toHaveLength(2);
    expect(d.customDepthMaterial, 'customDepthMaterial 通道（T009.5 立契——档位匹配）').toBeDefined();
    const f = buildTracked({ preset: 'foliage' });
    expect(f.customDepthMaterial, 'canopyDepth 不随卡分叉（两卡共享深度链）').toBeDefined();
  }, 60000);

  it('preset 尾参路由：default ∥ foliage geometry 互异（presetSplitsGeometry 的行为面）+ level 透传（low 档皮面 492）+ slot 路由（slot-5 ≠ slot-0 涌现——profileForSeed 八槽查表）', () => {
    const d = buildTracked({ preset: 'default' });
    const f = buildTracked({ preset: 'foliage' });
    expect(d.geometry.getAttribute('position').array, '双卡 geometry 应互异（卡内容分源）').not.toEqual(f.geometry.getAttribute('position').array);
    const low = buildTracked({ level: 'low' });
    expect(low.geometry.groups[0]!.count / 3, 'low 档皮面 = 492（level 透传发射计划）').toBe(492);
    const s0 = buildTracked({ seed: morphSeedOf(meta.id, 0) });
    const s5 = buildTracked({ seed: morphSeedOf(meta.id, 5) });
    s0.geometry.computeBoundingBox();
    s5.geometry.computeBoundingBox();
    expect(
      s5.geometry.boundingBox!.max.y - s5.geometry.boundingBox!.min.y,
      'slot-5（大体量端 ≈3.3m）涌现应 ≠ slot-0（≈2.8m）——八槽查表路由生效',
    ).not.toBeCloseTo(s0.geometry.boundingBox!.max.y - s0.geometry.boundingBox!.min.y, 1);
  }, 120000);
});
