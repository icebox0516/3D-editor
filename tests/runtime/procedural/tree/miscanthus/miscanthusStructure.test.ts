/**
 * tests/runtime/procedural/tree/miscanthus/miscanthusStructure.test.ts ——
 * 芒草禾草双层株型结构真实性测试（T015.7 Step 3a——分件组织对称 hylotelephium/
 * zephyranthes Structure 先例；**族级断言走 herbFamilyHarness（T015.1h）**
 * 〔D49 #4：族级 Harness 存在时禁逐成员复制族级断言——确定性 / rng 组合恒等 /
 * 双卡互异与 parity 由 harness 承载（期望值唯一源 = herb-engineering-
 * baseline.json miscanthus 行——本 Step 实测回填），本件保留芒草资产语义面〕）。
 * 本地快照 = Step 3a 探针实测 2026-10-27；规范种子 morphSeedOf。
 *
 * 断言面（**地被/草本族第七成员——轻轨常轨第五例（D46）：禾草双层株型族内
 * 首次显式〔fan 密丛 96 卡最密端 + 秆穗高出层——两层高差 ≥0.4m S2 双问承重〕
 * + 穗轴形态语言族内首例〔序级真比例穗面卡·第十六式候选「圆锥穗系羽穗卡」〕
 * + 体量族内最大端新高〔1.2-1.8m〕+ 银白穗色轴第七位〔穗双色人口门 posHash——
 * 色层路由非几何二态〕**）：
 * - 确定性：同 seed 同 profile 同 preset 两次构建全属性逐位相等、stats 全等
 *   （双卡各锁）；profile 缺省 = slot-0 显式逐位一致；
 * - **双卡 × 三档 rng 消费六组合恒等 584**（miscanthusShapeProfile 模块头
 *   设计①②③④的测试锁——骨架全程不读 preset + 档位只改发射 + 秆位零 rng
 *   确定性规则〔rank 错位 fan 绑定 + ladder 梯度〕+ 穗面卡位/仰角/微倾/穗
 *   双色门 posHash 零 rng 派生；派生算术复算见测试内公式）；
 * - **冻结接口**：miscanthusPlumeCardLengthOf / miscanthusPlumeCardWidthOf
 *   穗面卡尺寸公式（序长 ×1.10 + 0.03 ∥ 2×(序长 × sin(开展角/2) ×1.10 +
 *   0.025)——**整序大卡变宽的公式单源**，vs 先例花卡常量 W_MID 的差分；3b
 *   消费禁双写）+ MISCANTHUS_CARD_V_DOMAINS 四域常量（阈值 3.0 / 6.0 / 7.0
 *   族先例同构——**葶系统卡域 [3, 6) 本资产空置**（裸秆）；管域 [6.0, 6.97]
 *   锚 shared barkEmit 皮域同址 D49 #4；**与 3b 侧 re-export 值逐位一致
 *   ——合并对账位①②**）；
 * - **参数面自检（config 模块头摘要 vs 数据行一致——笔误拦截）**：fan 叶
 *   96 = fanCount 8 × fanLeafCount 12；秆系统 = 秆 6 × [秆管 1 + 穗面卡 1]；
 *   卡面 102 + 管 6 的账目展开；heightDomain 8 槽 ⊆ 工程收敛带 [1.20,
 *   1.80]；结构计数类跨槽恒等；preset 维零 profile 字段（schema 封闭）；
 * - **拓扑账目（几何实测 vs 模块头摘要）**：slot-0 High default 实测 fan
 *   96 / 穗面卡 6 / 粉紫新穗人口 2（posHash 门确定性）/ 管面 300（6 管 ×
 *   radial 5 × segs 5 × 2）；卡面 102；恰 2 组（管 0 / 卡 1——D15）；组账
 *   守恒；双卡差分账目：default.卡面 102 = foliage.卡面 96（fan 恒全）+
 *   葶系统卡面 6（结构性差分）；**scapeClosesAtAlt true 标准型自锁：
 *   foliage 管面恒 0 + 穗面卡恒 0**（hyl 例外行后回标准）；双卡 position
 *   互异；双卡 fan 叶卡 XZ 逐位相等（fan 场不读 preset）；
 * - **本资产新增语义（六先例无位）**：①**双层高差 ≥0.4m 几何真值**（min
 *   秆顶 − max 叶尖 = 0.603-1.114m ⊂ S2「直立秆高出叶丛 0.5m+」读向——
 *   承重地板 0.4 富余）②**秆顶即包络顶**（bbox 高 / max 秆顶 ⊂ [1.07,
 *   1.13]——穗面卡垂直分量小位〔外向展开为主〕）③**穗面卡序级真比例**
 *   （卡长/卡宽 = 冻结接口公式逐卡复算 + 卡根 ≈ 秆顶〔wander 容差〕+ 卡
 *   轴仰角域 10-30°〔dir.y = sin(elev)〕+ 卡面竖直〔normal.y ≥ 0.8〕）
 *   ④**穗双色人口门**（gate 宿主 = aLeafRand ∈ [0,1)；人口确定性 2/6 ≈
 *   0.33 ⊂ newSpikeFraction 0.35 邻域 + 新穗/银白卡面位姿同构〔色层路由
 *   非几何二态——门不进几何〕）⑤**秆位 ladder 零 rng**（originR ≤
 *   fanBaseRadius×totalHeight〔丛心区-基盘中环〕+ 方位全圆覆盖 + fanIndex
 *   rank 错位 [0,2,4,6,1,3]）⑥**体量最大端**（slot-0 锚 1.573m ⊂ 主窗
 *   [1.2, 1.8]——族内最大端新高的锚点株）；
 * - clusters 簇表（canopy 收割兼容面）：**双层 14 行**（fan 场 8 行 level
 *   0 叶丛层 + 秆顶穗冠 6 行 level 1 高出冠层）+ attach = 基点 + dir 水平
 *   单位向 + **跨档跨卡恒等**（场生成不读 preset/档位）；
 * - uv 四域契约（冻结接口 2）：fan 叶域 [0.0, 2.97] ∥ 葶系统卡域 [3.0,
 *   5.95] **零几何**（裸秆空置）∥ 管域 [6.0, 6.97] ∥ 穗面卡域 [7.0,
 *   9.95]（**全卡种 u = 横向空间坐标 {0,1}——穗面卡 = 序级器官大卡位点阵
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
import { buildMiscanthusGeometry } from '../../../../../src/runtime/procedural/tree/miscanthus/miscanthusGeometry';
import type { MiscanthusGeometryResult } from '../../../../../src/runtime/procedural/tree/miscanthus/miscanthusGeometry';
import {
  MISCANTHUS_CARD_V_DOMAINS,
  miscanthusPlumeCardLengthOf,
  miscanthusPlumeCardWidthOf,
} from '../../../../../src/runtime/procedural/tree/miscanthus/miscanthusGeometry';
import {
  MISCANTHUS_PLUME_PARAMS,
  MISCANTHUS_SHAPE_PROFILES,
  MISCANTHUS_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/miscanthus/miscanthusShapeProfile';
import type { MiscanthusCardPresetId } from '../../../../../src/runtime/procedural/tree/miscanthus/miscanthusShapeProfile';
import type { HerbShapeProfile } from '../../../../../src/runtime/procedural/tree/herb/herbShapeProfile';
import {
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertPresetsAgainstBaseline,
  assertRngLedgerAgainstBaseline,
} from '../../../../support/procedural-tree/herbFamilyHarness';

const ASSET_ID = 'asset_herb_miscanthus';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** slot-0 rng 消费恒等数值（Step 3a 探针实测 2026-10-27——48 组合真流闭包逐
 *  调用计数；任何条件跳过消费都违约；结构计数类跨槽恒等 ⇒ 8 槽 48 组合同值
 *  〔Slots 分件横扫〕；**秆位零 rng + 穗面卡位/仰角/微倾/穗双色门 posHash
 *  零派生**〔rank 错位 fan 绑定 + ladder 梯度 + 秆顶直挂 + 门全不进 rng 流〕） */
