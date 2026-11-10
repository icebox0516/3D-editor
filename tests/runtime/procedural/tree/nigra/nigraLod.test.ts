/**
 * tests/runtime/procedural/tree/nigra/nigraLod.test.ts —— 紫竹 LOD 四档几何
 * 不变量测试（T030.2 Step 3a——分件组织对称 moso Lod 先例〔T030.1h 迁移后
 * 形态〕；**族级断言一律经 bambooFamilyHarness 消费**〔D49 #4——A3 rng 32
 * 组合恒等 / A4 预算带 + 实测带沿 + Low·Canopy 恒值 / 枝盘涌现带 / 档间同源 /
 * 档间轮廓比率带 / canopy 通道账目 / 组装健康〔含 minY 四档恒 0〕/ 确定性八路
 * ——期望值唯一源 = bamboo-engineering-baseline.json nigra 行（Step 3a 探针
 * 实测回填 2026-11-10）〕；本件保留 nigra 结构式逐位恒等与档间卡位姿子集资产
 * 语义面）。本地快照 = Step 3a 探针实测 2026-11-10；规范种子 morphSeedOf。
 * **不 import 入口/材质模块**（入口对账归入口测试件）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildNigraGeometry 三构建档 +
 * buildNigraCanopyGeometry 独立工厂档〔independentCanopy 通道第二例〕；**构建
 * 缓存全文件复用**〔32 组合横扫单次构建、各 it 共享——afterAll 统一 dispose；
 * 确定性 it 缓存外双建〕）：
 * - **A3 rng 注入计数（F6 冻结账）**：32 组合（8 槽 × 四档）计数包装 rng
 *   实测恒 **4829/丛** = culmCount 11 × (7 draw/秆 + 144 卡候选 × 3 draw)——
 *   跨槽恒等、跨档恒等（Low 连续管 / 梢团卡 / Canopy 叶幕壳全部自同一消费流
 *   映射派生——档位只改发射不进 rng）；
 * - **A4 四档账目（lod-spec §5.2 竹族行沿族带零新带〔位 4〕+ 实测带沿精确锁）**：
 *   32 组合横扫组合健康（恰 2 组 + 组账守恒 + minY 精确 0）+ totals 全表对账
 *   基线（High 6697–6841 ⊂ ≤8000 / Mid 3828–3868 ⊂ [2000, 4000] / Low 恒 1496
 *   ⊂ [700, 1600] / Canopy 恒 396 ≤ 600）+ 各档结构式逐位恒等（High total =
 *   4015 + 18×Σ盘 / Mid = 3212 + 8×Σ⌈盘/2⌉ / Low 136/秆 / Canopy 36/秆 +
 *   独立 canopy 通道账目 396 = 352 + 44）+ 逐秆盘数涌现带 12–16；
 * - **档间同源不变量**：四档 stats（height/diameter/lean/枝下高比/盘数/弯垂/
 *   ageT/axis/internodes）逐位全等 + totalHeight 恒等（同 rng 流 ⇒ 同骨架
 *   ——发射阶段零 rng）；
 * - **档间轮廓体量连续**（lod-spec 档间不变量义务——「同一丛远近都是那丛」，
 *   harness ⑧ nigra 成员带：y 比 [0.999777, 1.000009] / xzMid [0.904908, 1] /
 *   xzLow [0.850523, 1] / xzCanopy [1.074789, 1.242517]——xzMid 下沿较
 *   moso 低（密集小丛卡宽/枝展比大 ⇒ bbox 卡尖极值主导、stride 2 弃盘极值
 *   贡献比 moso 大），基线 note-nigra-row-backfill 记档）；
 * - **Low 梢团卡 ⊂ High 存活卡**（顶层 8 位同位姿零重派生）+ **Mid 卡 ⊂
 *   High 卡**（盘位 stride 2 子集——同站位卡全保留）；
 * - Mid/Low/Canopy 确定性（同 seed 同档两次构建逐位复现）。
 */
import { afterAll, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildNigraCanopyGeometry, buildNigraGeometry } from '../../../../../src/runtime/procedural/tree/nigra/nigraGeometry';
import type { NigraGeometryResult } from '../../../../../src/runtime/procedural/tree/nigra/nigraGeometry';
import { NIGRA_SHAPE_PROFILES, NIGRA_SLOT0_PROFILE } from '../../../../../src/runtime/procedural/tree/nigra/nigraShapeProfile';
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

const ASSET_ID = 'asset_bamboo_nigra';
const MEMBER = 'nigra';
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** 全档位数组（三构建档 + canopy 独立工厂档） */
const ALL_TIERS = [...LEVELS, 'canopy'] as const;
type NigraTier = (typeof ALL_TIERS)[number];

