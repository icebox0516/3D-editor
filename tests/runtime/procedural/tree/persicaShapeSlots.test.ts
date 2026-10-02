/**
 * tests/runtime/procedural/tree/persicaShapeSlots.test.ts —— 碧桃 8 槽形态向量表
 * 参数面自检测试（T013.3 Step 2——分件组织对称 cerasiferaShapeSlots 先例〔花木族第三例
 * ——重瓣花语言首例 + 花色谱淡红系第三系 + 先花后叶满壳型复制第二例〕；**本文件 =
 * 参数面自检**：模块头算术摘要 vs 数据行一致性 + 拓扑展开（皮面数等）+ 双卡人口参数
 * 完整性 + 槽位差量轴 + 契约位三标注纪律——tree workflow §Step 2 纪律，拦截笔误类
 * 缺陷〔012.1 childPlan 笔误实证〕。几何构建类断言〔皮面实测 / 确定性双建 / 资产路由
 * 一致 / 槽间真实差异 / 物种锚点 / 通透与预算带 / rng 消费快照〕归 Step 3a 的
 * Structure / Lod 分件——几何尚不存在，本文件零几何依赖）。
 *
 * 覆盖（零 mock——纯配置断言，PERSICA_SHAPE_PROFILES 八槽 + 双卡人口表 = config
 * 雏形的参数面锁）：
 * - 拓扑展开一致性：childPlan×scaffoldCount 展开五级枝数 [6,18,54,162,324]、簇位
 *   810、卡候选 8100（双卡共用 K=10）、皮面 20782（管面 radial×segs×2 + 干基盖
 *   radial 公式复算——两先例同拓扑同数）——与模块头算术摘要逐项一致；High 总面
 *   结构性上限 36982 ≤ 家族行 40000（100% 存活最坏情形——default 卡重瓣满壳档的
 *   预算结构性保证）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：trunk/levels radial/segs、childPlan、
 *   簇位数、每簇卡候选 K、voidCount、scaffoldCount 与叶卡尺寸/长宽比域（叶身份——
 *   foliage 主卡 + default 零星叶共用）逐位同 slot-0；barkRelief 槽间恒等（第 18
 *   第三变体皮拓扑位槽间同样不动）；canopyDensity ≤ 1；childPlan 不变式（ts 升序 +
 *   末位 1.0 延伸枝 + phaseStep > 0）；树皮谐波奈奎斯特边际（max(harmonics) ≤
 *   trunk.radial/2 − 1）；
 * - 槽位展开/差量正确：8 槽身份互异 + 逐槽差量轴锚点（冠幅比 1.0–1.2 平展谱带两端 /
 *   平展-直立变奏冠高比序 / 偏冠势差 / 开心形整形挂高轴两端序 / 疏密端密度序）；
 * - 双卡人口参数完整性（**yedoensis 型直接复制第二例**）：人口表恰两态
 *   （default/foliage）；**schema 封闭**（无任何结构计数/候选数字段——双卡 rng 消费
 *   恒等的结构性保证）；冠面配比三分量和恒 1；default = 花卡近满布 + 裸枝 0–5% +
 *   零星叶 0–5% + 壳带地板 0.98（yedoensis 终值起步）——**比 yedoensis 花壳更满一档
 *   的身份锁**（花配比 > 0.85 / 裸枝 < 0.10 字面横照）；foliage = 无花卡 + 密度场
 *   原值直行；M25 淡红覆盖带 [0.75, 0.90]（yedoensis 白覆盖同带起步——判据扩展归
 *   3c，本面只锁常量）；
 * - 重瓣花卡语言 Spec 对账（**重瓣花语言首例的新增语义**）：朵数域 1–2（FRPS「花
 *   单生」三源直读——cerasifera 同型，vs yedoensis 3–6 簇）、花径域 0.025–0.035 m
 *   （FRPS 量测原句 Verified——与 yedoensis 同档、大于 cerasifera 一档）、**花梗域
 *   0.002–0.006 m（几无梗贴枝——FRPS「花梗极短或几无梗」工程映射；上限 < cerasifera
 *   花梗下界 0.01 一个量级：贴枝 vs 悬垂的布局差异锁）**、**瓣数统计域 10–30（重瓣
 *   朵 10–30+ 枚照片双问 Inferred——SDF 统计表达锚，3a/3b 消费）**、卡宽域 0.10–0.15
 *   + 宽/长比冻结 0.85（材质-几何冻结接口）；
 * - 花色谱锚三常量（**花色谱第三系淡红系的新增语义**）：pinkness（R−G）序 中心深化
 *   （77）> 蕾深粉（68）> 开瓣淡红（36）> cerasifera 粉白（20）——淡红系比粉白系深
 *   一档的谱系色域链第三点 + 亮度序（开瓣主面最亮 → 蕾 → 中心最深）；
 * - 叶卡域 Spec 对账：卡宽域 = 真叶宽域 2–3.5 cm × ≈2 单叶映射（夏栎第一实例口径）
 *   逐位一致；长宽比域落 Spec 披针带 [3.0, 4.3]（族内最长窄端——邻近 salix 狭披针）；
 * - 契约位三标注与 Spec 依据存在性：slot-0 全 51 契约字段的文档注释含三标注之一
 *   （【家族共性候选】/【碧桃特有】/【工程设定无现实基准】——紧邻共享注释语法
 *   〔min+span 对〕可继承），源文件锚定 Spec @1.0。
 */
