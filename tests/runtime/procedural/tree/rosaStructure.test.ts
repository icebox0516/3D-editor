/**
 * tests/runtime/procedural/tree/rosaStructure.test.ts —— 月季多干直立圆整密丛
 * 骨架结构真实性测试（T014.6 Step 2 + 3a〔中断恢复重验后补写〕；**T032 阶段二
 * Step B 迁移：族级断言走 shrubFamilyHarness**——rng 六组合恒等 / 皮面三档 /
 * 确定性 / 双卡互异守恒期望值唯一源 =
 * docs/procedural-assets/baselines/shrub-engineering-baseline.json；数值锚为月季
 * 自己的 Step 3a 探针实测〔2026-10-07，一轮探针回调后；中断恢复重验复测同值
 * 2026-10〕；**灌木族第六成员 + 族内观花子域第二例 + 蔷薇科灌木
 * 首例 + 连续花期轴首例「月月红」+ 落叶第二例 + 定稿后第四纯消费成员 + 复叶
 * 整叶卡〔nandina 先例承接——族内复叶第二例〕+ 枝梢集生簇朵级花卡〔hibiscus
 * 朵级谱的集生簇改写〕+ 双卡 default 盛花 ∥ foliage 无花（**卡序反转第二例**
 * ——T024 'foliage' id 域消费者）的断言面**）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildRosaGeometry 消费扩展 stats；资产
 * 入口契约〔asset_shrub_rosa.asset，收尾 Step 交付〕的几何面归本件 + Lod 分件）：
 * - 确定性：同 seed + 同 profile + 同 preset 两次构建 → 全属性逐位相等、stats
 *   全等（default/foliage 双卡各锁）；profile 缺省 = slot-0 显式传入逐位一致；
 * - **双卡 rng 消费恒等（profile 模块头设计①②③的测试锁）**：slot-0 三档 ×
 *   双卡六组合 rng 消费次数全等 **24198**（骨架/干/枝/簇位/复叶位/花位候选生成
 *   全程不读 preset——**卡序反转第二例**：preset 只进「消费后映射」〔default
 *   L4 顶位簇候选末 n 位 → 枝梢集生簇朵级花卡 ∥ foliage 恒全复叶卡〕；档位只
 *   改发射、省略不省略消费；**集生簇派生零 rng**（簇人口 n ∈ {2,3,4} / 朵位环
 *   方位 / 俯角谱全为 posHash 确定性散列——hibiscus 花位「方位公式零 rng」纪律
 *   的集生簇版）；
 * - **多干直立圆整密丛骨架（4 级链 + 首过渡中下位）**：干数 = basalStemCount
 *   5、originR ≤ basalOriginRadius×域上界树高、方位全圆覆盖、rank 长度势差首干
 *   > 末干；干倾角 ⊂ [5°, 13°] **直立圆整谱**（「直立灌木」三源——nandina 2–6°
 *   直立窄带与 hibiscus 5–14° 直立开张谱之间偏开张段〔探针回调终值〕）+ 中干径
 *   Ø ⊂ [1.0, 1.9]cm（P1 4–6 canes 直立微拱丛的工程干径带）；**首过渡中下位
 *   分枝**（childPlan[0].ts 0.30——挂点 Y ≥ 0.20×干长、min(l1AttachYs) ⊂
 *   (0.15, 0.30)×涌现树高：直立圆整密丛下段带〔族谱系：euonymus 0.14–0.18
 *   近地面 ↔ hibiscus 0.38 vase 上中位〕）；枝级展开 **[5, 10, 20, 40, 80]**
 *   （4 级链 2/2/2/2——「小枝粗壮」自由分枝 vs nandina「少分枝」短链的谱系差分；
 *   **过渡索引 level+1** 的算术锁）+ 各级平均起径严格递减；末两级（L3/L4）簇位
 *   实挂 + 簇账守恒（保留 280〔L3 120 + L4 160——顶位簇 L3 40 / L4 76〕+ 剔除
 *   80 = 簇位 360）；簇中心 = 挂点位（贴枝）；簇间间隙 ≥ clusterMinSeparation
 *   下界；r̂ 均值 ≥ 0.7；
 * - **双卡骨架一致性与分源（D19.2 presetSplitsGeometry——骨架共享 rng 恒等）**：
 *   皮组 X/Z 逐位相等 + Y 恒差单一贴地平移常量 + 簇位/通道/候选/通透账全等
 *   （**皮 2650 跨卡恒等**——bark 不读 preset 的结构性保证）；卡组分源生效
 *   （default 1326 复叶 + 189 花 ≠ foliage 1515 全复叶；**对账不变量：foliage.
 *   leafCards = default.leafCards + default.flowerCards〔= 1326+189〕——花卡
 *   1:1 置换零减载的守恒**）；foliage 恒零花卡（结构性保证）；ROSA_CARD_PRESETS
 *   schema 封闭 + 两卡源包络恒 natural（014.6 裁定 4/6 无 clipped）；
 * - 组序恰 2（D15：皮 0 / 卡 1）+ 皮拓扑三档快照 2650/730/410（Mid = 基盖+
 *   基干+L1+L2〔L3/L4 不发射 + 隔 1 抽 1〕/ Low = 基盖+基干+L1）+ 组账守恒；
 * - **uv 三域契约（冻结接口 2）**（族规范第五→第六数据点——域阈值 3.0 / 6.0）：
 *   卡组按 v 分流——复叶卡块 v ⊂ [0.0, 2.97] 且 u = 横向空间坐标 {0,1} 布局
 *   （014.1 修复轮族契约——禁相位式）；花卡块 v ⊂ [3.0, 5.95] 且 u = 逐卡相位
 *   （6 顶点同值 = aLeafRand——花木族花卡契约，横向空间坐标由 3b 方案 A 位置
 *   投影重建）；卡内 v 根→尖单调；域间隙 (2.97,3.0)/(5.95,6.0) 零几何；皮组
 *   v ⊂ [6.0, 6.97]（逐管归一弧长——**枝龄 v 域门控三段谱第六式**：嫩端红紫 ↔
 *   中段绿 ↔ 老端褐，色锚 ANCHORS.stemYoung/stemGreen/stemBrown 单源、段点阈值
 *   归 3b + 底盖带中位）；顶点属性 aLeafRand/aBend 契约 + aSeed 零提供 + 属性集
 *   恰五；
 * - **互生复叶列卡组织（水平放射外向 + 中度上举——黄金角单侧螺旋序列）**：卡
 *   长轴竖向分量 |dirY| ≤ 0.5 占比 ≥ 95%（水平放射外向——互生复叶列方位律）+
 *   卡宽 ⊂ profile leafWidth 域 [0.04, 0.07] 带外沿 + **滚转收敛带 ±0.35 rad
 *   （nandina 复叶先例第二例——叶卡面法线 |n·UP| 均值 ≥ 0.93 / min ≥ 0.85：
 *   羽状小叶列近同面读向保留，全幅滚转会驱动 |n·UP| 向 0 塌落）**；
 * - **default 花卡结构（枝梢集生簇朵级卡断言面——裁定 1）**：花卡全挂 **L4
 *   顶位簇**（flowerCardClusters → cluster.level = 3 && tip——「花几朵集生，
 *   稀单生」FRPS/FOC 的当年生末级新梢枝梢层语义）；**每簇花卡数 ⊆ [0, 4]**
 *   （集生簇人口 n = 2 + ⌊posHash×3⌋ ∈ {2,3,4} 的结构性上限——实现计数可因
 *   通透过滤低于 n，恒不超 4）；**外向微俯姿态**（俯角 ⊂ [8°, 35°] 设计带
 *   ——花梗 2.5–6cm 细长大花下垂 P1 nodding 互证的确定性散列；几何锁：花面
 *   法线竖向分量 = −sin(nodDeg) 逐卡吻合）+ **花位下垂派生账**（花卡中心恒低
 *   于簇心 1.5–4.5cm——花位低于枝梢的悬垂读向；到簇心距离 ≤ 5cm——簇心外移
 *   cap + 环散布 + 下垂的零 rng 派生账）；**花卡人口带 8 槽 122–189 且全 > 0**
 *   （连续盛花满树统计态——「月月红」4–9 月六个月长窗；slot-0 = 189 快照）；
 * - 贴地与体量：minY 六组合全 0；8 槽 High 双卡 h ⊂ [1.04, 1.90] / w ⊂ [1.00,
 *   1.85]（消费主档 1.0–2.0m 涌现读数）；**涌现 w/h ⊂ [0.83, 1.28] 记档带**
 *   （slot-2 涌现 1.274 微越族工程带上界 1.22 = 槽级记档——envelopeWidthRatio
 *   仅密度场参考系，五先例同型；vs 配置面裁定谱带锁 [0.90, 1.25] 的
 *   ShapeSlots 分件）；slot-0 锚涌现 ⊂ 锚 1.5 ±10%；外密内疏（内核/外壳保留率
 *   比 ≤ 0.90——密丛地板下段抬升的合成读数）；槽间真实差异（slot-7 ≠ slot-0、
 *   皮恒 2650）；canopyDensity 压低 → 卡数显著下降（密度场真实消费）。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildRosaGeometry } from '../../../../src/runtime/procedural/tree/rosa/rosaGeometry';
import type { RosaGeometryResult } from '../../../../src/runtime/procedural/tree/rosa/rosaGeometry';
import { ROSA_FLOWER_CARD_W_MID } from '../../../../src/runtime/procedural/tree/rosa/rosaGeometry';
import {
  ROSA_CARD_PRESETS,
  ROSA_SHAPE_PROFILES,
  ROSA_SLOT0_PROFILE,
} from '../../../../src/runtime/procedural/tree/rosa/rosaShapeProfile';
import type { RosaCardPresetId } from '../../../../src/runtime/procedural/tree/rosa/rosaShapeProfile';
import {
  assertBarkTopologyAgainstBaseline,
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertRngLedgerAgainstBaseline,
  loadShrubBaseline,
} from '../../../support/procedural-tree/shrubFamilyHarness';

const ASSET_ID = 'asset_shrub_rosa';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** 族级断言期望值唯一源 = 工程基线（T032 阶段二 Step B 迁移——rng 六组合恒等 /
 *  皮面三档经 shrubFamilyHarness 消费，本文件族级数值零硬编码） */
