/**
 * tests/runtime/procedural/tree/nerium/neriumStructure.test.ts —— 夹竹桃常绿
 * 直立开展 rounded 密丛多干骨架结构真实性测试（T014.12 Step 3a；**族级断言走
 * shrubFamilyHarness**——rng 六组合恒等 / 皮面三档 + 跨槽 / w/h 族带 / 双卡
 * 互异守恒的族级语义经 harness 消费〔nerium 基线成员行回填前 = 新成员路径：
 * 恒等/互异语义必测、数值锁待回填升档——harness「新成员消费指引」〕；本资产
 * 快照数值 = Step 3a 探针实测 2026-10-19〔三轮收档后〕本地常量**；**灌木族
 * 第十二成员 + 族内观花子域第八例 + 夹竹桃科 Apocynaceae 族内首例〔第十二科
 * ——项目级新科〕+ 单种属 + 定稿后第十纯消费成员 + **轮生节列叶卡首例〔叶序
 * 三态族内首次集齐：π 对生 ↔ 黄金角互生 ↔ 2π/3 轮生——对列卡语言轮生改写，
 * hibiscus 互生改写同型第二种 + 下段对生域门控（FRPS「下枝为对生」gardenia
 * K9 律回退）〕+ 朵级真比例花卡第六例·带下端贴边档（rosa 集生簇方法 + 杜鹃
 * 枝顶位第二跳——簇人口 n ∈ {4,…,8} + 总梗/花梗差分位 + 外冠壳门 q≥0.72
 * 消费第五例）+ 单朵卡心锚定修第六资产（014.10R 公共修）+ 枝龄两段门控第十
 * 二式（弱色差）+ 双卡 default 盛花 ∥ foliage 纯叶（**置换守恒型**——卡序
 * 惯例第八例）的断言面**）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildNeriumGeometry 消费扩展 stats；
 * 资产入口契约〔asset_shrub_nerium.asset〕的几何面归本件 + Lod 分件；**双卡
 * schema 封闭锁已在 neriumShapeSlots——本件不复制**）：
 * - 确定性：同 seed + 同 profile + 同 preset 两次构建 → 全属性逐位相等、stats
 *   全等（default/foliage 双卡各锁）；profile 缺省 = slot-0 显式传入逐位一致；
 * - **双卡 rng 消费恒等（profile 模块头设计①②③的测试锁）**：slot-0 三档 ×
 *   双卡六组合 rng 消费次数全等 **36813**（骨架/干/枝/簇位/轮生叶位/花位候选
 *   生成全程不读 preset；档位只改发射、省略不省略消费；**花位派生零 rng**
 *   〔簇人口 n / 朵位环方位 / 俯角全为 posHash 确定性散列〕——harness 新成员
 *   路径恒等语义必测）；
 * - **常绿直立开展 rounded 密丛多干骨架（4 级链 + 首过渡近地面分枝位）**：
 *   干数 = basalStemCount 6、originR ≤ basalOriginRadius×域上界树高、方位全圆
 *   覆盖、rank 长度势差首干 > 末干；干倾角 ⊂ [6°, 14°] 直立开展谱（rosa
 *   5–13° 直立圆整 ↔ 杜鹃 7–14° 开张之间的直立主相开展带）+ 中干径 Ø ⊂
 *   [2.0, 5.0]cm；**首过渡双挂点**（ts [0.18, 1.0]——0.18 近地面分枝位 +
 *   1.0 延伸延续枝不记侧位）：l1AttachYs 恰 6 位、挂点 Y ≥ 0.10×干长、首位
 *   组 ⊂ (0.06, 0.18)×涌现树高；枝级展开 **[6, 12, 24, 48, 96]**（4 级链
 *   2/2/2/2——过渡索引 level+1 的算术锁）+ 各级平均起径严格递减；末两级
 *   （L3/L4）簇位实挂 + 簇账守恒（保留 356〔L3 144 全保留 + L4 212〕+ 剔除
 *   76 = 簇位 432；枝端簇 L3 48 / L4 94——**枝顶花位路由承接位**）；簇中心
 *   = 挂点位（贴枝）；簇间间隙 ≥ clusterMinSeparation 下界；**全枝轮生密列
 *   中段挂点**（簇位挂点 t ≥ clusterInnerStart 中段带）；
 * - **双卡骨架一致性与分源（D19.2 presetSplitsGeometry——骨架共享 rng 恒等）**：
 *   皮组 X/Z 逐位相等 + Y 恒差单一贴地平移常量 + 簇位/通道/候选/通透账全等
 *   （**皮 3252 跨卡恒等**）；卡组分源生效（default 轮生叶 2032 + 花卡 217
 *   = foliage 全轮生叶 2249——**1:1 置换守恒**：对账不变量
 *   foliage.leafCards = default.leafCards + default.flowerCards + default 叶卡
 *   XZ 逐位 ⊂ foliage 叶卡集）；foliage 恒零花卡（结构性保证）；
 * - **轮生节列与下段对生域门控（本资产身份核心——叶序三态集齐断言面；采样
 *   口径 = 完整节点三元组 ∥ 完整对生对〔2026-10-19 恢复轮改判记档：满员簇
 *   （9/9 存活）口径机制性失效——逐卡存活 = canopyDensity×cardKeepRatio×密度
 *   场(q)×heightBias ≈ 0.3–0.6（下段对生域深处 q 小 → 芯层地板），P(9/9) <
 *   0.01 × 82 簇 ⇒ 期望满员 < 1（实测 0；轮生域实测满员 42 亦 < 60 阈）——
 *   简报概算 P(9/9)≈0.39 只乘 cardKeepRatio 0.90 漏乘密度场；分组机制本身有
 *   效（卡中点→簇心最大距离 0.067 m 零远离点探针实证）。新口径断言强度不降
 *   反升：全簇运行结构上界 + 完整节点环列角两-tier + 60° 错位数值锁 + 对内
 *   全反向（无 10% 容差）+ j8 切向带唯一性〕**：轮生域 274 簇 / 对生域 82 簇
 *   并存（门控阈值两侧均有实挂）；**域分离不变量**（max(对生域簇 Y) <
 *   min(轮生域簇 Y)——0.26×树高阈值的完美分割）；轮生域 **rhat 连等运行 ≤ 3
 *   且运行数 ≤ 3**（同节 3 叶共享簇内径向位——满员簇运行谱恰 [3,3,3]）+
 *   **环列 120° 角距**（面内偶对点积两-tier：全 < cos70° + ≥98% 严格 < 0——
 *   ≥70°/90° 分离的环列下界；jitter 0.2 + wobble 0.15 的自然不齐尾部记档）+
 *   **节间错位 60° 数值锁**（相邻完整节点同环位方位差 ⊂ 60°±45° 带——错位
 *   存在与量级的双锁，vs 0° 无错位 / 120° 邻槽对齐均可判否）+ **节位沿枝切向
 *   纵列单调**（三节点簇节均切向投影严格递增——轮生节列的节柱读向）；对生域
 *   **rhat 连等运行 ≤ 2 且运行数 ≤ 5（对生对共享 r̂ 结构位）+ 对内反向**（面
 *   内点积全 < 0——±s 镜像，对列卡原律；切向节列偏移 C² 污染剥离后实测 0 失
 *   败）+ **j8 顶位单生槽沿枝切向**（切向投影/r ∈ [1.2, 2.3] 带唯一卡且恒为
 *   簇内流末位——gardenia K9 律逐字复制——「下枝为对生」FRPS 的几何落地）；
 * - **朵级集生花卡结构（朵级真比例第六例断言面）**：花卡全挂 L4 枝顶簇
 *   （flowerCardClusters → cluster level = 3 且 tip = true——「聚伞花序顶生」
 *   FRPS/FOC/NC State 三源）；每入门簇 ≤ 8 朵（簇人口 n ∈ {4,…,8} 统计带
 *   上界 + 存活截断）；花卡 ⊂ 门集（门基 flowerGateClusters 跨卡恒等）；
 *   **俯角带 [5°, 25°]**（外向微俯谱——posHash 确定性散列）；花卡人口 8 槽
 *   ⊂ [85, 220] 全 > 0（盛花满冠统计态）；**Mid 花身份延续**（Mid 花卡 =
 *   High 花卡的偶数位子集——末 n 位段 ⊇ j = K−1 = 8 恒入选 Mid 掩码：Mid
 *   花卡 > 0 且 < High——nandina K3/hibiscus K9/rosa K7 奇数 K 同判例）；
 * - 组序恰 2（D15：皮 0 / 卡 1）+ 皮拓扑三档快照 3252/876/492 + 组账守恒；
 * - **uv 三域契约（冻结接口 2）**（族规范第十二数据点——域阈值 3.0 / 6.0）：
 *   卡组按 v 分流——轮生叶卡块 v ⊂ [0.0, 2.97] 且 u = 横向空间坐标 {0,1}
 *   布局（族级跨族契约——禁相位式）；**花卡块 v ⊂ [3.0, 5.95] 且 u = 卡心
 *   横向锚 s_c = aLeafRand 同值〔T014.10R 单朵卡心锚定——signed 实数，6 顶点
 *   同值；归一分母 NERIUM_FLOWER_CARD_W_MID〕**；域间隙 (2.97,3.0)/(5.95,6.0)
 *   零几何；卡内 v 根→尖单调；皮组 v ⊂ [6.0, 6.97]（逐管归一弧长——**枝龄
 *   v 域门控两段弱色差第十二式 v = 6.0 + ageNorm·0.97 单调〔老 0 ↔ 嫩 1〕，
 *   色锚 ANCHORS.twig/oldStem 单源、段点阈值归 3b + 底盖带中位**）；顶点属性
 *   aLeafRand/aBend 契约 + aSeed 零提供 + 属性集恰五；花卡三角形绕向与法线
 *   一致（winding·normal = +1——014.10 修复轮右手基回归锁）；
 * - 贴地与体量：minY 六组合全 0；8 槽 High 双卡 h ⊂ [2.74, 3.59] / w ⊂
 *   [2.54, 3.59]（config 域全槽 ⊆ 工程主窗 [2.5, 3.2]；**涌现上溢记档**：
 *   slot-1/3/5 涌现 3.24/3.45/3.58 超主窗上沿——种子涌现因子高端 × 体量域
 *   上段，报主代理记档）；**涌现 w/h ⊂ [0.78, 1.21] ⊆ 族工程带 [0.74,
 *   1.22]**（harness 族带新成员路径断言；三轮收档后实测 0.786–1.209）；
 *   slot-0 锚涌现 ⊂ 锚 2.8 ±10%；外密内疏（内核/外壳保留率比 ≤ 0.90）；
 *   槽间真实差异（slot-7 ≠ slot-0、皮恒 3252）；canopyDensity 压低 → 卡数
 *   显著下降（密度场真实消费——**花卡人口随密度场**〔末 n 位段同流存活〕）。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildNeriumGeometry } from '../../../../../src/runtime/procedural/tree/nerium/neriumGeometry';
import type { NeriumGeometryResult } from '../../../../../src/runtime/procedural/tree/nerium/neriumGeometry';
import {
  NERIUM_FLOWER_CARD_W_MID,
  NERIUM_FLOWER_SHELL_Q,
} from '../../../../../src/runtime/procedural/tree/nerium/neriumGeometry';
import {
  NERIUM_SHAPE_PROFILES,
  NERIUM_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/nerium/neriumShapeProfile';
import type { NeriumCardPresetId } from '../../../../../src/runtime/procedural/tree/nerium/neriumShapeProfile';
import {
  assertBarkTopologyAgainstBaseline,
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertRngLedgerAgainstBaseline,
} from '../../../../support/procedural-tree/shrubFamilyHarness';

const ASSET_ID = 'asset_shrub_nerium';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** slot-0 rng 消费恒等数值（Step 3a 探针实测入本地快照 2026-10-19，包裹闭包逐
 *  调用计数——任何条件跳过消费都违约；**三档 × 双卡六组合恒等**：档位只改
 *  发射、preset 只进消费后映射——模块头设计①②③；跨槽/跨 seed 随保留簇数变化
 *  （通透 roll 计数 = 候选数——家族机制）；基线成员行回填后经 harness 升档数值锁 */
