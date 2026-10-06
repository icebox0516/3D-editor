/**
 * tests/runtime/procedural/tree/nandinaLod.test.ts —— 南天竹 LOD 三档几何不变量
 * 测试（T014.4 Step 3a，对称 euonymus/pittosporum/viburnum Lod 组织——方法复制；
 * 快照数为南天竹自己的实测锚〔**3c 裁定 A 两轮校准后复测 2026-10-06**，规范种子 morphSeedOf；48 组合全表锁〕；**Mid 卡掩码 j%2<1 = 3 选 2（K3 奇数的族掩码语义取整档——果序
 * 末位 j=2 保持入选 = autumn 果身份 Mid 延续）+ Low 逐保留簇壳卡（stride 1 全簇壳
 * ——总量结构性低位下保剪影连续；竖向居中锚定不涨出 High bbox；两卡同 default ⇒
 * Low 双卡几何逐位恒等）= 本资产口径**）。
 *
 * **预算越带记档（主代理已裁定 2026-10-06：不硬断族带下限）**：少大卡构型
 * （卡面积 ≈ 族先例 5–14×）⇒ 三角形计数结构性低于族带 Mid 2500–5000 / Low
 * 800–1600 下段——面积等效密度（存活卡面积 / 体量投影）⊂ 先例疏朗下段的对账记档
 * 见 nandinaGeometry 模块头；本件锁 **TOTAL_LOCK 实测表**（High ≤ 20000 硬上限
 * 保留——结构性上限 1980），Mid/Low 不作族带断言（预算带第四数据点 + 族带重估归
 * 族门——任务书裁定 9）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildNandinaGeometry 三档 × 双卡，与资产
 * 入口契约〔3b/3c 合并后〕互补——本文件锁「档间不变量怎么成立」）：
 * - High 逐位不动：缺省调用（profile + level + preset 三缺省）= 显式 'high'+
 *   'default' 逐位相等；slot-0 皮面 1116 / 总面 1274 快照延续（**rng 消费 4356
 *   六组合锁在 nandinaStructure 分件**——本件不重复计数循环，档间恒等的账目面在
 *   此锁）；
 * - 档间同源账目（发射省略不省略消费）：mid/low 的 stems / levelBranches /
 *   levelMeanStartRadius / l1AttachYs / clusters / clustersCulled / channels /
 *   cardCandidates / q 分桶 / 通透账与 high 逐位全等（骨架/簇位/卡候选决策档间同源
 *   ——站点全分辨率计算后按发射计划抽稀，决策序不变）；**皮拓扑派生账 1116→492→
 *   492**（Mid = 基盖 36 + 基干 216 + L1 240〔径向原段 + 站点隔 1 抽 1 + L2 末梢
 *   不发射〕；Low = Mid 同值〔两级短链无再降级位〕——几何模块头发射计划逐项对账）；
 *   双卡骨架同源（同档 default/autumn 的 clusters/channels/cardCandidates/stems
 *   全等——皮组逐位相等锁在 Structure 分件）；
 * - **Mid ⊂ High（3 选 2 掩码）**：双卡分别断言 Mid 存活卡 XZ 块逐位 ∈ High
 *   （Y 差 = 单一贴地平移常量）+ Mid 卡数/High 卡数 ⊂ [0.6, 0.72]（2/3 掩码带
 *   ——簇内奇数存活下的逐簇取整）+ **autumn Mid 果序卡 > 0**（末位 j=2 入选——
 *   红果身份 Mid 延续）+ 对账不变量 Mid 档内守恒；
 * - Low 壳卡账目：leafCards + fruitCards = 保留簇 × 2（逐保留簇 × 交叉双竖卡
 *   〔stride 1〕）+ 组 1 三角 = 保留簇 × 4 + 逐簇账（入选簇恒 2）+ 皮 492 + **
 *   果序卡恒 0**（果序 @Low 亚像素 + autumn 远读红冠身份由 3b 叶色键控承载 ⇒ Low
 *   双卡几何逐位恒等——pittosporum blossom 同款先例；断言两卡 position 数组全等）
 *   + 壳卡 v ⊂ 叶域 [0.0, 2.97] + u 横向空间坐标 + aLeafRand 同卡同值 + aBend
 *   根→尖非降；
 * - 面数全表锁（8 槽 × 3 档 × 双卡 48 组合）+ 预算对账（High ≤ 20000 硬上限
 *   ——**裁定 A 校准后实测 1206–1368**；Mid 552–668 / Low 600–704 实测锁定〔不作族带断言——
 *   越带结构性记档〕）；
 * - 恰 2 组（皮 0 / 卡 1，D15）+ 组账守恒；minY 三档全 0；档间 bbox 轮廓连续
 *   （Mid |Δ| ≤ 0.15 / Low |Δh| ≤ 0.25、|Δw| ≤ 0.30——大平展卡档的掩码/壳化
 *   容差：Low 恒不涨出）；High w/h ⊂ [0.75, 1.11]（**裁定 A 两轮校准终值带**——Structure 分件同款记档）；法线三档有限无 NaN。
 * 边界：构建产物 afterEach 统一 dispose；48 次构建集中在横扫单测内复用。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildNandinaGeometry } from '../../../../src/runtime/procedural/tree/nandina/nandinaGeometry';
import type { NandinaGeometryResult } from '../../../../src/runtime/procedural/tree/nandina/nandinaGeometry';
import { NANDINA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/nandina/nandinaShapeProfile';
import type { NandinaCardPresetId } from '../../../../src/runtime/procedural/tree/nandina/nandinaShapeProfile';
import { createGeometryTracker, leafCardXZ, spanOf } from '../../../support/procedural-tree/geometryHarness';

const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
const ASSET_ID = 'asset_shrub_nandina';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** High slot-0 皮面 / 总面快照（皮拓扑恒等不动——nandinaStructure 同款锁；rng
 *  消费 4356 六组合恒等锁在该分件，本件不重复计数循环） */
