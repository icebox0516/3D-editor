/**
 * tests/runtime/procedural/tree/viburnumLod.test.ts —— 珊瑚树 LOD 三档几何不变量
 * 测试（T014.3 Step 3a，对称 euonymus/pittosporum Lod 组织——方法复制；快照数为
 * 珊瑚树自己的实测锚〔2026-10-06 Step 3a 探针，规范种子 morphSeedOf；48 组合全表
 * 锁〕；**双卡 × 三档 = 6 组合横扫 + Mid 卡不掩码（100% 存活卡——带下限倒逼定档，
 * euonymus 首版同款先例：50% 族标准掩码实测 1782–2800 撞 2500 下限〔4 干 × K8
 * 大叶构型候选基数结构性偏低〕，密度上修即回归掩码记档归主代理）+ Low 逐保留簇
 * 壳卡（隔 2 簇实测 732–904 撞 800 下限 → 全簇壳，lagerstroemia 先例同法）+
 * blossom Low = 逐簇混布壳（花序壳/叶壳按簇内多数角色——覆冠白花远读身份在 Low
 * 延续）= 本资产口径**）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildViburnumGeometry 三档 × 双卡，与资产
 * 入口契约〔3c 合并后〕互补——本文件锁「档间不变量怎么成立」）：
 * - High 逐位不动：缺省调用（profile + level + preset 三缺省）= 显式 'high'+'default'
 *   逐位相等；slot-0 皮面 2296 / 总面 5388 快照延续（**rng 消费 28439 六组合锁在
 *   viburnumStructure 分件**——本件不重复计数循环，档间恒等的账目面在此锁）；
 * - 档间同源账目（发射省略不省略消费）：mid/low 的 stems / levelBranches /
 *   levelMeanStartRadius / l1AttachYs / clusters / clustersCulled / channels /
 *   cardCandidates / q 分桶 / 通透账与 high 逐位全等（骨架/簇位/卡候选决策档间同源
 *   ——站点全分辨率计算后按发射计划抽稀，决策序不变）；**皮拓扑派生账 2296→840→
 *   328**（Mid = 基盖 24 + 基干 144 + L1 160 + L2 256 + L3 256〔径向原段 + 站点隔 1
 *   抽 1 + L4 末梢不发射〕；Low = 基盖 24 + 基干 144 + L1 160〔L2–L4 不发射〕——
 *   几何模块头发射计划逐项对账）；双卡骨架同源（同档 default/blossom 的 clusters/
 *   channels/cardCandidates/stems 全等——皮组逐位相等锁在 Structure 分件）；
 * - **Mid ⊂ High（不掩码 = 全存活卡子集的极限情形）**：双卡分别断言 Mid 存活卡
 *   XZ 块逐位 ∈ High（Y 差 = 单一贴地平移常量）+ 逐簇烘焙卡量 = High 同簇 + 卡数比
 *   = 1.0（同一存活集——角色路由档间同源，bare 丢弃两档一致）；
 * - Low 壳卡账目：leafCards + flowerCards = 保留簇 × 2（逐保留簇 × 交叉双竖卡）+
 *   组 1 三角 = 保留簇 × 4 + 逐簇账（入选簇恒 2）+ 皮 328；壳卡 v 域随卡语言走：
 *   default 全叶壳（叶域 [0.0, 2.97] + u 横向空间坐标 {0,1}——与 High 对列烘焙卡
 *   同契约）/ **blossom 逐簇混布壳**（花壳 = 花序域 [3.0, 5.95] + u 逐卡相位 +
 *   锥形轮廓比 0.78 / 叶壳 = 叶域——两域块并存 + 双卡 Low geometry 互异〔覆冠白花
 *   远读身份在 Low 延续〕）+ aLeafRand = 壳卡簇心散列身份 + aBend 根→尖非降；
 * - 面数带锁（8 槽 × 3 档 × 双卡 48 组合）+ 预算带对账（灌木族带 High ≤ 20000
 *   〔实测 4216–6170〕/ Mid 2500–5000〔实测 2760–4714 全落带——**不掩码定档后
 *   全槽落带**〕/ Low 800–1600〔实测 1132–1476 全落带〕）；
 * - 恰 2 组（皮 0 / 卡 1，D15）+ 组账守恒；minY 三档全 0；档间 bbox 轮廓连续
 *   （Mid |Δ| ≤ 0.05〔卡不掩码 + 皮极值站点档间同保〕/ Low |Δh| ≤ 0.15、|Δw| ≤
 *   0.60〔**3–6m 大体量大卡档的等比容差**——vs 小灌木先例 0.20 绝对值；lagerstroemia
 *   4m 级树 Low XZ 0.6 同量级先例；实测 |Δh| ≤ 0.12 / |Δw| ≤ 0.54——Low 恒窄不涨出
 *   ：平展大叶卡的横向伸出超壳卡宽轴的比例差记档〕）；High w/h ⊂ [0.74, 1.22]
 *   （**族工程带全槽收敛——3c 裁定 A 物理轴回调后收紧**：slot-1 直立窄端 0.67 →
 *   0.755〔stemLean 5–17° + curve 0.28——Structure 分件同款记档〕）；
 *   法线三档有限无 NaN。
 * 边界：构建产物 afterEach 统一 dispose；48 次构建集中在横扫单测内复用。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildViburnumGeometry } from '../../../../src/runtime/procedural/tree/viburnum/viburnumGeometry';
import type { ViburnumGeometryResult } from '../../../../src/runtime/procedural/tree/viburnum/viburnumGeometry';
import { VIBURNUM_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/viburnum/viburnumShapeProfile';
import type { ViburnumCardPresetId } from '../../../../src/runtime/procedural/tree/viburnum/viburnumShapeProfile';
import { createGeometryTracker, leafCardXZ, spanOf } from '../../../support/procedural-tree/geometryHarness';

const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
const ASSET_ID = 'asset_shrub_viburnum';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** High slot-0 皮面 / 总面快照（皮拓扑恒等不动——viburnumStructure 同款锁；rng
 *  消费 28439 六组合恒等锁在该分件，本件不重复计数循环） */