import { describe, expect, it } from 'vitest';
import profileSource from '../../../../src/runtime/procedural/tree/persica/persicaShapeProfile.ts?raw';
import {
  PERSICA_CARD_POPULATIONS,
  PERSICA_FLOWER_BUD_COLOR,
  PERSICA_FLOWER_CARD,
  PERSICA_FLOWER_CARD_COLOR,
  PERSICA_FLOWER_CENTER_COLOR,
  PERSICA_M25_PINK_COVERAGE_BAND,
  PERSICA_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/persica/persicaShapeProfile';
import type { BroadleafShapeProfile } from '../../../../src/runtime/procedural/tree/broadleaf/broadleafShapeProfile';

const SLOT_NAMES = ['标准', '直立窄端', '平展宽端', '偏冠', '低冠', '高冠', '疏松', '丰满'] as const;

/** 五级枝数展开：L1 = scaffoldCount + 1 领导枝；逐级 × childPlan 挂点数 */
function levelBranches(p: BroadleafShapeProfile): number[] {
  const counts: number[] = [p.scaffoldCount + 1];
  for (const plan of p.childPlan) {
    counts.push(counts[counts.length - 1]! * plan.ts.length);
  }
  return counts;
}

/** 皮面数 = 干基盖（trunk.radial）+ 干管面（radial×segs×2）+ 逐级枝管面（枝数×radial×segs×2）
 *  ——族内拓扑展开口径（两先例同拓扑同数 20782 的公式复算） */
function skinFaces(p: BroadleafShapeProfile, branches: number[]): number {
  let total = p.trunk.radial + p.trunk.radial * p.trunk.segs * 2;
  p.levels.forEach((level, i) => {
    total += branches[i]! * level.radial * level.segs * 2;
  });
  return total;
}

/** 簇位数 = L4 枝数×clustersL4 + L5 枝数×clustersL5 */
function clusterSites(p: BroadleafShapeProfile, branches: number[]): number {
  return branches[3]! * p.clustersL4 + branches[4]! * p.clustersL5;
}

/** 卡色 pinkness（R−G）——花色谱谱位的工程判据（yedoensis 白 8 / cerasifera 粉白 20 /
 *  persica 淡红系 ≥ 30 的谱系色域链分档） */
const pinkness = (hex: number): number => ((hex >> 16) & 0xff) - ((hex >> 8) & 0xff);

describe('拓扑展开与算术摘要一致性（模块头账目 vs 数据行——笔误拦截）', () => {
  it('五级枝数 [6,18,54,162,324]、簇位 810、卡候选 8100、皮面 20782、High 结构性上限 36982 ≤ 40000', () => {
    const anchor = PERSICA_SHAPE_PROFILES[0]!;
    const branches = levelBranches(anchor);
    expect(branches, 'childPlan×scaffoldCount 展开应与模块头摘要一致').toEqual([6, 18, 54, 162, 324]);
    const sites = clusterSites(anchor, branches);
    expect(sites, '簇位数应与模块头摘要一致（L4 162×1 + L5 324×2）').toBe(810);
    // K = 双卡共用候选数：L4/L5 每簇卡候选必须相等（「同槽同消费次数」的卡间恒等面）
    expect(anchor.clusterLeavesL5, 'K 应 L4/L5 相等（双卡共用候选流）').toBe(anchor.clusterLeavesL4);
    const candidates = sites * anchor.clusterLeavesL5;
    expect(candidates, '卡候选总数应与模块头摘要一致（810×K=10——双卡共用）').toBe(8100);
    const faces = skinFaces(anchor, branches);
    expect(faces, '皮面数应与模块头摘要一致（干基盖 14 + 管面和）').toBe(20782);
    const worstCaseHigh = faces + candidates * 2;
    expect(worstCaseHigh, 'High 总面结构性上限（皮 + 候选×2，100% 存活最坏情形）应 ≤ 家族行 40000').toBe(36982);
    expect(worstCaseHigh).toBeLessThanOrEqual(40000);
  });

  it('childPlan 不变式：ts 升序 + 末位 1.0（延伸延续枝）+ phaseStep > 0', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = PERSICA_SHAPE_PROFILES[slot]!;
      expect(p.childPlan.length, `slot-${slot} 过渡级数`).toBe(4);
      for (const plan of p.childPlan) {
        const sorted = [...plan.ts].sort((a, b) => a - b);
        expect(plan.ts, `slot-${slot} ts 应升序`).toEqual(sorted);
        expect(plan.ts[plan.ts.length - 1]!, `slot-${slot} ts 末位应 = 1.0（延伸延续枝）`).toBe(1);
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 > 0`).toBeGreaterThan(0);
      }
    }
  });
});

describe('结构计数跨槽恒等（伪差异禁止——配置侧锁）', () => {
  it('8 槽结构计数类字段 / 叶卡尺寸域 / barkRelief 逐位同 slot-0；canopyDensity ≤ 1', () => {
    const anchor = PERSICA_SHAPE_PROFILES[0]!;
    expect(PERSICA_SHAPE_PROFILES).toHaveLength(8);
    for (let slot = 1; slot < 8; slot++) {
      const p = PERSICA_SHAPE_PROFILES[slot]!;
      // 结构计数类（改值即改皮面数 / rng 消费次数——槽间禁改）
      expect(p.trunk.radial, `slot-${slot} trunk.radial`).toBe(anchor.trunk.radial);
      expect(p.trunk.segs, `slot-${slot} trunk.segs`).toBe(anchor.trunk.segs);
      expect(p.scaffoldCount, `slot-${slot} scaffoldCount`).toBe(anchor.scaffoldCount);
      expect(p.voidCount, `slot-${slot} voidCount`).toBe(anchor.voidCount);
      expect(p.clustersL5, `slot-${slot} clustersL5`).toBe(anchor.clustersL5);
      expect(p.clustersL4, `slot-${slot} clustersL4`).toBe(anchor.clustersL4);
      expect(p.clusterLeavesL5, `slot-${slot} clusterLeavesL5（K——槽间卡间双恒等）`).toBe(anchor.clusterLeavesL5);
      expect(p.clusterLeavesL4, `slot-${slot} clusterLeavesL4`).toBe(anchor.clusterLeavesL4);
      expect(
        p.levels.map((l) => `${l.radial}/${l.segs}`),
        `slot-${slot} levels radial/segs`,
      ).toEqual(anchor.levels.map((l) => `${l.radial}/${l.segs}`));
      expect(p.childPlan, `slot-${slot} childPlan`).toEqual(anchor.childPlan);
      // 叶身份（卡尺寸/长宽比域槽间不动——foliage 主卡 + default 零星叶共用）
      expect(p.leafWidthMin, `slot-${slot} leafWidthMin`).toBe(anchor.leafWidthMin);
      expect(p.leafWidthSpan, `slot-${slot} leafWidthSpan`).toBe(anchor.leafWidthSpan);
      expect(p.leafAspectMin, `slot-${slot} leafAspectMin`).toBe(anchor.leafAspectMin);
      expect(p.leafAspectSpan, `slot-${slot} leafAspectSpan`).toBe(anchor.leafAspectSpan);
      // 树皮微起伏槽间恒等（非形态差异维度——slot-0 定义 spread 继承；第 18 语言第三
      // 变体的皮拓扑位槽间同样不动）
      expect(p.barkRelief, `slot-${slot} barkRelief 应 spread 继承 slot-0`).toEqual(anchor.barkRelief);
      // 消费端 Math.min(1,·) 截断——>1 为无效值禁出现
      expect(p.canopyDensity, `slot-${slot} canopyDensity 应 ≤ 1`).toBeLessThanOrEqual(1);
    }
  });

  it('拓扑展开逐槽复算：8 槽皮面全部 20782、五级枝数 [6,18,54,162,324]（恒等的公式面验证）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = PERSICA_SHAPE_PROFILES[slot]!;
      expect(levelBranches(p), `slot-${slot} ${SLOT_NAMES[slot]} 五级枝数应恒等`).toEqual([6, 18, 54, 162, 324]);
      expect(skinFaces(p, levelBranches(p)), `slot-${slot} ${SLOT_NAMES[slot]} 皮面数应恒等`).toBe(20782);
    }
  });

  it('树皮谐波奈奎斯特边际：max(harmonics) ≤ trunk.radial/2 − 1（家族边际纪律）', () => {
    const p = PERSICA_SHAPE_PROFILES[0]!;
    const maxHarmonic = Math.max(...p.barkRelief.harmonics);
    expect(maxHarmonic).toBeLessThanOrEqual(p.trunk.radial / 2 - 1);
  });
});

describe('槽位展开/差量正确（8 槽身份 = 多维取值整体组合——差量轴配置侧锁）', () => {
  it('8 槽互异（vs slot-0 至少一字段差）+ 逐槽差量轴锚点（平展谱带 / 平展-直立 / 偏冠 / 整形挂高轴 / 疏密）', () => {
    const [s0, s1, s2, s3, s4, s5, s6, s7] = PERSICA_SHAPE_PROFILES;
    for (let slot = 1; slot < 8; slot++) {
      expect(PERSICA_SHAPE_PROFILES[slot]!, `slot-${slot} 应与 slot-0 有差量（非复制品）`).not.toEqual(s0);
    }
    // slot-1 直立窄端：冠高比全槽最高（直立纵域——窄端身份锚，cwr 为补偿刻度非排序轴
    // 〔013.2 校准纪律直承〕）+ 角上界收窄 + 挂高段上移 + 领导偏强
    expect(s1!.crownHeightRatio, 'slot-1 冠高比应 > slot-0（直立端）').toBeGreaterThan(s0.crownHeightRatio);
    expect(
      Math.max(...PERSICA_SHAPE_PROFILES.map((p) => p.crownHeightRatio)),
      'slot-1 冠高比应为全槽最高（直立窄端身份锚——平展谱带窄端仍宽≥高，身份由冠高比/角域/挂高段复合承载）',
    ).toBe(s1!.crownHeightRatio);
    expect(s1!.scaffoldAngleMax, 'slot-1 横展角上界应 < slot-0（上举）').toBeLessThan(s0.scaffoldAngleMax);
    expect(s1!.scaffoldAttachMin, 'slot-1 挂高段应 > slot-0').toBeGreaterThan(s0.scaffoldAttachMin);
    expect(s1!.leaderLengthRatio, 'slot-1 领导枝应 > slot-0（直立端）').toBeGreaterThan(s0.leaderLengthRatio);
    // slot-2 平展宽端：角最大（全槽最开张）+ 挂高段下移 + 冠高比降 + 顶偏置负 + 首枝势差强
    expect(s2!.scaffoldAngleMin, 'slot-2 横展角下界应 > slot-0（开张端）').toBeGreaterThan(s0.scaffoldAngleMin);
    expect(
      Math.max(...PERSICA_SHAPE_PROFILES.map((p) => p.scaffoldAngleMin)),
      'slot-2 横展角下界应为全槽最大（最开张端——平展最强档的宽端）',
    ).toBe(s2!.scaffoldAngleMin);
    expect(s2!.scaffoldAttachMin, 'slot-2 挂高段应 < slot-0（低位）').toBeLessThan(s0.scaffoldAttachMin);
    expect(s2!.crownHeightRatio, 'slot-2 冠高比应 < slot-0（最扁端）').toBeLessThan(s0.crownHeightRatio);
    expect(s2!.crownTopBias, 'slot-2 顶偏置应 < slot-0（平展摊平）').toBeLessThan(s0.crownTopBias);
    expect(s2!.scaffoldRankLength[0]!, 'slot-2 首枝长度势差应 > slot-0').toBeGreaterThan(s0.scaffoldRankLength[0]!);
    // slot-3 偏冠：不对称升 + 首枝压倒性势差（族内同构量级带 ≥ ×1.5）
    expect(s3!.asymmetry, 'slot-3 不对称应 > slot-0').toBeGreaterThan(s0.asymmetry);
    expect(s3!.scaffoldRankLength[0]!, 'slot-3 首枝长度势差应 ≥ ×1.5（偏冠压倒性）').toBeGreaterThanOrEqual(1.5);
    expect(s3!.scaffoldRankLength[0]!, 'slot-3 首枝长度势差应 > slot-0').toBeGreaterThan(s0.scaffoldRankLength[0]!);
    // 开心形整形挂高轴两端：挂高段序 slot-4 < slot-0 < slot-5 + slot-4 跨度最宽
    expect(s4!.scaffoldAttachMin, 'slot-4 挂高段应为 8 槽最低（开心形低位杯状端）').toBeLessThan(s0.scaffoldAttachMin);
    expect(s5!.scaffoldAttachMin, 'slot-5 挂高段应为 8 槽最高（清干端）').toBeGreaterThan(s0.scaffoldAttachMin);
    expect(
      Math.min(...PERSICA_SHAPE_PROFILES.map((p) => p.scaffoldAttachMin)),
      'slot-4 attachMin 应为全表最小',
    ).toBe(s4!.scaffoldAttachMin);
    expect(
      Math.max(...PERSICA_SHAPE_PROFILES.map((p) => p.scaffoldAttachMin)),
      'slot-5 attachMin 应为全表最大',
    ).toBe(s5!.scaffoldAttachMin);
    expect(s4!.scaffoldAttachSpan, 'slot-4 挂高段跨度应 ≥ slot-0（松散低位）').toBeGreaterThanOrEqual(s0.scaffoldAttachSpan);
    // slot-5 高冠：领导偏强 + 不对称降
    expect(s5!.leaderLengthRatio, 'slot-5 领导枝应 > slot-0（高冠顶密）').toBeGreaterThan(s0.leaderLengthRatio);
    expect(s5!.asymmetry, 'slot-5 不对称应 < slot-0（清干规整）').toBeLessThan(s0.asymmetry);
    // 疏密端：slot-6 疏 / slot-7 密（密度先验带两端）
    expect(s6!.canopyDensity, 'slot-6 密度应 < slot-0（疏端）').toBeLessThan(s0.canopyDensity);
    expect(s6!.coreDensityFloor, 'slot-6 芯层地板应 < slot-0').toBeLessThan(s0.coreDensityFloor);
    expect(s6!.clusterMinSeparation, 'slot-6 簇间距应 > slot-0（疏簇）').toBeGreaterThan(s0.clusterMinSeparation);
    expect(s7!.canopyDensity, 'slot-7 密度应 > slot-0（密端）').toBeGreaterThan(s0.canopyDensity);
    expect(s7!.coreDensityFloor, 'slot-7 芯层地板应 > slot-0（团冠）').toBeGreaterThan(s0.coreDensityFloor);
    expect(s7!.clusterMinSeparation, 'slot-7 簇间距应 < slot-0（密簇）').toBeLessThan(s0.clusterMinSeparation);
    expect(s7!.crownHeightRatio, 'slot-7 冠高比应 > slot-0（团冠体量）').toBeGreaterThan(s0.crownHeightRatio);
  });
});

describe('双卡人口参数完整性（default / foliage 两态——yedoensis 型直接复制第二例的参数面锁）', () => {
  /** 人口表 schema 封闭清单——任何结构计数/候选数字段进表即红（双卡 rng 消费恒等的结构性保证） */
  const POPULATION_SCHEMA = ['flowerFraction', 'leafFraction', 'bareFraction', 'shellSurvivalFloor'] as const;

  it('人口表恰两态 default/foliage，且 schema 封闭（无结构计数/候选数字段）', () => {
    expect(Object.keys(PERSICA_CARD_POPULATIONS).sort()).toEqual(['default', 'foliage']);
    for (const id of ['default', 'foliage'] as const) {
      const pop = PERSICA_CARD_POPULATIONS[id];
      expect(Object.keys(pop).sort(), `${id} 人口字段应为封闭 schema（无每卡计数字段）`).toEqual(
        [...POPULATION_SCHEMA].sort(),
      );
    }
  });

  it('冠面配比三分量和恒 1（两态）；default 满壳更满一档 + foliage 无花卡无地板', () => {
    for (const id of ['default', 'foliage'] as const) {
      const pop = PERSICA_CARD_POPULATIONS[id];
      const sum = pop.flowerFraction + pop.leafFraction + pop.bareFraction;
      expect(sum, `${id} 冠面配比三分量和应恒 1`).toBeCloseTo(1, 10);
      for (const value of [pop.flowerFraction, pop.leafFraction, pop.bareFraction]) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      }
    }
    // default = 花期淡红重瓣满壳相（Spec 满壳双问承重 + 裸枝 0–5% / 零星叶 0–5% 带中值化）
    const def = PERSICA_CARD_POPULATIONS.default;
    expect(def.flowerFraction, 'default 花覆盖配比应 ≥ 0.90（满壳近满布档）').toBeGreaterThanOrEqual(0.9);
    expect(def.flowerFraction).toBeLessThanOrEqual(0.975);
    expect(def.leafFraction, 'default 零星叶配比应落 Spec 弱读向带 0–0.05').toBeGreaterThanOrEqual(0);
    expect(def.leafFraction).toBeLessThanOrEqual(0.05);
    expect(def.bareFraction, 'default 裸枝配比应落 Spec 满壳带 0–0.05（fully shell-like）').toBeGreaterThan(0);
    expect(def.bareFraction).toBeLessThanOrEqual(0.05);
    expect(def.shellSurvivalFloor, 'default 壳带存活地板应 ∈ (0.9, 1]（重瓣花壳近满布键控——yedoensis 终值起步）').toBeGreaterThan(0.9);
    expect(def.shellSurvivalFloor).toBeLessThanOrEqual(1);
    // 更满一档身份锁（字面横照 yedoensis 终值：花 0.85 + 裸枝 0.125——Spec 满壳比 yedoensis 更满）
    expect(def.flowerFraction, 'default 花配比应 > yedoensis 0.85（满壳更满一档——裸枝 0–5% vs 10–15%）').toBeGreaterThan(0.85);
    expect(def.bareFraction, 'default 裸枝配比应 < yedoensis 裸枝带下沿 0.10').toBeLessThan(0.1);
    // foliage = 花后绿叶相：无花卡（结构性零消费）+ 密度场原值直行（0 = 不抬升）
    const fol = PERSICA_CARD_POPULATIONS.foliage;
    expect(fol.flowerFraction, 'foliage 应无花卡（flowerFraction = 0）').toBe(0);
    expect(fol.leafFraction, 'foliage 应绿叶满冠（leafFraction > 0）').toBeGreaterThan(0);
    expect(fol.shellSurvivalFloor, 'foliage 壳带地板应为 0（不抬升——家族密度场原值）').toBe(0);
  });

  it('M25 淡红覆盖像素目标带 = [0.75, 0.90]（yedoensis 白覆盖同带起步——判据扩展白→淡红归 3c，本面只锁常量）', () => {
    expect(PERSICA_M25_PINK_COVERAGE_BAND[0]).toBeCloseTo(0.75, 10);
    expect(PERSICA_M25_PINK_COVERAGE_BAND[1]).toBeCloseTo(0.9, 10);
    expect(PERSICA_M25_PINK_COVERAGE_BAND[0]).toBeLessThan(PERSICA_M25_PINK_COVERAGE_BAND[1]);
    // 与视觉损失带的自洽：覆盖带 ⊆ [1−0.25, 1−0.10]（簇间缝隙 + 参差缘 ≤10–25% 损失）
    expect(PERSICA_M25_PINK_COVERAGE_BAND[0]).toBeGreaterThanOrEqual(0.75);
    expect(PERSICA_M25_PINK_COVERAGE_BAND[1]).toBeLessThanOrEqual(0.9);
  });
});

describe('重瓣花卡语言 Spec 对账（PERSICA_FLOWER_CARD——重瓣花语言首例，identity 承重①）', () => {
  it('朵数域 1–2（FRPS「花单生」三源直读——cerasifera 同型）、花径 0.025–0.035 m（FRPS 量测原句——与 yedoensis 同档）', () => {
    const card = PERSICA_FLOWER_CARD;
    expect(card.blossomsMin, '朵数域下限应 = 1（花单生主锚）').toBe(1);
    expect(card.blossomsMin + card.blossomsSpan, '朵数域上限应 = 2（稀 2 朵）').toBe(2);
    expect(card.blossomsMin, '单生主锚应 < 3（vs yedoensis 伞形总状 3–6 簇）').toBeLessThan(3);
    expect(card.blossomDiameterMin, '花径域下限应 = 2.5 cm（FRPS 量测原句）').toBeCloseTo(0.025, 10);
    expect(card.blossomDiameterMin + card.blossomDiameterSpan, '花径域上限应 = 3.5 cm').toBeCloseTo(0.035, 10);
  });

  it('花梗域 0.002–0.006 m（几无梗贴枝——FRPS「花梗极短或几无梗」工程映射；上限 < cerasifera 花梗下界一个量级：贴枝 vs 悬垂）', () => {
    const card = PERSICA_FLOWER_CARD;
    expect(card.pedicelLengthMin, '花梗域下限应 = 2 mm（贴枝工程映射）').toBeCloseTo(0.002, 10);
    expect(card.pedicelLengthMin + card.pedicelLengthSpan, '花梗域上限应 = 6 mm').toBeCloseTo(0.006, 10);
    // 贴枝 vs 悬垂布局差异锁（字面横照 cerasifera 花梗域下界 0.01——persica 上限比其下界
    // 还低：布点半径近零的沿枝列贴生读向）
    expect(card.pedicelLengthMin + card.pedicelLengthSpan, '花梗域上限应 < cerasifera 花梗下界 0.01（贴枝 vs 悬垂）').toBeLessThan(0.01);
  });

  it('瓣数统计域 10–30（重瓣朵 10–30+ 枚照片双问 Inferred——SDF 统计表达锚：外轮 5 + 内轮密集层，3a/3b 消费不逐瓣建模）', () => {
    const card = PERSICA_FLOWER_CARD;
    expect(card.petalsMin, '瓣数域下限应 = 10（三帧双问合带下沿）').toBe(10);
    expect(card.petalsMin + card.petalsSpan, '瓣数域上限应 = 30（合带上沿工程化——"+" 开放端归 SDF 密度表达记档）').toBe(30);
    expect(card.petalsMin, '重瓣档应显著 > 单瓣 5（重瓣级 vs 单瓣/半重瓣梯度）').toBeGreaterThan(5);
    expect(card.petalsSpan, '瓣数统计域应非退化（span > 0）').toBeGreaterThan(0);
  });

  it('卡宽域 0.10–0.15 m 正域（花径大一档与几无梗一档反向对冲——cerasifera 0.10–0.16 同档带内）+ 宽/长比冻结 0.85（材质-几何冻结接口）', () => {
    const card = PERSICA_FLOWER_CARD;
    expect(card.cardWidthMin).toBeGreaterThan(0);
    expect(card.cardWidthMin).toBeCloseTo(0.1, 10);
    expect(card.cardWidthMin + card.cardWidthSpan).toBeCloseTo(0.15, 10);
    expect(card.cardWidthLengthRatio, '宽/长比冻结值应 = 0.85（重瓣满圆朵近径向对称）').toBeCloseTo(0.85, 10);
    expect(card.cardWidthLengthRatio).toBeGreaterThan(0);
    expect(card.cardWidthLengthRatio).toBeLessThanOrEqual(1);
  });
});

describe('花色谱锚三常量（花色谱第三系淡红系——谱系色域链第三点的新增语义）', () => {
  it('pinkness（R−G）谱位序：中心深化 > 蕾深粉 > 开瓣淡红 > cerasifera 粉白 20（淡红系比粉白系深一档）', () => {
    const base = pinkness(PERSICA_FLOWER_CARD_COLOR);
    const bud = pinkness(PERSICA_FLOWER_BUD_COLOR);
    const center = pinkness(PERSICA_FLOWER_CENTER_COLOR);
    // 开瓣淡红基色 = 谱系第三点身份锚：比 cerasifera 粉白（R−G = 20）深一档（≥ 30 淡红分档）
    expect(base, '开瓣基色 pinkness 应 ≥ 30（淡红分档——vs cerasifera 粉白 20 / yedoensis 白 8）').toBeGreaterThanOrEqual(30);
    expect(base, '开瓣基色 pinkness 应 > cerasifera 粉白 20（第三系谱位）').toBeGreaterThan(20);
    // 空间轴 + 时间轴渐变序：中心深化（magenta 偏端）> 蕾深粉 > 开瓣淡红
    expect(center, '中心深化端应为全组最深（内轮瓣化填充层中心 magenta 读向）').toBeGreaterThan(bud);
    expect(bud, '蕾深粉端应 > 开瓣淡红基色（蕾→开深化到淡红）').toBeGreaterThan(base);
    for (const [name, hex] of [
      ['FLOWER_CARD', PERSICA_FLOWER_CARD_COLOR],
      ['FLOWER_BUD', PERSICA_FLOWER_BUD_COLOR],
      ['FLOWER_CENTER', PERSICA_FLOWER_CENTER_COLOR],
    ] as const) {
      expect(hex, `${name} 应为合法 hex`).toBeGreaterThanOrEqual(0);
      expect(hex).toBeLessThanOrEqual(0xffffff);
      expect(pinkness(hex), `${name} pinkness 应 > 0（粉红谱内）`).toBeGreaterThan(0);
    }
  });

  it('亮度序：开瓣主面最亮 → 蕾 → 中心最深（R 通道递减——中心深化变暗变饱和）', () => {
    const baseR = (PERSICA_FLOWER_CARD_COLOR >> 16) & 0xff;
    const budR = (PERSICA_FLOWER_BUD_COLOR >> 16) & 0xff;
    const centerR = (PERSICA_FLOWER_CENTER_COLOR >> 16) & 0xff;
    expect(baseR, '开瓣主面应为最亮（满壳主面——淡红中值带）').toBeGreaterThan(budR);
    expect(budR, '蕾应次亮（深粉端）').toBeGreaterThan(centerR);
    expect(centerR, '中心深化端应最暗（magenta 偏端）').toBeGreaterThan(0);
  });
});

describe('叶卡域 Spec 对账（契约 leafWidth/leafAspect——foliage 主卡 + default 零星叶共用）', () => {
  it('卡宽域 = 真叶宽域 2–3.5 cm × ≈2 单叶映射（夏栎第一实例口径）逐位一致；长宽比域落 Spec 披针带 [3.0, 4.3]', () => {
    const p = PERSICA_SHAPE_PROFILES[0]!;
    expect(p.leafWidthMin, '卡宽下限应 = 2 × 真叶宽下界 2 cm').toBeCloseTo(2 * 0.02, 10);
    expect(p.leafWidthMin + p.leafWidthSpan, '卡宽上限应 = 2 × 真叶宽上界 3.5 cm').toBeCloseTo(2 * 0.035, 10);
    expect(p.leafAspectMin, '长宽比下限应在 Spec 披针带内（≥ 3.0——族内最长窄端，邻近 salix）').toBeGreaterThanOrEqual(3);
    expect(p.leafAspectMin + p.leafAspectSpan, '长宽比上限应在 Spec 披针带内（≤ 4.3）').toBeLessThanOrEqual(4.3);
    expect(p.leafAspectSpan, '单叶卡长宽比非冻结（span > 0——区别于复叶恒比例卡）').toBeGreaterThan(0);
  });
});

describe('契约位三标注与 Spec 依据存在性（slot-0 全字段注释纪律——源文件锁）', () => {
  /** BroadleafShapeProfile 顶层契约字段全集（Canopy 34 + Branch 13 + Shape 4 = 51） */
  const EXPECTED_FIELDS = [
    'crownWidthRatio', 'crownCenterRatio', 'crownHeightRatio', 'asymmetry', 'crownTopBias',
    'canopyDensity', 'crownShellStart', 'crownCoreStart', 'coreDensityFloor', 'channelRadius',
    'channelBranchScale', 'channelLengthRatio', 'voidCount', 'voidRadiusMin', 'voidRadiusMax',
    'voidCenterBias', 'clustersL5', 'clustersL4', 'clusterInnerStartL5', 'clusterInnerStartL4',
    'clusterRadiusMinL5', 'clusterRadiusSpanL5', 'clusterRadiusScaleL4', 'clusterRadiusLengthCap',
    'clusterMinSeparation', 'clusterForwardOffset', 'clusterLeavesL5', 'clusterLeavesL4',
    'clusterShellBias', 'clusterShellGamma', 'leafWidthMin', 'leafWidthSpan', 'leafAspectMin',
    'leafAspectSpan', 'scaffoldCount', 'scaffoldAngleMin', 'scaffoldAngleMax', 'scaffoldAttachMin',
    'scaffoldAttachSpan', 'scaffoldThickness', 'scaffoldRankLength', 'scaffoldRankRadius',
    'leaderLengthRatio', 'radiusRatio', 'lengthRatioBase', 'lengthRatioSpan', 'endRatio',
    'barkRelief', 'trunk', 'levels', 'childPlan',
  ].sort();
  /** 三标注 = 标注短语内含关键词即可（源文件约定允许限定语前后缀：如
   *  【碧桃特有（定性 Verified + 幅度工程设定）】/【冠幅比类 = 家族共性候选】——
   *  关键词判据不变，严格全等会误杀带限定语的合法标注） */
  const TAG_RE = /【[^】]*(?:家族共性候选|碧桃特有|工程设定无现实基准)[^】]*】/;

  /** slot-0 字段 → 其文档注释文本（紧邻共享注释语法：无自有注释的字段继承紧邻上一
   *  字段行的注释——min+span 对等成对字段的家族注释语法）；源文本经 ?raw import
   *  静态内联（项目惯例——node:fs 缺 @types/node，见 StylePresetRegistry.test 先例） */
  function fieldComments(): Record<string, string> {
    const source = profileSource;
    const startMarker = 'PERSICA_SLOT0_PROFILE: BroadleafShapeProfile = {';
    const start = source.indexOf(startMarker);
    expect(start, 'slot-0 定义应存在于源文件').toBeGreaterThan(0);
    const end = source.indexOf('\n};', start);
    const block = source.slice(start, end);
    const found: Record<string, string> = {};
    let pending = '';
    let lastFieldComment = '';
    let prevWasField = false;
    for (const raw of block.split('\n')) {
      const line = raw.trim();
      if (line.startsWith('/**') || line.startsWith('*')) {
        pending += `${raw}\n`;
        prevWasField = false;
        continue;
      }
      if (line.startsWith('//')) {
        prevWasField = false;
        continue;
      }
      if (/^ {2}[a-zA-Z0-9]+:/.test(raw)) {
        const field = line.split(':')[0]!;
        let comment = pending;
        if (!comment.trim() && prevWasField) comment = lastFieldComment;
        found[field] = comment;
        lastFieldComment = comment;
        pending = '';
        prevWasField = true;
        continue;
      }
      if (line === '') continue;
      prevWasField = false;
    }
    return found;
  }

  it('slot-0 顶层契约字段 51 项全覆盖，逐字段注释含三标注之一', () => {
    const comments = fieldComments();
    expect(Object.keys(comments).sort(), '解析出的 slot-0 字段集应 = 契约字段全集（解析面自证）').toEqual(EXPECTED_FIELDS);
    for (const field of EXPECTED_FIELDS) {
      expect(comments[field], `slot-0 字段 ${field} 应有文档注释（含紧邻共享语法）`).toBeTruthy();
      // 注释换行归一（标签可能跨行折行——去空白与续行星号后匹配：折行点落在标注内部时
      // 续行前缀 * 混入标注文本，一并剥除——标注文本不含空白与星号，无假阳风险）
      expect(
        comments[field]!.replace(/[\s*]/g, ''),
        `slot-0 字段 ${field} 注释应含三标注之一（【家族共性候选】/【碧桃特有】/【工程设定无现实基准】）`,
      ).toMatch(TAG_RE);
    }
  });

  it('源文件锚定 Spec @1.0 与三标注全存在（模块头记档纪律）', () => {
    const source = profileSource;
    expect(source, '应锚定 persica-reference Spec').toContain('persica-reference');
    expect(source, '应锚定 Spec Version 1.0（开工校验口径）').toContain('1.0');
    expect(source.match(/【家族共性候选】/g)!.length, '【家族共性候选】标注应存在').toBeGreaterThan(0);
    expect(source.match(/【碧桃特有】/g)!.length, '【碧桃特有】标注应存在').toBeGreaterThan(0);
    expect(source.match(/【工程设定无现实基准】/g)!.length, '【工程设定无现实基准】标注应存在').toBeGreaterThan(0);
  });
});
