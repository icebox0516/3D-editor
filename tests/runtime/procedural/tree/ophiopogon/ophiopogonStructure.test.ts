/**
 * tests/runtime/procedural/tree/ophiopogon/ophiopogonStructure.test.ts ——
 * 麦冬草本株型结构真实性测试（T015.3 Step 3a——分件组织对称 iris/
 * hemerocallis Structure 先例；**族级断言走 herbFamilyHarness（T015.1h）**
 * 〔D49 #4：族级 Harness 存在时禁逐成员复制族级断言——确定性 / rng 六组合
 * 恒等 / 双卡互异与 parity 由 harness 承载（期望值唯一源 =
 * herb-engineering-baseline.json ophiopogon 行——本 Step 实测回填），本件
 * 保留麦冬资产语义面〕）。本地快照 = Step 3a 探针实测 2026-10-24；规范种子
 * morphSeedOf。
 *
 * 断言面（**地被/草本族第三成员——轻轨首例消费者（D46）：低出型葶〔葶藏
 * 叶下 0.30-0.80×h——族内谱位第三位〕+ 裸葶 caulineLeafCount 0 谱位第二例
 * + 纯总状 branchCount 0 零值谱位第三例 + 微弯 fanArch 0.10-0.25 族内弯垂
 * 谱最小端 + herb 族果卡线首例（观果资产花不建模——nandina 同判跨族第二
 * 例）**）：
 * - 确定性：同 seed 同 profile 同 preset 两次构建全属性逐位相等、stats 全等
 *   （双卡各锁）；profile 缺省 = slot-0 显式逐位一致；
 * - **双卡 × 三档 rng 消费六组合恒等 581**（ophiopogonShapeProfile 模块头
 *   设计①②③④的测试锁——骨架全程不读 preset + 档位只改发射 + 葶分配
 *   rank 错位零 rng + 果位 posHash 零 rng 派生〔本资产新增消费位——果序
 *   无人口门零分支，萱草开/蕾门类的整类 absence〕；派生算术复算见测试内
 *   公式）；
 * - **冻结接口**：OPHIOPOGON_FRUIT_CARD_W_MID = 0.009（果径主锚 0.0075 +
 *   billboard 余量 0.0015——3b 横向归一分母单源）+ OPHIOPOGON_CARD_V_
 *   DOMAINS 四域常量（阈值 3.0 / 6.0 / 7.0 族先例同构——管域 [6.0, 6.97]
 *   锚 shared barkEmit 皮域同址 D49 #4；**与 3b 侧本地冻结约定值逐位一致**
 *   ——合并对账位①）；
 * - **参数面自检（config 模块头摘要 vs 数据行一致——笔误拦截）**：fan 叶
 *   80 = fanCount 8 × fanLeafCount 10；葶系统 = 葶 5 × [葶管 1 + 苞片 4 +
 *   果 4×2 = 8]；卡面 140 + 管 5 的账目展开；heightDomain 8 槽 ⊆ 园艺带
 *   [0.15, 0.30]；结构计数类跨槽恒等；preset 维零 profile 字段（schema
 *   封闭）；
 * - **拓扑账目（几何实测 vs 模块头摘要）**：slot-0 High default 实测 fan
 *   80 / 茎生叶 0（**裸葶**）/ 苞片 20 / 果 40（**全果位恒挂——无人口
 *   门**）/ 管面 120（5 管 × radial 4 × segs 3 × 2——族内最简管拓扑）；
 *   卡面 140；恰 2 组（管 0 / 卡 1——D15）；组账守恒；双卡差分账目：
 *   default.卡面 140 = foliage.卡面 80 + 葶系统卡面 60（苞片 20 + 果 40
 *   ——结构性差分；foliage 管组空 count 0 组仍在；双卡 position 互异；
 *   双卡 fan 叶卡 XZ 逐位相等——fan 场不读 preset）；
 * - **本资产新增语义（iris/hem 无位）**：①裸葶 + 纯总状（caulineLeafCards
 *   恒 0 + branches 恒 0——两零值谱位的账目面）②**低出型**（每葶葶高 <
 *   丛高——葶顶至多及叶半腰-近叶尖；葶高/丛高 ⊂ [0.2, 0.7] 跨槽恒真——
 *   vs 萱草高出型 > 1.6 的反对位）③**果序统计卡层**（果位自苞片位零 rng
 *   派生 8/葶结构计数 + 俯垂 60° 果面 + 果层顶 ≤ 丛高〔藏叶下不高于叶面〕
 *   + 果卡域 v ≥ 7.0 零花卡域混用）④微弯近直立（fan 叶丛顶 / totalHeight
 *   ⊂ [1.10, 1.23]——叶顶 ≈ 包络高的近直立读向，vs 萱草强下弯折减
 *   [0.35, 0.55] 不重叠）；
 * - fan/葶发射确定性：8 fan 方位全圆覆盖 + originR ≤ fanBaseRadius×
 *   totalHeight + 展开角 ⊂ 域；5 葶 rank 错位选取 fanIndex = [0,2,4,6,1]
 *   （(s×(⌊8/5⌋+1))%8——零 rng 确定性规则）+ 葶高 ⊂ [0.30, 0.80]×
 *   totalHeight（低出域）+ 每葶侧枝 0 / 果 8（着果公式结构计数）；
 * - clusters 簇表（canopy 收割兼容面）8 行 + attach=origin + dir 水平单位向
 *   + **跨档跨卡恒等**（fan 场不读 preset/档位）；
 * - uv 四域契约（冻结接口 2）：fan 叶域 [0.0, 2.97] ∥ 葶系统卡域 [3.0,
 *   5.95]（**苞片单卡种**——裸葶无茎生叶卡位）∥ 管域 [6.0, 6.97] ∥ 果卡
 *   域 [7.0, 9.95]（**u = 卡内横向 0-1 空间坐标——零 s_c 锚**：观果统计卡
 *   无朵级重建链，014.10R 锚定语义整类 absence；与 3b ophFruitAlpha 卡内
 *   盘 SDF 消费对齐——合并对账记档）；域间隙零几何；卡内 v 根→尖单调；
 *   管组 aLeafRand/aBend 恒 0；绕向 winding·normal = +1；
 * - 贴地：minY 三档 × 双卡六组合全 0。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildOphiopogonGeometry } from '../../../../../src/runtime/procedural/tree/ophiopogon/ophiopogonGeometry';
import type { OphiopogonGeometryResult } from '../../../../../src/runtime/procedural/tree/ophiopogon/ophiopogonGeometry';
import {
  OPHIOPOGON_CARD_V_DOMAINS,
  OPHIOPOGON_FRUIT_CARD_W_MID,
} from '../../../../../src/runtime/procedural/tree/ophiopogon/ophiopogonGeometry';
import {
  OPHIOPOGON_FRUIT_PARAMS,
  OPHIOPOGON_SHAPE_PROFILES,
  OPHIOPOGON_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/ophiopogon/ophiopogonShapeProfile';
import type { OphiopogonCardPresetId } from '../../../../../src/runtime/procedural/tree/ophiopogon/ophiopogonShapeProfile';
import type { HerbShapeProfile } from '../../../../../src/runtime/procedural/tree/herb/herbShapeProfile';
import {
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertPresetsAgainstBaseline,
  assertRngLedgerAgainstBaseline,
} from '../../../../support/procedural-tree/herbFamilyHarness';

const ASSET_ID = 'asset_herb_ophiopogon';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** slot-0 rng 消费恒等数值（Step 3a 探针实测 2026-10-24——六组合真流闭包逐调用
 *  计数；任何条件跳过消费都违约；结构计数类跨槽恒等 ⇒ 8 槽 48 组合同值〔Slots
 *  分件横扫〕；**果位零 rng 派生 + 果序无人口门**〔posHash 位序 + 门类整类
 *  absence——萱草开/蕾门零 rng 的更强零〕） */
