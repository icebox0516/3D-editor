/**
 * tests/runtime/procedural/tree/ophiopogon/ophiopogonShapeSlots.test.ts ——
 * 麦冬 8 槽形态向量路由与跨槽不变量测试（T015.3 Step 3a——分件组织对称
 * iris/hemerocallis ShapeSlots 先例：**本件 = 槽维度断言**：结构计数跨槽恒等
 * + rng 恒等 48 组合横扫 + 双卡几何互异逐槽 + minY 贴地 + 涌现带实测锁；
 * config 参数面自检与 slot-0 拓扑账目归 Structure 分件，档间不变量归 Lod
 * 分件）。本地快照 = Step 3a 探针实测 2026-10-24；规范种子 morphSeedOf；
 * **族级断言走 herbFamilyHarness（T015.1h）**〔D49 #4：rng 48 组合恒等与
 * w/h 成员带由 harness 承载（期望值唯一源 = herb-engineering-baseline.json
 * ophiopogon 行——本 Step 实测回填）〕。**入口路由对账不入本件**（入口
 * 归入口测试件）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildOphiopogonGeometry）：
 * - **结构计数跨槽恒等**（fanCount/fanLeafCount/scape 计数组逐槽逐位同值
 *   ——ophiopogonShapeProfile 模块头「结构计数类跨槽恒等」设计承诺的几何
 *   实测面）：fan 80 / 苞片 20 / 果 40 / 茎生叶 0（裸葶）/ 管面 120 逐槽
 *   同值 + **rng 消费恒等 48 组合**（8 槽 × default/foliage × 三档逐组合
 *   = 581——葶系统全链路由关闭型 + 档位只改发射 + 果位 posHash 零 rng ⇒
 *   跨槽跨卡跨档全恒等的最强形式）；
 * - **双卡几何互异逐槽**（default.卡面 140 ≠ foliage.80——总面 400 vs 160
 *   的结构性差分；position 逐槽互异）+ 双卡 fan 叶卡数同值（80 恒全——
 *   常绿叶丛持存结构）；
 * - minY = 0 贴地（8 槽 × 双卡 High）；
 * - **涌现带实测锁（双卡合读，High 档）**：h ⊂ [0.20, 0.32] / w ⊂ [0.12,
 *   0.34]（成员体量语义绝对带行内锁——族内最小端成员 0.15-0.30m 域 ×
 *   近直立微弯叶顶 ≈ 1.12-1.22×株高）；w/h ⊂ 成员带 [0.58, 1.19]
 *   （assertWhBandAgainstBaseline——**family-band 成员**：全槽 ⊂ 族带
 *   [0.53, 1.235] 不越界——等径回归主锚读向〔slot-0 锚 0.77 ⊂ iris 带域
 *   内侧〕+ 疏密轴展开，无需例外记档）；
 * - **低出型跨槽谱位**：8 槽每葶葶高 < 丛高（葶藏叶下——跨槽恒真语义）
 *   + 丛顶/株高 ⊂ [1.10, 1.23]（微弯近直立带）；
 * - 槽间真实差异（疏密轴：slot-5 疏朗宽 > slot-6 密聚窄；体量轴：slot-1
 *   小体量端 h < slot-2 大体量端 h——非伪差异）。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildOphiopogonGeometry } from '../../../../../src/runtime/procedural/tree/ophiopogon/ophiopogonGeometry';
import type { OphiopogonGeometryResult } from '../../../../../src/runtime/procedural/tree/ophiopogon/ophiopogonGeometry';
import { OPHIOPOGON_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/ophiopogon/ophiopogonShapeProfile';
import type { OphiopogonCardPresetId } from '../../../../../src/runtime/procedural/tree/ophiopogon/ophiopogonShapeProfile';
import { assertRngLedgerAgainstBaseline, assertWhBandAgainstBaseline } from '../../../../support/procedural-tree/herbFamilyHarness';

const ASSET_ID = 'asset_herb_ophiopogon';
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** slot-0 rng 恒等快照（Structure 分件六组合锁——本件 48 组合横扫同值） */
const RNG_CALLS_LOCK = 581;
/** 结构计数跨槽恒等快照（ophiopogonShapeProfile 模块头「结构计数类跨槽恒等」
 *  ——几何实测面） */
const FAN_LEAF_CARDS = 80;
const BRACT_CARDS = 20;
const FRUIT_CARDS = 40;
const TUBE_TRIS_HIGH = 120;
/** 8 槽 High 双卡合读涌现带（Step 3a 探针实测 2026-10-24：h 0.2027-0.3195
 *  / w 0.1187-0.3397——成员体量语义绝对带行内锁〔族内最小端 0.15-0.30m 域 ×
 *  近直立微弯叶顶 ≈ 1.12-1.22×株高〕；w/h 0.5853-1.1803 合读走
 *  herbFamilyHarness whBand 成员带 [0.58, 1.19]〔family-band——全槽 ⊂ 族带
 *  不越界〕） */
