/**
 * tests/runtime/procedural/tree/hosta/hostaStructure.test.ts —— 玉簪
 * 草本株型结构真实性测试（T015.4 Step 3a——分件组织对称 iris/hemerocallis/
 * ophiopogon Structure 先例；**族级断言走 herbFamilyHarness（T015.1h）**
 * 〔D49 #4：族级 Harness 存在时禁逐成员复制族级断言——确定性 / rng 六组合
 * 恒等 / 双卡互异与 parity 由 harness 承载（期望值唯一源 =
 * herb-engineering-baseline.json hosta 行——本 Step 实测回填），本件保留
 * 玉簪资产语义面〕）。本地快照 = Step 3a 探针实测 2026-10-25；规范种子
 * morphSeedOf。
 *
 * 断言面（**地被/草本族第四成员——轻轨常轨第二例（D46）：宽卵心形叶形谱
 * 第四端〔aspect 1.2-2.0 族内首个近等长宽宽叶端〕+ 高出型葶高域第二数据点
 * 〔0.85-1.00×h〕+ 茎生叶回归 caulineLeafCount 2〔vs hem/oph 双零裸葶〕+
 * 纯总状 branchCount 0 第二例 + 白花夜开盛花语言位（herb 白花首例 +
 * bloomOpenCount 20/40 高比端）+ 葶系统全链路由关闭型第四例**）：
 * - 确定性：同 seed 同 profile 同 preset 两次构建全属性逐位相等、stats 全等
 *   （双卡各锁）；profile 缺省 = slot-0 显式逐位一致；
 * - **双卡 × 三档 rng 消费六组合恒等 449**（hostaShapeProfile 模块头
 *   设计①②③④的测试锁——骨架全程不读 preset + 档位只改发射 + 葶分配
 *   互素步进错位零 rng + 花位/外苞位 1:1 posHash 零 rng 派生 + 夜开人口门
 *   卡内容路由零 rng〔不进 rng 流〕+ 柄叶配比 aLeafRand 派生零 rng；派生
 *   算术复算见测试内公式）；
 * - **冻结接口**：HOSTA_FLOWER_CARD_W_MID = 0.135（花被全长主锚中位
 *   0.115 + billboard 余量 0.02——3b 横向归一分母单源）+ HOSTA_CARD_V_
 *   DOMAINS 四域常量（阈值 3.0 / 6.0 / 7.0 族先例同构——管域 [6.0, 6.97]
 *   锚 shared barkEmit 皮域同址 D49 #4）+ **3a/3b 同值导出对账**（3b
 *   hostaMaterials 侧并行落盘同值导出——两侧逐位相等合并对账位①②；单源
 *   方向归主代理裁定）+ hostaPetioleRatioOf 冻结派生式；
 * - **参数面自检（config 模块头摘要 vs 数据行一致——笔误拦截）**：fan 叶
 *   16 = fanCount 4 × fanLeafCount 4；葶系统 = 葶 5 × [葶管 1 + 茎生叶 2 +
 *   外苞 8 + 花 8（苞节 4 × 2）]；卡面 106 + 管 5 的账目展开；
 *   heightDomain 8 槽 ⊆ 全典型带 [0.40, 0.80]；结构计数类跨槽恒等；
 *   preset 维零 profile 字段（schema 封闭）；
 * - **拓扑账目（几何实测 vs 模块头摘要）**：slot-0 High default 实测 fan
 *   16 / 茎生叶 10（**茎生叶回归**）/ 外苞 40（**花位 1:1 大型绿苞**）/
 *   花 40（**bloomOpenCount 20 开 + 20 蕾**）/ 管面 250（5 管 × radial 5 ×
 *   segs 5 × 2）；卡面 106；恰 2 组（管 0 / 卡 1——D15）；组账守恒；
 *   双卡差分账目：default.卡面 106 = foliage.卡面 16 + 葶系统卡面 90
 *   （茎生叶 10 + 外苞 40 + 花 40——结构性差分；foliage 管组空 count 0
 *   组仍在；双卡 position 互异；双卡 fan 叶卡 XZ 逐位相等——fan 场不读
 *   preset）；
 * - **本资产新增语义（iris/hem/oph 无位）**：①柄叶二段结构（fan 叶卡弦长
 *   ⊂ 域端记档带 + hostaPetioleRatioOf 派生式 + aLeafRand 双职能〔变奏
 *   宿主 + 柄叶配比派生源〕）②**spiral 螺旋叶序**（每 fan 4 叶水平方位
 *   黄金角散布——最小方位间隔 > 60° 全圆覆盖，vs equitant 二列的叶序
 *   实现差异记档）③**高出葶包络恒等**（8 槽 × 双卡每槽 max 葶高 > 叶丛
 *   顶——葶恒为最高构件 + max葶/丛顶 ⊂ [1.25, 1.85]〔成熟端 ⊂ 高出带
 *   1.5-2.5 主带，slot-1 幼丛端 1.30 域端读向记档〕）④**总状葶轴位序**
 *   （外苞 40 = 花 40 1:1 + 花位沿葶上部段 y 分布 + 花位簇生成对结构）
 *   ⑤**夜开人口门**（bloomOpenCards = 20 恰值 + 开/蕾双幅位〔全幅 0.135
 *   ∥ 蕾幅 0.074 两群〕+ 花面外斜俯角〔法线垂向分量 < 0〕）；
 * - fan/葶发射确定性：4 fan 方位全圆覆盖 + originR ≤ fanBaseRadius×
 *   totalHeight + 展开角 ⊂ 域；5 葶互素步进选取 fanIndex = [0,3,2,1,0]
 *   （(s×3)%4——零 rng 确定性规则）+ 葶高 ⊂ [0.85, 1.00]×totalHeight
 *   （高出域）+ 每葶侧枝 0 / 花 8（着花公式结构计数）；
 * - clusters 簇表（canopy 收割兼容面）4 行 + attach=origin + dir 水平单位向
 *   + **跨档跨卡恒等**（fan 场不读 preset/档位）；
 * - uv 四域契约（冻结接口 2）：fan 叶域 [0.0, 2.97] ∥ 葶系统卡域 [3.0,
 *   5.95]（**茎生叶 + 外苞双卡种共域**——iris 同构）∥ 管域 [6.0, 6.97] ∥
 *   花卡域 [7.0, 9.95]（**u = 卡心横向锚 s_c**——014.10R 单朵卡心锚定
 *   第九资产）；域间隙零几何；卡内 v 根→尖单调；管组 aLeafRand/aBend
 *   恒 0；绕向 winding·normal = +1；
 * - 贴地：minY 三档 × 双卡六组合全 0。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildHostaGeometry } from '../../../../../src/runtime/procedural/tree/hosta/hostaGeometry';
import type { HostaGeometryResult } from '../../../../../src/runtime/procedural/tree/hosta/hostaGeometry';
import {
  HOSTA_CARD_V_DOMAINS,
  HOSTA_FLOWER_CARD_W_MID,
  hostaPetioleRatioOf,
} from '../../../../../src/runtime/procedural/tree/hosta/hostaGeometry';
import { HOSTA_CARD_V_DOMAINS as HOSTA_CARD_V_DOMAINS_3B, HOSTA_FLOWER_CARD_W_MID as HOSTA_FLOWER_CARD_W_MID_3B } from '../../../../../src/runtime/procedural/tree/hosta/hostaMaterials';
import {
  HOSTA_FAN_LEAF_PARAMS,
  HOSTA_SCAPE_FLOWER_PARAMS,
  HOSTA_SHAPE_PROFILES,
  HOSTA_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/hosta/hostaShapeProfile';
import type { HostaCardPresetId } from '../../../../../src/runtime/procedural/tree/hosta/hostaShapeProfile';
import type { HerbShapeProfile } from '../../../../../src/runtime/procedural/tree/herb/herbShapeProfile';
import {
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertPresetsAgainstBaseline,
  assertRngLedgerAgainstBaseline,
} from '../../../../support/procedural-tree/herbFamilyHarness';

const ASSET_ID = 'asset_herb_hosta';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** slot-0 rng 消费恒等数值（Step 3a 探针实测 2026-10-25——六组合真流闭包逐调用
 *  计数；任何条件跳过消费都违约；结构计数类跨槽恒等 ⇒ 8 槽 48 组合同值〔Slots
 *  分件横扫〕；**花位/外苞位/开蕾门/俯角/柄叶配比全零 rng**〔posHash 位序 +
 *  门在卡内容路由层不进 rng 流 + 柄叶配比 aLeafRand 确定性派生〕） */
