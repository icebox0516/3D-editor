/**
 * tests/runtime/procedural/tree/hylotelephium/hylotelephiumStructure.test.ts ——
 * 八宝茎生体株型结构真实性测试（T015.6 Step 3a——分件组织对称 zephyranthes/
 * hosta Structure 先例；**族级断言走 herbFamilyHarness（T015.1h）**〔D49 #4：
 * 族级 Harness 存在时禁逐成员复制族级断言——确定性 / rng 组合恒等 / 双卡互异
 * 与 parity 由 harness 承载（期望值唯一源 = herb-engineering-baseline.json
 * hylotelephium 行——本 Step 实测回填），本件保留八宝资产语义面〕）。本地
 * 快照 = Step 3a 探针实测 2026-10-26；规范种子 morphSeedOf。
 *
 * 断言面（**地被/草本族第六成员——轻轨常轨第四例（D46）：茎生体构型族内
 * 首例〔fanCount 0 + 葶广义化承体——体量主体 = 茎 + 茎生叶〕+ 对生-轮生叶序
 * 第六型 + 冷粉花色轴第六位 + 平顶聚伞密簇着生谱第六型〔zeph 单花端对极〕+
 * 花型第十五式「平顶聚伞密簇序统计卡」·花点版首例**）：
 * - 确定性：同 seed 同 profile 同 preset 两次构建全属性逐位相等、stats 全等
 *   （双卡各锁）；profile 缺省 = slot-0 显式逐位一致；
 * - **双卡 × 三档 rng 消费六组合恒等 334**（hylotelephiumShapeProfile 模块头
 *   设计①②③④的测试锁——骨架全程不读 preset + 档位只改发射 + 茎位零 rng
 *   确定性规则 + 花点位/蕾-开门 posHash 零 rng 派生；派生算术复算见测试内
 *   公式）；
 * - **冻结接口**：HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID = 0.012（花径主锚
 *   0.010 + billboard 余量 0.002〔20% 档——iris/hem/hosta/oph 果/zeph 五
 *   先例同构算术〕——3b 横向归一分母单源）+ HYLOTELEPHIUM_CARD_V_DOMAINS
 *   三域常量（阈值 3.0 / 6.0 / 7.0 族先例同构——**首域 [0, 3) 空置**〔fan
 *   缺位的域结构侧〕；管域 [6.0, 6.97] 锚 shared barkEmit 皮域同址 D49 #4；
 *   **与 3b 侧 re-export 值逐位一致——合并对账位①②**）；
 * - **参数面自检（config 模块头摘要 vs 数据行一致——笔误拦截）**：fan 叶
 *   0 = fanCount 0 × fanLeafCount 0；茎系统 = 茎 4 × [茎管 1 + 茎生叶 12 +
 *   花点 40 × 1]；卡面 208 + 管 4 的账目展开；heightDomain 8 槽 ⊆ 志书带
 *   [0.30, 0.70]；结构计数类跨槽恒等；preset 维零 profile 字段（schema
 *   封闭）；
 * - **拓扑账目（几何实测 vs 模块头摘要）**：slot-0 High default 实测 fan 0
 *   （**fan 组空**）/ 茎生叶 48 / 花点 160 / 管面 200（4 管 × radial 5 ×
 *   segs 5 × 2）；卡面 208；恰 2 组（管 0 / 卡 1——D15）；组账守恒；双卡
 *   差分账目：default.卡面 208 = foliage.卡面 48 + 花序层卡面 160（结构性
 *   差分）；**scapeClosesAtAlt 例外自锁：foliage 管面恒 200 ≠ 0**（茎管 =
 *   骨架保留——组 0 count > 0）+ 花点卡 foliage 恒 0（花器官层 alt=0 资产
 *   测试侧自锁）；双卡 position 互异；双卡茎生叶卡 XZ 逐位相等（茎场不读
 *   preset）；
 * - **本资产新增语义（iris/hem/oph/hosta/zeph 无位）**：①**对生十字确定性
 *   方位**（成对同 t 根位 Y 等值〔插值容差〕+ 对内方位差 ≈ π + 节间基方位
 *   差 ≈ π/2 十字交替——零 rng 确定性方位规则的账目面）②**上部裸段 ≈28%**
 *   （最高叶根 Y / 茎高 ⊂ [0.65, 0.76]——caulineLeafT 0.72 上限的天然涌现）
 *   ③**平顶浅穹序面**（花点卡心 ⊂ 序面圆域〔径向距 ≤ 序径/2 + 卡半幅容差〕
 *   + 花点面轴垂向分量 ≥ 0.85〔花朝上-外读向〕+ 序径 ⊂ 域 [0.07, 0.11]）
 *   ④**蕾-开 posHash 门**（bud 人口确定性计数 49/160 ≈ 30.6% ⊂ 工程档
 *   0.30 邻域 + 蕾-开卡面/位姿同构〔色层路由非几何二态——门不进几何〕）；
 * - 茎发射确定性：4 茎方位全圆覆盖（max 方位间隙 < π）+ originR ≤
 *   fanBaseRadius×totalHeight + 茎高 ⊂ 域 ×totalHeight + 每茎侧枝 0 / 花
 *   点 40（着序公式结构计数）；
 * - clusters 簇表（canopy 收割兼容面）4 行 + attach=茎基点 + dir 水平单位向
 *   + **跨档跨卡恒等**（茎场生成不读 preset/档位）+ fans 空表（fan 组空）；
 * - uv 三域契约（冻结接口 2）：茎生叶域 [3.0, 5.95] ∥ 管域 [6.0, 6.97] ∥
 *   花点域 [7.0, 9.95]（**全卡种 u = 横向空间坐标 {0,1}——花点统计卡零
 *   s_c 锚〔统计卡位点阵语义 014.10R，oph 果卡同构〕**）；域间隙
 *   (2.97,3.0)/(5.95,6.0)/(6.97,7.0) 零几何 + **[0, 3) fan 域零几何**；卡内
 *   v 根→尖单调；管组 aLeafRand/aBend 恒 0；绕向 winding·normal = +1；
 * - 贴地：minY 三档 × 双卡六组合全 0。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildHylotelephiumGeometry } from '../../../../../src/runtime/procedural/tree/hylotelephium/hylotelephiumGeometry';
import type { HylotelephiumGeometryResult } from '../../../../../src/runtime/procedural/tree/hylotelephium/hylotelephiumGeometry';
import {
  HYLOTELEPHIUM_CARD_V_DOMAINS,
  HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID,
} from '../../../../../src/runtime/procedural/tree/hylotelephium/hylotelephiumGeometry';
import {
  HYLOTELEPHIUM_INFLORESCENCE_PARAMS,
  HYLOTELEPHIUM_SHAPE_PROFILES,
  HYLOTELEPHIUM_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/hylotelephium/hylotelephiumShapeProfile';
import type { HylotelephiumCardPresetId } from '../../../../../src/runtime/procedural/tree/hylotelephium/hylotelephiumShapeProfile';
import type { HerbShapeProfile } from '../../../../../src/runtime/procedural/tree/herb/herbShapeProfile';
import {
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertPresetsAgainstBaseline,
  assertRngLedgerAgainstBaseline,
} from '../../../../support/procedural-tree/herbFamilyHarness';

const ASSET_ID = 'asset_herb_hylotelephium';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** slot-0 rng 消费恒等数值（Step 3a 探针实测 2026-10-26——48 组合真流闭包逐
 *  调用计数；任何条件跳过消费都违约；结构计数类跨槽恒等 ⇒ 8 槽 48 组合同值
 *  〔Slots 分件横扫〕；**茎位零 rng + 花点位/蕾-开门 posHash 零派生**〔茎基
 *  rank 均布 + ladder + 十字方位 + sunflower 位阵 + 门全不进 rng 流〕） */
