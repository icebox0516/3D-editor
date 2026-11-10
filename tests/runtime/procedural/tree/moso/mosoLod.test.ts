/**
 * tests/runtime/procedural/tree/moso/mosoLod.test.ts —— 毛竹 LOD 四档几何
 * 不变量测试（T030.1 Step 3a——分件组织对称 miscanthus/cedrus Lod 先例；
 * **族级断言已迁移 bambooFamilyHarness 消费〔T030.1h 2026-11-10——D49 #4 族级
 * Harness 存在时禁逐成员复制〕**：A3 rng 32 组合恒等 / A4 预算带 + 实测带沿 +
 * Low·Canopy 恒值 / 枝盘涌现带 / 档间同源 / 档间轮廓比率带 / canopy 通道账目 /
 * 组装健康〔含 minY 四档恒 0——原独立 it 并入 32 组合横扫组合健康〕/ 确定性
 * 八面改走 bambooFamilyHarness〔期望值唯一源 = bamboo-engineering-baseline.json
 * schema 1.0-bamboo——数值面纯搬家零期望值改动〕；本件保留 moso 结构式逐位
 * 恒等与档间卡位姿子集资产语义面）。本地快照 = Step 3a 探针实测 2026-11-09；
 * 规范种子 morphSeedOf。**不 import 入口/材质模块**（入口对账归入口测试件）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildMosoGeometry 三构建档 +
 * buildMosoCanopyGeometry 独立工厂档；**构建缓存全文件复用**〔32 组合横扫
 * 单次构建、各 it 共享——afterAll 统一 dispose；确定性 it 缓存外双建〕）：
 * - **A3 rng 注入计数（F6 冻结账）**：32 组合（8 槽 × 四档）计数包装 rng
 *   实测恒 **3635/丛** = culmCount 5 × (7 draw/秆 + 240 卡候选 × 3 draw)——
 *   跨槽恒等、跨档恒等（Low 连续管 / 梢团卡 / Canopy 叶幕壳全部自同一
 *   消费流映射派生——档位只改发射不进 rng）；
 * - **A4 四档账目（lod-spec §5.2 竹类行 + 实测带沿精确锁）**：32 组合横扫
 *   组合健康（恰 2 组 + 组账守恒 + minY 精确 0）+ totals 全表对账基线
 *   （High 7070–7290 ⊂ ≤8000 / Mid 3721–3769 ⊂ [2000, 4000] / Low 恒 800
 *   ⊂ [700, 1600] / Canopy 恒 180 ≤ 600）+ 各档结构式逐位恒等（High
 *   total = 3630 + 20×Σ盘 / Mid = 3025 + 8×Σ⌈盘/2⌉ / Low 160/秆 / Canopy
 *   36/秆 + 独立 canopy 通道账目 180 = 160 + 20）+ 逐秆盘数涌现带；
 * - **档间同源不变量**：四档 stats（height/diameter/lean/枝下高比/盘数/
 *   弯垂/ageT/axis/internodes）逐位全等 + totalHeight 恒等（同 rng 流 ⇒
 *   同骨架——发射阶段零 rng）；
 * - **档间轮廓体量连续**（lod-spec 档间不变量义务——「同一丛远近都是那
 *   丛」）：y 比 mid/low/canopy ⊂ [0.99, 1.01]（thinStations 恒保末站 ⇒
 *   秆顶同高）；xz 比 mid ⊂ [0.93, 1.01] / low ⊂ [0.75, 1.00] / canopy ⊂
 *   [1.05, 1.32]（壳卡 0.3m 余量外扩——远读剪影吞并语义）；
 * - **Low 梢团卡 ⊂ High 存活卡**（顶层 8 位同位姿零重派生）+ **Mid 卡 ⊂
 *   High 卡**（盘位 stride 2 子集——同站位卡全保留）；
 * - Mid/Low/Canopy 确定性（同 seed 同档两次构建逐位复现）。
 */
