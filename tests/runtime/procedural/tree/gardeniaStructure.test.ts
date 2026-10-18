/**
 * tests/runtime/procedural/tree/gardeniaStructure.test.ts —— 栀子常绿密圆冠
 * 多干密丛骨架结构真实性测试（T014.10 Step 2 + 3a；**族级断言走
 * shrubFamilyHarness**——rng 六组合恒等 / 皮面三档 + 跨槽 / 确定性 / 双卡互异
 * 守恒期望值唯一源 = docs/procedural-assets/baselines/shrub-engineering-
 * baseline.json 的 gardenia 成员行〔本资产 Step 3a 探针实测 2026-10-15 回填
 * ——数值零发明〕；**灌木族第十成员 + 族内观花子域第六例 + 茜草科灌木首例
 * 〔第十科〕+ 观花子域白花首例 + 初夏花轴首例〔5–7 月主窗——第六式〕+ 观花
 * 侧白→乳黄转色首例〔人口层时序场归 3b 键控——几何只给卡位〕+ 挂点第六式
 * 「枝顶×单朵×短梗」〔L4 顶位簇 isTip + q≥0.72 外冠壳门 + 候选末 1 位 j =
 * K−1 = 8 路由——朵人恒 1〕+ 对列革质叶卡第三例〔euonymus 首例 + viburnum
 * 第二例——decussate 对生对 + 顶位 j8 单叶〕+ 枝龄两段门控第十式（嫩绿 ↔
 * 老灰-灰白——两段谱无中段）+ 定稿后第八纯消费成员 + 双卡 default 盛花 ∥
 * foliage 纯叶（**置换守恒型**——卡序惯例第六例）的断言面**）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildGardeniaGeometry 消费扩展 stats；
 * 资产入口契约〔asset_shrub_gardenia.asset，收尾 Step 对账〕的几何面归本件
 * + Lod 分件；**双卡 schema 封闭锁已在 gardeniaShapeSlots（Step 2 交付）——
 * 本件不复制**）：
 * - 确定性：同 seed + 同 profile + 同 preset 两次构建 → 全属性逐位相等、stats
 *   全等（default/foliage 双卡各锁）；profile 缺省 = slot-0 显式传入逐位一致；
 * - **双卡 rng 消费恒等（profile 模块头设计①②③的测试锁）**：slot-0 三档 ×
 *   双卡六组合 rng 消费次数全等 **36405**（基线单源——骨架/干/枝/簇位/对列
 *   叶位/花位候选生成全程不读 preset；档位只改发射、省略不省略消费；**枝顶
 *   单生花位派生零 rng**〔朵人恒 1——外向基向/仰角谱/短梗下移/单朵散布全为
 *   posHash 确定性散列〕）；
 * - **常绿密圆冠多干密丛骨架（4 级链 + 首过渡近地面密丛段）**：干数 =
 *   basalStemCount 6、originR ≤ basalOriginRadius×域上界树高、方位全圆覆盖、
 *   rank 长度势差首干 > 末干；干倾角 ⊂ [8°, 15°] **密圆冠谱**（rosa 5–13°
 *   直立圆整 ↔ 杜鹃 7–14° 开张 ↔ 山茶 9–16° 密圆冠 M14 之间的 M8 档）+
 *   中干径 Ø ⊂ [0.95, 1.5]cm（多干细干工程干径档 ~1–2cm 带内——探针定档
 *   STEM_BASE_R 0.0040）；**首过渡双挂点**（ts [0.18, 1.0]——0.18 近地面密丛
 *   段 + 1.0 延伸延续枝不记侧位）：l1AttachYs 恰 6 位、挂点 Y ≥ 0.10×干长、
 *   首位组 ⊂ (0.06, 0.17)×涌现树高（族谱系锚在 ts[0]：euonymus 0.14–0.18
 *   近地面带内）；枝级展开 **[6, 12, 24, 48, 96]**（4 级链 2/2/2/2——**过渡
 *   索引 level+1** 的算术锁）+ 各级平均起径严格递减；末两级（L3/L4）簇位实挂
 *   + 簇账守恒（保留 312〔L3 144 全保留 + L4 168——顶位簇 L3 48 / L4 78〕+
 *   剔除 120 = 簇位 432）；簇中心 = 挂点位（贴枝）；簇间间隙 ≥
 *   clusterMinSeparation 下界；**沿枝全枝散生读向**（L3/L4 簇位全落 t ≥
 *   clusterInnerStart 中段带——「叶对生全枝」vs 杜鹃枝端簇生）；
 * - **双卡骨架一致性与分源（D19.2 presetSplitsGeometry——骨架共享 rng 恒等）**：
 *   皮组 X/Z 逐位相等 + Y 恒差单一贴地平移常量 + 簇位/通道/候选/通透账全等
 *   （**皮 3180 跨卡恒等**——bark 不读 preset 的结构性保证）；卡组分源生效
 *   （default 对列叶 1891 + 花 14 = foliage 全对列叶 1905——**1:1 置换守恒**：
 *   对账不变量 foliage.leafCards = default.leafCards + default.flowerCards +
 *   default 叶卡 XZ 逐位 ⊂ foliage 叶卡集〔同存活集 + 零 rng 路由〕）；foliage
 *   恒零花卡（结构性保证）；
 * - **枝顶单生花卡结构（挂点第六式断言面——本资产身份核心）**：花卡全挂 L4
 *   顶位簇（flowerCardClusters → cluster level = 3 且 tip = true——「通常单朵
 *   生于枝顶」FRPS＝"Flower solitary, terminal" FOC 双志书）；花面仰角 ⊂
 *   [+30°, +55°]（外向仰面自 hibiscus——裁定 3；posHash 零 rng 派生）；花卡
 *   人口 8 槽 ⊂ [5, 30] 全 > 0（slot-0 = 14——株级疏布：hab1 同开 2 + 数蕾
 *   统计态）；**Mid 花卡 = High 花卡恒等**（j = K−1 = 8 ⊂ Mid 掩码 j%2<1
 *   偶数集 = 花身份 Mid 延续第六例——朵人恒 1 的结构性保证）；
 * - **对列卡组织（euonymus 同语言第三成员——decussate 对生对 + 顶位 j8）**：
 *   等 r̂ 相邻对 = 对生对口径（对内反向率 ≥ 95%——对生对正对 180°）+ 对间
 *   |dot| 均值 ≤ 0.5（交互 90° 方位谱非随机）+ 卡根位自簇心径向组织 ⊂ [0.3,
 *   1.8]×簇半径 + **顶位单叶沿枝切向延伸**（满员簇末位卡长轴与簇切向同向
 *   ——「枝顶延伸位」读向）；
 * - 组序恰 2（D15：皮 0 / 卡 1）+ 皮拓扑三档快照 3180/876/492（Mid = 基盖+
 *   基干+L1+L2〔L3/L4 不发射 + 隔 1 抽 1〕/ Low = 基盖+基干+L1）+ 组账守恒；
 * - **uv 三域契约（冻结接口 2）**（族规范第九→第十数据点——域阈值 3.0 / 6.0
 *   ）：卡组按 v 分流——对列叶卡块 v ⊂ [0.0, 2.97] 且 u = 横向空间坐标 {0,1}
 *   布局（014.1 修复轮族契约——禁相位式）；**花卡块 v ⊂ [3.0, 5.95] 且 u =
 *   卡心横向锚 s_c（T014.10R Step 2 语义升级——原逐卡相位废止；6 顶点同值 =
 *   aLeafRand〔signed 实数〕，锚定 = dot(卡心, 右手基宽轴)/W_MID 与 3b 方案 A
 *   重建轴逐位对账）**；域间隙 (2.97,3.0)/(5.95,6.0) 零几何；卡内 v 根→尖
 *   单调；皮组 v ⊂ [6.0, 6.97]（逐管归一弧长——**枝龄 v 域门控两段谱第十式
 *   **：嫩端绿 ↔ 老端灰-灰白，色锚 ANCHORS.twig/oldStem 单源、段点阈值归 3b
 *   + 底盖带中位）；顶点属性 aLeafRand/aBend 契约 + aSeed 零提供 + 属性集恰五；
 * - 贴地与体量：minY 六组合全 0；8 槽 High 双卡 h ⊂ [0.95, 1.96] / w ⊂
 *   [1.02, 2.0]（体量工程主窗 [0.6, 2.0]m 涌现读数——M8 小灌木档观花第三例
 *   ）；**涌现 w/h ⊂ [0.85, 1.20] ⊆ 族工程带 [0.74, 1.22]**（三轮收档回调
 *   后——树高补偿 + 枝级垂直化 + 干外拱收档，见基线 note-gardenia-budget）
 *   ；slot-0 锚涌现 ⊂ 锚 1.3 ±10%；外密内疏（内核/外壳保留率比 ≤ 0.90）；
 *   槽间真实差异（slot-7 ≠ slot-0、皮恒 3180）；canopyDensity 压低 → 卡数
 *   显著下降（密度场真实消费——**花卡人口随密度场**〔j8 同流存活〕）。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildGardeniaGeometry } from '../../../../src/runtime/procedural/tree/gardenia/gardeniaGeometry';
import type { GardeniaGeometryResult } from '../../../../src/runtime/procedural/tree/gardenia/gardeniaGeometry';
import {
  GARDENIA_FLOWER_CARD_W_MID,
  GARDENIA_FLOWER_SHELL_Q,
} from '../../../../src/runtime/procedural/tree/gardenia/gardeniaGeometry';
import {
  GARDENIA_SHAPE_PROFILES,
  GARDENIA_SLOT0_PROFILE,
} from '../../../../src/runtime/procedural/tree/gardenia/gardeniaShapeProfile';
import type { GardeniaCardPresetId } from '../../../../src/runtime/procedural/tree/gardenia/gardeniaShapeProfile';
import {
  assertBarkTopologyAgainstBaseline,
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertRngLedgerAgainstBaseline,
  loadShrubBaseline,
} from '../../../support/procedural-tree/shrubFamilyHarness';

const ASSET_ID = 'asset_shrub_gardenia';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** 族级断言期望值唯一源 = 工程基线（本资产 Step 3a 探针实测回填成员行——rng
 *  六组合恒等 / 皮面三档经 shrubFamilyHarness 消费，本文件族级数值零硬编码） */
