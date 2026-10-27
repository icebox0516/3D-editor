/**
 * tests/runtime/procedural/tree/miscanthus/miscanthusShapeSlots.test.ts ——
 * 芒草 8 槽形态向量路由与跨槽不变量测试（T015.7 Step 3a——分件组织对称
 * hylotelephium/zephyranthes ShapeSlots 先例：**本件 = 槽维度断言**：结构
 * 计数跨槽恒等 + rng 恒等 48 组合横扫 + 双卡几何互异逐槽 + minY 贴地 +
 * 涌现带实测锁；config 参数面自检与 slot-0 拓扑账目归 Structure 分件，档间
 * 不变量归 Lod 分件）。本地快照 = Step 3a 探针实测 2026-10-27；规范种子
 * morphSeedOf；**族级断言走 herbFamilyHarness（T015.1h）**〔D49 #4：rng
 * 48 组合恒等与 w/h 成员带由 harness 承载（期望值唯一源 =
 * herb-engineering-baseline.json miscanthus 行——本 Step 实测回填）〕。
 * **入口路由对账不入本件**（入口归入口测试件）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildMiscanthusGeometry）：
 * - **结构计数跨槽恒等**（fanCount 8/fanLeafCount 12/scape 计数组逐槽逐位
 *   同值——miscanthusShapeProfile 模块头「结构计数类跨槽恒等」设计承诺的
 *   几何实测面）：fan 96 / 穗面卡 6 / 管面 300 逐槽同值 + **rng 消费恒等
 *   48 组合**（8 槽 × default/foliage × 三档逐组合 = 584——葶系统全链路由
 *   关闭型 + 档位只改发射 + 秆位/穗面卡位/仰角/微倾/穗双色门全零 rng ⇒
 *   跨槽跨卡跨档全恒等的最强形式）；
 * - **双卡几何互异逐槽**（default.卡面 102 ≠ foliage.96——总面 504 vs 192
 *   的结构性差分；position 逐槽互异）+ 双卡 fan 叶卡数同值（96 恒全——
 *   fan 密丛即株型本体）+ **foliage 管面恒 0**（scapeClosesAtAlt true
 *   标准型逐槽）+ foliage 恒零穗面卡/穗双色人口；
 * - minY = 0 贴地（8 槽 × 双卡 High）；
 * - **涌现带实测锁（双卡双分置，High 档——双层株型的账目面）**：default
 *   h ⊂ [1.38, 1.94] / w ⊂ [1.07, 1.58]（秆穗层整株——族内最大端新高）
 *   ∥ foliage h ⊂ [0.44, 0.71] / w ⊂ [0.85, 1.33]（纯叶丛层——双层株型
 *   的叶层侧）；**foliage h / totalHeight ⊂ [0.26, 0.47]**（叶丛层/整株
 *   比例——弓垂拱折减的涌现〔profile 几何自洽节预估带 0.35-0.55×h 的
 *   下段-中段贴齐〕）；w/h ⊂ 成员记档带 [0.65, 2.30]（assertWhBand
 *   AgainstBaseline——**recorded-band**：default 0.669-0.826 等径偏宽 ⊂
 *   族带 + foliage 1.519-2.281 纯叶丛宽>高相越族带上界的例外记档〔hem/
 *   hosta 同型第三例·弓垂喷泉叶丛更强端〕）；
 * - **双层高差跨槽谱位**：min 秆顶 − max 叶尖 ≥ 0.4m 承重地板全槽恒真
 *   （Structure 分件 slot 维带的跨槽复述——S2 双问承重）；
 * - **穗双色人口跨槽涨落带**：8 槽人口比 ⊂ [0.15, 0.70]（posHash 门 0.35
 *   工程档的种子间散布带——6 序小人口的量化涨落）；
 * - 槽间真实差异（疏密轴：slot-5 疏朗宽 > slot-6 密聚窄；体量轴：slot-1
 *   小体量端 h < slot-2 大体量端 h——非伪差异）。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildMiscanthusGeometry } from '../../../../../src/runtime/procedural/tree/miscanthus/miscanthusGeometry';
import type { MiscanthusGeometryResult } from '../../../../../src/runtime/procedural/tree/miscanthus/miscanthusGeometry';
import { MISCANTHUS_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/miscanthus/miscanthusShapeProfile';
import type { MiscanthusCardPresetId } from '../../../../../src/runtime/procedural/tree/miscanthus/miscanthusShapeProfile';
import { assertRngLedgerAgainstBaseline, assertWhBandAgainstBaseline } from '../../../../support/procedural-tree/herbFamilyHarness';

const ASSET_ID = 'asset_herb_miscanthus';
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** slot-0 rng 恒等快照（Structure 分件六组合锁——本件 48 组合横扫同值） */
const RNG_CALLS_LOCK = 584;
/** 结构计数跨槽恒等快照（miscanthusShapeProfile 模块头「结构计数类跨槽
 *  恒等」——几何实测面） */
