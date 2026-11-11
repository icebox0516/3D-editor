/**
 * tests/runtime/procedural/tree/multiplex/multiplexLod.test.ts —— 孝顺竹 LOD
 * 四档几何不变量测试（T030.3 Step 3a——分件组织对称 nigra/moso Lod 先例
 * 〔T030.1h 迁移后形态〕；**族级断言一律经 bambooFamilyHarness 消费**〔D49 #4
 * ——A3 rng 32 组合恒等 / A4 预算带 + Low·Canopy 恒值 / 枝盘涌现带 / 档间
 * 同源 / 档间轮廓比率带 / canopy 通道账目 / 组装健康〔含 minY 四档恒 0〕/
 * 确定性八路；期望值唯一源 = bamboo-engineering-baseline.json——**multiplex
 * 行回填前 harness 自动走新成员轻档路径**（预算带恒检 + 恒等语义必测；成员
 * 行数值锁随本 Step 生成回填后升档——待裁决位⑧「回填路径 = 生成回填」，
 * familyEnvelope 随 multiplex 成员带机械包络重算——spanRatio.rule 第二例
 * 条款〕）；本件保留 multiplex 结构式逐位恒等与档间卡位姿子集资产语义面）。
 * 本地快照 = 模块头算术摘要（multiplexShapeProfile Step 2 冻结设计值——
 * 本账 python 复算逐位对账记档于该模块头）；规范种子 morphSeedOf。
 * **不 import 入口/材质模块**（入口对账归入口测试件）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildMultiplexGeometry 三构建档 +
 * buildMultiplexCanopyGeometry 独立工厂档〔independentCanopy 通道第三例 +
 * **丛剪影合并首例**——外缘 8 代表管 + 伞形整丛叶幕壳，vs moso/nigra 逐秆
 * 构型〕；**构建缓存全文件复用**〔32 组合横扫单次构建、各 it 共享——afterAll
 * 统一 dispose；确定性 it 缓存外双建〕）：
 * - **A3 rng 注入计数（F6 冻结账）**：32 组合（8 槽 × 四档）计数包装 rng
 *   实测恒 **4433/丛** = culmCount 11 × (7 draw/秆 + 132 卡候选 × 3 draw)
 *   ——跨槽恒等、跨档恒等（Low 连续管/梢团卡/Canopy 丛剪影壳全部自同一
 *   消费流映射派生——档位只改发射不进 rng；倾角方位 draw 外向复合不改
 *   消费次数/序）；
 * - **A4 四档账目（lod-spec §5.2 竹族行沿族带零新带〔位 3〕）**：32 组合
 *   横扫组合健康（恰 2 组 + 组账守恒 + minY 精确 0）+ totals 预算四档带
 *   （High ≤8000 / Mid ⊂ [2000,4000] / Low ⊂ [700,1600] / Canopy ≤600）
 *   + 各档结构式逐位恒等（High total = 2475 + 22×Σ盘——每秆 管 220 + 顶帽
 *   5 + 节环 10×盘 + 卡 12×盘；Mid = 1980 + 12×Σ⌈盘/2⌉；Low 恒 136/秆 =
 *   连续管 segs 12×radial 5 + 梢团卡 8×2；**Canopy 恒 328 = 外缘 8 管 × 32
 *   + 整丛壳 36 卡 × 2**——丛剪影合并账）+ 逐秆盘数涌现带 13–20；
 * - **档间同源不变量**：四档 stats（height/diameter/lean/枝下高比/盘数/
 *   弯垂/ageT/axis/internodes）逐位全等 + totalHeight 恒等（同 rng 流 ⇒
 *   同骨架——发射阶段零 rng）；
 * - **档间轮廓体量连续**（lod-spec 档间不变量义务——「同一丛远近都是那丛」，
 *   harness ⑧ familyEnvelope 包络起步〔multiplex 成员行回填后升档成员带〕
 *   ——伞形满秆的 Low 连续管收缩比散生两例大属结构性形态差异，成员行
 *   回填随 familyEnvelope 机械包络重算承证）；
 * - **Low 梢团卡 ⊂ High 存活卡**（顶层 8 位同位姿零重派生）+ **Mid 卡 ⊂
 *   High 卡**（盘位 stride 2 子集——同站位卡全保留）；
 * - Mid/Low/Canopy 确定性（同 seed 同档两次构建逐位复现）。
 */
