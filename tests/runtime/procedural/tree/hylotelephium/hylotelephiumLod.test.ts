/**
 * tests/runtime/procedural/tree/hylotelephium/hylotelephiumLod.test.ts —— 八宝
 * LOD 三档几何不变量测试（T015.6 Step 3a——分件组织对称 zephyranthes/hosta
 * Lod 先例；**族级断言走 herbFamilyHarness（T015.1h）**〔D49 #4：预算带 /
 * 档间比率带 / 结构均匀性 / 组合健康 / meta 声明面由 harness 承载（期望值
 * 唯一源 = herb-engineering-baseline.json hylotelephium 行——本 Step 实测
 * 回填），本件保留八宝档间资产语义面〕）。本地快照 = Step 3a 探针实测
 * 2026-10-26；规范种子 morphSeedOf。**入口 meta 不 import 对账**（材质模块
 * 3b 并行交付——metaTriangleCount 以 Step 3a 实测常量消费，入口对账归入口
 * 测试件）。
 *
 * **LOD 发射计划（hylotelephiumGeometry 模块头——档位只改「发射」，骨架/
 * 茎位/茎生叶位/花点候选决策与 rng 消费序全档同源；八宝差分④）**：High =
 * 全结构（缺省档 616——族内结构性上限谱 218〔zeph〕< 462〔hosta〕< 616
 * 新高：卡面 208×2 = 416〔茎生叶 48 + 花点 160〕+ 管面 4×50 = 200）；Mid =
 * **茎生叶奇偶位掩码 24/48 + 花点 160 全量**（观花资产判例——iris/hem/
 * hosta/zeph「花卡不掩码」第四例同构：冷粉平顶序冠 = 观花身份 Mid 延续）
 * + **管拓扑不降** ⇒ **Mid default 568 ⊂ [400, 600] 带内**（掩码带内收口
 * ——Step 1 裁定 7「Mid 掩码后 400-550 带内或贴线」的带内档）；Low = **
 * 管 full 站点 200**（band 地板判定制：降档 radial 4×隔站 2 = 96 ⇒ 省面
 * 104 tri 但茎管 = 茎生体骨架〔粗茎 cm 级近景可见 + 4 竖线剪影 = 远读身份
 * 轴〕省面不成立——zeph full 站点同判第三例）+ **per 茎交叉双竖茎叶柱壳卡
 * 4×2 = 8**（族 Low 语言茎位版）+ **花点壳化 k%5<1 = 32**（序级色块远读
 * 承载观花判例的**花点壳化档**：真实花点位姿子集〔非平顶序面壳卡——单壳卡
 * 水平面侧视归零的差分否决〕）——default Low = 200 + 16 + 64 = **280 ⊂
 * [130, 300] 带内**、与 foliage Low 216 互异（花点壳——观花资产 Low 双卡
 * 几何互异草本第六例）；foliage 三档 = 花序层关闭 + 茎管保留（296/248/216
 * ——High/Mid 结构性越下界 measured-only 记档〔管面保留型 foliage 越下界
 * 族内首例〕+ **Low foliage 216 ⊆ [130, 300] 带内——族内 foliage Low 首次
 * 落带〔bandPolicy.foliage.low = band 首例〕**）。
 *
 * **档间轮廓连续实测带（Step 3a 探针 2026-10-26——16 组合相对带，成员行
 * 回填）**：Mid/High span 比 xz ∥ y ⊆ [0.880, 1.000]（管三档恒 + 花点 160
 * 全量 + 掩码仅削茎生叶半数——十字两侧交替代表保位 ⇒ Mid 不涨出 High）；
 * Low/High 高比 ⊆ [0.996, 1.000]（管 full 站点同高 + 花点壳化顶位——档间
 * Y 轮廓近逐位连续）；宽比 ⊆ [1.037, 1.197]（茎叶柱壳 hx×1.4 宽幅 + 正交
 * 位径向外沿吞并——族 hx 基壳惯例）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildHylotelephiumGeometry 三档 × 双卡）：
 * - High 逐位不动：三缺省调用 = 显式 'high' + 'default' 逐位相等；slot-0
 *   三档 × 双卡分项快照（616/296/568/248/280/216 + 卡分项账 + 蕾人口）；
 * - 档间同源账目：mid/low 的 fans/scapes/clusters/totalHeight 与 high 逐位
 *   全等（茎场不读档位）；**管拓扑派生账 200 → 200 → 200（双卡 × 三档六
 *   组合恒等零降档——band 地板判定制 + scapeClosesAtAlt 例外行的双卡恒在）**；
 * - Mid ⊂ High：Mid 卡 XZ 块逐位 ∈ High + Mid/High 卡数比 184/208 ≈ 0.88
 *   （default）/ 24/48 = 0.50（foliage）；**Mid 花点 = High 花点全量恒等
 *   160**（花卡不掩码——观花资产判例）+ Mid 茎生叶 24（奇偶位掩码）；
 * - Low 壳卡账目：茎叶柱壳 = 4 茎 × 2 = 8（茎生叶域 v——档间 SDF 同消费）
 *   + **花点壳化 32**（k%5<1 真实位姿子集——冷粉序冠远读承载）+ 管面 200
 *   （full 站点）；**Low 双卡几何互异**（花点壳——default 280 vs foliage
 *   216）+ foliage 恒零花点壳 + 壳卡 uv 契约 + 壳卡绕向 +1 + 壳卡恒 ⊂
 *   High bbox（档间轮廓连续）；
 * - Mid/Low 确定性（同 seed 同档同卡源两次构建逐位复现）；
 * - 48 组合横扫：全组合同值断言 + 预算带对账（herbFamilyHarness：
 *   assertTriSweepAgainstBaseline 全表锁 + assertSweepComboHealth +
 *   assertSpanRatioBandAgainstBaseline + assertStructuralUniformity
 *   .AgainstBaseline + meta = slot-0 High default 常量对账）。
 * 边界：构建产物 afterEach 统一 dispose；构建集中在横扫单测内复用。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildHylotelephiumGeometry } from '../../../../../src/runtime/procedural/tree/hylotelephium/hylotelephiumGeometry';
import type { HylotelephiumGeometryResult } from '../../../../../src/runtime/procedural/tree/hylotelephium/hylotelephiumGeometry';
import { HYLOTELEPHIUM_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/hylotelephium/hylotelephiumShapeProfile';
import type { HylotelephiumCardPresetId } from '../../../../../src/runtime/procedural/tree/hylotelephium/hylotelephiumShapeProfile';
import { createGeometryTracker, leafCardXZ, spanOf } from '../../../../support/procedural-tree/geometryHarness';
import {
  assertBuildDeterminism,
  assertSpanRatioBandAgainstBaseline,
  assertStructuralUniformityAgainstBaseline,
  assertSweepComboHealth,
  assertTriSweepAgainstBaseline,
} from '../../../../support/procedural-tree/herbFamilyHarness';
import type { HerbTotalsMap } from '../../../../support/procedural-tree/herbFamilyHarness';

const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
const ASSET_ID = 'asset_herb_hylotelephium';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** 资产入口 meta.triangleCount 记档值（Step 3a 实测誊写 = slot-0 High default
 *  ——入口文件对账归入口测试件〔材质 3b 并行交付，本件不 import 入口〕） */