const FAN_LEAF_CARDS = 96;
const PLUME_CARDS = 6;
const TUBE_TRIS_HIGH = 300;
/** 8 槽 High 涌现带——**双卡双分置**（Step 3a 探针实测 2026-10-27：default
 *  h 1.389-1.938 / w 1.071-1.574 秆穗层整株 ∥ foliage h 0.443-0.708 / w
 *  0.856-1.328 纯叶丛层——双层株型的双分置账目面；w/h 0.669-2.281 合读走
 *  herbFamilyHarness whBand 成员记档带 [0.65, 2.30]〔recorded-band——
 *  foliage 纯叶丛宽>高相越族带上界例外记档〕） */
const H_MIN_DEFAULT = 1.38;
const H_MAX_DEFAULT = 1.94;
const W_MIN_DEFAULT = 1.07;
const W_MAX_DEFAULT = 1.58;
const H_MIN_FOLIAGE = 0.44;
const H_MAX_FOLIAGE = 0.71;
const W_MIN_FOLIAGE = 0.85;
const W_MAX_FOLIAGE = 1.33;
/** 叶丛层/整株比例带（foliage bbox h / totalHeight——弓垂拱折减涌现：实测
 *  0.273-0.456 ⊂ profile 几何自洽节预估带 0.35-0.55×h 的下段-中段〔slot-2
 *  窄叶端低沿〕；S2 叶层 0.7-1.0m 双问带的下段-中段贴齐） */
const FOLIAGE_OVER_TOTAL_BAND: [number, number] = [0.26, 0.47];
/** 双层高差承重地板（S2 双问「直立秆高出叶面 0.5m+」——硬地板 0.4 富余；
 *  slot 维实测带 [0.58, 1.15] 锁在 Structure 分件） */
const LAYER_GAP_FLOOR = 0.4;
/** 穗双色人口跨槽涨落带（posHash 门 0.35 工程档的种子间统计散布——6 序
 *  小人口的量化涨落 1/6-4/6） */
const NEW_SPIKE_RATIO_BAND: [number, number] = [0.15, 0.7];

const built: MiscanthusGeometryResult[] = [];

function buildTracked(
  slot: number,
  preset: MiscanthusCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): MiscanthusGeometryResult {
  const result = buildMiscanthusGeometry(
    mulberry32(morphSeedOf(ASSET_ID, slot)),
    MISCANTHUS_SHAPE_PROFILES[Math.min(slot, MISCANTHUS_SHAPE_PROFILES.length - 1)]!,
    level,
    preset,
  );
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

describe('结构计数跨槽恒等 + rng 消费恒等 48 组合（miscanthusShapeProfile 模块头设计承诺的几何实测面——计数类跨槽恒等 ⇒ 面数与 rng 消费次数逐槽逐位同值）', () => {
  it('8 槽 High default：fan 96 / 穗面卡 6 / 管面 300 逐槽同值（结构计数类跨槽恒等——伪差异禁止；槽差异全部落连续形态参数）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(slot);
      expect(r.stats.fanLeafCards, `slot-${slot} fan 叶卡应 = 96（fanCount 8 × fanLeafCount 12 跨槽恒等——族内纯结构卡最密端新高）`).toBe(FAN_LEAF_CARDS);
      expect(r.stats.plumeCards, `slot-${slot} 穗面卡应 = 6（秆 6 × 序 1 顶生着序公式跨槽恒等）`).toBe(PLUME_CARDS);
      expect(r.stats.tubeTriangles, `slot-${slot} 管面应 = 300（radial/segs 槽间恒等）`).toBe(TUBE_TRIS_HIGH);
      expect(r.geometry.groups[1]!.count / 3, `slot-${slot} 卡组三角应 = 102×2`).toBe((FAN_LEAF_CARDS + PLUME_CARDS) * 2);
    }
  }, 60000);

  it(`rng 消费恒等 48 组合横扫（8 槽 × default/foliage × 三档——每组合真流闭包计数 = ${RNG_CALLS_LOCK}；**最强形式**：跨槽〔计数类恒等〕× 跨卡〔葶系统全链路由关闭型——候选足额消费〕× 跨档〔发射省略不省略消费〕全恒等）——恒等与数值锁走 assertRngLedgerAgainstBaseline（herbFamilyHarness）`, () => {
    const rngCalls: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const level of LEVELS) {
        for (const preset of ['default', 'foliage'] as const) {
          const stream = mulberry32(morphSeedOf(ASSET_ID, slot));
          let calls = 0;
          buildMiscanthusGeometry(
            () => {
              calls++;
              return stream();
            },
            MISCANTHUS_SHAPE_PROFILES[Math.min(slot, MISCANTHUS_SHAPE_PROFILES.length - 1)]!,
            level,
            preset,
          ).geometry.dispose();
          rngCalls[`${slot}/${level}/${preset}`] = calls;
        }
      }
    }
    assertRngLedgerAgainstBaseline('miscanthus', rngCalls);
  }, 300000);
});

