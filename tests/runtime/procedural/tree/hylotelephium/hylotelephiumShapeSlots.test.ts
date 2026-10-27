/**
 * tests/runtime/procedural/tree/hylotelephium/hylotelephiumShapeSlots.test.ts ——
 * 八宝 8 槽形态向量路由与跨槽不变量测试（T015.6 Step 3a——分件组织对称
 * zephyranthes/hosta ShapeSlots 先例：**本件 = 槽维度断言**：结构计数跨槽恒等
 * + rng 恒等 48 组合横扫 + 双卡几何互异逐槽 + minY 贴地 + 涌现带实测锁；
 * config 参数面自检与 slot-0 拓扑账目归 Structure 分件，档间不变量归 Lod
 * 分件）。本地快照 = Step 3a 探针实测 2026-10-26；规范种子 morphSeedOf；
 * **族级断言走 herbFamilyHarness（T015.1h）**〔D49 #4：rng 48 组合恒等与
 * w/h 成员带由 harness 承载（期望值唯一源 = herb-engineering-baseline.json
 * hylotelephium 行——本 Step 实测回填）〕。**入口路由对账不入本件**（入口
 * 归入口测试件）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildHylotelephiumGeometry）：
 * - **结构计数跨槽恒等**（fanCount 0/fanLeafCount 0/scape 计数组逐槽逐位
 *   同值——hylotelephiumShapeProfile 模块头「结构计数类跨槽恒等」设计承诺
 *   的几何实测面）：fan 0（**fan 组空**）/ 茎生叶 48 / 花点 160 / 管面 200
 *   逐槽同值 + **rng 消费恒等 48 组合**（8 槽 × default/foliage × 三档逐
 *   组合 = 334——花序层关闭型双卡 + 档位只改发射 + 茎位/花点位/蕾-开门全
 *   零 rng ⇒ 跨槽跨卡跨档全恒等的最强形式）；
 * - **双卡几何互异逐槽**（default.卡面 208 ≠ foliage.48——总面 616 vs 296
 *   的结构性差分；position 逐槽互异）+ 双卡茎生叶卡数同值（48 恒全——茎
 *   叶丛持存结构）+ **foliage 管面恒 200 ≠ 0**（scapeClosesAtAlt 例外行
 *   逐槽）+ foliage 恒零花点/蕾人口；
 * - minY = 0 贴地（8 槽 × 双卡 High）；
 * - **涌现带实测锁（双卡合读，High 档）**：h ⊂ [0.31, 0.69] / w ⊂ [0.19,
 *   0.49]（成员体量语义绝对带行内锁——茎生体中端 0.30-0.70 域 × 茎顶即包
 *   络顶〔茎高 0.92-1.00×h + 序冠微凸〕；**探针回调记档**：纯 posHash 茎基
 *   散布 + 俯仰 18-52° 初档涌现 w/h 低沿 0.49 越族带下界 0.53 ⇒ 茎基 rank
 *   梯度保底 + 俯仰带下移 8-40° 双物理轴回调后全槽回带——clumpWidthRatio
 *   设计位不动）；w/h ⊂ 成员带 [0.60, 0.75]（assertWhBandAgainstBaseline
 *   ——**family-band 成员**：全槽 ⊂ 族带 [0.53, 1.235] 不越界——竖向主导
 *   主锚读向，无需例外记档）；
 * - **茎顶即包络顶跨槽谱位**：8 槽 bbox 高 / totalHeight ⊂ [0.98, 1.06]
 *   （茎高 0.92-1.00×h + 序冠微凸 + 卡半幅的涌现——族内最直接的体量锚读向
 *   ：茎高即整株高）；
 * - **蕾-开人口跨槽涨落带**：8 槽蕾人口比 ⊂ [0.20, 0.40]（posHash 门的
 *   逐槽统计涨落——budFraction 0.30 工程档的种子间散布带）；
 * - 槽间真实差异（疏密轴：slot-5 疏朗宽 > slot-6 密聚窄；体量轴：slot-1
 *   小体量端 h < slot-2 大体量端 h——非伪差异）。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildHylotelephiumGeometry } from '../../../../../src/runtime/procedural/tree/hylotelephium/hylotelephiumGeometry';
import type { HylotelephiumGeometryResult } from '../../../../../src/runtime/procedural/tree/hylotelephium/hylotelephiumGeometry';
import { HYLOTELEPHIUM_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/hylotelephium/hylotelephiumShapeProfile';
import type { HylotelephiumCardPresetId } from '../../../../../src/runtime/procedural/tree/hylotelephium/hylotelephiumShapeProfile';
import { assertRngLedgerAgainstBaseline, assertWhBandAgainstBaseline } from '../../../../support/procedural-tree/herbFamilyHarness';

const ASSET_ID = 'asset_herb_hylotelephium';
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** slot-0 rng 恒等快照（Structure 分件六组合锁——本件 48 组合横扫同值） */
const RNG_CALLS_LOCK = 334;
/** 结构计数跨槽恒等快照（hylotelephiumShapeProfile 模块头「结构计数类跨槽
 *  恒等」——几何实测面） */
