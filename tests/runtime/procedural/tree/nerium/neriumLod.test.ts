/**
 * tests/runtime/procedural/tree/nerium/neriumLod.test.ts —— 夹竹桃 LOD 三档几何
 * 不变量测试（T014.12 Step 3a 恢复轮补件——分件组织对称 syringaLod 先例；
 * **族级断言走 shrubFamilyHarness**——总面预算带 / w-h 族带 / 档间容差 / 皮面
 * 三档跨槽恒等的族级语义经 harness 消费〔nerium 基线成员行回填前 = 新成员路径：
 * 预算带 + familyEnvelope 容差 + familyBand 带必测、全表数值锁待回填升档〕；
 * 本地快照 = Step 3a 探针实测 2026-10-19〔三轮收档后 + 恢复轮复核〕；规范种子
 * morphSeedOf；**Mid 掩码 j%2<1 = 9 选 5 = 56%（两卡种同掩码——置换守恒型双卡
 * ：default 轮生叶 + 朵级花卡与 foliage 全轮生叶同掩码 ⇒ Mid/High 卡数比两卡
 * 一致；**花位末 n 位段 ⊇ j = K−1 = 8 ⊂ 偶数集恒入选 = 花身份 Mid 延续——
 * K9 奇数组同判**〔nandina K3 / hibiscus K9 / rosa K7 同判例——vs syringa K10
 * 的 j8 单序位：本资产每入门簇 n ∈ {4,…,8} 朵 ⇒ Mid 花 = High 花的偶数位子集
 * 而非恒等——簇人口 > 1 的 Mid 减载谱位〕〕+ Low 双卡分源壳模式（default 朵级
 * 花面壳卡隔簇访问〔红粉花远读唯一承载——观花资产花面壳卡判例第六例〕∥ 两卡
 * 同隔簇横展叶壳 stride 2）= 本资产口径**）。
 *
 * **预算对账（三档全落带无越带记档；48 组合全横扫实测 2026-10-19 Step 3a
 * 探针——恢复轮复核一致）**：High 6770–8864 ≤ 20000（任务书预期带 ~6000–9800
 * 带内）/ Mid 2868–3928 ⊆ [2500, 5000] 全落带 / Low default 1186–1282 ∥
 * foliage 1168–1248 ⊆ [800, 1600] 全落带（48 组合预算带断言——harness 新成员
 * 路径 band/band 全带断言）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildNeriumGeometry 三档 × 双卡，与资产
 * 入口契约〔收尾 Step 对账〕互补——本文件锁「档间不变量怎么成立」）：
 * - High 逐位不动：缺省调用（profile + level + preset 三缺省）= 显式 'high' +
 *   'default' 逐位相等；slot-0 皮面 3252 / 总面 7750 快照延续（rng 消费 36813
 *   六组合锁在 neriumStructure 分件**——本件不重复计数循环，档间恒等的账目面
 *   在此锁）；**双卡总面同值**（置换守恒——花卡 1:1 置换伴生叶 ⇒ 总面与
 *   preset 无关的结构性保证）；
 * - 档间同源账目（发射省略不省略消费）：mid/low 的 stems / levelBranches /
 *   levelMeanStartRadius / l1AttachYs / clusters / clustersCulled / channels /
 *   cardCandidates / q 分桶 / 通透账与 high 逐位全等；**皮拓扑派生账
 *   3252→876→492**（Mid = 基盖 36 + 基干 216 + L1 240 + L2 384〔L3/L4 不发射
 *   + 隔 1 抽 1〕；Low = 36 + 216 + 240〔基干 + L1 极简管〕）；双卡骨架同源 +
 *   **Low 双卡几何互异**（花面壳卡人口差——第五例）；
 * - **Mid ⊂ High（两卡种同掩码）**：Mid 存活卡 XZ 块逐位 ∈ High + Mid/High
 *   卡数比 ⊂ [0.50, 0.62]（5/9 掩码带 j%2<1）；**Mid 花 = High 花的偶数位子集
 *   **（0 < Mid 花 < High 花——末 n 位段偶数位减载 + j8 恒入选 = 花身份 Mid
 *   延续的账目面〔档位语义详锁在 neriumStructure 分件 Mid 花身份延续条——
 *   本件锁档间子集关系〕）；
 * - Low 壳卡账目（**双卡分源壳模式**）：两卡同隔簇（stride 2）横展叶壳 =
 *   入选簇 × 2（交叉双横卡——窄长放射叶幕的水平剪影）+ **default 朵级花面
 *   壳卡 = 入选 L4 枝端簇（isTip + q≥0.72 门）隔簇访问命中**（slot-0 实测
 *   18 朵——红粉花远读承载判例第六例）+ 组 1 三角守恒 + 皮 492 + **Low 双卡
 *   几何互异**（花面壳卡人口差——两卡叶壳同簇同量、花壳 default-only ⇒
 *   position 数组互异 + foliage 恒零花卡）+ 壳卡 uv 双域契约（叶壳 = 叶域 +
 *   u 横向空间坐标 / **花面壳 = 花域 + u = 卡心横向锚 s_c = aLeafRand 同值
 *   〔T014.10R——High 花卡同派生源同锚定，signed 实数；vs syringa 序壳
 *   shellCardRandOf 相位的差分〕**）+ aLeafRand 同卡同值 + aBend 根→尖非降
 *   + 花面壳卡绕向回归锁；
 * - 面数全表（8 槽 × 3 档 × 双卡 48 组合）+ 预算对账（harness——High ≤
 *   20000 / Mid ⊆ [2500, 5000] / Low ⊆ [800, 1600] 三档全落带）；组合结构
 *   健康（恰 2 组 + 组账守恒 + minY 贴地 + 法线有限）；档间 bbox 轮廓连续
 *   （familyEnvelope 包络——新成员起步容差〔实测 maxima Δmid ≈ 0.101 /
 *   ΔlowH ≈ 0.280 / ΔlowW ≈ 0.334〕）；High w/h ⊆ 族带 [0.74, 1.22]
 *   （familyBand——实测 0.786–1.209 无越带槽；Structure 分件同款带锁）；
 *   presets 族级断言（D44 非空 + default 居首）；meta.triangleCount =
 *   slot-0 High default（本地快照 7750）；法线三档有限无 NaN。
 * 边界：构建产物 afterEach 统一 dispose；48 次构建集中在横扫单测内复用。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildNeriumGeometry } from '../../../../../src/runtime/procedural/tree/nerium/neriumGeometry';
import type { NeriumGeometryResult } from '../../../../../src/runtime/procedural/tree/nerium/neriumGeometry';
import { NERIUM_CARD_PRESETS, NERIUM_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/nerium/neriumShapeProfile';
import type { NeriumCardPresetId } from '../../../../../src/runtime/procedural/tree/nerium/neriumShapeProfile';
import { createGeometryTracker, leafCardXZ, spanOf } from '../../../../support/procedural-tree/geometryHarness';
import {
  assertPresetsAgainstBaseline,
  assertSpanContinuityAgainstBaseline,
  assertSweepComboHealth,
  assertTriSweepAgainstBaseline,
  assertWhBandAgainstBaseline,
} from '../../../../support/procedural-tree/shrubFamilyHarness';
import type { ShrubTotalsMap } from '../../../../support/procedural-tree/shrubFamilyHarness';

const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
const ASSET_ID = 'asset_shrub_nerium';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** 皮拓扑三档快照（发射计划派生账：High = 基盖 36 + 基干 432 + L1 480 + L2
 *  576 + L3 576 + L4 1152〔segs 6 档〕；Mid = 36 + 216 + 240 + 384〔L3/L4
 *  不发射 + 隔 1 抽 1〕；Low = 36 + 216 + 240〔基干 + L1 极简管〕——
 *  lodPlanFor 模块头对账；本地快照，基线成员行回填后经 harness 升档数值锁） */
