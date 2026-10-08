/**
 * tests/runtime/procedural/tree/pittosporumLod.test.ts —— 海桐 LOD 三档几何不变量
 * 测试（T014.2 Step 3a；**T032 阶段二 Step B 迁移：族级断言走 shrubFamilyHarness**
 * ——总面全表锁 / 预算带 / w-h 族带 / 档间容差 / 皮面三档期望值唯一源 =
 * docs/procedural-assets/baselines/shrub-engineering-baseline.json，本文件零硬编码族级数值；
 * 快照历史锚〔2026-10-05 Step 3a 探针 + 回调轮复测，规范种子 morphSeedOf〕随迁移入基线；
 * **双卡 × 三档 = 6 组合横扫 + Mid 卡掩码 j%2<1（16 选 8——族标准 Mid 子集语义）+
 * Low 隔 2 簇壳卡（簇心代表轮盘卡——blossom Low 同 default 双卡 Low 几何逐位恒等）
 * = 本资产口径**）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildPittosporumGeometry 三档 × 双卡，与资产
 * 入口契约〔Step 3c〕互补——本文件锁「档间不变量怎么成立」）：
 * - High 逐位不动：缺省调用（profile + level + preset 三缺省）= 显式 'high'+'default'
 *   逐位相等；slot-0 皮面 3180 / 总面 7634 快照延续（**rng 消费 42425 六组合锁在
 *   pittosporumStructure 分件**——本件不重复计数循环，档间恒等的账目面在此锁）；
 * - 档间同源账目（发射省略不省略消费）：mid/low 的 stems / levelBranches /
 *   levelMeanStartRadius / l1AttachYs / clusters / clustersCulled / channels /
 *   cardCandidates / q 分桶 / 通透账与 high 逐位全等（骨架/簇位/卡候选决策档间同源
 *   ——站点全分辨率计算后按发射计划抽稀，决策序不变）；**皮拓扑派生账 3180→1188→
 *   420**（Mid = 基盖 36 + 基干 144 + L1 240 + L2 384 + L3 384〔径向原段 + 站点隔 1
 *   抽 1 + L4 末梢不发射〕；Low = 基盖 36 + 基干 144 + L1 240〔L2–L4 不发射〕——
 *   几何模块头发射计划逐项对账）；双卡骨架同源（同档 default/blossom 的 clusters/
 *   channels/cardCandidates/stems 全等——皮组逐位相等锁在 Structure 分件）；
 * - **Mid ⊂ High（j%2 < 1 掩码 16 选 8——族标准 Mid 子集语义）**：双卡分别断言
 *   Mid 存活卡 XZ 块逐位 ∈ High（Y 差 = 单一贴地平移常量）+ 逐簇烘焙卡量 ≤ High
 *   同簇 + 卡数比 ≈ 0.5（blossom 掩码与伴生减载相位对齐不叠杀：偶 j → 偶方位）；
 * - Low 壳卡账目：leafCards = ⌈保留簇/2⌉×2（隔 2 簇抽取 × 交叉双竖卡）+ 组 1 三角
 *   = 入选簇 × 4 + 逐簇账（入选簇恒 2）+ 皮 420；壳卡 v 域 = 叶轮盘域 [0.0, 2.97]
 *   （簇心代表轮盘卡——档间 SDF 同消费）+ u = 卡内横向空间坐标 {0,1}（与 High 轮盘
 *   烘焙卡同契约）+ aLeafRand = 壳卡簇心散列身份 + aBend 根→尖非降；**blossom Low
 *   壳卡 = default（花簇域卡 @Low 观距亚像素——花相远读归 3b/族门记档 ⇒ Low 双卡
 *   几何逐位恒等——position/aLeafRand/aBend 数组全等测试锁）**；
 * - 面数带锁（8 槽 × 3 档 × 双卡 48 组合——**回调轮 2026-10-05 全表重锁**）+ 预算
 *   带对账（灌木族带 High ≤ 20000〔实测 5934–8482〕/ Mid 2500–5000〔实测 2836–
 *   3848 全落带——slot-6 回调 clusterMinSeparation 0.24→0.18 + cardKeepRatio
 *   0.85→0.88（主代理裁定族带硬界回调，首版 2450 出带已收口）〕/ Low 800–1600
 *   〔实测 820–924 全落带——slot-6 首版 716 出带同轮回调收口〕）；
 * - 恰 2 组（皮 0 / 卡 1，D15）+ 组账守恒；minY 三档全 0；档间 bbox 轮廓连续（Mid
 *   |Δ| ≤ 0.05 / Low |Δh| ≤ 0.10、|Δw| ≤ 0.20〔壳卡半幅吞并簇半径 + 常态伸出域〕）；
 *   High w/h ⊂ 族工程带 [0.74, 1.22]（slot-2 宽扁端物理轴回调后 1.17 带内宽端
 *   仍全槽最宽——首版 1.35 越带已收口，envelopeWidthRatio 对物理冠幅惯性零记档
 *   profile slot-2 注）；法线三档有限无 NaN。
 * 边界：构建产物 afterEach 统一 dispose；48 次构建集中在横扫单测内复用。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildPittosporumGeometry } from '../../../../src/runtime/procedural/tree/pittosporum/pittosporumGeometry';
import type { PittosporumGeometryResult } from '../../../../src/runtime/procedural/tree/pittosporum/pittosporumGeometry';
import {
  PITTOPORUM_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/pittosporum/pittosporumShapeProfile';
import type { PittosporumCardPresetId } from '../../../../src/runtime/procedural/tree/pittosporum/pittosporumShapeProfile';
import { createGeometryTracker, leafCardXZ, spanOf } from '../../../support/procedural-tree/geometryHarness';
import { meta as assetMeta } from '../../../../src/runtime/procedural/assets/asset_shrub_pittosporum.asset';
import {
  assertPresetsAgainstBaseline,
  assertSpanContinuityAgainstBaseline,
  assertSweepComboHealth,
  assertTriSweepAgainstBaseline,
  assertWhBandAgainstBaseline,
  loadShrubBaseline,
} from '../../../support/procedural-tree/shrubFamilyHarness';
import type { ShrubTotalsMap } from '../../../support/procedural-tree/shrubFamilyHarness';

const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
const ASSET_ID = 'asset_shrub_pittosporum';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** 族级断言期望值唯一源 = 工程基线（T032 阶段二 Step B 迁移——本文件族级数值零硬编码：
 *  总面全表锁〔2026-10-05 回调轮复测入基线——slot-6 疏端回调 + slot-2 物理轴回调两行
 *  重锁〕/ 预算带 / w-h 族带 / 档间容差 / 皮面三档全部经 shrubFamilyHarness 消费；
 *  rng 六组合恒等锁在 pittosporumStructure 分件〔亦经基线单源〕，本件不重复计数循环） */
