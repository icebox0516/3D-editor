/**
 * tests/runtime/procedural/tree/coreopsis/coreopsisStructure.test.ts ——
 * 金鸡菊细葶多头高出株型结构真实性测试（T015.8 Step 3a——分件组织对称
 * miscanthus/hosta Structure 先例；**族级断言走 herbFamilyHarness（T015.1h）**
 * 〔D49 #4：族级 Harness 存在时禁逐成员复制族级断言——确定性 / rng 组合恒等 /
 * 双卡互异与 parity 由 harness 承载（期望值唯一源 = herb-engineering-
 * baseline.json coreopsis 行——本 Step 实测回填），本件保留金鸡菊资产语义面〕）。
 * 本地快照 = Step 3a 探针实测 2026-10-28；规范种子 morphSeedOf。
 *
 * 断言面（**地被/草本族第八成员——轻轨常轨第六例（D46）：头状花序形态语言
 * 族内首例〔朵级真比例头状复合花卡·第十七式候选「头状双域卡」——cos8θ 八瓣
 * 场 + 盘心点阵 + 总苞环单卡三域〕+ 细葶多头高出株型〔10 细葶单头 + 高出比
 * ~2× S1 双问直证〕+ 披针-匙形长柄叶 aspect 6-10〔族内叶形谱唯一空档填补〕
 * + 金黄花色轴 herb 首例〔蕾-开 posHash 阈值门 budFraction 0.25——色层路由
 * 非几何二态〕**）：
 * - 确定性：同 seed 同 profile 同 preset 两次构建全属性逐位相等、stats 全等
 *   （双卡各锁）；profile 缺省 = slot-0 显式逐位一致；
 * - **双卡 × 三档 rng 消费六组合恒等 397**（coreopsisShapeProfile 模块头
 *   设计①②③④的测试锁——骨架全程不读 preset + 档位只改发射 + 葶位零 rng
 *   确定性规则〔rank 错位 fan 绑定 + 两档 ladder 梯度〕+ 头状花卡位/仰角/
 *   蕾-开门 posHash 零 rng 派生；舌轮相位 = rng 第 2 draw 折入卡框旋转
 *   〔消费进流但不读 preset/档位〕；派生算术复算见测试内公式）；
 * - **冻结接口**：coreopsisHeadCardWidthOf 头状花卡宽公式（花径 × 1.30
 *   billboard 余量——**整头变径的公式单源**，方卡宽长同比各向同性；3b
 *   消费禁双写）+ coreopsisPetioleRatioOf 柄叶配比派生式（hosta 同构第二
 *   消费——几何卡全长与 3b SDF 分位同式单源）+ COREOPSIS_CARD_V_DOMAINS
 *   四域常量（阈值 3.0 / 6.0 / 7.0 族先例同构——葶系统卡域 = 茎生叶卡 20；
 *   管域 [6.0, 6.97] 锚 shared barkEmit 皮域同址 D49 #4；**与 3b 侧
 *   re-export 值逐位一致 = 合并对账位①②——3b 落盘后对账归合并面，本件
 *   不 import 材质模块〔3b 并行交付〕**）；
 * - **参数面自检（config 模块头摘要 vs 数据行一致——笔误拦截）**：fan 叶
 *   30 = fanCount 5 × fanLeafCount 6；葶系统 = 葶 10 × [葶管 1 + 茎生叶 2 +
 *   花卡 1]；卡面 60 + 管 10 的账目展开；heightDomain 8 槽 ⊆ 工程收敛带
 *   [0.40, 0.70]；结构计数类跨槽恒等；preset 维零 profile 字段（schema
 *   封闭）；
 * - **拓扑账目（几何实测 vs 模块头摘要）**：slot-0 High default 实测 fan
 *   30 / 茎生叶 20 / 花卡 10 / 蕾态人口 4（posHash 门确定性）/ 管面 320
 *   （10 管 × radial 4 × segs 4 × 2）；卡面 60；恰 2 组（管 0 / 卡 1
 *   ——D15）；组账守恒；双卡差分账目：default.卡面 60 = foliage.卡面 30
 *   （fan 恒全）+ 葶系统卡面 30（茎生叶 20 + 花卡 10——结构性差分）；
 *   **scapeClosesAtAlt true 标准型自锁：foliage 管面恒 0 + 花卡恒 0**
 *   （misc 标准型回标后连续第二例）；双卡 position 互异；双卡 fan 叶卡
 *   XZ 逐位相等（fan 场不读 preset）；
 * - **本资产新增语义（七先例无位）**：①**高出裸葶段 + 高出比 ~2×**（min
 *   葶顶 / max 叶尖 全槽 ⊂ [1.4, 3.0]——S1 双问「花层 ~2× 高出」承重带；
 *   slot-3 叶盛端带内下压 1.46 属设计端 + slot-4 花盛端 2.92 ⊂「极端配对
 *   至 ~3」profile 记档带）②**叶层上沿 ⊂ [0.30, 0.55]×h**（FOC 叶限
 *   proximal 1/4-1/3(-1/2) 带的涌现核对——典型 0.31-0.49 + slot-3 叶盛端
 *   0.54 极端配对记档）③**葶顶即包络顶**（bbox 高 / max 葶顶 ⊂ [1.06,
 *   1.13]——头状花卡心上抬 + 卡面全幅的包络顶读向）④**头状花卡整头真比例**
 *   （卡宽 = 冻结接口公式逐卡复算 + 卡心 ≈ 葶顶 + 0.45×卡宽〔wander 容差〕
 *   + 卡面法线仰角 20-45°〔normal.y ∈ [0.71, 0.94〕——「平展一轮」舌片
 *   平面语义的微外倾工程档〕+ 花径 ⊂ [0.04, 0.06] organ 域涌现）⑤**蕾-开
 *   posHash 门**（gate 宿主 = aLeafRand ∈ [0,1)；人口确定性 4/10；蕾/开
 *   卡面位姿同构〔色层路由非几何二态——门不进几何〕）⑥**葶位 ladder 零
 *   rng**（fanIndex = [0,2,4,1,3,0,2,4,1,3] 每 fan 双葶整除直配 + originR
 *   ≤ fanBaseRadius×totalHeight 两档内外环 + 方位全圆覆盖）⑦**柄叶二段**
 *   （fan 叶卡弦长 ⊂ [0.085, 0.345] 记档带——柄+叶片共构全长的涌现域；
 *   coreopsisPetioleRatioOf 公式锁〔hosta 同构第二消费〕）；
 * - clusters 簇表（canopy 收割兼容面）：**双层 15 行**（fan 场 5 行 level
 *   0 叶丛层 + 葶顶金黄花冠 10 行 level 1 高出冠层）+ attach = 基点 + dir
 *   水平单位向 + **跨档跨卡恒等**（场生成不读 preset/档位）；
 * - uv 四域契约（冻结接口 2）：fan 叶域 [0.0, 2.97] ∥ 葶系统卡域 [3.0,
 *   5.95]（茎生叶 20 卡）∥ 管域 [6.0, 6.97] ∥ 头状花卡域 [7.0, 9.95]
 *   （**全卡种 u = 横向空间坐标 {0,1}——头状花卡 = 整头器官大卡位点阵
 *   语义零 s_c 锚**）；域间隙 (2.97,3.0)/(5.95,6.0)/(6.97,7.0) 零几何；
 *   卡内 v 根→尖单调；管组 aLeafRand/aBend 恒 0；绕向 winding·normal
 *   = +1；
 * - 贴地：minY 三档 × 双卡六组合全 0。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildCoreopsisGeometry } from '../../../../../src/runtime/procedural/tree/coreopsis/coreopsisGeometry';
import type { CoreopsisGeometryResult } from '../../../../../src/runtime/procedural/tree/coreopsis/coreopsisGeometry';
import {
  COREOPSIS_CARD_V_DOMAINS,
  coreopsisHeadCardWidthOf,
  coreopsisPetioleRatioOf,
} from '../../../../../src/runtime/procedural/tree/coreopsis/coreopsisGeometry';
import {
  COREOPSIS_FAN_LEAF_PARAMS,
  COREOPSIS_HEAD_PARAMS,
  COREOPSIS_SHAPE_PROFILES,
  COREOPSIS_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/coreopsis/coreopsisShapeProfile';
import type { CoreopsisCardPresetId } from '../../../../../src/runtime/procedural/tree/coreopsis/coreopsisShapeProfile';
import type { HerbShapeProfile } from '../../../../../src/runtime/procedural/tree/herb/herbShapeProfile';
import {
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertPresetsAgainstBaseline,
  assertRngLedgerAgainstBaseline,
} from '../../../../support/procedural-tree/herbFamilyHarness';

const ASSET_ID = 'asset_herb_coreopsis';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** slot-0 rng 消费恒等数值（Step 3a 探针实测 2026-10-28——48 组合真流闭包逐
 *  调用计数；任何条件跳过消费都违约；结构计数类跨槽恒等 ⇒ 8 槽 48 组合同值
 *  〔Slots 分件横扫〕；**葶位零 rng + 头状花卡位/仰角/蕾-开门 posHash 零
 *  派生**〔rank 错位 fan 绑定 + 两档 ladder + 葶顶直挂 + 门全不进 rng 流〕
 *  = coreopsisShapeProfile 模块头算术摘要「预计 397」逐位对齐实测） */