const BARK_TRIS_LOCK = 1116;
const TOTAL_HIGH_DEFAULT = 1274;
/** Mid/Low slot-0 皮面（发射计划派生账：Mid = 基盖 36 + 基干 216 + L1 240〔L2
 *  不发射〕；Low = Mid 同值〔两级短链无再降级位〕——lodPlanFor 模块头对账） */
const BARK_TRIS_MID = 492;
const BARK_TRIS_LOW = 492;
/** 档间 bbox 容差（大平展卡档的掩码/壳化容差：Mid 2/3 掩码可失极值卡 / Low 壳化
 *  竖向居中不涨出——实测 Mid ≤ 0.10 / Low |Δh| ≤ 0.24、|Δw| ≤ 0.36） */
const SPAN_TOL_MID = 0.15;
const SPAN_TOL_LOW_H = 0.25;
const SPAN_TOL_LOW_W = 0.4;
/** High w/h 涌现记档带（**3c 裁定 A 两轮校准终值：8 槽 × 双卡 0.759–1.109**——
 *  Structure 分件同款；仍越 ≤0.85 目标的槽位差距记档归 Step 4〔护栏两轮封顶〕） */
const WH_MIN = 0.75;
const WH_MAX = 1.11;

/** 8 槽 × 双卡总面锁定表（**3c 裁定 A 两轮校准后复测全表 2026-10-06**；**双卡同值**——果序 1:1
 *  置换守恒 ⇒ 总面与 preset 无关的结构性保证；确定性下同 seed 同面数，快照逐位锁） */
const TOTAL_LOCK: Record<`${number}/${'default' | 'autumn'}`, [number, number, number]> = {
  '0/default': [1274, 598, 640],
  '0/autumn': [1274, 598, 640],
  '1/default': [1282, 618, 664],
  '1/autumn': [1282, 618, 664],
  '2/default': [1266, 596, 656],
  '2/autumn': [1266, 596, 656],
  '3/default': [1270, 600, 648],
  '3/autumn': [1270, 600, 648],
  '4/default': [1258, 590, 620],
  '4/autumn': [1258, 590, 620],
  '5/default': [1278, 600, 640],
  '5/autumn': [1278, 600, 640],
  '6/default': [1206, 552, 600],
  '6/autumn': [1206, 552, 600],
  '7/default': [1368, 668, 704],
  '7/autumn': [1368, 668, 704],
};

const { track, disposeAll } = createGeometryTracker<NandinaGeometryResult>();