const shrubBaseline = loadShrubBaseline();
/** slot-0 皮面三档（发射计划派生账：Mid = 基盖 36 + 基干 144 + L1 240 + L2 384
 *  + L3 384〔L4 不发射〕；Low = 基盖 36 + 基干 144 + L1 240——lodPlanFor 模块头对账） */
const BARK_TRIS_LOCK = shrubBaseline.barkTopology.members.pittosporum!.high;
const TOTAL_HIGH_DEFAULT = shrubBaseline.triSweep.members.pittosporum!.totals['0/default']![0];
const BARK_TRIS_MID = shrubBaseline.barkTopology.members.pittosporum!.mid;
const BARK_TRIS_LOW = shrubBaseline.barkTopology.members.pittosporum!.low;

const { track, disposeAll } = createGeometryTracker<PittosporumGeometryResult>();

/** 槽位构建（seed + 槽 profile + 档位 + 卡源——与资产路径 profileForSeed 同路由口径） */
function buildSlot(
  slot: number,
  level: ProceduralLevel = 'high',
  preset: PittosporumCardPresetId = 'default',
): PittosporumGeometryResult {
  return track(
    buildPittosporumGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      PITTOPORUM_SHAPE_PROFILES[Math.min(slot, PITTOPORUM_SHAPE_PROFILES.length - 1)]!,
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
    const a = track(buildPittosporumGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
    expect(a.stats).toEqual(b.stats);
  }, 60000);

  it(`slot-0 皮面 ${BARK_TRIS_LOCK} / 总面 ${TOTAL_HIGH_DEFAULT} 快照延续（High 快照口径；rng 消费 42425 六组合恒等锁在 pittosporumStructure 分件——档间恒等的 rng 面不在此重复）`, () => {
    const { stats } = buildSlot(0);
    expect(stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(stats.leafTriangles).toBe((TOTAL_HIGH_DEFAULT - BARK_TRIS_LOCK) / 2 * 2);
    expect(stats.barkTriangles + stats.leafTriangles).toBe(TOTAL_HIGH_DEFAULT);
  }, 60000);
});

