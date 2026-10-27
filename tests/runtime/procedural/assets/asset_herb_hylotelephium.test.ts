/**
 * tests/runtime/procedural/assets/asset_herb_hylotelephium.test.ts —— 八宝资产
 * 入口 meta 声明面 + build 路由烟测（T015.6 Step 3a——分件组织对称
 * asset_herb_zephyranthes / asset_herb_hosta 先例〔本任务入口测试归 3a 消费〕；
 * 族级一致性断言全部走 herbFamilyHarness〔D49 #2/#4——本件零复制〕，基线
 * JSON 成员行已回填（T015.6 实测——triSweep 616/568/280 ∥ 296/248/216 /
 * rngLedger 334 / tubeTopology 双卡恒 200 例外行 / dualCard scapeClosesAtAlt
 * false / presets 全成员资格〕。
 *
 * 覆盖（零 mock——真实 build；材质三件套消费 3b 交付的
 * buildHylotelephiumMaterials〔冻结接口 { scape; canopy; canopyDepth }〕——
 * 本件不触材质文件，仅锁入口返回契约）：
 * - meta 声明面：id/name/category/taxonomy（**family `herb` 第六消费者**
 *   ——地被/草本族第六成员·轻轨常轨第四例；景天科 Crassulaceae 项目内新科
 *   在 tags 承载〔四源一致〕）/shapeFamily 8 槽/levels 三档（D27 首版最小化
 *   [{id}]）/representations（canopy 链声明——canopy 源行归 3c 注册面接线）/
 *   triangleCount = slot-0 High default 探针实数 616（卡面 208×2 = 416 +
 *   管面 4×50 = 200——族内结构性上限谱新高）/ variants 族先例量级；
 *   **presetSplitsGeometry = true**（双卡几何互异〔总面互异型 616 vs 296〕
 *   即 D44 #3 结构级变体必声明——iris—zeph 同型第六例·**花序层关闭型
 *   例外行族首例**；散布路径恒 default 卡记档）；
 * - presets 双卡（D44）：恰 default + foliage（恰卡集断言由基线对账承证
 *   ——assertPresetsAgainstBaseline / herbFamilyHarness，成员行已回填）、
 *   default 居首、label 非空、swatch 合法 hex 且与 profile 色锚单源
 *   （HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.crownBlossom/crownFoliage——零手写
 *   十六进制；speciesRegistry crownPresets 双行同源对账归 3c）；无
 *   autumn/winter/变体卡（'Autumn Joy' 品种谱 + 近缘紫红端域外记档归族门
 *   变体线——iris f. alba 判例链第七例）；
 * - proceduralProfile 实测带（Step 3a 探针 2026-10-26：h 0.317–0.686 / w
 *   0.192–0.489——双卡合读，茎顶即包络顶；外沿取整对账）；
 * - build 路由烟测：无参缺省 = slot-0 锚点形态（与显式 seed/level/preset
 *   逐位一致）；preset 尾参路由（default ∥ foliage geometry 互异——
 *   presetSplitsGeometry 的行为面 + **foliage 管组恒在 count > 0**〔D15
 *   ——scapeClosesAtAlt 例外行的入口行为面：管面两卡恒 200 ≠ 先例空管组〕
 *   ）；level 透传（low 档管面 200 = full 站点发射〔band 地板判定制〕+ **
 *   花点壳化 32** + 茎叶柱壳 8）；slot 路由（slot-1 ≠ slot-0 涌现——
 *   profileForSeed 八槽查表）；返回 InstanceSource 契约（geometry 恰 2 组 +
 *   material 双件 [scape, canopy] 契约序 + customDepthMaterial 通道——
 *   T009.5 立契，canopyDepth 不随卡分叉）。
 * 边界：构建产物 afterEach 统一 dispose（material 一并 dispose——D17 所有权
 *      随调用移交）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import { build, meta } from '../../../../src/runtime/procedural/assets/asset_herb_hylotelephium.asset';
import { HYLOTELEPHIUM_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/hylotelephium/hylotelephiumShapeProfile';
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
  it('id/name/category/taxonomy（family herb 第六消费者——地被/草本族第六成员·轻轨常轨第四例；Crassulaceae 项目内新科在 tags）/shapeFamily 8 槽/levels 三档/representations canopy 链/variants 族先例量级', () => {
    expect(meta.id).toBe('asset_herb_hylotelephium');
    expect(meta.name).toBe('八宝');
    expect(meta.category).toBe('plant');
    expect(meta.taxonomy, 'taxonomy.family = herb（草本族第六成员——HerbShapeProfile 转正定稿后纯消费第四例：23 字段全锚点零缺口 + fanCount 零值谱位 D31.2 补记；注册面计数对账归 3c）').toEqual({ category: 'plant', family: 'herb' });
    expect(meta.shapeFamily, 'D19：8 形态槽（体量 × 叶:序层比例 × 丛簇密度三差异轴——茎生体谱系）').toEqual({ size: 8 });
    expect(meta.levels, 'LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量）').toEqual([{ id: 'high' }, { id: 'mid' }, { id: 'low' }]);
    expect(meta.representations, 'Runtime 表示能力（canopy 链 High → Mid → Canopy → Culled——草本第六例入链；M3/M8 边界 3c 实测定档；canopy 源行 3c 注册面接线）').toEqual(['high', 'mid', 'canopy']);
    expect(meta.variants, 'variants 族先例量级（D13 无新增依赖——iris—zephyranthes 同值）').toEqual({ scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 });
    expect(meta.tags, 'tags 应含景天科 Crassulaceae 新科标签（四源一致——项目内新科；八宝属 vs 景天属分置四源闭合）').toContain('Crassulaceae');
    expect(meta.tags, 'tags 应含 herb 族标签').toContain('herb');
    expect(meta.tags, 'tags 应含茎生体构型标签（族内首例——体量主体 = 茎 + 茎生叶）').toContain('茎生体');
  });

  it('triangleCount = slot-0 High default 探针实数 616（卡面 208×2 = 416 + 管面 4×50 = 200——卡面 = 茎生叶 48 + 花点 160；多档起声明面取细模档；High ⊂ ≤ 2000 草本带内记档——**族内结构性上限谱新高** 218〔zeph〕< 462〔hosta〕< 616）+ presetSplitsGeometry = true（双卡几何互异〔总面互异型 616 vs 296〕即 D44 #3 结构级变体必声明——iris—zeph 同型第六例·花序层关闭型例外行族首例）', () => {
    expect(meta.triangleCount, 'triangleCount = 细档实数（Step 3a 探针 2026-10-26；基线 triSweep.members.hylotelephium.metaTriangleCount 同值对账）').toBe(616);
    expect(meta.presetSplitsGeometry, 'presetSplitsGeometry = true（D44 #3 共享键含卡段——ProceduralSourceCache 读本字段）').toBe(true);
  });

  it('presets 双卡（D44）：恰 default + foliage（恰卡集断言由基线对账承证——assertPresetsAgainstBaseline / herbFamilyHarness，成员行已回填）、default 居首、label 非空、swatch 合法 hex 且与 profile 色锚单源（零手写十六进制）；无 autumn/winter/变体卡（品种谱 + 近缘紫红端域外记档归族门变体线——iris f. alba 判例链第七例）', () => {
    assertPresetsAgainstBaseline('hylotelephium', meta.presets.map((p) => p.id));
    const defaultSwatch = `#${HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.crownBlossom.toString(16).padStart(6, '0')}`;
    const foliageSwatch = `#${HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.crownFoliage.toString(16).padStart(6, '0')}`;
    for (const preset of meta.presets) {
      expect(typeof preset.label === 'string' && preset.label !== '', `${preset.id} label 非空`).toBe(true);
      expect(preset.swatch, `${preset.id} swatch 合法 hex`).toMatch(HEX_COLOR);
    }
    expect(meta.presets[0]!.swatch, 'default swatch = ANCHORS.crownBlossom 单源（盛花冷粉序冠远距混相 #a3b6ab——冷粉序冠 × 灰绿茎叶体；**冷粉冠色键 herb 观花第五例 + 粉谱位 herb 首例**——speciesRegistry crownPresets default 行同源，3c 双行接线承证）').toBe(defaultSwatch);
    expect(meta.presets[1]!.swatch, 'foliage swatch = ANCHORS.crownFoliage 单源（纯茎叶蓝绿密叶茎生丛 #8eb79e——族内灰绿蜡被端；**落叶宿根——foliage 卡非全年有效**；speciesRegistry crownPresets foliage 行同源）').toBe(foliageSwatch);
  });

  it('proceduralProfile 实测带（Step 3a 探针 2026-10-26：h 0.317–0.686 / w 0.192–0.489——双卡合读〔茎顶即包络顶：茎高 0.92-1.00×h + 序冠微凸——茎高即整株高〕；config 域全槽 ⊆ 志书茎带 [0.30, 0.70]m 双源主锚；锚点槽 0.372 涌现 ⊂ 主窗；**探针回调记档**：w 低沿经茎基 rank 梯度 + 叶俯仰带下移双物理轴回调后全槽 ⊂ 族带）', () => {
    const p = meta.proceduralProfile!;
    expect(p, 'proceduralProfile 应声明（实测带）').toBeDefined();
    expect(p.heightRange, 'heightRange 应声明').toBeDefined();
    expect(p.widthRange, 'widthRange 应声明').toBeDefined();
    const h = p.heightRange!;
    const w = p.widthRange!;
    expect(h.min, 'heightRange.min = 实测下沿外沿取整（0.3166 → 0.31 向下）').toBeLessThanOrEqual(0.3166 + 1e-9);
    expect(h.min).toBeGreaterThanOrEqual(0.3);
    expect(h.max, 'heightRange.max = 实测上沿外沿取整（0.6857 → 0.69 向上）').toBeGreaterThanOrEqual(0.6857 - 1e-9);
    expect(h.max, 'heightRange.max 应覆盖全部 8 槽涌现（全典型带上段）').toBeLessThanOrEqual(0.7);
    expect(w.min, 'widthRange.min = 实测下沿外沿取整（0.1916 → 0.19 向下）').toBeLessThanOrEqual(0.1916 + 1e-9);
    expect(w.min).toBeGreaterThanOrEqual(0.18);
    expect(w.max, 'widthRange.max = 实测上沿外沿取整（0.4886 → 0.49 向上）').toBeGreaterThanOrEqual(0.4886 - 1e-9);
    expect(w.max).toBeLessThanOrEqual(0.5);
  });
});

describe('build 路由烟测（InstanceSource 契约——T009.5 customDepthMaterial 通道；材质三件套 { scape; canopy; canopyDepth } 的入口消费行为面）', () => {
  it('无参缺省 = slot-0 锚点形态：与显式 seed/level/preset 逐位一致（无参路径 = 缓存路径 = 同一棵锚点株）', () => {
    const a = buildTracked();
    const b = buildTracked({ seed: morphSeedOf(meta.id, 0), level: 'high', preset: 'default' });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
  }, 60000);

  it('InstanceSource 契约：geometry 恰 2 组（管 0 / 卡 1——D15）+ material 双件（[scape, canopy] 契约序——3b buildHylotelephiumMaterials 三件套的 scape/canopy 两位）+ customDepthMaterial 通道（canopyDepth 第三件——不随卡分叉，两卡共享深度链）+ **foliage 管组恒在 count > 0**（scapeClosesAtAlt 例外行的入口行为面——管面两卡恒 200 ≠ 先例空管组；dualCard.scapeClosesAtAlt=false 基线行同源）', () => {
    const d = buildTracked();
    expect(d.geometry.groups, '恰 2 组').toHaveLength(2);
    expect(d.geometry.groups[0]!.materialIndex).toBe(0);
    expect(d.geometry.groups[1]!.materialIndex).toBe(1);
    expect(d.material, 'material 双件（[scape, canopy]——契约序，草本无 bark → scape）').toHaveLength(2);
    expect(d.customDepthMaterial, 'customDepthMaterial 通道（T009.5 立契——档位匹配）').toBeDefined();
    const f = buildTracked({ preset: 'foliage' });
    expect(f.geometry.groups, 'foliage 恰 2 组').toHaveLength(2);
    expect(f.geometry.groups[0]!.count, 'foliage 管组 count > 0（花序层关闭 ≠ 茎管关闭——茎管 = 骨架例外行：管面 200 与基线 tubeTopology.foliage 同值行同源）').toBe(200 * 3);
    expect(f.customDepthMaterial, 'canopyDepth 不随卡分叉（两卡共享深度链——SDF alpha 与表面材质共享同一 GLSL 源）').toBeDefined();
  }, 60000);

  it('preset 尾参路由：default ∥ foliage geometry 互异（presetSplitsGeometry 的行为面）+ level 透传（low 档管面 200 = full 站点发射〔band 地板判定制——茎管骨架省面不成立〕+ **花点壳化 32** + 茎叶柱壳 8〔default〕；foliage low 恒零花点壳）+ slot 路由（slot-1 ≠ slot-0 涌现——profileForSeed 八槽查表）', () => {
    const d = buildTracked({ preset: 'default' });
    const f = buildTracked({ preset: 'foliage' });
    expect(d.geometry.getAttribute('position').array, '双卡 geometry 应互异（卡内容分源——花序层关闭型例外行族首例：default 616 vs foliage 296 总面互异型）').not.toEqual(f.geometry.getAttribute('position').array);
    const low = buildTracked({ level: 'low' });
    expect(low.geometry.groups[0]!.count / 3, 'low 档管面 = 200（level 透传发射计划——full 站点：4 茎 × radial 5 × segs 5；与基线 tubeTopology.default.low 同源）').toBe(200);
    expect(low.geometry.groups[1]!.count / 3, 'low 档卡组 = 茎叶柱壳 8×2 + 花点壳化 32×2 = 80（花点壳化 = 真实花点位姿子集 k%5<1——冷粉序冠远读承载）').toBe(80);
    const lowFoliage = buildTracked({ level: 'low', preset: 'foliage' });
    expect(lowFoliage.geometry.groups[1]!.count / 3, 'low foliage 卡组 = 茎叶柱壳 only 16（花序层关闭跨档——恒零花点壳）').toBe(16);
    const s0 = buildTracked({ seed: morphSeedOf(meta.id, 0) });
    const s1 = buildTracked({ seed: morphSeedOf(meta.id, 1) });
    s0.geometry.computeBoundingBox();
    s1.geometry.computeBoundingBox();
    expect(
      Math.abs(s1.geometry.boundingBox!.max.y - s0.geometry.boundingBox!.max.y) > 0.005,
      'slot-1（小体量端域 [0.30, 0.40]——涌现 ~0.33）应 ≠ slot-0（锚——涌现 0.372）：八槽查表路由生效（绝对差 > 5mm 防浮点噪声）',
    ).toBe(true);
  }, 120000);
});
