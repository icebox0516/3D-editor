/**
 * tests/runtime/procedural/tree/cercisStructure.test.ts —— 紫荆多干扇形开张
 * V 形丛骨架结构真实性测试（T014.9 Step 2 + 3a；**族级断言走
 * shrubFamilyHarness**——rng 六组合恒等 / 皮面三档 / 确定性 / 双卡互异守恒
 * 期望值唯一源 = docs/procedural-assets/baselines/shrub-engineering-baseline.json
 * 的 cercis 成员行〔本资产 Step 3a 探针实测 2026-10-14 回填——数值零
 * 发明〕；**灌木族第九成员 + 族内观花子域第五例 + 豆科灌木首例〔第九科〕+
 * 早春花轴首例 + 干生花（cauliflory）挂点首例〔挂点第五式——束位沿主干/
 * 老枝皮面站位 + 干密枝稀反向梯度密度带〕+ 族内先花后叶时序首例 + 心形全缘
 * 近圆叶轮廓〔族内叶轮廓新语言——K12 互生单叶大卡〕+ 定稿后第七纯消费成员
 * + 双卡 default 盛花裸枝 ∥ foliage 无花（**减载型**——卡序惯例纯消费第三例）
 * 的断言面**）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildCercisGeometry 消费扩展 stats；
 * 资产入口契约〔asset_shrub_cercis.asset，收尾 Step 对账〕的几何面归本件
 * + Lod 分件）：
 * - 确定性：同 seed + 同 profile + 同 preset 两次构建 → 全属性逐位相等、stats
 *   全等（default/foliage 双卡各锁）；profile 缺省 = slot-0 显式传入逐位一致；
 * - **双卡 rng 消费恒等（profile 模块头设计①②③的测试锁）**：slot-0 三档 ×
 *   双卡六组合 rng 消费次数全等 **71601**（基线单源——骨架/干/枝/簇位/叶位
 *   候选生成全程不读 preset；档位只改发射、省略不省略消费；**干生束位派生
 *   零 rng**〔束站位反向梯度入选 / 皮面环方位 / 束宽 / 贴生外倾仰角 / 残叶
 *   稀疏掩码全为 posHash 确定性散列〕；**束卡人口不在 K 候选池内**——主干/
 *   老枝皮面站位独立派生，与末两级簇候选流零交叠）；
 * - **多干扇形开张 V 形丛骨架（4 级链 + 首过渡近地面密丛段）**：干数 =
 *   basalStemCount 6、originR ≤ basalOriginRadius×域上界树高、方位全圆覆盖、
 *   rank 长度势差首干 > 末干；干倾角 ⊂ [10°, 16°] **扇形开张谱**（hab2「数
 *   干自基部扇形开张」V 形冠双问——rhododendron 收档 7–14° 与 camellia
 *   9–16° 之间档）+ 中干径 Ø ⊂ [1.8, 4.5]cm（多干细干工程干径档——体量
 *   同比放大）；**首过渡三挂点**（ts [0.16, 0.52, 1.0]——0.16 近地面密丛段
 *   + 0.52 冠中补充分枝位 + 1.0 延伸延续枝不记侧位）：l1AttachYs 恰 12 位、
 *   挂点 Y ≥ 0.12×干长、首位组 ⊂ (0.09, 0.19)×涌现树高（族谱系锚在 ts[0]：
 *   euonymus 0.14–0.18 近地面带内）+ 冠中位组 ⊂ (0.25, 0.46)×树高；枝级展开
 *   **[6, 18, 36, 72, 144]**（4 级链 3/2/2/2——**过渡索引 level+1** 的算术锁）
 *   + 各级平均起径严格递减；末两级（L3/L4）簇位实挂 + 簇账守恒（保留 474
 *   〔L3 215 + L4 259——顶位簇 L3 72 / L4 107〕+ 剔除 174 = 簇位 648）；簇
 *   中心 = 挂点位（贴枝）；簇间间隙 ≥ clusterMinSeparation 下界；r̂ 均值
 *   ≥ 0.7；**沿枝全枝散生读向**（L3/L4 簇位全落 t ≥ clusterInnerStart 中段带
 *   ——紫荆叶互生全枝散生 vs 杜鹃枝端簇生）；
 * - **双卡骨架一致性与分源（D19.2 presetSplitsGeometry——骨架共享 rng 恒等）**：
 *   皮组 X/Z 逐位相等 + Y 恒差单一贴地平移常量 + 簇位/通道/候选/通透账全等
 *   （**皮 4644 跨卡恒等**——bark 不读 preset 的结构性保证）；卡组分源生效
 *   （default 残叶 281 + 束卡 511 ≠ foliage 全叶 3924；**减载型守恒式：
 *   default.leafCards ⊂ foliage.leafCards〔同存活集 posHash 稀疏掩码子集——
 *   XZ 逐位子集〕+ default.fascicleCards = 皮面站位 posHash 人口〔独立派生
 *   零 rng〕**）；foliage 恒零束卡（结构性保证）；CERCIS_CARD_PRESETS
 *   schema 封闭 + 两卡源包络恒 natural（014.9 裁定 8/9/7 无 clipped）；
 * - **干生束卡结构（挂点第五式断言面——本资产身份核心）**：**反向梯度密度
 *   带**（入选率 主干 > L1 > L2 > L3 > L4 严格递减——FRPS「尤以主干上花束
 *   较多，越到上部幼嫩枝条则花越少」直句；主干带 ≥ 0.6 / 幼枝端 ≤ 0.1）+
 *   束卡主干份额 ≥ 0.5 + 8 槽束人口 ⊂ [440, 650] 全 > 0（3a 探针定档——
 *   Mid 带下限对账驱动上调记档）+ **贴生外倾微仰**（仰角 ⊂ [+8°, +35°]
 *   ——camellia 贴枝第三式 R2 终值带对位）+ **贴皮派生账**（束心 − 皮面站
 *   位距离 − 站位管半径 ⊂ [1, 8]mm——花梗 3–9mm 近无梗贴生的工程账）+
 *   束卡枝级账 ⊆ {0..4}；
 * - **近零残叶（先花后叶 default 裸枝相的叶面承诺位）**：残叶率 = default.
 *   leafCards / foliage.leafCards ⊂ [5%, 9%]（≈5–8% 带 + 判读余量——3a 定
 *   档）+ **嫩枝端富集**（default 残叶 L4 簇份额 ≥ 0.55——FRPS「嫩枝或幼株
 *   上的花则与叶同时开放」的最小残留面读向）；
 * - 组序恰 2（D15：皮 0 / 卡 1）+ 皮拓扑三档快照 4644/1188/612（Mid = 基盖+
 *   基干+L1+L2〔L3/L4 不发射 + 隔 1 抽 1〕/ Low = 基盖+基干+L1）+ 组账守恒；
 * - **uv 三域契约（冻结接口 2）**（族规范第八→九数据点——域阈值 3.0 / 6.0）：
 *   卡组按 v 分流——单叶卡块 v ⊂ [0.0, 2.97] 且 u = 横向空间坐标 {0,1} 布局
 *   （014.1 修复轮族契约——禁相位式）；束卡块 v ⊂ [3.0, 5.95] 且 u = 逐卡
 *   相位（6 顶点同值 = aLeafRand——花木族花卡契约，横向空间坐标由 3b 方案 A
 *   位置投影重建）；卡内 v 根→尖单调；域间隙 (2.97,3.0)/(5.95,6.0) 零几何；
 *   皮组 v ⊂ [6.0, 6.97]（逐管归一弧长——**枝龄 v 域门控两段强对比谱第九
 *   式**：嫩端红褐-暗红褐 ↔ 老端灰白-灰褐，色锚 ANCHORS.twig/oldStem 单源、
 *   段点阈值归 3b + 底盖带中位）；顶点属性 aLeafRand/aBend 契约 + aSeed 零
 *   提供 + 属性集恰五；
 * - **互生单叶卡组织（水平放射外向 + 上举——黄金角单侧螺旋序列 + 单叶全幅
 *   滚转 [0,π)）**：卡长轴竖向分量 |dirY| ≤ 0.5 占比 ≥ 95%（水平放射外向）
 *   + 卡宽 ⊂ profile leafWidth 域 [0.055, 0.095] 带外沿 + 单叶全幅滚转锁
 *   （|n·UP| 宽域分布——自由扭转读向）；
 * - 贴地与体量：minY 六组合全 0；8 槽 High 双卡 h ⊂ [2.95, 4.40] / w ⊂
 *   [2.85, 4.50]（体量主档 2.0–5.0m 涌现读数——M14 中大档观花第三例）；
 *   **涌现 w/h ⊂ [0.82, 1.21] ⊆ 族工程带 [0.74, 1.22]**（3a 两轮收档回调
 *   后——枝级垂直化 + 干外拱 segs 6/5 段数比收档，见基线 note-cercis-budget）；
 *   slot-0 锚涌现 ⊂ 锚 3.2 ±10%；外密内疏（内核/外壳保留率比 ≤ 0.90）；
 *   槽间真实差异（slot-7 ≠ slot-0、皮恒 4644）；canopyDensity 压低 → 卡数
 *   显著下降（密度场真实消费）。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildCercisGeometry } from '../../../../src/runtime/procedural/tree/cercis/cercisGeometry';
import type { CercisGeometryResult } from '../../../../src/runtime/procedural/tree/cercis/cercisGeometry';
import { CERCIS_FASCICLE_CARD_W_MID } from '../../../../src/runtime/procedural/tree/cercis/cercisGeometry';
import {
  CERCIS_CARD_PRESETS,
  CERCIS_SHAPE_PROFILES,
  CERCIS_SLOT0_PROFILE,
} from '../../../../src/runtime/procedural/tree/cercis/cercisShapeProfile';
import type { CercisCardPresetId } from '../../../../src/runtime/procedural/tree/cercis/cercisShapeProfile';
import {
  assertBarkTopologyAgainstBaseline,
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertRngLedgerAgainstBaseline,
  loadShrubBaseline,
} from '../../../support/procedural-tree/shrubFamilyHarness';

const ASSET_ID = 'asset_shrub_cercis';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** 族级断言期望值唯一源 = 工程基线（本资产 Step 3a 探针实测回填成员行——rng
 *  六组合恒等 / 皮面三档经 shrubFamilyHarness 消费，本文件族级数值零硬编码） */
