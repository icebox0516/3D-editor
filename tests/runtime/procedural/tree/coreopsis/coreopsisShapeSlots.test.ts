/**
 * tests/runtime/procedural/tree/coreopsis/coreopsisShapeSlots.test.ts ——
 * 金鸡菊 8 槽形态向量路由与跨槽不变量测试（T015.8 Step 3a——分件组织对称
 * miscanthus/hosta ShapeSlots 先例：**本件 = 槽维度断言**：结构计数跨槽恒等 +
 * rng 恒等 48 组合横扫 + 双卡几何互异逐槽 + minY 贴地 + 涌现带实测锁；config
 * 参数面自检与 slot-0 拓扑账目归 Structure 分件，档间不变量归 Lod 分件）。
 * 本地快照 = Step 3a 探针实测 2026-10-28；规范种子 morphSeedOf；**族级断言
 * 走 herbFamilyHarness（T015.1h）**〔D49 #4：rng 48 组合恒等与 w/h 成员带由
 * harness 承载（期望值唯一源 = herb-engineering-baseline.json coreopsis 行
 * ——本 Step 实测回填）〕。**入口路由对账不入本件**（入口归入口测试件）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildCoreopsisGeometry）：
 * - **结构计数跨槽恒等**（fanCount 5/fanLeafCount 6/scape 计数组逐槽逐位
 *   同值——coreopsisShapeProfile 模块头「结构计数类跨槽恒等」设计承诺的
 *   几何实测面）：fan 30 / 茎生叶 20 / 花卡 10 / 管面 320 逐槽同值 + **rng
 *   消费恒等 48 组合**（8 槽 × default/foliage × 三档逐组合 = 397——葶系统
 *   全链路由关闭型 + 档位只改发射 + 葶位/头状花卡位/仰角/蕾-开门全零 rng ⇒
 *   跨槽跨卡跨档全恒等的最强形式 = 模块头算术摘要「预计 397」逐位对齐）；
 * - **双卡几何互异逐槽**（default.卡面 60 ≠ foliage.30——总面 440 vs 60 的
 *   结构性差分；position 逐槽互异）+ 双卡 fan 叶卡数同值（30 恒全——fan
 *   基生叶丛即株型本体）+ **foliage 管面恒 0**（scapeClosesAtAlt true 标准
 *   型逐槽——misc 回标后连续第二例）+ foliage 恒零花卡/茎生叶/蕾态人口；
 * - minY = 0 贴地（8 槽 × 双卡 High）；
 * - **涌现带实测锁（双卡双分置，High 档——细葶多头高出株型的账目面）**：
 *   default h ⊂ [0.43, 0.64] / w ⊂ [0.21, 0.60]（葶顶即株顶整株——中端带
 *   第八点）∥ foliage h ⊂ [0.17, 0.29] / w ⊂ [0.21, 0.60]（纯叶丛层——
 *   低矮外展叶层的叶层侧）；**foliage h / totalHeight ⊂ [0.30, 0.55]**
 *   （叶丛层/整株比例——FOC 叶限 proximal 1/4-1/3(-1/2) 的涌现基）；w/h ⊂
 *   成员记档带 [0.49, 2.52]（assertWhBandAgainstBaseline——**recorded-band**：
 *   default 0.494-0.940 主锚〔窄丛槽 1/6 微低族带下界 0.53——疏密轴设计端
 *   的幼丛直立/密聚窄扇相〕+ foliage 1.108-2.510 纯叶丛宽>高相越族带上界
 *   〔misc/hem/hosta 同型第四例·高出花茎层窄叶丛更强端〕）；
 * - **高出比跨槽谱位**：min 葶顶 / max 叶尖 ≥ 1.4 承重地板全槽恒真（S1 双问
 *   ~2× 的层间几何真值——Structure 分件 slot 维带的跨槽复述）+ **蕾-开人口
 *   跨槽涨落带** ⊂ [0, 0.65]（posHash 门 0.25 工程档的种子间散布——10 头
 *   小人口的量化涨落 0-6/10）；
 * - 槽间真实差异（疏密轴：slot-5 疏朗宽 > slot-6 密聚宽；体量轴：slot-1
 *   小体量端 h < slot-2 大体量端 h——非伪差异）。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildCoreopsisGeometry } from '../../../../../src/runtime/procedural/tree/coreopsis/coreopsisGeometry';
import type { CoreopsisGeometryResult } from '../../../../../src/runtime/procedural/tree/coreopsis/coreopsisGeometry';
import { COREOPSIS_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/coreopsis/coreopsisShapeProfile';
import type { CoreopsisCardPresetId } from '../../../../../src/runtime/procedural/tree/coreopsis/coreopsisShapeProfile';
import { assertRngLedgerAgainstBaseline, assertWhBandAgainstBaseline } from '../../../../support/procedural-tree/herbFamilyHarness';

const ASSET_ID = 'asset_herb_coreopsis';
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** slot-0 rng 恒等快照（Structure 分件六组合锁——本件 48 组合横扫同值 =
 *  coreopsisShapeProfile 模块头算术摘要「预计 397」逐位对齐实测） */