const RNG_CALLS_LOCK = 36813;
/** 皮拓扑面数三档快照（槽间/卡源间恒等——结构性保证：High = 基盖 36 + 基干
 *  432 + L1 480 + L2 576 + L3 576 + L4 1152〔segs 6 档〕；Mid = 36 + 216 +
 *  240 + 384〔L3/L4 不发射 + 隔 1 抽 1〕；Low = 36 + 216 + 240〔基干 + L1
 *  极简管〕） */
const BARK_TRIS_HIGH = 3252;
const BARK_TRIS_MID = 876;
const BARK_TRIS_LOW = 492;
/** slot-0 双卡分项快照（Step 3a 探针实测 2026-10-19 三轮收档后——置换守恒型
 *  双卡：轮生叶 2032 + 花卡 217 = 全轮生叶 2249） */
const LEAF_DEFAULT = 2032;
const FLOWER_DEFAULT = 217;
const LEAF_FOLIAGE = 2249;
/** slot-0 簇位快照（簇级距离抑制下 L3 144/144 全保留 + L4 212/288 中段收疏；
 *  其中枝端簇 L3 48 / L4 94〔**枝顶花位路由承接位**〕；随 seed 浮动属家族机制） */
const CLUSTERS_KEPT = 356;
const CLUSTERS_CULLED = 76;
const KEPT_L3 = 144;
const KEPT_L4 = 212;
const TIP_L3 = 48;
const TIP_L4 = 94;
/** 簇位拓扑总数（L3 48×3 + L4 96×3——4 级链下末两级 = L3/L4；childPlan 首过渡
 *  双挂点拓扑 2/2/2/2） */
const CLUSTER_SITES = 432;
/** slot-0 卡候选账（= 保留簇 356 × K9——簇位 rng 足额消费后丢弃的账目面） */
const CARD_CANDIDATES = 3204;
/** slot-0 通透账快照（双卡共读——骨架/通透不读 preset） */
const CHANNEL_REJECTS = 0;
const GRADIENT_REJECTS = 955;
/** 簇内 K（结构计数类：槽间/卡源间恒等——K9 = 3 轮生节 × 3 叶环列） */
const K_PER_CLUSTER = 9;
/** slot-0 轮生/对生域簇数快照（下段对生域门控 0.26×树高阈两侧实挂） */
const WHORLED_CLUSTERS = 274;
const OPPOSITE_CLUSTERS = 82;
/** slot-0 节位组织采样快照（2026-10-19 恢复轮探针实测——完整节点三元组 ∥ 完整
 *  对生对口径；采样口径改判记档见文件头「轮生节列」条） */
const WHORL_FULL9 = 42; // 满员轮生簇（9/9 存活——[3,3,3] 运行谱断言面）
const WHORL_COMPLETE_NODES = 417; // 完整节点（同节三卡全存活——环列角断言面）
const WHORL_RING_TAIL = 17; // 面内偶对点积 ∈ [0, cos70°) 的自然不齐尾部对数
const WHORL_THREE_RUN = 255; // 三节点全非空簇（节柱纵列单调断言面）
const WHORL_STAGGER_N = 453; // 相邻完整节点同环位方位差样本数（60° 错位数值锁）
const OPP_COMPLETE_PAIRS = 59; // 完整对生对（对内双卡全存活——镜像断言面）
const OPP_TERMINAL = 35; // j8 存活簇（切向带判别样本——顶位单生槽断言面）
/** slot-0 花门基快照（L4 枝端簇 isTip + q≥0.72 门全过集） */
const GATE_CLUSTERS = 40;
/** 8 槽 High default 花卡人口带（实测 90–217——盛花满冠统计态；取整外沿锁） */
const FLOWER_POP_MIN = 85;
const FLOWER_POP_MAX = 220;
/** 8 槽涌现带（Step 3a 探针实测 2026-10-19 三轮收档后：h 2.750–3.583 / w
 *  2.548–3.581——取整外沿锁〔双卡合读——1:1 置换可移置极值卡位 ⇒ 双卡 bbox
 *  微异〕；**涌现 w/h 0.786–1.209 ⊆ 族工程带 [0.74, 1.22]**；config 域全槽
 *  ⊆ 工程主窗 [2.5, 3.2]、slot-1/3/5 涌现 3.24/3.45/3.58 超主窗上沿记档报主
 *  代理——种子涌现因子高端 × 体量域上段，域值面归 Step 2 冻结不回调） */
const H_MIN = 2.74;
const H_MAX = 3.59;
const W_MIN = 2.54;
const W_MAX = 3.59;
const WH_MIN = 0.78;
const WH_MAX = 1.21;

