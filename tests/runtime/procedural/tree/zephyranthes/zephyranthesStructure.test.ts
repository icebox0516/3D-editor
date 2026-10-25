/**
 * tests/runtime/procedural/tree/zephyranthes/zephyranthesStructure.test.ts ——
 * 葱兰草本株型结构真实性测试（T015.5 Step 3a——分件组织对称 ophiopogon/hosta
 * Structure 先例；**族级断言走 herbFamilyHarness（T015.1h）**〔D49 #4：族级
 * Harness 存在时禁逐成员复制族级断言——确定性 / rng 六组合恒等 / 双卡互异与
 * parity 由 harness 承载（期望值唯一源 = herb-engineering-baseline.json
 * zephyranthes 行——本 Step 实测回填），本件保留葱兰资产语义面〕）。本地
 * 快照 = Step 3a 探针实测 2026-10-26；规范种子 morphSeedOf。
 *
 * 断言面（**地被/草本族第五成员——轻轨常轨第三例（D46）：单葶单花着生谱
 * 族内新端〔solitary 1 花/葶〕+ 近等高-微高出葶高域〔0.78-1.00×h〕+ 裸葶
 * caulineLeafCount 0 谱位第三例 + 纯总状 branchCount 0 零值谱位第四例 +
 * 细线形近圆柱叶 aspect 60-100 偏宽端〔oph 同谱位第二数据点〕+ 白花第二例
 * 〔hosta 首例后〕+ 褐红总苞卡〔族内首个非绿苞片色锚〕**）：
 * - 确定性：同 seed 同 profile 同 preset 两次构建全属性逐位相等、stats 全等
 *   （双卡各锁）；profile 缺省 = slot-0 显式逐位一致；
 * - **双卡 × 三档 rng 消费六组合恒等 214**（zephyranthesShapeProfile 模块头
 *   设计①②③④的测试锁——骨架全程不读 preset + 档位只改发射 + 葶分配互素
 *   步进零 rng + 花位/总苞位零 rng 派生〔**开幅态无人口门**——全花位恒开，
 *   bloomOpenCount 门类整类 absence，hosta 夜开门的零位〕；派生算术复算见
 *   测试内公式）；
 * - **冻结接口**：ZEPHYRANTHES_FLOWER_CARD_W_MID = 0.054（开幅主锚 0.045 +
 *   billboard 余量 0.009〔20% 档——iris 0.10+0.02 / hem 0.105+0.02 / hosta
 *   0.115+0.02 / oph 果 0.0075+0.0015 同构算术〕——3b 横向归一分母单源）
 *   + ZEPHYRANTHES_CARD_V_DOMAINS 四域常量（阈值 3.0 / 6.0 / 7.0 族先例
 *   同构——管域 [6.0, 6.97] 锚 shared barkEmit 皮域同址 D49 #4；**与 3b 侧
 *   re-export 值逐位一致——合并对账位①②**）；
 * - **参数面自检（config 模块头摘要 vs 数据行一致——笔误拦截）**：fan 叶
 *   25 = fanCount 5 × fanLeafCount 5；葶系统 = 葶 6 × [葶管 1 + 总苞 1 +
 *   花 1]；卡面 37 + 管 6 的账目展开；heightDomain 8 槽 ⊆ 园艺带 [0.15,
 *   0.30]；结构计数类跨槽恒等；preset 维零 profile 字段（schema 封闭）；
 * - **拓扑账目（几何实测 vs 模块头摘要）**：slot-0 High default 实测 fan
 *   25 / 茎生叶 0（**裸葶**）/ 总苞 6 / 花 6（**全花位恒开——无人口门**）/
 *   管面 144（6 管 × radial 4 × segs 3 × 2）；卡面 37；恰 2 组（管 0 /
 *   卡 1——D15）；组账守恒；双卡差分账目：default.卡面 37 = foliage.卡面
 *   25 + 葶系统卡面 12（总苞 6 + 花 6——结构性差分；foliage 管组空 count 0
 *   组仍在；双卡 position 互异；双卡 fan 叶卡 XZ 逐位相等——fan 场不读
 *   preset）；
 * - **本资产新增语义（iris/hem/oph/hosta 无位）**：①单葶单花 solitary +
 *   葶拓扑三零值最简（每葶花数恒 1 + branches 恒 0 + 茎生叶卡恒 0——着花
 *   谱族内最简端的账目面）②**总苞位 = 花下葶顶段**（总苞卡顶 < 同葶花卡
 *   心——生成序配对〔baked 序保持生成序：inv(s)/flower(s) 交替〕；佛焰苞
 *   鞘位包葶顶的结构性涌现）③**花面轴直立-微外倾**（花卡法线垂向分量
 *   ≥ 0.9——flowerPitchDeg 15° 工程档 ⇒ normal.y = cos15° ≈ 0.966；vs
 *   hosta 35° 平展外斜端的谱位差分）④微弯近直立（fan 叶丛顶 /
 *   totalHeight ⊂ [1.08, 1.28]——细线肉质叶近直立微弯拱的涌现带，叶顶与
 *   葶顶共构包络上沿）；
 * - fan/葶发射确定性：5 fan 方位全圆覆盖 + originR ≤ fanBaseRadius×
 *   totalHeight + 展开角 ⊂ 域；6 葶互素步进选取 fanIndex = [0,3,1,4,2,0]
 *   （(s×3)%5——零 rng 确定性规则；**6 葶 > 5 fan 一档复用**：fan 0 承双葶
 *   〔葶 0/5〕——雨后多轮开花读向）+ 葶高 ⊂ [0.78, 1.00]×totalHeight
 *   （近等高-微高出域）+ 每葶侧枝 0 / 花 1（着花公式结构计数）；
 * - clusters 簇表（canopy 收割兼容面）5 行 + attach=origin + dir 水平单位向
 *   + **跨档跨卡恒等**（fan 场不读 preset/档位）；
 * - uv 四域契约（冻结接口 2）：fan 叶域 [0.0, 2.97] ∥ 葶系统卡域 [3.0,
 *   5.95]（**总苞单卡种**——裸葶无茎生叶卡位）∥ 管域 [6.0, 6.97] ∥ 花卡
 *   域 [7.0, 9.95]（u = 卡心横向锚 s_c——signed 实数 = aLeafRand 同值双
 *   消费，014.10R 单朵卡心锚定第十资产）；域间隙零几何；卡内 v 根→尖单调；
 *   管组 aLeafRand/aBend 恒 0；绕向 winding·normal = +1；
 * - 贴地：minY 三档 × 双卡六组合全 0。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildZephyranthesGeometry } from '../../../../../src/runtime/procedural/tree/zephyranthes/zephyranthesGeometry';
import type { ZephyranthesGeometryResult } from '../../../../../src/runtime/procedural/tree/zephyranthes/zephyranthesGeometry';
import {
  ZEPHYRANTHES_CARD_V_DOMAINS,
  ZEPHYRANTHES_FLOWER_CARD_W_MID,
} from '../../../../../src/runtime/procedural/tree/zephyranthes/zephyranthesGeometry';
import {
  ZEPHYRANTHES_SCAPE_FLOWER_PARAMS,
  ZEPHYRANTHES_SHAPE_PROFILES,
  ZEPHYRANTHES_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/zephyranthes/zephyranthesShapeProfile';
import type { ZephyranthesCardPresetId } from '../../../../../src/runtime/procedural/tree/zephyranthes/zephyranthesShapeProfile';
import type { HerbShapeProfile } from '../../../../../src/runtime/procedural/tree/herb/herbShapeProfile';
import {
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertPresetsAgainstBaseline,
  assertRngLedgerAgainstBaseline,
} from '../../../../support/procedural-tree/herbFamilyHarness';

const ASSET_ID = 'asset_herb_zephyranthes';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** slot-0 rng 消费恒等数值（Step 3a 探针实测 2026-10-26——六组合真流闭包逐调用
 *  计数；任何条件跳过消费都违约；结构计数类跨槽恒等 ⇒ 8 槽 48 组合同值〔Slots
 *  分件横扫〕；**花位/总苞位零 rng 派生 + 开幅态无人口门**〔solitary 葶顶直挂
 *  + posHash 零消费 + 门类整类 absence——hosta 夜开 BLOOM_GATE posHash 排序的
 *  零位〕） */