const BARK_TRIS_LOCK = 2296;
const TOTAL_HIGH_DEFAULT = 5388;
/** Mid/Low slot-0 皮面（发射计划派生账：Mid = 基盖 24 + 基干 144 + L1 160 + L2 256
 *  + L3 256〔L4 不发射〕；Low = 基盖 24 + 基干 144 + L1 160——lodPlanFor 模块头对账） */
const BARK_TRIS_MID = 840;
const BARK_TRIS_LOW = 328;
/** 档间 bbox 容差（探针实测带 + 余量：Mid 卡不掩码 + 皮极值站点档间同保 → |Δ| 实测
 *  ≤ 0.001；Low |Δh| 实测 ≤ 0.12 / |Δw| 实测 ≤ 0.54——平展大叶卡横向伸出超壳卡宽轴
 *  的比例差〔大体量大卡档等比容差——lagerstroemia 4m 级树 Low XZ 0.6 同量级先例〕） */
const SPAN_TOL_MID = 0.05;
const SPAN_TOL_LOW_H = 0.15;
const SPAN_TOL_LOW_W = 0.6;
/** High w/h 带（8 槽 × 双卡 0.755–1.17——**族工程带 [0.74, 1.22] 全槽收敛锁
 *  〔3c 裁定 A 物理轴回调后收紧：slot-1 直立窄端 3a 涌现 0.67 越下界，经 stemLean
 *  5–17° + curve 0.28 最小幅度回调收敛 0.755——pittosporum slot-2「回调旋钮不调带」
 *  同型先例〕**；slot-2 宽扁端 1.17 带内宽端） */
const WH_MIN = 0.74;
const WH_MAX = 1.22;

/** 8 槽 × 双卡总面锁定表（Step 3a 探针 2026-10-06 全表 + **3c 裁定 A 回调轮 slot-1
 *  两行重出**〔物理轴回调改连续形态值 → slot-1 卡人口微变——[high, mid, low]；
 *  确定性下同 seed 同面数，快照逐位锁；**Mid/Low 双卡同值带差**：Mid 卡不掩码 →
 *  双卡差 = 裸枝丢弃数（≤ 0.5%）；Low 壳卡数随簇表 → 双卡同值） */