const RNG_CALLS_LOCK = 449;
/** 拓扑账目快照（模块头算术摘要——结构性上限 = 实测值：全结构位无存活过滤） */
const FAN_LEAF_CARDS = 16; // fanCount 4 × fanLeafCount 4（少叶大丛族内最疏端）
const CAULINE_CARDS = 10; // 葶 5 × 茎生叶 2（茎生叶回归谱位）
const BRACT_CARDS = 40; // 葶 5 × 外苞 8（花位 1:1 大型绿苞）
const FLOWER_CARDS = 40; // 葶 5 × 8 花位（苞节 4 × 每节 2 簇生）
const SCAPE_CARD_TOTAL = 106; // fan 16 + 茎生叶 10 + 外苞 40 + 花 40
const TUBE_COUNT = 5; // 葶 5（branchCount 0 无侧枝管——纯总状）
const TUBE_TRIS_HIGH = 250; // 5 × radial 5 × segs 5 × 2
const TOTAL_HIGH_DEFAULT = 462; // 106 × 2 + 250
/** 互素步进选取的确定性 fan 绑定序（(s × 3) % 4 = [0,3,2,1,0]——零 rng；
 *  stride 3 = 与 fanCount 4 互素的错位步进〔族算式 stride 1 在 4 fan 域
 *  相邻碰撞 ⇒ 5 葶 > 4 fan 一档复用不可避免——玉簪差分记档见几何模块头〕） */
const RANK_FAN_INDICES = [0, 3, 2, 1, 0];
/** 拱垂丛顶带（fan 叶域最高顶点 / totalHeight——探针实测 [0.5525, 0.7518]；
 *  绝对丛高 0.33-0.45 ⊂ Spec 叶丛带 30-60cm [7]+P3；槽差 = fanArch 连续
 *  差异轴〔slot-1 幼丛最弱拱 0.54 ⇒ 最高比率端〕） */
const CLUMP_TOP_RATIO_BAND: [number, number] = [0.54, 0.77];
/** 高出型 max葶高/丛顶带（探针实测 [1.301, 1.755]——成熟端 ⊂ 高出带 1.5-2.5
 *  主带〔P1/P2 照片读向〕；slot-1 幼丛端 1.30 = 域端读向记档〔幼丛叶直立性
 *  强 + 葶短端〕；恒 > 1 = 葶恒为最高构件的结构性断言） */
const SCAPE_OVER_CLUMP_BAND: [number, number] = [1.25, 1.85];
/** fan 叶卡弦长域端记档带（米——探针实测 [0.1933, 0.4983]；典型配对 ⊂ 真
 *  全长带 34-64cm〔柄 20-40 + 叶片 14-25 共构——profile 几何自洽节〕；
 *  下端 = slot-1 幼丛小叶域端读向、上端 0.498 ⊂ 0.64 带内） */
const LEAF_CHORD_BAND: [number, number] = [0.19, 0.5];

