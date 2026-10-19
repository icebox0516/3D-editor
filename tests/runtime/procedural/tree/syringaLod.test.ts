/**
 * tests/runtime/procedural/tree/syringaLod.test.ts —— 紫丁香 LOD 三档几何不变量
 * 测试（T014.11 Step 3a；**族级断言走 shrubFamilyHarness**——总面预算带 / w-h
 * 族带 / 档间容差 / 皮面三档跨槽恒等的族级语义经 harness 消费〔syringa 基线
 * 成员行回填前 = 新成员路径：预算带 + familyEnvelope 容差 + familyBand 带必
 * 测、全表数值锁待回填升档〕；本地快照 = Step 3a 探针实测 2026-10-18〔三轮
 * 收档回调后〕；规范种子 morphSeedOf；**Mid 掩码 j%2<1 = 10 选 5 = 50%（两卡
 * 种同掩码——置换守恒型双卡：default 对列叶 + 序卡与 foliage 全对列叶同掩码
 * ⇒ Mid/High 卡数比两卡一致；序位末对首卡 j = K−2 = 8 ⊂ 偶数集恒入选 = 序
 * 身份 Mid 延续——K10 偶数组同判第五例）+ Low 双卡分源壳模式（default 圆锥
 * 序面壳卡隔簇访问〔紫花远读唯一承载——观花资产花面壳卡判例第五例〕∥ 两卡
 * 同隔簇对列叶壳 stride 2）= 本资产口径**）。
 *
 * **预算对账（三档全落带无越带记档；48 组合全横扫实测 2026-10-18 Step 3c 收口
 * 后——基线行同源）**：High 7208–9282 ≤ 20000（任务书预期带 ~6800–8800 的上溢记档：M14
 * 枝长 → 簇位存活 319–370/432 高于 gardenia 312/432 同构档——探针实测回填，
 * 族带内不回调）/ Mid 2856–3910 ⊆ [2500, 5000] 全落带 / Low default
 * 1152–1274 ∥ foliage 1132–1232 ⊆ [800, 1600] 全落带（48 组合预算带断言
 * ——harness 新成员路径 band/band 全带断言）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildSyringaGeometry 三档 × 双卡，
 * 与资产入口契约〔收尾 Step 对账〕互补——本文件锁「档间不变量怎么成立」）：
 * - High 逐位不动：缺省调用（profile + level + preset 三缺省）= 显式 'high'
 *   + 'default' 逐位相等；slot-0 皮面 3252 / 总面 8862 快照延续（rng 消费
 *   40665 六组合锁在 syringaStructure 分件**——本件不重复计数循环，档间恒等
 *   的账目面在此锁）；**双卡总面同值**（置换守恒——序卡 1:1 置换伴生叶 ⇒
 *   总面与 preset 无关，vs cercis 减载型互异的差分）；
 * - 档间同源账目（发射省略不省略消费）：mid/low 的 stems / levelBranches /
 *   levelMeanStartRadius / l1AttachYs / clusters / clustersCulled / channels /
 *   cardCandidates / q 分桶 / 通透账与 high 逐位全等（骨架/簇位/卡候选决策
 *   档间同源——站点全分辨率计算后按发射计划抽稀，决策序不变）；**皮拓扑派生
 *   账 3252→876→492**（Mid = 基盖 36 + 基干 216 + L1 240 + L2 384〔L3/L4
 *   不发射 + 隔 1 抽 1〕；Low = 36 + 216 + 240〔基干 + L1 极简管〕——几何
 *   模块头发射计划逐项对账）；双卡骨架同源（同档 default/foliage 的
 *   clusters/channels/cardCandidates/stems 全等——皮组逐位相等锁在
 *   Structure 分件）；
 * - **Mid ⊂ High（两卡种同掩码）**：Mid 存活卡 XZ 块逐位 ∈ High + Mid/High
 *   卡数比 ⊂ [0.45, 0.56]（5/10 掩码带 j%2<1）；**Mid 序卡 = High 序卡**
 *   （j8 ⊂ 偶数集恒入选——1 序/簇的序身份 Mid 延续账目面）；
 * - Low 壳卡账目（**双卡分源壳模式**）：两卡同隔簇（stride 2）对列叶壳 =
 *   入选簇 × 2（交叉双竖卡——竖向居中锚定）+ **default 圆锥序面壳卡 = 入选
 *   L4 枝端簇（isTip + q≥0.72 门）隔簇访问命中**（slot-0 实测 14 序——紫花
 *   远读承载判例第五例）+ 组 1 三角 = (对列叶 + 序卡) × 2 + 皮 492 + **Low
 *   双卡几何互异**（序面壳卡人口差——两卡叶壳同簇同量、花壳 default-only ⇒
 *   position 数组互异 + foliage 恒零序卡）+ 壳卡 uv 双域契约（叶壳 = 叶域 +
 *   u 横向空间坐标 / 序壳 = 花域 + u 逐卡相位〔统计卡方案 A——Low 壳相位 =
 *   簇心散列身份 shellCardRandOf〕）+ aLeafRand 同卡同值 + aBend 根→尖非降
 *   + 序面壳卡绕向回归锁；
 * - 面数全表（8 槽 × 3 档 × 双卡 48 组合）+ 预算对账（harness——High ≤
 *   20000 / Mid ⊆ [2500, 5000] / Low ⊆ [800, 1600] 三档全落带）；组合结构
 *   健康（恰 2 组 + 组账守恒 + minY 贴地 + 法线有限）；档间 bbox 轮廓连续
 *   （familyEnvelope 包络——新成员起步容差）；High w/h ⊆ 族带 [0.74, 1.22]
 *   （familyBand——实测 0.742–1.189 无越带槽；Structure 分件同款带锁）；
 *   presets 族级断言（D44 非空 + default 居首）；meta.triangleCount =
 *   slot-0 High default（本地快照 8862）；法线三档有限无 NaN。
 * 边界：构建产物 afterEach 统一 dispose；48 次构建集中在横扫单测内复用。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildSyringaGeometry } from '../../../../src/runtime/procedural/tree/syringa/syringaGeometry';
import type { SyringaGeometryResult } from '../../../../src/runtime/procedural/tree/syringa/syringaGeometry';
import { SYRINGA_CARD_PRESETS, SYRINGA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/syringa/syringaShapeProfile';
import type { SyringaCardPresetId } from '../../../../src/runtime/procedural/tree/syringa/syringaShapeProfile';
import { createGeometryTracker, leafCardXZ, spanOf } from '../../../support/procedural-tree/geometryHarness';
import {
  assertPresetsAgainstBaseline,
  assertSpanContinuityAgainstBaseline,
  assertSweepComboHealth,
  assertTriSweepAgainstBaseline,
  assertWhBandAgainstBaseline,
} from '../../../support/procedural-tree/shrubFamilyHarness';
import type { ShrubTotalsMap } from '../../../support/procedural-tree/shrubFamilyHarness';

const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
const ASSET_ID = 'asset_shrub_syringa';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** 皮拓扑三档快照（发射计划派生账：High = 基盖 36 + 基干 432 + L1 480 +
 *  L2 576 + L3 576 + L4 1152〔segs 6 档〕；Mid = 36 + 216 + 240 + 384〔L3/L4
 *  不发射 + 隔 1 抽 1〕；Low = 36 + 216 + 240〔基干 + L1 极简管〕——
 *  lodPlanFor 模块头对账；本地快照，基线成员行回填后经 harness 升档数值锁） */