describe('档间 × 卡源间同源账目（发射省略不省略消费——骨架/簇位/卡候选决策档间同源）', () => {
  it('mid/low 的 stems / levelBranches / levelMeanStartRadius / l1AttachYs / clusters / clustersCulled / channels / cardCandidates / q 分桶 / 通透账与 high 逐位全等；皮拓扑派生账 3180→1188→420（Mid = 基盖 36+基干 144+L1 240+L2 384+L3 384〔L4 不发射〕/ Low = 基盖 36+基干 144+L1 240——模块头发射计划对账）', () => {
    const high = buildSlot(0);
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      const r = buildSlot(0, level);
      expect(r.stats.stems, `${level} 干记录应与 High 同源（发射省略不改骨架决策）`).toEqual(high.stats.stems);
      expect(r.stats.levelBranches, `${level} 枝级展开应与 High 同源`).toEqual(high.stats.levelBranches);
      expect(r.stats.levelMeanStartRadius, `${level} 逐级起径应与 High 同源`).toEqual(high.stats.levelMeanStartRadius);
      expect(r.stats.l1AttachYs, `${level} 首分枝挂点应与 High 同源`).toEqual(high.stats.l1AttachYs);
      expect(r.stats.clusters, `${level} 簇位表应与 High 同源（Low 壳卡 = High 簇位表驱动的前提）`).toEqual(high.stats.clusters);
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

  it('双卡骨架同源（同档 default/blossom 的 stems/clusters/channels/cardCandidates/通透账全等——rng 恒等的账目面；皮组逐位相等锁在 pittosporumStructure 分件）+ **Low 双卡几何逐位恒等**（壳卡 = 叶轮盘域簇心代表卡 default 同源——花簇域卡 @Low 观距亚像素记档）', () => {
    const high = buildSlot(0);
    const highBlossom = buildSlot(0, 'high', 'blossom');
    expect(highBlossom.stats.stems, '双卡干记录应同源（同 rng 流）').toEqual(high.stats.stems);
    expect(highBlossom.stats.clusters, '双卡簇位表应同源（簇位表不读 preset）').toEqual(high.stats.clusters);
    expect(highBlossom.stats.channels, '双卡通道表应同源').toEqual(high.stats.channels);
    expect(highBlossom.stats.cardCandidates, '双卡候选数应同源').toBe(high.stats.cardCandidates);
    expect(highBlossom.stats.channelRejects).toBe(high.stats.channelRejects);
    const low = buildSlot(0, 'low');
    const lowBlossom = buildSlot(0, 'low', 'blossom');
    expect(lowBlossom.stats.clusters, 'Low 双卡簇位表应同源（壳卡数随簇表——Low 总面双卡同值的结构性保证）').toEqual(low.stats.clusters);
    for (const attr of ['position', 'aBend', 'aLeafRand', 'uv'] as const) {
      expect(
        lowBlossom.geometry.getAttribute(attr).array,
        `Low 双卡 ${attr} 应逐位恒等（blossom Low 壳卡 = default——花相远读归 3b/族门记档）`,
      ).toEqual(low.geometry.getAttribute(attr).array);
    }
  }, 60000);
});

describe('Mid ⊂ High（j % 2 < 1 掩码只在烘焙阶段生效——16 选 8，族标准 Mid 子集语义；blossom 掩码与伴生减载相位对齐不叠杀）', () => {
  it('slot-0/6/7 × 双卡：Mid 存活卡 XZ 位置块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）、逐簇烘焙卡量 ≤ High 同簇、卡数比 ≈ 0.5；Mid 皮 1188', () => {
    for (const slot of [0, 6, 7]) {
      for (const preset of ['default', 'blossom'] as const) {
        const high = buildSlot(slot, 'high', preset);
        const mid = buildSlot(slot, 'mid', preset);
        // 掩码统计口径：Mid 卡数 ≈ High 卡数 × 0.5（16 选 8——±10% 带内复核）
        const highCards = high.stats.leafCards + high.stats.flowerCards;
        const midCards = mid.stats.leafCards + mid.stats.flowerCards;
        expect(midCards, `slot-${slot} ${preset} Mid 应有存活卡`).toBeGreaterThan(0);
        const ratio = midCards / highCards;
        expect(ratio, `slot-${slot} ${preset} Mid/High 卡数比应 ∈ [0.40, 0.60]（实测 ${ratio.toFixed(4)}）`).toBeGreaterThan(0.4);
        expect(ratio).toBeLessThan(0.6);
        expect(mid.stats.barkTriangles, `slot-${slot} ${preset} Mid 皮拓扑应降至 1188`).toBe(BARK_TRIS_MID);
        // 逐位子集（XZ 口径）：Mid 每张卡 6 顶点 XZ 块在 High 卡集中逐位存在；匹配对
        // Y 差恒为同一常量（= 档间 minY 贴地平移差——掩码过滤不改卡几何，只平移整树）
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
        // 逐簇账目对齐：Mid 掩码子集 → 每簇烘焙卡量 ≤ High 同簇
        expect(mid.stats.clusterLeaves).toHaveLength(high.stats.clusterLeaves.length);
        for (let i = 0; i < high.stats.clusterLeaves.length; i++) {
          expect(mid.stats.clusterLeaves[i]!).toBeLessThanOrEqual(high.stats.clusterLeaves[i]!);
        }
      }
    }
  }, 120000);
});

describe('Low 壳卡（隔 2 簇抽取 × 交叉双竖卡——簇心代表轮盘卡）', () => {
  it('Low 账目：leafCards = ⌈保留簇/2⌉×2（slot-0 = 212）+ 组 1 三角 = 入选簇 × 4 + 逐簇账（入选簇恒 2、未入选 0）+ 皮 420 + flowerCards 恒 0（花簇域卡 @Low 观距亚像素）', () => {
    for (const preset of ['default', 'blossom'] as const) {
      const r = buildSlot(0, 'low', preset);
      const expected = Math.ceil(r.stats.clusters.length / 2) * 2;
      expect(r.stats.leafCards, `slot-0 ${preset} Low 壳卡数应 = ⌈保留簇/2⌉×2（隔 2 簇 × 双卡）`).toBe(expected);
      expect(r.geometry.groups[1]!.count / 3, `${preset} Low 组 1 三角应 = 入选簇 × 4（2 卡 × 2 tri）`).toBe(expected * 2);
      expect(r.geometry.groups[0]!.count / 3, `${preset} Low 皮面应 = 420`).toBe(BARK_TRIS_LOW);
      expect(r.stats.flowerCards, `${preset} Low 花簇卡应恒 0（花相远读归 3b/族门记档）`).toBe(0);
      expect(r.stats.clusterLeaves.reduce((s, n) => s + n, 0), `${preset} Low 逐簇账总和应 = 壳卡数`).toBe(expected);
      for (const n of r.stats.clusterLeaves) {
        expect(n === 0 || n === 2, `${preset} Low 逐簇账应 ∈ {0, 2}（入选簇交叉双卡）`).toBe(true);
      }
    }
  }, 60000);

  it('Low 壳卡 v 域 = 叶轮盘域 [0.0, 2.97]（簇心代表轮盘卡——档间 SDF 同消费）+ u = 卡内横向空间坐标 {0,1}（r0/t0 左缘 0、r1/t1 右缘 1——与 High 轮盘烘焙卡同契约）+ aLeafRand = 壳卡簇心散列身份（同卡 6 顶点同值 ∈ [0,1)）+ aBend 根→尖非降 + 皮组 rand/bend 恒 0', () => {
    const r = buildSlot(0, 'low');
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const bend = r.geometry.getAttribute('aBend');
    const card = r.geometry.groups[1]!;
    const uLayout = [0, 1, 1, 0, 1, 0] as const; // emitCard 顶点流 r0 r1 t1 | r0 t1 t0 的横向坐标布局
    let domainBad = 0;
    let uBad = 0;
    let bendBad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const cardRand = rand.array[base]!;
      if (cardRand < 0 || cardRand >= 1) uBad++;
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) domainBad++;
        if (Math.abs(uv.array[(base + k) * 2]! - uLayout[k]) > 1e-9) uBad++;
        if (rand.array[base + k]! !== cardRand) uBad++;
      }
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) bendBad++;
    }
    expect(domainBad, 'Low 壳卡 v 域应全 ⊂ 叶轮盘域 [0.0, 2.97]（无花簇/皮域混入）').toBe(0);
    expect(uBad, 'Low 壳卡 u 应 = 横向空间坐标布局 {0,1} + aLeafRand 同卡同值（相位宿主）').toBe(0);
    expect(bendBad, 'Low 壳卡 aBend 应根→尖非降（同公式同常数——档间/卡源间一致面）').toBe(0);
    const bark = r.geometry.groups[0]!;
    let badZero = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
    }
    expect(badZero, 'Low 皮组 aLeafRand/aBend 应恒 0').toBe(0);
  }, 60000);
});