const RNG_CALLS_LOCK = 214;
/** 拓扑账目快照（模块头算术摘要——结构性上限 = 实测值：全结构位无存活过滤） */
const FAN_LEAF_CARDS = 25; // fanCount 5 × fanLeafCount 5
const CAULINE_CARDS = 0; // 裸葶（caulineLeafCount 0——FRPS/FOC 零茎生叶句）
const INVOLUCRUM_CARDS = 6; // 葶 6 × 总苞 1（佛焰苞状蕾鞘——族内最少苞片账目）
const FLOWER_CARDS = 6; // 葶 6 × 花 1（solitary——着花谱族内单花端）
const SCAPE_CARD_TOTAL = 37; // fan 25 + 总苞 6 + 花 6
const TUBE_COUNT = 6; // 葶 6（branchCount 0 无侧枝管——纯总状）
const TUBE_TRIS_HIGH = 144; // 6 × radial 4 × segs 3 × 2（族内最简管拓扑）
const TOTAL_HIGH_DEFAULT = 218; // 37 × 2 + 144
/** 互素步进选取的确定性 fan 绑定序（(s × 3) % 5 = [0,3,1,4,2,0]——零 rng；
 *  stride 3 与 fanCount 5 互素 ⇒ 六葶最大散布绑定〔**6 葶 > 5 fan 一档复用
 *  不可避免**：fan 0 承双葶〔葶 0/5〕——雨后多轮开花读向，hosta 5 葶/4 fan
 *  同型先例；族算式 stride 1 在 5 fan 域恒相邻碰撞的葱兰差分记档见几何模块头〕 */
const RANK_FAN_INDICES = [0, 3, 1, 4, 2, 0];
/** 微弯近直立丛顶带（fan 叶域最高顶点 / totalHeight——探针实测 [1.086, 1.278]；
 *  细线肉质叶 0.72-1.40×h × 近直立微弯折减的涌现带——叶顶与葶顶共构包络
 *  上沿〔近等高带〕；vs 萱草强下弯折减 [0.35, 0.55] 谱位不重叠） */
const CLUMP_TOP_RATIO_BAND: [number, number] = [1.08, 1.28];
/** 葶顶/叶丛最高顶点比带（探针实测 [0.632, 0.918]——近等高-微高出带下沿的
 *  涌现读向：极端叶顶推高丛顶读数 ⇒ 葶顶及叶丛上段〔白花层近叶缘微沉仍可读
 *  ——开幅 4-5cm 大花端〕；vs oph 低出型 [0.25, 0.68] 藏叶下的上段邻接 +
 *  vs hem/hosta 高出型 > 1.3 的明确分离） */
const SCAPE_VS_CLUMP_BAND: [number, number] = [0.62, 0.93];
/** 花面轴垂向分量下限（flowerPitchDeg 15° 直立-微外倾工程档 ⇒ normal.y =
 *  cos15° ≈ 0.9659——直立主向双源 [2][4]；vs hosta 35° 平展外斜端 ≈ 0.82
 *  的谱位差分） */
const FLOWER_NORMAL_Y_MIN = 0.9;