const BARK_TRIS_HIGH = 3252;
const BARK_TRIS_MID = 876;
const BARK_TRIS_LOW = 492;
/** slot-0 High 总面快照（= 皮 3252 + (对列叶 2780 + 序卡 25)×2 = 8862——双卡
 *  同值〔置换守恒〕；rng 六组合恒等锁在 syringaStructure 分件，本件不重复
 *  计数循环） */
const TOTAL_HIGH_DEFAULT = 8862;
/** presets 声明面（资产入口 meta 归收尾 Step——preset id 表自 profile 切换表
 *  键导出，D44 族级断言消费口径） */
const PRESET_IDS = Object.keys(SYRINGA_CARD_PRESETS).sort((a, b) =>
  a === 'default' ? -1 : b === 'default' ? 1 : a.localeCompare(b),
) as SyringaCardPresetId[];

const { track, disposeAll } = createGeometryTracker<SyringaGeometryResult>();

/** 槽位构建（seed + 槽 profile + 档位 + 卡源——与资产路径 profileForSeed 同路由口径） */
function buildSlot(
  slot: number,
  level: ProceduralLevel = 'high',
  preset: SyringaCardPresetId = 'default',
): SyringaGeometryResult {
  return track(
    buildSyringaGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      SYRINGA_SHAPE_PROFILES[Math.min(slot, SYRINGA_SHAPE_PROFILES.length - 1)]!,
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
    const a = track(buildSyringaGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
    expect(a.stats).toEqual(b.stats);
  }, 60000);

  it(`slot-0 皮面 ${BARK_TRIS_HIGH} / 总面 ${TOTAL_HIGH_DEFAULT} 快照延续（High 快照口径；rng 消费 40665 六组合恒等锁在 syringaStructure 分件——档间恒等的 rng 面不在此重复）；High 双卡总面同值（置换守恒——序卡 1:1 置换伴生叶 ⇒ 总面与 preset 无关，vs cercis 减载型互异的差分）`, () => {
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

  it('双卡骨架同源（同档 default/foliage 的 stems/clusters/channels/cardCandidates/通透账全等——rng 恒等的账目面；皮组逐位相等锁在 syringaStructure 分件）+ **Low 双卡几何互异**（序面壳卡人口差——两卡叶壳同簇同量〔隔簇 stride 2 交叉双竖卡〕、花壳 default-only ⇒ position 互异 = presetSplitsGeometry 的 Low 侧语义第四例；观花资产紫花冠混相无叶色承载位 ⇒ 花域壳卡唯一承载——hibiscus/rosa/杜鹃/栀子后第五例；壳卡零 rng ⇒ Low 双卡 rng 消费仍逐位恒等〔40665 锁在 Structure 分件〕）', () => {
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
    expect(lowFoliage.geometry.getAttribute('position').array, 'Low 双卡 position 应互异（序面壳卡人口差——presetSplitsGeometry 的 Low 侧语义第四例）').not.toEqual(low.geometry.getAttribute('position').array);
    expect(low.stats.flowerCards, 'Low default 序面壳卡应 > 0（紫花远读承载判例）').toBeGreaterThan(0);
    expect(lowFoliage.stats.flowerCards, 'Low foliage 应恒零序卡').toBe(0);
    expect(low.stats.leafCards, 'Low 双卡叶壳应同簇同量（隔簇 stride 2 交叉双竖卡——叶壳人口不随卡源）').toBe(lowFoliage.stats.leafCards);
  }, 60000);
});

describe('Mid ⊂ High（两卡种同掩码 j%2<1 = 10 选 5——置换守恒型双卡的 Mid 语义）', () => {
  it('slot-0/6/7 × 双卡：Mid 存活卡 XZ 位置块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）、Mid/High 卡数比 ⊂ [0.45, 0.56]（5/10 掩码带 j%2<1——对列叶与序卡同掩码）；Mid 序卡 = High 序卡（j8 ⊂ 偶数集恒入选——序身份 Mid 延续）；Mid 皮 876', () => {
    for (const slot of [0, 6, 7]) {
      for (const preset of ['default', 'foliage'] as const) {
        const high = buildSlot(slot, 'high', preset);
        const mid = buildSlot(slot, 'mid', preset);
        const highCards = high.stats.leafCards + high.stats.flowerCards;
        const midCards = mid.stats.leafCards + mid.stats.flowerCards;
        expect(midCards, `slot-${slot} ${preset} Mid 应有存活卡`).toBeGreaterThan(0);
        const ratio = midCards / highCards;
        // 逐位子集（XZ 口径）：Mid 每张卡 6 顶点 XZ 块在 High 卡集中逐位存在；匹配对
        // Y 差恒为同一常量（= 档间 minY 贴地平移差——皮发射抽稀不改卡几何，只平移整树）
        const midCardsXZ = leafCardXZ(mid);
        expect(midCardsXZ.keys).toHaveLength(midCards);
        const highCardsXZ = leafCardXZ(high);
        const highYByKey = new Map(highCardsXZ.keys.map((k, i) => [k, highCardsXZ.y0[i]!]));
        const missing = midCardsXZ.keys.filter((k) => !highYByKey.has(k));
        expect(missing, `slot-${slot} ${preset} Mid 卡 XZ 应逐位 ⊂ High（失配 ${missing.length} 张）`).toHaveLength(0);
        const offset = midCardsXZ.y0[0]! - highYByKey.get(midCardsXZ.keys[0]!)!;
        for (let i = 0; i < midCardsXZ.keys.length; i++) {
          const dy = midCardsXZ.y0[i]! - highYByKey.get(midCardsXZ.keys[i]!)!;
          if (Math.abs(dy - offset) > 1e-6) {
            expect(dy, `slot-${slot} ${preset} Mid/High 匹配卡 Y 差应恒为单一贴地平移常量 ${offset}`).toBe(offset);
          }
        }
        expect(Math.abs(offset), `slot-${slot} ${preset} 档间贴地平移差应 ≤ 20mm`).toBeLessThanOrEqual(0.02);
        expect(ratio, `slot-${slot} ${preset} Mid/High 卡数比应 ⊂ [0.45, 0.56]（5/10 掩码带——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.45);
        expect(ratio).toBeLessThanOrEqual(0.56);
        if (preset === 'default') {
          expect(mid.stats.flowerCards, `slot-${slot} default Mid 序卡应 = High 序卡（j8 恒入选偶数集——1 序/簇的序身份 Mid 延续）`).toBe(high.stats.flowerCards);
        }
        expect(mid.stats.barkTriangles, `slot-${slot} ${preset} Mid 皮拓扑应降至 876`).toBe(BARK_TRIS_MID);
      }
    }
  }, 120000);
});

describe('Low 壳卡（双卡分源壳模式——两卡同隔簇对列叶壳 stride 2 ∥ default 圆锥序面壳卡隔簇访问；竖向居中锚定）', () => {
  it(`Low 账目：两卡叶壳 = 入选簇 × 2（隔 2 簇 stride 交叉双卡——slot-0 = 180 簇 × 2 = 360）；default flowerCards = 入选 L4 枝端簇〔isTip + q≥0.72 门〕中隔簇访问命中的子集（slot-0 实测 14——紫花远读承载）；组 1 三角 = (对列叶 + 序卡) × 2 + 皮 492；foliage 恒零序卡`, () => {
    for (const preset of ['default', 'foliage'] as const) {
      const r = buildSlot(0, 'low', preset);
      const visited = Math.ceil(r.stats.clusters.length / 2);
      expect(r.stats.leafCards, `slot-0 ${preset} Low 叶壳总数应 = 入选簇 × 2（隔簇交叉双卡——${visited} 簇）`).toBe(visited * 2);
      if (preset === 'default') {
        // 序面壳卡人口基 = **门基**（isTip + q≥0.72 门全过集——不依赖 j8 存活：
        // 门过而 j8 被密度场剔的枝端簇在 Low 仍发序壳〔杜鹃/栀子先例同构〕）的
        // 隔簇访问命中数
        const gated = new Set(r.stats.flowerGateClusters);
        const visitedGated = r.stats.clusters.filter((_, i) => i % 2 === 0 && gated.has(i)).length;
        expect(r.stats.flowerCards, `slot-0 default Low 序面壳卡应 = 入门簇隔簇访问命中数（门基——实测 ${visitedGated}）`).toBe(visitedGated);
        const high = buildSlot(0, 'high', 'default');
        expect(r.stats.flowerCards, 'Low default 序面壳卡应 > 0 且 ≤ High 门基（紫花保留 + 壳化收疏）').toBeGreaterThan(0);
        expect(r.stats.flowerCards).toBeLessThanOrEqual(high.stats.flowerGateClusters.length);
        // Low 序面壳卡簇仍全枝端（档间序位一致——同派生源）
        for (const ci of r.stats.flowerCardClusters) {
          expect(r.stats.clusters[ci]!.tip, `Low 序面壳卡簇 ${ci} 应 = 枝端簇`).toBe(true);
        }
      } else {
        expect(r.stats.flowerCards, 'Low foliage 恒零序卡').toBe(0);
      }
      expect(r.geometry.groups[1]!.count / 3, `${preset} Low 组 1 三角应 = (对列叶 + 序卡) × 2`).toBe(
        (r.stats.leafCards + r.stats.flowerCards) * 2,
      );
      expect(r.geometry.groups[0]!.count / 3, `${preset} Low 皮面应 = 492`).toBe(BARK_TRIS_LOW);
      expect(r.stats.clusterLeaves.reduce((s, n) => s + n, 0), `${preset} Low 逐簇叶账总和应 ≥ 壳卡数（序壳进簇账）`).toBeGreaterThanOrEqual(
        r.stats.leafCards,
      );
    }
  }, 60000);

  it('Low 壳卡 uv 双域契约：叶壳 v ⊂ [0.0, 2.97] + u = 卡内横向空间坐标 {0,1}（与 High 对列叶烘焙卡同契约——档间 SDF 同消费）；**序壳 v ⊂ [3.0, 5.95] + u = 逐卡相位 = aLeafRand 同值（统计卡方案 A——Low 壳相位 = 簇心散列身份 shellCardRandOf，零 rng；与 High 序卡同 u 语义契约，档间 SDF 同消费）** + aLeafRand 同卡 6 顶点同值（两卡种均 ∈ [0,1)）+ aBend 根→尖非降 + 皮组 rand/bend 恒 0', () => {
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
      if (cardRand < 0 || cardRand >= 1) uBad++; // 两卡种壳 rand 均 ∈ [0,1)（序壳相位同域）
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        const u = uv.array[(base + k) * 2]!;
        if (isFlowerShell) {
          if (v < 3.0 - 1e-6 || v > 5.95 + 1e-6) domainBad++; // 序壳 = 花域（紫花 Low 承载位）
          if (Math.abs(u - cardRand) > 1e-9) uBad++; // 序壳 u = 逐卡相位（与 aLeafRand 同源——方案 A 契约）
        } else {
          if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) domainBad++; // 叶壳 = 叶域
          if (Math.abs(u - uLayout[k]) > 1e-9) uBad++; // 叶壳 u = 横向空间坐标
        }
        if (rand.array[base + k]! !== cardRand) uBad++;
      }
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) bendBad++;
    }
    expect(domainBad, 'Low 壳卡 v 域应双域各归（叶壳叶域 / 序壳花域——无域间隙混用）').toBe(0);
    expect(uBad, 'Low 壳卡 u 语义应按域分契（叶 = 横向空间坐标 / 序 = 逐卡相位）+ aLeafRand 同卡同值').toBe(0);
    expect(bendBad, 'Low 壳卡 aBend 应根→尖非降（同公式同常数——档间/卡源间一致面）').toBe(0);
    expect(flowerShells, 'Low default 序壳块计数应 = stats.flowerCards').toBe(r.stats.flowerCards);
    const bark = r.geometry.groups[0]!;
    let badZero = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
    }
    expect(badZero, 'default Low 皮组 aLeafRand/aBend 应恒 0').toBe(0);
  }, 60000);

  it('Low 序面壳卡三角形绕向与法线一致：序壳两三角 winding·normal = +1（014.10 修复轮回归锁——High 烘焙序卡同 paniclePlacementOf 派生源同判：发射序几何法线 = 属性法线 axis×UP；对列叶壳（emitShellCardCentered）对照同判全 +1）', () => {
    const r = buildSlot(0, 'low', 'default');
    const pos = r.geometry.getAttribute('position');
    const nrm = r.geometry.getAttribute('normal');
    const uv = r.geometry.getAttribute('uv');
    const card = r.geometry.groups[1]!;
    let flowerShells = 0;
    let flowerBad = 0;
    let leafBad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const isFlowerShell = uv.array[base * 2 + 1]! >= 3.0; // 序壳 = 花域 v ∈ [3.0, 5.95]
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
    expect(flowerShells, 'Low 序壳块计数应 = stats.flowerCards（v ≥ 3.0 域判据）').toBe(r.stats.flowerCards);
    expect(flowerShells, '断言面非空防伪（slot-0 Low 序壳实测 14）').toBeGreaterThan(0);
    expect(flowerBad, 'Low 序面壳卡两三角 winding·normal 应恒 +1（绕向与法线一致——014.10 绕向反转缺陷的 Low 侧回归锁）').toBe(0);
    expect(leafBad, 'Low 叶壳对照同判应全 +1（emitShellCardCentered 法线 w×UP 与发射序一致——校准位）').toBe(0);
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
  it('总面预算对账（High ≤ 20000〔实测 7208–9282 全落带〕/ Mid ⊆ [2500, 5000]〔实测 2856–3910 全落带〕/ Low ⊆ [800, 1600]〔实测 default 1152–1274 ∥ foliage 1132–1232 全落带〕）；组合结构健康（恰 2 组 + 组账守恒 + minY 贴地 + 法线有限）；档间 bbox 连续（familyEnvelope 包络——新成员起步容差〔实测 maxima Δmid ≈ 0.0715 / ΔlowH ≈ 0.1408 / ΔlowW ≈ 0.1282，tol 0.08/0.15/0.2 带余量〕）；High w/h ⊆ 族带 [0.74, 1.22]（familyBand——实测 0.742–1.189 无越带槽）；meta.triangleCount = slot-0 High default + presets 族级断言（D44）；法线有限', () => {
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
          // 组合结构健康 + 法线健康（族级不变量——harness 消费面）
          const nrm = r.geometry.getAttribute('normal');
          let nonFinite = 0;
          for (let i = 0; i < nrm.array.length; i++) if (!Number.isFinite(nrm.array[i])) nonFinite++;
          const s = spanOf(r);
          assertSweepComboHealth({
            tag: `syringa slot-${slot} ${level}/${preset}`,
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
        assertSpanContinuityAgainstBaseline('syringa', spans, key);
      }
    }
    // 总面预算带 + meta 声明面自洽（harness 新成员路径：预算行必测、全表锁待基线
    // 成员行回填升档；meta = slot-0 High default 实测 8862〔资产入口 meta 三角数
    // 对账归收尾 Step 3c〕）
    const slot0HighDefault = measuredTotals['0/default']![0];
    expect(slot0HighDefault, `slot-0 High default 总面应 = 探针快照 ${TOTAL_HIGH_DEFAULT}`).toBe(TOTAL_HIGH_DEFAULT);
    assertTriSweepAgainstBaseline('syringa', measuredTotals, slot0HighDefault);
    // High w/h 族带（syringa = 新成员 family-band 起步）+ presets 族级断言
    assertWhBandAgainstBaseline('syringa', whHigh);
    assertPresetsAgainstBaseline('syringa', PRESET_IDS);
  }, 300000);
});
