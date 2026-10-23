/**
 * tests/runtime/procedural/tree/iris/irisStructure.test.ts —— 鸢尾草本株型
 * 结构真实性测试（T015.1 Step 3a 补缺轮——分件组织对称 nerium/syringa Structure
 * 先例；**族级断言走 herbFamilyHarness（T015.1h）**〔D49 #4：族级 Harness 存在时
 * 禁逐成员复制族级断言——确定性 / rng 六组合恒等 / 双卡互异与 parity 由 harness
 * 承载（期望值唯一源 = herb-engineering-baseline.json），本件保留 iris 资产
 * 语义面〕）。本地快照 = Step 3a 探针实测 2026-10-22；规范种子 morphSeedOf。
 *
 * 断言面（**地被/草本族首成员 + taxonomy family herb 首消费者 + 鸢尾属首例
 * + Iridaceae 族内首例〔第十三科——项目级新科〕+ 草本株型首证〔第四参考系：
 * 根状茎丛簇 + 基生叶扇 fan + 直立花葶——无木质骨架轴 / 无分枝递归 / 苞片鞘内
 * sequential 着花 / 体量中心在基部〕+ 花建账跨族第九例（18 朵/丛簇真比例花卡
 * ——T013 花卡链跨域承接首证）+ 卡序 default 盛花 ∥ foliage 纯叶跨族第七例
 * （**葶系统全链路由关闭型**——vs 灌木置换守恒型：双卡总面互异）+ 果不建模
 * 第十八例**）：
 * - 确定性：同 seed 同 profile 同 preset 两次构建全属性逐位相等、stats 全等
 *   （双卡各锁）；profile 缺省 = slot-0 显式逐位一致；
 * - **双卡 × 三档 rng 消费六组合恒等 393**（irisShapeProfile 模块头设计①②③
 *   的测试锁——骨架/fan/叶位/葶/侧枝/茎生叶/苞片/花位候选全程不读 preset +
 *   档位只改发射省略不省略消费 + 葶分配 rank 错位零 rng + 花位 posHash 零 rng；
 *   派生算术复算：2 全株 + fanCount×3 + fanCount×fanLeafCount×5 + 葶×[1 +
 *   2×segs + branch×(3 + 2×segs + 6) + cauline×6 + 主苞×6] = 393——任何条件
 *   跳过消费都违约）；
 * - **冻结接口**：IRIS_FLOWER_CARD_W_MID = 0.12（花径主锚 0.10 + billboard
 *   余量 0.02——3b 横向归一分母单源）+ IRIS_CARD_V_DOMAINS 四域常量（阈值
 *   3.0 / 6.0 / 7.0——管域 [6.0, 6.97] 锚 shared barkEmit 皮域同址 D49 #4）；
 * - **参数面自检（config 模块头摘要 vs 数据行一致——笔误拦截）**：fan 叶 35
 *   = fanCount 5 × fanLeafCount 7；葶系统 = 葶 3 × [葶管 1 + 侧枝管 2 + 茎生叶
 *   2 + 主苞 2 + 侧枝苞 2×1 + 花 (2×2 + 2×1)]；卡面 71 + 管 9 的账目展开；
 *   heightDomain 8 槽 ⊆ 园艺带 [0.30, 0.45]；结构计数类跨槽恒等；**preset 维
 *   零 profile 字段**（schema 封闭——双卡 rng 恒等的结构性保证）；
 * - **拓扑账目（几何实测 vs 模块头摘要）**：slot-0 High default 实测 fan 35 /
 *   茎生叶 6 / 苞片 12 / 花 18 / 管面 360（9 管 × radial 5 × segs 4 × 2）；
 *   卡面 71；恰 2 组（管 0 / 卡 1——D15）；组账守恒；**双卡差分账目：
 *   default.卡面 71 = foliage.卡面 35 + 葶系统卡面 36**（茎生叶 6 + 苞片 12 +
 *   花 18——结构性差分；foliage 管组空 count 0 组仍在；双卡 position 互异；
 *   双卡 fan 叶卡 XZ 逐位相等——fan 场不读 preset）；
 * - **fan/葶发射确定性**：5 fan 方位全圆覆盖（均分基相 + asymmetry 抖动）+
 *   originR ≤ fanBaseRadius×totalHeight + 展开角 ⊂ [72°, 98°]；3 葶 rank 错位
 *   选取 fanIndex = [0, 2, 4]（零 rng 确定性规则——(s×(⌊5/3⌋+1))%5）+ 葶高 ⊂
 *   [0.74, 0.94]×totalHeight + 每葶侧枝 2 / 花 6（着花公式结构计数）；clusters
 *   簇表（canopy 收割兼容面）5 行 + attach=origin + dir 水平单位向 + **跨档
 *   跨卡恒等**（fan 场不读 preset/档位）；
 * - **uv 四域契约（冻结接口 2）**：fan 叶域 [0.0, 2.97] u = 横向 0–1 空间坐标
 *   ∥ 葶系统卡域 [3.0, 5.95] u = 横向 0–1 ∥ 管域 [6.0, 6.97] ∥ 花卡域
 *   [7.0, 9.95] u = **卡心横向锚 s_c = aLeafRand 同值**（014.10R——signed 实数
 *   6 顶点同值）；域间隙零几何；卡内 v 根→尖单调；管组 aLeafRand/aBend 恒 0；
 *   aBend 根→尖非降；属性集恰五 + aSeed 零提供；花卡/剑叶卡绕向与法线一致
 *   （winding·normal = +1）；
 * - 贴地：minY 三档 × 双卡六组合全 0。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildIrisGeometry } from '../../../../../src/runtime/procedural/tree/iris/irisGeometry';
import type { IrisGeometryResult } from '../../../../../src/runtime/procedural/tree/iris/irisGeometry';
import { IRIS_CARD_V_DOMAINS, IRIS_FLOWER_CARD_W_MID } from '../../../../../src/runtime/procedural/tree/iris/irisGeometry';
import {
  IRIS_SCAPE_FLOWER_PARAMS,
  IRIS_SHAPE_PROFILES,
  IRIS_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/iris/irisShapeProfile';
import type { IrisCardPresetId } from '../../../../../src/runtime/procedural/tree/iris/irisShapeProfile';
import type { HerbShapeProfile } from '../../../../../src/runtime/procedural/tree/herb/herbShapeProfile';
import {
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertRngLedgerAgainstBaseline,
} from '../../../../support/procedural-tree/herbFamilyHarness';

const ASSET_ID = 'asset_herb_iris';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** slot-0 rng 消费恒等数值（Step 3a 探针实测 2026-10-22——六组合真流闭包逐调用
 *  计数；任何条件跳过消费都违约；结构计数类跨槽恒等 ⇒ 8 槽 48 组合同值〔Slots
 *  分件横扫〕） */
