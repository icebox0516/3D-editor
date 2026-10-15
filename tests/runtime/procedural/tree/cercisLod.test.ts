/**
 * tests/runtime/procedural/tree/cercisLod.test.ts —— 紫荆 LOD 三档几何不变量
 * 测试（T014.9 Step 2 + 3a；**族级断言走 shrubFamilyHarness**——总面全表锁 /
 * 预算带（bandPolicy band/band 成员策略）/ w-h 族带 / 档间容差 / 皮面三档
 * 期望值唯一源 = docs/procedural-assets/baselines/shrub-engineering-baseline.json
 * 的 cercis 成员行〔本资产 Step 3a 探针实测 2026-10-14 回填——数值零
 * 发明〕，本文件零硬编码族级数值；规范种子 morphSeedOf；48 组合全表锁随回填
 * 入基线；**Mid 掩码 j%3<1 = 12 选 4 = 33%（仅 foliage 全叶载消费——default
 * 身份集〔束卡 + 近零残叶〕不掩码：减载型双卡的 Mid 语义，Mid 卡集 = High
 * 卡集恒等 ⇒ Mid ⊂ High 逐位子集仍严格成立）+ Low 双卡分源壳模式（default
 * 束面壳卡隔 2 取 1〔花雾远读承载——观花资产花面壳卡唯一远读承载判例第五例〕
 * + 顶位簇残叶最小壳档 ∥ foliage 隔簇叶壳 stride 3）= 本资产口径**）。
 *
 * **预算对账（三档全落带无越带记档；Step 3a 探针 2026-10-14）**：High default
 * 6002–6422 ∥ foliage 9400–13300 ≤ 20000 / Mid default 2546–2966 ∥ foliage
 * 2788–4036 ⊆ [2500, 5000] 全落带 / Low default 1196–1348 ∥ foliage
 * 1168–1300 ⊆ [800, 1600] 全落带（48 组合全表锁 + 带断言——bandPolicy
 * band/band 全带断言〔预算带第九数据点：**减载型双卡**——束人口 462–617 档
 * 的 Mid 带下限对账驱动上调记档，见基线 note-cercis-budget〕）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildCercisGeometry 三档 × 双卡，
 * 与资产入口契约〔收尾 Step 对账〕互补——本文件锁「档间不变量怎么成立」）：
 * - High 逐位不动：缺省调用（profile + level + preset 三缺省）= 显式 'high'
 *   + 'default' 逐位相等；slot-0 皮面 4644 / 总面 6228 快照延续（rng 消费
 *   71601 六组合锁在 cercisStructure 分件**——本件不重复计数循环，档间
 *   恒等的账目面在此锁）；
 * - 档间同源账目（发射省略不省略消费）：mid/low 的 stems / levelBranches /
 *   levelMeanStartRadius / l1AttachYs / clusters / clustersCulled / channels /
 *   cardCandidates / q 分桶 / 通透账 / 束位槽表与 high 逐位全等（骨架/簇位/
 *   卡候选/束位决策档间同源——站点全分辨率计算后按发射计划抽稀，决策序
 *   不变）；**皮拓扑派生账 4644→1188→612**（Mid = 基盖 36 + 基干 216 + L1
 *   360 + L2 576〔L3/L4 不发射 + 隔 1 抽 1〕；Low = 36 + 216 + 360〔基干 +
 *   L1 极简管〕——几何模块头发射计划逐项对账）；双卡骨架同源（同档
 *   default/foliage 的 clusters/channels/cardCandidates/stems 全等——皮组逐
 *   位相等锁在 Structure 分件）；
 * - **Mid ⊂ High（两卡种分策）**：foliage = 12 选 4 掩码 j%3<1（Mid
 *   存活卡 XZ 块逐位 ∈ High + Mid/High 卡数比 ⊂ [0.30, 0.40]）；default =
 *   **身份集不掩码**（残叶子集 + 束卡全人口——Mid 卡集 = High 卡集恒等：
 *   Mid/High 卡数比 = 1 + XZ 块逐位全等 + Y 差 = 单一贴地平移常量；减载型
 *   双卡的 Mid 语义——default High 本身已减载，Mid 发射缩减由皮拓扑承担）；
 * - Low 壳卡账目（**双卡分源壳模式**）：default 束面壳卡 = 入选束位隔 2 取 1
 *   （ceil(F/2)——花雾远读承载）+ 顶位簇残叶最小壳档（isTip 簇隔 3 取 1 ×
 *   1 单叶竖向居中壳卡——档间 bbox 轮廓连续的残叶富集位最小绿相）+ foliage
 *   叶壳 = 入选簇 × 2（隔 3 簇 stride 交叉双竖卡）+ 组 1 三角 = (单叶 + 束)
 *   × 2 + 皮 612 + **Low 双卡几何互异最强化端**（卡种人口全异——断言两卡
 *   position 数组互异 + foliage 恒零束卡 + default 叶壳 = 顶位簇位〔非簇表
 *   全量〕）+ 壳卡 uv 双域契约（叶壳 = 叶域 + u 横向空间坐标 / 束壳 = 花域
 *   + u 逐卡相位）+ aLeafRand 同卡同值 + aBend 根→尖非降；
 * - 面数全表锁（8 槽 × 3 档 × 双卡 48 组合）+ 预算对账（bandPolicy
 *   band/band——High ≤ 20000 / Mid ⊆ [2500, 5000] / Low ⊆ [800, 1600]
 *   三档全落带——预算带第九数据点）；
 * - 恰 2 组（皮 0 / 卡 1，D15）+ 组账守恒；minY 三档全 0；档间 bbox 轮廓
 *   连续（成员容差行 0.09/0.25/0.22——实测 maxima 0.074/0.16/0.194 带余量
 *   锁）+ **Low 恒不涨出**〔竖向居中锚定壳卡〕；High w/h ⊆ 族带 [0.74,
 *   1.22]（familyBand——实测 0.840–1.203 无越带槽；Structure 分件同款带锁）；
 *   presets 族级断言（D44 非空 + default 居首——preset id 表自 profile 切换
 *   表键导出，资产入口 meta 归收尾 Step 对账）；法线三档有限无 NaN。
 * 边界：构建产物 afterEach 统一 dispose；48 次构建集中在横扫单测内复用。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildCercisGeometry } from '../../../../src/runtime/procedural/tree/cercis/cercisGeometry';
import type { CercisGeometryResult } from '../../../../src/runtime/procedural/tree/cercis/cercisGeometry';
import { CERCIS_CARD_PRESETS, CERCIS_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/cercis/cercisShapeProfile';
import type { CercisCardPresetId } from '../../../../src/runtime/procedural/tree/cercis/cercisShapeProfile';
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
const ASSET_ID = 'asset_shrub_cercis';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** 族级断言期望值唯一源 = 工程基线（本资产探针实测回填成员行——本文件族级数值
 *  零硬编码：总面全表锁 / 预算带〔bandPolicy band/band〕/ w-h 族带 / 档间容差 /
 *  皮面三档全部经 shrubFamilyHarness 消费；rng 六组合恒等锁在
 *  cercisStructure 分件〔亦经基线单源〕，本件不重复计数循环） */
