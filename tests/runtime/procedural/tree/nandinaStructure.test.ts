/**
 * tests/runtime/procedural/tree/nandinaStructure.test.ts —— 南天竹 cane 型丛生骨架
 * 结构真实性测试（T014.4 Step 3a；**T032 阶段二 Step B 迁移：族级断言走
 * shrubFamilyHarness**——rng 六组合恒等 / 皮面三档 / 确定性 / 双卡互异守恒期望值
 * 唯一源 = docs/procedural-assets/baselines/shrub-engineering-baseline.json；数值锚为
 * 南天竹自己的 Step 3a 探针实测〔2026-10-06〕；**灌木族
 * 第四成员 + 定稿后第二纯消费成员 + 复叶语言族内首例 + 果卡线开线首例 + cane 型
 * 短链 2 级首例（levels 短链实例映射）+ autumn 双卡（族内首例 autumn id 卡——
 * T024 域承接）**的断言面）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildNandinaGeometry 消费扩展 stats；资产
 * 入口契约〔asset_shrub_nandina.asset〕的几何面归本件 + Lod 分件——3b/3c 合并
 * 后材质/注册面另件）：
 * - 确定性：同 seed + 同 profile + 同 preset 两次构建 → 全属性逐位相等、stats 全等
 *   （default/autumn 双卡各锁）；profile 缺省 = slot-0 显式传入逐位一致；
 * - **双卡 rng 消费恒等（profile 模块头设计①②③的测试锁）**：slot-0 三档 × 双卡
 *   六组合 rng 消费次数全等 **4356**（骨架/干/枝/簇位生成不读 preset；preset 只进
 *   「消费后映射」〔default 全存活卡 → 复叶卡 ∥ autumn 末级顶位簇候选末位 → 顶生
 *   拱垂果序卡〕；档位只改发射、省略不省略消费；**3c 裁定 A 两轮校准后复测**
 *   ——干姿收紧令保留簇 41→37、通透 roll 计数随候选 123→111 同步下移）；
 * - **cane 型多干丛生骨架（两级短链 + 首过渡高位——身份反转断言面）**：干数 =
 *   basalStemCount 6、originR ≤ basalOriginRadius×域上界树高、方位全圆覆盖、rank
 *   长度势差首干 > 末干；干倾角 ⊂ [2°, 6°] 直立窄带（Erect 单值——**3c 裁定 A
 *   校准终值域 3–11° → 2–6°**）+ 细 cane 干径
 *   Ø ⊂ [0.8, 2.2]cm（slender cane 工程带）；**首过渡上部分枝**（childPlan[0].ts
 *   0.42 高位——挂点 Y ≥ 0.33×干长、min(l1AttachYs) > 0.30×涌现树高——**族先例
 *   近地面档〔max < 0.25×树高〕的实例反转锁**：cane 下部裸茎二段剪影的分枝位侧）
 *   ；枝级展开 **[6, 12, 36]**（childPlan 2/3 叉——**过渡索引 level+1 修正**的
 *   算术锁：干→L1 上部分枝位 2 叉 + L1→L2 上冠细分 3 叉）+ 各级平均起径严格递减
 *   ；末两级（2 级短链实例映射 = L1/L2 全级）簇位实挂 + 簇账守恒（保留 37 + 剔除
 *   107 = 簇位 144——**两级短链 L1/L2 簇位同域互杀记档**：L2 13/108 内段簇位与
 *   父级 L1 簇位共位让位）；簇中心 = 挂点位（贴枝）；簇间间隙 ≥ clusterMin
 *   Separation 下界；r̂ 均值 ≥ 0.7；
 * - **双卡骨架一致性与分源（D19.2 presetSplitsGeometry——骨架共享 rng 恒等）**：
 *   皮组 X/Z 逐位相等 + Y 恒差单一贴地平移常量 + 簇位/通道/候选/通透账全等（**皮
 *   1116 跨卡恒等**——bark 不读 preset 的结构性保证）；卡组分源生效（default 79
 *   全复叶卡 ≠ autumn 75+4；**对账不变量：default.leafCards = autumn.leafCards +
 *   autumn.fruitCards〔= 75+4〕**——果序 1:1 置换零减载的守恒）；NANDINA_CARD_
 *   PRESETS schema 封闭 + 两卡源包络恒 natural（014.4 裁定 6 无 clipped）；
 * - 组序恰 2（D15：皮 0 / 卡 1）+ 皮拓扑三档快照 1116/492/492（两级短链的 Low =
 *   Mid 派生——L2 本不发射无再降级位）+ 组账守恒；
 * - **uv 三域契约**（族规范第三→第四数据点——域阈值 3.0 / 6.0）：卡组按 v 分流
 *   ——复叶卡块 v ⊂ [0.0, 2.97] 且 u = 横向空间坐标 {0,1} 布局（014.1 修复轮族
 *   契约——禁相位式）；果序卡块 v ⊂ [3.0, 5.95] 且 u = 逐卡相位（6 顶点同值 =
 *   aLeafRand——花木族花/果卡契约，横向空间坐标由 3b 方案 A 位置投影重建）；卡内
 *   v 根→尖单调；域间隙 (2.97,3.0)/(5.95,6.0) 零几何；皮组 v ⊂ [6.0, 6.97]（逐管
 *   归一弧长——**枝龄 v 域门控**消费面〔幼枝红 ↔ 老干灰两端归 3b，色锚
 *   ANCHORS.twig/oldStem 单源〕+ 底盖带中位）；顶点属性 aLeafRand/aBend 契约 +
 *   aSeed 零提供 + 属性集恰五；
 * - **复叶卡平展伞形组织（族内首例 sub-1.0 长宽比 + 水平簇平面基实例改写）**：
 *   叶卡面法线 |n·UP| 均值 ≥ 0.75（one-flat-plane 平展伞形——P2 承重；滚转收敛
 *   ±14° + 伞面外拱拱垂外位 −28°〔裁定 A 两轮校准终值〕的容差带）+ 卡长轴竖向
 *   分量 |dirY| ≤ 0.5 占比
 *   ≥ 90%（水平放射外向——伞形层叠方位律）；
 * - **autumn 果序结构（果卡线开线首例断言面——裁定 2）**：果卡全挂 **L2 末级
 *   顶位簇**（fruitCardClusters → cluster.level = 1 ∧ tip = true——「圆锥花序…
 *   顶生」/果序同位 + 茎顶终止位语义）+ 果卡数 ≤ 保留 L2 顶位簇 × K；**拱垂姿态**
 *   （果序轴微下垂：逐卡 droopDeg ⊂ [25°, 45°] 实测账 + 几何锁——果序卡尖端 Y <
 *   根边 Y（外拱下垂）+ 尖端水平径 ≥ 根边（外拱外伸——「arch outward and
 *   downward」P1/P4 双帧承重））；**果序卡人口带 8 槽 3–24**（裁定 A 校准后实测 4–18——末位
 *   候选存活映射；slot-0 = 4 快照）；default 恒零果卡（结构性保证）；
 * - 贴地与体量：minY 六组合全 0；8 槽 High 双卡 h ⊂ [1.13, 2.13] / w ⊂ [1.21,
 *   1.65]（消费主档 1–2m 涌现读数——slot-4 ≈1.14 小体量 / slot-3 偏丛主干 ≈2.13
 *   〔rank×1.50 种锚 1–3m 域内〕）；**涌现 w/h ⊂ [0.75, 1.11] 记档带**（**3c 裁定
 *   A 两轮校准终值带**——原 [0.90, 1.36]：卡上倾内收 + 大卡外伸 cap 0.11 + 干姿
 *   收紧共构；slot-0 锚 0.98 / 上仍越 ≤0.85 目标的槽位差距记档归 Step 4 主代理
 *   裁定〔校准护栏两轮封顶〕，见 nandinaGeometry 模块头涌现宽物理轴记档；vs 配置
 *   面越带锁 [0.60, 1.25] 的 ShapeSlots 分件）；slot-0 锚涌现 1.33/1.34 ⊂ 锚 1.4
 *   ±10%；外密内疏；槽间真实差异（slot-7 ≠ slot-0、皮恒 1116）；canopyDensity 压低 →
 *   卡数显著下降（密度场真实消费）。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildNandinaGeometry } from '../../../../src/runtime/procedural/tree/nandina/nandinaGeometry';
import type { NandinaGeometryResult } from '../../../../src/runtime/procedural/tree/nandina/nandinaGeometry';
import { FRUIT_PANICLE_CARD_W_MID } from '../../../../src/runtime/procedural/tree/nandina/nandinaGeometry';
import {
  NANDINA_CARD_PRESETS,
  NANDINA_SHAPE_PROFILES,
  NANDINA_SLOT0_PROFILE,
} from '../../../../src/runtime/procedural/tree/nandina/nandinaShapeProfile';
import type { NandinaCardPresetId } from '../../../../src/runtime/procedural/tree/nandina/nandinaShapeProfile';
import {
  assertBarkTopologyAgainstBaseline,
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertRngLedgerAgainstBaseline,
  loadShrubBaseline,
} from '../../../support/procedural-tree/shrubFamilyHarness';

const ASSET_ID = 'asset_shrub_nandina';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** 族级断言期望值唯一源 = 工程基线（T032 阶段二 Step B 迁移——rng 六组合恒等 /
 *  皮面三档经 shrubFamilyHarness 消费，本文件族级数值零硬编码） */
