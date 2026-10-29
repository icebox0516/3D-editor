/**
 * tests/runtime/procedural/tree/cosmos/cosmosStructure.test.ts —— 波斯菊
 * 多茎分枝茎生体结构真实性测试（T015.9 Step 3a 恢复轮——分件组织对称
 * coreopsis Structure 先例；**族级断言走 herbFamilyHarness（T015.1h）**
 * 〔D49 #4：族级 Harness 存在时禁逐成员复制族级断言——确定性 / rng 组合恒等 /
 * 双卡互异与 parity 由 harness 承载（期望值唯一源 = herb-engineering-
 * baseline.json cosmos 行——本 Step 实测回填），本件保留波斯菊资产语义面〕）。
 * 本地快照 = Step 3a 探针实测 2026-10-29 + cosmosGeometry/cosmosShapeProfile
 * 模块头冻结账目；规范种子 morphSeedOf。
 *
 * 断言面（**地被/草本族第九成员——轻轨常轨第七例（D46）五谱位**：头状双域
 * 卡第十七式第二消费者〔色轴三调 + 端部平截钝齿 + 盘心黄亮三差分〕+ 茎生体
 * 第二成员〔fanCount 0 零值谱位第二例 + scapeClosesAtAlt 例外行第二例——
 * 双层管语义：主茎骨架管 160 恒 ∥ 分枝生殖管随花序层关〕+ 多茎分枝株型
 * 〔分枝管第二消费 + 头数公式 4×(1+1)=8〕+ 二回羽裂整叶轮廓卡〔aspect 语义
 * 重构首例〕+ 粉白三调 population 门〕：
 * - 确定性：同 seed 同 profile 同 preset 两次构建全属性逐位相等、stats 全等
 *   （双卡各锁）；profile 缺省 = slot-0 显式逐位一致；
 * - **双卡 × 三档 rng 消费六组合恒等 426**（cosmosShapeProfile 模块头设计
 *   ①②③④的测试锁——骨架全程不读 preset + 档位只改发射 + 茎位零 rng
 *   确定性规则〔rank 均布 + ladder 四档梯度 + posHash 散布〕+ 分枝候选 6
 *   draw 足额消费后丢弃〔消费恒等不因数据分支跳过〕+ 花卡位（茎顶直挂/
 *   分枝端派生）/头仰角/蕾-开门/三调门/盘心点阵位 posHash 零 rng 派生；
 *   舌轮相位 = rng 第 2 draw 折入卡框旋转〔消费进流但不读 preset/档位〕；
 *   派生算术复算见测试内公式）；
 * - **冻结接口**：cosmosHeadCardWidthOf 头状花卡宽公式（花径 × 1.30
 *   billboard 余量——**整头变径的公式单源**，方卡宽长同比各向同性；3b
 *   消费禁双写）+ COSMOS_HEAD_RB_NORM RB 归一常量（0.5/1.3 ≈ 0.384615
 *   ——3b GLSL 归一半径引用同名常量）+ COSMOS_CARD_V_DOMAINS 四域常量
 *   （阈值 3.0/6.0/7.0 族先例同构——**首域 fan 叶 [0.0, 2.97] 空置**
 *   〔fanCount 0 零值谱位第二例的域结构侧，hyl 先例〕；管域 [6.0, 6.97]
 *   锚 shared barkEmit 皮域同址 D49 #4；**与 3b 侧 re-export 值逐位一致 =
 *   合并对账位①②——3b 落盘后对账归合并面，本件不 import 材质模块〔3b
 *   并行交付〕**）；
 * - **参数面自检（config 模块头摘要 vs 数据行一致——笔误拦截）**：fan 组
 *   空四零值（fanCount 0 × fanLeafCount 0 = 0——D15 空组 fail-fast）；茎
 *   系统 = 茎 4 × [主茎管 1 + 分枝 1 + 茎生叶 12 + 花卡 2]；卡面 56 + 管
 *   8 的账目展开；heightDomain 8 槽 ⊆ 候选域 [0.70, 1.05]；结构计数类跨
 *   槽恒等；preset 维零 profile 字段（schema 封闭）；
 * - **拓扑账目（几何实测 vs 模块头冻结摘要）**：slot-0 High default 实测
 *   茎生叶 48 / 花卡 8 / 管面 224（主茎 160 + 分枝 64）/ 卡面 56；恰 2 组
 *   （管 0 / 卡 1——D15）；组账守恒；**对账不变量：default.卡面 56 =
 *   foliage.卡面（茎生叶 48）+ 花序层卡面（花卡 8）**；**例外行第二例
 *   自锁：foliage 主茎管恒 160 ≠ 0 + 分枝管恒 0 + 花卡恒 0**（scape
 *   ClosesAtAlt false——hyl 同构第二例，harness 管零断言不生效、资产测试
 *   侧自锁）；双卡 position 互异；双卡茎生叶卡 XZ 逐位相等（茎生叶场不读
 *   preset）；
 * - **本资产新增语义（八先例无位）**：①**多茎从基零 rng 茎位**（4 茎 rank
 *   均布方位 + ladder 梯度半径 originR ⊆ (0, fanBaseRadius×totalHeight]
 *   + 全圆覆盖 max 间隙 < 180°）②**对生十字茎生叶**（caulineLeafT 成对
 *   等值序列——同节位两叶根位逐位同点 + 方位反平行 ±180° + 节间十字
 *   ±90° 交替〔零 rng 确定性方位规则〕+ 茎生叶弦长 ⊂ 记档带）③**上部分
 *   枝管账目**（branchCount 1/茎 + 分枝长 0.25×茎 ±15% + 端头高 ≈0.945×
 *   茎高的伞房状近齐顶带 [0.89, 0.98]）④**头状花卡整头真比例**（每茎
 *   2 头 = 顶生 + 分枝端〔头数公式 scapeCount × (1 + branch) = 8〕+ 花径
 *   ⊂ [0.040, 0.055] organ 域涌现 + 卡宽 = 冻结接口公式逐卡复算 + 卡面
 *   法线仰角 20-45°〔normal.y ∈ [0.71, 0.94]——「平展一轮 saucer-shaped」
 *   微外倾工程档〕+ 方卡宽长同比）⑤**蕾-开 + 三调双门**（gate 宿主 =
 *   aLeafRand ∈ [0,1) + 人口账 bud + purple + pink + white = headCards
 *   恒等 + 开态三调重映射 tone = (gate−0.25)/0.75 三段 0.30/0.80 阈值
 *   ——色层路由非几何二态，几何侧零读零分支〔账目面对账计数〕）；
 * - clusters 簇表（canopy 收割兼容面）：**双层 12 行**（茎生叶柱 4 行
 *   level 0 叶幕层 + 头状花冠 8 行 level 1 高出花层）+ attach = 基点 +
 *   dir 水平单位向 + **跨档跨卡恒等**（场生成不读 preset/档位）；
 * - uv 四域契约（冻结接口 2）：fan 叶域 [0.0, 2.97] **空置零几何** ∥ 茎
 *   生叶域 [3.0, 5.95] ∥ 茎管域 [6.0, 6.97] ∥ 头状花卡域 [7.0, 9.95]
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
import { buildCosmosGeometry } from '../../../../../src/runtime/procedural/tree/cosmos/cosmosGeometry';
import type { CosmosGeometryResult } from '../../../../../src/runtime/procedural/tree/cosmos/cosmosGeometry';
import { COSMOS_CARD_V_DOMAINS, cosmosHeadCardWidthOf, COSMOS_HEAD_RB_NORM } from '../../../../../src/runtime/procedural/tree/cosmos/cosmosGeometry';
import {
  COSMOS_BRANCH_PARAMS,
  COSMOS_HEAD_PARAMS,
  COSMOS_LEAF_PARAMS,
  COSMOS_SHAPE_PROFILES,
  COSMOS_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/cosmos/cosmosShapeProfile';
import type { CosmosCardPresetId } from '../../../../../src/runtime/procedural/tree/cosmos/cosmosShapeProfile';
import type { HerbShapeProfile } from '../../../../../src/runtime/procedural/tree/herb/herbShapeProfile';
import {
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertPresetsAgainstBaseline,
  assertRngLedgerAgainstBaseline,
} from '../../../../support/procedural-tree/herbFamilyHarness';

const ASSET_ID = 'asset_herb_cosmos';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** slot-0 rng 消费恒等数值（Step 3a 探针实测 2026-10-29——48 组合真流闭包逐
 *  调用计数；任何条件跳过消费都违约；结构计数类跨槽恒等 ⇒ 8 槽 48 组合同值
 *  〔Slots 分件横扫〕；**茎位零 rng + 花卡位/头仰角/蕾-开门/三调门/盘心点
 *  阵位 posHash 零派生**〔rank 均布 + ladder 四档梯度 + 茎顶直挂 + 分枝端
 *  涌现派生 + 门全不进 rng 流〕= cosmosShapeProfile 模块头算术摘要「预计
 *  426」逐位对齐实测） */