const BARK_TRIS_HIGH = 3252;
const BARK_TRIS_MID = 876;
const BARK_TRIS_LOW = 492;
/** slot-0 High/Mid 总面快照（High = 皮 3252 + (轮生叶 2032 + 花卡 217)×2 =
 *  7750——双卡同值〔置换守恒〕；Mid = 皮 876 + (轮生叶 1132 + 花卡 118)×2 =
 *  3376；rng 六组合恒等锁在 neriumStructure 分件，本件不重复计数循环） */
const TOTAL_HIGH_DEFAULT = 7750;
const MID_LEAF_DEFAULT = 1132;
const MID_FLOWER_DEFAULT = 118;
const TOTAL_MID = 3376;
/** slot-0 Low 账目快照（隔簇 stride 2：356 簇 → 入选 178 × 交叉双横壳 = 356
 *  叶壳；default 花面壳 = 门基 40 的隔簇访问命中 18——红粉花远读承载） */
const LOW_VISITED = 178;
const LOW_LEAF_SHELLS = 356;
const LOW_FLOWER_SHELLS = 18;
/** 8 槽 × 3 档 × 双卡 48 组合总面实测带（Step 3a 探针 2026-10-19——恢复轮
 *  复核一致；High 6770–8864〔slot-6 疏端 ↔ slot-7 丰满端〕/ Mid 2868–3928 /
 *  Low default 1186–1282 ∥ foliage 1168–1248〔Low 双卡互异 = 花面壳人口〕） */
