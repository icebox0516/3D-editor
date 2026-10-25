/**
 * tests/runtime/procedural/tree/zephyranthes/zephyranthesShapeSlots.test.ts ——
 * 葱兰 8 槽形态向量路由与跨槽不变量测试（T015.5 Step 3a——分件组织对称
 * ophiopogon/hosta ShapeSlots 先例：**本件 = 槽维度断言**：结构计数跨槽恒等
 * + rng 恒等 48 组合横扫 + 双卡几何互异逐槽 + minY 贴地 + 涌现带实测锁；
 * config 参数面自检与 slot-0 拓扑账目归 Structure 分件，档间不变量归 Lod
 * 分件）。本地快照 = Step 3a 探针实测 2026-10-26；规范种子 morphSeedOf；
 * **族级断言走 herbFamilyHarness（T015.1h）**〔D49 #4：rng 48 组合恒等与
 * w/h 成员带由 harness 承载（期望值唯一源 = herb-engineering-baseline.json
 * zephyranthes 行——本 Step 实测回填）〕。**入口路由对账不入本件**（入口
 * 归入口测试件）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildZephyranthesGeometry）：
 * - **结构计数跨槽恒等**（fanCount/fanLeafCount/scape 计数组逐槽逐位同值
 *   ——zephyranthesShapeProfile 模块头「结构计数类跨槽恒等」设计承诺的几何
 *   实测面）：fan 25 / 总苞 6 / 花 6 / 茎生叶 0（裸葶）/ 管面 144 逐槽同值
 *   + **rng 消费恒等 48 组合**（8 槽 × default/foliage × 三档逐组合
 *   = 214——葶系统全链路由关闭型 + 档位只改发射 + 花位/总苞位零 rng ⇒
 *   跨槽跨卡跨档全恒等的最强形式）；
 * - **双卡几何互异逐槽**（default.卡面 37 ≠ foliage.25——总面 218 vs 50
 *   的结构性差分；position 逐槽互异）+ 双卡 fan 叶卡数同值（25 恒全——
 *   半常绿暖地叶丛持存结构）；
 * - minY = 0 贴地（8 槽 × 双卡 High）；
 * - **涌现带实测锁（双卡合读，High 档）**：h ⊂ [0.166, 0.363] / w ⊂
 *   [0.121, 0.281]（成员体量语义绝对带行内锁——体量第二小端成员 0.15-0.30
 *   域 × 近直立微弯叶顶 1.09-1.28×株高涌现〔极端配对上探记档——同 iris/
 *   oph「域内现实」口径，锚点槽 0.224 ⊂ 园艺带 15-30cm 主窗〕）；w/h ⊂
 *   成员带 [0.59, 0.93]（assertWhBandAgainstBaseline——**family-band 成员**：
 *   全槽 ⊂ 族带 [0.53, 1.235] 不越界——等径主锚读向 + 疏密轴展开，无需
 *   例外记档）；
 * - **近等高-微高出跨槽谱位**：8 槽每葶葶高/叶丛最高顶点 ⊂ [0.62, 0.93]
 *   （葶顶及叶丛上段——白花层近叶缘微沉仍可读 + slot-4 葶盛端逼近带上沿）
 *   + 丛顶/株高 ⊂ [1.08, 1.28]（微弯近直立带）；
 * - 槽间真实差异（疏密轴：slot-5 疏朗宽 > slot-6 密聚窄；体量轴：slot-1
 *   小体量端 h < slot-2 大体量端 h——非伪差异）。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildZephyranthesGeometry } from '../../../../../src/runtime/procedural/tree/zephyranthes/zephyranthesGeometry';
import type { ZephyranthesGeometryResult } from '../../../../../src/runtime/procedural/tree/zephyranthes/zephyranthesGeometry';
import { ZEPHYRANTHES_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/zephyranthes/zephyranthesShapeProfile';
import type { ZephyranthesCardPresetId } from '../../../../../src/runtime/procedural/tree/zephyranthes/zephyranthesShapeProfile';
import { assertRngLedgerAgainstBaseline, assertWhBandAgainstBaseline } from '../../../../support/procedural-tree/herbFamilyHarness';

const ASSET_ID = 'asset_herb_zephyranthes';
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** slot-0 rng 恒等快照（Structure 分件六组合锁——本件 48 组合横扫同值） */
const RNG_CALLS_LOCK = 214;
/** 结构计数跨槽恒等快照（zephyranthesShapeProfile 模块头「结构计数类跨槽恒等」
 *  ——几何实测面） */