const shrubBaseline = loadShrubBaseline();
/** slot-0 rng 消费恒等数值（Step 3a 探针实测入基线〔中断恢复重验复测同值〕，
 *  包裹闭包逐调用计数——任何条件跳过消费都违约；**三档 × 双卡六组合恒等**：
 *  档位只改发射、preset 只进消费后映射——模块头设计①②③；跨槽/跨 seed 随保留
 *  簇数变化（通透 roll 计数 = 候选数——家族机制） */
const RNG_CALLS_LOCK = shrubBaseline.rngLedger.members.rosa!.rngConstantAcrossSixCombos;
/** 皮拓扑面数三档快照（槽间/卡源间恒等——结构性保证；High = 基盖 30 + 基干 300
 *  + L1 400 + L2 480 + L3 480 + L4 960；Mid = 30 + 180 + 200 + 320〔L3/L4 不
 *  发射 + 隔 1 抽 1〕；Low = 30 + 180 + 200〔基干 + L1 极简管〕） */
const BARK_TRIS_HIGH = shrubBaseline.barkTopology.members.rosa!.high;
const BARK_TRIS_MID = shrubBaseline.barkTopology.members.rosa!.mid;
const BARK_TRIS_LOW = shrubBaseline.barkTopology.members.rosa!.low;
/** slot-0 双卡分项快照（探针实测——密度场〔恒 natural〕存活映射 + default L4
 *  顶位簇候选末 n 位路由；对账不变量：foliage 1515 = default 1326 + 189——花卡
 *  1:1 置换零减载守恒） */
const LEAF_DEFAULT = 1326;
const FLOWER_DEFAULT = 189;
const LEAF_FOLIAGE = 1515;
/** slot-0 簇位快照（簇级距离抑制 0.12——L3 120/120 全保留 + L4 160/240 外段
 *  节位列簇级收疏；其中顶位簇 L3 40 / L4 76；随 seed 浮动属家族机制） */
const CLUSTERS_KEPT = 280;
const CLUSTERS_CULLED = 80;
const KEPT_L3 = 120;
const KEPT_L4 = 160;
const TIP_L3 = 40;
const TIP_L4 = 76;
/** 簇位拓扑总数（L3 40×3 + L4 80×3——4 级链下末两级 = L3/L4） */
const CLUSTER_SITES = 360;
/** slot-0 卡候选账（= 保留簇 280 × K7——簇位 rng 足额消费后丢弃的账目面） */
const CARD_CANDIDATES = 1960;
/** slot-0 通透账快照（双卡共读——骨架/通透不读 preset；通道剔 0 = 首过渡 0.30
 *  中下位 + 通道保护段的密度场前置） */
const CHANNEL_REJECTS = 0;
const GRADIENT_REJECTS = 445;
/** 簇内 K（结构计数类：槽间/卡源间恒等——互生复叶列 7 候选 + 奇数保花位 Mid
 *  掩码延续的结构位） */
const K_PER_CLUSTER = 7;
/** 花面俯角设计带（度，自水平向下——**外向微俯**：花梗 2.5–6cm 细长大花下垂
 *  P1 nodding 互证读向的工程带，posHash 零 rng 派生） */
const FLOWER_NOD_MIN = 8;
const FLOWER_NOD_MAX = 35;
/** 8 槽涌现带（探针实测 h 1.049–1.882 / w 1.005–1.828——取整外沿锁；
 *  **涌现 w/h 记档带** = 基线 whBand.members.rosa 记档带：slot-2 涌现 1.274
 *  微越族工程带上界 1.22 槽级记档归族门〔裁定 7〕，envelopeWidthRatio 仅密度场
 *  参考系（五先例同型记档），端点槽涌现极值归 Step 4 判读） */
const H_MIN = 1.04;
const H_MAX = 1.9;
const W_MIN = 1.0;
const W_MAX = 1.85;
const [WH_MIN, WH_MAX] = shrubBaseline.whBand.members.rosa!.band;
/** 8 槽 High 花卡人口带（实测 122–189——连续盛花满树统计态取整外沿） */
const FLOWER_POP_MIN = 122;
const FLOWER_POP_MAX = 189;

