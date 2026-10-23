/**
 * tests/runtime/procedural/tree/hemerocallis/hemerocallisShapeSlots.test.ts ——
 * 萱草 8 槽形态向量路由与跨槽不变量测试（T015.2 Step 3a——分件组织对称 iris
 * ShapeSlots 先例：**本件 = 槽维度断言**：结构计数跨槽恒等 + rng 恒等 48 组合
 * 横扫 + 双卡几何互异逐槽 + minY 贴地 + 涌现带实测锁；config 参数面自检与
 * slot-0 拓扑账目归 Structure 分件，档间不变量归 Lod 分件）。本地快照 =
 * Step 3a 探针实测 2026-10-23；规范种子 morphSeedOf；**族级断言走
 * herbFamilyHarness（T015.1h）**〔D49 #4——rng 48 组合恒等与 w/h 记档带由
 * harness 承载（期望值唯一源 = herb-engineering-baseline.json hemerocallis
 * 行——本 Step 实测回填）〕。**入口路由对账不入本件**（材质模块 3b 并行
 * 交付——入口 build 对账归 3c 入口测试）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildHemerocallisGeometry）：
 * - **结构计数跨槽恒等**（fanCount/fanLeafCount/scape 计数组逐槽逐位同值
 *   ——hemerocallisShapeProfile 模块头「结构计数类跨槽恒等」设计承诺的几何
 *   实测面）：fan 63 / 苞片 30 / 花 42（开 6 跨槽恒等——人口门 posHash 与
 *   槽无关）/ 茎生叶 0 / 管面 1200 逐槽同值 + **rng 消费恒等 48 组合**
 *   （8 槽 × default/foliage × 三档逐组合 = 818——葶系统全链路由关闭型 +
 *   档位只改发射 + 开/蕾门零 rng ⇒ 跨槽跨卡跨档全恒等的最强形式）；
 * - **双卡几何互异逐槽**（default.卡面 135 ≠ foliage.63——总面 1470 vs 126
 *   的结构性差分；position 逐槽互异）+ 双卡 fan 叶卡数同值（63 恒全——生长
 *   季叶丛持存结构）；
 * - minY = 0 贴地（8 槽 × 双卡 High）；
 * - **涌现带实测锁（双卡合读，High 档）**：h ⊂ [0.44, 1.37] / w ⊂ [0.46,
 *   0.87]（成员体量语义绝对带行内锁——高出型大丛第二人口）；w/h ⊂ 记档带
 *   [0.55, 1.50]（assertWhBandAgainstBaseline——**记档带成员**：default 侧
 *   高出型 0.566-0.754 ⊂ 重锁族带〔下界 0.53〕；foliage 侧纯叶丛宽>高相
 *   0.814-1.478 越族带上界——Spec 丛径 0.6-0.75/丛高 0.4-0.7 的结构性读向
 *   例外记档，kind=recorded-band）；
 * - **高出型跨槽谱位**：8 槽每葶葶高 > 丛高 × 1.6（葶恒为最高构件——跨槽
 *   恒真语义）+ 丛高折减 ⊂ [0.35, 0.55]（强下弯带）；
 * - 槽间真实差异（疏密轴：slot-5 疏朗宽 > slot-6 密聚窄；体量轴：slot-1
 *   小体量端 h < slot-2 大体量端——非伪差异）。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildHemerocallisGeometry } from '../../../../../src/runtime/procedural/tree/hemerocallis/hemerocallisGeometry';
import type { HemerocallisGeometryResult } from '../../../../../src/runtime/procedural/tree/hemerocallis/hemerocallisGeometry';
import { HEMEROCALLIS_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/hemerocallis/hemerocallisShapeProfile';
import type { HemerocallisCardPresetId } from '../../../../../src/runtime/procedural/tree/hemerocallis/hemerocallisShapeProfile';
import { assertRngLedgerAgainstBaseline, assertWhBandAgainstBaseline } from '../../../../support/procedural-tree/herbFamilyHarness';

const ASSET_ID = 'asset_herb_hemerocallis';
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** slot-0 rng 恒等快照（Structure 分件六组合锁——本件 48 组合横扫同值） */
const RNG_CALLS_LOCK = 818;
/** 结构计数跨槽恒等快照（hemerocallisShapeProfile 模块头「结构计数类跨槽恒等」
 *  ——几何实测面） */