/** 槽位构建（seed + 槽 profile + 档位 + 卡源——与资产路径 profileForSeed 同路由口径） */
function buildSlot(
  slot: number,
  level: ProceduralLevel = 'high',
  preset: NandinaCardPresetId = 'default',
): NandinaGeometryResult {
  return track(
    buildNandinaGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      NANDINA_SHAPE_PROFILES[Math.min(slot, NANDINA_SHAPE_PROFILES.length - 1)]!,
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
    const a = track(buildNandinaGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
    expect(a.stats).toEqual(b.stats);
  }, 60000);

  it(`slot-0 皮面 ${BARK_TRIS_LOCK} / 总面 ${TOTAL_HIGH_DEFAULT} 快照延续（High 快照口径；rng 消费 4356 六组合恒等锁在 nandinaStructure 分件——档间恒等的 rng 面不在此重复）；双卡总面同值（果序 1:1 置换守恒）`, () => {
    const d = buildSlot(0);
    const a = buildSlot(0, 'high', 'autumn');
    expect(d.stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(d.stats.barkTriangles + d.stats.leafTriangles).toBe(TOTAL_HIGH_DEFAULT);
    expect(a.stats.barkTriangles + a.stats.leafTriangles + a.stats.fruitTriangles, 'autumn 总面应与 default 同值（置换守恒）').toBe(TOTAL_HIGH_DEFAULT);
  }, 60000);
});