const RNG_CALLS_LOCK = 426;
/** 拓扑账目快照（模块头算术摘要——结构性上限 = 实测值：全结构位无存活过滤） */
const CAULINE_CARDS = 48; // 茎 4 × caulineLeafCount 12（对生 6 对——hyl 12 同档第二例）
const HEAD_CARDS = 8; // 茎 4 × headsPerStem 2（顶生 1 + 分枝端 1——头数公式 4×(1+1)=8）
const CARD_TOTAL = 56; // 茎生叶 48 + 花卡 8
const TUBE_COUNT = 8; // 主茎 4 + 分枝 4（branchCount 1——族内分枝管第二消费）
const MAIN_TUBE_TRIS = 160; // 主茎 4 × radial 4 × segs 5 × 2（两卡恒在——例外行第二例）
const BRANCH_TUBE_TRIS = 64; // 分枝 4 × branchRadial 4 × branchSegs 2 × 2（default only）
const TUBE_TRIS_HIGH_DEFAULT = 224; // 160 + 64（管面占比 67%——多茎分枝竖线群）
const TOTAL_HIGH_DEFAULT = 336; // 56×2 + 224（Step 2 预估 336 逐位对齐）
const TOTAL_HIGH_FOLIAGE = 256; // 48×2 + 160（花序层关闭 + 主茎管保留例外行）
/** 茎生叶弦长记档带（整叶全长共构弦——8 槽实测 0.029-0.211；典型横幅
 *  0.036-0.066×h × aspect 1.5-3.5 ⊂ FOC 整叶 6-11cm × NCS 横幅 2.5-7.6cm
 *  配对带〔上部叶渐小 0.60 + 微尺度 ±12% 的全域展开——长/宽独立域配对推断
 *  带语义沿族口径〕） */
const LEAF_CHORD_BAND: [number, number] = [0.028, 0.215];
/** 分枝端头高 / 茎高带（branchT 0.74 + 长 0.25×茎 × sin(55°±5°) ≈ 0.945
 *  ×茎高的伞房状近齐顶构型——8 槽实测 0.901-0.975 ⊂ FOC corymbose 变幅
 *  几何基带；容差带覆盖 wander 漂移） */
const BRANCH_TIP_RATIO_BAND: [number, number] = [0.88, 0.99];
/** 分枝长 / 茎长带（0.25 × (0.85 + rng×0.30) ±15% 抖动带——8 槽实测
 *  0.213-0.286） */
const BRANCH_LEN_RATIO_BAND: [number, number] = [0.2, 0.3];
/** 头状花卡面法线仰角带（normal.y = cos(仰角 20-45°) ∈ [cos45°, cos20°]
 *  ——「平展一轮 saucer-shaped」S1/S2 双问的舌片平面语义：面朝天为主微
 *  外倾工程档，coreopsis 同判承接） */
const HEAD_NORMAL_Y_BAND: [number, number] = [0.71, 0.94];
/** 头状花卡心 Y 容差（卡心 = 挂点 + 0.45×卡宽 + 长轴下移半幅 − 游走垂直
 *  漂移 + minY 平移带宽——顶生头对茎高 / 分枝端头对 branchTipY 双锚） */
const HEAD_ROOT_Y_TOL = 0.05;

const built: CosmosGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile: HerbShapeProfile = COSMOS_SLOT0_PROFILE,
  preset: CosmosCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): CosmosGeometryResult {
  const result = buildCosmosGeometry(rng0(seed), profile, level, preset);
  built.push(result);
  return result;
}

/** 独立 rng 工厂（真流闭包计数与构建共享同 seed 语义） */
function rng0(seed: number): () => number {
  return mulberry32(seed);
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 确定性五属性表提取（冻结接口属性集） */
function attrArraysOf(result: CosmosGeometryResult): Record<string, ArrayLike<number>> {
  const g = result.geometry;
  return {
    position: g.getAttribute('position').array as ArrayLike<number>,
    normal: g.getAttribute('normal').array as ArrayLike<number>,
    uv: g.getAttribute('uv').array as ArrayLike<number>,
    aLeafRand: g.getAttribute('aLeafRand').array as ArrayLike<number>,
    aBend: g.getAttribute('aBend').array as ArrayLike<number>,
  };
}

describe('确定性与双卡 rng 恒等（cosmosShapeProfile 模块头设计①②③④——测试锁；花序层关闭 + 主茎管保留型·scapeClosesAtAlt false 例外行第二例〔hyl 后〕+ 双层管语义〔主茎骨架管 ∥ 分枝生殖管〕）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等（default ∥ foliage 双卡各锁——assertBuildDeterminism 承载）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const a = buildTracked(SEED0, COSMOS_SLOT0_PROFILE, preset);
      const b = buildTracked(SEED0, COSMOS_SLOT0_PROFILE, preset);
      assertBuildDeterminism('cosmos', { attrArrays: attrArraysOf(a), stats: a.stats }, { attrArrays: attrArraysOf(b), stats: b.stats });
    }
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildCosmosGeometry(mulberry32(SEED0));
    built.push(a);
    const b = buildTracked(SEED0, COSMOS_SLOT0_PROFILE);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 × 三档 rng 消费六组合恒等（本地快照 ${RNG_CALLS_LOCK} = 模块头算术摘要「预计 426」逐位对齐——真流包裹闭包逐调用计数；骨架/茎位/分枝位/茎生叶位/花卡候选生成全程不读 preset + 档位只改发射；茎位零 rng 确定性规则〔rank 均布 + ladder 四档梯度 + seed 依赖旋转错位〕+ 分枝候选 6 draw 足额消费后丢弃〔消费恒等不因数据分支跳过〕+ 花卡位茎顶直挂/分枝端涌现/头仰角/蕾-开门/三调门/盘心点阵位 posHash 零 rng 派生〔门在卡内容色层路由层不进 rng 流——hyl 蕾-开门 + misc 穗双色门先例同构〕；舌轮相位 = rng 第 2 draw 折入卡框旋转〔消费进流但不读 preset/档位〕）——恒等与数值锁走 assertRngLedgerAgainstBaseline（herbFamilyHarness，期望值 = 基线 rngLedger）`, () => {
    const rngCalls: Record<string, number> = {};
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        buildCosmosGeometry(
          () => {
            calls++;
            return stream();
          },
          COSMOS_SLOT0_PROFILE,
          level,
          preset,
        ).geometry.dispose();
        rngCalls[`${level}/${preset}`] = calls;
      }
    }
    assertRngLedgerAgainstBaseline('cosmos', rngCalls);
  }, 60000);

  it(`rng 账目派生算术复算（模块头确定性纪律条的结构展开——任何一环计数改动即红）：2 全株〔株高 1 + 基相 1〕+ fan 项 0〔fanCount 0 空组零迭代——D15 零值谱位第二例〕+ 茎 scapeCount 4×〔1 茎高域 + 2×segs 5 茎管游走 + branchCount 1×(3 姿态 + 2×segs 5 分枝管全分辨率游走 + 6 裸分枝候选丢弃) + caulineLeafCount 12×6〔宽域/长宽比域/方位偏移/俯仰/滚转/微尺度——第 6 draw 双职能兼 aLeafRand 宿主零额外消费〕+ 花卡 headsPerStem 2×2〔花径域 1 + 舌轮相位 1——organ 组仅此两位 rng 消费〕〕= ${RNG_CALLS_LOCK}（茎位 ladder/花卡位〔茎顶直挂 + 分枝端涌现〕/头仰角/蕾-开门/三调门/盘心点阵位全零 rng——派生式不含它们的根据）`, () => {
    const p = COSMOS_SLOT0_PROFILE;
    const derived =
      2 +
      p.fanCount * 3 +
      p.fanCount * p.fanLeafCount * 5 +
      p.scape.scapeCount *
        (1 +
          2 * p.scape.segs +
          p.scape.branchCount * (3 + 2 * p.scape.segs + 6) +
          p.scape.caulineLeafCount * 6 +
          COSMOS_HEAD_PARAMS.headsPerStem * 2);
    expect(derived, 'rng 派生算术应 = 探针快照（茎位/花卡位/仰角/蕾-开/三调门全零 rng——派生式不含它们的根据）').toBe(RNG_CALLS_LOCK);
  }, 30000);

  it(`冻结接口：cosmosHeadCardWidthOf 头状花卡宽公式（**整头变径的公式单源**——花径 ×1.30 billboard 余量：舌片端齿外沿 + 总苞环边带；方卡宽长同比 ⇒ 归一卡内坐标各向同性〔3b SDF 盘心 discRatio 0.20/舌轮/总苞全比率直读〕；coreopsis 1.30 整头变径链同值承接；3b import 消费禁双写）+ COSMOS_HEAD_RB_NORM RB 归一常量（0.5 × probe / cosmosHeadCardWidthOf(probe) = 0.5/1.3 ≈ 0.384615——探针无关性由公式除法消去）+ COSMOS_CARD_V_DOMAINS 四域常量（阈值 3.0/6.0/7.0 族先例同构——**首域 fan 叶 [0.0, 2.97] 空置**〔fanCount 0 零值谱位第二例的域结构侧〕；管域 [6.0, 6.97] 锚 shared barkEmit 皮域原生同址〔D49 #4 禁改写〕；**与 3b 侧 re-export 值逐位一致 = 合并对账位①②——3b cosmosMaterials 落盘后对账归合并面，本件不 import 材质模块〔3b 并行交付零依赖〕**）`, () => {
    expect(cosmosHeadCardWidthOf(0.05), '冻结接口 1a——头状花卡宽 = 花径 ×1.30（billboard 余量 30%）').toBeCloseTo(0.065, 10);
    expect(cosmosHeadCardWidthOf(0.04), '花径域下端 4cm → 卡 5.2cm').toBeCloseTo(0.052, 10);
    expect(cosmosHeadCardWidthOf(0.055), '花径域上端 5.5cm → 卡 7.15cm（志书 3-6 典型段 4-5.5 工程主档）').toBeCloseTo(0.0715, 10);
    expect(cosmosHeadCardWidthOf(0.01), '花径下限守卫 0.02 防退化零宽卡（工程防御面）').toBeCloseTo(0.026, 10);
    expect(COSMOS_HEAD_RB_NORM, '冻结接口 1b——RB 归一 = 0.5/1.3 ≈ 0.384615（花径 ×1.3 卡宽 ⇒ SDF 比率恒定的归一半径单源）').toBeCloseTo(0.5 / 1.3, 12);
    expect(COSMOS_CARD_V_DOMAINS, '冻结接口 2——四域卡组 v 域分配常量（首域 fan 叶空置 + 茎生叶/茎管/头状花卡三活跃域）').toEqual({
      fanLeaf: { vBase: 0.0, vTip: 2.97 },
      caulineLeaf: { vBase: 3.0, vTip: 5.95 },
      tube: { vBase: 6.0, vTip: 6.97 },
      head: { vBase: 7.0, vTip: 9.95 },
    });
  }, 30000);

  it('presets 声明（D44 非空 + default 居首——与基线声明对账；assertPresetsAgainstBaseline 承载）', () => {
    assertPresetsAgainstBaseline('cosmos', ['default', 'foliage']);
  }, 30000);
});