const RNG_CALLS_LOCK = 397;
/** 拓扑账目快照（模块头算术摘要——结构性上限 = 实测值：全结构位无存活过滤） */
const FAN_LEAF_CARDS = 30; // fanCount 5 × fanLeafCount 6（族内纯结构卡谱中端下段）
const CAULINE_CARDS = 20; // 葶 10 × caulineLeafCount 2（低着位对生 1 对）
const HEAD_CARDS = 10; // 葶 10 × headsPerScape 1（头状单生茎顶直挂）
const CARD_TOTAL = 60; // fan 叶 30 + 茎生叶 20 + 花卡 10
const TUBE_COUNT = 10; // 葶 10（branchCount 0 无侧枝管——头状单生茎顶三源主读）
const TUBE_TRIS_HIGH = 320; // 10 × radial 4 × segs 4 × 2（细葶圆度档 = 族圆度下限）
const TOTAL_HIGH_DEFAULT = 440; // 60×2 + 320
const TOTAL_HIGH_FOLIAGE = 60; // 30×2（标准型管面恒 0）
/** 蕾态人口（slot-0 default High 实测 4/10——posHash 门确定性；budFraction
 *  0.25 工程档的确定性 hash 人口；色层路由非几何二态） */
const BUD_POPULATION_HIGH = 4;
/** 高出比带（min 葶顶 / max 叶尖——8 槽 default 实测 1.46-2.92；**S1 双问
 *  「花层 ~2× 高出」承重带**：均值 ~1.98 贴齐 + slot-3 叶盛端 1.46 设计端
 *  〔葶高域带内下压的花层近叶面读向〕+ slot-4 花盛端 2.92 ⊂ profile「极端
 *  配对至 ~3」记档带；硬地板 1.4 = 高出端谱位恒真） */
const CULM_OVER_LEAF_FLOOR = 1.4;
const CULM_OVER_LEAF_BAND: [number, number] = [1.4, 3.0];
/** 叶层上沿带（max 叶尖 Y / totalHeight——8 槽实测 0.308-0.541；FOC 叶限
 *  proximal 1/4-1/3(-1/2) ⇒ 工程 0.25-0.50 带的涌现核对：典型 0.31-0.49
 *  ⊂ 带内 + slot-3 叶盛端 0.54 微越 -1/2 变幅上沿属极端配对记档〔profile
 *  几何自洽节口径〕） */
const LEAF_TOP_RATIO_BAND: [number, number] = [0.3, 0.55];
/** 葶顶即包络顶带（bbox 高 / max 葶顶——8 槽实测 1.067-1.128：头状花卡心
 *  上抬 0.45×卡宽 + 卡面全幅的包络顶读向——头状单生茎顶下葶顶即株顶） */
const BBOX_OVER_CULM_BAND: [number, number] = [1.06, 1.13];
/** 头状花卡面法线仰角带（normal.y = cos(仰角 20-45°) ∈ [cos45°, cos20°]
 *  ——「平展一轮」S1/S2 双问的舌片平面语义：面朝天为主微外倾工程档） */
const HEAD_NORMAL_Y_BAND: [number, number] = [0.71, 0.94];
/** 葶顶直挂容差（卡心 Y vs 葶高 + 0.45×卡宽——游走垂直漂移 + minY 平移带宽） */
const HEAD_ROOT_Y_TOL = 0.03;
/** fan 叶卡弦长记档带（柄+叶片全长共构弦——8 槽实测 0.086-0.340；典型配对
 *  ⊂ 全叶长 10-31cm 真带〔profile 几何自洽节〕；柄段 = 叶片长 × 0.45-0.90
 *  的卡全长涌现域） */
const LEAF_CHORD_BAND: [number, number] = [0.085, 0.345];
/** 葶 fan 绑定 rank 错位序列（fanStride 1 ⇒ fanIndex = (s×2)%5 = [0,2,4,
 *  1,3] 双轮——**10 葶 > 5 fan 的每 fan 双葶整除直配**：步进 2 与 fanCount 5
 *  互素 ⇒ 前五葶 + 后五葶全 fan 覆盖，每 fan 恰 2 葶〔设计②整除扩展〕） */
const FAN_BINDING_EXPECTED = [0, 2, 4, 1, 3, 0, 2, 4, 1, 3];