const shrubBaseline = loadShrubBaseline();
/** High slot-0 皮面 / 总面快照（皮拓扑恒等不动——cercisStructure 同款锁；
 *  rng 六组合恒等锁在该分件，本件不重复计数循环） */
const BARK_TRIS_LOCK = shrubBaseline.barkTopology.members.cercis!.high;
const TOTAL_HIGH_DEFAULT = shrubBaseline.triSweep.members.cercis!.totals['0/default']![0];
/** Mid/Low slot-0 皮面（发射计划派生账：Mid = 基盖 36 + 基干 216 + L1 360 +
 *  L2 576〔L3/L4 不发射〕；Low = 36 + 216 + 360〔基干 + L1〕——lodPlanFor
 *  模块头对账） */
const BARK_TRIS_MID = shrubBaseline.barkTopology.members.cercis!.mid;
const BARK_TRIS_LOW = shrubBaseline.barkTopology.members.cercis!.low;
/** presets 声明面（资产入口 meta 归收尾 Step——preset id 表自 profile 切换表
 *  键导出，D44 族级断言消费口径） */
const PRESET_IDS = Object.keys(CERCIS_CARD_PRESETS).sort((a, b) =>
  a === 'default' ? -1 : b === 'default' ? 1 : a.localeCompare(b),
) as CercisCardPresetId[];