const RNG_CALLS_LOCK = 393;
/** 拓扑账目快照（模块头算术摘要——结构性上限 = 实测值：全结构位无存活过滤） */
const FAN_LEAF_CARDS = 35; // fanCount 5 × fanLeafCount 7
const CAULINE_CARDS = 6; // 葶 3 × 茎生叶 2
const BRACT_CARDS = 12; // 葶 3 × (主苞 2 + 侧枝苞 2×1)
const FLOWER_CARDS = 18; // 葶 3 × (主苞 2 × 2 花 + 侧枝 2 × 1 苞 × 1 花)
const SCAPE_CARD_TOTAL = 71; // fan 35 + 茎生叶 6 + 苞片 12 + 花 18
const TUBE_COUNT = 9; // 葶 3 × (葶管 1 + 侧枝管 2)
const TUBE_TRIS_HIGH = 360; // 9 × radial 5 × segs 4 × 2
const TOTAL_HIGH_DEFAULT = 502; // 71 × 2 + 360
/** rank 错位选取的确定性 fan 绑定序（(s × (⌊5/3⌋+1)) % 5 = [0, 2, 4]——零 rng） */
const RANK_FAN_INDICES = [0, 2, 4];

const built: IrisGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile: HerbShapeProfile = IRIS_SLOT0_PROFILE,
  preset: IrisCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): IrisGeometryResult {
  const result = buildIrisGeometry(mulberry32(seed), profile, level, preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 确定性五属性表提取（冻结接口属性集） */
function attrArraysOf(result: IrisGeometryResult): Record<string, ArrayLike<number>> {
  const g = result.geometry;
  return {
    position: g.getAttribute('position').array as ArrayLike<number>,
    normal: g.getAttribute('normal').array as ArrayLike<number>,
    uv: g.getAttribute('uv').array as ArrayLike<number>,
    aLeafRand: g.getAttribute('aLeafRand').array as ArrayLike<number>,
    aBend: g.getAttribute('aBend').array as ArrayLike<number>,
  };
}

describe('确定性与双卡 rng 恒等（irisShapeProfile 模块头设计①②③——测试锁；葶系统全链路由关闭型双卡）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等（default ∥ foliage 双卡各锁——assertBuildDeterminism 承载）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const a = buildTracked(SEED0, IRIS_SLOT0_PROFILE, preset);
      const b = buildTracked(SEED0, IRIS_SLOT0_PROFILE, preset);
      assertBuildDeterminism('iris', { attrArrays: attrArraysOf(a), stats: a.stats }, { attrArrays: attrArraysOf(b), stats: b.stats });
    }
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildIrisGeometry(mulberry32(SEED0));
    built.push(a);
    const b = buildTracked(SEED0, IRIS_SLOT0_PROFILE);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 × 三档 rng 消费六组合恒等（本地快照 ${RNG_CALLS_LOCK}——真流包裹闭包逐调用计数；骨架/fan/叶位/葶/侧枝/茎生叶/苞片/花位候选生成全程不读 preset + 档位只改发射；葶分配 rank 错位选取零 rng + 花位 posHash 零 rng 派生）——恒等与数值锁走 assertRngLedgerAgainstBaseline（herbFamilyHarness，期望值 = 基线 rngLedger）`, () => {
    const rngCalls: Record<string, number> = {};
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        buildIrisGeometry(
          () => {
            calls++;
            return stream();
          },
          IRIS_SLOT0_PROFILE,
          level,
          preset,
        ).geometry.dispose();
        rngCalls[`${level}/${preset}`] = calls;
      }
    }
    assertRngLedgerAgainstBaseline('iris', rngCalls);
  }, 60000);

  it(`rng 账目派生算术复算（模块头确定性纪律条的结构展开——任何一环计数改动即红）：2 全株〔株高 1 + 基相 1〕+ fanCount×3〔方位/基盘/展开角〕+ fanCount×fanLeafCount×5〔叶角/宽/长/滚转/变奏〕+ scapeCount×〔1 葶高 + 2×segs 葶游走 + branchCount×(3 侧枝 + 2×segs 游走 + 6 苞) + caulineLeafCount×6 + bractCountMain×6 主苞〕= ${RNG_CALLS_LOCK}`, () => {
    const p = IRIS_SLOT0_PROFILE;
    const derived =
      2 +
      p.fanCount * 3 +
      p.fanCount * p.fanLeafCount * 5 +
      p.scape.scapeCount *
        (1 +
          2 * p.scape.segs +
          p.scape.branchCount * (3 + 2 * p.scape.segs + 6) +
          p.scape.caulineLeafCount * 6 +
          IRIS_SCAPE_FLOWER_PARAMS.bractCountMain * 6);
    expect(derived, 'rng 派生算术应 = 探针快照（花位/俯角/壳卡身份全零 rng——派生式不含它们的根据）').toBe(RNG_CALLS_LOCK);
  }, 30000);

  it(`冻结接口：IRIS_FLOWER_CARD_W_MID = 0.12（花径主锚 0.10 + billboard 余量 0.02——3b 方案 A 横向归一分母单源，禁双写）+ IRIS_CARD_V_DOMAINS 四域常量（阈值 3.0 / 6.0 / 7.0——管域 [6.0, 6.97] 锚 shared barkEmit 皮域原生同址〔D49 #4 禁改写〕）`, () => {
    expect(IRIS_FLOWER_CARD_W_MID, '冻结接口 1——派遣简报冻结名与值').toBeCloseTo(0.12, 10);
    expect(IRIS_FLOWER_CARD_W_MID, '花径主锚 0.10 + 余量 0.02 的算术基（FRPS「直径约10厘米」志书主锚）').toBeCloseTo(0.1 + 0.02, 10);
    expect(IRIS_CARD_V_DOMAINS, '冻结接口 2——四域卡组 v 域分配常量').toEqual({
      fanLeaf: { vBase: 0.0, vTip: 2.97 },
      scapeCard: { vBase: 3.0, vTip: 5.95 },
      tube: { vBase: 6.0, vTip: 6.97 },
      flower: { vBase: 7.0, vTip: 9.95 },
    });
  }, 30000);
});