const built: ZephyranthesGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile: HerbShapeProfile = ZEPHYRANTHES_SLOT0_PROFILE,
  preset: ZephyranthesCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): ZephyranthesGeometryResult {
  const result = buildZephyranthesGeometry(mulberry32(seed), profile, level, preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 确定性五属性表提取（冻结接口属性集） */
function attrArraysOf(result: ZephyranthesGeometryResult): Record<string, ArrayLike<number>> {
  const g = result.geometry;
  return {
    position: g.getAttribute('position').array as ArrayLike<number>,
    normal: g.getAttribute('normal').array as ArrayLike<number>,
    uv: g.getAttribute('uv').array as ArrayLike<number>,
    aLeafRand: g.getAttribute('aLeafRand').array as ArrayLike<number>,
    aBend: g.getAttribute('aBend').array as ArrayLike<number>,
  };
}

describe('确定性与双卡 rng 恒等（zephyranthesShapeProfile 模块头设计①②③④——测试锁；葶系统全链路由关闭型双卡 + 花位/总苞位零 rng + 开幅态无人口门）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等（default ∥ foliage 双卡各锁——assertBuildDeterminism 承载）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const a = buildTracked(SEED0, ZEPHYRANTHES_SLOT0_PROFILE, preset);
      const b = buildTracked(SEED0, ZEPHYRANTHES_SLOT0_PROFILE, preset);
      assertBuildDeterminism('zephyranthes', { attrArrays: attrArraysOf(a), stats: a.stats }, { attrArrays: attrArraysOf(b), stats: b.stats });
    }
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildZephyranthesGeometry(mulberry32(SEED0));
    built.push(a);
    const b = buildTracked(SEED0, ZEPHYRANTHES_SLOT0_PROFILE);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 × 三档 rng 消费六组合恒等（本地快照 ${RNG_CALLS_LOCK}——真流包裹闭包逐调用计数；骨架/fan/叶位/葶/总苞/花位候选生成全程不读 preset + 档位只改发射；葶分配互素步进零 rng + 花位/总苞位零 rng 派生 + 开幅态无人口门〔门类整类 absence〕）——恒等与数值锁走 assertRngLedgerAgainstBaseline（herbFamilyHarness，期望值 = 基线 rngLedger）`, () => {
    const rngCalls: Record<string, number> = {};
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        buildZephyranthesGeometry(
          () => {
            calls++;
            return stream();
          },
          ZEPHYRANTHES_SLOT0_PROFILE,
          level,
          preset,
        ).geometry.dispose();
        rngCalls[`${level}/${preset}`] = calls;
      }
    }
    assertRngLedgerAgainstBaseline('zephyranthes', rngCalls);
  }, 60000);

  it(`rng 账目派生算术复算（模块头确定性纪律条的结构展开——任何一环计数改动即红）：2 全株〔株高 1 + 基相 1〕+ fanCount×3〔方位/基盘/展开角〕+ fanCount×fanLeafCount×5〔叶角/宽/长/滚转/变奏〕+ scapeCount×〔1 葶高 + 2×segs 葶游走 + branchCount×(3 侧枝 + 2×segs 游走 + 6 苞) + caulineLeafCount×6 + involucrumCount×5 总苞〕= ${RNG_CALLS_LOCK}（**裸葶 caulineLeafCount 0 + 纯总状 branchCount 0 ⇒ 侧枝/茎生叶位零消费**；花位直挂/总苞位派生/俯仰 15°/壳卡身份全零 rng——派生式不含它们的根据；总苞 5 = 长/方位/倾角/滚转/变奏〔管径单值锚无 span〕）`, () => {
    const p = ZEPHYRANTHES_SLOT0_PROFILE;
    const derived =
      2 +
      p.fanCount * 3 +
      p.fanCount * p.fanLeafCount * 5 +
      p.scape.scapeCount *
        (1 +
          2 * p.scape.segs +
          p.scape.branchCount * (3 + 2 * p.scape.segs + 6) +
          p.scape.caulineLeafCount * 6 +
          ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.involucrumCount * 5);
    expect(derived, 'rng 派生算术应 = 探针快照（花位/总苞位/俯仰/变奏宿主锚/壳卡身份全零 rng——派生式不含它们的根据）').toBe(RNG_CALLS_LOCK);
  }, 30000);

  it(`冻结接口：ZEPHYRANTHES_FLOWER_CARD_W_MID = 0.054（开幅主锚 0.045 + billboard 余量 0.009〔20% 档同构算术——iris/hem/hosta/oph 果四先例〕；3b 横向归一分母单源，禁双写）+ ZEPHYRANTHES_CARD_V_DOMAINS 四域常量（阈值 3.0 / 6.0 / 7.0 族先例同构——管域 [6.0, 6.97] 锚 shared barkEmit 皮域原生同址〔D49 #4 禁改写〕；**与 3b zephyranthesMaterials 侧 re-export 值逐位一致——合并对账位①②**）`, () => {
    expect(ZEPHYRANTHES_FLOWER_CARD_W_MID, '冻结接口 1——派遣简报冻结名与值').toBeCloseTo(0.054, 10);
    expect(ZEPHYRANTHES_FLOWER_CARD_W_MID, '开幅主锚 0.045 + 余量 0.009 的算术基（P2 双读开幅 4-5cm ⊂ NC State 1-2 inches 园艺带上段中值——Spec §2 口径分置记档）').toBeCloseTo(ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.flowerDiameter + 0.009, 10);
    expect(ZEPHYRANTHES_CARD_V_DOMAINS, '冻结接口 2——四域卡组 v 域分配常量').toEqual({
      fanLeaf: { vBase: 0.0, vTip: 2.97 },
      scapeCard: { vBase: 3.0, vTip: 5.95 },
      tube: { vBase: 6.0, vTip: 6.97 },
      flower: { vBase: 7.0, vTip: 9.95 },
    });
  }, 30000);

  it('presets 声明（D44 非空 + default 居首——与基线声明对账；assertPresetsAgainstBaseline 承载）', () => {
    assertPresetsAgainstBaseline('zephyranthes', ['default', 'foliage']);
  }, 30000);
});

