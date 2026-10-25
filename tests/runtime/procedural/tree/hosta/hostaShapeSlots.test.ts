/**
 * tests/runtime/procedural/tree/hosta/hostaShapeSlots.test.ts —— 玉簪
 * 8 槽形态向量路由与跨槽不变量测试（T015.4 Step 3a——分件组织对称
 * iris/hemerocallis/ophiopogon ShapeSlots 先例：**本件 = 槽维度断言**：
 * 结构计数跨槽恒等 + rng 恒等 48 组合横扫 + 双卡几何互异逐槽 + minY 贴地 +
 * 涌现带实测锁；config 参数面自检与 slot-0 拓扑账目归 Structure 分件，档间
 * 不变量归 Lod 分件）。本地快照 = Step 3a 探针实测 2026-10-25；规范种子
 * morphSeedOf；**族级断言走 herbFamilyHarness（T015.1h）**〔D49 #4：rng
 * 48 组合恒等与 w/h 成员带由 harness 承载（期望值唯一源 =
 * herb-engineering-baseline.json hosta 行——本 Step 实测回填）〕。
 * **入口路由对账不入本件**（入口归入口测试件）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildHostaGeometry）：
 * - **结构计数跨槽恒等**（fanCount/fanLeafCount/scape 计数组逐槽逐位同值
 *   ——hostaShapeProfile 模块头「结构计数类跨槽恒等」设计承诺的几何
 *   实测面）：fan 16 / 茎生叶 10 / 外苞 40 / 花 40 / 管面 250 逐槽同值 +
 *   **rng 消费恒等 48 组合**（8 槽 × default/foliage × 三档逐组合
 *   = 449——葶系统全链路由关闭型 + 档位只改发射 + 花位/外苞位/开蕾门/
 *   柄叶配比全零 rng ⇒ 跨槽跨卡跨档全恒等的最强形式）；
 * - **双卡几何互异逐槽**（default.卡面 106 ≠ foliage.16——总面 462 vs 32
 *   的结构性差分；position 逐槽互异）+ 双卡 fan 叶卡数同值（16 恒全——
 *   生长季叶丛持存结构）；
 * - minY = 0 贴地（8 槽 × 双卡 High）；
 * - **涌现带实测锁（双卡合读，High 档）**：h ⊂ [0.30, 0.78] / w ⊂ [0.40,
 *   0.88]（成员体量语义绝对带行内锁——**族内体量轴第四点：落 iris
 *   0.30-0.45 与 hem 0.90-1.80 之间**〔default = 葶顶包络 ∥ foliage =
 *   纯叶丛拱垂顶的双口径〕）；w/h ⊂ 成员带 [0.80, 2.00]
 *   （assertWhBandAgainstBaseline——**recorded-band 成员**：default
 *   0.819-1.154 ⊂ 族带 [0.53, 1.235] 全槽不越界 + foliage 1.115-1.983
 *   纯叶丛宽>高相越族带上界——Step 1 裁定 5 预授权记档〔hem foliage
 *   先例同型第二例〕）；
 * - **高出型跨槽谱位**：8 槽每槽 max 葶高 > 叶丛顶（葶恒为最高构件——
 *   跨槽恒真语义）+ 丛顶/株高 ⊂ [0.54, 0.77]（中强拱全长折减带——绝对
 *   丛高 ⊂ Spec 30-60cm）；
 * - 槽间真实差异（疏密轴：slot-5 疏朗宽 > slot-6 密聚宽；体量轴：slot-1
 *   小体量端 h < slot-2 大体量端 h——非伪差异）。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildHostaGeometry } from '../../../../../src/runtime/procedural/tree/hosta/hostaGeometry';
import type { HostaGeometryResult } from '../../../../../src/runtime/procedural/tree/hosta/hostaGeometry';
import { HOSTA_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/hosta/hostaShapeProfile';
import type { HostaCardPresetId } from '../../../../../src/runtime/procedural/tree/hosta/hostaShapeProfile';
import { assertRngLedgerAgainstBaseline, assertWhBandAgainstBaseline } from '../../../../support/procedural-tree/herbFamilyHarness';

const ASSET_ID = 'asset_herb_hosta';
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** slot-0 rng 恒等快照（Structure 分件六组合锁——本件 48 组合横扫同值） */
const RNG_CALLS_LOCK = 449;
/** 结构计数跨槽恒等快照（hostaShapeProfile 模块头「结构计数类跨槽恒等」
 *  ——几何实测面） */
