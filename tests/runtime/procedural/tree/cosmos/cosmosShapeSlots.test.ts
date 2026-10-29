/**
 * tests/runtime/procedural/tree/cosmos/cosmosShapeSlots.test.ts —— 波斯菊
 * 8 槽形态向量路由与跨槽不变量测试（T015.9 Step 3a 恢复轮——分件组织对称
 * coreopsis ShapeSlots 先例：**本件 = 槽维度断言**：结构计数跨槽恒等 + rng
 * 恒等 48 组合横扫 + 双卡几何互异逐槽 + minY 贴地 + 涌现带实测锁；config
 * 参数面自检与 slot-0 拓扑账目归 Structure 分件，档间不变量归 Lod 分件）。
 * 本地快照 = Step 3a 探针实测 2026-10-29；规范种子 morphSeedOf；**族级断言
 * 走 herbFamilyHarness（T015.1h）**〔D49 #4：rng 48 组合恒等与 w/h 成员带由
 * harness 承载（期望值唯一源 = herb-engineering-baseline.json cosmos 行
 * ——本 Step 实测回填）〕。**入口路由对账不入本件**（入口归入口测试件）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildCosmosGeometry）：
 * - **结构计数跨槽恒等**（fanCount 0/fanLeafCount 0/scape 计数组逐槽逐位
 *   同值——cosmosShapeProfile 模块头「结构计数类跨槽恒等」设计承诺的几何
 *   实测面）：茎生叶 48 / 花卡 8 / 管面 224（主茎 160 + 分枝 64）逐槽同值
 *   + **rng 消费恒等 48 组合**（8 槽 × default/foliage × 三档逐组合 = 426
 *   ——花序层关闭 + 主茎管保留型 + 档位只改发射 + 茎位/花卡位/仰角/蕾-开/
 *   三调门全零 rng ⇒ 跨槽跨卡跨档全恒等的最强形式 = 模块头算术摘要「预计
 *   426」逐位对齐）；
 * - **双卡几何互异逐槽**（default.卡面 56 ≠ foliage.48——总面 336 vs 256
 *   的结构性差分；position 逐槽互异）+ 双卡茎生叶卡数同值（48 恒全——茎
 *   生叶场不读 preset）+ **foliage 主茎管恒 160 ≠ 0**（scapeClosesAtAlt
 *   false 例外行第二例逐槽——hyl 同构）+ foliage 恒零花卡/蕾态人口 + 分枝
 *   管恒 0（双层管语义）；
 * - minY = 0 贴地（8 槽 × 双卡 High）；
 * - **涌现带实测锁（双卡分置，High 档——多茎分枝茎生体的账目面）**：
 *   default h ⊂ [0.70, 1.02] / w ⊂ [0.36, 0.70]（茎顶花头整株——大体量端
 *   第二位）∥ foliage h ⊂ [0.65, 0.95] / w ⊂ [0.36, 0.70]（茎叶营养体
 *   ——同骨架差 8 头花层的双卡分置带）；default h ≥ foliage h（头状花卡
 *   心上抬 + 卡面全幅的包络顶增量）；w/h ⊂ 成员记档带 [0.46, 0.74]
 *   （assertWhBandAgainstBaseline——**recorded-band**：高茎竖向主导
 *   〔茎生体高>宽相：茎顶即包络顶 ⇒ 高径主导〕全槽低越族带下界 0.53 +
 *   上端 slot-7 开散大丛——coreopsis 高出型窄叶丛同向邻带〔族带下沿外第
 *   四例〕）；
 * - **蕾-开人口跨槽涨落带** ⊂ [0, 0.75]（posHash 门 0.25 工程档的种子间
 *   散布——8 头小人口的量化涨落 0-6/8）；
 * - 槽间真实差异（疏密轴：slot-5 疏朗宽 > slot-6 密聚宽〔fanBaseRadius
 *   0.22 vs 0.14 + clumpWidthRatio 1.00 vs 0.70〕；体量轴：slot-1 小体量
 *   端 h < slot-2 大体量端 h〔域 [0.70, 0.80] vs [0.92, 1.05]〕——非伪
 *   差异）。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildCosmosGeometry } from '../../../../../src/runtime/procedural/tree/cosmos/cosmosGeometry';
import type { CosmosGeometryResult } from '../../../../../src/runtime/procedural/tree/cosmos/cosmosGeometry';
import { COSMOS_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/cosmos/cosmosShapeProfile';
import type { CosmosCardPresetId } from '../../../../../src/runtime/procedural/tree/cosmos/cosmosShapeProfile';
import { assertRngLedgerAgainstBaseline, assertWhBandAgainstBaseline } from '../../../../support/procedural-tree/herbFamilyHarness';

const ASSET_ID = 'asset_herb_cosmos';
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** slot-0 rng 恒等快照（Structure 分件六组合锁——本件 48 组合横扫同值 =
 *  cosmosShapeProfile 模块头算术摘要「预计 426」逐位对齐实测） */