const META_TRIANGLE_COUNT = 616;
/** slot-0 三档 × 双卡分项快照（Step 3a 探针实测 2026-10-26——结构计数类跨槽
 *  恒等 ⇒ 48 组合同值） */
const HIGH_TUBE = 200; // 4 管 × radial 5 × segs 5 × 2（hosta 同拓扑粗茎档）
const HIGH_CAULINE = 48;
const HIGH_FLOWER = 160;
const BUD_HIGH = 49; // 蕾-开 posHash 门人口（High default——同 seed 确定性）
const TOTAL_HIGH_DEFAULT = 616;
const TOTAL_HIGH_FOLIAGE = 296;
const MID_TUBE = 200; // 管拓扑不降（Mid 568 带内——降管无预算对价仅损粗茎圆度）
const MID_CAULINE = 24; // c%2<1 → 24/48（每对保一侧、十字两侧交替代表）
const TOTAL_MID_DEFAULT = 568; // 24 + 160 全量 ×2 + 管 200 ⊂ [400, 600] 带内
const TOTAL_MID_FOLIAGE = 248;
const LOW_TUBE = 200; // full 站点发射（band 地板判定制——茎管骨架省面不成立）
const LOW_LEAF_SHELLS = 8; // 4 茎 × 交叉双竖茎叶柱壳 2
const LOW_FLOWER_SHELLS = 32; // 花点壳化 k%5<1（真实花点位姿子集——冷粉序冠远读承载）
const BUD_LOW = 8; // 蕾人口壳化子集（k%5<1 的 gate 计数）
const TOTAL_LOW_DEFAULT = 280; // ⊆ [130, 300] 带内
const TOTAL_LOW_FOLIAGE = 216; // ⊆ [130, 300] 带内——族内 foliage Low 首次落带

