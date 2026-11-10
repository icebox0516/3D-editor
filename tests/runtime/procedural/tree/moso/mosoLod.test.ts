/**
 * tests/runtime/procedural/tree/moso/mosoLod.test.ts —— 毛竹 LOD 四档几何
 * 不变量测试（T030.1 Step 3a——分件组织对称 miscanthus/cedrus Lod 先例；
 * **竹族首例无族级 Harness**〔D20.3 首例不强制预建——bambooFamilyHarness 归
 * 第二例 030.2 立项前 D49 #2〕，本件承载竹族四档资产语义面）。本地快照 =
 * Step 3a 探针实测 2026-11-09（本会话复测逐位复核）；规范种子 morphSeedOf。
 * **不 import 入口/材质模块**（mosoMaterials 3b 并行交付——入口对账归入口
 * 测试件）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildMosoGeometry 三构建档 +
 * buildMosoCanopyGeometry 独立工厂档）：
 * - **A3 rng 注入计数（F6 冻结账）**：32 组合（8 槽 × 四档）计数包装 rng
 *   实测恒 **3635/丛** = culmCount 5 × (7 draw/秆 + 240 卡候选 × 3 draw)——
 *   跨槽恒等、跨档恒等（Low 连续管 / 梢团卡 / Canopy 叶幕壳全部自同一
 *   消费流映射派生——档位只改发射不进 rng）；
 * - **A4 四档账目带内（lod-spec §5.3 候选带：High ≤8000 / Mid 2000–4000 /
 *   Low 700–1600 / Canopy ≤600——裁定 6 立项带）**：High 实测 **7070–7290**
 *   ⊂ ≤8000（结构式 total = 3630 + 20×Σ盘 = 5×(720+6) + (12 节环 + 8 卡面)
 *   ×Σ盘——涌现上界 3630+20×190 = 7430 账目位 98%）；Mid **3721–3769** ⊂
 *   [2000, 4000]（radial 5 + 节环并入轮廓 + 枝盘 stride 2：3025 +
 *   8×Σ⌈盘/2⌉）；Low **恒 800** ⊂ [700, 1600]（连续管 segs 12 × radial 6
 *   = 144 + 梢团卡 8×2 = 16 → 160/秆——结构计数跨槽恒等 ⇒ 跨槽恒值）；
 *   Canopy **恒 180** ≤ 600（秆线管 4×4×2 = 32 + 叶幕壳双卡 2×2 = 4 →
 *   36/秆——丛内合并预算关键位，裁定 6）；逐秆盘数涌现 [32, 38] ⊂ 21–43
 *   Spec 锚带（枝下高比 × 节数结构性涌现）；
 * - **档间同源不变量**：四档 stats.culms（height/diameter/lean/枝下高比/
 *   盘数/弯垂/ageT/axis/internodes）逐位全等 + totalHeight 恒等（同 rng 流
 *   ⇒ 同骨架——发射阶段零 rng）；minY 四档恒 0（丛单元贴地语义跨档一致）；
 * - **档间轮廓体量连续**（lod-spec 档间不变量义务——「同一丛远近都是那
 *   丛」）：y 比 mid/low/canopy ⊂ [0.99, 1.01]（thinStations 恒保末站 ⇒
 *   秆顶同高）；xz 比 mid ⊂ [0.93, 1.01]（stride 2 卡减不塌轮廓）/ low ⊂
 *   [0.75, 1.00] / canopy ⊂ [1.05, 1.32]（壳卡 0.3m 余量外扩——远读剪影
 *   吞并语义，实测带 [1.093, 1.297]）；
 * - **Low 梢团卡 ⊂ High 存活卡**（顶层 8 位同位姿零重派生——XZ 块逐位 ∈
 *   High）+ **Mid 卡 ⊂ High 卡**（盘位 stride 2 子集——同站位卡全保留）；
 * - Mid/Low/Canopy 确定性（同 seed 同档两次构建逐位复现）。
 * 边界：构建产物 afterEach 统一 dispose；构建集中在横扫单测内复用。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildMosoCanopyGeometry, buildMosoGeometry } from '../../../../../src/runtime/procedural/tree/moso/mosoGeometry';
import type { MosoGeometryResult } from '../../../../../src/runtime/procedural/tree/moso/mosoGeometry';
import { MOSO_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/moso/mosoShapeProfile';

const ASSET_ID = 'asset_bamboo_moso';
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** 全档位数组（三构建档 + canopy 独立工厂档） */
const ALL_TIERS = [...LEVELS, 'canopy'] as const;
type MosoTier = (typeof ALL_TIERS)[number];