const H_MIN = 0.2;
const H_MAX = 0.32;
const W_MIN = 0.118;
const W_MAX = 0.34;
/** 低出型跨槽谱位带（葶高/丛高——探针实测 [0.251, 0.683]）与微弯近直立丛顶带
 *  （探针 [1.122, 1.221]——叶顶 ≈ 包络高） */
const SCAPE_UNDER_CLUMP_MAX = 0.7;
const CLUMP_TOP_RATIO_BAND: [number, number] = [1.1, 1.23];

const built: OphiopogonGeometryResult[] = [];

function buildTracked(
  slot: number,
  preset: OphiopogonCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): OphiopogonGeometryResult {
  const result = buildOphiopogonGeometry(
    mulberry32(morphSeedOf(ASSET_ID, slot)),
    OPHIOPOGON_SHAPE_PROFILES[Math.min(slot, OPHIOPOGON_SHAPE_PROFILES.length - 1)]!,
    level,
    preset,
  );
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

describe('结构计数跨槽恒等 + rng 消费恒等 48 组合（ophiopogonShapeProfile 模块头设计承诺的几何实测面——计数类跨槽恒等 ⇒ 面数与 rng 消费次数逐槽逐位同值）', () => {
  it('8 槽 High default：fan 80 / 苞片 20 / 果 40 / 茎生叶 0（裸葶）/ 管面 120 逐槽同值（结构计数类跨槽恒等——伪差异禁止；槽差异全部落连续形态参数）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(slot);
      expect(r.stats.fanLeafCards, `slot-${slot} fan 叶卡应 = 80`).toBe(FAN_LEAF_CARDS);
      expect(r.stats.caulineLeafCards, `slot-${slot} 茎生叶卡应 = 0（裸葶跨槽恒等）`).toBe(0);
      expect(r.stats.bractCards, `slot-${slot} 苞片卡应 = 20`).toBe(BRACT_CARDS);
      expect(r.stats.fruitCards, `slot-${slot} 果卡应 = 40（全果位恒挂——果序无人口门与槽无关）`).toBe(FRUIT_CARDS);
      expect(r.stats.tubeTriangles, `slot-${slot} 管面应 = 120（radial/segs 槽间恒等）`).toBe(TUBE_TRIS_HIGH);
      expect(r.geometry.groups[1]!.count / 3, `slot-${slot} 卡组三角应 = 140×2`).toBe((FAN_LEAF_CARDS + BRACT_CARDS + FRUIT_CARDS) * 2);
    }
  }, 60000);

  it(`rng 消费恒等 48 组合横扫（8 槽 × default/foliage × 三档——每组合真流闭包计数 = ${RNG_CALLS_LOCK}；**最强形式**：跨槽〔计数类恒等〕× 跨卡〔葶系统全链路由关闭型——候选足额消费〕× 跨档〔发射省略不省略消费〕全恒等）——恒等与数值锁走 assertRngLedgerAgainstBaseline（herbFamilyHarness）`, () => {
    const rngCalls: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const level of LEVELS) {
        for (const preset of ['default', 'foliage'] as const) {
          const stream = mulberry32(morphSeedOf(ASSET_ID, slot));
          let calls = 0;
          buildOphiopogonGeometry(
            () => {
              calls++;
              return stream();
            },
            OPHIOPOGON_SHAPE_PROFILES[Math.min(slot, OPHIOPOGON_SHAPE_PROFILES.length - 1)]!,
            level,
            preset,
          ).geometry.dispose();
          rngCalls[`${slot}/${level}/${preset}`] = calls;
        }
      }
    }
    assertRngLedgerAgainstBaseline('ophiopogon', rngCalls);
  }, 300000);
});