const { track, disposeAll } = createGeometryTracker<HylotelephiumGeometryResult>();

function buildSlot(
  slot: number,
  level: ProceduralLevel = 'high',
  preset: HylotelephiumCardPresetId = 'default',
): HylotelephiumGeometryResult {
  return track(
    buildHylotelephiumGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      HYLOTELEPHIUM_SHAPE_PROFILES[Math.min(slot, HYLOTELEPHIUM_SHAPE_PROFILES.length - 1)]!,
      level,
      preset,
    ),
  );
}

afterEach(() => {
  disposeAll();
});

describe('High 逐位不动（缺省档回归锁）', () => {
  it('三缺省调用（profile + level + preset）= 显式 high + default：position/aBend/aLeafRand 与 stats 逐位全等（冻结接口三档零新顶点属性）', () => {
    const a = track(buildHylotelephiumGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`slot-0 三档 × 双卡分项快照：High default = 管 ${HIGH_TUBE} + 茎生叶 ${HIGH_CAULINE}/花点 ${HIGH_FLOWER}（蕾 ${BUD_HIGH}）（总面 ${TOTAL_HIGH_DEFAULT}——族内结构性上限谱新高）∥ foliage ${TOTAL_HIGH_FOLIAGE}（**管 200 恒在 + 茎生叶 48 保留**——总面互异型 + 管面恒等例外项）；Mid default ${TOTAL_MID_DEFAULT}（管 ${MID_TUBE} 不降 + 茎生叶 ${MID_CAULINE} 掩码 + 花点 ${HIGH_FLOWER} 全量——**⊂ [400, 600] 带内**：Step 1 裁定 7 掩码带内档）∥ foliage ${TOTAL_MID_FOLIAGE}（越下界 measured-only——管面保留型 foliage 族内首例）；Low default ${TOTAL_LOW_DEFAULT}（管 ${LOW_TUBE} full 站点 + 茎叶柱壳 ${LOW_LEAF_SHELLS} + **花点壳化 ${LOW_FLOWER_SHELLS}**）∥ foliage ${TOTAL_LOW_FOLIAGE}（**⊆ [130, 300] 带内——族内 foliage Low 首次落带**）`, () => {
    const hd = buildSlot(0, 'high', 'default');
    const hf = buildSlot(0, 'high', 'foliage');
    const md = buildSlot(0, 'mid', 'default');
    const mf = buildSlot(0, 'mid', 'foliage');
    const ld = buildSlot(0, 'low', 'default');
    const lf = buildSlot(0, 'low', 'foliage');
    expect(hd.stats.tubeTriangles).toBe(HIGH_TUBE);
    expect(hd.stats.fanLeafCards, 'fan 组空——fan 叶卡恒 0（跨档）').toBe(0);
    expect(hd.stats.caulineLeafCards).toBe(HIGH_CAULINE);
    expect(hd.stats.flowerCards).toBe(HIGH_FLOWER);
    expect(hd.stats.budPointCards, '蕾人口 = High 全量 49（posHash 门与档位无关——候选生成同源）').toBe(BUD_HIGH);
    expect(hd.stats.tubeTriangles + (HIGH_CAULINE + HIGH_FLOWER) * 2, 'High default 总面 = 616 ⊂ 草本带 ≤ 2000（族内结构性上限谱 218〔zeph〕< 462〔hosta〕< 616 新高——茎生体体量主体层 + 密簇序双大账目）').toBe(TOTAL_HIGH_DEFAULT);
    expect(hf.stats.tubeTriangles + hf.stats.caulineLeafCards * 2, 'High foliage 总面 = 296（管 200 恒在 + 茎生叶 48——双卡总面互异型的管面恒等例外项）').toBe(TOTAL_HIGH_FOLIAGE);
    expect(md.stats.tubeTriangles, 'Mid 管拓扑不降 = 200（Mid 568 带内——降管无预算对价仅损粗茎圆度）').toBe(MID_TUBE);
    expect(md.stats.caulineLeafCards, 'Mid 茎生叶 = 奇偶位掩码 24/48（c%2<1——每对保一侧、十字两侧交替代表）').toBe(MID_CAULINE);
    expect(md.stats.flowerCards, 'Mid 花点 = High 花点全量恒等 160（花卡不掩码——观花资产判例：冷粉平顶序冠 Mid 延续）').toBe(HIGH_FLOWER);
    expect(md.stats.budPointCards, 'Mid 蕾人口 = 49（花点全量 ⇒ 门人口同 High）').toBe(BUD_HIGH);
    expect(md.stats.tubeTriangles + (MID_CAULINE + HIGH_FLOWER) * 2, 'Mid default 总面 = 568 ⊂ [400, 600] 带内（掩码带内收口——Step 1 裁定 7 带内档）').toBe(TOTAL_MID_DEFAULT);
    expect(mf.stats.tubeTriangles + mf.stats.caulineLeafCards * 2, 'Mid foliage 总面 = 248（越下界结构性记档——管面保留型 foliage 族内首例）').toBe(TOTAL_MID_FOLIAGE);
    expect(mf.stats.flowerCards, 'Mid foliage 恒零花点（花序层关闭跨档）').toBe(0);
    expect(ld.stats.tubeTriangles, 'Low 管面 = 200 full 站点（band 地板判定制：降档 96 省 104 tri 但茎管 = 骨架〔粗茎 cm 级近景可见 + 4 竖线剪影 = 远读身份轴〕省面不成立——zeph 同判第三例）').toBe(LOW_TUBE);
    expect(ld.stats.caulineLeafCards, 'Low 茎叶柱壳 = 4 茎 × 交叉双竖壳 2 = 8').toBe(LOW_LEAF_SHELLS);
    expect(ld.stats.flowerCards, 'Low 花点壳化 = 32（k%5<1 真实花点位姿子集——序级色块远读承载观花判例的花点壳化档：单壳卡水平面侧视归零的差分否决）').toBe(LOW_FLOWER_SHELLS);
    expect(ld.stats.budPointCards, 'Low 蕾人口 = 壳化子集 8（32 壳点的 gate 计数）').toBe(BUD_LOW);
    expect(ld.stats.tubeTriangles + ld.stats.caulineLeafCards * 2 + ld.stats.flowerCards * 2, 'Low default 总面 = 280 ⊂ 草本带 [130, 300] 带内').toBe(TOTAL_LOW_DEFAULT);
    expect(lf.stats.tubeTriangles + lf.stats.caulineLeafCards * 2, 'Low foliage 总面 = 216 ⊆ [130, 300] 带内（族内 foliage Low 首次落带——管面保留 + 叶柱壳的结构性结果）').toBe(TOTAL_LOW_FOLIAGE);
    expect(lf.stats.flowerCards, 'Low foliage 恒零花点壳（花序层关闭跨档）').toBe(0);
  }, 60000);
});

describe('档间同源账目（发射省略不省略生成——茎场/簇表决策档间同源；管面双卡 × 三档六组合恒 200）', () => {
  it(`mid/low 的 fans / scapes / clusters / totalHeight 与 high 逐位全等（茎场生成不读档位——canopy 收割面跨档一致性；rng 六组合恒等 334 锁在 Structure 分件不重复计数循环）；管拓扑派生账 200 → 200 → 200（**双卡 × 三档六组合恒等零降档**——Mid 不降 + Low full 站点 band 地板判定制 + scapeClosesAtAlt 例外行的 foliage 管面恒在）`, () => {
    const high = buildSlot(0);
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      const r = buildSlot(0, level);
      expect(r.stats.fans, `${level} fan 场应与 High 同源（空表）`).toEqual(high.stats.fans);
      expect(r.stats.scapes, `${level} 茎场应与 High 同源（候选生成不读档位）`).toEqual(high.stats.scapes);
      expect(r.stats.clusters, `${level} 簇表应与 High 同源（Low 叶柱壳 = 茎场驱动的前提）`).toEqual(high.stats.clusters);
      expect(r.stats.totalHeight, `${level} 整株高应与 High 同源`).toBeCloseTo(high.stats.totalHeight, 12);
      expect(r.stats.tubeTriangles, `${level} 管面应 = 发射计划派生值（三档恒 200——Mid 不降 + Low full 站点）`).toBe(HIGH_TUBE);
    }
    // 管面双卡 × 三档六组合恒等（scapeClosesAtAlt 例外行——两卡管组均恒在）
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        expect(buildSlot(0, level, preset).stats.tubeTriangles, `${level}/${preset} 管面应恒 200（基线 tubeTopology 双卡行同值——族首例非零 foliage 管行）`).toBe(HIGH_TUBE);
      }
    }
  }, 60000);

  it('Mid ⊂ High（茎生叶奇偶位掩码 + 花点全量）：Mid 存活卡 XZ 块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）；Mid/High 卡数比 default 184/208 ≈ 0.88 / foliage 24/48 = 0.50；Mid 花点 = High 花点全量（花卡不掩码）+ Mid 茎生叶 24（奇偶位掩码）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const high = buildSlot(0, 'high', preset);
      const mid = buildSlot(0, 'mid', preset);
      const highCards = high.stats.fanLeafCards + high.stats.caulineLeafCards + high.stats.flowerCards;
      const midCards = mid.stats.fanLeafCards + mid.stats.caulineLeafCards + mid.stats.flowerCards;
      expect(midCards, `${preset} Mid 应有存活卡`).toBeGreaterThan(0);
      const midXZ = leafCardXZ(mid);
      expect(midXZ.keys).toHaveLength(midCards);
      const highYByKey = new Map(leafCardXZ(high).keys.map((k, i) => [k, leafCardXZ(high).y0[i]!]));
      const missing = midXZ.keys.filter((k) => !highYByKey.has(k));
      expect(missing, `${preset} Mid 卡 XZ 应逐位 ⊂ High（失配 ${missing.length} 张——掩码子集语义）`).toHaveLength(0);
      const offset = midXZ.y0[0]! - highYByKey.get(midXZ.keys[0]!)!;
      for (let i = 0; i < midXZ.keys.length; i++) {
        const dy = midXZ.y0[i]! - highYByKey.get(midXZ.keys[i]!)!;
        if (Math.abs(dy - offset) > 1e-6) {
          expect(dy, `${preset} Mid/High 匹配卡 Y 差应恒为单一贴地平移常量 ${offset}`).toBe(offset);
        }
      }
      const ratio = midCards / highCards;
      if (preset === 'default') {
        expect(ratio, `default Mid/High 卡数比应 ⊂ [0.87, 0.89]（184/208——茎生叶掩码 24 + 花点 160 全量，实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.87);
        expect(ratio).toBeLessThanOrEqual(0.89);
        expect(mid.stats.flowerCards, 'default Mid 花点应 = High 全量 160（花卡不掩码——观花资产判例）').toBe(high.stats.flowerCards);
      } else {
        expect(ratio, `foliage Mid/High 卡数比应 = 0.50（24/48 掩码带——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.49);
        expect(ratio).toBeLessThanOrEqual(0.51);
      }
    }
  }, 60000);
});