const { track, disposeAll } = createGeometryTracker<CercisGeometryResult>();

/** 槽位构建（seed + 槽 profile + 档位 + 卡源——与资产路径 profileForSeed 同路由口径） */
function buildSlot(
  slot: number,
  level: ProceduralLevel = 'high',
  preset: CercisCardPresetId = 'default',
): CercisGeometryResult {
  return track(
    buildCercisGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      CERCIS_SHAPE_PROFILES[Math.min(slot, CERCIS_SHAPE_PROFILES.length - 1)]!,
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
    const a = track(buildCercisGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
    expect(a.stats).toEqual(b.stats);
  }, 60000);

  it(`slot-0 皮面 ${BARK_TRIS_LOCK} / 总面 ${TOTAL_HIGH_DEFAULT} 快照延续（High 快照口径；rng 消费 71601 六组合恒等锁在 cercisStructure 分件——档间恒等的 rng 面不在此重复）；High 双卡总面互异（减载型——default 束卡 + 残叶 < foliage 全叶载，vs camellia 置换守恒同值的差分）`, () => {
    const d = buildSlot(0);
    const f = buildSlot(0, 'high', 'foliage');
    expect(d.stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(d.stats.barkTriangles + d.stats.leafTriangles + d.stats.fascicleTriangles).toBe(TOTAL_HIGH_DEFAULT);
    expect(f.stats.barkTriangles + f.stats.leafTriangles, 'foliage 总面应与 default 互异（减载型——先花后叶裸枝相）').not.toBe(TOTAL_HIGH_DEFAULT);
    expect(f.stats.barkTriangles + f.stats.leafTriangles, 'foliage 总面应 > default（全叶载 > 束卡 + 残叶——减载方向锁）').toBeGreaterThan(TOTAL_HIGH_DEFAULT);
  }, 60000);
});

describe('档间 × 卡源间同源账目（发射省略不省略消费——骨架/簇位/卡候选/束位决策档间同源）', () => {
  it(`mid/low 的 stems / levelBranches / levelMeanStartRadius / l1AttachYs / clusters / clustersCulled / channels / cardCandidates / q 分桶 / 通透账 / 束位槽表与 high 逐位全等；皮拓扑派生账 4644→1188→612（Mid = 基盖 36+基干 216+L1 360+L2 576〔L3/L4 不发射 + 隔 1 抽 1〕/ Low = 36+216+360〔基干 + L1 极简管〕——模块头发射计划对账）`, () => {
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
      expect(r.stats.fascicleSlotsByLevel, `${level} 束位槽表应与 High 同源（束位派生零 rng——档间束位一致的前提）`).toEqual(high.stats.fascicleSlotsByLevel);
      expect(r.stats.barkTriangles, `${level} 皮面应 = 发射计划派生值`).toBe(level === 'mid' ? BARK_TRIS_MID : BARK_TRIS_LOW);
    }
  }, 60000);

  it('双卡骨架同源（同档 default/foliage 的 stems/clusters/channels/cardCandidates/通透账/束位槽表全等——rng 恒等的账目面；皮组逐位相等锁在 cercisStructure 分件）+ **Low 双卡几何互异**（卡种人口全异——default 束面壳卡 + 顶位残叶壳 ∥ foliage 隔簇叶壳：观花资产花面壳卡唯一远读承载判例第五例 + 裸枝相叶壳归顶位最小档；壳卡零 rng ⇒ Low 双卡 rng 消费仍逐位恒等〔71601 锁在 Structure 分件〕）', () => {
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
    expect(lowFoliage.geometry.getAttribute('position').array, 'Low 双卡 position 应互异（卡种人口全异——束面壳 + 顶位残叶壳 ∥ 隔簇叶壳，presetSplitsGeometry 的 Low 侧最强化端）').not.toEqual(low.geometry.getAttribute('position').array);
    expect(low.stats.fascicleCards, 'Low default 束面壳卡应 > 0（花雾远读承载判据）').toBeGreaterThan(0);
    expect(lowFoliage.stats.fascicleCards, 'Low foliage 应恒零束卡').toBe(0);
    expect(low.stats.leafCards, 'Low default 叶壳应 = 顶位簇最小档（≪ foliage 全量叶壳——裸枝相叶面承诺位）').toBeLessThan(lowFoliage.stats.leafCards);
  }, 60000);
});