const RNG_CALLS_LOCK = 397;
/** 结构计数跨槽恒等快照（coreopsisShapeProfile 模块头「结构计数类跨槽
 *  恒等」——几何实测面） */
const FAN_LEAF_CARDS = 30;
const CAULINE_CARDS = 20;
const HEAD_CARDS = 10;
const TUBE_TRIS_HIGH = 320;
/** 8 槽 High 涌现带——**双卡双分置**（Step 3a 探针实测 2026-10-28：default
 *  h 0.4349-0.6362 / w 0.2148-0.5977 葶顶即株顶整株 ∥ foliage h 0.1689-
 *  0.2869 / w 0.2148-0.5977 纯叶丛层——细葶多头高出株型的双分置账目面；
 *  w/h 0.4938-2.5100 合读走 herbFamilyHarness whBand 成员记档带 [0.49,
 *  2.52]〔recorded-band——default 窄丛槽微低族带下界 + foliage 纯叶丛宽>
 *  高相越上界例外记档，misc/hem/hosta 同型第四例〕） */
const H_MIN_DEFAULT = 0.43;
const H_MAX_DEFAULT = 0.64;
const W_MIN_DEFAULT = 0.21;
const W_MAX_DEFAULT = 0.6;
const H_MIN_FOLIAGE = 0.16;
const H_MAX_FOLIAGE = 0.29;
const W_MIN_FOLIAGE = 0.21;
const W_MAX_FOLIAGE = 0.6;
/** 叶丛层/整株比例带（foliage bbox h / totalHeight——低矮外展叶层涌现：实测
 *  0.306-0.541 ⊂ FOC 叶限 proximal 1/4-1/3(-1/2) 工程带 0.25-0.50 的邻域
 *  〔上沿 0.54 = slot-3 叶盛端极端配对记档——profile 几何自洽节口径〕） */
const FOLIAGE_OVER_TOTAL_BAND: [number, number] = [0.3, 0.55];
/** 高出比承重地板（S1 双问「花层 ~2× 高出」——硬地板 1.4；slot 维实测带
 *  [1.46, 2.92] 锁在 Structure 分件） */
const CULM_OVER_LEAF_FLOOR = 1.4;
/** 蕾-开人口跨槽涨落带（posHash 门 0.25 工程档的种子间统计散布——10 头
 *  小人口的量化涨落 0-6/10；budFraction 门确定性人口的量化涨落带） */
const BUD_RATIO_BAND: [number, number] = [0, 0.65];

const built: CoreopsisGeometryResult[] = [];