describe('参数面自检（config 模块头摘要 vs 数据行一致——笔误拦截〔012.1 childPlan 笔误实证同型〕）', () => {
  it('拓扑账目展开：fan 叶 25 = fanCount 5 × fanLeafCount 5；葶系统 = 葶 6 × [葶管 1 + 侧枝 0 + 总苞 1 + 花 1]；卡面 37 + 管 6；花 1/葶 = flowersPerScape solitary（「花单生于花茎顶端」四方直证——着花谱族内单花端）；总苞 1/葶 = involucrumCount（族内最少苞片账目）', () => {
    const p = ZEPHYRANTHES_SLOT0_PROFILE;
    const f = ZEPHYRANTHES_SCAPE_FLOWER_PARAMS;
    expect(p.fanCount * p.fanLeafCount, 'fan 叶卡 = fanCount × fanLeafCount（fan 即结构——无密度采样）').toBe(FAN_LEAF_CARDS);
    expect(p.scape.scapeCount, '葶数 = 6（P1 单丛 5-8 量级带下沿贴中位〔Unknown② 丛级消费语义〕）').toBe(6);
    expect(f.flowersPerScape, '每葶花数 = 1（solitary terminal——无苞节位序展开需求）').toBe(1);
    expect(f.involucrumCount, '每葶总苞数 = 1（族内最少——iris 苞 2-3/oph 苞 4/hosta 外苞 8）').toBe(1);
    expect(
      FAN_LEAF_CARDS + p.scape.scapeCount * (p.scape.caulineLeafCount + f.involucrumCount + f.flowersPerScape),
      '全丛簇卡面 = fan 叶 25 + 总苞 6 + 花 6 = 37（模块头摘要——裸葶零茎生叶卡 + 纯总状零侧枝卡）',
    ).toBe(SCAPE_CARD_TOTAL);
    expect(p.scape.scapeCount * (1 + p.scape.branchCount), '管账 = 葶 6 × (葶管 1 + 侧枝管 0) = 6（模块头摘要）').toBe(TUBE_COUNT);
    expect(p.scape.radial * p.scape.segs * 2, '单管面 = radial 4 × segs 3 × 2 = 24（族内最简管拓扑——Ø 0.8-1.7mm 最细管）').toBe(24);
    expect(f.flowerDiameter, '开幅主锚 = 0.045（P2 双读 4-5cm 中值——开幅即卡宽直绘口径）').toBeCloseTo(0.045, 10);
    expect(f.flowerPitchDeg, '花俯仰角 = 15°（直立-微外倾工程档——直立主向双源）').toBe(15);
    expect(f.pedicelLength, '花梗 = 0.010（「花梗长约1厘米」双源直配）').toBeCloseTo(0.01, 10);
    expect(f.involucrumLengthMin + f.involucrumLengthSpan, '总苞长域上界 = 0.028（蕾鞘半包读向工程推定带）').toBeCloseTo(0.028, 10);
    expect(f.involucrumApexNotches, '总苞顶 2 裂（「总苞片顶端2裂」双源——SDF 形档归 3b）').toBe(2);
  }, 30000);

  it('heightDomain 8 槽 ⊆ 园艺带 [0.15, 0.30]（NC State Dimensions H 0.5-1 ft Verified 单源——族内体量第二小端与麦冬同带并列）；slot-0 域中值 = 锚 ≈0.225', () => {
    for (const p of ZEPHYRANTHES_SHAPE_PROFILES) {
      expect(p.heightDomain[0]!, '域下界应 ≥ 园艺带下界 0.15').toBeGreaterThanOrEqual(0.15);
      expect(p.heightDomain[0]! + p.heightDomain[1]!, '域上界应 ≤ 园艺带上界 0.30（+1e-9 浮点容差）').toBeLessThanOrEqual(0.3 + 1e-9);
    }
    const p0 = ZEPHYRANTHES_SLOT0_PROFILE;
    expect(p0.heightDomain[0]! + p0.heightDomain[1]! / 2, 'slot-0 域中值 = 锚 ≈0.225m（路缘地被中龄密丛盛花个体——3b 树高锚同源直读位）').toBeCloseTo(0.225, 2);
  }, 30000);

  it('结构计数类跨槽恒等（fanCount/fanLeafCount/scape 计数组逐位同 slot-0——伪差异禁止）+ 叶身份类（leafAspect 域 60-100 细线形偏宽端）跨槽恒等 + preset 维零 profile 字段（schema 封闭——双卡 rng 恒等的结构性保证）；葶高比率域 = 近等高-微高出连续差异轴（slot-3 叶盛下压 < slot-0 < slot-4 葶盛抬升——恒 ⊂ [0.78, 1.00] 不破谱位语义）；fanArch 微拱带 0.12-0.28 跨槽 ⊂（vs oph 0.10-0.25 整体上移半档——裁定 1「略强外弯拱」）', () => {
    const p0 = ZEPHYRANTHES_SLOT0_PROFILE;
    for (const p of ZEPHYRANTHES_SHAPE_PROFILES) {
      expect(p.fanCount, 'fanCount 槽间恒等').toBe(p0.fanCount);
      expect(p.fanLeafCount, 'fanLeafCount 槽间恒等').toBe(p0.fanLeafCount);
      expect(p.scape.scapeCount, 'scapeCount 槽间恒等').toBe(p0.scape.scapeCount);
      expect(p.scape.branchCount, 'branchCount 槽间恒等 = 0（纯总状谱位）').toBe(0);
      expect(p.scape.caulineLeafCount, 'caulineLeafCount 槽间恒等 = 0（裸葶谱位）').toBe(0);
      expect(p.scape.branchT, 'branchT 空组槽间恒等（D15 空组同构）').toEqual([]);
      expect(p.scape.caulineLeafT, 'caulineLeafT 空组槽间恒等（D15 空组同构）').toEqual([]);
      expect(p.scape.radial, 'radial 槽间恒等（面数档）').toBe(p0.scape.radial);
      expect(p.scape.segs, 'segs 槽间恒等（面数档）').toBe(p0.scape.segs);
      expect(p.leafAspectMin, '叶长宽比域（叶身份类）槽间恒等——细线形偏宽端 60-100（oph 100-120 同谱位第二数据点）').toBe(p0.leafAspectMin);
      expect(p.leafAspectSpan).toBe(p0.leafAspectSpan);
      expect(p.fanArch, 'fanArch ⊂ 微拱带 [0.11, 0.29]（vs oph 0.10-0.25 整体上移半档——族内差分轴）').toBeGreaterThanOrEqual(0.11);
      expect(p.fanArch).toBeLessThanOrEqual(0.29);
      expect((p as { preset?: unknown }).preset, '槽 profile 不含 preset 寻址路径（preset 维零契约字段——HerbShapeProfile schema 封闭）').toBeUndefined();
    }
    // 近等高-微高出连续差异轴真实消费（域中值比较——下压/抬升读向）：slot-3 叶盛端
    // 域中值 0.83 < slot-0 锚 0.89 < slot-4 葶盛端 0.95（全 ⊂ [0.78, 1.00] 不破谱位）
    expect(
      ZEPHYRANTHES_SHAPE_PROFILES[3]!.scape.scapeHeightMin + ZEPHYRANTHES_SHAPE_PROFILES[3]!.scape.scapeHeightSpan / 2,
      'slot-3 叶盛端葶高域中值下压（白花层近叶缘读向——域 [0.78, 0.88] 下压）',
    ).toBeLessThan(p0.scape.scapeHeightMin + p0.scape.scapeHeightSpan / 2);
    expect(
      ZEPHYRANTHES_SHAPE_PROFILES[4]!.scape.scapeHeightMin + ZEPHYRANTHES_SHAPE_PROFILES[4]!.scape.scapeHeightSpan / 2,
      'slot-4 葶盛端葶高域中值抬升（白花显读相——域 [0.90, 1.00] 葶顶即包络顶）',
    ).toBeGreaterThan(p0.scape.scapeHeightMin + p0.scape.scapeHeightSpan / 2);
    // 全槽葶高上界 ≤ 1.00——近等高-微高出谱位上界（葶顶至多齐包络顶）
    for (const p of ZEPHYRANTHES_SHAPE_PROFILES) {
      expect(p.scape.scapeHeightMin + p.scape.scapeHeightSpan, '近等高-微高出谱位：葶高域上界 ≤ 1.00×h（葶顶至多齐整株包络顶）').toBeLessThanOrEqual(1.0);
    }
  }, 30000);
});