const RNG_CALLS_LOCK = 334;
/** 拓扑账目快照（模块头算术摘要——结构性上限 = 实测值：全结构位无存活过滤） */
const FAN_LEAF_CARDS = 0; // fanCount 0 × fanLeafCount 0（fan 组空——族内首个零 fan 账目）
const CAULINE_CARDS = 48; // 茎 4 × 茎生叶 12（对生 6 对——体量主体层）
const FLOWER_POINT_CARDS = 160; // 茎 4 × 序 1 × 花点 40（密簇多花端——统计卡）
const CARD_TOTAL = 208; // 茎生叶 48 + 花点 160
const TUBE_COUNT = 4; // 茎 4（branchCount 0 无侧枝管——不分枝三源直证）
const TUBE_TRIS_HIGH = 200; // 4 × radial 5 × segs 5 × 2（hosta 同拓扑粗茎档）
const TOTAL_HIGH_DEFAULT = 616; // 208 × 2 + 200
const TOTAL_HIGH_FOLIAGE = 296; // 48 × 2 + 200（管面保留型 foliage）
/** 蕾-开 posHash 门人口（slot-0 default High 实测 49/160 ≈ 30.6%——bud
 *  Fraction 0.30 工程档的确定性 hash 人口；色层路由非几何二态） */
const BUD_POPULATION_HIGH = 49;
/** 上部裸段带（最高茎生叶根 Y / 最高茎高——caulineLeafT 上限 0.72 的天然
 *  涌现 ≈ 28%：实测 0.2614/0.360 ≈ 0.727；带 [0.65, 0.76] 容插值/游走差） */
const BARE_TOP_RATIO_BAND: [number, number] = [0.65, 0.76];
/** 花点面轴垂向分量下限（花朝上-外读向——径向外倾 ≤ atan(0.45) ≈ 24° ⇒
 *  normal.y = 1/√(1+0.45²) ≈ 0.912；缘点下限 0.85 容外倾） */
const FLOWER_NORMAL_Y_MIN = 0.85;

const built: HylotelephiumGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile: HerbShapeProfile = HYLOTELEPHIUM_SLOT0_PROFILE,
  preset: HylotelephiumCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): HylotelephiumGeometryResult {
  const result = buildHylotelephiumGeometry(mulberry32(seed), profile, level, preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 确定性五属性表提取（冻结接口属性集） */
function attrArraysOf(result: HylotelephiumGeometryResult): Record<string, ArrayLike<number>> {
  const g = result.geometry;
  return {
    position: g.getAttribute('position').array as ArrayLike<number>,
    normal: g.getAttribute('normal').array as ArrayLike<number>,
    uv: g.getAttribute('uv').array as ArrayLike<number>,
    aLeafRand: g.getAttribute('aLeafRand').array as ArrayLike<number>,
    aBend: g.getAttribute('aBend').array as ArrayLike<number>,
  };
}

describe('确定性与双卡 rng 恒等（hylotelephiumShapeProfile 模块头设计①②③④——测试锁；花序层关闭型双卡·scapeClosesAtAlt 例外行 + 茎位/花点位/蕾-开门全零 rng）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等（default ∥ foliage 双卡各锁——assertBuildDeterminism 承载）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const a = buildTracked(SEED0, HYLOTELEPHIUM_SLOT0_PROFILE, preset);
      const b = buildTracked(SEED0, HYLOTELEPHIUM_SLOT0_PROFILE, preset);
      assertBuildDeterminism('hylotelephium', { attrArrays: attrArraysOf(a), stats: a.stats }, { attrArrays: attrArraysOf(b), stats: b.stats });
    }
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildHylotelephiumGeometry(mulberry32(SEED0));
    built.push(a);
    const b = buildTracked(SEED0, HYLOTELEPHIUM_SLOT0_PROFILE);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 × 三档 rng 消费六组合恒等（本地快照 ${RNG_CALLS_LOCK}——真流包裹闭包逐调用计数；骨架/茎位/茎管环位/茎生叶位/花点候选生成全程不读 preset + 档位只改发射；茎位零 rng 确定性规则 + 花点位 sunflower/蕾-开门 posHash 零 rng 派生〔门在卡内容色层路由层不进 rng 流——hosta 夜开门的统计卡零位〕）——恒等与数值锁走 assertRngLedgerAgainstBaseline（herbFamilyHarness，期望值 = 基线 rngLedger）`, () => {
    const rngCalls: Record<string, number> = {};
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        buildHylotelephiumGeometry(
          () => {
            calls++;
            return stream();
          },
          HYLOTELEPHIUM_SLOT0_PROFILE,
          level,
          preset,
        ).geometry.dispose();
        rngCalls[`${level}/${preset}`] = calls;
      }
    }
    assertRngLedgerAgainstBaseline('hylotelephium', rngCalls);
  }, 60000);

  it(`rng 账目派生算术复算（模块头确定性纪律条的结构展开——任何一环计数改动即红）：2 全株〔株高 1 + 基相 1〕+ fan 项 0〔fanCount 0 × 3 draw + 0 × 逐叶 2——空组零消费〕+ scapeCount×〔1 茎高 + 2×segs 茎管游走 + branchCount×(3 + 2×segs + 6) + caulineLeafCount×6〕= ${RNG_CALLS_LOCK}（**fan 组空 + 不分枝 ⇒ fan/侧枝循环零迭代零消费**；茎基位/对生十字方位/序径/花点位/蕾-开门/壳卡身份全零 rng——派生式不含它们的根据；茎生叶每叶 6 = 宽域/长宽比域/方位偏移/俯仰/扭转/微尺度〔第 6 draw 双职能兼 aLeafRand 宿主——hosta 柄叶配比同构零额外消费〕）`, () => {
    const p = HYLOTELEPHIUM_SLOT0_PROFILE;
    const derived =
      2 +
      p.fanCount * 3 +
      p.fanCount * p.fanLeafCount * 5 +
      p.scape.scapeCount *
        (1 +
          2 * p.scape.segs +
          p.scape.branchCount * (3 + 2 * p.scape.segs + 6) +
          p.scape.caulineLeafCount * 6);
    expect(derived, 'rng 派生算术应 = 探针快照（茎位/十字方位/花点位/蕾-开门全零 rng——派生式不含它们的根据）').toBe(RNG_CALLS_LOCK);
  }, 30000);

  it(`冻结接口：HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID = 0.012（花径主锚 0.010 + 余量 0.002〔20% 档同构算术——iris/hem/hosta/oph 果/zeph 五先例〕；3b 横向归一分母单源，禁双写）+ HYLOTELEPHIUM_CARD_V_DOMAINS 三域常量（阈值 3.0 / 6.0 / 7.0 族先例同构——**首域 [0, 3) 空置**〔fan 缺位〕；管域 [6.0, 6.97] 锚 shared barkEmit 皮域原生同址〔D49 #4 禁改写〕；**与 3b hylotelephiumMaterials 侧 re-export 值逐位一致——合并对账位①②**）`, () => {
    expect(HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID, '冻结接口 1——派遣简报冻结名与值（花点统计卡宽）').toBeCloseTo(0.012, 10);
    expect(HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID, '花径主锚 0.010 + 余量 0.002 的算术基（「花密生，直径约1厘米」FRPS = "Flowers ca. 1 cm in diam." FOC 双源一致——朵级真比例统计档 1:1 直绘）').toBeCloseTo(HYLOTELEPHIUM_INFLORESCENCE_PARAMS.flowerPointSize + 0.002, 10);
    expect(HYLOTELEPHIUM_CARD_V_DOMAINS, '冻结接口 2——三域卡组 v 域分配常量（fan 叶域空置）').toEqual({
      caulineLeaf: { vBase: 3.0, vTip: 5.95 },
      tube: { vBase: 6.0, vTip: 6.97 },
      flower: { vBase: 7.0, vTip: 9.95 },
    });
  }, 30000);

  it('presets 声明（D44 非空 + default 居首——与基线声明对账；assertPresetsAgainstBaseline 承载）', () => {
    assertPresetsAgainstBaseline('hylotelephium', ['default', 'foliage']);
  }, 30000);
});