// ── A3 rng 账（F6 冻结：3635 draw/丛——mosoShapeProfile 模块头设计①）──
const RNG_DRAWS_PER_CLUMP = 3635; // 5 × (7 + 240×3)
// ── A4 四档实测带（Step 3a 探针 2026-11-09——8 槽横扫）──
const HIGH_TOTAL_BAND: [number, number] = [7070, 7290];
const MID_TOTAL_BAND: [number, number] = [3721, 3769];
const LOW_TOTAL = 800; // 结构计数恒等 ⇒ 跨槽恒值
const CANOPY_TOTAL = 180; // 同上
/** 候选带（任务书裁定 6——lod-spec §5.2 竹族行回写候选） */
const HIGH_BUDGET_CAP = 8000;
const MID_BUDGET_BAND: [number, number] = [2000, 4000];
const LOW_BUDGET_BAND: [number, number] = [700, 1600];
const CANOPY_BUDGET_CAP = 600;
/** 逐秆枝盘涌现带（枝下高比 0.36–0.46 × 60 节 → 32–38 ⊂ Spec 21–43） */
const WHORL_BAND: [number, number] = [32, 38];
/** 档间轮廓连续比率带（本会话 bbox 探针实测——y 顶站保留恒 1.000） */
const Y_RATIO_BAND: [number, number] = [0.99, 1.01];
const MID_XZ_RATIO_BAND: [number, number] = [0.93, 1.01];
const LOW_XZ_RATIO_BAND: [number, number] = [0.75, 1.0];
const CANOPY_XZ_RATIO_BAND: [number, number] = [1.05, 1.32];

const built: MosoGeometryResult[] = [];

function buildTier(slot: number, tier: MosoTier): MosoGeometryResult {
  const seed = morphSeedOf(ASSET_ID, slot);
  const profile = MOSO_SHAPE_PROFILES[Math.min(slot, MOSO_SHAPE_PROFILES.length - 1)]!;
  const result =
    tier === 'canopy'
      ? buildMosoCanopyGeometry(mulberry32(seed), profile)
      : buildMosoGeometry(mulberry32(seed), profile, tier);
  built.push(result);
  return result;
}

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

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

describe('A3 rng 注入计数（F6 冻结账 3635/丛——消费流与档位/槽位双无关）', () => {
  it('公式面：5 × (7 draw/秆 + 240 候选 × 3 draw) = 3635（每秆 727——候选 = 60 节 × 2 枝 × 2 卡位）', () => {
    const perCulm = 7 + 60 * 2 * 2 * 3;
    expect(5 * perCulm).toBe(RNG_DRAWS_PER_CLUMP);
  });

  it('32 组合（8 槽 × 四档）计数注入实测恒 3635（Low 连续管/梢团卡/Canopy 叶幕壳全部自同一消费流映射派生）', () => {
    for (let slot = 0; slot < 8; slot++) {
      for (const tier of ALL_TIERS) {
        const { rng, count } = countingRng(morphSeedOf(ASSET_ID, slot));
        const profile = MOSO_SHAPE_PROFILES[slot]!;
        if (tier === 'canopy') buildMosoCanopyGeometry(rng, profile);
        else buildMosoGeometry(rng, profile, tier);
        expect(count(), `slot-${slot} ${tier} rng 消费应恒 3635`).toBe(RNG_DRAWS_PER_CLUMP);
      }
    }
  }, 120000);
});