const TOTAL_LOCK: Record<`${number}/${'default' | 'blossom'}`, [number, number, number]> = {
  '0/default': [5388, 3932, 1328],
  '0/blossom': [5362, 3906, 1328],
  '1/default': [5680, 4224, 1412],
  '1/blossom': [5642, 4186, 1412],
  '2/default': [5156, 3700, 1364],
  '2/blossom': [5102, 3646, 1364],
  '3/default': [5674, 4218, 1380],
  '3/blossom': [5656, 4200, 1380],
  '4/default': [5244, 3788, 1320],
  '4/blossom': [5214, 3758, 1320],
  '5/default': [5618, 4162, 1436],
  '5/blossom': [5586, 4130, 1436],
  '6/default': [4254, 2798, 1132],
  '6/blossom': [4216, 2760, 1132],
  '7/default': [6170, 4714, 1476],
  '7/blossom': [6110, 4654, 1476],
};

const { track, disposeAll } = createGeometryTracker<ViburnumGeometryResult>();

/** 槽位构建（seed + 槽 profile + 档位 + 卡源——与资产路径 profileForSeed 同路由口径） */
function buildSlot(
  slot: number,
  level: ProceduralLevel = 'high',
  preset: ViburnumCardPresetId = 'default',
): ViburnumGeometryResult {
  return track(
    buildViburnumGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      VIBURNUM_SHAPE_PROFILES[Math.min(slot, VIBURNUM_SHAPE_PROFILES.length - 1)]!,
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
    const a = track(buildViburnumGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
    expect(a.stats).toEqual(b.stats);
  }, 60000);

  it(`slot-0 皮面 ${BARK_TRIS_LOCK} / 总面 ${TOTAL_HIGH_DEFAULT} 快照延续（High 快照口径；rng 消费 28439 六组合恒等锁在 viburnumStructure 分件——档间恒等的 rng 面不在此重复）`, () => {
    const { stats } = buildSlot(0);
    expect(stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(stats.barkTriangles + stats.leafTriangles + stats.flowerTriangles).toBe(TOTAL_HIGH_DEFAULT);
  }, 60000);
});