const RNG_CALLS_LOCK = 426;
/** 结构计数跨槽恒等快照（cosmosShapeProfile 模块头「结构计数类跨槽
 *  恒等」——几何实测面） */
const CAULINE_CARDS = 48;
const HEAD_CARDS = 8;
const TUBE_TRIS_HIGH = 224; // 主茎 160 + 分枝 64（default High——foliage 160 例外行）
const BRANCH_TUBE_TRIS = 64;
/** 8 槽 High 涌现带——**双卡分置**（Step 3a 探针实测 2026-10-29（几何修复
 *  后复核值）：default h 0.72-0.99 茎顶花头整株〔含头状花卡心上抬 + 卡面
 *  全幅〕∥ foliage h 0.67-0.94 茎叶营养体（同骨架差 8 头花层）；w 0.37-
 *  0.72 双卡合读〔上沿 = slot-0/7 开散大丛 + 头状花卡横幅〕；w/h 0.46-0.74
 *  合读走 herbFamilyHarness whBand 成员记档带 [0.46, 0.74]〔recorded-band
 *  ——高茎竖向主导全槽低越族带下界 0.53，coreopsis 高出型同向邻带第四例〕
 *  ；外沿留余量锁〕 */
const H_MIN_DEFAULT = 0.7;
const H_MAX_DEFAULT = 1.02;
const W_MIN = 0.36;
const W_MAX = 0.72;
const H_MIN_FOLIAGE = 0.65;
const H_MAX_FOLIAGE = 0.95;
/** 蕾-开人口跨槽涨落带（posHash 门 0.25 工程档的种子间统计散布——8 头
 *  小人口的量化涨落 0-6/8；budFraction 门确定性人口的量化涨落带） */
const BUD_RATIO_BAND: [number, number] = [0, 0.75];

const built: CosmosGeometryResult[] = [];

function buildTracked(
  slot: number,
  preset: CosmosCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): CosmosGeometryResult {
  const result = buildCosmosGeometry(
    mulberry32(morphSeedOf(ASSET_ID, slot)),
    COSMOS_SHAPE_PROFILES[Math.min(slot, COSMOS_SHAPE_PROFILES.length - 1)]!,
    level,
    preset,
  );
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

describe('结构计数跨槽恒等 + rng 消费恒等 48 组合（cosmosShapeProfile 模块头设计承诺的几何实测面——计数类跨槽恒等 ⇒ 面数与 rng 消费次数逐槽逐位同值）', () => {
  it('8 槽 High default：茎生叶 48 / 花卡 8 / 管面 224（主茎 160 + 分枝 64）/ 分枝管 64 逐槽同值（结构计数类跨槽恒等——伪差异禁止；槽差异全部落连续形态参数）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(slot);
      expect(r.stats.fanLeafCards, `slot-${slot} fan 叶卡应恒 0（fanCount 0 零值谱位第二例——跨槽恒等）`).toBe(0);
      expect(r.stats.caulineLeafCards, `slot-${slot} 茎生叶卡应 = 48（茎 4 × 12 对生十字跨槽恒等）`).toBe(CAULINE_CARDS);
      expect(r.stats.headCards, `slot-${slot} 花卡应 = 8（头数公式 4×(1+1) 着花拓扑跨槽恒等）`).toBe(HEAD_CARDS);
      expect(r.stats.tubeTriangles, `slot-${slot} 管面应 = 224（radial/segs + branchRadial/branchSegs 槽间恒等——中细茎 + 分枝管档）`).toBe(TUBE_TRIS_HIGH);
      expect(r.stats.branchTubeTriangles, `slot-${slot} 分枝管面应 = 64（branchCount 1 跨槽恒等——分枝管第二消费）`).toBe(BRANCH_TUBE_TRIS);
      expect(r.geometry.groups[1]!.count / 3, `slot-${slot} 卡组三角应 = 56×2`).toBe((CAULINE_CARDS + HEAD_CARDS) * 2);
    }
  }, 60000);

  it(`rng 消费恒等 48 组合横扫（8 槽 × default/foliage × 三档——每组合真流闭包计数 = ${RNG_CALLS_LOCK} = 模块头算术摘要「预计 426」逐位对齐；**最强形式**：跨槽〔计数类恒等〕× 跨卡〔花序层关闭 + 主茎管保留型——候选足额消费〕× 跨档〔发射省略不省略消费〕全恒等）——恒等与数值锁走 assertRngLedgerAgainstBaseline（herbFamilyHarness）`, () => {
    const rngCalls: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const level of LEVELS) {
        for (const preset of ['default', 'foliage'] as const) {
          const stream = mulberry32(morphSeedOf(ASSET_ID, slot));
          let calls = 0;
          buildCosmosGeometry(
            () => {
              calls++;
              return stream();
            },
            COSMOS_SHAPE_PROFILES[Math.min(slot, COSMOS_SHAPE_PROFILES.length - 1)]!,
            level,
            preset,
          ).geometry.dispose();
          rngCalls[`${slot}/${level}/${preset}`] = calls;
        }
      }
    }
    assertRngLedgerAgainstBaseline('cosmos', rngCalls);
  }, 300000);
});