const HIGH_TOTAL_MIN = 6770;
const HIGH_TOTAL_MAX = 8864;
const MID_TOTAL_MIN = 2868;
const MID_TOTAL_MAX = 3928;
const LOW_TOTAL_MIN = 1168;
const LOW_TOTAL_MAX = 1282;
/** presets 声明面（资产入口 meta 归收尾 Step——preset id 表自 profile 切换表
 *  键导出，D44 族级断言消费口径） */
const PRESET_IDS = Object.keys(NERIUM_CARD_PRESETS).sort((a, b) =>
  a === 'default' ? -1 : b === 'default' ? 1 : a.localeCompare(b),
) as NeriumCardPresetId[];

const { track, disposeAll } = createGeometryTracker<NeriumGeometryResult>();

/** 槽位构建（seed + 槽 profile + 档位 + 卡源——与资产路径 profileForSeed 同路由口径） */
function buildSlot(
  slot: number,
  level: ProceduralLevel = 'high',
  preset: NeriumCardPresetId = 'default',
): NeriumGeometryResult {
  return track(
    buildNeriumGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      NERIUM_SHAPE_PROFILES[Math.min(slot, NERIUM_SHAPE_PROFILES.length - 1)]!,
      level,
      preset,
    ),
  );
}

afterEach(() => {
  disposeAll();
});