// ── 基线期望值（唯一源 bamboo-engineering-baseline.json nigra 行——Step 3a 探针回填）──
const NIGRA_BASELINE = loadBambooBaseline();
/** A3 rng 账（F6 冻结：4829 draw/丛——nigraShapeProfile 模块头设计①） */
const RNG_DRAWS_PER_CLUMP = NIGRA_BASELINE.rngLedger.members[MEMBER]!.rngConstantAcrossCombos;
/** 逐秆枝盘涌现带（工程推导值 12–16 = 结构性包络——Spec §2 Unknown 无 specAnchor） */
const WHORL_BAND = NIGRA_BASELINE.whorlBand.members[MEMBER]!.band;
/** High 预算上限（lod-spec §5.2 竹类行——沿族带零新带，位 4） */
const HIGH_BUDGET_CAP = NIGRA_BASELINE.budgetRow.high.max;
/** 丛秆数（密集小丛 11——结构式账的面数基；A1 锚 profile 数据行） */
const CULM_COUNT = NIGRA_SLOT0_PROFILE.culmCount;

// ── 构建缓存（32 组合横扫单次构建、各 it 共享；afterAll 统一 dispose）──────────
const built: NigraGeometryResult[] = [];
const cache = new Map<string, NigraGeometryResult>();