const RNG_CALLS_LOCK = 581;
/** 拓扑账目快照（模块头算术摘要——结构性上限 = 实测值：全结构位无存活过滤） */
const FAN_LEAF_CARDS = 80; // fanCount 8 × fanLeafCount 10
const CAULINE_CARDS = 0; // 裸葶（caulineLeafCount 0——FRPS/FOC 零茎生叶句）
const BRACT_CARDS = 20; // 葶 5 × 苞片 4（果序段位序）
const FRUIT_CARDS = 40; // 葶 5 × (苞片 4 × 每苞 2 果)
const SCAPE_CARD_TOTAL = 140; // fan 80 + 苞片 20 + 果 40
const TUBE_COUNT = 5; // 葶 5（branchCount 0 无侧枝管——纯总状）
const TUBE_TRIS_HIGH = 120; // 5 × radial 4 × segs 3 × 2（族内最简管拓扑）
const TOTAL_HIGH_DEFAULT = 400; // 140 × 2 + 120
/** rank 错位选取的确定性 fan 绑定序（(s × 3) % 8 = [0,3,6,1,4]——零 rng；
 *  stride 3 = 与 fanCount 8 互素的错位步进〔族算式 stride 2 在 8 fan 域回卷
 *  碰撞 5×2≡0 ⇒ 葶 0/4 同基点——麦冬差分记档见几何模块头〕） */
const RANK_FAN_INDICES = [0, 3, 6, 1, 4];
/** 微弯近直立丛顶带（fan 叶域最高顶点 / totalHeight——探针实测 [1.122, 1.221]；
 *  叶长 0.90-1.30×h × 近直立微弯折减 4-9% ⇒ 叶顶 ≈ 包络高——vs 萱草强下弯
 *  折减 [0.35, 0.55] 谱位不重叠） */
const CLUMP_TOP_RATIO_BAND: [number, number] = [1.1, 1.23];
/** 低出型葶:丛高比带（探针实测 [0.251, 0.683]——葶顶至多及叶半腰-近叶尖；
 *  vs 萱草高出型 > 1.6 的反对位） */
const SCAPE_UNDER_CLUMP_BAND: [number, number] = [0.2, 0.7];