describe('双卡几何互异逐槽 + minY 贴地（D19.2 presetSplitsGeometry 行为面——总面互异型 + 标准型管随葶系统关）', () => {
  it('8 槽 × 双卡 High：default/foliage position 互异 + 双卡 fan 叶卡同值 96 恒全（fan 密丛即株型本体——fan 场不读 preset）+ **foliage 管面恒 0**（scapeClosesAtAlt true 标准型逐槽——hyl 例外行后回标准）+ foliage 恒零穗面卡/穗双色人口 + minY = 0', () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = buildTracked(slot, 'default');
      const f = buildTracked(slot, 'foliage');
      expect(d.geometry.getAttribute('position').array, `slot-${slot} 双卡 geometry 应互异（卡内容分源——default 卡面 102 ≠ foliage 96）`).not.toEqual(
        f.geometry.getAttribute('position').array,
      );
      expect(f.stats.fanLeafCards, `slot-${slot} foliage fan 叶卡应 = default 同值 96（fan 密丛即株型本体——叶丛层恒全）`).toBe(d.stats.fanLeafCards);
      expect(f.stats.plumeCards, `slot-${slot} foliage 恒零穗面卡（穗器官层 alt=0 自锁）`).toBe(0);
      expect(f.stats.newSpikeCards, `slot-${slot} foliage 恒零穗双色人口`).toBe(0);
      expect(f.stats.tubeTriangles, `slot-${slot} foliage 管面应恒 0（scapeClosesAtAlt true 标准型——生殖秆 = 花器承体可关）`).toBe(0);
      for (const r of [d, f]) {
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `slot-${slot} minY 应为 0（贴地平移语义）`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 120000);
});

describe(`涌现带实测锁（8 槽 High **双卡双分置**——Step 3a 探针 2026-10-27：default h [${H_MIN_DEFAULT}, ${H_MAX_DEFAULT}] / w [${W_MIN_DEFAULT}, ${W_MAX_DEFAULT}] 秆穗层整株 ∥ foliage h [${H_MIN_FOLIAGE}, ${H_MAX_FOLIAGE}] / w [${W_MIN_FOLIAGE}, ${W_MAX_FOLIAGE}] 纯叶丛层；w/h 0.669-2.281 合读走 assertWhBandAgainstBaseline 成员记档带 [0.65, 2.30] recorded-band）`, () => {
  it(`8 槽 default h ⊂ [${H_MIN_DEFAULT}, ${H_MAX_DEFAULT}] / w ⊂ [${W_MIN_DEFAULT}, ${W_MAX_DEFAULT}]（**族内最大端新高**——工程收敛带 [1.20, 1.80] × 秆顶即包络顶〔0.92-1.00×h + 穗面卡垂直分量〕涌现）∥ foliage h ⊂ [${H_MIN_FOLIAGE}, ${H_MAX_FOLIAGE}] / w ⊂ [${W_MIN_FOLIAGE}, ${W_MAX_FOLIAGE}]（纯叶丛层——弓垂拱折减涌现）；w/h 走 assertWhBandAgainstBaseline（recorded-band：default 等径偏宽 ⊂ 族带 [0.53, 1.235] + foliage 宽>高相越上界例外记档〔hem/hosta 同型第三例〕）`, () => {
    const whByCombo: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(slot, preset);
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        if (preset === 'default') {
          expect(h, `slot-${slot} default 涌现高应 ⊂ [${H_MIN_DEFAULT}, ${H_MAX_DEFAULT}]（秆穗层整株——族内最大端新高的体量轴）`).toBeGreaterThanOrEqual(H_MIN_DEFAULT);
          expect(h).toBeLessThanOrEqual(H_MAX_DEFAULT);
          expect(w, `slot-${slot} default 涌现宽应 ⊂ [${W_MIN_DEFAULT}, ${W_MAX_DEFAULT}]（等径偏宽丛——fan 基盘散布 + 开展外伸 + 弓垂拱外向共构）`).toBeGreaterThanOrEqual(W_MIN_DEFAULT);
          expect(w).toBeLessThanOrEqual(W_MAX_DEFAULT);
        } else {
          expect(h, `slot-${slot} foliage 涌现高应 ⊂ [${H_MIN_FOLIAGE}, ${H_MAX_FOLIAGE}]（纯叶丛层——双层株型的叶层侧：弓垂拱折减 × 叶长谱）`).toBeGreaterThanOrEqual(H_MIN_FOLIAGE);
          expect(h).toBeLessThanOrEqual(H_MAX_FOLIAGE);
          expect(w, `slot-${slot} foliage 涌现宽应 ⊂ [${W_MIN_FOLIAGE}, ${W_MAX_FOLIAGE}]（纯叶丛剪影——喷泉外向臂主导）`).toBeGreaterThanOrEqual(W_MIN_FOLIAGE);
          expect(w).toBeLessThanOrEqual(W_MAX_FOLIAGE);
          const ratio = h / r.stats.totalHeight;
          expect(ratio, `slot-${slot} 叶丛层/整株 ${ratio.toFixed(3)} 应 ⊂ [${FOLIAGE_OVER_TOTAL_BAND[0]}, ${FOLIAGE_OVER_TOTAL_BAND[1]}]（弓垂拱折减涌现——S2 叶层 0.7-1.0m 带的下段-中段贴齐）`).toBeGreaterThanOrEqual(FOLIAGE_OVER_TOTAL_BAND[0]);
          expect(ratio).toBeLessThanOrEqual(FOLIAGE_OVER_TOTAL_BAND[1]);
        }
        whByCombo[`${slot}/${preset}`] = w / h;
      }
    }
    assertWhBandAgainstBaseline('miscanthus', whByCombo);
  }, 120000);

  it(`**双层高差跨槽谱位**（S2 双问承重的槽维恒真）：8 槽 default min 秆顶 − max fan 叶尖 Y ≥ ${LAYER_GAP_FLOOR}（硬地板——秆穗层与叶丛层的层间几何真值）+ **穗双色人口跨槽涨落** ⊂ [${NEW_SPIKE_RATIO_BAND[0]}, ${NEW_SPIKE_RATIO_BAND[1]}]（posHash 门 0.35 工程档的种子间散布——6 序小人口的量化涨落）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(slot);
      const pos = r.geometry.getAttribute('position');
      const uv = r.geometry.getAttribute('uv');
      const grp1 = r.geometry.groups[1]!;
      let maxLeafY = -Infinity;
      for (let base = grp1.start; base < grp1.start + grp1.count; base += 6) {
        if (uv.array[base * 2 + 1]! >= 3.0) continue; // 只取 fan 叶域
        for (let k = 0; k < 6; k++) maxLeafY = Math.max(maxLeafY, pos.array[(base + k) * 3 + 1]!);
      }
      const minCulmTop = Math.min(...r.stats.scapes.map((s) => s.height));
      expect(
        minCulmTop - maxLeafY,
        `slot-${slot} 双层高差应 ≥ ${LAYER_GAP_FLOOR}（S2「直立秆高出叶面 0.5m+」承重地板——全槽恒真）`,
      ).toBeGreaterThanOrEqual(LAYER_GAP_FLOOR);
      const spikeRatio = r.stats.newSpikeCards / PLUME_CARDS;
      expect(spikeRatio, `slot-${slot} 穗双色人口比 ${spikeRatio.toFixed(2)} 应 ⊂ [${NEW_SPIKE_RATIO_BAND[0]}, ${NEW_SPIKE_RATIO_BAND[1]}]（newSpikeFraction 0.35 的种子间散布带）`).toBeGreaterThanOrEqual(NEW_SPIKE_RATIO_BAND[0]);
      expect(spikeRatio).toBeLessThanOrEqual(NEW_SPIKE_RATIO_BAND[1]);
    }
  }, 60000);

  it('槽间真实差异（非伪差异）：疏密轴 slot-5 疏朗 default 宽 > slot-6 密聚宽（fanSpread 84-114 vs 54-78 + fanBaseRadius 0.21 vs 0.13）；体量轴 slot-1 小体量端 h < slot-2 大体量端 h（双轴槽分离真实消费）', () => {
    const wOf = (r: MiscanthusGeometryResult): number => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
    };
    const hOf = (r: MiscanthusGeometryResult): number => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return b.max.y - b.min.y;
    };
    expect(wOf(buildTracked(5)), 'slot-5 疏朗端（展开 84-114° + 基盘 0.21）default 宽应 > slot-6 密聚端（54-78° + 0.13）').toBeGreaterThan(
      wOf(buildTracked(6)),
    );
    expect(hOf(buildTracked(1)), 'slot-1 小体量端（域 [1.20, 1.42]）default 高应 < slot-2 大体量端（域 [1.52, 1.80]）').toBeLessThan(
      hOf(buildTracked(2)),
    );
  }, 60000);
});