const FAN_LEAF_CARDS = 16;
const CAULINE_CARDS = 10;
const BRACT_CARDS = 40;
const FLOWER_CARDS = 40;
const TUBE_TRIS_HIGH = 250;
/** 8 槽 High 双卡合读涌现带（Step 3a 探针实测 2026-10-25：h 0.3087-0.7762
 *  / w 0.4110-0.8705——成员体量语义绝对带行内锁〔族内体量轴第四点：落
 *  iris 与 hem 之间——default 葶顶包络 0.50-0.78 ∥ foliage 纯叶丛
 *  0.31-0.48 双口径〕；w/h 0.8188-1.9826 合读走 herbFamilyHarness whBand
 *  成员带 [0.80, 2.00]〔recorded-band——foliage 纯叶丛宽>高相越族带上界
 *  预授权记档〕） */
const H_MIN = 0.3;
const H_MAX = 0.78;
const W_MIN = 0.4;
const W_MAX = 0.88;
/** 高出型跨槽谱位带（max葶/丛顶——探针实测 [1.301, 1.755]）与拱垂丛顶带
 *  （探针 [0.5525, 0.7518]——绝对丛高 0.33-0.45 ⊂ Spec 叶丛带 30-60cm） */
const SCAPE_OVER_CLUMP_MIN = 1.25;
const CLUMP_TOP_RATIO_BAND: [number, number] = [0.54, 0.77];

const built: HostaGeometryResult[] = [];

function buildTracked(
  slot: number,
  preset: HostaCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): HostaGeometryResult {
  const result = buildHostaGeometry(
    mulberry32(morphSeedOf(ASSET_ID, slot)),
    HOSTA_SHAPE_PROFILES[Math.min(slot, HOSTA_SHAPE_PROFILES.length - 1)]!,
    level,
    preset,
  );
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

describe('结构计数跨槽恒等 + rng 消费恒等 48 组合（hostaShapeProfile 模块头设计承诺的几何实测面——计数类跨槽恒等 ⇒ 面数与 rng 消费次数逐槽逐位同值）', () => {
  it('8 槽 High default：fan 16 / 茎生叶 10 / 外苞 40 / 花 40 / 管面 250 逐槽同值（结构计数类跨槽恒等——伪差异禁止；槽差异全部落连续形态参数）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(slot);
      expect(r.stats.fanLeafCards, `slot-${slot} fan 叶卡应 = 16`).toBe(FAN_LEAF_CARDS);
      expect(r.stats.caulineLeafCards, `slot-${slot} 茎生叶卡应 = 10（茎生叶回归跨槽恒等）`).toBe(CAULINE_CARDS);
      expect(r.stats.bractCards, `slot-${slot} 外苞卡应 = 40（花位 1:1 跨槽恒等）`).toBe(BRACT_CARDS);
      expect(r.stats.flowerCards, `slot-${slot} 花卡应 = 40（夜开人口门与槽无关——20 开 + 20 蕾恒分账）`).toBe(FLOWER_CARDS);
      expect(r.stats.bloomOpenCards, `slot-${slot} 开相应 = 20（bloomOpenCount 跨槽恒等人口）`).toBe(20);
      expect(r.stats.tubeTriangles, `slot-${slot} 管面应 = 250（radial/segs 槽间恒等）`).toBe(TUBE_TRIS_HIGH);
      expect(r.geometry.groups[1]!.count / 3, `slot-${slot} 卡组三角应 = 106×2`).toBe((FAN_LEAF_CARDS + CAULINE_CARDS + BRACT_CARDS + FLOWER_CARDS) * 2);
    }
  }, 60000);

  it(`rng 消费恒等 48 组合横扫（8 槽 × default/foliage × 三档——每组合真流闭包计数 = ${RNG_CALLS_LOCK}；**最强形式**：跨槽〔计数类恒等〕× 跨卡〔葶系统全链路由关闭型——候选足额消费〕× 跨档〔发射省略不省略消费〕全恒等）——恒等与数值锁走 assertRngLedgerAgainstBaseline（herbFamilyHarness）`, () => {
    const rngCalls: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const level of LEVELS) {
        for (const preset of ['default', 'foliage'] as const) {
          const stream = mulberry32(morphSeedOf(ASSET_ID, slot));
          let calls = 0;
          buildHostaGeometry(
            () => {
              calls++;
              return stream();
            },
            HOSTA_SHAPE_PROFILES[Math.min(slot, HOSTA_SHAPE_PROFILES.length - 1)]!,
            level,
            preset,
          ).geometry.dispose();
          rngCalls[`${slot}/${level}/${preset}`] = calls;
        }
      }
    }
    assertRngLedgerAgainstBaseline('hosta', rngCalls);
  }, 300000);
});