describe('双卡几何互异逐槽 + minY 贴地（D19.2 presetSplitsGeometry 行为面——总面互异型 + 例外行主茎管保留）', () => {
  it('8 槽 × 双卡 High：default/foliage position 互异 + 双卡茎生叶卡同值 48 恒全（茎生叶场不读 preset——茎叶营养体恒在）+ **foliage 主茎管恒 160 ≠ 0**（scapeClosesAtAlt false 例外行第二例逐槽——hyl 同构）+ foliage 分枝管恒 0（双层管语义）+ foliage 恒零花卡/蕾态人口 + minY = 0', () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = buildTracked(slot, 'default');
      const f = buildTracked(slot, 'foliage');
      expect(d.geometry.getAttribute('position').array, `slot-${slot} 双卡 geometry 应互异（卡内容分源——default 卡面 56 ≠ foliage 48）`).not.toEqual(
        f.geometry.getAttribute('position').array,
      );
      expect(f.stats.caulineLeafCards, `slot-${slot} foliage 茎生叶卡应 = default 同值 48（茎生叶体量主体层恒全——花序层关闭 ≠ 茎叶关闭）`).toBe(d.stats.caulineLeafCards);
      expect(f.stats.headCards, `slot-${slot} foliage 恒零花卡（花器官层 alt=0 自锁）`).toBe(0);
      expect(f.stats.budCards + f.stats.tonePurple + f.stats.tonePink + f.stats.toneWhite, `slot-${slot} foliage 恒零蕾态/三调人口`).toBe(0);
      expect(f.stats.tubeTriangles, `slot-${slot} foliage 管面应恒 160（例外行第二例——主茎管 = 茎生体骨架非花器保留）`).toBe(TUBE_TRIS_HIGH - BRANCH_TUBE_TRIS);
      expect(f.stats.branchTubeTriangles, `slot-${slot} foliage 分枝管应恒 0（生殖分枝承头归花序层可关——双层管语义）`).toBe(0);
      for (const r of [d, f]) {
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `slot-${slot} minY 应为 0（贴地平移语义）`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 120000);
});

describe(`涌现带实测锁（8 槽 High **双卡分置**——Step 3a 探针实测 2026-10-29：default h [${H_MIN_DEFAULT}, ${H_MAX_DEFAULT}] / w [${W_MIN}, ${W_MAX}] 茎顶花头整株 ∥ foliage h [${H_MIN_FOLIAGE}, ${H_MAX_FOLIAGE}] 茎叶营养体（同骨架差 8 头花层）；w/h 合读走 assertWhBandAgainstBaseline 成员记档带 [0.46, 0.74] recorded-band）`, () => {
  it(`8 槽 default h ⊂ [${H_MIN_DEFAULT}, ${H_MAX_DEFAULT}] / w ⊂ [${W_MIN}, ${W_MAX}]（体量域 [0.70, 1.05] × 茎高 0.88-0.98 茎顶即包络顶〔+ 头状花卡心上抬〕涌现——大体量端第二位）∥ foliage h ⊂ [${H_MIN_FOLIAGE}, ${H_MAX_FOLIAGE}] / w ⊂ [${W_MIN}, ${W_MAX}]（茎叶营养体——主茎管 + 茎生叶保留的茎生体侧）；default h ≥ foliage h（头状花卡包络顶增量）；w/h 走 assertWhBandAgainstBaseline（recorded-band：高茎竖向主导低越族带下界——茎生体高>宽相）`, () => {
    const whByCombo: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(slot, preset);
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        if (preset === 'default') {
          expect(h, `slot-${slot} default 涌现高应 ⊂ [${H_MIN_DEFAULT}, ${H_MAX_DEFAULT}]（茎顶花头整株——体量谱大体量端第二位 + 头状花卡心上抬）`).toBeGreaterThanOrEqual(H_MIN_DEFAULT);
          expect(h).toBeLessThanOrEqual(H_MAX_DEFAULT);
        } else {
          expect(h, `slot-${slot} foliage 涌现高应 ⊂ [${H_MIN_FOLIAGE}, ${H_MAX_FOLIAGE}]（茎叶营养体——茎顶即包络顶的同骨架侧）`).toBeGreaterThanOrEqual(H_MIN_FOLIAGE);
          expect(h).toBeLessThanOrEqual(H_MAX_FOLIAGE);
        }
        expect(w, `slot-${slot} ${preset} 涌现宽应 ⊂ [${W_MIN}, ${W_MAX}]（丛径 NCS 0.6-0.9m 带内——直根冠茎基散布 + 分枝外伸 + 叶外展共构）`).toBeGreaterThanOrEqual(W_MIN);
        expect(w).toBeLessThanOrEqual(W_MAX);
        whByCombo[`${slot}/${preset}`] = w / h;
      }
      // default h ≥ foliage h（同骨架 + 头状花卡包络顶增量——双卡分置的差位）
      const d = buildTracked(slot, 'default');
      const f = buildTracked(slot, 'foliage');
      d.geometry.computeBoundingBox();
      f.geometry.computeBoundingBox();
      expect(
        d.geometry.boundingBox!.max.y,
        `slot-${slot} default 包络顶应 ≥ foliage（头状花卡心上抬 + 卡面全幅——花层高出读向）`,
      ).toBeGreaterThanOrEqual(f.geometry.boundingBox!.max.y - 1e-9);
    }
    assertWhBandAgainstBaseline('cosmos', whByCombo);
  }, 120000);

  it(`**蕾-开人口跨槽涨落** ⊂ [${BUD_RATIO_BAND[0]}, ${BUD_RATIO_BAND[1]}]（posHash 门 0.25 工程档的种子间散布——8 头小人口的量化涨落；人口账 = 花卡全量对账）+ 三调人口非负性和 = 开态人口`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(slot);
      expect(r.stats.budCards + r.stats.tonePurple + r.stats.tonePink + r.stats.toneWhite, `slot-${slot} 人口账 = 花卡 8 全量对账`).toBe(HEAD_CARDS);
      const budRatio = r.stats.budCards / HEAD_CARDS;
      expect(budRatio, `slot-${slot} 蕾-开人口比 ${budRatio.toFixed(2)} 应 ⊂ [${BUD_RATIO_BAND[0]}, ${BUD_RATIO_BAND[1]}]（budFraction 0.25 的种子间散布带——8 头小人口量化涨落）`).toBeGreaterThanOrEqual(BUD_RATIO_BAND[0]);
      expect(budRatio).toBeLessThanOrEqual(BUD_RATIO_BAND[1]);
      expect(r.stats.tonePurple + r.stats.tonePink + r.stats.toneWhite, `slot-${slot} 开态三调人口和 = 8 − 蕾态`).toBe(HEAD_CARDS - r.stats.budCards);
    }
  }, 60000);

  it('槽间真实差异（非伪差异）：疏密轴 slot-5 疏朗 default 宽 > slot-6 密聚宽（fanBaseRadius 0.22 vs 0.14 + clumpWidthRatio 1.00 vs 0.70）；体量轴 slot-1 小体量端 h < slot-2 大体量端 h（域 [0.70, 0.80] vs [0.92, 1.05]——双轴槽分离真实消费）', () => {
    const wOf = (r: CosmosGeometryResult): number => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
    };
    const hOf = (r: CosmosGeometryResult): number => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return b.max.y - b.min.y;
    };
    expect(wOf(buildTracked(5)), 'slot-5 疏朗端（茎基散布 0.22 + 冠幅比 1.00）default 宽应 > slot-6 密聚端（0.14 + 0.70）').toBeGreaterThan(
      wOf(buildTracked(6)),
    );
    expect(hOf(buildTracked(1)), 'slot-1 小体量端（域 [0.70, 0.80]）default 高应 < slot-2 大体量端（域 [0.92, 1.05]）').toBeLessThan(
      hOf(buildTracked(2)),
    );
  }, 60000);
});