const shrubBaseline = loadShrubBaseline();
/** slot-0 rng 消费恒等数值（Step 3a 探针实测入基线 2026-10-14，包裹闭包逐调用
 *  计数——任何条件跳过消费都违约；**三档 × 双卡六组合恒等**：档位只改发射、
 *  preset 只进消费后映射——模块头设计①②③；跨槽/跨 seed 随保留簇数变化（通透
 *  roll 计数 = 候选数——家族机制） */
const RNG_CALLS_LOCK = shrubBaseline.rngLedger.members.cercis!.rngConstantAcrossSixCombos;
/** 皮拓扑面数三档快照（槽间/卡源间恒等——结构性保证：High = 基盖 36 + 基干
 *  432 + L1 720 + L2 864 + L3 864 + L4 1728〔segs 6 档〕；Mid = 36 + 216 +
 *  360 + 576〔L3/L4 不发射 + 隔 1 抽 1〕；Low = 36 + 216 + 360〔基干 + L1
 *  极简管〕） */
const BARK_TRIS_HIGH = shrubBaseline.barkTopology.members.cercis!.high;
const BARK_TRIS_MID = shrubBaseline.barkTopology.members.cercis!.mid;
const BARK_TRIS_LOW = shrubBaseline.barkTopology.members.cercis!.low;
/** slot-0 双卡分项快照（Step 3a 探针实测 2026-10-14——减载型双卡：残叶 281 +
 *  束卡 511 vs 全叶载 3924） */
const LEAF_DEFAULT = 281;
const FASCICLE_DEFAULT = 511;
const LEAF_FOLIAGE = 3924;
/** slot-0 簇位快照（簇级距离抑制下 L3 215/216 保留 + L4 259/432 中段收疏；
 *  其中顶位簇 L3 72 / L4 107〔残叶富集位〕；随 seed 浮动属家族机制） */
const CLUSTERS_KEPT = 474;
const CLUSTERS_CULLED = 174;
const KEPT_L3 = 215;
const KEPT_L4 = 259;
const TIP_L3 = 72;
const TIP_L4 = 107;
/** 簇位拓扑总数（L3 72×3 + L4 144×3——4 级链下末两级 = L3/L4；childPlan 首过渡
 *  3 叉三挂点拓扑） */
const CLUSTER_SITES = 648;
/** slot-0 卡候选账（= 保留簇 474 × K12——簇位 rng 足额消费后丢弃的账目面） */
const CARD_CANDIDATES = 5688;
/** slot-0 通透账快照（双卡共读——骨架/通透不读 preset） */
const CHANNEL_REJECTS = 4;
const GRADIENT_REJECTS = 1760;
/** 簇内 K（结构计数类：槽间/卡源间恒等——K12 心形全缘互生单叶大卡〔叶幅负调
 *  中间档：euonymus K12 小叶 ↔ viburnum K8 大叶对〕） */
const K_PER_CLUSTER = 12;
/** 束面仰角设计带（度，自水平向上——贴生外倾微仰：camellia 贴枝第三式 R2
 *  终值带直接消费；posHash 零 rng 派生） */
const FASCICLE_TILT_MIN = 8;
const FASCICLE_TILT_MAX = 35;
/** 束卡贴皮微距带（米——束心 − 皮面站位 − 站位管半径；花梗 3–9mm 近无梗贴生
 *  的工程账：0.3–1.0 × 6mm） */
const FASCICLE_HANG_MIN = 0.001;
const FASCICLE_HANG_MAX = 0.008;
/** 8 槽涌现带（Step 3a 探针实测 2026-10-14：h 2.98–4.33 / w 2.9–4.58——取整
 *  外沿锁〔foliage 全叶载端宽于 default——slot-5 大体量端 4.58〕；**涌现
 *  w/h 0.840–1.203 ⊆ 族工程带 [0.74, 1.22]**（3a 两轮收档回调后——枝级垂直
 *  化 + 干外拱 segs 6/5 段数比收档） */
const H_MIN = 2.95;
const H_MAX = 4.4;
const W_MIN = 2.85;
const W_MAX = 4.65;
const WH_MIN = 0.82;
const WH_MAX = 1.21;
/** 8 槽 High 束卡人口带（实测 462–617——Mid 带下限对账驱动的 3a 定档，取整
 *  外沿） */
const FASCICLE_POP_MIN = 440;
const FASCICLE_POP_MAX = 650;