const FAN_LEAF_CARDS = 25;
const INVOLUCRUM_CARDS = 6;
const FLOWER_CARDS = 6;
const TUBE_TRIS_HIGH = 144;
/** 8 槽 High 双卡合读涌现带（Step 3a 探针实测 2026-10-26：h 0.1664-0.3629
 *  / w 0.1219-0.2803——成员体量语义绝对带行内锁〔体量第二小端 0.15-0.30m 域
 *  × 近直立微弯叶顶 1.09-1.28×株高涌现；极端配对上探 0.363 记档——同
 *  iris/oph「域内现实」口径（域端叶宽×aspect×体量三上端配对），锚点槽
 *  0.224 ⊂ 园艺带 15-30cm 主窗〕；w/h 0.5941-0.9242 合读走 herbFamilyHarness
 *  whBand 成员带 [0.59, 0.93]〔family-band——全槽 ⊂ 族带 [0.53, 1.235]
 *  不越界〕） */
const H_MIN = 0.166;
const H_MAX = 0.363;
const W_MIN = 0.121;
const W_MAX = 0.281;
/** 近等高-微高出跨槽谱位带（葶高/叶丛最高顶点——探针实测 [0.632, 0.918]）与
 *  微弯近直立丛顶带（探针 [1.086, 1.278]——叶顶与葶顶共构包络上沿） */
const SCAPE_VS_CLUMP_BAND: [number, number] = [0.62, 0.93];
const CLUMP_TOP_RATIO_BAND: [number, number] = [1.08, 1.28];

const built: ZephyranthesGeometryResult[] = [];

function buildTracked(
  slot: number,
  preset: ZephyranthesCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): ZephyranthesGeometryResult {
  const result = buildZephyranthesGeometry(
    mulberry32(morphSeedOf(ASSET_ID, slot)),
    ZEPHYRANTHES_SHAPE_PROFILES[Math.min(slot, ZEPHYRANTHES_SHAPE_PROFILES.length - 1)]!,
    level,
    preset,
  );
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

describe('结构计数跨槽恒等 + rng 消费恒等 48 组合（zephyranthesShapeProfile 模块头设计承诺的几何实测面——计数类跨槽恒等 ⇒ 面数与 rng 消费次数逐槽逐位同值）', () => {
  it('8 槽 High default：fan 25 / 总苞 6 / 花 6 / 茎生叶 0（裸葶）/ 管面 144 逐槽同值（结构计数类跨槽恒等——伪差异禁止；槽差异全部落连续形态参数）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(slot);
      expect(r.stats.fanLeafCards, `slot-${slot} fan 叶卡应 = 25`).toBe(FAN_LEAF_CARDS);
      expect(r.stats.caulineLeafCards, `slot-${slot} 茎生叶卡应 = 0（裸葶跨槽恒等）`).toBe(0);
      expect(r.stats.involucrumCards, `slot-${slot} 总苞卡应 = 6`).toBe(INVOLUCRUM_CARDS);
      expect(r.stats.flowerCards, `slot-${slot} 花卡应 = 6（全花位恒开——开幅态无人口门与槽无关）`).toBe(FLOWER_CARDS);
      expect(r.stats.tubeTriangles, `slot-${slot} 管面应 = 144（radial/segs 槽间恒等）`).toBe(TUBE_TRIS_HIGH);
      expect(r.geometry.groups[1]!.count / 3, `slot-${slot} 卡组三角应 = 37×2`).toBe((FAN_LEAF_CARDS + INVOLUCRUM_CARDS + FLOWER_CARDS) * 2);
    }
  }, 60000);

  it(`rng 消费恒等 48 组合横扫（8 槽 × default/foliage × 三档——每组合真流闭包计数 = ${RNG_CALLS_LOCK}；**最强形式**：跨槽〔计数类恒等〕× 跨卡〔葶系统全链路由关闭型——候选足额消费〕× 跨档〔发射省略不省略消费〕全恒等）——恒等与数值锁走 assertRngLedgerAgainstBaseline（herbFamilyHarness）`, () => {
    const rngCalls: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const level of LEVELS) {
        for (const preset of ['default', 'foliage'] as const) {
          const stream = mulberry32(morphSeedOf(ASSET_ID, slot));
          let calls = 0;
          buildZephyranthesGeometry(
            () => {
              calls++;
              return stream();
            },
            ZEPHYRANTHES_SHAPE_PROFILES[Math.min(slot, ZEPHYRANTHES_SHAPE_PROFILES.length - 1)]!,
            level,
            preset,
          ).geometry.dispose();
          rngCalls[`${slot}/${level}/${preset}`] = calls;
        }
      }
    }
    assertRngLedgerAgainstBaseline('zephyranthes', rngCalls);
  }, 300000);
});