describe('High 逐位不动（缺省档回归锁）', () => {
  it('缺省调用（profile + level + preset 三缺省）= 显式 high + default：position/aBend/aLeafRand 数组与 stats 逐位全等（无新顶点属性——冻结接口三档零新顶点属性）', () => {
    const a = track(buildNeriumGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
    expect(a.stats).toEqual(b.stats);
  }, 60000);

  it(`slot-0 皮面 ${BARK_TRIS_HIGH} / 总面 ${TOTAL_HIGH_DEFAULT} 快照延续（High 快照口径；rng 消费 36813 六组合恒等锁在 neriumStructure 分件——档间恒等的 rng 面不在此重复）；High 双卡总面同值（置换守恒——花卡 1:1 置换伴生叶 ⇒ 总面与 preset 无关，vs cercis 减载型互异的差分）`, () => {
    const d = buildSlot(0);
    const f = buildSlot(0, 'high', 'foliage');
    expect(d.stats.barkTriangles).toBe(BARK_TRIS_HIGH);
    expect(d.stats.barkTriangles + d.stats.leafTriangles + d.stats.flowerTriangles).toBe(TOTAL_HIGH_DEFAULT);
    expect(f.stats.barkTriangles + f.stats.leafTriangles, 'foliage 总面应与 default 同值（置换守恒型双卡——对账不变量 foliage.leaf = default.leaf + flower 的总面侧）').toBe(TOTAL_HIGH_DEFAULT);
  }, 60000);
});

describe('档间 × 卡源间同源账目（发射省略不省略消费——骨架/簇位/卡候选决策档间同源）', () => {
  it(`mid/low 的 stems / levelBranches / levelMeanStartRadius / l1AttachYs / clusters / clustersCulled / channels / cardCandidates / q 分桶 / 通透账与 high 逐位全等；皮拓扑派生账 3252→876→492（Mid = 基盖 36+基干 216+L1 240+L2 384〔L3/L4 不发射 + 隔 1 抽 1〕/ Low = 36+216+240〔基干 + L1 极简管〕——模块头发射计划对账）`, () => {
    const high = buildSlot(0);
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      const r = buildSlot(0, level);
      expect(r.stats.stems, `${level} 干记录应与 High 同源（发射省略不改骨架决策）`).toEqual(high.stats.stems);
      expect(r.stats.levelBranches, `${level} 枝级展开应与 High 同源`).toEqual(high.stats.levelBranches);
      expect(r.stats.levelMeanStartRadius, `${level} 逐级起径应与 High 同源`).toEqual(high.stats.levelMeanStartRadius);
      expect(r.stats.l1AttachYs, `${level} 首分枝挂点应与 High 同源`).toEqual(high.stats.l1AttachYs);
      expect(r.stats.clusters, `${level} 簇位表应与 High 同源（Low 叶壳 = High 簇位表驱动的前提）`).toEqual(high.stats.clusters);
      expect(r.stats.clustersCulled, `${level} 簇剔除账目应与 High 同源`).toBe(high.stats.clustersCulled);
      expect(r.stats.channels, `${level} 通道线段表应与 High 同源`).toEqual(high.stats.channels);
      expect(r.stats.cardCandidates, `${level} 卡候选数应与 High 同源`).toBe(high.stats.cardCandidates);
      expect(r.stats.qCandidates, `${level} q 候选分桶应与 High 同源`).toEqual(high.stats.qCandidates);
      expect(r.stats.qSurvived, `${level} q 存活分桶应与 High 同源`).toEqual(high.stats.qSurvived);
      expect(r.stats.channelRejects, `${level} 通透账应与 High 同源`).toBe(high.stats.channelRejects);
      expect(r.stats.gradientRejects).toBe(high.stats.gradientRejects);
      expect(r.stats.barkTriangles, `${level} 皮面应 = 发射计划派生值`).toBe(level === 'mid' ? BARK_TRIS_MID : BARK_TRIS_LOW);
    }
  }, 60000);

  it('双卡骨架同源（同档 default/foliage 的 stems/clusters/channels/cardCandidates/通透账全等——rng 恒等的账目面；皮组逐位相等锁在 neriumStructure 分件）+ **Low 双卡几何互异**（花面壳卡人口差——两卡叶壳同簇同量〔隔簇 stride 2 交叉双横壳〕、花壳 default-only ⇒ position 互异 = presetSplitsGeometry 的 Low 侧语义第五例；观花资产红粉花冠混相无叶色承载位 ⇒ 花域壳卡唯一承载——hibiscus/rosa/杜鹃/栀子/紫丁香后第五例；壳卡零 rng ⇒ Low 双卡 rng 消费仍逐位恒等〔36813 锁在 Structure 分件〕）', () => {
    const high = buildSlot(0);
    const highFoliage = buildSlot(0, 'high', 'foliage');
    expect(highFoliage.stats.stems, '双卡干记录应同源（同 rng 流）').toEqual(high.stats.stems);
    expect(highFoliage.stats.clusters, '双卡簇位表应同源（簇位表不读 preset）').toEqual(high.stats.clusters);
    expect(highFoliage.stats.channels, '双卡通道表应同源').toEqual(high.stats.channels);
    expect(highFoliage.stats.cardCandidates, '双卡候选数应同源').toBe(high.stats.cardCandidates);
    expect(highFoliage.stats.channelRejects).toBe(high.stats.channelRejects);
    const low = buildSlot(0, 'low');
    const lowFoliage = buildSlot(0, 'low', 'foliage');
    expect(lowFoliage.stats.clusters, 'Low 双卡簇位表应同源（叶壳数随簇表）').toEqual(low.stats.clusters);
    expect(lowFoliage.geometry.getAttribute('position').array, 'Low 双卡 position 应互异（花面壳卡人口差——presetSplitsGeometry 的 Low 侧语义第五例）').not.toEqual(low.geometry.getAttribute('position').array);
    expect(low.stats.flowerCards, 'Low default 花面壳卡应 > 0（红粉花远读承载判例第六例）').toBeGreaterThan(0);
    expect(lowFoliage.stats.flowerCards, 'Low foliage 应恒零花卡').toBe(0);
    expect(low.stats.leafCards, 'Low 双卡叶壳应同簇同量（隔簇 stride 2 交叉双横壳——叶壳人口不随卡源）').toBe(lowFoliage.stats.leafCards);
  }, 60000);
});