const shrubBaseline = loadShrubBaseline();
/** slot-0 rng 消费恒等数值（Step 3a 探针实测入基线 2026-10-15，包裹闭包逐调用
 *  计数——任何条件跳过消费都违约；**三档 × 双卡六组合恒等**：档位只改发射、
 *  preset 只进消费后映射——模块头设计①②③；跨槽/跨 seed 随保留簇数变化（通透
 *  roll 计数 = 候选数——家族机制） */
const RNG_CALLS_LOCK = shrubBaseline.rngLedger.members.gardenia!.rngConstantAcrossSixCombos;
/** 皮拓扑面数三档快照（槽间/卡源间恒等——结构性保证：High = 基盖 36 + 基干
 *  360 + L1 480 + L2 576 + L3 576 + L4 1152〔segs 5 档〕；Mid = 36 + 216 +
 *  240 + 384〔L3/L4 不发射 + 隔 1 抽 1〕；Low = 36 + 216 + 240〔基干 + L1
 *  极简管〕） */
const BARK_TRIS_HIGH = shrubBaseline.barkTopology.members.gardenia!.high;
const BARK_TRIS_MID = shrubBaseline.barkTopology.members.gardenia!.mid;
const BARK_TRIS_LOW = shrubBaseline.barkTopology.members.gardenia!.low;
/** slot-0 双卡分项快照（Step 3a 探针实测 2026-10-15——置换守恒型双卡：对列叶
 *  1891 + 花 14 = 全对列叶 1905） */
const LEAF_DEFAULT = 1891;
const FLOWER_DEFAULT = 14;
const LEAF_FOLIAGE = 1905;
/** slot-0 簇位快照（簇级距离抑制下 L3 144/144 全保留 + L4 168/288 中段收疏；
 *  其中顶位簇 L3 48 / L4 78〔**枝顶单生花位路由承接位**〕；随 seed 浮动属家族
 *  机制） */
const CLUSTERS_KEPT = 312;
const CLUSTERS_CULLED = 120;
const KEPT_L3 = 144;
const KEPT_L4 = 168;
const TIP_L3 = 48;
const TIP_L4 = 78;
/** 簇位拓扑总数（L3 48×3 + L4 96×3——4 级链下末两级 = L3/L4；childPlan 首过渡
 *  双挂点拓扑 2/2/2/2） */
const CLUSTER_SITES = 432;
/** slot-0 卡候选账（= 保留簇 312 × K9——簇位 rng 足额消费后丢弃的账目面） */
const CARD_CANDIDATES = 2808;
/** slot-0 通透账快照（双卡共读——骨架/通透不读 preset） */
const CHANNEL_REJECTS = 0;
const GRADIENT_REJECTS = 903;
/** 簇内 K（结构计数类：槽间/卡源间恒等——K9 对列革质中大卡 = 4 对生对〔j0–7〕
 *  + 顶位 1〔j8 花位/顶位单叶〕） */
const K_PER_CLUSTER = 9;
/** 花面仰角设计带（度，自水平向上——外向仰面自 hibiscus 30–55°：裁定 3；
 *  posHash 零 rng 派生；实测 slot-0 带 31.8–54.5） */
const FLOWER_TILT_MIN = 30;
const FLOWER_TILT_MAX = 55;
/** 8 槽 High 花卡人口带（实测 8–26——株级疏布〔hab1 同开 2 + 数蕾统计态〕：
 *  L4 顶位簇 × q≥0.72 门 × j8 存活的人口乘积；取整外沿锁） */
const FLOWER_POP_MIN = 5;
const FLOWER_POP_MAX = 30;
/** 8 槽涌现带（Step 3a 探针实测 2026-10-15〔三轮收档回调后〕：h 0.964–1.948 /
 *  w 1.034–1.988——取整外沿锁〔双卡同 bbox——置换守恒 ⇒ 花卡 1:1 置换不迁
 *  极值〕；**涌现 w/h 0.862–1.195 ⊆ 族工程带 [0.74, 1.22]**） */
const H_MIN = 0.95;
const H_MAX = 1.96;
const W_MIN = 1.02;
const W_MAX = 2.0;
const WH_MIN = 0.85;
const WH_MAX = 1.2;