const built: OphiopogonGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile: HerbShapeProfile = OPHIOPOGON_SLOT0_PROFILE,
  preset: OphiopogonCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): OphiopogonGeometryResult {
  const result = buildOphiopogonGeometry(mulberry32(seed), profile, level, preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 确定性五属性表提取（冻结接口属性集） */
function attrArraysOf(result: OphiopogonGeometryResult): Record<string, ArrayLike<number>> {
  const g = result.geometry;
  return {
    position: g.getAttribute('position').array as ArrayLike<number>,
    normal: g.getAttribute('normal').array as ArrayLike<number>,
    uv: g.getAttribute('uv').array as ArrayLike<number>,
    aLeafRand: g.getAttribute('aLeafRand').array as ArrayLike<number>,
    aBend: g.getAttribute('aBend').array as ArrayLike<number>,
  };
}

describe('确定性与双卡 rng 恒等（ophiopogonShapeProfile 模块头设计①②③④——测试锁；葶系统全链路由关闭型双卡 + 果位零 rng + 果序无人口门）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等（default ∥ foliage 双卡各锁——assertBuildDeterminism 承载）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const a = buildTracked(SEED0, OPHIOPOGON_SLOT0_PROFILE, preset);
      const b = buildTracked(SEED0, OPHIOPOGON_SLOT0_PROFILE, preset);
      assertBuildDeterminism('ophiopogon', { attrArrays: attrArraysOf(a), stats: a.stats }, { attrArrays: attrArraysOf(b), stats: b.stats });
    }
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildOphiopogonGeometry(mulberry32(SEED0));
    built.push(a);
    const b = buildTracked(SEED0, OPHIOPOGON_SLOT0_PROFILE);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 × 三档 rng 消费六组合恒等（本地快照 ${RNG_CALLS_LOCK}——真流包裹闭包逐调用计数；骨架/fan/叶位/葶/苞片/果位候选生成全程不读 preset + 档位只改发射；葶分配 rank 错位选取零 rng + 果位 posHash 零 rng 派生 + 果序无人口门〔门类整类 absence〕）——恒等与数值锁走 assertRngLedgerAgainstBaseline（herbFamilyHarness，期望值 = 基线 rngLedger）`, () => {
    const rngCalls: Record<string, number> = {};
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        buildOphiopogonGeometry(
          () => {
            calls++;
            return stream();
          },
          OPHIOPOGON_SLOT0_PROFILE,
          level,
          preset,
        ).geometry.dispose();
        rngCalls[`${level}/${preset}`] = calls;
      }
    }
    assertRngLedgerAgainstBaseline('ophiopogon', rngCalls);
  }, 60000);

  it(`rng 账目派生算术复算（模块头确定性纪律条的结构展开——任何一环计数改动即红）：2 全株〔株高 1 + 基相 1〕+ fanCount×3〔方位/基盘/展开角〕+ fanCount×fanLeafCount×5〔叶角/宽/长/滚转/变奏〕+ scapeCount×〔1 葶高 + 2×segs 葶游走 + branchCount×(3 侧枝 + 2×segs 游走 + 6 苞) + caulineLeafCount×6 + bractCount×6 苞片〕= ${RNG_CALLS_LOCK}（**裸葶 caulineLeafCount 0 + 纯总状 branchCount 0 ⇒ 侧枝/茎生叶位零消费**；果位/俯垂角/逐果变奏 posHash 零 rng——派生式不含它们的根据）`, () => {
    const p = OPHIOPOGON_SLOT0_PROFILE;
    const derived =
      2 +
      p.fanCount * 3 +
      p.fanCount * p.fanLeafCount * 5 +
      p.scape.scapeCount *
        (1 +
          2 * p.scape.segs +
          p.scape.branchCount * (3 + 2 * p.scape.segs + 6) +
          p.scape.caulineLeafCount * 6 +
          OPHIOPOGON_FRUIT_PARAMS.bractCount * 6);
    expect(derived, 'rng 派生算术应 = 探针快照（果位/俯垂/变奏/壳卡身份全零 rng——派生式不含它们的根据）').toBe(RNG_CALLS_LOCK);
  }, 30000);

  it(`冻结接口：OPHIOPOGON_FRUIT_CARD_W_MID = 0.009（果径主锚 0.0075 + billboard 余量 0.0015——iris 0.10+0.02 / hem 0.105+0.02 同构算术的 20% 档；3b 横向归一分母单源，禁双写）+ OPHIOPOGON_CARD_V_DOMAINS 四域常量（阈值 3.0 / 6.0 / 7.0 族先例同构——管域 [6.0, 6.97] 锚 shared barkEmit 皮域原生同址〔D49 #4 禁改写〕；**与 3b ophiopogonMaterials 侧本地冻结约定值逐位一致——合并对账位①**）`, () => {
    expect(OPHIOPOGON_FRUIT_CARD_W_MID, '冻结接口 1——派遣简报冻结名与值').toBeCloseTo(0.009, 10);
    expect(OPHIOPOGON_FRUIT_CARD_W_MID, '果径主锚 0.0075 + 余量 0.0015 的算术基（「种子球形，直径 7-8 毫米」FRPS/FOC 双源中位——Spec §2）').toBeCloseTo(0.0075 + 0.0015, 10);
    expect(OPHIOPOGON_CARD_V_DOMAINS, '冻结接口 2——四域卡组 v 域分配常量').toEqual({
      fanLeaf: { vBase: 0.0, vTip: 2.97 },
      scapeCard: { vBase: 3.0, vTip: 5.95 },
      tube: { vBase: 6.0, vTip: 6.97 },
      fruit: { vBase: 7.0, vTip: 9.95 },
    });
  }, 30000);

  it('presets 声明（D44 非空 + default 居首——与基线声明对账；assertPresetsAgainstBaseline 承载）', () => {
    assertPresetsAgainstBaseline('ophiopogon', ['default', 'foliage']);
  }, 30000);
});

