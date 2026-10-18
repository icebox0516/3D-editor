/**
 * tests/runtime/procedural/tree/rhododendronLod.test.ts —— 杜鹃 LOD 三档几何
 * 不变量测试（T014.7 Step 2 + 3a；**族级断言走 shrubFamilyHarness**——总面全表
 * 锁 / 预算带（bandPolicy band/band 成员策略）/ w-h 族带 / 档间容差 / 皮面三档
 * 期望值唯一源 = docs/procedural-assets/baselines/shrub-engineering-baseline.json
 * 的 rhododendron 成员行〔本资产 Step 3a 探针实测 2026-10-12 回填——数值零
 * 发明〕，本文件零硬编码族级数值；规范种子 morphSeedOf；48 组合全表锁随回填
 * 入基线；**Mid 卡掩码 j%2<1 = 9 选 5（K9 奇数的族掩码语义取整档——花位末
 * n 位 ⊇ j = K−1 = 8 ⊂ 偶数集恒入选 = 顶生簇每簇 ≥1 朵 Mid 存活的花身份
 * Mid 延续〔n ∈ {2..6} 跨奇偶序 ⇒ Mid 花卡为 High 的偶序子集而非全量——实测
 * slot-0 115/212 校准回调快照〕）+ Low 隔簇叶壳（stride 2）+ default 花面壳卡
 * （每个入选 L4 冠壳外带簇 1 朵——花身份 Low 保留判例第三例：观花资产远读
 * 花色冠混相无叶色承载位 ⇒ 花域壳卡为唯一承载位 ⇒ **Low 双卡几何互异**
 * 〔hibiscus/rosa 判例承接——观花资产 Low 双卡几何互异判例第三例〕）= 本资产
 * 口径**）。
 *
 * **预算对账（密丛带——三档全落带无越带记档）**：High 6476–8698 ≤ 20000 /
 * Mid 2688–3946 ⊆ [2500, 5000] 全落带 / Low default 1216–1368 ∥ foliage
 * 1136–1268 ⊆ [800, 1600] 全落带（48 组合全表锁 + 带断言——bandPolicy
 * band/band 全带断言〔vs rosa mid upper-only 越下界记档——本例 K9 候选
 * 计划下 Mid 结构性足量〕）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildRhododendronGeometry 三档 × 双卡，
 * 与资产入口契约〔收尾 Step 交付〕互补——本文件锁「档间不变量怎么成立」）：
 * - High 逐位不动：缺省调用（profile + level + preset 三缺省）= 显式 'high' +
 *   'default' 逐位相等；slot-0 皮面 3180 / 总面 7748 快照延续（**rng 消费
 *   36684 六组合锁在 rhododendronStructure 分件**——本件不重复计数循环，档间
 *   恒等的账目面在此锁）；
 * - 档间同源账目（发射省略不省略消费）：mid/low 的 stems / levelBranches /
 *   levelMeanStartRadius / l1AttachYs / clusters / clustersCulled / channels /
 *   cardCandidates / q 分桶 / 通透账与 high 逐位全等（骨架/簇位/卡候选决策档间
 *   同源——站点全分辨率计算后按发射计划抽稀，决策序不变）；**皮拓扑派生账
 *   3180→876→492**（Mid = 基盖 36 + 基干 216 + L1 240 + L2 384〔L3/L4 不发射
 *   + 隔 1 抽 1〕；Low = 36 + 216 + 240〔基干 + L1 极简管〕——几何模块头发射
 *   计划逐项对账）；双卡骨架同源（同档 default/foliage 的 clusters/channels/
 *   cardCandidates/stems 全等——皮组逐位相等锁在 Structure 分件）；
 * - **Mid ⊂ High（9 选 5 掩码）**：双卡分别断言 Mid 存活卡 XZ 块逐位 ∈ High
 *   （Y 差 = 单一贴地平移常量）+ Mid 卡数/High 卡数 ⊂ [0.53, 0.58]（5/9 掩码
 *   带——簇内奇数存活下的逐簇取整）+ **default Mid 花卡 > 0 且 ≤ High 花卡**
 *   （花位末 n 位 ⊇ j=8 ⊂ 掩码偶数集——顶生簇每簇 ≥1 朵 Mid 存活的花身份
 *   Mid 延续；n 跨奇偶序 ⇒ 偶序子集非全量）+ 对账不变量 Mid 档内守恒；
 * - Low 壳卡账目：leafCards = 入选簇 × 2（隔 2 簇 × 交叉双卡）+ **default
 *   flowerCards = 入选 L4 顶位簇数**（花面壳卡人口 ≈ High 花卡簇基 1/2——花
 *   身份 Low 保留判例第三例）+ 组 1 三角 = (单叶 + 花) × 2 + 逐簇账（入选簇
 *   2 / 入选 L4 顶位簇 default 3）+ 皮 492 + **Low 双卡几何互异**（花域壳卡
 *   人口差——断言两卡 position 数组互异 + foliage 恒零花卡 + 双卡叶壳人口
 *   同值〔互异全来自花面壳卡〕）+ 壳卡 uv 双域契约（叶壳 = 叶域 + u 横向空间
 *   坐标 / 花壳 = 花域 + u 逐卡相位）+ aLeafRand 同卡同值 + aBend 根→尖非降；
 * - 面数全表锁（8 槽 × 3 档 × 双卡 48 组合）+ 预算对账（bandPolicy band/band
 *   ——High ≤ 20000 / Mid ⊆ [2500, 5000] / Low ⊆ [800, 1600] 三档全落带
 *   ——预算带第七数据点）；
 * - 恰 2 组（皮 0 / 卡 1，D15）+ 组账守恒；minY 三档全 0；档间 bbox 轮廓连续
 *   （成员容差行 0.05/0.05/0.25——实测 maxima 0.016/0.025/0.155 带余量锁）+
 *   **Low 恒不涨出**〔竖向居中锚定壳卡〕；High w/h ⊆ 族带 [0.74, 1.22]
 *   （familyBand 起步——实测 0.858–1.197 无越带槽〔校准轮后实测带——花位外冠化
 *   微扩 default 上端〕；Structure 分件同款带锁）；
 *   presets 族级断言（D44 非空 + default 居首——preset id 表自 profile 切换
 *   表键导出，资产入口 meta 归收尾 Step 对账）；法线三档有限无 NaN。
 * 边界：构建产物 afterEach 统一 dispose；48 次构建集中在横扫单测内复用。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildRhododendronGeometry } from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronGeometry';
import type { RhododendronGeometryResult } from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronGeometry';
import { RHODODENDRON_FLOWER_SHELL_Q } from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronGeometry';
import { RHODODENDRON_CARD_PRESETS, RHODODENDRON_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronShapeProfile';
import type { RhododendronCardPresetId } from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronShapeProfile';
import { createGeometryTracker, leafCardXZ, spanOf } from '../../../support/procedural-tree/geometryHarness';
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
const ASSET_ID = 'asset_shrub_rhododendron';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** 族级断言期望值唯一源 = 工程基线（本资产探针实测回填成员行——本文件族级数值
 *  零硬编码：总面全表锁 / 预算带〔bandPolicy band/band〕/ w-h 族带 / 档间容差 /
 *  皮面三档全部经 shrubFamilyHarness 消费；rng 六组合恒等锁在
 *  rhododendronStructure 分件〔亦经基线单源〕，本件不重复计数循环） */