describe('A4 四档账目带内（候选带 High ≤8000 / Mid 2000–4000 / Low 700–1600 / Canopy ≤600——裁定 6）', () => {
  it(`High 实测带 [${HIGH_TOTAL_BAND}] ⊂ ≤8000：结构式恒等 total = 3630 + 20×Σ盘（每秆 管段 720 + 顶帽 6 + 节环 12×盘 + 卡 8×盘）+ 逐秆盘数 ⊂ [32, 38] ⊂ 21–43 Spec 锚带 + 涌现上界 7430 账目位`, () => {
    let min = Infinity;
    let max = -Infinity;
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTier(slot, 'high');
      let sumWhorl = 0;
      for (const culm of r.stats.culms) {
        expect(culm.whorlCount, `slot-${slot} 秆 ${culm.index} 盘数应 ⊂ 涌现带`).toBeGreaterThanOrEqual(WHORL_BAND[0]);
        expect(culm.whorlCount).toBeLessThanOrEqual(WHORL_BAND[1]);
        sumWhorl += culm.whorlCount;
      }
      // 结构式逐位恒等（面数账 = 拓扑展开的精确式——非近似）
      expect(r.stats.culmTriangles, `slot-${slot} 秆组 = 5×726 + 12×Σ盘`).toBe(5 * 726 + 12 * sumWhorl);
      expect(r.stats.cardTriangles, `slot-${slot} 卡组 = 8×Σ盘`).toBe(8 * sumWhorl);
      expect(r.stats.totalTriangles).toBe(3630 + 20 * sumWhorl);
      min = Math.min(min, r.stats.totalTriangles);
      max = Math.max(max, r.stats.totalTriangles);
    }
    expect(min, `High 实测带下沿应 = ${HIGH_TOTAL_BAND[0]}`).toBe(HIGH_TOTAL_BAND[0]);
    expect(max, `High 实测带上沿应 = ${HIGH_TOTAL_BAND[1]}`).toBe(HIGH_TOTAL_BAND[1]);
    expect(max, 'High 实测带上沿 ⊂ 候选带 ≤ 8000').toBeLessThanOrEqual(HIGH_BUDGET_CAP);
    // 涌现上界（盘数上界 38×5=190）：3630 + 20×190 = 7430 = 模块头账目上界
    expect(3630 + 20 * (5 * WHORL_BAND[1])).toBe(7430);
    expect(7430).toBeLessThanOrEqual(HIGH_BUDGET_CAP);
  }, 120000);

  it(`Mid 实测带 [${MID_TOTAL_BAND}] ⊂ [2000, 4000]：radial 5 + 节环并入轮廓 + 枝盘 stride 2——结构式 3025 + 8×Σ⌈盘/2⌉（每秆 管 600 + 顶帽 5；卡 = ⌈盘/2⌉×4×2）`, () => {
    let min = Infinity;
    let max = -Infinity;
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTier(slot, 'mid');
      const sumHalfWhorl = r.stats.culms.reduce((sum, c) => sum + Math.ceil(c.whorlCount / 2), 0);
      expect(r.stats.culmTriangles, `slot-${slot} Mid 秆组 = 5×605（无节环 collar——并入轮廓）`).toBe(5 * 605);
      expect(r.stats.cardTriangles, `slot-${slot} Mid 卡组 = 8×Σ⌈盘/2⌉（stride 2 隔盘）`).toBe(8 * sumHalfWhorl);
      expect(r.stats.cardsEmitted).toBe(4 * sumHalfWhorl);
      expect(r.stats.totalTriangles).toBe(3025 + 8 * sumHalfWhorl);
      min = Math.min(min, r.stats.totalTriangles);
      max = Math.max(max, r.stats.totalTriangles);
    }
    expect(min).toBe(MID_TOTAL_BAND[0]);
    expect(max).toBe(MID_TOTAL_BAND[1]);
    expect(min, 'Mid 实测带 ⊂ 候选带').toBeGreaterThanOrEqual(MID_BUDGET_BAND[0]);
    expect(max).toBeLessThanOrEqual(MID_BUDGET_BAND[1]);
  }, 120000);

  it(`Low 恒 ${LOW_TOTAL} ⊂ [700, 1600]：连续管 segs 12 × radial 6 = 144 + 梢团卡 8×2 = 16 → 160/秆（结构计数跨槽恒等 ⇒ 跨槽恒值；梢团 = High 存活卡顶层 8 位同位姿）+ cardsEmitted 恒 40`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTier(slot, 'low');
      expect(r.stats.culmTriangles, `slot-${slot} Low 秆组 = 5×144（连续管 12 段 ×6×2）`).toBe(5 * 144);
      expect(r.stats.cardTriangles, `slot-${slot} Low 卡组 = 5×16（梢团卡 8×2/秆）`).toBe(5 * 16);
      expect(r.stats.totalTriangles).toBe(LOW_TOTAL);
      expect(r.stats.cardsEmitted, '梢团卡 = 8×5 = 40（High 顶层再发射）').toBe(40);
    }
    expect(LOW_TOTAL).toBeGreaterThanOrEqual(LOW_BUDGET_BAND[0]);
    expect(LOW_TOTAL).toBeLessThanOrEqual(LOW_BUDGET_BAND[1]);
  }, 120000);

  it(`Canopy 恒 ${CANOPY_TOTAL} ≤ 600：秆线管 radial 4 × 4 段 = 32 + 整丛叶幕壳交叉双卡 2×2 = 4 → 36/秆（丛内合并预算关键位——裁定 6）+ 恰 2 组 + 壳卡 10 张 v ⊂ [2.0, 2.97]（卡组域）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTier(slot, 'canopy');
      expect(r.stats.culmTriangles, `slot-${slot} Canopy 秆组 = 5×32（秆线管 4 段×4×2）`).toBe(5 * 32);
      expect(r.stats.cardTriangles, `slot-${slot} Canopy 卡组 = 5×4（壳双卡 2×2）`).toBe(5 * 4);
      expect(r.stats.totalTriangles).toBe(CANOPY_TOTAL);
      expect(r.stats.cardsEmitted, '壳卡 = 2×5 = 10').toBe(10);
      // 恰 2 组（秆 0 / 卡 1——mergeGeometries useGroups；canopy 同构）
      expect(r.geometry.groups).toHaveLength(2);
      expect(r.geometry.groups[0]!.materialIndex).toBe(0);
      expect(r.geometry.groups[1]!.materialIndex).toBe(1);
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
    expect(CANOPY_TOTAL).toBeLessThanOrEqual(CANOPY_BUDGET_CAP);
  }, 120000);
});

describe('档间不变量（同 rng 流同骨架——档位只改发射；lod-spec §2.3 义务面）', () => {
  it('四档同源：stats.culms 标量组（体量/径/倾角/枝下高比/盘数/弯垂/ageT）+ internodes 逐位全等 + axis 同骨架（x/z 逐位同、y = 同骨架 − 档位贴地常量——档间顶点集微差 ⇒ 常量差 <5mm；贴地语义一致由 minY 恒 0 承载）+ totalHeight 恒等（发射阶段零 rng——8 槽 × 四档）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const high = buildTier(slot, 'high');
      for (const tier of ['mid', 'low', 'canopy'] as const) {
        const r = buildTier(slot, tier);
        expect(r.stats.totalHeight, `slot-${slot} ${tier} 主秆涌现高应与 High 同源`).toBe(high.stats.totalHeight);
        expect(r.stats.cardCandidates).toBe(high.stats.cardCandidates);
        expect(r.stats.culms, `slot-${slot} ${tier} 秆数应同`).toHaveLength(high.stats.culms.length);
        for (let i = 0; i < high.stats.culms.length; i++) {
          const a = high.stats.culms[i]!;
          const b = r.stats.culms[i]!;
          for (const key of ['index', 'baseX', 'baseZ', 'height', 'diameter', 'leanDeg', 'branchStartRatio', 'whorlCount', 'tipDroop', 'ageT'] as const) {
            expect(b[key], `slot-${slot} ${tier} 秆 ${i} 字段 ${key} 应逐位同源`).toBe(a[key]);
          }
          expect(b.internodes, `slot-${slot} ${tier} 秆 ${i} 节间序列应逐位同源（A5 曲线不读档位）`).toEqual(a.internodes);
          expect(b.axis).toHaveLength(a.axis.length);
          const dy = b.axis[0]!.y - a.axis[0]!.y;
          expect(Math.abs(dy), `slot-${slot} ${tier} 贴地常量差应 <5mm（管帧/径向差 ⇒ minY 微差）`).toBeLessThan(5e-3);
          for (let k = 0; k < a.axis.length; k++) {
            expect(b.axis[k]!.x, `slot-${slot} ${tier} 秆 ${i} 轴 x 应逐位同（水平零平移）`).toBe(a.axis[k]!.x);
            expect(b.axis[k]!.z).toBe(a.axis[k]!.z);
            expect(Math.abs(b.axis[k]!.y - a.axis[k]!.y - dy), `slot-${slot} ${tier} 秆 ${i} 轴 y 差应恒为单一贴地常量`).toBeLessThan(1e-9);
          }
        }
      }
    }
  }, 240000);

  it('minY 四档恒 0（8 槽 × 四档横扫——丛单元贴地语义跨档一致）', () => {
    for (let slot = 0; slot < 8; slot++) {
      for (const tier of ALL_TIERS) {
        const r = buildTier(slot, tier);
        r.geometry.computeBoundingBox();
        expect(r.geometry.boundingBox!.min.y, `slot-${slot} ${tier} minY 应精确 0`).toBe(0);
      }
    }
  }, 240000);

  it('档间轮廓体量连续：y 比 mid/low/canopy ⊂ [0.99, 1.01]（thinStations 恒保末站 ⇒ 秆顶同高）；xz 比 mid ⊂ [0.93, 1.01] / low ⊂ [0.75, 1.00] / canopy ⊂ [1.05, 1.32]（壳卡 0.3m 余量外扩——远读剪影吞并语义）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const spanOf = (r: MosoGeometryResult): { y: number; xz: number } => {
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        return { y: b.max.y - b.min.y, xz: Math.max(b.max.x - b.min.x, b.max.z - b.min.z) };
      };
      const high = spanOf(buildTier(slot, 'high'));
      const bands: readonly (readonly [MosoTier, [number, number], [number, number]])[] = [
        ['mid', Y_RATIO_BAND, MID_XZ_RATIO_BAND],
        ['low', Y_RATIO_BAND, LOW_XZ_RATIO_BAND],
        ['canopy', Y_RATIO_BAND, CANOPY_XZ_RATIO_BAND],
      ];
      for (const [tier, yBand, xzBand] of bands) {
        const s = spanOf(buildTier(slot, tier));
        const yRatio = s.y / high.y;
        const xzRatio = s.xz / high.xz;
        expect(yRatio, `slot-${slot} ${tier} y 比 ${yRatio.toFixed(3)} 应 ⊂ [${yBand}]（秆顶档间同高）`).toBeGreaterThanOrEqual(yBand[0]);
        expect(yRatio).toBeLessThanOrEqual(yBand[1]);
        expect(xzRatio, `slot-${slot} ${tier} xz 比 ${xzRatio.toFixed(3)} 应 ⊂ [${xzBand}]（轮廓连续/壳余量吞并）`).toBeGreaterThanOrEqual(xzBand[0]);
        expect(xzRatio).toBeLessThanOrEqual(xzBand[1]);
      }
    }
  }, 240000);

  it('Low 梢团卡 ⊂ High 存活卡（顶层 8 位同位姿零重派生）+ Mid 卡 ⊂ High 卡（盘位 stride 2 子集——同站位卡全保留）', () => {
    const high = buildTier(0, 'high');
    const low = buildTier(0, 'low');
    const mid = buildTier(0, 'mid');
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

  it('Mid/Low/Canopy 确定性：同 seed 同档两次构建 position/aLeafRand/aBend 逐位相等 + stats 全等', () => {
    for (const tier of ALL_TIERS.filter((t) => t !== 'high')) {
      const a = buildTier(0, tier);
      const b = buildTier(0, tier);
      for (const name of ['position', 'aLeafRand', 'aBend'] as const) {
        expect(a.geometry.getAttribute(name).array, `${tier} 属性 ${name} 应逐位相等`).toEqual(b.geometry.getAttribute(name).array);
      }
      expect(a.stats).toEqual(b.stats);
    }
  }, 120000);
});