const CAULINE_CARDS = 48;
const FLOWER_POINT_CARDS = 160;
const TUBE_TRIS_HIGH = 200;
/** 8 槽 High 双卡合读涌现带（Step 3a 探针实测 2026-10-26：h 0.3166-0.6857
 *  / w 0.1916-0.4886——成员体量语义绝对带行内锁〔茎生体中端 0.30-0.70 域 ×
 *  茎顶即包络顶——茎高 0.92-1.00×h + 序冠微凸 + 卡半幅；config 域全槽 ⊆
 *  志书茎带 30-70cm 双源主锚〕；w/h 0.6052-0.7484 合读走 herbFamilyHarness
 *  whBand 成员带 [0.60, 0.75]〔family-band——全槽 ⊂ 族带 [0.53, 1.235]
 *  不越界：竖向主导主锚〕） */
const H_MIN = 0.31;
const H_MAX = 0.69;
const W_MIN = 0.19;
const W_MAX = 0.49;
/** 茎顶即包络顶带（bbox 高 / totalHeight——实测全槽 ⊂ [0.97, 1.06]：茎高
 *  0.92-1.00×h〔slot-3 叶盛下压端 0.9796 低沿〕× 游走 + 序冠微凸 domeLift
 *  ≈ 5-8mm + 卡半幅的涌现） */
const BBOX_OVER_TOTAL_BAND: [number, number] = [0.97, 1.06];
/** 蕾-开人口跨槽涨落带（posHash 门 0.30 工程档的种子间统计散布） */
const BUD_RATIO_BAND: [number, number] = [0.2, 0.4];

const built: HylotelephiumGeometryResult[] = [];

function buildTracked(
  slot: number,
  preset: HylotelephiumCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): HylotelephiumGeometryResult {
  const result = buildHylotelephiumGeometry(
    mulberry32(morphSeedOf(ASSET_ID, slot)),
    HYLOTELEPHIUM_SHAPE_PROFILES[Math.min(slot, HYLOTELEPHIUM_SHAPE_PROFILES.length - 1)]!,
    level,
    preset,
  );
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

describe('结构计数跨槽恒等 + rng 消费恒等 48 组合（hylotelephiumShapeProfile 模块头设计承诺的几何实测面——计数类跨槽恒等 ⇒ 面数与 rng 消费次数逐槽逐位同值）', () => {
  it('8 槽 High default：fan 0（fan 组空）/ 茎生叶 48 / 花点 160 / 管面 200 逐槽同值（结构计数类跨槽恒等——伪差异禁止；槽差异全部落连续形态参数）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(slot);
      expect(r.stats.fanLeafCards, `slot-${slot} fan 叶卡应 = 0（fan 组空跨槽恒等——零值谱位茎生体首例）`).toBe(0);
      expect(r.stats.caulineLeafCards, `slot-${slot} 茎生叶卡应 = 48（对生 6 对 × 4 茎跨槽恒等）`).toBe(CAULINE_CARDS);
      expect(r.stats.flowerCards, `slot-${slot} 花点卡应 = 160（密簇多花端着序公式跨槽恒等）`).toBe(FLOWER_POINT_CARDS);
      expect(r.stats.tubeTriangles, `slot-${slot} 管面应 = 200（radial/segs 槽间恒等）`).toBe(TUBE_TRIS_HIGH);
      expect(r.geometry.groups[1]!.count / 3, `slot-${slot} 卡组三角应 = 208×2`).toBe((CAULINE_CARDS + FLOWER_POINT_CARDS) * 2);
    }
  }, 60000);

  it(`rng 消费恒等 48 组合横扫（8 槽 × default/foliage × 三档——每组合真流闭包计数 = ${RNG_CALLS_LOCK}；**最强形式**：跨槽〔计数类恒等〕× 跨卡〔花序层关闭型——候选零 rng 本位〕× 跨档〔发射省略不省略消费〕全恒等）——恒等与数值锁走 assertRngLedgerAgainstBaseline（herbFamilyHarness）`, () => {
    const rngCalls: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const level of LEVELS) {
        for (const preset of ['default', 'foliage'] as const) {
          const stream = mulberry32(morphSeedOf(ASSET_ID, slot));
          let calls = 0;
          buildHylotelephiumGeometry(
            () => {
              calls++;
              return stream();
            },
            HYLOTELEPHIUM_SHAPE_PROFILES[Math.min(slot, HYLOTELEPHIUM_SHAPE_PROFILES.length - 1)]!,
            level,
            preset,
          ).geometry.dispose();
          rngCalls[`${slot}/${level}/${preset}`] = calls;
        }
      }
    }
    assertRngLedgerAgainstBaseline('hylotelephium', rngCalls);
  }, 300000);
});