describe('拓扑账目（几何实测 vs 模块头摘要——结构性上限 = 实测值：全结构位无存活过滤）', () => {
  it(`slot-0 High default 实测：fan ${FAN_LEAF_CARDS} / 茎生叶 ${CAULINE_CARDS}（裸葶）/ 总苞 ${INVOLUCRUM_CARDS} / 花 ${FLOWER_CARDS}（全花位恒开——无人口门）/ 管面 ${TUBE_TRIS_HIGH}（6 管 × 24）；卡面 ${SCAPE_CARD_TOTAL}；总面 ${TOTAL_HIGH_DEFAULT}；恰 2 组（管 0 / 卡 1——D15 免组膨胀）+ 组账守恒`, () => {
    const p = ZEPHYRANTHES_SLOT0_PROFILE;
    const r = buildTracked(SEED0);
    expect(r.stats.fanLeafCards, 'fan 叶卡实测应 = fanCount × fanLeafCount').toBe(FAN_LEAF_CARDS);
    expect(r.stats.caulineLeafCards, '茎生叶卡实测应 = 0（裸葶——caulineLeafCount 0 谱位的账目面）').toBe(CAULINE_CARDS);
    expect(r.stats.involucrumCards, '总苞卡实测应 = 葶 6 × 1（佛焰苞状蕾鞘——族内最少苞片）').toBe(INVOLUCRUM_CARDS);
    expect(r.stats.flowerCards, '花卡实测应 = 葶 6 × 1（1 卡 = 1 花位 solitary——全花位恒开〔盛花单帧态，无人口门〕）').toBe(FLOWER_CARDS);
    expect(
      r.stats.fanLeafCards + r.stats.caulineLeafCards + r.stats.involucrumCards + r.stats.flowerCards,
      '全丛簇卡面应 = 37（模块头摘要）',
    ).toBe(SCAPE_CARD_TOTAL);
    expect(r.stats.tubeTriangles, '管面实测应 = 6 × radial×segs×2（族内最简管拓扑）').toBe(TUBE_TRIS_HIGH);
    expect(r.geometry.groups, '恰 2 组（管 0 / 卡 1——materialIndex 契约序）').toHaveLength(2);
    expect(r.geometry.groups[0]!.materialIndex).toBe(0);
    expect(r.geometry.groups[1]!.materialIndex).toBe(1);
    expect(r.geometry.groups[0]!.count / 3, '组 0 三角 = 纯管拓扑').toBe(TUBE_TRIS_HIGH);
    expect(r.geometry.groups[1]!.count / 3, '组 1 三角 = 卡面 37 × 2').toBe(SCAPE_CARD_TOTAL * 2);
    expect(r.stats.tubeTriangles + SCAPE_CARD_TOTAL * 2, 'High 总面 = 218（模块头拓扑预算 ⊂ 草本带 High ≤ 2000——vs Step 1 预估 300-500 下沿下探：单花端最简器官账目）').toBe(TOTAL_HIGH_DEFAULT);
    expect(p.scape.radial * p.scape.segs * 2 * TUBE_COUNT, '管面拓扑展开复算应 = 实测（笔误拦截）').toBe(TUBE_TRIS_HIGH);
  }, 30000);

  it(`双卡差分账目（葶系统全链路由关闭型第五例）：default.卡面 37 = foliage.卡面 25 + 葶系统卡面 12（总苞 6 + 花 6——结构性差分账目）；foliage 管组空（count 0 组仍在——D15）+ tubeTriangles 0 + flowerCards 0；双卡 geometry 互异（**总面互异型**——default 218 vs foliage 50）；双卡 fan 叶卡 XZ 逐位相等（fan 场不读 preset——半常绿暖地叶丛持存结构）`, () => {
    const d = buildTracked(SEED0, ZEPHYRANTHES_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, ZEPHYRANTHES_SLOT0_PROFILE, 'foliage');
    const dCards = d.stats.fanLeafCards + d.stats.caulineLeafCards + d.stats.involucrumCards + d.stats.flowerCards;
    const fCards = f.stats.fanLeafCards + f.stats.caulineLeafCards + f.stats.involucrumCards + f.stats.flowerCards;
    expect(fCards, 'foliage 卡面应 = fan 叶 25（葶系统全链关闭）').toBe(FAN_LEAF_CARDS);
    expect(fCards, '对账不变量：foliage.卡面 25 = default.卡面 37 − 葶系统卡面 12').toBe(dCards - (CAULINE_CARDS + INVOLUCRUM_CARDS + FLOWER_CARDS));
    expect(f.stats.tubeTriangles, 'foliage 管组应空（葶系统全链路由关闭——候选足额生成消费 rng 后不发射）').toBe(0);
    expect(f.stats.flowerCards, 'foliage 恒零花卡（结构性保证）').toBe(0);
    expect(f.stats.involucrumCards, 'foliage 恒零总苞卡（结构性保证）').toBe(0);
    expect(f.geometry.groups[0]!.count, 'foliage 组 0 应 count 0（空管组仍在——D15 免组膨胀）').toBe(0);
    expect(f.geometry.groups, 'foliage 应仍恰 2 组（空组保留）').toHaveLength(2);
    expect(d.geometry.getAttribute('position').array, '双卡 geometry 应互异（卡内容分源——presetSplitsGeometry 行为面）').not.toEqual(
      f.geometry.getAttribute('position').array,
    );
    expect(d.stats.tubeTriangles + dCards * 2, 'default 总面 = 218').toBe(TOTAL_HIGH_DEFAULT);
    expect(f.stats.tubeTriangles + fCards * 2, 'foliage 总面 = 50（双卡总面互异型——葶系统关闭的结构性差分）').toBe(FAN_LEAF_CARDS * 2);
    // 族级双卡断言（herbFamilyHarness——position 互异 + parity 互异型 + scapeClosesAtAlt
    // 管面/花卡恒 0；期望值 = 基线 dualCard 行）
    const dPos = d.geometry.getAttribute('position').array as ArrayLike<number>;
    const fPos = f.geometry.getAttribute('position').array as ArrayLike<number>;
    const positionsDiffer = dPos.length !== fPos.length || Array.from(dPos).some((v, i) => v !== fPos[i]);
    assertDualCardAgainstBaseline('zephyranthes', {
      totalDefault: d.stats.tubeTriangles + dCards * 2,
      totalAlt: f.stats.tubeTriangles + fCards * 2,
      positionsDiffer,
      tubeAlt: f.stats.tubeTriangles,
      flowerCardsAlt: f.stats.flowerCards,
    });
    // fan 叶卡 XZ 逐位相等：双卡 fan 场同 rng 流同决策（消费后映射不动 fan 叶）
    const cardXZ = (result: ZephyranthesGeometryResult, domainMax: number): string[] => {
      const pos = result.geometry.getAttribute('position');
      const uv = result.geometry.getAttribute('uv');
      const card = result.geometry.groups[1]!;
      const keys: string[] = [];
      for (let base = card.start; base < card.start + card.count; base += 6) {
        if (uv.array[base * 2 + 1]! >= domainMax) continue; // 只取 fan 叶域（v < 3.0）
        const nums: number[] = [];
        for (let v = 0; v < 6; v++) nums.push(pos.array[(base + v) * 3]!, pos.array[(base + v) * 3 + 2]!);
        keys.push(nums.join(','));
      }
      return keys;
    };
    expect(cardXZ(d, 3.0), 'default fan 叶域块计数应 = 25').toHaveLength(FAN_LEAF_CARDS);
    expect(cardXZ(f, 3.0), 'foliage fan 叶域块计数应 = 25').toHaveLength(FAN_LEAF_CARDS);
    expect(cardXZ(d, 3.0), '双卡 fan 叶卡 XZ 应逐位相等（fan 场不读 preset——同 rng 流同决策）').toEqual(cardXZ(f, 3.0));
  }, 30000);
});