const RNG_CALLS_LOCK = 584;
/** 拓扑账目快照（模块头算术摘要——结构性上限 = 实测值：全结构位无存活过滤） */
const FAN_LEAF_CARDS = 96; // fanCount 8 × fanLeafCount 12（族内纯结构卡最密端新高）
const PLUME_CARDS = 6; // 秆 6 × 穗面卡 1（paniclesPerScape 1 顶生直挂）
const CARD_TOTAL = 102; // fan 叶 96 + 穗面卡 6
const TUBE_COUNT = 6; // 秆 6（branchCount 0 无侧枝管——不分枝 FOC 直证）
const TUBE_TRIS_HIGH = 300; // 6 × radial 5 × segs 5 × 2（承体粗秆圆度档——hyl/hosta 同拓扑）
const TOTAL_HIGH_DEFAULT = 504; // 96×2 + 300 + 6×2
const TOTAL_HIGH_FOLIAGE = 192; // 96×2（标准型管面恒 0）
/** 穗双色人口门人口（slot-0 default High 实测 2/6 ≈ 0.33——newSpikeFraction
 *  0.35 工程档的确定性 hash 人口；色层路由非几何二态） */
const NEW_SPIKE_POPULATION_HIGH = 2;
/** 双层高差带（min 秆顶 − max 叶尖——8 槽 default 实测 0.603-1.114；**≥0.4m
 *  承重地板**〔S2 双问「直立秆高出叶面 0.5m+」读向〕富余） */
const LAYER_GAP_FLOOR = 0.4;
const LAYER_GAP_BAND: [number, number] = [0.58, 1.15];
/** 秆顶即包络顶带（bbox 高 / max 秆顶——default 实测 1.078-1.125：穗面卡
 *  垂直分量 = L×sin(仰角 10-30°) 小位 + 卡半幅的涌现〔外向展开为主〕） */
const BBOX_OVER_CULM_BAND: [number, number] = [1.07, 1.13];
/** 穗面卡轴仰角域（dir.y = sin(elev)——仰角 10-30° posHash 确定性；容微倾
 *  滚转带 ±0.08 rad 的方向分量微移） */
const PLUME_DIR_Y_BAND: [number, number] = [0.16, 0.52];
/** 穗面卡面竖直带（normal.y = cos(elev)·cos(roll)——竖直卡面微倾读向） */
const PLUME_NORMAL_Y_MIN = 0.8;
/** 秆顶直挂容差（卡根 Y vs 秆高——游走垂直漂移 + minY 平移带宽） */
const PLUME_ROOT_Y_TOL = 0.05;
/** fan 绑定 rank 错位序列（fanStride 1 ⇒ fanIndex = (s×2)%8 = [0,2,4,6,0,2]
 *  ——**6 秆 < 8 fan 的步进 2 错位**：fan 0/2 承双秆〔一档复用——zeph 6 葶 >
 *  5 fan 同型先例：步进与 fanCount 非互素时的确定性复用，rank 错位零 rng 语义
 *  保持〕） */
const FAN_BINDING_EXPECTED = [0, 2, 4, 6, 0, 2];