const FAN_LEAF_CARDS = 63;
const BRACT_CARDS = 30;
const FLOWER_CARDS = 42;
const BLOOM_OPEN_CARDS = 6;
const TUBE_TRIS_HIGH = 1200;
/** 8 槽 High 双卡合读涌现带（Step 3a 探针实测 2026-10-23：default h
 *  1.0014–1.3691 / foliage h 0.4435–0.5697 合读 [0.44, 1.37]；w 0.4638–
 *  0.8653——成员体量语义绝对带行内锁；w/h default 0.566–0.754 + foliage
 *  0.814–1.478 合读走 herbFamilyHarness whBand 记档带 [0.55, 1.50]
 *  〔recorded-band——foliage 纯叶丛宽>高相例外记档〕） */
const H_MIN = 0.44;
const H_MAX = 1.37;
const W_MIN = 0.46;
const W_MAX = 0.87;
/** 高出型跨槽谱位带（葶高/丛高——探针实测 [1.88, 2.50] ⊂ 照片 well above
 *  1.5-3× 读向带）与强下弯丛高折减带（探针 [0.391, 0.511]） */
const SCAPE_OVER_CLUMP_MIN = 1.6;
const SCAPE_OVER_CLUMP_MAX = 2.8;
const CLUMP_TOP_RATIO_BAND: [number, number] = [0.35, 0.55];

const built: HemerocallisGeometryResult[] = [];

function buildTracked(
  slot: number,
  preset: HemerocallisCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): HemerocallisGeometryResult {
  const result = buildHemerocallisGeometry(
    mulberry32(morphSeedOf(ASSET_ID, slot)),
    HEMEROCALLIS_SHAPE_PROFILES[Math.min(slot, HEMEROCALLIS_SHAPE_PROFILES.length - 1)]!,
    level,
    preset,
  );
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

describe('结构计数跨槽恒等 + rng 消费恒等 48 组合（hemerocallisShapeProfile 模块头设计承诺的几何实测面——计数类跨槽恒等 ⇒ 面数与 rng 消费次数逐槽逐位同值）', () => {
  it('8 槽 High default：fan 63 / 苞片 30 / 花 42 / 开 6（人口门 posHash 与槽无关）/ 茎生叶 0（裸葶）/ 管面 1200 逐槽同值（结构计数类跨槽恒等——伪差异禁止；槽差异全部落连续形态参数）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(slot);
      expect(r.stats.fanLeafCards, `slot-${slot} fan 叶卡应 = 63`).toBe(FAN_LEAF_CARDS);
      expect(r.stats.caulineLeafCards, `slot-${slot} 茎生叶卡应 = 0（裸葶跨槽恒等）`).toBe(0);
      expect(r.stats.bractCards, `slot-${slot} 苞片卡应 = 30`).toBe(BRACT_CARDS);
      expect(r.stats.flowerCards, `slot-${slot} 花卡应 = 42`).toBe(FLOWER_CARDS);
      expect(r.stats.bloomOpenCards, `slot-${slot} 开相人口应 = 6（bloomOpenCount 结构计数类跨槽恒等——hash 门与槽无关）`).toBe(BLOOM_OPEN_CARDS);
      expect(r.stats.tubeTriangles, `slot-${slot} 管面应 = 1200（radial/segs 槽间恒等）`).toBe(TUBE_TRIS_HIGH);
      expect(r.geometry.groups[1]!.count / 3, `slot-${slot} 卡组三角应 = 135×2`).toBe((FAN_LEAF_CARDS + BRACT_CARDS + FLOWER_CARDS) * 2);
    }
  }, 60000);

  it(`rng 消费恒等 48 组合横扫（8 槽 × default/foliage × 三档——每组合真流闭包计数 = ${RNG_CALLS_LOCK}；**最强形式**：跨槽〔计数类恒等〕× 跨卡〔葶系统全链路由关闭型——候选足额消费〕× 跨档〔发射省略不省略消费〕全恒等）——恒等与数值锁走 assertRngLedgerAgainstBaseline（herbFamilyHarness）`, () => {
    const rngCalls: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const level of LEVELS) {
        for (const preset of ['default', 'foliage'] as const) {
          const stream = mulberry32(morphSeedOf(ASSET_ID, slot));
          let calls = 0;
          buildHemerocallisGeometry(
            () => {
              calls++;
              return stream();
            },
            HEMEROCALLIS_SHAPE_PROFILES[Math.min(slot, HEMEROCALLIS_SHAPE_PROFILES.length - 1)]!,
            level,
            preset,
          ).geometry.dispose();
          rngCalls[`${slot}/${level}/${preset}`] = calls;
        }
      }
    }
    assertRngLedgerAgainstBaseline('hemerocallis', rngCalls);
  }, 300000);
});

