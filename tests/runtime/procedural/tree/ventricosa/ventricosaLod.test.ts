/**
 * tests/runtime/procedural/tree/ventricosa/ventricosaLod.test.ts —— 佛肚竹 LOD
 * 四档几何不变量测试（T030.5 Step 3a——分件组织对称 multiplex Lod 先例；
 * **族级断言一律经 bambooFamilyHarness 消费**〔D49 #4——A3 rng 32 组合恒等 /
 * A4 预算带 + Low·Canopy 恒值 / 枝盘涌现带 / 档间同源 / 档间轮廓比率带 /
 * canopy 通道账目 / 组装健康〔含 minY 四档恒 0〕/ 确定性八路；期望值唯一源 =
 * bamboo-engineering-baseline.json——ventricosa 行经生成器首产回填〔第三例
 * 消费〕后 harness 走成员行数值锁档，familyEnvelope 随成员带机械包络重算〕）；
 * 本件保留 ventricosa 结构式逐位恒等与档间卡位姿子集资产语义面）。本地快照
 * = 模块头算术摘要（ventricosaShapeProfile Step 2 冻结设计值 + Step 3a 探针
 * 2026-11-12 实测）。规范种子 morphSeedOf。**不 import 入口/材质模块**（入口
 * 对账归入口测试件）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildVentricosaGeometry 三构建档 +
 * buildVentricosaCanopyGeometry 独立工厂档〔independentCanopy 通道第五例 +
 * **丛剪影合并 multiplex 同构第二例**——外缘 7 代表管 + 伞形整丛叶幕壳〕；
 * **构建缓存全文件复用**〔32 组合横扫单次构建、各 it 共享——afterAll 统一
 * dispose；确定性 it 缓存外双建〕）：
 * - **A3 rng 注入计数（F6 冻结账）**：32 组合（8 槽 × 四档）计数包装 rng
 *   实测恒 **4459/丛** = culmCount 7 × (7 draw/秆 + 210 卡候选 × 3 draw)
 *   ——跨槽恒等、跨档恒等（Low 连续管/梢团卡/Canopy 丛剪影壳全部自同一
 *   消费流映射派生——档位只改发射不进 rng；**畸形段丢弃律 = 消费后映射**
 *   〔丢弃不跳消费——位 4 承载律〕）；
 * - **A4 四档账目（lod-spec §5.2 竹族行沿族带零新带〔位 5〕）**：32 组合
 *   横扫组合健康（恰 2 组 + 组账守恒 + minY 精确 0）+ totals 预算四档带
 *   （High ≤8000 / Mid ⊂ [2000,4000] / Low ⊂ [700,1600] / Canopy ≤600）
 *   + 各档结构式逐位恒等（**branchStart 全槽恒等 ⇒ 盘数 31 跨槽恒定 ⇒
 *   四档 totals 跨槽恒值**〔vs multiplex 盘带涌现型〕：High 恒 6643 = 秆组
 *   7×355 + 10×Σ盘 217 + 卡组〔畸形盘 4 + 正常盘 12〕×Σ盘；Mid 恒 2996 =
 *   秆组 7×284 + 卡组 stride 2 的 1008；Low 恒 952 = 136/秆 × 7；**Canopy
 *   恒 296 = 外缘 7 管 × 32 + 整丛壳 36 卡 × 2**——multiplex 328 的 7 秆
 *   变体）；+ 逐秆盘数 31 恒定；
 * - **档间同源不变量**：四档 stats（height/diameter/lean/枝下高比/盘数/
 *   弯垂/ageT/axis/internodes）逐位全等 + totalHeight 恒等（同 rng 流 ⇒
 *   同骨架——发射阶段零 rng）；
 * - **档间轮廓体量连续**（lod-spec 档间不变量义务——「同一丛远近都是那
 *   丛」，harness ⑧ 成员行 + familyEnvelope 机械包络重算承证）；
 * - **Low 梢团卡 ⊂ High 存活卡**（顶层 8 位同位姿零重派生）+ **Mid 卡 ⊂
 *   High 卡**（盘位 stride 2 子集——同站位卡全保留）；
 * - Mid/Low/Canopy 确定性（同 seed 同档两次构建逐位复现）。
 */