const built: GardeniaGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile = GARDENIA_SLOT0_PROFILE,
  preset: GardeniaCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): GardeniaGeometryResult {
  const result = buildGardeniaGeometry(mulberry32(seed), profile, level, preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 确定性五属性表提取（冻结接口属性集——harness 确定性断言消费面） */
function attrArraysOf(result: GardeniaGeometryResult): Record<string, ArrayLike<number>> {
  const g = result.geometry;
  return {
    position: g.getAttribute('position').array as ArrayLike<number>,
    normal: g.getAttribute('normal').array as ArrayLike<number>,
    uv: g.getAttribute('uv').array as ArrayLike<number>,
    aLeafRand: g.getAttribute('aLeafRand').array as ArrayLike<number>,
    aBend: g.getAttribute('aBend').array as ArrayLike<number>,
  };
}

describe('确定性与双卡 rng 恒等（profile 模块头设计①②③——测试锁；置换守恒型双卡；族级断言走 shrubFamilyHarness）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等（default ∥ foliage 双卡各锁——harness 确定性断言）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const a = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, preset);
      const b = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, preset);
      assertBuildDeterminism(`gardenia/${preset}`, { attrArrays: attrArraysOf(a), stats: a.stats }, { attrArrays: attrArraysOf(b), stats: b.stats });
    }
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildGardeniaGeometry(mulberry32(SEED0));
    const b = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE);
    built.push(a);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 × 三档 rng 消费六组合恒等（基线单源 ${RNG_CALLS_LOCK}——骨架/干/簇位/对列叶位候选生成不读 preset + 档位只改发射；真流包裹闭包逐调用计数，任何条件跳过消费都违约；枝顶单生花位派生〔外向基向/仰角谱/短梗下移/单朵散布〕全为 posHash 零 rng——朵人恒 1 的 rng 侧锁）`, () => {
    const rngCalls: Record<string, number> = {};
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        buildGardeniaGeometry(
          () => {
            calls++;
            return stream();
          },
          GARDENIA_SLOT0_PROFILE,
          level,
          preset,
        ).geometry.dispose();
        rngCalls[`${level}/${preset}`] = calls;
      }
    }
    assertRngLedgerAgainstBaseline('gardenia', rngCalls);
  }, 60000);

  it(`GARDENIA_FLOWER_CARD_W_MID 冻结导出 = 0.065（花卡宽域 0.05–0.08 单域直取中值——花径工程主域 5–8cm 近 1:1；3b 方案 A 横向归一分母单源，禁双写）+ GARDENIA_FLOWER_SHELL_Q = 0.72（外冠壳路由门——门语义消费沿承，不重估阈值）`, () => {
    expect(GARDENIA_FLOWER_CARD_W_MID).toBeCloseTo(0.065, 6);
    expect(GARDENIA_FLOWER_CARD_W_MID, '冻结接口 2——派遣简报冻结命名与值').toBe((0.05 + 0.08) / 2);
    expect(GARDENIA_FLOWER_SHELL_Q, '冻结接口 1——q ≥ 0.72 门语义消费沿承〔杜鹃首例 + 山茶第二例后第三例〕').toBeCloseTo(0.72, 10);
  }, 30000);
});

describe('常绿密圆冠多干密丛骨架（4 级链 + 首过渡近地面密丛段：基盘发射 / 干姿密圆冠谱 / 近地面分枝 / 4 级链展开 / 末两级簇位 + 沿枝全枝散生读向）', () => {
  it('6 干基盘丛发射：干数 = basalStemCount 6、originR ≤ basalOriginRadius×域上界树高（0.05×1.37）、方位全圆覆盖（max 方位间隙 < π）、rank 长度势差首干 > 末干', () => {
    const { stats } = buildTracked(SEED0);
    const p = GARDENIA_SLOT0_PROFILE;
    expect(stats.stems, '干数应 = basalStemCount（多干密丛骨架的拓扑基）').toHaveLength(p.basalStemCount);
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

  it('干倾角 ⊂ [stemLeanMin, +span] = [8°, 15°] 且群内散布混合（hab1/hab2「数干自基部直立微拱、圆冠-丘状」密圆冠谱——rosa 5–13° 直立圆整 ↔ 杜鹃 7–14° 开张 ↔ 山茶 9–16° 密圆冠 M14 之间的 M8 档）+ 中干径 Ø ⊂ [0.95, 1.5]cm（多干细干工程干径档 ~1–2cm 带内——探针定档 STEM_BASE_R 0.0040；实测 slot-0 Ø 1.01–1.38）', () => {
    const { stats } = buildTracked(SEED0);
    const p = GARDENIA_SLOT0_PROFILE;
    let min = Infinity;
    let max = -Infinity;
    for (const s of stats.stems) {
      expect(s.leanDeg, `干倾角 ${s.leanDeg} 应 ⊂ 域 [${p.stemLeanMin}, ${p.stemLeanMin + p.stemLeanSpan}]`).toBeGreaterThanOrEqual(p.stemLeanMin);
      expect(s.leanDeg).toBeLessThanOrEqual(p.stemLeanMin + p.stemLeanSpan);
      min = Math.min(min, s.leanDeg);
      max = Math.max(max, s.leanDeg);
      expect(s.baseRadius * 2, `干基 Ø ${s.baseRadius * 2} 应 ⊂ [0.95, 1.5]cm（多干细干工程带 ~1–2cm——1.3m 档）`).toBeGreaterThanOrEqual(0.0095);
      expect(s.baseRadius * 2).toBeLessThanOrEqual(0.015);
    }
    expect(max - min, `干群倾角应散布混合（实测 ${min.toFixed(1)}–${max.toFixed(1)}）`).toBeGreaterThanOrEqual(
      p.stemLeanSpan * 0.25,
    );
  }, 30000);

  it('首过渡双挂点（ts [0.18, 1.0]——0.18 近地面密丛段 + 1.0 延伸延续枝不记侧位）：l1AttachYs 恰 6 位（每干 1 侧枝位——ts < 1 记账、干顶延伸枝属延伸语义非分枝位）、挂点 Y ≥ 0.10×干长、首位组 ⊂ (0.06, 0.17)×涌现树高（族谱系锚在 ts[0] = 0.18：euonymus 0.14–0.18 近地面带内——常绿密圆冠自地面起密生的下段实现位）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.l1AttachYs, '首过渡侧枝挂点应每干恰 1 位（ts 0.18——ts 1.0 延伸枝不记）').toHaveLength(GARDENIA_SLOT0_PROFILE.basalStemCount);
    const result = buildTracked(SEED0);
    result.geometry.computeBoundingBox();
    const h = result.geometry.boundingBox!.max.y - result.geometry.boundingBox!.min.y;
    for (let i = 0; i < result.stats.l1AttachYs.length; i++) {
      const y = result.stats.l1AttachYs[i]!;
      expect(y, `挂点 ${i} 应 > 0`).toBeGreaterThan(0);
      expect(y, `干 ${i} 分枝挂点 Y 应 ≥ 0.10×干长（弧长位 t 0.18 ± 0.05 抖动 × cos(lean 8–15°) 的竖向折损下沿）`).toBeGreaterThanOrEqual(
        0.1 * result.stats.stems[i]!.length,
      );
      expect(y / h, `挂点 ${i} 应 ⊂ (0.06, 0.17)×树高（近地面密丛段——实测 ${y.toFixed(3)}/${h.toFixed(3)} ≈ ${(y / h).toFixed(3)}）`).toBeGreaterThan(0.06);
      expect(y / h).toBeLessThan(0.17);
    }
  }, 30000);

  it('枝级展开 [6, 12, 24, 48, 96]（4 级链 2/2/2/2——首过渡双挂点拓扑 + **过渡索引 level+1** 的算术锁）+ 各级平均起径严格递减（主次分级可感知判据）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.levelBranches, '枝级展开应 = 6 干 × 2/2/2/2〔4 级链族默认〕').toEqual([6, 12, 24, 48, 96]);
    const radii = stats.levelMeanStartRadius;
    expect(radii).toHaveLength(5);
    for (let i = 0; i < 4; i++) {
      expect(radii[i]!, `级 ${i} 均起径应大于级 ${i + 1}`).toBeGreaterThan(radii[i + 1]!);
    }
    expect(radii[0]! / radii[1]!, '基干/L1 起径比应 ≥ 1.8（粗干细枝判据）').toBeGreaterThanOrEqual(1.8);
    expect(radii[0]! / radii[4]!, '基干/L4 起径比应 ≥ 5（末级梢枝）').toBeGreaterThanOrEqual(5);
  }, 30000);

  it(`末两级簇位（4 级链实例映射 = L3/L4）：cluster level 全 ⊂ {2, 3} 且两级均有实挂（实测 L3 ${KEPT_L3}/144 全保留 + L4 ${KEPT_L4}/288 中段收疏；顶位簇 L3 ${TIP_L3} / L4 ${TIP_L4}——**枝顶单生花位路由承接位**）；簇账守恒 保留 ${CLUSTERS_KEPT} + 剔除 ${CLUSTERS_CULLED} = 簇位 ${CLUSTER_SITES}`, () => {
    const { stats } = buildTracked(SEED0);
    const l3 = stats.clusters.filter((c) => c.level === 2).length;
    const l4 = stats.clusters.filter((c) => c.level === 3).length;
    expect(l3 + l4, '保留簇应全部挂 L3/L4（4 级链下末两级）').toBe(stats.clusters.length);
    expect(l3, 'L3 次级簇应实挂').toBeGreaterThan(100);
    expect(l4, 'L4 末级簇应实挂').toBeGreaterThan(100);
    expect(stats.clusters.length + stats.clustersCulled).toBe(
      stats.levelBranches[3]! * GARDENIA_SLOT0_PROFILE.clustersL3 + stats.levelBranches[4]! * GARDENIA_SLOT0_PROFILE.clustersL4,
    );
    expect(stats.clusters.length, `保留簇快照应 = ${CLUSTERS_KEPT}（探针实测——随 seed 浮动属家族机制，快照锁 slot-0）`).toBe(CLUSTERS_KEPT);
    expect(l3, `L3 保留快照 ${KEPT_L3}（全保留）`).toBe(KEPT_L3);
    expect(l4, `L4 保留快照 ${KEPT_L4}（/288——中段节位列收疏）`).toBe(KEPT_L4);
    expect(stats.clusters.filter((c) => c.level === 2 && c.tip).length, 'L3 顶位簇快照（枝端位）').toBe(TIP_L3);
    expect(stats.clusters.filter((c) => c.level === 3 && c.tip).length, 'L4 顶位簇快照（枝顶单生花位路由承接位）').toBe(TIP_L4);
    expect(stats.clustersCulled).toBe(CLUSTERS_CULLED);
  }, 30000);

  it('簇-挂点绑定：簇中心 = 挂点位逐位重合（贴枝语义）；簇方向 = 单位向量；簇间间隙 ≥ clusterMinSeparation×(ri+rj) 下界（浮点容差）；r̂ 均值 ≥ 0.7；clusterLeafMax ≤ K9；沿枝全枝散生（簇位挂点 t ≥ clusterInnerStart 中段带——「叶对生全枝」vs 杜鹃枝端簇生）', () => {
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
      GARDENIA_SLOT0_PROFILE.clusterMinSeparation - 1e-6,
    );
    expect(stats.cardRhat).toHaveLength(stats.leafCards + stats.flowerCards);
    const rhatMean = stats.cardRhat.reduce((s, r) => s + r, 0) / stats.cardRhat.length;
    expect(rhatMean, '存活卡 r̂ 均值应 ≥ 0.7（壳偏置宽域平摊——对内共享节位值的并读）').toBeGreaterThanOrEqual(0.7);
    expect(stats.clusterLeafMax, '逐簇烘焙卡数应 ≤ K9（default 对列叶 / foliage 全对列叶合并记账）').toBeLessThanOrEqual(K_PER_CLUSTER);
  }, 30000);
});

describe('双卡骨架一致性与分源（D19.2 presetSplitsGeometry——default 盛花白花疏布 ∥ foliage 纯叶：置换守恒型双卡——卡序惯例第六例）', () => {
  it('双卡皮组逐位相等：组 0 position X/Z 逐位一致 + Y 恒差单一贴地平移常量 + 簇位表/通道表/候选数/通透账全等（骨架/干/簇位/对列叶位候选生成不读 preset——皮 3180 跨卡恒等的几何侧保证）', () => {
    const d = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, 'foliage');
    const g0 = d.geometry.groups[0]!;
    expect(g0.count, '双卡皮组顶点数应恒等（同拓扑）').toBe(f.geometry.groups[0]!.count);
    expect(g0.count / 3, '皮面跨卡恒等 3180（bark 不读 preset——segs 5 档拓扑）').toBe(BARK_TRIS_HIGH);
    const sliceOf = (attr: string, result: GardeniaGeometryResult): number[] => {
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

  it(`卡组分源生效 + 1:1 置换守恒式：default 对列叶 ${LEAF_DEFAULT} + 花 ${FLOWER_DEFAULT} = foliage 全对列叶 ${LEAF_FOLIAGE}（对账不变量 foliage.leafCards = default.leafCards + default.flowerCards——同存活集 + 零 rng 路由的守恒）；default 叶卡 XZ 逐位 ⊂ foliage 叶卡集；foliage flowerCards 恒 0（结构性保证）；双卡 geometry position 数组互异 + 双卡总面同值（置换守恒——族级断言基线单源）`, () => {
    const d = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, 'foliage');
    expect(d.stats.leafCards, `default 对列叶卡人口应 = 探针快照 ${LEAF_DEFAULT}（花路由后余量——盛花叶共存伴生叶零减载）`).toBe(LEAF_DEFAULT);
    expect(d.stats.flowerCards, `default 花卡人口应 = 快照 ${FLOWER_DEFAULT}（株级疏布——入门 L4 顶位簇候选末 1 位路由）`).toBe(FLOWER_DEFAULT);
    expect(f.stats.leafCards, `foliage 对列叶卡应 = 快照 ${LEAF_FOLIAGE}（全存活对列叶——恒全叶载）`).toBe(LEAF_FOLIAGE);
    expect(f.stats.flowerCards, 'foliage 零花卡（结构性保证——花路由结构性关闭）').toBe(0);
    expect(
      f.stats.leafCards,
      '置换守恒式：foliage.leafCards 应 = default.leafCards + default.flowerCards（1:1 置换——rosa/杜鹃/山茶守恒式第四例）',
    ).toBe(d.stats.leafCards + d.stats.flowerCards);
    // 置换守恒（结构侧）：default 叶域块 XZ 逐位 ⊂ foliage 叶域块集（同存活集零 rng 路由）
    // ——只取叶域块（v < 3.0）的 XZ 键：default 的花卡（花域）不在 foliage 人口内
    const leafDomainXZ = (result: GardeniaGeometryResult): string[] => {
      const pos = result.geometry.getAttribute('position');
      const uv = result.geometry.getAttribute('uv');
      const card = result.geometry.groups[1]!;
      const keys: string[] = [];
      for (let base = card.start; base < card.start + card.count; base += 6) {
        if (uv.array[base * 2 + 1]! >= 3.0) continue; // 只测对列叶卡（花卡另有专断言）
        keys.push(`${pos.array[base * 3]!.toFixed(4)},${pos.array[base * 3 + 2]!.toFixed(4)}`);
      }
      return keys;
    };
    const dXZ = leafDomainXZ(d);
    const fXZ = leafDomainXZ(f);
    expect(dXZ, 'default 叶域块计数应 = stats.leafCards').toHaveLength(d.stats.leafCards);
    expect(fXZ, 'foliage 叶域块计数应 = stats.leafCards').toHaveLength(f.stats.leafCards);
    const fKeys = new Set(fXZ);
    const missing = dXZ.filter((k) => !fKeys.has(k));
    expect(missing, `default 对列叶应逐位 ⊂ foliage 全对列叶卡集（失配 ${missing.length} 张——同存活集零 rng 路由）`).toHaveLength(0);
    expect(d.geometry.getAttribute('position').array).not.toEqual(f.geometry.getAttribute('position').array);
    expect(
      d.stats.barkTriangles + d.stats.leafTriangles + d.stats.flowerTriangles,
      'default 总面应 = 3180 + (1891 + 14)×2',
    ).toBe(BARK_TRIS_HIGH + (LEAF_DEFAULT + FLOWER_DEFAULT) * 2);
    expect(f.stats.barkTriangles + f.stats.leafTriangles, 'foliage 总面应 = 3180 + 1905×2').toBe(
      BARK_TRIS_HIGH + LEAF_FOLIAGE * 2,
    );
    // 双卡互异守恒族级断言（皮跨卡恒等 + 互异 + parity——基线单源）
    assertDualCardAgainstBaseline('gardenia', {
      barkDefault: d.stats.barkTriangles,
      barkAlt: f.stats.barkTriangles,
      totalDefault: d.stats.barkTriangles + d.stats.leafTriangles + d.stats.flowerTriangles,
      totalAlt: f.stats.barkTriangles + f.stats.leafTriangles,
      positionsDiffer: true, // 上行 expect 已证互异（互异证据 → 族级守恒面）
    });
  }, 30000);

  it(`通透账守恒：存活 = 候选 ${CARD_CANDIDATES} − 通道 ${CHANNEL_REJECTS} − 密度场 ${GRADIENT_REJECTS}（恒 natural 密度场——双卡共读；候选 = 保留簇 312 × K9）`, () => {
    for (const preset of ['default', 'foliage'] as const) {
      const r = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, preset);
      expect(r.stats.cardCandidates, `${preset} 卡候选应 = 保留簇 312 × K9`).toBe(CARD_CANDIDATES);
      expect(r.stats.channelRejects, `${preset} 通道剔卡应 = 快照 0（双卡共读）`).toBe(CHANNEL_REJECTS);
      expect(r.stats.gradientRejects, `${preset} 密度场剔卡应 = 快照 903`).toBe(GRADIENT_REJECTS);
      // 存活 = 候选 − 通道 − 密度场（foliage 全叶载 = 存活数——通透账守恒）
      const survivors = r.stats.cardCandidates - r.stats.channelRejects - r.stats.gradientRejects;
      if (preset === 'foliage') {
        expect(r.stats.leafCards, 'foliage 全叶载 = 存活数（通透账守恒）').toBe(survivors);
      } else {
        expect(survivors, 'default 存活集与 foliage 同源（骨架/通透不读 preset）').toBe(LEAF_FOLIAGE);
      }
    }
  }, 30000);
});

describe('枝顶单生花卡结构（挂点第六式断言面——本资产身份核心：L4 顶位簇 isTip + q≥0.72 门 + 候选末 1 位 j = K−1 + 外向仰面 + 株级疏布）', () => {
  it('花卡全挂 L4 顶位簇（flowerCardClusters → cluster level = 3 且 tip = true——「通常单朵生于枝顶」FRPS＝"Flower solitary, terminal" FOC 双志书〔挂点第六式〕；朵人恒 1——簇内至多 1 张花卡）+ 花面仰角 ⊂ [+30°, +55°]（外向仰面自 hibiscus——裁定 3；posHash 零 rng 派生）', () => {
    const { stats } = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, 'default');
    expect(stats.flowerCardClusters, '花卡簇索引账应与花卡数对齐').toHaveLength(stats.flowerCards);
    // 朵人恒 1：每簇至多 1 张花卡（Set 去重后不变）
    expect(new Set(stats.flowerCardClusters).size, '朵人恒 1——每入门顶位簇恰 1 朵（山茶 {1,2} 二值分布的恒 1 端）').toBe(stats.flowerCardClusters.length);
    for (const ci of stats.flowerCardClusters) {
      const c = stats.clusters[ci]!;
      expect(c.level, `花卡簇 ${ci} 应 = L4 末级（level 3——顶生语义限末级）`).toBe(3);
      expect(c.tip, `花卡簇 ${ci} 应 = 顶位簇（isTip——「单朵生于枝顶」的枝顶位语义）`).toBe(true);
    }
    expect(stats.flowerTiltDeg, '花卡仰角账应与花卡数对齐').toHaveLength(stats.flowerCards);
    for (const t of stats.flowerTiltDeg) {
      expect(t, `仰角 ${t.toFixed(1)}° 应 ⊂ 设计带 [${FLOWER_TILT_MIN}°, ${FLOWER_TILT_MAX}°]（外向仰面谱——hibiscus 30–55°）`).toBeGreaterThanOrEqual(FLOWER_TILT_MIN);
      expect(t).toBeLessThanOrEqual(FLOWER_TILT_MAX);
    }
  }, 30000);

  it(`花卡人口带：8 槽 default High 花卡 ⊂ [${FLOWER_POP_MIN}, ${FLOWER_POP_MAX}] 且全 > 0（3a 探针定档 8–26——株级疏布〔hab1 同开 2 + 数蕾统计态〕：L4 顶位簇 78 × q≥0.72 外冠壳门 × j8 存活的人口乘积；slot-0 = ${FLOWER_DEFAULT} 快照）+ 门基诊断（flowerGateClusters 全 L4 顶位——isTip + q 门不读 preset ⇒ 跨卡恒等；High 花卡 = 门集的 j8 存活子集）`, () => {
    const s0 = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, 'default');
    const s0f = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, 'foliage');
    const gateSet = new Set(s0.stats.flowerGateClusters);
    for (const ci of s0.stats.flowerGateClusters) {
      const c = s0.stats.clusters[ci]!;
      expect(c.level, `门集簇 ${ci} 应 = L4 末级（level 3）`).toBe(3);
      expect(c.tip, `门集簇 ${ci} 应 = 顶位簇（isTip）`).toBe(true);
    }
    expect(s0f.stats.flowerGateClusters, '门基应跨卡恒等（门不读 preset——门基诊断的结构性保证）').toEqual(s0.stats.flowerGateClusters);
    const flowerClusterSet = new Set(s0.stats.flowerCardClusters);
    for (const ci of flowerClusterSet) {
      expect(gateSet.has(ci), `花卡簇 ${ci} 应 ⊂ 门集（j8 存活子集）`).toBe(true);
    }
    expect(s0.stats.flowerCards, `slot-0 花卡应 = 快照 ${FLOWER_DEFAULT}`).toBe(FLOWER_DEFAULT);
    for (let slot = 0; slot < 8; slot++) {
      const d = buildTracked(morphSeedOf(ASSET_ID, slot), GARDENIA_SHAPE_PROFILES[Math.min(slot, GARDENIA_SHAPE_PROFILES.length - 1)]!, 'default');
      expect(d.stats.flowerCards, `slot-${slot} 花卡应 > 0（盛花白花疏布身份）`).toBeGreaterThan(0);
      expect(d.stats.flowerCards, `slot-${slot} 花卡 ${d.stats.flowerCards} 应 ⊂ 实测带 [${FLOWER_POP_MIN}, ${FLOWER_POP_MAX}]（株级疏布——非簇内多朵）`).toBeLessThanOrEqual(FLOWER_POP_MAX);
      expect(d.stats.flowerCards).toBeGreaterThanOrEqual(FLOWER_POP_MIN);
    }
  }, 120000);

  it('花身份 Mid 延续：Mid 花卡 = High 花卡恒等（j = K−1 = 8 ⊂ Mid 掩码 j%2<1 偶数集——朵人恒 1 的结构性保证；nandina/hibiscus/rosa/杜鹃/山茶后第六例）+ Mid 花卡簇仍全顶位', () => {
    const high = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, 'default');
    const mid = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, 'default', 'mid');
    expect(mid.stats.flowerCards, 'Mid 花卡应 = High 花卡（j8 恒入选偶数集——花身份 Mid 延续 100%）').toBe(high.stats.flowerCards);
    expect(mid.stats.flowerCardClusters, 'Mid 花卡簇账应与 High 逐位一致').toEqual(high.stats.flowerCardClusters);
    for (const ci of mid.stats.flowerCardClusters) {
      expect(mid.stats.clusters[ci]!.tip, `Mid 花卡簇 ${ci} 仍应 = 顶位簇`).toBe(true);
    }
  }, 30000);

  it('High 花卡三角形绕向与法线一致：花卡两三角 winding·normal = +1（014.10 修复轮回归锁——terminalFlowerOf 基右手化 w×l = axis：发射序 (r0,r1,t1)/(r0,t1,t0) 几何法线 = 属性法线；活体探针「绕向反转 → 背面恒剔除 → 着色法线取反冷灰蓝」结论的测试侧镜像；对列叶卡同判对照全 +1）', () => {
    const result = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, 'default');
    const pos = result.geometry.getAttribute('position');
    const nrm = result.geometry.getAttribute('normal');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let flowerBlocks = 0;
    let flowerBad = 0;
    let leafBad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const isFlower = uv.array[base * 2 + 1]! >= 3.0; // 花域 v ∈ [3.0, 5.95]
      if (isFlower) flowerBlocks++;
      // emitCardSpatial 顶点流两三角 (r0,r1,t1) = (0,1,2) / (r0,t1,t0) = (3,4,5)：
      // 发射序边叉积（几何绕向法线）应与属性法线同向（右手序——叶卡 side×cardDir 同惯例）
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
        if (dot <= 0.99) {
          if (isFlower) flowerBad++;
          else leafBad++;
        }
      }
    }
    expect(flowerBlocks, '花卡块计数应 = stats.flowerCards（v ≥ 3.0 域判据）').toBe(result.stats.flowerCards);
    expect(flowerBlocks, '断言面非空防伪（slot-0 = 14 花）').toBeGreaterThan(0);
    expect(flowerBad, 'High 花卡两三角 winding·normal 应恒 +1（绕向与法线一致——014.10 绕向反转缺陷的回归锁）').toBe(0);
    expect(leafBad, '对列叶卡同判应全 +1（对照组——发射序与法线右手序惯例的校准位）').toBe(0);
  }, 30000);
});

describe('对列卡组织（euonymus 同语言第三成员——decussate 对生对 + 顶位 j8 单叶；等 r̂ 相邻对 = 对生对口径 + 贴地平移自标定——euonymus/viburnum 测试同法）', () => {
  /** foliage High 全烘焙卡按簇分组（簇内烘焙序 = 候选 j 序——0..8） */
  function clusterCards(result: GardeniaGeometryResult) {
    const card = result.geometry.groups[1]!;
    const pos = result.geometry.getAttribute('position');
    const mids: { x: number; y: number; z: number }[] = [];
    for (let base = card.start; base < card.start + card.count; base += 6) {
      mids.push({
        x: (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2,
        y: (pos.array[base * 3 + 1]! + pos.array[(base + 1) * 3 + 1]!) / 2,
        z: (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2,
      });
    }
    const groups: { ci: number; cards: typeof mids; rhats: number[] }[] = [];
    let idx = 0;
    for (let ci = 0; ci < result.stats.clusterLeaves.length; ci++) {
      const n = result.stats.clusterLeaves[ci]!;
      groups.push({ ci, cards: mids.slice(idx, idx + n), rhats: result.stats.cardRhat.slice(idx, idx + n) });
      idx += n;
    }
    return groups;
  }

  /** 对生对检测（簇内等 r̂ 相邻对——k++ 全邻扫描）+ 贴地平移自标定（对生对中点 ≈ 簇心 Y 均值差 = 平移量） */
  function detectPairs(result: GardeniaGeometryResult) {
    const groups = clusterCards(result);
    const pairs: { a: { x: number; y: number; z: number }; b: { x: number; y: number; z: number }; ci: number }[] = [];
    for (const g of groups) {
      for (let k = 0; k + 1 < g.cards.length; k++) {
        if (g.rhats[k] !== g.rhats[k + 1]) continue; // 非对生对（不同节位——顶位 j8 用自身落值）
        pairs.push({ a: g.cards[k]!, b: g.cards[k + 1]!, ci: g.ci });
      }
    }
    const shift =
      pairs.length > 0
        ? pairs.reduce((s, p) => s + (p.a.y + p.b.y) / 2 - result.stats.clusters[p.ci]!.cy, 0) / pairs.length
        : 0;
    return { groups, pairs, shift };
  }

  it('对内共享节位 r̂：簇内相邻卡等 r̂ 的对生对大量存在（对首卡落值、对次卡无条件消费后丢弃复用——osmanthus 冻结接口④消费-丢弃变体）+ 对内反向率 ≥ 95%（3D——对生对正对 180°，jitter ±0.20 rad + wobble 0.15 自然不齐容差）', () => {
    const result = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, 'foliage');
    const { pairs, shift } = detectPairs(result);
    expect(pairs.length, '对生对样本应充足（等 r̂ 相邻对——K9 下每满员簇 4 对）').toBeGreaterThan(80);
    expect(shift, '自标定平移量应 ⊂ [−1mm, 20mm]（贴地平移抬升域）').toBeGreaterThanOrEqual(-0.001);
    expect(shift).toBeLessThanOrEqual(0.02);
    let oppBad = 0;
    for (const p of pairs) {
      const c = result.stats.clusters[p.ci]!;
      const dax = p.a.x - c.cx;
      const day = p.a.y - c.cy - shift;
      const daz = p.a.z - c.cz;
      const dbx = p.b.x - c.cx;
      const dby = p.b.y - c.cy - shift;
      const dbz = p.b.z - c.cz;
      if (dax * dbx + day * dby + daz * dbz >= 0) oppBad++;
    }
    expect(oppBad / pairs.length, `对内反向率应 ≥ 95%（3D 实测 ${(100 * (1 - oppBad / pairs.length)).toFixed(1)}%——对生对正对语义）`).toBeLessThanOrEqual(0.05);
  }, 30000);

  it('对间 |dot| 均值 ≤ 0.5（decussate 交互 90° 正交带——φ_j = ⌊j/2⌋×90° 同簇对间方位谱的 3D 混合读数）+ 卡根位自簇心径向组织 ⊂ [0.3, 1.8]×簇半径（对列节位读向：既不坐簇心也不超簇壳）', () => {
    const result = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, 'foliage');
    const { groups, pairs, shift } = detectPairs(result);
    const byCluster: [number, number, number][][] = result.stats.clusters.map(() => []);
    for (const p of pairs) {
      const c = result.stats.clusters[p.ci]!;
      const dx = p.a.x - c.cx;
      const dy = p.a.y - c.cy - shift;
      const dz = p.a.z - c.cz;
      const n = Math.hypot(dx, dy, dz) || 1;
      byCluster[p.ci]!.push([dx / n, dy / n, dz / n]);
    }
    let absDotSum = 0;
    let checked = 0;
    for (const dirs of byCluster) {
      for (let a = 0; a < dirs.length; a++) {
        for (let b = a + 1; b < dirs.length; b++) {
          absDotSum += Math.abs(dirs[a]![0]! * dirs[b]![0]! + dirs[a]![1]! * dirs[b]![1]! + dirs[a]![2]! * dirs[b]![2]!);
          checked++;
        }
      }
    }
    expect(checked, '同簇多对样本应充足（≥2 对生对的簇）').toBeGreaterThanOrEqual(20);
    expect(absDotSum / checked, `对间 |dot| 均值应 ≤ 0.5（3D 随机基线 0.5——同簇对方位谱非随机）`).toBeLessThanOrEqual(0.5);
    let bad = 0;
    let count = 0;
    for (const g of groups) {
      const c = result.stats.clusters[g.ci]!;
      for (const card of g.cards) {
        const d = Math.hypot(card.x - c.cx, card.y - c.cy - shift, card.z - c.cz);
        const ratio = d / c.radius;
        if (ratio < 0.3 || ratio > 1.8) bad++;
        count++;
      }
    }
    expect(count, '全烘焙卡应参与径向组织断言').toBe(result.stats.leafCards + result.stats.flowerCards);
    expect(bad, '卡根位应 ⊂ 簇心径向带 [0.3, 1.8]×簇半径（对生对列节位组织）').toBe(0);
  }, 30000);

  it('顶位单叶沿枝切向延伸（满员簇末位卡 j8——「叶对生…少为3枚轮生」端不采的顶位单叶语言：卡长轴与簇切向同向 dot > 0.4；枝顶延伸位读向——j8 在 default 卡 = 枝顶花位路由位）', () => {
    const result = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, 'foliage');
    const card = result.geometry.groups[1]!;
    const pos = result.geometry.getAttribute('position');
    let checked = 0;
    let bad = 0;
    let idx = 0;
    for (let ci = 0; ci < result.stats.clusterLeaves.length; ci++) {
      const n = result.stats.clusterLeaves[ci]!;
      const isFull = n === K_PER_CLUSTER; // 满员簇（9 卡全存活——末位即 j8 顶位）
      if (isFull) {
        const base = card.start + idx * 6 + (n - 1) * 6;
        const c = result.stats.clusters[ci]!;
        // 卡长轴 = 尖边中点 − 根边中点
        const rmx = (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2;
        const rmy = (pos.array[base * 3 + 1]! + pos.array[(base + 1) * 3 + 1]!) / 2;
        const rmz = (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2;
        const tmx = (pos.array[(base + 2) * 3]! + pos.array[(base + 5) * 3]!) / 2;
        const tmy = (pos.array[(base + 2) * 3 + 1]! + pos.array[(base + 5) * 3 + 1]!) / 2;
        const tmz = (pos.array[(base + 2) * 3 + 2]! + pos.array[(base + 5) * 3 + 2]!) / 2;
        const len = Math.hypot(tmx - rmx, tmy - rmy, tmz - rmz) || 1;
        const dot = ((tmx - rmx) * c.dirX + (tmy - rmy) * c.dirY + (tmz - rmz) * c.dirZ) / len;
        if (dot <= 0.4) bad++;
        checked++;
      }
      idx += n;
    }
    expect(checked, '满员簇样本应充足（9 卡全存活簇——顶位 j8 单叶读向断言面）').toBeGreaterThanOrEqual(30);
    expect(bad, `满员簇末位卡（j8 顶位单叶）长轴应沿枝切向延伸（dot > 0.4——实测失配 ${bad}/${checked}）`).toBe(0);
  }, 30000);
});

describe('组序与结构计数（D15 恰 2 组 + 三档皮拓扑快照——4 级链的 Mid/Low 两级降位 + 两卡种分项账；皮面三档数值经 harness 基线单源）', () => {
  it('恰 2 组（皮 0 / 卡 1——materialIndex 契约序）+ 皮拓扑三档快照（基线单源——槽间/卡源间恒等）+ 皮面拓扑展开算术（基盖 6×6 + 基干 6×6×5×2 + L1 12×5×4×2 + L2 24×4×3×2 + L3 48×3×2×2 + L4 96×3×2×2——segs 5 档）+ 组账守恒（组 0 = 纯皮、组 1 = (对列叶 + 花) × 2）', () => {
    const p = GARDENIA_SLOT0_PROFILE;
    const derived =
      p.basalStemCount * p.stems.radial +
      p.basalStemCount * p.stems.radial * p.stems.segs * 2 +
      p.levels[0]!.radial * p.levels[0]!.segs * 2 * (p.basalStemCount * p.childPlan[0]!.ts.length) +
      p.levels[1]!.radial * p.levels[1]!.segs * 2 * (p.basalStemCount * p.childPlan[0]!.ts.length * p.childPlan[1]!.ts.length) +
      p.levels[2]!.radial * p.levels[2]!.segs * 2 * (p.basalStemCount * p.childPlan[0]!.ts.length * p.childPlan[1]!.ts.length * p.childPlan[2]!.ts.length) +
      p.levels[3]!.radial * p.levels[3]!.segs * 2 * (p.basalStemCount * p.childPlan[0]!.ts.length * p.childPlan[1]!.ts.length * p.childPlan[2]!.ts.length * p.childPlan[3]!.ts.length);
    expect(derived, '皮面拓扑展开算术应 = 基线皮面快照（profile 结构计数的派生复算——笔误拦截）').toBe(BARK_TRIS_HIGH);
    const barkByLevel = { high: 0, mid: 0, low: 0 } as Record<ProceduralLevel, number>;
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, preset, level);
        expect(r.geometry.groups, `${level}/${preset} 应恰 2 组（D15 免组膨胀）`).toHaveLength(2);
        expect(r.geometry.groups[0]!.materialIndex).toBe(0);
        expect(r.geometry.groups[1]!.materialIndex).toBe(1);
        if (preset === 'default') barkByLevel[level] = r.stats.barkTriangles;
        expect(r.geometry.groups[0]!.count / 3, `${level}/${preset} 组 0 三角 = 纯皮拓扑`).toBe(r.stats.barkTriangles);
        expect(
          r.geometry.groups[1]!.count / 3,
          `${level}/${preset} 组 1 三角 = (对列叶 + 花) × 2`,
        ).toBe((r.stats.leafCards + r.stats.flowerCards) * 2);
      }
    }
    assertBarkTopologyAgainstBaseline('gardenia', barkByLevel);
  }, 60000);
});

describe('uv 三域契约与顶点属性（冻结接口 2——对列叶卡 [0.0,2.97] ∥ 花卡 [3.0,5.95] ∥ 皮 [6.0,6.97]，域阈值 3.0 / 6.0 族规范第九→第十数据点；对列叶卡 u = 横向空间坐标 ∥ **花卡 u = 卡心横向锚 s_c〔T014.10R Step 2 语义升级〕**——两卡种 u 语义分域双契约）', () => {
  /** 6 顶点卡横向空间坐标期望布局（emitCardSpatial 顶点流 r0 r1 t1 | r0 t1 t0——r0/t0 左缘 0 / r1·t1 右缘 1） */
  const U_LAYOUT = [0, 1, 1, 0, 1, 0] as const;
  it('default High 卡组按 v 分流：对列叶卡块 v ⊂ [0.0, 2.97] + u = 横向空间坐标 {0,1} 布局（014.1 修复轮族契约——禁相位式）；花卡块 v ⊂ [3.0, 5.95] + **u = 卡心横向锚 s_c（T014.10R Step 2 语义升级——逐卡相位废止；6 顶点同值 = aLeafRand，signed 实数）且锚定精确（uv.x === dot(卡心, normalize(cross(UP, 卡法线)))/GARDENIA_FLOWER_CARD_W_MID——shader 方案 A 重建轴逐位对账）+ |s_c| > 0.0001（深度 abs 守卫安全）**；域间隙 (2.97,3.0)/(5.95,6.0) 零几何；卡内 v 根→尖单调；块计数 = 两卡种分项；皮组 v ⊂ [6.0, 6.97]', () => {
    const result = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, 'default');
    const pos = result.geometry.getAttribute('position');
    const uv = result.geometry.getAttribute('uv');
    const rand = result.geometry.getAttribute('aLeafRand');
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
          if (cardRand < 0 || cardRand >= 1) bad++; // 对列叶卡 rand ∈ [0,1)（壳卡同）
          if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) bad++; // 叶域
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++; // u = 横向空间坐标布局
        }
      }
      if (isFlower) {
        flowerBlocks++;
        // 卡心横向锚对账：卡心（四角均值）投影到 shader 重建轴 = uv.x（Step 1 dot=+1 仲裁的修复后逐位锁）
        // 重建轴水平（y 分量恒 0）——卡心 y 坐标不入投影（minY 贴地平移不改 dot 值的同一结构）
        const cx = (pos.array[base * 3]! + pos.array[(base + 1) * 3]! + pos.array[(base + 2) * 3]! + pos.array[(base + 5) * 3]!) / 4;
        const cz = (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]! + pos.array[(base + 2) * 3 + 2]! + pos.array[(base + 5) * 3 + 2]!) / 4;
        const n0x = result.geometry.getAttribute('normal').array[base * 3]!;
        const n0z = result.geometry.getAttribute('normal').array[base * 3 + 2]!;
        // w = normalize(cross(UP, n))——GLSL 逐式（cross((0,1,0),(nx,ny,nz)) = (nz, 0, -nx)，y 分量恒 0）
        let wx = n0z, wz = -n0x;
        const wl = Math.hypot(wx, wz) || 1;
        wx /= wl; wz /= wl;
        const sCenter = (cx * wx + cz * wz) / GARDENIA_FLOWER_CARD_W_MID;
        if (Math.abs(sCenter - cardRand) > 1e-5 || Math.abs(cardRand) <= 0.0001) anchorBad++;
      } else leafBlocks++;
    }
    expect(bad, '卡组三域/u 语义/aLeafRand 契约应全量成立（任何域间隙或语义混用即红）').toBe(0);
    expect(anchorBad, '花卡卡心锚逐位对账（uv.x = 卡心 shader 轴投影 + |s_c| > 0.0001）应全量成立').toBe(0);
    expect(leafBlocks, '对列叶卡块计数应 = stats.leafCards').toBe(result.stats.leafCards);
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
    expect(barkBad, '皮组 v 应全 ⊂ [6.0, 6.97]（逐管归一弧长域——枝龄 v 域门控两段谱第十式 v = 6.0 + ageNorm·0.97 消费面〔嫩绿 ↔ 老灰-灰白归 3b，段点阈值归 3b〕，与卡域阈值 6.0 严格隔离）').toBe(0);
  }, 30000);

  it('foliage High 卡组全叶域（零花卡块——foliage 零花卡结构性保证）', () => {
    const result = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, 'foliage');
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

  it('aLeafRand：对列叶卡/壳卡 ∈ [0,1) + **花卡 = 卡心横向锚 s_c（T014.10R Step 2——signed 实数 |s_c| ⊂ (0.0001, 20)，与 uv.u 同值）**/ aBend 卡内根→尖非降（两卡种同公式同常数——**花卡面卡的顶点契约实值**，分档在 3b 材质侧消费）/ 皮组恒 0；aSeed 几何零提供（实例级归 Runtime/D20.4）+ 无 aCrownQ（3c 域）+ 属性集恰五属性（merge 一致性）', () => {
    const result = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, 'default');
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

describe('贴地契约、体量带与参数面（8 槽 × 双卡实测带对账——体量工程主窗 [0.6, 2.0]m 涌现：M8 小灌木档观花第三例）', () => {
  it('minY 三档 × 双卡六组合全 0（底部中心原点——贴地平移语义不随档与卡源变化）', () => {
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, GARDENIA_SLOT0_PROFILE, preset, level);
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 60000);

  it(`8 槽 High 双卡 h ⊂ [${H_MIN}, ${H_MAX}] / w ⊂ [${W_MIN}, ${W_MAX}]（体量工程主窗 [0.6, 2.0]m 涌现读数——slot-5 上限 + 涌现余量 ⊆ 2.0 带界）；**涌现 w/h ⊂ [${WH_MIN}, ${WH_MAX}] ⊆ 族工程带 [0.74, 1.22]**（无越带槽——三轮收档回调后：树高补偿 0.70→0.64 + 枝级垂直化 0.50→0.40 + 干外拱收档 0.55→0.48，见基线 note-gardenia-budget）；slot-0 锚涌现 ⊂ 锚 1.3 ±10%；皮拓扑跨槽恒等（harness 族级断言——基线单源）`, () => {
    const barkHighBySlot: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(
          morphSeedOf(ASSET_ID, slot),
          GARDENIA_SHAPE_PROFILES[Math.min(slot, GARDENIA_SHAPE_PROFILES.length - 1)]!,
          preset,
        );
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        expect(h, `slot-${slot} ${preset} 涌现高应 ⊂ 实测带 [${H_MIN}, ${H_MAX}]（工程主窗 [0.6, 2.0] 内）`).toBeGreaterThanOrEqual(H_MIN);
        expect(h).toBeLessThanOrEqual(H_MAX);
        expect(w, `slot-${slot} ${preset} 涌现宽应 ⊂ 实测带 [${W_MIN}, ${W_MAX}]`).toBeGreaterThanOrEqual(W_MIN);
        expect(w).toBeLessThanOrEqual(W_MAX);
        expect(w / h, `slot-${slot} ${preset} 涌现 w/h 应 ⊂ [${WH_MIN}, ${WH_MAX}]（干姿 + 枝级外拱 + 中大卡外伸 + 花位外冠共构——非硬身份带）`).toBeGreaterThanOrEqual(WH_MIN);
        expect(w / h).toBeLessThanOrEqual(WH_MAX);
        expect(r.stats.barkTriangles, `slot-${slot} ${preset} 皮拓扑应跨槽恒等 ${BARK_TRIS_HIGH}（结构计数类）`).toBe(BARK_TRIS_HIGH);
        if (preset === 'default') barkHighBySlot.push(r.stats.barkTriangles);
      }
    }
    assertBarkTopologyAgainstBaseline('gardenia', { high: BARK_TRIS_HIGH, mid: BARK_TRIS_MID, low: BARK_TRIS_LOW }, barkHighBySlot);
    const anchor = buildTracked(SEED0);
    anchor.geometry.computeBoundingBox();
    const h0 = anchor.geometry.boundingBox!.max.y - anchor.geometry.boundingBox!.min.y;
    expect(h0, 'slot-0 default 涌现树高应 ⊂ 锚 1.3 ±10% 宽带（3a 实测 1.3257 = +2.0%——三轮收档回调后锚准带内）').toBeGreaterThanOrEqual(1.17);
    expect(h0).toBeLessThanOrEqual(1.43);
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

  it('槽间真实差异（slot-7 丰满端卡人口 ≠ slot-0、皮恒 3180）+ 双卡分源跨槽成立（置换守恒式逐槽成立）', () => {
    const s0 = buildTracked(SEED0);
    const s7 = buildTracked(morphSeedOf(ASSET_ID, 7), GARDENIA_SHAPE_PROFILES[7]!);
    expect(s7.geometry.groups[0]!.count, '槽路由后皮拓扑仍恒等').toBe(s0.geometry.groups[0]!.count);
    expect(s7.stats.leafCards, '槽间卡人口应真实差异（slot-7 丰满端 ≠ slot-0——非伪差异）').not.toBe(s0.stats.leafCards);
    const s7f = buildTracked(morphSeedOf(ASSET_ID, 7), GARDENIA_SHAPE_PROFILES[7]!, 'foliage');
    expect(s7f.stats.leafCards, '置换守恒式应逐槽成立（foliage.leaf = default.leaf + default.flower）').toBe(
      s7.stats.leafCards + s7.stats.flowerCards,
    );
  }, 60000);

  it('canopyDensity 压低 → 叶卡显著下降（同 seed 同拓扑，密度场真实消费——恒 natural 无键控的干净路径；密度为连续参数不改 rng 消费次数；**花卡人口随密度场**〔j8 同流存活——株级疏布的密度场侧〕）', () => {
    const base = buildTracked(SEED0);
    const sparse = buildTracked(SEED0, { ...GARDENIA_SLOT0_PROFILE, canopyDensity: 0.25 });
    expect(sparse.stats.barkTriangles, '皮拓扑不受密度影响').toBe(base.stats.barkTriangles);
    expect(sparse.stats.leafCards, '密度压低 0.92→0.25 应显著降对列叶（< 50%——密度场真实消费）').toBeLessThan(base.stats.leafCards * 0.5);
    expect(sparse.stats.flowerCards, '花卡人口应随密度场（j8 与叶同流存活——株级疏布的密度场侧，vs cercis 束卡皮面站位独立密度带的差分）').toBeLessThan(base.stats.flowerCards);
  }, 30000);
});