describe('Mid ⊂ High（两卡种同掩码 j%2<1 = 9 选 5——置换守恒型双卡的 Mid 语义）', () => {
  it('slot-0/6/7 × 双卡：Mid 存活卡 XZ 位置块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）、Mid/High 卡数比 ⊂ [0.50, 0.62]（5/9 掩码带 j%2<1——轮生叶与花卡同掩码）；Mid 花 = High 花的偶数位子集（0 < Mid 花 < High 花——花位末 n 位段偶数位减载 + j8 ⊂ 偶数集恒入选 = 花身份 Mid 延续）；Mid 皮 876', () => {
    for (const slot of [0, 6, 7]) {
      for (const preset of ['default', 'foliage'] as const) {
        const high = buildSlot(slot, 'high', preset);
        const mid = buildSlot(slot, 'mid', preset);
        const highCards = high.stats.leafCards + high.stats.flowerCards;
        const midCards = mid.stats.leafCards + mid.stats.flowerCards;
        expect(midCards, `slot-${slot} ${preset} Mid 应有存活卡`).toBeGreaterThan(0);
        const ratio = midCards / highCards;
        // 逐位子集（XZ 口径）：Mid 每张卡 6 顶点 XZ 块在 High 卡集中逐位存在；匹配对
        // Y 差恒为同一常量（= 档间 minY 贴地平移差——掩码只减载卡不改保留卡几何）
        const midCardsXZ = leafCardXZ(mid);
        expect(midCardsXZ.keys).toHaveLength(midCards);
        const highCardsXZ = leafCardXZ(high);
        const highYByKey = new Map(highCardsXZ.keys.map((k, i) => [k, highCardsXZ.y0[i]!]));
        const missing = midCardsXZ.keys.filter((k) => !highYByKey.has(k));
        expect(missing, `slot-${slot} ${preset} Mid 卡 XZ 应逐位 ⊂ High（失配 ${missing.length} 张——掩码子集语义）`).toHaveLength(0);
        const offset = midCardsXZ.y0[0]! - highYByKey.get(midCardsXZ.keys[0]!)!;
        for (let i = 0; i < midCardsXZ.keys.length; i++) {
          const dy = midCardsXZ.y0[i]! - highYByKey.get(midCardsXZ.keys[i]!)!;
          if (Math.abs(dy - offset) > 1e-6) {
            expect(dy, `slot-${slot} ${preset} Mid/High 匹配卡 Y 差应恒为单一贴地平移常量 ${offset}`).toBe(offset);
          }
        }
        expect(Math.abs(offset), `slot-${slot} ${preset} 档间贴地平移差应 ≤ 20mm`).toBeLessThanOrEqual(0.02);
        expect(ratio, `slot-${slot} ${preset} Mid/High 卡数比应 ⊂ [0.50, 0.62]（5/9 掩码带——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.5);
        expect(ratio).toBeLessThanOrEqual(0.62);
        if (preset === 'default') {
          expect(mid.stats.flowerCards, `slot-${slot} default Mid 花卡应 > 0（j8 ⊂ 偶数集恒入选——每入门簇 ≥ 1 朵 Mid 存活的花身份 Mid 延续）`).toBeGreaterThan(0);
          expect(mid.stats.flowerCards, `slot-${slot} default Mid 花卡应 < High（末 n 位段 {4,…,8} 朵的偶数位子集——簇人口 > 1 的 Mid 减载谱位，vs syringa j8 单序位的 Mid = High 恒等）`).toBeLessThan(high.stats.flowerCards);
        }
        expect(mid.stats.barkTriangles, `slot-${slot} ${preset} Mid 皮拓扑应降至 876`).toBe(BARK_TRIS_MID);
      }
    }
  }, 120000);

  it(`slot-0 Mid 分项快照：轮生叶 ${MID_LEAF_DEFAULT} + 花卡 ${MID_FLOWER_DEFAULT}（总面 ${TOTAL_MID}——双卡同值：置换守恒的 Mid 侧）；Mid/High 比两卡一致（同掩码的结构性保证）`, () => {
    const d = buildSlot(0, 'mid');
    const f = buildSlot(0, 'mid', 'foliage');
    expect(d.stats.leafCards, 'slot-0 Mid default 轮生叶应 = 快照 1132').toBe(MID_LEAF_DEFAULT);
    expect(d.stats.flowerCards, 'slot-0 Mid default 花卡应 = 快照 118（High 217 的偶数位子集）').toBe(MID_FLOWER_DEFAULT);
    expect(d.stats.barkTriangles + d.stats.leafTriangles + d.stats.flowerTriangles, 'slot-0 Mid 总面应 = 快照 3376').toBe(TOTAL_MID);
    expect(f.stats.barkTriangles + f.stats.leafTriangles, 'slot-0 Mid foliage 总面应与 default 同值（置换守恒的 Mid 侧）').toBe(TOTAL_MID);
    expect(f.stats.leafCards, 'Mid foliage 轮生叶应 = Mid default 轮生叶 + 花卡（置换守恒的 Mid 侧）').toBe(
      d.stats.leafCards + d.stats.flowerCards,
    );
    expect((d.stats.leafCards + d.stats.flowerCards) / 2249, 'Mid/High 卡数比应 ≈ 5/9（9 选 5 掩码带——High 全存活 2249）').toBeGreaterThan(0.5);
  }, 60000);
});

describe('Low 壳卡（双卡分源壳模式——两卡同隔簇横展叶壳 stride 2 ∥ default 朵级花面壳卡隔簇访问；竖向居中锚定）', () => {
  it(`Low 账目：两卡叶壳 = 入选簇 × 2（隔 2 簇 stride 交叉双横壳——slot-0 = ${LOW_VISITED} 簇 × 2 = ${LOW_LEAF_SHELLS}）；default flowerCards = 入选 L4 枝端簇〔isTip + q≥0.72 门〕中隔簇访问命中的子集（slot-0 实测 ${LOW_FLOWER_SHELLS}——红粉花远读承载）；组 1 三角 = (轮生叶壳 + 花面壳) × 2 + 皮 492；foliage 恒零花卡`, () => {
    for (const preset of ['default', 'foliage'] as const) {
      const r = buildSlot(0, 'low', preset);
      const visited = Math.ceil(r.stats.clusters.length / 2);
      expect(visited, 'slot-0 Low 入选簇数应 = 快照 178（隔簇 stride 2）').toBe(LOW_VISITED);
      expect(r.stats.leafCards, `slot-0 ${preset} Low 叶壳总数应 = 入选簇 × 2（隔簇交叉双横壳）`).toBe(LOW_LEAF_SHELLS);
      if (preset === 'default') {
        // 花面壳卡人口基 = **门基**（isTip + q≥0.72 门全过集——不依赖末 n 位存活：
        // 门过而末 n 位被密度场剔的枝端簇在 Low 仍发花壳〔杜鹃/栀子/紫丁香先例同构〕）
        // 的隔簇访问命中数
        const gated = new Set(r.stats.flowerGateClusters);
        const visitedGated = r.stats.clusters.filter((_, i) => i % 2 === 0 && gated.has(i)).length;
        expect(r.stats.flowerCards, `slot-0 default Low 花面壳卡应 = 入门簇隔簇访问命中数（门基——实测 ${visitedGated}）`).toBe(LOW_FLOWER_SHELLS);
        expect(visitedGated).toBe(LOW_FLOWER_SHELLS);
        const high = buildSlot(0, 'high', 'default');
        expect(r.stats.flowerCards, 'Low default 花面壳卡应 > 0 且 ≤ High 门基（红粉花保留 + 壳化收疏）').toBeGreaterThan(0);
        expect(r.stats.flowerCards).toBeLessThanOrEqual(high.stats.flowerGateClusters.length);
        // Low 花面壳卡簇仍全枝端（档间花位一致——同派生源 flowerFascicleOf）
        for (const ci of r.stats.flowerCardClusters) {
          expect(r.stats.clusters[ci]!.tip, `Low 花面壳卡簇 ${ci} 应 = 枝端簇`).toBe(true);
          expect(r.stats.clusters[ci]!.level, `Low 花面壳卡簇 ${ci} 应 = L4 末级`).toBe(3);
        }
      } else {
        expect(r.stats.flowerCards, 'Low foliage 恒零花卡').toBe(0);
      }
      expect(r.geometry.groups[1]!.count / 3, `${preset} Low 组 1 三角应 = (轮生叶壳 + 花面壳) × 2`).toBe(
        (r.stats.leafCards + r.stats.flowerCards) * 2,
      );
      expect(r.geometry.groups[0]!.count / 3, `${preset} Low 皮面应 = 492`).toBe(BARK_TRIS_LOW);
      expect(r.stats.clusterLeaves.reduce((s, n) => s + n, 0), `${preset} Low 逐簇叶账总和应 ≥ 壳卡数（花壳进簇账）`).toBeGreaterThanOrEqual(
        r.stats.leafCards,
      );
    }
  }, 60000);

  it('Low 壳卡 uv 双域契约：叶壳 v ⊂ [0.0, 2.97] + u = 卡内横向空间坐标 {0,1}（与 High 轮生叶烘焙卡同契约——档间 SDF 同消费）；**花面壳 v ⊂ [3.0, 5.95] + u = 卡心横向锚 s_c = aLeafRand 同值（T014.10R 单朵卡心锚定——Low 花面壳 = High 花卡同派生源同锚定〔signed 实数不定域——与 High 花卡双契约一致，vs syringa 序壳 shellCardRandOf 相位的差分〕）** + aLeafRand 同卡 6 顶点同值（叶壳 ∈ [0,1)）+ aBend 根→尖非降 + 皮组 rand/bend 恒 0', () => {
    const r = buildSlot(0, 'low', 'default');
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const bend = r.geometry.getAttribute('aBend');
    const card = r.geometry.groups[1]!;
    const uLayout = [0, 1, 1, 0, 1, 0] as const; // emitCardSpatial 顶点流 r0 r1 t1 | r0 t1 t0 的横向坐标布局
    let domainBad = 0;
    let uBad = 0;
    let bendBad = 0;
    let flowerShells = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const isFlowerShell = uv.array[base * 2 + 1]! >= 3.0;
      if (isFlowerShell) flowerShells++;
      const cardRand = rand.array[base]!;
      if (!isFlowerShell && (cardRand < 0 || cardRand >= 1)) uBad++; // 叶壳 rand ∈ [0,1)（花面壳 = signed 锚不定域）
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        const u = uv.array[(base + k) * 2]!;
        if (isFlowerShell) {
          if (v < 3.0 - 1e-6 || v > 5.95 + 1e-6) domainBad++; // 花面壳 = 花域（红粉花 Low 承载位）
          if (Math.abs(u - cardRand) > 1e-9) uBad++; // 花面壳 u = 卡心横向锚 s_c（与 aLeafRand 同源同值——014.10R 契约）
        } else {
          if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) domainBad++; // 叶壳 = 叶域
          if (Math.abs(u - uLayout[k]) > 1e-9) uBad++; // 叶壳 u = 横向空间坐标
        }
        if (rand.array[base + k]! !== cardRand) uBad++;
      }
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) bendBad++;
    }
    expect(domainBad, 'Low 壳卡 v 域应双域各归（叶壳叶域 / 花面壳花域——无域间隙混用）').toBe(0);
    expect(uBad, 'Low 壳卡 u 语义应按域分契（叶 = 横向空间坐标 / 花面壳 = 卡心横向锚）+ aLeafRand 同卡同值').toBe(0);
    expect(bendBad, 'Low 壳卡 aBend 应根→尖非降（同公式同常数——档间/卡源间一致面）').toBe(0);
    expect(flowerShells, 'Low default 花面壳块计数应 = stats.flowerCards').toBe(r.stats.flowerCards);
    const bark = r.geometry.groups[0]!;
    let badZero = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
    }
    expect(badZero, 'default Low 皮组 aLeafRand/aBend 应恒 0').toBe(0);
  }, 60000);

  it('Low 花面壳卡三角形绕向与法线一致：花面壳两三角 winding·normal = +1（014.10 修复轮回归锁——High 烘焙花卡同 flowerFascicleOf 派生源同判：发射序几何法线 = 属性法线 axis；横展叶壳（emitShellCardCentered→emitCardSpatial）对照同判全 +1）', () => {
    const r = buildSlot(0, 'low', 'default');
    const pos = r.geometry.getAttribute('position');
    const nrm = r.geometry.getAttribute('normal');
    const uv = r.geometry.getAttribute('uv');
    const card = r.geometry.groups[1]!;
    let flowerShells = 0;
    let flowerBad = 0;
    let leafBad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const isFlowerShell = uv.array[base * 2 + 1]! >= 3.0; // 花面壳 = 花域 v ∈ [3.0, 5.95]
      if (isFlowerShell) flowerShells++;
      // 两三角 (r0,r1,t1) = (0,1,2) / (r0,t1,t0) = (3,4,5)：发射序边叉积应与属性法线同向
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
        if (dot <= 0.99) {
          if (isFlowerShell) flowerBad++;
          else leafBad++;
        }
      }
    }
    expect(flowerShells, 'Low 花面壳块计数应 = stats.flowerCards（v ≥ 3.0 域判据）').toBe(r.stats.flowerCards);
    expect(flowerShells, '断言面非空防伪（slot-0 Low 花面壳实测 18）').toBeGreaterThan(0);
    expect(flowerBad, 'Low 花面壳卡两三角 winding·normal 应恒 +1（绕向与法线一致——014.10 绕向反转缺陷的 Low 侧回归锁）').toBe(0);
    expect(leafBad, 'Low 横展叶壳对照同判应全 +1（emitShellCardCentered 发射序与法线一致——校准位）').toBe(0);
  }, 60000);
});

describe('Mid/Low 确定性（同 seed 同档同卡源逐位复现）', () => {
  it('mid/low × 双卡两次构建 position/aBend/aLeafRand 逐位相等、stats 全等（无新顶点属性——冻结接口）', () => {
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      for (const preset of ['default', 'foliage'] as const) {
        const a = buildSlot(0, level, preset);
        const b = buildSlot(0, level, preset);
        expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
        expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
        expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
        expect(a.stats).toEqual(b.stats);
      }
    }
  }, 120000);
});

describe('8 槽 × 3 档 × 双卡横扫（48 组合预算带 / 组合结构健康 / 档间轮廓连续 / High w/h 族带——族级断言走 shrubFamilyHarness 新成员路径）', () => {
  it(`总面预算对账（High ≤ 20000〔实测 ${HIGH_TOTAL_MIN}–${HIGH_TOTAL_MAX} 全落带〕/ Mid ⊆ [2500, 5000]〔实测 ${MID_TOTAL_MIN}–${MID_TOTAL_MAX} 全落带〕/ Low ⊆ [800, 1600]〔实测 default 1186–1282 ∥ foliage ${LOW_TOTAL_MIN}–${LOW_TOTAL_MAX} 全落带〕）；组合结构健康（恰 2 组 + 组账守恒 + minY 贴地 + 法线有限）；档间 bbox 连续（familyEnvelope 包络——新成员起步容差〔实测 maxima Δmid ≈ 0.101 / ΔlowH ≈ 0.280 / ΔlowW ≈ 0.334〕）；High w/h ⊆ 族带 [0.74, 1.22]（familyBand——实测 0.786–1.209 无越带槽）；meta.triangleCount = slot-0 High default + presets 族级断言（D44）；法线有限`, () => {
    const measuredTotals: ShrubTotalsMap = {};
    const whHigh: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const key = `${slot}/${preset}`;
        const row: [number, number, number] = [0, 0, 0];
        const spans = {} as Record<ProceduralLevel, { xz: number; y: number; minY: number }>;
        for (let li = 0; li < LEVELS.length; li++) {
          const level = LEVELS[li]!;
          const r = buildSlot(slot, level, preset);
          row[li] = r.stats.barkTriangles + r.stats.leafTriangles + r.stats.flowerTriangles;
          expect(row[li]!, `${key} ${level} 总面应 ⊂ 48 组合实测带（High [${HIGH_TOTAL_MIN}, ${HIGH_TOTAL_MAX}] / Mid [${MID_TOTAL_MIN}, ${MID_TOTAL_MAX}] / Low [${LOW_TOTAL_MIN}, ${LOW_TOTAL_MAX}]）`).toBeGreaterThanOrEqual(
            level === 'high' ? HIGH_TOTAL_MIN : level === 'mid' ? MID_TOTAL_MIN : LOW_TOTAL_MIN,
          );
          expect(row[li]!).toBeLessThanOrEqual(level === 'high' ? HIGH_TOTAL_MAX : level === 'mid' ? MID_TOTAL_MAX : LOW_TOTAL_MAX);
          // 组合结构健康 + 法线健康（族级不变量——harness 消费面）
          const nrm = r.geometry.getAttribute('normal');
          let nonFinite = 0;
          for (let i = 0; i < nrm.array.length; i++) if (!Number.isFinite(nrm.array[i])) nonFinite++;
          const s = spanOf(r);
          assertSweepComboHealth({
            tag: `nerium slot-${slot} ${level}/${preset}`,
            groupCount: r.geometry.groups.length,
            group0MaterialIndex: r.geometry.groups[0]!.materialIndex,
            group1MaterialIndex: r.geometry.groups[1]!.materialIndex,
            group0Tris: r.geometry.groups[0]!.count / 3,
            barkTris: r.stats.barkTriangles,
            group1Tris: r.geometry.groups[1]!.count / 3,
            cardCount: r.stats.leafCards + r.stats.flowerCards,
            minY: s.minY,
            nonFiniteNormals: nonFinite,
          });
          spans[level] = s;
        }
        measuredTotals[key] = row;
        whHigh[key] = spans.high!.xz / spans.high!.y;
        // 档间轮廓连续（档间身份一致——「同一棵丛远近都是那棵丛」；familyEnvelope 新成员起步）
        assertSpanContinuityAgainstBaseline('nerium', spans, key);
      }
    }
    // 总面预算带 + meta 声明面自洽（harness 新成员路径：预算行必测、全表锁待基线
    // 成员行回填升档；meta = slot-0 High default 实测 7750〔资产入口 meta 三角数
    // 对账归收尾 Step 3c〕）
    const slot0HighDefault = measuredTotals['0/default']![0];
    expect(slot0HighDefault, `slot-0 High default 总面应 = 探针快照 ${TOTAL_HIGH_DEFAULT}`).toBe(TOTAL_HIGH_DEFAULT);
    assertTriSweepAgainstBaseline('nerium', measuredTotals, slot0HighDefault);
    // High w/h 族带（nerium = 新成员 family-band 起步）+ presets 族级断言
    assertWhBandAgainstBaseline('nerium', whHigh);
    assertPresetsAgainstBaseline('nerium', PRESET_IDS);
  }, 300000);
});