const shrubBaseline = loadShrubBaseline();
/** High slot-0 皮面 / 总面快照（皮拓扑恒等不动——rhododendronStructure 同款锁；
 *  rng 六组合恒等锁在该分件，本件不重复计数循环） */
const BARK_TRIS_LOCK = shrubBaseline.barkTopology.members.rhododendron!.high;
const TOTAL_HIGH_DEFAULT = shrubBaseline.triSweep.members.rhododendron!.totals['0/default']![0];
/** Mid/Low slot-0 皮面（发射计划派生账：Mid = 基盖 36 + 基干 216 + L1 240 +
 *  L2 384〔L3/L4 不发射〕；Low = 36 + 216 + 240〔基干 + L1〕——lodPlanFor
 *  模块头对账） */
const BARK_TRIS_MID = shrubBaseline.barkTopology.members.rhododendron!.mid;
const BARK_TRIS_LOW = shrubBaseline.barkTopology.members.rhododendron!.low;
/** presets 声明面（资产入口 meta 归收尾 Step——preset id 表自 profile 切换表
 *  键导出，D44 族级断言消费口径） */
const PRESET_IDS = Object.keys(RHODODENDRON_CARD_PRESETS).sort((a, b) =>
  a === 'default' ? -1 : b === 'default' ? 1 : a.localeCompare(b),
) as RhododendronCardPresetId[];