function buildTracked(
  slot: number,
  preset: CoreopsisCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): CoreopsisGeometryResult {
  const result = buildCoreopsisGeometry(
    mulberry32(morphSeedOf(ASSET_ID, slot)),
    COREOPSIS_SHAPE_PROFILES[Math.min(slot, COREOPSIS_SHAPE_PROFILES.length - 1)]!,
    level,
    preset,
  );
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

describe('结构计数跨槽恒等 + rng 消费恒等 48 组合（coreopsisShapeProfile 模块头设计承诺的几何实测面——计数类跨槽恒等 ⇒ 面数与 rng 消费次数逐槽逐位同值）', () => {
  it('8 槽 High default：fan 30 / 茎生叶 20 / 花卡 10 / 管面 320 逐槽同值（结构计数类跨槽恒等——伪差异禁止；槽差异全部落连续形态参数）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(slot);
      expect(r.stats.fanLeafCards, `slot-${slot} fan 叶卡应 = 30（fanCount 5 × fanLeafCount 6 跨槽恒等——族内纯结构卡谱中端下段）`).toBe(FAN_LEAF_CARDS);
      expect(r.stats.caulineLeafCards, `slot-${slot} 茎生叶卡应 = 20（葶 10 × 2 低着位对生跨槽恒等）`).toBe(CAULINE_CARDS);
      expect(r.stats.headCards, `slot-${slot} 花卡应 = 10（葶 10 × 头 1 头状单生着花公式跨槽恒等）`).toBe(HEAD_CARDS);
      expect(r.stats.tubeTriangles, `slot-${slot} 管面应 = 320（radial/segs 槽间恒等——细葶圆度档）`).toBe(TUBE_TRIS_HIGH);
      expect(r.geometry.groups[1]!.count / 3, `slot-${slot} 卡组三角应 = 60×2`).toBe((FAN_LEAF_CARDS + CAULINE_CARDS + HEAD_CARDS) * 2);
    }
  }, 60000);

  it(`rng 消费恒等 48 组合横扫（8 槽 × default/foliage × 三档——每组合真流闭包计数 = ${RNG_CALLS_LOCK} = 模块头算术摘要「预计 397」逐位对齐；**最强形式**：跨槽〔计数类恒等〕× 跨卡〔葶系统全链路由关闭型——候选足额消费〕× 跨档〔发射省略不省略消费〕全恒等）——恒等与数值锁走 assertRngLedgerAgainstBaseline（herbFamilyHarness）`, () => {
    const rngCalls: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const level of LEVELS) {
        for (const preset of ['default', 'foliage'] as const) {
          const stream = mulberry32(morphSeedOf(ASSET_ID, slot));
          let calls = 0;
          buildCoreopsisGeometry(
            () => {
              calls++;
              return stream();
            },
            COREOPSIS_SHAPE_PROFILES[Math.min(slot, COREOPSIS_SHAPE_PROFILES.length - 1)]!,
            level,
            preset,
          ).geometry.dispose();
          rngCalls[`${slot}/${level}/${preset}`] = calls;
        }
      }
    }
    assertRngLedgerAgainstBaseline('coreopsis', rngCalls);
  }, 300000);
});