describe('双卡几何互异逐槽 + minY 贴地（D19.2 presetSplitsGeometry 行为面——总面互异型）', () => {
  it('8 槽 × 双卡 High：default/foliage position 互异 + 双卡 fan 叶卡同值 80 恒全（常绿叶丛持存结构）+ foliage 恒零果卡零管面 + minY = 0', () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = buildTracked(slot, 'default');
      const f = buildTracked(slot, 'foliage');
      expect(d.geometry.getAttribute('position').array, `slot-${slot} 双卡 geometry 应互异（卡内容分源——default 卡面 140 ≠ foliage 80）`).not.toEqual(
        f.geometry.getAttribute('position').array,
      );
      expect(f.stats.fanLeafCards, `slot-${slot} foliage fan 叶卡应 = default 同值 80（fan 场不读 preset）`).toBe(d.stats.fanLeafCards);
      expect(f.stats.fruitCards, `slot-${slot} foliage 恒零果卡`).toBe(0);
      expect(f.stats.tubeTriangles, `slot-${slot} foliage 恒零管面（葶系统全链路由关闭）`).toBe(0);
      for (const r of [d, f]) {
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `slot-${slot} minY 应为 0（贴地平移语义）`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 120000);
});

describe(`涌现带实测锁（8 槽 High 双卡合读——Step 3a 探针 2026-10-24：h [${H_MIN}, ${H_MAX}] / w [${W_MIN}, ${W_MAX}]；w/h 0.585-1.180 全槽 ⊂ 族带 [0.53, 1.235]——family-band 成员带 [0.58, 1.19]）`, () => {
  it(`8 槽 × 双卡 h ⊂ [${H_MIN}, ${H_MAX}] / w ⊂ [${W_MIN}, ${W_MAX}]（成员体量语义绝对带行内锁——族内最小端成员：config 域全槽 ⊆ 园艺带 [0.15, 0.30]m × 近直立微弯叶顶 ≈ 1.12-1.22×株高涌现）；w/h 走 assertWhBandAgainstBaseline（成员带 [0.58, 1.19] family-band——等径回归主锚读向 + 疏密轴展开不越族带）；slot-0 锚 default 涌现 ≈ 0.277 ⊂ [0.25, 0.30]（域中值 0.225 × 叶顶 1.20×的锚点株）`, () => {
    const whByCombo: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(slot, preset);
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        expect(h, `slot-${slot} ${preset} 涌现高应 ⊂ 实测带 [${H_MIN}, ${H_MAX}]（叶丛主导包络——低出型整株包络顶恒为叶丛顶）`).toBeGreaterThanOrEqual(H_MIN);
        expect(h).toBeLessThanOrEqual(H_MAX);
        expect(w, `slot-${slot} ${preset} 涌现宽应 ⊂ 实测带 [${W_MIN}, ${W_MAX}]`).toBeGreaterThanOrEqual(W_MIN);
        expect(w).toBeLessThanOrEqual(W_MAX);
        whByCombo[`${slot}/${preset}`] = w / h;
      }
    }
    assertWhBandAgainstBaseline('ophiopogon', whByCombo);
    const anchor = buildTracked(0);
    anchor.geometry.computeBoundingBox();
    const h0 = anchor.geometry.boundingBox!.max.y - anchor.geometry.boundingBox!.min.y;
    expect(h0, `slot-0 default 涌现高应 ⊂ [0.25, 0.30]（实测 0.2770——域中值 0.225 × 近直立叶顶 1.20×的锚点株）`).toBeGreaterThanOrEqual(0.25);
    expect(h0).toBeLessThanOrEqual(0.3);
  }, 120000);

  it(`低出型跨槽谱位（8 槽恒真）：每葶葶高 < 丛高 × ${SCAPE_UNDER_CLUMP_MAX}（葶藏叶下——葶顶至多及叶半腰-近叶尖；探针 [0.251, 0.683]）+ fan 叶丛顶/株高 ⊂ [${CLUMP_TOP_RATIO_BAND[0]}, ${CLUMP_TOP_RATIO_BAND[1]}]（微弯近直立——叶顶 ≈ 包络高；vs 萱草强下弯折减 [0.35, 0.55] 谱位不重叠）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(slot, 'foliage'); // foliage bbox = 纯叶丛——丛高最净读向
      const pos = r.geometry.getAttribute('position');
      const card = r.geometry.groups[1]!;
      let leafMaxY = -Infinity;
      for (let base = card.start; base < card.start + card.count; base += 6) {
        for (let k = 0; k < 6; k++) leafMaxY = Math.max(leafMaxY, pos.array[(base + k) * 3 + 1]!);
      }
      const clumpRatio = leafMaxY / r.stats.totalHeight;
      expect(clumpRatio, `slot-${slot} 丛顶/株高 ${clumpRatio.toFixed(3)} 应 ⊂ [${CLUMP_TOP_RATIO_BAND[0]}, ${CLUMP_TOP_RATIO_BAND[1]}]（微弯近直立——叶长 0.90-1.30×h 折减 4-9% ⇒ 叶顶 ≈ 包络高）`).toBeGreaterThanOrEqual(CLUMP_TOP_RATIO_BAND[0]);
      expect(clumpRatio).toBeLessThanOrEqual(CLUMP_TOP_RATIO_BAND[1]);
      for (const scape of r.stats.scapes) {
        expect(scape.height / leafMaxY, `slot-${slot} 葶高/丛高 ${scape.height.toFixed(3)}/${leafMaxY.toFixed(3)} 应 < ${SCAPE_UNDER_CLUMP_MAX}（低出型——葶藏叶下，葶顶不高出叶丛）`).toBeLessThan(SCAPE_UNDER_CLUMP_MAX);
      }
    }
  }, 120000);

  it('槽间真实差异（非伪差异）：疏密轴 slot-5 疏朗 default 宽 > slot-6 密聚宽；体量轴 slot-1 小体量端 h < slot-2 大体量端 h（双轴槽分离真实消费）', () => {
    const wOf = (r: OphiopogonGeometryResult): number => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
    };
    const hOf = (r: OphiopogonGeometryResult): number => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return b.max.y - b.min.y;
    };
    expect(wOf(buildTracked(5)), 'slot-5 疏朗端（54-80° 宽扇 + 基盘 0.42）default 宽应 > slot-6 密聚端（22-38° 最窄扇 + 基盘 0.26）').toBeGreaterThan(
      wOf(buildTracked(6)),
    );
    expect(hOf(buildTracked(1)), 'slot-1 小体量端（域 [0.15, 0.20]）default 高应 < slot-2 大体量端（域 [0.23, 0.30]）').toBeLessThan(
      hOf(buildTracked(2)),
    );
  }, 60000);
});