const built: MiscanthusGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile: HerbShapeProfile = MISCANTHUS_SLOT0_PROFILE,
  preset: MiscanthusCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): MiscanthusGeometryResult {
  const result = buildMiscanthusGeometry(mulberry32(seed), profile, level, preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 确定性五属性表提取（冻结接口属性集） */
function attrArraysOf(result: MiscanthusGeometryResult): Record<string, ArrayLike<number>> {
  const g = result.geometry;
  return {
    position: g.getAttribute('position').array as ArrayLike<number>,
    normal: g.getAttribute('normal').array as ArrayLike<number>,
    uv: g.getAttribute('uv').array as ArrayLike<number>,
    aLeafRand: g.getAttribute('aLeafRand').array as ArrayLike<number>,
    aBend: g.getAttribute('aBend').array as ArrayLike<number>,
  };
}

describe('确定性与双卡 rng 恒等（miscanthusShapeProfile 模块头设计①②③④——测试锁；葶系统全链路由关闭型·scapeClosesAtAlt true 标准型〔hyl 例外行后回标准〕+ 秆位/穗面卡位/仰角/微倾/穗双色门全零 rng）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等（default ∥ foliage 双卡各锁——assertBuildDeterminism 承载）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const a = buildTracked(SEED0, MISCANTHUS_SLOT0_PROFILE, preset);
      const b = buildTracked(SEED0, MISCANTHUS_SLOT0_PROFILE, preset);
      assertBuildDeterminism('miscanthus', { attrArrays: attrArraysOf(a), stats: a.stats }, { attrArrays: attrArraysOf(b), stats: b.stats });
    }
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildMiscanthusGeometry(mulberry32(SEED0));
    built.push(a);
    const b = buildTracked(SEED0, MISCANTHUS_SLOT0_PROFILE);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 × 三档 rng 消费六组合恒等（本地快照 ${RNG_CALLS_LOCK}——真流包裹闭包逐调用计数；骨架/fan 位/fan 内叶位/秆高域/秆管游走/穗面卡候选生成全程不读 preset + 档位只改发射；秆位零 rng 确定性规则〔rank 错位 fan 绑定 + ladder 梯度 + seed 依赖旋转错位〕+ 穗面卡位秆顶直挂/仰角/微倾/穗双色门 posHash 零 rng 派生〔门在卡内容色层路由层不进 rng 流——hyl 蕾-开门先例同构〕）——恒等与数值锁走 assertRngLedgerAgainstBaseline（herbFamilyHarness，期望值 = 基线 rngLedger）`, () => {
    const rngCalls: Record<string, number> = {};
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        buildMiscanthusGeometry(
          () => {
            calls++;
            return stream();
          },
          MISCANTHUS_SLOT0_PROFILE,
          level,
          preset,
        ).geometry.dispose();
        rngCalls[`${level}/${preset}`] = calls;
      }
    }
    assertRngLedgerAgainstBaseline('miscanthus', rngCalls);
  }, 60000);

  it(`rng 账目派生算术复算（模块头确定性纪律条的结构展开——任何一环计数改动即红）：2 全株〔株高 1 + 基相 1〕+ fanCount 8×3〔fan 方位/散布/展开角〕+ 8×12 逐叶 5〔宽域/长宽比域/扇内方位偏移/俯仰/微尺度——第 5 draw 双职能兼 aLeafRand 宿主，hyl 6 draw 谱去扭转位的 fan 叶版〕+ 秆 6×〔1 秆高域 + 2×segs 秆管游走 + branchCount 0×(3 + 2×segs + 6) + caulineLeafCount 0×6 + 穗面卡 2〔序长域 1 + 序开展角域 1——organ 组仅此两位 rng 消费〕〕= ${RNG_CALLS_LOCK}（**裸秆/不分枝 ⇒ 茎生叶/侧枝两循环零迭代零消费**；秆位 ladder/穗面卡位/仰角/微倾/穗双色门全零 rng——派生式不含它们的根据）`, () => {
    const p = MISCANTHUS_SLOT0_PROFILE;
    const derived =
      2 +
      p.fanCount * 3 +
      p.fanCount * p.fanLeafCount * 5 +
      p.scape.scapeCount *
        (1 +
          2 * p.scape.segs +
          p.scape.branchCount * (3 + 2 * p.scape.segs + 6) +
          p.scape.caulineLeafCount * 6 +
          MISCANTHUS_PLUME_PARAMS.paniclesPerScape * 2);
    expect(derived, 'rng 派生算术应 = 探针快照（秆位/穗面卡位/仰角/微倾/穗双色门全零 rng——派生式不含它们的根据）').toBe(RNG_CALLS_LOCK);
  }, 30000);

  it(`冻结接口：miscanthusPlumeCardLengthOf / miscanthusPlumeCardWidthOf 穗面卡尺寸公式（**整序大卡变宽的公式单源**——序长 ×1.10 + 0.03 梳齿端部余量 ∥ 2×(序长 × sin(开展角/2) ×1.10 + 0.025 丝毛边缘余量)；vs 先例花卡常量 W_MID 的差分——序级真比例尺寸面；3b import 消费禁双写）+ MISCANTHUS_CARD_V_DOMAINS 四域常量（阈值 3.0 / 6.0 / 7.0 族先例同构——**葶系统卡域本资产空置**〔裸秆零茎生叶零苞片，域留沿族序〕；管域 [6.0, 6.97] 锚 shared barkEmit 皮域原生同址〔D49 #4 禁改写〕；**与 3b miscanthusMaterials 侧 re-export 值逐位一致——合并对账位①②**）`, () => {
    expect(miscanthusPlumeCardLengthOf(0.3), '冻结接口 1a——穗面卡长 = 序长 ×1.10 + 0.03（梳齿端部余量）').toBeCloseTo(0.36, 10);
    expect(miscanthusPlumeCardWidthOf(0.3, 80), '冻结接口 1b——穗面卡宽 = 2×(0.3×sin40°×1.1 + 0.025) 开展扇形横幅 + 丝毛边缘余量').toBeCloseTo(2 * (0.3 * Math.sin((80 * Math.PI) / 180 / 2) * 1.1 + 0.025), 10);
    expect(miscanthusPlumeCardLengthOf(0.15), '短序端卡长下限直配（序 15cm 典型下段）').toBeCloseTo(0.195, 10);
    expect(MISCANTHUS_CARD_V_DOMAINS, '冻结接口 2——四域卡组 v 域分配常量（葶系统卡域空置沿族序保留）').toEqual({
      fanLeaf: { vBase: 0.0, vTip: 2.97 },
      scapeCard: { vBase: 3.0, vTip: 5.95 },
      tube: { vBase: 6.0, vTip: 6.97 },
      plume: { vBase: 7.0, vTip: 9.95 },
    });
  }, 30000);

  it('presets 声明（D44 非空 + default 居首——与基线声明对账；assertPresetsAgainstBaseline 承载）', () => {
    assertPresetsAgainstBaseline('miscanthus', ['default', 'foliage']);
  }, 30000);
});