describe('档间 × 卡源间同源账目（发射省略不省略消费——骨架/簇位/卡候选决策档间同源）', () => {
  it('mid/low 的 stems / levelBranches / levelMeanStartRadius / l1AttachYs / clusters / clustersCulled / channels / cardCandidates / q 分桶 / 通透账与 high 逐位全等；皮拓扑派生账 2296→840→328（Mid = 基盖 24+基干 144+L1 160+L2 256+L3 256〔L4 不发射〕/ Low = 基盖 24+基干 144+L1 160——模块头发射计划对账）', () => {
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

  it('双卡骨架同源（同档 default/blossom 的 stems/clusters/channels/cardCandidates/通透账全等——rng 恒等的账目面；皮组逐位相等锁在 viburnumStructure 分件）+ Low 双卡壳卡数同值（壳卡数随簇表——Low 总面双卡同值的结构性保证；**blossom Low = 逐簇混布壳 ≠ default**：覆冠白花远读身份在 Low 延续）', () => {
    const high = buildSlot(0);
    const highBlossom = buildSlot(0, 'high', 'blossom');
    expect(highBlossom.stats.stems, '双卡干记录应同源（同 rng 流）').toEqual(high.stats.stems);
    expect(highBlossom.stats.clusters, '双卡簇位表应同源（簇位表不读 preset）').toEqual(high.stats.clusters);
    expect(highBlossom.stats.channels, '双卡通道表应同源').toEqual(high.stats.channels);
    expect(highBlossom.stats.cardCandidates, '双卡候选数应同源').toBe(high.stats.cardCandidates);
    expect(highBlossom.stats.channelRejects).toBe(high.stats.channelRejects);
    const low = buildSlot(0, 'low');
    const lowBlossom = buildSlot(0, 'low', 'blossom');
    expect(lowBlossom.stats.clusters, 'Low 双卡簇位表应同源（壳卡数随簇表）').toEqual(low.stats.clusters);
    expect(lowBlossom.stats.leafCards + lowBlossom.stats.flowerCards, 'Low 双卡壳卡总数应同值').toBe(low.stats.leafCards + low.stats.flowerCards);
    expect(lowBlossom.stats.flowerCards, 'blossom Low 应有花序壳（逐簇混布——花壳簇按簇内多数角色）').toBeGreaterThan(0);
    expect(lowBlossom.stats.leafCards, 'blossom Low 应有叶壳并存（混布）').toBeGreaterThan(0);
    expect(
      lowBlossom.geometry.getAttribute('position').array,
      'Low 双卡 geometry 应互异（blossom 混布壳 vs default 全叶壳——vs pittosporum Low 双卡恒等：本资产花序壳 9–15cm @Low 观距远读覆冠身份保留）',
    ).not.toEqual(low.geometry.getAttribute('position').array);
  }, 60000);
});

describe('Mid ⊂ High（卡不掩码 = 全存活卡子集的极限情形——带下限倒逼定档：50% 族标准掩码实测 1782–2800 撞 2500 下限，euonymus 首版同款先例；密度上修即回归掩码记档归主代理）', () => {
  it('slot-0/6/7 × 双卡：Mid 存活卡 XZ 位置块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）、逐簇烘焙卡量 = High 同簇、卡数比 = 1.0（同一存活集 + 角色路由档间同源）；Mid 皮 840', () => {
    for (const slot of [0, 6, 7]) {
      for (const preset of ['default', 'blossom'] as const) {
        const high = buildSlot(slot, 'high', preset);
        const mid = buildSlot(slot, 'mid', preset);
        const highCards = high.stats.leafCards + high.stats.flowerCards;
        const midCards = mid.stats.leafCards + mid.stats.flowerCards;
        expect(midCards, `slot-${slot} ${preset} Mid 应有存活卡`).toBeGreaterThan(0);
        expect(midCards, `slot-${slot} ${preset} Mid/High 卡数比应 = 1.0（不掩码——同一存活集；bare 丢弃两档一致）`).toBe(highCards);
        expect(mid.stats.bareDropped, `slot-${slot} ${preset} Mid 裸枝丢弃应与 High 同源`).toBe(high.stats.bareDropped);
        expect(mid.stats.barkTriangles, `slot-${slot} ${preset} Mid 皮拓扑应降至 840`).toBe(BARK_TRIS_MID);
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
        // 逐簇账目对齐：不掩码 → Mid 逐簇烘焙卡量 = High 同簇
        expect(mid.stats.clusterLeaves).toHaveLength(high.stats.clusterLeaves.length);
        for (let i = 0; i < high.stats.clusterLeaves.length; i++) {
          expect(mid.stats.clusterLeaves[i], `slot-${slot} ${preset} 簇 ${i} Mid 烘焙卡量应 = High（不掩码）`).toBe(high.stats.clusterLeaves[i]!);
        }
      }
    }
  }, 120000);
});

describe('Low 壳卡（逐保留簇 × 交叉双竖卡——隔 2 簇抽取实测 732–904 撞 800 下限 → 全簇壳，lagerstroemia 先例同法）', () => {
  it('Low 账目：leafCards + flowerCards = 保留簇 × 2（slot-0 = 250 簇 → 500 卡）+ 组 1 三角 = 保留簇 × 4 + 逐簇账（入选簇恒 2）+ 皮 328；default 全叶壳 / blossom 混布壳（花壳 + 叶壳并存）', () => {
    for (const preset of ['default', 'blossom'] as const) {
      const r = buildSlot(0, 'low', preset);
      const expected = r.stats.clusters.length * 2;
      expect(r.stats.leafCards + r.stats.flowerCards, `slot-0 ${preset} Low 壳卡总数应 = 保留簇 × 2（逐簇交叉双卡）`).toBe(expected);
      expect(r.geometry.groups[1]!.count / 3, `${preset} Low 组 1 三角应 = 保留簇 × 4（2 卡 × 2 tri）`).toBe(expected * 2);
      expect(r.geometry.groups[0]!.count / 3, `${preset} Low 皮面应 = 328`).toBe(BARK_TRIS_LOW);
      expect(r.stats.clusterLeaves.reduce((s, n) => s + n, 0), `${preset} Low 逐簇账总和应 = 壳卡数`).toBe(expected);
      for (const n of r.stats.clusterLeaves) {
        expect(n, `${preset} Low 逐簇账应恒 2（逐保留簇交叉双卡）`).toBe(2);
      }
      if (preset === 'default') {
        expect(r.stats.flowerCards, 'default Low 应零花序壳（全叶壳）').toBe(0);
      } else {
        expect(r.stats.flowerCards, 'blossom Low 花序壳应 > 0（L4 簇多数角色 = 花）').toBeGreaterThan(0);
      }
    }
  }, 60000);

  it('Low 壳卡 uv 随卡语言域走：default 全叶壳 v ⊂ [0.0, 2.97] + u = 卡内横向空间坐标 {0,1}（与 High 对列烘焙卡同契约）；blossom 混布壳两域并存（花壳 v ⊂ [3.0, 5.95] + u = 逐卡相位 / 叶壳叶域）+ aLeafRand 同卡 6 顶点同值 ∈ [0,1) + aBend 根→尖非降 + 皮组 rand/bend 恒 0', () => {
    for (const preset of ['default', 'blossom'] as const) {
      const r = buildSlot(0, 'low', preset);
      const uv = r.geometry.getAttribute('uv');
      const rand = r.geometry.getAttribute('aLeafRand');
      const bend = r.geometry.getAttribute('aBend');
      const card = r.geometry.groups[1]!;
      const uLayout = [0, 1, 1, 0, 1, 0] as const; // emitCard 顶点流 r0 r1 t1 | r0 t1 t0 的横向坐标布局
      let domainBad = 0;
      let uBad = 0;
      let bendBad = 0;
      let flowerShell = 0;
      let leafShell = 0;
      for (let base = card.start; base < card.start + card.count; base += 6) {
        const cardRand = rand.array[base]!;
        if (cardRand < 0 || cardRand >= 1) uBad++;
        const isFlower = uv.array[base * 2 + 1]! >= 3.0;
        if (isFlower) flowerShell++;
        else leafShell++;
        for (let k = 0; k < 6; k++) {
          const v = uv.array[(base + k) * 2 + 1]!;
          if (isFlower) {
            if (v < 3.0 - 1e-6 || v > 5.95 + 1e-6) domainBad++;
            if (Math.abs(uv.array[(base + k) * 2]! - cardRand) > 1e-9) uBad++; // 花壳 u = 逐卡相位
          } else {
            if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) domainBad++;
            if (Math.abs(uv.array[(base + k) * 2]! - uLayout[k]) > 1e-9) uBad++; // 叶壳 u = 横向空间坐标
          }
          if (rand.array[base + k]! !== cardRand) uBad++;
        }
        if (bend.array[base]! > bend.array[base + 2]! + 1e-9) bendBad++;
      }
      expect(domainBad, `${preset} Low 壳卡 v 域应随卡语言走（叶域/花序域——无域间隙混入）`).toBe(0);
      expect(uBad, `${preset} Low 壳卡 u 语义应随卡语言走（叶壳横向坐标 / 花壳逐卡相位）+ aLeafRand 同卡同值`).toBe(0);
      expect(bendBad, `${preset} Low 壳卡 aBend 应根→尖非降（同公式同常数——档间/卡源间一致面）`).toBe(0);
      if (preset === 'blossom') {
        expect(flowerShell, 'blossom Low 花壳块应 = stats.flowerCards').toBe(r.stats.flowerCards);
        expect(leafShell, 'blossom Low 叶壳块应 = stats.leafCards').toBe(r.stats.leafCards);
      } else {
        expect(leafShell, 'default Low 全叶壳块').toBe(r.stats.leafCards);
      }
      const bark = r.geometry.groups[0]!;
      let badZero = 0;
      for (let i = bark.start; i < bark.start + bark.count; i++) {
        if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
      }
      expect(badZero, `${preset} Low 皮组 aLeafRand/aBend 应恒 0`).toBe(0);
    }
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

describe('8 槽 × 3 档 × 双卡横扫（48 组合面数全表锁 + 预算带 / 恰 2 组 / minY / 档间轮廓连续 / High w/h 带 / 法线健康）', () => {
  it('总面逐位 = 探针全表锁定；预算带对账（High ≤ 20000〔实测 4216–6170〕/ Mid 2500–5000〔实测 2760–4714 全落带——**Mid 不掩码定档**：50% 掩码实测 1782–2800 撞下限，euonymus 首版同款先例〕/ Low 800–1600〔实测 1132–1476 全落带——逐保留簇壳定档〕）；恰 2 组 + 组账守恒；minY 全 0；档间 bbox 连续（Mid |Δ| ≤ 0.05 / Low |Δh| ≤ 0.15、|Δw| ≤ 0.60〔大体量大卡档等比容差——lagerstroemia 4m 级先例同量级〕）；High w/h ⊂ [0.74, 1.22]（族工程带全槽收敛——3c 裁定 A 回调后收紧）；法线有限', () => {
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'blossom'] as const) {
        const lock = TOTAL_LOCK[`${slot}/${preset}`];
        const spans = {} as Record<ProceduralLevel, { xz: number; y: number; minY: number }>;
        for (let li = 0; li < LEVELS.length; li++) {
          const level = LEVELS[li]!;
          const r = buildSlot(slot, level, preset);
          const total = r.stats.barkTriangles + r.stats.leafTriangles + r.stats.flowerTriangles;
          // 面数全表锁（探针快照——确定性下同 seed 同面数）
          expect(total, `slot-${slot} ${preset} ${level} 总面应 = 全表锁定值 ${lock[li]}`).toBe(lock[li]);
          // 预算带对账（灌木族带 014.1 终态 / lod-spec §5.2 硬界——48 组合全落带）
          if (level === 'high') {
            expect(total, `slot-${slot} ${preset} High 总面应 ≤ 20000（灌木族带上限）`).toBeLessThanOrEqual(20000);
          } else if (level === 'mid') {
            expect(total, `slot-${slot} ${preset} Mid 总面应落 2500–5000`).toBeGreaterThanOrEqual(2500);
            expect(total).toBeLessThanOrEqual(5000);
          } else {
            expect(total, `slot-${slot} ${preset} Low 总面应落 800–1600`).toBeGreaterThanOrEqual(800);
            expect(total).toBeLessThanOrEqual(1600);
          }
          // 恰 2 组 + 组账守恒
          expect(r.geometry.groups, `slot-${slot} ${level}/${preset} 应恰 2 组`).toHaveLength(2);
          expect(r.geometry.groups[0]!.materialIndex).toBe(0);
          expect(r.geometry.groups[1]!.materialIndex).toBe(1);
          expect(r.geometry.groups[0]!.count / 3, `slot-${slot} ${level}/${preset} 组 0 三角 = 纯皮拓扑`).toBe(r.stats.barkTriangles);
          expect(r.geometry.groups[1]!.count / 3, `slot-${slot} ${level}/${preset} 组 1 三角 = (对列+圆锥序) × 2`).toBe(
            (r.stats.leafCards + r.stats.flowerCards) * 2,
          );
          // 法线健康（皮/卡/壳卡 flat 法线全覆盖）
          const nrm = r.geometry.getAttribute('normal');
          let bad = 0;
          for (let i = 0; i < nrm.array.length; i++) if (!Number.isFinite(nrm.array[i])) bad++;
          expect(bad, `slot-${slot} ${level}/${preset} 法线应有限无 NaN`).toBe(0);
          // bbox：minY 贴地 + High w/h 实测带
          const s = spanOf(r);
          expect(Math.abs(s.minY), `slot-${slot} ${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
          if (level === 'high') {
            expect(s.xz / s.y, `slot-${slot} ${preset} High w/h 应 ⊂ [${WH_MIN}, ${WH_MAX}]（slot-1 0.67 越族带下界记档——Structure 分件同款）`).toBeGreaterThanOrEqual(WH_MIN);
            expect(s.xz / s.y).toBeLessThanOrEqual(WH_MAX);
          }
          spans[level] = s;
        }
        // 档间轮廓连续（档间身份一致——「同一棵树远近都是那棵树」）
        expect(Math.abs(spans.mid.xz - spans.high.xz), `slot-${slot} ${preset} Mid XZ 跨与 High 差应 ≤ ${SPAN_TOL_MID}`).toBeLessThanOrEqual(SPAN_TOL_MID);
        expect(Math.abs(spans.mid.y - spans.high.y), `slot-${slot} ${preset} Mid 总高与 High 差应 ≤ ${SPAN_TOL_MID}`).toBeLessThanOrEqual(SPAN_TOL_MID);
        expect(Math.abs(spans.low.xz - spans.high.xz), `slot-${slot} ${preset} Low XZ 跨与 High 差应 ≤ ${SPAN_TOL_LOW_W}（大体量大卡档等比容差——Low 恒窄不涨出）`).toBeLessThanOrEqual(SPAN_TOL_LOW_W);
        expect(Math.abs(spans.low.y - spans.high.y), `slot-${slot} ${preset} Low 总高与 High 差应 ≤ ${SPAN_TOL_LOW_H}`).toBeLessThanOrEqual(SPAN_TOL_LOW_H);
      }
    }
  }, 300000);
});