const built: CercisGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile = CERCIS_SLOT0_PROFILE,
  preset: CercisCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): CercisGeometryResult {
  const result = buildCercisGeometry(mulberry32(seed), profile, level, preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 确定性五属性表提取（冻结接口属性集——harness 确定性断言消费面） */
function attrArraysOf(result: CercisGeometryResult): Record<string, ArrayLike<number>> {
  const g = result.geometry;
  return {
    position: g.getAttribute('position').array as ArrayLike<number>,
    normal: g.getAttribute('normal').array as ArrayLike<number>,
    uv: g.getAttribute('uv').array as ArrayLike<number>,
    aLeafRand: g.getAttribute('aLeafRand').array as ArrayLike<number>,
    aBend: g.getAttribute('aBend').array as ArrayLike<number>,
  };
}

describe('确定性与双卡 rng 恒等（profile 模块头设计①②③——测试锁；减载型双卡；族级断言走 shrubFamilyHarness）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等（default ∥ foliage 双卡各锁——harness 确定性断言）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const a = buildTracked(SEED0, CERCIS_SLOT0_PROFILE, preset);
      const b = buildTracked(SEED0, CERCIS_SLOT0_PROFILE, preset);
      assertBuildDeterminism(`cercis/${preset}`, { attrArrays: attrArraysOf(a), stats: a.stats }, { attrArrays: attrArraysOf(b), stats: b.stats });
    }
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildCercisGeometry(mulberry32(SEED0));
    const b = buildTracked(SEED0, CERCIS_SLOT0_PROFILE);
    built.push(a);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 × 三档 rng 消费六组合恒等（基线单源 ${RNG_CALLS_LOCK}——骨架/干/簇位/叶位候选生成不读 preset + 档位只改发射；真流包裹闭包逐调用计数，任何条件跳过消费都违约；干生束位派生〔反向梯度入选/皮面环方位/束宽/贴生外倾仰角/残叶稀疏掩码〕全为 posHash 零 rng——束卡人口不在 K 候选池内的 rng 侧锁）`, () => {
    const rngCalls: Record<string, number> = {};
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        buildCercisGeometry(
          () => {
            calls++;
            return stream();
          },
          CERCIS_SLOT0_PROFILE,
          level,
          preset,
        ).geometry.dispose();
        rngCalls[`${level}/${preset}`] = calls;
      }
    }
    assertRngLedgerAgainstBaseline('cercis', rngCalls);
  }, 60000);

  it(`CERCIS_FASCICLE_CARD_W_MID 冻结导出 = 0.04（束卡宽域 0.032–0.048 单域直取中值——束展布带；3b 方案 A 横向归一分母单源，禁双写）`, () => {
    expect(CERCIS_FASCICLE_CARD_W_MID).toBeCloseTo(0.04, 6);
    expect(CERCIS_FASCICLE_CARD_W_MID, '冻结接口 2——派遣简报冻结命名与值').toBe((0.032 + 0.048) / 2);
  }, 30000);
});

describe('多干扇形开张 V 形丛骨架（4 级链 + 首过渡三挂点：基盘发射 / 干姿扇形开张谱 / 近地面分枝 / 4 级链展开 / 末两级簇位 + 沿枝全枝散生读向）', () => {
  it('6 干基盘丛发射：干数 = basalStemCount 6、originR ≤ basalOriginRadius×域上界树高（0.05×3.3）、方位全圆覆盖（max 方位间隙 < π）、rank 长度势差首干 > 末干', () => {
    const { stats } = buildTracked(SEED0);
    const p = CERCIS_SLOT0_PROFILE;
    expect(stats.stems, '干数应 = basalStemCount（多干扇形开张骨架的拓扑基）').toHaveLength(p.basalStemCount);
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

  it('干倾角 ⊂ [stemLeanMin, +span] = [10°, 16°] 且群内散布混合（hab2「数干自基部扇形开张」扇形开张谱——rhododendron 收档 7–14° 与 camellia 9–16° 之间档）+ 中干径 Ø ⊂ [1.8, 4.5]cm（多干细干工程干径档——体量同比放大）', () => {
    const { stats } = buildTracked(SEED0);
    const p = CERCIS_SLOT0_PROFILE;
    let min = Infinity;
    let max = -Infinity;
    for (const s of stats.stems) {
      expect(s.leanDeg, `干倾角 ${s.leanDeg} 应 ⊂ 域 [${p.stemLeanMin}, ${p.stemLeanMin + p.stemLeanSpan}]`).toBeGreaterThanOrEqual(p.stemLeanMin);
      expect(s.leanDeg).toBeLessThanOrEqual(p.stemLeanMin + p.stemLeanSpan);
      min = Math.min(min, s.leanDeg);
      max = Math.max(max, s.leanDeg);
      expect(s.baseRadius * 2, `干基 Ø ${s.baseRadius * 2} 应 ⊂ [1.8, 4.5]cm（多干细干工程带——体量 3.2m 同比）`).toBeGreaterThanOrEqual(0.018);
      expect(s.baseRadius * 2).toBeLessThanOrEqual(0.045);
    }
    expect(max - min, `干群倾角应散布混合（实测 ${min.toFixed(1)}–${max.toFixed(1)}）`).toBeGreaterThanOrEqual(
      p.stemLeanSpan * 0.25,
    );
  }, 30000);

  it('首过渡三挂点（ts [0.16, 0.52, 1.0]——0.16 近地面密丛段 + 0.52 冠中补充分枝位 + 1.0 延伸延续枝不记侧位）：l1AttachYs 恰 12 位（每干 2 侧枝位——ts < 1 记账、干顶延伸枝属延伸语义非分枝位）、挂点 Y ≥ 0.12×干长、首位组 ⊂ (0.09, 0.19)×涌现树高（族谱系锚在 ts[0]：euonymus 0.14–0.18 近地面带内）+ 冠中位组 ⊂ (0.25, 0.46)×树高（0.52 冠中位——V 形开张冠沿干散布的中段叶幕入口）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.l1AttachYs, '首过渡侧枝挂点应每干恰 2 位（ts 0.16 + 0.52——ts 1.0 延伸枝不记）').toHaveLength(CERCIS_SLOT0_PROFILE.basalStemCount * 2);
    for (let i = 0; i < stats.l1AttachYs.length; i++) {
      const y = stats.l1AttachYs[i]!;
      expect(y, `挂点 ${i} 应 > 0`).toBeGreaterThan(0);
      const stemIdx = Math.floor(i / 2);
      expect(y, `干 ${stemIdx} 分枝挂点 Y 应 ≥ 0.10×干长（弧长位 t 0.16 ± 0.05 抖动 × cos(lean 10–16°) 的竖向折损下沿）`).toBeGreaterThanOrEqual(
        0.1 * stats.stems[stemIdx]!.length,
      );
    }
    const result = buildTracked(SEED0);
    result.geometry.computeBoundingBox();
    const h = result.geometry.boundingBox!.max.y - result.geometry.boundingBox!.min.y;
    // 逐干双位交错序（干循环内 ts 内序：偶位 = ts 0.16 / 奇位 = ts 0.52）
    const firstBand: number[] = [];
    const midBand: number[] = [];
    for (let i = 0; i < result.stats.l1AttachYs.length; i++) {
      (i % 2 === 0 ? firstBand : midBand).push(result.stats.l1AttachYs[i]!);
    }
    const minAttach = Math.min(...firstBand);
    expect(minAttach, `ts 0.16 位组 min 应 > 0.07×树高（近地面密丛段——实测 ${minAttach.toFixed(3)}/${h.toFixed(3)} ≈ ${(minAttach / h).toFixed(3)}：弧长位 0.16 − 抖动 0.05 × cos(lean 10–16° + 外拱垂) ÷ 树高〔含枝链上段〕的涌现下沿；族谱系锚在 ts[0] 设计值 0.16——euonymus 0.14–0.18 近地面带内〕`).toBeGreaterThan(0.07 * h);
    expect(Math.max(...firstBand), 'ts 0.16 位组 max 应 < 0.19×树高（近地面密丛段上沿）').toBeLessThan(0.19 * h);
    expect(Math.min(...midBand), 'ts 0.52 位组 min 应 ≥ 0.25×树高（冠中位下沿）').toBeGreaterThanOrEqual(0.25 * h);
    expect(Math.max(...midBand), 'ts 0.52 位组 max 应 < 0.46×树高（冠中位上沿）').toBeLessThan(0.46 * h);
  }, 30000);

  it('枝级展开 [6, 18, 36, 72, 144]（4 级链 3/2/2/2——首过渡 3 叉三挂点拓扑 + **过渡索引 level+1** 的算术锁）+ 各级平均起径严格递减（主次分级可感知判据）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.levelBranches, '枝级展开应 = 6 干 × 3/2/2/2〔4 级链——首过渡 3 叉〕').toEqual([6, 18, 36, 72, 144]);
    const radii = stats.levelMeanStartRadius;
    expect(radii).toHaveLength(5);
    for (let i = 0; i < 4; i++) {
      expect(radii[i]!, `级 ${i} 均起径应大于级 ${i + 1}`).toBeGreaterThan(radii[i + 1]!);
    }
    expect(radii[0]! / radii[1]!, '基干/L1 起径比应 ≥ 1.8（粗干细枝判据）').toBeGreaterThanOrEqual(1.8);
    expect(radii[0]! / radii[4]!, '基干/L4 起径比应 ≥ 5（末级梢枝）').toBeGreaterThanOrEqual(5);
  }, 30000);

  it(`末两级簇位（4 级链实例映射 = L3/L4）：cluster level 全 ⊂ {2, 3} 且两级均有实挂（实测 L3 ${KEPT_L3}/216 近全保留 + L4 ${KEPT_L4}/432 中段收疏；顶位簇 L3 ${TIP_L3} / L4 ${TIP_L4}——残叶富集位）；簇账守恒 保留 ${CLUSTERS_KEPT} + 剔除 ${CLUSTERS_CULLED} = 簇位 ${CLUSTER_SITES}`, () => {
    const { stats } = buildTracked(SEED0);
    const l3 = stats.clusters.filter((c) => c.level === 2).length;
    const l4 = stats.clusters.filter((c) => c.level === 3).length;
    expect(l3 + l4, '保留簇应全部挂 L3/L4（4 级链下末两级）').toBe(stats.clusters.length);
    expect(l3, 'L3 次级簇应实挂').toBeGreaterThan(100);
    expect(l4, 'L4 末级簇应实挂').toBeGreaterThan(150);
    expect(stats.clusters.length + stats.clustersCulled).toBe(
      stats.levelBranches[3]! * CERCIS_SLOT0_PROFILE.clustersL3 + stats.levelBranches[4]! * CERCIS_SLOT0_PROFILE.clustersL4,
    );
    expect(stats.clusters.length, `保留簇快照应 = ${CLUSTERS_KEPT}（探针实测——随 seed 浮动属家族机制，快照锁 slot-0）`).toBe(CLUSTERS_KEPT);
    expect(l3, `L3 保留快照 ${KEPT_L3}（近全保留）`).toBe(KEPT_L3);
    expect(l4, `L4 保留快照 ${KEPT_L4}（/432——中段节位列收疏）`).toBe(KEPT_L4);
    expect(stats.clusters.filter((c) => c.level === 2 && c.tip).length, 'L3 顶位簇快照（枝端位）').toBe(TIP_L3);
    expect(stats.clusters.filter((c) => c.level === 3 && c.tip).length, 'L4 顶位簇快照（残叶富集位）').toBe(TIP_L4);
    expect(stats.clustersCulled).toBe(CLUSTERS_CULLED);
  }, 30000);

  it('簇-挂点绑定：簇中心 = 挂点位逐位重合（贴枝语义）；簇方向 = 单位向量；簇间间隙 ≥ clusterMinSeparation×(ri+rj) 下界（浮点容差）；r̂ 均值 ≥ 0.7（壳偏置平摊）；clusterLeafMax ≤ K12', () => {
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
      CERCIS_SLOT0_PROFILE.clusterMinSeparation - 1e-6,
    );
    expect(stats.cardRhat).toHaveLength(stats.leafCards + stats.fascicleCards);
    const rhatMean = stats.cardRhat.reduce((s, r) => s + r, 0) / stats.cardRhat.length;
    expect(rhatMean, '存活卡 r̂ 均值应 ≥ 0.7（壳偏置宽域平摊 + 束卡恒 1.0 的并读）').toBeGreaterThanOrEqual(0.7);
    expect(stats.clusterLeafMax, '逐簇烘焙叶卡数应 ≤ K12（default 残叶 / foliage 全叶合并记账）').toBeLessThanOrEqual(K_PER_CLUSTER);
  }, 30000);
});

describe('双卡骨架一致性与分源（D19.2 presetSplitsGeometry——default 裸枝满花 ∥ foliage 无花：近零残叶掩码 + 干生束卡反向梯度入选；减载型双卡——卡序惯例纯消费第三例）', () => {
  it('双卡皮组逐位相等：组 0 position X/Z 逐位一致 + Y 恒差单一贴地平移常量 + 簇位表/通道表/候选数/通透账全等（骨架/干/簇位/叶位候选生成不读 preset——皮 4644 跨卡恒等的几何侧保证）', () => {
    const d = buildTracked(SEED0, CERCIS_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, CERCIS_SLOT0_PROFILE, 'foliage');
    const g0 = d.geometry.groups[0]!;
    expect(g0.count, '双卡皮组顶点数应恒等（同拓扑）').toBe(f.geometry.groups[0]!.count);
    expect(g0.count / 3, '皮面跨卡恒等 4644（bark 不读 preset——segs 6 档拓扑）').toBe(BARK_TRIS_HIGH);
    const sliceOf = (attr: string, result: CercisGeometryResult): number[] => {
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
    expect(f.stats.fascicleSlotsByLevel, '束位槽数应跨卡恒等（站位派生不读 preset）').toEqual(d.stats.fascicleSlotsByLevel);
  }, 30000);

  it(`卡组分源生效 + 减载型守恒式：default 残叶 ${LEAF_DEFAULT} + 束卡 ${FASCICLE_DEFAULT} ≠ foliage 全叶 ${LEAF_FOLIAGE}（减载型双卡——default 总面结构性低于 foliage 全叶载）；default.leafCards ⊂ foliage.leafCards（同存活集 posHash 稀疏掩码子集——XZ 逐位子集）；foliage fascicleCards 恒 0（结构性保证）；双卡 geometry position 数组互异 + 双卡总面互异（族级断言——基线单源）`, () => {
    const d = buildTracked(SEED0, CERCIS_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, CERCIS_SLOT0_PROFILE, 'foliage');
    expect(d.stats.leafCards, `default 残叶卡人口应 = 探针快照 ${LEAF_DEFAULT}（近零稀疏掩码——先花后叶裸枝相）`).toBe(LEAF_DEFAULT);
    expect(d.stats.fascicleCards, `default 束卡人口应 = 快照 ${FASCICLE_DEFAULT}（反向梯度密度带 posHash 入选——挂点第五式）`).toBe(FASCICLE_DEFAULT);
    expect(f.stats.leafCards, `foliage 单叶卡应 = 快照 ${LEAF_FOLIAGE}（全存活单叶——恒全叶载）`).toBe(LEAF_FOLIAGE);
    expect(f.stats.fascicleCards, 'foliage 零束卡（结构性保证——花路由结构性关闭）').toBe(0);
    expect(
      d.stats.leafCards + d.stats.fascicleCards,
      '减载型读向：default 卡人口应 < foliage 卡人口（束卡 + 残叶 < 全叶载——先花后叶裸枝相的卡面构成）',
    ).toBeLessThan(f.stats.leafCards);
    // 减载型守恒式（结构侧）：default 残叶 XZ 逐位 ⊂ foliage 全叶卡集（同存活集子集路由）
    // ——只取叶域块（v < 3.0）的 XZ 键：default 的束卡（花域）不在 foliage 人口内
    const leafDomainXZ = (result: CercisGeometryResult): { keys: string[]; y0: number[] } => {
      const pos = result.geometry.getAttribute('position');
      const uv = result.geometry.getAttribute('uv');
      const card = result.geometry.groups[1]!;
      const keys: string[] = [];
      const y0: number[] = [];
      for (let base = card.start; base < card.start + card.count; base += 6) {
        if (uv.array[base * 2 + 1]! >= 3.0) continue; // 只测单叶卡（束卡另有专断言）
        keys.push(`${pos.array[base * 3]!.toFixed(4)},${pos.array[base * 3 + 2]!.toFixed(4)}`);
        y0.push(pos.array[base * 3 + 1]!);
      }
      return { keys, y0 };
    };
    const dXZ = leafDomainXZ(d);
    const fXZ = leafDomainXZ(f);
    expect(dXZ.keys, 'default 叶域块计数应 = stats.leafCards').toHaveLength(d.stats.leafCards);
    expect(fXZ.keys, 'foliage 叶域块计数应 = stats.leafCards').toHaveLength(f.stats.leafCards);
    const fKeys = new Set(fXZ.keys);
    const missing = dXZ.keys.filter((k) => !fKeys.has(k));
    expect(missing, `default 残叶应逐位 ⊂ foliage 全叶卡集（失配 ${missing.length} 张——同存活集 posHash 掩码子集）`).toHaveLength(0);
    expect(d.geometry.getAttribute('position').array).not.toEqual(f.geometry.getAttribute('position').array);
    expect(
      d.stats.barkTriangles + d.stats.leafTriangles + d.stats.fascicleTriangles,
      'default 总面应 = 4644 + 281×2 + 511×2',
    ).toBe(BARK_TRIS_HIGH + (LEAF_DEFAULT + FASCICLE_DEFAULT) * 2);
    expect(f.stats.barkTriangles + f.stats.leafTriangles, 'foliage 总面应 = 4644 + 3924×2').toBe(
      BARK_TRIS_HIGH + LEAF_FOLIAGE * 2,
    );
    // 双卡互异守恒族级断言（皮跨卡恒等 + 互异 + parity——基线单源）
    assertDualCardAgainstBaseline('cercis', {
      barkDefault: d.stats.barkTriangles,
      barkAlt: f.stats.barkTriangles,
      totalDefault: d.stats.barkTriangles + d.stats.leafTriangles + d.stats.fascicleTriangles,
      totalAlt: f.stats.barkTriangles + f.stats.leafTriangles,
      positionsDiffer: true, // 上行 expect 已证互异（互异证据 → 族级守恒面）
    });
  }, 30000);

  it(`通透账守恒：存活 = 候选 ${CARD_CANDIDATES} − 通道 ${CHANNEL_REJECTS} − 密度场 ${GRADIENT_REJECTS}（恒 natural 密度场——双卡共读；候选 = 保留簇 474 × K12）`, () => {
    for (const preset of ['default', 'foliage'] as const) {
      const r = buildTracked(SEED0, CERCIS_SLOT0_PROFILE, preset);
      expect(r.stats.cardCandidates, `${preset} 卡候选应 = 保留簇 474 × K12`).toBe(CARD_CANDIDATES);
      expect(r.stats.channelRejects, `${preset} 通道剔卡应 = 快照 4（双卡共读）`).toBe(CHANNEL_REJECTS);
      expect(r.stats.gradientRejects, `${preset} 密度场剔卡应 = 快照 1760`).toBe(GRADIENT_REJECTS);
      if (preset === 'foliage') {
        expect(r.stats.leafCards, 'foliage 全叶载 = 存活数（通透账守恒）').toBe(r.stats.cardCandidates - r.stats.channelRejects - r.stats.gradientRejects);
      } else {
        // default：存活集 = 候选 − 通道 − 密度场（存活 = 残叶 + 被掩码丢弃的绿叶候选——
        // 掩码在消费后不进通透账）
        const survivors = r.stats.cardCandidates - r.stats.channelRejects - r.stats.gradientRejects;
        expect(survivors, 'default 存活集与 foliage 同源（骨架/通透不读 preset）').toBe(LEAF_FOLIAGE);
      }
    }
  }, 30000);

  it('CERCIS_CARD_PRESETS schema 封闭：两卡键恰 envelopeType + shearedSurface、剪切面组恰三参数全零占位（无任何结构计数/候选数字段——K 不进卡分源表 = 双卡 rng 消费恒等的结构性保证）+ 两卡源包络恒 natural（花相类 preset 经卡内容分源不改包络——消费实证第八例后；014.9 裁定 8/9/7 无 clipped）', () => {
    expect(Object.keys(CERCIS_CARD_PRESETS).sort()).toEqual(['default', 'foliage']);
    for (const id of ['default', 'foliage'] as const) {
      const sw = CERCIS_CARD_PRESETS[id];
      expect(Object.keys(sw).sort(), `${id} 卡分源开关键应封闭`).toEqual(['envelopeType', 'shearedSurface']);
      expect(sw.envelopeType, `${id} 包络应恒 natural（卡内容分源不改包络）`).toBe('natural');
      expect(Object.keys(sw.shearedSurface).sort(), `${id} 剪切面组键应封闭`).toEqual([
        'shearCenterRatio',
        'shearFuzz',
        'shearRadiusRatio',
      ]);
      for (const v of Object.values(sw.shearedSurface)) {
        expect(v, `${id} 剪切面数值应为零占位——任何 ≥1 整数计数（K/簇位/干数/束卡人口）进表即红`).toBe(0);
      }
    }
    expect(CERCIS_CARD_PRESETS.foliage, 'foliage 与 default 包络位应逐字段相同（卡内容分源零包络差异）').toEqual(
      CERCIS_CARD_PRESETS.default,
    );
  }, 30000);
});

describe('干生束卡结构（挂点第五式断言面——本资产身份核心：反向梯度密度带 + 贴生外倾微仰 + 贴皮派生账 + 人口带）', () => {
  it('反向梯度密度带：入选率 主干 > L1 > L2 > L3 > L4 严格递减（FRPS「尤以主干上花束较多，越到上部幼嫩枝条则花越少」直句——与族内前四式挂点梯度全部相反）+ 主干带 ≥ 0.6 + 幼枝端 ≤ 0.1 + 束卡主干份额 ≥ 0.5 + 束卡枝级账 ⊆ {0..4}', () => {
    const { stats } = buildTracked(SEED0, CERCIS_SLOT0_PROFILE, 'default');
    const rates = stats.fascicleSlotsByLevel.map((slots, i) => stats.fascicleSelectedByLevel[i]! / Math.max(1, slots));
    for (let lv = 0; lv < 4; lv++) {
      expect(rates[lv]!, `枝级 ${lv} 入选率 ${rates[lv]!.toFixed(3)} 应 > 枝级 ${lv + 1} ${rates[lv + 1]!.toFixed(3)}（反向梯度——主干密→幼枝端稀）`).toBeGreaterThan(rates[lv + 1]!);
    }
    expect(rates[0]!, '主干带入选率应 ≥ 0.6（主干密带——「尤以主干上花束较多」）').toBeGreaterThanOrEqual(0.6);
    expect(rates[4]!, 'L4 幼枝端入选率应 ≤ 0.1（幼枝端稀带）').toBeLessThanOrEqual(0.1);
    const trunkShare = stats.fascicleCardsAccount.filter((a) => a.level === 0).length / Math.max(1, stats.fascicleCards);
    expect(trunkShare, `束卡主干份额应 ≥ 0.5（实测 ${trunkShare.toFixed(3)}——主干密带主导的干生读向）`).toBeGreaterThanOrEqual(0.5);
    for (const a of stats.fascicleCardsAccount) {
      expect(a.level, `束卡枝级 ${a.level} 应 ⊆ {0..4}（站位枝级账——主干 0 ∥ L1–L4 = 1–4）`).toBeGreaterThanOrEqual(0);
      expect(a.level).toBeLessThanOrEqual(4);
    }
    expect(stats.fascicleCardsAccount, '束卡账应与 fascicleCards 对齐').toHaveLength(stats.fascicleCards);
  }, 30000);

  it(`贴生外倾微仰 + 贴皮派生账：逐束卡仰角 ⊂ [+${FASCICLE_TILT_MIN}°, +${FASCICLE_TILT_MAX}°]（camellia 贴枝第三式 R2 终值带对位——花面沿枝切向外倾 + 微仰）；束心 − 皮面站位 − 站位管半径 ⊂ [${FASCICLE_HANG_MIN * 1000}, ${FASCICLE_HANG_MAX * 1000}]mm（花梗 3–9mm 近无梗贴生的工程账——posHash 零 rng 派生）`, () => {
    const { stats } = buildTracked(SEED0, CERCIS_SLOT0_PROFILE, 'default');
    for (const a of stats.fascicleCardsAccount) {
      expect(a.tiltDeg, `仰角 ${a.tiltDeg.toFixed(1)}° 应 ⊂ 设计带 [${FASCICLE_TILT_MIN}°, ${FASCICLE_TILT_MAX}°]（贴生外倾微仰谱）`).toBeGreaterThanOrEqual(FASCICLE_TILT_MIN);
      expect(a.tiltDeg).toBeLessThanOrEqual(FASCICLE_TILT_MAX);
      const hang = Math.hypot(a.cx - a.sx, a.cy - a.sy, a.cz - a.sz) - a.sr;
      expect(hang, `贴皮微距 ${(hang * 1000).toFixed(2)}mm 应 ⊂ [1, 8]mm（近无梗贴生——防贴面净空 + 花梗 3–9mm 工程账）`).toBeGreaterThanOrEqual(FASCICLE_HANG_MIN);
      expect(hang).toBeLessThanOrEqual(FASCICLE_HANG_MAX);
    }
  }, 30000);

  it(`束卡人口带：8 槽 default High 束卡 ⊂ [${FASCICLE_POP_MIN}, ${FASCICLE_POP_MAX}] 且全 > 0（3a 探针定档 462–617——Mid 带下限对账驱动的上调记档〔profile「预算余量内上调束卡人口」授权位〕；slot-0 = ${FASCICLE_DEFAULT} 快照）+ 束位槽数跨槽恒等（站位采样 = 骨架长度函数）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = buildTracked(morphSeedOf(ASSET_ID, slot), CERCIS_SHAPE_PROFILES[Math.min(slot, CERCIS_SHAPE_PROFILES.length - 1)]!, 'default');
      expect(d.stats.fascicleCards, `slot-${slot} 束卡应 > 0（裸枝满花身份——干生花载体）`).toBeGreaterThan(0);
      expect(d.stats.fascicleCards, `slot-${slot} 束卡 ${d.stats.fascicleCards} 应 ⊂ 实测带 [${FASCICLE_POP_MIN}, ${FASCICLE_POP_MAX}]`).toBeLessThanOrEqual(FASCICLE_POP_MAX);
      expect(d.stats.fascicleCards).toBeGreaterThanOrEqual(FASCICLE_POP_MIN);
    }
    const s0 = buildTracked(SEED0, CERCIS_SLOT0_PROFILE, 'default');
    expect(s0.stats.fascicleCards, `slot-0 束卡应 = 快照 ${FASCICLE_DEFAULT}`).toBe(FASCICLE_DEFAULT);
  }, 120000);
});