describe('参数面自检（config 模块头摘要 vs 数据行一致——笔误拦截〔012.1 childPlan 笔误实证同型〕）', () => {
  it('拓扑账目展开：fan 叶 0 = fanCount 0 × fanLeafCount 0（fan 组空 D15）；茎系统 = 茎 4 × [茎管 1 + 侧枝 0 + 茎生叶 12 + 花点 40 × 1]；卡面 208 + 管 4；花点 40/序 = flowerPointsPerCyme（密簇多花端统计卡——~2.5-5 花/点统计覆盖）；序 1/茎 = cymesPerScape（顶生 terminal 三源直证）；管面 200 = 4 × radial 5 × segs 5 × 2（hosta 同拓扑粗茎档）', () => {
    const p = HYLOTELEPHIUM_SLOT0_PROFILE;
    const f = HYLOTELEPHIUM_INFLORESCENCE_PARAMS;
    expect(p.fanCount * p.fanLeafCount, 'fan 叶卡 = fanCount × fanLeafCount（fan 即结构——空组零产出）').toBe(FAN_LEAF_CARDS);
    expect(p.scape.scapeCount, '茎数 = 4（P1 双问 3-4 茎工程主档 + 序冠盖度/预算位共构取档——Spec Unknown⑦ 工程定档）').toBe(4);
    expect(f.cymesPerScape, '每茎序数 = 1（「伞房状花序顶生」+ FOC 检索表 all terminal 组——茎顶单一顶生直证）').toBe(1);
    expect(f.flowerPointsPerCyme, '每序花点数 = 40（ densely flowered 定性 + P3 双问 100-200 Inferred → 工程统计卡 ⊂ Step 1 预算带 32-48 中值）').toBe(40);
    expect(
      p.scape.scapeCount * (p.scape.caulineLeafCount + f.cymesPerScape * f.flowerPointsPerCyme),
      '全丛簇卡面 = 茎生叶 48 + 花点 160 = 208（模块头摘要——fan 组空 + 不分枝零侧枝卡）',
    ).toBe(CARD_TOTAL);
    expect(p.scape.scapeCount * (1 + p.scape.branchCount), '管账 = 茎 4 × (茎管 1 + 侧枝管 0) = 4（模块头摘要）').toBe(TUBE_COUNT);
    expect(p.scape.radial * p.scape.segs * 2, '单管面 = radial 5 × segs 5 × 2 = 50（hosta 同拓扑——Ø 6-14mm cm 级粗茎圆度档）').toBe(50);
    expect(f.cymeDiameterMin + f.cymeDiameterSpan, '序径域上界 = 0.11（近缘 spectabile 志书双源 7-11cm 参照带直配）').toBeCloseTo(0.11, 10);
    expect(f.flowerPointSize, '花点主锚 = 0.010（「花密生，直径约1厘米」双源——统计卡 1:1 直绘）').toBeCloseTo(0.01, 10);
    expect(f.domeLiftRatio, '平顶浅穹抬升比 = 0.15（平顶 corymbiform 微凸工程档——第十五式差分）').toBeCloseTo(0.15, 10);
    expect(f.budFraction, '蕾期人口比 = 0.30（盛花株级蕾花并存读向工程档——posHash 门）').toBeCloseTo(0.3, 10);
  }, 30000);

  it('heightDomain 8 槽 ⊆ 志书茎带 [0.30, 0.70]（「茎直立，高30-70厘米」FRPS = "Stem simple, erect, 30-70 cm" FOC 志书双源主锚——茎高即整株高）；slot-0 域 = 全典型带 [0.30, 0.70]', () => {
    for (const p of HYLOTELEPHIUM_SHAPE_PROFILES) {
      expect(p.heightDomain[0]!, '域下界应 ≥ 志书带下界 0.30').toBeGreaterThanOrEqual(0.3);
      expect(p.heightDomain[0]! + p.heightDomain[1]!, '域上界应 ≤ 志书带上界 0.70（+1e-9 浮点容差）').toBeLessThanOrEqual(0.7 + 1e-9);
    }
    const p0 = HYLOTELEPHIUM_SLOT0_PROFILE;
    expect(p0.heightDomain[0]! + p0.heightDomain[1]!, 'slot-0 域上界 = 0.70（全典型带直配——族内最直接体量锚）').toBeCloseTo(0.7, 10);
  }, 30000);

  it('结构计数类跨槽恒等（fanCount/fanLeafCount/scape 计数组逐位同 slot-0——伪差异禁止）+ 叶身份类（leafAspect 域 1.3-3.5 长圆肉质端）跨槽恒等 + preset 维零 profile 字段（schema 封闭——双卡 rng 恒等的结构性保证）；茎高比率域 = 茎顶即包络顶带内浮动（slot-3 叶盛下压 < slot-0 < slot-2/4 序盛抬升——恒 ⊂ [0.92, 1.00] 不破谱位语义）；fan 组空转字段（fanSpread/fanArch 恒 0）跨槽恒等', () => {
    const p0 = HYLOTELEPHIUM_SLOT0_PROFILE;
    for (const p of HYLOTELEPHIUM_SHAPE_PROFILES) {
      expect(p.fanCount, 'fanCount 槽间恒等 = 0（fan 构件缺位茎生体首例）').toBe(0);
      expect(p.fanLeafCount, 'fanLeafCount 槽间恒等 = 0（空转占位）').toBe(0);
      expect(p.fanSpreadMin + p.fanSpreadSpan, 'fan 展开角域空转占位 0（值无消费点 fail-fast）').toBe(0);
      expect(p.fanArch, 'fanArch 空转占位 0（茎生体姿态由茎管游走 + 叶俯仰/扭转承载）').toBe(0);
      expect(p.scape.scapeCount, 'scapeCount 槽间恒等 = 4（茎数工程主档）').toBe(p0.scape.scapeCount);
      expect(p.scape.branchCount, 'branchCount 槽间恒等 = 0（不分枝三源直证）').toBe(0);
      expect(p.scape.caulineLeafCount, 'caulineLeafCount 槽间恒等 = 12（大值首例·体量主体层）').toBe(p0.scape.caulineLeafCount);
      expect(p.scape.branchT, 'branchT 空组槽间恒等（D15 空组同构）').toEqual([]);
      expect(p.scape.caulineLeafT, 'caulineLeafT 成对等值 12 元槽间恒等（对生 6 节对采样计划位）').toEqual(p0.scape.caulineLeafT);
      expect(p.scape.radial, 'radial 槽间恒等（面数档）').toBe(p0.scape.radial);
      expect(p.scape.segs, 'segs 槽间恒等（面数档）').toBe(p0.scape.segs);
      expect(p.leafAspectMin, '叶长宽比域（叶身份类）槽间恒等——长圆肉质端 1.3-3.5（hosta 宽卵 1.2-2.0 近邻互证）').toBe(p0.leafAspectMin);
      expect(p.leafAspectSpan).toBe(p0.leafAspectSpan);
      expect((p as { preset?: unknown }).preset, '槽 profile 不含 preset 寻址路径（preset 维零契约字段——HerbShapeProfile schema 封闭）').toBeUndefined();
    }
    // 茎顶即包络顶连续差异轴真实消费（域中值比较）：slot-3 叶盛端下压 < slot-0 锚 <
    // slot-2/4 序盛端抬升（全 ⊂ [0.92, 1.00] 不破谱位语义）
    const midOf = (p: HerbShapeProfile): number => p.scape.scapeHeightMin + p.scape.scapeHeightSpan / 2;
    expect(midOf(HYLOTELEPHIUM_SHAPE_PROFILES[3]!), 'slot-3 叶盛端茎高域中值下压（序近冠面读向）').toBeLessThan(midOf(p0));
    expect(midOf(HYLOTELEPHIUM_SHAPE_PROFILES[4]!), 'slot-4 序盛端茎高域中值抬升（序冠顶置显读相）').toBeGreaterThan(midOf(p0));
    for (const p of HYLOTELEPHIUM_SHAPE_PROFILES) {
      expect(p.scape.scapeHeightMin, '茎高域下界 ≥ 0.92').toBeGreaterThanOrEqual(0.92);
      expect(p.scape.scapeHeightMin + p.scape.scapeHeightSpan, '茎顶即包络顶谱位：茎高域上界 ≤ 1.00×h').toBeLessThanOrEqual(1.0);
    }
    // caulineLeafT 成对等值 + 中下部集中结构（对生 6 节对 + 上部裸段 0.72-1.0）
    const t = p0.scape.caulineLeafT;
    expect(t.length, 'caulineLeafT 长度 = caulineLeafCount 12').toBe(12);
    for (let k = 0; k < t.length / 2; k++) {
      expect(t[2 * k], `对 ${k} 成对等值（相邻两叶同 t = 对生节位）`).toBeCloseTo(t[2 * k + 1]!, 12);
    }
    expect(Math.max(...t), '叶位 t 上限 = 0.72（上部裸段 ≈28% 的采样计划位）').toBeCloseTo(0.72, 12);
    expect(Math.min(...t), '叶位 t 下限 = 0.12（基部叶位起）').toBeCloseTo(0.12, 12);
  }, 30000);
});