describe('葱兰新增语义（iris/hem/oph/hosta 无位——单葶单花 solitary / 总苞位花下 / 花面直立-微外倾 / 微弯近直立）', () => {
  it(`微弯近直立丛顶带：fan 叶丛顶/totalHeight ⊂ [${CLUMP_TOP_RATIO_BAND[0]}, ${CLUMP_TOP_RATIO_BAND[1]}]（探针 [1.086, 1.278]——细线肉质叶 0.72-1.40×h × 近直立微弯折减的涌现：叶顶与葶顶共构包络上沿〔近等高带〕；vs 萱草强下弯折减 [0.35, 0.55] 谱位不重叠）+ 葶顶/叶丛最高顶点比 ⊂ [${SCAPE_VS_CLUMP_BAND[0]}, ${SCAPE_VS_CLUMP_BAND[1]}]（探针 [0.632, 0.918]——近等高-微高出带下沿涌现读向：极端叶顶推高丛顶读数 ⇒ 葶顶及叶丛上段〔白花层近叶缘微沉仍可读——开幅 4-5cm 大花端〕；vs hem/hosta 高出型 > 1.3 的明确分离）`, () => {
    const r = buildTracked(SEED0);
    const pos = r.geometry.getAttribute('position');
    const uv = r.geometry.getAttribute('uv');
    const card = r.geometry.groups[1]!;
    let leafMaxY = -Infinity;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! >= 3.0) continue;
      for (let k = 0; k < 6; k++) leafMaxY = Math.max(leafMaxY, pos.array[(base + k) * 3 + 1]!);
    }
    const clumpRatio = leafMaxY / r.stats.totalHeight;
    expect(clumpRatio, `fan 叶丛顶比 ${clumpRatio.toFixed(3)} 应 ⊂ [${CLUMP_TOP_RATIO_BAND[0]}, ${CLUMP_TOP_RATIO_BAND[1]}]（微弯近直立——叶顶与葶顶共构包络上沿）`).toBeGreaterThanOrEqual(CLUMP_TOP_RATIO_BAND[0]);
    expect(clumpRatio).toBeLessThanOrEqual(CLUMP_TOP_RATIO_BAND[1]);
    for (const scape of r.stats.scapes) {
      const ratio = scape.height / leafMaxY;
      expect(ratio, `葶 ${scape.fanIndex} 高 ${scape.height.toFixed(3)} / 丛顶 ${leafMaxY.toFixed(3)} = ${ratio.toFixed(3)} 应 ⊂ [${SCAPE_VS_CLUMP_BAND[0]}, ${SCAPE_VS_CLUMP_BAND[1]}]（近等高-微高出带下沿——葶顶及叶丛上段）`).toBeGreaterThanOrEqual(SCAPE_VS_CLUMP_BAND[0]);
      expect(ratio).toBeLessThanOrEqual(SCAPE_VS_CLUMP_BAND[1]);
    }
  }, 30000);

  it(`总苞位 = 花下葶顶段（佛焰苞鞘位包葶顶的结构性涌现）：生成序配对〔baked 序保持生成序——inv(s)/flower(s) 交替〕每总苞卡顶 y < 同葶花卡心 y + 花面轴直立-微外倾（全花卡法线垂向分量 ≥ ${FLOWER_NORMAL_Y_MIN}——flowerPitchDeg 15° 工程档 ⇒ cos15° ≈ 0.966；vs hosta 35° 平展外斜端的谱位差分）+ 花卡 u = 卡心锚 s_c（signed 同值双消费——014.10R 第十资产）`, () => {
    const r = buildTracked(SEED0);
    const pos = r.geometry.getAttribute('position');
    const nrm = r.geometry.getAttribute('normal');
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const card = r.geometry.groups[1]!;
    interface Block {
      v: number;
      maxY: number;
      centroidY: number;
      normalYMin: number;
      uSame: boolean;
    }
    const blocks: Block[] = [];
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const vRoot = uv.array[base * 2 + 1]!;
      let maxY = -Infinity;
      let cy = 0;
      let nyMin = Infinity;
      let uSame = true;
      for (let k = 0; k < 6; k++) {
        maxY = Math.max(maxY, pos.array[(base + k) * 3 + 1]!);
        cy += pos.array[(base + k) * 3 + 1]!;
        nyMin = Math.min(nyMin, nrm.array[(base + k) * 3 + 1]!);
        if (uv.array[(base + k) * 2]! !== uv.array[base * 2]!) uSame = false;
      }
      blocks.push({ v: vRoot, maxY, centroidY: cy / 6, normalYMin: nyMin, uSame });
    }
    // 生成序配对：块 25..36 交替 inv/flower（inv v∈[3,6) / flower v≥7 逐块校验域归属）
    const scapeCards = blocks.slice(FAN_LEAF_CARDS);
    expect(scapeCards.length, '葶系统卡块应 = 12（总苞 6 + 花 6）').toBe(INVOLUCRUM_CARDS + FLOWER_CARDS);
    let badPair = 0;
    let badNormal = 0;
    let badAnchor = 0;
    for (let s = 0; s < 6; s++) {
      const inv = scapeCards[s * 2]!;
      const flw = scapeCards[s * 2 + 1]!;
      if (!(inv.v >= 3.0 && inv.v < 6.0)) badPair++; // 总苞域
      if (!(flw.v >= 7.0)) badPair++; // 花卡域
      if (inv.maxY >= flw.centroidY) badPair++; // 总苞卡顶 < 同葶花卡心（花下葶顶段）
      if (flw.normalYMin < FLOWER_NORMAL_Y_MIN) badNormal++; // 直立-微外倾 15°
      if (!flw.uSame) badAnchor++; // 花卡 u = s_c 六顶点同值（uPhase=true）
    }
    expect(badPair, '生成序 inv/flower 配对应逐对成立：域归属 + 总苞卡顶 < 花卡心（「下有……总苞」位序的结构性涌现）').toBe(0);
    expect(badNormal, '花卡法线垂向分量应 ≥ 0.9（直立-微外倾 15°——直立主向双源 [2][4]）').toBe(0);
    expect(badAnchor, '花卡 u 应 = 卡心横向锚 s_c 六顶点同值（signed = aLeafRand 同值双消费）').toBe(0);
    // 花卡 aLeafRand = signed 锚（无 [0,1) 域约束——hosta 花卡同判；仅同卡同值）
    let badSame = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! < 7.0) continue;
      for (let k = 0; k < 6; k++) if (rand.array[base + k]! !== rand.array[base]!) badSame++;
    }
    expect(badSame, '花卡 aLeafRand 应同卡 6 顶点同值（= uv.u 卡心锚）').toBe(0);
  }, 30000);
});