describe('参数面自检（config 模块头摘要 vs 数据行一致——笔误拦截〔012.1 childPlan 笔误实证同型〕）', () => {
  it('拓扑账目展开：fan 叶 35 = fanCount 5 × fanLeafCount 7；葶系统 = 葶 3 × [葶管 1 + 侧枝 2 + 茎生叶 2 + 主苞 2 + 侧枝苞 2 + 花 6]；卡面 71 + 管 9；花 6/葶 = 主苞 2×2 + 侧枝 2×1×1（着花公式结构计数）', () => {
    const p = IRIS_SLOT0_PROFILE;
    const f = IRIS_SCAPE_FLOWER_PARAMS;
    expect(p.fanCount * p.fanLeafCount, 'fan 叶卡 = fanCount × fanLeafCount（fan 即结构——无密度采样）').toBe(FAN_LEAF_CARDS);
    expect(p.scape.scapeCount, '葶数 = 3（丛簇单元「花葶 2–4」中位工程定档）').toBe(3);
    const flowersPerScape = f.bractCountMain * f.flowersPerBractMain + p.scape.branchCount * f.bractCountBranch * f.flowersPerBractBranch;
    expect(flowersPerScape, '每葶花数 = 6（主轴 2 苞 × 2 花 + 侧枝 2 × 1 苞 × 1 花——单葶系统典型 3–8 朵中位）').toBe(6);
    expect(
      FAN_LEAF_CARDS + p.scape.scapeCount * (p.scape.caulineLeafCount + f.bractCountMain + p.scape.branchCount * f.bractCountBranch + flowersPerScape),
      '全丛簇卡面 = fan 叶 35 + 茎生叶 6 + 苞片 12 + 花 18 = 71（模块头摘要）',
    ).toBe(SCAPE_CARD_TOTAL);
    expect(p.scape.scapeCount * (1 + p.scape.branchCount), '管账 = 葶 3 × (葶管 1 + 侧枝管 2) = 9（模块头摘要）').toBe(TUBE_COUNT);
    expect(p.scape.radial * p.scape.segs * 2, '单管面 = radial 5 × segs 4 × 2 = 40（radial/segs 同拓扑侧枝管）').toBe(40);
  }, 30000);

  it('heightDomain 8 槽 ⊆ 园艺带 [0.30, 0.45]（NC State Dimensions 高幅同带 Verified 单源——config 域主窗）；slot-0 域中值 = 锚 0.39', () => {
    for (const p of IRIS_SHAPE_PROFILES) {
      expect(p.heightDomain[0]!, '域下界应 ≥ 园艺带下界 0.30').toBeGreaterThanOrEqual(0.3);
      expect(p.heightDomain[0]! + p.heightDomain[1]!, '域上界应 ≤ 园艺带上界 0.45').toBeLessThanOrEqual(0.45);
    }
    const p0 = IRIS_SLOT0_PROFILE;
    expect(p0.heightDomain[0]! + p0.heightDomain[1]! / 2, 'slot-0 域中值 = 锚 ≈0.39m（庭园栽培中龄丛簇盛花个体）').toBeCloseTo(0.39, 10);
  }, 30000);

  it('结构计数类跨槽恒等（fanCount/fanLeafCount/scape 计数组逐位同 slot-0——伪差异禁止；面数与 rng 消费次数恒等的结构性保证）+ 叶身份类（leafAspect 域）跨槽恒等 + preset 维零 profile 字段（schema 封闭——双卡 rng 恒等的结构性保证）；葶高比率域 = 连续差异轴（slot-3/4 叶:葶比例轴覆写——非计数位）', () => {
    const p0 = IRIS_SLOT0_PROFILE;
    for (const p of IRIS_SHAPE_PROFILES) {
      expect(p.fanCount, 'fanCount 槽间恒等').toBe(p0.fanCount);
      expect(p.fanLeafCount, 'fanLeafCount 槽间恒等').toBe(p0.fanLeafCount);
      // scape 计数类逐位（scapeHeightMin/Span = 连续差异轴〔slot-3 叶盛下压 / slot-4
      // 葶盛抬升〕——非计数位，不在恒等断言内）
      expect(p.scape.scapeCount, 'scapeCount 槽间恒等').toBe(p0.scape.scapeCount);
      expect(p.scape.branchCount, 'branchCount 槽间恒等').toBe(p0.scape.branchCount);
      expect(p.scape.caulineLeafCount, 'caulineLeafCount 槽间恒等').toBe(p0.scape.caulineLeafCount);
      expect(p.scape.branchT, 'branchT 采样序列槽间恒等').toEqual(p0.scape.branchT);
      expect(p.scape.caulineLeafT, 'caulineLeafT 采样序列槽间恒等').toEqual(p0.scape.caulineLeafT);
      expect(p.scape.radial, 'radial 槽间恒等（面数档）').toBe(p0.scape.radial);
      expect(p.scape.segs, 'segs 槽间恒等（面数档）').toBe(p0.scape.segs);
      expect(p.leafAspectMin, '叶长宽比域（叶身份类）槽间恒等——剑形纵长主形带 12.5–15.0').toBe(p0.leafAspectMin);
      expect(p.leafAspectSpan).toBe(p0.leafAspectSpan);
      expect((p as { preset?: unknown }).preset, '槽 profile 不含 preset 寻址路径（preset 维零契约字段——HerbShapeProfile schema 封闭）').toBeUndefined();
    }
    // 葶高比率连续差异轴真实消费：slot-3 叶盛端下压 < slot-0 < slot-4 葶盛端抬升
    expect(IRIS_SHAPE_PROFILES[3]!.scape.scapeHeightMin, 'slot-3 叶盛端葶高域下压（fan 尺度大 + 葶低——叶:葶比例轴）').toBeLessThan(p0.scape.scapeHeightMin);
    expect(IRIS_SHAPE_PROFILES[4]!.scape.scapeHeightMin, 'slot-4 葶盛端葶高域抬升（fan 尺度小 + 葶高）').toBeGreaterThan(p0.scape.scapeHeightMin);
  }, 30000);
});