const { track, disposeAll } = createGeometryTracker<RhododendronGeometryResult>();

/** 槽位构建（seed + 槽 profile + 档位 + 卡源——与资产路径 profileForSeed 同路由口径） */
function buildSlot(
  slot: number,
  level: ProceduralLevel = 'high',
  preset: RhododendronCardPresetId = 'default',
): RhododendronGeometryResult {
  return track(
    buildRhododendronGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      RHODODENDRON_SHAPE_PROFILES[Math.min(slot, RHODODENDRON_SHAPE_PROFILES.length - 1)]!,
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
    const a = track(buildRhododendronGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
    expect(a.stats).toEqual(b.stats);
  }, 60000);

  it(`slot-0 皮面 ${BARK_TRIS_LOCK} / 总面 ${TOTAL_HIGH_DEFAULT} 快照延续（High 快照口径；rng 消费 36684 六组合恒等锁在 rhododendronStructure 分件——档间恒等的 rng 面不在此重复）；High/Mid 双卡总面同值（花卡 1:1 置换守恒）`, () => {
    const d = buildSlot(0);
    const f = buildSlot(0, 'high', 'foliage');
    expect(d.stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(d.stats.barkTriangles + d.stats.leafTriangles + d.stats.flowerTriangles).toBe(TOTAL_HIGH_DEFAULT);
    expect(f.stats.barkTriangles + f.stats.leafTriangles, 'foliage 总面应与 default 同值（置换守恒）').toBe(TOTAL_HIGH_DEFAULT);
  }, 60000);
});