describe('参数面自检（config 模块头摘要 vs 数据行一致——笔误拦截〔012.1 childPlan 笔误实证同型〕）', () => {
  it('拓扑账目展开：fan 叶 80 = fanCount 8 × fanLeafCount 10；葶系统 = 葶 5 × [葶管 1 + 侧枝 0 + 苞片 4 + 果 4×2 = 8]；卡面 140 + 管 5；果 8/葶 = 苞片 4 × 每苞 2（苞腋成对着生公式——「花单生或成对着生于苞片腋内」几朵至十几朵几朵带〔5-8 工程带上端贴 P4 一葶 8-10〕）', () => {
    const p = OPHIOPOGON_SLOT0_PROFILE;
    const f = OPHIOPOGON_FRUIT_PARAMS;
    expect(p.fanCount * p.fanLeafCount, 'fan 叶卡 = fanCount × fanLeafCount（fan 即结构——无密度采样）').toBe(FAN_LEAF_CARDS);
    expect(p.scape.scapeCount, '葶数 = 5（4-7 短葶数带中位〔Unknown 工程定档〕）').toBe(5);
    const fruitsPerScape = f.bractCount * f.fruitsPerBract;
    expect(fruitsPerScape, '每葶果数 = 8（苞片 4 × 成对 2——总状苞腋位序着果公式）').toBe(8);
    expect(
      FAN_LEAF_CARDS + p.scape.scapeCount * (p.scape.caulineLeafCount + f.bractCount + fruitsPerScape),
      '全丛簇卡面 = fan 叶 80 + 苞片 20 + 果 40 = 140（模块头摘要——裸葶零茎生叶卡 + 纯总状零侧枝卡）',
    ).toBe(SCAPE_CARD_TOTAL);
    expect(p.scape.scapeCount * (1 + p.scape.branchCount), '管账 = 葶 5 × (葶管 1 + 侧枝管 0) = 5（模块头摘要）').toBe(TUBE_COUNT);
    expect(p.scape.radial * p.scape.segs * 2, '单管面 = radial 4 × segs 3 × 2 = 24（族内最简管拓扑）').toBe(24);
    expect(f.fruitDiameter, '果径主锚 = 0.0075（7-8mm 双源中位）').toBeCloseTo(0.0075, 10);
    expect(f.fruitNodAngle, '果位下垂角 = 60°（下弯强端——俯垂三源直证的果位推演）').toBe(60);
    expect(f.fruitSegmentTMin + f.fruitSegmentTSpan, '果序段 t 域上界 = 1.0（葶顶段〔0.75, 1.0〕）').toBeCloseTo(1.0, 10);
  }, 30000);

  it('heightDomain 8 槽 ⊆ 园艺带 [0.15, 0.30]（NC State Dimensions 0.5-1 ft Verified 单源——族内最小端成员；Clemson 20-40cm 上界 40cm 端域外记档）；slot-0 域中值 = 锚 ≈0.23', () => {
    for (const p of OPHIOPOGON_SHAPE_PROFILES) {
      expect(p.heightDomain[0]!, '域下界应 ≥ 园艺带下界 0.15').toBeGreaterThanOrEqual(0.15);
      expect(p.heightDomain[0]! + p.heightDomain[1]!, '域上界应 ≤ 园艺带上界 0.30（+1e-9 浮点容差）').toBeLessThanOrEqual(0.3 + 1e-9);
    }
    const p0 = OPHIOPOGON_SLOT0_PROFILE;
    expect(p0.heightDomain[0]! + p0.heightDomain[1]! / 2, 'slot-0 域中值 = 锚 ≈0.225m（林下地被中龄密丛盛果个体——3b 树高锚同源直读位）').toBeCloseTo(0.225, 2);
  }, 30000);

  it('结构计数类跨槽恒等（fanCount/fanLeafCount/scape 计数组逐位同 slot-0——伪差异禁止）+ 叶身份类（leafAspect 域 100-120 族内最细端）跨槽恒等 + preset 维零 profile 字段（schema 封闭——双卡 rng 恒等的结构性保证）；葶高比率域 = 低出型连续差异轴（slot-3 叶盛下压 < slot-0 < slot-4 葶盛抬升——恒不破「葶藏叶下」）；fanArch 微弯带 0.10-0.25 跨槽 ⊂（vs iris 0.38 ∥ hem 0.72-0.90 不重叠——族内弯垂谱最小端）', () => {
    const p0 = OPHIOPOGON_SLOT0_PROFILE;
    for (const p of OPHIOPOGON_SHAPE_PROFILES) {
      expect(p.fanCount, 'fanCount 槽间恒等').toBe(p0.fanCount);
      expect(p.fanLeafCount, 'fanLeafCount 槽间恒等').toBe(p0.fanLeafCount);
      expect(p.scape.scapeCount, 'scapeCount 槽间恒等').toBe(p0.scape.scapeCount);
      expect(p.scape.branchCount, 'branchCount 槽间恒等 = 0（纯总状谱位）').toBe(0);
      expect(p.scape.caulineLeafCount, 'caulineLeafCount 槽间恒等 = 0（裸葶谱位）').toBe(0);
      expect(p.scape.branchT, 'branchT 空组槽间恒等（D15 空组同构）').toEqual([]);
      expect(p.scape.caulineLeafT, 'caulineLeafT 空组槽间恒等（D15 空组同构）').toEqual([]);
      expect(p.scape.radial, 'radial 槽间恒等（面数档）').toBe(p0.scape.radial);
      expect(p.scape.segs, 'segs 槽间恒等（面数档）').toBe(p0.scape.segs);
      expect(p.leafAspectMin, '叶长宽比域（叶身份类）槽间恒等——细线形禾叶主形带 100-120（族内最细端）').toBe(p0.leafAspectMin);
      expect(p.leafAspectSpan).toBe(p0.leafAspectSpan);
      expect(p.fanArch, 'fanArch ⊂ 微弯带 [0.09, 0.26]（族内弯垂谱最小端——vs iris 0.38 / hem 0.72-0.90 参数域不重叠的族内差分轴）').toBeGreaterThanOrEqual(0.09);
      expect(p.fanArch).toBeLessThanOrEqual(0.26);
      expect((p as { preset?: unknown }).preset, '槽 profile 不含 preset 寻址路径（preset 维零契约字段——HerbShapeProfile schema 封闭）').toBeUndefined();
    }
    // 低出型连续差异轴真实消费（域中值比较——下压/抬升读向）：slot-3 叶盛端
    // 域中值 0.435 < slot-0 锚 0.55 < slot-4 葶盛端 0.675（全 ⊂ 低出域不破谱位）
    expect(
      OPHIOPOGON_SHAPE_PROFILES[3]!.scape.scapeHeightMin + OPHIOPOGON_SHAPE_PROFILES[3]!.scape.scapeHeightSpan / 2,
      'slot-3 叶盛端葶高域中值下压（果层深藏读向——域 [0.32, 0.55] 上压）',
    ).toBeLessThan(p0.scape.scapeHeightMin + p0.scape.scapeHeightSpan / 2);
    expect(
      OPHIOPOGON_SHAPE_PROFILES[4]!.scape.scapeHeightMin + OPHIOPOGON_SHAPE_PROFILES[4]!.scape.scapeHeightSpan / 2,
      'slot-4 葶盛端葶高域中值抬升（果显相——域 [0.55, 0.80] 果点层近叶面隐现）',
    ).toBeGreaterThan(p0.scape.scapeHeightMin + p0.scape.scapeHeightSpan / 2);
    // 全槽葶高上界 ≤ 0.80——低出型「葶藏叶下」谱位约束（vs 萱草 ≥ 0.85 高出型反对位）
    for (const p of OPHIOPOGON_SHAPE_PROFILES) {
      expect(p.scape.scapeHeightMin + p.scape.scapeHeightSpan, '低出型谱位：葶高域上界 ≤ 0.80×h（葶藏叶下——葶顶至多及叶半腰-近叶尖）').toBeLessThanOrEqual(0.8);
    }
  }, 30000);
});