describe('参数面自检（config 模块头摘要 vs 数据行一致——笔误拦截〔012.1 childPlan 笔误实证同型〕）', () => {
  it('拓扑账目展开：fan 叶 96 = fanCount 8 × fanLeafCount 12（族内纯结构卡最密端新高——分蘖密丛 S2 承重）；秆系统 = 秆 6 × [秆管 1 + 侧枝 0 + 茎生叶 0 + 穗面卡 1]；卡面 102 + 管 6；穗面卡 1/秆 = paniclesPerScape（顶生属级直证）；管面 300 = 6 × radial 5 × segs 5 × 2（hyl/hosta 同拓扑承体粗秆档）', () => {
    const p = MISCANTHUS_SLOT0_PROFILE;
    const f = MISCANTHUS_PLUME_PARAMS;
    expect(p.fanCount * p.fanLeafCount, 'fan 叶卡 = fanCount × fanLeafCount（fan 即结构——96 族内纯结构卡最密端新高）').toBe(FAN_LEAF_CARDS);
    expect(p.scape.scapeCount, '秆数 = 6（S2 双问 3-6 秆工程主档带上端——秆穗层竖线密度 + 穗冠盖度 + 预算位共构取档）').toBe(6);
    expect(f.paniclesPerScape, '每秆序数 = 1（「顶生圆锥花序大型」FRPS + FOC terminal——秆顶单一顶生直证）').toBe(1);
    expect(
      p.fanCount * p.fanLeafCount + p.scape.scapeCount * f.paniclesPerScape,
      '全丛簇卡面 = fan 叶 96 + 穗面卡 6 = 102（模块头摘要——裸秆/不分枝零侧枝/茎生叶卡）',
    ).toBe(CARD_TOTAL);
    expect(p.scape.scapeCount * (1 + p.scape.branchCount), '管账 = 秆 6 × (秆管 1 + 侧枝管 0) = 6（模块头摘要）').toBe(TUBE_COUNT);
    expect(p.scape.radial * p.scape.segs * 2, '单管面 = radial 5 × segs 5 × 2 = 50（Ø 5.3-7.9mm ⊂ FOC 3-10mm 承体秆管圆度档）').toBe(50);
    expect(p.scape.radial * p.scape.segs * 2 * TUBE_COUNT, '管面拓扑展开复算应 = 实测（笔误拦截）').toBe(TUBE_TRIS_HIGH);
    expect(f.plumeLengthRatioMin + f.plumeLengthRatioSpan, '序长域上界比率 = 0.25（志书 15-40cm × FOC 20-36 双源比率化）').toBeCloseTo(0.25, 12);
    expect(f.plumeSpreadMin + f.plumeSpreadSpan, '序开展角域上界 = 100°（fan-shaped + 直立开展定性的工程域 60-100°）').toBeCloseTo(100, 12);
    expect(f.newSpikeFraction, '穗双色人口比 = 0.35（转色中期混生谱工程档——posHash 门）').toBeCloseTo(0.35, 12);
    expect(f.silkEdgeStrength, '丝毛边缘强度 = 0.60 主锚端（基盘丝状毛超小穗的羽穗蓬松读向）').toBeCloseTo(0.6, 12);
    expect(f.racemeLineCount, '梳齿纹理线数 = 14（总状分枝 (4-)10-40(-100) 主带下中值统计纹理档）').toBe(14);
    expect(f.spikeletDotsPerRaceme, '每梳齿小穗点数 = 6（孪生双柄统计覆盖 ~2 小穗/点）').toBe(6);
  }, 30000);

  it('heightDomain 8 槽 ⊆ 工程收敛带 [1.20, 1.80]（FOC 秆 (30-)80-200(-400)cm 主带 + 园艺 1.2-3.7 上沿修剪收敛——**族内最大端新高**：体量谱 zeph/oph 0.15-0.30 / iris 0.30-0.45 / hyl 0.30-0.70 / hosta 0.50-0.68 / hem 0.85-1.5 后 1.2-1.8，跨成员差至 12×）；slot-0 域 = 全典型带 [1.20, 1.80]', () => {
    for (const p of MISCANTHUS_SHAPE_PROFILES) {
      expect(p.heightDomain[0]!, '域下界应 ≥ 工程收敛带下界 1.20').toBeGreaterThanOrEqual(1.2);
      expect(p.heightDomain[0]! + p.heightDomain[1]!, '域上界应 ≤ 工程收敛带上界 1.80（+1e-9 浮点容差）').toBeLessThanOrEqual(1.8 + 1e-9);
    }
    const p0 = MISCANTHUS_SLOT0_PROFILE;
    expect(p0.heightDomain[0]! + p0.heightDomain[1]!, 'slot-0 域上界 = 1.80（全典型带直配——族内最大端体量锚）').toBeCloseTo(1.8, 10);
  }, 30000);

  it('结构计数类跨槽恒等（fanCount/fanLeafCount/scape 计数组逐位同 slot-0——伪差异禁止）+ 叶身份类（leafAspect 域 30-55 长带状禾草叶）跨槽恒等 + preset 维零 profile 字段（schema 封闭——双卡 rng 恒等的结构性保证）；秆高比率域 = 秆顶即包络顶带内浮动（slot-3 叶盛下压 < slot-0 < slot-2/4 穗盛抬升——恒 ⊂ [0.92, 1.00] 不破谱位语义）；裸秆/不分枝双零值组跨槽恒等（D15 空组同构）', () => {
    const p0 = MISCANTHUS_SLOT0_PROFILE;
    for (const p of MISCANTHUS_SHAPE_PROFILES) {
      expect(p.fanCount, 'fanCount 槽间恒等 = 8（分蘖密丛拓扑基）').toBe(p0.fanCount);
      expect(p.fanLeafCount, 'fanLeafCount 槽间恒等 = 12（密丛叶量工程定档）').toBe(p0.fanLeafCount);
      expect(p.scape.scapeCount, 'scapeCount 槽间恒等 = 6（秆数工程主档）').toBe(p0.scape.scapeCount);
      expect(p.scape.branchCount, 'branchCount 槽间恒等 = 0（不分枝 FOC 直证——零值谱位第五例）').toBe(0);
      expect(p.scape.branchT, 'branchT 空组槽间恒等（D15 空组同构）').toEqual([]);
      expect(p.scape.caulineLeafCount, 'caulineLeafCount 槽间恒等 = 0（裸秆——茎生叶弱小归叶丛层记档；零值谱位第四例）').toBe(0);
      expect(p.scape.caulineLeafT, 'caulineLeafT 空组槽间恒等').toEqual([]);
      expect(p.scape.radial, 'radial 槽间恒等（面数档）').toBe(p0.scape.radial);
      expect(p.scape.segs, 'segs 槽间恒等（面数档）').toBe(p0.scape.segs);
      expect(p.leafAspectMin, '叶长宽比域（叶身份类）槽间恒等——长带状禾草叶第七位 30-55（hem 带状 26-36 上沿重叠更宽域 + 细线 60-120 下沿邻接的中间带）').toBe(p0.leafAspectMin);
      expect(p.leafAspectSpan).toBe(p0.leafAspectSpan);
      expect((p as { preset?: unknown }).preset, '槽 profile 不含 preset 寻址路径（preset 维零契约字段——HerbShapeProfile schema 封闭）').toBeUndefined();
    }
    // 秆顶即包络顶连续差异轴真实消费（域中值比较）：slot-3 叶盛端下压 < slot-0 锚 <
    // slot-2/4 穗盛端抬升（全 ⊂ [0.92, 1.00] 不破谱位语义）
    const midOf = (p: HerbShapeProfile): number => p.scape.scapeHeightMin + p.scape.scapeHeightSpan / 2;
    expect(midOf(MISCANTHUS_SHAPE_PROFILES[3]!), 'slot-3 叶盛端秆高域中值下压（穗层近冠面读向）').toBeLessThan(midOf(p0));
    expect(midOf(MISCANTHUS_SHAPE_PROFILES[4]!), 'slot-4 穗盛端秆高域中值抬升（穗冠顶置显读相）').toBeGreaterThan(midOf(p0));
    for (const p of MISCANTHUS_SHAPE_PROFILES) {
      expect(p.scape.scapeHeightMin, '秆高域下界 ≥ 0.92').toBeGreaterThanOrEqual(0.92);
      expect(p.scape.scapeHeightMin + p.scape.scapeHeightSpan, '秆顶即包络顶谱位：秆高域上界 ≤ 1.00×h').toBeLessThanOrEqual(1.0 + 1e-9);
    }
  }, 30000);
});