describe('双卡几何互异逐槽 + minY 贴地（D19.2 presetSplitsGeometry 行为面——总面互异型）', () => {
  it('8 槽 × 双卡 High：default/foliage position 互异 + 双卡 fan 叶卡同值 16 恒全（生长季叶丛持存结构）+ foliage 恒零花卡零管面 + minY = 0', () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = buildTracked(slot, 'default');
      const f = buildTracked(slot, 'foliage');
      expect(d.geometry.getAttribute('position').array, `slot-${slot} 双卡 geometry 应互异（卡内容分源——default 卡面 106 ≠ foliage 16）`).not.toEqual(
        f.geometry.getAttribute('position').array,
      );
      expect(f.stats.fanLeafCards, `slot-${slot} foliage fan 叶卡应 = default 同值 16（fan 场不读 preset）`).toBe(d.stats.fanLeafCards);
      expect(f.stats.flowerCards, `slot-${slot} foliage 恒零花卡`).toBe(0);
      expect(f.stats.tubeTriangles, `slot-${slot} foliage 恒零管面（葶系统全链路由关闭）`).toBe(0);
      for (const r of [d, f]) {
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `slot-${slot} minY 应为 0（贴地平移语义）`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 120000);
});

describe(`涌现带实测锁（8 槽 High 双卡合读——Step 3a 探针 2026-10-25：h [${H_MIN}, ${H_MAX}] / w [${W_MIN}, ${W_MAX}]；w/h 0.819-1.983——recorded-band 成员带 [0.80, 2.00]（default ⊂ 族带 + foliage 越上界预授权）`, () => {
  it(`8 槽 × 双卡 h ⊂ [${H_MIN}, ${H_MAX}] / w ⊂ [${W_MIN}, ${W_MAX}]（成员体量语义绝对带行内锁——**族内体量轴第四点**：config 域全槽 ⊆ 全典型带 [0.40, 0.80]m 含葶；default = 葶顶包络 0.50-0.78〔高出型〕∥ foliage = 纯叶丛 0.31-0.48 双口径涌现）；w/h 走 assertWhBandAgainstBaseline（成员带 [0.80, 2.00] recorded-band——default 0.819-1.154 ⊂ 族带 [0.53, 1.235] 全槽不越界 + foliage 1.115-1.983 宽叶丛相越上界预授权记档）`, () => {
    const whByCombo: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(slot, preset);
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        expect(h, `slot-${slot} ${preset} 涌现高应 ⊂ 实测带 [${H_MIN}, ${H_MAX}]（default 葶顶包络 ∥ foliage 纯叶丛双口径）`).toBeGreaterThanOrEqual(H_MIN);
        expect(h).toBeLessThanOrEqual(H_MAX);
        expect(w, `slot-${slot} ${preset} 涌现宽应 ⊂ 实测带 [${W_MIN}, ${W_MAX}]（宽叶丛相——中丛幅 0.45-0.75 工程带 + 卡宽外沿）`).toBeGreaterThanOrEqual(W_MIN);
        expect(w).toBeLessThanOrEqual(W_MAX);
        whByCombo[`${slot}/${preset}`] = w / h;
      }
    }
    assertWhBandAgainstBaseline('hosta', whByCombo);
    const anchor = buildTracked(0);
    anchor.geometry.computeBoundingBox();
    const h0 = anchor.geometry.boundingBox!.max.y - anchor.geometry.boundingBox!.min.y;
    expect(h0, `slot-0 default 涌现高应 ⊂ [0.50, 0.68]（高出型锚点株——葶顶包络 ≈ 0.85-1.00×h〔h 域 0.50-0.68 涌现〕）`).toBeGreaterThanOrEqual(0.5);
    expect(h0).toBeLessThanOrEqual(0.68);
  }, 120000);

  it(`高出型跨槽谱位（8 槽恒真）：每槽 max 葶高 > 叶丛顶（葶恒为最高构件——「葶顶 = 整株包络顶」结构性断言）+ max葶/丛顶 ≥ ${SCAPE_OVER_CLUMP_MIN}（探针 [1.301, 1.755]——成熟端 ⊂ 高出带 1.5-2.5 主带，slot-1 幼丛端 1.30 域端读向记档）+ fan 叶丛顶/株高 ⊂ [${CLUMP_TOP_RATIO_BAND[0]}, ${CLUMP_TOP_RATIO_BAND[1]}]（中强拱全长折减——绝对丛高 0.33-0.45 ⊂ Spec 叶丛带 30-60cm）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(slot, 'foliage'); // foliage bbox = 纯叶丛——丛高最净读向
      const pos = r.geometry.getAttribute('position');
      const card = r.geometry.groups[1]!;
      let leafMaxY = -Infinity;
      for (let base = card.start; base < card.start + card.count; base += 6) {
        for (let k = 0; k < 6; k++) leafMaxY = Math.max(leafMaxY, pos.array[(base + k) * 3 + 1]!);
      }
      const clumpRatio = leafMaxY / r.stats.totalHeight;
      expect(clumpRatio, `slot-${slot} 丛顶/株高 ${clumpRatio.toFixed(3)} 应 ⊂ [${CLUMP_TOP_RATIO_BAND[0]}, ${CLUMP_TOP_RATIO_BAND[1]}]（中强拱全长折减——大叶折更多）`).toBeGreaterThanOrEqual(CLUMP_TOP_RATIO_BAND[0]);
      expect(clumpRatio).toBeLessThanOrEqual(CLUMP_TOP_RATIO_BAND[1]);
      const maxScape = Math.max(...r.stats.scapes.map((s) => s.height));
      expect(maxScape / leafMaxY, `slot-${slot} max葶/丛顶 ${maxScape.toFixed(3)}/${leafMaxY.toFixed(3)} 应 ≥ ${SCAPE_OVER_CLUMP_MIN}（高出型——葶恒为最高构件，葶顶 = 整株包络顶）`).toBeGreaterThanOrEqual(SCAPE_OVER_CLUMP_MIN);
    }
  }, 120000);

  it('槽间真实差异（非伪差异）：疏密轴 slot-5 疏朗 default 宽 > slot-6 密聚宽；体量轴 slot-1 小体量端 h < slot-2 大体量端 h（双轴槽分离真实消费）', () => {
    const wOf = (r: HostaGeometryResult): number => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
    };
    const hOf = (r: HostaGeometryResult): number => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return b.max.y - b.min.y;
    };
    expect(wOf(buildTracked(5)), 'slot-5 疏朗端（96-124° 最宽放射扇 + 基盘 0.38）default 宽应 > slot-6 密聚端（66-90° 窄扇 + 基盘 0.27）').toBeGreaterThan(
      wOf(buildTracked(6)),
    );
    expect(hOf(buildTracked(1)), 'slot-1 小体量端（域 [0.40, 0.52]）default 高应 < slot-2 大体量端（域 [0.64, 0.80]）').toBeLessThan(
      hOf(buildTracked(2)),
    );
  }, 60000);
});