describe('参数面自检（config 模块头摘要 vs 数据行一致——笔误拦截〔012.1 childPlan 笔误实证同型〕）', () => {
  it('拓扑账目展开：fan 组空四零值（fanCount 0 × fanLeafCount 0 = 0——零值谱位第二例 D15 空组 fail-fast）；茎系统 = 茎 4 × [主茎管 1 + 分枝 1 + 茎生叶 12 + 花卡 2]；卡面 56 + 管 8；花卡 2/茎 = headsPerStem（头数公式 4×(1+1)=8 ⊂ S1 每株 6-8 头带上沿）；管面主茎 160 + 分枝 64 = 224（管面占比 67%）', () => {
    const p = COSMOS_SLOT0_PROFILE;
    const h = COSMOS_HEAD_PARAMS;
    expect(p.fanCount, 'fanCount = 0（fan 构件缺位茎生体第二例——FOC leaves mostly cauline + S1 无基生莲座直证）').toBe(0);
    expect(p.fanLeafCount, 'fanLeafCount 空转占位 0（fail-fast——意外部分消费立即退化为可见零产出）').toBe(0);
    expect(p.fanCount * p.fanLeafCount, 'fan 叶卡 = 0 × 0 = 0（fan 组空）').toBe(0);
    expect(p.scape.scapeCount, '茎数 = 4（多茎从基——S1 主茎 3-5 工程主档 + 头数带 6-8 上沿精确落位 + NCS Clumping）').toBe(4);
    expect(p.scape.branchCount, '每茎分枝数 = 1（族内分枝管第二消费——FOC branched distally 上部分枝每枝一头）').toBe(1);
    expect(h.headsPerStem, '每茎头数 = 2（顶生 1 + 分枝端 1——头状单生枝端三源主读）').toBe(2);
    expect(p.scape.scapeCount * h.headsPerStem, '头数公式 = 4 × (1 + 1) = 8（⊂ S1 每株 6-8 头带上沿精确落位——模块头头状花卡记档带）').toBe(HEAD_CARDS);
    expect(p.scape.caulineLeafCount, '茎生叶数 = 12（对生 6 对——hyl 12 同档第二例）').toBe(12);
    expect(
      p.scape.scapeCount * (p.scape.caulineLeafCount + h.headsPerStem),
      '全丛簇卡面 = 茎生叶 48 + 花卡 8 = 56（模块头摘要——fan 组空零贡献）',
    ).toBe(CARD_TOTAL);
    expect(p.scape.scapeCount * (1 + p.scape.branchCount), '管账 = 主茎 4 + 分枝 4 = 8（模块头摘要）').toBe(TUBE_COUNT);
    expect(p.scape.radial * p.scape.segs * 2 * p.scape.scapeCount, '主茎管面 = 4 × radial 4 × segs 5 × 2 = 160（Ø 3.6-5.5mm 中细茎档——hyl 粗茎与 coreopsis 细葶之间）').toBe(MAIN_TUBE_TRIS);
    expect(COSMOS_BRANCH_PARAMS.branchRadial * COSMOS_BRANCH_PARAMS.branchSegs * 2 * p.scape.scapeCount * p.scape.branchCount, '分枝管面 = 4 × branchRadial 4 × branchSegs 2 × 2 = 64（族内分枝管第二消费的发射取样档）').toBe(BRANCH_TUBE_TRIS);
    expect(MAIN_TUBE_TRIS + BRANCH_TUBE_TRIS, 'default High 管面 = 224（管面占比 224/336 ≈ 67%——coreopsis 73%/misc 60% 邻带）').toBe(TUBE_TRIS_HIGH_DEFAULT);
    expect(h.headDiameterMin, '花径域下限 = 0.040（志书 3-6 典型段 4-5.5 工程主档——朵级真比例第十二例尺度锚）').toBeCloseTo(0.04, 12);
    expect(h.headDiameterMin + h.headDiameterSpan, '花径域上限 = 0.055（大花系 5-10 变幅域外记档 C4）').toBeCloseTo(0.055, 12);
    expect(h.rayCount, '舌轮瓣数 = 8（cos8θ 八瓣场硬数值锚——照片 4 帧读全 8 + NCS 7-20 下限旁证；整数瓣场第二例消费〔同科 coreopsis 同数〕）').toBe(8);
    expect(h.rayObovateStrength, '舌片倒卵宽差强度 = 0.45（外宽于内——obovate 宽端远端，coreopsis cuneate 同向更圆宽档）').toBeCloseTo(0.45, 12);
    expect(h.rayNotchStrength, '舌片端部平截钝齿强度 = 0.25（vs coreopsis 0.60 深缺刻的浅钝端差分——端部微齿弱表达）').toBeCloseTo(0.25, 12);
    expect(h.discRatio, '盘心径/花径 = 0.20（盘心小钮照片端 + 大花径摊薄——coreopsis 0.26 邻带下段）').toBeCloseTo(0.2, 12);
    expect(h.discDotCount, '盘心点阵数 = 40（Unknown 工程定档——盘径 8-11mm 近帧可辨密度）').toBe(40);
    expect(h.phyllaryRingCount, '总苞环齿数 = 8（(5-)8 片 2 层的环带统计表达——FOC 属级直证）').toBe(8);
    expect(h.phyllaryRingWidth, '总苞环带宽/花径 = 0.20（总苞长 7-15mm 对花径 40-55mm 径向投影）').toBeCloseTo(0.2, 12);
    expect(h.budFraction, '蕾-开人口比 = 0.25（S1/S2 多头多时相并存读向——posHash 门不进 rng 流）').toBeCloseTo(0.25, 12);
    expect(h.rayPurpleFraction + h.rayPinkFraction + h.rayWhiteFraction, '三调人口门比值和 = 1.0（0.30 深紫红 + 0.50 玫红主档 + 0.20 白端——misc 双色门扩展三档）').toBeCloseTo(1, 12);
    expect(COSMOS_LEAF_PARAMS.pinnaWidth, '末回裂片丝宽 = 1.5mm（FOC/FNA 双源定量锚 ≤1.5mm——种界判据② + SDF 丝带宽度单源）').toBeCloseTo(0.0015, 15);
    expect(COSMOS_LEAF_PARAMS.pinnaPitch, '梳齿条带中心距 = 3.5mm（间隙 ≈2.0mm ≥ 丝宽的蕾丝透空身份轴——透空率 ~57%）').toBeCloseTo(0.0035, 15);
    expect(COSMOS_LEAF_PARAMS.pinnaPairCount, '梳齿条带数 = 7 对/侧（一回裂片对数统计档——工程定档）').toBe(7);
    expect(COSMOS_LEAF_PARAMS.upperLeafScale, '上部叶渐小乘子 = 0.60（茎上部叶简化 Unknown 的保守工程承载）').toBeCloseTo(0.6, 12);
    expect(COSMOS_BRANCH_PARAMS.branchTiltDeg, '分枝上伸角 = 55°（自水平面上伸——端头高 ≈0.945×茎高伞房状的三角换算基）').toBeCloseTo(55, 12);
    expect(COSMOS_BRANCH_PARAMS.branchLengthRatio, '分枝长/茎长 = 0.25（上半部短枝——端头与顶生头近齐）').toBeCloseTo(0.25, 12);
  }, 30000);

  it('heightDomain 8 槽 ⊆ 候选域 [0.70, 1.05]（Spec 工程带 0.6-1.2 主档中段收敛——族内体量谱大体量端第二位：hyl 0.30-0.70 与 misc 1.20-1.80 之间空档带）；slot-0 域 = [0.80, 0.95] 中值段', () => {
    for (const p of COSMOS_SHAPE_PROFILES) {
      expect(p.heightDomain[0]!, '域下界应 ≥ 候选域下界 0.70').toBeGreaterThanOrEqual(0.7);
      expect(p.heightDomain[0]! + p.heightDomain[1]!, '域上界应 ≤ 候选域上界 1.05（+1e-9 浮点容差）').toBeLessThanOrEqual(1.05 + 1e-9);
    }
    const p0 = COSMOS_SLOT0_PROFILE;
    expect(p0.heightDomain[0]!, 'slot-0 域下界 = 0.80（中值段——花海中龄盛花中丛锚）').toBeCloseTo(0.8, 10);
    expect(p0.heightDomain[0]! + p0.heightDomain[1]!, 'slot-0 域上界 = 0.95').toBeCloseTo(0.95, 10);
  }, 30000);

  it('结构计数类跨槽恒等（fanCount/fanLeafCount/scape 计数组逐位同 slot-0——伪差异禁止）+ 叶身份类（整叶轮廓比 1.5-3.5——aspect 语义重构首例）跨槽恒等 + preset 维零 profile 字段（schema 封闭）+ 零值组跨槽恒等（fanSpread/fanArch 空转占位 0——fanBaseRadius 例外沿承消费）；茎高比率域 = 茎顶即包络顶带内浮动（恒 ⊂ [0.88, 0.98] 不破谱位语义：slot-3 叶盛下压 < slot-0 < slot-4 花盛抬升）', () => {
    const p0 = COSMOS_SLOT0_PROFILE;
    for (const p of COSMOS_SHAPE_PROFILES) {
      expect(p.fanCount, 'fanCount 槽间恒等 = 0（零值谱位第二例）').toBe(0);
      expect(p.fanLeafCount, 'fanLeafCount 槽间恒等 = 0（空转占位）').toBe(0);
      expect(p.fanSpreadMin, 'fan 组空转占位槽间恒等 0').toBe(0);
      expect(p.fanArch, 'fanArch 空转占位槽间恒等 0').toBe(0);
      expect(p.scape.scapeCount, 'scapeCount 槽间恒等 = 4（多茎从基拓扑基）').toBe(4);
      expect(p.scape.branchCount, 'branchCount 槽间恒等 = 1（分枝管第二消费）').toBe(1);
      expect(p.scape.branchT, 'branchT 序列槽间恒等 [0.74]（上半部裸花区采样计划）').toEqual([0.74]);
      expect(p.scape.caulineLeafCount, 'caulineLeafCount 槽间恒等 = 12（对生 6 对）').toBe(12);
      expect(p.scape.caulineLeafT, 'caulineLeafT 成对等值序列槽间恒等（对生 6 节对 0.05-0.70 + 节距下密上疏）').toEqual([
        0.05, 0.05, 0.14, 0.14, 0.25, 0.25, 0.38, 0.38, 0.52, 0.52, 0.7, 0.7,
      ]);
      expect(p.scape.radial, 'radial 槽间恒等（面数档 = 细管档 4）').toBe(4);
      expect(p.scape.segs, 'segs 槽间恒等（面数档——1m 级长茎分段 5）').toBe(5);
      expect(p.leafAspectMin, '整叶轮廓比（叶身份类）槽间恒等 = 1.5（aspect 语义重构首例：字段承载整叶轮廓比）').toBe(p0.leafAspectMin);
      expect(p.leafAspectSpan).toBe(p0.leafAspectSpan);
      expect((p as { preset?: unknown }).preset, '槽 profile 不含 preset 寻址路径（preset 维零契约字段——HerbShapeProfile schema 封闭）').toBeUndefined();
    }
    // 茎顶即包络顶连续差异轴真实消费（域中值比较）：slot-3 叶盛端下压 < slot-0 锚 <
    // slot-4 花盛端抬升（全 ⊂ [0.88, 0.98] 不破谱位语义）
    const midOf = (p: HerbShapeProfile): number => p.scape.scapeHeightMin + p.scape.scapeHeightSpan / 2;
    expect(midOf(COSMOS_SHAPE_PROFILES[3]!), 'slot-3 叶盛端茎高域中值下压（花层近叶幕上沿读向）').toBeLessThan(midOf(p0));
    expect(midOf(COSMOS_SHAPE_PROFILES[4]!), 'slot-4 花盛端茎高域中值抬升（茎顶即整株包络顶、粉白花头顶置显读）').toBeGreaterThan(midOf(p0));
    for (const p of COSMOS_SHAPE_PROFILES) {
      expect(p.scape.scapeHeightMin, '茎高域下界 ≥ 0.88（茎顶即包络顶谱位——头厚度占位微降段）').toBeGreaterThanOrEqual(0.88);
      expect(p.scape.scapeHeightMin + p.scape.scapeHeightSpan, '茎高域上界 ≤ 0.98×h').toBeLessThanOrEqual(0.98 + 1e-9);
    }
  }, 30000);
});