describe('拓扑账目（几何实测 vs 模块头摘要——结构性上限 = 实测值：全结构位无存活过滤）', () => {
  it(`slot-0 High default 实测：fan ${FAN_LEAF_CARDS}（fan 组空）/ 茎生叶 ${CAULINE_CARDS} / 花点 ${FLOWER_POINT_CARDS} / 蕾人口 ${BUD_POPULATION_HIGH}（posHash 门确定性）/ 管面 ${TUBE_TRIS_HIGH}（4 管 × 50）；卡面 ${CARD_TOTAL}；总面 ${TOTAL_HIGH_DEFAULT}；恰 2 组（管 0 / 卡 1——D15 免组膨胀）+ 组账守恒`, () => {
    const p = HYLOTELEPHIUM_SLOT0_PROFILE;
    const r = buildTracked(SEED0);
    expect(r.stats.fanLeafCards, 'fan 叶卡实测应 = 0（fanCount 0 × fanLeafCount 0——fan 组空的账目面）').toBe(FAN_LEAF_CARDS);
    expect(r.stats.caulineLeafCards, '茎生叶卡实测应 = 茎 4 × 12（对生 6 对 × 4 茎——体量主体层）').toBe(CAULINE_CARDS);
    expect(r.stats.flowerCards, '花点卡实测应 = 茎 4 × 序 1 × 40（密簇多花端统计卡）').toBe(FLOWER_POINT_CARDS);
    expect(r.stats.budPointCards, '蕾人口实测应 = 49（posHash 门确定性计数 ≈ 30.6% ⊂ budFraction 0.30 邻域——色层路由人口）').toBe(BUD_POPULATION_HIGH);
    expect(
      r.stats.fanLeafCards + r.stats.caulineLeafCards + r.stats.flowerCards,
      '全丛簇卡面应 = 208（模块头摘要）',
    ).toBe(CARD_TOTAL);
    expect(r.stats.tubeTriangles, '管面实测应 = 4 × radial×segs×2（hosta 同拓扑粗茎档）').toBe(TUBE_TRIS_HIGH);
    expect(r.geometry.groups, '恰 2 组（管 0 / 卡 1——materialIndex 契约序）').toHaveLength(2);
    expect(r.geometry.groups[0]!.materialIndex).toBe(0);
    expect(r.geometry.groups[1]!.materialIndex).toBe(1);
    expect(r.geometry.groups[0]!.count / 3, '组 0 三角 = 纯管拓扑').toBe(TUBE_TRIS_HIGH);
    expect(r.geometry.groups[1]!.count / 3, '组 1 三角 = 卡面 208 × 2').toBe(CARD_TOTAL * 2);
    expect(r.stats.tubeTriangles + CARD_TOTAL * 2, 'High 总面 = 616（模块头拓扑预算 ⊂ 草本带 ≤ 2000——族内结构性上限谱 218〔zeph〕< 462〔hosta〕< 616 新高：茎生体体量主体层 + 密簇序双大账目）').toBe(TOTAL_HIGH_DEFAULT);
    expect(p.scape.radial * p.scape.segs * 2 * TUBE_COUNT, '管面拓扑展开复算应 = 实测（笔误拦截）').toBe(TUBE_TRIS_HIGH);
  }, 30000);

  it(`双卡差分账目（花序层关闭型·scapeClosesAtAlt 例外行族首例）：default.卡面 208 = foliage.卡面 48（茎生叶保留）+ 花序层卡面 160（结构性差分）；**foliage 管面恒 200 ≠ 0**（茎管 = 骨架保留——组 0 count > 0 的例外语义：vs 先例葶系统全链关闭的管组空）+ foliage 花点卡恒 0（花器官层 alt=0 资产测试侧自锁）+ 双卡茎生叶卡 XZ 逐位相等（茎场不读 preset）+ 双卡 geometry 互异（总面互异型 616 vs 296）`, () => {
    const d = buildTracked(SEED0, HYLOTELEPHIUM_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, HYLOTELEPHIUM_SLOT0_PROFILE, 'foliage');
    const dCards = d.stats.fanLeafCards + d.stats.caulineLeafCards + d.stats.flowerCards;
    const fCards = f.stats.fanLeafCards + f.stats.caulineLeafCards + f.stats.flowerCards;
    expect(fCards, 'foliage 卡面应 = 茎生叶 48（花序层关闭 + 茎生叶保留——成熟营养相同高茎叶丛）').toBe(CAULINE_CARDS);
    expect(fCards, '对账不变量：foliage.卡面 48 = default.卡面 208 − 花序层卡面 160').toBe(dCards - FLOWER_POINT_CARDS);
    expect(f.stats.tubeTriangles, 'foliage 管面应恒 200 ≠ 0（scapeClosesAtAlt 例外行——茎管 = 茎生体骨架非花器不可关：管即骨架型）').toBe(TUBE_TRIS_HIGH);
    expect(f.geometry.groups[0]!.count, 'foliage 组 0 应 count > 0（管组恒在——vs 先例 foliage 空管组的例外语义）').toBeGreaterThan(0);
    expect(f.stats.flowerCards, 'foliage 恒零花点卡（花器官层 alt=0 自锁断言——花序层关闭的结构性保证）').toBe(0);
    expect(f.stats.budPointCards, 'foliage 恒零蕾人口（花点层关闭的门人口面）').toBe(0);
    expect(f.geometry.groups, 'foliage 应仍恰 2 组').toHaveLength(2);
    expect(d.geometry.getAttribute('position').array, '双卡 geometry 应互异（卡内容分源——presetSplitsGeometry 行为面）').not.toEqual(
      f.geometry.getAttribute('position').array,
    );
    expect(d.stats.tubeTriangles + dCards * 2, 'default 总面 = 616').toBe(TOTAL_HIGH_DEFAULT);
    expect(f.stats.tubeTriangles + fCards * 2, 'foliage 总面 = 296（双卡总面互异型——花序层关闭的结构性差分；管面两卡恒 200 的例外对账项）').toBe(TOTAL_HIGH_FOLIAGE);
    // 族级双卡断言（herbFamilyHarness——position 互异 + parity 互异型 + 基线
    // dualCard 行 scapeClosesAtAlt=false〔例外行：管面/花卡零断言不生效〕）
    const dPos = d.geometry.getAttribute('position').array as ArrayLike<number>;
    const fPos = f.geometry.getAttribute('position').array as ArrayLike<number>;
    const positionsDiffer = dPos.length !== fPos.length || Array.from(dPos).some((v, i) => v !== fPos[i]);
    assertDualCardAgainstBaseline('hylotelephium', {
      totalDefault: d.stats.tubeTriangles + dCards * 2,
      totalAlt: f.stats.tubeTriangles + fCards * 2,
      positionsDiffer,
      tubeAlt: f.stats.tubeTriangles,
      flowerCardsAlt: f.stats.flowerCards,
    });
    // 茎生叶卡 XZ 逐位相等：双卡茎场同 rng 流同决策（消费后映射不动茎生叶）
    const cardXZ = (result: HylotelephiumGeometryResult, vLo: number, vHi: number): string[] => {
      const pos = result.geometry.getAttribute('position');
      const uv = result.geometry.getAttribute('uv');
      const card = result.geometry.groups[1]!;
      const keys: string[] = [];
      for (let base = card.start; base < card.start + card.count; base += 6) {
        if (uv.array[base * 2 + 1]! < vLo || uv.array[base * 2 + 1]! >= vHi) continue; // 只取茎生叶域 [3, 6)
        const nums: number[] = [];
        for (let v = 0; v < 6; v++) nums.push(pos.array[(base + v) * 3]!, pos.array[(base + v) * 3 + 2]!);
        keys.push(nums.join(','));
      }
      return keys;
    };
    expect(cardXZ(d, 3.0, 6.0), 'default 茎生叶域块计数应 = 48').toHaveLength(CAULINE_CARDS);
    expect(cardXZ(f, 3.0, 6.0), 'foliage 茎生叶域块计数应 = 48').toHaveLength(CAULINE_CARDS);
    expect(cardXZ(d, 3.0, 6.0), '双卡茎生叶卡 XZ 应逐位相等（茎场不读 preset——同 rng 流同决策）').toEqual(cardXZ(f, 3.0, 6.0));
  }, 30000);
});