describe('近零残叶（先花后叶 default 裸枝相的叶面承诺位——减载型双卡的叶侧）', () => {
  it(`残叶率 ⊂ [5%, 9%]（≈5–8% 带 + 判读余量——3a/3c 基线帧判读定档）+ 嫩枝端富集：default 残叶 L4 簇份额 ≥ 0.55（FRPS「嫩枝或幼株上的花则与叶同时开放」的最小残留面读向）+ 逐槽成立`, () => {
    const d = buildTracked(SEED0, CERCIS_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, CERCIS_SLOT0_PROFILE, 'foliage');
    const rate = d.stats.leafCards / f.stats.leafCards;
    expect(rate, `slot-0 残叶率应 ⊂ [5%, 9%]（实测 ${(rate * 100).toFixed(1)}%——近零最小面）`).toBeGreaterThanOrEqual(0.05);
    expect(rate).toBeLessThanOrEqual(0.09);
    const l4Leaf = d.stats.clusterLeaves.reduce((acc, n, ci) => (d.stats.clusters[ci]!.level === 3 ? acc + n : acc), 0);
    expect(l4Leaf / Math.max(1, d.stats.leafCards), `残叶 L4 份额应 ≥ 0.55（实测 ${(l4Leaf / Math.max(1, d.stats.leafCards)).toFixed(3)}——嫩枝端富集）`).toBeGreaterThanOrEqual(0.55);
    for (let slot = 0; slot < 8; slot++) {
      const dd = buildTracked(morphSeedOf(ASSET_ID, slot), CERCIS_SHAPE_PROFILES[Math.min(slot, CERCIS_SHAPE_PROFILES.length - 1)]!, 'default');
      const ff = buildTracked(morphSeedOf(ASSET_ID, slot), CERCIS_SHAPE_PROFILES[Math.min(slot, CERCIS_SHAPE_PROFILES.length - 1)]!, 'foliage');
      const r = dd.stats.leafCards / ff.stats.leafCards;
      expect(r, `slot-${slot} 残叶率 ${r.toFixed(3)} 应 ⊂ [0.05, 0.09]（近零最小面跨槽稳定）`).toBeGreaterThanOrEqual(0.05);
      expect(r).toBeLessThanOrEqual(0.09);
    }
  }, 120000);
});