describe('拓扑账目（几何实测 vs 模块头摘要——结构性上限 = 实测值：全结构位无存活过滤）', () => {
  it(`slot-0 High default 实测：fan ${FAN_LEAF_CARDS} / 茎生叶 ${CAULINE_CARDS}（裸葶）/ 苞片 ${BRACT_CARDS} / 果 ${FRUIT_CARDS}（全果位恒挂——无人口门）/ 管面 ${TUBE_TRIS_HIGH}（5 管 × 24）；卡面 ${SCAPE_CARD_TOTAL}；总面 ${TOTAL_HIGH_DEFAULT}；恰 2 组（管 0 / 卡 1——D15 免组膨胀）+ 组账守恒`, () => {
    const p = OPHIOPOGON_SLOT0_PROFILE;
    const r = buildTracked(SEED0);
    expect(r.stats.fanLeafCards, 'fan 叶卡实测应 = fanCount × fanLeafCount').toBe(FAN_LEAF_CARDS);
    expect(r.stats.caulineLeafCards, '茎生叶卡实测应 = 0（裸葶——caulineLeafCount 0 谱位的账目面）').toBe(CAULINE_CARDS);
    expect(r.stats.bractCards, '苞片卡实测应 = 葶 5 × 4（果序段位序）').toBe(BRACT_CARDS);
    expect(r.stats.fruitCards, '果卡实测应 = 葶 5 × 8（1 卡 = 1 果位——全果位恒挂〔盛果单帧态，无人口门〕）').toBe(FRUIT_CARDS);
    expect(
      r.stats.fanLeafCards + r.stats.caulineLeafCards + r.stats.bractCards + r.stats.fruitCards,
      '全丛簇卡面应 = 140（模块头摘要）',
    ).toBe(SCAPE_CARD_TOTAL);
    expect(r.stats.tubeTriangles, '管面实测应 = 5 × radial×segs×2（族内最简管拓扑）').toBe(TUBE_TRIS_HIGH);
    expect(r.geometry.groups, '恰 2 组（管 0 / 卡 1——materialIndex 契约序）').toHaveLength(2);
    expect(r.geometry.groups[0]!.materialIndex).toBe(0);
    expect(r.geometry.groups[1]!.materialIndex).toBe(1);
    expect(r.geometry.groups[0]!.count / 3, '组 0 三角 = 纯管拓扑').toBe(TUBE_TRIS_HIGH);
    expect(r.geometry.groups[1]!.count / 3, '组 1 三角 = 卡面 140 × 2').toBe(SCAPE_CARD_TOTAL * 2);
    expect(r.stats.tubeTriangles + SCAPE_CARD_TOTAL * 2, 'High 总面 = 400（模块头拓扑预算 ⊂ 草本带 High ≤ 2000）').toBe(TOTAL_HIGH_DEFAULT);
    expect(p.scape.radial * p.scape.segs * 2 * TUBE_COUNT, '管面拓扑展开复算应 = 实测（笔误拦截）').toBe(TUBE_TRIS_HIGH);
  }, 30000);

  it(`双卡差分账目（葶系统全链路由关闭型第三例）：default.卡面 140 = foliage.卡面 80 + 葶系统卡面 60（苞片 20 + 果 40——结构性差分账目）；foliage 管组空（count 0 组仍在——D15）+ tubeTriangles 0 + fruitCards 0；双卡 geometry 互异（**总面互异型**——default 400 vs foliage 160）；双卡 fan 叶卡 XZ 逐位相等（fan 场不读 preset——常绿叶丛持存结构）`, () => {
    const d = buildTracked(SEED0, OPHIOPOGON_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, OPHIOPOGON_SLOT0_PROFILE, 'foliage');
    const dCards = d.stats.fanLeafCards + d.stats.caulineLeafCards + d.stats.bractCards + d.stats.fruitCards;
    const fCards = f.stats.fanLeafCards + f.stats.caulineLeafCards + f.stats.bractCards + f.stats.fruitCards;
    expect(fCards, 'foliage 卡面应 = fan 叶 80（葶系统全链关闭）').toBe(FAN_LEAF_CARDS);
    expect(fCards, '对账不变量：foliage.卡面 80 = default.卡面 140 − 葶系统卡面 60').toBe(dCards - (CAULINE_CARDS + BRACT_CARDS + FRUIT_CARDS));
    expect(f.stats.tubeTriangles, 'foliage 管组应空（葶系统全链路由关闭——候选足额生成消费 rng 后不发射）').toBe(0);
    expect(f.stats.fruitCards, 'foliage 恒零果卡（结构性保证）').toBe(0);
    expect(f.geometry.groups[0]!.count, 'foliage 组 0 应 count 0（空管组仍在——D15 免组膨胀）').toBe(0);
    expect(f.geometry.groups, 'foliage 应仍恰 2 组（空组保留）').toHaveLength(2);
    expect(d.geometry.getAttribute('position').array, '双卡 geometry 应互异（卡内容分源——presetSplitsGeometry 行为面）').not.toEqual(
      f.geometry.getAttribute('position').array,
    );
    expect(d.stats.tubeTriangles + dCards * 2, 'default 总面 = 400').toBe(TOTAL_HIGH_DEFAULT);
    expect(f.stats.tubeTriangles + fCards * 2, 'foliage 总面 = 160（双卡总面互异型——葶系统关闭的结构性差分）').toBe(FAN_LEAF_CARDS * 2);
    // 族级双卡断言（herbFamilyHarness——position 互异 + parity 互异型 + scapeClosesAtAlt
    // 管面/果卡恒 0；期望值 = 基线 dualCard 行）
    const dPos = d.geometry.getAttribute('position').array as ArrayLike<number>;
    const fPos = f.geometry.getAttribute('position').array as ArrayLike<number>;
    const positionsDiffer = dPos.length !== fPos.length || Array.from(dPos).some((v, i) => v !== fPos[i]);
    assertDualCardAgainstBaseline('ophiopogon', {
      totalDefault: d.stats.tubeTriangles + dCards * 2,
      totalAlt: f.stats.tubeTriangles + fCards * 2,
      positionsDiffer,
      tubeAlt: f.stats.tubeTriangles,
      flowerCardsAlt: f.stats.fruitCards,
    });
    // fan 叶卡 XZ 逐位相等：双卡 fan 场同 rng 流同决策（消费后映射不动 fan 叶）
    const cardXZ = (result: OphiopogonGeometryResult, domainMax: number): string[] => {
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
    expect(cardXZ(d, 3.0), 'default fan 叶域块计数应 = 80').toHaveLength(FAN_LEAF_CARDS);
    expect(cardXZ(f, 3.0), 'foliage fan 叶域块计数应 = 80').toHaveLength(FAN_LEAF_CARDS);
    expect(cardXZ(d, 3.0), '双卡 fan 叶卡 XZ 应逐位相等（fan 场不读 preset——同 rng 流同决策）').toEqual(cardXZ(f, 3.0));
  }, 30000);
});

describe('麦冬新增语义（iris/hem 无位——裸葶+纯总状 / 低出型 / 果序统计卡层 / 微弯近直立）', () => {
  it(`低出型谱位（族内第三位）：每葶葶高/丛高 ⊂ [${SCAPE_UNDER_CLUMP_BAND[0]}, ${SCAPE_UNDER_CLUMP_BAND[1]}]（葶顶至多及叶半腰-近叶尖——葶藏叶下；探针 [0.251, 0.683]；vs 萱草高出型 > 1.6 的反对位）+ 微弯近直立：fan 叶丛顶/totalHeight ⊂ [${CLUMP_TOP_RATIO_BAND[0]}, ${CLUMP_TOP_RATIO_BAND[1]}]（叶长 0.90-1.30×h 近直立微弯折减 4-9% ⇒ 叶顶 ≈ 包络高——探针 [1.122, 1.221]；vs 萱草强下弯折减 [0.35, 0.55] 谱位不重叠）`, () => {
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
    expect(clumpRatio, `fan 叶丛顶比 ${clumpRatio.toFixed(3)} 应 ⊂ [${CLUMP_TOP_RATIO_BAND[0]}, ${CLUMP_TOP_RATIO_BAND[1]}]（微弯近直立——叶顶 ≈ 包络高）`).toBeGreaterThanOrEqual(CLUMP_TOP_RATIO_BAND[0]);
    expect(clumpRatio).toBeLessThanOrEqual(CLUMP_TOP_RATIO_BAND[1]);
    for (const scape of r.stats.scapes) {
      const ratio = scape.height / leafMaxY;
      expect(ratio, `葶 ${scape.fanIndex} 高 ${scape.height.toFixed(3)} / 丛高 ${leafMaxY.toFixed(3)} = ${ratio.toFixed(3)} 应 ⊂ [${SCAPE_UNDER_CLUMP_BAND[0]}, ${SCAPE_UNDER_CLUMP_BAND[1]}]（低出型——葶藏叶下，葶顶至多及叶半腰-近叶尖）`).toBeGreaterThanOrEqual(SCAPE_UNDER_CLUMP_BAND[0]);
      expect(ratio, '低出型：葶高应严格 < 丛高（葶顶不高出叶丛——整株包络顶恒为叶丛顶）').toBeLessThan(1);
      expect(ratio).toBeLessThanOrEqual(SCAPE_UNDER_CLUMP_BAND[1]);
    }
  }, 30000);

  it('果序统计卡层（herb 族果卡线首例）：果卡域 v ≥ 7.0 块数恰 40（零花卡域混用）+ 全果位 y ≤ 叶丛顶（果层藏叶下不高于叶面——结构性）+ 果面俯垂（果卡法线垂向分量 < 0：俯垂 60° 果面轴下倾——「花梗常下弯」俯垂三源直证的果位推演）+ 逐果变奏 posHash ∈ [0,1)（零 s_c 锚——aLeafRand 卡内统计宿主）', () => {
    const r = buildTracked(SEED0);
    const pos = r.geometry.getAttribute('position');
    const nrm = r.geometry.getAttribute('normal');
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const card = r.geometry.groups[1]!;
    // 叶丛顶（fan 叶域）
    let leafMaxY = -Infinity;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! >= 3.0) continue;
      for (let k = 0; k < 6; k++) leafMaxY = Math.max(leafMaxY, pos.array[(base + k) * 3 + 1]!);
    }
    let fruitBlocks = 0;
    let aboveLeaf = 0;
    let nonNodding = 0;
    let badRand = 0;
    let badU = 0;
    const uLayout = [0, 1, 1, 0, 1, 0] as const;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! < 7.0) continue;
      fruitBlocks++;
      // 果卡最高顶点 ≤ 叶丛顶（果层藏叶下——低出葶 + 下垂果位的结构性涌现）
      for (let k = 0; k < 6; k++) {
        if (pos.array[(base + k) * 3 + 1]! > leafMaxY + 1e-9) aboveLeaf++;
        if (nrm.array[(base + k) * 3 + 1]! >= -0.5) nonNodding++; // 俯垂 60° ⇒ normal.y = −sin60° ≈ −0.866
        if (Math.abs(uv.array[(base + k) * 2]! - uLayout[k]) > 1e-9) badU++; // u = 卡内横向 0-1 空间坐标（零 s_c 锚）
      }
      const cardRand = rand.array[base]!;
      if (cardRand < 0 || cardRand >= 1) badRand++; // posHash ∈ [0,1)
      for (let k = 0; k < 6; k++) if (rand.array[base + k]! !== cardRand) badRand++;
    }
    expect(fruitBlocks, '果卡块计数应恰 40（1 卡 = 1 果位——全果位恒挂）').toBe(FRUIT_CARDS);
    expect(aboveLeaf, '果层应不高于叶面（藏叶下——NC State hidden in foliage + P4 深藏叶丛）').toBe(0);
    expect(nonNodding, '果卡法线垂向分量应 ≤ −0.5（俯垂 60° 下垂果面——usually nodding 三源）').toBe(0);
    expect(badRand, '果卡 aLeafRand 应 = posHash ∈ [0,1) 同卡 6 顶点同值（零 s_c 锚——3b 双谱统计宿主）').toBe(0);
    expect(badU, '果卡 u 应 = 卡内横向 0-1 空间坐标（观果统计卡零 s_c 锚——合并对账记档）').toBe(0);
  }, 30000);
});