describe('双卡几何互异逐槽 + minY 贴地（D19.2 presetSplitsGeometry 行为面——总面互异型 + 标准型管随葶系统关）', () => {
  it('8 槽 × 双卡 High：default/foliage position 互异 + 双卡 fan 叶卡同值 30 恒全（fan 基生叶丛即株型本体——fan 场不读 preset）+ **foliage 管面恒 0**（scapeClosesAtAlt true 标准型逐槽——misc 回标后连续第二例）+ foliage 恒零花卡/茎生叶/蕾态人口 + minY = 0', () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = buildTracked(slot, 'default');
      const f = buildTracked(slot, 'foliage');
      expect(d.geometry.getAttribute('position').array, `slot-${slot} 双卡 geometry 应互异（卡内容分源——default 卡面 60 ≠ foliage 30）`).not.toEqual(
        f.geometry.getAttribute('position').array,
      );
      expect(f.stats.fanLeafCards, `slot-${slot} foliage fan 叶卡应 = default 同值 30（fan 基生叶丛即株型本体——叶丛层恒全）`).toBe(d.stats.fanLeafCards);
      expect(f.stats.headCards, `slot-${slot} foliage 恒零花卡（花器官层 alt=0 自锁）`).toBe(0);
      expect(f.stats.caulineLeafCards, `slot-${slot} foliage 恒零茎生叶卡（葶系统全链关闭跨器官）`).toBe(0);
      expect(f.stats.budCards, `slot-${slot} foliage 恒零蕾态人口`).toBe(0);
      expect(f.stats.tubeTriangles, `slot-${slot} foliage 管面应恒 0（scapeClosesAtAlt true 标准型——花茎 = 花器承体可关）`).toBe(0);
      for (const r of [d, f]) {
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `slot-${slot} minY 应为 0（贴地平移语义）`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 120000);
});

describe(`涌现带实测锁（8 槽 High **双卡双分置**——Step 3a 探针 2026-10-28：default h [${H_MIN_DEFAULT}, ${H_MAX_DEFAULT}] / w [${W_MIN_DEFAULT}, ${W_MAX_DEFAULT}] 葶顶即株顶整株 ∥ foliage h [${H_MIN_FOLIAGE}, ${H_MAX_FOLIAGE}] / w [${W_MIN_FOLIAGE}, ${W_MAX_FOLIAGE}] 纯叶丛层；w/h 0.4938-2.5100 合读走 assertWhBandAgainstBaseline 成员记档带 [0.49, 2.52] recorded-band）`, () => {
  it(`8 槽 default h ⊂ [${H_MIN_DEFAULT}, ${H_MAX_DEFAULT}] / w ⊂ [${W_MIN_DEFAULT}, ${W_MAX_DEFAULT}]（中端带第八点——工程收敛带 [0.40, 0.70] × 葶高 0.78-0.95 高出端〔葶顶即株顶 + 头状花卡心上抬〕涌现）∥ foliage h ⊂ [${H_MIN_FOLIAGE}, ${H_MAX_FOLIAGE}] / w ⊂ [${W_MIN_FOLIAGE}, ${W_MAX_FOLIAGE}]（纯叶丛层——低矮外展叶层涌现）；w/h 走 assertWhBandAgainstBaseline（recorded-band：default 主锚〔窄丛槽 1/6 微低族带下界 = 疏密轴设计端〕+ foliage 宽>高相越上界例外记档〔misc/hem/hosta 同型第四例〕）`, () => {
    const whByCombo: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(slot, preset);
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        if (preset === 'default') {
          expect(h, `slot-${slot} default 涌现高应 ⊂ [${H_MIN_DEFAULT}, ${H_MAX_DEFAULT}]（葶顶即株顶整株——体量轴中端带第八点）`).toBeGreaterThanOrEqual(H_MIN_DEFAULT);
          expect(h).toBeLessThanOrEqual(H_MAX_DEFAULT);
          expect(w, `slot-${slot} default 涌现宽应 ⊂ [${W_MIN_DEFAULT}, ${W_MAX_DEFAULT}]（开展叶丛——fan 基盘散布 + 开展外伸 + 微拱外向共构）`).toBeGreaterThanOrEqual(W_MIN_DEFAULT);
          expect(w).toBeLessThanOrEqual(W_MAX_DEFAULT);
        } else {
          expect(h, `slot-${slot} foliage 涌现高应 ⊂ [${H_MIN_FOLIAGE}, ${H_MAX_FOLIAGE}]（纯叶丛层——低矮外展叶层的叶层侧：开展映射 × 微拱折减 × 叶长谱）`).toBeGreaterThanOrEqual(H_MIN_FOLIAGE);
          expect(h).toBeLessThanOrEqual(H_MAX_FOLIAGE);
          expect(w, `slot-${slot} foliage 涌现宽应 ⊂ [${W_MIN_FOLIAGE}, ${W_MAX_FOLIAGE}]（纯叶丛剪影——外展叶列主导）`).toBeGreaterThanOrEqual(W_MIN_FOLIAGE);
          expect(w).toBeLessThanOrEqual(W_MAX_FOLIAGE);
          const ratio = h / r.stats.totalHeight;
          expect(ratio, `slot-${slot} 叶丛层/整株 ${ratio.toFixed(3)} 应 ⊂ [${FOLIAGE_OVER_TOTAL_BAND[0]}, ${FOLIAGE_OVER_TOTAL_BAND[1]}]（FOC 叶限 proximal 1/4-1/3(-1/2) 的涌现基——上沿极端配对记档）`).toBeGreaterThanOrEqual(FOLIAGE_OVER_TOTAL_BAND[0]);
          expect(ratio).toBeLessThanOrEqual(FOLIAGE_OVER_TOTAL_BAND[1]);
        }
        whByCombo[`${slot}/${preset}`] = w / h;
      }
    }
    assertWhBandAgainstBaseline('coreopsis', whByCombo);
  }, 120000);

  it(`**高出比跨槽谱位**（S1 双问「花层 ~2× 高出」承重的槽维恒真）：8 槽 default min 葶顶 / max fan 叶尖 Y ≥ ${CULM_OVER_LEAF_FLOOR}（硬地板——葶层恒高出叶层的高出端谱位几何真值）+ **蕾-开人口跨槽涨落** ⊂ [${BUD_RATIO_BAND[0]}, ${BUD_RATIO_BAND[1]}]（posHash 门 0.25 工程档的种子间散布——10 头小人口的量化涨落）`, () => {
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
        minCulmTop / maxLeafY,
        `slot-${slot} 高出比应 ≥ ${CULM_OVER_LEAF_FLOOR}（S1「花层 ~2× 高出」承重地板——全槽恒真；均值 ~1.98 贴齐）`,
      ).toBeGreaterThanOrEqual(CULM_OVER_LEAF_FLOOR);
      const budRatio = r.stats.budCards / HEAD_CARDS;
      expect(budRatio, `slot-${slot} 蕾-开人口比 ${budRatio.toFixed(2)} 应 ⊂ [${BUD_RATIO_BAND[0]}, ${BUD_RATIO_BAND[1]}]（budFraction 0.25 的种子间散布带——10 头小人口量化涨落 0-6/10）`).toBeGreaterThanOrEqual(BUD_RATIO_BAND[0]);
      expect(budRatio).toBeLessThanOrEqual(BUD_RATIO_BAND[1]);
    }
  }, 60000);

  it('槽间真实差异（非伪差异）：疏密轴 slot-5 疏朗 default 宽 > slot-6 密聚宽（fanSpread 80-106 vs 52-78 + fanBaseRadius 0.19 vs 0.12）；体量轴 slot-1 小体量端 h < slot-2 大体量端 h（双轴槽分离真实消费）', () => {
    const wOf = (r: CoreopsisGeometryResult): number => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
    };
    const hOf = (r: CoreopsisGeometryResult): number => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return b.max.y - b.min.y;
    };
    expect(wOf(buildTracked(5)), 'slot-5 疏朗端（展开 80-106° + 基盘 0.19）default 宽应 > slot-6 密聚端（52-78° + 0.12）').toBeGreaterThan(
      wOf(buildTracked(6)),
    );
    expect(hOf(buildTracked(1)), 'slot-1 小体量端（域 [0.40, 0.52]）default 高应 < slot-2 大体量端（域 [0.58, 0.70]）').toBeLessThan(
      hOf(buildTracked(2)),
    );
  }, 60000);
});