describe('双卡几何互异逐槽 + minY 贴地（D19.2 presetSplitsGeometry 行为面——总面互异型 + 管面恒等例外行）', () => {
  it('8 槽 × 双卡 High：default/foliage position 互异 + 双卡茎生叶卡同值 48 恒全（茎叶丛持存结构）+ **foliage 管面恒 200 ≠ 0**（scapeClosesAtAlt 例外行逐槽——管即骨架）+ foliage 恒零花点/蕾人口 + minY = 0', () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = buildTracked(slot, 'default');
      const f = buildTracked(slot, 'foliage');
      expect(d.geometry.getAttribute('position').array, `slot-${slot} 双卡 geometry 应互异（卡内容分源——default 卡面 208 ≠ foliage 48）`).not.toEqual(
        f.geometry.getAttribute('position').array,
      );
      expect(f.stats.caulineLeafCards, `slot-${slot} foliage 茎生叶卡应 = default 同值 48（茎场不读 preset——花序层关闭 ≠ 茎叶关闭）`).toBe(d.stats.caulineLeafCards);
      expect(f.stats.flowerCards, `slot-${slot} foliage 恒零花点（花器官层 alt=0 自锁）`).toBe(0);
      expect(f.stats.budPointCards, `slot-${slot} foliage 恒零蕾人口`).toBe(0);
      expect(f.stats.tubeTriangles, `slot-${slot} foliage 管面应恒 200 ≠ 0（scapeClosesAtAlt 例外行——茎管 = 骨架保留）`).toBe(TUBE_TRIS_HIGH);
      for (const r of [d, f]) {
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `slot-${slot} minY 应为 0（贴地平移语义）`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 120000);
});

describe(`涌现带实测锁（8 槽 High 双卡合读——Step 3a 探针 2026-10-26：h [${H_MIN}, ${H_MAX}] / w [${W_MIN}, ${W_MAX}]；w/h 0.605-0.748 全槽 ⊂ 族带 [0.53, 1.235]——family-band 成员带 [0.60, 0.75]）`, () => {
  it(`8 槽 × 双卡 h ⊂ [${H_MIN}, ${H_MAX}] / w ⊂ [${W_MIN}, ${W_MAX}]（成员体量语义绝对带行内锁——茎生体中端：config 域全槽 ⊆ 志书茎带 [0.30, 0.70]m × 茎顶即包络顶涌现〔茎高 0.92-1.00×h + 序冠微凸〕；**探针回调记档**：w 低沿经茎基 rank 梯度 + 俯仰带下移双物理轴回调后全槽回带——设计位 clumpWidthRatio 不动〕）；w/h 走 assertWhBandAgainstBaseline（成员带 [0.60, 0.75] family-band——竖向主导主锚读向不越族带）；slot-0 锚 default 涌现 ⊂ [0.36, 0.39]（实测 0.3715）`, () => {
    const whByCombo: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(slot, preset);
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        expect(h, `slot-${slot} ${preset} 涌现高应 ⊂ 实测带 [${H_MIN}, ${H_MAX}]（茎顶即包络顶——茎高主导整株包络）`).toBeGreaterThanOrEqual(H_MIN);
        expect(h).toBeLessThanOrEqual(H_MAX);
        expect(w, `slot-${slot} ${preset} 涌现宽应 ⊂ 实测带 [${W_MIN}, ${W_MAX}]（茎基散布 + 茎生叶外展 + 序径共构——竖向主导等径-偏窄读向）`).toBeGreaterThanOrEqual(W_MIN);
        expect(w).toBeLessThanOrEqual(W_MAX);
        whByCombo[`${slot}/${preset}`] = w / h;
      }
    }
    assertWhBandAgainstBaseline('hylotelephium', whByCombo);
    const anchor = buildTracked(0);
    anchor.geometry.computeBoundingBox();
    const h0 = anchor.geometry.boundingBox!.max.y - anchor.geometry.boundingBox!.min.y;
    expect(h0, `slot-0 default 涌现高应 ⊂ [0.36, 0.39]（实测 0.3715——全典型带 [0.30, 0.70] 域内种子涌现的锚点株）`).toBeGreaterThanOrEqual(0.36);
    expect(h0).toBeLessThanOrEqual(0.39);
  }, 120000);

  it(`茎顶即包络顶跨槽谱位（8 槽恒真）：bbox 高 / totalHeight ⊂ [${BBOX_OVER_TOTAL_BAND[0]}, ${BBOX_OVER_TOTAL_BAND[1]}]（茎高 0.92-1.00×h + 序冠微凸 + 卡半幅的涌现——族内最直接体量锚读向：茎高即整株高）+ 蕾-开人口跨槽涨落 ⊂ [${BUD_RATIO_BAND[0]}, ${BUD_RATIO_BAND[1]}]（posHash 门 0.30 工程档的种子间统计散布带）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(slot);
      r.geometry.computeBoundingBox();
      const h = r.geometry.boundingBox!.max.y - r.geometry.boundingBox!.min.y;
      const ratio = h / r.stats.totalHeight;
      expect(ratio, `slot-${slot} bbox/株高 ${ratio.toFixed(3)} 应 ⊂ [${BBOX_OVER_TOTAL_BAND[0]}, ${BBOX_OVER_TOTAL_BAND[1]}]（茎顶即包络顶 + 序冠微凸）`).toBeGreaterThanOrEqual(BBOX_OVER_TOTAL_BAND[0]);
      expect(ratio).toBeLessThanOrEqual(BBOX_OVER_TOTAL_BAND[1]);
      const budRatio = r.stats.budPointCards / FLOWER_POINT_CARDS;
      expect(budRatio, `slot-${slot} 蕾人口比 ${budRatio.toFixed(3)} 应 ⊂ [${BUD_RATIO_BAND[0]}, ${BUD_RATIO_BAND[1]}]（budFraction 0.30 工程档的种子间散布）`).toBeGreaterThanOrEqual(BUD_RATIO_BAND[0]);
      expect(budRatio).toBeLessThanOrEqual(BUD_RATIO_BAND[1]);
    }
  }, 60000);

  it('槽间真实差异（非伪差异）：疏密轴 slot-5 疏朗 default 宽 > slot-6 密聚宽（fanBaseRadius 0.26 vs 0.15——茎基散布主导）；体量轴 slot-1 小体量端 h < slot-2 大体量端 h（双轴槽分离真实消费）', () => {
    const wOf = (r: HylotelephiumGeometryResult): number => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
    };
    const hOf = (r: HylotelephiumGeometryResult): number => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return b.max.y - b.min.y;
    };
    expect(wOf(buildTracked(5)), 'slot-5 疏朗端（茎基散布 0.26 + 冠幅比 0.88）default 宽应 > slot-6 密聚端（0.15 + 0.62）').toBeGreaterThan(
      wOf(buildTracked(6)),
    );
    expect(hOf(buildTracked(1)), 'slot-1 小体量端（域 [0.30, 0.40]）default 高应 < slot-2 大体量端（域 [0.56, 0.70]）').toBeLessThan(
      hOf(buildTracked(2)),
    );
  }, 60000);
});