import { afterAll, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildVentricosaCanopyGeometry, buildVentricosaGeometry } from '../../../../../src/runtime/procedural/tree/ventricosa/ventricosaGeometry';
import type { VentricosaGeometryResult } from '../../../../../src/runtime/procedural/tree/ventricosa/ventricosaGeometry';
import { VENTRICOSA_SHAPE_PROFILES, VENTRICOSA_SLOT0_PROFILE } from '../../../../../src/runtime/procedural/tree/ventricosa/ventricosaShapeProfile';
import {
  assertBuildDeterminism,
  assertCanopyChannelAgainstBaseline,
  assertClumpAssemblyHealth,
  assertRngLedgerAgainstBaseline,
  assertSpanRatioBandAgainstBaseline,
  assertTierSourceInvariance,
  assertTriSweepAgainstBaseline,
  assertWhorlBandAgainstBaseline,
  loadBambooBaseline,
} from '../../../../support/procedural-tree/bambooFamilyHarness';
import type { BambooTierTotals, BambooTotalsBySlot } from '../../../../support/procedural-tree/bambooFamilyHarness';

const ASSET_ID = 'asset_bamboo_ventricosa';
const MEMBER = 'ventricosa';
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** 全档位数组（三构建档 + canopy 独立工厂档） */
const ALL_TIERS = [...LEVELS, 'canopy'] as const;
type VentricosaTier = (typeof ALL_TIERS)[number];

// ── 基线期望值（唯一源 bamboo-engineering-baseline.json——ventricosa 行生成
//    回填后成员行数值锁〔第三例消费〕；回填前 budgetRow 恒检面）──
const VENTRICOSA_BASELINE = loadBambooBaseline();
/** High 预算上限（lod-spec §5.2 竹类行——沿族带零新带，位 5） */
const HIGH_BUDGET_CAP = VENTRICOSA_BASELINE.budgetRow.high.max;
/** 丛秆数（盆景丛林式 7——结构式账的面数基；A1 锚 profile 数据行） */
const CULM_COUNT = VENTRICOSA_SLOT0_PROFILE.culmCount;
/** 恒定枝盘数/秆（branchStart [0.09,0.11] × 35 节 ceil ⇒ 首盘第 4 节 ⇒ 31 盘
 *  恒定——Step 3a 探针 2026-11-12 实测） */
const WHORLS_PER_CULM = 31;
/** 畸形段盘数/秆（膨大满幅窗内 11 盘——丢弃律后 2 卡/盘） */
const BULGE_WHORLS = 11;
/** A3 rng 账（F6 冻结：4459 draw/丛——ventricosaShapeProfile 模块头设计①；
 *  回填后基线行对账同值） */
const RNG_DRAWS_PER_CLUMP = 4459;

// ── ventricosa 四档结构账（模块头 ⑤——恒值式的逐位分解）──
const HIGH_PER_CULM_CULM_GROUP = 355; // 管 35×5×2 = 350 + 顶帽 5
const HIGH_TOTAL = 6643;
const MID_TOTAL = 2996;
const LOW_PER_CULM = 136; // 连续管 12×5×2 = 120 + 梢团卡 8×2 = 16
const LOW_TOTAL = 952;
// ── ventricosa 丛剪影 canopy 结构账（multiplex 同构 7 秆变体——模块头 ⑤）──
const CANOPY_TUBES = 7; // 外缘代表管 min(8, 7)——7 秆丛全取（multiplex 11→8 的变体）
const CANOPY_TUBE_TRI = 32; // radial 4 × 均匀 4 段 × 2
const CANOPY_SHELL_CARDS = 36; // 2 带 × 9 方位 × 交叉双卡
const CANOPY_SHELL_TRI = 72; // 36 卡 × 2
const CANOPY_TOTAL = 296;