import { afterAll, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildMultiplexCanopyGeometry, buildMultiplexGeometry } from '../../../../../src/runtime/procedural/tree/multiplex/multiplexGeometry';
import type { MultiplexGeometryResult } from '../../../../../src/runtime/procedural/tree/multiplex/multiplexGeometry';
import { MULTIPLEX_SHAPE_PROFILES, MULTIPLEX_SLOT0_PROFILE } from '../../../../../src/runtime/procedural/tree/multiplex/multiplexShapeProfile';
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

const ASSET_ID = 'asset_bamboo_multiplex';
const MEMBER = 'multiplex';
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** 全档位数组（三构建档 + canopy 独立工厂档） */
const ALL_TIERS = [...LEVELS, 'canopy'] as const;
type MultiplexTier = (typeof ALL_TIERS)[number];

// ── 基线期望值（唯一源 bamboo-engineering-baseline.json——multiplex 行回填前
//    budgetRow 恒检面 + 回填后成员行数值锁升档〔生成回填路径〕）──
const MULTIPLEX_BASELINE = loadBambooBaseline();
/** High 预算上限（lod-spec §5.2 竹类行——沿族带零新带，位 3） */
const HIGH_BUDGET_CAP = MULTIPLEX_BASELINE.budgetRow.high.max;
/** 丛秆数（抱团密丛 11——结构式账的面数基；A1 锚 profile 数据行） */
const CULM_COUNT = MULTIPLEX_SLOT0_PROFILE.culmCount;
/** A3 rng 账（F6 冻结：4433 draw/丛——multiplexShapeProfile 模块头设计①；
 *  回填前 = 本地模块头公式面，回填后基线行对账同值） */
const RNG_DRAWS_PER_CLUMP = 4433;

// ── multiplex 丛剪影 canopy 结构账（模块头 ⑤——Canopy 初账 ≈328 的逐位式）──
const CANOPY_TUBES = 8; // 外缘代表管（距丛心降序稳定取前 8——内部秆壳吞并）
const CANOPY_TUBE_TRI = 32; // radial 4 × 均匀 4 段 × 2
const CANOPY_SHELL_CARDS = 36; // 2 带 × 9 方位 × 交叉双卡
const CANOPY_SHELL_TRI = 72; // 36 卡 × 2

// ── 构建缓存（32 组合横扫单次构建、各 it 共享；afterAll 统一 dispose）──────────
const built: MultiplexGeometryResult[] = [];
const cache = new Map<string, MultiplexGeometryResult>();