describe('fan/葶发射确定性（鳞茎分生密丛 + 互素步进葶分配——第四参考系近等高单葶单花骨架语言断言面）', () => {
  it('5 fan 基盘丛发射：fan 数 = fanCount 5、方位全圆覆盖（max 方位间隙 < π——均分基相 + clumpAsymmetry 抖动）、originR ≤ fanBaseRadius×totalHeight（近心密集——鳞茎分生密聚端）、展开角 ⊂ 域 [44°, 64°]（slot-0 工程定档域——密丛偏窄中带）、包络半径 > 0.02（近直立微弯 tip 3D 真包络）', () => {
    const { stats } = buildTracked(SEED0);
    const p = ZEPHYRANTHES_SLOT0_PROFILE;
    expect(stats.fans, 'fan 数应 = fanCount（鳞茎分生密丛拓扑基）').toHaveLength(p.fanCount);
    const azimuths: number[] = [];
    for (const fan of stats.fans) {
      expect(fan.originR, `fan 基点半径应 ≤ fanBaseRadius×totalHeight（基盘圆域内散布——近心密集）`).toBeLessThanOrEqual(
        p.fanBaseRadius * stats.totalHeight + 1e-9,
      );
      expect(fan.spreadDeg, `fan 展开角 ${fan.spreadDeg} 应 ⊂ 域 [${p.fanSpreadMin}, ${p.fanSpreadMin + p.fanSpreadSpan}]（密丛偏窄中带扇——细线肉质叶）`).toBeGreaterThanOrEqual(p.fanSpreadMin - 1e-9);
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

  it(`葶系统互素步进选取（零 rng 确定性规则）：6 葶 fanIndex = ${RANK_FAN_INDICES.join(', ')}（(s×3)%5——互素步进错位〔族算式 stride 1 在 5 fan 域恒相邻碰撞的葱兰差分〕，葶分配不消费 rng 的结构性保证 + **6 葶 > 5 fan 一档复用**：fan 0 承双葶〔葶 0/5〕——雨后多轮开花读向）；葶高 ⊂ [0.78, 1.00]×totalHeight（近等高-微高出域）；每葶侧枝 0（纯总状）+ 花 1（solitary 着花公式结构计数）`, () => {
    const { stats } = buildTracked(SEED0);
    const p = ZEPHYRANTHES_SLOT0_PROFILE;
    expect(stats.scapes, '葶数应 = scapeCount 6').toHaveLength(p.scape.scapeCount);
    stats.scapes.forEach((scape, s) => {
      expect(scape.fanIndex, `葶 ${s} fan 绑定应 = 互素步进确定性选取 ${(s * 3) % p.fanCount}（零 rng——不消费 rng 的确定性规则）`).toBe(RANK_FAN_INDICES[s]);
      expect(scape.height, `葶 ${s} 高应 ⊂ [${p.scape.scapeHeightMin}, ${p.scape.scapeHeightMin + p.scape.scapeHeightSpan}]×totalHeight（近等高-微高出语义域）`).toBeGreaterThanOrEqual(p.scape.scapeHeightMin * stats.totalHeight - 1e-9);
      expect(scape.height).toBeLessThanOrEqual((p.scape.scapeHeightMin + p.scape.scapeHeightSpan) * stats.totalHeight + 1e-9);
      expect(scape.branches, `葶 ${s} 侧枝数应 = 0（纯总状——solitary terminal 无侧枝位）`).toBe(0);
      expect(scape.flowers, `葶 ${s} 花数应 = 1（solitary——着花谱族内单花端）`).toBe(1);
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
        const r = buildTracked(SEED0, ZEPHYRANTHES_SLOT0_PROFILE, preset, level);
        expect(r.stats.fans, `${level}/${preset} fan 场应跨档跨卡恒等`).toEqual(base.stats.fans);
        expect(r.stats.scapes, `${level}/${preset} 葶场应跨档跨卡恒等（候选生成不读 preset/档位——发射省略不省略生成）`).toEqual(base.stats.scapes);
        expect(r.stats.clusters, `${level}/${preset} 簇表应跨档跨卡恒等（canopy 收割面一致性）`).toEqual(base.stats.clusters);
        expect(r.stats.totalHeight, `${level}/${preset} 整株高应跨档跨卡恒等`).toBeCloseTo(base.stats.totalHeight, 12);
      }
    }
  }, 60000);
});

describe('uv 四域契约与顶点属性（冻结接口 2——fan 叶 [0.0,2.97] ∥ 葶系统卡 [3.0,5.95]（总苞单卡种——裸葶）∥ 管 [6.0,6.97] ∥ 花卡 [7.0,9.95]，阈值 3.0/6.0/7.0 族先例同构；**fan 叶/总苞 u = 卡内横向 0-1 空间坐标〔uPhase=false〕/ 花卡 u = 卡心锚 s_c〔uPhase=true——014.10R 单朵卡心锚定第十资产〕**）', () => {
  /** 6 顶点卡横向空间坐标期望布局（emitCardSpatial 顶点流 r0 r1 t1 | r0 t1 t0） */
  const U_LAYOUT = [0, 1, 1, 0, 1, 0] as const;
  it('default High 卡组按 v 分流：fan 叶块 v ⊂ [0.0, 2.97] + u = 横向空间坐标 {0,1}（族级跨族契约）；葶系统卡块（总苞——裸葶零茎生叶位）v ⊂ [3.0, 5.95] + u = 横向空间坐标；花卡块 v ⊂ [7.0, 9.95] + u = 卡心锚 s_c（signed 同值——非 {0,1} 布局）；域间隙 (2.97,3.0)/(5.95,6.0)/(6.97,7.0) 零几何；卡内 v 根→尖单调；管组 v ⊂ [6.0, 6.97]', () => {
    const r = buildTracked(SEED0);
    const dom = ZEPHYRANTHES_CARD_V_DOMAINS;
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
          if (u !== cardRand) bad++; // u = s_c 同值双消费（signed 非布局）
        } else if (isScape) {
          if (v < dom.scapeCard.vBase - 1e-6 || v > dom.scapeCard.vTip + 1e-6) bad++; // 葶系统卡域
          if (cardRand < 0 || cardRand >= 1) bad++; // 总苞卡 rand ∈ [0,1)
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++;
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
    expect(scapeBlocks, '葶系统卡块计数应 = 总苞 6（裸葶零茎生叶位）').toBe(r.stats.involucrumCards);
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
    const r = buildTracked(SEED0, ZEPHYRANTHES_SLOT0_PROFILE, 'foliage');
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

  it('aLeafRand 域：fan 叶/总苞 ∈ [0,1)（rng 宿主）；花卡 = signed 卡心锚（无 [0,1) 域约束——014.10R 同判，仅同卡同值）；aBend 卡内根→尖非降（emitCardSpatial 家族公式）；管组 aLeafRand/aBend 恒 0；aSeed 零提供 + 属性集恰五（merge 一致性）', () => {
    const r = buildTracked(SEED0);
    const bend = r.geometry.getAttribute('aBend');
    const rand = r.geometry.getAttribute('aLeafRand');
    const uv = r.geometry.getAttribute('uv');
    const card = r.geometry.groups[1]!;
    let badBend = 0;
    let badRand = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) badBend++;
      if (uv.array[base * 2 + 1]! < 7.0 && (rand.array[base]! < 0 || rand.array[base]! >= 1)) badRand++; // 非花卡 ∈ [0,1)
    }
    expect(badBend, '卡内 aBend 应根→尖非降').toBe(0);
    expect(badRand, 'fan 叶/总苞 aLeafRand 应 ∈ [0,1)（花卡 = signed 锚除外——014.10R 卡心锚同判）').toBe(0);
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

  it('卡三角形绕向与法线一致：全卡种（fan 叶/总苞/花卡）两三角 winding·normal = +1（014.10 修复轮右手基惯例回归锁——swordCardOf normal = side × 弦向 / 花卡 w × l = axis 同律）', () => {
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
    expect(blocks, '卡块总数应 = 卡面 37').toBe(SCAPE_CARD_TOTAL);
    expect(bad, '全卡种两三角 winding·normal 应恒 +1（绕向反转回归锁）').toBe(0);
  }, 30000);
});

describe('贴地契约（原点 = 底部中心）', () => {
  it('minY 三档 × 双卡六组合全 0（minY 精确贴地平移语义不随档与卡源变化）', () => {
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, ZEPHYRANTHES_SLOT0_PROFILE, preset, level);
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 60000);
});