describe('双卡几何互异逐槽 + minY 贴地（D19.2 presetSplitsGeometry 行为面——总面互异型）', () => {
  it('8 槽 × 双卡 High：default/foliage position 互异 + 双卡 fan 叶卡同值 63 恒全（生长季叶丛持存结构）+ foliage 恒零花卡零管面零开相 + minY = 0', () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = buildTracked(slot, 'default');
      const f = buildTracked(slot, 'foliage');
      expect(d.geometry.getAttribute('position').array, `slot-${slot} 双卡 geometry 应互异（卡内容分源——default 卡面 135 ≠ foliage 63）`).not.toEqual(
        f.geometry.getAttribute('position').array,
      );
      expect(f.stats.fanLeafCards, `slot-${slot} foliage fan 叶卡应 = default 同值 63（fan 场不读 preset）`).toBe(d.stats.fanLeafCards);
      expect(f.stats.flowerCards, `slot-${slot} foliage 恒零花卡`).toBe(0);
      expect(f.stats.bloomOpenCards, `slot-${slot} foliage 恒零开相卡`).toBe(0);
      expect(f.stats.tubeTriangles, `slot-${slot} foliage 恒零管面（葶系统全链路由关闭）`).toBe(0);
      for (const r of [d, f]) {
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `slot-${slot} minY 应为 0（贴地平移语义）`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 120000);
});

describe(`涌现带实测锁（8 槽 High 双卡合读——Step 3a 探针 2026-10-23：h [${H_MIN}, ${H_MAX}] / w [${W_MIN}, ${W_MAX}]；w/h default 0.566-0.754 高出型 ⊂ 重锁族带 + foliage 0.814-1.478 纯叶丛宽>高相——记档带成员 [0.55, 1.50] recorded-band）`, () => {
  it(`8 槽 × 双卡 h ⊂ [${H_MIN}, ${H_MAX}] / w ⊂ [${W_MIN}, ${W_MAX}]（成员体量语义绝对带行内锁——高出型大丛第二人口 vs iris 等径 0.3-0.45m）；w/h 走 assertWhBandAgainstBaseline（记档带 [0.55, 1.50]——default 高出型主锚 + foliage 例外记档）；slot-0 锚 default 涌现 1.153 ⊂ [1.10, 1.20]（园艺带中位段锚点株）`, () => {
    const whByCombo: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(slot, preset);
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        expect(h, `slot-${slot} ${preset} 涌现高应 ⊂ 实测带 [${H_MIN}, ${H_MAX}]（default 葶阵主导高 / foliage 丛高折减叶丛高）`).toBeGreaterThanOrEqual(H_MIN);
        expect(h).toBeLessThanOrEqual(H_MAX);
        expect(w, `slot-${slot} ${preset} 涌现宽应 ⊂ 实测带 [${W_MIN}, ${W_MAX}]`).toBeGreaterThanOrEqual(W_MIN);
        expect(w).toBeLessThanOrEqual(W_MAX);
        whByCombo[`${slot}/${preset}`] = w / h;
      }
    }
    assertWhBandAgainstBaseline('hemerocallis', whByCombo);
    const anchor = buildTracked(0);
    anchor.geometry.computeBoundingBox();
    const h0 = anchor.geometry.boundingBox!.max.y - anchor.geometry.boundingBox!.min.y;
    expect(h0, `slot-0 default 涌现高应 ⊂ [1.10, 1.20]（实测 1.1526——葶顶 0.90-0.98×株高 + 分枝顶 + 花位上移的整株包络）`).toBeGreaterThanOrEqual(1.1);
    expect(h0).toBeLessThanOrEqual(1.2);
  }, 120000);

  it(`高出型跨槽谱位（8 槽恒真）：每葶葶高 > 丛高 × ${SCAPE_OVER_CLUMP_MIN}（葶恒为最高构件——FNA taller than foliage 谱位跨槽承重）+ fan 叶丛高折减 ⊂ [${CLUMP_TOP_RATIO_BAND[0]}, ${CLUMP_TOP_RATIO_BAND[1]}]（强下弯拱垂——arch 曲线族升级的涌现面）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(slot, 'foliage'); // foliage bbox = 纯叶丛——丛高最净读向
      const pos = r.geometry.getAttribute('position');
      const card = r.geometry.groups[1]!;
      let leafMaxY = -Infinity;
      for (let base = card.start; base < card.start + card.count; base += 6) {
        for (let k = 0; k < 6; k++) leafMaxY = Math.max(leafMaxY, pos.array[(base + k) * 3 + 1]!);
      }
      const clumpRatio = leafMaxY / r.stats.totalHeight;
      expect(clumpRatio, `slot-${slot} 丛高折减比 ${clumpRatio.toFixed(3)} 应 ⊂ [${CLUMP_TOP_RATIO_BAND[0]}, ${CLUMP_TOP_RATIO_BAND[1]}]（强下弯拱垂——Spec 丛高带比率位）`).toBeGreaterThanOrEqual(CLUMP_TOP_RATIO_BAND[0]);
      expect(clumpRatio).toBeLessThanOrEqual(CLUMP_TOP_RATIO_BAND[1]);
      for (const scape of r.stats.scapes) {
        expect(scape.height / leafMaxY, `slot-${slot} 葶高/丛高 ${scape.height.toFixed(2)}/${leafMaxY.toFixed(2)} 应 ⊂ [${SCAPE_OVER_CLUMP_MIN}, ${SCAPE_OVER_CLUMP_MAX}]（高出型——葶恒为最高构件）`).toBeGreaterThan(SCAPE_OVER_CLUMP_MIN);
        expect(scape.height / leafMaxY).toBeLessThanOrEqual(SCAPE_OVER_CLUMP_MAX);
      }
    }
  }, 120000);

  it('槽间真实差异（非伪差异）：疏密轴 slot-5 疏朗 default 宽 > slot-6 密聚宽；体量轴 slot-1 小体量端 h < slot-2 大体量端 h（双轴槽分离真实消费）', () => {
    const wOf = (r: HemerocallisGeometryResult): number => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
    };
    const hOf = (r: HemerocallisGeometryResult): number => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return b.max.y - b.min.y;
    };
    expect(wOf(buildTracked(5)), 'slot-5 疏朗端（90-120° 宽扇 + 基盘 0.28）default 宽应 > slot-6 密聚端（58-78° 窄扇 + 基盘 0.20）').toBeGreaterThan(
      wOf(buildTracked(6)),
    );
    expect(hOf(buildTracked(1)), 'slot-1 小体量端（域 [0.90, 1.00]）default 高应 < slot-2 大体量端（域 [1.25, 1.45]）').toBeLessThan(
      hOf(buildTracked(2)),
    );
  }, 60000);
});
