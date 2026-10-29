/**
 * tests/runtime/procedural/assets/asset_herb_cosmos.test.ts —— 波斯菊资产
 * 入口 meta 声明面 + build 路由烟测（T015.9 Step 3a 恢复轮——分件组织对称
 * asset_herb_coreopsis 先例〔本任务入口测试归 3a 消费〕；族级一致性断言全部
 * 走 herbFamilyHarness〔D49 #2/#4——本件零复制〕，基线 JSON 成员行已回填
 * （T015.9 冻结账目——triSweep 336/312/192 ∥ 256/232/176 / rngLedger 426 /
 * tubeTopology 224→224→160 ∥ 160 恒〔例外行第二例〕/ dualCard scape
 * ClosesAtAlt false 例外行第二例 / presets 全成员资格〕。
 *
 * 覆盖（零 mock——真实 build；材质三件套消费 3b 交付的
 * buildCosmosMaterials〔冻结接口 { scape; canopy; canopyDepth }〕——
 * **3a∥3b 合并对账收口 2026-10-29**：入口占位三件套已删除替换真实
 * import + customDepthMaterial 接线（五项冻结接口对账零偏离，见 3b 模块头
 * 合并对账节）；本件锁入口返回契约）：
 * - meta 声明面：id/name/category/taxonomy（**family `herb` 第九消费者**
 *   ——地被/草本族第九成员·轻轨常轨第七例；菊科 Asteraceae 族内同科第二
 *   成员在 tags 承载）/shapeFamily 8 槽/levels 三档（D27 首版最小化
 *   [{id}]）/representations（canopy 链声明——canopy 源行归 3c 注册面接线
 *   ；M8 机位档判定候选）/triangleCount = slot-0 High default 冻结实数
 *   336（茎生叶 48×2 96 + 花卡 8×2 16 + 主茎管 160 + 分枝管 64——Step 2
 *   预估 336 逐位对齐）/variants 族先例量级；
 *   **presetSplitsGeometry = true**（双卡几何互异〔总面互异型 336 vs 256〕
 *   即 D44 #3 结构级变体必声明——iris—coreopsis 同型第九例·**scape
 *   ClosesAtAlt false 例外行第二例**〔hyl 首例后——主茎管保留 + 分枝管/
 *   花卡随花序层关的双层管语义〕；散布路径恒 default 卡记档）；
 * - presets 双卡（D44）：恰 default + foliage（恰卡集断言由基线对账承证
 *   ——assertPresetsAgainstBaseline / herbFamilyHarness，成员行已回填）、
 *   default 居首、label 非空、swatch 合法 hex 且与 profile 色锚单源
 *   （COSMOS_PRESET_COLOR_ANCHORS.crownBlossom/crownFoliage——零手写
 *   十六进制；speciesRegistry crownPresets 双行同源对账归 3c）；无
 *   autumn/winter/变体卡（'Sensation'/'Purity'/'Seashells'/'Sonata' 等
 *   品种谱域外记档归族门变体线——iris f. alba 判例链第十例）；
 * - proceduralProfile 实测带（Step 3a 探针 2026-10-29：h 0.67-1.01 /
 *   w 0.37-0.66——双卡分置：default 0.72-1.01 茎顶花头整株 ∥ foliage
 *   0.67-0.94 茎叶营养体；外沿取整对账）；
 * - build 路由烟测：无参缺省 = slot-0 锚点形态（与显式 seed/level/preset
 *   逐位一致）；preset 尾参路由（default ∥ foliage geometry 互异——
 *   presetSplitsGeometry 的行为面 + **foliage 管组非空 160**〔例外行第二
 *   例的入口行为面——vs 标准型 count 0〕）；level 透传（low 档主茎 full
 *   站点 160 + 分枝不发射 + 茎叶柱壳 16 + **粉白花面壳 16**）；slot 路由
 *   （slot-1 ≠ slot-0 涌现——profileForSeed 八槽查表）；返回
 *   InstanceSource 契约（geometry 恰 2 组 + material 双件 [scape, canopy]
 *   契约序 + customDepthMaterial 占位期缺省——合并对账接线后转 defined）。
 * 边界：构建产物 afterEach 统一 dispose（material 一并 dispose——D17 所有权
 *      随调用移交）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import { build, meta } from '../../../../src/runtime/procedural/assets/asset_herb_cosmos.asset';
import { COSMOS_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/cosmos/cosmosShapeProfile';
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
  it('id/name/category/taxonomy（family herb 第九消费者——地被/草本族第九成员·轻轨常轨第七例；Asteraceae 族内同科第二成员〔coreopsis 后——项目科清单零新增〕在 tags）/shapeFamily 8 槽/levels 三档/representations canopy 链/variants 族先例量级', () => {
    expect(meta.id).toBe('asset_herb_cosmos');
    expect(meta.name).toBe('波斯菊');
    expect(meta.category).toBe('plant');
    expect(meta.taxonomy, 'taxonomy.family = herb（草本族第九成员——HerbShapeProfile 转正定稿后纯消费第七例：23 字段零结构改动；注册面计数对账归 3c）').toEqual({ category: 'plant', family: 'herb' });
    expect(meta.shapeFamily, 'D19：8 形态槽（体量 × 叶:花层比例 × 丛簇密度三差异轴——茎生体多茎分枝谱系）').toEqual({ size: 8 });
    expect(meta.levels, 'LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量）').toEqual([{ id: 'high' }, { id: 'mid' }, { id: 'low' }]);
    expect(meta.representations, 'Runtime 表示能力（canopy 链 High → Mid → Canopy → Culled——草本第九例入链；M8 机位档判定候选 6m 判定 3c 实测定档；canopy 源行 3c 注册面接线〔双层簇表 茎生叶柱 4 + 头状花冠 8〕）').toEqual(['high', 'mid', 'canopy']);
    expect(meta.variants, 'variants 族先例量级（D13 无新增依赖——iris—coreopsis 同值）').toEqual({ scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 });
    expect(meta.tags, 'tags 应含菊科 Asteraceae 标签（族内同科第二成员——coreopsis 开科后第二位零新增）').toContain('Asteraceae');
    expect(meta.tags, 'tags 应含 herb 族标签').toContain('herb');
    expect(meta.tags, 'tags 应含头状花序标签（第十七式第二消费者——头状双域卡）').toContain('头状花序');
    expect(meta.tags, 'tags 应含多茎分枝标签（分枝管第二消费谱位）').toContain('多茎分枝');
    expect(meta.tags, 'tags 应含一年生标签（冬枯宿存轴第九点——落叶宿根带外新谱位）').toContain('一年生');
  });

  it('triangleCount = slot-0 High default 冻结实数 336（茎生叶 48×2 96 + 花卡 8×2 16 + 主茎管 160 + 分枝管 64——Step 2 预估 336 逐位对齐；多档起声明面取细模档；基线 triSweep.members.cosmos.metaTriangleCount 同值对账）+ presetSplitsGeometry = true（双卡几何互异〔总面互异型 336 vs 256〕即 D44 #3 结构级变体必声明——iris—coreopsis 同型第九例·scapeClosesAtAlt false 例外行第二例）', () => {
    expect(meta.triangleCount, 'triangleCount = 细档实数（几何修复后实测复核 = 冻结契约值逐位一致〔336 = 96 + 16 + 160 + 64〕）').toBe(336);
    expect(meta.presetSplitsGeometry, 'presetSplitsGeometry = true（D44 #3 共享键含卡段——ProceduralSourceCache 读本字段）').toBe(true);
  });

  it('presets 双卡（D44）：恰 default + foliage（恰卡集断言由基线对账承证——assertPresetsAgainstBaseline / herbFamilyHarness，成员行已回填）、default 居首、label 非空、swatch 合法 hex 且与 profile 色锚单源（零手写十六进制）；无 autumn/winter/变体卡（品种谱 14 系 + 近缘种界域外记档归族门变体线——iris f. alba 判例链第十例，「波斯菊/格桑花」混称域防混入）', () => {
    assertPresetsAgainstBaseline('cosmos', meta.presets.map((p) => p.id));
    const defaultSwatch = `#${COSMOS_PRESET_COLOR_ANCHORS.crownBlossom.toString(16).padStart(6, '0')}`;
    const foliageSwatch = `#${COSMOS_PRESET_COLOR_ANCHORS.crownFoliage.toString(16).padStart(6, '0')}`;
    for (const preset of meta.presets) {
      expect(typeof preset.label === 'string' && preset.label !== '', `${preset.id} label 非空`).toBe(true);
      expect(preset.swatch, `${preset.id} swatch 合法 hex`).toMatch(HEX_COLOR);
    }
    expect(meta.presets[0]!.swatch, 'default swatch = ANCHORS.crownBlossom 单源（盛花粉白花层 × 灰绿丝裂茎叶远距混相 #aa7e82——**粉谱位 herb 第二例登账**〔hyl 冷粉后饱和玫红端〕；speciesRegistry crownPresets default 行同源，3c 双行接线承证）').toBe(defaultSwatch);
    expect(meta.presets[1]!.swatch, 'foliage swatch = ANCHORS.crownFoliage 单源（纯茎叶丝裂灰绿丛 #8fb985——叶第十绿远距提亮端；**一年生——foliage 卡 = 生长季营养体相非全年有效**〔Annual 霜杀 + 冬季空档 Constraints〕；speciesRegistry crownPresets foliage 行同源）').toBe(foliageSwatch);
  });

  it('proceduralProfile 实测带（Step 3a 探针实测 2026-10-29（几何修复后复核值）：h 0.67-0.99 / w 0.37-0.72——双卡分置：default 0.72-0.99 茎顶花头整株 ∥ foliage 0.67-0.94 茎叶营养体〔多茎分枝茎生体的双分置账面〕；config 域全槽 ⊆ 候选域 [0.70, 1.05]；锚点槽 0.93 涌现 ⊂ 主窗）', () => {
    const p = meta.proceduralProfile!;
    expect(p, 'proceduralProfile 应声明（实测带）').toBeDefined();
    expect(p.heightRange, 'heightRange 应声明').toBeDefined();
    expect(p.widthRange, 'widthRange 应声明').toBeDefined();
    const h = p.heightRange!;
    const w = p.widthRange!;
    expect(h.min, 'heightRange.min = 实测下沿外沿取整（0.6701 → 0.66 向下——foliage 茎叶营养体下沿）').toBeLessThanOrEqual(0.6701 + 1e-9);
    expect(h.min).toBeGreaterThanOrEqual(0.6);
    expect(h.max, 'heightRange.max = 实测上沿外沿取整（0.9940 → 1.0 向上——default 茎顶花头整株上沿含头状花卡抬升）').toBeGreaterThanOrEqual(0.994 - 1e-9);
    expect(h.max, 'heightRange.max 应覆盖全部 8 槽涌现（大体量端第二位 + 花层顶置）').toBeLessThanOrEqual(1.05);
    expect(w.min, 'widthRange.min = 实测下沿外沿取整（0.3722 → 0.36 向下）').toBeLessThanOrEqual(0.3722 + 1e-9);
    expect(w.min).toBeGreaterThanOrEqual(0.3);
    expect(w.max, 'widthRange.max = 实测上沿外沿取整（0.7171 → 0.72 向上——头状花卡横幅 + 开散大丛丛幅；NCS 丛径 0.6-0.9m 带内）').toBeGreaterThanOrEqual(0.7171 - 1e-9);
    expect(w.max).toBeLessThanOrEqual(0.75);
  });
});

describe('build 路由烟测（InstanceSource 契约——T009.5 customDepthMaterial 通道；**材质 = 3a∥3b 并行期占位三件套**〔nandina 先例同款——Standard 双件 + customDepthMaterial 缺省不挂，3a∥3b 合并对账时替换 buildCosmosMaterials(level, preset) 真实三件套〕）', () => {
  it('无参缺省 = slot-0 锚点形态：与显式 seed/level/preset 逐位一致（无参路径 = 缓存路径 = 同一棵锚点株）', () => {
    const a = buildTracked();
    const b = buildTracked({ seed: morphSeedOf(meta.id, 0), level: 'high', preset: 'default' });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
  }, 60000);

  it('InstanceSource 契约：geometry 恰 2 组（管 0 / 卡 1——D15）+ material 双件（[scape, canopy] 契约序——3b buildCosmosMaterials 三件套的 scape/canopy 两位）+ customDepthMaterial 通道（canopyDepth 第三件——不随卡分叉，两卡共享深度链；**3a∥3b 合并对账收口 2026-10-29 接线**——占位期缺省不挂的过渡态终结）+ **foliage 管组非空 160**（scapeClosesAtAlt false 例外行第二例的入口行为面——主茎管保留，vs 标准型 count 0；dualCard.scapeClosesAtAlt=false 基线行同源）', () => {
    const d = buildTracked();
    expect(d.geometry.groups, '恰 2 组').toHaveLength(2);
    expect(d.geometry.groups[0]!.materialIndex).toBe(0);
    expect(d.geometry.groups[1]!.materialIndex).toBe(1);
    expect(d.material, 'material 双件（[scape, canopy]——契约序，草本无 bark → scape）').toHaveLength(2);
    expect(d.customDepthMaterial, 'customDepthMaterial 通道（T009.5 立契——3b canopyDepth 接线，档位匹配；合并对账收口后恒 defined）').toBeDefined();
    const f = buildTracked({ preset: 'foliage' });
    expect(f.geometry.groups, 'foliage 恰 2 组').toHaveLength(2);
    expect(f.geometry.groups[0]!.count / 3, 'foliage 管组非空 = 160（例外行第二例——主茎管保留〔vs coreopsis 标准型管组空 0〕；与基线 tubeTopology.foliage {160,160,160} 同源行）').toBe(160);
    expect(f.customDepthMaterial, 'canopyDepth 不随卡分叉（两卡共享深度链——SDF alpha 与表面材质共享同一 GLSL 源）').toBeDefined();
  }, 60000);

  it('preset 尾参路由：default ∥ foliage geometry 互异（presetSplitsGeometry 的行为面）+ level 透传（low 档主茎 full 站点 160 = band 地板判定制〔+ 分枝不发射〕+ 茎叶柱壳 16 + **粉白花面壳 16**〔真实头状花卡位姿零重派生〕；foliage low = 主茎 160 + 茎叶柱壳 only 16 = 176——foliage Low band 第二例）+ slot 路由（slot-1 ≠ slot-0 涌现——profileForSeed 八槽查表）', () => {
    const d = buildTracked({ preset: 'default' });
    const f = buildTracked({ preset: 'foliage' });
    expect(d.geometry.getAttribute('position').array, '双卡 geometry 应互异（卡内容分源——例外行：default 336 vs foliage 256 总面互异型）').not.toEqual(f.geometry.getAttribute('position').array);
    const low = buildTracked({ level: 'low' });
    expect(low.geometry.groups[0]!.count / 3, 'low 档管面 = 160（level 透传发射计划——主茎 full 站点 band 地板判定制 + 分枝不发射；与基线 tubeTopology.default.low 同源）').toBe(160);
    expect(low.geometry.groups[1]!.count / 3, 'low 档卡组 = 茎叶柱壳 8×2 + 粉白花面壳 8×2 = 32（粉白花面壳 = 真实头状花卡位姿全量零重派生——粉白花层远读承载）').toBe(32);
    const lowFoliage = buildTracked({ level: 'low', preset: 'foliage' });
    expect(lowFoliage.geometry.groups[0]!.count / 3, 'low foliage 管组 = 160 恒（例外行跨档）').toBe(160);
    expect(lowFoliage.geometry.groups[1]!.count / 3, 'low foliage 卡组 = 茎叶柱壳 only 16（花序层关闭跨档——恒零粉白花面壳；总面 176 ⊂ [130, 300]——foliage Low band 第二例）').toBe(16);
    const s0 = buildTracked({ seed: morphSeedOf(meta.id, 0) });
    const s1 = buildTracked({ seed: morphSeedOf(meta.id, 1) });
    s0.geometry.computeBoundingBox();
    s1.geometry.computeBoundingBox();
    expect(
      Math.abs(s1.geometry.boundingBox!.max.y - s0.geometry.boundingBox!.max.y) > 0.005,
      'slot-1（小体量端域 [0.70, 0.80]——涌现 ~0.72）应 ≠ slot-0（锚 [0.80, 0.95]——涌现 ~0.93）：八槽查表路由生效（绝对差 > 5mm 防浮点噪声）',
    ).toBe(true);
  }, 120000);
});