describe('八宝新增语义（iris/hem/oph/hosta/zeph 无位——对生十字确定性方位 / 上部裸段 / 平顶浅穹序面 / 蕾-开 posHash 门）', () => {
  /** 卡块扫描（组 1 逐 6 顶点块——按 v 域分桶：cauline [3,6) / flower ≥7；
   *  顶点流 r0 r1 t1 | r0 t1 t0 ⇒ (v0+v1)/2 = 卡根边中点 Y 精确 / v2−v1 = 卡轴
   *  向量精确〔side × width 分量抵消〕） */
  interface Block {
    v: number;
    rootMidY: number;
    dirX: number;
    dirY: number;
    dirZ: number;
    centroidX: number;
    centroidZ: number;
    normalY: number;
    rand: number;
  }
  function scanBlocks(r: HylotelephiumGeometryResult): { cauline: Block[]; flower: Block[] } {
    const pos = r.geometry.getAttribute('position');
    const nrm = r.geometry.getAttribute('normal');
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const card = r.geometry.groups[1]!;
    const cauline: Block[] = [];
    const flower: Block[] = [];
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const vRoot = uv.array[base * 2 + 1]!;
      let cx = 0;
      let cz = 0;
      for (let k = 0; k < 6; k++) {
        cx += pos.array[(base + k) * 3]! / 6;
        cz += pos.array[(base + k) * 3 + 2]! / 6;
      }
      const block: Block = {
        v: vRoot,
        rootMidY: (pos.array[base * 3 + 1]! + pos.array[(base + 1) * 3 + 1]!) / 2,
        dirX: pos.array[(base + 2) * 3]! - pos.array[(base + 1) * 3]!,
        dirY: pos.array[(base + 2) * 3 + 1]! - pos.array[(base + 1) * 3 + 1]!,
        dirZ: pos.array[(base + 2) * 3 + 2]! - pos.array[(base + 1) * 3 + 2]!,
        centroidX: cx,
        centroidZ: cz,
        normalY: nrm.array[base * 3 + 1]!,
        rand: rand.array[base]!,
      };
      if (vRoot >= 3.0 && vRoot < 6.0) cauline.push(block);
      else if (vRoot >= 7.0) flower.push(block);
    }
    return { cauline, flower };
  }
  /** 茎基 XZ 重建（azDeg + originR——序面径向判定基准） */
  function stemBasesOf(r: HylotelephiumGeometryResult): { x: number; z: number }[] {
    return r.stats.scapes.map((s) => ({
      x: s.originR * Math.cos((s.azDeg * Math.PI) / 180),
      z: s.originR * Math.sin((s.azDeg * Math.PI) / 180),
    }));
  }

  it('对生十字确定性方位（零 rng 方位规则的账目面）：成对同 t 根位 Y 精确等值 + 对内叶轴方位差 ≈ π（±180° 对生）+ 节间对基方位差 ≈ π/2（十字交替——pair k 基方位 = 茎方位 + k×90°）；全茎叶轴水平分量 ≥ 0.7（水平放射读向——俯仰 8-40° ⇒ cos ≥ 0.766）', () => {
    const r = buildTracked(SEED0);
    const { cauline } = scanBlocks(r);
    expect(cauline.length, '茎生叶块应 = 48').toBe(CAULINE_CARDS);
    let badPairY = 0;
    let badOpposite = 0;
    let badDecussate = 0;
    let badHorizontal = 0;
    const azOf = (b: Block): number => Math.atan2(b.dirZ, b.dirX);
    for (let s = 0; s < 4; s++) {
      const stemLeaves = cauline.slice(s * 12, s * 12 + 12);
      for (let k = 0; k < 6; k++) {
        const a = stemLeaves[2 * k]!;
        const b = stemLeaves[2 * k + 1]!;
        if (Math.abs(a.rootMidY - b.rootMidY) > 1e-6) badPairY++; // 成对同 t（pointAt 精确等值）
        let dAz = Math.abs(azOf(a) - azOf(b));
        dAz = Math.min(dAz, Math.PI * 2 - dAz);
        if (Math.abs(dAz - Math.PI) > 0.3) badOpposite++; // ±180° 对生（jitter ±7° 容差）
        if (k > 0) {
          const prev = stemLeaves[2 * (k - 1)]!;
          let dBase = azOf(a) - azOf(prev);
          dBase = ((dBase % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
          dBase = Math.min(Math.abs(dBase - Math.PI / 2), Math.abs(dBase - (Math.PI * 2 - Math.PI / 2))); // ±90° 双向
          if (dBase > 0.3) badDecussate++; // 十字交替
        }
      }
      for (const leaf of stemLeaves) {
        const horiz = Math.hypot(leaf.dirX, leaf.dirZ);
        const len = Math.hypot(leaf.dirX, leaf.dirY, leaf.dirZ);
        if (horiz / len < 0.7) badHorizontal++; // 水平分量占优（俯仰 ≤ 40°）
      }
    }
    expect(badPairY, '成对同 t：对内根边中点 Y 应精确等值（caulineLeafT 成对等值序列 + pointAt 确定性插值的几何涌现）').toBe(0);
    expect(badOpposite, '对内方位差应 ≈ π（对生 ±180°——「叶对生」双源）').toBe(0);
    expect(badDecussate, '节间基方位差应 ≈ π/2（十字交替 decussate——对生叶序族内第六型的确定性实现）').toBe(0);
    expect(badHorizontal, '叶轴水平分量应 ≥ 0.7（水平放射主向——茎生叶体量主体层的外展读向）').toBe(0);
  }, 30000);

  it(`上部裸段 ≈28%（caulineLeafT 0.12-0.72 天然涌现）：最高茎生叶根 Y / 最高茎高 ⊂ [${BARE_TOP_RATIO_BAND[0]}, ${BARE_TOP_RATIO_BAND[1]}]（实测 0.727——P1 双问裸茎段 25% 读向贴齐 + 顶生序并入茎高上沿）`, () => {
    const r = buildTracked(SEED0);
    const { cauline } = scanBlocks(r);
    const maxLeafRootY = Math.max(...cauline.map((b) => b.rootMidY));
    const maxStemH = Math.max(...r.stats.scapes.map((s) => s.height));
    const ratio = maxLeafRootY / maxStemH;
    expect(ratio, `最高叶根/茎高 ${ratio.toFixed(3)} 应 ⊂ [${BARE_TOP_RATIO_BAND[0]}, ${BARE_TOP_RATIO_BAND[1]}]（上部裸段 1 − ratio ≈ 27% ≈ P1 R2 25% 读向）`).toBeGreaterThanOrEqual(BARE_TOP_RATIO_BAND[0]);
    expect(ratio).toBeLessThanOrEqual(BARE_TOP_RATIO_BAND[1]);
  }, 30000);

  it(`平顶浅穹序面（第十五式——花点版统计卡首例）：序径 ⊂ 域 [0.07, 0.11]（近缘参照带绝对米制）+ 每序花点高度带宽 ≤ 15mm（浅穹微凸 domeLiftRatio 0.15 + 微散布——非塔锥）+ 花点面轴垂向分量 ≥ ${FLOWER_NORMAL_Y_MIN}（花朝上-外读向——缘点外倾 ≤ atan(0.45) ≈ 24°）+ 花点卡心 ⊂ 序面圆域邻域（sunflower 位阵 ⊂ 序径圆域）`, () => {
    const r = buildTracked(SEED0);
    const { flower } = scanBlocks(r);
    expect(flower.length, '花点块应 = 160').toBe(FLOWER_POINT_CARDS);
    const bases = stemBasesOf(r);
    const maxCymeR = Math.max(...r.stats.scapes.map((s) => s.cymeDiameter / 2));
    let badRadius = 0;
    let badNormal = 0;
    for (let s = 0; s < r.stats.scapes.length; s++) {
      const scape = r.stats.scapes[s]!;
      expect(scape.cymeDiameter, `序 ${s} 径应 ⊂ 域 [0.07, 0.11]（cymeDiameterMin + posHash×span）`).toBeGreaterThanOrEqual(0.07 - 1e-9);
      expect(scape.cymeDiameter).toBeLessThanOrEqual(0.11 + 1e-9);
    }
    let badHeight = 0;
    for (let s = 0; s < r.stats.scapes.length; s++) {
      const pts = flower.slice(s * 40, s * 40 + 40);
      const ys = pts.map((b) => b.rootMidY + b.dirY / 2);
      const ySpread = Math.max(...ys) - Math.min(...ys);
      if (ySpread > 0.015) badHeight++;
    }
    for (const b of flower) {
      if (b.normalY < FLOWER_NORMAL_Y_MIN) badNormal++;
      let minD = Infinity;
      for (const base of bases) minD = Math.min(minD, Math.hypot(b.centroidX - base.x, b.centroidZ - base.z));
      if (minD > maxCymeR + 0.05) badRadius++; // 序面圆域邻域（茎顶游走漂移 + 卡半幅容差）
    }
    expect(badHeight, '每序花点高度带宽应 ≤ 15mm（平顶浅穹微凸——domeLiftRatio 0.15 × 序径 + 微散布的结构性涌现）').toBe(0);
    expect(badNormal, '花点面轴垂向分量应 ≥ 0.85（花朝上-外读向——平顶序面主读向）').toBe(0);
    expect(badRadius, '花点卡心应 ⊂ 序面圆域邻域（sunflower 位阵 ⊂ 序径圆域 + 茎顶漂移容差）').toBe(0);
  }, 30000);

  it('蕾-开 posHash 门（色层路由非几何二态）：gate 宿主 = aLeafRand ∈ [0,1)（3b 消费面 gate < budFraction ⇒ 蕾相色层）+ 蕾/盛放卡面位姿同构（门不进几何——无缩幅/无轴向改写〔vs hosta 夜开二态的卡幅/卡姿承载〕）+ 人口确定性 49 ⊂ budFraction 0.30 邻域', () => {
    const r = buildTracked(SEED0);
    const { flower } = scanBlocks(r);
    expect(r.stats.budPointCards, '蕾人口确定性计数（posHash 门——同 seed 同人口集）').toBe(BUD_POPULATION_HIGH);
    expect(r.stats.budPointCards / FLOWER_POINT_CARDS, '蕾人口比应 ⊂ budFraction 0.30 邻域 [0.24, 0.37]（确定性 hash 人口的统计涨落带）').toBeGreaterThanOrEqual(0.24);
    expect(r.stats.budPointCards / FLOWER_POINT_CARDS).toBeLessThanOrEqual(0.37);
    let badRand = 0;
    for (const b of flower) {
      if (b.rand < 0 || b.rand >= 1) badRand++; // gate 宿主 ∈ [0,1)
    }
    expect(badRand, '花点 aLeafRand 应 ∈ [0,1)（蕾-开门 posHash 宿主——统计卡位点阵语义）').toBe(0);
    // 蕾/盛放卡同构：全部花点卡宽一致（居中方卡 0.012——门零几何承载的结构证）
    const pos = r.geometry.getAttribute('position');
    const uv = r.geometry.getAttribute('uv');
    const card = r.geometry.groups[1]!;
    let badSize = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! < 7.0) continue;
      const w = Math.hypot(
        pos.array[(base + 1) * 3]! - pos.array[base * 3]!,
        pos.array[(base + 1) * 3 + 2]! - pos.array[base * 3 + 2]!,
      );
      if (Math.abs(w - HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID) > 1e-6) badSize++;
    }
    expect(badSize, '花点卡宽应恒 = 0.012（蕾/盛放同幅同姿——门为色层路由非几何二态）').toBe(0);
  }, 30000);
});