const built: CoreopsisGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile: HerbShapeProfile = COREOPSIS_SLOT0_PROFILE,
  preset: CoreopsisCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): CoreopsisGeometryResult {
  const result = buildCoreopsisGeometry(mulberry32(seed), profile, level, preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 确定性五属性表提取（冻结接口属性集） */
function attrArraysOf(result: CoreopsisGeometryResult): Record<string, ArrayLike<number>> {
  const g = result.geometry;
  return {
    position: g.getAttribute('position').array as ArrayLike<number>,
    normal: g.getAttribute('normal').array as ArrayLike<number>,
    uv: g.getAttribute('uv').array as ArrayLike<number>,
    aLeafRand: g.getAttribute('aLeafRand').array as ArrayLike<number>,
    aBend: g.getAttribute('aBend').array as ArrayLike<number>,
  };
}

describe('确定性与双卡 rng 恒等（coreopsisShapeProfile 模块头设计①②③④——测试锁；葶系统全链路由关闭型·scapeClosesAtAlt true 标准型第八例〔misc 回标后连续第二例〕+ 葶位/头状花卡位/仰角/蕾-开门全零 rng）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等（default ∥ foliage 双卡各锁——assertBuildDeterminism 承载）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const a = buildTracked(SEED0, COREOPSIS_SLOT0_PROFILE, preset);
      const b = buildTracked(SEED0, COREOPSIS_SLOT0_PROFILE, preset);
      assertBuildDeterminism('coreopsis', { attrArrays: attrArraysOf(a), stats: a.stats }, { attrArrays: attrArraysOf(b), stats: b.stats });
    }
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildCoreopsisGeometry(mulberry32(SEED0));
    built.push(a);
    const b = buildTracked(SEED0, COREOPSIS_SLOT0_PROFILE);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 × 三档 rng 消费六组合恒等（本地快照 ${RNG_CALLS_LOCK} = 模块头算术摘要「预计 397」逐位对齐——真流包裹闭包逐调用计数；骨架/fan 位/fan 内叶位/葶位/茎生叶/头状花卡候选生成全程不读 preset + 档位只改发射；葶位零 rng 确定性规则〔rank 错位 fan 绑定 + 两档 ladder + seed 依赖旋转错位〕+ 头状花卡位葶顶直挂/仰角/蕾-开门 posHash 零 rng 派生〔门在卡内容色层路由层不进 rng 流——hyl 蕾-开门先例同构〕；舌轮相位 = rng 第 2 draw 折入卡框旋转〔消费进流但不读 preset/档位〕）——恒等与数值锁走 assertRngLedgerAgainstBaseline（herbFamilyHarness，期望值 = 基线 rngLedger）`, () => {
    const rngCalls: Record<string, number> = {};
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        buildCoreopsisGeometry(
          () => {
            calls++;
            return stream();
          },
          COREOPSIS_SLOT0_PROFILE,
          level,
          preset,
        ).geometry.dispose();
        rngCalls[`${level}/${preset}`] = calls;
      }
    }
    assertRngLedgerAgainstBaseline('coreopsis', rngCalls);
  }, 60000);

  it(`rng 账目派生算术复算（模块头确定性纪律条的结构展开——任何一环计数改动即红）：2 全株〔株高 1 + 基相 1〕+ fanCount 5×3〔fan 方位/散布/展开角〕+ 5×6 逐叶 5〔宽域/长宽比域/扇内方位偏移/俯仰/微尺度——第 5 draw 双职能兼 aLeafRand 宿主与柄配比派生源，零额外消费〕+ 葶 10×〔1 葶高域 + 2×segs 4 葶管游走 + branchCount 0×(3 + 2×segs + 6)〔头状单生零消费〕+ caulineLeafCount 2×6〔hyl 全 draw 谱〕+ 花卡 2〔花径域 1 + 舌轮相位 1——organ 组仅此两位 rng 消费〕〕= ${RNG_CALLS_LOCK}（**零侧枝 ⇒ 侧枝循环零迭代零消费**；葶位 ladder/头状花卡位/仰角/蕾-开门/盘心点阵位全零 rng——派生式不含它们的根据）`, () => {
    const p = COREOPSIS_SLOT0_PROFILE;
    const derived =
      2 +
      p.fanCount * 3 +
      p.fanCount * p.fanLeafCount * 5 +
      p.scape.scapeCount *
        (1 +
          2 * p.scape.segs +
          p.scape.branchCount * (3 + 2 * p.scape.segs + 6) +
          p.scape.caulineLeafCount * 6 +
          COREOPSIS_HEAD_PARAMS.headsPerScape * 2);
    expect(derived, 'rng 派生算术应 = 探针快照（葶位/头状花卡位/仰角/蕾-开门全零 rng——派生式不含它们的根据）').toBe(RNG_CALLS_LOCK);
  }, 30000);

  it(`冻结接口：coreopsisHeadCardWidthOf 头状花卡宽公式（**整头变径的公式单源**——花径 ×1.30 billboard 余量：舌片端齿外沿 + 总苞环边带；方卡宽长同比 ⇒ 归一卡内坐标各向同性〔3b SDF 盘心 discRatio/舌轮/总苞全比率直读〕；vs 先例花卡常量 W_MID 的整头变径差分——朵级真比例第十一例的尺寸面；3b import 消费禁双写）+ coreopsisPetioleRatioOf 柄叶配比冻结派生式（hosta 同构第二消费——几何卡全长与 3b SDF 分位同式）+ COREOPSIS_CARD_V_DOMAINS 四域常量（阈值 3.0 / 6.0 / 7.0 族先例同构——**葶系统卡域 = 茎生叶卡 20**；管域 [6.0, 6.97] 锚 shared barkEmit 皮域原生同址〔D49 #4 禁改写〕；**与 3b 侧 re-export 值逐位一致 = 合并对账位①②——3b coreopsisMaterials 落盘后对账归合并面，本件不 import 材质模块〔3b 并行交付零依赖〕**）`, () => {
    expect(coreopsisHeadCardWidthOf(0.05), '冻结接口 1a——头状花卡宽 = 花径 ×1.30（billboard 余量 30%）').toBeCloseTo(0.065, 10);
    expect(coreopsisHeadCardWidthOf(0.04), '花径域下端 4cm → 卡 5.2cm').toBeCloseTo(0.052, 10);
    expect(coreopsisHeadCardWidthOf(0.06), '花径域上端 6cm → 卡 7.8cm（三源带 3.8-7.6 重叠段工程主档）').toBeCloseTo(0.078, 10);
    expect(coreopsisHeadCardWidthOf(0.01), '花径下限守卫 0.02 防退化零宽卡（工程防御面）').toBeCloseTo(0.026, 10);
    expect(coreopsisPetioleRatioOf(0), '冻结接口 1b——ratio(0) = Min 0.45（柄比近等主档带下端）').toBeCloseTo(COREOPSIS_FAN_LEAF_PARAMS.petioleRatioMin, 12);
    expect(coreopsisPetioleRatioOf(1), 'ratio(1) = Min+Span 0.90 ⊂ 柄叶配对带（FRPS 柄 6-7/叶片 3.5-7 + FOC 1-5(-8)/5-12 双源重叠收敛）').toBeCloseTo(COREOPSIS_FAN_LEAF_PARAMS.petioleRatioMin + COREOPSIS_FAN_LEAF_PARAMS.petioleRatioSpan, 12);
    expect(COREOPSIS_CARD_V_DOMAINS, '冻结接口 2——四域卡组 v 域分配常量（葶系统卡域 = 茎生叶卡；头状花卡后置器官域）').toEqual({
      fanLeaf: { vBase: 0.0, vTip: 2.97 },
      scapeCard: { vBase: 3.0, vTip: 5.95 },
      tube: { vBase: 6.0, vTip: 6.97 },
      head: { vBase: 7.0, vTip: 9.95 },
    });
  }, 30000);

  it('presets 声明（D44 非空 + default 居首——与基线声明对账；assertPresetsAgainstBaseline 承载）', () => {
    assertPresetsAgainstBaseline('coreopsis', ['default', 'foliage']);
  }, 30000);
});