describe('Low 壳卡（双卡分源壳模式——per 茎交叉双竖茎叶柱壳 ∥ 花点壳化 ∥ 管面两卡恒在；花点壳化 k%5<1 真实位姿子集）', () => {
  it('Low 壳卡 uv 契约：茎叶柱壳 v ⊂ 茎生叶域 [3.0, 5.95]（8 块——u = 横向空间坐标 {0,1}，与 High 茎生叶烘焙卡同契约——档间 SDF 同消费）+ 花点壳 v ⊂ 花点域 [7.0, 9.95]（32 块——u = 横向空间坐标，统计卡位点阵语义）+ aLeafRand 同卡 6 顶点同值 ∈ [0,1) + aBend 根→尖非降 + 管组恒 0 + 绕向 +1', () => {
    const r = buildSlot(0, 'low', 'default');
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const bend = r.geometry.getAttribute('aBend');
    const pos = r.geometry.getAttribute('position');
    const nrm = r.geometry.getAttribute('normal');
    const card = r.geometry.groups[1]!;
    const uLayout = [0, 1, 1, 0, 1, 0] as const;
    let domainBad = 0;
    let uBad = 0;
    let bendBad = 0;
    let windingBad = 0;
    let shells = 0;
    let leafShells = 0;
    let flowerShells = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      shells++;
      const vRoot = uv.array[base * 2 + 1]!;
      const isFlower = vRoot >= 7.0;
      if (isFlower) {
        flowerShells++;
      } else {
        leafShells++;
      }
      const cardRand = rand.array[base]!;
      if (cardRand < 0 || cardRand >= 1) uBad++; // 壳卡 posHash ∈ [0,1)
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        const u = uv.array[(base + k) * 2]!;
        if (isFlower) {
          if (v < 7.0 - 1e-6 || v > 9.95 + 1e-6) domainBad++; // 花点壳 = 花点域
        } else {
          if (v < 3.0 - 1e-6 || v > 5.95 + 1e-6) domainBad++; // 茎叶柱壳 = 茎生叶域
        }
        if (Math.abs(u - uLayout[k]) > 1e-9) uBad++; // u = 横向空间坐标
        if (rand.array[base + k]! !== cardRand) uBad++;
      }
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) bendBad++;
      for (const [a, b, c] of [[0, 1, 2], [3, 4, 5]] as const) {
        const ax = pos.array[(base + a) * 3]!;
        const ay = pos.array[(base + a) * 3 + 1]!;
        const az = pos.array[(base + a) * 3 + 2]!;
        const e1x = pos.array[(base + b) * 3]! - ax;
        const e1y = pos.array[(base + b) * 3 + 1]! - ay;
        const e1z = pos.array[(base + b) * 3 + 2]! - az;
        const e2x = pos.array[(base + c) * 3]! - ax;
        const e2y = pos.array[(base + c) * 3 + 1]! - ay;
        const e2z = pos.array[(base + c) * 3 + 2]! - az;
        const wx = e1y * e2z - e1z * e2y;
        const wy = e1z * e2x - e1x * e2z;
        const wz = e1x * e2y - e1y * e2x;
        const len = Math.hypot(wx, wy, wz) || 1;
        const dot =
          (wx * nrm.array[(base + a) * 3]! + wy * nrm.array[(base + a) * 3 + 1]! + wz * nrm.array[(base + a) * 3 + 2]!) / len;
        if (dot <= 0.99) windingBad++;
      }
    }
    expect(shells, 'Low 壳卡块计数应 = 茎叶柱壳 8 + 花点壳 32 = 40').toBe(LOW_LEAF_SHELLS + LOW_FLOWER_SHELLS);
    expect(leafShells, 'Low 茎叶柱壳应 = 4 茎 × 2').toBe(LOW_LEAF_SHELLS);
    expect(flowerShells, 'Low 花点壳应 = 32（k%5<1——每序 8/40 位姿子集）').toBe(LOW_FLOWER_SHELLS);
    expect(domainBad, 'Low 壳卡 v 域应二分 ⊂ 茎生叶域 ∥ 花点域').toBe(0);
    expect(uBad, 'Low 壳卡 u 语义应 = 横向空间坐标 + aLeafRand 同卡同值').toBe(0);
    expect(bendBad, 'Low 壳卡 aBend 应根→尖非降').toBe(0);
    expect(windingBad, 'Low 壳卡两三角 winding·normal 应恒 +1（014.10 绕向回归锁）').toBe(0);
    const tube = r.geometry.groups[0]!;
    let badZero = 0;
    for (let i = tube.start; i < tube.start + tube.count; i++) {
      if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
    }
    expect(badZero, 'Low 管组 aLeafRand/aBend 应恒 0').toBe(0);
  }, 30000);

  it('Low 花点壳位姿子集（k%5<1 零重派生——档间位姿一致）：Low 花点壳 XZ 块逐位 ∈ High 花点卡集（真实花点位姿子集——非壳卡重造；Y 差 = 单一贴地平移常量）+ 蕾人口壳化子集 ⊂ High 蕾人口', () => {
    const high = buildSlot(0, 'high', 'default');
    const low = buildSlot(0, 'low', 'default');
    const flowerXZ = (r: HylotelephiumGeometryResult): { keys: string[]; y0: number[] } => {
      const leaf = r.geometry.groups[1]!;
      const pos = r.geometry.getAttribute('position');
      const uv = r.geometry.getAttribute('uv');
      const keys: string[] = [];
      const y0: number[] = [];
      for (let base = leaf.start; base < leaf.start + leaf.count; base += 6) {
        if (uv.array[base * 2 + 1]! < 7.0) continue;
        const nums: number[] = [];
        for (let v = 0; v < 6; v++) nums.push(pos.array[(base + v) * 3]!, pos.array[(base + v) * 3 + 2]!);
        keys.push(nums.join(','));
        y0.push(pos.array[base * 3 + 1]!);
      }
      return { keys, y0 };
    };
    const hi = flowerXZ(high);
    const lo = flowerXZ(low);
    expect(hi.keys, 'High 花点块应 = 160').toHaveLength(HIGH_FLOWER);
    expect(lo.keys, 'Low 花点壳块应 = 32').toHaveLength(LOW_FLOWER_SHELLS);
    const hiSet = new Set(hi.keys);
    expect(lo.keys.filter((k) => !hiSet.has(k)), 'Low 花点壳 XZ 应逐位 ⊂ High 花点集（真实位姿子集零重派生）').toHaveLength(0);
    expect(low.stats.budPointCards, 'Low 蕾人口 ⊆ High 蕾人口（壳化子集的 gate 计数）').toBeLessThanOrEqual(high.stats.budPointCards);
  }, 60000);

  it('Low 双卡几何互异 = 花点壳差（观花资产 Low 互异草本第六例——default 茎叶柱壳 + 花点壳 32 vs foliage 叶柱壳 only）：两卡茎叶柱壳同簇同量（茎场不读 preset）+ 管面两卡恒 200（例外行——vs 先例管组人口差）+ position 互异', () => {
    const low = buildSlot(0, 'low', 'default');
    const lowFoliage = buildSlot(0, 'low', 'foliage');
    expect(low.stats.tubeTriangles, 'Low default 管面 = 200（full 站点）').toBe(LOW_TUBE);
    expect(lowFoliage.stats.tubeTriangles, 'Low foliage 管面应恒 200（scapeClosesAtAlt 例外行——管组两卡同在非人口差）').toBe(LOW_TUBE);
    expect(low.geometry.groups, 'Low default 应恰 2 组').toHaveLength(2);
    expect(lowFoliage.geometry.groups, 'Low foliage 应恰 2 组').toHaveLength(2);
    expect(low.stats.caulineLeafCards, 'Low 双卡茎叶柱壳应同簇同量（茎场不读 preset）').toBe(lowFoliage.stats.caulineLeafCards);
    expect(
      low.geometry.getAttribute('position').array.length !== (lowFoliage.geometry.getAttribute('position').array as ArrayLike<number>).length ||
        !arraysEqual(
          low.geometry.getAttribute('position').array as ArrayLike<number>,
          lowFoliage.geometry.getAttribute('position').array as ArrayLike<number>,
        ),
      'Low 双卡 position 应互异（花点壳 32 的卡差位——presetSplitsGeometry 的 Low 侧语义，观花资产草本第六例）',
    ).toBe(true);
    expect(low.stats.flowerCards, 'Low default 花点壳 32 vs foliage 恒 0（花点壳的卡差位）').toBe(LOW_FLOWER_SHELLS);
    expect(lowFoliage.stats.flowerCards, 'Low foliage 恒零花点壳').toBe(0);
  }, 60000);

  it('Low 壳卡恒 ⊂ High bbox（档间轮廓连续——壳跨 ⊃ 茎生叶柱带 + 花点壳 = 真实顶位子集：Y 方向不涨出 High 顶）', () => {
    const high = buildSlot(0, 'high', 'default');
    const low = buildSlot(0, 'low', 'default');
    const hs = spanOf(high);
    const ls = spanOf(low);
    expect(ls.y, `Low 总高 ${ls.y.toFixed(4)} 应 ≤ High 总高 ${hs.y.toFixed(4)} × 1.05（壳跨 ⊃ 叶柱带 + 顶位花点壳子集——Y 轮廓连续）`).toBeLessThanOrEqual(hs.y * 1.05);
    expect(ls.y, 'Low 总高应 ≥ High 总高 × 0.95（不塌陷）').toBeGreaterThanOrEqual(hs.y * 0.95);
  }, 60000);
});