function tierBuild(slot: number, tier: NigraTier): NigraGeometryResult {
  const key = `${slot}/${tier}`;
  let r = cache.get(key);
  if (!r) {
    const profile = NIGRA_SHAPE_PROFILES[Math.min(slot, NIGRA_SHAPE_PROFILES.length - 1)]!;
    r =
      tier === 'canopy'
        ? buildNigraCanopyGeometry(mulberry32(morphSeedOf(ASSET_ID, slot)), profile)
        : buildNigraGeometry(mulberry32(morphSeedOf(ASSET_ID, slot)), profile, tier);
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
function cardXZKeys(r: NigraGeometryResult): string[] {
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

describe('A3 rng 注入计数（F6 冻结账 4829/丛——消费流与档位/槽位双无关）', () => {
  it(`公式面：11 × (7 draw/秆 + 144 候选 × 3 draw) = ${RNG_DRAWS_PER_CLUMP}（每秆 439——候选 = 36 节 × 2 枝 × 2 卡位；总数锁 = 基线 rngLedger nigra 行）`, () => {
    const perCulm = 7 + 36 * 2 * 2 * 3;
    expect(perCulm).toBe(439);
    expect(11 * perCulm).toBe(RNG_DRAWS_PER_CLUMP);
  });

  it('32 组合（8 槽 × 四档）计数注入实测恒 4829（Low 连续管/梢团卡/Canopy 叶幕壳全部自同一消费流映射派生——bambooFamilyHarness ②）', () => {
    const counts: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const tier of ALL_TIERS) {
        const { rng, count } = countingRng(morphSeedOf(ASSET_ID, slot));
        const profile = NIGRA_SHAPE_PROFILES[slot]!;
        if (tier === 'canopy') buildNigraCanopyGeometry(rng, profile);
        else buildNigraGeometry(rng, profile, tier);
        counts[`${slot}/${tier}`] = count();
      }
    }
    assertRngLedgerAgainstBaseline(MEMBER, counts);
  }, 120000);
});

describe('A4 四档账目（lod-spec §5.2 竹类行预算带沿族带零新带 + 实测带沿精确锁 + Low/Canopy 恒值）', () => {
  it('32 组合横扫：每组合组装健康（恰 2 组 + materialIndex 契约序 + 组账守恒 + minY 精确 0——四档贴地一致）+ totals 全表对账基线（High/Mid 实测带沿 + Low 恒 1496 / Canopy 恒 396 + 预算四档带 + meta.triangleCount = slot-0 High——bambooFamilyHarness ①）', () => {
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
    assertTriSweepAgainstBaseline(MEMBER, totals, loadBambooBaseline().triSweep.members[MEMBER]!.metaTriangleCount!);
  }, 240000);

  it('High 结构式逐位恒等：秆组 = 11×365 + 10×Σ盘 / 卡组 = 8×Σ盘 / total = 4015 + 18×Σ盘（每秆 管段 360 + 顶帽 5 + 节环 10×盘 + 卡 8×盘）+ 逐秆盘数 ⊆ 涌现带 12–16（bambooFamilyHarness ③——工程推导值无 specAnchor）+ 涌现上界 7183 账位 90% ≤ 8000（位 4 预警撞带由 11 秆定档规避）', () => {
    const whorlCounts: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      const r = tierBuild(slot, 'high');
      let sumWhorl = 0;
      for (const culm of r.stats.culms) {
        whorlCounts.push(culm.whorlCount);
        sumWhorl += culm.whorlCount;
      }
      // 结构式逐位恒等（面数账 = 拓扑展开的精确式——非近似）
      expect(r.stats.culmTriangles, `slot-${slot} 秆组 = 11×365 + 10×Σ盘`).toBe(CULM_COUNT * 365 + 10 * sumWhorl);
      expect(r.stats.cardTriangles, `slot-${slot} 卡组 = 8×Σ盘`).toBe(8 * sumWhorl);
      expect(r.stats.totalTriangles).toBe(4015 + 18 * sumWhorl);
    }
    assertWhorlBandAgainstBaseline(MEMBER, whorlCounts);
    // 涌现上界（盘数上界 16×11=176）：4015 + 18×176 = 7183 = 模块头账目上界
    expect(4015 + 18 * (CULM_COUNT * WHORL_BAND[1])).toBe(7183);
    expect(7183).toBeLessThanOrEqual(HIGH_BUDGET_CAP);
  }, 120000);

  it('Mid 结构式逐位恒等：秆组 = 11×292（radial 4 派生 + 无节环 collar——并入轮廓）/ 卡组 = 8×Σ⌈盘/2⌉（stride 2 隔盘）/ cardsEmitted = 4×Σ⌈盘/2⌉ / total = 3212 + 8×Σ⌈盘/2⌉（上端带内——moso 3785 先例同型）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = tierBuild(slot, 'mid');
      const sumHalfWhorl = r.stats.culms.reduce((sum, c) => sum + Math.ceil(c.whorlCount / 2), 0);
      expect(r.stats.culmTriangles, `slot-${slot} Mid 秆组 = 11×292`).toBe(CULM_COUNT * 292);
      expect(r.stats.cardTriangles, `slot-${slot} Mid 卡组 = 8×Σ⌈盘/2⌉`).toBe(8 * sumHalfWhorl);
      expect(r.stats.cardsEmitted).toBe(4 * sumHalfWhorl);
      expect(r.stats.totalTriangles).toBe(3212 + 8 * sumHalfWhorl);
    }
  }, 120000);

  it('Low 结构式逐位恒等：秆组 = 11×120（连续管 segs 12 × radial 5）/ 卡组 = 11×16（梢团卡 8×2/秆）/ cardsEmitted 恒 88（High 顶层再发射）——结构计数跨槽恒等 ⇒ 跨槽恒值（基线 lowConstant 1496）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = tierBuild(slot, 'low');
      expect(r.stats.culmTriangles, `slot-${slot} Low 秆组`).toBe(CULM_COUNT * 120);
      expect(r.stats.cardTriangles, `slot-${slot} Low 卡组`).toBe(CULM_COUNT * 16);
      expect(r.stats.cardsEmitted, '梢团卡 = 8×11 = 88').toBe(88);
    }
  }, 120000);

  it('Canopy 结构式 + 独立 canopy 通道账目（independentCanopy 第二例）：秆组 = 11×32（秆线管 4 段×4×2）/ 卡组 = 11×4（壳双卡 2×2）/ cardsEmitted = 22 + 壳卡 22 张 v ⊂ [2.0, 2.97]（F2 卡组域——卡语言档间同消费；通道恒值 396 = 352 + 44 对账基线——bambooFamilyHarness ⑩）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = tierBuild(slot, 'canopy');
      expect(r.stats.culmTriangles, `slot-${slot} Canopy 秆组`).toBe(CULM_COUNT * 32);
      expect(r.stats.cardTriangles, `slot-${slot} Canopy 卡组`).toBe(CULM_COUNT * 4);
      expect(r.stats.cardsEmitted, '壳卡 = 2×11 = 22').toBe(22);
      // 壳卡 v ⊂ 叶簇卡域 [2.0, 2.97]（F2 域单源常量——卡语言档间同消费）
      const uv = r.geometry.getAttribute('uv');
      const card = r.geometry.groups[1]!;
      expect(card.count).toBe(22 * 6);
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

  it('档间轮廓体量连续（8 槽——bambooFamilyHarness ⑧ nigra 成员带）：y 比 ⊂ [0.999777, 1.000009]（thinStations 恒保末站 ⇒ 秆顶档间同高）；xz 比 mid ⊂ [0.904908, 1]（密集小丛卡尖极值主导——stride 2 弃盘极值贡献比 moso 大）/ low ⊂ [0.850523, 1] / canopy ⊂ [1.074789, 1.242517] ⊂ moso 带（基线 note-nigra-row-backfill 记档）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const spanOf = (r: NigraGeometryResult): { y: number; xz: number } => {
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
    // Low 梢团：88 张 ⊂ High 存活卡集（位姿逐位同源）
    const lowKeys = cardXZKeys(low);
    expect(lowKeys).toHaveLength(88);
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
      const profile = NIGRA_SHAPE_PROFILES[0]!;
      const b =
        tier === 'canopy'
          ? buildNigraCanopyGeometry(mulberry32(morphSeedOf(ASSET_ID, 0)), profile)
          : buildNigraGeometry(mulberry32(morphSeedOf(ASSET_ID, 0)), profile, tier);
      built.push(b);
      const attrsOf = (r: NigraGeometryResult): Record<string, ArrayLike<number>> => {
        const out: Record<string, ArrayLike<number>> = {};
        for (const name of ['position', 'aLeafRand', 'aBend'] as const) out[name] = r.geometry.getAttribute(name).array as ArrayLike<number>;
        return out;
      };
      assertBuildDeterminism(`${MEMBER} ${tier}`, { attrArrays: attrsOf(a), stats: a.stats }, { attrArrays: attrsOf(b), stats: b.stats });
    }
  }, 120000);
});