describe('拓扑账目（几何实测 vs 模块头摘要——结构性上限 = 实测值：全结构位无存活过滤）', () => {
  it(`slot-0 High default 实测：fan ${FAN_LEAF_CARDS} / 茎生叶 ${CAULINE_CARDS} / 苞片 ${BRACT_CARDS} / 花 ${FLOWER_CARDS} / 管面 ${TUBE_TRIS_HIGH}（9 管 × 40）；卡面 ${SCAPE_CARD_TOTAL}；总面 ${TOTAL_HIGH_DEFAULT}；恰 2 组（管 0 / 卡 1——D15 免组膨胀）+ 组账守恒`, () => {
    const p = IRIS_SLOT0_PROFILE;
    const r = buildTracked(SEED0);
    expect(r.stats.fanLeafCards, 'fan 叶卡实测应 = fanCount × fanLeafCount').toBe(FAN_LEAF_CARDS);
    expect(r.stats.caulineLeafCards, '茎生叶卡实测应 = 葶 3 × 2').toBe(CAULINE_CARDS);
    expect(r.stats.bractCards, '苞片卡实测应 = 葶 3 × (主苞 2 + 侧枝苞 2)').toBe(BRACT_CARDS);
    expect(r.stats.flowerCards, '花卡实测应 = 葶 3 × 6（1 卡 = 1 朵）').toBe(FLOWER_CARDS);
    expect(
      r.stats.fanLeafCards + r.stats.caulineLeafCards + r.stats.bractCards + r.stats.flowerCards,
      '全丛簇卡面应 = 71（模块头摘要）',
    ).toBe(SCAPE_CARD_TOTAL);
    expect(r.stats.tubeTriangles, '管面实测应 = 9 × radial×segs×2').toBe(TUBE_TRIS_HIGH);
    expect(r.geometry.groups, '恰 2 组（管 0 / 卡 1——materialIndex 契约序）').toHaveLength(2);
    expect(r.geometry.groups[0]!.materialIndex).toBe(0);
    expect(r.geometry.groups[1]!.materialIndex).toBe(1);
    expect(r.geometry.groups[0]!.count / 3, '组 0 三角 = 纯管拓扑').toBe(TUBE_TRIS_HIGH);
    expect(r.geometry.groups[1]!.count / 3, '组 1 三角 = 卡面 71 × 2').toBe(SCAPE_CARD_TOTAL * 2);
    expect(r.stats.tubeTriangles + SCAPE_CARD_TOTAL * 2, 'High 总面 = 502（模块头拓扑预算）').toBe(TOTAL_HIGH_DEFAULT);
    expect(p.scape.radial * p.scape.segs * 2 * TUBE_COUNT, '管面拓扑展开复算应 = 实测（笔误拦截）').toBe(TUBE_TRIS_HIGH);
  }, 30000);

  it(`双卡差分账目（葶系统全链路由关闭型）：default.卡面 71 = foliage.卡面 35 + 葶系统卡面 36（茎生叶 6 + 苞片 12 + 花 18——结构性差分账目）；foliage 管组空（count 0 组仍在——D15）+ tubeTriangles 0 + flowerCards 0；双卡 geometry 互异（**总面互异型**——default 502 vs foliage 70，vs 灌木置换守恒型的差分记档）；双卡 fan 叶卡 XZ 逐位相等（fan 场不读 preset——常绿宿存叶扇恒全）`, () => {
    const d = buildTracked(SEED0, IRIS_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, IRIS_SLOT0_PROFILE, 'foliage');
    const dCards = d.stats.fanLeafCards + d.stats.caulineLeafCards + d.stats.bractCards + d.stats.flowerCards;
    const fCards = f.stats.fanLeafCards + f.stats.caulineLeafCards + f.stats.bractCards + f.stats.flowerCards;
    expect(fCards, 'foliage 卡面应 = fan 叶 35（葶系统全链关闭）').toBe(FAN_LEAF_CARDS);
    expect(fCards, '对账不变量：foliage.卡面 35 = default.卡面 71 − 葶系统卡面 36').toBe(dCards - (CAULINE_CARDS + BRACT_CARDS + FLOWER_CARDS));
    expect(f.stats.tubeTriangles, 'foliage 管组应空（葶系统全链路由关闭——候选足额生成消费 rng 后不发射）').toBe(0);
    expect(f.stats.flowerCards, 'foliage 恒零花卡（结构性保证）').toBe(0);
    expect(f.geometry.groups[0]!.count, 'foliage 组 0 应 count 0（空管组仍在——D15 免组膨胀）').toBe(0);
    expect(f.geometry.groups, 'foliage 应仍恰 2 组（空组保留）').toHaveLength(2);
    expect(d.geometry.getAttribute('position').array, '双卡 geometry 应互异（卡内容分源——presetSplitsGeometry 行为面）').not.toEqual(
      f.geometry.getAttribute('position').array,
    );
    expect(
      d.stats.tubeTriangles + dCards * 2,
      'default 总面 = 502',
    ).toBe(TOTAL_HIGH_DEFAULT);
    expect(f.stats.tubeTriangles + fCards * 2, 'foliage 总面 = 70（双卡总面互异型——葶系统关闭的结构性差分）').toBe(FAN_LEAF_CARDS * 2);
    // 族级双卡断言（herbFamilyHarness——position 互异 + parity 互异型 + scapeClosesAtAlt
    // 管面/花卡恒 0；期望值 = 基线 dualCard 行）
    const dPos = d.geometry.getAttribute('position').array as ArrayLike<number>;
    const fPos = f.geometry.getAttribute('position').array as ArrayLike<number>;
    const positionsDiffer = dPos.length !== fPos.length || Array.from(dPos).some((v, i) => v !== fPos[i]);
    assertDualCardAgainstBaseline('iris', {
      totalDefault: d.stats.tubeTriangles + dCards * 2,
      totalAlt: f.stats.tubeTriangles + fCards * 2,
      positionsDiffer,
      tubeAlt: f.stats.tubeTriangles,
      flowerCardsAlt: f.stats.flowerCards,
    });
    // fan 叶卡 XZ 逐位相等：双卡 fan 场同 rng 流同决策（消费后映射不动 fan 叶）
    const cardXZ = (result: IrisGeometryResult, domainMax: number): string[] => {
      const pos = result.geometry.getAttribute('position');
      const uv = result.geometry.getAttribute('uv');
      const card = result.geometry.groups[1]!;
      const keys: string[] = [];
      for (let base = card.start; base < card.start + card.count; base += 6) {
        if (uv.array[base * 2 + 1]! >= domainMax) continue; // 只取 fan 叶域（v < 3.0——葶系统卡 vBase = 3.0 恰在阈上）
        const nums: number[] = [];
        for (let v = 0; v < 6; v++) nums.push(pos.array[(base + v) * 3]!, pos.array[(base + v) * 3 + 2]!);
        keys.push(nums.join(','));
      }
      return keys;
    };
    expect(cardXZ(d, 3.0), 'default fan 叶域块计数应 = 35').toHaveLength(FAN_LEAF_CARDS);
    expect(cardXZ(f, 3.0), 'foliage fan 叶域块计数应 = 35').toHaveLength(FAN_LEAF_CARDS);
    expect(cardXZ(d, 3.0), '双卡 fan 叶卡 XZ 应逐位相等（fan 场不读 preset——同 rng 流同决策）').toEqual(cardXZ(f, 3.0));
  }, 30000);
});