// ── 构建缓存（32 组合横扫单次构建、各 it 共享；afterAll 统一 dispose）──────────
const built: VentricosaGeometryResult[] = [];
const cache = new Map<string, VentricosaGeometryResult>();

function tierBuild(slot: number, tier: VentricosaTier): VentricosaGeometryResult {
  const key = `${slot}/${tier}`;
  let r = cache.get(key);
  if (!r) {
    const profile = VENTRICOSA_SHAPE_PROFILES[Math.min(slot, VENTRICOSA_SHAPE_PROFILES.length - 1)]!;
    r =
      tier === 'canopy'
        ? buildVentricosaCanopyGeometry(mulberry32(morphSeedOf(ASSET_ID, slot)), profile)
        : buildVentricosaGeometry(mulberry32(morphSeedOf(ASSET_ID, slot)), profile, tier);
    cache.set(key, r);
    built.push(r);
  }
  return r;
}

afterAll(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 计数包装 rng（A3 注入探针——消费次数与数据分支无关的实测面） */
function countingRng(seed: number): { rng: () => number; count: () => number } {
  const stream = mulberry32(seed);
  let n = 0;
  return { rng: () => (n++, stream()), count: () => n };
}

/** 卡组 XZ 块键（6 顶点卡位姿指纹——档间子集断言用；XZ 不受贴地平移影响） */
function cardXZKeys(r: VentricosaGeometryResult): string[] {
  const card = r.geometry.groups[1]!;
  const pos = r.geometry.getAttribute('position');
  const keys: string[] = [];
  for (let base = card.start; base < card.start + card.count; base += 6) {
    const nums: number[] = [];
    for (let v = 0; v < 6; v++) nums.push(pos.array[(base + v) * 3]!, pos.array[(base + v) * 3 + 2]!);
    keys.push(nums.join(','));
  }
  return keys;
}

describe('A3 rng 注入计数（F6 冻结账 4459/丛——消费流与档位/槽位双无关）', () => {
  it(`公式面：7 × (7 draw/秆 + 210 候选 × 3 draw) = ${RNG_DRAWS_PER_CLUMP}（每秆 637——候选 = 35 节 × 3 枝 × 2 卡位；**畸形段丢弃律 = 消费后映射**〔丢弃不跳消费——「畸形竿常单枝」承载律，位 4〕）`, () => {
    const perCulm = 7 + 35 * 3 * 2 * 3;
    expect(perCulm).toBe(637);
    expect(7 * perCulm).toBe(RNG_DRAWS_PER_CLUMP);
  });

  it('32 组合（8 槽 × 四档）计数注入实测恒 4459（Low 连续管/梢团卡/Canopy 丛剪影壳全部自同一消费流映射派生——bambooFamilyHarness ②）', () => {
    const counts: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const tier of ALL_TIERS) {
        const { rng, count } = countingRng(morphSeedOf(ASSET_ID, slot));
        const profile = VENTRICOSA_SHAPE_PROFILES[slot]!;
        if (tier === 'canopy') buildVentricosaCanopyGeometry(rng, profile);
        else buildVentricosaGeometry(rng, profile, tier);
        counts[`${slot}/${tier}`] = count();
      }
    }
    assertRngLedgerAgainstBaseline(MEMBER, counts);
  }, 120000);
});