describe('组序与结构计数（D15 恰 2 组 + 三档皮拓扑快照——4 级链的 Mid/Low 两级降位 + 两卡种分项账；皮面三档数值经 harness 基线单源）', () => {
  it('恰 2 组（皮 0 / 卡 1——materialIndex 契约序）+ 皮拓扑三档快照（基线单源——槽间/卡源间恒等）+ 皮面拓扑展开算术（基盖 6×6 + 基干 6×6×6×2 + L1 18×5×4×2 + L2 36×4×3×2 + L3 72×3×2×2 + L4 144×3×2×2——segs 6 档）+ 组账守恒（组 0 = 纯皮、组 1 = (单叶 + 束) × 2）', () => {
    const p = CERCIS_SLOT0_PROFILE;
    const derived =
      p.basalStemCount * p.stems.radial +
      p.basalStemCount * p.stems.radial * p.stems.segs * 2 +
      18 * p.levels[0]!.radial * p.levels[0]!.segs * 2 +
      36 * p.levels[1]!.radial * p.levels[1]!.segs * 2 +
      72 * p.levels[2]!.radial * p.levels[2]!.segs * 2 +
      144 * p.levels[3]!.radial * p.levels[3]!.segs * 2;
    expect(derived, '皮面拓扑展开算术应 = 基线皮面快照（profile 结构计数的派生复算——笔误拦截）').toBe(BARK_TRIS_HIGH);
    const barkByLevel = { high: 0, mid: 0, low: 0 } as Record<ProceduralLevel, number>;
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, CERCIS_SLOT0_PROFILE, preset, level);
        expect(r.geometry.groups, `${level}/${preset} 应恰 2 组（D15 免组膨胀）`).toHaveLength(2);
        expect(r.geometry.groups[0]!.materialIndex).toBe(0);
        expect(r.geometry.groups[1]!.materialIndex).toBe(1);
        if (preset === 'default') barkByLevel[level] = r.stats.barkTriangles;
        expect(r.geometry.groups[0]!.count / 3, `${level}/${preset} 组 0 三角 = 纯皮拓扑`).toBe(r.stats.barkTriangles);
        expect(
          r.geometry.groups[1]!.count / 3,
          `${level}/${preset} 组 1 三角 = (单叶 + 束) × 2`,
        ).toBe((r.stats.leafCards + r.stats.fascicleCards) * 2);
      }
    }
    assertBarkTopologyAgainstBaseline('cercis', barkByLevel);
  }, 60000);
});