const built: NeriumGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile = NERIUM_SLOT0_PROFILE,
  preset: NeriumCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): NeriumGeometryResult {
  const result = buildNeriumGeometry(mulberry32(seed), profile, level, preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 确定性五属性表提取（冻结接口属性集——harness 确定性断言消费面） */
function attrArraysOf(result: NeriumGeometryResult): Record<string, ArrayLike<number>> {
  const g = result.geometry;
  return {
    position: g.getAttribute('position').array as ArrayLike<number>,
    normal: g.getAttribute('normal').array as ArrayLike<number>,
    uv: g.getAttribute('uv').array as ArrayLike<number>,
    aLeafRand: g.getAttribute('aLeafRand').array as ArrayLike<number>,
    aBend: g.getAttribute('aBend').array as ArrayLike<number>,
  };
}

describe('确定性与双卡 rng 恒等（profile 模块头设计①②③——测试锁；置换守恒型双卡；族级恒等语义经 shrubFamilyHarness 新成员路径）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等（default ∥ foliage 双卡各锁——harness 确定性断言）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const a = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, preset);
      const b = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, preset);
      assertBuildDeterminism(`nerium/${preset}`, { attrArrays: attrArraysOf(a), stats: a.stats }, { attrArrays: attrArraysOf(b), stats: b.stats });
    }
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildNeriumGeometry(mulberry32(SEED0));
    const b = buildTracked(SEED0, NERIUM_SLOT0_PROFILE);
    built.push(a);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 × 三档 rng 消费六组合恒等（本地快照 ${RNG_CALLS_LOCK}——骨架/干/簇位/轮生叶位候选生成不读 preset + 档位只改发射；真流包裹闭包逐调用计数，任何条件跳过消费都违约；花位派生〔簇人口 n / 朵位环方位 / 俯角〕全为 posHash 零 rng——集生簇方法的 rng 侧锁）`, () => {
    const rngCalls: Record<string, number> = {};
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        buildNeriumGeometry(
          () => {
            calls++;
            return stream();
          },
          NERIUM_SLOT0_PROFILE,
          level,
          preset,
        ).geometry.dispose();
        rngCalls[`${level}/${preset}`] = calls;
      }
    }
    assertRngLedgerAgainstBaseline('nerium', rngCalls);
    expect(rngCalls['high/default'], `slot-0 rng 恒等数值应 = 探针快照 ${RNG_CALLS_LOCK}`).toBe(RNG_CALLS_LOCK);
  }, 60000);

  it(`NERIUM_FLOWER_CARD_W_MID 冻结导出 = 0.035（花卡宽域 0.032–0.038 单域直取中值——花径主锚 3–3.8cm 近 1:1；3b 方案 A 横向归一分母单源，禁双写）+ NERIUM_FLOWER_SHELL_Q = 0.72（外冠壳路由门——门语义消费沿承第五例，不重估阈值）`, () => {
    expect(NERIUM_FLOWER_CARD_W_MID).toBeCloseTo(0.035, 6);
    expect(NERIUM_FLOWER_CARD_W_MID, '冻结接口 1——派遣简报冻结命名与值（朵级真比例贴边档卡宽）').toBe((0.032 + 0.038) / 2);
    expect(NERIUM_FLOWER_SHELL_Q, '冻结接口——q ≥ 0.72 门语义消费沿承〔杜鹃 + 山茶 + 栀子 + 紫丁香后第五例〕').toBeCloseTo(0.72, 10);
  }, 30000);
});

describe('常绿直立开展 rounded 密丛多干骨架（4 级链 + 首过渡近地面分枝位：基盘发射 / 干姿直立开展谱 / 近地面分枝 / 4 级链展开 / 末两级簇位 + 全枝轮生密列中段挂点）', () => {
  it('6 干基盘丛发射：干数 = basalStemCount 6、originR ≤ basalOriginRadius×域上界树高（0.055×2.95）、方位全圆覆盖（max 方位间隙 < π）、rank 长度势差首干 > 末干', () => {
    const { stats } = buildTracked(SEED0);
    const p = NERIUM_SLOT0_PROFILE;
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

  it('干倾角 ⊂ [stemLeanMin, +span] = [6°, 14°] 且群内散布混合（「常绿直立大灌木」直立开展谱——rosa 5–13° 直立圆整 ↔ 杜鹃 7–14° 开张之间的直立主相开展带）+ 中干径 Ø ⊂ [2.0, 5.0]cm（2.5–3.2m 多干丛生基径 ~2–4cm 工程带——2.8m 档实测 Ø ~2.4–4.2）', () => {
    const { stats } = buildTracked(SEED0);
    const p = NERIUM_SLOT0_PROFILE;
    let min = Infinity;
    let max = -Infinity;
    for (const s of stats.stems) {
      expect(s.leanDeg, `干倾角 ${s.leanDeg} 应 ⊂ 域 [${p.stemLeanMin}, ${p.stemLeanMin + p.stemLeanSpan}]`).toBeGreaterThanOrEqual(p.stemLeanMin);
      expect(s.leanDeg).toBeLessThanOrEqual(p.stemLeanMin + p.stemLeanSpan);
      min = Math.min(min, s.leanDeg);
      max = Math.max(max, s.leanDeg);
      expect(s.baseRadius * 2, `干基 Ø ${s.baseRadius * 2} 应 ⊂ [2.0, 5.0]cm（多干丛生基径工程带 ~2–5cm——M14 2.8m 档）`).toBeGreaterThanOrEqual(0.02);
      expect(s.baseRadius * 2).toBeLessThanOrEqual(0.05);
    }
    expect(max - min, `干群倾角应散布混合（实测 ${min.toFixed(1)}–${max.toFixed(1)}）`).toBeGreaterThanOrEqual(
      p.stemLeanSpan * 0.25,
    );
  }, 30000);

  it('首过渡双挂点（ts [0.18, 1.0]——0.18 近地面分枝位 + 1.0 延伸延续枝不记侧位）：l1AttachYs 恰 6 位（每干 1 侧枝位——ts < 1 记账、干顶延伸枝属延伸语义非分枝位）、挂点 Y ≥ 0.10×干长、首位组 ⊂ (0.06, 0.18)×涌现树高（族谱系锚在 ts[0] = 0.18：euonymus 0.14–0.18 近地面密丛带同档——下枝满叶〔FRPS「下枝为对生」侧承〕）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.l1AttachYs, '首过渡侧枝挂点应每干恰 1 位（ts 0.18——ts 1.0 延伸枝不记）').toHaveLength(NERIUM_SLOT0_PROFILE.basalStemCount);
    const result = buildTracked(SEED0);
    result.geometry.computeBoundingBox();
    const h = result.geometry.boundingBox!.max.y - result.geometry.boundingBox!.min.y;
    for (let i = 0; i < result.stats.l1AttachYs.length; i++) {
      const y = result.stats.l1AttachYs[i]!;
      expect(y, `挂点 ${i} 应 > 0`).toBeGreaterThan(0);
      expect(y, `干 ${i} 分枝挂点 Y 应 ≥ 0.10×干长（弧长位 t 0.18 ± 0.05 抖动 × cos(lean 6–14°) 的竖向折损下沿）`).toBeGreaterThanOrEqual(
        0.1 * result.stats.stems[i]!.length,
      );
      expect(y / h, `挂点 ${i} 应 ⊂ (0.06, 0.18)×树高（近地面分枝位——实测 ${y.toFixed(3)}/${h.toFixed(3)} ≈ ${(y / h).toFixed(3)}）`).toBeGreaterThan(0.06);
      expect(y / h).toBeLessThan(0.18);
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

  it(`末两级簇位（4 级链实例映射 = L3/L4）：cluster level 全 ⊂ {2, 3} 且两级均有实挂（实测 L3 ${KEPT_L3}/144 全保留 + L4 ${KEPT_L4}/288 中段收疏；枝端簇 L3 ${TIP_L3} / L4 ${TIP_L4}——**枝顶花位路由承接位**）；簇账守恒 保留 ${CLUSTERS_KEPT} + 剔除 ${CLUSTERS_CULLED} = 簇位 ${CLUSTER_SITES}`, () => {
    const { stats } = buildTracked(SEED0);
    const l3 = stats.clusters.filter((c) => c.level === 2).length;
    const l4 = stats.clusters.filter((c) => c.level === 3).length;
    expect(l3 + l4, '保留簇应全部挂 L3/L4（4 级链下末两级）').toBe(stats.clusters.length);
    expect(l3, 'L3 次级簇应实挂').toBeGreaterThan(100);
    expect(l4, 'L4 末级簇应实挂').toBeGreaterThan(100);
    expect(stats.clusters.length + stats.clustersCulled).toBe(
      stats.levelBranches[3]! * NERIUM_SLOT0_PROFILE.clustersL3 + stats.levelBranches[4]! * NERIUM_SLOT0_PROFILE.clustersL4,
    );
    expect(stats.clusters.length, `保留簇快照应 = ${CLUSTERS_KEPT}（探针实测——随 seed 浮动属家族机制，快照锁 slot-0）`).toBe(CLUSTERS_KEPT);
    expect(l3, `L3 保留快照 ${KEPT_L3}（全保留）`).toBe(KEPT_L3);
    expect(l4, `L4 保留快照 ${KEPT_L4}（/288——中段轮生密列收疏）`).toBe(KEPT_L4);
    expect(stats.clusters.filter((c) => c.level === 2 && c.tip).length, 'L3 枝端簇快照（恒叶位）').toBe(TIP_L3);
    expect(stats.clusters.filter((c) => c.level === 3 && c.tip).length, 'L4 枝端簇快照（枝顶花位路由承接位）').toBe(TIP_L4);
    expect(stats.clustersCulled).toBe(CLUSTERS_CULLED);
  }, 30000);

  it('簇-挂点绑定：簇中心 = 挂点位逐位重合（贴枝语义）；簇方向 = 单位向量；簇间间隙 ≥ clusterMinSeparation×(ri+rj) 下界（浮点容差）；r̂ 均值 ≥ 0.7；clusterLeafMax ≤ K9；全枝轮生密列中段挂点（簇位挂点 t ≥ clusterInnerStart 中段带——「叶3-4枚轮生」全株叶列语境）', () => {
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
      NERIUM_SLOT0_PROFILE.clusterMinSeparation - 1e-6,
    );
    expect(stats.cardRhat).toHaveLength(stats.leafCards + stats.flowerCards);
    const rhatMean = stats.cardRhat.reduce((s, r) => s + r, 0) / stats.cardRhat.length;
    expect(rhatMean, '存活卡 r̂ 均值应 ≥ 0.7（壳偏置宽域平摊——节位共享值的并读）').toBeGreaterThanOrEqual(0.7);
    expect(stats.clusterLeafMax, '逐簇烘焙卡数应 ≤ K9（default 轮生叶 / foliage 全轮生叶合并记账）').toBeLessThanOrEqual(K_PER_CLUSTER);
  }, 30000);
});

describe('双卡骨架一致性与分源（D19.2 presetSplitsGeometry——default 盛花红粉花簇 ∥ foliage 纯叶：置换守恒型双卡——卡序惯例第八例）', () => {
  it('双卡皮组逐位相等：组 0 position X/Z 逐位一致 + Y 恒差单一贴地平移常量 + 簇位表/通道表/候选数/通透账全等（骨架/干/簇位/轮生叶位候选生成不读 preset——皮 3252 跨卡恒等的几何侧保证）', () => {
    const d = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, 'foliage');
    const g0 = d.geometry.groups[0]!;
    expect(g0.count, '双卡皮组顶点数应恒等（同拓扑）').toBe(f.geometry.groups[0]!.count);
    expect(g0.count / 3, '皮面跨卡恒等 3252（bark 不读 preset——segs 6 档拓扑）').toBe(BARK_TRIS_HIGH);
    const sliceOf = (attr: string, result: NeriumGeometryResult): number[] => {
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

  it(`卡组分源生效 + 1:1 置换守恒式：default 轮生叶 ${LEAF_DEFAULT} + 花卡 ${FLOWER_DEFAULT} = foliage 全轮生叶 ${LEAF_FOLIAGE}（对账不变量 foliage.leafCards = default.leafCards + default.flowerCards——同存活集 + 零 rng 路由的守恒）；default 叶卡 XZ 逐位 ⊂ foliage 叶卡集；foliage flowerCards 恒 0（结构性保证）；双卡 geometry position 数组互异 + 双卡总面同值（置换守恒——族级断言 harness 新成员路径）`, () => {
    const d = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, 'foliage');
    expect(d.stats.leafCards, `default 轮生叶卡人口应 = 探针快照 ${LEAF_DEFAULT}（花路由后余量——花叶同放伴生叶零减载）`).toBe(LEAF_DEFAULT);
    expect(d.stats.flowerCards, `default 花卡人口应 = 快照 ${FLOWER_DEFAULT}（1 卡 = 1 朵——入门 L4 枝顶簇末 n 位路由）`).toBe(FLOWER_DEFAULT);
    expect(f.stats.leafCards, `foliage 轮生叶卡应 = 快照 ${LEAF_FOLIAGE}（全存活轮生叶——恒全叶载）`).toBe(LEAF_FOLIAGE);
    expect(f.stats.flowerCards, 'foliage 零花卡（结构性保证——花路由结构性关闭）').toBe(0);
    expect(
      f.stats.leafCards,
      '置换守恒式：foliage.leafCards 应 = default.leafCards + default.flowerCards（1:1 置换——rosa/杜鹃/山茶/栀子/紫丁香守恒式第六例）',
    ).toBe(d.stats.leafCards + d.stats.flowerCards);
    // 置换守恒（结构侧）：default 叶域块 XZ 逐位 ⊂ foliage 叶域块集（同存活集零 rng 路由）
    // ——只取叶域块（v < 3.0）的 XZ 键：default 的花卡（花域）不在 foliage 人口内
    const leafDomainXZ = (result: NeriumGeometryResult): string[] => {
      const pos = result.geometry.getAttribute('position');
      const uv = result.geometry.getAttribute('uv');
      const card = result.geometry.groups[1]!;
      const keys: string[] = [];
      for (let base = card.start; base < card.start + card.count; base += 6) {
        if (uv.array[base * 2 + 1]! >= 3.0) continue; // 只测轮生叶卡（花卡另有专断言）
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
    expect(missing, `default 轮生叶应逐位 ⊂ foliage 全轮生叶卡集（失配 ${missing.length} 张——同存活集零 rng 路由）`).toHaveLength(0);
    expect(d.geometry.getAttribute('position').array).not.toEqual(f.geometry.getAttribute('position').array);
    expect(
      d.stats.barkTriangles + d.stats.leafTriangles + d.stats.flowerTriangles,
      'default 总面应 = 3252 + (2032 + 217)×2',
    ).toBe(BARK_TRIS_HIGH + (LEAF_DEFAULT + FLOWER_DEFAULT) * 2);
    expect(f.stats.barkTriangles + f.stats.leafTriangles, 'foliage 总面应 = 3252 + 2249×2').toBe(
      BARK_TRIS_HIGH + LEAF_FOLIAGE * 2,
    );
    // 双卡互异守恒族级断言（皮跨卡恒等 + 互异 + parity——harness 新成员路径）
    assertDualCardAgainstBaseline('nerium', {
      barkDefault: d.stats.barkTriangles,
      barkAlt: f.stats.barkTriangles,
      totalDefault: d.stats.barkTriangles + d.stats.leafTriangles + d.stats.flowerTriangles,
      totalAlt: f.stats.barkTriangles + f.stats.leafTriangles,
      positionsDiffer: true, // 上行 expect 已证互异（互异证据 → 族级守恒面）
    });
  }, 30000);

  it(`通透账守恒：存活 = 候选 ${CARD_CANDIDATES} − 通道 ${CHANNEL_REJECTS} − 密度场 ${GRADIENT_REJECTS}（恒 natural 密度场——双卡共读；候选 = 保留簇 356 × K9）`, () => {
    for (const preset of ['default', 'foliage'] as const) {
      const r = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, preset);
      expect(r.stats.cardCandidates, `${preset} 卡候选应 = 保留簇 356 × K9`).toBe(CARD_CANDIDATES);
      expect(r.stats.channelRejects, `${preset} 通道剔卡应 = 快照 0（双卡共读——簇位本就外段）`).toBe(CHANNEL_REJECTS);
      expect(r.stats.gradientRejects, `${preset} 密度场剔卡应 = 快照 955`).toBe(GRADIENT_REJECTS);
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

describe('轮生节列与下段对生域门控（本资产身份核心——叶序三态族内首次集齐：每节 3 叶 120° 环列 + 节间错位 60° + 节位纵列 + 下段对生域 gardenia K9 律回退）', () => {
  it(`下段对生域门控：轮生域 ${WHORLED_CLUSTERS} 簇 / 对生域 ${OPPOSITE_CLUSTERS} 簇并存（0.26×树高阈两侧均有实挂——FRPS「叶3-4枚轮生，下枝为对生」的域门控落地）；**域分离不变量** max(对生域簇 Y) < min(轮生域簇 Y)（阈值的完美分割——零 rng 确定性门控的结构性保证）；对生域簇 Y/h ≤ 0.28、轮生域簇 Y/h ≥ 0.24（域带近似读数）`, () => {
    const result = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, 'foliage');
    const { stats } = result;
    result.geometry.computeBoundingBox();
    const h = result.geometry.boundingBox!.max.y - result.geometry.boundingBox!.min.y;
    const whorled = stats.clusters.filter((c) => c.whorled);
    const opposite = stats.clusters.filter((c) => !c.whorled);
    expect(whorled.length, `轮生域簇快照应 = ${WHORLED_CLUSTERS}（上段主相）`).toBe(WHORLED_CLUSTERS);
    expect(opposite.length, `对生域簇快照应 = ${OPPOSITE_CLUSTERS}（下段带——「下枝为对生」）`).toBe(OPPOSITE_CLUSTERS);
    const oppMaxY = Math.max(...opposite.map((c) => c.cy));
    const whoMinY = Math.min(...whorled.map((c) => c.cy));
    expect(oppMaxY, `域分离不变量：max(对生域簇 Y) ${oppMaxY.toFixed(3)} 应 < min(轮生域簇 Y) ${whoMinY.toFixed(3)}（0.26×树高阈的完美分割）`).toBeLessThan(whoMinY);
    expect(oppMaxY / h, '对生域簇 Y/h 应 ≤ 0.28（下段带近似读数——门控阈 0.26×totalHeight，涌现 h ≈ totalHeight ±2%）').toBeLessThanOrEqual(0.28);
    expect(whoMinY / h, '轮生域簇 Y/h 应 ≥ 0.24（域带近似读数）').toBeGreaterThanOrEqual(0.24);
  }, 30000);

  /** foliage High 全烘焙卡按簇分组（簇内烘焙序 = 候选 j 序——0..8） */
  function clusterCards(result: NeriumGeometryResult) {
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

  /** 自标定贴地平移量（卡中点 ≈ 簇心 Y 均值差 = 平移量；**空簇除权**——0 卡簇
   *  reduce/length = 0/0 = NaN 会污染 shift 进一切 y 比较〔恢复轮实证：slot-0
   *  存在 1 个 0 卡簇，NaN 比较恒 false 使断言空转假绿〕） */
  function shiftOf(groups: ReturnType<typeof clusterCards>, result: NeriumGeometryResult): number {
    const pairs: { y: number; ci: number }[] = [];
    for (const g of groups) {
      if (g.cards.length === 0) continue;
      pairs.push({ y: g.cards.reduce((s, c) => s + c.y, 0) / g.cards.length, ci: g.ci });
    }
    return pairs.reduce((s, p) => s + p.y - result.stats.clusters[p.ci]!.cy, 0) / pairs.length;
  }

  /** rhat 连等运行解析：烘焙流内同簇卡按「簇内归一化半径精确相等」连等编组（轮生域
   *  同节 3 叶 / 对生域对内 2 叶共享节位抽样值——节点编组重建；相邻节点为不同 rng
   *  落值，float 精确相等只在节内成立 ⇒ 运行长度 = 节内存活卡数、运行序 = 节序 m） */
  function runsOf(rhats: number[]): number[] {
    const lens: number[] = [];
    let i = 0;
    while (i < rhats.length) {
      let j = i + 1;
      while (j < rhats.length && rhats[j] === rhats[i]) j++;
      lens.push(j - i);
      i = j;
    }
    return lens;
  }

  /** 卡偏移的面内分量（剥离簇切向投影：节位纵列偏移 C 与沿枝前倾 0.18 均为切向对齐
   *  ——面内偶对点积若不剥离将被共享 C² 项污染（dot = R²cosθ + C²，外侧节 |C| 至
   *  0.5r 级可使 120° 环列 / 180° 镜像偶对翻正——恢复轮探针实证：剥离后镜像 0 失
   *  败、环列仅 jitter+wobble 尾部 17 对入 [0, cos70°)）。y 分量经 shift 校正） */
  function inPlaneOf(
    g: ReturnType<typeof clusterCards>[number],
    c: NeriumGeometryResult['stats']['clusters'][number],
    shift: number,
    i: number,
  ): { x: number; y: number; z: number } {
    const dx = g.cards[i]!.x - c.cx;
    const dy = g.cards[i]!.y - c.cy - shift;
    const dz = g.cards[i]!.z - c.cz;
    const t = dx * c.dirX + dy * c.dirY + dz * c.dirZ;
    return { x: dx - t * c.dirX, y: dy - t * c.dirY, z: dz - t * c.dirZ };
  }

  /** 簇平面方位角（几何同源标架：u1 = normalize(tangent × UP) 水平、u2 = tangent × u1
   *  ——atan2(偏移·u2, 偏移·u1) 与生成公式 φ = m×60° + p×120° + 抖动 同基） */
  function azimuthOf(v: { x: number; y: number; z: number }, c: NeriumGeometryResult['stats']['clusters'][number]): number {
    let ax = -c.dirZ;
    let az = c.dirX;
    const al = Math.hypot(ax, az) || 1;
    ax /= al;
    az /= al;
    const bx = c.dirY * az;
    const by = c.dirZ * ax - c.dirX * az;
    const bz = -c.dirY * ax;
    return Math.atan2(v.x * bx + v.y * by + v.z * bz, v.x * ax + v.z * az);
  }

  it(`轮生域节位组织（完整节点三元组采样——2026-10-19 恢复轮口径改判记档见文件头）：rhat 连等运行 ≤ 3 且运行数 ≤ 3（同节三重共享 r̂ 的结构上界——全簇无例外）+ 满员簇运行谱恰 [3,3,3]（${WHORL_FULL9} 簇）+ 环列 120° 角距两-tier（面内偶对点积全 < cos70° + ≥98% 严格 < 0）+ 节间错位 60° 数值锁（相邻完整节点同环位方位差 ⊂ 60°±45°——vs 0° 无错位 / 120° 邻槽对齐双判否）+ 节位沿枝切向纵列单调（三节点簇节均切向投影严格递增——节柱读向）`, () => {
    const result = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, 'foliage');
    const groups = clusterCards(result);
    const shift = shiftOf(groups, result);
    let whorlClusters = 0;
    let runOverflow = 0;
    let full9 = 0;
    let patternBad = 0;
    let completeNodes = 0;
    let ringStrict = 0;
    let ringTail = 0;
    let ringBad = 0;
    let threeRun = 0;
    let columnBad = 0;
    let staggerN = 0;
    let staggerBad = 0;
    for (const g of groups) {
      const c = result.stats.clusters[g.ci]!;
      if (!c.whorled) continue; // 只测轮生域（上段主相）
      whorlClusters++;
      const lens = runsOf(g.rhats);
      if (lens.some((l) => l > 3) || lens.length > 3) runOverflow++;
      if (g.cards.length === K_PER_CLUSTER) {
        full9++;
        if (lens.length !== 3 || lens.some((l) => l !== 3)) patternBad++;
      }
      let idx = 0;
      const nodeStarts: number[] = [];
      for (const l of lens) {
        nodeStarts.push(idx);
        if (l === 3) {
          // 完整节点（同节三卡全存活）：环列 120° 角距（面内偶对点积两-tier）
          completeNodes++;
          const u = [inPlaneOf(g, c, shift, idx), inPlaneOf(g, c, shift, idx + 1), inPlaneOf(g, c, shift, idx + 2)].map((v) => {
            const n = Math.hypot(v.x, v.y, v.z) || 1;
            return { x: v.x / n, y: v.y / n, z: v.z / n };
          });
          for (const [a, b] of [[0, 1], [0, 2], [1, 2]] as const) {
            const d = u[a]!.x * u[b]!.x + u[a]!.y * u[b]!.y + u[a]!.z * u[b]!.z;
            if (d >= 0.34) ringBad++;
            else if (d >= 0) ringTail++;
            else ringStrict++;
          }
        }
        idx += l;
      }
      if (lens.length === 3) {
        // 三节点全非空簇：节位沿枝切向纵列单调（节均投影 m0 < m1 < m2）
        threeRun++;
        const proj = (i: number) => (g.cards[i]!.x - c.cx) * c.dirX + (g.cards[i]!.y - c.cy - shift) * c.dirY + (g.cards[i]!.z - c.cz) * c.dirZ;
        const mean = (s: number, n: number) => {
          let acc = 0;
          for (let k = 0; k < n; k++) acc += proj(s + k);
          return acc / n;
        };
        const m0 = mean(nodeStarts[0]!, lens[0]!);
        const m1 = mean(nodeStarts[1]!, lens[1]!);
        const m2 = mean(nodeStarts[2]!, lens[2]!);
        if (!(m0 < m1 && m1 < m2)) columnBad++;
      }
      // 节间错位 60°：相邻完整节点同环位（各自运行内第 p 张）方位差
      for (let m = 0; m + 1 < lens.length; m++) {
        if (lens[m] !== 3 || lens[m + 1] !== 3) continue;
        for (let p = 0; p < 3; p++) {
          const d = azimuthOf(inPlaneOf(g, c, shift, nodeStarts[m + 1]! + p), c) - azimuthOf(inPlaneOf(g, c, shift, nodeStarts[m]! + p), c);
          const dev = Math.abs(Math.atan2(Math.sin(d - Math.PI / 3), Math.cos(d - Math.PI / 3)));
          staggerN++;
          if (dev > (45 * Math.PI) / 180) staggerBad++;
        }
      }
    }
    expect(whorlClusters, '轮生域簇应 = 快照 274（门控上段主相）').toBe(WHORLED_CLUSTERS);
    expect(runOverflow, '轮生域 rhat 连等运行应 ≤ 3 且运行数 ≤ 3（同节三重共享的结构上界——四重共享/第四节即红）').toBe(0);
    expect(full9, `满员轮生簇应 = 快照 ${WHORL_FULL9}（9/9 存活——shell 密度域 P(9/9)≈0.15 的实测子集）`).toBe(WHORL_FULL9);
    expect(patternBad, '满员簇运行谱应恰 [3,3,3]（三节各三重共享 r̂——节点编组正确性的满员强形式）').toBe(0);
    expect(completeNodes, `完整节点（同节三卡全存活）样本应 = 快照 ${WHORL_COMPLETE_NODES}（原 ≥60 满员簇阈的足额替代口径）`).toBe(WHORL_COMPLETE_NODES);
    expect(ringBad, `环列面内偶对点积应全 < cos70°（失配 ${ringBad}——≥70° 分离的环列下界；三卡塌缩/偏侧即红）`).toBe(0);
    expect(ringTail, `自然不齐尾部（[0, cos70°) 偶对）应 = 快照 ${WHORL_RING_TAIL}（jitter 0.2 + wobble 0.15 设计带的尾部——非塌缩）`).toBe(WHORL_RING_TAIL);
    expect(ringStrict + ringTail, '环列偶对总数应 = 完整节点 × 3').toBe(completeNodes * 3);
    expect(ringStrict / (completeNodes * 3), '环列偶对严格 < 0（>90° 分离）占比应 ≥ 0.98（主带全负 + 设计尾部记档）').toBeGreaterThanOrEqual(0.98);
    expect(threeRun, `三节点全非空簇应 = 快照 ${WHORL_THREE_RUN}（节柱纵列断言面）`).toBe(WHORL_THREE_RUN);
    expect(columnBad, `三节点簇节均切向投影应 m0 < m1 < m2 严格递增（失配 ${columnBad}——节柱纵列读向）`).toBe(0);
    expect(staggerN, `节间错位样本应 = 快照 ${WHORL_STAGGER_N}（相邻完整节点同环位对）`).toBe(WHORL_STAGGER_N);
    expect(staggerBad, `节间错位方位差应全 ⊂ 60°±45°（失配 ${staggerBad}——WHORL_NODE_STAGGER π/3 的数值锁；实测 maxDev 36.2°）`).toBe(0);
  }, 30000);

  it(`对生域节位组织（完整对生对采样——2026-10-19 恢复轮口径改判记档见文件头）：rhat 连等运行 ≤ 2 且运行数 ≤ 5（对生对二重共享的结构上界——全簇无例外；三重共享 = 轮生混入即红）+ 对内镜像（面内点积全 < 0——±s 镜像对列卡原律，切向 C² 污染剥离后实测 0 失败，原 10% 容差废止升格全量）+ j8 顶位单生槽沿枝切向（切向投影/r ∈ [1.2, 2.3] 带唯一卡且恒为簇内流末位——gardenia K9 律逐字复制）`, () => {
    const result = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, 'foliage');
    const groups = clusterCards(result);
    const shift = shiftOf(groups, result);
    let oppClusters = 0;
    let runOverflow = 0;
    let completePairs = 0;
    let mirrorBad = 0;
    let terminalSamples = 0;
    let terminalNotLast = 0;
    let terminalBand = 0;
    let multiTerminal = 0;
    for (const g of groups) {
      const c = result.stats.clusters[g.ci]!;
      if (c.whorled) continue; // 只测对生域（下段带）
      oppClusters++;
      const lens = runsOf(g.rhats);
      if (lens.some((l) => l > 2) || lens.length > 5) runOverflow++;
      let idx = 0;
      for (const l of lens) {
        if (l === 2) {
          // 完整对生对（对内双卡全存活）：±s 镜像（面内点积 < 0——剥离节列 C² 污染）
          completePairs++;
          const va = inPlaneOf(g, c, shift, idx);
          const vb = inPlaneOf(g, c, shift, idx + 1);
          const na = Math.hypot(va.x, va.y, va.z) || 1;
          const nb = Math.hypot(vb.x, vb.y, vb.z) || 1;
          if ((va.x * vb.x + va.y * vb.y + va.z * vb.z) / (na * nb) >= 0) mirrorBad++;
        }
        idx += l;
      }
      // j8 顶位单生槽判别：切向投影/r ≥ 1.2 的卡至多一张（对生对带 ≤ 0.75+0.18+噪声
      // < 1.1——节列 1.0r + 切向主导 0.96·rhat 的终端带清晰分离）；存在时必为流末位且 ⊂ [1.2, 2.3]
      const proj = (i: number) => (g.cards[i]!.x - c.cx) * c.dirX + (g.cards[i]!.y - c.cy - shift) * c.dirY + (g.cards[i]!.z - c.cz) * c.dirZ;
      let hi = 0;
      let hiIdx = -1;
      for (let i = 0; i < g.cards.length; i++) {
        const pr = proj(i) / c.radius;
        if (pr >= 1.2) {
          hi++;
          hiIdx = i;
          if (pr > 2.3) terminalBand++;
        }
      }
      if (hi > 1) multiTerminal++;
      if (hi === 1) {
        terminalSamples++;
        if (hiIdx !== g.cards.length - 1) terminalNotLast++;
      }
    }
    expect(oppClusters, '对生域簇应 = 快照 82（门控下段带——「下枝为对生」）').toBe(OPPOSITE_CLUSTERS);
    expect(runOverflow, '对生域 rhat 连等运行应 ≤ 2 且运行数 ≤ 5（对内二重共享 + 4 对生对 + 顶位单生的结构上界）').toBe(0);
    expect(completePairs, `完整对生对样本应 = 快照 ${OPP_COMPLETE_PAIRS}（原 ≥15 满员簇阈的足额替代口径）`).toBe(OPP_COMPLETE_PAIRS);
    expect(mirrorBad, `对生对内面内点积应全 < 0（失配 ${mirrorBad}——±s 镜像对列卡原律；切向 C² 剥离后实测 0 失败）`).toBe(0);
    expect(terminalSamples, `j8 带判别样本应 = 快照 ${OPP_TERMINAL}（j8 存活簇——≥15 阈的足额替代口径）`).toBe(OPP_TERMINAL);
    expect(multiTerminal, '切向终端带卡应每簇至多一张（多张 = 伪终端位，红）').toBe(0);
    expect(terminalNotLast, '终端带卡应恒为簇内烘焙流末位（j8 = 最高候选序——节点编组正确性）').toBe(0);
    expect(terminalBand, '终端带卡切向投影/r 应 ⊂ [1.2, 2.3]（节列 1.0r + 切向主导 0.96·rhat 的解析带——越带即非 j8 位）').toBe(0);
  }, 30000);
});

describe('朵级集生花卡结构（朵级真比例第六例断言面——L4 枝顶簇 isTip + q≥0.72 门 + 候选末 n 位段 + 簇人口 n ∈ {4,…,8} + 俯角带 [5°, 25°] 外向微俯谱）', () => {
  it('花卡全挂 L4 枝顶簇（flowerCardClusters → cluster level = 3 且 tip = true——「聚伞花序顶生，着花数朵」FRPS＝"Inflorescences corymbose, terminal" FOC＝"terminal … in cymes" NC State 三源）；每入门簇 ≤ 8 朵（簇人口统计带上界 + 存活截断）；花卡 ⊂ 门集（门基 flowerGateClusters 跨卡恒等——门不读 preset）', () => {
    const { stats } = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, 'default');
    expect(stats.flowerCardClusters, '花卡簇索引账应与花卡数对齐').toHaveLength(stats.flowerCards);
    expect(stats.flowerGateClusters, `门基快照应 = ${GATE_CLUSTERS}（L4 枝端簇 isTip + q≥0.72 门全过集）`).toHaveLength(GATE_CLUSTERS);
    for (const ci of stats.flowerCardClusters) {
      const c = stats.clusters[ci]!;
      expect(c.level, `花卡簇 ${ci} 应 = L4 末级（level 3——当年生末级枝顶层）`).toBe(3);
      expect(c.tip, `花卡簇 ${ci} 应 = 枝端簇（isTip——枝顶集生位）`).toBe(true);
    }
    const perCluster = new Map<number, number>();
    for (const ci of stats.flowerCardClusters) perCluster.set(ci, (perCluster.get(ci) ?? 0) + 1);
    for (const [ci, n] of perCluster) {
      expect(n, `入门簇 ${ci} 花朵数 ${n} 应 ≤ 8（簇人口 n ∈ {4,…,8} 统计带上界 + 末 n 位段存活截断）`).toBeLessThanOrEqual(8);
      expect(n, `入门簇 ${ci} 花朵数应 ≥ 1`).toBeGreaterThanOrEqual(1);
    }
    const s0f = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, 'foliage');
    for (const ci of stats.flowerGateClusters) {
      const c = stats.clusters[ci]!;
      expect(c.level, `门集簇 ${ci} 应 = L4 末级（level 3）`).toBe(3);
      expect(c.tip, `门集簇 ${ci} 应 = 枝端簇（isTip）`).toBe(true);
    }
    expect(s0f.stats.flowerGateClusters, '门基应跨卡恒等（门不读 preset——门基诊断的结构性保证）').toEqual(stats.flowerGateClusters);
    const gateSet = new Set(stats.flowerGateClusters);
    const flowerClusterSet = new Set(stats.flowerCardClusters);
    for (const ci of flowerClusterSet) {
      expect(gateSet.has(ci), `花卡簇 ${ci} 应 ⊂ 门集（末 n 位存活子集）`).toBe(true);
    }
  }, 30000);

  it('花面俯角带：flowerNodDeg 全 ⊂ [5°, 25°]（外向微俯谱——顶生聚伞外向微俯读向；posHash 确定性散列，零 rng）+ 花位外向（花卡水平位与簇心距 ≤ 总梗 cap + 环散布上界 ~8cm）', () => {
    const result = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, 'default');
    expect(result.stats.flowerNodDeg, '花卡俯角账应与花卡数对齐').toHaveLength(result.stats.flowerCards);
    let nodBad = 0;
    let distBad = 0;
    const pos = result.geometry.getAttribute('position');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let fi = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! < 3.0) continue; // 花卡域 v ∈ [3.0, 5.95]
      const nod = result.stats.flowerNodDeg[fi]!;
      if (nod < 5 - 1e-6 || nod > 25 + 1e-6) nodBad++;
      // 花位水平距簇心（总梗外移 0.5×r cap 3.3cm + 环散布 ≤ ~4cm——外向集生位约束带）
      const ci = result.stats.flowerCardClusters[fi]!;
      const c = result.stats.clusters[ci]!;
      const rmx = (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2;
      const rmz = (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2;
      if (Math.hypot(rmx - c.cx, rmz - c.cz) > 0.09) distBad++;
      fi++;
    }
    expect(fi, '花卡块计数应 = stats.flowerCards（v ≥ 3.0 域判据）').toBe(result.stats.flowerCards);
    expect(nodBad, `花面俯角应全 ⊂ [5°, 25°]（失配 ${nodBad}——外向微俯谱）`).toBe(0);
    expect(distBad, `花位应贴枝顶集生位（总梗 + 环散布约束带内——失配 ${distBad}）`).toBe(0);
  }, 30000);

  it(`花卡人口带：8 槽 default High 花卡 ⊂ [${FLOWER_POP_MIN}, ${FLOWER_POP_MAX}] 且全 > 0（3a 探针实测 90–217——盛花满冠统计态〔「花期几乎全年，夏秋为最盛」株级统计态〕；slot-0 = ${FLOWER_DEFAULT} 快照）`, () => {
    const s0 = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, 'default');
    expect(s0.stats.flowerCards, `slot-0 花卡应 = 快照 ${FLOWER_DEFAULT}`).toBe(FLOWER_DEFAULT);
    for (let slot = 0; slot < 8; slot++) {
      const d = buildTracked(morphSeedOf(ASSET_ID, slot), NERIUM_SHAPE_PROFILES[Math.min(slot, NERIUM_SHAPE_PROFILES.length - 1)]!, 'default');
      expect(d.stats.flowerCards, `slot-${slot} 花卡应 > 0（盛花红粉花簇身份）`).toBeGreaterThan(0);
      expect(d.stats.flowerCards, `slot-${slot} 花卡 ${d.stats.flowerCards} 应 ⊂ 实测带 [${FLOWER_POP_MIN}, ${FLOWER_POP_MAX}]（枝顶集生人口带）`).toBeLessThanOrEqual(FLOWER_POP_MAX);
      expect(d.stats.flowerCards).toBeGreaterThanOrEqual(FLOWER_POP_MIN);
    }
  }, 120000);

  it('花身份 Mid 延续：Mid 花卡 = High 花卡的偶数位子集（末 n 位段 ⊇ j = K−1 = 8 恒入选 Mid 掩码 j%2<1——K9 奇数判例 nandina K3/hibiscus K9/rosa K7 同构；每入门簇 ≥ 1 朵 Mid 存活 ⇒ Mid 人口 > 0 且 < High——奇偶位减载的结构位）+ Mid 花卡簇仍全枝顶', () => {
    const high = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, 'default');
    const mid = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, 'default', 'mid');
    expect(mid.stats.flowerCards, 'Mid 花卡应 > 0（j8 恒入选偶数集——花身份 Mid 延续）').toBeGreaterThan(0);
    expect(mid.stats.flowerCards, 'Mid 花卡应 < High（奇偶位减载——末 n 位段的偶数位子集）').toBeLessThan(high.stats.flowerCards);
    const midHigh = mid.stats.flowerCards / high.stats.flowerCards;
    expect(midHigh, `Mid/High 花卡比应 ⊂ [0.4, 0.65]（实测 ${midHigh.toFixed(3)}——末 n 位段偶数位占比带）`).toBeGreaterThanOrEqual(0.4);
    expect(midHigh).toBeLessThanOrEqual(0.65);
    for (const ci of mid.stats.flowerCardClusters) {
      expect(mid.stats.clusters[ci]!.tip, `Mid 花卡簇 ${ci} 仍应 = 枝端簇`).toBe(true);
      expect(mid.stats.clusters[ci]!.level, `Mid 花卡簇 ${ci} 仍应 = L4 末级`).toBe(3);
    }
  }, 30000);

  it('High 花卡三角形绕向与法线一致：花卡两三角 winding·normal = +1（014.10 修复轮右手基回归锁——rosa 同式：发射序几何法线 = 属性法线 axis；轮生叶卡同判对照全 +1）', () => {
    const result = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, 'default');
    const pos = result.geometry.getAttribute('position');
    const nrm = result.geometry.getAttribute('normal');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let flowerBlocks = 0;
    let flowerBad = 0;
    let leafBad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const isFlower = uv.array[base * 2 + 1]! >= 3.0; // 花卡域 v ∈ [3.0, 5.95]
      if (isFlower) flowerBlocks++;
      // emitCardSpatial 顶点流两三角 (r0,r1,t1) = (0,1,2) / (r0,t1,t0) = (3,4,5)：
      // 发射序边叉积（几何绕向法线）应与属性法线同向（右手序）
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
    expect(flowerBlocks, '断言面非空防伪（slot-0 = 217 朵）').toBeGreaterThan(0);
    expect(flowerBad, 'High 花卡两三角 winding·normal 应恒 +1（绕向与法线一致——014.10 绕向反转缺陷的回归锁）').toBe(0);
    expect(leafBad, '轮生叶卡同判应全 +1（对照组——发射序与法线右手序惯例的校准位）').toBe(0);
  }, 30000);
});

describe('组序与结构计数（D15 恰 2 组 + 三档皮拓扑快照——4 级链的 Mid/Low 两级降位 + 两卡种分项账；皮面三档跨槽恒等经 harness 新成员路径）', () => {
  it('恰 2 组（皮 0 / 卡 1——materialIndex 契约序）+ 皮拓扑三档快照（本地快照——槽间/卡源间恒等）+ 皮面拓扑展开算术（基盖 6×6 + 基干 6×6×6×2 + L1 12×5×4×2 + L2 24×4×3×2 + L3 48×3×2×2 + L4 96×3×2×2——segs 6 档）+ 组账守恒（组 0 = 纯皮、组 1 = (轮生叶 + 花卡) × 2）', () => {
    const p = NERIUM_SLOT0_PROFILE;
    const derived =
      p.basalStemCount * p.stems.radial +
      p.basalStemCount * p.stems.radial * p.stems.segs * 2 +
      p.levels[0]!.radial * p.levels[0]!.segs * 2 * (p.basalStemCount * p.childPlan[0]!.ts.length) +
      p.levels[1]!.radial * p.levels[1]!.segs * 2 * (p.basalStemCount * p.childPlan[0]!.ts.length * p.childPlan[1]!.ts.length) +
      p.levels[2]!.radial * p.levels[2]!.segs * 2 * (p.basalStemCount * p.childPlan[0]!.ts.length * p.childPlan[1]!.ts.length * p.childPlan[2]!.ts.length) +
      p.levels[3]!.radial * p.levels[3]!.segs * 2 * (p.basalStemCount * p.childPlan[0]!.ts.length * p.childPlan[1]!.ts.length * p.childPlan[2]!.ts.length * p.childPlan[3]!.ts.length);
    expect(derived, '皮面拓扑展开算术应 = 本地皮面快照（profile 结构计数的派生复算——笔误拦截）').toBe(BARK_TRIS_HIGH);
    const barkByLevel = { high: 0, mid: 0, low: 0 } as Record<ProceduralLevel, number>;
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, preset, level);
        expect(r.geometry.groups, `${level}/${preset} 应恰 2 组（D15 免组膨胀）`).toHaveLength(2);
        expect(r.geometry.groups[0]!.materialIndex).toBe(0);
        expect(r.geometry.groups[1]!.materialIndex).toBe(1);
        if (preset === 'default') barkByLevel[level] = r.stats.barkTriangles;
        expect(r.geometry.groups[0]!.count / 3, `${level}/${preset} 组 0 三角 = 纯皮拓扑`).toBe(r.stats.barkTriangles);
        expect(
          r.geometry.groups[1]!.count / 3,
          `${level}/${preset} 组 1 三角 = (轮生叶 + 花卡) × 2`,
        ).toBe((r.stats.leafCards + r.stats.flowerCards) * 2);
      }
    }
    expect(barkByLevel.high, 'High 皮 = 3252').toBe(BARK_TRIS_HIGH);
    expect(barkByLevel.mid, 'Mid 皮 = 876（基盖 + 基干 + L1 + L2 隔 1 抽 1）').toBe(BARK_TRIS_MID);
    expect(barkByLevel.low, 'Low 皮 = 492（基盖 + 基干 + L1）').toBe(BARK_TRIS_LOW);
    assertBarkTopologyAgainstBaseline('nerium', barkByLevel);
  }, 60000);
});

describe('uv 三域契约与顶点属性（冻结接口 2——轮生叶卡 [0.0,2.97] ∥ 花卡 [3.0,5.95] ∥ 皮 [6.0,6.97]，域阈值 3.0 / 6.0 族规范第十二数据点；轮生叶卡 u = 横向空间坐标 ∥ **花卡 u = 卡心横向锚 s_c〔T014.10R 单朵卡心锚定——signed 实数 = aLeafRand 同值双消费〕**——两卡种 u 语义分域双契约）', () => {
  /** 6 顶点卡横向空间坐标期望布局（emitCardSpatial 顶点流 r0 r1 t1 | r0 t1 t0——r0/t0 左缘 0 / r1·t1 右缘 1） */
  const U_LAYOUT = [0, 1, 1, 0, 1, 0] as const;
  it('default High 卡组按 v 分流：轮生叶卡块 v ⊂ [0.0, 2.97] + u = 横向空间坐标 {0,1} 布局（族级跨族契约——禁相位式）；花卡块 v ⊂ [3.0, 5.95] + **u = 卡心横向锚 s_c = aLeafRand 同值（T014.10R 单朵卡心锚定——signed 实数 6 顶点同值；3b SDF 朵位锚定卡 uv 中心，归一分母 NERIUM_FLOWER_CARD_W_MID）**；域间隙 (2.97,3.0)/(5.95,6.0) 零几何；卡内 v 根→尖单调；块计数 = 两卡种分项；皮组 v ⊂ [6.0, 6.97]', () => {
    const result = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, 'default');
    const uv = result.geometry.getAttribute('uv');
    const rand = result.geometry.getAttribute('aLeafRand');
    const card = result.geometry.groups[1]!;
    let leafBlocks = 0;
    let flowerBlocks = 0;
    let bad = 0;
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
          if (v < 3.0 - 1e-6 || v > 5.95 + 1e-6) bad++; // 花域（朵级花卡）
          if (Math.abs(u - cardRand) > 1e-9) bad++; // u = 卡心横向锚 s_c（与 aLeafRand 同值——单朵锚定契约，signed 实数）
        } else {
          if (cardRand < 0 || cardRand >= 1) bad++; // 轮生叶卡 rand ∈ [0,1)
          if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) bad++; // 叶域
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++; // u = 横向空间坐标布局
        }
      }
      if (isFlower) flowerBlocks++;
      else leafBlocks++;
    }
    expect(bad, '卡组三域/u 语义/aLeafRand 契约应全量成立（任何域间隙或语义混用即红）').toBe(0);
    expect(leafBlocks, '轮生叶卡块计数应 = stats.leafCards').toBe(result.stats.leafCards);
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
    expect(barkBad, '皮组 v 应全 ⊂ [6.0, 6.97]（逐管归一弧长域——枝龄 v 域门控两段弱色差第十二式 v = 6.0 + ageNorm·0.97 单调〔老 0 ↔ 嫩 1：管基老端/管梢嫩端〕的消费面〔嫩绿灰 ↔ 老灰绿归 3b，段点阈值归 3b〕，与卡域阈值 6.0 严格隔离）').toBe(0);
  }, 30000);

  it('foliage High 卡组全叶域（零花卡块——foliage 零花卡结构性保证）', () => {
    const result = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, 'foliage');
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

  it('aLeafRand 轮生叶卡 ∈ [0,1)（两卡种共用变奏宿主——花卡为 signed 锚同值双消费）/ aBend 卡内根→尖非降（两卡种同公式同常数——花卡面卡的顶点契约实值，分档在 3b 材质侧消费）/ 皮组恒 0；aSeed 几何零提供（实例级归 Runtime/D20.4）+ 无 aCrownQ（3c 域）+ 属性集恰五属性（merge 一致性）', () => {
    const result = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, 'default');
    const bend = result.geometry.getAttribute('aBend');
    const rand = result.geometry.getAttribute('aLeafRand');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let badBend = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) badBend++;
    }
    expect(badBend, '卡内 aBend 应根→尖非降').toBe(0);
    const count = result.geometry.getAttribute('position').count;
    let badRand = 0;
    for (let i = card.start; i < card.start + card.count; i++) {
      if (uv.array[i * 2 + 1]! < 3.0 && (rand.array[i]! < 0 || rand.array[i]! >= 1)) badRand++; // 叶域 rand ∈ [0,1)（花域 rand = signed 锚不定域）
    }
    expect(badRand, '轮生叶卡 aLeafRand 应 ∈ [0,1)（花卡 signed 锚除外——014.10R 同值双消费）').toBe(0);
    const bark = result.geometry.groups[0]!;
    let badZero = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
    }
    expect(badZero, '组 0 aLeafRand/aBend 应恒 0（皮拓扑语义位）').toBe(0);
    expect(count, 'position 顶点计数有限').toBeGreaterThan(0);
    expect(result.geometry.getAttribute('aSeed'), 'aSeed 属性应不存在（几何零提供——实例级归 Runtime）').toBeUndefined();
    expect(result.geometry.getAttribute('aCrownQ'), 'aCrownQ 应不存在（远景代理属性——3c 域）').toBeUndefined();
    for (const attr of ['position', 'normal', 'uv', 'aLeafRand', 'aBend'] as const) {
      expect(result.geometry.getAttribute(attr), `属性 ${attr} 应存在（merge 属性集一致）`).toBeTruthy();
    }
  }, 30000);
});

describe('贴地契约、体量带与参数面（8 槽 × 双卡实测带对账——config 域全槽 ⊆ 工程主窗 [2.5, 3.2]；涌现上溢记档报主代理）', () => {
  it('minY 三档 × 双卡六组合全 0（底部中心原点——贴地平移语义不随档与卡源变化）', () => {
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, NERIUM_SLOT0_PROFILE, preset, level);
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 60000);

  it(`8 槽 High 双卡 h ⊂ [${H_MIN}, ${H_MAX}] / w ⊂ [${W_MIN}, ${W_MAX}]（config 域全槽 ⊆ 工程主窗 [2.5, 3.2]；**涌现上溢记档**：slot-1/3/5 涌现 3.24/3.45/3.58 超主窗上沿——种子涌现因子高端 × 体量域上段，报主代理记档不自行调带〔域值面归 Step 2 冻结〕；FRPS 5m 域外老株端记档）；**涌现 w/h ⊂ [${WH_MIN}, ${WH_MAX}] ⊆ 族工程带 [0.74, 1.22]**（三轮收档后实测 0.786–1.209——BOOST + 外拱下垂双收窄 + CHILD_H_MIX + 上举下限 + 卡级上举五杠杆组，见 neriumGeometry 模块头）；slot-0 锚涌现 ⊂ 锚 2.8 ±10%；皮拓扑跨槽恒等（harness 族级断言——新成员路径）`, () => {
    const barkHighBySlot: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(
          morphSeedOf(ASSET_ID, slot),
          NERIUM_SHAPE_PROFILES[Math.min(slot, NERIUM_SHAPE_PROFILES.length - 1)]!,
          preset,
        );
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        expect(h, `slot-${slot} ${preset} 涌现高应 ⊂ 实测带 [${H_MIN}, ${H_MAX}]（config 域 ⊆ 工程主窗 [2.5, 3.2]；上溢槽记档报主代理）`).toBeGreaterThanOrEqual(H_MIN);
        expect(h).toBeLessThanOrEqual(H_MAX);
        expect(w, `slot-${slot} ${preset} 涌现宽应 ⊂ 实测带 [${W_MIN}, ${W_MAX}]`).toBeGreaterThanOrEqual(W_MIN);
        expect(w).toBeLessThanOrEqual(W_MAX);
        expect(w / h, `slot-${slot} ${preset} 涌现 w/h 应 ⊂ [${WH_MIN}, ${WH_MAX}]（干姿 + 枝级外拱 + 中长卡外伸 + 花位外冠共构——非硬身份带）`).toBeGreaterThanOrEqual(WH_MIN);
        expect(w / h).toBeLessThanOrEqual(WH_MAX);
        expect(r.stats.barkTriangles, `slot-${slot} ${preset} 皮拓扑应跨槽恒等 ${BARK_TRIS_HIGH}（结构计数类）`).toBe(BARK_TRIS_HIGH);
        if (preset === 'default') barkHighBySlot.push(r.stats.barkTriangles);
      }
    }
    assertBarkTopologyAgainstBaseline('nerium', { high: BARK_TRIS_HIGH, mid: BARK_TRIS_MID, low: BARK_TRIS_LOW }, barkHighBySlot);
    const anchor = buildTracked(SEED0);
    anchor.geometry.computeBoundingBox();
    const h0 = anchor.geometry.boundingBox!.max.y - anchor.geometry.boundingBox!.min.y;
    expect(h0, 'slot-0 default 涌现树高应 ⊂ 锚 2.8 ±10% 宽带（3a 实测 2.750 = −1.8%——三轮收档后锚准带内）').toBeGreaterThanOrEqual(2.52);
    expect(h0).toBeLessThanOrEqual(3.08);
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

  it('槽间真实差异（slot-7 丰满端卡人口 ≠ slot-0、皮恒 3252）+ 双卡分源跨槽成立（置换守恒式逐槽成立）', () => {
    const s0 = buildTracked(SEED0);
    const s7 = buildTracked(morphSeedOf(ASSET_ID, 7), NERIUM_SHAPE_PROFILES[7]!);
    expect(s7.geometry.groups[0]!.count, '槽路由后皮拓扑仍恒等').toBe(s0.geometry.groups[0]!.count);
    expect(s7.stats.leafCards, '槽间卡人口应真实差异（slot-7 丰满端 ≠ slot-0——非伪差异）').not.toBe(s0.stats.leafCards);
    const s7f = buildTracked(morphSeedOf(ASSET_ID, 7), NERIUM_SHAPE_PROFILES[7]!, 'foliage');
    expect(s7f.stats.leafCards, '置换守恒式应逐槽成立（foliage.leaf = default.leaf + default.flower）').toBe(
      s7.stats.leafCards + s7.stats.flowerCards,
    );
  }, 60000);

  it('canopyDensity 压低 → 叶卡显著下降（同 seed 同拓扑，密度场真实消费——恒 natural 无键控的干净路径；密度为连续参数不改 rng 消费次数；**花卡人口随密度场**〔末 n 位段同流存活——枝顶集生人口的密度场侧〕）', () => {
    const base = buildTracked(SEED0);
    const sparse = buildTracked(SEED0, { ...NERIUM_SLOT0_PROFILE, canopyDensity: 0.25 });
    expect(sparse.stats.barkTriangles, '皮拓扑不受密度影响').toBe(base.stats.barkTriangles);
    expect(sparse.stats.leafCards, '密度压低 0.92→0.25 应显著降轮生叶（< 50%——密度场真实消费）').toBeLessThan(base.stats.leafCards * 0.5);
    expect(sparse.stats.flowerCards, '花卡人口应随密度场（末 n 位段与叶同流存活——枝顶集生人口的密度场侧）').toBeLessThan(base.stats.flowerCards);
  }, 30000);
});