describe('双卡几何互异逐槽 + minY 贴地（D19.2 presetSplitsGeometry 行为面——总面互异型）', () => {
  it('8 槽 × 双卡 High：default/foliage position 互异 + 双卡 fan 叶卡同值 25 恒全（半常绿暖地叶丛持存结构）+ foliage 恒零花卡零总苞零管面 + minY = 0', () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = buildTracked(slot, 'default');
      const f = buildTracked(slot, 'foliage');
      expect(d.geometry.getAttribute('position').array, `slot-${slot} 双卡 geometry 应互异（卡内容分源——default 卡面 37 ≠ foliage 25）`).not.toEqual(
        f.geometry.getAttribute('position').array,
      );
      expect(f.stats.fanLeafCards, `slot-${slot} foliage fan 叶卡应 = default 同值 25（fan 场不读 preset）`).toBe(d.stats.fanLeafCards);
      expect(f.stats.flowerCards, `slot-${slot} foliage 恒零花卡`).toBe(0);
      expect(f.stats.involucrumCards, `slot-${slot} foliage 恒零总苞卡`).toBe(0);
      expect(f.stats.tubeTriangles, `slot-${slot} foliage 恒零管面（葶系统全链路由关闭）`).toBe(0);
      for (const r of [d, f]) {
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `slot-${slot} minY 应为 0（贴地平移语义）`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 120000);
});

describe(`涌现带实测锁（8 槽 High 双卡合读——Step 3a 探针 2026-10-26：h [${H_MIN}, ${H_MAX}] / w [${W_MIN}, ${W_MAX}]；w/h 0.594-0.924 全槽 ⊂ 族带 [0.53, 1.235]——family-band 成员带 [0.59, 0.93]）`, () => {
  it(`8 槽 × 双卡 h ⊂ [${H_MIN}, ${H_MAX}] / w ⊂ [${W_MIN}, ${W_MAX}]（成员体量语义绝对带行内锁——体量第二小端成员：config 域全槽 ⊆ 园艺带 [0.15, 0.30]m × 近直立微弯叶顶 1.09-1.28×株高涌现〔极端配对上探记档——同 iris/oph 域内现实口径〕）；w/h 走 assertWhBandAgainstBaseline（成员带 [0.59, 0.93] family-band——等径主锚读向 + 疏密轴展开不越族带）；slot-0 锚 default 涌现 ≈ 0.224 ⊂ [0.22, 0.23]（域中值 0.225 的锚点株——路缘地被中龄密丛盛花个体）`, () => {
    const whByCombo: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(slot, preset);
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        expect(h, `slot-${slot} ${preset} 涌现高应 ⊂ 实测带 [${H_MIN}, ${H_MAX}]（细线叶丛主导包络——近等高带葶顶与拱折叶顶共构上沿）`).toBeGreaterThanOrEqual(H_MIN);
        expect(h).toBeLessThanOrEqual(H_MAX);
        expect(w, `slot-${slot} ${preset} 涌现宽应 ⊂ 实测带 [${W_MIN}, ${W_MAX}]`).toBeGreaterThanOrEqual(W_MIN);
        expect(w).toBeLessThanOrEqual(W_MAX);
        whByCombo[`${slot}/${preset}`] = w / h;
      }
    }
    assertWhBandAgainstBaseline('zephyranthes', whByCombo);
    const anchor = buildTracked(0);
    anchor.geometry.computeBoundingBox();
    const h0 = anchor.geometry.boundingBox!.max.y - anchor.geometry.boundingBox!.min.y;
    expect(h0, `slot-0 default 涌现高应 ⊂ [0.22, 0.23]（实测 0.2244——域中值 0.225 的锚点株：路缘地被中龄密丛盛花个体）`).toBeGreaterThanOrEqual(0.22);
    expect(h0).toBeLessThanOrEqual(0.23);
  }, 120000);

  it(`近等高-微高出跨槽谱位（8 槽恒真）：每葶葶高/叶丛最高顶点 ⊂ [${SCAPE_VS_CLUMP_BAND[0]}, ${SCAPE_VS_CLUMP_BAND[1]}]（探针 [0.632, 0.918]——葶顶及叶丛上段：白花层近叶缘微沉仍可读〔开幅 4-5cm 大花端〕+ slot-4 葶盛端逼近带上沿）+ fan 叶丛顶/株高 ⊂ [${CLUMP_TOP_RATIO_BAND[0]}, ${CLUMP_TOP_RATIO_BAND[1]}]（微弯近直立——叶顶与葶顶共构包络上沿；vs 萱草强下弯折减 [0.35, 0.55] 谱位不重叠）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(slot, 'foliage'); // foliage bbox = 纯叶丛——丛高最净读向
      const pos = r.geometry.getAttribute('position');
      const card = r.geometry.groups[1]!;
      let leafMaxY = -Infinity;
      for (let base = card.start; base < card.start + card.count; base += 6) {
        for (let k = 0; k < 6; k++) leafMaxY = Math.max(leafMaxY, pos.array[(base + k) * 3 + 1]!);
      }
      const clumpRatio = leafMaxY / r.stats.totalHeight;
      expect(clumpRatio, `slot-${slot} 丛顶/株高 ${clumpRatio.toFixed(3)} 应 ⊂ [${CLUMP_TOP_RATIO_BAND[0]}, ${CLUMP_TOP_RATIO_BAND[1]}]（微弯近直立——细线肉质叶 0.72-1.40×h 折减涌现）`).toBeGreaterThanOrEqual(CLUMP_TOP_RATIO_BAND[0]);
      expect(clumpRatio).toBeLessThanOrEqual(CLUMP_TOP_RATIO_BAND[1]);
      for (const scape of r.stats.scapes) {
        expect(scape.height / leafMaxY, `slot-${slot} 葶高/丛顶 ${scape.height.toFixed(3)}/${leafMaxY.toFixed(3)} 应 ⊂ [${SCAPE_VS_CLUMP_BAND[0]}, ${SCAPE_VS_CLUMP_BAND[1]}]（近等高-微高出带下沿——葶顶及叶丛上段）`).toBeGreaterThanOrEqual(SCAPE_VS_CLUMP_BAND[0]);
        expect(scape.height / leafMaxY).toBeLessThanOrEqual(SCAPE_VS_CLUMP_BAND[1]);
      }
    }
  }, 120000);

  it('槽间真实差异（非伪差异）：疏密轴 slot-5 疏朗 default 宽 > slot-6 密聚宽；体量轴 slot-1 小体量端 h < slot-2 大体量端 h（双轴槽分离真实消费）', () => {
    const wOf = (r: ZephyranthesGeometryResult): number => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
    };
    const hOf = (r: ZephyranthesGeometryResult): number => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return b.max.y - b.min.y;
    };
    expect(wOf(buildTracked(5)), 'slot-5 疏朗端（56-84° 宽扇 + 基盘 0.34）default 宽应 > slot-6 密聚端（32-50° 最窄扇 + 基盘 0.22）').toBeGreaterThan(
      wOf(buildTracked(6)),
    );
    expect(hOf(buildTracked(1)), 'slot-1 小体量端（域 [0.15, 0.20]）default 高应 < slot-2 大体量端（域 [0.23, 0.30]）').toBeLessThan(
      hOf(buildTracked(2)),
    );
  }, 60000);
});