describe('Mid/Low 确定性（同 seed 同档同卡源逐位复现）', () => {
  it('mid/low × 双卡两次构建 position/aBend/aLeafRand 逐位相等、stats 全等（无新顶点属性——冻结接口）', () => {
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      for (const preset of ['default', 'blossom'] as const) {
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

describe('8 槽 × 3 档 × 双卡横扫（48 组合全表锁 + 预算带 / 组合结构健康 / 档间轮廓连续 / High w/h 带——族级断言走 shrubFamilyHarness，期望值基线单源）', () => {
  it('总面逐位 = 基线全表锁（回调轮 2026-10-05 实测入基线——Mid/Low 双卡同值 = 掩码/壳卡对双卡源对称）；预算带对账（bandPolicy 全带——slot-6 回调后全槽落带）；组合结构健康（恰 2 组 + 组账守恒 + minY 贴地 + 法线有限）；档间 bbox 连续（成员容差行 0.05/0.10/0.20）；High w/h ⊂ 族工程带（slot-2 回调后 1.17 带内宽端仍全槽最宽）；meta.triangleCount = slot-0 High default + presets 族级断言（D44）', () => {
    const measuredTotals: ShrubTotalsMap = {};
    const whHigh: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'blossom'] as const) {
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
            tag: `pittosporum slot-${slot} ${level}/${preset}`,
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
        // 档间轮廓连续（档间身份一致——「同一棵树远近都是那棵树」；成员容差行）
        assertSpanContinuityAgainstBaseline('pittosporum', spans, key);
      }
    }
    // 总面全表锁 + 预算带 + meta 声明面（基线单源——Baseline↔代码双向对账锁）
    assertTriSweepAgainstBaseline('pittosporum', measuredTotals, assetMeta.triangleCount);
    // High w/h 族工程带（pittosporum = 族带成员）+ presets 族级断言
    assertWhBandAgainstBaseline('pittosporum', whHigh);
    assertPresetsAgainstBaseline('pittosporum', assetMeta.presets.map((p) => p.id));
  }, 300000);
});