describe('茎发射确定性（短根茎侧芽丛基盘发射 + rank 均布——茎生体骨架语言断言面）', () => {
  it('4 茎基盘丛发射：茎数 = scapeCount 4、方位全圆覆盖（max 方位间隙 < π——rank 均布基相 + clumpAsymmetry posHash 散布）、originR ≤ fanBaseRadius×totalHeight（基盘圆域内 + rank 梯度保底）、茎高 ⊂ [0.92, 1.00]×totalHeight（茎顶即包络顶域）、每茎侧枝 0 / 花点 40（着序公式结构计数）', () => {
    const { stats } = buildTracked(SEED0);
    const p = HYLOTELEPHIUM_SLOT0_PROFILE;
    expect(stats.fans, 'fan 场账应 = 空表（fanCount 0——fan 组空的 stats 面）').toEqual([]);
    expect(stats.scapes, '茎数应 = scapeCount（短根茎侧芽丛拓扑基）').toHaveLength(p.scape.scapeCount);
    const azimuths: number[] = [];
    for (const scape of stats.scapes) {
      expect(scape.originR, `茎基点半径应 ≤ fanBaseRadius×totalHeight（基盘圆域内散布）`).toBeLessThanOrEqual(
        p.fanBaseRadius * stats.totalHeight + 1e-9,
      );
      expect(scape.originR, '茎基点半径应 > 0（rank 梯度非零端）').toBeGreaterThan(0);
      expect(scape.height, `茎高应 ⊂ [${p.scape.scapeHeightMin}, ${p.scape.scapeHeightMin + p.scape.scapeHeightSpan}]×totalHeight（茎顶即包络顶语义域）`).toBeGreaterThanOrEqual(p.scape.scapeHeightMin * stats.totalHeight - 1e-9);
      expect(scape.height).toBeLessThanOrEqual((p.scape.scapeHeightMin + p.scape.scapeHeightSpan) * stats.totalHeight + 1e-9);
      expect(scape.branches, '侧枝数应 = 0（茎直立不分枝三源直证）').toBe(0);
      expect(scape.flowers, '每茎花点数应 = 40（cymesPerScape 1 × flowerPointsPerCyme——密簇多花端着序公式）').toBe(HYLOTELEPHIUM_INFLORESCENCE_PARAMS.cymesPerScape * HYLOTELEPHIUM_INFLORESCENCE_PARAMS.flowerPointsPerCyme);
      azimuths.push(((scape.azDeg % 360) + 360) % 360);
    }
    azimuths.sort((a, b) => a - b);
    let maxGap = azimuths[0]! + 360 - azimuths[azimuths.length - 1]!;
    for (let i = 1; i < azimuths.length; i++) maxGap = Math.max(maxGap, azimuths[i]! - azimuths[i - 1]!);
    expect(maxGap, '茎方位应全圆覆盖（max 间隙 < 180°——rank 均布 + 散布抖动）').toBeLessThan(180);
    expect(stats.totalHeight, '涌现整株高应 ⊂ heightDomain 域').toBeGreaterThanOrEqual(p.heightDomain[0]!);
    expect(stats.totalHeight).toBeLessThanOrEqual(p.heightDomain[0]! + p.heightDomain[1]! + 1e-9);
  }, 30000);

  it('clusters 簇表（canopy 收割兼容面——BroadleafClusterStatsRecord 同构）：4 行（茎场扁平形态）、attach = 茎基点、dir 水平单位向（dirY = 0）、radius ≥ max(茎叶柱水平外沿下界, 序半径)（茎生体全柱竖包络）；**跨档跨卡恒等**（茎场生成不读 preset/档位——六组合 fans/scapes/clusters/totalHeight 逐位全等）', () => {
    const base = buildTracked(SEED0);
    expect(base.stats.clusters, '簇表行数应 = 茎数（茎场扁平形态）').toHaveLength(base.stats.scapes.length);
    for (const c of base.stats.clusters) {
      expect(c.dirY, '簇方向应水平（茎外向——dirY = 0）').toBe(0);
      expect(Math.abs(Math.hypot(c.dirX, c.dirZ) - 1), '簇方向应为单位向量').toBeLessThan(1e-9);
      expect(c.radius, '簇半径应 > 序半径下界（茎生体全柱包络含序冠）').toBeGreaterThan(0.035);
    }
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, HYLOTELEPHIUM_SLOT0_PROFILE, preset, level);
        expect(r.stats.fans, `${level}/${preset} fan 场应跨档跨卡恒等（空表）`).toEqual(base.stats.fans);
        expect(r.stats.scapes, `${level}/${preset} 茎场应跨档跨卡恒等（候选生成不读 preset/档位——发射省略不省略生成）`).toEqual(base.stats.scapes);
        expect(r.stats.clusters, `${level}/${preset} 簇表应跨档跨卡恒等（canopy 收割面一致性）`).toEqual(base.stats.clusters);
        expect(r.stats.totalHeight, `${level}/${preset} 整株高应跨档跨卡恒等`).toBeCloseTo(base.stats.totalHeight, 12);
      }
    }
  }, 60000);
});