describe('拓扑账目（几何实测 vs 模块头冻结摘要——结构性上限 = 实测值：全结构位无存活过滤）', () => {
  it(`slot-0 High default 实测：茎生叶 ${CAULINE_CARDS} / 花卡 ${HEAD_CARDS} / 管面 ${TUBE_TRIS_HIGH_DEFAULT}（主茎 160 + 分枝 64）/ 卡面 ${CARD_TOTAL}；总面 ${TOTAL_HIGH_DEFAULT}；恰 2 组（管 0 / 卡 1——D15 免组膨胀）+ 组账守恒`, () => {
    const r = buildTracked(SEED0);
    expect(r.stats.fanLeafCards, 'fan 叶卡实测应恒 0（fanCount 0 零值谱位第二例——D15 空组）').toBe(0);
    expect(r.stats.caulineLeafCards, '茎生叶卡实测应 = 茎 4 × 12（对生 6 对十字沿茎）').toBe(CAULINE_CARDS);
    expect(r.stats.headCards, '花卡实测应 = 茎 4 × 2（头数公式 4×(1+1)=8——顶生 + 分枝端）').toBe(HEAD_CARDS);
    expect(r.stats.branchTubeTriangles, '分枝管面实测应 = 4 × 16（branchRadial 4 × branchSegs 2 × 2——发射取样档）').toBe(BRANCH_TUBE_TRIS);
    expect(
      r.stats.fanLeafCards + r.stats.caulineLeafCards + r.stats.headCards,
      '全丛簇卡面应 = 56（模块头摘要——茎生叶 48 + 花卡 8）',
    ).toBe(CARD_TOTAL);
    expect(r.stats.tubeTriangles, '管面实测应 = 主茎 160 + 分枝 64（管面主导构型 67%）').toBe(TUBE_TRIS_HIGH_DEFAULT);
    expect(r.stats.tubeTriangles - r.stats.branchTubeTriangles, '主茎管面 = 管面 − 分枝管面 = 160（两卡恒在例外行）').toBe(MAIN_TUBE_TRIS);
    expect(r.geometry.groups, '恰 2 组（管 0 / 卡 1——materialIndex 契约序）').toHaveLength(2);
    expect(r.geometry.groups[0]!.materialIndex).toBe(0);
    expect(r.geometry.groups[1]!.materialIndex).toBe(1);
    expect(r.geometry.groups[0]!.count / 3, '组 0 三角 = 纯管拓扑').toBe(TUBE_TRIS_HIGH_DEFAULT);
    expect(r.geometry.groups[1]!.count / 3, '组 1 三角 = 卡面 56 × 2').toBe(CARD_TOTAL * 2);
    expect(r.stats.tubeTriangles + CARD_TOTAL * 2, 'High 总面 = 336（模块头拓扑预算 ⊂ 草本带 ≤ 2000——Step 2 预估 336 逐位对齐：管面 224 + 两域卡面 112）').toBe(TOTAL_HIGH_DEFAULT);
  }, 30000);

  it(`双卡差分账目（花序层关闭 + 主茎管保留型·scapeClosesAtAlt false 例外行第二例〔hyl 后〕——双层管语义）：default.卡面 56 = foliage.卡面（茎生叶 48）+ 花序层卡面（花卡 8——结构性差分）；**foliage 主茎管恒 160 ≠ 0**（例外行自锁：管组非空 count 160）+ foliage 分枝管恒 0（生殖分枝随花序层关）+ foliage 花卡/蕾态/三调人口恒 0（花器官层 alt=0 资产测试侧自锁）+ 双卡茎生叶卡 XZ 逐位相等（茎生叶场不读 preset）+ 双卡 geometry 互异（总面互异型 336 vs 256）`, () => {
    const d = buildTracked(SEED0, COSMOS_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, COSMOS_SLOT0_PROFILE, 'foliage');
    const dCards = d.stats.fanLeafCards + d.stats.caulineLeafCards + d.stats.headCards;
    const fCards = f.stats.fanLeafCards + f.stats.caulineLeafCards + f.stats.headCards;
    expect(fCards, 'foliage 卡面应 = 茎生叶 48（花序层关闭——主茎管 + 茎生叶保留的茎叶营养态）').toBe(CAULINE_CARDS);
    expect(fCards, '对账不变量：foliage.卡面 48 = default.卡面 56 − 花序层卡面 8').toBe(dCards - HEAD_CARDS);
    expect(f.stats.tubeTriangles, 'foliage 管面应恒 160（例外行第二例：主茎管 = 茎生体骨架非花器保留——vs coreopsis 标准型管组空 0）').toBe(MAIN_TUBE_TRIS);
    expect(f.stats.branchTubeTriangles, 'foliage 分枝管应恒 0（双层管语义：生殖分枝承头归花序层可关——vs 主茎骨架管）').toBe(0);
    expect(f.geometry.groups[0]!.count / 3, 'foliage 管组应非空 160（例外行——管组两卡同在；vs 先例标准型 count 0 组仍在）').toBe(MAIN_TUBE_TRIS);
    expect(f.stats.headCards, 'foliage 恒零花卡（花器官层 alt=0 自锁断言——结构性保证）').toBe(0);
    expect(f.stats.budCards + f.stats.tonePurple + f.stats.tonePink + f.stats.toneWhite, 'foliage 恒零蕾态/三调人口（花器官层关闭的门人口面）').toBe(0);
    expect(f.geometry.groups, 'foliage 应仍恰 2 组').toHaveLength(2);
    expect(d.geometry.getAttribute('position').array, '双卡 geometry 应互异（卡内容分源——presetSplitsGeometry 行为面）').not.toEqual(
      f.geometry.getAttribute('position').array,
    );
    expect(d.stats.tubeTriangles + dCards * 2, 'default 总面 = 336').toBe(TOTAL_HIGH_DEFAULT);
    expect(f.stats.tubeTriangles + fCards * 2, 'foliage 总面 = 256（双卡总面互异型——花序层关闭 + 主茎管保留的结构性差分）').toBe(TOTAL_HIGH_FOLIAGE);
    // 族级双卡断言（herbFamilyHarness——position 互异 + parity 互异型 + 基线
    // dualCard 行 scapeClosesAtAlt=false 例外行〔管零断言不生效——资产侧自锁
    // 承载：foliage 管面 160 + 花卡 0 的对账在上〕）
    const dPos = d.geometry.getAttribute('position').array as ArrayLike<number>;
    const fPos = f.geometry.getAttribute('position').array as ArrayLike<number>;
    const positionsDiffer = dPos.length !== fPos.length || Array.from(dPos).some((v, i) => v !== fPos[i]);
    assertDualCardAgainstBaseline('cosmos', {
      totalDefault: d.stats.tubeTriangles + dCards * 2,
      totalAlt: f.stats.tubeTriangles + fCards * 2,
      positionsDiffer,
      tubeAlt: f.stats.tubeTriangles,
      flowerCardsAlt: f.stats.headCards,
    });
    // 茎生叶卡 XZ 逐位相等：双卡茎生叶场同 rng 流同决策（消费后映射不动茎生叶）
    const cardXZ = (result: CosmosGeometryResult): string[] => {
      const pos = result.geometry.getAttribute('position');
      const uv = result.geometry.getAttribute('uv');
      const card = result.geometry.groups[1]!;
      const keys: string[] = [];
      for (let base = card.start; base < card.start + card.count; base += 6) {
        if (uv.array[base * 2 + 1]! < 3.0 || uv.array[base * 2 + 1]! >= 6.0) continue; // 只取茎生叶域 [3, 6)
        const nums: number[] = [];
        for (let v = 0; v < 6; v++) nums.push(pos.array[(base + v) * 3]!, pos.array[(base + v) * 3 + 2]!);
        keys.push(nums.join(','));
      }
      return keys;
    };
    expect(cardXZ(d), 'default 茎生叶域块计数应 = 48').toHaveLength(CAULINE_CARDS);
    expect(cardXZ(f), 'foliage 茎生叶域块计数应 = 48').toHaveLength(CAULINE_CARDS);
    expect(cardXZ(d), '双卡茎生叶卡 XZ 应逐位相等（茎生叶场不读 preset——同 rng 流同决策）').toEqual(cardXZ(f));
  }, 30000);
});