function tierBuild(slot: number, tier: MultiplexTier): MultiplexGeometryResult {
  const key = `${slot}/${tier}`;
  let r = cache.get(key);
  if (!r) {
    const profile = MULTIPLEX_SHAPE_PROFILES[Math.min(slot, MULTIPLEX_SHAPE_PROFILES.length - 1)]!;
    r =
      tier === 'canopy'
        ? buildMultiplexCanopyGeometry(mulberry32(morphSeedOf(ASSET_ID, slot)), profile)
        : buildMultiplexGeometry(mulberry32(morphSeedOf(ASSET_ID, slot)), profile, tier);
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
function cardXZKeys(r: MultiplexGeometryResult): string[] {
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

describe('A3 rng 注入计数（F6 冻结账 4433/丛——消费流与档位/槽位双无关）', () => {
  it(`公式面：11 × (7 draw/秆 + 132 候选 × 3 draw) = ${RNG_DRAWS_PER_CLUMP}（每秆 403——候选 = 22 节 × 3 枝 × 2 卡位；倾角方位 draw 外向复合不改消费次数/序）`, () => {
    const perCulm = 7 + 22 * 3 * 2 * 3;
    expect(perCulm).toBe(403);
    expect(11 * perCulm).toBe(RNG_DRAWS_PER_CLUMP);
  });

  it('32 组合（8 槽 × 四档）计数注入实测恒 4433（Low 连续管/梢团卡/Canopy 丛剪影壳全部自同一消费流映射派生——bambooFamilyHarness ②）', () => {
    const counts: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const tier of ALL_TIERS) {
        const { rng, count } = countingRng(morphSeedOf(ASSET_ID, slot));
        const profile = MULTIPLEX_SHAPE_PROFILES[slot]!;
        if (tier === 'canopy') buildMultiplexCanopyGeometry(rng, profile);
        else buildMultiplexGeometry(rng, profile, tier);
        counts[`${slot}/${tier}`] = count();
      }
    }
    assertRngLedgerAgainstBaseline(MEMBER, counts);
  }, 120000);
});

describe('A4 四档账目（lod-spec §5.2 竹类行预算带沿族带零新带 + Low/Canopy 恒值 + multiplex 行回填后带沿精确锁升档）', () => {
  it('32 组合横扫：每组合组装健康（恰 2 组 + materialIndex 契约序 + 组账守恒 + minY 精确 0——四档贴地一致）+ totals 全表预算四档带（High ≤8000 / Mid ⊂ [2000,4000] / Low ⊂ [700,1600] / Canopy ≤600——bambooFamilyHarness ①新成员预算恒检面）', () => {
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

  it('High 结构式逐位恒等：秆组 = 11×225 + 10×Σ盘（每秆 管 220 + 顶帽 5）/ 卡组 = 12×Σ盘（每盘 3 枝 × 2 卡 × 2 tri——多枝簇生枝盘账）/ total = 2475 + 22×Σ盘 + 逐秆盘数 ⊆ 涌现带 13–20（满秆枝叶低首盘——工程推导值无 specAnchor）+ 涌现上界 7315 账位 91% ≤ 8000（位 3 预警成年 40–100 秆外推撞带由工程丛秆数 11 × 丛剪影 canopy 规避）', () => {
    const whorlCounts: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      const r = tierBuild(slot, 'high');
      let sumWhorl = 0;
      for (const culm of r.stats.culms) {
        whorlCounts.push(culm.whorlCount);
        sumWhorl += culm.whorlCount;
      }
      // 结构式逐位恒等（面数账 = 拓扑展开的精确式——非近似）
      expect(r.stats.culmTriangles, `slot-${slot} 秆组 = 11×225 + 10×Σ盘`).toBe(CULM_COUNT * 225 + 10 * sumWhorl);
      expect(r.stats.cardTriangles, `slot-${slot} 卡组 = 12×Σ盘`).toBe(12 * sumWhorl);
      expect(r.stats.totalTriangles).toBe(2475 + 22 * sumWhorl);
    }
    assertWhorlBandAgainstBaseline(MEMBER, whorlCounts);
    // 涌现上界（盘数上界 20×11=220）：2475 + 22×220 = 7315 = 模块头账目上界
    expect(2475 + 22 * (CULM_COUNT * 20)).toBe(7315);
    expect(7315).toBeLessThanOrEqual(HIGH_BUDGET_CAP);
  }, 120000);

  it('Mid 结构式逐位恒等：秆组 = 11×180（radial 4 派生 + 无节环 collar——并入轮廓 + 顶帽 4）/ 卡组 = 12×Σ⌈盘/2⌉（stride 2 隔盘——每保留盘 3 枝 × 2 卡 × 2 tri）/ cardsEmitted = 6×Σ⌈盘/2⌉ / total = 1980 + 12×Σ⌈盘/2⌉（2904–3300 ⊂ [2000, 4000] 中段——位 3 初账承证）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = tierBuild(slot, 'mid');
      const sumHalfWhorl = r.stats.culms.reduce((sum, c) => sum + Math.ceil(c.whorlCount / 2), 0);
      expect(r.stats.culmTriangles, `slot-${slot} Mid 秆组 = 11×180`).toBe(CULM_COUNT * 180);
      expect(r.stats.cardTriangles, `slot-${slot} Mid 卡组 = 12×Σ⌈盘/2⌉`).toBe(12 * sumHalfWhorl);
      expect(r.stats.cardsEmitted).toBe(6 * sumHalfWhorl);
      expect(r.stats.totalTriangles).toBe(1980 + 12 * sumHalfWhorl);
    }
  }, 120000);

  it('Low 结构式逐位恒等：秆组 = 11×120（连续管 segs 12 × radial 5——23 站均匀 13 站映射恒保末站）/ 卡组 = 11×16（梢团卡 8×2/秆）/ cardsEmitted 恒 88（High 顶层再发射）——结构计数跨槽恒等 ⇒ 跨槽恒值 1496 ⊂ [700, 1600]（族先例构型零发明）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = tierBuild(slot, 'low');
      expect(r.stats.culmTriangles, `slot-${slot} Low 秆组`).toBe(CULM_COUNT * 120);
      expect(r.stats.cardTriangles, `slot-${slot} Low 卡组`).toBe(CULM_COUNT * 16);
      expect(r.stats.cardsEmitted, '梢团卡 = 8×11 = 88').toBe(88);
      expect(r.stats.totalTriangles).toBe(1496);
    }
  }, 120000);

  it(`Canopy 结构式 + 独立 canopy 通道账目（independentCanopy 第三例 + **丛剪影合并首例**）：秆组 = ${CANOPY_TUBES}×${CANOPY_TUBE_TRI}（外缘代表管——11 秆距丛心降序稳定取前 8，内部秆壳吞并）/ 卡组 = ${CANOPY_SHELL_TRI}（伞形整丛叶幕壳 2 带 × 9 方位 × 交叉双卡）/ cardsEmitted = ${CANOPY_SHELL_CARDS} + 壳卡 v ⊂ [2.0, 2.97]（F2 卡组域——卡语言档间同消费）+ total 恒 328 ≤ 600（bambooFamilyHarness ⑩守恒 + 上限恒检——位 3 预警 40–100 秆逐秆外推撞带由丛剪影合并规避）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = tierBuild(slot, 'canopy');
      expect(r.stats.culmTriangles, `slot-${slot} Canopy 秆组 = 外缘 8 管 × 32`).toBe(CANOPY_TUBES * CANOPY_TUBE_TRI);
      expect(r.stats.cardTriangles, `slot-${slot} Canopy 卡组 = 整丛壳 36 卡 × 2`).toBe(CANOPY_SHELL_TRI);
      expect(r.stats.cardsEmitted, '壳卡 = 2×9×2 = 36').toBe(CANOPY_SHELL_CARDS);
      expect(r.stats.totalTriangles).toBe(328);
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
  it('四档同源（8 槽 × 四档）：stats.culms 标量组（体量/径/倾角/枝下高比/盘数/弯垂/ageT）+ internodes 逐位全等 + axis 水平逐位同（y = 同骨架 − 档位贴地常量差 <5mm）+ totalHeight/cardCandidates 恒等（发射阶段零 rng——bambooFamilyHarness ⑦；Canopy 丛剪影合并仅改发射——stats 全量 11 秆保留）', () => {
    for (let slot = 0; slot < 8; slot++) {
      assertTierSourceInvariance(MEMBER, {
        high: tierBuild(slot, 'high').stats,
        mid: tierBuild(slot, 'mid').stats,
        low: tierBuild(slot, 'low').stats,
        canopy: tierBuild(slot, 'canopy').stats,
      });
    }
  }, 240000);

  it('档间轮廓体量连续（8 槽——bambooFamilyHarness ⑧：multiplex 行回填前 familyEnvelope 包络起步，回填后升档成员带随 familyEnvelope 机械包络重算——伞形满秆的 Low 连续管收缩比散生两例大属结构性形态差异，spanRatio.rule 第二例机械包络条款承证）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const spanOf = (r: MultiplexGeometryResult): { y: number; xz: number } => {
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

  it('Mid/Low/Canopy 确定性：同 seed 同档两次构建（缓存外双建）position/aLeafRand/aBend 逐位相等 + stats 全等（bambooFamilyHarness 确定性面——Canopy 外缘代表管选取为确定性稳定排序）', () => {
    for (const tier of ALL_TIERS.filter((t) => t !== 'high')) {
      const a = tierBuild(0, tier);
      const profile = MULTIPLEX_SHAPE_PROFILES[0]!;
      const b =
        tier === 'canopy'
          ? buildMultiplexCanopyGeometry(mulberry32(morphSeedOf(ASSET_ID, 0)), profile)
          : buildMultiplexGeometry(mulberry32(morphSeedOf(ASSET_ID, 0)), profile, tier);
      built.push(b);
      const attrsOf = (r: MultiplexGeometryResult): Record<string, ArrayLike<number>> => {
        const out: Record<string, ArrayLike<number>> = {};
        for (const name of ['position', 'aLeafRand', 'aBend'] as const) out[name] = r.geometry.getAttribute(name).array as ArrayLike<number>;
        return out;
      };
      assertBuildDeterminism(`${MEMBER} ${tier}`, { attrArrays: attrsOf(a), stats: a.stats }, { attrArrays: attrsOf(b), stats: b.stats });
    }
  }, 120000);
});