/** 数组逐位相等工具（双卡互异判定的互补面） */
function arraysEqual(a: ArrayLike<number>, b: ArrayLike<number>): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

describe('Mid/Low 确定性（同 seed 同档同卡源逐位复现）', () => {
  it('mid/low × 双卡两次构建 position/aBend/aLeafRand 逐位相等、stats 全等（assertBuildDeterminism 承载）', () => {
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      for (const preset of ['default', 'foliage'] as const) {
        const a = buildSlot(0, level, preset);
        const b = buildSlot(0, level, preset);
        assertBuildDeterminism('hylotelephium', {
          attrArrays: {
            position: a.geometry.getAttribute('position').array as ArrayLike<number>,
            aBend: a.geometry.getAttribute('aBend').array as ArrayLike<number>,
            aLeafRand: a.geometry.getAttribute('aLeafRand').array as ArrayLike<number>,
          },
          stats: a.stats,
        }, {
          attrArrays: {
            position: b.geometry.getAttribute('position').array as ArrayLike<number>,
            aBend: b.geometry.getAttribute('aBend').array as ArrayLike<number>,
            aLeafRand: b.geometry.getAttribute('aLeafRand').array as ArrayLike<number>,
          },
          stats: b.stats,
        });
      }
    }
  }, 60000);
});