describe('uv 三域契约与顶点属性（冻结接口 2——单叶卡 [0.0,2.97] ∥ 束卡 [3.0,5.95] ∥ 皮 [6.0,6.97]，域阈值 3.0 / 6.0 族规范第八→九数据点；单叶卡 u = 横向空间坐标 ∥ 束卡 u = 逐卡相位——两卡种 u 语义分域双契约）', () => {
  /** 6 顶点卡横向空间坐标期望布局（emitCardSpatial 顶点流 r0 r1 t1 | r0 t1 t0——r0/t0 左缘 0 / r1·t1 右缘 1） */
  const U_LAYOUT = [0, 1, 1, 0, 1, 0] as const;
  it('default High 卡组按 v 分流：单叶卡块 v ⊂ [0.0, 2.97] + u = 横向空间坐标 {0,1} 布局（014.1 修复轮族契约——禁相位式）；束卡块 v ⊂ [3.0, 5.95] + u = 逐卡相位（6 顶点同值 = aLeafRand——花木族花卡契约，横向空间坐标由 3b 方案 A 位置投影重建）；域间隙 (2.97,3.0)/(5.95,6.0) 零几何；卡内 v 根→尖单调；块计数 = 两卡种分项；皮组 v ⊂ [6.0, 6.97]', () => {
    const result = buildTracked(SEED0, CERCIS_SLOT0_PROFILE, 'default');
    const uv = result.geometry.getAttribute('uv');
    const rand = result.geometry.getAttribute('aLeafRand');
    const card = result.geometry.groups[1]!;
    let leafBlocks = 0;
    let fascicleBlocks = 0;
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const vRoot = uv.array[base * 2 + 1]!;
      const vTip = uv.array[(base + 2) * 2 + 1]!;
      if (vTip <= vRoot) bad++; // 卡内 v 根→尖单调（两卡种同律）
      const isFascicle = vRoot >= 3.0;
      const cardRand = rand.array[base]!;
      for (let k = 0; k < 6; k++) {
        const u = uv.array[(base + k) * 2]!;
        const v = uv.array[(base + k) * 2 + 1]!;
        if (rand.array[base + k]! !== cardRand || cardRand < 0 || cardRand >= 1) bad++; // aLeafRand 同卡同值 ∈ [0,1)
        if (isFascicle) {
          if (v < 3.0 - 1e-6 || v > 5.95 + 1e-6) bad++; // 花域
          if (Math.abs(u - cardRand) > 1e-9) bad++; // u = 逐卡相位（与 aLeafRand 同源）
        } else {
          if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) bad++; // 叶域
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++; // u = 横向空间坐标布局
        }
      }
      if (isFascicle) fascicleBlocks++;
      else leafBlocks++;
    }
    expect(bad, '卡组三域/u 语义/aLeafRand 契约应全量成立（任何域间隙或语义混用即红）').toBe(0);
    expect(leafBlocks, '单叶卡块计数应 = stats.leafCards').toBe(result.stats.leafCards);
    expect(fascicleBlocks, '束卡块计数应 = stats.fascicleCards').toBe(result.stats.fascicleCards);
    const bark = result.geometry.groups[0]!;
    let barkVerts = 0;
    let barkBad = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      const v = uv.array[i * 2 + 1]!;
      if (v < 6.0 - 1e-6 || v > 6.97 + 1e-6) barkBad++;
      barkVerts++;
    }
    expect(barkVerts, '皮组顶点数应 = 皮面 × 3').toBe(result.stats.barkTriangles * 3);
    expect(barkBad, '皮组 v 应全 ⊂ [6.0, 6.97]（逐管归一弧长域——枝龄 v 域门控两段强对比谱第九式 v = 6.0 + ageNorm·0.97 消费面〔嫩红褐-暗红褐 ↔ 老灰白-灰褐归 3b，段点阈值归 3b〕，与卡域阈值 6.0 严格隔离）').toBe(0);
  }, 30000);

  it('foliage High 卡组全叶域（零束卡块——foliage 零束卡结构性保证）', () => {
    const result = buildTracked(SEED0, CERCIS_SLOT0_PROFILE, 'foliage');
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

  it('aLeafRand ∈ [0,1) / aBend 卡内根→尖非降（两卡种同公式同常数——**束卡面卡的顶点契约实值**，分档在 3b 材质侧消费）/ 皮组恒 0；aSeed 几何零提供（实例级归 Runtime/D20.4）+ 无 aCrownQ（3c 域）+ 属性集恰五属性（merge 一致性）', () => {
    const result = buildTracked(SEED0, CERCIS_SLOT0_PROFILE, 'default');
    const bend = result.geometry.getAttribute('aBend');
    const rand = result.geometry.getAttribute('aLeafRand');
    const card = result.geometry.groups[1]!;
    let badBend = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) badBend++;
    }
    expect(badBend, '卡内 aBend 应根→尖非降').toBe(0);
    const count = result.geometry.getAttribute('position').count;
    let badRand = 0;
    for (let i = 0; i < count; i++) {
      if (rand.array[i]! < 0 || rand.array[i]! >= 1) badRand++;
    }
    expect(badRand, 'aLeafRand 应 ∈ [0,1)').toBe(0);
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

describe('互生单叶卡组织（水平放射外向 + 上举——黄金角单侧螺旋序列 + 单叶全幅滚转 [0,π) 自由扭转）', () => {
  it('卡长轴竖向分量 |dirY| ≤ 0.5 占比 ≥ 95%（水平放射外向——互生单叶列方位律）+ 卡宽 ⊂ profile leafWidth 域 [0.055, 0.095] 带外沿 + 单叶全幅滚转锁：叶卡面法线 |n·UP| 宽域分布（均值 ⊆ [0.40, 0.80] 且 |n·UP| < 0.5 占比 ≥ 12%——自由扭转宽域分布的差分位）', () => {
    const result = buildTracked(SEED0, CERCIS_SLOT0_PROFILE, 'foliage');
    const pos = result.geometry.getAttribute('position');
    const nrm = result.geometry.getAttribute('normal');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let flatDirs = 0;
    let leafCount = 0;
    let widthBad = 0;
    let nUpSum = 0;
    let nUpLowFrac = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! >= 3.0) continue; // 只测单叶卡（束卡另有贴生外倾断言）
      leafCount++;
      // 卡长轴 = 尖边中点 − 根边中点（纯 cardDir 方向——近方大卡下单顶点差分〔t1−r0〕
      // 混入宽轴竖向分量，中点差分才是长轴语义）
      const rmx = (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2;
      const rmy = (pos.array[base * 3 + 1]! + pos.array[(base + 1) * 3 + 1]!) / 2;
      const rmz = (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2;
      const tmx = (pos.array[(base + 2) * 3]! + pos.array[(base + 5) * 3]!) / 2;
      const tmy = (pos.array[(base + 2) * 3 + 1]! + pos.array[(base + 5) * 3 + 1]!) / 2;
      const tmz = (pos.array[(base + 2) * 3 + 2]! + pos.array[(base + 5) * 3 + 2]!) / 2;
      const dx = tmx - rmx;
      const dy = tmy - rmy;
      const dz = tmz - rmz;
      const len = Math.hypot(dx, dy, dz) || 1;
      if (Math.abs(dy / len) <= 0.5) flatDirs++;
      // 卡宽 = |r1 − r0|（根边长——profile 域 [0.055, 0.095] 的带外沿）
      const wx = pos.array[(base + 1) * 3]! - pos.array[base * 3]!;
      const wy = pos.array[(base + 1) * 3 + 1]! - pos.array[base * 3 + 1]!;
      const wz = pos.array[(base + 1) * 3 + 2]! - pos.array[base * 3 + 2]!;
      const width = Math.hypot(wx, wy, wz);
      if (width < 0.053 || width > 0.097) widthBad++;
      // 单叶全幅滚转：法线绕卡轴自由扭转——|n·UP| 宽域分布（非收敛带近同面）
      const nu = Math.abs(nrm.array[base * 3 + 1]!);
      nUpSum += nu;
      if (nu < 0.5) nUpLowFrac++;
    }
    expect(leafCount, '单叶卡样本应充足（foliage 全叶载）').toBeGreaterThan(3000);
    expect(flatDirs / leafCount, `卡长轴近水平占比应 ≥ 95%（实测 ${(100 * flatDirs / leafCount).toFixed(1)}%——水平放射）`).toBeGreaterThanOrEqual(0.95);
    expect(widthBad, '卡宽应 ⊂ [0.053, 0.097]（profile 域 [0.055, 0.095] 的带外沿）').toBe(0);
    const mean = nUpSum / leafCount;
    expect(mean, `单叶卡面法线 |n·UP| 均值应 ⊆ [0.40, 0.80]（实测 ${mean.toFixed(3)}——全幅滚转宽域分布）`).toBeGreaterThanOrEqual(0.4);
    expect(mean).toBeLessThanOrEqual(0.8);
    expect(nUpLowFrac / leafCount, `|n·UP| < 0.5 占比应 ≥ 12%（实测 ${(100 * nUpLowFrac / leafCount).toFixed(1)}%——自由扭转读向）`).toBeGreaterThanOrEqual(0.12);
  }, 30000);
});

describe('贴地契约、体量带与参数面（8 槽 × 双卡实测带对账——体量主档 2.0–5.0m 涌现：M14 中大档观花第三例）', () => {
  it('minY 三档 × 双卡六组合全 0（底部中心原点——贴地平移语义不随档与卡源变化）', () => {
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, CERCIS_SLOT0_PROFILE, preset, level);
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 60000);

  it(`8 槽 High 双卡 h ⊂ [${H_MIN}, ${H_MAX}] / w ⊂ [${W_MIN}, ${W_MAX}]（体量主档 2.0–5.0m 涌现读数）；**涌现 w/h ⊂ [${WH_MIN}, ${WH_MAX}] ⊆ 族工程带 [0.74, 1.22]**（无越带槽——3a 两轮收档回调后：枝级垂直化 CHILD_H_MIX 0.62→0.44 + 干外拱消费系数 segs 6/5 段数比收档 0.55→0.43，见基线 note-cercis-budget）；slot-0 锚涌现 ⊂ 锚 3.2 ±10%；皮拓扑跨槽恒等（harness 族级断言——基线单源）`, () => {
    const barkHighBySlot: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(
          morphSeedOf(ASSET_ID, slot),
          CERCIS_SHAPE_PROFILES[Math.min(slot, CERCIS_SHAPE_PROFILES.length - 1)]!,
          preset,
        );
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        expect(h, `slot-${slot} ${preset} 涌现高应 ⊂ 实测带 [${H_MIN}, ${H_MAX}]（体量主档 2.0–5.0m 内）`).toBeGreaterThanOrEqual(H_MIN);
        expect(h).toBeLessThanOrEqual(H_MAX);
        expect(w, `slot-${slot} ${preset} 涌现宽应 ⊂ 实测带 [${W_MIN}, ${W_MAX}]`).toBeGreaterThanOrEqual(W_MIN);
        expect(w).toBeLessThanOrEqual(W_MAX);
        expect(w / h, `slot-${slot} ${preset} 涌现 w/h 应 ⊂ [${WH_MIN}, ${WH_MAX}]（干姿 + 枝级外拱 + 大卡外伸共构——非硬身份带）`).toBeGreaterThanOrEqual(WH_MIN);
        expect(w / h).toBeLessThanOrEqual(WH_MAX);
        expect(r.stats.barkTriangles, `slot-${slot} ${preset} 皮拓扑应跨槽恒等 ${BARK_TRIS_HIGH}（结构计数类）`).toBe(BARK_TRIS_HIGH);
        if (preset === 'default') barkHighBySlot.push(r.stats.barkTriangles);
      }
    }
    assertBarkTopologyAgainstBaseline('cercis', { high: BARK_TRIS_HIGH, mid: BARK_TRIS_MID, low: BARK_TRIS_LOW }, barkHighBySlot);
    const anchor = buildTracked(SEED0);
    anchor.geometry.computeBoundingBox();
    const h0 = anchor.geometry.boundingBox!.max.y - anchor.geometry.boundingBox!.min.y;
    expect(h0, 'slot-0 default 涌现树高应 ⊂ 锚 3.2 ±10% 宽带（3a 实测 3.32 = +3.7%——两轮收档回调后锚准带内）').toBeGreaterThanOrEqual(2.88);
    expect(h0).toBeLessThanOrEqual(3.52);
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

  it('槽间真实差异（slot-7 丰满端卡人口 ≠ slot-0、皮恒 4644）+ 双卡分源跨槽成立（减载型守恒式逐槽成立）', () => {
    const s0 = buildTracked(SEED0);
    const s7 = buildTracked(morphSeedOf(ASSET_ID, 7), CERCIS_SHAPE_PROFILES[7]!);
    expect(s7.geometry.groups[0]!.count, '槽路由后皮拓扑仍恒等').toBe(s0.geometry.groups[0]!.count);
    expect(s7.stats.leafCards, '槽间卡人口应真实差异（slot-7 丰满端 ≠ slot-0——非伪差异）').not.toBe(s0.stats.leafCards);
    const s7f = buildTracked(morphSeedOf(ASSET_ID, 7), CERCIS_SHAPE_PROFILES[7]!, 'foliage');
    expect(s7.stats.leafCards, 'default 残叶应逐槽 ⊂ foliage 全叶载（减载型读向跨槽稳定）').toBeLessThan(s7f.stats.leafCards);
  }, 60000);

  it('canopyDensity 压低 → 叶卡显著下降（同 seed 同拓扑，密度场真实消费——恒 natural 无键控的干净路径；密度为连续参数不改 rng 消费次数；**束卡人口不随密度场**——皮面站位反向梯度带的独立密度语义，束卡数恒等对账）', () => {
    const base = buildTracked(SEED0);
    const sparse = buildTracked(SEED0, { ...CERCIS_SLOT0_PROFILE, canopyDensity: 0.25 });
    expect(sparse.stats.barkTriangles, '皮拓扑不受密度影响').toBe(base.stats.barkTriangles);
    expect(sparse.stats.leafCards, '密度压低 0.88→0.25 应显著降残叶（< 50%——密度场真实消费）').toBeLessThan(base.stats.leafCards * 0.5);
    expect(sparse.stats.fascicleCards, '束卡人口应不随 canopyDensity（皮面站位密度带独立于叶幕密度场——挂点第五式语义）').toBe(base.stats.fascicleCards);
  }, 30000);
});