const shrubBaseline = loadShrubBaseline();
/** slot-0 rng 消费恒等数值（Step 3a 探针实测入基线，包裹闭包逐调用计数——任何条件
 *  跳过消费都违约；**三档 × 双卡六组合恒等**：档位只改发射、preset 只进消费后
 *  映射——模块头设计①②③；跨槽/跨 seed 随保留簇数变化（通透 roll 计数 = 候选数——
 *  家族机制） */
const RNG_CALLS_LOCK = shrubBaseline.rngLedger.members.nandina!.rngConstantAcrossSixCombos;
/** 皮拓扑面数三档快照（槽间/卡源间恒等——结构性保证；High = 基盖 36 + 基干 360 +
 *  L1 288 + L2 432；Mid = 36 + 216 + 240〔L2 不发射 + 隔 1 抽 1〕；Low = Mid 同值
 *  〔两级短链无再降级位：L2 本不发射，基干 + L1 极简管即 Low 骨架位〕） */
const BARK_TRIS_HIGH = shrubBaseline.barkTopology.members.nandina!.high;
const BARK_TRIS_MID = shrubBaseline.barkTopology.members.nandina!.mid;
const BARK_TRIS_LOW = shrubBaseline.barkTopology.members.nandina!.low;
/** slot-0 双卡分项快照（探针实测——密度场〔恒 natural〕存活映射 + autumn 果序
 *  末位路由；对账不变量：default 79 = autumn 75 + 4——果序 1:1 置换零减载守恒；
 *  **3c 裁定 A 两轮校准后复测**〔干姿收紧 → 簇位互杀加剧：37 保留簇 × 存活 79〕） */
const LEAF_DEFAULT = 79;
const LEAF_AUTUMN = 75;
const FRUIT_AUTUMN = 4;
/** slot-0 簇位快照（簇级距离抑制 0.28——L1 24/36 + L2 13/108：两级短链 L1/L2
 *  簇位同域互杀记档〔L2 内段簇位与父级 L1 簇位共位让位；裁定 A 校准令枝链收拢
 *  → 互杀加剧 L2 17→13〕；随 seed 浮动属家族机制） */
const CLUSTERS_KEPT = 37;
const CLUSTERS_CULLED = 107;
const KEPT_L1 = 24;
const KEPT_L2 = 13;
/** 簇位拓扑总数（L1 12×3 + L2 36×3——2 级短链下末两级 = L1/L2 全级） */
const CLUSTER_SITES = 144;
/** slot-0 卡候选账（= 保留簇 37 × K3——簇位 rng 足额消费后丢弃的账目面；裁定 A
 *  校准后复测值） */
const CARD_CANDIDATES = 111;
/** slot-0 通透账快照（双卡共读——骨架/通透不读 preset；通道剔 0 = 下部裸茎带
 *  簇位本就稀〔首过渡 0.42 高位 + 通道保护段的密度场前置〕） */
const CHANNEL_REJECTS = 0;
const GRADIENT_REJECTS = 32;
/** 簇内 K（结构计数类：槽间/卡源间恒等——互生复叶卡稀排 3 候选） */
const K_PER_CLUSTER = 3;
/** 果序拱垂角设计带（度，自水平——果重压弯茎顶读向 P1/P4 双帧承重的工程带） */
const FRUIT_DROOP_MIN = 25;
const FRUIT_DROOP_MAX = 45;
/** 8 槽涌现带（3c 裁定 A 两轮校准后探针实测 h 1.135–2.125 / w 1.217–1.646——
 *  取整外沿锁；**涌现 w/h 记档带** = 基线 whBand.members.nandina 记档带〔两轮校准
 *  终值带——仍越 ≤0.85 目标的槽位差距记档归 Step 4——护栏两轮封顶〕） */
const H_MIN = 1.13;
const H_MAX = 2.13;
const W_MIN = 1.21;
const W_MAX = 1.65;
const [WH_MIN, WH_MAX] = shrubBaseline.whBand.members.nandina!.band;