describe('fan/葶发射确定性（根状茎丛簇 + rank 错位葶分配——第四参考系骨架语言断言面）', () => {
  it('5 fan 基盘丛发射：fan 数 = fanCount 5、方位全圆覆盖（max 方位间隙 < π——均分基相 + clumpAsymmetry 抖动）、originR ≤ fanBaseRadius×totalHeight、展开角 ⊂ [72°, 98°]（工程定档域）、包络半径 > 0.02（真包络——自基点最远叶尖）', () => {
    const { stats } = buildTracked(SEED0);
    const p = IRIS_SLOT0_PROFILE;
    expect(stats.fans, 'fan 数应 = fanCount（根状茎二歧分枝丛簇拓扑基）').toHaveLength(p.fanCount);
    const azimuths: number[] = [];
    for (const fan of stats.fans) {
      expect(fan.originR, `fan 基点半径应 ≤ fanBaseRadius×totalHeight（基盘圆域内散布——近心密集）`).toBeLessThanOrEqual(
        p.fanBaseRadius * stats.totalHeight + 1e-9,
      );
      expect(fan.spreadDeg, `fan 展开角 ${fan.spreadDeg} 应 ⊂ 域 [${p.fanSpreadMin}, ${p.fanSpreadMin + p.fanSpreadSpan}]（equitant 2 列成扇的开展带）`).toBeGreaterThanOrEqual(p.fanSpreadMin - 1e-9);
      expect(fan.spreadDeg).toBeLessThanOrEqual(p.fanSpreadMin + p.fanSpreadSpan + 1e-9);
      expect(fan.radius, 'fan 包络半径应 > 0.02 下界（真包络派生基）').toBeGreaterThan(0.02);
      azimuths.push(((fan.azDeg % 360) + 360) % 360);
    }
    azimuths.sort((a, b) => a - b);
    let maxGap = azimuths[0]! + 360 - azimuths[azimuths.length - 1]!;
    for (let i = 1; i < azimuths.length; i++) maxGap = Math.max(maxGap, azimuths[i]! - azimuths[i - 1]!);
    expect(maxGap, 'fan 方位应全圆覆盖（max 间隙 < 180°）').toBeLessThan(180);
    expect(stats.totalHeight, '涌现整株高应 ⊂ heightDomain 域').toBeGreaterThanOrEqual(p.heightDomain[0]!);
    expect(stats.totalHeight).toBeLessThanOrEqual(p.heightDomain[0]! + p.heightDomain[1]! + 1e-9);
  }, 30000);

  it(`葶系统 rank 错位选取（零 rng 确定性规则）：3 葶 fanIndex = ${RANK_FAN_INDICES.join(', ')}（(s×(⌊5/3⌋+1))%5——葶分配不消费 rng 的结构性保证）；葶高 ⊂ [0.74, 0.94]×totalHeight（近等高竖线穿插域）；每葶侧枝 2 + 花 6（着花公式结构计数）`, () => {
    const { stats } = buildTracked(SEED0);
    const p = IRIS_SLOT0_PROFILE;
    expect(stats.scapes, '葶数应 = scapeCount 3').toHaveLength(p.scape.scapeCount);
    stats.scapes.forEach((scape, s) => {
      expect(scape.fanIndex, `葶 ${s} fan 绑定应 = rank 错位确定性选取 ${(s * (Math.floor(p.fanCount / p.scape.scapeCount) + 1)) % p.fanCount}（零 rng——不消费 rng 的确定性规则）`).toBe(RANK_FAN_INDICES[s]);
      expect(scape.height, `葶 ${s} 高应 ⊂ [${p.scape.scapeHeightMin}, ${p.scape.scapeHeightMin + p.scape.scapeHeightSpan}]×totalHeight（近等高语义域）`).toBeGreaterThanOrEqual(p.scape.scapeHeightMin * stats.totalHeight - 1e-9);
      expect(scape.height).toBeLessThanOrEqual((p.scape.scapeHeightMin + p.scape.scapeHeightSpan) * stats.totalHeight + 1e-9);
      expect(scape.branches, `葶 ${s} 侧枝数应 = branchCount 2（无递归一次性二歧位）`).toBe(p.scape.branchCount);
      expect(scape.flowers, `葶 ${s} 花数应 = 6（主苞 2×2 + 侧枝 2×1×1——着花公式）`).toBe(6);
    });
  }, 30000);

  it('clusters 簇表（canopy 收割兼容面——BroadleafClusterStatsRecord 同构）：5 行、attach = fan 基点、dir 水平单位向（dirY = 0）、radius = fan 包络；**跨档跨卡恒等**（fan 场生成不读 preset/档位——六组合 fans/scapes/clusters/totalHeight 逐位全等）', () => {
    const base = buildTracked(SEED0);
    expect(base.stats.clusters, '簇表行数应 = fan 数（fan 场扁平形态）').toHaveLength(base.stats.fans.length);
    for (let i = 0; i < base.stats.clusters.length; i++) {
      const c = base.stats.clusters[i]!;
      const fan = base.stats.fans[i]!;
      expect(Math.hypot(c.attachX - fan.originR * Math.cos((fan.azDeg * Math.PI) / 180), c.attachZ - fan.originR * Math.sin((fan.azDeg * Math.PI) / 180)), '簇 attach 应 = fan 基点').toBeLessThan(1e-6);
      expect(c.dirY, '簇方向应水平（fan 外向——dirY = 0）').toBe(0);
      expect(Math.abs(Math.hypot(c.dirX, c.dirZ) - 1), '簇方向应为单位向量').toBeLessThan(1e-9);
      expect(c.radius, '簇半径应 = fan 真包络').toBeCloseTo(fan.radius, 9);
    }
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, IRIS_SLOT0_PROFILE, preset, level);
        expect(r.stats.fans, `${level}/${preset} fan 场应跨档跨卡恒等`).toEqual(base.stats.fans);
        expect(r.stats.scapes, `${level}/${preset} 葶场应跨档跨卡恒等（候选生成不读 preset/档位——发射省略不省略生成）`).toEqual(base.stats.scapes);
        expect(r.stats.clusters, `${level}/${preset} 簇表应跨档跨卡恒等（canopy 收割面一致性）`).toEqual(base.stats.clusters);
        expect(r.stats.totalHeight, `${level}/${preset} 整株高应跨档跨卡恒等`).toBeCloseTo(base.stats.totalHeight, 12);
      }
    }
  }, 60000);
});