describe('8 槽 × 3 档 × 双卡横扫（48 组合——结构计数跨槽恒等 ⇒ 全组合同值；herbFamilyHarness 承载：预算带对账〔bandPolicy 按卡分——default 全带 / foliage mid measured-only + low band 首例〕/ 组合结构健康 / 档间轮廓连续比率带 / 结构均匀性 / meta 声明面自洽）', () => {
  it(`总面全表基线对账（16 键实测 vs herb-engineering-baseline——期望值唯一源；hylotelephium default 全键 [${TOTAL_HIGH_DEFAULT}, ${TOTAL_MID_DEFAULT}, ${TOTAL_LOW_DEFAULT}] ∥ foliage [${TOTAL_HIGH_FOLIAGE}, ${TOTAL_MID_FOLIAGE}, ${TOTAL_LOW_FOLIAGE}]；High default 616 ⊂ 草本带 ≤ 2000（族内结构性上限谱新高），Mid default 568 ⊆ [400, 600] 带内（掩码带内档）/ Low default 280 ⊆ [130, 300] 带内；foliage 296/248 越下界 measured-only（管面保留型首例）+ Low foliage 216 ⊆ [130, 300] 带内〔band 首例〕）+ 每组合每档 assertSweepComboHealth（恰 2 组 + 组账守恒 + minY 贴地 + 法线有限）+ 档间比率带（assertSpanRatioBandAgainstBaseline）+ 结构均匀性（assertStructuralUniformityAgainstBaseline）；meta.triangleCount = ${META_TRIANGLE_COUNT}（Step 3a 实测常量——入口对账归入口测试件）`, () => {
    const combos: string[] = [];
    const measuredTotals: HerbTotalsMap = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const key = `${slot}/${preset}`;
        const row: [number, number, number] = [0, 0, 0];
        const spans = {} as Record<ProceduralLevel, { xz: number; y: number; minY: number }>;
        for (const level of LEVELS) {
          const r = buildSlot(slot, level, preset);
          const cardTris = r.geometry.groups[1]!.count / 3;
          row[LEVELS.indexOf(level)] = r.stats.tubeTriangles + cardTris;
          const nrm = r.geometry.getAttribute('normal');
          let nonFinite = 0;
          for (let i = 0; i < nrm.array.length; i++) if (!Number.isFinite(nrm.array[i])) nonFinite++;
          spans[level] = spanOf(r);
          assertSweepComboHealth({
            tag: `${key} ${level}/${preset}`,
            groupCount: r.geometry.groups.length,
            group0MaterialIndex: r.geometry.groups[0]!.materialIndex,
            group1MaterialIndex: r.geometry.groups[1]!.materialIndex,
            group0Tris: r.geometry.groups[0]!.count / 3,
            tubeTris: r.stats.tubeTriangles,
            group1Tris: cardTris,
            cardCount: r.stats.fanLeafCards + r.stats.caulineLeafCards + r.stats.flowerCards,
            minY: spans[level]!.minY,
            nonFiniteNormals: nonFinite,
          });
        }
        measuredTotals[key] = row;
        combos.push(key);
        // 档间轮廓连续（比率带——档间身份一致「同一丛远近都是那丛」；管三档恒 +
        // 花点壳化顶位 + hx 基壳宽幅吞并茎叶柱真实水平外沿）
        assertSpanRatioBandAgainstBaseline('hylotelephium', { high: spans.high!, mid: spans.mid!, low: spans.low! }, key);
      }
    }
    expect(combos, '横扫断言面非空（8 槽 × 双卡 16 组合每组合均已断言）').toHaveLength(16);
    assertStructuralUniformityAgainstBaseline('hylotelephium', measuredTotals);
    assertTriSweepAgainstBaseline('hylotelephium', measuredTotals, META_TRIANGLE_COUNT);
  }, 300000);
});