import { afterAll, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildMosoCanopyGeometry, buildMosoGeometry } from '../../../../../src/runtime/procedural/tree/moso/mosoGeometry';
import type { MosoGeometryResult } from '../../../../../src/runtime/procedural/tree/moso/mosoGeometry';
import { MOSO_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/moso/mosoShapeProfile';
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

const ASSET_ID = 'asset_bamboo_moso';
const MEMBER = 'moso';
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** 全档位数组（三构建档 + canopy 独立工厂档） */
const ALL_TIERS = [...LEVELS, 'canopy'] as const;
type MosoTier = (typeof ALL_TIERS)[number];

// ── 基线期望值（数值面纯搬家 T030.1h——唯一源 bamboo-engineering-baseline.json）──
const MOSO_BASELINE = loadBambooBaseline();
/** A3 rng 账（F6 冻结：3635 draw/丛——mosoShapeProfile 模块头设计①） */
const RNG_DRAWS_PER_CLUMP = MOSO_BASELINE.rngLedger.members[MEMBER]!.rngConstantAcrossCombos;
/** 逐秆枝盘涌现带（枝下高比 0.36–0.46 × 60 节 → 32–38 ⊂ Spec 21–43） */
const WHORL_BAND = MOSO_BASELINE.whorlBand.members[MEMBER]!.band;
/** High 预算上限（lod-spec §5.2 竹类行） */
const HIGH_BUDGET_CAP = MOSO_BASELINE.budgetRow.high.max;

// ── 构建缓存（32 组合横扫单次构建、各 it 共享；afterAll 统一 dispose）──────────
const built: MosoGeometryResult[] = [];
const cache = new Map<string, MosoGeometryResult>();

function tierBuild(slot: number, tier: MosoTier): MosoGeometryResult {
  const key = `${slot}/${tier}`;
  let r = cache.get(key);
  if (!r) {
    const profile = MOSO_SHAPE_PROFILES[Math.min(slot, MOSO_SHAPE_PROFILES.length - 1)]!;
    r =
      tier === 'canopy'
        ? buildMosoCanopyGeometry(mulberry32(morphSeedOf(ASSET_ID, slot)), profile)
        : buildMosoGeometry(mulberry32(morphSeedOf(ASSET_ID, slot)), profile, tier);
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
function cardXZKeys(r: MosoGeometryResult): string[] {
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

describe('A3 rng 注入计数（F6 冻结账 3635/丛——消费流与档位/槽位双无关）', () => {
  it(`公式面：5 × (7 draw/秆 + 240 候选 × 3 draw) = ${RNG_DRAWS_PER_CLUMP}（每秆 727——候选 = 60 节 × 2 枝 × 2 卡位；总数锁 = 基线 rngLedger）`, () => {
    const perCulm = 7 + 60 * 2 * 2 * 3;
    expect(perCulm).toBe(727);
    expect(5 * perCulm).toBe(RNG_DRAWS_PER_CLUMP);
  });

  it('32 组合（8 槽 × 四档）计数注入实测恒 3635（Low 连续管/梢团卡/Canopy 叶幕壳全部自同一消费流映射派生——bambooFamilyHarness ②）', () => {
    const counts: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const tier of ALL_TIERS) {
        const { rng, count } = countingRng(morphSeedOf(ASSET_ID, slot));
        const profile = MOSO_SHAPE_PROFILES[slot]!;
        if (tier === 'canopy') buildMosoCanopyGeometry(rng, profile);
        else buildMosoGeometry(rng, profile, tier);
        counts[`${slot}/${tier}`] = count();
      }
    }
    assertRngLedgerAgainstBaseline(MEMBER, counts);
  }, 120000);
});

describe('A4 四档账目（lod-spec §5.2 竹类行预算带 + 实测带沿精确锁 + Low/Canopy 恒值）', () => {
  it('32 组合横扫：每组合组装健康（恰 2 组 + materialIndex 契约序 + 组账守恒 + minY 精确 0——四档贴地一致）+ totals 全表对账基线（High/Mid 实测带沿 + Low 恒 800 / Canopy 恒 180 + 预算四档带——bambooFamilyHarness ①）', () => {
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

  it('High 结构式逐位恒等：秆组 = 5×726 + 12×Σ盘 / 卡组 = 8×Σ盘 / total = 3630 + 20×Σ盘（每秆 管段 720 + 顶帽 6 + 节环 12×盘 + 卡 8×盘）+ 逐秆盘数 ⊆ 涌现带 ⊂ Spec 锚带（bambooFamilyHarness ③）+ 涌现上界 7430 账位 98%', () => {
    const whorlCounts: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      const r = tierBuild(slot, 'high');
      let sumWhorl = 0;
      for (const culm of r.stats.culms) {
        whorlCounts.push(culm.whorlCount);
        sumWhorl += culm.whorlCount;
      }
      // 结构式逐位恒等（面数账 = 拓扑展开的精确式——非近似）
      expect(r.stats.culmTriangles, `slot-${slot} 秆组 = 5×726 + 12×Σ盘`).toBe(5 * 726 + 12 * sumWhorl);
      expect(r.stats.cardTriangles, `slot-${slot} 卡组 = 8×Σ盘`).toBe(8 * sumWhorl);
      expect(r.stats.totalTriangles).toBe(3630 + 20 * sumWhorl);
    }
    assertWhorlBandAgainstBaseline(MEMBER, whorlCounts);
    // 涌现上界（盘数上界 38×5=190）：3630 + 20×190 = 7430 = 模块头账目上界
    expect(3630 + 20 * (5 * WHORL_BAND[1])).toBe(7430);
    expect(7430).toBeLessThanOrEqual(HIGH_BUDGET_CAP);
  }, 120000);

  it('Mid 结构式逐位恒等：秆组 = 5×605（radial 5 + 无节环 collar——并入轮廓）/ 卡组 = 8×Σ⌈盘/2⌉（stride 2 隔盘）/ cardsEmitted = 4×Σ⌈盘/2⌉ / total = 3025 + 8×Σ⌈盘/2⌉', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = tierBuild(slot, 'mid');
      const sumHalfWhorl = r.stats.culms.reduce((sum, c) => sum + Math.ceil(c.whorlCount / 2), 0);
      expect(r.stats.culmTriangles, `slot-${slot} Mid 秆组 = 5×605`).toBe(5 * 605);
      expect(r.stats.cardTriangles, `slot-${slot} Mid 卡组 = 8×Σ⌈盘/2⌉`).toBe(8 * sumHalfWhorl);
      expect(r.stats.cardsEmitted).toBe(4 * sumHalfWhorl);
      expect(r.stats.totalTriangles).toBe(3025 + 8 * sumHalfWhorl);
    }
  }, 120000);

  it('Low 结构式逐位恒等：秆组 = 5×144（连续管 segs 12 × radial 6）/ 卡组 = 5×16（梢团卡 8×2/秆）/ cardsEmitted 恒 40（High 顶层再发射）——结构计数跨槽恒等 ⇒ 跨槽恒值（基线 lowConstant）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = tierBuild(slot, 'low');
      expect(r.stats.culmTriangles, `slot-${slot} Low 秆组`).toBe(5 * 144);
      expect(r.stats.cardTriangles, `slot-${slot} Low 卡组`).toBe(5 * 16);
      expect(r.stats.cardsEmitted, '梢团卡 = 8×5 = 40').toBe(40);
    }
  }, 120000);

  it('Canopy 结构式 + 独立 canopy 通道账目：秆组 = 5×32（秆线管 4 段×4×2）/ 卡组 = 5×4（壳双卡 2×2）/ cardsEmitted = 10 + 壳卡 10 张 v ⊂ [2.0, 2.97]（F2 卡组域——卡语言档间同消费；通道恒值 180 = 160 + 20 对账基线——bambooFamilyHarness ⑩）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = tierBuild(slot, 'canopy');
      expect(r.stats.culmTriangles, `slot-${slot} Canopy 秆组`).toBe(5 * 32);
      expect(r.stats.cardTriangles, `slot-${slot} Canopy 卡组`).toBe(5 * 4);
      expect(r.stats.cardsEmitted, '壳卡 = 2×5 = 10').toBe(10);
      // 壳卡 v ⊂ 叶簇卡域 [2.0, 2.97]（F2 域单源常量——卡语言档间同消费）
      const uv = r.geometry.getAttribute('uv');
      const card = r.geometry.groups[1]!;
      expect(card.count).toBe(10 * 6);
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
  it('四档同源（8 槽 × 四档）：stats.culms 标量组（体量/径/倾角/枝下高比/盘数/弯垂/ageT）+ internodes 逐位全等 + axis 水平逐位同（y = 同骨架 − 档位贴地常量差 <5mm）+ totalHeight/cardCandidates 恒等（发射阶段零 rng——bambooFamilyHarness ⑦）', () => {
    for (let slot = 0; slot < 8; slot++) {
      assertTierSourceInvariance(MEMBER, {
        high: tierBuild(slot, 'high').stats,
        mid: tierBuild(slot, 'mid').stats,
        low: tierBuild(slot, 'low').stats,
        canopy: tierBuild(slot, 'canopy').stats,
      });
    }
  }, 240000);

  it('档间轮廓体量连续（8 槽——bambooFamilyHarness ⑧）：y 比 mid/low/canopy ⊂ [0.99, 1.01]（thinStations 恒保末站 ⇒ 秆顶同高）；xz 比 mid ⊂ [0.93, 1.01] / low ⊂ [0.75, 1.00] / canopy ⊂ [1.05, 1.32]（壳卡 0.3m 余量外扩——远读剪影吞并语义）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const spanOf = (r: MosoGeometryResult): { y: number; xz: number } => {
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

  it('Low 梢团卡 ⊂ High 存活卡（顶层 8 位同位姿零重派生）+ Mid 卡 ⊂ High 卡（盘位 stride 2 子集——同站位卡全保留）', () => {
    const high = tierBuild(0, 'high');
    const low = tierBuild(0, 'low');
    const mid = tierBuild(0, 'mid');
    const highKeys = new Set(cardXZKeys(high));
    // Low 梢团：40 张 ⊂ High 存活卡集（位姿逐位同源）
    const lowKeys = cardXZKeys(low);
    expect(lowKeys).toHaveLength(40);
    expect(lowKeys.filter((k) => !highKeys.has(k)), 'Low 梢团卡 XZ 应逐位 ⊂ High 卡集（同位姿零重派生）').toHaveLength(0);
    // Mid 卡：stride 2 子集 ⊂ High 卡集
    const midKeys = cardXZKeys(mid);
    expect(midKeys).toHaveLength(mid.stats.cardsEmitted);
    expect(midKeys.filter((k) => !highKeys.has(k)), 'Mid 卡 XZ 应逐位 ⊂ High 卡集（盘位 stride 子集）').toHaveLength(0);
    expect(midKeys.length, 'Mid 卡数应为 High 的 ~1/2（stride 2）').toBeGreaterThan(highKeys.size * 0.4);
    expect(midKeys.length).toBeLessThan(highKeys.size);
  }, 120000);

  it('Mid/Low/Canopy 确定性：同 seed 同档两次构建（缓存外双建）position/aLeafRand/aBend 逐位相等 + stats 全等（bambooFamilyHarness 确定性面）', () => {
    for (const tier of ALL_TIERS.filter((t) => t !== 'high')) {
      const a = tierBuild(0, tier);
      const profile = MOSO_SHAPE_PROFILES[0]!;
      const b =
        tier === 'canopy'
          ? buildMosoCanopyGeometry(mulberry32(morphSeedOf(ASSET_ID, 0)), profile)
          : buildMosoGeometry(mulberry32(morphSeedOf(ASSET_ID, 0)), profile, tier);
      built.push(b);
      const attrsOf = (r: MosoGeometryResult): Record<string, ArrayLike<number>> => {
        const out: Record<string, ArrayLike<number>> = {};
        for (const name of ['position', 'aLeafRand', 'aBend'] as const) out[name] = r.geometry.getAttribute(name).array as ArrayLike<number>;
        return out;
      };
      assertBuildDeterminism(`${MEMBER} ${tier}`, { attrArrays: attrsOf(a), stats: a.stats }, { attrArrays: attrsOf(b), stats: b.stats });
    }
  }, 120000);
});