describe('参数面自检（config 模块头摘要 vs 数据行一致——笔误拦截〔012.1 childPlan 笔误实证同型〕）', () => {
  it('拓扑账目展开：fan 叶 30 = fanCount 5 × fanLeafCount 6（族内纯结构卡谱中端下段——FRPS「叶较少数」直证）；葶系统 = 葶 10 × [葶管 1 + 侧枝 0 + 茎生叶 2 + 花卡 1]；卡面 60 + 管 10；花卡 1/葶 = headsPerScape（头状单生茎顶三源主读）；管面 320 = 10 × radial 4 × segs 4 × 2（细葶圆度档 = 族圆度下限 + 葶长级 iris segs 4 同档邻接）', () => {
    const p = COREOPSIS_SLOT0_PROFILE;
    const h = COREOPSIS_HEAD_PARAMS;
    expect(p.fanCount * p.fanLeafCount, 'fan 叶卡 = fanCount × fanLeafCount（fan 即结构——30 族内纯结构卡谱中端下段）').toBe(FAN_LEAF_CARDS);
    expect(p.scape.scapeCount, '葶数 = 10（细茎多头——S1 双问 ~25-30 头大丛端的工程主档下段 + MNW multiple from base 直证）').toBe(10);
    expect(h.headsPerScape, '每葶头数 = 1（「头状花序在茎端单生」FRPS + MNW single at the top + NCS 三源主读——茎顶单一顶生直证）').toBe(1);
    expect(
      p.fanCount * p.fanLeafCount + p.scape.scapeCount * (p.scape.caulineLeafCount + h.headsPerScape),
      '全丛簇卡面 = fan 叶 30 + 茎生叶 20 + 花卡 10 = 60（模块头摘要——零侧枝管）',
    ).toBe(CARD_TOTAL);
    expect(p.scape.scapeCount * (1 + p.scape.branchCount), '管账 = 葶 10 × (葶管 1 + 侧枝管 0) = 10（模块头摘要）').toBe(TUBE_COUNT);
    expect(p.scape.radial * p.scape.segs * 2, '单管面 = radial 4 × segs 4 × 2 = 32（Ø 1.8-3.1mm 细茎圆度档——zeph 最简拓扑邻接）').toBe(32);
    expect(p.scape.radial * p.scape.segs * 2 * TUBE_COUNT, '管面拓扑展开复算应 = 实测（笔误拦截）').toBe(TUBE_TRIS_HIGH);
    expect(h.headDiameterMin, '花径域下限 = 0.040（三源带 3.8-7.6 重叠段工程主档 4-6——C1 带内取）').toBeCloseTo(0.04, 12);
    expect(h.headDiameterMin + h.headDiameterSpan, '花径域上限 = 0.060（朵级真比例第十一例尺度锚——花径 ⊇ 链下界 3.5cm）').toBeCloseTo(0.06, 12);
    expect(h.rayCount, '舌轮瓣数 = 8（cos8θ 八瓣场硬数值锚——NCS often 8 + MNW about 8 + FOC (5-)8(-12+) 三重 + S2 双问 8）').toBe(8);
    expect(h.discRatio, '盘心径/花径 = 0.26（盘心域尺度基——总苞 6-12mm + 管状花盘延展的工程换算）').toBeCloseTo(0.26, 12);
    expect(h.discDotCount, '盘心点阵数 = 48（numerous 30-150+ 带位下中段统计纹理档）').toBe(48);
    expect(h.phyllaryRingCount, '总苞环齿数 = 8（2 层 8 片的环带统计表达——FOC 属级直句）').toBe(8);
    expect(h.budFraction, '蕾-开人口比 = 0.25（S1 多时相并存读向——posHash 门不进 rng 流）').toBeCloseTo(0.25, 12);
    expect(COREOPSIS_FAN_LEAF_PARAMS.caulineLeafScale, '茎生叶尺度乘子 = 0.40（线形无柄缩小档——iris 0.55/hosta 0.45 谱下段）').toBeCloseTo(0.4, 12);
  }, 30000);

  it('heightDomain 8 槽 ⊆ 工程收敛带 [0.40, 0.70]（Spec 主档 0.3-0.6 + 园艺 30-91cm 中段的工程收敛——中端带第八点：hyl 0.30-0.70 与 hosta 0.50-0.68 邻带之间）；slot-0 域 = [0.48, 0.62] 中值段', () => {
    for (const p of COREOPSIS_SHAPE_PROFILES) {
      expect(p.heightDomain[0]!, '域下界应 ≥ 工程收敛带下界 0.40').toBeGreaterThanOrEqual(0.4);
      expect(p.heightDomain[0]! + p.heightDomain[1]!, '域上界应 ≤ 工程收敛带上界 0.70（+1e-9 浮点容差）').toBeLessThanOrEqual(0.7 + 1e-9);
    }
    const p0 = COREOPSIS_SLOT0_PROFILE;
    expect(p0.heightDomain[0]!, 'slot-0 域下界 = 0.48（中值段——花境中龄盛花中丛锚）').toBeCloseTo(0.48, 10);
    expect(p0.heightDomain[0]! + p0.heightDomain[1]!, 'slot-0 域上界 = 0.62').toBeCloseTo(0.62, 10);
  }, 30000);

  it('结构计数类跨槽恒等（fanCount/fanLeafCount/scape 计数组逐位同 slot-0——伪差异禁止）+ 叶身份类（叶片长宽比域 6-10 披针-匙形）跨槽恒等 + preset 维零 profile 字段（schema 封闭）+ 零值组跨槽恒等（branchT 空数组——D15 空组同构）；葶高比率域 = 高出端带内浮动（slot-3 叶盛下压 < slot-0 < slot-4 花盛抬升——恒 ⊂ [0.78, 0.95] 不破高出端谱位语义）', () => {
    const p0 = COREOPSIS_SLOT0_PROFILE;
    for (const p of COREOPSIS_SHAPE_PROFILES) {
      expect(p.fanCount, 'fanCount 槽间恒等 = 5（基部分枝丛拓扑基）').toBe(p0.fanCount);
      expect(p.fanLeafCount, 'fanLeafCount 槽间恒等 = 6（对生簇生卡位工程定档）').toBe(p0.fanLeafCount);
      expect(p.scape.scapeCount, 'scapeCount 槽间恒等 = 10（细茎多头竖线拓扑基）').toBe(p0.scape.scapeCount);
      expect(p.scape.branchCount, 'branchCount 槽间恒等 = 0（头状单生茎顶三源主读——零值谱位第六例）').toBe(0);
      expect(p.scape.branchT, 'branchT 空组槽间恒等（D15 空组同构）').toEqual([]);
      expect(p.scape.caulineLeafCount, 'caulineLeafCount 槽间恒等 = 2（对生 1 对茎生叶低着位）').toBe(2);
      expect(p.scape.caulineLeafT, 'caulineLeafT 低着位序列槽间恒等 [0.10, 0.30]').toEqual([0.1, 0.3]);
      expect(p.scape.radial, 'radial 槽间恒等（面数档 = 族圆度下限）').toBe(p0.scape.radial);
      expect(p.scape.segs, 'segs 槽间恒等（面数档——葶长级 iris segs 4 同档）').toBe(p0.scape.segs);
      expect(p.leafAspectMin, '叶片长宽比域（叶身份类）槽间恒等——披针-匙形 6-10（族内叶形谱唯一空档填补：宽卵 1.2-2.0/长圆 1.3-3.5 与剑形 12.5-15 之间）').toBe(p0.leafAspectMin);
      expect(p.leafAspectSpan).toBe(p0.leafAspectSpan);
      expect((p as { preset?: unknown }).preset, '槽 profile 不含 preset 寻址路径（preset 维零契约字段——HerbShapeProfile schema 封闭）').toBeUndefined();
    }
    // 高出端连续差异轴真实消费（域中值比较）：slot-3 叶盛端下压 < slot-0 锚 <
    // slot-4 花盛端抬升（全 ⊂ [0.78, 0.95] 不破高出端谱位语义）
    const midOf = (p: HerbShapeProfile): number => p.scape.scapeHeightMin + p.scape.scapeHeightSpan / 2;
    expect(midOf(COREOPSIS_SHAPE_PROFILES[3]!), 'slot-3 叶盛端葶高域中值下压（花层近叶面上沿读向）').toBeLessThan(midOf(p0));
    expect(midOf(COREOPSIS_SHAPE_PROFILES[4]!), 'slot-4 花盛端葶高域中值抬升（葶顶即整株包络顶、金黄花头顶置显读）').toBeGreaterThan(midOf(p0));
    for (const p of COREOPSIS_SHAPE_PROFILES) {
      expect(p.scape.scapeHeightMin, '葶高域下界 ≥ 0.78（高出端谱位——hem 0.85-1.00 同谱带偏下段）').toBeGreaterThanOrEqual(0.78);
      expect(p.scape.scapeHeightMin + p.scape.scapeHeightSpan, '葶高域上界 ≤ 0.95×h').toBeLessThanOrEqual(0.95 + 1e-9);
    }
  }, 30000);
});

