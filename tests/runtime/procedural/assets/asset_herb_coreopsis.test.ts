/**
 * tests/runtime/procedural/assets/asset_herb_coreopsis.test.ts —— 金鸡菊资产
 * 入口 meta 声明面 + build 路由烟测（T015.8 Step 3a——分件组织对称
 * asset_herb_miscanthus / asset_herb_hosta 先例〔本任务入口测试归 3a 消费〕；
 * 族级一致性断言全部走 herbFamilyHarness〔D49 #2/#4——本件零复制〕，基线
 * JSON 成员行已回填（T015.8 实测——triSweep 440/430/200 ∥ 60/50/20 /
 * rngLedger 397 / tubeTopology 320→320→160 ∥ 0 / dualCard scapeClosesAtAlt
 * true 标准型连续第二例 / presets 全成员资格〕。
 *
 * 覆盖（零 mock——真实 build；材质三件套消费 3b 交付的
 * buildCoreopsisMaterials〔冻结接口 { scape; canopy; canopyDepth }〕——
 * 本件不触材质文件，仅锁入口返回契约）：
 * - meta 声明面：id/name/category/taxonomy（**family `herb` 第八消费者**
 *   ——地被/草本族第八成员·轻轨常轨第六例；菊科 Asteraceae（= Compositae
 *   异名同科）项目内新科第八位在 tags 承载）/shapeFamily 8 槽/levels 三档
 *   （D27 首版最小化 [{id}]）/representations（canopy 链声明——canopy 源
 *   行归 3c 注册面接线）/triangleCount = slot-0 High default 探针实数 440
 *   （fan 30×2 60 + 茎生叶 20×2 40 + 花卡 10×2 20 + 葶管 10×32 320——
 *   Step 1 预估 360-440 带内上段逐位对齐）/variants 族先例量级；
 *   **presetSplitsGeometry = true**（双卡几何互异〔总面互异型 440 vs 60〕
 *   即 D44 #3 结构级变体必声明——iris—misc 同型第八例·**scapeClosesAtAlt
 *   true 标准型连续第二例**〔misc 回标后〕；散布路径恒 default 卡记档）；
 * - presets 双卡（D44）：恰 default + foliage（恰卡集断言由基线对账承证
 *   ——assertPresetsAgainstBaseline / herbFamilyHarness，成员行已回填）、
 *   default 居首、label 非空、swatch 合法 hex 且与 profile 色锚单源
 *   （COREOPSIS_PRESET_COLOR_ANCHORS.crownBlossom/crownFoliage——零手写
 *   十六进制；speciesRegistry crownPresets 双行同源对账归 3c）；无
 *   autumn/winter/变体卡（'Sunburst'/'Sunfire'/'Moonbeam' 品种谱域外记档
 *   归族门变体线——iris f. alba 判例链第九例）；
 * - proceduralProfile 实测带（Step 3a 探针 2026-10-28：h 0.169-0.636 /
 *   w 0.215-0.598——**双卡合读的双分置带**：default 0.435-0.636 葶顶即株顶
 *   整株 ∥ foliage 0.169-0.287 纯叶丛层〔细葶多头高出株型〕；外沿取整
 *   对账）；
 * - build 路由烟测：无参缺省 = slot-0 锚点形态（与显式 seed/level/preset
 *   逐位一致）；preset 尾参路由（default ∥ foliage geometry 互异——
 *   presetSplitsGeometry 的行为面 + **foliage 管组空 count 0**〔D15——
 *   标准型的入口行为面〕）；level 透传（low 档管面 160 = band 上界地板
 *   驱动降档 + **金黄花面壳全量 20** + fan 壳 20）；slot 路由（slot-1 ≠
 *   slot-0 涌现——profileForSeed 八槽查表）；返回 InstanceSource 契约
 *   （geometry 恰 2 组 + material 双件 [scape, canopy] 契约序 +
 *   customDepthMaterial 通道——T009.5 立契，canopyDepth 不随卡分叉）。
 * 边界：构建产物 afterEach 统一 dispose（material 一并 dispose——D17 所有权
 *      随调用移交）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import { build, meta } from '../../../../src/runtime/procedural/assets/asset_herb_coreopsis.asset';
import { COREOPSIS_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/coreopsis/coreopsisShapeProfile';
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
  it('id/name/category/taxonomy（family herb 第八消费者——地被/草本族第八成员·轻轨常轨第六例；Asteraceae = Compositae 异名同科项目新科第八位在 tags）/shapeFamily 8 槽/levels 三档/representations canopy 链/variants 族先例量级', () => {
    expect(meta.id).toBe('asset_herb_coreopsis');
    expect(meta.name).toBe('金鸡菊');
    expect(meta.category).toBe('plant');
    expect(meta.taxonomy, 'taxonomy.family = herb（草本族第八成员——HerbShapeProfile 转正定稿后纯消费第六例：23 字段零结构改动；注册面计数对账归 3c）').toEqual({ category: 'plant', family: 'herb' });
    expect(meta.shapeFamily, 'D19：8 形态槽（体量 × 叶:花层比例 × 丛簇密度三差异轴——细葶多头高出谱系）').toEqual({ size: 8 });
    expect(meta.levels, 'LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量）').toEqual([{ id: 'high' }, { id: 'mid' }, { id: 'low' }]);
    expect(meta.representations, 'Runtime 表示能力（canopy 链 High → Mid → Canopy → Culled——草本第八例入链；M3 机位档第六消费成员 4-4.5m 判定 3c 实测定档；canopy 源行 3c 注册面接线〔双层簇表 fan 5 + 金黄花冠 10〕）').toEqual(['high', 'mid', 'canopy']);
    expect(meta.variants, 'variants 族先例量级（D13 无新增依赖——iris—misc 同值）').toEqual({ scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 });
    expect(meta.tags, 'tags 应含菊科 Asteraceae 新科标签（= Compositae 异名同科——项目新科第八位）').toContain('Asteraceae');
    expect(meta.tags, 'tags 应含 Compositae 异名同科标签').toContain('Compositae');
    expect(meta.tags, 'tags 应含 herb 族标签').toContain('herb');
    expect(meta.tags, 'tags 应含头状花序标签（族内首例形态语言——头状双域卡）').toContain('头状花序');
    expect(meta.tags, 'tags 应含细葶多头标签（高出株型谱位）').toContain('细葶多头');
  });

  it('triangleCount = slot-0 High default 探针实数 440（fan 30×2 60 + 茎生叶 20×2 40 + 花卡 10×2 20 + 葶管 10×32 320——Step 1 预估 360-440 带内上段逐位对齐；多档起声明面取细模档；基线 triSweep.members.coreopsis.metaTriangleCount 同值对账）+ presetSplitsGeometry = true（双卡几何互异〔总面互异型 440 vs 60〕即 D44 #3 结构级变体必声明——iris—misc 同型第八例·scapeClosesAtAlt true 标准型连续第二例）', () => {
    expect(meta.triangleCount, 'triangleCount = 细档实数（Step 3a 探针 2026-10-28）').toBe(440);
    expect(meta.presetSplitsGeometry, 'presetSplitsGeometry = true（D44 #3 共享键含卡段——ProceduralSourceCache 读本字段）').toBe(true);
  });

  it('presets 双卡（D44）：恰 default + foliage（恰卡集断言由基线对账承证——assertPresetsAgainstBaseline / herbFamilyHarness，成员行已回填）、default 居首、label 非空、swatch 合法 hex 且与 profile 色锚单源（零手写十六进制）；无 autumn/winter/变体卡（品种谱 + 近缘种界域外记档归族门变体线——iris f. alba 判例链第九例，「金鸡菊」混称域防混入）', () => {
    assertPresetsAgainstBaseline('coreopsis', meta.presets.map((p) => p.id));
    const defaultSwatch = `#${COREOPSIS_PRESET_COLOR_ANCHORS.crownBlossom.toString(16).padStart(6, '0')}`;
    const foliageSwatch = `#${COREOPSIS_PRESET_COLOR_ANCHORS.crownFoliage.toString(16).padStart(6, '0')}`;
    for (const preset of meta.presets) {
      expect(typeof preset.label === 'string' && preset.label !== '', `${preset.id} label 非空`).toBe(true);
      expect(preset.swatch, `${preset.id} swatch 合法 hex`).toMatch(HEX_COLOR);
    }
    expect(meta.presets[0]!.swatch, 'default swatch = ANCHORS.crownBlossom 单源（盛花金黄花层 × 中绿叶丛远距混相 #b8b425——**金黄花冠色键 herb 首例登账**；speciesRegistry crownPresets default 行同源，3c 双行接线承证）').toBe(defaultSwatch);
    expect(meta.presets[1]!.swatch, 'foliage swatch = ANCHORS.crownFoliage 单源（纯叶开展中绿丛 #74bb4e——族内中高饱和中亮中绿端；**落叶宿根——foliage 卡非全年有效**〔冬枯相 Constraints 记档〕；speciesRegistry crownPresets foliage 行同源）').toBe(foliageSwatch);
  });

  it('proceduralProfile 实测带（Step 3a 探针 2026-10-28：h 0.169-0.636 / w 0.215-0.598——**双卡合读的双分置带**：default 0.435-0.636 葶顶即株顶整株 ∥ foliage 0.169-0.287 纯叶丛层〔细葶多头高出株型的账目面〕；config 域全槽 ⊆ 工程收敛带 [0.40, 0.70]；锚点槽 0.532 涌现 ⊂ 主窗）', () => {
    const p = meta.proceduralProfile!;
    expect(p, 'proceduralProfile 应声明（实测带）').toBeDefined();
    expect(p.heightRange, 'heightRange 应声明').toBeDefined();
    expect(p.widthRange, 'widthRange 应声明').toBeDefined();
    const h = p.heightRange!;
    const w = p.widthRange!;
    expect(h.min, 'heightRange.min = 实测下沿外沿取整（0.1689 → 0.16 向下——foliage 纯叶丛层下沿）').toBeLessThanOrEqual(0.1689 + 1e-9);
    expect(h.min).toBeGreaterThanOrEqual(0.15);
    expect(h.max, 'heightRange.max = 实测上沿外沿取整（0.6362 → 0.64 向上——default 葶顶即株顶整株上沿）').toBeGreaterThanOrEqual(0.6362 - 1e-9);
    expect(h.max, 'heightRange.max 应覆盖全部 8 槽涌现（工程收敛带上段 + 头状花卡心上抬）').toBeLessThanOrEqual(0.7);
    expect(w.min, 'widthRange.min = 实测下沿外沿取整（0.2148 → 0.21 向下）').toBeLessThanOrEqual(0.2148 + 1e-9);
    expect(w.min).toBeGreaterThanOrEqual(0.2);
    expect(w.max, 'widthRange.max = 实测上沿外沿取整（0.5977 → 0.60 向上）').toBeGreaterThanOrEqual(0.5977 - 1e-9);
    expect(w.max).toBeLessThanOrEqual(0.65);
  });
});

describe('build 路由烟测（InstanceSource 契约——T009.5 customDepthMaterial 通道；材质三件套 { scape; canopy; canopyDepth } 的入口消费行为面）', () => {
  it('无参缺省 = slot-0 锚点形态：与显式 seed/level/preset 逐位一致（无参路径 = 缓存路径 = 同一棵锚点株）', () => {
    const a = buildTracked();
    const b = buildTracked({ seed: morphSeedOf(meta.id, 0), level: 'high', preset: 'default' });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
  }, 60000);

  it('InstanceSource 契约：geometry 恰 2 组（管 0 / 卡 1——D15）+ material 双件（[scape, canopy] 契约序——3b buildCoreopsisMaterials 三件套的 scape/canopy 两位）+ customDepthMaterial 通道（canopyDepth 第三件——不随卡分叉，两卡共享深度链）+ **foliage 管组空 count 0**（scapeClosesAtAlt true 标准型的入口行为面——管随葶系统关，vs hyl 例外行；dualCard.scapeClosesAtAlt=true 基线行同源）', () => {
    const d = buildTracked();
    expect(d.geometry.groups, '恰 2 组').toHaveLength(2);
    expect(d.geometry.groups[0]!.materialIndex).toBe(0);
    expect(d.geometry.groups[1]!.materialIndex).toBe(1);
    expect(d.material, 'material 双件（[scape, canopy]——契约序，草本无 bark → scape）').toHaveLength(2);
    expect(d.customDepthMaterial, 'customDepthMaterial 通道（T009.5 立契——档位匹配）').toBeDefined();
    const f = buildTracked({ preset: 'foliage' });
    expect(f.geometry.groups, 'foliage 恰 2 组').toHaveLength(2);
    expect(f.geometry.groups[0]!.count, 'foliage 管组 count = 0（标准型管随葶系统关——组仍在 D15；与基线 tubeTopology.foliage {0,0,0} 同源行）').toBe(0);
    expect(f.customDepthMaterial, 'canopyDepth 不随卡分叉（两卡共享深度链——SDF alpha 与表面材质共享同一 GLSL 源）').toBeDefined();
  }, 60000);

  it('preset 尾参路由：default ∥ foliage geometry 互异（presetSplitsGeometry 的行为面）+ level 透传（low 档管面 160 = band 上界地板驱动降档〔radial 4 原值 × 隔站 2〕+ **金黄花面壳全量 20** + fan 壳 20〔default〕；foliage low 恒零金黄花面壳）+ slot 路由（slot-1 ≠ slot-0 涌现——profileForSeed 八槽查表）', () => {
    const d = buildTracked({ preset: 'default' });
    const f = buildTracked({ preset: 'foliage' });
    expect(d.geometry.getAttribute('position').array, '双卡 geometry 应互异（卡内容分源——标准型：default 440 vs foliage 60 总面互异型）').not.toEqual(f.geometry.getAttribute('position').array);
    const low = buildTracked({ level: 'low' });
    expect(low.geometry.groups[0]!.count / 3, 'low 档管面 = 160（level 透传发射计划——band 上界地板驱动降档：full 320 + 壳 40 = 360 越上界 300；与基线 tubeTopology.default.low 同源）').toBe(160);
    expect(low.geometry.groups[1]!.count / 3, 'low 档卡组 = fan 壳 10×2 + 金黄花面壳 10×2 = 40（金黄花面壳 = 真实头状花卡位姿全量零重派生——金黄花层远读承载）').toBe(40);
    const lowFoliage = buildTracked({ level: 'low', preset: 'foliage' });
    expect(lowFoliage.geometry.groups[0]!.count, 'low foliage 管组空（标准型跨档）').toBe(0);
    expect(lowFoliage.geometry.groups[1]!.count / 3, 'low foliage 卡组 = fan 壳 only 20（葶系统全链关闭跨档——恒零金黄花面壳）').toBe(20);
    const s0 = buildTracked({ seed: morphSeedOf(meta.id, 0) });
    const s1 = buildTracked({ seed: morphSeedOf(meta.id, 1) });
    s0.geometry.computeBoundingBox();
    s1.geometry.computeBoundingBox();
    expect(
      Math.abs(s1.geometry.boundingBox!.max.y - s0.geometry.boundingBox!.max.y) > 0.005,
      'slot-1（小体量端域 [0.40, 0.52]——涌现 ~0.44）应 ≠ slot-0（锚——涌现 ~0.53）：八槽查表路由生效（绝对差 > 5mm 防浮点噪声）',
    ).toBe(true);
  }, 120000);
});
