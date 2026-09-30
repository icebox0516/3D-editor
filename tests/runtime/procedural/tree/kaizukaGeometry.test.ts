/**
 * tests/runtime/procedural/tree/kaizukaGeometry.test.ts —— 龙柏几何结构 +
 * 入口 meta 测试（T012.6 Step 3a，组织对称族先例 juniperusGeometry.test /
 * bungeanaStructure.test——**入口 meta 断言并入本分件**〔族先例组织裁定：无独立
 * 入口分件，声明面归共享整表 + 本文件锁路由〕；零 mock——真实几何生成，直调
 * buildKaizukaGeometry 消费扩展 stats，与资产入口契约互补——本文件锁「结构怎么
 * 长 + identity 怎么成立 + 入口怎么传」）。数值锚 = 龙柏自己的 2026-09-30 Step 3a
 * 探针实测（kaizukaGeometry / asset_tree_kaizuka 模块头）。
 *
 * 覆盖（龙柏新语义断言组——螺旋方位律 identity / 恒上举域 / 全柱带 / 绳卡复用 /
 * 刺卡残留端 / 浆果双熟度零 rng；**零族级断言复制**——族级一致性〔tri 带族预算
 * 行 / rng 三档恒等语义 / 帧域族规范 / presets 非空〕归 coniferFamilyHarness，
 * 消费面在 coniferFamily.test.ts kaizuka 用例）：
 * - 确定性：同 rng seed + 同 shapeProfile 两次构建 → 全属性逐位相等、stats 全等；
 *   **rng 消费恒等 57666**（slot-0 快照锁——螺旋方位律零 rng + 浆果账目零 rng +
 *   交叉双卡第二卡零 rng；**结构固定段 49223 = 总数 − 候选数跨 8 槽恒等**——
 *   拧转参数不改消费次数的结构性证据）；
 * - 组序恰 2（D15：皮 0〔干+枝+底盖+浆果卡〕/ 叶卡 1）；皮拓扑恒等 16918
 *   （20 层枝 + 1 顶梢——L1–L5 = [21, 40, 80, 160, 320]；配置侧基数 16808 +
 *   顶梢管 98 + 底盖 12）；主次分级（各级均起径严格递减）；跨槽皮面恒等；
 * - **螺旋方位律（identity 承重——判定 1）**：拧转强度槽路由（profile 身份 →
 *   KAIZUKA_TWIST_STRENGTH_BY_SLOT 对位）+ 逐层偏移线性缓转（末层 = deg2rad
 *   (strength × 360°) 逐位）+ 谱系分化（强拧转槽 slot-4 > 标准槽 slot-0 > 劲直
 *   对照槽 slot-5）+ **去趋势散布**（az − spiralOffset 后 rank0 跨层合向量
 *   < 0.6——散生 rng 方位散布身份不破，拧转是独立相干分量）；
 * - **恒上举域枝角（判定 1 identity②——vs 圆柏下平展 40–70° 反向锁）**：首层
 *   自垂直角 ∈ [24, 36] 贴干上举 → 顶层 ∈ [11, 24] 更贴干、首 > 末（8 槽全量）；
 * - **全柱带包络（判定 2）**：8 槽冠半径 / (树高×0.5) ⊂ [0.19, 0.38]（crown
 *   WidthRatio 0.22–0.35 × ±6% 抖动——无卵圆/开张端 slot 的几何实证）；柱带簇
 *   幅底/顶比 ⊂ [0.7, 1.45]（近等宽——vs 水杉锥收 ≥1.5）；
 * - 散生连续冠骨架（判定 1 第三例直承）：层间距密层带 + 相邻层高差偏离名义层距
 *   ≥ 25%（大抖动破层）+ 层内散生对方位差 ≈ π + 密实无层连续冠（slot-0
 *   gapRejects === 0——tierGapBand 零端短路；slot-7 密度 0.85 roll 剔卡 > 0
 *   ——疏密轴真实驱动）+ 顶梢通直无点头（peak ≈ tip——leaderDroop 0 第四例）；
 * - #8 同源推导源消费：首层挂高 ≈ deriveKaizukaScaleAnchors.crownBaseHeight
 *   （±0.35m 层抖带内——禁独立定标的几何侧证据）；
 * - 绳卡挂点（主卡——第 3 叶语言首个同语言第二成员）：簇账守恒（保留 + 剔除 =
 *   L5 320×13 + L4 160×9 + 顶梢 10 = 5610）+ L5 末梢簇主导 + 交叉双卡账目
 *   （ropeCards = 保留簇 × 2——每簇恰一对卡）+ 卡域（绳卡长 ∈ [0.24, 0.32] 族
 *   终值带直采 × 轮廓比 ∈ [2.0, 3.2]）+ aBend 沿枝弧长域 + aLeafRand ∈ [0,1)
 *   + 组 0 恒 0；
 * - **刺卡残留端（判定 3——成株 ≥90% 鳞叶）**：awlCards > 0 且 < 绳卡 / 12
 *   （残留 minority——vs 圆柏 /8 二型兼刺档：slot-0 实测 429/7024 ≈ 1/16）+
 *   刺卡长 ⊂ [0.12, 0.20]（种级 6–12 mm 承接 × 聚合映射）+ v∈[2,3) 刺卡帧独立；
 * - uv 三级帧域隔离（冻结接口——阈值 1.0/2.0 对齐圆柏判别结构）：皮管域逐管
 *   归一（组 0 内 v < 1.0 的管段 max ≤ 0.921）；浆果域 v∈[1,2) 顶点 = 果 × 12；
 *   叶卡绳帧 v∈[0, 0.99] / 刺帧 v∈[2.0, 2.95] 逐卡分帧；组账守恒；
 * - **浆果双熟度账目（判定 6——继承 + 熟果色相改写霜蓝归 3b）**：slot-0 全冠
 *   ∈ [280, 350]（中量级同性——实测 317）+ 熟果占比 ∈ [0.60, 0.80]（cone
 *   ClassRatio 0.72 主导——实测 0.665）+ u 色档域编码（u ≥ 0.5 熟果 / u < 0.5
 *   幼果——3b 冻结接口，逐果 12 顶点同值）+ 果三角 = 果 × 4 + 同 seed 逐位复现；
 * - 通透规则实际生效（通道硬抑制命中——密柱露干）+ 账目守恒；
 * - 贴地契约 minY 精确 0；参数面真实驱动（canopyDensity 压低 → 卡数显著降）；
 * - 入口 meta（asset_tree_kaizuka）：taxonomy conifer（第五实例/轻轨首例）/
 *   shapeFamily 8 / triangleCount = slot-0 High 实数 33092 / levels 三档 +
 *   representations canopy 链出生声明 / presets default 单卡 swatch #406d46
 *   三处同源（CROWN_PRESETS 行同值 + profile 针色组严格中点——色值零内嵌）/
 *   build 路由（无参缺省 = slot-0；成套 material 2 + customDepthMaterial 通道；
 *   每次调用新资源；preset 透传工厂〔常绿单卡忽略〕几何逐位不变）。
 * 边界：构建产物 afterEach 统一 dispose；8 槽横扫集中在跨槽断言内复用构建。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import { buildKaizukaGeometry } from '../../../../src/runtime/procedural/tree/kaizuka/kaizukaGeometry';
import type { KaizukaGeometryResult } from '../../../../src/runtime/procedural/tree/kaizuka/kaizukaGeometry';
import {
  KAIZUKA_SHAPE_PROFILES,
  KAIZUKA_SLOT0_PROFILE,
  KAIZUKA_SPIRAL_MAX_TURNS_DEG,
  KAIZUKA_TWIST_STRENGTH_BY_SLOT,
  deriveKaizukaScaleAnchors,
} from '../../../../src/runtime/procedural/tree/kaizuka/kaizukaShapeProfile';
import { meta, build } from '../../../../src/runtime/procedural/assets/asset_tree_kaizuka.asset';
import { BROADLEAF_CANOPY_CROWN_PRESETS } from '../../../../src/runtime/procedural/tree/broadleafCanopyMaterials';

const SEED0 = morphSeedOf('asset_tree_kaizuka', 0);
/** slot-0 rng 消费快照（Step 3a 探针 2026-09-30——包裹闭包逐调用计数；螺旋方位律
 *  零 rng + 浆果账目零 rng + 交叉双卡第二卡零 rng；总账 = 结构固定段 49223 +
 *  通透 roll 段〔= 存活候选 8443〕） */