describe('拓扑账目（几何实测 vs 模块头摘要——结构性上限 = 实测值：全结构位无存活过滤）', () => {
  it(`slot-0 High default 实测：fan ${FAN_LEAF_CARDS} / 茎生叶 ${CAULINE_CARDS} / 花卡 ${HEAD_CARDS} / 蕾态人口 ${BUD_POPULATION_HIGH}（posHash 门确定性）/ 管面 ${TUBE_TRIS_HIGH}（10 管 × 32）；卡面 ${CARD_TOTAL}；总面 ${TOTAL_HIGH_DEFAULT}；恰 2 组（管 0 / 卡 1——D15 免组膨胀）+ 组账守恒`, () => {
    const r = buildTracked(SEED0);
    expect(r.stats.fanLeafCards, 'fan 叶卡实测应 = 5 × 6（族内纯结构卡谱中端下段）').toBe(FAN_LEAF_CARDS);
    expect(r.stats.caulineLeafCards, '茎生叶卡实测应 = 葶 10 × 2（低着位对生 1 对）').toBe(CAULINE_CARDS);
    expect(r.stats.headCards, '花卡实测应 = 葶 10 × 头 1（头状单生茎顶直挂——着花公式）').toBe(HEAD_CARDS);
    expect(r.stats.budCards, '蕾态人口实测应 = 4（posHash 门确定性计数 4/10——budFraction 0.25 邻域的确定性 hash 人口；账目面对账位〔misc newSpikeCards 同构〕）').toBe(BUD_POPULATION_HIGH);
    expect(
      r.stats.fanLeafCards + r.stats.caulineLeafCards + r.stats.headCards,
      '全丛簇卡面应 = 60（模块头摘要——fan 30 + 茎生叶 20 + 花卡 10）',
    ).toBe(CARD_TOTAL);
    expect(r.stats.tubeTriangles, '管面实测应 = 10 × radial×segs×2（细葶圆度档）').toBe(TUBE_TRIS_HIGH);
    expect(r.geometry.groups, '恰 2 组（管 0 / 卡 1——materialIndex 契约序）').toHaveLength(2);
    expect(r.geometry.groups[0]!.materialIndex).toBe(0);
    expect(r.geometry.groups[1]!.materialIndex).toBe(1);
    expect(r.geometry.groups[0]!.count / 3, '组 0 三角 = 纯管拓扑').toBe(TUBE_TRIS_HIGH);
    expect(r.geometry.groups[1]!.count / 3, '组 1 三角 = 卡面 60 × 2').toBe(CARD_TOTAL * 2);
    expect(r.stats.tubeTriangles + CARD_TOTAL * 2, 'High 总面 = 440（模块头拓扑预算 ⊂ 草本带 ≤ 2000——Step 1 预估 360-440 带内上段逐位对齐：管面主导构型 320 + 三域卡面 120）').toBe(TOTAL_HIGH_DEFAULT);
    expect(COREOPSIS_SLOT0_PROFILE.scape.radial * COREOPSIS_SLOT0_PROFILE.scape.segs * 2 * TUBE_COUNT, '管面拓扑展开复算应 = 实测（笔误拦截）').toBe(TUBE_TRIS_HIGH);
  }, 30000);

  it(`双卡差分账目（葶系统全链路由关闭型·scapeClosesAtAlt true 标准型第八例〔misc 标准型回标后连续第二例〕）：default.卡面 60 = foliage.卡面 30（fan 恒全）+ 葶系统卡面 30（茎生叶 20 + 花卡 10——结构性差分）；**foliage 管面恒 0**（管组空 count 0 组仍在 D15）+ foliage 花卡恒 0（花器官层 alt=0 资产测试侧自锁）+ 双卡 fan 叶卡 XZ 逐位相等（fan 场不读 preset）+ 双卡 geometry 互异（总面互异型 440 vs 60）`, () => {
    const d = buildTracked(SEED0, COREOPSIS_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, COREOPSIS_SLOT0_PROFILE, 'foliage');
    const dCards = d.stats.fanLeafCards + d.stats.caulineLeafCards + d.stats.headCards;
    const fCards = f.stats.fanLeafCards + f.stats.caulineLeafCards + f.stats.headCards;
    expect(fCards, 'foliage 卡面应 = fan 30（葶系统全链关闭——纯叶丛营养态）').toBe(FAN_LEAF_CARDS);
    expect(fCards, '对账不变量：foliage.卡面 30 = default.卡面 60 − 葶系统卡面 30').toBe(dCards - (CAULINE_CARDS + HEAD_CARDS));
    expect(f.stats.tubeTriangles, 'foliage 管面应恒 0（scapeClosesAtAlt true 标准型——花茎 = 花器承体可关，vs hyl 例外行 200 的回标续例）').toBe(0);
    expect(f.geometry.groups[0]!.count, 'foliage 组 0 应 count 0（管组空组仍在——D15）').toBe(0);
    expect(f.stats.headCards, 'foliage 恒零花卡（花器官层 alt=0 自锁断言——结构性保证）').toBe(0);
    expect(f.stats.caulineLeafCards, 'foliage 恒零茎生叶卡（葶系统全链关闭跨器官）').toBe(0);
    expect(f.stats.budCards, 'foliage 恒零蕾态人口（花器官层关闭的门人口面）').toBe(0);
    expect(f.geometry.groups, 'foliage 应仍恰 2 组').toHaveLength(2);
    expect(d.geometry.getAttribute('position').array, '双卡 geometry 应互异（卡内容分源——presetSplitsGeometry 行为面）').not.toEqual(
      f.geometry.getAttribute('position').array,
    );
    expect(d.stats.tubeTriangles + dCards * 2, 'default 总面 = 440').toBe(TOTAL_HIGH_DEFAULT);
    expect(f.stats.tubeTriangles + fCards * 2, 'foliage 总面 = 60（双卡总面互异型——葶系统全链关闭的结构性差分）').toBe(TOTAL_HIGH_FOLIAGE);
    // 族级双卡断言（herbFamilyHarness——position 互异 + parity 互异型 + 基线
    // dualCard 行 scapeClosesAtAlt=true〔标准型：管零 + 花卡零断言生效〕）
    const dPos = d.geometry.getAttribute('position').array as ArrayLike<number>;
    const fPos = f.geometry.getAttribute('position').array as ArrayLike<number>;
    const positionsDiffer = dPos.length !== fPos.length || Array.from(dPos).some((v, i) => v !== fPos[i]);
    assertDualCardAgainstBaseline('coreopsis', {
      totalDefault: d.stats.tubeTriangles + dCards * 2,
      totalAlt: f.stats.tubeTriangles + fCards * 2,
      positionsDiffer,
      tubeAlt: f.stats.tubeTriangles,
      flowerCardsAlt: f.stats.headCards,
    });
    // fan 叶卡 XZ 逐位相等：双卡 fan 场同 rng 流同决策（消费后映射不动 fan）
    const cardXZ = (result: CoreopsisGeometryResult): string[] => {
      const pos = result.geometry.getAttribute('position');
      const uv = result.geometry.getAttribute('uv');
      const card = result.geometry.groups[1]!;
      const keys: string[] = [];
      for (let base = card.start; base < card.start + card.count; base += 6) {
        if (uv.array[base * 2 + 1]! >= 3.0) continue; // 只取 fan 叶域 [0, 3)
        const nums: number[] = [];
        for (let v = 0; v < 6; v++) nums.push(pos.array[(base + v) * 3]!, pos.array[(base + v) * 3 + 2]!);
        keys.push(nums.join(','));
      }
      return keys;
    };
    expect(cardXZ(d), 'default fan 叶域块计数应 = 30').toHaveLength(FAN_LEAF_CARDS);
    expect(cardXZ(f), 'foliage fan 叶域块计数应 = 30').toHaveLength(FAN_LEAF_CARDS);
    expect(cardXZ(d), '双卡 fan 叶卡 XZ 应逐位相等（fan 场不读 preset——同 rng 流同决策）').toEqual(cardXZ(f));
  }, 30000);
});

