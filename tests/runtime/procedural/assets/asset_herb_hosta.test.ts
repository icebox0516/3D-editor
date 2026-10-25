/**
 * tests/runtime/procedural/assets/asset_herb_hosta.test.ts —— 玉簪资产
 * 入口 meta 声明面 + build 路由烟测（T015.4 Step 3a——分件组织对称
 * asset_herb_ophiopogon 先例〔本任务入口测试归 3a 消费〕；族级一致性断言
 * 全部走 herbFamilyHarness〔D49 #2/#4——本件零复制〕，基线 JSON 成员行已
 * 回填（T015.4 实测——triSweep 462/396/216 ∥ 32/16/16 / rngLedger 449 /
 * tubeTopology 250/250/120 / dualCard / presets 全成员资格）。
 *
 * 覆盖（零 mock——真实 build；材质三件套消费 3b 交付的
 * buildHostaMaterials〔冻结接口 { scape; canopy; canopyDepth }——已并行
 * 落盘〕——本件不触材质配方细节，仅锁入口返回契约）：
 * - meta 声明面：id/name/category/taxonomy（**family `herb` 第四消费者**
 *   ——地被/草本族第四成员·轻轨常轨第二例；天门冬科 Asparagaceae 在 tags
 *   承载〔APG 口径——FRPS/FOC 百合科 Liliaceae 口径分置记档〕）/shapeFamily
 *   8 槽 / levels 三档（D27 首版最小化 [{id}]）/ representations（canopy 链
 *   声明——canopy 源行归 3c 注册面接线）/ triangleCount = slot-0 High
 *   default 探针实数 462（卡面 106×2 = 212 + 管面 5×50 = 250）/ variants
 *   族先例量级；**presetSplitsGeometry = true**（双卡几何互异〔总面互异型
 *   462 vs 32〕即 D44 #3 结构级变体必声明——iris 502/70 ∥ hem 1470/126 ∥
 *   oph 400/160 同型第四例；散布路径恒 default 卡记档）；
 * - presets 双卡（D44）：恰 default + foliage（恰卡集断言由基线对账承证
 *   ——assertPresetsAgainstBaseline / herbFamilyHarness，成员行已回填）、
 *   default 居首、label 非空、swatch 合法 hex 且与 profile 色锚单源
 *   （HOSTA_PRESET_COLOR_ANCHORS.crownBlossom/crownFoliage——零手写十六
 *   进制；speciesRegistry crownPresets 双行同源对账归 3c）；无
 *   autumn/winter/clipped/变体卡；
 * - proceduralProfile 实测带（Step 3a 探针 2026-10-25：h 0.309–0.776 / w
 *   0.411–0.871——双卡合读，default 葶顶包络 ∥ foliage 纯叶丛双口径；
 *   外沿取整对账）；
 * - build 路由烟测：无参缺省 = slot-0 锚点形态（与显式 seed/level/preset
 *   逐位一致）；preset 尾参路由（default ∥ foliage geometry 互异——
 *   presetSplitsGeometry 的行为面 + **foliage 管组空 count 0 组仍在**〔D15〕
 *   ——葶系统全链路由关闭型的入口行为面）；level 透传（low 档管面 120 =
 *   radial 4 × 隔站 2 降档〔vs oph 全站点差分〕+ **花面壳全量 40**〔白花层
 *   远读承载〕+ 大苞不烘焙）；slot 路由（slot-1 ≠ slot-0 涌现——
 *   profileForSeed 八槽查表）；返回 InstanceSource 契约（geometry 恰 2 组 +
 *   material 双件 [scape, canopy] 契约序 + customDepthMaterial 通道——
 *   T009.5 立契，canopyDepth 不随卡分叉）。
 * 边界：构建产物 afterEach 统一 dispose（material 一并 dispose——D17 所有权
 *      随调用移交）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import { build, meta } from '../../../../src/runtime/procedural/assets/asset_herb_hosta.asset';
import { HOSTA_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/hosta/hostaShapeProfile';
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
  it('id/name/category/taxonomy（family herb 第四消费者——地被/草本族第四成员·轻轨常轨第二例；Asparagaceae 在 tags）/shapeFamily 8 槽/levels 三档/representations canopy 链/variants 族先例量级', () => {
    expect(meta.id).toBe('asset_herb_hosta');
    expect(meta.name).toBe('玉簪');
    expect(meta.category).toBe('plant');
    expect(meta.taxonomy, 'taxonomy.family = herb（草本族第四成员——HerbShapeProfile 转正定稿后纯消费第二例：23 字段全锚点零缺口；注册面计数对账归 3c）').toEqual({ category: 'plant', family: 'herb' });
    expect(meta.shapeFamily, 'D19：8 形态槽（体量 × 叶:花层比例 × 疏密三差异轴——高出型宽叶大丛谱系）').toEqual({ size: 8 });
    expect(meta.levels, 'LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量）').toEqual([{ id: 'high' }, { id: 'mid' }, { id: 'low' }]);
    expect(meta.representations, 'Runtime 表示能力（canopy 链 High → Mid → Canopy → Culled——草本第四例入链；canopy 源行 3c 注册面接线）').toEqual(['high', 'mid', 'canopy']);
    expect(meta.variants, 'variants 族先例量级（D13 无新增依赖——iris/hemerocallis/ophiopogon 同值）').toEqual({ scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 });
    expect(meta.tags, 'tags 应含天门冬科 Asparagaceae 标签（APG 口径——FRPS/FOC 百合科 Liliaceae 口径分置记档消费无影响——萱草/麦冬分置先例）').toContain('Asparagaceae');
    expect(meta.tags, 'tags 应含 herb 族标签').toContain('herb');
    expect(meta.tags, 'tags 应含白花观花身份标签（白花夜开盛花——herb 族白花首例）').toContain('白花');
  });

  it('triangleCount = slot-0 High default 探针实数 462（卡面 106×2 = 212 + 管面 5×50 = 250——卡面 = fan 16 + 茎生叶 10 + 外苞 40 + 花 40；多档起声明面取细模档；High ⊂ ≤ 2000 草本带内记档——少叶大卡构型）+ presetSplitsGeometry = true（双卡几何互异〔总面互异型 462 vs 32〕即 D44 #3 结构级变体必声明——iris/hem/oph 同型第四例·葶系统全链路由关闭型第四例）', () => {
    expect(meta.triangleCount, 'triangleCount = 细档实数（Step 3a 探针 2026-10-25；基线 triSweep.members.hosta.metaTriangleCount 同值对账）').toBe(462);
    expect(meta.presetSplitsGeometry, 'presetSplitsGeometry = true（D44 #3 共享键含卡段——ProceduralSourceCache 读本字段）').toBe(true);
  });

  it('presets 双卡（D44）：恰 default + foliage（恰卡集断言由基线对账承证——assertPresetsAgainstBaseline / herbFamilyHarness，成员行已回填）、default 居首、label 非空、swatch 合法 hex 且与 profile 色锚单源（零手写十六进制）；无 autumn/winter/clipped/变体卡（品种系谱 + 近缘种紫萼组域外记档归族门变体线——iris f. alba 判例链第五例）', () => {
    assertPresetsAgainstBaseline('hosta', meta.presets.map((p) => p.id));
    const defaultSwatch = `#${HOSTA_PRESET_COLOR_ANCHORS.crownBlossom.toString(16).padStart(6, '0')}`;
    const foliageSwatch = `#${HOSTA_PRESET_COLOR_ANCHORS.crownFoliage.toString(16).padStart(6, '0')}`;
    for (const preset of meta.presets) {
      expect(typeof preset.label === 'string' && preset.label !== '', `${preset.id} label 非空`).toBe(true);
      expect(preset.swatch, `${preset.id} swatch 合法 hex`).toMatch(HEX_COLOR);
    }
    expect(meta.presets[0]!.swatch, 'default swatch = ANCHORS.crownBlossom 单源（夜开盛花·白花高出层 #bdd28a——白花 × 亮绿宽叶丛远距混相；**crownBlossom 白花键第二例**〔gardenia 首例后首个消费者〕——speciesRegistry crownPresets default 行同源，3c 双行接线承证）').toBe(defaultSwatch);
    expect(meta.presets[1]!.swatch, 'foliage swatch = ANCHORS.crownFoliage 单源（纯叶·亮绿宽叶丛 #add158——族内冠色绿最亮最黄双端；落叶宿根非全年有效〔冬季枯相记档〕；speciesRegistry crownPresets foliage 行同源）').toBe(foliageSwatch);
  });

  it('proceduralProfile 实测带（Step 3a 探针 2026-10-25：h 0.309–0.776 / w 0.411–0.871——双卡合读〔default = 葶顶包络 0.50-0.78 高出型 ∥ foliage = 纯叶丛 0.31-0.48 拱垂顶双口径〕；config 域全槽 ⊆ 全典型带 [0.40, 0.80]m 含葶——**族内体量轴第四点：落 iris 0.30-0.45 与 hem 0.90-1.80 之间**）', () => {
    const p = meta.proceduralProfile!;
    expect(p, 'proceduralProfile 应声明（实测带）').toBeDefined();
    expect(p.heightRange, 'heightRange 应声明').toBeDefined();
    expect(p.widthRange, 'widthRange 应声明').toBeDefined();
    const h = p.heightRange!;
    const w = p.widthRange!;
    expect(h.min, 'heightRange.min = 实测下沿外沿取整（0.3087 → 0.30 向下——foliage 纯叶丛口径）').toBeLessThanOrEqual(0.3087 + 1e-9);
    expect(h.min).toBeGreaterThanOrEqual(0.29);
    expect(h.max, 'heightRange.max = 实测上沿外沿取整（0.7762 → 0.78 向上——default 葶顶包络口径）').toBeGreaterThanOrEqual(0.7762 - 1e-9);
    expect(h.max, 'heightRange.max 应覆盖全部 8 槽涌现（slot-2 上端）').toBeLessThanOrEqual(0.79);
    expect(w.min, 'widthRange.min = 实测下沿外沿取整（0.4110 → 0.40 向下）').toBeLessThanOrEqual(0.411 + 1e-9);
    expect(w.min).toBeGreaterThanOrEqual(0.39);
    expect(w.max, 'widthRange.max = 实测上沿外沿取整（0.8705 → 0.88 向上）').toBeGreaterThanOrEqual(0.8705 - 1e-9);
    expect(w.max).toBeLessThanOrEqual(0.89);
  });
});

describe('build 路由烟测（InstanceSource 契约——T009.5 customDepthMaterial 通道；材质三件套 { scape; canopy; canopyDepth } 的入口消费行为面）', () => {
  it('无参缺省 = slot-0 锚点形态：与显式 seed/level/preset 逐位一致（无参路径 = 缓存路径 = 同一棵锚点株）', () => {
    const a = buildTracked();
    const b = buildTracked({ seed: morphSeedOf(meta.id, 0), level: 'high', preset: 'default' });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
  }, 60000);

  it('InstanceSource 契约：geometry 恰 2 组（管 0 / 卡 1——D15）+ material 双件（[scape, canopy] 契约序——3b buildHostaMaterials 三件套的 scape/canopy 两位）+ customDepthMaterial 通道（canopyDepth 第三件——不随卡分叉，两卡共享深度链）+ foliage 管组空 count 0 组仍在（葶系统全链路由关闭型的入口行为面——dualCard.scapeClosesAtAlt 结构性声明的组账面）', () => {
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

  it('preset 尾参路由：default ∥ foliage geometry 互异（presetSplitsGeometry 的行为面）+ level 透传（low 档管面 120 = radial 4 × 隔站 2 降档〔vs oph 全站点差分〕+ 花面壳全量 40〔白花层远读承载〕+ 大苞不烘焙）+ slot 路由（slot-1 ≠ slot-0 涌现——profileForSeed 八槽查表）', () => {
    const d = buildTracked({ preset: 'default' });
    const f = buildTracked({ preset: 'foliage' });
    expect(d.geometry.getAttribute('position').array, '双卡 geometry 应互异（卡内容分源——葶系统全链路由关闭型第四例：default 462 vs foliage 32 总面互异型）').not.toEqual(f.geometry.getAttribute('position').array);
    const low = buildTracked({ level: 'low' });
    expect(low.geometry.groups[0]!.count / 3, 'low 档管面 = 120（level 透传发射计划——radial 4 × 隔站 2：24/管 × 5；与基线 tubeTopology.default.low 同源）').toBe(120);
    const lowCard = low.geometry.groups[1]!;
    const uv = low.geometry.getAttribute('uv');
    let flowerShells = 0;
    let leafShells = 0;
    for (let base = lowCard.start; base < lowCard.start + lowCard.count; base += 6) {
      if (uv.array[base * 2 + 1]! >= 7.0) flowerShells++;
      else leafShells++;
    }
    expect(leafShells, 'low 档叶壳 = 4 fan × 2 = 8').toBe(8);
    expect(flowerShells, 'low 档花面壳全量 40（白花层远读承载——观花资产判例；大苞不烘焙）').toBe(40);
    const s0 = buildTracked({ seed: morphSeedOf(meta.id, 0) });
    const s1 = buildTracked({ seed: morphSeedOf(meta.id, 1) });
    s0.geometry.computeBoundingBox();
    s1.geometry.computeBoundingBox();
    expect(
      Math.abs(s1.geometry.boundingBox!.max.y - s0.geometry.boundingBox!.max.y) > 0.005,
      'slot-1（小体量端域 [0.40, 0.52]——涌现 ~0.5 端）应 ≠ slot-0（锚——涌现 ~0.6）：八槽查表路由生效（绝对差 > 5mm 防浮点噪声）',
    ).toBe(true);
  }, 120000);
});