describe('档间 × 卡源间同源账目（发射省略不省略消费——骨架/簇位/卡候选决策档间同源）', () => {
  it('mid/low 的 stems / levelBranches / levelMeanStartRadius / l1AttachYs / clusters / clustersCulled / channels / cardCandidates / q 分桶 / 通透账与 high 逐位全等；皮拓扑派生账 3180→876→492（Mid = 基盖 36+基干 216+L1 240+L2 384〔L3/L4 不发射 + 隔 1 抽 1〕/ Low = 36+216+240〔基干 + L1 极简管〕——模块头发射计划对账）', () => {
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

  it('双卡骨架同源（同档 default/foliage 的 stems/clusters/channels/cardCandidates/通透账全等——rng 恒等的账目面；皮组逐位相等锁在 rhododendronStructure 分件）+ **Low 双卡几何互异**（花面壳卡人口差——花身份 Low 保留判例第三例：default/foliage 叶冠同绿，花色冠混相无叶色承载位 ⇒ 花域壳卡为唯一承载位；壳卡零 rng ⇒ Low 双卡 rng 消费仍逐位恒等〔36684 锁在 Structure 分件〕）', () => {
    const high = buildSlot(0);
    const highFoliage = buildSlot(0, 'high', 'foliage');
    expect(highFoliage.stats.stems, '双卡干记录应同源（同 rng 流）').toEqual(high.stats.stems);
    expect(highFoliage.stats.clusters, '双卡簇位表应同源（簇位表不读 preset）').toEqual(high.stats.clusters);
    expect(highFoliage.stats.channels, '双卡通道表应同源').toEqual(high.stats.channels);
    expect(highFoliage.stats.cardCandidates, '双卡候选数应同源').toBe(high.stats.cardCandidates);
    expect(highFoliage.stats.channelRejects).toBe(high.stats.channelRejects);
    const low = buildSlot(0, 'low');
    const lowFoliage = buildSlot(0, 'low', 'foliage');
    expect(lowFoliage.stats.clusters, 'Low 双卡簇位表应同源（壳卡数随簇表）').toEqual(low.stats.clusters);
    expect(lowFoliage.geometry.getAttribute('position').array, 'Low 双卡 position 应互异（default 花面壳卡人口——花身份 Low 保留的 presetSplitsGeometry 语义，观花资产判例第三例）').not.toEqual(low.geometry.getAttribute('position').array);
    expect(low.stats.flowerCards, 'Low default 花面壳卡应 > 0（花身份 Low 保留判据）').toBeGreaterThan(0);
    expect(lowFoliage.stats.flowerCards, 'Low foliage 应恒零花卡').toBe(0);
    // 壳卡零 rng 派生的账目面：Low 双卡叶壳人口同值（互异全来自花面壳卡）
    expect(lowFoliage.stats.leafCards, 'Low 双卡叶壳人口应同值（互异全来自花面壳卡）').toBe(low.stats.leafCards);
  }, 60000);
});

describe('Mid ⊂ High（9 选 5 掩码——K9 奇数的族掩码语义取整档；花位末 n 位 ⊇ j=8 ⊂ 偶数集恒入选 = 顶生簇每簇 ≥1 朵 Mid 存活的花身份 Mid 延续〔偶序子集非全量——n ∈ {2..6} 跨奇偶序〕）', () => {
  it('slot-0/6/7 × 双卡：Mid 存活卡 XZ 位置块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）、Mid/High 卡数比 ⊂ [0.53, 0.58]（5/9 掩码带）、default Mid 花卡 > 0 且 ≤ High 花卡（花身份 Mid 延续）+ 档内对账守恒；Mid 皮 876', () => {
    for (const slot of [0, 6, 7]) {
      for (const preset of ['default', 'foliage'] as const) {
        const high = buildSlot(slot, 'high', preset);
        const mid = buildSlot(slot, 'mid', preset);
        const highCards = high.stats.leafCards + high.stats.flowerCards;
        const midCards = mid.stats.leafCards + mid.stats.flowerCards;
        expect(midCards, `slot-${slot} ${preset} Mid 应有存活卡`).toBeGreaterThan(0);
        const ratio = midCards / highCards;
        expect(ratio, `slot-${slot} ${preset} Mid/High 卡数比应 ⊂ [0.53, 0.58]（5/9 掩码带——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.53);
        expect(ratio).toBeLessThanOrEqual(0.58);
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
        if (preset === 'default') {
          expect(mid.stats.flowerCards, `slot-${slot} default Mid 花卡应 > 0（花位末 n 位 ⊇ j=8 ⊂ 掩码偶数集——顶生簇每簇 ≥1 朵 Mid 存活的花身份 Mid 延续）`).toBeGreaterThan(0);
          expect(mid.stats.flowerCards, `slot-${slot} default Mid 花卡应 ≤ High 花卡（偶序子集——n ∈ {2..6} 跨奇偶序，vs hibiscus 单花位 j=K−1 的 Mid 全量延续）`).toBeLessThanOrEqual(high.stats.flowerCards);
        }
        expect(mid.stats.barkTriangles, `slot-${slot} ${preset} Mid 皮拓扑应降至 876`).toBe(BARK_TRIS_MID);
      }
    }
  }, 120000);
});

describe('Low 壳卡（隔簇叶壳 stride 2 + default 花面壳卡——花身份 Low 保留判例第三例；竖向居中锚定不涨出 High bbox）', () => {
  it('Low 账目：leafCards = 入选簇 × 2（隔 2 簇交叉双卡）+ default flowerCards = 入选 L4 冠壳外带簇数（花面壳卡人口 ≈ High 花卡簇基 1/2——3c 校准回调门）+ 组 1 三角 = (单叶 + 花) × 2 + 逐簇账（入选簇 2 / 入选 L4 冠壳外带簇 default 3）+ 皮 492；foliage 恒零花卡', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const r = buildSlot(0, 'low', preset);
      // 隔 stride 2 入选簇数（簇表隔 2 取 1）
      const visited = Math.ceil(r.stats.clusters.length / 2);
      expect(r.stats.leafCards, `slot-0 ${preset} Low 叶壳总数应 = 入选簇 × 2（隔簇交叉双卡）`).toBe(visited * 2);
      // default 花面壳卡 = 入选簇中的 L4 冠壳外带簇数（每个入选末级冠壳外带簇 1 朵——
      // 外冠化路由门 q ≥ RHODODENDRON_FLOWER_SHELL_Q，与实现 inFlowerGate 同式）
      const qOfCluster = (c: { cx: number; cy: number; cz: number }): number => {
        const dy = (c.cy - r.stats.crownCenterY) / r.stats.crownHalfHeight;
        const rShell = Math.max(Math.sqrt(Math.max(0, 1 - dy * dy)), 0.3) * r.stats.crownRadius;
        return Math.hypot(c.cx, c.cz) / rShell;
      };
      const visitedGatedL4 = r.stats.clusters.filter(
        (_, i) => i % 2 === 0 && r.stats.clusters[i]!.level === 3 && qOfCluster(r.stats.clusters[i]!) >= RHODODENDRON_FLOWER_SHELL_Q,
      ).length;
      expect(r.stats.flowerCards, `${preset} Low 花面壳卡应 = 入选 L4 冠壳外带簇数（default）/ 0（foliage）`).toBe(
        preset === 'default' ? visitedGatedL4 : 0,
      );
      expect(r.geometry.groups[1]!.count / 3, `${preset} Low 组 1 三角应 = (单叶 + 花) × 2`).toBe(
        (r.stats.leafCards + r.stats.flowerCards) * 2,
      );
      expect(r.geometry.groups[0]!.count / 3, `${preset} Low 皮面应 = 492`).toBe(BARK_TRIS_LOW);
      expect(r.stats.clusterLeaves.reduce((s, n) => s + n, 0), `${preset} Low 逐簇账总和应 = 壳卡数`).toBe(
        r.stats.leafCards + r.stats.flowerCards,
      );
      for (let ci = 0; ci < r.stats.clusterLeaves.length; ci++) {
        const isVisited = ci % 2 === 0;
        const isFlowerShell = r.stats.clusters[ci]!.level === 3 && qOfCluster(r.stats.clusters[ci]!) >= RHODODENDRON_FLOWER_SHELL_Q && preset === 'default' && isVisited;
        expect(r.stats.clusterLeaves[ci], `${preset} Low 逐簇账（簇 ${ci}）应为 ${isVisited ? (isFlowerShell ? 3 : 2) : 0}`).toBe(
          isVisited ? (isFlowerShell ? 3 : 2) : 0,
        );
      }
      if (preset === 'default') {
        expect(r.stats.flowerCards, 'Low default 花面壳卡应 > 0 且 ≤ High 花卡（花身份保留 + 壳化收疏）').toBeGreaterThan(0);
        const high = buildSlot(0, 'high', 'default');
        expect(r.stats.flowerCards, 'Low 花面壳卡应 ≤ High 花卡全量').toBeLessThanOrEqual(high.stats.flowerCards);
      }
    }
  }, 60000);

  it('Low 壳卡 uv 双域契约：叶壳 v ⊂ [0.0, 2.97] + u = 卡内横向空间坐标 {0,1}（与 High 单叶烘焙卡同契约——档间 SDF 同消费）；**花壳 v ⊂ [3.0, 5.95] + u = 卡心横向锚 s_c（T014.10R Step 3b-2——与 High 花卡同派生源同锚定契约，signed 实数 |s| ⊂ (0.0001, 20)；花色谱 SDF 档间同消费）** + aLeafRand 同卡 6 顶点同值（叶壳 ∈ [0,1) / 花壳 = s_c）+ aBend 根→尖非降 + 皮组 rand/bend 恒 0', () => {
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
      if (isFlowerShell) {
        if (Math.abs(cardRand) <= 0.0001 || Math.abs(cardRand) >= 20) uBad++; // 花壳 rand = 卡心横向锚（signed——深度 abs 守卫安全带）
      } else if (cardRand < 0 || cardRand >= 1) uBad++; // 叶壳 ∈ [0,1)
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        const u = uv.array[(base + k) * 2]!;
        if (isFlowerShell) {
          if (v < 3.0 - 1e-6 || v > 5.95 + 1e-6) domainBad++; // 花壳 = 花域（花身份 Low 承载位）
          if (Math.abs(u - cardRand) > 1e-9) uBad++; // 花壳 u = 卡心横向锚（与 aLeafRand 同源——T014.10R Step 3b-2）
        } else {
          if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) domainBad++; // 叶壳 = 叶域
          if (Math.abs(u - uLayout[k]) > 1e-9) uBad++; // 叶壳 u = 横向空间坐标
        }
        if (rand.array[base + k]! !== cardRand) uBad++;
      }
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) bendBad++;
    }
    expect(domainBad, 'Low 壳卡 v 域应双域各归（叶壳叶域 / 花壳花域——无域间隙混用）').toBe(0);
    expect(uBad, 'Low 壳卡 u 语义应按域分契（叶 = 横向空间坐标 / 花 = 卡心横向锚）+ aLeafRand 同卡同值').toBe(0);
    expect(bendBad, 'Low 壳卡 aBend 应根→尖非降（同公式同常数——档间/卡源间一致面）').toBe(0);
    expect(flowerShells, 'Low default 花壳块计数应 = stats.flowerCards').toBe(r.stats.flowerCards);
    const bark = r.geometry.groups[0]!;
    let badZero = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
    }
    expect(badZero, 'default Low 皮组 aLeafRand/aBend 应恒 0').toBe(0);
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

describe('8 槽 × 3 档 × 双卡横扫（48 组合全表锁 + 预算带 / 组合结构健康 / 档间轮廓连续 / High w/h 族带——族级断言走 shrubFamilyHarness，期望值基线单源）', () => {
  it('总面逐位 = 基线全表锁（校准轮后实测入基线 2026-10-12〔D30 护栏一轮——q≥0.72 外冠壳路由 + 实际叶幕包络投影，Low 列随花壳人口重分布〕；High/Mid 双卡同值 = 花卡 1:1 置换守恒 / Low 双卡互异 = default 花面壳卡人口）；预算对账（bandPolicy band/band——High ≤ 20000〔实测 6476–8698 全落带〕/ Mid ⊆ [2500, 5000]〔实测 2688–3946 全落带——K9 候选计划下 Mid 结构性足量，vs rosa mid upper-only 越下界记档〕/ Low ⊆ [800, 1600]〔实测 default 1186–1394 ∥ foliage 1136–1268 全落带〕）；组合结构健康（恰 2 组 + 组账守恒 + minY 贴地 + 法线有限）；档间 bbox 连续（成员容差行 0.05/0.05/0.25）+ **Low 恒不涨出**——竖向居中锚定壳卡；High w/h ⊆ 族带 [0.74, 1.22]（familyBand 起步——实测 0.858–1.197 无越带槽）；meta.triangleCount = slot-0 High default + presets 族级断言（D44）；法线有限', () => {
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
            tag: `rhododendron slot-${slot} ${level}/${preset}`,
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
        // 档间轮廓连续（档间身份一致——「同一棵丛远近都是那棵丛」；成员容差行）
        assertSpanContinuityAgainstBaseline('rhododendron', spans, key);
        // Low 恒不涨出（竖向居中锚定壳卡——Low bbox ⊆ High bbox + 容差；物种特有单向断言）
        expect(spans.low.xz, `slot-${slot} ${preset} Low XZ 跨应不涨出 High（竖向居中锚定壳卡）`).toBeLessThanOrEqual(spans.high!.xz + 0.02);
        expect(spans.low.y, `slot-${slot} ${preset} Low 总高应不涨出 High`).toBeLessThanOrEqual(spans.high!.y + 0.02);
      }
    }
    // 总面全表锁 + 预算带（bandPolicy band/band）+ meta 声明面（基线单源——
    // Baseline↔代码双向对账锁；meta = slot-0 High default 实测〔资产入口 meta
    // 三角数对账归收尾 Step 3c〕）
    const slot0HighDefault = measuredTotals['0/default']![0];
    assertTriSweepAgainstBaseline('rhododendron', measuredTotals, slot0HighDefault);
    // High w/h 族带（rhododendron = family-band 成员——基线单源）+ presets 族级断言
    assertWhBandAgainstBaseline('rhododendron', whHigh);
    assertPresetsAgainstBaseline('rhododendron', PRESET_IDS);
  }, 300000);
});