describe('金鸡菊新增语义（七先例无位——细葶多头高出株型 / 头状双域卡 / 蕾-开门 / 葶位 ladder / 柄叶二段）', () => {
  /** 卡块扫描（组 1 逐 6 顶点块——按 v 域分桶：fan [0,3) / 茎生叶 [3,6) / 花卡 ≥7；
   *  顶点流 r0 r1 t1 | r0 t1 t0 ⇒ (v0+v1)/2 = 卡根边中点 / v2−v1 = 卡轴向量精确
   *  〔side × width 分量抵消〕/ v1−v0 = 卡宽向量） */
  interface Block {
    v: number;
    rootMidY: number;
    dirX: number;
    dirY: number;
    dirZ: number;
    normalY: number;
    width: number;
    rand: number;
  }
  function scanBlocks(r: CoreopsisGeometryResult): { fan: Block[]; head: Block[] } {
    const pos = r.geometry.getAttribute('position');
    const nrm = r.geometry.getAttribute('normal');
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const card = r.geometry.groups[1]!;
    const fan: Block[] = [];
    const head: Block[] = [];
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const vRoot = uv.array[base * 2 + 1]!;
      const block: Block = {
        v: vRoot,
        rootMidY: (pos.array[base * 3 + 1]! + pos.array[(base + 1) * 3 + 1]!) / 2,
        dirX: pos.array[(base + 2) * 3]! - pos.array[(base + 1) * 3]!,
        dirY: pos.array[(base + 2) * 3 + 1]! - pos.array[(base + 1) * 3 + 1]!,
        dirZ: pos.array[(base + 2) * 3 + 2]! - pos.array[(base + 1) * 3 + 2]!,
        normalY: nrm.array[base * 3 + 1]!,
        width: Math.hypot(
          pos.array[(base + 1) * 3]! - pos.array[base * 3]!,
          pos.array[(base + 1) * 3 + 1]! - pos.array[base * 3 + 1]!,
          pos.array[(base + 1) * 3 + 2]! - pos.array[base * 3 + 2]!,
        ),
        rand: rand.array[base]!,
      };
      if (vRoot < 3.0) fan.push(block);
      else if (vRoot >= 7.0) head.push(block);
    }
    return { fan, head };
  }

  it(`**高出比 ~2× + 叶层上沿带**（S1 双问「花层高出叶丛 ~2×」承重 + FOC 叶限 proximal 1/4-1/3(-1/2) 涌现核对）：min 葶顶 / max 叶尖全槽 ⊂ [${CULM_OVER_LEAF_BAND[0]}, ${CULM_OVER_LEAF_BAND[1]}]（实测 1.46-2.92 均值 ~1.98 贴齐 S1 ~2×——slot-3 叶盛端 1.46 设计端〔葶高域带内下压〕+ slot-4 花盛端 2.92 ⊂ profile「极端配对至 ~3」记档带）+ max 叶尖/totalHeight ⊂ [${LEAF_TOP_RATIO_BAND[0]}, ${LEAF_TOP_RATIO_BAND[1]}]（实测 0.308-0.541——典型 0.31-0.49 ⊂ FOC 带内 + slot-3 叶盛端 0.54 极端配对记档）+ **葶顶即包络顶**：bbox/max 葶顶 ⊂ [${BBOX_OVER_CULM_BAND[0]}, ${BBOX_OVER_CULM_BAND[1]}]（实测 1.067-1.128——头状花卡心上抬 + 卡面全幅）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), COREOPSIS_SHAPE_PROFILES[slot]!);
      const { fan } = scanBlocks(r);
      const maxLeafY = Math.max(...fan.map((b) => b.rootMidY + b.dirY));
      const minCulmTop = Math.min(...r.stats.scapes.map((s) => s.height));
      const ratio = minCulmTop / maxLeafY;
      expect(ratio, `slot-${slot} 高出比 ${ratio.toFixed(2)} 应 ≥ ${CULM_OVER_LEAF_FLOOR}（S1 ~2× 承重地板——高出端谱位恒真〔葶层恒高出叶层〕）`).toBeGreaterThanOrEqual(CULM_OVER_LEAF_FLOOR);
      expect(ratio, `slot-${slot} 高出比应 ⊂ 实测带 [${CULM_OVER_LEAF_BAND[0]}, ${CULM_OVER_LEAF_BAND[1]}]（回归锁）`).toBeLessThanOrEqual(CULM_OVER_LEAF_BAND[1]);
      const topRatio = maxLeafY / r.stats.totalHeight;
      expect(topRatio, `slot-${slot} 叶层上沿 ${topRatio.toFixed(3)}×h 应 ⊂ [${LEAF_TOP_RATIO_BAND[0]}, ${LEAF_TOP_RATIO_BAND[1]}]（FOC 叶限 proximal 1/4-1/3(-1/2) 涌现核对）`).toBeGreaterThanOrEqual(LEAF_TOP_RATIO_BAND[0]);
      expect(topRatio).toBeLessThanOrEqual(LEAF_TOP_RATIO_BAND[1]);
      r.geometry.computeBoundingBox();
      const h = r.geometry.boundingBox!.max.y - r.geometry.boundingBox!.min.y;
      const maxCulmTop = Math.max(...r.stats.scapes.map((s) => s.height));
      const over = h / maxCulmTop;
      expect(over, `slot-${slot} bbox/max葶顶 ${over.toFixed(3)} 应 ⊂ [${BBOX_OVER_CULM_BAND[0]}, ${BBOX_OVER_CULM_BAND[1]}]（葶顶即包络顶——头状花卡心上抬 + 卡面全幅的包络顶读向）`).toBeGreaterThanOrEqual(BBOX_OVER_CULM_BAND[0]);
      expect(over).toBeLessThanOrEqual(BBOX_OVER_CULM_BAND[1]);
    }
  }, 60000);

  it(`**头状花卡整头真比例**（第十七式候选——头状双域卡）：卡宽 = 冻结接口公式逐卡复算（coreopsisHeadCardWidthOf × stats 涌现花径）+ 卡心 ≈ 葶顶 + 0.45×卡宽（|Δ| ≤ ${HEAD_ROOT_Y_TOL}——游走容差）+ 卡面法线仰角域（normal.y ⊂ [${HEAD_NORMAL_Y_BAND[0]}, ${HEAD_NORMAL_Y_BAND[1]}] = cos(20-45°)——「平展一轮」舌片平面语义的微外倾工程档）+ 卡宽长同比（方卡各向同性）+ 花径 ⊂ [0.04, 0.06]（organ 域涌现——三源带工程主档）`, () => {
    const r = buildTracked(SEED0);
    const { head } = scanBlocks(r);
    expect(head.length, '花卡块应 = 10').toBe(HEAD_CARDS);
    let badSize = 0;
    let badRoot = 0;
    let badNormal = 0;
    for (let s = 0; s < r.stats.scapes.length; s++) {
      const scape = r.stats.scapes[s]!;
      expect(scape.headDiameter, `葶 ${s} 花径应 ⊂ [0.040, 0.060]（三源带 3.8-7.6 重叠段工程主档——朵级真比例第十一例）`).toBeGreaterThanOrEqual(0.04 - 1e-9);
      expect(scape.headDiameter).toBeLessThanOrEqual(0.06 + 1e-9);
      expect(scape.heads, `葶 ${s} 着花数 = headsPerScape 1（茎顶单生三源直证）`).toBe(COREOPSIS_HEAD_PARAMS.headsPerScape);
      const card = head[s]!;
      const expectW = coreopsisHeadCardWidthOf(scape.headDiameter);
      if (Math.abs(card.width - expectW) > 1e-6) badSize++;
      if (Math.abs(Math.hypot(card.dirX, card.dirY, card.dirZ) - expectW) > 1e-6) badSize++; // 方卡：宽长同比
      if (Math.abs(card.rootMidY - (scape.height + 0.45 * expectW)) > HEAD_ROOT_Y_TOL) badRoot++;
      if (card.normalY < HEAD_NORMAL_Y_BAND[0] || card.normalY > HEAD_NORMAL_Y_BAND[1]) badNormal++;
    }
    expect(badSize, '花卡尺寸应逐卡 = 冻结接口公式（整头真比例 + 方卡宽长同比——3b 卡内三域重建单源）').toBe(0);
    expect(badRoot, `花卡心应 ≈ 葶顶 + 0.45×卡宽（葶顶 t 1.0 确定性直挂 + 卡心上抬——|Δ| ≤ ${HEAD_ROOT_Y_TOL} 游走容差）`).toBe(0);
    expect(badNormal, `花卡面法线仰角应 ⊂ 20-45°（「平展一轮」舌片平面语义——面朝天为主微外倾工程档）`).toBe(0);
  }, 30000);

  it(`**蕾-开 posHash 阈值门**（hyl 先例同构——色层路由非几何二态）：gate 宿主 = aLeafRand ∈ [0,1)（3b 消费面 gate < budFraction 0.25 ⇒ 蕾态绿苞球端 budGreen / 余开态金黄舌轮 flowerGold）+ 蕾/开卡面位姿同构（门不进几何——无缩幅/无轴向改写：全部花卡宽 = 公式涌现与门无关）+ 人口确定性 ${BUD_POPULATION_HIGH}/10（同 seed 同人口集）`, () => {
    const r = buildTracked(SEED0);
    const { head } = scanBlocks(r);
    expect(r.stats.budCards, '蕾态人口确定性计数（posHash 门——同 seed 同人口集）').toBe(BUD_POPULATION_HIGH);
    let badRand = 0;
    let bud = 0;
    for (const b of head) {
      if (b.rand < 0 || b.rand >= 1) badRand++; // gate 宿主 ∈ [0,1)
      if (b.rand < COREOPSIS_HEAD_PARAMS.budFraction) bud++;
    }
    expect(badRand, '花卡 aLeafRand 应 ∈ [0,1)（蕾-开门 posHash 宿主——整头器官大卡位点阵语义）').toBe(0);
    expect(bud, '几何侧不读门：人口计数 = stats 同源对账（色层路由归 3b——本侧零分支零路由〔账目面对账位〕）').toBe(r.stats.budCards);
    // 蕾/开卡同构：全部花卡宽 = 公式涌现（门零几何承载的结构证——宽随花径
    // 涌现与门无关，同 seed 逐位一致）
    const r2 = buildTracked(SEED0);
    const head2 = (() => {
      const pos = r2.geometry.getAttribute('position');
      const uv = r2.geometry.getAttribute('uv');
      const card = r2.geometry.groups[1]!;
      const widths: number[] = [];
      for (let base = card.start; base < card.start + card.count; base += 6) {
        if (uv.array[base * 2 + 1]! < 7.0) continue;
        widths.push(Math.hypot(pos.array[(base + 1) * 3]! - pos.array[base * 3]!, pos.array[(base + 1) * 3 + 1]! - pos.array[base * 3 + 1]!, pos.array[(base + 1) * 3 + 2]! - pos.array[base * 3 + 2]!));
      }
      return widths;
    })();
    expect(head2, '花卡宽度集非空（同 seed 重建对账面）').toHaveLength(HEAD_CARDS);
    for (let s = 0; s < HEAD_CARDS; s++) {
      expect(head2[s], `花卡 ${s} 宽度重建一致（门不进几何——同 seed 逐位；Float32 属性精度容差）`).toBeCloseTo(coreopsisHeadCardWidthOf(r2.stats.scapes[s]!.headDiameter), 5);
    }
  }, 30000);

  it(`**葶位 ladder 零 rng**（rank 错位 fan 绑定 + 两档 ladder 梯度——misc 先例同构第七例）：fanIndex = [0,2,4,1,3,0,2,4,1,3]（**10 葶 = 5 fan × 2 每fan双葶整除直配**——步进 2 与 fanCount 5 互素）+ 葶基点半径 ≤ fanBaseRadius×totalHeight（两档内外环圆域）+ 方位全圆覆盖（max 方位间隙 < π）+ 葶高 ⊂ [0.78, 0.95]×totalHeight（高出端域）+ 每葶侧枝 0 + 每葶茎生叶 2（低着位对生）`, () => {
    const { stats } = buildTracked(SEED0);
    const p = COREOPSIS_SLOT0_PROFILE;
    expect(stats.fans, 'fan 场账应 = fanCount 5（基部分枝丛拓扑基）').toHaveLength(p.fanCount);
    expect(stats.scapes, '葶数应 = scapeCount 10（细茎多头拓扑基）').toHaveLength(p.scape.scapeCount);
    expect(stats.scapes.map((s) => s.fanIndex), 'fan 绑定应 = [0,2,4,1,3,0,2,4,1,3]（rank 错位确定性选取 + 每 fan 双葶整除直配——零 rng 的账目面）').toEqual(FAN_BINDING_EXPECTED);
    const azimuths: number[] = [];
    for (const scape of stats.scapes) {
      expect(scape.originR, '葶基点半径应 ≤ fanBaseRadius×totalHeight（ladder 两档圆域内散布）').toBeLessThanOrEqual(
        p.fanBaseRadius * stats.totalHeight + 1e-9,
      );
      expect(scape.originR, '葶基点半径应 > 0（ladder 梯度非零端）').toBeGreaterThan(0);
      expect(scape.height, `葶高应 ⊂ [${p.scape.scapeHeightMin}, ${p.scape.scapeHeightMin + p.scape.scapeHeightSpan}]×totalHeight（高出端语义域）`).toBeGreaterThanOrEqual(p.scape.scapeHeightMin * stats.totalHeight - 1e-9);
      expect(scape.height).toBeLessThanOrEqual((p.scape.scapeHeightMin + p.scape.scapeHeightSpan) * stats.totalHeight + 1e-9);
      expect(scape.branches, '侧枝数应 = 0（头状单生茎顶三源主读——零值谱位第六例）').toBe(0);
      expect(scape.caulineLeaves, '茎生叶数应 = 2（对生 1 对低着位）').toBe(2);
      azimuths.push(((scape.azDeg % 360) + 360) % 360);
    }
    azimuths.sort((a, b) => a - b);
    let maxGap = azimuths[0]! + 360 - azimuths[azimuths.length - 1]!;
    for (let i = 1; i < azimuths.length; i++) maxGap = Math.max(maxGap, azimuths[i]! - azimuths[i - 1]!);
    expect(maxGap, '葶方位应全圆覆盖（max 间隙 < 180°——fan 方位均分 + asymmetry 抖动的继承）').toBeLessThan(180);
    expect(stats.totalHeight, '涌现整株高应 ⊂ heightDomain 域').toBeGreaterThanOrEqual(p.heightDomain[0]!);
    expect(stats.totalHeight).toBeLessThanOrEqual(p.heightDomain[0]! + p.heightDomain[1]! + 1e-9);
  }, 30000);

  it(`**柄叶二段**（hosta 同构第二消费——fan 叶卡弦长 = 柄段 + 叶片段共构）：fan 叶卡弦长 ⊂ 记档带 [${LEAF_CHORD_BAND[0]}, ${LEAF_CHORD_BAND[1]}]（8 槽实测 0.086-0.340——典型配对 ⊂ 全叶长 10-31cm 真带〔profile 几何自洽节：柄 3-15 + 叶片 6.6-16.5cm〕；柄段 = 叶片长 × coreopsisPetioleRatioOf(aLeafRand) 同式单源——几何卡全长与 3b SDF 柄/叶分位同源）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), COREOPSIS_SHAPE_PROFILES[slot]!);
      const { fan } = scanBlocks(r);
      expect(fan.length, `slot-${slot} fan 叶卡块应 = 30`).toBe(FAN_LEAF_CARDS);
      for (const b of fan) {
        const chord = Math.hypot(b.dirX, b.dirY, b.dirZ);
        expect(chord, `slot-${slot} fan 叶卡弦长 ${chord.toFixed(3)} 应 ⊂ 记档带 [${LEAF_CHORD_BAND[0]}, ${LEAF_CHORD_BAND[1]}]（柄+叶片全长共构——柄比 0.45-0.90 近等主档）`).toBeGreaterThanOrEqual(LEAF_CHORD_BAND[0]);
        expect(chord).toBeLessThanOrEqual(LEAF_CHORD_BAND[1]);
      }
    }
  }, 60000);

  it('clusters 簇表（canopy 收割兼容面——BroadleafClusterStatsRecord 同构）：**双层 15 行**（fan 场 5 行 level 0 叶丛层 + 葶顶金黄花冠 10 行 level 1 高出冠层——金黄花层远读身份的 canopy 承载位）、attach = 基点、dir 水平单位向（dirY = 0）、radius > 0；**跨档跨卡恒等**（场生成不读 preset/档位——六组合 fans/scapes/clusters/totalHeight 逐位全等）', () => {
    const base = buildTracked(SEED0);
    expect(base.stats.clusters, '簇表行数应 = 5 fan + 10 花冠 = 15（双层株型簇表）').toHaveLength(base.stats.fans.length + base.stats.scapes.length);
    const level0 = base.stats.clusters.filter((c) => c.level === 0);
    const level1 = base.stats.clusters.filter((c) => c.level === 1);
    expect(level0, '叶丛层簇应 = fan 5 行（level 0）').toHaveLength(5);
    expect(level1, '葶顶金黄花冠簇应 = 10 行（level 1 高出冠层——canopy 金黄花层承载位）').toHaveLength(10);
    for (const c of base.stats.clusters) {
      expect(c.dirY, '簇方向应水平（dirY = 0）').toBe(0);
      expect(Math.abs(Math.hypot(c.dirX, c.dirZ) - 1), '簇方向应为单位向量').toBeLessThan(1e-9);
      expect(c.radius, '簇半径应 > 0').toBeGreaterThan(0.02);
    }
    for (const c of level1) {
      expect(c.cy, '花冠簇心应高出叶丛层（高出冠层——cy > 0.3×整株典型高〕）').toBeGreaterThan(0.25);
    }
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, COREOPSIS_SLOT0_PROFILE, preset, level);
        expect(r.stats.fans, `${level}/${preset} fan 场应跨档跨卡恒等`).toEqual(base.stats.fans);
        expect(r.stats.scapes, `${level}/${preset} 葶场应跨档跨卡恒等（候选生成不读 preset/档位——发射省略不省略生成）`).toEqual(base.stats.scapes);
        expect(r.stats.clusters, `${level}/${preset} 簇表应跨档跨卡恒等（canopy 收割面一致性）`).toEqual(base.stats.clusters);
        expect(r.stats.totalHeight, `${level}/${preset} 整株高应跨档跨卡恒等`).toBeCloseTo(base.stats.totalHeight, 12);
      }
    }
  }, 60000);
});