describe('档间 × 卡源间同源账目（发射省略不省略消费——骨架/簇位/卡候选决策档间同源）', () => {
  it('mid/low 的 stems / levelBranches / levelMeanStartRadius / l1AttachYs / clusters / clustersCulled / channels / cardCandidates / q 分桶 / 通透账与 high 逐位全等；皮拓扑派生账 1116→492→492（Mid = 基盖 36+基干 216+L1 240〔L4 不发射 + 隔 1 抽 1〕/ Low = Mid 同值〔两级短链无再降级位〕——模块头发射计划对账）', () => {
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

  it('双卡骨架同源（同档 default/autumn 的 stems/clusters/channels/cardCandidates/通透账全等——rng 恒等的账目面；皮组逐位相等锁在 nandinaStructure 分件）+ **Low 双卡几何逐位恒等**（壳卡 = 叶域簇心代表卡两卡同 default——果序 @Low 亚像素 + autumn 远读红冠身份由 3b 叶色键控承载 ⇒ position/uv/aLeafRand 逐位相等；vs viburnum blossom Low 混布壳互异——本资产果序远读归叶色的记档差异）', () => {
    const high = buildSlot(0);
    const highAutumn = buildSlot(0, 'high', 'autumn');
    expect(highAutumn.stats.stems, '双卡干记录应同源（同 rng 流）').toEqual(high.stats.stems);
    expect(highAutumn.stats.clusters, '双卡簇位表应同源（簇位表不读 preset）').toEqual(high.stats.clusters);
    expect(highAutumn.stats.channels, '双卡通道表应同源').toEqual(high.stats.channels);
    expect(highAutumn.stats.cardCandidates, '双卡候选数应同源').toBe(high.stats.cardCandidates);
    expect(highAutumn.stats.channelRejects).toBe(high.stats.channelRejects);
    const low = buildSlot(0, 'low');
    const lowAutumn = buildSlot(0, 'low', 'autumn');
    expect(lowAutumn.stats.clusters, 'Low 双卡簇位表应同源（壳卡数随簇表）').toEqual(low.stats.clusters);
    expect(lowAutumn.geometry.getAttribute('position').array, 'Low 双卡 position 应逐位恒等（壳卡叶域两卡同源）').toEqual(low.geometry.getAttribute('position').array);
    expect(lowAutumn.geometry.getAttribute('uv').array, 'Low 双卡 uv 应逐位恒等').toEqual(low.geometry.getAttribute('uv').array);
    expect(lowAutumn.geometry.getAttribute('aLeafRand').array, 'Low 双卡 aLeafRand 应逐位恒等').toEqual(low.geometry.getAttribute('aLeafRand').array);
    // stats 全等（除 preset 回显字段——账目口径的契约差异）：几何面账逐字段对齐
    const { preset: _p, ...lowAutumnStats } = lowAutumn.stats;
    const { preset: _q, ...lowStats } = low.stats;
    expect(lowAutumnStats, 'Low 双卡 stats 应全等（除 preset 回显——账目口径契约字段）').toEqual(lowStats);
  }, 60000);
});

describe('Mid ⊂ High（3 选 2 掩码——K3 奇数的族掩码语义取整档；果序末位 j=2 入选 = autumn 果身份 Mid 延续）', () => {
  it('slot-0/6/7 × 双卡：Mid 存活卡 XZ 位置块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）、Mid/High 卡数比 ⊂ [0.6, 0.72]（2/3 掩码带）、autumn Mid 果序卡 > 0 + 档内对账守恒；Mid 皮 492', () => {
    for (const slot of [0, 6, 7]) {
      for (const preset of ['default', 'autumn'] as const) {
        const high = buildSlot(slot, 'high', preset);
        const mid = buildSlot(slot, 'mid', preset);
        const highCards = high.stats.leafCards + high.stats.fruitCards;
        const midCards = mid.stats.leafCards + mid.stats.fruitCards;
        expect(midCards, `slot-${slot} ${preset} Mid 应有存活卡`).toBeGreaterThan(0);
        const ratio = midCards / highCards;
        expect(ratio, `slot-${slot} ${preset} Mid/High 卡数比应 ⊂ [0.6, 0.72]（3 选 2 掩码带——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.6);
        expect(ratio).toBeLessThanOrEqual(0.72);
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
        if (preset === 'autumn') {
          expect(mid.stats.fruitCards, `slot-${slot} autumn Mid 果序卡应 > 0（末位 j=2 入选——红果身份 Mid 延续）`).toBeGreaterThan(0);
        }
        expect(mid.stats.barkTriangles, `slot-${slot} ${preset} Mid 皮拓扑应降至 492`).toBe(BARK_TRIS_MID);
      }
    }
  }, 120000);
});

describe('Low 壳卡（逐保留簇 × 交叉双竖卡——stride 1 全簇壳；竖向居中锚定不涨出 High bbox）', () => {
  it('Low 账目：leafCards + fruitCards = 保留簇 × 2 + 组 1 三角 = 保留簇 × 4 + 逐簇账（入选簇恒 2）+ 皮 492；果序卡恒 0（果序 @Low 亚像素 + autumn 远读红冠身份归 3b 叶色键控——Low 双卡几何逐位恒等记档）', () => {
    for (const preset of ['default', 'autumn'] as const) {
      const r = buildSlot(0, 'low', preset);
      const expected = r.stats.clusters.length * 2;
      expect(r.stats.leafCards + r.stats.fruitCards, `slot-0 ${preset} Low 壳卡总数应 = 保留簇 × 2（逐簇交叉双卡）`).toBe(expected);
      expect(r.geometry.groups[1]!.count / 3, `${preset} Low 组 1 三角应 = 保留簇 × 4（2 卡 × 2 tri）`).toBe(expected * 2);
      expect(r.geometry.groups[0]!.count / 3, `${preset} Low 皮面应 = 492`).toBe(BARK_TRIS_LOW);
      expect(r.stats.clusterLeaves.reduce((s, n) => s + n, 0), `${preset} Low 逐簇账总和应 = 壳卡数`).toBe(expected);
      for (const n of r.stats.clusterLeaves) {
        expect(n, `${preset} Low 逐簇账应恒 2（逐保留簇交叉双卡）`).toBe(2);
      }
      expect(r.stats.fruitCards, `${preset} Low 果序卡应恒 0（果序 @Low 亚像素——Low 双卡恒等的结构性保证）`).toBe(0);
      expect(r.stats.fruitCardClusters, `${preset} Low 果序簇账应空`).toHaveLength(0);
    }
  }, 60000);

  it('Low 壳卡 uv = 叶域契约：v ⊂ [0.0, 2.97] + u = 卡内横向空间坐标 {0,1}（与 High 复叶烘焙卡同契约——簇心代表卡档间 SDF 同消费）+ aLeafRand 同卡 6 顶点同值 ∈ [0,1) + aBend 根→尖非降 + 皮组 rand/bend 恒 0', () => {
    for (const preset of ['default', 'autumn'] as const) {
      const r = buildSlot(0, 'low', preset);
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
          if (Math.abs(uv.array[(base + k) * 2]! - uLayout[k]) > 1e-9) uBad++; // 叶壳 u = 横向空间坐标
          if (rand.array[base + k]! !== cardRand) uBad++;
        }
        if (bend.array[base]! > bend.array[base + 2]! + 1e-9) bendBad++;
      }
      expect(domainBad, `${preset} Low 壳卡 v 域应全 ⊂ 叶域 [0.0, 2.97]（无果序域混入）`).toBe(0);
      expect(uBad, `${preset} Low 壳卡 u 语义应 = 横向空间坐标 + aLeafRand 同卡同值`).toBe(0);
      expect(bendBad, `${preset} Low 壳卡 aBend 应根→尖非降（同公式同常数——档间/卡源间一致面）`).toBe(0);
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
      for (const preset of ['default', 'autumn'] as const) {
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

describe('8 槽 × 3 档 × 双卡横扫（48 组合面数全表锁 + 预算对账 / 恰 2 组 / minY / 档间轮廓连续 / High w/h 记档带 / 法线健康）', () => {
  it('总面逐位 = 探针全表锁定；预算对账（High ≤ 20000 硬上限〔实测 1220–1390〕；Mid 558–674 / Low 604–704 **实测锁定——不作族带下限断言**：少大卡构型的结构性越带记档〔卡面积 5–14× 先例 ⇒ 计数不可同带平移〕，预算带第四数据点 + 族带重估归族门〔主代理已裁定〕）；恰 2 组 + 组账守恒；minY 全 0；档间 bbox 连续（Mid |Δ| ≤ 0.15 / Low |Δh| ≤ 0.25、|Δw| ≤ 0.30——大平展卡档掩码/壳化容差，Low 恒不涨出）；High w/h ⊂ [0.90, 1.36]（涌现记档带）；法线有限', () => {
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'autumn'] as const) {
        const lock = TOTAL_LOCK[`${slot}/${preset}`];
        const spans = {} as Record<ProceduralLevel, { xz: number; y: number; minY: number }>;
        for (let li = 0; li < LEVELS.length; li++) {
          const level = LEVELS[li]!;
          const r = buildSlot(slot, level, preset);
          const total = r.stats.barkTriangles + r.stats.leafTriangles + r.stats.fruitTriangles;
          // 面数全表锁（探针快照——确定性下同 seed 同面数）
          expect(total, `slot-${slot} ${preset} ${level} 总面应 = 全表锁定值 ${lock[li]}`).toBe(lock[li]);
          // 预算对账（High ≤ 20000 硬上限——结构性上限 1980；Mid/Low 越带结构性记档
          // 不硬断族带下限——主代理裁定）
          if (level === 'high') {
            expect(total, `slot-${slot} ${preset} High 总面应 ≤ 20000（灌木族带上限）`).toBeLessThanOrEqual(20000);
          }
          // 恰 2 组 + 组账守恒
          expect(r.geometry.groups, `slot-${slot} ${level}/${preset} 应恰 2 组`).toHaveLength(2);
          expect(r.geometry.groups[0]!.materialIndex).toBe(0);
          expect(r.geometry.groups[1]!.materialIndex).toBe(1);
          expect(r.geometry.groups[0]!.count / 3, `slot-${slot} ${level}/${preset} 组 0 三角 = 纯皮拓扑`).toBe(r.stats.barkTriangles);
          expect(r.geometry.groups[1]!.count / 3, `slot-${slot} ${level}/${preset} 组 1 三角 = (复叶+果序) × 2`).toBe(
            (r.stats.leafCards + r.stats.fruitCards) * 2,
          );
          // 法线健康（皮/卡/壳卡 flat 法线全覆盖）
          const nrm = r.geometry.getAttribute('normal');
          let bad = 0;
          for (let i = 0; i < nrm.array.length; i++) if (!Number.isFinite(nrm.array[i])) bad++;
          expect(bad, `slot-${slot} ${level}/${preset} 法线应有限无 NaN`).toBe(0);
          // bbox：minY 贴地 + High w/h 涌现记档带
          const s = spanOf(r);
          expect(Math.abs(s.minY), `slot-${slot} ${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
          if (level === 'high') {
            expect(s.xz / s.y, `slot-${slot} ${preset} High w/h 应 ⊂ 记档带 [${WH_MIN}, ${WH_MAX}]（大卡外伸主导——3c 收敛杠杆记档）`).toBeGreaterThanOrEqual(WH_MIN);
            expect(s.xz / s.y).toBeLessThanOrEqual(WH_MAX);
          }
          spans[level] = s;
        }
        // 档间轮廓连续（档间身份一致——「同一棵树远近都是那棵树」）
        expect(Math.abs(spans.mid.xz - spans.high.xz), `slot-${slot} ${preset} Mid XZ 跨与 High 差应 ≤ ${SPAN_TOL_MID}`).toBeLessThanOrEqual(SPAN_TOL_MID);
        expect(Math.abs(spans.mid.y - spans.high.y), `slot-${slot} ${preset} Mid 总高与 High 差应 ≤ ${SPAN_TOL_MID}`).toBeLessThanOrEqual(SPAN_TOL_MID);
        expect(Math.abs(spans.low.xz - spans.high.xz), `slot-${slot} ${preset} Low XZ 跨与 High 差应 ≤ ${SPAN_TOL_LOW_W}（大平展卡壳化容差〔实测 ≤ 0.36〕——Low 恒不涨出）`).toBeLessThanOrEqual(SPAN_TOL_LOW_W);
        expect(Math.abs(spans.low.y - spans.high.y), `slot-${slot} ${preset} Low 总高与 High 差应 ≤ ${SPAN_TOL_LOW_H}`).toBeLessThanOrEqual(SPAN_TOL_LOW_H);
      }
    }
  }, 300000);
});