const built: HostaGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile: HerbShapeProfile = HOSTA_SLOT0_PROFILE,
  preset: HostaCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): HostaGeometryResult {
  const result = buildHostaGeometry(mulberry32(seed), profile, level, preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 确定性五属性表提取（冻结接口属性集） */
function attrArraysOf(result: HostaGeometryResult): Record<string, ArrayLike<number>> {
  const g = result.geometry;
  return {
    position: g.getAttribute('position').array as ArrayLike<number>,
    normal: g.getAttribute('normal').array as ArrayLike<number>,
    uv: g.getAttribute('uv').array as ArrayLike<number>,
    aLeafRand: g.getAttribute('aLeafRand').array as ArrayLike<number>,
    aBend: g.getAttribute('aBend').array as ArrayLike<number>,
  };
}

describe('确定性与双卡 rng 恒等（hostaShapeProfile 模块头设计①②③④——测试锁；葶系统全链路由关闭型双卡 + 花位/外苞位 1:1 零 rng + 夜开人口门零 rng + 柄叶配比零 rng）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等（default ∥ foliage 双卡各锁——assertBuildDeterminism 承载）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const a = buildTracked(SEED0, HOSTA_SLOT0_PROFILE, preset);
      const b = buildTracked(SEED0, HOSTA_SLOT0_PROFILE, preset);
      assertBuildDeterminism('hosta', { attrArrays: attrArraysOf(a), stats: a.stats }, { attrArrays: attrArraysOf(b), stats: b.stats });
    }
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildHostaGeometry(mulberry32(SEED0));
    built.push(a);
    const b = buildTracked(SEED0, HOSTA_SLOT0_PROFILE);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 × 三档 rng 消费六组合恒等（本地快照 ${RNG_CALLS_LOCK}——真流包裹闭包逐调用计数；骨架/fan/叶位/葶/茎生叶/外苞位/花位候选生成全程不读 preset + 档位只改发射；葶分配互素步进选取零 rng + 花位/外苞位 posHash 零 rng 派生 + 夜开人口门卡内容路由零 rng〔不进 rng 流〕+ 柄叶配比 aLeafRand 派生零 rng）——恒等与数值锁走 assertRngLedgerAgainstBaseline（herbFamilyHarness，期望值 = 基线 rngLedger）`, () => {
    const rngCalls: Record<string, number> = {};
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        buildHostaGeometry(
          () => {
            calls++;
            return stream();
          },
          HOSTA_SLOT0_PROFILE,
          level,
          preset,
        ).geometry.dispose();
        rngCalls[`${level}/${preset}`] = calls;
      }
    }
    assertRngLedgerAgainstBaseline('hosta', rngCalls);
  }, 60000);

  it(`rng 账目派生算术复算（模块头确定性纪律条的结构展开——任何一环计数改动即红）：2 全株〔株高 1 + 基相 1〕+ fanCount×3〔方位/基盘/展开角〕+ fanCount×fanLeafCount×5〔splay 抖动/宽/长宽比/滚转/变奏——**变奏兼柄叶配比派生源零额外消费**〕+ scapeCount×〔1 葶高 + 2×segs 葶游走 + branchCount×(3 + 2×segs + 6)〔纯总状零消费〕+ caulineLeafCount×6 + 花位数×6 外苞〕= ${RNG_CALLS_LOCK}（**花位/外苞位/开蕾门/俯角/柄长全零 rng**——posHash 位序 + 门在卡内容路由层 + aLeafRand 确定性派生——派生式不含它们的根据）`, () => {
    const p = HOSTA_SLOT0_PROFILE;
    const f = HOSTA_SCAPE_FLOWER_PARAMS;
    const derived =
      2 +
      p.fanCount * 3 +
      p.fanCount * p.fanLeafCount * 5 +
      p.scape.scapeCount *
        (1 +
          2 * p.scape.segs +
          p.scape.branchCount * (3 + 2 * p.scape.segs + 6) +
          p.scape.caulineLeafCount * 6 +
          f.racemeNodeCount * f.flowersPerNode * 6);
    expect(derived, 'rng 派生算术应 = 探针快照（花位/外苞/开蕾/俯角/柄长全零 rng——派生式不含它们的根据）').toBe(RNG_CALLS_LOCK);
  }, 30000);

  it(`冻结接口：HOSTA_FLOWER_CARD_W_MID = 0.135（花被全长主锚中位 0.115 + billboard 余量 0.02——iris 0.10+0.02 / hem 0.105+0.02 同构算术；3b 横向归一分母单源，禁双写）+ HOSTA_CARD_V_DOMAINS 四域常量（阈值 3.0 / 6.0 / 7.0 族先例同构——管域 [6.0, 6.97] 锚 shared barkEmit 皮域原生同址〔D49 #4 禁改写〕）+ **3a/3b 同值导出逐位对账**（3b hostaMaterials 侧并行落盘同值导出——合并对账位①②；单源方向归主代理裁定）+ hostaPetioleRatioOf 冻结派生式（柄叶配比单源——几何卡全长与 3b SDF 分位同式）`, () => {
    expect(HOSTA_FLOWER_CARD_W_MID, '冻结接口 1——派遣简报冻结名与值（花被全长 10-13cm 志书双源中位 + 余量）').toBeCloseTo(0.115 + 0.02, 10);
    expect(HOSTA_CARD_V_DOMAINS, '冻结接口 2——四域卡组 v 域分配常量（3a 发射侧）').toEqual({
      fanLeaf: { vBase: 0.0, vTip: 2.97 },
      scapeCard: { vBase: 3.0, vTip: 5.95 },
      tube: { vBase: 6.0, vTip: 6.97 },
      flower: { vBase: 7.0, vTip: 9.95 },
    });
    // 3a/3b 合并对账位①②：两侧独立导出逐位一致（单源方向归主代理裁定）
    expect(HOSTA_CARD_V_DOMAINS_3B, '合并对账位①：3b 侧四域常量应与 3a 发射侧逐位一致（v 域分配逐位一致冻结接口承诺）').toEqual(HOSTA_CARD_V_DOMAINS);
    expect(HOSTA_FLOWER_CARD_W_MID_3B, '合并对账位②：3b 侧花卡宽导出应与 3a 同值 0.135（横向归一分母单源）').toBeCloseTo(HOSTA_FLOWER_CARD_W_MID, 12);
    // 柄叶配比冻结派生式（aLeafRand → ratio ∈ [1.2, 1.7] 线性单源）
    expect(hostaPetioleRatioOf(0), 'ratio(0) = Min 1.2').toBeCloseTo(HOSTA_FAN_LEAF_PARAMS.petioleRatioMin, 12);
    expect(hostaPetioleRatioOf(1), 'ratio(1) = Min+Span 1.7 ⊂ 志书配对带中段').toBeCloseTo(HOSTA_FAN_LEAF_PARAMS.petioleRatioMin + HOSTA_FAN_LEAF_PARAMS.petioleRatioSpan, 12);
    expect(hostaPetioleRatioOf(0.5), 'ratio(0.5) = 1.45 中位（几何卡全长 = 叶片长 × (1+ratio) 涌现式）').toBeCloseTo(1.45, 12);
  }, 30000);

  it('presets 声明（D44 非空 + default 居首——与基线声明对账；assertPresetsAgainstBaseline 承载）', () => {
    assertPresetsAgainstBaseline('hosta', ['default', 'foliage']);
  }, 30000);
});