const RNG_CALLS_LOCK = 57666;
/** rng 结构固定段（总数 − 候选数——8 槽逐位恒等的结构性分离：骨架 + 层间随机旋 +
 *  簇位 7×候选簇 + 刺卡 8×481；roll 段随保留簇数浮动） */
const RNG_FIXED_SEGMENT = 49223;
/** 皮拓扑面数（20 层枝 + 1 顶梢：主干 288 + 底盖 12 + L1 2058〔21 管〕+ L2 2400 +
 *  L3 3200 + L4 3840 + L5 5120——槽间恒等的结构性保证；配置侧基数 16808 +
 *  顶梢管 98 + 底盖 12） */
const BARK_TRIS_LOCK = 16918;

const built: KaizukaGeometryResult[] = [];

function buildTracked(seed: number, profile = KAIZUKA_SLOT0_PROFILE): KaizukaGeometryResult {
  const result = buildKaizukaGeometry(mulberry32(seed), profile);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 角度差归一 (-π, π]（散生对/层间旋的环绕差断言用） */
const wrapAngle = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

/** 高度带簇幅（柱带轮廓证据——簇表按高度分带取最大水平半径） */
function bandSpan(stats: KaizukaGeometryResult['stats'], bands: number, which: number): number {
  const { clusters, tierHeights } = stats;
  const lo = tierHeights[0]!;
  const hi = Math.max(...clusters.map((c) => c.cy), tierHeights[tierHeights.length - 1]!);
  const width = (hi - lo) / bands;
  let max = 0;
  for (const c of clusters) {
    if (Math.floor((c.cy - lo) / Math.max(width, 1e-6)) === which) max = Math.max(max, Math.hypot(c.cx, c.cz));
  }
  return max;
}

describe('确定性（shapeProfile 路径 + rng 消费恒等）', () => {
  it('同 seed + 同 profile 两次构建：position/normal/aLeafRand/aBend/uv 逐位相等、stats 账目全等', () => {
    const a = buildTracked(SEED0);
    const b = buildTracked(SEED0);
    for (const attr of ['position', 'normal', 'uv', 'aLeafRand', 'aBend'] as const) {
      expect(a.geometry.getAttribute(attr).array).toEqual(b.geometry.getAttribute(attr).array);
    }
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致——拧转槽路由回落 slot-0 中档）', () => {
    const a = buildKaizukaGeometry(mulberry32(SEED0));
    const b = buildTracked(SEED0, KAIZUKA_SLOT0_PROFILE);
    built.push(a);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
    expect(a.stats.twistStrength, '非数组 profile 回落 slot-0 拧转中档 0.50').toBe(KAIZUKA_TWIST_STRENGTH_BY_SLOT[0]);
  }, 30000);

  it(`rng 消费恒等 ${RNG_CALLS_LOCK}（消费顺序即契约——螺旋方位律零 rng + 浆果账目零 rng + 交叉双卡第二卡零 rng）`, () => {
    const stream2 = mulberry32(SEED0);
    let calls = 0;
    buildKaizukaGeometry(
      () => {
        calls++;
        return stream2();
      },
      KAIZUKA_SLOT0_PROFILE,
      'high',
    ).geometry.dispose();
    expect(calls).toBe(RNG_CALLS_LOCK);
  }, 30000);

  it(`rng 结构固定段 ${RNG_FIXED_SEGMENT} 跨 8 槽逐位恒等（总数 − 候选数——拧转参数不改消费次数的结构性证据；roll 段随保留簇浮动）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const stream = mulberry32(morphSeedOf('asset_tree_kaizuka', slot));
      let calls = 0;
      const r = buildKaizukaGeometry(
        () => {
          calls++;
          return stream();
        },
        KAIZUKA_SHAPE_PROFILES[slot]!,
        'high',
      );
      expect(calls - r.stats.needleCandidates, `slot-${slot} rng 总数 − 候选数应恒等结构固定段`).toBe(RNG_FIXED_SEGMENT);
      r.geometry.dispose();
    }
  }, 120000);
});

describe('组序与皮拓扑（D15 恰 2 组 + 结构计数恒等）', () => {
  it(`五级拓扑计数恒等 [21, 40, 80, 160, 320]（20 层枝 + 1 顶梢）、皮面数恒等 ${BARK_TRIS_LOCK}（配置基数 16808 + 顶梢 98 + 底盖 12）——槽间皮恒定的前提`, () => {
    const { stats, geometry } = buildTracked(SEED0);
    expect(stats.levelBranches).toEqual([21, 40, 80, 160, 320]);
    expect(stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(geometry.groups, '应恰 2 组（皮 0〔含浆果卡〕/ 叶卡 1）').toHaveLength(2);
    expect(geometry.groups[0]!.materialIndex).toBe(0);
    expect(geometry.groups[1]!.materialIndex).toBe(1);
  }, 30000);

  it('各级平均起径严格递减（主次分级——密实柱冠的纤细分枝链）', () => {
    const { stats } = buildTracked(SEED0);
    const radii = stats.levelMeanStartRadius;
    expect(radii).toHaveLength(5);
    for (let i = 0; i < 4; i++) {
      expect(radii[i]!, `L${i + 1} 均起径应大于 L${i + 2}`).toBeGreaterThan(radii[i + 1]!);
    }
  }, 30000);

  it('跨槽皮面恒等：8 槽 barkTriangles / levelBranches 逐位同 slot-0（结构计数类槽间恒等的几何实证）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const { stats } = buildTracked(morphSeedOf('asset_tree_kaizuka', slot), KAIZUKA_SHAPE_PROFILES[slot]!);
      expect(stats.barkTriangles, `slot-${slot} 皮面应恒等`).toBe(BARK_TRIS_LOCK);
      expect(stats.levelBranches, `slot-${slot} 拓扑应恒等`).toEqual([21, 40, 80, 160, 320]);
    }
  }, 120000);
});

describe('螺旋方位律（identity 承重——判定 1「常有扭转上升之势」确定性缓转，零 rng）', () => {
  it('槽路由：8 槽 twistStrength 与 KAIZUKA_TWIST_STRENGTH_BY_SLOT 逐位对齐（profile 身份 → 拧转谱）+ 全冠累计转角 = strength × 360°', () => {
    for (let slot = 0; slot < 8; slot++) {
      const { stats } = buildTracked(morphSeedOf('asset_tree_kaizuka', slot), KAIZUKA_SHAPE_PROFILES[slot]!);
      expect(stats.twistStrength, `slot-${slot} 拧转强度槽路由应与谱表对齐`).toBe(KAIZUKA_TWIST_STRENGTH_BY_SLOT[slot]);
      expect(stats.spiralTotalDeg).toBeCloseTo(KAIZUKA_TWIST_STRENGTH_BY_SLOT[slot]! * KAIZUKA_SPIRAL_MAX_TURNS_DEG, 9);
    }
  }, 120000);

  it('逐层线性缓转：末层偏移 = deg2rad(strength × MAX)（slot-0 = π 逐位）+ 中间层严格单调递增 + 首层 = 0', () => {
    const { stats } = buildTracked(SEED0);
    const offsets = stats.tierSpiralOffsets;
    expect(offsets).toHaveLength(KAIZUKA_SLOT0_PROFILE.tierCount);
    expect(offsets[0]!).toBe(0);
    expect(offsets[offsets.length - 1]!, 'slot-0 中档 0.50 × 360° = π（「常有」= 常态中值）').toBeCloseTo(Math.PI, 9);
    for (let i = 1; i < offsets.length; i++) {
      expect(offsets[i]!, `层 ${i} 拧转偏移应严格单调递增`).toBeGreaterThan(offsets[i - 1]!);
    }
  }, 30000);

  it('谱系分化（identity 强调端 ↔ 对照端）：slot-4 强拧转柱 0.85 累计偏移 > slot-0 标准 0.50 > slot-5 劲直对照 0.15（盘龙名源观感的参数面满档 ↔ 近零端）', () => {
    const s4 = buildTracked(morphSeedOf('asset_tree_kaizuka', 4), KAIZUKA_SHAPE_PROFILES[4]!).stats;
    const s0 = buildTracked(SEED0).stats;
    const s5 = buildTracked(morphSeedOf('asset_tree_kaizuka', 5), KAIZUKA_SHAPE_PROFILES[5]!).stats;
    const last = (s: typeof s0) => s.tierSpiralOffsets[s.tierSpiralOffsets.length - 1]!;
    expect(last(s4)).toBeGreaterThan(last(s0));
    expect(last(s0)).toBeGreaterThan(last(s5));
    expect(last(s4), 'slot-4 = deg2rad(306°) 满档').toBeCloseTo((306 * Math.PI) / 180, 9);
    expect(last(s5), 'slot-5 = deg2rad(54°) 近零端').toBeCloseTo((54 * Math.PI) / 180, 9);
  }, 60000);

  it('去趋势散布不破（散生骨架身份）：az − spiralOffset 后 rank0 跨层合向量 < 0.6（拧转是散布之上的独立相干分量——vs 层状同相 |R|≈1）；raw 方位含相干分量', () => {
    const { stats } = buildTracked(SEED0);
    const azs = stats.tierAzimuths.map((row, ti) => wrapAngle(row[0]! - stats.tierSpiralOffsets[ti]!));
    let sx = 0;
    let sz = 0;
    for (const az of azs) {
      sx += Math.cos(az);
      sz += Math.sin(az);
    }
    expect(Math.hypot(sx, sz) / azs.length, '去趋势后跨层方位应去相干（散生主律保持）').toBeLessThan(0.6);
  }, 30000);
});

describe('散生连续柱冠骨架（判定 1 第三例直承 + 恒上举域 + 全柱带）', () => {
  it('高度域连续散布：10 密层 + 相邻层高差偏离名义层距 ≥ 25%（大抖动破层——散生读向）+ 层间距密层带', () => {
    const { stats } = buildTracked(SEED0);
    const { tierHeights, tierSpacingMean } = stats;
    expect(tierHeights).toHaveLength(KAIZUKA_SLOT0_PROFILE.tierCount);
    let maxDev = 0;
    for (let i = 1; i < tierHeights.length; i++) {
      maxDev = Math.max(maxDev, Math.abs(tierHeights[i]! - tierHeights[i - 1]! - tierSpacingMean) / tierSpacingMean);
    }
    expect(maxDev, '层高差应实际抖动（jitter 0.44–0.52 破层端——高度域连续读向的结构证据）').toBeGreaterThanOrEqual(0.25);
    expect(tierSpacingMean, '层间距应落密层带（slot-0 实测 ≈0.59）').toBeLessThan(0.9);
  }, 30000);

  it('恒上举域枝角（判定 1 identity②——vs 圆柏下平展 40–70° 的反向锁）：8 槽首层 ∈ [24, 36] / 顶层 ∈ [11, 24] 贴干上举、首 > 末', () => {
    for (let slot = 0; slot < 8; slot++) {
      const { stats } = buildTracked(morphSeedOf('asset_tree_kaizuka', slot), KAIZUKA_SHAPE_PROFILES[slot]!);
      const first = stats.tierAngleMeans[0]!;
      const last = stats.tierAngleMeans[stats.tierAngleMeans.length - 1]!;
      expect(first, `slot-${slot} 首层枝角应贴干上举（「枝条向上直展」）`).toBeGreaterThanOrEqual(24);
      expect(first).toBeLessThanOrEqual(36);
      expect(last, `slot-${slot} 顶层枝角应更贴干`).toBeGreaterThanOrEqual(11);
      expect(last).toBeLessThanOrEqual(24);
      expect(first - last, `slot-${slot} 层角梯度首末差 ≥ 5°（梯度可辨——恒上举域窄带 26–34→13–20 的梯度弱于圆柏开张域，身份主判据为带域本身）`).toBeGreaterThanOrEqual(5);
    }
  }, 120000);

  it('全柱带包络（判定 2：无卵圆/开张端 slot——Spec 无记述零发明）：8 槽冠半径/(树高×0.5) ⊂ [0.19, 0.38]（crownWidthRatio 0.22–0.35 × ±6% 抖动）+ 柱带簇幅底/顶比 ⊂ [0.7, 1.45]（近等宽 vs 水杉锥收 ≥1.5）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const { stats } = buildTracked(morphSeedOf('asset_tree_kaizuka', slot), KAIZUKA_SHAPE_PROFILES[slot]!);
      const ratio = stats.crownRadius / (KAIZUKA_SHAPE_PROFILES[slot]!.totalHeight * 0.5);
      expect(ratio, `slot-${slot} 冠幅比应落全柱带（几何实证）`).toBeGreaterThanOrEqual(0.19);
      expect(ratio).toBeLessThanOrEqual(0.38);
      const bottom = bandSpan(stats, 5, 0);
      const top = bandSpan(stats, 5, 4);
      expect(bottom, `slot-${slot} 底带簇幅应有分布`).toBeGreaterThan(0.4);
      expect(bottom / top, `slot-${slot} 柱带底/顶簇幅比应近等宽（无锥收/开张极端）`).toBeGreaterThanOrEqual(0.7);
      expect(bottom / top).toBeLessThanOrEqual(1.45);
    }
  }, 120000);

  it('层内散生对：每层两枝方位差 ≈ π（±0.6 rad——几相等长 rank 近等对的均分步进）', () => {
    const { stats } = buildTracked(SEED0);
    for (let ti = 0; ti < stats.tierAzimuths.length; ti++) {
      const row = stats.tierAzimuths[ti]!;
      expect(row, `层 ${ti} 应有散生两枝`).toHaveLength(2);
      expect(Math.abs(wrapAngle(row[1]! - row[0]! - Math.PI)), `层 ${ti} 散生对方位差应 ≈ π`).toBeLessThan(0.6);
    }
  }, 30000);

  it('密实无层连续柱冠：slot-0 gapRejects === 0（tierGapBand 零端短路）+ slot-7 密度 0.85 roll 剔卡 > 0（疏密轴真实驱动）+ tierGapBand > 0 时密度场实际生效（分支覆盖）', () => {
    const dense = buildTracked(SEED0).stats;
    expect(dense.gapRejects, '零端层隙消费：密度场整场短路（密柱槽），层隙剔卡应恒 0').toBe(0);
    const sparse = buildTracked(morphSeedOf('asset_tree_kaizuka', 7), KAIZUKA_SHAPE_PROFILES[7]!).stats;
    expect(sparse.gapRejects, 'slot-7 canopyDensity 0.85 < 1 → roll 剔卡应 > 0（疏密槽读数面）').toBeGreaterThan(0);
    const gapped = buildTracked(SEED0, { ...KAIZUKA_SLOT0_PROFILE, tierGapBand: 0.5 });
    expect(gapped.stats.gapRejects, '层隙加宽应激活密度场剔卡（参数真实驱动的分支覆盖）').toBeGreaterThan(0);
  }, 60000);

  it('#8 同源推导源消费：首层挂高 ≈ deriveKaizukaScaleAnchors.crownBaseHeight（±0.35m 层抖带内——树高锚/冠基/皮频率单函数派生的几何侧证据）', () => {
    const { stats } = buildTracked(SEED0);
    const anchors = deriveKaizukaScaleAnchors(KAIZUKA_SLOT0_PROFILE.totalHeight, KAIZUKA_SLOT0_PROFILE.trunkHeightRatio);
    expect(anchors.crownBaseHeight, 'slot-0 冠基 = 7.5 × 0.15 = 1.125').toBeCloseTo(1.125, 9);
    expect(Math.abs(stats.tierHeights[0]! - anchors.crownBaseHeight), '首层挂高应绕 #8 推导源冠基抖动（jitter ±0.295 带内）').toBeLessThan(0.35);
  }, 30000);

  it('顶梢通直无点头：peak − tip < 0.05m（leaderDroop 0 占位短路——通直无点头第四例，vs 雪松点头 > 0.15）', () => {
    const { stats } = buildTracked(SEED0);
    expect(Math.abs(stats.leaderPeakY - stats.leaderTipY), '顶梢最高站应 ≈ 末站（通直读向）').toBeLessThan(0.05);
  }, 30000);
});

describe('绳卡挂点（主卡——第 3 叶语言族内首个同语言第二成员 + 交叉双卡 + 端聚）', () => {
  it('簇账守恒：保留 + 剔除 = L5 320×13 + L4 160×9 + 顶梢 10 = 5610 绳簇位（最近缘同系统终值带起步）；L5 末梢簇主导', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.clusters.length + stats.clustersCulled).toBe(
      320 * KAIZUKA_SLOT0_PROFILE.clustersL5 + 160 * KAIZUKA_SLOT0_PROFILE.clustersL4 + 10,
    );
    const l5 = stats.clusters.filter((c) => c.level === 4).length;
    const l4 = stats.clusters.filter((c) => c.level === 3).length;
    expect(l5, 'L5 末梢簇应占主导（末级枝外段受光区）').toBeGreaterThan(l4);
  }, 30000);

  it('簇-枝梢绑定：簇中心贴挂点（cm 级——端聚前移 ≤ 0.4×簇半径）、簇方向 = 单位向量', () => {
    const { stats } = buildTracked(SEED0);
    let maxBind = 0;
    let maxUnitErr = 0;
    for (const c of stats.clusters) {
      maxBind = Math.max(maxBind, Math.hypot(c.cx - c.attachX, c.cy - c.attachY, c.cz - c.attachZ));
      maxUnitErr = Math.max(maxUnitErr, Math.abs(Math.hypot(c.dirX, c.dirY, c.dirZ) - 1));
    }
    expect(maxBind, '簇中心到挂点距离应 < 0.09m（前移 ≤ 0.4×簇半径）').toBeLessThan(0.09);
    expect(maxUnitErr, '簇方向应为单位向量').toBeLessThan(1e-6);
  }, 30000);

  it('交叉双卡账目：候选 = 保留簇 × 2 + 刺卡标称 481（每簇恰一对交叉卡候选——零 rng 第二卡；L5 320×1 + L4 160×1 + 顶梢 1 残留端）；烘焙卡 ≤ 候选', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.needleCandidates, '候选 = 保留簇 × 2（交叉双卡）+ 刺卡标称（残留端 480 + 顶梢 1）').toBe(
      stats.clusters.length * 2 + (320 * 1 + 160 * 1 + 1),
    );
    expect(stats.ropeCards, '烘焙绳卡 ≤ 保留簇 × 2（通透过滤只减不增）').toBeLessThanOrEqual(stats.clusters.length * 2);
    expect(stats.ropeCards, '烘焙绳卡应 > 0').toBeGreaterThan(0);
  }, 30000);

  it('绳卡域：卡长 ∈ [0.24, 0.32]（族终值带直采——轻轨 Step 2 先验句）× 轮廓比 ∈ [2.0, 3.2]（绳状细长）；刺卡长 ⊂ [0.12, 0.20]（种级 6–12 mm × 聚合映射近景位）', () => {
    const result = buildTracked(SEED0);
    const leaf = result.geometry.groups[1]!;
    const pos = result.geometry.getAttribute('position');
    const uv = result.geometry.getAttribute('uv');
    let bad = 0;
    let ropeN = 0;
    let awlN = 0;
    for (let base = leaf.start; base < leaf.start + leaf.count; base += 6) {
      const vBase = uv.array[base * 2 + 1]!;
      const len = Math.hypot(
        pos.array[(base + 5) * 3]! - pos.array[base * 3]!,
        pos.array[(base + 5) * 3 + 1]! - pos.array[base * 3 + 1]!,
        pos.array[(base + 5) * 3 + 2]! - pos.array[base * 3 + 2]!,
      );
      const w = Math.hypot(
        pos.array[(base + 1) * 3]! - pos.array[base * 3]!,
        pos.array[(base + 1) * 3 + 1]! - pos.array[base * 3 + 1]!,
        pos.array[(base + 1) * 3 + 2]! - pos.array[base * 3 + 2]!,
      );
      const aspect = len / w;
      if (vBase < 1) {
        ropeN++;
        if (
          len < KAIZUKA_SLOT0_PROFILE.rosetteCardMin - 1e-3 ||
          len > KAIZUKA_SLOT0_PROFILE.rosetteCardMin + KAIZUKA_SLOT0_PROFILE.rosetteCardSpan + 1e-3 ||
          aspect < KAIZUKA_SLOT0_PROFILE.needleCardAspectMin - 0.2 ||
          aspect > KAIZUKA_SLOT0_PROFILE.needleCardAspectMin + KAIZUKA_SLOT0_PROFILE.needleCardAspectSpan + 0.2
        ) {
          bad++;
        }
      } else {
        awlN++;
        if (
          len < KAIZUKA_SLOT0_PROFILE.needleCardLenMin - 1e-3 ||
          len > KAIZUKA_SLOT0_PROFILE.needleCardLenMin + KAIZUKA_SLOT0_PROFILE.needleCardLenSpan + 1e-3
        ) {
          bad++;
        }
      }
    }
    expect(bad, '叶卡应逐卡落 profile 域（1e-3 容差 = Float32 顶点存储噪声）').toBe(0);
    expect(ropeN, '应有绳卡（主卡）').toBeGreaterThan(6000);
    expect(awlN, '应有刺卡（残留端 minority 在位）').toBeGreaterThan(300);
    expect(ropeN + awlN, '分帧行扫块数应 = 烘焙卡数（ropeCards + awlCards）').toBe(result.stats.ropeCards + result.stats.awlCards);
  }, 30000);

  it('刺卡残留端比例（判定 3——成株 ≥90% 鳞叶）：awlCards < ropeCards / 12（vs 圆柏 /8 二型兼刺档——slot-0 实测 429/7024 ≈ 1/16）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.awlCards, '刺卡应在位（幼态梢身份细节——NC State juvenile awl Verified）').toBeGreaterThan(0);
    expect(stats.awlCards, '刺卡应显著少于绳卡（残留端收缩）').toBeLessThan(stats.ropeCards / 12);
  }, 30000);

  it('aBend 沿枝弧长权重：卡内根→尖非降、全域 ⊂ [0, 0.85]（末级最大权重实际涌现）；aLeafRand ∈ [0,1)；组 0（皮+浆果）恒 0', () => {
    const result = buildTracked(SEED0);
    const bend = result.geometry.getAttribute('aBend');
    const rand = result.geometry.getAttribute('aLeafRand');
    const leaf = result.geometry.groups[1]!;
    let badBend = 0;
    let maxBend = 0;
    for (let base = leaf.start; base < leaf.start + leaf.count; base += 6) {
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) badBend++;
      maxBend = Math.max(maxBend, bend.array[base + 2]!);
    }
    expect(badBend, '卡内 aBend 应根→尖非降').toBe(0);
    expect(maxBend, 'aBend 全域应 ⊂ [0, 0.85]（理论最大 (0.10+0.42)×1.0+0.28 = 0.80）').toBeLessThanOrEqual(0.85);
    expect(maxBend, 'aBend 最大值应 > 0.7（末级最大权重实际涌现——非恒零占位）').toBeGreaterThan(0.7);
    const count = result.geometry.getAttribute('position').count;
    let badRand = 0;
    for (let i = 0; i < count; i++) {
      if (rand.array[i]! < 0 || rand.array[i]! >= 1) badRand++;
    }
    expect(badRand, 'aLeafRand 应 ∈ [0,1)').toBe(0);
    const barkGroup = result.geometry.groups[0]!;
    let badZero = 0;
    for (let i = barkGroup.start; i < barkGroup.start + barkGroup.count; i++) {
      if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
    }
    expect(badZero, '组 0（皮+浆果）aLeafRand/aBend 应恒 0（浆果刚性）').toBe(0);
  }, 30000);
});

describe('uv 三级帧域隔离（冻结接口——阈值 1.0 / 2.0，对齐圆柏判别结构）', () => {
  it('皮管域逐管归一（组 0 内 v < 1.0 段 max ≤ 0.921）；浆果域 v∈[1,2) 顶点 = 果 × 12；叶卡绳帧 v∈[0, 0.99] / 刺帧 v∈[2.0, 2.95] 逐卡分帧；组账守恒', () => {
    const result = buildTracked(SEED0);
    const { stats } = result;
    const uv = result.geometry.getAttribute('uv');
    const barkGroup = result.geometry.groups[0]!;
    const leafGroup = result.geometry.groups[1]!;
    let tube = 0;
    let berries = 0;
    for (let i = barkGroup.start; i < barkGroup.start + barkGroup.count; i++) {
      const v = uv.array[i * 2 + 1]!;
      if (v >= 1 && v < 2) berries++;
      else tube++;
    }
    expect(tube, '皮管域应有大量顶点').toBeGreaterThan(0);
    expect(berries, '浆果域 v∈[1,2) 顶点数应 = 果 × 12（交叉双卡）').toBe((stats.berriesMature + stats.berriesYoung) * 12);
    const tubeVMax = 0.921 + 1e-3; // TUBE_V_MAX 0.92 + 底盖盘 0.4 半径（0.9 顶）+ 浮点容差
    let badTube = 0;
    for (let i = barkGroup.start; i < barkGroup.start + barkGroup.count; i++) {
      const v = uv.array[i * 2 + 1]!;
      if (v < 1 && v > tubeVMax) badTube++;
    }
    expect(badTube, `皮管域 v 应 ≤ ${tubeVMax}（逐管归一防线——浆果域自 1.0 起）`).toBe(0);
    let badLeaf = 0;
    for (let i = leafGroup.start; i < leafGroup.start + leafGroup.count; i++) {
      const v = uv.array[i * 2 + 1]!;
      if (!((v >= 0 && v <= 0.99 + 1e-6) || (v >= 2.0 - 1e-6 && v <= 2.95 + 1e-6))) badLeaf++;
    }
    expect(badLeaf, '叶卡 v 应 ⊂ 绳帧 [0, 0.99] ∪ 刺帧 [2.0, 2.95]（三级帧域冻结接口；绳尖 0.99 = 1.0 阈值安全边距）').toBe(0);
    // 组账守恒
    const group0Tris = barkGroup.count / 3;
    const group1Tris = leafGroup.count / 3;
    expect(group0Tris, '组 0（皮+浆果）三角 = 皮拓扑 + 浆果').toBe(stats.barkTriangles + stats.berryTriangles);
    expect(group1Tris, '组 1 三角 = 叶卡 × 2').toBe(stats.needleCards * 2);
  }, 30000);
});

describe('浆果双熟度账目（零 rng——posHash 确定性布点；熟果色相霜蓝归 3b）', () => {
  it('slot-0 全冠 ∈ [280, 350]（中量级同性消费——slot-0 实测 317 = 211 熟 + 106 幼）+ 熟果占比 ∈ [0.60, 0.80]（coneClassRatio 0.72 主导）+ 果三角 = 果 × 4；候选池 > 0', () => {
    const { stats } = buildTracked(SEED0);
    const total = stats.berriesMature + stats.berriesYoung;
    expect(total, '全冠浆果应落中量级带（量级差 Unknown 的同性承接定档）').toBeGreaterThanOrEqual(280);
    expect(total).toBeLessThanOrEqual(350);
    expect(stats.berriesMature / total, '翌年霜熟果应主导（两年熟机制承接 0.72）').toBeGreaterThanOrEqual(0.6);
    expect(stats.berriesMature / total).toBeLessThanOrEqual(0.8);
    expect(stats.berryTriangles).toBe(total * 4);
    expect(stats.berryCandidatePool, '候选池 = 上半冠 L5 枝 × 3 位（slot-0 实测 576）').toBeGreaterThan(0);
  }, 30000);

  it('u 色档域双熟度编码（3b 冻结接口）：浆果域 = 组 0 尾部连续 12 顶点/果块，果内 u 同值，熟果 u ≥ 0.5 / 幼果 u < 0.5 分域无混域', () => {
    const result = buildTracked(SEED0);
    const uv = result.geometry.getAttribute('uv');
    const barkGroup = result.geometry.groups[0]!;
    const total = result.stats.berriesMature + result.stats.berriesYoung;
    // 浆果域 = 组 0 尾部连续块（全部管/盖几何后发射——器官追加语义）
    const firstBerry = barkGroup.start + barkGroup.count - total * 12;
    expect(firstBerry, '浆果域应自组 0 首位起或其后（管+盖在前）').toBeGreaterThanOrEqual(barkGroup.start);
    let badDomain = 0;
    let matureU = 0;
    let youngU = 0;
    let badConst = 0;
    for (let base = firstBerry; base < barkGroup.start + barkGroup.count; base += 12) {
      const u = uv.array[base * 2]!;
      for (let k = 0; k < 12; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        if (v < 1 || v >= 2 || uv.array[(base + k) * 2]! !== u) {
          badDomain++;
          badConst++;
        }
      }
      if (u >= 0.5) matureU++;
      else youngU++;
    }
    expect(badDomain, '浆果域顶点应全部 v∈[1,2)（块连续无穿插）').toBe(0);
    expect(badConst, '果内 12 顶点 u 应同值（逐果色档常量）').toBe(0);
    expect(matureU, 'u ≥ 0.5 熟果域应有果').toBeGreaterThan(0);
    expect(youngU, 'u < 0.5 幼果域应有果').toBeGreaterThan(0);
    expect(matureU, 'u 域计数应 = berriesMature（编码与账目一致）').toBe(result.stats.berriesMature);
    expect(youngU).toBe(result.stats.berriesYoung);
  }, 30000);

  it('账目确定性：跨 seed 复算同 seed 果集逐位同（零 rng 布点的复现面——含熟度分类与位置）', () => {
    const a = buildTracked(SEED0);
    const b = buildTracked(SEED0);
    expect(a.stats.berriesMature).toBe(b.stats.berriesMature);
    expect(a.stats.berriesYoung).toBe(b.stats.berriesYoung);
    expect(a.stats.berryCandidatePool).toBe(b.stats.berryCandidatePool);
    // 位置逐位同已由确定性组覆盖（全属性逐位相等）
  }, 30000);
});

describe('通透规则实际生效（通道硬抑制——密柱露干）', () => {
  it('存在剔卡；账目守恒（cards = candidates − channel − gap）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.needleCards).toBeLessThan(stats.needleCandidates);
    expect(stats.channelRejects, '枝干通道应实际剔卡（密冠露干——slot-0 实测 990）').toBeGreaterThan(0);
    expect(stats.needleCards).toBe(
      stats.needleCandidates - stats.channelRejects - stats.gapRejects,
    );
  }, 30000);
});

describe('贴地契约与参数面驱动', () => {
  it('minY 精确 0（原点 = 底部中心；贴地平移语义）', () => {
    const result = buildTracked(SEED0);
    result.geometry.computeBoundingBox();
    expect(Math.abs(result.geometry.boundingBox!.min.y)).toBeLessThanOrEqual(0.001);
  }, 30000);

  it('canopyDensity 压低 → 卡数显著下降（同 seed 同拓扑，密度场真实消费）', () => {
    const base = buildTracked(SEED0);
    const sparse = buildTracked(SEED0, { ...KAIZUKA_SLOT0_PROFILE, canopyDensity: 0.25 });
    expect(sparse.stats.barkTriangles).toBe(base.stats.barkTriangles); // 皮拓扑不受密度影响
    expect(sparse.stats.needleCards).toBeLessThan(base.stats.needleCards * 0.5);
  }, 30000);
});

// ── 入口 meta 与路由（asset_tree_kaizuka——族先例组织：无独立入口分件，声明面归
//    共享整表〔assetTaxonomy/assetColorPresets〕+ 本节锁路由与三处同源）──────────

describe('入口 meta 与 build 路由（asset_tree_kaizuka）', () => {
  it('meta 声明面：taxonomy conifer 第五例（轻轨首例）/ shapeFamily 8 槽 / levels 三档 / representations canopy 链出生声明 / presets default 单卡 swatch #406d46 三处同源（CROWN_PRESETS 行同值 + profile 针色组严格中点——色值零内嵌）/ triangleCount = slot-0 High 实数 33092', () => {
    expect(meta.id).toBe('asset_tree_kaizuka');
    expect(meta.taxonomy).toEqual({ category: 'plant', family: 'conifer' });
    expect(meta.shapeFamily?.size).toBe(8);
    expect(meta.levels?.map((l) => l.id)).toEqual(['high', 'mid', 'low']);
    expect(meta.representations, 'canopy 出生声明（012.6 待裁决位 4——标准链 High → Mid → Canopy → Culled）').toEqual(['high', 'mid', 'canopy']);
    expect(meta.presets.map((p) => p.id)).toEqual(['default']);
    expect(meta.presets[0]!.swatch).toBe('#406d46'); // = needleColorSun 0x548a58 / needleColorShade 0x2b5034 严格中点（constructDefaultSwatch 色值零内嵌推导）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_kaizuka']?.['default']?.crownColor, 'CROWN_PRESETS 行与 swatch 三处同源（T024——3a 先锁色）').toBe(0x406d46);
    expect(meta.triangleCount, 'triangleCount = slot-0 High 实数（皮 16918 + 绳卡 7024×2 + 刺卡 429×2 + 浆果 317×4）').toBe(33092);
    // 包围盒声明带自洽（实测 h 6.38–9.58 / w 1.41–2.62 ⊂ 声明带）
    const h = meta.proceduralProfile!.heightRange!;
    const w = meta.proceduralProfile!.widthRange!;
    expect(h.min).toBeLessThanOrEqual(6.38);
    expect(h.max).toBeGreaterThanOrEqual(9.58);
    expect(w.min).toBeLessThanOrEqual(1.41);
    expect(w.max).toBeGreaterThanOrEqual(2.62);
  });

  it('build 路由：无参缺省 = slot-0 high（与几何直调逐位同）+ 成套 material 2 组 + customDepthMaterial 通道 + 每次调用新资源', () => {
    const source = build();
    try {
      const direct = buildKaizukaGeometry(mulberry32(morphSeedOf('asset_tree_kaizuka', 0)));
      expect(source.geometry.getAttribute('position').array).toEqual(direct.geometry.getAttribute('position').array);
      direct.geometry.dispose();
      expect(source.material, '组序 [皮, 叶卡] 两材质（mergeGeometries 契约）').toHaveLength(2);
      expect(source.material).toHaveLength(source.geometry.groups.length);
      expect(source.customDepthMaterial, 'customDepthMaterial 契约通道（T009.5——bundle 工厂 depth）').toBeDefined();
    } finally {
      source.geometry.dispose();
      for (const m of Array.isArray(source.material) ? source.material : [source.material]) m.dispose();
      source.customDepthMaterial?.dispose();
    }
    const a = build();
    const b = build();
    try {
      expect(b.geometry).not.toBe(a.geometry); // 每次调用 new（D17）
      expect(b.material).not.toBe(a.material);
    } finally {
      for (const s of [a, b]) {
        s.geometry.dispose();
        for (const m of Array.isArray(s.material) ? s.material : [s.material]) m.dispose();
        s.customDepthMaterial?.dispose();
      }
    }
  }, 60000);

  it('build 槽路由：slot-4 seed 构建 = 几何 slot-4 profile 直调逐位同（拧转强度随槽路由——profile 身份解析）', () => {
    const seed4 = morphSeedOf('asset_tree_kaizuka', 4);
    const source = build({ seed: seed4 });
    try {
      const direct = buildKaizukaGeometry(mulberry32(seed4), KAIZUKA_SHAPE_PROFILES[4]!);
      expect(source.geometry.getAttribute('position').array).toEqual(direct.geometry.getAttribute('position').array);
      direct.geometry.dispose();
    } finally {
      source.geometry.dispose();
      for (const m of Array.isArray(source.material) ? source.material : [source.material]) m.dispose();
      source.customDepthMaterial?.dispose();
    }
  }, 60000);

  it('build preset 透传路径：常绿单卡资产 build({preset}) 几何与缺省逐位同（工厂忽略此参——冠变干不变；cedrus/juniperus/bungeana 同款）', () => {
    const plain = build();
    const withPreset = build({ preset: 'default' });
    try {
      expect(withPreset.geometry.getAttribute('position').array).toEqual(plain.geometry.getAttribute('position').array);
    } finally {
      for (const s of [plain, withPreset]) {
        s.geometry.dispose();
        for (const m of Array.isArray(s.material) ? s.material : [s.material]) m.dispose();
        s.customDepthMaterial?.dispose();
      }
    }
  }, 60000);
});