describe('A4 四档账目（lod-spec §5.2 竹类行预算带沿族带零新带 + 四档跨槽恒值 + ventricosa 行带沿精确锁升档）', () => {
  it('32 组合横扫：每组合组装健康（恰 2 组 + materialIndex 契约序 + 组账守恒 + minY 精确 0——四档贴地一致）+ totals 全表预算四档带（High ≤8000 / Mid ⊂ [2000,4000] / Low ⊂ [700,1600] / Canopy ≤600——bambooFamilyHarness ①）', () => {
    const totals: BambooTotalsBySlot = {};
    for (let slot = 0; slot < 8; slot++) {
      const row = {} as BambooTierTotals;
      for (const tier of ALL_TIERS) {
        const r = tierBuild(slot, tier);
        r.geometry.computeBoundingBox();
        assertClumpAssemblyHealth({
          tag: `slot-${slot} ${tier}`,
          groupCount: r.geometry.groups.length,
          group0MaterialIndex: r.geometry.groups[0]!.materialIndex,
          group1MaterialIndex: r.geometry.groups[1]!.materialIndex,
          group0Tris: r.geometry.groups[0]!.count / 3,
          group1Tris: r.geometry.groups[1]!.count / 3,
          positionCount: r.geometry.getAttribute('position').count,
          culmTriangles: r.stats.culmTriangles,
          cardTriangles: r.stats.cardTriangles,
          totalTriangles: r.stats.totalTriangles,
          minY: r.geometry.boundingBox!.min.y,
        });
        row[tier] = r.stats.totalTriangles;
      }
      totals[String(slot)] = row;
    }
    assertTriSweepAgainstBaseline(MEMBER, totals);
  }, 240000);

  it(`High 结构式逐位恒等（**跨槽恒值 6643**——branchStart 全槽恒等 ⇒ 盘数 31 跨槽恒定，vs multiplex 盘带涌现型）：秆组 = 7×${HIGH_PER_CULM_CULM_GROUP} + 10×Σ盘 217（每秆 管 350 + 顶帽 5）/ 卡组 = 畸形盘 11×4 + 正常盘 20×12 = 284/秆（**畸形段丢弃律减 8/盘**——profile 初账 [7105,7413] 为丢弃律前上界口径，实测承证）/ total 恒 6643 ⊆ ≤8000 带内 83% 位 + 逐秆盘数 = 31 恒（8 槽，harness ③）`, () => {
    const whorlCounts: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      const r = tierBuild(slot, 'high');
      let sumWhorl = 0;
      for (const culm of r.stats.culms) {
        whorlCounts.push(culm.whorlCount);
        sumWhorl += culm.whorlCount;
      }
      expect(sumWhorl, `slot-${slot} Σ盘 = 7×31 恒定`).toBe(CULM_COUNT * WHORLS_PER_CULM);
      // 结构式逐位恒等（面数账 = 拓扑展开的精确式——非近似）
      expect(r.stats.culmTriangles, `slot-${slot} 秆组 = 7×355 + 10×Σ盘`).toBe(CULM_COUNT * HIGH_PER_CULM_CULM_GROUP + 10 * sumWhorl);
      expect(r.stats.cardTriangles, `slot-${slot} 卡组 = 畸形盘 4×11 + 正常盘 12×20 /秆`).toBe(CULM_COUNT * (BULGE_WHORLS * 4 + (WHORLS_PER_CULM - BULGE_WHORLS) * 12));
      expect(r.stats.totalTriangles).toBe(HIGH_TOTAL);
    }
    assertWhorlBandAgainstBaseline(MEMBER, whorlCounts);
    // 预算上界复核：6643 = 模块头账目（multiplex 式涌现上界在此为恒值式）
    expect(HIGH_TOTAL).toBeLessThanOrEqual(HIGH_BUDGET_CAP);
  }, 120000);

  it(`Mid 结构式逐位恒等（跨槽恒值 2996）：秆组 = 7×284（radial 4 派生 + 无节环 collar——并入轮廓 + 顶帽 4）/ 卡组 = stride 2 的 1008（6 畸形组×4 + 10 正常组×12 /秆）/ cardsEmitted = 504 ⊂ [2000, 4000] 带内中段（位 5 初账 [3248,3332] 为丢弃律前口径——实测承证）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = tierBuild(slot, 'mid');
      expect(r.stats.culmTriangles, `slot-${slot} Mid 秆组 = 7×284`).toBe(CULM_COUNT * 284);
      expect(r.stats.cardTriangles, `slot-${slot} Mid 卡组 = 1008`).toBe(CULM_COUNT * 144);
      expect(r.stats.cardsEmitted, `slot-${slot} Mid cardsEmitted = 6×2 + 10×6 /秆 × 7`).toBe(CULM_COUNT * 72);
      expect(r.stats.totalTriangles).toBe(MID_TOTAL);
    }
  }, 120000);

  it(`Low 结构式逐位恒等（跨槽恒值 952）：秆组 = 7×120（连续管 segs 12 × radial 5——36 站均匀 13 站映射恒保末站）/ 卡组 = 7×16（梢团卡 8×2/秆）/ cardsEmitted 恒 56（High 顶层再发射）——culmCount 7 下移族 11 秆恒值 1496 位 5 记档（近景特写消费档 Low 实际消费弱恒值锁沿族）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = tierBuild(slot, 'low');
      expect(r.stats.culmTriangles, `slot-${slot} Low 秆组`).toBe(CULM_COUNT * 120);
      expect(r.stats.cardTriangles, `slot-${slot} Low 卡组`).toBe(CULM_COUNT * LOW_PER_CULM - CULM_COUNT * 120);
      expect(r.stats.cardsEmitted, '梢团卡 = 8×7 = 56').toBe(56);
      expect(r.stats.totalTriangles).toBe(LOW_TOTAL);
    }
  }, 120000);

  it(`Canopy 结构式 + 独立 canopy 通道账目（independentCanopy 第五例 + **丛剪影合并 multiplex 同构第二例**）：秆组 = ${CANOPY_TUBES}×${CANOPY_TUBE_TRI}（外缘代表管 min(8,7) = 7——7 秆丛全取，内部吞并位空转；multiplex 11→8 先例的 7 秆变体）/ 卡组 = ${CANOPY_SHELL_TRI}（伞形整丛叶幕壳 2 带 × 9 方位 × 交叉双卡）/ cardsEmitted = ${CANOPY_SHELL_CARDS} + 壳卡 v ⊂ [2.0, 2.97]（F2 卡组域——卡语言档间同消费）+ total 恒 ${CANOPY_TOTAL} ≤ 600（bambooFamilyHarness ⑩守恒 + 上限恒检）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = tierBuild(slot, 'canopy');
      expect(r.stats.culmTriangles, `slot-${slot} Canopy 秆组 = 外缘 7 管 × 32`).toBe(CANOPY_TUBES * CANOPY_TUBE_TRI);
      expect(r.stats.cardTriangles, `slot-${slot} Canopy 卡组 = 整丛壳 36 卡 × 2`).toBe(CANOPY_SHELL_TRI);
      expect(r.stats.cardsEmitted, '壳卡 = 2×9×2 = 36').toBe(CANOPY_SHELL_CARDS);
      expect(r.stats.totalTriangles).toBe(CANOPY_TOTAL);
      // 壳卡 v ⊂ 叶簇卡域 [2.0, 2.97]（F2 域单源常量——卡语言档间同消费）
      const uv = r.geometry.getAttribute('uv');
      const card = r.geometry.groups[1]!;
      expect(card.count).toBe(CANOPY_SHELL_CARDS * 6);
      for (let i = card.start; i < card.start + card.count; i++) {
        const v = uv.array[i * 2 + 1]! as number;
        expect(v, `canopy 壳卡 v=${v} 应 ⊂ [2.0, 2.97]（±1e-6 float32 容差）`).toBeGreaterThanOrEqual(2.0 - 1e-6);
        expect(v).toBeLessThanOrEqual(2.97 + 1e-6);
      }
    }
    const slot0 = tierBuild(0, 'canopy');
    assertCanopyChannelAgainstBaseline(MEMBER, { total: slot0.stats.totalTriangles, culmLines: slot0.stats.culmTriangles, shellCards: slot0.stats.cardTriangles });
  }, 120000);
});

describe('档间不变量（同 rng 流同骨架——档位只改发射；lod-spec §2.3 义务面）', () => {
  it('四档同源（8 槽 × 四档）：stats.culms 标量组（体量/径/倾角/枝下高比/盘数/弯垂/ageT）+ internodes 逐位全等 + axis 水平逐位同（y = 同骨架 − 档位贴地常量差 <5mm）+ totalHeight/cardCandidates 恒等（发射阶段零 rng——bambooFamilyHarness ⑦；Canopy 丛剪影合并仅改发射——stats 全量 7 秆保留）', () => {
    for (let slot = 0; slot < 8; slot++) {
      assertTierSourceInvariance(MEMBER, {
        high: tierBuild(slot, 'high').stats,
        mid: tierBuild(slot, 'mid').stats,
        low: tierBuild(slot, 'low').stats,
        canopy: tierBuild(slot, 'canopy').stats,
      });
    }
  }, 240000);

  it('档间轮廓体量连续（8 槽——bambooFamilyHarness ⑧：ventricosa 行生成回填后成员带锁 + familyEnvelope 机械包络重算——矮丛伞形大相对冠的 Low 连续管收缩比 multiplex 同构读向）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const spanOf = (r: VentricosaGeometryResult): { y: number; xz: number } => {
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        return { y: b.max.y - b.min.y, xz: Math.max(b.max.x - b.min.x, b.max.z - b.min.z) };
      };
      assertSpanRatioBandAgainstBaseline(MEMBER, {
        high: spanOf(tierBuild(slot, 'high')),
        mid: spanOf(tierBuild(slot, 'mid')),
        low: spanOf(tierBuild(slot, 'low')),
        canopy: spanOf(tierBuild(slot, 'canopy')),
      }, `slot-${slot}`);
    }
  }, 240000);

  it('Low 梢团卡 ⊂ High 存活卡（顶层 8 位同位姿零重派生）+ Mid 卡 ⊂ High 卡（盘位 stride 2 子集——同站位卡全保留，含畸形段单枝盘）', () => {
    const high = tierBuild(0, 'high');
    const low = tierBuild(0, 'low');
    const mid = tierBuild(0, 'mid');
    const highKeys = new Set(cardXZKeys(high));
    // Low 梢团：56 张 ⊂ High 存活卡集（位姿逐位同源）
    const lowKeys = cardXZKeys(low);
    expect(lowKeys).toHaveLength(56);
    expect(lowKeys.filter((k) => !highKeys.has(k)), 'Low 梢团卡 XZ 应逐位 ⊂ High 卡集（同位姿零重派生）').toHaveLength(0);
    // Mid 卡：stride 2 子集 ⊂ High 卡集
    const midKeys = cardXZKeys(mid);
    expect(midKeys).toHaveLength(mid.stats.cardsEmitted);
    expect(midKeys.filter((k) => !highKeys.has(k)), 'Mid 卡 XZ 应逐位 ⊂ High 卡集（盘位 stride 子集）').toHaveLength(0);
    expect(midKeys.length, 'Mid 卡数应为 High 的 ~1/2（stride 2）').toBeGreaterThan(highKeys.size * 0.4);
    expect(midKeys.length).toBeLessThan(highKeys.size);
  }, 120000);

  it('Mid/Low/Canopy 确定性：同 seed 同档两次构建（缓存外双建）position/aLeafRand/aBend 逐位相等 + stats 全等（bambooFamilyHarness 确定性面——Canopy 外缘代表管选取为确定性稳定排序）', () => {
    for (const tier of ALL_TIERS.filter((t) => t !== 'high')) {
      const a = tierBuild(0, tier);
      const profile = VENTRICOSA_SHAPE_PROFILES[0]!;
      const b =
        tier === 'canopy'
          ? buildVentricosaCanopyGeometry(mulberry32(morphSeedOf(ASSET_ID, 0)), profile)
          : buildVentricosaGeometry(mulberry32(morphSeedOf(ASSET_ID, 0)), profile, tier);
      built.push(b);
      const attrsOf = (r: VentricosaGeometryResult): Record<string, ArrayLike<number>> => {
        const out: Record<string, ArrayLike<number>> = {};
        for (const name of ['position', 'aLeafRand', 'aBend'] as const) out[name] = r.geometry.getAttribute(name).array as ArrayLike<number>;
        return out;
      };
      assertBuildDeterminism(`${MEMBER} ${tier}`, { attrArrays: attrsOf(a), stats: a.stats }, { attrArrays: attrsOf(b), stats: b.stats });
    }
  }, 120000);
});