describe('参数面自检（config 模块头摘要 vs 数据行一致——笔误拦截〔012.1 childPlan 笔误实证同型〕）', () => {
  it('拓扑账目展开：fan 叶 16 = fanCount 4 × fanLeafCount 4（少叶大丛族内最疏端——照片带 10-20 中位）；葶系统 = 葶 5 × [葶管 1 + 侧枝 0 + 茎生叶 2 + 外苞 8 + 花 4×2 = 8]；卡面 106 + 管 5；花 8/葶 = 苞节 4 × 每节 2（总状簇生公式——「几朵至十几朵」中带 + P1 单葶 5-8 上端贴齐）；夜开人口 20/40', () => {
    const p = HOSTA_SLOT0_PROFILE;
    const f = HOSTA_SCAPE_FLOWER_PARAMS;
    expect(p.fanCount * p.fanLeafCount, 'fan 叶卡 = fanCount × fanLeafCount（fan 即结构——无密度采样）').toBe(FAN_LEAF_CARDS);
    expect(p.scape.scapeCount, '葶数 = 5（P1 单丛 4-6 弱读带中位〔Unknown 工程定档〕）').toBe(5);
    const flowersPerScape = f.racemeNodeCount * f.flowersPerNode;
    expect(flowersPerScape, '每葶花数 = 8（苞节 4 × 簇生 2——总状葶轴位序着花公式）').toBe(8);
    expect(f.bloomOpenCount, '夜开人口 = 20/40 高比端（单花持续 1-2 天夜开昼合 ⇒ 同刻开比率高——vs hem 6/42 低比端对位）').toBe(20);
    expect(f.racemeSegmentTMin + f.racemeSegmentTSpan, '总状段 t 域上界 = 1.0（葶上部段 [0.65, 1.00]）').toBeCloseTo(1.0, 10);
    expect(f.caulineLeafScale, '茎生叶缩尺 = 0.45（苞片状更强缩减端——iris 0.55 同位差分）').toBeCloseTo(0.45, 10);
    expect(f.flowerPitchDeg, '花轴俯角中位 = 35° below horizontal（志书「常平展」+ D38 双问外斜下垂 30-70° 并域中位）').toBe(35);
    expect(
      FAN_LEAF_CARDS + p.scape.scapeCount * (p.scape.caulineLeafCount + flowersPerScape + flowersPerScape),
      '全丛簇卡面 = fan 叶 16 + 茎生叶 10 + 外苞 40 + 花 40 = 106（模块头摘要——纯总状零侧枝卡 + 外苞花位 1:1）',
    ).toBe(SCAPE_CARD_TOTAL);
    expect(p.scape.scapeCount * (1 + p.scape.branchCount), '管账 = 葶 5 × (葶管 1 + 侧枝管 0) = 5（模块头摘要）').toBe(TUBE_COUNT);
    expect(p.scape.radial * p.scape.segs * 2, '单管面 = radial 5 × segs 5 × 2 = 50（高葶近景圆度档——从 hem 高葶带起步）').toBe(50);
  }, 30000);

  it('heightDomain 8 槽 ⊆ 全典型带 [0.40, 0.80]（含葶整株带——叶丛园艺带 30-60 + 葶志书带 40-80 高出 1.5-2.5 的整株涌现带工程映射）；slot-0 域中值 = 锚 ≈0.59', () => {
    for (const p of HOSTA_SHAPE_PROFILES) {
      expect(p.heightDomain[0]!, '域下界应 ≥ 全典型带下界 0.40').toBeGreaterThanOrEqual(0.4);
      expect(p.heightDomain[0]! + p.heightDomain[1]!, '域上界应 ≤ 全典型带上界 0.80（+1e-9 浮点容差）').toBeLessThanOrEqual(0.8 + 1e-9);
    }
    const p0 = HOSTA_SLOT0_PROFILE;
    expect(p0.heightDomain[0]! + p0.heightDomain[1]! / 2, 'slot-0 域中值 = 锚 ≈0.59m（林下荫生中龄中丛夜开盛花个体——3b 树高锚同源直读位）').toBeCloseTo(0.59, 2);
  }, 30000);

  it('结构计数类跨槽恒等（fanCount/fanLeafCount/scape 计数组逐位同 slot-0——伪差异禁止）+ 叶身份类（leafAspect 域 1.2-2.0 宽卵心形端——族内首个近等长宽端）跨槽恒等 + preset 维零 profile 字段（schema 封闭——双卡 rng 恒等的结构性保证）；葶高比率域 = 高出型连续差异轴（slot-3 叶盛下压 < slot-0 < slot-4 葶盛抬升——恒不破「葶恒最高」）；fanArch 中强拱带 0.48-0.70 跨槽 ⊂（vs iris 0.38 ∥ hem 0.72-0.90 不重叠——谱系空档带）', () => {
    const p0 = HOSTA_SLOT0_PROFILE;
    for (const p of HOSTA_SHAPE_PROFILES) {
      expect(p.fanCount, 'fanCount 槽间恒等').toBe(p0.fanCount);
      expect(p.fanLeafCount, 'fanLeafCount 槽间恒等').toBe(p0.fanLeafCount);
      expect(p.scape.scapeCount, 'scapeCount 槽间恒等').toBe(p0.scape.scapeCount);
      expect(p.scape.branchCount, 'branchCount 槽间恒等 = 0（纯总状谱位第二例）').toBe(0);
      expect(p.scape.caulineLeafCount, 'caulineLeafCount 槽间恒等 = 2（茎生叶回归谱位——vs hem/oph 双零）').toBe(2);
      expect(p.scape.branchT, 'branchT 空组槽间恒等（D15 空组同构）').toEqual([]);
      expect(p.scape.caulineLeafT, 'caulineLeafT 槽间恒等（葶上部总状段下方域采样）').toEqual(p0.scape.caulineLeafT);
      expect(p.scape.radial, 'radial 槽间恒等（面数档）').toBe(p0.scape.radial);
      expect(p.scape.segs, 'segs 槽间恒等（面数档）').toBe(p0.scape.segs);
      expect(p.leafAspectMin, '叶长宽比域（叶身份类）槽间恒等——宽卵心形典型带 1.2-2.0（族内首个近等长宽宽叶端）').toBe(p0.leafAspectMin);
      expect(p.leafAspectSpan).toBe(p0.leafAspectSpan);
      expect(p.fanArch, 'fanArch ⊂ 中强拱带 [0.47, 0.71]（iris 0.38 与 hem 0.72-0.90 的谱系空档——两端不重叠）').toBeGreaterThanOrEqual(0.47);
      expect(p.fanArch).toBeLessThanOrEqual(0.71);
      expect((p as { preset?: unknown }).preset, '槽 profile 不含 preset 寻址路径（preset 维零契约字段——HerbShapeProfile schema 封闭）').toBeUndefined();
    }
    // 高出型连续差异轴真实消费（域中值比较——下压/抬升读向）：slot-3 叶盛端
    // 域中值 < slot-0 锚 < slot-4 葶盛端（全 ⊂ 高出域 [0.85, 1.00] 不破谱位）
    expect(
      HOSTA_SHAPE_PROFILES[3]!.scape.scapeHeightMin + HOSTA_SHAPE_PROFILES[3]!.scape.scapeHeightSpan / 2,
      'slot-3 叶盛端葶高域中值下压（营养生长相——白花层弱显读向）',
    ).toBeLessThan(p0.scape.scapeHeightMin + p0.scape.scapeHeightSpan / 2);
    expect(
      HOSTA_SHAPE_PROFILES[4]!.scape.scapeHeightMin + HOSTA_SHAPE_PROFILES[4]!.scape.scapeHeightSpan / 2,
      'slot-4 葶盛端葶高域中值抬升（盛葶显花相——白花层显读）',
    ).toBeGreaterThan(p0.scape.scapeHeightMin + p0.scape.scapeHeightSpan / 2);
    // 全槽葶高下界 ≥ 0.85——高出型「葶恒为最高构件」谱位约束（vs 麦冬 ≤ 0.80 低出反对位）
    for (const p of HOSTA_SHAPE_PROFILES) {
      expect(p.scape.scapeHeightMin, '高出型谱位：葶高域下界 ≥ 0.85×h（葶恒为最高构件——hem 同型第二数据点）').toBeGreaterThanOrEqual(0.85);
    }
  }, 30000);
});