describe('uv 四域契约与顶点属性（冻结接口 2——fan 叶 [0.0,2.97] ∥ 葶系统卡 [3.0,5.95] ∥ 管 [6.0,6.97] ∥ 花卡 [7.0,9.95]，阈值 3.0/6.0/7.0；花卡 u = 卡心横向锚 s_c = aLeafRand 同值——014.10R）', () => {
  /** 6 顶点卡横向空间坐标期望布局（emitCardSpatial 顶点流 r0 r1 t1 | r0 t1 t0） */
  const U_LAYOUT = [0, 1, 1, 0, 1, 0] as const;
  it('default High 卡组按 v 分流：fan 叶块 v ⊂ [0.0, 2.97] + u = 横向空间坐标 {0,1}（族级跨族契约）；葶系统卡块（茎生叶 + 苞片）v ⊂ [3.0, 5.95] + u = 横向空间坐标；花卡块 v ⊂ [7.0, 9.95] + **u = 卡心横向锚 s_c = aLeafRand 同值（signed 实数 6 顶点同值）**；域间隙 (2.97,3.0)/(5.95,6.0)/(6.97,7.0) 零几何；卡内 v 根→尖单调；管组 v ⊂ [6.0, 6.97]', () => {
    const r = buildTracked(SEED0);
    const dom = IRIS_CARD_V_DOMAINS;
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const card = r.geometry.groups[1]!;
    let fanBlocks = 0;
    let scapeBlocks = 0;
    let flowerBlocks = 0;
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const vRoot = uv.array[base * 2 + 1]!;
      const vTip = uv.array[(base + 2) * 2 + 1]!;
      if (vTip <= vRoot) bad++; // 卡内 v 根→尖单调（全卡种同律）
      const cardRand = rand.array[base]!;
      const isFlower = vRoot >= 7.0;
      const isScape = vRoot >= 3.0 && vRoot < 6.0;
      for (let k = 0; k < 6; k++) {
        const u = uv.array[(base + k) * 2]!;
        const v = uv.array[(base + k) * 2 + 1]!;
        if (rand.array[base + k]! !== cardRand) bad++; // aLeafRand 同卡同值
        if (isFlower) {
          if (v < dom.flower.vBase - 1e-6 || v > dom.flower.vTip + 1e-6) bad++; // 花卡域
          if (Math.abs(u - cardRand) > 1e-9) bad++; // u = 卡心横向锚 s_c（014.10R 同值双消费）
        } else if (isScape) {
          if (v < dom.scapeCard.vBase - 1e-6 || v > dom.scapeCard.vTip + 1e-6) bad++; // 葶系统卡域
          if (cardRand < 0 || cardRand >= 1) bad++; // 绿剑卡 rand ∈ [0,1)
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++; // u = 横向空间坐标
        } else {
          if (v < dom.fanLeaf.vBase - 1e-6 || v > dom.fanLeaf.vTip + 1e-6) bad++; // fan 叶域
          if (cardRand < 0 || cardRand >= 1) bad++;
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++;
        }
      }
      if (isFlower) flowerBlocks++;
      else if (isScape) scapeBlocks++;
      else fanBlocks++;
    }
    expect(bad, '卡组四域/u 语义/aLeafRand 契约应全量成立（任何域间隙或语义混用即红）').toBe(0);
    expect(fanBlocks, 'fan 叶块计数应 = stats.fanLeafCards').toBe(r.stats.fanLeafCards);
    expect(scapeBlocks, '葶系统卡块计数应 = 茎生叶 + 苞片').toBe(r.stats.caulineLeafCards + r.stats.bractCards);
    expect(flowerBlocks, '花卡块计数应 = stats.flowerCards').toBe(r.stats.flowerCards);
    const tube = r.geometry.groups[0]!;
    let tubeVerts = 0;
    let tubeBad = 0;
    for (let i = tube.start; i < tube.start + tube.count; i++) {
      const v = uv.array[i * 2 + 1]!;
      if (v < dom.tube.vBase - 1e-6 || v > dom.tube.vTip + 1e-6) tubeBad++;
      tubeVerts++;
    }
    expect(tubeVerts, '管组顶点数应 = 管面 × 3').toBe(r.stats.tubeTriangles * 3);
    expect(tubeBad, '管组 v 应全 ⊂ [6.0, 6.97]（emitBarkDomainTube 皮域原生同址——D49 #4 禁改写；与卡域阈值 6.0/7.0 严格隔离）').toBe(0);
  }, 30000);

  it('foliage High 卡组全 fan 叶域（零葶系统/花卡块——葶系统全链关闭的结构性保证）', () => {
    const r = buildTracked(SEED0, IRIS_SLOT0_PROFILE, 'foliage');
    const uv = r.geometry.getAttribute('uv');
    const card = r.geometry.groups[1]!;
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) bad++;
      }
    }
    expect(bad, 'foliage 卡组应全 ⊂ fan 叶域 [0.0, 2.97]').toBe(0);
  }, 30000);

  it('aLeafRand fan/葶系统卡 ∈ [0,1) ∥ 花卡 = signed 锚不定域（同值双消费——014.10R）；aBend 卡内根→尖非降（emitCardSpatial 家族公式）；管组 aLeafRand/aBend 恒 0；aSeed 零提供 + 属性集恰五（merge 一致性）', () => {
    const r = buildTracked(SEED0);
    const bend = r.geometry.getAttribute('aBend');
    const rand = r.geometry.getAttribute('aLeafRand');
    const uv = r.geometry.getAttribute('uv');
    const card = r.geometry.groups[1]!;
    let badBend = 0;
    let badRand = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) badBend++;
      const vRoot = uv.array[base * 2 + 1]!;
      if (vRoot < 7.0 && (rand.array[base]! < 0 || rand.array[base]! >= 1)) badRand++; // 非花卡 rand ∈ [0,1)（花卡 = signed 锚不定域）
    }
    expect(badBend, '卡内 aBend 应根→尖非降').toBe(0);
    expect(badRand, 'fan/葶系统卡 aLeafRand 应 ∈ [0,1)（花卡 signed 锚除外）').toBe(0);
    const tube = r.geometry.groups[0]!;
    let badZero = 0;
    for (let i = tube.start; i < tube.start + tube.count; i++) {
      if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
    }
    expect(badZero, '管组 aLeafRand/aBend 应恒 0').toBe(0);
    expect(r.geometry.getAttribute('aSeed'), 'aSeed 属性应不存在（几何零提供——实例级归 Runtime/D20.4）').toBeUndefined();
    for (const attr of ['position', 'normal', 'uv', 'aLeafRand', 'aBend'] as const) {
      expect(r.geometry.getAttribute(attr), `属性 ${attr} 应存在（merge 属性集一致——恰五）`).toBeTruthy();
    }
  }, 30000);

  it('卡三角形绕向与法线一致：全卡种（fan 叶/茎生叶/苞片/花卡）两三角 winding·normal = +1（014.10 修复轮右手基惯例回归锁——swordCardOf normal = side × dir / 花卡 w × l = axis 同律）', () => {
    const r = buildTracked(SEED0);
    const pos = r.geometry.getAttribute('position');
    const nrm = r.geometry.getAttribute('normal');
    const card = r.geometry.groups[1]!;
    let blocks = 0;
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      blocks++;
      for (const [a, b, c] of [[0, 1, 2], [3, 4, 5]] as const) {
        const ax = pos.array[(base + a) * 3]!;
        const ay = pos.array[(base + a) * 3 + 1]!;
        const az = pos.array[(base + a) * 3 + 2]!;
        const e1x = pos.array[(base + b) * 3]! - ax;
        const e1y = pos.array[(base + b) * 3 + 1]! - ay;
        const e1z = pos.array[(base + b) * 3 + 2]! - az;
        const e2x = pos.array[(base + c) * 3]! - ax;
        const e2y = pos.array[(base + c) * 3 + 1]! - ay;
        const e2z = pos.array[(base + c) * 3 + 2]! - az;
        const wx = e1y * e2z - e1z * e2y;
        const wy = e1z * e2x - e1x * e2z;
        const wz = e1x * e2y - e1y * e2x;
        const len = Math.hypot(wx, wy, wz) || 1;
        const dot =
          (wx * nrm.array[(base + a) * 3]! + wy * nrm.array[(base + a) * 3 + 1]! + wz * nrm.array[(base + a) * 3 + 2]!) / len;
        if (dot <= 0.99) bad++;
      }
    }
    expect(blocks, '卡块总数应 = 卡面 71').toBe(SCAPE_CARD_TOTAL);
    expect(bad, '全卡种两三角 winding·normal 应恒 +1（绕向反转回归锁）').toBe(0);
  }, 30000);
});

describe('贴地契约（原点 = 底部中心）', () => {
  it('minY 三档 × 双卡六组合全 0（minY 精确贴地平移语义不随档与卡源变化）', () => {
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, IRIS_SLOT0_PROFILE, preset, level);
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 60000);
});