describe('拓扑账目（几何实测 vs 模块头摘要——结构性上限 = 实测值：全结构位无存活过滤）', () => {
  it(`slot-0 High default 实测：fan ${FAN_LEAF_CARDS} / 穗面卡 ${PLUME_CARDS} / 粉紫新穗人口 ${NEW_SPIKE_POPULATION_HIGH}（posHash 门确定性）/ 管面 ${TUBE_TRIS_HIGH}（6 管 × 50）；卡面 ${CARD_TOTAL}；总面 ${TOTAL_HIGH_DEFAULT}；恰 2 组（管 0 / 卡 1——D15 免组膨胀）+ 组账守恒`, () => {
    const p = MISCANTHUS_SLOT0_PROFILE;
    const r = buildTracked(SEED0);
    expect(r.stats.fanLeafCards, 'fan 叶卡实测应 = 8 × 12（族内纯结构卡最密端新高——分蘖密丛）').toBe(FAN_LEAF_CARDS);
    expect(r.stats.plumeCards, '穗面卡实测应 = 秆 6 × 序 1（顶生直挂——着序公式）').toBe(PLUME_CARDS);
    expect(r.stats.newSpikeCards, '粉紫新穗人口实测应 = 2（posHash 门确定性计数 2/6 ≈ 0.33 ⊂ newSpikeFraction 0.35 邻域——色层路由人口）').toBe(NEW_SPIKE_POPULATION_HIGH);
    expect(
      r.stats.fanLeafCards + r.stats.plumeCards,
      '全丛簇卡面应 = 102（模块头摘要——fan 96 + 穗面卡 6）',
    ).toBe(CARD_TOTAL);
    expect(r.stats.tubeTriangles, '管面实测应 = 6 × radial×segs×2（承体粗秆圆度档）').toBe(TUBE_TRIS_HIGH);
    expect(r.geometry.groups, '恰 2 组（管 0 / 卡 1——materialIndex 契约序）').toHaveLength(2);
    expect(r.geometry.groups[0]!.materialIndex).toBe(0);
    expect(r.geometry.groups[1]!.materialIndex).toBe(1);
    expect(r.geometry.groups[0]!.count / 3, '组 0 三角 = 纯管拓扑').toBe(TUBE_TRIS_HIGH);
    expect(r.geometry.groups[1]!.count / 3, '组 1 三角 = 卡面 102 × 2').toBe(CARD_TOTAL * 2);
    expect(r.stats.tubeTriangles + CARD_TOTAL * 2, 'High 总面 = 504（模块头拓扑预算 ⊂ 草本带 ≤ 2000——Step 1 预估 450-510 带内上段逐位对齐：双层账目 = 密丛卡面 204 + 管面 300）').toBe(TOTAL_HIGH_DEFAULT);
    expect(p.scape.radial * p.scape.segs * 2 * TUBE_COUNT, '管面拓扑展开复算应 = 实测（笔误拦截）').toBe(TUBE_TRIS_HIGH);
  }, 30000);

  it(`双卡差分账目（葶系统全链路由关闭型·scapeClosesAtAlt true 标准型第七例〔hyl 例外行后回标准〕）：default.卡面 102 = foliage.卡面 96（fan 恒全）+ 葶系统卡面 6（结构性差分）；**foliage 管面恒 0**（管组空 count 0 组仍在 D15）+ foliage 穗面卡恒 0（穗器官层 alt=0 资产测试侧自锁）+ 双卡 fan 叶卡 XZ 逐位相等（fan 场不读 preset）+ 双卡 geometry 互异（总面互异型 504 vs 192）`, () => {
    const d = buildTracked(SEED0, MISCANTHUS_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, MISCANTHUS_SLOT0_PROFILE, 'foliage');
    const dCards = d.stats.fanLeafCards + d.stats.plumeCards;
    const fCards = f.stats.fanLeafCards + f.stats.plumeCards;
    expect(fCards, 'foliage 卡面应 = fan 96（葶系统全链关闭——纯叶丛营养态）').toBe(FAN_LEAF_CARDS);
    expect(fCards, '对账不变量：foliage.卡面 96 = default.卡面 102 − 葶系统卡面 6').toBe(dCards - PLUME_CARDS);
    expect(f.stats.tubeTriangles, 'foliage 管面应恒 0（scapeClosesAtAlt true 标准型——生殖秆 = 花器承体可关，vs hyl 例外行 200 的回标）').toBe(0);
    expect(f.geometry.groups[0]!.count, 'foliage 组 0 应 count 0（管组空组仍在——D15）').toBe(0);
    expect(f.stats.plumeCards, 'foliage 恒零穗面卡（穗器官层 alt=0 自锁断言——结构性保证）').toBe(0);
    expect(f.stats.newSpikeCards, 'foliage 恒零穗双色人口（穗面层关闭的门人口面）').toBe(0);
    expect(f.geometry.groups, 'foliage 应仍恰 2 组').toHaveLength(2);
    expect(d.geometry.getAttribute('position').array, '双卡 geometry 应互异（卡内容分源——presetSplitsGeometry 行为面）').not.toEqual(
      f.geometry.getAttribute('position').array,
    );
    expect(d.stats.tubeTriangles + dCards * 2, 'default 总面 = 504').toBe(TOTAL_HIGH_DEFAULT);
    expect(f.stats.tubeTriangles + fCards * 2, 'foliage 总面 = 192（双卡总面互异型——葶系统全链关闭的结构性差分）').toBe(TOTAL_HIGH_FOLIAGE);
    // 族级双卡断言（herbFamilyHarness——position 互异 + parity 互异型 + 基线
    // dualCard 行 scapeClosesAtAlt=true〔标准型：管零 + 花卡零断言生效〕）
    const dPos = d.geometry.getAttribute('position').array as ArrayLike<number>;
    const fPos = f.geometry.getAttribute('position').array as ArrayLike<number>;
    const positionsDiffer = dPos.length !== fPos.length || Array.from(dPos).some((v, i) => v !== fPos[i]);
    assertDualCardAgainstBaseline('miscanthus', {
      totalDefault: d.stats.tubeTriangles + dCards * 2,
      totalAlt: f.stats.tubeTriangles + fCards * 2,
      positionsDiffer,
      tubeAlt: f.stats.tubeTriangles,
      flowerCardsAlt: f.stats.plumeCards,
    });
    // fan 叶卡 XZ 逐位相等：双卡 fan 场同 rng 流同决策（消费后映射不动 fan）
    const cardXZ = (result: MiscanthusGeometryResult): string[] => {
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
    expect(cardXZ(d), 'default fan 叶域块计数应 = 96').toHaveLength(FAN_LEAF_CARDS);
    expect(cardXZ(f), 'foliage fan 叶域块计数应 = 96').toHaveLength(FAN_LEAF_CARDS);
    expect(cardXZ(d), '双卡 fan 叶卡 XZ 应逐位相等（fan 场不读 preset——同 rng 流同决策）').toEqual(cardXZ(f));
  }, 30000);
});

describe('芒草新增语义（六先例无位——禾草双层株型 / 秆顶即包络顶 / 序级真比例穗面卡 / 穗双色门 / 秆位 ladder）', () => {
  /** 卡块扫描（组 1 逐 6 顶点块——按 v 域分桶：fan [0,3) / plume ≥7；顶点流
   *  r0 r1 t1 | r0 t1 t0 ⇒ (v0+v1)/2 = 卡根边中点 / v2−v1 = 卡轴向量精确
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
  function scanBlocks(r: MiscanthusGeometryResult): { fan: Block[]; plume: Block[] } {
    const pos = r.geometry.getAttribute('position');
    const nrm = r.geometry.getAttribute('normal');
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const card = r.geometry.groups[1]!;
    const fan: Block[] = [];
    const plume: Block[] = [];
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
      else if (vRoot >= 7.0) plume.push(block);
    }
    return { fan, plume };
  }

  it(`**双层高差 ≥0.4m 几何真值**（S2 双问「直立秆明显高于叶面、高出 0.5m+」承重）：min 秆顶 − max 叶尖 Y 全槽 ⊂ [${LAYER_GAP_BAND[0]}, ${LAYER_GAP_BAND[1]}]（实测 0.603-1.114——8 槽 default；硬地板 ≥ ${LAYER_GAP_FLOOR} 富余）+ **体量最大端**：slot-0 锚 default 涌现高 ⊂ [1.55, 1.60]（实测 1.573 ⊂ 主窗 [1.2, 1.8]——族内最大端新高的锚点株）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), MISCANTHUS_SHAPE_PROFILES[slot]!);
      const { fan } = scanBlocks(r);
      const maxLeafY = Math.max(...fan.map((b) => b.rootMidY + b.dirY));
      const minCulmTop = Math.min(...r.stats.scapes.map((s) => s.height));
      const gap = minCulmTop - maxLeafY;
      expect(gap, `slot-${slot} 双层高差 ${gap.toFixed(3)} 应 ≥ ${LAYER_GAP_FLOOR}（S2 承重地板——秆穗层与叶丛层的层间几何真值）`).toBeGreaterThanOrEqual(LAYER_GAP_FLOOR);
      expect(gap, `slot-${slot} 双层高差应 ⊂ 实测带 [${LAYER_GAP_BAND[0]}, ${LAYER_GAP_BAND[1]}]（回归锁）`).toBeGreaterThanOrEqual(LAYER_GAP_BAND[0]);
      expect(gap).toBeLessThanOrEqual(LAYER_GAP_BAND[1]);
    }
    const anchor = buildTracked(SEED0);
    anchor.geometry.computeBoundingBox();
    const h0 = anchor.geometry.boundingBox!.max.y - anchor.geometry.boundingBox!.min.y;
    expect(h0, `slot-0 default 涌现高应 ⊂ [1.55, 1.60]（实测 1.573——全典型带 [1.20, 1.80] 域内种子涌现的锚点株：观赏草境中龄成熟盛穗大丛）`).toBeGreaterThanOrEqual(1.55);
    expect(h0).toBeLessThanOrEqual(1.6);
  }, 60000);

  it(`**秆顶即包络顶**（scapeHeight 0.92-1.00 谱位的涌现核对）：bbox 高 / max 秆顶全槽 ⊂ [${BBOX_OVER_CULM_BAND[0]}, ${BBOX_OVER_CULM_BAND[1]}]（实测 1.078-1.125——穗面卡自秆顶外向展开为主〔垂直分量小位〕，「秆顶 + 穗面卡扇形垂直分量」的包络顶读向成立）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), MISCANTHUS_SHAPE_PROFILES[slot]!);
      r.geometry.computeBoundingBox();
      const h = r.geometry.boundingBox!.max.y - r.geometry.boundingBox!.min.y;
      const maxCulmTop = Math.max(...r.stats.scapes.map((s) => s.height));
      const ratio = h / maxCulmTop;
      expect(ratio, `slot-${slot} bbox/max秆顶 ${ratio.toFixed(3)} 应 ⊂ [${BBOX_OVER_CULM_BAND[0]}, ${BBOX_OVER_CULM_BAND[1]}]（穗面卡垂直分量 ⊂ scapeHeightSpan 余量内——外向展开为主的工程读向兑现）`).toBeGreaterThanOrEqual(BBOX_OVER_CULM_BAND[0]);
      expect(ratio).toBeLessThanOrEqual(BBOX_OVER_CULM_BAND[1]);
    }
  }, 60000);

  it(`**序级真比例穗面卡**（第十六式候选——羽穗卡）：卡长/卡宽逐卡 = 冻结接口公式复算（miscanthusPlumeCardLengthOf/WidthOf × stats 涌现值）+ 卡根 ≈ 秆顶（|rootY − 秆高| ≤ ${PLUME_ROOT_Y_TOL}——wander 容差）+ 卡轴仰角域（dir.y ⊂ [${PLUME_DIR_Y_BAND[0]}, ${PLUME_DIR_Y_BAND[1]}] = sin(10-30°)——外向展开为主）+ 卡面竖直（normal.y ≥ ${PLUME_NORMAL_Y_MIN}——竖直卡面微倾读向）+ 序长 ⊂ [0.10, 0.25]×h / 开展角 ⊂ [60, 100°]（organ 域涌现）`, () => {
    const r = buildTracked(SEED0);
    const { plume } = scanBlocks(r);
    expect(plume.length, '穗面卡块应 = 6').toBe(PLUME_CARDS);
    let badSize = 0;
    let badRoot = 0;
    let badElev = 0;
    let badNormal = 0;
    for (let s = 0; s < r.stats.scapes.length; s++) {
      const scape = r.stats.scapes[s]!;
      expect(scape.plumeLength, `秆 ${s} 序长应 ⊂ [0.10, 0.25]×totalHeight（志书 15-40cm 比率化——organ 域涌现）`).toBeGreaterThanOrEqual(0.1 * r.stats.totalHeight - 1e-9);
      expect(scape.plumeLength).toBeLessThanOrEqual(0.25 * r.stats.totalHeight + 1e-9);
      expect(scape.plumeSpreadDeg, `秆 ${s} 序开展角应 ⊂ [60, 100]°（fan-shaped 工程域）`).toBeGreaterThanOrEqual(60 - 1e-9);
      expect(scape.plumeSpreadDeg).toBeLessThanOrEqual(100 + 1e-9);
      expect(scape.plumes, `秆 ${s} 着序数 = paniclesPerScape 1（顶生直证）`).toBe(MISCANTHUS_PLUME_PARAMS.paniclesPerScape);
      const card = plume[s]!;
      const expectW = miscanthusPlumeCardWidthOf(scape.plumeLength, scape.plumeSpreadDeg);
      const expectL = miscanthusPlumeCardLengthOf(scape.plumeLength);
      if (Math.abs(card.width - expectW) > 1e-6) badSize++;
      if (Math.abs(Math.hypot(card.dirX, card.dirY, card.dirZ) - expectL) > 1e-6) badSize++;
      if (Math.abs(card.rootMidY - scape.height) > PLUME_ROOT_Y_TOL) badRoot++;
      const dirY = card.dirY / Math.hypot(card.dirX, card.dirY, card.dirZ);
      if (dirY < PLUME_DIR_Y_BAND[0] || dirY > PLUME_DIR_Y_BAND[1]) badElev++;
      if (card.normalY < PLUME_NORMAL_Y_MIN) badNormal++;
    }
    expect(badSize, '穗面卡尺寸应逐卡 = 冻结接口公式（序级真比例——3b 卡内重建单源）').toBe(0);
    expect(badRoot, `穗面卡根应 ≈ 秆顶（秆顶 t 1.0 确定性直挂——|ΔY| ≤ ${PLUME_ROOT_Y_TOL} 游走容差）`).toBe(0);
    expect(badElev, `穗面卡轴仰角应 ⊂ 10-30°（外向展开为主——「秆顶即包络顶」的穗面侧结构保证）`).toBe(0);
    expect(badNormal, '穗面卡面应竖直（normal.y ≥ 0.8——竖直卡面 ±0.08 rad 微倾域）').toBe(0);
  }, 30000);

  it(`**穗双色人口门**（posHash 色层路由非几何二态——hyl 蕾-开门先例同构）：gate 宿主 = aLeafRand ∈ [0,1)（3b 消费面 gate < newSpikeFraction 0.35 ⇒ 粉紫新穗端 spikeCopper）/ 余银白成熟端）+ 新穗/银白卡面位姿同构（门不进几何——无缩幅/无轴向改写）+ 人口确定性 ${NEW_SPIKE_POPULATION_HIGH}/6 ≈ 0.33 ⊂ 0.35 邻域`, () => {
    const r = buildTracked(SEED0);
    const { plume } = scanBlocks(r);
    expect(r.stats.newSpikeCards, '粉紫新穗人口确定性计数（posHash 门——同 seed 同人口集）').toBe(NEW_SPIKE_POPULATION_HIGH);
    expect(r.stats.newSpikeCards / PLUME_CARDS, '人口比应 ⊂ newSpikeFraction 0.35 邻域 [0.15, 0.55]（确定性 hash 人口的统计涨落带）').toBeGreaterThanOrEqual(0.15);
    expect(r.stats.newSpikeCards / PLUME_CARDS).toBeLessThanOrEqual(0.55);
    let badRand = 0;
    let copper = 0;
    for (const b of plume) {
      if (b.rand < 0 || b.rand >= 1) badRand++; // gate 宿主 ∈ [0,1)
      if (b.rand < MISCANTHUS_PLUME_PARAMS.newSpikeFraction) copper++;
    }
    expect(badRand, '穗面卡 aLeafRand 应 ∈ [0,1)（穗双色门 posHash 宿主——序级器官大卡位点阵语义）').toBe(0);
    expect(copper, '几何侧不读门：人口计数 = stats 同源对账（色层路由归 3b——本侧零分支零路由）').toBe(r.stats.newSpikeCards);
    // 新穗/银白卡同构：全部穗面卡宽 = 公式涌现（门零几何承载的结构证——宽随序长/
    // 开展角涌现与门无关）
    const r2 = buildTracked(SEED0);
    const plume2 = (() => {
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
    expect(plume2, '穗面卡宽度集非空（同 seed 重建对账面）').toHaveLength(PLUME_CARDS);
    for (let s = 0; s < PLUME_CARDS; s++) {
      expect(plume2[s], `穗面卡 ${s} 宽度重建一致（门不进几何——同 seed 逐位；Float32 属性精度容差）`).toBeCloseTo(miscanthusPlumeCardWidthOf(r2.stats.scapes[s]!.plumeLength, r2.stats.scapes[s]!.plumeSpreadDeg), 5);
    }
  }, 30000);

  it(`**秆位 ladder 零 rng**（rank 错位 fan 绑定 + ladder 梯度丛心区散布——hyl 先例同构）：fanIndex = [0,2,4,6,1,3]（fanStride 1 rank 错位——族基线葶分配规则）+ 秆基点半径 ≤ fanBaseRadius×totalHeight（丛心区-基盘中环 ladder 圆域）+ 方位全圆覆盖（max 方位间隙 < π）+ 秆高 ⊂ [0.92, 1.00]×totalHeight（秆顶即包络顶域）+ 每秆侧枝 0（unbranched 直证）`, () => {
    const { stats } = buildTracked(SEED0);
    const p = MISCANTHUS_SLOT0_PROFILE;
    expect(stats.fans, 'fan 场账应 = fanCount 8（分蘖密丛拓扑基）').toHaveLength(p.fanCount);
    expect(stats.scapes, '秆数应 = scapeCount（分蘖成秆拓扑基）').toHaveLength(p.scape.scapeCount);
    expect(stats.scapes.map((s) => s.fanIndex), 'fan 绑定应 = [0,2,4,6,1,3]（rank 错位确定性选取——零 rng 的账目面）').toEqual(FAN_BINDING_EXPECTED);
    const azimuths: number[] = [];
    for (const scape of stats.scapes) {
      expect(scape.originR, '秆基点半径应 ≤ fanBaseRadius×totalHeight（ladder 丛心区圆域内散布）').toBeLessThanOrEqual(
        p.fanBaseRadius * stats.totalHeight + 1e-9,
      );
      expect(scape.originR, '秆基点半径应 > 0（ladder 梯度非零端）').toBeGreaterThan(0);
      expect(scape.height, `秆高应 ⊂ [${p.scape.scapeHeightMin}, ${p.scape.scapeHeightMin + p.scape.scapeHeightSpan}]×totalHeight（秆顶即包络顶语义域）`).toBeGreaterThanOrEqual(p.scape.scapeHeightMin * stats.totalHeight - 1e-9);
      expect(scape.height).toBeLessThanOrEqual((p.scape.scapeHeightMin + p.scape.scapeHeightSpan) * stats.totalHeight + 1e-9);
      expect(scape.branches, '侧枝数应 = 0（FOC unbranched 直证）').toBe(0);
      azimuths.push(((scape.azDeg % 360) + 360) % 360);
    }
    azimuths.sort((a, b) => a - b);
    let maxGap = azimuths[0]! + 360 - azimuths[azimuths.length - 1]!;
    for (let i = 1; i < azimuths.length; i++) maxGap = Math.max(maxGap, azimuths[i]! - azimuths[i - 1]!);
    expect(maxGap, '秆方位应全圆覆盖（max 间隙 < 180°——fan 方位均分 + asymmetry 抖动的继承）').toBeLessThan(180);
    expect(stats.totalHeight, '涌现整株高应 ⊂ heightDomain 域').toBeGreaterThanOrEqual(p.heightDomain[0]!);
    expect(stats.totalHeight).toBeLessThanOrEqual(p.heightDomain[0]! + p.heightDomain[1]! + 1e-9);
  }, 30000);

  it('clusters 簇表（canopy 收割兼容面——BroadleafClusterStatsRecord 同构）：**双层 14 行**（fan 场 8 行 level 0 叶丛层 + 秆顶穗冠 6 行 level 1 高出冠层——银白穗冠远读身份的 canopy 承载位）、attach = 基点、dir 水平单位向（dirY = 0）、radius > 0；**跨档跨卡恒等**（场生成不读 preset/档位——六组合 fans/scapes/clusters/totalHeight 逐位全等）', () => {
    const base = buildTracked(SEED0);
    expect(base.stats.clusters, '簇表行数应 = 8 fan + 6 穗冠 = 14（双层株型簇表）').toHaveLength(base.stats.fans.length + base.stats.scapes.length);
    const level0 = base.stats.clusters.filter((c) => c.level === 0);
    const level1 = base.stats.clusters.filter((c) => c.level === 1);
    expect(level0, '叶丛层簇应 = fan 8 行（level 0）').toHaveLength(8);
    expect(level1, '秆顶穗冠簇应 = 6 行（level 1 高出冠层——canopy 银白穗冠承载位）').toHaveLength(6);
    for (const c of base.stats.clusters) {
      expect(c.dirY, '簇方向应水平（dirY = 0）').toBe(0);
      expect(Math.abs(Math.hypot(c.dirX, c.dirZ) - 1), '簇方向应为单位向量').toBeLessThan(1e-9);
      expect(c.radius, '簇半径应 > 0').toBeGreaterThan(0.02);
    }
    for (const c of level1) {
      expect(c.cy, '穗冠簇心应高出叶丛层（高出冠层——cy > 0.8×叶丛层典型高）').toBeGreaterThan(0.6);
    }
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, MISCANTHUS_SLOT0_PROFILE, preset, level);
        expect(r.stats.fans, `${level}/${preset} fan 场应跨档跨卡恒等`).toEqual(base.stats.fans);
        expect(r.stats.scapes, `${level}/${preset} 秆场应跨档跨卡恒等（候选生成不读 preset/档位——发射省略不省略生成）`).toEqual(base.stats.scapes);
        expect(r.stats.clusters, `${level}/${preset} 簇表应跨档跨卡恒等（canopy 收割面一致性）`).toEqual(base.stats.clusters);
        expect(r.stats.totalHeight, `${level}/${preset} 整株高应跨档跨卡恒等`).toBeCloseTo(base.stats.totalHeight, 12);
      }
    }
  }, 60000);
});

describe('uv 四域契约与顶点属性（冻结接口 2——fan 叶 [0.0,2.97] ∥ 葶系统卡 [3.0,5.95] **空置零几何** ∥ 秆管 [6.0,6.97] ∥ 穗面卡 [7.0,9.95]，阈值 3.0/6.0/7.0 族先例同构；**全卡种 u = 横向空间坐标 {0,1}——穗面卡 = 序级器官大卡位点阵语义零 s_c 锚**）', () => {
  /** 6 顶点卡横向空间坐标期望布局（emitCardSpatial 顶点流 r0 r1 t1 | r0 t1 t0） */
  const U_LAYOUT = [0, 1, 1, 0, 1, 0] as const;
  it('default High 卡组按 v 分流：fan 叶块 v ⊂ [0.0, 2.97] + u = 横向空间坐标 {0,1}（叶卡位点阵语义）；穗面卡块 v ⊂ [7.0, 9.95] + u = 横向空间坐标 {0,1}（**序级器官大卡零 s_c 锚**）；域间隙 (2.97,3.0)/(5.95,6.0)/(6.97,7.0) 零几何 + **[3.0, 6.0) 葶系统卡域零几何**（裸秆空置）；卡内 v 根→尖单调；管组 v ⊂ [6.0, 6.97]', () => {
    const r = buildTracked(SEED0);
    const dom = MISCANTHUS_CARD_V_DOMAINS;
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const card = r.geometry.groups[1]!;
    let fanBlocks = 0;
    let plumeBlocks = 0;
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const vRoot = uv.array[base * 2 + 1]!;
      const vTip = uv.array[(base + 2) * 2 + 1]!;
      if (vTip <= vRoot) bad++; // 卡内 v 根→尖单调（全卡种同律）
      const cardRand = rand.array[base]!;
      const isPlume = vRoot >= 7.0;
      const isFan = vRoot < 3.0;
      for (let k = 0; k < 6; k++) {
        const u = uv.array[(base + k) * 2]!;
        const v = uv.array[(base + k) * 2 + 1]!;
        if (rand.array[base + k]! !== cardRand) bad++; // aLeafRand 同卡同值
        if (isPlume) {
          if (v < dom.plume.vBase - 1e-6 || v > dom.plume.vTip + 1e-6) bad++; // 穗面卡域
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++; // u = 横向空间坐标（非 s_c 锚）
        } else if (isFan) {
          if (v < dom.fanLeaf.vBase - 1e-6 || v > dom.fanLeaf.vTip + 1e-6) bad++; // fan 叶域
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++;
        } else {
          bad++; // [3.0, 6.0) 葶系统卡域零几何（裸秆空置——域留沿族序）
        }
        if (cardRand < 0 || cardRand >= 1) bad++; // 全卡种 rand ∈ [0,1)
      }
      if (isPlume) plumeBlocks++;
      else if (isFan) fanBlocks++;
    }
    expect(bad, '卡组四域/u 语义/aLeafRand 契约应全量成立（葶系统卡域零几何 + 任何域间隙或语义混用即红）').toBe(0);
    expect(fanBlocks, 'fan 叶块计数应 = stats.fanLeafCards').toBe(r.stats.fanLeafCards);
    expect(plumeBlocks, '穗面卡块计数应 = stats.plumeCards').toBe(r.stats.plumeCards);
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

  it('foliage High 卡组全 fan 叶域（零穗面卡块——葶系统全链关闭的结构性保证；管组空 count 0——标准型语义）', () => {
    const r = buildTracked(SEED0, MISCANTHUS_SLOT0_PROFILE, 'foliage');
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

  it('aBend 卡内根→尖非降（emitCardSpatial 家族公式；穗面卡 hw ≈ 1 归秆顶随动——冻结接口 5 的 3b 风动路由消费位）；管组 aLeafRand/aBend 恒 0；aSeed 零提供 + 属性集恰五（merge 一致性）', () => {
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

  it('卡三角形绕向与法线一致：全卡种（fan 叶/穗面卡）两三角 winding·normal = +1（014.10 修复轮右手基惯例回归锁——swordCardOf normal = side × 弦向 同律）', () => {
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
    expect(blocks, '卡块总数应 = 卡面 102').toBe(CARD_TOTAL);
    expect(bad, '全卡种两三角 winding·normal 应恒 +1（绕向反转回归锁）').toBe(0);
  }, 30000);
});

describe('贴地契约（原点 = 底部中心）', () => {
  it('minY 三档 × 双卡六组合全 0（minY 精确贴地平移语义不随档与卡源变化）', () => {
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, MISCANTHUS_SLOT0_PROFILE, preset, level);
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 60000);
});