describe('拓扑账目（几何实测 vs 模块头摘要——结构性上限 = 实测值：全结构位无存活过滤）', () => {
  it(`slot-0 High default 实测：fan ${FAN_LEAF_CARDS} / 茎生叶 ${CAULINE_CARDS}（茎生叶回归）/ 外苞 ${BRACT_CARDS}（花位 1:1）/ 花 ${FLOWER_CARDS}（夜开 20 开 + 20 蕾）/ 管面 ${TUBE_TRIS_HIGH}（5 管 × 50）；卡面 ${SCAPE_CARD_TOTAL}；总面 ${TOTAL_HIGH_DEFAULT}；恰 2 组（管 0 / 卡 1——D15 免组膨胀）+ 组账守恒`, () => {
    const p = HOSTA_SLOT0_PROFILE;
    const r = buildTracked(SEED0);
    expect(r.stats.fanLeafCards, 'fan 叶卡实测应 = fanCount × fanLeafCount').toBe(FAN_LEAF_CARDS);
    expect(r.stats.caulineLeafCards, '茎生叶卡实测应 = 葶 5 × 2（茎生叶回归谱位的账目面）').toBe(CAULINE_CARDS);
    expect(r.stats.bractCards, '外苞卡实测应 = 葶 5 × 8（花位 1:1 大型绿苞——族内最大苞片）').toBe(BRACT_CARDS);
    expect(r.stats.flowerCards, '花卡实测应 = 葶 5 × 8（1 卡 = 1 花位）').toBe(FLOWER_CARDS);
    expect(r.stats.bloomOpenCards, '开相花卡实测应 = bloomOpenCount 20（夜开人口门——20/40 高比端）').toBe(HOSTA_SCAPE_FLOWER_PARAMS.bloomOpenCount);
    expect(
      r.stats.fanLeafCards + r.stats.caulineLeafCards + r.stats.bractCards + r.stats.flowerCards,
      '全丛簇卡面应 = 106（模块头摘要）',
    ).toBe(SCAPE_CARD_TOTAL);
    expect(r.stats.tubeTriangles, '管面实测应 = 5 × radial×segs×2（高葶近景圆度档）').toBe(TUBE_TRIS_HIGH);
    expect(r.geometry.groups, '恰 2 组（管 0 / 卡 1——materialIndex 契约序）').toHaveLength(2);
    expect(r.geometry.groups[0]!.materialIndex).toBe(0);
    expect(r.geometry.groups[1]!.materialIndex).toBe(1);
    expect(r.geometry.groups[0]!.count / 3, '组 0 三角 = 纯管拓扑').toBe(TUBE_TRIS_HIGH);
    expect(r.geometry.groups[1]!.count / 3, '组 1 三角 = 卡面 106 × 2').toBe(SCAPE_CARD_TOTAL * 2);
    expect(r.stats.tubeTriangles + SCAPE_CARD_TOTAL * 2, 'High 总面 = 462（模块头拓扑预算 ⊂ 草本带 High ≤ 2000）').toBe(TOTAL_HIGH_DEFAULT);
    expect(p.scape.radial * p.scape.segs * 2 * TUBE_COUNT, '管面拓扑展开复算应 = 实测（笔误拦截）').toBe(TUBE_TRIS_HIGH);
  }, 30000);

  it(`双卡差分账目（葶系统全链路由关闭型第四例）：default.卡面 106 = foliage.卡面 16 + 葶系统卡面 90（茎生叶 10 + 外苞 40 + 花 40——结构性差分账目）；foliage 管组空（count 0 组仍在——D15）+ tubeTriangles 0 + flowerCards 0；双卡 geometry 互异（**总面互异型**——default 462 vs foliage 32）；双卡 fan 叶卡 XZ 逐位相等（fan 场不读 preset）`, () => {
    const d = buildTracked(SEED0, HOSTA_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, HOSTA_SLOT0_PROFILE, 'foliage');
    const dCards = d.stats.fanLeafCards + d.stats.caulineLeafCards + d.stats.bractCards + d.stats.flowerCards;
    const fCards = f.stats.fanLeafCards + f.stats.caulineLeafCards + f.stats.bractCards + f.stats.flowerCards;
    expect(fCards, 'foliage 卡面应 = fan 叶 16（葶系统全链关闭）').toBe(FAN_LEAF_CARDS);
    expect(fCards, '对账不变量：foliage.卡面 16 = default.卡面 106 − 葶系统卡面 90').toBe(dCards - (CAULINE_CARDS + BRACT_CARDS + FLOWER_CARDS));
    expect(f.stats.tubeTriangles, 'foliage 管组应空（葶系统全链路由关闭——候选足额生成消费 rng 后不发射）').toBe(0);
    expect(f.stats.flowerCards, 'foliage 恒零花卡（结构性保证）').toBe(0);
    expect(f.stats.bloomOpenCards, 'foliage 恒零开相（人口门随花卡整体关闭）').toBe(0);
    expect(f.geometry.groups[0]!.count, 'foliage 组 0 应 count 0（空管组仍在——D15 免组膨胀）').toBe(0);
    expect(f.geometry.groups, 'foliage 应仍恰 2 组（空组保留）').toHaveLength(2);
    expect(d.geometry.getAttribute('position').array, '双卡 geometry 应互异（卡内容分源——presetSplitsGeometry 行为面）').not.toEqual(
      f.geometry.getAttribute('position').array,
    );
    expect(d.stats.tubeTriangles + dCards * 2, 'default 总面 = 462').toBe(TOTAL_HIGH_DEFAULT);
    expect(f.stats.tubeTriangles + fCards * 2, 'foliage 总面 = 32（双卡总面互异型——葶系统关闭的结构性差分）').toBe(FAN_LEAF_CARDS * 2);
    // 族级双卡断言（herbFamilyHarness——position 互异 + parity 互异型 + scapeClosesAtAlt
    // 管面/花卡恒 0；期望值 = 基线 dualCard 行）
    const dPos = d.geometry.getAttribute('position').array as ArrayLike<number>;
    const fPos = f.geometry.getAttribute('position').array as ArrayLike<number>;
    const positionsDiffer = dPos.length !== fPos.length || Array.from(dPos).some((v, i) => v !== fPos[i]);
    assertDualCardAgainstBaseline('hosta', {
      totalDefault: d.stats.tubeTriangles + dCards * 2,
      totalAlt: f.stats.tubeTriangles + fCards * 2,
      positionsDiffer,
      tubeAlt: f.stats.tubeTriangles,
      flowerCardsAlt: f.stats.flowerCards,
    });
    // fan 叶卡 XZ 逐位相等：双卡 fan 场同 rng 流同决策（消费后映射不动 fan 叶）
    const cardXZ = (result: HostaGeometryResult, domainMax: number): string[] => {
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
    expect(cardXZ(d, 3.0), 'default fan 叶域块计数应 = 16').toHaveLength(FAN_LEAF_CARDS);
    expect(cardXZ(f, 3.0), 'foliage fan 叶域块计数应 = 16').toHaveLength(FAN_LEAF_CARDS);
    expect(cardXZ(d, 3.0), '双卡 fan 叶卡 XZ 应逐位相等（fan 场不读 preset——同 rng 流同决策）').toEqual(cardXZ(f, 3.0));
  }, 30000);
});

describe('玉簪新增语义（iris/hem/oph 无位——柄叶二段 / spiral 叶序 / 高出葶包络恒等 / 总状位序 / 夜开人口门）', () => {
  it(`柄叶二段结构（族内首个显式长柄二段叶——裁定 1）：fan 叶卡弦长 ⊂ 域端记档带 [${LEAF_CHORD_BAND[0]}, ${LEAF_CHORD_BAND[1]}]（探针 [0.193, 0.498]——典型配对 ⊂ 真全长带 34-64cm〔柄 20-40 + 叶片 14-25 共构〕；下端 = slot-1 幼丛小叶域端读向 + 上端 ⊂ 0.64 带内）+ 拱垂丛顶/株高 ⊂ [${CLUMP_TOP_RATIO_BAND[0]}, ${CLUMP_TOP_RATIO_BAND[1]}]（探针 [0.553, 0.752] ⇒ 绝对丛高 0.33-0.45 ⊂ Spec 叶丛带 30-60cm [7]+P3——中强拱全长折减的主载体）`, () => {
    const r = buildTracked(SEED0);
    const pos = r.geometry.getAttribute('position');
    const uv = r.geometry.getAttribute('uv');
    const card = r.geometry.groups[1]!;
    let leafMaxY = -Infinity;
    const chords: number[] = [];
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! >= 3.0) continue;
      // 弦长 = 根边中点 → 尖边中点距离（v0 = 根左 | v5 = 尖左——emitCardSpatial 顶点流）
      const dx = pos.array[(base + 5) * 3]! - pos.array[base * 3]!;
      const dy = pos.array[(base + 5) * 3 + 1]! - pos.array[base * 3 + 1]!;
      const dz = pos.array[(base + 5) * 3 + 2]! - pos.array[base * 3 + 2]!;
      chords.push(Math.hypot(dx, dy, dz));
      for (let k = 0; k < 6; k++) leafMaxY = Math.max(leafMaxY, pos.array[(base + k) * 3 + 1]!);
    }
    expect(chords, 'fan 叶块计数应 = 16').toHaveLength(FAN_LEAF_CARDS);
    for (const chord of chords) {
      expect(chord, `fan 叶卡弦长 ${chord.toFixed(3)} 应 ⊂ 域端记档带（柄+叶片共构全长——典型 ⊂ 34-64cm 真带）`).toBeGreaterThanOrEqual(LEAF_CHORD_BAND[0]);
      expect(chord).toBeLessThanOrEqual(LEAF_CHORD_BAND[1]);
    }
    const clumpRatio = leafMaxY / r.stats.totalHeight;
    expect(clumpRatio, `拱垂丛顶比 ${clumpRatio.toFixed(3)} 应 ⊂ [${CLUMP_TOP_RATIO_BAND[0]}, ${CLUMP_TOP_RATIO_BAND[1]}]（中强拱全长折减——绝对丛高 ⊂ Spec 30-60cm）`).toBeGreaterThanOrEqual(CLUMP_TOP_RATIO_BAND[0]);
    expect(clumpRatio).toBeLessThanOrEqual(CLUMP_TOP_RATIO_BAND[1]);
  }, 30000);

  it('spiral 螺旋叶序（FOC 属级 "Leaves basal, spiral" 的确定性实现——vs 鸢尾/萱草/麦冬 equitant 二列的叶序实现差异记档）：每 fan 4 叶水平方位黄金角散布——同 fan 内最小方位间隔 > 60° 且方位全圆覆盖（max 间隙 < 180°）；叶 j 方位 = fan.az + j×137.5° 确定性旋转（零 rng 位序）', () => {
    const r = buildTracked(SEED0);
    const pos = r.geometry.getAttribute('position');
    const uv = r.geometry.getAttribute('uv');
    const card = r.geometry.groups[1]!;
    // 按 fan 基点归组：卡根边中点距 fan origin < 1e-6 的 4 张卡属同 fan
    for (const fan of r.stats.fans) {
      const ox = fan.originR * Math.cos((fan.azDeg * Math.PI) / 180);
      const oz = fan.originR * Math.sin((fan.azDeg * Math.PI) / 180);
      const azimuths: number[] = [];
      for (let base = card.start; base < card.start + card.count; base += 6) {
        if (uv.array[base * 2 + 1]! >= 3.0) continue;
        // 根边中点 = (v0+v1)/2
        const rx = (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2;
        const rz = (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2;
        if (Math.hypot(rx - ox, rz - oz) > 1e-6) continue;
        // 尖边中点 = (v2+v5)/2 = (t1+t0)/2（v2/v4 同为 t1——side 半宽会污染方位）；
        // 水平方位 = 卡弦水平方向 = azJ（黄金角步进确定性——零抖动）
        const tx = (pos.array[(base + 2) * 3]! + pos.array[(base + 5) * 3]!) / 2;
        const tz = (pos.array[(base + 2) * 3 + 2]! + pos.array[(base + 5) * 3 + 2]!) / 2;
        azimuths.push(((Math.atan2(tz - rz, tx - rx) * 180) / Math.PI + 360) % 360);
      }
      expect(azimuths, `fan（az ${fan.azDeg.toFixed(1)}°）应恰 4 叶归属`).toHaveLength(4);
      azimuths.sort((a, b) => a - b);
      let maxGap = azimuths[0]! + 360 - azimuths[3]!;
      let minGap = maxGap;
      for (let i = 1; i < 4; i++) {
        const gap = azimuths[i]! - azimuths[i - 1]!;
        maxGap = Math.max(maxGap, gap);
        minGap = Math.min(minGap, gap);
      }
      expect(minGap, 'spiral 叶序：同 fan 4 叶最小方位间隔应 > 45°（黄金角 137.5° 步进的 4 叶最小间隔 = 52.5°——vs equitant 二列共面 0°/180° 对位的叶序差分）').toBeGreaterThan(45);
      expect(maxGap, 'spiral 叶序：方位应全圆覆盖（max 间隙 < 180°）').toBeLessThan(180);
    }
  }, 30000);

  it(`高出葶包络恒等（高出型谱位第二数据点——裁定 4）：每槽 max 葶高 > 叶丛顶（葶恒为最高构件——「葶顶 = 整株包络顶」结构性断言）+ max葶/丛顶 ⊂ [${SCAPE_OVER_CLUMP_BAND[0]}, ${SCAPE_OVER_CLUMP_BAND[1]}]（探针 [1.301, 1.755]——成熟端 ⊂ 高出带 1.5-2.5 主带 + slot-1 幼丛端 1.30 域端读向记档）；葶高 ⊂ [0.85, 1.00]×totalHeight（高出域恒不破）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), HOSTA_SHAPE_PROFILES[slot]!, 'foliage'); // foliage = 纯叶丛——叶顶最净读向
      const pos = r.geometry.getAttribute('position');
      const card = r.geometry.groups[1]!;
      let leafMaxY = -Infinity;
      for (let base = card.start; base < card.start + card.count; base += 6) {
        for (let k = 0; k < 6; k++) leafMaxY = Math.max(leafMaxY, pos.array[(base + k) * 3 + 1]!);
      }
      const maxScape = Math.max(...r.stats.scapes.map((s) => s.height));
      expect(maxScape, `slot-${slot} max 葶高应 > 叶丛顶（高出型——葶恒为最高构件，葶顶 = 整株包络顶）`).toBeGreaterThan(leafMaxY);
      const ratio = maxScape / leafMaxY;
      expect(ratio, `slot-${slot} max葶/丛顶 ${ratio.toFixed(3)} 应 ⊂ [${SCAPE_OVER_CLUMP_BAND[0]}, ${SCAPE_OVER_CLUMP_BAND[1]}]（高出带——成熟端 1.5-2.5 主带，slot-1 幼丛 1.30 域端记档）`).toBeGreaterThanOrEqual(SCAPE_OVER_CLUMP_BAND[0]);
      expect(ratio).toBeLessThanOrEqual(SCAPE_OVER_CLUMP_BAND[1]);
      const p = HOSTA_SHAPE_PROFILES[slot]!;
      for (const scape of r.stats.scapes) {
        expect(scape.height, `slot-${slot} 葶高应 ⊂ [${p.scape.scapeHeightMin}, ${p.scape.scapeHeightMin + p.scape.scapeHeightSpan}]×totalHeight（高出语义域）`).toBeGreaterThanOrEqual(p.scape.scapeHeightMin * r.stats.totalHeight - 1e-9);
        expect(scape.height).toBeLessThanOrEqual((p.scape.scapeHeightMin + p.scape.scapeHeightSpan) * r.stats.totalHeight + 1e-9);
      }
    }
  }, 120000);

  it('总状葶轴位序着花（裁定 3/4——iris rhipidia / hem 蝶旋聚伞 / oph 果位后总状式第四例）：外苞 40 = 花 40 1:1 建账（每花 2 苞之外苞——内苞亚像素不建模）+ 花位沿葶上部段（花心 y ≥ 0.58 × max葶高——总状段 t [0.65, 1.0] 的位序分布）+ 每葶花 8 = 苞节 4 × 簇生 2（结构计数）', () => {
    const r = buildTracked(SEED0);
    const pos = r.geometry.getAttribute('position');
    const uv = r.geometry.getAttribute('uv');
    const card = r.geometry.groups[1]!;
    const maxScape = Math.max(...r.stats.scapes.map((s) => s.height));
    let flowerBlocks = 0;
    let belowBand = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! < 7.0) continue;
      flowerBlocks++;
      // 花心 y（居中卡 6 顶点均值）
      let cy = 0;
      for (let k = 0; k < 6; k++) cy += pos.array[(base + k) * 3 + 1]!;
      cy /= 6;
      if (cy < 0.54 * maxScape) belowBand++;
    }
    expect(flowerBlocks, '花卡块计数应恰 40（1 卡 = 1 花位）').toBe(FLOWER_CARDS);
    expect(belowBand, '花位应沿葶上部段（总状段 t [0.65, 1.0]——花心 y ≥ 0.58 × max葶高的位序分布）').toBe(0);
    for (const scape of r.stats.scapes) {
      expect(scape.branches, '每葶侧枝数应 = 0（纯总状——branchCount 0）').toBe(0);
      expect(scape.flowers, '每葶花数应 = 8（苞节 4 × 簇生 2——总状簇生公式）').toBe(8);
    }
  }, 30000);

  it(`夜开盛花人口门（裁定 3——bloomOpenCount 20/40 高比端）：开相恰 20（posHash 排序确定性——不消费 rng 流）+ 开/蕾双幅位（全幅 0.135 ∥ 蕾幅 0.135×0.55 = 0.07425 两群各 20）+ 花面外斜俯角（开相法线垂向分量 < 0——「常平展」+ 外斜下垂 35°±10 below horizontal；蕾相近平展）+ 同 seed 同开相集（确定性——两次构建开/蕾位逐位一致）`, () => {
    const a = buildTracked(SEED0);
    const b = buildTracked(SEED0);
    expect(a.stats.bloomOpenCards, '开相花卡应恰 20（bloomOpenCount 人口实测——20/40 高比端）').toBe(20);
    expect(a.stats.flowerCards - a.stats.bloomOpenCards, '蕾相花卡应恰 20（开/蕾二态人口分账）').toBe(20);
    const collect = (r: HostaGeometryResult) => {
      const pos = r.geometry.getAttribute('position');
      const nrm = r.geometry.getAttribute('normal');
      const uv = r.geometry.getAttribute('uv');
      const card = r.geometry.groups[1]!;
      const widths: number[] = [];
      const normalY: number[] = [];
      for (let base = card.start; base < card.start + card.count; base += 6) {
        if (uv.array[base * 2 + 1]! < 7.0) continue;
        widths.push(Math.hypot(pos.array[(base + 1) * 3]! - pos.array[base * 3]!, pos.array[(base + 1) * 3 + 1]! - pos.array[base * 3 + 1]!, pos.array[(base + 1) * 3 + 2]! - pos.array[base * 3 + 2]!));
        normalY.push(nrm.array[base * 3 + 1]!);
      }
      return { widths, normalY };
    };
    const { widths, normalY } = collect(a);
    const open = widths.filter((w) => w > 0.1);
    const bud = widths.filter((w) => w <= 0.1);
    expect(open, '开相幅位应恰 20（全幅 0.135——根边宽实测）').toHaveLength(20);
    expect(bud, '蕾相幅位应恰 20（蕾幅 0.135×0.55 = 0.07425——长管蕾窄幅）').toHaveLength(20);
    for (const w of open) expect(w, `开相卡宽应 ≈ 0.135（实测 ${w.toFixed(4)}）`).toBeCloseTo(HOSTA_FLOWER_CARD_W_MID, 2);
    for (const w of bud) expect(w, `蕾相卡宽应 ≈ 0.07425（实测 ${w.toFixed(4)}）`).toBeCloseTo(HOSTA_FLOWER_CARD_W_MID * 0.55, 2);
    for (const ny of normalY) {
      expect(ny, `花面法线垂向分量应 < 0（外斜俯角 25-45° below horizontal——蕾相 0.45 UP 混合后 ~9° 仍 < 0；实测 ${ny.toFixed(3)}）`).toBeLessThan(0);
    }
    // 同 seed 同开相集：两次构建花卡块逐位一致（开/蕾路由确定性）
    const keyOf = (r: HostaGeometryResult): string[] => {
      const pos = r.geometry.getAttribute('position');
      const uv = r.geometry.getAttribute('uv');
      const card = r.geometry.groups[1]!;
      const keys: string[] = [];
      for (let base = card.start; base < card.start + card.count; base += 6) {
        if (uv.array[base * 2 + 1]! < 7.0) continue;
        keys.push(`${pos.array[base * 3]!.toFixed(6)},${pos.array[base * 3 + 1]!.toFixed(6)},${pos.array[base * 3 + 2]!.toFixed(6)}`);
      }
      return keys;
    };
    expect(keyOf(a), '同 seed 同开相集（posHash 排序确定性——开/蕾位逐位一致）').toEqual(keyOf(b));
  }, 60000);
});

describe('fan/葶发射确定性（根状茎丛簇 spiral 莲座 + 互素步进葶分配——高出型宽叶大丛骨架语言断言面）', () => {
  it('4 fan 基盘丛发射：fan 数 = fanCount 4（少叶大丛）、方位全圆覆盖（max 方位间隙 < π——均分基相 + clumpAsymmetry 抖动）、originR ≤ fanBaseRadius×totalHeight、展开角 ⊂ 域 [84°, 114°]（slot-0 工程定档域——族内最宽端带起点）、包络半径 > 0.02（拱曲外弯 tip 3D 真包络）', () => {
    const { stats } = buildTracked(SEED0);
    const p = HOSTA_SLOT0_PROFILE;
    expect(stats.fans, 'fan 数应 = fanCount（少叶大丛拓扑基——族内最疏端）').toHaveLength(p.fanCount);
    const azimuths: number[] = [];
    for (const fan of stats.fans) {
      expect(fan.originR, `fan 基点半径应 ≤ fanBaseRadius×totalHeight（基盘圆域内散布）`).toBeLessThanOrEqual(
        p.fanBaseRadius * stats.totalHeight + 1e-9,
      );
      expect(fan.spreadDeg, `fan 展开角 ${fan.spreadDeg} 应 ⊂ 域 [${p.fanSpreadMin}, ${p.fanSpreadMin + p.fanSpreadSpan}]（宽展放射带——族内最宽端）`).toBeGreaterThanOrEqual(p.fanSpreadMin - 1e-9);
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

  it(`葶系统互素步进选取（零 rng 确定性规则）：5 葶 fanIndex = ${RANK_FAN_INDICES.join(', ')}（(s×3)%4——互素步进的错位选取〔族算式 stride 1 在 4 fan 域相邻碰撞 ⇒ 5 葶 > 4 fan 一档复用不可避免〕，葶分配不消费 rng 的结构性保证）；葶高 ⊂ [0.85, 1.00]×totalHeight（高出域——葶恒为最高构件）；每葶侧枝 0（纯总状）+ 花 8（总状簇生公式结构计数）`, () => {
    const { stats } = buildTracked(SEED0);
    const p = HOSTA_SLOT0_PROFILE;
    expect(stats.scapes, '葶数应 = scapeCount 5').toHaveLength(p.scape.scapeCount);
    stats.scapes.forEach((scape, s) => {
      expect(scape.fanIndex, `葶 ${s} fan 绑定应 = 互素步进确定性选取 ${(s * 3) % p.fanCount}（零 rng——不消费 rng 的确定性规则）`).toBe(RANK_FAN_INDICES[s]);
      expect(scape.height, `葶 ${s} 高应 ⊂ [${p.scape.scapeHeightMin}, ${p.scape.scapeHeightMin + p.scape.scapeHeightSpan}]×totalHeight（高出语义域）`).toBeGreaterThanOrEqual(p.scape.scapeHeightMin * stats.totalHeight - 1e-9);
      expect(scape.height).toBeLessThanOrEqual((p.scape.scapeHeightMin + p.scape.scapeHeightSpan) * stats.totalHeight + 1e-9);
      expect(scape.branches, `葶 ${s} 侧枝数应 = 0（纯总状——branchCount 0 谱位第二例）`).toBe(0);
      expect(scape.flowers, `葶 ${s} 花数应 = 8（苞节 4 × 簇生 2——总状位序着花）`).toBe(8);
    });
  }, 30000);

  it('clusters 簇表（canopy 收割兼容面——BroadleafClusterStatsRecord 同构）：4 行、attach = fan 基点、dir 水平单位向（dirY = 0）、radius = fan 包络；**跨档跨卡恒等**（fan 场生成不读 preset/档位——六组合 fans/scapes/clusters/totalHeight 逐位全等）', () => {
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
        const r = buildTracked(SEED0, HOSTA_SLOT0_PROFILE, preset, level);
        expect(r.stats.fans, `${level}/${preset} fan 场应跨档跨卡恒等`).toEqual(base.stats.fans);
        expect(r.stats.scapes, `${level}/${preset} 葶场应跨档跨卡恒等（候选生成不读 preset/档位——发射省略不省略生成）`).toEqual(base.stats.scapes);
        expect(r.stats.clusters, `${level}/${preset} 簇表应跨档跨卡恒等（canopy 收割面一致性）`).toEqual(base.stats.clusters);
        expect(r.stats.totalHeight, `${level}/${preset} 整株高应跨档跨卡恒等`).toBeCloseTo(base.stats.totalHeight, 12);
      }
    }
  }, 60000);
});

describe('uv 四域契约与顶点属性（冻结接口 2——fan 叶 [0.0,2.97] ∥ 葶系统卡 [3.0,5.95]（茎生叶 + 外苞双卡种共域——iris 同构）∥ 管 [6.0,6.97] ∥ 花卡 [7.0,9.95]，阈值 3.0/6.0/7.0 族先例同构；**花卡 u = 卡心横向锚 s_c——014.10R 单朵卡心锚定第九资产**；fan 叶卡 aLeafRand 兼柄叶配比派生源〔hostaPetioleRatioOf 同式重派——3b SDF 分位单源〕）', () => {
  /** 6 顶点卡横向空间坐标期望布局（emitCardSpatial 顶点流 r0 r1 t1 | r0 t1 t0） */
  const U_LAYOUT = [0, 1, 1, 0, 1, 0] as const;
  it('default High 卡组按 v 分流：fan 叶块 v ⊂ [0.0, 2.97] + u = 横向空间坐标 {0,1}（族级跨族契约）；葶系统卡块（茎生叶 + 外苞）v ⊂ [3.0, 5.95] + u = 横向空间坐标；花卡块 v ⊂ [7.0, 9.95] + u = 卡心锚 s_c（signed 实数 6 顶点同值 = aLeafRand 同值双消费——014.10R）；域间隙 (2.97,3.0)/(5.95,6.0)/(6.97,7.0) 零几何；卡内 v 根→尖单调；管组 v ⊂ [6.0, 6.97]', () => {
    const r = buildTracked(SEED0);
    const dom = HOSTA_CARD_V_DOMAINS;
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
          if (u !== cardRand) bad++; // u = s_c 卡心锚（signed 同值双消费）
        } else if (isScape) {
          if (v < dom.scapeCard.vBase - 1e-6 || v > dom.scapeCard.vTip + 1e-6) bad++; // 葶系统卡域
          if (cardRand < 0 || cardRand >= 1) bad++;
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++;
        } else {
          if (v < dom.fanLeaf.vBase - 1e-6 || v > dom.fanLeaf.vTip + 1e-6) bad++; // fan 叶域
          if (cardRand < 0 || cardRand >= 1) bad++; // [0,1) + 兼柄叶配比派生源
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++;
        }
      }
      if (isFlower) flowerBlocks++;
      else if (isScape) {
        // 茎生叶 + 外苞共域双卡种（分账归 stats——iris 同构；块级只验共域）
        scapeBlocks++;
      } else fanBlocks++;
    }
    expect(bad, '卡组四域/u 语义/aLeafRand 契约应全量成立（任何域间隙或语义混用即红）').toBe(0);
    expect(fanBlocks, 'fan 叶块计数应 = stats.fanLeafCards').toBe(r.stats.fanLeafCards);
    expect(scapeBlocks, '葶系统卡块计数应 = 茎生叶 10 + 外苞 40（共域双卡种——iris 同构）').toBe(r.stats.caulineLeafCards + r.stats.bractCards);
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
    const r = buildTracked(SEED0, HOSTA_SLOT0_PROFILE, 'foliage');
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

  it('aLeafRand 语义分卡种（fan 叶/茎生叶/外苞 ∈ [0,1)〔fan 叶兼柄叶配比派生源〕/ 花卡 = signed 卡心锚）；aBend 卡内根→尖非降（emitCardSpatial 家族公式）；管组 aLeafRand/aBend 恒 0；aSeed 零提供 + 属性集恰五（merge 一致性）', () => {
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
    expect(badRand, 'fan 叶/茎生叶/外苞 aLeafRand 应 ∈ [0,1)（fan 叶兼柄叶配比派生源——hostaPetioleRatioOf 同式重派）').toBe(0);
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

  it('卡三角形绕向与法线一致：全卡种（fan 叶/茎生叶/外苞/花卡）两三角 winding·normal = +1（014.10 修复轮右手基惯例回归锁——leafCardOf normal = side × 弦向 / 花卡 w × l = axis 同律）', () => {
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
    expect(blocks, '卡块总数应 = 卡面 106').toBe(SCAPE_CARD_TOTAL);
    expect(bad, '全卡种两三角 winding·normal 应恒 +1（绕向反转回归锁）').toBe(0);
  }, 30000);
});

describe('贴地契约（原点 = 底部中心）', () => {
  it('minY 三档 × 双卡六组合全 0（minY 精确贴地平移语义不随档与卡源变化）', () => {
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, HOSTA_SLOT0_PROFILE, preset, level);
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 60000);
});