describe('fan/葶发射确定性（走茎成垫密丛 + rank 错位葶分配——第四参考系低出型骨架语言断言面）', () => {
  it('8 fan 基盘丛发射：fan 数 = fanCount 8、方位全圆覆盖（max 方位间隙 < π——均分基相 + clumpAsymmetry 抖动）、originR ≤ fanBaseRadius×totalHeight、展开角 ⊂ 域 [36°, 56°]（slot-0 工程定档域——族内最窄带）、包络半径 > 0.02（近直立微弯 tip 3D 真包络）', () => {
    const { stats } = buildTracked(SEED0);
    const p = OPHIOPOGON_SLOT0_PROFILE;
    expect(stats.fans, 'fan 数应 = fanCount（走茎成垫密丛拓扑基——族内最密端）').toHaveLength(p.fanCount);
    const azimuths: number[] = [];
    for (const fan of stats.fans) {
      expect(fan.originR, `fan 基点半径应 ≤ fanBaseRadius×totalHeight（基盘圆域内散布——近心密集）`).toBeLessThanOrEqual(
        p.fanBaseRadius * stats.totalHeight + 1e-9,
      );
      expect(fan.spreadDeg, `fan 展开角 ${fan.spreadDeg} 应 ⊂ 域 [${p.fanSpreadMin}, ${p.fanSpreadMin + p.fanSpreadSpan}]（密丛窄角聚拢扇——族内最窄带）`).toBeGreaterThanOrEqual(p.fanSpreadMin - 1e-9);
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

  it(`葶系统 rank 错位选取（零 rng 确定性规则）：5 葶 fanIndex = ${RANK_FAN_INDICES.join(', ')}（(s×3)%8——互素步进的错位选取〔族算式 stride 2 在 8 fan 域回卷碰撞 5×2≡0 的麦冬差分〕，葶分配不消费 rng 的结构性保证 + **五葶全异地绑定**——走茎成垫密丛的果层均匀散布）；葶高 ⊂ [0.30, 0.80]×totalHeight（低出域——葶藏叶下）；每葶侧枝 0（纯总状）+ 果 8（苞腋位序着果公式结构计数）`, () => {
    const { stats } = buildTracked(SEED0);
    const p = OPHIOPOGON_SLOT0_PROFILE;
    expect(stats.scapes, '葶数应 = scapeCount 5').toHaveLength(p.scape.scapeCount);
    stats.scapes.forEach((scape, s) => {
      expect(scape.fanIndex, `葶 ${s} fan 绑定应 = rank 错位确定性选取 ${(s * 3) % p.fanCount}（零 rng——不消费 rng 的确定性规则）`).toBe(RANK_FAN_INDICES[s]);
      expect(scape.height, `葶 ${s} 高应 ⊂ [${p.scape.scapeHeightMin}, ${p.scape.scapeHeightMin + p.scape.scapeHeightSpan}]×totalHeight（低出语义域）`).toBeGreaterThanOrEqual(p.scape.scapeHeightMin * stats.totalHeight - 1e-9);
      expect(scape.height).toBeLessThanOrEqual((p.scape.scapeHeightMin + p.scape.scapeHeightSpan) * stats.totalHeight + 1e-9);
      expect(scape.branches, `葶 ${s} 侧枝数应 = 0（纯总状——reduced panicle 消费读向：单轴无侧枝）`).toBe(0);
      expect(scape.fruits, `葶 ${s} 果数应 = 8（苞片 4 × 成对 2——苞腋位序着果）`).toBe(8);
    });
  }, 30000);

  it('clusters 簇表（canopy 收割兼容面——BroadleafClusterStatsRecord 同构）：8 行、attach = fan 基点、dir 水平单位向（dirY = 0）、radius = fan 包络；**跨档跨卡恒等**（fan 场生成不读 preset/档位——六组合 fans/scapes/clusters/totalHeight 逐位全等）', () => {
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
        const r = buildTracked(SEED0, OPHIOPOGON_SLOT0_PROFILE, preset, level);
        expect(r.stats.fans, `${level}/${preset} fan 场应跨档跨卡恒等`).toEqual(base.stats.fans);
        expect(r.stats.scapes, `${level}/${preset} 葶场应跨档跨卡恒等（候选生成不读 preset/档位——发射省略不省略生成）`).toEqual(base.stats.scapes);
        expect(r.stats.clusters, `${level}/${preset} 簇表应跨档跨卡恒等（canopy 收割面一致性）`).toEqual(base.stats.clusters);
        expect(r.stats.totalHeight, `${level}/${preset} 整株高应跨档跨卡恒等`).toBeCloseTo(base.stats.totalHeight, 12);
      }
    }
  }, 60000);
});

describe('uv 四域契约与顶点属性（冻结接口 2——fan 叶 [0.0,2.97] ∥ 葶系统卡 [3.0,5.95]（苞片单卡种——裸葶）∥ 管 [6.0,6.97] ∥ 果卡 [7.0,9.95]，阈值 3.0/6.0/7.0 族先例同构；**全卡种 u = 卡内横向 0-1 空间坐标——零 s_c 锚**：观果统计卡无朵级重建链，014.10R 锚定语义整类 absence）', () => {
  /** 6 顶点卡横向空间坐标期望布局（emitCardSpatial 顶点流 r0 r1 t1 | r0 t1 t0） */
  const U_LAYOUT = [0, 1, 1, 0, 1, 0] as const;
  it('default High 卡组按 v 分流：fan 叶块 v ⊂ [0.0, 2.97] + u = 横向空间坐标 {0,1}（族级跨族契约）；葶系统卡块（苞片——裸葶零茎生叶位）v ⊂ [3.0, 5.95] + u = 横向空间坐标；果卡块 v ⊂ [7.0, 9.95] + u = 横向空间坐标（零 s_c 锚）；域间隙 (2.97,3.0)/(5.95,6.0)/(6.97,7.0) 零几何；卡内 v 根→尖单调；管组 v ⊂ [6.0, 6.97]', () => {
    const r = buildTracked(SEED0);
    const dom = OPHIOPOGON_CARD_V_DOMAINS;
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const card = r.geometry.groups[1]!;
    let fanBlocks = 0;
    let scapeBlocks = 0;
    let fruitBlocks = 0;
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const vRoot = uv.array[base * 2 + 1]!;
      const vTip = uv.array[(base + 2) * 2 + 1]!;
      if (vTip <= vRoot) bad++; // 卡内 v 根→尖单调（全卡种同律）
      const cardRand = rand.array[base]!;
      const isFruit = vRoot >= 7.0;
      const isScape = vRoot >= 3.0 && vRoot < 6.0;
      for (let k = 0; k < 6; k++) {
        const u = uv.array[(base + k) * 2]!;
        const v = uv.array[(base + k) * 2 + 1]!;
        if (rand.array[base + k]! !== cardRand) bad++; // aLeafRand 同卡同值
        if (isFruit) {
          if (v < dom.fruit.vBase - 1e-6 || v > dom.fruit.vTip + 1e-6) bad++; // 果卡域
          if (cardRand < 0 || cardRand >= 1) bad++; // posHash ∈ [0,1)
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++; // u = 卡内横向空间坐标（零 s_c 锚）
        } else if (isScape) {
          if (v < dom.scapeCard.vBase - 1e-6 || v > dom.scapeCard.vTip + 1e-6) bad++; // 葶系统卡域
          if (cardRand < 0 || cardRand >= 1) bad++; // 苞片卡 rand ∈ [0,1)
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++;
        } else {
          if (v < dom.fanLeaf.vBase - 1e-6 || v > dom.fanLeaf.vTip + 1e-6) bad++; // fan 叶域
          if (cardRand < 0 || cardRand >= 1) bad++;
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++;
        }
      }
      if (isFruit) fruitBlocks++;
      else if (isScape) scapeBlocks++;
      else fanBlocks++;
    }
    expect(bad, '卡组四域/u 语义/aLeafRand 契约应全量成立（任何域间隙或语义混用即红）').toBe(0);
    expect(fanBlocks, 'fan 叶块计数应 = stats.fanLeafCards').toBe(r.stats.fanLeafCards);
    expect(scapeBlocks, '葶系统卡块计数应 = 苞片 20（裸葶零茎生叶位）').toBe(r.stats.bractCards);
    expect(fruitBlocks, '果卡块计数应 = stats.fruitCards').toBe(r.stats.fruitCards);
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

  it('foliage High 卡组全 fan 叶域（零葶系统/果卡块——葶系统全链关闭的结构性保证）', () => {
    const r = buildTracked(SEED0, OPHIOPOGON_SLOT0_PROFILE, 'foliage');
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

  it('aLeafRand 全卡种 ∈ [0,1)（果卡 = posHash 派生——零 signed 锚不定域类）；aBend 卡内根→尖非降（emitCardSpatial 家族公式）；管组 aLeafRand/aBend 恒 0；aSeed 零提供 + 属性集恰五（merge 一致性）', () => {
    const r = buildTracked(SEED0);
    const bend = r.geometry.getAttribute('aBend');
    const rand = r.geometry.getAttribute('aLeafRand');
    const card = r.geometry.groups[1]!;
    let badBend = 0;
    let badRand = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) badBend++;
      if (rand.array[base]! < 0 || rand.array[base]! >= 1) badRand++; // 全卡种 ∈ [0,1)（零 signed 锚）
    }
    expect(badBend, '卡内 aBend 应根→尖非降').toBe(0);
    expect(badRand, '全卡种 aLeafRand 应 ∈ [0,1)（本资产零 signed 锚——014.10R 锚定语义整类 absence）').toBe(0);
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

  it('卡三角形绕向与法线一致：全卡种（fan 叶/苞片/果卡）两三角 winding·normal = +1（014.10 修复轮右手基惯例回归锁——swordCardOf normal = side × 弦向 / 果卡 w × l = axis 同律）', () => {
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
    expect(blocks, '卡块总数应 = 卡面 140').toBe(SCAPE_CARD_TOTAL);
    expect(bad, '全卡种两三角 winding·normal 应恒 +1（绕向反转回归锁）').toBe(0);
  }, 30000);
});

describe('贴地契约（原点 = 底部中心）', () => {
  it('minY 三档 × 双卡六组合全 0（minY 精确贴地平移语义不随档与卡源变化）', () => {
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, OPHIOPOGON_SLOT0_PROFILE, preset, level);
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 60000);
});
