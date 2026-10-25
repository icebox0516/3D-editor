/**
 * tests/runtime/procedural/assets/asset_herb_zephyranthes.test.ts —— 葱兰资产
 * 入口 meta 声明面 + build 路由烟测（T015.5 Step 3a——分件组织对称
 * asset_herb_ophiopogon / asset_herb_hosta 先例〔本任务入口测试归 3a 消费〕；
 * 族级一致性断言全部走 herbFamilyHarness〔D49 #2/#4——本件零复制〕，基线
 * JSON 成员行已回填（T015.5 实测——triSweep 218/198/176 ∥ 50/30/20 /
 * rngLedger 214 / tubeTopology 144 恒三档 / dualCard / presets 全成员资格〕。
 *
 * 覆盖（零 mock——真实 build；材质三件套消费 3b 交付的
 * buildZephyranthesMaterials〔冻结接口 { scape; canopy; canopyDepth }〕——
 * 本件不触材质文件，仅锁入口返回契约）：
 * - meta 声明面：id/name/category/taxonomy（**family `herb` 第五消费者**
 *   ——地被/草本族第五成员·轻轨常轨第三例；石蒜科 Amaryllidaceae 项目内
 *   新科在 tags 承载〔四源一致——无 Liliaceae 分置注记的首个成员〕）/
 *   shapeFamily 8 槽 / levels 三档（D27 首版最小化 [{id}]）/
 *   representations（canopy 链声明——canopy 源行归 3c 注册面接线）/
 *   triangleCount = slot-0 High default 探针实数 218（卡面 37×2 = 74 +
 *   管面 6×24 = 144）/ variants 族先例量级；
 *   **presetSplitsGeometry = true**（双卡几何互异〔总面互异型 218 vs 50〕
 *   即 D44 #3 结构级变体必声明——iris/hem/oph/hosta 同型第五例；散布路径
 *   恒 default 卡记档）；
 * - presets 双卡（D44）：恰 default + foliage（恰卡集断言由基线对账承证
 *   ——assertPresetsAgainstBaseline / herbFamilyHarness，成员行已回填）、
 *   default 居首、label 非空、swatch 合法 hex 且与 profile 色锚单源
 *   （ZEPHYRANTHES_PRESET_COLOR_ANCHORS.crownBlossom/crownFoliage——零手写
 *   十六进制；speciesRegistry crownPresets 双行同源对账归 3c）；无
 *   autumn/winter/clipped/变体卡（韭莲粉花端 + 属内品种系谱域外记档归族门
 *   变体线——iris f. alba 判例链第六例）；
 * - proceduralProfile 实测带（Step 3a 探针 2026-10-26：h 0.166–0.363 / w
 *   0.122–0.280——双卡合读，近等高带叶丛主导包络；外沿取整对账）；
 * - build 路由烟测：无参缺省 = slot-0 锚点形态（与显式 seed/level/preset
 *   逐位一致）；preset 尾参路由（default ∥ foliage geometry 互异——
 *   presetSplitsGeometry 的行为面 + **foliage 管组空 count 0 组仍在**〔D15〕
 *   ——葶系统全链路由关闭型的入口行为面）；level 透传（low 档管面 144 =
 *   full 站点发射〔band 地板判定制——vs hosta Low 降档的葱兰差分〕+ **花
 *   面壳 6 全量 + 褐红总苞不烘焙**）；slot 路由（slot-1 ≠ slot-0 涌现——
 *   profileForSeed 八槽查表）；返回 InstanceSource 契约（geometry 恰 2 组 +
 *   material 双件 [scape, canopy] 契约序 + customDepthMaterial 通道——
 *   T009.5 立契，canopyDepth 不随卡分叉）。
 * 边界：构建产物 afterEach 统一 dispose（material 一并 dispose——D17 所有权
 *      随调用移交）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import { build, meta } from '../../../../src/runtime/procedural/assets/asset_herb_zephyranthes.asset';
import { ZEPHYRANTHES_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/zephyranthes/zephyranthesShapeProfile';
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
  it('id/name/category/taxonomy（family herb 第五消费者——地被/草本族第五成员·轻轨常轨第三例；Amaryllidaceae 项目内新科在 tags）/shapeFamily 8 槽/levels 三档/representations canopy 链/variants 族先例量级', () => {
    expect(meta.id).toBe('asset_herb_zephyranthes');
    expect(meta.name).toBe('葱莲');
    expect(meta.category).toBe('plant');
    expect(meta.taxonomy, 'taxonomy.family = herb（草本族第五成员——HerbShapeProfile 转正定稿后纯消费第三例：23 字段全锚点零缺口；注册面计数对账归 3c）').toEqual({ category: 'plant', family: 'herb' });
    expect(meta.shapeFamily, 'D19：8 形态槽（体量 × 叶:花层比例 × 疏密三差异轴——近等高单葶单花谱系）').toEqual({ size: 8 });
    expect(meta.levels, 'LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量）').toEqual([{ id: 'high' }, { id: 'mid' }, { id: 'low' }]);
    expect(meta.representations, 'Runtime 表示能力（canopy 链 High → Mid → Canopy → Culled——草本第五例入链；canopy 源行 3c 注册面接线）').toEqual(['high', 'mid', 'canopy']);
    expect(meta.variants, 'variants 族先例量级（D13 无新增依赖——iris/hemerocallis/ophiopogon/hosta 同值）').toEqual({ scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 });
    expect(meta.tags, 'tags 应含石蒜科 Amaryllidaceae 新科标签（四源一致——项目内首个「志卷即现代科口径」成员，无 Liliaceae 分置注记）').toContain('Amaryllidaceae');
    expect(meta.tags, 'tags 应含 herb 族标签').toContain('herb');
  });

  it('triangleCount = slot-0 High default 探针实数 218（卡面 37×2 = 74 + 管面 6×24 = 144——卡面 = fan 25 + 总苞 6 + 花 6；多档起声明面取细模档；High ⊂ ≤ 2000 草本带内记档——单花端最简器官账目）+ presetSplitsGeometry = true（双卡几何互异〔总面互异型 218 vs 50〕即 D44 #3 结构级变体必声明——iris/hem/oph/hosta 同型第五例·葶系统全链路由关闭型第五例）', () => {
    expect(meta.triangleCount, 'triangleCount = 细档实数（Step 3a 探针 2026-10-26；基线 triSweep.members.zephyranthes.metaTriangleCount 同值对账）').toBe(218);
    expect(meta.presetSplitsGeometry, 'presetSplitsGeometry = true（D44 #3 共享键含卡段——ProceduralSourceCache 读本字段）').toBe(true);
  });

  it('presets 双卡（D44）：恰 default + foliage（恰卡集断言由基线对账承证——assertPresetsAgainstBaseline / herbFamilyHarness，成员行已回填）、default 居首、label 非空、swatch 合法 hex 且与 profile 色锚单源（零手写十六进制）；无 autumn/winter/clipped/变体卡（韭莲粉花端 + 属内品种系谱域外记档归族门变体线——iris f. alba 判例链第六例）', () => {
    assertPresetsAgainstBaseline('zephyranthes', meta.presets.map((p) => p.id));
    const defaultSwatch = `#${ZEPHYRANTHES_PRESET_COLOR_ANCHORS.crownBlossom.toString(16).padStart(6, '0')}`;
    const foliageSwatch = `#${ZEPHYRANTHES_PRESET_COLOR_ANCHORS.crownFoliage.toString(16).padStart(6, '0')}`;
    for (const preset of meta.presets) {
      expect(typeof preset.label === 'string' && preset.label !== '', `${preset.id} label 非空`).toBe(true);
      expect(preset.swatch, `${preset.id} swatch 合法 hex`).toMatch(HEX_COLOR);
    }
    expect(meta.presets[0]!.swatch, 'default swatch = ANCHORS.crownBlossom 单源（盛花白花葶点阵远距混相 #79c187——白花点阵 × 亮绿丝丛；**crownBlossom 白花键第三例**〔gardenia → hosta 后〕——speciesRegistry crownPresets default 行同源，3c 双行接线承证）').toBe(defaultSwatch);
    expect(meta.presets[1]!.swatch, 'foliage swatch = ANCHORS.crownFoliage 单源（纯叶亮绿丝丛毯 #63c47c——族内绿通道主导最强鲜亮端；**foliage 卡全年有效**〔半常绿暖地带常绿〕；speciesRegistry crownPresets foliage 行同源）').toBe(foliageSwatch);
  });

  it('proceduralProfile 实测带（Step 3a 探针 2026-10-26：h 0.166–0.363 / w 0.122–0.280——双卡合读〔近等高带：葶顶与拱折叶顶共构包络上沿——近直立微弯叶顶 1.09-1.28×株高涌现〕；config 域全槽 ⊆ 园艺带 [0.15, 0.30]m——NC State Dimensions 0.5-1 ft 单源·族内体量第二小端成员；锚点槽 0.224 ⊂ 15-30cm 主窗）', () => {
    const p = meta.proceduralProfile!;
    expect(p, 'proceduralProfile 应声明（实测带）').toBeDefined();
    expect(p.heightRange, 'heightRange 应声明').toBeDefined();
    expect(p.widthRange, 'widthRange 应声明').toBeDefined();
    const h = p.heightRange!;
    const w = p.widthRange!;
    expect(h.min, 'heightRange.min = 实测下沿外沿取整（0.1664 → 0.16 向下）').toBeLessThanOrEqual(0.1664 + 1e-9);
    expect(h.min).toBeGreaterThanOrEqual(0.15);
    expect(h.max, 'heightRange.max = 实测上沿外沿取整（0.3629 → 0.37 向上）').toBeGreaterThanOrEqual(0.3629 - 1e-9);
    expect(h.max, 'heightRange.max 应覆盖全部 8 槽涌现（极端配对上探段）').toBeLessThanOrEqual(0.38);
    expect(w.min, 'widthRange.min = 实测下沿外沿取整（0.1219 → 0.12 向下）').toBeLessThanOrEqual(0.1219 + 1e-9);
    expect(w.min).toBeGreaterThanOrEqual(0.11);
    expect(w.max, 'widthRange.max = 实测上沿外沿取整（0.2803 → 0.29 向上）').toBeGreaterThanOrEqual(0.2803 - 1e-9);
    expect(w.max).toBeLessThanOrEqual(0.3);
  });
});

describe('build 路由烟测（InstanceSource 契约——T009.5 customDepthMaterial 通道；材质三件套 { scape; canopy; canopyDepth } 的入口消费行为面）', () => {
  it('无参缺省 = slot-0 锚点形态：与显式 seed/level/preset 逐位一致（无参路径 = 缓存路径 = 同一棵锚点株）', () => {
    const a = buildTracked();
    const b = buildTracked({ seed: morphSeedOf(meta.id, 0), level: 'high', preset: 'default' });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
  }, 60000);

  it('InstanceSource 契约：geometry 恰 2 组（管 0 / 卡 1——D15）+ material 双件（[scape, canopy] 契约序——3b buildZephyranthesMaterials 三件套的 scape/canopy 两位）+ customDepthMaterial 通道（canopyDepth 第三件——不随卡分叉，两卡共享深度链）+ foliage 管组空 count 0 组仍在（葶系统全链路由关闭型的入口行为面——dualCard.scapeClosesAtAlt 结构性声明的组账面）', () => {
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

  it('preset 尾参路由：default ∥ foliage geometry 互异（presetSplitsGeometry 的行为面）+ level 透传（low 档管面 144 = full 站点发射〔band 地板判定制——vs hosta Low 降档的葱兰差分〕+ Low 花面壳 6 全量 + 褐红总苞不烘焙〔蕾鞘绿件归葶区近读〕）+ slot 路由（slot-1 ≠ slot-0 涌现——profileForSeed 八槽查表）', () => {
    const d = buildTracked({ preset: 'default' });
    const f = buildTracked({ preset: 'foliage' });
    expect(d.geometry.getAttribute('position').array, '双卡 geometry 应互异（卡内容分源——葶系统全链路由关闭型第五例：default 218 vs foliage 50 总面互异型）').not.toEqual(f.geometry.getAttribute('position').array);
    const low = buildTracked({ level: 'low' });
    expect(low.geometry.groups[0]!.count / 3, 'low 档管面 = 144（level 透传发射计划——full 站点：6 管 × radial 4 × segs 3；与基线 tubeTopology.default.low 同源）').toBe(144);
    expect(low.geometry.groups[1]!.count / 3, 'low 档卡组 = 叶壳 10×2 + 花面壳 6×2 = 32（花面壳全量——白花远读承载；褐红总苞不烘焙）').toBe(32);
    const s0 = buildTracked({ seed: morphSeedOf(meta.id, 0) });
    const s1 = buildTracked({ seed: morphSeedOf(meta.id, 1) });
    s0.geometry.computeBoundingBox();
    s1.geometry.computeBoundingBox();
    expect(
      Math.abs(s1.geometry.boundingBox!.max.y - s0.geometry.boundingBox!.max.y) > 0.005,
      'slot-1（小体量端域 [0.15, 0.20]——涌现 ~0.19）应 ≠ slot-0（锚——涌现 0.224）：八槽查表路由生效（绝对差 > 5mm 防浮点噪声）',
    ).toBe(true);
  }, 120000);
});