describe('Mid ⊂ High（两卡种分策——foliage 12 选 4 掩码 j%3<1 = 33% ∥ default 身份集不掩码：减载型双卡的 Mid 语义）', () => {
  it('slot-0/6/7 × 双卡：foliage Mid 存活卡 XZ 位置块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）、Mid/High 卡数比 ⊂ [0.30, 0.40]（1/3 掩码带 j%3<1）；default Mid 卡集 = High 卡集恒等（残叶子集 + 束卡全人口不掩码——Mid/High 卡数比 = 1 + XZ 块逐位全等 + 档内对账守恒）；Mid 皮 1188', () => {
    for (const slot of [0, 6, 7]) {
      for (const preset of ['default', 'foliage'] as const) {
        const high = buildSlot(slot, 'high', preset);
        const mid = buildSlot(slot, 'mid', preset);
        const highCards = high.stats.leafCards + high.stats.fascicleCards;
        const midCards = mid.stats.leafCards + mid.stats.fascicleCards;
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
        if (preset === 'default') {
          expect(ratio, `slot-${slot} default Mid/High 卡数比应 = 1（身份集不掩码——残叶 + 束卡 = 最小身份集，Mid 发射缩减由皮拓扑承担；实测 ${ratio.toFixed(3)}）`).toBe(1);
          expect(mid.stats.fascicleCards, `slot-${slot} default Mid 束卡应 = High 束卡（束人口全保留——观花身份 Mid 延续）`).toBe(high.stats.fascicleCards);
        } else {
          expect(ratio, `slot-${slot} foliage Mid/High 卡数比应 ⊂ [0.30, 0.40]（1/3 掩码带——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.3);
          expect(ratio).toBeLessThanOrEqual(0.4);
        }
        expect(mid.stats.barkTriangles, `slot-${slot} ${preset} Mid 皮拓扑应降至 1188`).toBe(BARK_TRIS_MID);
      }
    }
  }, 120000);
});

describe('Low 壳卡（双卡分源壳模式——default 束面壳卡隔 2 取 1 + 顶位残叶壳 ∥ foliage 隔簇叶壳 stride 3；竖向居中锚定不涨出 High bbox）', () => {
  it('Low 账目：default fascicleCards = 入选束位隔 2 取 1（ceil(F/2)）+ leafCards = 顶位簇〔isTip〕隔 3 取 1 的单叶竖向居中壳卡数；foliage leafCards = 入选簇 × 2（隔 3 簇 stride 交叉双卡）+ 组 1 三角 = (单叶 + 束) × 2 + 皮 612；foliage 恒零束卡', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const r = buildSlot(0, 'low', preset);
      if (preset === 'default') {
        // High 束位入选人口（束位派生零 rng 档间一致——Low 束面壳卡的人口基）
        const high = buildSlot(0, 'high', 'default');
        expect(r.stats.fascicleCards, 'slot-0 default Low 束面壳卡应 = 入选束位隔 2 取 1（ceil(F/2)——花雾远读承载）').toBe(Math.ceil(high.stats.fascicleCards / 2));
        // 顶位簇最小壳档：簇表隔 3 取 1 中的顶位簇（isTip——残叶富集位）
        const visitedTips = r.stats.clusters.filter((_, i) => i % 3 === 0 && r.stats.clusters[i]!.tip).length;
        expect(r.stats.leafCards, `slot-0 default Low 叶壳应 = 顶位簇隔 3 取 1（残叶富集位最小绿相——实测 ${visitedTips}）`).toBe(visitedTips);
        expect(r.stats.fascicleCards, 'Low default 束面壳卡应 > 0 且 ≤ High 束卡（花雾保留 + 壳化收疏）').toBeGreaterThan(0);
        expect(r.stats.fascicleCards).toBeLessThanOrEqual(high.stats.fascicleCards);
      } else {
        const visited = Math.ceil(r.stats.clusters.length / 3);
        expect(r.stats.leafCards, `slot-0 foliage Low 叶壳总数应 = 入选簇 × 2（隔簇交叉双卡）`).toBe(visited * 2);
      }
      expect(r.geometry.groups[1]!.count / 3, `${preset} Low 组 1 三角应 = (单叶 + 束) × 2`).toBe(
        (r.stats.leafCards + r.stats.fascicleCards) * 2,
      );
      expect(r.geometry.groups[0]!.count / 3, `${preset} Low 皮面应 = 612`).toBe(BARK_TRIS_LOW);
      expect(r.stats.clusterLeaves.reduce((s, n) => s + n, 0), `${preset} Low 逐簇叶账总和应 ≤ 壳卡数（default 束壳不进簇账）`).toBeLessThanOrEqual(
        r.stats.leafCards + r.stats.fascicleCards,
      );
    }
  }, 60000);

  it('Low 壳卡 uv 双域契约：叶壳 v ⊂ [0.0, 2.97] + u = 卡内横向空间坐标 {0,1}（与 High 单叶烘焙卡同契约——档间 SDF 同消费）；束壳 v ⊂ [3.0, 5.95] + u = 逐卡相位（与 High 束卡同契约——花色谱 SDF 档间同消费）+ aLeafRand 同卡 6 顶点同值 ∈ [0,1) + aBend 根→尖非降 + 皮组 rand/bend 恒 0', () => {
    const r = buildSlot(0, 'low', 'default');
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const bend = r.geometry.getAttribute('aBend');
    const card = r.geometry.groups[1]!;
    const uLayout = [0, 1, 1, 0, 1, 0] as const; // emitCardSpatial 顶点流 r0 r1 t1 | r0 t1 t0 的横向坐标布局
    let domainBad = 0;
    let uBad = 0;
    let bendBad = 0;
    let fascicleShells = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const isFascicleShell = uv.array[base * 2 + 1]! >= 3.0;
      if (isFascicleShell) fascicleShells++;
      const cardRand = rand.array[base]!;
      if (cardRand < 0 || cardRand >= 1) uBad++;
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        const u = uv.array[(base + k) * 2]!;
        if (isFascicleShell) {
          if (v < 3.0 - 1e-6 || v > 5.95 + 1e-6) domainBad++; // 束壳 = 花域（花雾 Low 承载位）
          if (Math.abs(u - cardRand) > 1e-9) uBad++; // 束壳 u = 逐卡相位（花卡契约）
        } else {
          if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) domainBad++; // 叶壳 = 叶域
          if (Math.abs(u - uLayout[k]) > 1e-9) uBad++; // 叶壳 u = 横向空间坐标
        }
        if (rand.array[base + k]! !== cardRand) uBad++;
      }
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) bendBad++;
    }
    expect(domainBad, 'Low 壳卡 v 域应双域各归（叶壳叶域 / 束壳花域——无域间隙混用）').toBe(0);
    expect(uBad, 'Low 壳卡 u 语义应按域分契（叶 = 横向空间坐标 / 束 = 逐卡相位）+ aLeafRand 同卡同值').toBe(0);
    expect(bendBad, 'Low 壳卡 aBend 应根→尖非降（同公式同常数——档间/卡源间一致面）').toBe(0);
    expect(fascicleShells, 'Low default 束壳块计数应 = stats.fascicleCards').toBe(r.stats.fascicleCards);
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
  it('总面逐位 = 基线全表锁（Step 3a 探针实测入基线 2026-10-14；High 双卡互异 = 减载型〔束卡 + 残叶 < 全叶载〕/ Mid default = 身份集不掩码 / Low 双卡互异 = 卡种人口全异）；预算对账（bandPolicy band/band——High ≤ 20000〔实测 default 6002–6422 ∥ foliage 9400–13300 全落带〕/ Mid ⊆ [2500, 5000]〔实测 default 2546–2966 ∥ foliage 2788–4036 全落带——束人口 Mid 带下限对账驱动上调记档〕/ Low ⊆ [800, 1600]〔实测 default 1196–1348 ∥ foliage 1168–1300 全落带〕）；组合结构健康（恰 2 组 + 组账守恒 + minY 贴地 + 法线有限）；档间 bbox 连续（成员容差行 0.09/0.25/0.22——实测 maxima 0.074/~0.2/0.194 带余量锁；**残叶最小壳档收幅后 Low 单向不涨出**）+ **Low 恒不涨出**——竖向居中锚定壳卡；High w/h ⊆ 族带 [0.74, 1.22]（familyBand——实测 0.840–1.203 无越带槽）；meta.triangleCount = slot-0 High default + presets 族级断言（D44）；法线有限', () => {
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
          row[li] = r.stats.barkTriangles + r.stats.leafTriangles + r.stats.fascicleTriangles;
          // 组合结构健康 + 法线健康（族级不变量——harness 消费面）
          const nrm = r.geometry.getAttribute('normal');
          let nonFinite = 0;
          for (let i = 0; i < nrm.array.length; i++) if (!Number.isFinite(nrm.array[i])) nonFinite++;
          const s = spanOf(r);
          assertSweepComboHealth({
            tag: `cercis slot-${slot} ${level}/${preset}`,
            groupCount: r.geometry.groups.length,
            group0MaterialIndex: r.geometry.groups[0]!.materialIndex,
            group1MaterialIndex: r.geometry.groups[1]!.materialIndex,
            group0Tris: r.geometry.groups[0]!.count / 3,
            barkTris: r.stats.barkTriangles,
            group1Tris: r.geometry.groups[1]!.count / 3,
            cardCount: r.stats.leafCards + r.stats.fascicleCards,
            minY: s.minY,
            nonFiniteNormals: nonFinite,
          });
          spans[level] = s;
        }
        measuredTotals[key] = row;
        whHigh[key] = spans.high!.xz / spans.high!.y;
        // 档间轮廓连续（档间身份一致——「同一棵丛远近都是那棵丛」；成员容差行）
        assertSpanContinuityAgainstBaseline('cercis', spans, key);
        // Low 恒不涨出（竖向居中锚定壳卡——Low bbox ⊆ High bbox + 容差；物种特有单向断言）
        expect(spans.low.xz, `slot-${slot} ${preset} Low XZ 跨应不涨出 High（竖向居中锚定壳卡 + 顶位残叶壳；单向容差 2.5cm）`).toBeLessThanOrEqual(spans.high!.xz + 0.025);
        expect(spans.low.y, `slot-${slot} ${preset} Low 总高应不涨出 High`).toBeLessThanOrEqual(spans.high!.y + 0.02);
      }
    }
    // 总面全表锁 + 预算带（bandPolicy band/band）+ meta 声明面（基线单源——
    // Baseline↔代码双向对账锁；meta = slot-0 High default 实测〔资产入口 meta
    // 三角数对账归收尾 Step 3c〕）
    const slot0HighDefault = measuredTotals['0/default']![0];
    assertTriSweepAgainstBaseline('cercis', measuredTotals, slot0HighDefault);
    // High w/h 族带（cercis = family-band 成员——基线单源）+ presets 族级断言
    assertWhBandAgainstBaseline('cercis', whHigh);
    assertPresetsAgainstBaseline('cercis', PRESET_IDS);
  }, 300000);
});