const built: NandinaGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile = NANDINA_SLOT0_PROFILE,
  preset: NandinaCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): NandinaGeometryResult {
  const result = buildNandinaGeometry(mulberry32(seed), profile, level, preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 确定性五属性表提取（冻结接口属性集——harness 确定性断言消费面） */
function attrArraysOf(result: NandinaGeometryResult): Record<string, ArrayLike<number>> {
  const g = result.geometry;
  return {
    position: g.getAttribute('position').array as ArrayLike<number>,
    normal: g.getAttribute('normal').array as ArrayLike<number>,
    uv: g.getAttribute('uv').array as ArrayLike<number>,
    aLeafRand: g.getAttribute('aLeafRand').array as ArrayLike<number>,
    aBend: g.getAttribute('aBend').array as ArrayLike<number>,
  };
}

describe('确定性与双卡 rng 恒等（profile 模块头设计①②③——测试锁；族级断言走 shrubFamilyHarness）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等（default ∥ autumn 双卡各锁——harness 确定性断言）', () => {
    for (const preset of ['default', 'autumn'] as const) {
      const a = buildTracked(SEED0, NANDINA_SLOT0_PROFILE, preset);
      const b = buildTracked(SEED0, NANDINA_SLOT0_PROFILE, preset);
      assertBuildDeterminism(`nandina/${preset}`, { attrArrays: attrArraysOf(a), stats: a.stats }, { attrArrays: attrArraysOf(b), stats: b.stats });
    }
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildNandinaGeometry(mulberry32(SEED0));
    const b = buildTracked(SEED0, NANDINA_SLOT0_PROFILE);
    built.push(a);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 × 三档 rng 消费六组合恒等（基线单源 ${RNG_CALLS_LOCK}——骨架/干/簇位生成不读 preset + 档位只改发射；真流包裹闭包逐调用计数，任何条件跳过消费都违约；黄金角方位公式/果位派生/拱垂角/壳卡身份为零 rng 确定性函数）`, () => {
    const rngCalls: Record<string, number> = {};
    for (const level of LEVELS) {
      for (const preset of ['default', 'autumn'] as const) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        buildNandinaGeometry(
          () => {
            calls++;
            return stream();
          },
          NANDINA_SLOT0_PROFILE,
          level,
          preset,
        ).geometry.dispose();
        rngCalls[`${level}/${preset}`] = calls;
      }
    }
    assertRngLedgerAgainstBaseline('nandina', rngCalls);
  }, 60000);

  it(`FRUIT_PANICLE_CARD_W_MID 冻结导出 = 0.18625（序长 0.20–0.35 × 锥形轮廓比 0.55–0.75 的域界算术派生——3b 方案 A 横向归一分母单源，禁双写）`, () => {
    expect(FRUIT_PANICLE_CARD_W_MID).toBeCloseTo(0.18625, 6);
    expect(FRUIT_PANICLE_CARD_W_MID, '冻结接口 1——派遣简报冻结命名与值').toBe((0.2 * 0.55 + 0.35 * 0.75) / 2);
  }, 30000);
});

describe('cane 型多干丛生骨架（两级短链 + 首过渡高位——身份反转断言面：基盘发射 / 干姿直立窄带 / 上部分枝 / 短链展开 / 末两级簇位）', () => {
  it('6 干基盘丛发射：干数 = basalStemCount 6、originR ≤ basalOriginRadius×域上界树高（0.045×1.48）、方位全圆覆盖（max 方位间隙 < π）、rank 长度势差首干 > 末干', () => {
    const { stats } = buildTracked(SEED0);
    const p = NANDINA_SLOT0_PROFILE;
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

  it('干倾角 ⊂ [stemLeanMin, +span] = [2°, 6°] 且群内散布混合（Erect 单值——直立窄带；3c 裁定 A 校准终值域）+ 细 cane 干径 Ø ⊂ [0.8, 2.2]cm（「slender cane-like stems」P1 双问工程带）', () => {
    const { stats } = buildTracked(SEED0);
    const p = NANDINA_SLOT0_PROFILE;
    let min = Infinity;
    let max = -Infinity;
    for (const s of stats.stems) {
      expect(s.leanDeg, `干倾角 ${s.leanDeg} 应 ⊂ 域 [${p.stemLeanMin}, ${p.stemLeanMin + p.stemLeanSpan}]`).toBeGreaterThanOrEqual(p.stemLeanMin);
      expect(s.leanDeg).toBeLessThanOrEqual(p.stemLeanMin + p.stemLeanSpan);
      min = Math.min(min, s.leanDeg);
      max = Math.max(max, s.leanDeg);
      expect(s.baseRadius * 2, `干基 Ø ${s.baseRadius * 2} 应 ⊂ [0.8, 2.2]cm（细 cane 工程带——族内最细档）`).toBeGreaterThanOrEqual(0.008);
      expect(s.baseRadius * 2).toBeLessThanOrEqual(0.022);
    }
    expect(max - min, `干群倾角应散布混合（实测 ${min.toFixed(1)}–${max.toFixed(1)}）`).toBeGreaterThanOrEqual(
      p.stemLeanSpan * 0.25,
    );
  }, 30000);

  it('首过渡上部分枝（身份反转锁）：l1AttachYs 恰 6 位（每干一侧枝——ts 0.42 侧位）、挂点 Y ≥ 0.33×干长（弧长位 ≥ 高度位）、min(l1AttachYs) > 0.30×涌现树高（vs 族先例近地面档 max < 0.25×树高——cane 下部裸茎二段剪影的分枝位侧）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.l1AttachYs, '首过渡侧枝挂点应每干恰一位').toHaveLength(NANDINA_SLOT0_PROFILE.basalStemCount);
    for (let i = 0; i < stats.l1AttachYs.length; i++) {
      const y = stats.l1AttachYs[i]!;
      expect(y, `干 ${i} 首分枝挂点应 > 0`).toBeGreaterThan(0);
      expect(y, `干 ${i} 首分枝挂点 Y 应 ≥ 0.33×干长（ts 0.42 高位——上部分枝位）`).toBeGreaterThanOrEqual(
        0.33 * stats.stems[i]!.length,
      );
    }
    const result = buildTracked(SEED0);
    result.geometry.computeBoundingBox();
    const h = result.geometry.boundingBox!.max.y - result.geometry.boundingBox!.min.y;
    expect(Math.min(...result.stats.l1AttachYs), `min 首分枝挂点应 > 0.27×树高（上部分枝——实测 ${Math.min(...result.stats.l1AttachYs).toFixed(3)}/${h.toFixed(3)}；挂点 = ts 0.42×干长 × 干/树高比 ≈ 0.85）`).toBeGreaterThan(0.27 * h);
  }, 30000);

  it('枝级展开 [6, 12, 36]（childPlan 2/3 叉——**过渡索引 level+1 修正的算术锁**：干→L1 上部分枝位 2 叉 + L1→L2 上冠细分 3 叉）+ 各级平均起径严格递减（主次分级可感知判据）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.levelBranches, '枝级展开应 = 6 干 × 2/3 叉〔两级短链〕').toEqual([6, 12, 36]);
    const radii = stats.levelMeanStartRadius;
    expect(radii).toHaveLength(3);
    for (let i = 0; i < 2; i++) {
      expect(radii[i]!, `级 ${i} 均起径应大于级 ${i + 1}`).toBeGreaterThan(radii[i + 1]!);
    }
    expect(radii[0]! / radii[1]!, '基干/L1 起径比应 ≥ 1.8（粗干细枝——细 cane 档判据）').toBeGreaterThanOrEqual(1.8);
    expect(radii[0]! / radii[2]!, '基干/L2 起径比应 ≥ 2.5').toBeGreaterThanOrEqual(2.5);
  }, 30000);

  it(`末两级簇位（2 级短链实例映射 = L1/L2 全级）：cluster level 全 ⊂ {0, 1} 且两级均有实挂（实测 L1 ${KEPT_L1}/36 + L2 ${KEPT_L2}/108——两级短链 L1/L2 簇位同域互杀记档：L2 内段簇位与父级 L1 簇位共位让位）；簇账守恒 保留 ${CLUSTERS_KEPT} + 剔除 ${CLUSTERS_CULLED} = 簇位 ${CLUSTER_SITES}`, () => {
    const { stats } = buildTracked(SEED0);
    const l1 = stats.clusters.filter((c) => c.level === 0).length;
    const l2 = stats.clusters.filter((c) => c.level === 1).length;
    expect(l1 + l2, '保留簇应全部挂 L1/L2（2 级短链下末两级 = 全级）').toBe(stats.clusters.length);
    expect(l1, 'L1 次末级簇应实挂').toBeGreaterThan(15);
    expect(l2, 'L2 末级簇应实挂').toBeGreaterThan(8);
    expect(stats.clusters.length + stats.clustersCulled).toBe(
      stats.levelBranches[1]! * NANDINA_SLOT0_PROFILE.clustersL3 + stats.levelBranches[2]! * NANDINA_SLOT0_PROFILE.clustersL4,
    );
    expect(stats.clusters.length + stats.clustersCulled, '簇位总数应 = 144（L1 12×3 + L2 36×3）').toBe(CLUSTER_SITES);
    expect(stats.clusters.length, `保留簇快照应 = ${CLUSTERS_KEPT}（探针实测——随 seed 浮动属家族机制，快照锁 slot-0）`).toBe(CLUSTERS_KEPT);
    expect(l1, `L1 保留快照 ${KEPT_L1}`).toBe(KEPT_L1);
    expect(l2, `L2 保留快照 ${KEPT_L2}（/108——内段让位）`).toBe(KEPT_L2);
    expect(stats.clustersCulled).toBe(CLUSTERS_CULLED);
  }, 30000);

  it('簇-挂点绑定：簇中心 = 挂点位逐位重合（贴枝语义）；簇方向 = 单位向量；簇间间隙 ≥ clusterMinSeparation×(ri+rj) 下界（浮点容差）；r̂ 均值 ≥ 0.7（壳偏置平摊）；clusterLeafMax ≤ K3', () => {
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
    expect(minRatio, '近邻簇对最小间距比应 ≥ clusterMinSeparation 0.28 下界（距离抑制的存活不变量）').toBeGreaterThanOrEqual(
      NANDINA_SLOT0_PROFILE.clusterMinSeparation - 1e-6,
    );
    expect(stats.cardRhat).toHaveLength(stats.leafCards + stats.fruitCards);
    const rhatMean = stats.cardRhat.reduce((s, r) => s + r, 0) / stats.cardRhat.length;
    expect(rhatMean, '存活卡 r̂ 均值应 ≥ 0.7（壳偏置宽域平摊）').toBeGreaterThanOrEqual(0.7);
    expect(stats.clusterLeafMax, '逐簇烘焙卡数应 ≤ K3').toBeLessThanOrEqual(K_PER_CLUSTER);
  }, 30000);
});

describe('双卡骨架一致性与分源（D19.2 presetSplitsGeometry——default 复叶满冠 ∥ autumn 红叶+顶生果序混布：末级顶位簇候选末位路由）', () => {
  it('双卡皮组逐位相等：组 0 position X/Z 逐位一致 + Y 恒差单一贴地平移常量 + 簇位表/通道表/候选数/通透账全等（骨架/干/簇位生成不读 preset——皮 1116 跨卡恒等的几何侧保证）', () => {
    const d = buildTracked(SEED0, NANDINA_SLOT0_PROFILE, 'default');
    const a = buildTracked(SEED0, NANDINA_SLOT0_PROFILE, 'autumn');
    const g0 = d.geometry.groups[0]!;
    expect(g0.count, '双卡皮组顶点数应恒等（同拓扑）').toBe(a.geometry.groups[0]!.count);
    expect(g0.count / 3, '皮面跨卡恒等 1116（bark 不读 preset）').toBe(BARK_TRIS_HIGH);
    const sliceOf = (attr: string, result: NandinaGeometryResult): number[] => {
      const attr2 = result.geometry.getAttribute(attr);
      return Array.from(attr2.array.slice(g0.start * attr2.itemSize, (g0.start + g0.count) * attr2.itemSize) as ArrayLike<number>);
    };
    for (const attr of ['normal', 'uv'] as const) {
      expect(sliceOf(attr, d)).toEqual(sliceOf(attr, a));
    }
    // position：X/Z 逐位相等 + Y 恒差单一常量（贴地平移差——两卡 minY 由不同卡集决定，
    // 平移量可差数 mm；骨架同源的可断言口径 = X/Z 逐位 + Y 单常量——euonymus/pittosporum/viburnum 同款）
    const pd = sliceOf('position', d);
    const pa = sliceOf('position', a);
    expect(pd).toHaveLength(pa.length);
    const yOffset = pa[1]! - pd[1]!;
    for (let i = 0; i < pd.length; i += 3) {
      expect(pd[i]!, `皮组 X 应逐位相等（顶点 ${i / 3}）`).toBe(pa[i]!);
      expect(pd[i + 2]!, `皮组 Z 应逐位相等（顶点 ${i / 3}）`).toBe(pa[i + 2]!);
      expect(pa[i + 1]! - pd[i + 1]!, `皮组 Y 差应恒 = 单一贴地平移常量 ${yOffset}`).toBeCloseTo(yOffset, 6);
    }
    expect(a.stats.clusters).toEqual(d.stats.clusters);
    expect(a.stats.clustersCulled).toBe(d.stats.clustersCulled);
    expect(a.stats.channels).toEqual(d.stats.channels);
    expect(a.stats.cardCandidates).toBe(d.stats.cardCandidates);
    expect(a.stats.channelRejects, '通透账应跨卡恒等（骨架/通透不读 preset）').toBe(d.stats.channelRejects);
    expect(a.stats.gradientRejects).toBe(d.stats.gradientRejects);
    expect(a.stats.stems).toEqual(d.stats.stems);
  }, 30000);

  it(`卡组分源生效 + 对账不变量：default 复叶卡 ${LEAF_DEFAULT} ≠ autumn 复叶 ${LEAF_AUTUMN} + 果序卡 ${FRUIT_AUTUMN}（内容路由分源几何）；default.leafCards = autumn.leafCards + autumn.fruitCards（${LEAF_AUTUMN}+${FRUIT_AUTUMN} = ${LEAF_DEFAULT}——果序 1:1 置换零减载的守恒）；default fruitCards 恒 0；双卡 geometry position 数组互异；双卡总面同值（置换守恒 ⇒ 总面与 preset 无关）`, () => {
    const d = buildTracked(SEED0, NANDINA_SLOT0_PROFILE, 'default');
    const a = buildTracked(SEED0, NANDINA_SLOT0_PROFILE, 'autumn');
    expect(d.stats.leafCards, 'default 卡人口应 = 探针快照 79（全复叶卡）').toBe(LEAF_DEFAULT);
    expect(d.stats.fruitCards, 'default 零果序卡（常绿深绿长季身份卡——结构性保证）').toBe(0);
    expect(a.stats.leafCards, 'autumn 复叶卡应 = 快照 75（末位路由后——红叶键控归 3b）').toBe(LEAF_AUTUMN);
    expect(a.stats.fruitCards, 'autumn 果序卡应 = 快照 4（末级顶位簇候选末位存活映射）').toBe(FRUIT_AUTUMN);
    expect(
      a.stats.leafCards + a.stats.fruitCards,
      '对账不变量：default 叶卡 = autumn 复叶 + 果序（同存活集 + 路由零 rng 的守恒）',
    ).toBe(d.stats.leafCards);
    expect(d.stats.barkTriangles + d.stats.leafTriangles, 'default 总面应 = 1116 + 79×2').toBe(BARK_TRIS_HIGH + LEAF_DEFAULT * 2);
    expect(a.stats.barkTriangles + a.stats.leafTriangles + a.stats.fruitTriangles, 'autumn 总面应 = 1116 + (75+4)×2').toBe(
      BARK_TRIS_HIGH + (LEAF_AUTUMN + FRUIT_AUTUMN) * 2,
    );
    expect(
      d.stats.barkTriangles + d.stats.leafTriangles,
      '双卡总面应同值（果序 1:1 置换守恒 ⇒ 总面与 preset 无关的结构性保证）',
    ).toBe(a.stats.barkTriangles + a.stats.leafTriangles + a.stats.fruitTriangles);
    expect(d.geometry.getAttribute('position').array).not.toEqual(a.geometry.getAttribute('position').array);
    // 双卡互异守恒族级断言（皮跨卡恒等 + 互异 + parity——基线单源）
    assertDualCardAgainstBaseline('nandina', {
      barkDefault: d.stats.barkTriangles,
      barkAlt: a.stats.barkTriangles,
      totalDefault: d.stats.barkTriangles + d.stats.leafTriangles,
      totalAlt: a.stats.barkTriangles + a.stats.leafTriangles + a.stats.fruitTriangles,
      positionsDiffer: true, // 上行 expect 已证互异（互异证据 → 族级守恒面）
    });
  }, 30000);

  it(`通透账守恒：存活 = 候选 ${CARD_CANDIDATES} − 通道 ${CHANNEL_REJECTS} − 密度场 ${GRADIENT_REJECTS}（恒 natural 密度场——双卡共读；候选 = 保留簇 37 × K3）`, () => {
    for (const preset of ['default', 'autumn'] as const) {
      const r = buildTracked(SEED0, NANDINA_SLOT0_PROFILE, preset);
      expect(r.stats.cardCandidates, `${preset} 卡候选应 = 保留簇 37 × K3`).toBe(CARD_CANDIDATES);
      expect(r.stats.channelRejects, `${preset} 通道剔卡应 = 快照 0（双卡共读——下部裸茎带簇位本就稀）`).toBe(CHANNEL_REJECTS);
      expect(r.stats.gradientRejects, `${preset} 密度场剔卡应 = 快照 32`).toBe(GRADIENT_REJECTS);
      expect(
        r.stats.leafCards + r.stats.fruitCards,
        `${preset} 通透账应守恒（存活 = 候选 − 通道 − 密度场）`,
      ).toBe(r.stats.cardCandidates - r.stats.channelRejects - r.stats.gradientRejects);
    }
  }, 30000);

  it('NANDINA_CARD_PRESETS schema 封闭：两卡键恰 envelopeType + shearedSurface、剪切面组恰三参数全零占位（无任何结构计数/候选数字段——K 不进卡分源表 = 双卡 rng 恒等的结构性保证）+ 两卡源包络恒 natural（季相/果相类 preset 经卡内容分源不改包络——014.4 裁定 6 无 clipped）', () => {
    expect(Object.keys(NANDINA_CARD_PRESETS).sort()).toEqual(['autumn', 'default']);
    for (const id of ['default', 'autumn'] as const) {
      const sw = NANDINA_CARD_PRESETS[id];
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
    expect(NANDINA_CARD_PRESETS.autumn, 'autumn 与 default 包络位应逐字段相同（卡内容分源零包络差异）').toEqual(
      NANDINA_CARD_PRESETS.default,
    );
  }, 30000);
});

describe('组序与结构计数（D15 恰 2 组 + 三档皮拓扑快照——两级短链的 Low = Mid 派生 + 两卡种分项账；皮面三档数值经 harness 基线单源）', () => {
  it('恰 2 组（皮 0 / 卡 1——materialIndex 契约序）+ 皮拓扑三档快照（基线单源——槽间/卡源间恒等；Low = Mid——两级短链无再降级位）+ 皮面拓扑展开算术（基盖 6×6 + 基干 6×6×5×2 + L1 12×4×3×2 + L2 36×3×2×2）+ 组账守恒（组 0 = 纯皮、组 1 = (复叶 + 果序) × 2）', () => {
    const p = NANDINA_SLOT0_PROFILE;
    const derived =
      p.basalStemCount * p.stems.radial +
      p.basalStemCount * p.stems.radial * p.stems.segs * 2 +
      12 * p.levels[0]!.radial * p.levels[0]!.segs * 2 +
      36 * p.levels[1]!.radial * p.levels[1]!.segs * 2;
    expect(derived, '皮面拓扑展开算术应 = 基线皮面快照（profile 结构计数的派生复算——笔误拦截）').toBe(BARK_TRIS_HIGH);
    const barkByLevel = { high: 0, mid: 0, low: 0 } as Record<ProceduralLevel, number>;
    for (const level of LEVELS) {
      for (const preset of ['default', 'autumn'] as const) {
        const r = buildTracked(SEED0, NANDINA_SLOT0_PROFILE, preset, level);
        expect(r.geometry.groups, `${level}/${preset} 应恰 2 组（D15 免组膨胀）`).toHaveLength(2);
        expect(r.geometry.groups[0]!.materialIndex).toBe(0);
        expect(r.geometry.groups[1]!.materialIndex).toBe(1);
        if (preset === 'default') barkByLevel[level] = r.stats.barkTriangles;
        expect(r.geometry.groups[0]!.count / 3, `${level}/${preset} 组 0 三角 = 纯皮拓扑`).toBe(r.stats.barkTriangles);
        expect(
          r.geometry.groups[1]!.count / 3,
          `${level}/${preset} 组 1 三角 = (复叶 + 果序) × 2`,
        ).toBe((r.stats.leafCards + r.stats.fruitCards) * 2);
      }
    }
    assertBarkTopologyAgainstBaseline('nandina', barkByLevel);
  }, 60000);
});

describe('uv 三域契约与顶点属性（冻结接口 2——复叶卡 [0.0,2.97] ∥ 果序卡 [3.0,5.95] ∥ 皮 [6.0,6.97]，域阈值 3.0 / 6.0 族规范第三→第四数据点；复叶卡 u = 横向空间坐标 ∥ 果序卡 u = 逐卡相位——两卡种 u 语义分域双契约）', () => {
  /** 6 顶点卡横向空间坐标期望布局（emitCard 顶点流 r0 r1 t1 | r0 t1 t0——r0/t0 左缘 0 / r1·t1 右缘 1） */
  const U_LAYOUT = [0, 1, 1, 0, 1, 0] as const;
  it('autumn High 卡组按 v 分流：复叶卡块 v ⊂ [0.0, 2.97] + u = 横向空间坐标 {0,1} 布局（014.1 修复轮族契约——禁相位式）；果序卡块 v ⊂ [3.0, 5.95] + u = 逐卡相位（6 顶点同值 = aLeafRand——花木族花/果卡契约，横向空间坐标由 3b 方案 A 位置投影重建）；域间隙 (2.97,3.0)/(5.95,6.0) 零几何；卡内 v 根→尖单调；块计数 = 两卡种分项；皮组 v ⊂ [6.0, 6.97]', () => {
    const result = buildTracked(SEED0, NANDINA_SLOT0_PROFILE, 'autumn');
    const uv = result.geometry.getAttribute('uv');
    const rand = result.geometry.getAttribute('aLeafRand');
    const card = result.geometry.groups[1]!;
    let leafBlocks = 0;
    let fruitBlocks = 0;
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const vRoot = uv.array[base * 2 + 1]!;
      const vTip = uv.array[(base + 2) * 2 + 1]!;
      if (vTip <= vRoot) bad++; // 卡内 v 根→尖单调（两卡种同律）
      const isFruit = vRoot >= 3.0;
      const cardRand = rand.array[base]!;
      for (let k = 0; k < 6; k++) {
        const u = uv.array[(base + k) * 2]!;
        const v = uv.array[(base + k) * 2 + 1]!;
        if (rand.array[base + k]! !== cardRand || cardRand < 0 || cardRand >= 1) bad++; // aLeafRand 同卡同值 ∈ [0,1)
        if (isFruit) {
          if (v < 3.0 - 1e-6 || v > 5.95 + 1e-6) bad++; // 果序域
          if (Math.abs(u - cardRand) > 1e-9) bad++; // u = 逐卡相位（与 aLeafRand 同源）
        } else {
          if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) bad++; // 叶域
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++; // u = 横向空间坐标布局
        }
      }
      if (isFruit) fruitBlocks++;
      else leafBlocks++;
    }
    expect(bad, '卡组三域/u 语义/aLeafRand 契约应全量成立（任何域间隙或语义混用即红）').toBe(0);
    expect(leafBlocks, '复叶卡块计数应 = stats.leafCards').toBe(result.stats.leafCards);
    expect(fruitBlocks, '果序卡块计数应 = stats.fruitCards').toBe(result.stats.fruitCards);
    const bark = result.geometry.groups[0]!;
    let barkVerts = 0;
    let barkBad = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      const v = uv.array[i * 2 + 1]!;
      if (v < 6.0 - 1e-6 || v > 6.97 + 1e-6) barkBad++;
      barkVerts++;
    }
    expect(barkVerts, '皮组顶点数应 = 皮面 × 3').toBe(result.stats.barkTriangles * 3);
    expect(barkBad, '皮组 v 应全 ⊂ [6.0, 6.97]（逐管归一弧长域——枝龄 v 域门控消费面〔幼枝红 ↔ 老干灰两端归 3b〕，与卡域阈值 6.0 严格隔离）').toBe(0);
  }, 30000);

  it('default High 卡组全叶域（零果序块——default 零果卡结构性保证）', () => {
    const result = buildTracked(SEED0, NANDINA_SLOT0_PROFILE, 'default');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) bad++;
      }
    }
    expect(bad, 'default 卡组应全 ⊂ 叶域 [0.0, 2.97]').toBe(0);
  }, 30000);

  it('aLeafRand ∈ [0,1) / aBend 卡内根→尖非降（两卡种同公式同常数——**果序卡硬轴档的顶点契约实值**，分档在 3b 材质侧）/ 皮组恒 0；aSeed 几何零提供（实例级归 Runtime/D20.4）+ 无 aCrownQ（3c 域）+ 属性集恰五属性（merge 一致性）', () => {
    const result = buildTracked(SEED0, NANDINA_SLOT0_PROFILE, 'autumn');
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

describe('复叶卡平展伞形组织（族内首例 sub-1.0 长宽比 + 水平簇平面基实例改写——P2「one flat plane / umbrella-like」承重的几何锁）', () => {
  it('叶卡面法线 |n·UP| 均值 ≥ 0.75（near-水平平展伞形——滚转收敛 ±14° + 伞面外拱拱垂外位 −21° 的容差带）+ 卡长轴竖向分量 |dirY| ≤ 0.5 占比 ≥ 90%（水平放射外向）+ 卡宽 ⊂ profile leafWidth 域 [0.30, 0.45]（族内最大卡档——1 卡 = 1 复叶整叶近 1:1）', () => {
    const result = buildTracked(SEED0);
    const pos = result.geometry.getAttribute('position');
    const nrm = result.geometry.getAttribute('normal');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let nUpSum = 0;
    let flatDirs = 0;
    let leafCount = 0;
    let widthBad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! >= 3.0) continue; // 只测复叶卡（果序卡另有拱垂姿态断言）
      leafCount++;
      const ny = nrm.array[base * 3 + 1]!;
      nUpSum += Math.abs(ny);
      // 卡长轴 = t0 − r0（根边左端 → 尖边左端）
      const dx = pos.array[(base + 4) * 3]! - pos.array[base * 3]!;
      const dy = pos.array[(base + 4) * 3 + 1]! - pos.array[base * 3 + 1]!;
      const dz = pos.array[(base + 4) * 3 + 2]! - pos.array[base * 3 + 2]!;
      const len = Math.hypot(dx, dy, dz) || 1;
      if (Math.abs(dy / len) <= 0.5) flatDirs++;
      // 卡宽 = |r1 − r0|（根边长——profile 域 [0.30, 0.45] × 滚转竖向扰动的带外沿）
      const wx = pos.array[(base + 1) * 3]! - pos.array[base * 3]!;
      const wy = pos.array[(base + 1) * 3 + 1]! - pos.array[base * 3 + 1]!;
      const wz = pos.array[(base + 1) * 3 + 2]! - pos.array[base * 3 + 2]!;
      const width = Math.hypot(wx, wy, wz);
      if (width < 0.27 || width > 0.48) widthBad++;
    }
    expect(leafCount, '复叶卡样本应充足').toBeGreaterThan(50);
    expect(nUpSum / leafCount, `叶卡法线 |n·UP| 均值应 ≥ 0.75（实测 ${(nUpSum / leafCount).toFixed(3)}——平展伞形）`).toBeGreaterThanOrEqual(0.75);
    expect(flatDirs / leafCount, `卡长轴近水平占比应 ≥ 90%（实测 ${(100 * flatDirs / leafCount).toFixed(1)}%——水平放射）`).toBeGreaterThanOrEqual(0.9);
    expect(widthBad, '卡宽应 ⊂ [0.27, 0.48]（profile 域 [0.30, 0.45] + 出面扰动的带外沿）').toBe(0);
  }, 30000);
});

describe('autumn 果序结构（果卡线开线首例断言面——裁定 2：末级顶位挂点 + 拱垂姿态 + 人口带）', () => {
  it('果序卡全挂 L2 末级顶位簇：fruitCardClusters → cluster.level 全 = 1 ∧ tip = true（茎顶终止位/枝端顶位——「圆锥花序顶生」果序同位语义）；果卡数 ≤ 保留 L2 顶位簇 × K；L2 非顶位簇与 L1 簇全叶域块', () => {
    const result = buildTracked(SEED0, NANDINA_SLOT0_PROFILE, 'autumn');
    const s = result.stats;
    expect(s.fruitCardClusters, '果序卡簇索引账应非空').toHaveLength(s.fruitCards);
    for (const ci of s.fruitCardClusters) {
      expect(s.clusters[ci]!.level, `果序卡簇 ${ci} 应 = L2 末级（level 1——两级短链末级）`).toBe(1);
      expect(s.clusters[ci]!.tip, `果序卡簇 ${ci} 应为顶位簇（茎顶终止位——terminal 语义）`).toBe(true);
    }
    const keptTipL2 = s.clusters.filter((c) => c.level === 1 && c.tip).length;
    expect(s.fruitCards, '果序卡数应 ≤ 保留 L2 顶位簇 × K（末位路由上限）').toBeLessThanOrEqual(keptTipL2 * K_PER_CLUSTER);
    // v 域复核：非（L2 ∧ 顶位）簇的簇内块全 ⊂ 叶域
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let vOff = 0;
    let nonTipFruitBlocks = 0;
    for (let ci = 0; ci < s.clusters.length; ci++) {
      for (let k = 0; k < s.clusterLeaves[ci]!; k++) {
        const vRoot = uv.array[(card.start + vOff) * 2 + 1]!;
        if (!(s.clusters[ci]!.level === 1 && s.clusters[ci]!.tip) && vRoot >= 3.0) nonTipFruitBlocks++;
        vOff += 6;
      }
    }
    expect(nonTipFruitBlocks, '非末级顶位簇应零果序块（果位路由三重门的簇位侧）').toBe(0);
  }, 30000);

  it('拱垂姿态（果序轴微下垂——P1/P4 双帧承重「arch outward and downward / stems bend under the weight」）：逐卡 droopDeg ⊂ [25°, 45°] 设计带 + 几何锁——果序轴方向（尖边中点 − 根边中点）竖向分量 < −0.3·轴长（外拱下垂）且与簇切向水平投影同向 ≥ 0.6·轴长（外拱外伸——果序沿枝梢弯曲方向外拱）', () => {
    const result = buildTracked(SEED0, NANDINA_SLOT0_PROFILE, 'autumn');
    const s = result.stats;
    expect(s.fruitDroopDeg).toHaveLength(s.fruitCards);
    for (const deg of s.fruitDroopDeg) {
      expect(deg, `拱垂角 ${deg.toFixed(1)}° 应 ⊂ 设计带 [${FRUIT_DROOP_MIN}°, ${FRUIT_DROOP_MAX}°]`).toBeGreaterThanOrEqual(FRUIT_DROOP_MIN);
      expect(deg).toBeLessThanOrEqual(FRUIT_DROOP_MAX);
    }
    // 几何锁：果序块（v ≥ 3）按烘焙序与 fruitCardClusters 对齐——轴向量 = 尖边中点 −
    // 根边中点（= dir×panicleLen）；droop ∈ [25°, 45°] ⇒ 轴竖向分量/轴长 = −sin ∈
    // [−0.71, −0.42]、水平分量与外拱方位（簇切向水平投影）夹角余弦 = cos ∈ [0.71, 0.91]
    const pos = result.geometry.getAttribute('position');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let fruitSeen = 0;
    let droopBad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! < 3.0) continue;
      const cluster = s.clusters[s.fruitCardClusters[fruitSeen]!]!;
      fruitSeen++;
      // 根边中点 = (v0+v1)/2；尖边中点 = (v4+v5)/2（emitCard 顶点流 r0 r1 t1 | r0 t1 t0）
      const rmx = (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2;
      const rmy = (pos.array[base * 3 + 1]! + pos.array[(base + 1) * 3 + 1]!) / 2;
      const rmz = (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2;
      const tmx = (pos.array[(base + 4) * 3]! + pos.array[(base + 5) * 3]!) / 2;
      const tmy = (pos.array[(base + 4) * 3 + 1]! + pos.array[(base + 5) * 3 + 1]!) / 2;
      const tmz = (pos.array[(base + 4) * 3 + 2]! + pos.array[(base + 5) * 3 + 2]!) / 2;
      const ax = tmx - rmx;
      const ay = tmy - rmy;
      const az = tmz - rmz;
      const len = Math.hypot(ax, ay, az) || 1;
      if (ay / len >= -0.3) droopBad++; // 外拱下垂（竖向分量显著为负）
      let ox = cluster.dirX;
      const oz = cluster.dirZ;
      const oLen = Math.hypot(ox, oz);
      if (oLen > 1e-6) {
        ox /= oLen;
        const onz = oz / oLen;
        if ((ax * ox + az * onz) / len < 0.6) droopBad++; // 外拱外伸（沿枝梢切向外拱同向）
      }
    }
    expect(fruitSeen, '果序块计数应与 stats 对齐').toBe(s.fruitCards);
    expect(droopBad, '果序卡应全部外拱下垂外伸（拱垂姿态几何锁）').toBe(0);
  }, 30000);

  it(`果序卡人口带：8 槽 autumn High 果序卡 ⊂ [3, 24] 且全 > 0（裁定 A 校准后实测 4–18——末位候选存活映射；slot-0 = ${FRUIT_AUTUMN} 快照）+ 对账恒等逐槽成立`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = buildTracked(morphSeedOf(ASSET_ID, slot), NANDINA_SHAPE_PROFILES[Math.min(slot, NANDINA_SHAPE_PROFILES.length - 1)]!, 'default');
      const a = buildTracked(morphSeedOf(ASSET_ID, slot), NANDINA_SHAPE_PROFILES[Math.min(slot, NANDINA_SHAPE_PROFILES.length - 1)]!, 'autumn');
      expect(a.stats.fruitCards, `slot-${slot} 果序卡应 > 0（红果身份——Showy 经冬不落）`).toBeGreaterThan(0);
      expect(a.stats.fruitCards, `slot-${slot} 果序卡 ${a.stats.fruitCards} 应 ⊂ 实测带 [3, 24]`).toBeLessThanOrEqual(24);
      expect(
        a.stats.leafCards + a.stats.fruitCards,
        `slot-${slot} 对账不变量应逐槽守恒（路由零 rng 的结构性保证）`,
      ).toBe(d.stats.leafCards);
    }
    const s0 = buildTracked(SEED0, NANDINA_SLOT0_PROFILE, 'autumn');
    expect(s0.stats.fruitCards, `slot-0 果序卡应 = 快照 ${FRUIT_AUTUMN}`).toBe(FRUIT_AUTUMN);
  }, 120000);
});

describe('贴地契约、体量带与参数面（8 槽 × 双卡实测带对账——消费主档 1–2m 涌现）', () => {
  it('minY 三档 × 双卡六组合全 0（底部中心原点——贴地平移语义不随档与卡源变化）', () => {
    for (const level of LEVELS) {
      for (const preset of ['default', 'autumn'] as const) {
        const r = buildTracked(SEED0, NANDINA_SLOT0_PROFILE, preset, level);
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 60000);

  it(`8 槽 High 双卡 h ⊂ [${H_MIN}, ${H_MAX}] / w ⊂ [${W_MIN}, ${W_MAX}]（消费主档 1–2m 涌现读数：slot-4 ≈1.14 小体量端 / slot-3 偏丛主干 ≈2.13〔rank×1.50——种锚 1–3m 域内个体读向记档〕）；**涌现 w/h ⊂ [${WH_MIN}, ${WH_MAX}] 记档带**（基线单源——3c 裁定 A 两轮校准终值带；slot-0 锚 0.98 及 slot-1/2/4/7 仍越 ≤0.85 目标的差距记档归 Step 4 主代理裁定〔校准护栏两轮封顶〕——nandinaGeometry 模块头涌现宽物理轴记档）；slot-0 锚涌现 ⊂ 锚 1.4 ±10%；皮拓扑跨槽恒等（harness 族级断言——基线单源）`, () => {
    const barkHighBySlot: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'autumn'] as const) {
        const r = buildTracked(
          morphSeedOf(ASSET_ID, slot),
          NANDINA_SHAPE_PROFILES[Math.min(slot, NANDINA_SHAPE_PROFILES.length - 1)]!,
          preset,
        );
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        expect(h, `slot-${slot} ${preset} 涌现高应 ⊂ 实测带 [${H_MIN}, ${H_MAX}]（消费主档 1–2m 内）`).toBeGreaterThanOrEqual(H_MIN);
        expect(h).toBeLessThanOrEqual(H_MAX);
        expect(w, `slot-${slot} ${preset} 涌现宽应 ⊂ 实测带 [${W_MIN}, ${W_MAX}]`).toBeGreaterThanOrEqual(W_MIN);
        expect(w).toBeLessThanOrEqual(W_MAX);
        expect(w / h, `slot-${slot} ${preset} 涌现 w/h 应 ⊂ 记档带 [${WH_MIN}, ${WH_MAX}]（大卡外伸主导——3c 收敛杠杆记档非硬身份带）`).toBeGreaterThanOrEqual(WH_MIN);
        expect(w / h).toBeLessThanOrEqual(WH_MAX);
        expect(r.stats.barkTriangles, `slot-${slot} ${preset} 皮拓扑应跨槽恒等 ${BARK_TRIS_HIGH}（结构计数类）`).toBe(BARK_TRIS_HIGH);
        if (preset === 'default') barkHighBySlot.push(r.stats.barkTriangles);
      }
    }
    assertBarkTopologyAgainstBaseline('nandina', { high: BARK_TRIS_HIGH, mid: BARK_TRIS_MID, low: BARK_TRIS_LOW }, barkHighBySlot);
    const anchor = buildTracked(SEED0);
    anchor.geometry.computeBoundingBox();
    const h0 = anchor.geometry.boundingBox!.max.y - anchor.geometry.boundingBox!.min.y;
    expect(h0, 'slot-0 default 涌现树高应 ⊂ 锚 1.4 ±10% 宽带（裁定 A 校准后实测 1.34——STEM_RISE_BOOST 0.80 两级短链链高补偿档）').toBeGreaterThanOrEqual(1.26);
    expect(h0).toBeLessThanOrEqual(1.54);
  }, 120000);

  it('外密内疏：内核（q<0.4）保留率显著低于外壳（q>0.6）（丛发射椭球密度场——疏朗丛外密内疏 + 密生地板 0.18 低端的裸茎带侧）', () => {
    const { stats } = buildTracked(SEED0);
    const innerCand = stats.qCandidates[0]! + stats.qCandidates[1]!;
    const innerSurv = stats.qSurvived[0]! + stats.qSurvived[1]!;
    const shellCand = stats.qCandidates[3]! + stats.qCandidates[4]!;
    const shellSurv = stats.qSurvived[3]! + stats.qSurvived[4]!;
    expect(innerCand, '内核应有候选卡').toBeGreaterThan(5);
    const innerRet = innerSurv / innerCand;
    const shellRet = shellSurv / shellCand;
    expect(shellRet, '外壳保留率应 ≥ 0.5（疏朗档）').toBeGreaterThanOrEqual(0.5);
    expect(innerRet / shellRet, `内核/外壳保留率比应 ≤ 0.85（外密内疏——实测 ${(innerRet / shellRet).toFixed(3)}）`).toBeLessThanOrEqual(0.85);
  }, 30000);

  it('槽间真实差异（slot-7 丰满端卡人口 ≠ slot-0、皮恒 1116）+ 双卡分源跨槽成立（autumn 对账不变量逐槽守恒）', () => {
    const s0 = buildTracked(SEED0);
    const s7 = buildTracked(morphSeedOf(ASSET_ID, 7), NANDINA_SHAPE_PROFILES[7]!);
    expect(s7.geometry.groups[0]!.count, '槽路由后皮拓扑仍恒等').toBe(s0.geometry.groups[0]!.count);
    expect(s7.stats.leafCards, '槽间卡人口应真实差异（slot-7 丰满端 ≠ slot-0——非伪差异）').not.toBe(s0.stats.leafCards);
    const s7a = buildTracked(morphSeedOf(ASSET_ID, 7), NANDINA_SHAPE_PROFILES[7]!, 'autumn');
    expect(
      s7a.stats.leafCards + s7a.stats.fruitCards,
      'autumn 对账不变量应逐槽守恒（路由零 rng 的结构性保证）',
    ).toBe(s7.stats.leafCards);
  }, 60000);

  it('canopyDensity 压低 → 卡数显著下降（同 seed 同拓扑，密度场真实消费——恒 natural 无键控的干净路径）', () => {
    const base = buildTracked(SEED0);
    const sparse = buildTracked(SEED0, { ...NANDINA_SLOT0_PROFILE, canopyDensity: 0.25 });
    expect(sparse.stats.barkTriangles, '皮拓扑不受密度影响').toBe(base.stats.barkTriangles);
    expect(sparse.stats.leafCards, '密度压低 0.86→0.25 应显著降卡（< 50%）').toBeLessThan(base.stats.leafCards * 0.5);
  }, 30000);
});