describe('uv 三域契约与顶点属性（冻结接口 2——茎生叶 [3.0,5.95] ∥ 管 [6.0,6.97] ∥ 花点 [7.0,9.95]，阈值 3.0/6.0/7.0 族先例同构；**首域 [0, 3) fan 域空置零几何；全卡种 u = 横向空间坐标 {0,1}——花点统计卡零 s_c 锚〔统计卡位点阵语义 014.10R，oph 果卡同构〕**）', () => {
  /** 6 顶点卡横向空间坐标期望布局（emitCardSpatial 顶点流 r0 r1 t1 | r0 t1 t0） */
  const U_LAYOUT = [0, 1, 1, 0, 1, 0] as const;
  it('default High 卡组按 v 分流：茎生叶块 v ⊂ [3.0, 5.95] + u = 横向空间坐标 {0,1}（叶卡位点阵语义）；花点块 v ⊂ [7.0, 9.95] + u = 横向空间坐标 {0,1}（**统计卡零 s_c 锚**——非 signed 同值布局）；域间隙 (5.95,6.0)/(6.97,7.0) 零几何 + **[0, 3) fan 域零几何**；卡内 v 根→尖单调；管组 v ⊂ [6.0, 6.97]', () => {
    const r = buildTracked(SEED0);
    const dom = HYLOTELEPHIUM_CARD_V_DOMAINS;
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const card = r.geometry.groups[1]!;
    let caulineBlocks = 0;
    let flowerBlocks = 0;
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const vRoot = uv.array[base * 2 + 1]!;
      const vTip = uv.array[(base + 2) * 2 + 1]!;
      if (vTip <= vRoot) bad++; // 卡内 v 根→尖单调（全卡种同律）
      const cardRand = rand.array[base]!;
      const isFlower = vRoot >= 7.0;
      const isCauline = vRoot >= 3.0 && vRoot < 6.0;
      for (let k = 0; k < 6; k++) {
        const u = uv.array[(base + k) * 2]!;
        const v = uv.array[(base + k) * 2 + 1]!;
        if (rand.array[base + k]! !== cardRand) bad++; // aLeafRand 同卡同值
        if (isFlower) {
          if (v < dom.flower.vBase - 1e-6 || v > dom.flower.vTip + 1e-6) bad++; // 花点域
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++; // u = 横向空间坐标（非 s_c 锚）
        } else if (isCauline) {
          if (v < dom.caulineLeaf.vBase - 1e-6 || v > dom.caulineLeaf.vTip + 1e-6) bad++; // 茎生叶域
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++;
        } else {
          bad++; // v < 3.0 = fan 域零几何（fan 缺位的域结构侧）
        }
        if (cardRand < 0 || cardRand >= 1) bad++; // 全卡种 rand ∈ [0,1)
      }
      if (isFlower) flowerBlocks++;
      else if (isCauline) caulineBlocks++;
    }
    expect(bad, '卡组三域/u 语义/aLeafRand 契约应全量成立（fan 域零几何 + 任何域间隙或语义混用即红）').toBe(0);
    expect(caulineBlocks, '茎生叶块计数应 = stats.caulineLeafCards').toBe(r.stats.caulineLeafCards);
    expect(flowerBlocks, '花点块计数应 = stats.flowerCards').toBe(r.stats.flowerCards);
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

  it('foliage High 卡组全茎生叶域（零花点块——花序层关闭的结构性保证；管组恒在 [6.0, 6.97]——例外行语义）', () => {
    const r = buildTracked(SEED0, HYLOTELEPHIUM_SLOT0_PROFILE, 'foliage');
    const uv = r.geometry.getAttribute('uv');
    const card = r.geometry.groups[1]!;
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        if (v < 3.0 - 1e-6 || v > 5.95 + 1e-6) bad++;
      }
    }
    expect(bad, 'foliage 卡组应全 ⊂ 茎生叶域 [3.0, 5.95]（花序层关闭）').toBe(0);
    expect(r.geometry.groups[0]!.count, 'foliage 管组应恒在（管面 200——scapeClosesAtAlt 例外行）').toBe(TUBE_TRIS_HIGH * 3);
  }, 30000);

  it('aBend 卡内根→尖非降（emitCardSpatial 家族公式）；管组 aLeafRand/aBend 恒 0；aSeed 零提供 + 属性集恰五（merge 一致性）', () => {
    const r = buildTracked(SEED0);
    const bend = r.geometry.getAttribute('aBend');
    const rand = r.geometry.getAttribute('aLeafRand');
    const card = r.geometry.groups[1]!;
    let badBend = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) badBend++;
    }
    expect(badBend, '卡内 aBend 应根→尖非降').toBe(0);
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

  it('卡三角形绕向与法线一致：全卡种（茎生叶/花点）两三角 winding·normal = +1（014.10 修复轮右手基惯例回归锁——radialLeafCardOf normal = side × 弦向 / 花点 axis × w = normal 同律）', () => {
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
    expect(blocks, '卡块总数应 = 卡面 208').toBe(CARD_TOTAL);
    expect(bad, '全卡种两三角 winding·normal 应恒 +1（绕向反转回归锁）').toBe(0);
  }, 30000);
});

describe('贴地契约（原点 = 底部中心）', () => {
  it('minY 三档 × 双卡六组合全 0（minY 精确贴地平移语义不随档与卡源变化）', () => {
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, HYLOTELEPHIUM_SLOT0_PROFILE, preset, level);
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 60000);
});