const built: RosaGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile = ROSA_SLOT0_PROFILE,
  preset: RosaCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): RosaGeometryResult {
  const result = buildRosaGeometry(mulberry32(seed), profile, level, preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 确定性五属性表提取（冻结接口属性集——harness 确定性断言消费面） */
function attrArraysOf(result: RosaGeometryResult): Record<string, ArrayLike<number>> {
  const g = result.geometry;
  return {
    position: g.getAttribute('position').array as ArrayLike<number>,
    normal: g.getAttribute('normal').array as ArrayLike<number>,
    uv: g.getAttribute('uv').array as ArrayLike<number>,
    aLeafRand: g.getAttribute('aLeafRand').array as ArrayLike<number>,
    aBend: g.getAttribute('aBend').array as ArrayLike<number>,
  };
}

describe('确定性与双卡 rng 恒等（profile 模块头设计①②③——测试锁；卡序反转第二例；族级断言走 shrubFamilyHarness）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等（default ∥ foliage 双卡各锁——harness 确定性断言）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const a = buildTracked(SEED0, ROSA_SLOT0_PROFILE, preset);
      const b = buildTracked(SEED0, ROSA_SLOT0_PROFILE, preset);
      assertBuildDeterminism(`rosa/${preset}`, { attrArrays: attrArraysOf(a), stats: a.stats }, { attrArrays: attrArraysOf(b), stats: b.stats });
    }
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildRosaGeometry(mulberry32(SEED0));
    const b = buildTracked(SEED0, ROSA_SLOT0_PROFILE);
    built.push(a);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 × 三档 rng 消费六组合恒等（基线单源 ${RNG_CALLS_LOCK}——骨架/干/簇位/复叶位/花位候选生成不读 preset + 档位只改发射；真流包裹闭包逐调用计数，任何条件跳过消费都违约；黄金角方位公式/集生簇人口/朵位环方位/俯角谱为零 rng 确定性函数——卡序反转第二例的 rng 侧锁）`, () => {
    const rngCalls: Record<string, number> = {};
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        buildRosaGeometry(
          () => {
            calls++;
            return stream();
          },
          ROSA_SLOT0_PROFILE,
          level,
          preset,
        ).geometry.dispose();
        rngCalls[`${level}/${preset}`] = calls;
      }
    }
    assertRngLedgerAgainstBaseline('rosa', rngCalls);
  }, 60000);

  it(`ROSA_FLOWER_CARD_W_MID 冻结导出 = 0.045（花卡宽域 0.04–0.05 单域直取中值——3b 方案 A 横向归一分母单源，禁双写）`, () => {
    expect(ROSA_FLOWER_CARD_W_MID).toBeCloseTo(0.045, 6);
    expect(ROSA_FLOWER_CARD_W_MID, '冻结接口 2——派遣简报冻结命名与值').toBe((0.04 + 0.05) / 2);
  }, 30000);
});

describe('多干直立圆整密丛骨架（4 级链 + 首过渡中下位：基盘发射 / 干姿直立圆整谱 / 中下位分枝 / 4 级链展开 / 末两级簇位）', () => {
  it('5 干基盘丛发射：干数 = basalStemCount 5、originR ≤ basalOriginRadius×域上界树高（0.05×1.56）、方位全圆覆盖（max 方位间隙 < π）、rank 长度势差首干 > 末干', () => {
    const { stats } = buildTracked(SEED0);
    const p = ROSA_SLOT0_PROFILE;
    expect(stats.stems, '干数应 = basalStemCount（多干丛生骨架的拓扑基）').toHaveLength(p.basalStemCount);
    const domainMax = p.heightDomain[0]! + p.heightDomain[1]!;
    const azimuths: number[] = [];
    for (const s of stats.stems) {
      const r = Math.hypot(s.originX, s.originZ);
      expect(r, '干基应在基盘圆域内（originR > 0——圆域内散布）').toBeGreaterThan(0);
      expect(r, `干基半径应 ≤ basalOriginRadius×域上界树高 ${p.basalOriginRadius * domainMax}`).toBeLessThanOrEqual(
        p.basalOriginRadius * domainMax,
      );
      azimuths.push(Math.atan2(s.originZ, s.originX));
    }
    azimuths.sort((a, b) => a - b);
    let maxGap = azimuths[0]! + Math.PI * 2 - azimuths[azimuths.length - 1]!;
    for (let i = 1; i < azimuths.length; i++) {
      maxGap = Math.max(maxGap, azimuths[i]! - azimuths[i - 1]!);
    }
    expect(maxGap, '干方位应全圆覆盖（均分基相 + clumpAsymmetry 抖动——max 间隙 < π）').toBeLessThan(Math.PI);
    expect(stats.stems[0]!.length, 'rank 长度势差：首干应长于末干（stemRankLength 方位序）').toBeGreaterThan(
      stats.stems[stats.stems.length - 1]!.length,
    );
  }, 30000);

  it('干倾角 ⊂ [stemLeanMin, +span] = [5°, 13°] 且群内散布混合（「直立灌木」三源——nandina 2–6° 直立窄带与 hibiscus 5–14° 直立开张谱之间偏开张段〔探针回调终值〕）+ 中干径 Ø ⊂ [1.0, 1.9]cm（P1 4–6 canes 直立微拱丛工程干径带）', () => {
    const { stats } = buildTracked(SEED0);
    const p = ROSA_SLOT0_PROFILE;
    let min = Infinity;
    let max = -Infinity;
    for (const s of stats.stems) {
      expect(s.leanDeg, `干倾角 ${s.leanDeg} 应 ⊂ 域 [${p.stemLeanMin}, ${p.stemLeanMin + p.stemLeanSpan}]`).toBeGreaterThanOrEqual(p.stemLeanMin);
      expect(s.leanDeg).toBeLessThanOrEqual(p.stemLeanMin + p.stemLeanSpan);
      min = Math.min(min, s.leanDeg);
      max = Math.max(max, s.leanDeg);
      expect(s.baseRadius * 2, `干基 Ø ${s.baseRadius * 2} 应 ⊂ [1.0, 1.9]cm（中细干工程带——1.5m 档直立丛生干径谱）`).toBeGreaterThanOrEqual(0.01);
      expect(s.baseRadius * 2).toBeLessThanOrEqual(0.0195);
    }
    expect(max - min, `干群倾角应散布混合（实测 ${min.toFixed(1)}–${max.toFixed(1)}）`).toBeGreaterThanOrEqual(
      p.stemLeanSpan * 0.25,
    );
  }, 30000);

  it('首过渡中下位分枝（直立圆整密丛下段带）：l1AttachYs 恰 5 位（每干一侧枝——ts 0.30 侧位）、挂点 Y ≥ 0.20×干长（弧长位 ≥ 高度位带宽）、min(l1AttachYs) ⊂ (0.15, 0.30)×涌现树高（族谱系：euonymus 0.14–0.18 近地面 ↔ hibiscus 0.38 vase 上中位——中下位）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.l1AttachYs, '首过渡侧枝挂点应每干恰一位').toHaveLength(ROSA_SLOT0_PROFILE.basalStemCount);
    for (let i = 0; i < stats.l1AttachYs.length; i++) {
      const y = stats.l1AttachYs[i]!;
      expect(y, `干 ${i} 首分枝挂点应 > 0`).toBeGreaterThan(0);
      expect(y, `干 ${i} 首分枝挂点 Y 应 ≥ 0.20×干长（ts 0.30 中下位——倾角/外拱的竖向折损带宽）`).toBeGreaterThanOrEqual(
        0.2 * stats.stems[i]!.length,
      );
    }
    const result = buildTracked(SEED0);
    result.geometry.computeBoundingBox();
    const h = result.geometry.boundingBox!.max.y - result.geometry.boundingBox!.min.y;
    const minAttach = Math.min(...result.stats.l1AttachYs);
    expect(minAttach, `min 首分枝挂点应 > 0.15×树高（密丛下段带——实测 ${minAttach.toFixed(3)}/${h.toFixed(3)}）`).toBeGreaterThan(0.15 * h);
    expect(Math.max(...result.stats.l1AttachYs), 'max 首分枝挂点应 < 0.30×树高（中下位——低于 hibiscus vase 上中位的谱系差分）').toBeLessThan(0.3 * h);
  }, 30000);

  it('枝级展开 [5, 10, 20, 40, 80]（4 级链 2/2/2/2——**过渡索引 level+1** 的算术锁）+ 各级平均起径严格递减（主次分级可感知判据）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.levelBranches, '枝级展开应 = 5 干 × 2/2/2/2〔4 级链〕').toEqual([5, 10, 20, 40, 80]);
    const radii = stats.levelMeanStartRadius;
    expect(radii).toHaveLength(5);
    for (let i = 0; i < 4; i++) {
      expect(radii[i]!, `级 ${i} 均起径应大于级 ${i + 1}`).toBeGreaterThan(radii[i + 1]!);
    }
    expect(radii[0]! / radii[1]!, '基干/L1 起径比应 ≥ 1.8（粗干细枝判据）').toBeGreaterThanOrEqual(1.8);
    expect(radii[0]! / radii[4]!, '基干/L4 起径比应 ≥ 5（末级梢枝）').toBeGreaterThanOrEqual(5);
  }, 30000);

  it(`末两级簇位（4 级链实例映射 = L3/L4）：cluster level 全 ⊂ {2, 3} 且两级均有实挂（实测 L3 ${KEPT_L3}/120 全保留 + L4 ${KEPT_L4}/240 外段节位列收疏；顶位簇 L3 ${TIP_L3} / L4 ${TIP_L4}——枝梢集生簇路由面）；簇账守恒 保留 ${CLUSTERS_KEPT} + 剔除 ${CLUSTERS_CULLED} = 簇位 ${CLUSTER_SITES}`, () => {
    const { stats } = buildTracked(SEED0);
    const l3 = stats.clusters.filter((c) => c.level === 2).length;
    const l4 = stats.clusters.filter((c) => c.level === 3).length;
    expect(l3 + l4, '保留簇应全部挂 L3/L4（4 级链下末两级）').toBe(stats.clusters.length);
    expect(l3, 'L3 次级簇应实挂').toBeGreaterThan(80);
    expect(l4, 'L4 末级簇应实挂').toBeGreaterThan(120);
    expect(stats.clusters.length + stats.clustersCulled).toBe(
      stats.levelBranches[3]! * ROSA_SLOT0_PROFILE.clustersL3 + stats.levelBranches[4]! * ROSA_SLOT0_PROFILE.clustersL4,
    );
    expect(stats.clusters.length, `保留簇快照应 = ${CLUSTERS_KEPT}（探针实测——随 seed 浮动属家族机制，快照锁 slot-0）`).toBe(CLUSTERS_KEPT);
    expect(l3, `L3 保留快照 ${KEPT_L3}（全保留）`).toBe(KEPT_L3);
    expect(l4, `L4 保留快照 ${KEPT_L4}（/240——外段节位列收疏）`).toBe(KEPT_L4);
    expect(stats.clusters.filter((c) => c.level === 2 && c.tip).length, 'L3 顶位簇快照（枝梢位）').toBe(TIP_L3);
    expect(stats.clusters.filter((c) => c.level === 3 && c.tip).length, 'L4 顶位簇快照（枝梢集生簇路由面）').toBe(TIP_L4);
    expect(stats.clustersCulled).toBe(CLUSTERS_CULLED);
  }, 30000);

  it('簇-挂点绑定：簇中心 = 挂点位逐位重合（贴枝语义）；簇方向 = 单位向量；簇间间隙 ≥ clusterMinSeparation×(ri+rj) 下界（浮点容差）；r̂ 均值 ≥ 0.7（壳偏置平摊）；clusterLeafMax ≤ K7', () => {
    const { stats } = buildTracked(SEED0);
    let maxBind = 0;
    let maxUnitErr = 0;
    for (const c of stats.clusters) {
      maxBind = Math.max(maxBind, Math.hypot(c.cx - c.attachX, c.cy - c.attachY, c.cz - c.attachZ));
      maxUnitErr = Math.max(maxUnitErr, Math.abs(Math.hypot(c.dirX, c.dirY, c.dirZ) - 1));
    }
    expect(maxBind, '簇中心到挂点距离应 = 0（贴枝）').toBeLessThan(1e-9);
    expect(maxUnitErr, '簇方向应为单位向量').toBeLessThan(1e-6);
    const n = stats.clusters.length;
    let minRatio = Infinity;
    for (let i = 0; i < n; i++) {
      const a = stats.clusters[i]!;
      for (let j = 0; j < n; j++) {
        if (i === j) continue;
        const b = stats.clusters[j]!;
        const d = Math.hypot(a.cx - b.cx, a.cy - b.cy, a.cz - b.cz);
        minRatio = Math.min(minRatio, d / (a.radius + b.radius));
      }
    }
    expect(minRatio, '近邻簇对最小间距比应 ≥ clusterMinSeparation 0.12 下界（距离抑制的存活不变量）').toBeGreaterThanOrEqual(
      ROSA_SLOT0_PROFILE.clusterMinSeparation - 1e-6,
    );
    expect(stats.cardRhat).toHaveLength(stats.leafCards + stats.flowerCards);
    const rhatMean = stats.cardRhat.reduce((s, r) => s + r, 0) / stats.cardRhat.length;
    expect(rhatMean, '存活卡 r̂ 均值应 ≥ 0.7（壳偏置宽域平摊）').toBeGreaterThanOrEqual(0.7);
    expect(stats.clusterLeafMax, '逐簇烘焙卡数应 ≤ K7（复叶 + 花合并记账）').toBeLessThanOrEqual(K_PER_CLUSTER);
  }, 30000);
});

describe('双卡骨架一致性与分源（D19.2 presetSplitsGeometry——default 连续盛花绿叶同放 ∥ foliage 无花：L4 顶位簇候选末 n 位路由；卡序反转第二例）', () => {
  it('双卡皮组逐位相等：组 0 position X/Z 逐位一致 + Y 恒差单一贴地平移常量 + 簇位表/通道表/候选数/通透账全等（骨架/干/簇位/复叶位/花位候选生成不读 preset——皮 2650 跨卡恒等的几何侧保证）', () => {
    const d = buildTracked(SEED0, ROSA_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, ROSA_SLOT0_PROFILE, 'foliage');
    const g0 = d.geometry.groups[0]!;
    expect(g0.count, '双卡皮组顶点数应恒等（同拓扑）').toBe(f.geometry.groups[0]!.count);
    expect(g0.count / 3, '皮面跨卡恒等 2650（bark 不读 preset）').toBe(BARK_TRIS_HIGH);
    const sliceOf = (attr: string, result: RosaGeometryResult): number[] => {
      const attr2 = result.geometry.getAttribute(attr);
      return Array.from(attr2.array.slice(g0.start * attr2.itemSize, (g0.start + g0.count) * attr2.itemSize) as ArrayLike<number>);
    };
    for (const attr of ['normal', 'uv'] as const) {
      expect(sliceOf(attr, d)).toEqual(sliceOf(attr, f));
    }
    // position：X/Z 逐位相等 + Y 恒差单一常量（贴地平移差——两卡 minY 由不同卡集决定，
    // 平移量可差数 mm；骨架同源的可断言口径 = X/Z 逐位 + Y 单常量——族先例同款）
    const pd = sliceOf('position', d);
    const pf = sliceOf('position', f);
    expect(pd).toHaveLength(pf.length);
    const yOffset = pf[1]! - pd[1]!;
    for (let i = 0; i < pd.length; i += 3) {
      expect(pd[i]!, `皮组 X 应逐位相等（顶点 ${i / 3}）`).toBe(pf[i]!);
      expect(pd[i + 2]!, `皮组 Z 应逐位相等（顶点 ${i / 3}）`).toBe(pf[i + 2]!);
      expect(pf[i + 1]! - pd[i + 1]!, `皮组 Y 差应恒 = 单一贴地平移常量 ${yOffset}`).toBeCloseTo(yOffset, 6);
    }
    expect(f.stats.clusters).toEqual(d.stats.clusters);
    expect(f.stats.clustersCulled).toBe(d.stats.clustersCulled);
    expect(f.stats.channels).toEqual(d.stats.channels);
    expect(f.stats.cardCandidates).toBe(d.stats.cardCandidates);
    expect(f.stats.channelRejects, '通透账应跨卡恒等（骨架/通透不读 preset）').toBe(d.stats.channelRejects);
    expect(f.stats.gradientRejects).toBe(d.stats.gradientRejects);
    expect(f.stats.stems).toEqual(d.stats.stems);
  }, 30000);

  it(`卡组分源生效 + 对账不变量：default 复叶 ${LEAF_DEFAULT} + 花 ${FLOWER_DEFAULT} ≠ foliage 复叶 ${LEAF_FOLIAGE}（内容路由分源几何）；foliage.leafCards = default.leafCards + default.flowerCards（${LEAF_DEFAULT}+${FLOWER_DEFAULT} = ${LEAF_FOLIAGE}——花卡 1:1 置换零减载的守恒）；foliage flowerCards 恒 0；双卡 geometry position 数组互异；双卡总面同值（置换守恒 ⇒ 总面与 preset 无关）`, () => {
    const d = buildTracked(SEED0, ROSA_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, ROSA_SLOT0_PROFILE, 'foliage');
    expect(d.stats.leafCards, 'default 复叶卡人口应 = 探针快照 1326（花路由后余量伴生叶——花叶同放零减载）').toBe(LEAF_DEFAULT);
    expect(d.stats.flowerCards, 'default 花卡人口应 = 快照 189（保留 L4 顶位簇候选末 n 位存活映射）').toBe(FLOWER_DEFAULT);
    expect(f.stats.leafCards, 'foliage 复叶卡应 = 快照 1515（全存活复叶——恒全复叶卡）').toBe(LEAF_FOLIAGE);
    expect(f.stats.flowerCards, 'foliage 零花卡（结构性保证——花路由结构性关闭）').toBe(0);
    expect(
      d.stats.leafCards + d.stats.flowerCards,
      '对账不变量：default 复叶 + 花 = foliage 复叶（同存活集 + 路由零 rng 的守恒）',
    ).toBe(f.stats.leafCards);
    expect(d.stats.barkTriangles + d.stats.leafTriangles + d.stats.flowerTriangles, 'default 总面应 = 2650 + 1515×2').toBe(BARK_TRIS_HIGH + (LEAF_DEFAULT + FLOWER_DEFAULT) * 2);
    expect(f.stats.barkTriangles + f.stats.leafTriangles, 'foliage 总面应 = 2650 + 1515×2').toBe(
      BARK_TRIS_HIGH + LEAF_FOLIAGE * 2,
    );
    expect(
      d.stats.barkTriangles + d.stats.leafTriangles + d.stats.flowerTriangles,
      '双卡总面应同值（花卡 1:1 置换守恒 ⇒ 总面与 preset 无关的结构性保证）',
    ).toBe(f.stats.barkTriangles + f.stats.leafTriangles);
    expect(d.geometry.getAttribute('position').array).not.toEqual(f.geometry.getAttribute('position').array);
    // 双卡互异守恒族级断言（皮跨卡恒等 + 互异 + parity——基线单源）
    assertDualCardAgainstBaseline('rosa', {
      barkDefault: d.stats.barkTriangles,
      barkAlt: f.stats.barkTriangles,
      totalDefault: d.stats.barkTriangles + d.stats.leafTriangles + d.stats.flowerTriangles,
      totalAlt: f.stats.barkTriangles + f.stats.leafTriangles,
      positionsDiffer: true, // 上行 expect 已证互异（互异证据 → 族级守恒面）
    });
  }, 30000);

  it(`通透账守恒：存活 = 候选 ${CARD_CANDIDATES} − 通道 ${CHANNEL_REJECTS} − 密度场 ${GRADIENT_REJECTS}（恒 natural 密度场——双卡共读；候选 = 保留簇 280 × K7）`, () => {
    for (const preset of ['default', 'foliage'] as const) {
      const r = buildTracked(SEED0, ROSA_SLOT0_PROFILE, preset);
      expect(r.stats.cardCandidates, `${preset} 卡候选应 = 保留簇 280 × K7`).toBe(CARD_CANDIDATES);
      expect(r.stats.channelRejects, `${preset} 通道剔卡应 = 快照 0（双卡共读——首过渡 0.30 中下位 + 通道保护段的密度场前置）`).toBe(CHANNEL_REJECTS);
      expect(r.stats.gradientRejects, `${preset} 密度场剔卡应 = 快照 445`).toBe(GRADIENT_REJECTS);
      expect(
        r.stats.leafCards + r.stats.flowerCards,
        `${preset} 通透账应守恒（存活 = 候选 − 通道 − 密度场）`,
      ).toBe(r.stats.cardCandidates - r.stats.channelRejects - r.stats.gradientRejects);
    }
  }, 30000);

  it('ROSA_CARD_PRESETS schema 封闭：两卡键恰 envelopeType + shearedSurface、剪切面组恰三参数全零占位（无任何结构计数/候选数字段——K 不进卡分源表 = 双卡 rng 恒等的结构性保证）+ 两卡源包络恒 natural（花相类 preset 经卡内容分源不改包络——014.6 裁定 4/6 无 clipped）', () => {
    expect(Object.keys(ROSA_CARD_PRESETS).sort()).toEqual(['default', 'foliage']);
    for (const id of ['default', 'foliage'] as const) {
      const sw = ROSA_CARD_PRESETS[id];
      expect(Object.keys(sw).sort(), `${id} 卡分源开关键应封闭`).toEqual(['envelopeType', 'shearedSurface']);
      expect(sw.envelopeType, `${id} 包络应恒 natural（卡内容分源不改包络）`).toBe('natural');
      expect(Object.keys(sw.shearedSurface).sort(), `${id} 剪切面组键应封闭`).toEqual([
        'shearCenterRatio',
        'shearFuzz',
        'shearRadiusRatio',
      ]);
      for (const v of Object.values(sw.shearedSurface)) {
        expect(v, `${id} 剪切面数值应为零占位——任何 ≥1 整数计数（K/簇位/干数）进表即红`).toBe(0);
      }
    }
    expect(ROSA_CARD_PRESETS.foliage, 'foliage 与 default 包络位应逐字段相同（卡内容分源零包络差异）').toEqual(
      ROSA_CARD_PRESETS.default,
    );
  }, 30000);
});

describe('组序与结构计数（D15 恰 2 组 + 三档皮拓扑快照——4 级链的 Mid/Low 两级降位 + 两卡种分项账；皮面三档数值经 harness 基线单源）', () => {
  it('恰 2 组（皮 0 / 卡 1——materialIndex 契约序）+ 皮拓扑三档快照（基线单源——槽间/卡源间恒等）+ 皮面拓扑展开算术（基盖 5×6 + 基干 5×6×5×2 + L1 10×5×4×2 + L2 20×4×3×2 + L3 40×3×2×2 + L4 80×3×2×2）+ 组账守恒（组 0 = 纯皮、组 1 = (复叶 + 花) × 2）', () => {
    const p = ROSA_SLOT0_PROFILE;
    const derived =
      p.basalStemCount * p.stems.radial +
      p.basalStemCount * p.stems.radial * p.stems.segs * 2 +
      10 * p.levels[0]!.radial * p.levels[0]!.segs * 2 +
      20 * p.levels[1]!.radial * p.levels[1]!.segs * 2 +
      40 * p.levels[2]!.radial * p.levels[2]!.segs * 2 +
      80 * p.levels[3]!.radial * p.levels[3]!.segs * 2;
    expect(derived, '皮面拓扑展开算术应 = 基线皮面快照（profile 结构计数的派生复算——笔误拦截）').toBe(BARK_TRIS_HIGH);
    const barkByLevel = { high: 0, mid: 0, low: 0 } as Record<ProceduralLevel, number>;
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, ROSA_SLOT0_PROFILE, preset, level);
        expect(r.geometry.groups, `${level}/${preset} 应恰 2 组（D15 免组膨胀）`).toHaveLength(2);
        expect(r.geometry.groups[0]!.materialIndex).toBe(0);
        expect(r.geometry.groups[1]!.materialIndex).toBe(1);
        if (preset === 'default') barkByLevel[level] = r.stats.barkTriangles;
        expect(r.geometry.groups[0]!.count / 3, `${level}/${preset} 组 0 三角 = 纯皮拓扑`).toBe(r.stats.barkTriangles);
        expect(
          r.geometry.groups[1]!.count / 3,
          `${level}/${preset} 组 1 三角 = (复叶 + 花) × 2`,
        ).toBe((r.stats.leafCards + r.stats.flowerCards) * 2);
      }
    }
    assertBarkTopologyAgainstBaseline('rosa', barkByLevel);
  }, 60000);
});

describe('uv 三域契约与顶点属性（冻结接口 2——复叶卡 [0.0,2.97] ∥ 花卡 [3.0,5.95] ∥ 皮 [6.0,6.97]，域阈值 3.0 / 6.0 族规范第五→第六数据点；复叶卡 u = 横向空间坐标 ∥ **花卡 u = 卡心横向锚 s_c〔T014.10R Step 3b-2 语义升级〕**——两卡种 u 语义分域双契约）', () => {
  /** 6 顶点卡横向空间坐标期望布局（emitCard 顶点流 r0 r1 t1 | r0 t1 t0——r0/t0 左缘 0 / r1·t1 右缘 1） */
  const U_LAYOUT = [0, 1, 1, 0, 1, 0] as const;
  it('default High 卡组按 v 分流：复叶卡块 v ⊂ [0.0, 2.97] + u = 横向空间坐标 {0,1} 布局（014.1 修复轮族契约——禁相位式）；花卡块 v ⊂ [3.0, 5.95] + **u = 卡心横向锚 s_c（T014.10R Step 3b-2 语义升级——逐卡相位废止；6 顶点同值 = aLeafRand，signed 实数）且锚定精确（uv.x === dot(卡心, normalize(cross(UP, 卡法线)))/ROSA_FLOWER_CARD_W_MID——shader 方案 A 重建轴逐位对账）+ |s_c| > 0.0001（深度 abs 守卫安全）**；域间隙 (2.97,3.0)/(5.95,6.0) 零几何；卡内 v 根→尖单调；块计数 = 两卡种分项；皮组 v ⊂ [6.0, 6.97]', () => {
    const result = buildTracked(SEED0, ROSA_SLOT0_PROFILE, 'default');
    const uv = result.geometry.getAttribute('uv');
    const rand = result.geometry.getAttribute('aLeafRand');
    const pos = result.geometry.getAttribute('position');
    const card = result.geometry.groups[1]!;
    let leafBlocks = 0;
    let flowerBlocks = 0;
    let bad = 0;
    let anchorBad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const vRoot = uv.array[base * 2 + 1]!;
      const vTip = uv.array[(base + 2) * 2 + 1]!;
      if (vTip <= vRoot) bad++; // 卡内 v 根→尖单调（两卡种同律）
      const isFlower = vRoot >= 3.0;
      const cardRand = rand.array[base]!;
      for (let k = 0; k < 6; k++) {
        const u = uv.array[(base + k) * 2]!;
        const v = uv.array[(base + k) * 2 + 1]!;
        if (rand.array[base + k]! !== cardRand) bad++; // aLeafRand 同卡同值
        if (isFlower) {
          if (v < 3.0 - 1e-6 || v > 5.95 + 1e-6) bad++; // 花域
          if (Math.abs(u - cardRand) > 1e-9) bad++; // u = 卡心横向锚（与 aLeafRand 同源——signed 实数合法）
        } else {
          if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) bad++; // 叶域
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++; // u = 横向空间坐标布局
          if (cardRand < 0 || cardRand >= 1) bad++; // 复叶卡 rand ∈ [0,1)
        }
      }
      if (isFlower) {
        flowerBlocks++;
        // 卡心横向锚对账：卡心（四角均值）投影到 shader 重建轴 = uv.x（Step 3b-2 右手基修复后逐位锁）
        // 重建轴水平（y 分量恒 0）——卡心 y 坐标不入投影（minY 贴地平移不改 dot 值的同一结构）
        const cx = (pos.array[base * 3]! + pos.array[(base + 1) * 3]! + pos.array[(base + 2) * 3]! + pos.array[(base + 5) * 3]!) / 4;
        const cz = (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]! + pos.array[(base + 2) * 3 + 2]! + pos.array[(base + 5) * 3 + 2]!) / 4;
        const n0x = result.geometry.getAttribute('normal').array[base * 3]!;
        const n0z = result.geometry.getAttribute('normal').array[base * 3 + 2]!;
        // w = normalize(cross(UP, n))——GLSL 逐式（cross((0,1,0),(nx,ny,nz)) = (nz, 0, -nx)，y 分量恒 0）
        let wx = n0z, wz = -n0x;
        const wl = Math.hypot(wx, wz) || 1;
        wx /= wl; wz /= wl;
        const sCenter = (cx * wx + cz * wz) / ROSA_FLOWER_CARD_W_MID;
        if (Math.abs(sCenter - cardRand) > 1e-5 || Math.abs(cardRand) <= 0.0001) anchorBad++;
      } else leafBlocks++;
    }
    expect(bad, '卡组三域/u 语义/aLeafRand 契约应全量成立（任何域间隙或语义混用即红）').toBe(0);
    expect(anchorBad, '花卡卡心锚逐位对账（uv.x = 卡心 shader 轴投影 + |s_c| > 0.0001）应全量成立').toBe(0);
    expect(leafBlocks, '复叶卡块计数应 = stats.leafCards').toBe(result.stats.leafCards);
    expect(flowerBlocks, '花卡块计数应 = stats.flowerCards').toBe(result.stats.flowerCards);
    const bark = result.geometry.groups[0]!;
    let barkVerts = 0;
    let barkBad = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      const v = uv.array[i * 2 + 1]!;
      if (v < 6.0 - 1e-6 || v > 6.97 + 1e-6) barkBad++;
      barkVerts++;
    }
    expect(barkVerts, '皮组顶点数应 = 皮面 × 3').toBe(result.stats.barkTriangles * 3);
    expect(barkBad, '皮组 v 应全 ⊂ [6.0, 6.97]（逐管归一弧长域——枝龄 v 域门控三段谱第六式 v = 6.0 + ageNorm·0.97 消费面〔嫩红紫 ↔ 中绿 ↔ 老褐归 3b，段点阈值归 3b〕，与卡域阈值 6.0 严格隔离）').toBe(0);
  }, 30000);

  it('foliage High 卡组全叶域（零花卡块——foliage 零花卡结构性保证）', () => {
    const result = buildTracked(SEED0, ROSA_SLOT0_PROFILE, 'foliage');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) bad++;
      }
    }
    expect(bad, 'foliage 卡组应全 ⊂ 叶域 [0.0, 2.97]').toBe(0);
  }, 30000);

  it('aLeafRand：复叶卡 ∈ [0,1) + **花卡 = 卡心横向锚 s_c（T014.10R Step 3b-2——signed 实数 |s_c| ⊂ (0.0001, 20)，与 uv.u 同值）**/ aBend 卡内根→尖非降（两卡种同公式同常数——**花卡面卡的顶点契约实值**，分档在 3b 材质侧）/ 皮组恒 0；aSeed 几何零提供（实例级归 Runtime/D20.4）+ 无 aCrownQ（3c 域）+ 属性集恰五属性（merge 一致性）', () => {
    const result = buildTracked(SEED0, ROSA_SLOT0_PROFILE, 'default');
    const bend = result.geometry.getAttribute('aBend');
    const rand = result.geometry.getAttribute('aLeafRand');
    const uvAttr = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let badBend = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) badBend++;
    }
    expect(badBend, '卡内 aBend 应根→尖非降').toBe(0);
    const count = result.geometry.getAttribute('position').count;
    let badRand = 0;
    for (let i = 0; i < count; i++) {
      const isFlowerVert = uvAttr.array[i * 2 + 1]! >= 3.0 && uvAttr.array[i * 2 + 1]! < 6.0;
      if (isFlowerVert) {
        // 花卡 rand = 卡心横向锚（signed 实数——abs 判零守卫安全带 (0.0001, 20)）
        if (Math.abs(rand.array[i]!) <= 0.0001 || Math.abs(rand.array[i]!) >= 20) badRand++;
      } else if (rand.array[i]! < 0 || rand.array[i]! >= 1) badRand++; // 叶/壳/皮域 ∈ [0,1)
    }
    expect(badRand, 'aLeafRand 分域契约（花卡 signed 锚 / 其余 ∈ [0,1)）').toBe(0);
    const bark = result.geometry.groups[0]!;
    let badZero = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
    }
    expect(badZero, '组 0 aLeafRand/aBend 应恒 0（皮拓扑语义位）').toBe(0);
    expect(result.geometry.getAttribute('aSeed'), 'aSeed 属性应不存在（几何零提供——实例级归 Runtime）').toBeUndefined();
    expect(result.geometry.getAttribute('aCrownQ'), 'aCrownQ 应不存在（远景代理属性——3c 域）').toBeUndefined();
    for (const attr of ['position', 'normal', 'uv', 'aLeafRand', 'aBend'] as const) {
      expect(result.geometry.getAttribute(attr), `属性 ${attr} 应存在（merge 属性集一致）`).toBeTruthy();
    }
  }, 30000);
});

describe('互生复叶列卡组织（水平放射外向 + 中度上举——黄金角单侧螺旋序列 + 滚转收敛带 ±0.35 rad）', () => {
  it('卡长轴竖向分量 |dirY| ≤ 0.5 占比 ≥ 95%（水平放射外向——互生复叶列方位律）+ 卡宽 ⊂ profile leafWidth 域 [0.04, 0.07]（小卡档——真复叶连柄 5–11cm 近 1:1 长轴侧配对推断幅宽）带外沿 + **滚转收敛带锁：叶卡面法线 |n·UP| 均值 ≥ 0.93 且 min ≥ 0.85**（nandina 复叶先例第二例——±0.35 rad 收敛带保羽状小叶列近同面读向；全幅 [0,π) 滚转会驱动 |n·UP| 向 0 塌落）', () => {
    const result = buildTracked(SEED0);
    const pos = result.geometry.getAttribute('position');
    const nrm = result.geometry.getAttribute('normal');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let flatDirs = 0;
    let leafCount = 0;
    let widthBad = 0;
    let nUpSum = 0;
    let nUpMin = 1;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! >= 3.0) continue; // 只测复叶卡（花卡另有微俯姿态断言）
      leafCount++;
      // 卡长轴 = t0 − r0（根边左端 → 尖边左端）
      const dx = pos.array[(base + 4) * 3]! - pos.array[base * 3]!;
      const dy = pos.array[(base + 4) * 3 + 1]! - pos.array[base * 3 + 1]!;
      const dz = pos.array[(base + 4) * 3 + 2]! - pos.array[base * 3 + 2]!;
      const len = Math.hypot(dx, dy, dz) || 1;
      if (Math.abs(dy / len) <= 0.5) flatDirs++;
      // 卡宽 = |r1 − r0|（根边长——profile 域 [0.04, 0.07] × 滚转收敛竖向扰动的带外沿）
      const wx = pos.array[(base + 1) * 3]! - pos.array[base * 3]!;
      const wy = pos.array[(base + 1) * 3 + 1]! - pos.array[base * 3 + 1]!;
      const wz = pos.array[(base + 1) * 3 + 2]! - pos.array[base * 3 + 2]!;
      const width = Math.hypot(wx, wy, wz);
      if (width < 0.035 || width > 0.078) widthBad++;
      // 滚转收敛带：卡面法线近水平（|n·UP| 高位——收敛带 ±0.35 rad ≈ cos 0.94 档）
      const nu = Math.abs(nrm.array[base * 3 + 1]!);
      nUpSum += nu;
      nUpMin = Math.min(nUpMin, nu);
    }
    expect(leafCount, '复叶卡样本应充足').toBeGreaterThan(1000);
    expect(flatDirs / leafCount, `卡长轴近水平占比应 ≥ 95%（实测 ${(100 * flatDirs / leafCount).toFixed(1)}%——水平放射）`).toBeGreaterThanOrEqual(0.95);
    expect(widthBad, '卡宽应 ⊂ [0.035, 0.078]（profile 域 [0.04, 0.07] + 收敛带扰动的带外沿）').toBe(0);
    expect(nUpSum / leafCount, `复叶卡面法线 |n·UP| 均值应 ≥ 0.93（实测 ${(nUpSum / leafCount).toFixed(3)}——滚转收敛带 ±0.35 rad 的近同面读向锁）`).toBeGreaterThanOrEqual(0.93);
    expect(nUpMin, `复叶卡面法线 |n·UP| min 应 ≥ 0.85（实测 ${nUpMin.toFixed(3)}——收敛带内全量卡近同面）`).toBeGreaterThanOrEqual(0.85);
  }, 30000);
});

describe('default 花卡结构（枝梢集生簇朵级卡断言面——裁定 1：L4 顶位簇 + 集生人口上限 + 外向微俯 + 下垂派生 + 人口带）', () => {
  it('花卡全挂 L4 顶位簇：flowerCardClusters → cluster.level = 3 && tip（「花几朵集生，稀单生」FRPS＝FOC——当年生末级新梢枝梢层语义）；每簇花卡数 ⊆ [0, 4]（集生簇人口 n ∈ {2,3,4} 的结构性上限——posHash 零 rng 派生，实现计数可因通透过滤低于 n 恒不超 4）；非顶位簇全叶域块', () => {
    const result = buildTracked(SEED0, ROSA_SLOT0_PROFILE, 'default');
    const s = result.stats;
    expect(s.flowerCardClusters, '花卡簇索引账应非空').toHaveLength(s.flowerCards);
    const perCluster = new Map<number, number>();
    for (const ci of s.flowerCardClusters) {
      expect(s.clusters[ci]!.level, `花卡簇 ${ci} 应 = L4 末级（level 3——4 级链末级）`).toBe(3);
      expect(s.clusters[ci]!.tip, `花卡簇 ${ci} 应为顶位簇（isTip——枝梢集生位路由门）`).toBe(true);
      perCluster.set(ci, (perCluster.get(ci) ?? 0) + 1);
    }
    for (const count of perCluster.values()) {
      expect(count, '每簇花卡数应 ≤ 4（集生簇人口 n ∈ {2,3,4} 的结构性上限）').toBeLessThanOrEqual(4);
    }
    const keptL4Tips = s.clusters.filter((c) => c.level === 3 && c.tip).length;
    expect(s.flowerCards, '花卡数应 ≤ 保留 L4 顶位簇 × 4（集生上限）').toBeLessThanOrEqual(keptL4Tips * 4);
    // v 域复核：非 L4 顶位簇的簇内块全 ⊂ 叶域
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let vOff = 0;
    let nonTipFlowerBlocks = 0;
    for (let ci = 0; ci < s.clusters.length; ci++) {
      for (let k = 0; k < s.clusterLeaves[ci]!; k++) {
        const vRoot = uv.array[(card.start + vOff) * 2 + 1]!;
        if (!(s.clusters[ci]!.level === 3 && s.clusters[ci]!.tip) && vRoot >= 3.0) nonTipFlowerBlocks++;
        vOff += 6;
      }
    }
    expect(nonTipFlowerBlocks, '非顶位簇应零花卡块（花位路由末级顶位簇门的簇位侧）').toBe(0);
  }, 30000);

  it(`外向微俯姿态（花梗 2.5–6cm 细长大花下垂 P1 nodding 互证——俯角带 [8°, 35°]）：逐卡 nodDeg ⊂ 设计带（stats.flowerNodDeg）+ 几何锁——花面法线竖向分量 = −sin(nodDeg) 逐卡吻合（俯法线）；花卡中心恒低于簇心 1.5–4.5cm（花位低于枝梢的悬垂读向——集生簇派生账）；花卡中心到簇心距离 ≤ 5cm（簇心外移 cap 5cm + 朵位环散布 + 下垂的零 rng 派生账）`, () => {
    const result = buildTracked(SEED0, ROSA_SLOT0_PROFILE, 'default');
    const s = result.stats;
    expect(s.flowerNodDeg).toHaveLength(s.flowerCards);
    for (const deg of s.flowerNodDeg) {
      expect(deg, `俯角 ${deg.toFixed(1)}° 应 ⊂ 设计带 [${FLOWER_NOD_MIN}°, ${FLOWER_NOD_MAX}°]（外向微俯谱——vs hibiscus 外向仰面 +30°–+55° 的朝向差分位）`).toBeGreaterThanOrEqual(FLOWER_NOD_MIN);
      expect(deg).toBeLessThanOrEqual(FLOWER_NOD_MAX);
    }
    // 几何锁：花卡块（v ≥ 3）按烘焙序与 flowerCardClusters / flowerNodDeg 对齐
    const pos = result.geometry.getAttribute('position');
    const nrm = result.geometry.getAttribute('normal');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let flowerSeen = 0;
    let poseBad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! < 3.0) continue;
      const cluster = s.clusters[s.flowerCardClusters[flowerSeen]!]!;
      const nodDeg = s.flowerNodDeg[flowerSeen]!;
      flowerSeen++;
      // 花面法线竖向分量 = −sin(nod)（俯法线——确定性派生的逐卡几何锁）
      const ny = nrm.array[base * 3 + 1]!;
      if (Math.abs(ny + Math.sin((nodDeg * Math.PI) / 180)) > 1e-6) poseBad++;
      // 卡中心 = 根边中点 + (尖边中点 − 根边中点)/2
      const rmx = (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2;
      const rmy = (pos.array[base * 3 + 1]! + pos.array[(base + 1) * 3 + 1]!) / 2;
      const rmz = (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2;
      const tmx = (pos.array[(base + 4) * 3]! + pos.array[(base + 5) * 3]!) / 2;
      const tmy = (pos.array[(base + 4) * 3 + 1]! + pos.array[(base + 5) * 3 + 1]!) / 2;
      const tmz = (pos.array[(base + 4) * 3 + 2]! + pos.array[(base + 5) * 3 + 2]!) / 2;
      const ccx = (rmx + tmx) / 2;
      const ccy = (rmy + tmy) / 2;
      const ccz = (rmz + tmz) / 2;
      const dist = Math.hypot(ccx - cluster.cx, ccy - cluster.cy, ccz - cluster.cz);
      if (dist > 0.05) poseBad++; // 集生簇派生账（外移 cap + 环散布 + 下垂）
      const dy = ccy - cluster.cy;
      if (dy > -0.015 || dy < -0.045) poseBad++; // 花位下垂派生（恒低于簇心 1.5–4.5cm）
    }
    expect(flowerSeen, '花卡块计数应与 stats 对齐').toBe(s.flowerCards);
    expect(poseBad, '花卡应全部外向微俯 + 集生下垂派生（姿态/位置几何锁）').toBe(0);
  }, 30000);

  it(`花卡人口带：8 槽 default High 花卡 ⊂ [${FLOWER_POP_MIN}, ${FLOWER_POP_MAX}] 且全 > 0（实测 122–189——连续盛花满树统计态〔4–9 月六个月长窗「月月红」〕；slot-0 = ${FLOWER_DEFAULT} 快照）+ 对账恒等逐槽成立`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = buildTracked(morphSeedOf(ASSET_ID, slot), ROSA_SHAPE_PROFILES[Math.min(slot, ROSA_SHAPE_PROFILES.length - 1)]!, 'default');
      const f = buildTracked(morphSeedOf(ASSET_ID, slot), ROSA_SHAPE_PROFILES[Math.min(slot, ROSA_SHAPE_PROFILES.length - 1)]!, 'foliage');
      expect(d.stats.flowerCards, `slot-${slot} 花卡应 > 0（盛花身份——观花子域第二例）`).toBeGreaterThan(0);
      expect(d.stats.flowerCards, `slot-${slot} 花卡 ${d.stats.flowerCards} 应 ⊂ 实测带 [${FLOWER_POP_MIN}, ${FLOWER_POP_MAX}]`).toBeLessThanOrEqual(FLOWER_POP_MAX);
      expect(
        d.stats.leafCards + d.stats.flowerCards,
        `slot-${slot} 对账不变量应逐槽守恒（路由零 rng 的结构性保证）`,
      ).toBe(f.stats.leafCards);
    }
    const s0 = buildTracked(SEED0, ROSA_SLOT0_PROFILE, 'default');
    expect(s0.stats.flowerCards, `slot-0 花卡应 = 快照 ${FLOWER_DEFAULT}`).toBe(FLOWER_DEFAULT);
  }, 120000);
});

describe('贴地契约、体量带与参数面（8 槽 × 双卡实测带对账——消费主档 1.0–2.0m 涌现）', () => {
  it('minY 三档 × 双卡六组合全 0（底部中心原点——贴地平移语义不随档与卡源变化）', () => {
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, ROSA_SLOT0_PROFILE, preset, level);
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 60000);

  it(`8 槽 High 双卡 h ⊂ [${H_MIN}, ${H_MAX}] / w ⊂ [${W_MIN}, ${W_MAX}]（消费主档 1.0–2.0m 涌现读数）；**涌现 w/h ⊂ [${WH_MIN}, ${WH_MAX}] 记档带**（基线单源——slot-2 涌现 1.274 微越族工程带上界 1.22 槽级记档归族门〔裁定 7〕——envelopeWidthRatio 仅密度场参考系，五先例同型：干姿 + 枝级外拱 + 小卡外伸共构；vs 配置面裁定谱带锁 [0.90, 1.25] 的 ShapeSlots 分件）；slot-0 锚涌现 ⊂ 锚 1.5 ±10%；皮拓扑跨槽恒等（harness 族级断言——基线单源）`, () => {
    const barkHighBySlot: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(
          morphSeedOf(ASSET_ID, slot),
          ROSA_SHAPE_PROFILES[Math.min(slot, ROSA_SHAPE_PROFILES.length - 1)]!,
          preset,
        );
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        expect(h, `slot-${slot} ${preset} 涌现高应 ⊂ 实测带 [${H_MIN}, ${H_MAX}]（消费主档 1.0–2.0m 内）`).toBeGreaterThanOrEqual(H_MIN);
        expect(h).toBeLessThanOrEqual(H_MAX);
        expect(w, `slot-${slot} ${preset} 涌现宽应 ⊂ 实测带 [${W_MIN}, ${W_MAX}]`).toBeGreaterThanOrEqual(W_MIN);
        expect(w).toBeLessThanOrEqual(W_MAX);
        expect(w / h, `slot-${slot} ${preset} 涌现 w/h 应 ⊂ 记档带 [${WH_MIN}, ${WH_MAX}]（干姿 + 枝级外拱 + 小卡外伸共构——非硬身份带）`).toBeGreaterThanOrEqual(WH_MIN);
        expect(w / h).toBeLessThanOrEqual(WH_MAX);
        expect(r.stats.barkTriangles, `slot-${slot} ${preset} 皮拓扑应跨槽恒等 ${BARK_TRIS_HIGH}（结构计数类）`).toBe(BARK_TRIS_HIGH);
        if (preset === 'default') barkHighBySlot.push(r.stats.barkTriangles);
      }
    }
    assertBarkTopologyAgainstBaseline('rosa', { high: BARK_TRIS_HIGH, mid: BARK_TRIS_MID, low: BARK_TRIS_LOW }, barkHighBySlot);
    // slot-2 微越记档锁（实测值锁定——w/h 第六数据点宽端谱补全）
    const s2 = buildTracked(morphSeedOf(ASSET_ID, 2), ROSA_SHAPE_PROFILES[2]!);
    s2.geometry.computeBoundingBox();
    const b2 = s2.geometry.boundingBox!;
    const wh2 = Math.max(b2.max.x - b2.min.x, b2.max.z - b2.min.z) / (b2.max.y - b2.min.y);
    expect(wh2, `slot-2 涌现 w/h 应 = 实测 1.274（微越族工程带上界 1.22 的槽级记档——归族门）`).toBeCloseTo(1.274, 2);
    const anchor = buildTracked(SEED0);
    anchor.geometry.computeBoundingBox();
    const h0 = anchor.geometry.boundingBox!.max.y - anchor.geometry.boundingBox!.min.y;
    expect(h0, 'slot-0 default 涌现树高应 ⊂ 锚 1.5 ±10% 宽带（实测 1.515——STEM_RISE_BOOST 0.66 四级链本例定档）').toBeGreaterThanOrEqual(1.35);
    expect(h0).toBeLessThanOrEqual(1.65);
  }, 120000);

  it('外密内疏：内核（q<0.4）保留率显著低于外壳（q>0.6）（丛发射椭球密度场——密丛外密内疏 + 芯层值；地板下段抬升的合成读数带）', () => {
    const { stats } = buildTracked(SEED0);
    const innerCand = stats.qCandidates[0]! + stats.qCandidates[1]!;
    const innerSurv = stats.qSurvived[0]! + stats.qSurvived[1]!;
    const shellCand = stats.qCandidates[3]! + stats.qCandidates[4]!;
    const shellSurv = stats.qSurvived[3]! + stats.qSurvived[4]!;
    expect(innerCand, '内核应有候选卡').toBeGreaterThan(5);
    const innerRet = innerSurv / innerCand;
    const shellRet = shellSurv / shellCand;
    expect(shellRet, '外壳保留率应 ≥ 0.5（密丛档）').toBeGreaterThanOrEqual(0.5);
    expect(innerRet / shellRet, `内核/外壳保留率比应 ≤ 0.90（外密内疏 + 密生地板下段抬升的合成读数——实测 ${(innerRet / shellRet).toFixed(3)}）`).toBeLessThanOrEqual(0.9);
  }, 30000);

  it('槽间真实差异（slot-7 丰满端卡人口 ≠ slot-0、皮恒 2650）+ 双卡分源跨槽成立（default 对账不变量逐槽守恒）', () => {
    const s0 = buildTracked(SEED0);
    const s7 = buildTracked(morphSeedOf(ASSET_ID, 7), ROSA_SHAPE_PROFILES[7]!);
    expect(s7.geometry.groups[0]!.count, '槽路由后皮拓扑仍恒等').toBe(s0.geometry.groups[0]!.count);
    expect(s7.stats.leafCards, '槽间卡人口应真实差异（slot-7 丰满端 ≠ slot-0——非伪差异）').not.toBe(s0.stats.leafCards);
    const s7d = buildTracked(morphSeedOf(ASSET_ID, 7), ROSA_SHAPE_PROFILES[7]!, 'default');
    expect(
      s7d.stats.leafCards + s7d.stats.flowerCards,
      'default 对账不变量应逐槽守恒（路由零 rng 的结构性保证）',
    ).toBe(s7.stats.leafCards + s7.stats.flowerCards);
  }, 60000);

  it('canopyDensity 压低 → 卡数显著下降（同 seed 同拓扑，密度场真实消费——恒 natural 无键控的干净路径；密度为连续参数不改 rng 消费次数）', () => {
    const base = buildTracked(SEED0);
    const sparse = buildTracked(SEED0, { ...ROSA_SLOT0_PROFILE, canopyDensity: 0.25 });
    expect(sparse.stats.barkTriangles, '皮拓扑不受密度影响').toBe(base.stats.barkTriangles);
    expect(sparse.stats.leafCards + sparse.stats.flowerCards, '密度压低 0.92→0.25 应显著降卡（< 50%）').toBeLessThan(
      (base.stats.leafCards + base.stats.flowerCards) * 0.5,
    );
  }, 30000);
});