describe('波斯菊新增语义（八先例无位——多茎从基零 rng 茎位 / 对生十字茎生叶 / 上部分枝管 / 头状花卡整头真比例 / 蕾-开 + 三调双门）', () => {
  /** 卡块扫描（组 1 逐 6 顶点块——按 v 域分桶：茎生叶 [3,6) / 花卡 ≥7；
   *  顶点流 r0 r1 t1 | r0 t1 t0 ⇒ (v0+v1)/2 = 卡根边中点 / v2−v1 = 卡轴向量精确
   *  〔side × width 分量抵消〕/ v1−v0 = 卡宽向量） */
  interface Block {
    v: number;
    rootMidX: number;
    rootMidY: number;
    rootMidZ: number;
    dirX: number;
    dirY: number;
    dirZ: number;
    normalY: number;
    width: number;
    rand: number;
  }
  function scanBlocks(r: CosmosGeometryResult): { cauline: Block[]; head: Block[] } {
    const pos = r.geometry.getAttribute('position');
    const nrm = r.geometry.getAttribute('normal');
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const card = r.geometry.groups[1]!;
    const cauline: Block[] = [];
    const head: Block[] = [];
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const vRoot = uv.array[base * 2 + 1]!;
      const block: Block = {
        v: vRoot,
        rootMidX: (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2,
        rootMidY: (pos.array[base * 3 + 1]! + pos.array[(base + 1) * 3 + 1]!) / 2,
        rootMidZ: (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2,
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
      if (vRoot >= 3.0 && vRoot < 6.0) cauline.push(block);
      else if (vRoot >= 7.0) head.push(block);
    }
    return { cauline, head };
  }

  it(`**多茎从基零 rng 茎位**（rank 均布 + ladder 四档梯度 + clumpAsymmetry posHash 散布——差分①，hyl 同构第二例）：茎数 = scapeCount 4 + 基点半径 ⊆ (0, fanBaseRadius×totalHeight]（ladder 梯度圆域内）+ 方位全圆覆盖（max 间隙 < 180°）+ 茎高 ⊂ [0.88, 0.98]×totalHeight（茎顶即包络顶谱位）+ 每茎分枝 1 + 每茎茎生叶 12 + 每茎头 2（结构账目面）`, () => {
    const { stats } = buildTracked(SEED0);
    const p = COSMOS_SLOT0_PROFILE;
    expect(stats.fans, 'fan 场账应 = 空表（fanCount 0——零值谱位第二例的账目面）').toEqual([]);
    expect(stats.scapes, '茎数应 = scapeCount 4（多茎从基拓扑基）').toHaveLength(p.scape.scapeCount);
    const azimuths: number[] = [];
    for (const scape of stats.scapes) {
      expect(scape.originR, '茎基点半径应 ≤ fanBaseRadius×totalHeight（ladder 四档梯度圆域内散布）').toBeLessThanOrEqual(
        p.fanBaseRadius * stats.totalHeight + 1e-9,
      );
      expect(scape.originR, '茎基点半径应 > 0（ladder 梯度非零端）').toBeGreaterThan(0);
      expect(scape.height, `茎高应 ⊂ [${p.scape.scapeHeightMin}, ${p.scape.scapeHeightMin + p.scape.scapeHeightSpan}]×totalHeight（茎顶即包络顶语义域）`).toBeGreaterThanOrEqual(p.scape.scapeHeightMin * stats.totalHeight - 1e-9);
      expect(scape.height).toBeLessThanOrEqual((p.scape.scapeHeightMin + p.scape.scapeHeightSpan) * stats.totalHeight + 1e-9);
      expect(scape.branches, '分枝数应 = 1（上部分枝每枝一头——branchCount 1）').toBe(1);
      expect(scape.caulineLeaves, '茎生叶数应 = 12（对生 6 对）').toBe(12);
      expect(scape.heads, '每茎头数应 = 2（顶生 + 分枝端——头数公式）').toBe(2);
      azimuths.push(((scape.azDeg % 360) + 360) % 360);
    }
    azimuths.sort((a, b) => a - b);
    let maxGap = azimuths[0]! + 360 - azimuths[azimuths.length - 1]!;
    for (let i = 1; i < azimuths.length; i++) maxGap = Math.max(maxGap, azimuths[i]! - azimuths[i - 1]!);
    expect(maxGap, '茎方位应全圆覆盖（max 间隙 < 180°——rank 均布 + asymmetry 抖动的继承）').toBeLessThan(180);
    expect(stats.totalHeight, '涌现整株高应 ⊂ heightDomain 域').toBeGreaterThanOrEqual(p.heightDomain[0]!);
    expect(stats.totalHeight).toBeLessThanOrEqual(p.heightDomain[0]! + p.heightDomain[1]! + 1e-9);
  }, 30000);

  it(`**对生十字茎生叶**（caulineLeafT 成对等值 + 零 rng 确定性方位——差分③，hyl 同型第二例）：同节位两叶根位逐位同点（成对等值 t 序列的结构证）+ 对位两叶方位反平行（|Δ方位| ≈ 180°）+ 节间十字交替（相邻节对基方位差 ≈ 90°）+ 茎生叶弦长 ⊂ 记档带 [${LEAF_CHORD_BAND[0]}, ${LEAF_CHORD_BAND[1]}]（8 槽全量——真比例整叶轮廓卡的涌现域）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), COSMOS_SHAPE_PROFILES[slot]!);
      const { cauline } = scanBlocks(r);
      expect(cauline.length, `slot-${slot} 茎生叶卡块应 = 48`).toBe(CAULINE_CARDS);
      // 弦长带（全量）
      for (const b of cauline) {
        const chord = Math.hypot(b.dirX, b.dirY, b.dirZ);
        expect(chord, `slot-${slot} 茎生叶弦长 ${chord.toFixed(3)} 应 ⊂ 记档带 [${LEAF_CHORD_BAND[0]}, ${LEAF_CHORD_BAND[1]}]（整叶全长共构——横幅 × aspect 涌现 + 上部渐小 + 微尺度全域）`).toBeGreaterThanOrEqual(LEAF_CHORD_BAND[0]);
        expect(chord).toBeLessThanOrEqual(LEAF_CHORD_BAND[1]);
      }
      // 对生成对：每茎 12 叶 = 6 对（c = pair×2 + sideIdx）；块序 = 茎主序 × 20 + 叶序
      const azOf = (b: Block): number => Math.atan2(b.dirZ, b.dirX);
      for (let s = 0; s < r.stats.scapes.length; s++) {
        for (let pair = 0; pair < 6; pair++) {
          const a = cauline[s * 12 + pair * 2]!;
          const c = cauline[s * 12 + pair * 2 + 1]!;
          // 同节位根位同点（同 t 挂点 + 抱茎位）
          expect(Math.hypot(a.rootMidX - c.rootMidX, a.rootMidY - c.rootMidY, a.rootMidZ - c.rootMidZ), `slot-${slot} 茎 ${s} 节对 ${pair} 两叶根位应逐位同点（caulineLeafT 成对等值——对生节位结构证）`).toBeLessThan(1e-6);
          // 对位反平行 ±180°（两叶独立方位偏移抖动 ±0.1 rad ⇒ 对偏差包络 ±0.2）
          let dAz = Math.abs(azOf(a) - azOf(c));
          if (dAz > Math.PI) dAz = 2 * Math.PI - dAz;
          expect(Math.abs(dAz - Math.PI), `slot-${slot} 茎 ${s} 节对 ${pair} 两叶方位应反平行（±180° 对生 + 两叶独立抖动 ±0.1 rad 的包络容差 0.22）`).toBeLessThan(0.22);
          // 节间十字 ±90°（相邻节对基方位差——首叶方位代表基方位 + 两叶独立抖动包络）
          if (pair > 0) {
            const prev = cauline[s * 12 + (pair - 1) * 2]!;
            let dPair = azOf(a) - azOf(prev);
            while (dPair > Math.PI) dPair -= 2 * Math.PI;
            while (dPair < -Math.PI) dPair += 2 * Math.PI;
            expect(Math.abs(Math.abs(dPair) - Math.PI / 2), `slot-${slot} 茎 ${s} 节对 ${pair} 基方位应十字交替 ±90°（零 rng 确定性方位规则 + 抖动包络容差）`).toBeLessThan(0.22);
          }
        }
      }
    }
  }, 120000);

  it(`**上部分枝管账目**（族内分枝管第二消费——差分②）：分枝长/茎长 ⊂ [${BRANCH_LEN_RATIO_BAND[0]}, ${BRANCH_LEN_RATIO_BAND[1]}]（0.25 ±15% 抖动带）+ 分枝端头高/茎高 ⊂ [${BRANCH_TIP_RATIO_BAND[0]}, ${BRANCH_TIP_RATIO_BAND[1]}]（branchT 0.74 + 55° 上伸 ⇒ ≈0.945×茎高的伞房状近齐顶构型——FOC corymbose 变幅几何基）+ 8 槽全量`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), COSMOS_SHAPE_PROFILES[slot]!);
      for (const scape of r.stats.scapes) {
        const lenRatio = scape.branchLength / scape.height;
        expect(lenRatio, `slot-${slot} 分枝长/茎长 ${lenRatio.toFixed(3)} 应 ⊂ [${BRANCH_LEN_RATIO_BAND[0]}, ${BRANCH_LEN_RATIO_BAND[1]}]（0.25 × (0.85+rng×0.30) 抖动带）`).toBeGreaterThanOrEqual(BRANCH_LEN_RATIO_BAND[0]);
        expect(lenRatio).toBeLessThanOrEqual(BRANCH_LEN_RATIO_BAND[1]);
        const tipRatio = scape.branchTipY / scape.height;
        expect(tipRatio, `slot-${slot} 分枝端头高/茎高 ${tipRatio.toFixed(3)} 应 ⊂ [${BRANCH_TIP_RATIO_BAND[0]}, ${BRANCH_TIP_RATIO_BAND[1]}]（伞房状近齐顶——与顶生头近齐的多头构型）`).toBeGreaterThanOrEqual(BRANCH_TIP_RATIO_BAND[0]);
        expect(tipRatio).toBeLessThanOrEqual(BRANCH_TIP_RATIO_BAND[1]);
      }
    }
  }, 120000);

  it(`**头状花卡整头真比例**（第十七式第二消费者——差分④）：花卡块 = ${HEAD_CARDS}（每茎 2：顶生 + 分枝端——序 = 茎主序 × headsPerStem + 头序）+ 花径 ⊂ [0.040, 0.055]（organ 域涌现——朵级真比例第十二例）+ 卡宽 = 冻结接口公式逐卡复算 + 方卡宽长同比 + 卡面法线仰角 20-45°（normal.y ⊂ [${HEAD_NORMAL_Y_BAND[0]}, ${HEAD_NORMAL_Y_BAND[1]}]——「平展一轮 saucer-shaped」微外倾工程档）+ 卡心 ≈ 挂点 + 0.45×卡宽（顶生头对茎高 / 分枝端头对 branchTipY 双锚，|Δ| ≤ ${HEAD_ROOT_Y_TOL} 游走容差）`, () => {
    const r = buildTracked(SEED0);
    const { head } = scanBlocks(r);
    expect(head.length, '花卡块应 = 8').toBe(HEAD_CARDS);
    let badSize = 0;
    let badRoot = 0;
    let badNormal = 0;
    for (let s = 0; s < r.stats.scapes.length; s++) {
      const scape = r.stats.scapes[s]!;
      expect(scape.heads, `茎 ${s} 着花数 = headsPerStem 2（顶生 + 分枝端）`).toBe(COSMOS_HEAD_PARAMS.headsPerStem);
      expect(scape.headDiameters, `茎 ${s} 花径账应 = 2 头`).toHaveLength(2);
      for (let m = 0; m < scape.headDiameters.length; m++) {
        const dia = scape.headDiameters[m]!;
        expect(dia, `茎 ${s} 头 ${m} 花径应 ⊂ [0.040, 0.055]（志书 3-6 典型段工程主档——朵级真比例第十二例）`).toBeGreaterThanOrEqual(0.04 - 1e-9);
        expect(dia).toBeLessThanOrEqual(0.055 + 1e-9);
      }
      const card = head[s * 2]!;
      const cardB = head[s * 2 + 1]!;
      const expectW = cosmosHeadCardWidthOf(scape.headDiameters[0]!);
      const expectWB = cosmosHeadCardWidthOf(scape.headDiameters[1]!);
      if (Math.abs(card.width - expectW) > 1e-6) badSize++;
      if (Math.abs(cardB.width - expectWB) > 1e-6) badSize++;
      if (Math.abs(Math.hypot(card.dirX, card.dirY, card.dirZ) - expectW) > 1e-6) badSize++; // 方卡：宽长同比
      if (Math.abs(Math.hypot(cardB.dirX, cardB.dirY, cardB.dirZ) - expectWB) > 1e-6) badSize++;
      // 卡根边中点 Y ≈ 挂点 + 0.45×卡宽 − 长轴下移半幅（dir.y 分量）——游走容差
      const anchorY = [scape.height, scape.branchTipY];
      if (Math.abs(card.rootMidY - (anchorY[0]! + 0.45 * expectW)) > HEAD_ROOT_Y_TOL + expectW * 0.5) badRoot++;
      if (Math.abs(cardB.rootMidY - (anchorY[1]! + 0.45 * expectWB)) > HEAD_ROOT_Y_TOL + expectWB * 0.5) badRoot++;
      if (card.normalY < HEAD_NORMAL_Y_BAND[0] || card.normalY > HEAD_NORMAL_Y_BAND[1]) badNormal++;
      if (cardB.normalY < HEAD_NORMAL_Y_BAND[0] || cardB.normalY > HEAD_NORMAL_Y_BAND[1]) badNormal++;
    }
    expect(badSize, '花卡尺寸应逐卡 = 冻结接口公式（整头真比例 + 方卡宽长同比——3b 卡内三域重建单源）').toBe(0);
    expect(badRoot, `花卡心应 ≈ 挂点 + 0.45×卡宽（茎顶直挂/分枝端涌现双锚 + 卡心上抬——|Δ| ≤ ${HEAD_ROOT_Y_TOL} + 半幅容差）`).toBe(0);
    expect(badNormal, `花卡面法线仰角应 ⊂ 20-45°（「平展一轮」舌片平面语义——面朝天为主微外倾工程档）`).toBe(0);
  }, 30000);

  it(`**蕾-开 + 三调 population 双门**（色层路由非几何二态——几何侧零读零分支）：gate 宿主 = aLeafRand ∈ [0,1)（3b 消费面 gate < budFraction 0.25 ⇒ 蕾态绿苞球 / 开态 (gate−0.25)/0.75 三段 < 0.30 rayPurple / < 0.80 rayPink / ≥ 0.80 rayWhite）+ 人口账恒等 bud + purple + pink + white = headCards（账目面对账）+ 同 seed 人口确定性（两次构建逐位同人口）+ 蕾/开卡面位姿同构（门不进几何——全部花卡宽 = 公式涌现与门无关）`, () => {
    const r = buildTracked(SEED0);
    const { head } = scanBlocks(r);
    expect(r.stats.budCards + r.stats.tonePurple + r.stats.tonePink + r.stats.toneWhite, '人口账恒等：蕾 + 三调 = 花卡总数（accountHead 全量对账）').toBe(r.stats.headCards);
    let badRand = 0;
    let bud = 0;
    let purple = 0;
    let pink = 0;
    let white = 0;
    for (const b of head) {
      if (b.rand < 0 || b.rand >= 1) badRand++; // gate 宿主 ∈ [0,1)
      if (b.rand < COSMOS_HEAD_PARAMS.budFraction) bud++;
      else {
        const tone = (b.rand - COSMOS_HEAD_PARAMS.budFraction) / (1 - COSMOS_HEAD_PARAMS.budFraction);
        if (tone < COSMOS_HEAD_PARAMS.rayPurpleFraction) purple++;
        else if (tone < COSMOS_HEAD_PARAMS.rayPurpleFraction + COSMOS_HEAD_PARAMS.rayPinkFraction) pink++;
        else white++;
      }
    }
    expect(badRand, '花卡 aLeafRand 应 ∈ [0,1)（蕾-开 + 三调门 posHash 宿主——整头器官大卡位点阵语义）').toBe(0);
    expect(bud, '蕾态人口 = stats 同源对账（色层路由归 3b——本侧零分支零路由〔账目面对账位〕）').toBe(r.stats.budCards);
    expect(purple, '深紫红端人口 = stats 同源对账').toBe(r.stats.tonePurple);
    expect(pink, '玫红主档人口 = stats 同源对账').toBe(r.stats.tonePink);
    expect(white, '白端人口 = stats 同源对账').toBe(r.stats.toneWhite);
    // 同 seed 人口确定性 + 蕾/开卡同构（门零几何承载——宽随花径涌现与门无关）
    const r2 = buildTracked(SEED0);
    expect(r2.stats.budCards, '蕾态人口同 seed 确定性（posHash 门——同 seed 同人口集）').toBe(r.stats.budCards);
    expect(r2.stats.tonePurple).toBe(r.stats.tonePurple);
    expect(r2.stats.tonePink).toBe(r.stats.tonePink);
    expect(r2.stats.toneWhite).toBe(r.stats.toneWhite);
    const widths2 = (() => {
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
    expect(widths2, '花卡宽度集非空（同 seed 重建对账面）').toHaveLength(HEAD_CARDS);
    for (let s = 0; s < r2.stats.scapes.length; s++) {
      const dias = r2.stats.scapes[s]!.headDiameters;
      for (let m = 0; m < dias.length; m++) {
        expect(widths2[s * 2 + m]!, `茎 ${s} 头 ${m} 宽度重建一致（门不进几何——同 seed 逐位；Float32 属性精度容差）`).toBeCloseTo(cosmosHeadCardWidthOf(dias[m]!), 5);
      }
    }
  }, 30000);

  it('clusters 簇表（canopy 收割兼容面——BroadleafClusterStatsRecord 同构）：**双层 12 行**（茎生叶柱 4 行 level 0 叶幕层 + 头状花冠 8 行 level 1 高出花层——粉白 population 花层的 canopy 承载位）、attach = 基点、dir 水平单位向（dirY = 0）、radius > 0；**跨档跨卡恒等**（场生成不读 preset/档位——六组合 scapes/clusters/totalHeight 逐位全等）', () => {
    const base = buildTracked(SEED0);
    expect(base.stats.clusters, '簇表行数应 = 4 茎生叶柱 + 8 头状花冠 = 12（双层株型簇表）').toHaveLength(base.stats.scapes.length * 3);
    const level0 = base.stats.clusters.filter((c) => c.level === 0);
    const level1 = base.stats.clusters.filter((c) => c.level === 1);
    expect(level0, '叶幕层簇应 = 茎 4 行（level 0——多茎茎生体的全柱竖包络）').toHaveLength(4);
    expect(level1, '头状花冠簇应 = 8 行（level 1 高出花层——每头一行：粉白花层远读身份的 canopy 承载位）').toHaveLength(8);
    for (const c of base.stats.clusters) {
      expect(c.dirY, '簇方向应水平（dirY = 0）').toBe(0);
      expect(Math.abs(Math.hypot(c.dirX, c.dirZ) - 1), '簇方向应为单位向量').toBeLessThan(1e-9);
      expect(c.radius, '簇半径应 > 0').toBeGreaterThan(0.02);
    }
    for (const c of level1) {
      expect(c.cy, '花冠簇心应高出叶幕层（高出花层——cy > 0.5×整株典型高段）').toBeGreaterThan(0.4);
    }
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, COSMOS_SLOT0_PROFILE, preset, level);
        expect(r.stats.fans, `${level}/${preset} fan 场应跨档跨卡恒等`).toEqual(base.stats.fans);
        expect(r.stats.scapes, `${level}/${preset} 茎场应跨档跨卡恒等（候选生成不读 preset/档位——发射省略不省略生成）`).toEqual(base.stats.scapes);
        expect(r.stats.clusters, `${level}/${preset} 簇表应跨档跨卡恒等（canopy 收割面一致性）`).toEqual(base.stats.clusters);
        expect(r.stats.totalHeight, `${level}/${preset} 整株高应跨档跨卡恒等`).toBeCloseTo(base.stats.totalHeight, 12);
      }
    }
  }, 60000);
});

describe('uv 四域契约与顶点属性（冻结接口 2——fan 叶 [0.0,2.97] 空置零几何 ∥ 茎生叶 [3.0,5.95] ∥ 茎管 [6.0,6.97] ∥ 头状花卡 [7.0,9.95]，阈值 3.0/6.0/7.0 族先例同构；**全卡种 u = 横向空间坐标 {0,1}——头状花卡 = 整头器官大卡位点阵语义零 s_c 锚**）', () => {
  /** 6 顶点卡横向空间坐标期望布局（emitCardSpatial 顶点流 r0 r1 t1 | r0 t1 t0） */
  const U_LAYOUT = [0, 1, 1, 0, 1, 0] as const;
  it('default High 卡组按 v 分流：fan 叶域 [0.0, 2.97] 零几何（空置域——fanCount 0 域结构侧）+ 茎生叶块 v ⊂ [3.0, 5.95]（48 卡）+ 花卡块 v ⊂ [7.0, 9.95]（8 卡 + u = 横向空间坐标 {0,1}——**整头器官大卡零 s_c 锚**）；域间隙 (2.97,3.0)/(5.95,6.0)/(6.97,7.0) 零几何；卡内 v 根→尖单调；管组 v ⊂ [6.0, 6.97]', () => {
    const r = buildTracked(SEED0);
    const dom = COSMOS_CARD_V_DOMAINS;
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
          if (v < dom.caulineLeaf.vBase - 1e-6 || v > dom.caulineLeaf.vTip + 1e-6) bad++; // 茎生叶域
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++;
        } else if (isFan) {
          bad++; // fan 叶域空置——任何 fan 域块即红
        } else {
          bad++; // (2.97, 3.0) ∪ [6.0, 7.0) 域间隙 + 管域零卡几何
        }
        if (cardRand < 0 || cardRand >= 1) bad++; // 全卡种 rand ∈ [0,1)
      }
      if (isHead) headBlocks++;
      else if (isCauline) caulineBlocks++;
      else if (isFan) fanBlocks++;
    }
    expect(bad, '卡组四域/u 语义/aLeafRand 契约应全量成立（任何域间隙、空置域块或语义混用即红）').toBe(0);
    expect(fanBlocks, 'fan 叶域应零几何（fanCount 0 空置域——域位保留零材质消费位）').toBe(0);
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

  it('foliage High 卡组全茎生叶域（零花卡块——花序层关闭的结构性保证；管组非空 160——例外行语义）', () => {
    const r = buildTracked(SEED0, COSMOS_SLOT0_PROFILE, 'foliage');
    const uv = r.geometry.getAttribute('uv');
    const card = r.geometry.groups[1]!;
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        if (v < 3.0 - 1e-6 || v > 5.95 + 1e-6) bad++;
      }
    }
    expect(bad, 'foliage 卡组应全 ⊂ 茎生叶域 [3.0, 5.95]（花序层关闭——花卡恒 0）').toBe(0);
    expect(r.geometry.groups[0]!.count / 3, 'foliage 管组应非空 160（例外行第二例——主茎管保留，vs 标准型 count 0）').toBe(MAIN_TUBE_TRIS);
  }, 30000);

  it('aBend 卡内根→尖非降（emitCardSpatial 家族公式；头状花卡 hw ≈ 1 归茎顶/分枝端随动——冻结接口的 3b 风动路由消费位〔高茎大花头摆动档的卡侧锚〕）；管组 aLeafRand/aBend 恒 0；aSeed 零提供 + 属性集恰五（merge 一致性）', () => {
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

  it('卡三角形绕向与法线一致：全卡种（茎生叶/头状花卡）两三角 winding·normal = +1（014.10 修复轮右手基惯例回归锁——radialLeafCardOf/headCardOf normal = side × 弦向 同律；舌轮相位卡框旋转纯重参数化绕向保持）', () => {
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
    expect(blocks, '卡块总数应 = 卡面 56').toBe(CARD_TOTAL);
    expect(bad, '全卡种两三角 winding·normal 应恒 +1（绕向反转回归锁）').toBe(0);
  }, 30000);
});

describe('贴地契约（原点 = 底部中心）', () => {
  it('minY 三档 × 双卡六组合全 0（minY 精确贴地平移语义不随档与卡源变化）', () => {
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, COSMOS_SLOT0_PROFILE, preset, level);
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 60000);
});