describe('uv 四域契约与顶点属性（冻结接口 2——fan 叶 [0.0,2.97] ∥ 葶系统卡 [3.0,5.95]（茎生叶 20）∥ 葶管 [6.0,6.97] ∥ 头状花卡 [7.0,9.95]，阈值 3.0/6.0/7.0 族先例同构；**全卡种 u = 横向空间坐标 {0,1}——头状花卡 = 整头器官大卡位点阵语义零 s_c 锚**）', () => {
  /** 6 顶点卡横向空间坐标期望布局（emitCardSpatial 顶点流 r0 r1 t1 | r0 t1 t0） */
  const U_LAYOUT = [0, 1, 1, 0, 1, 0] as const;
  it('default High 卡组按 v 分流：fan 叶块 v ⊂ [0.0, 2.97] + u = 横向空间坐标 {0,1}（叶卡位点阵语义）；茎生叶块 v ⊂ [3.0, 5.95]（葶系统卡域——低着位对生 1 对）；花卡块 v ⊂ [7.0, 9.95] + u = 横向空间坐标 {0,1}（**整头器官大卡零 s_c 锚**）；域间隙 (2.97,3.0)/(5.95,6.0)/(6.97,7.0) 零几何；卡内 v 根→尖单调；管组 v ⊂ [6.0, 6.97]', () => {
    const r = buildTracked(SEED0);
    const dom = COREOPSIS_CARD_V_DOMAINS;
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const card = r.geometry.groups[1]!;
    let fanBlocks = 0;
    let caulineBlocks = 0;
    let headBlocks = 0;
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const vRoot = uv.array[base * 2 + 1]!;
      const vTip = uv.array[(base + 2) * 2 + 1]!;
      if (vTip <= vRoot) bad++; // 卡内 v 根→尖单调（全卡种同律）
      const cardRand = rand.array[base]!;
      const isHead = vRoot >= 7.0;
      const isCauline = vRoot >= 3.0 && vRoot < 6.0;
      const isFan = vRoot < 3.0;
      for (let k = 0; k < 6; k++) {
        const u = uv.array[(base + k) * 2]!;
        const v = uv.array[(base + k) * 2 + 1]!;
        if (rand.array[base + k]! !== cardRand) bad++; // aLeafRand 同卡同值
        if (isHead) {
          if (v < dom.head.vBase - 1e-6 || v > dom.head.vTip + 1e-6) bad++; // 头状花卡域
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++; // u = 横向空间坐标（非 s_c 锚）
        } else if (isCauline) {
          if (v < dom.scapeCard.vBase - 1e-6 || v > dom.scapeCard.vTip + 1e-6) bad++; // 茎生叶域
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++;
        } else if (isFan) {
          if (v < dom.fanLeaf.vBase - 1e-6 || v > dom.fanLeaf.vTip + 1e-6) bad++; // fan 叶域
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++;
        } else {
          bad++; // (2.97, 3.0) ∪ [6.0, 7.0) 域间隙 + 管域零卡几何
        }
        if (cardRand < 0 || cardRand >= 1) bad++; // 全卡种 rand ∈ [0,1)
      }
      if (isHead) headBlocks++;
      else if (isCauline) caulineBlocks++;
      else if (isFan) fanBlocks++;
    }
    expect(bad, '卡组四域/u 语义/aLeafRand 契约应全量成立（任何域间隙或语义混用即红）').toBe(0);
    expect(fanBlocks, 'fan 叶块计数应 = stats.fanLeafCards').toBe(r.stats.fanLeafCards);
    expect(caulineBlocks, '茎生叶块计数应 = stats.caulineLeafCards').toBe(r.stats.caulineLeafCards);
    expect(headBlocks, '花卡块计数应 = stats.headCards').toBe(r.stats.headCards);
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

  it('foliage High 卡组全 fan 叶域（零茎生叶/花卡块——葶系统全链关闭的结构性保证；管组空 count 0——标准型语义）', () => {
    const r = buildTracked(SEED0, COREOPSIS_SLOT0_PROFILE, 'foliage');
    const uv = r.geometry.getAttribute('uv');
    const card = r.geometry.groups[1]!;
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) bad++;
      }
    }
    expect(bad, 'foliage 卡组应全 ⊂ fan 叶域 [0.0, 2.97]（葶系统全链关闭）').toBe(0);
    expect(r.geometry.groups[0]!.count, 'foliage 管组应空 count 0（组仍在 D15——标准型管随葶系统关）').toBe(0);
  }, 30000);

  it('aBend 卡内根→尖非降（emitCardSpatial 家族公式；头状花卡 hw ≈ 1 归葶顶随动——冻结接口 5 的 3b 风动路由消费位〔细葶大花头摆动档的卡侧锚〕）；管组 aLeafRand/aBend 恒 0；aSeed 零提供 + 属性集恰五（merge 一致性）', () => {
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

  it('卡三角形绕向与法线一致：全卡种（fan 叶/茎生叶/头状花卡）两三角 winding·normal = +1（014.10 修复轮右手基惯例回归锁——leafCardOf/headCardOf normal = side × 弦向 同律；舌轮相位卡框旋转纯重参数化绕向保持）', () => {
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
    expect(blocks, '卡块总数应 = 卡面 60').toBe(CARD_TOTAL);
    expect(bad, '全卡种两三角 winding·normal 应恒 +1（绕向反转回归锁）').toBe(0);
  }, 30000);
});

describe('贴地契约（原点 = 底部中心）', () => {
  it('minY 三档 × 双卡六组合全 0（minY 精确贴地平移语义不随档与卡源变化）', () => {
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, COREOPSIS_SLOT0_PROFILE, preset, level);
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 60000);
});
