/**
 * tests/runtime/procedural/tree/cerasiferaShapeSlots.test.ts —— 紫叶李 8 槽形态向量表
 * 参数面自检测试（T013.2 Step 2——分件组织对称 yedoensisShapeSlots 先例〔花卡语言方法
 * 复制首个后续消费者〕；**本文件 = 参数面自检**：模块头算术摘要 vs 数据行一致性 +
 * 拓扑展开（皮面数等）+ 双卡人口参数完整性 + 槽位差量轴 + 契约位三标注纪律——tree
 * workflow §Step 2 纪律，拦截笔误类缺陷〔012.1 childPlan 笔误实证〕。几何构建类断言
 * 〔皮面实测 / 确定性双建 / 资产路由一致 / 槽间真实差异 / 物种锚点 / 通透与预算带 /
 * rng 消费快照〕归 Step 3a 的 Structure / Lod 分件——几何尚不存在，本文件零几何依赖）。
 *
 * 覆盖（零 mock——纯配置断言，CERASIFERA_SHAPE_PROFILES 八槽 + 双卡人口表 = config
 * 雏形的参数面锁）：
 * - 拓扑展开一致性：childPlan×scaffoldCount 展开五级枝数 [6,18,54,162,324]、簇位
 *   810、卡候选 8100（双卡共用 K=10）、皮面 20782（管面 radial×segs×2 + 干基盖
 *   radial 公式复算——yedoensis 同拓扑同数）——与模块头算术摘要逐项一致；High 总面
 *   结构性上限 36982 ≤ 家族行 40000（100% 存活最坏情形——default 卡紫叶满冠档的预算
 *   结构性保证）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：trunk/levels radial/segs、childPlan、
 *   簇位数、每簇卡候选 K、voidCount、scaffoldCount 与叶卡尺寸/长宽比域（叶身份——
 *   default 主卡 + blossom 幼叶卡共用）逐位同 slot-0；barkRelief 槽间恒等；
 *   canopyDensity ≤ 1；childPlan 不变式（ts 升序 + 末位 1.0 延伸枝 + phaseStep > 0）；
 *   树皮谐波奈奎斯特边际（max(harmonics) ≤ trunk.radial/2 − 1）；
 * - 槽位展开/差量正确：8 槽身份互异 + 逐槽差量轴锚点（冠幅比谱带 / 圆头-卵圆变奏 /
 *   偏冠势差 / 低位分枝密度轴两端挂高段序 / 疏密端密度序）；
 * - 双卡人口参数完整性（**yedoensis 镜像语义**）：人口表恰两态（default/blossom）；
 *   **schema 封闭**（无任何结构计数/候选数字段——双卡 rng 消费恒等的结构性保证）；
 *   冠面配比三分量和恒 1；default = 零花卡 + 叶卡近满布（≥0.95）+ 裸枝小档 + 壳带
 *   地板 0.98（yedoensis 终值起步）；blossom = 花卡 0.50–0.60 + 幼叶卡 0.40–0.50 +
 *   裸枝小档（Spec 花叶比双问承重带）+ **无壳带满壳地板（0——中档混布相非满壳）**；
 *   M25 双覆盖带：紫覆盖 [0.75, 0.90]（default 类比 yedoensis 起步）+ 花覆盖
 *   [0.40, 0.60]（Spec 双问带工程化）；
 * - 花卡语言 Spec 对账（单生稀 2 改写——vs yedoensis 3–6 簇）：朵数域 1–2（FRPS
 *   「花1朵，稀2朵」直读）、花径域 0.02–0.025 m、花梗域 0.01–0.022 m（FRPS 量测
 *   原句 Verified）、卡宽域 0.10–0.16（yedoensis 0.16–0.24 小一档）+ 宽/长比冻结
 *   0.85（材质-几何冻结接口）；
 * - 叶卡域 Spec 对账：卡宽域 = 真叶宽域 2–4 cm × ≈2 单叶映射（夏栎第一实例口径）
 *   逐位一致；长宽比域落配对推断带 [1.5, 2.0]（比 yedoensis 1.7–2.2 略圆钝）；
 * - 契约位三标注与 Spec 依据存在性：slot-0 全 51 契约字段的文档注释含三标注之一
 *   （【家族共性候选】/【紫叶李特有】/【工程设定无现实基准】——紧邻共享注释语法
 *   〔min+span 对〕可继承），源文件锚定 Spec @1.0。
 */
import { describe, expect, it } from 'vitest';
import profileSource from '../../../../src/runtime/procedural/tree/cerasifera/cerasiferaShapeProfile.ts?raw';
import {
  CERASIFERA_CARD_POPULATIONS,
  CERASIFERA_FLOWER_CARD,
  CERASIFERA_M25_FLOWER_COVERAGE_BAND,
  CERASIFERA_M25_PURPLE_COVERAGE_BAND,
  CERASIFERA_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/cerasifera/cerasiferaShapeProfile';
import type { BroadleafShapeProfile } from '../../../../src/runtime/procedural/tree/broadleaf/broadleafShapeProfile';

const SLOT_NAMES = ['标准', '卵圆窄端', '圆头开展宽端', '偏冠', '低冠', '高冠', '疏松', '丰满'] as const;

/** 五级枝数展开：L1 = scaffoldCount + 1 领导枝；逐级 × childPlan 挂点数 */
function levelBranches(p: BroadleafShapeProfile): number[] {
  const counts: number[] = [p.scaffoldCount + 1];
  for (const plan of p.childPlan) {
    counts.push(counts[counts.length - 1]! * plan.ts.length);
  }
  return counts;
}

/** 皮面数 = 干基盖（trunk.radial）+ 干管面（radial×segs×2）+ 逐级枝管面（枝数×radial×segs×2）
 *  ——族内拓扑展开口径（yedoensis 同拓扑同数 20782 的公式复算） */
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

describe('拓扑展开与算术摘要一致性（模块头账目 vs 数据行——笔误拦截）', () => {
  it('五级枝数 [6,18,54,162,324]、簇位 810、卡候选 8100、皮面 20782、High 结构性上限 36982 ≤ 40000', () => {
    const anchor = CERASIFERA_SHAPE_PROFILES[0]!;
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
      const p = CERASIFERA_SHAPE_PROFILES[slot]!;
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
    const anchor = CERASIFERA_SHAPE_PROFILES[0]!;
    expect(CERASIFERA_SHAPE_PROFILES).toHaveLength(8);
    for (let slot = 1; slot < 8; slot++) {
      const p = CERASIFERA_SHAPE_PROFILES[slot]!;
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
      // 叶身份（卡尺寸/长宽比域槽间不动——default 主卡 + blossom 幼叶卡共用）
      expect(p.leafWidthMin, `slot-${slot} leafWidthMin`).toBe(anchor.leafWidthMin);
      expect(p.leafWidthSpan, `slot-${slot} leafWidthSpan`).toBe(anchor.leafWidthSpan);
      expect(p.leafAspectMin, `slot-${slot} leafAspectMin`).toBe(anchor.leafAspectMin);
      expect(p.leafAspectSpan, `slot-${slot} leafAspectSpan`).toBe(anchor.leafAspectSpan);
      // 树皮微起伏槽间恒等（非形态差异维度——slot-0 定义 spread 继承；第 18 语言同系
      // 变体的皮拓扑位槽间同样不动）
      expect(p.barkRelief, `slot-${slot} barkRelief 应 spread 继承 slot-0`).toEqual(anchor.barkRelief);
      // 消费端 Math.min(1,·) 截断——>1 为无效值禁出现
      expect(p.canopyDensity, `slot-${slot} canopyDensity 应 ≤ 1`).toBeLessThanOrEqual(1);
    }
  });

  it('拓扑展开逐槽复算：8 槽皮面全部 20782、五级枝数 [6,18,54,162,324]（恒等的公式面验证）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = CERASIFERA_SHAPE_PROFILES[slot]!;
      expect(levelBranches(p), `slot-${slot} ${SLOT_NAMES[slot]} 五级枝数应恒等`).toEqual([6, 18, 54, 162, 324]);
      expect(skinFaces(p, levelBranches(p)), `slot-${slot} ${SLOT_NAMES[slot]} 皮面数应恒等`).toBe(20782);
    }
  });

  it('树皮谐波奈奎斯特边际：max(harmonics) ≤ trunk.radial/2 − 1（家族边际纪律）', () => {
    const p = CERASIFERA_SHAPE_PROFILES[0]!;
    const maxHarmonic = Math.max(...p.barkRelief.harmonics);
    expect(maxHarmonic).toBeLessThanOrEqual(p.trunk.radial / 2 - 1);
  });
});

describe('槽位展开/差量正确（8 槽身份 = 多维取值整体组合——差量轴配置侧锁）', () => {
  it('8 槽互异（vs slot-0 至少一字段差）+ 逐槽差量轴锚点（冠幅比谱带 / 圆头-卵圆 / 偏冠 / 低位分枝密度 / 疏密）', () => {
    const [s0, s1, s2, s3, s4, s5, s6, s7] = CERASIFERA_SHAPE_PROFILES;
    for (let slot = 1; slot < 8; slot++) {
      expect(CERASIFERA_SHAPE_PROFILES[slot]!, `slot-${slot} 应与 slot-0 有差量（非复制品）`).not.toEqual(s0);
    }
    // slot-1 卵圆窄端：冠高比全槽最高（卵圆纵域）+ 角收窄 + 挂高段上移 + 领导偏强
    // （回调轮 2026-10-02 记档：crownWidthRatio 锚点退役——涌现回调后 s1 0.60 > s0 0.55，
    // cwr = 外泄补偿刻度非窄端身份排序轴〔见 cerasiferaShapeProfile 模块头「涌现回调
    // 记档」〕；窄端身份锚点改 = 冠高比 0.76 全槽最高 + 角上界收窄——涌现侧 s1 仍
    // 8 槽最窄端〔0.822/0.820 贴下带设计位，实测记档归 Structure/Lod 分件〕）
    expect(s1!.crownHeightRatio, 'slot-1 冠高比应 > slot-0（卵圆直立）').toBeGreaterThan(s0.crownHeightRatio);
    expect(
      Math.max(...CERASIFERA_SHAPE_PROFILES.map((p) => p.crownHeightRatio)),
      'slot-1 冠高比应为全槽最高（卵圆直立窄端身份锚——回调轮替换 cwr 序断言）',
    ).toBe(s1!.crownHeightRatio);
    expect(s1!.scaffoldAngleMax, 'slot-1 横展角上界应 < slot-0（上举）').toBeLessThan(s0.scaffoldAngleMax);
    expect(s1!.scaffoldAttachMin, 'slot-1 挂高段应 > slot-0').toBeGreaterThan(s0.scaffoldAttachMin);
    expect(s1!.leaderLengthRatio, 'slot-1 领导枝应 > slot-0（直立端）').toBeGreaterThan(s0.leaderLengthRatio);
    // slot-2 圆头开展宽端：角大 + 挂高段下移 + 冠高比降 + 顶偏置负 + 首枝势差强
    expect(s2!.scaffoldAngleMin, 'slot-2 横展角下界应 > slot-0（开展端）').toBeGreaterThan(s0.scaffoldAngleMin);
    expect(s2!.scaffoldAttachMin, 'slot-2 挂高段应 < slot-0（低位）').toBeLessThan(s0.scaffoldAttachMin);
    expect(s2!.crownHeightRatio, 'slot-2 冠高比应 < slot-0（扁圆端）').toBeLessThan(s0.crownHeightRatio);
    expect(s2!.crownTopBias, 'slot-2 顶偏置应 < slot-0（平展圆化）').toBeLessThan(s0.crownTopBias);
    expect(s2!.scaffoldRankLength[0]!, 'slot-2 首枝长度势差应 > slot-0').toBeGreaterThan(s0.scaffoldRankLength[0]!);
    // slot-3 偏冠：不对称升 + 首枝压倒性势差（族内同构量级带 ≥ ×1.5）
    expect(s3!.asymmetry, 'slot-3 不对称应 > slot-0').toBeGreaterThan(s0.asymmetry);
    expect(s3!.scaffoldRankLength[0]!, 'slot-3 首枝长度势差应 ≥ ×1.5（偏冠压倒性）').toBeGreaterThanOrEqual(1.5);
    expect(s3!.scaffoldRankLength[0]!, 'slot-3 首枝长度势差应 > slot-0').toBeGreaterThan(s0.scaffoldRankLength[0]!);
    // 低位分枝密度轴（FRPS「多分枝」读向载体）：挂高段序 slot-4 < slot-0 < slot-5 + slot-4 跨度最宽
    expect(s4!.scaffoldAttachMin, 'slot-4 挂高段应为 8 槽最低（低位分枝端）').toBeLessThan(s0.scaffoldAttachMin);
    expect(s5!.scaffoldAttachMin, 'slot-5 挂高段应为 8 槽最高（清干端）').toBeGreaterThan(s0.scaffoldAttachMin);
    expect(
      Math.min(...CERASIFERA_SHAPE_PROFILES.map((p) => p.scaffoldAttachMin)),
      'slot-4 attachMin 应为全表最小',
    ).toBe(s4!.scaffoldAttachMin);
    expect(
      Math.max(...CERASIFERA_SHAPE_PROFILES.map((p) => p.scaffoldAttachMin)),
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

describe('双卡人口参数完整性（default / blossom 两态——yedoensis 镜像语义的参数面锁）', () => {
  /** 人口表 schema 封闭清单——任何结构计数/候选数字段进表即红（双卡 rng 消费恒等的结构性保证） */
  const POPULATION_SCHEMA = ['flowerFraction', 'leafFraction', 'bareFraction', 'shellSurvivalFloor'] as const;

  it('人口表恰两态 default/blossom，且 schema 封闭（无结构计数/候选数字段）', () => {
    expect(Object.keys(CERASIFERA_CARD_POPULATIONS).sort()).toEqual(['blossom', 'default']);
    for (const id of ['default', 'blossom'] as const) {
      const pop = CERASIFERA_CARD_POPULATIONS[id];
      expect(Object.keys(pop).sort(), `${id} 人口字段应为封闭 schema（无每卡计数字段）`).toEqual(
        [...POPULATION_SCHEMA].sort(),
      );
    }
  });

  it('冠面配比三分量和恒 1（两态）；default 零花卡紫叶满冠 + blossom 混布配比带 + 无满壳地板', () => {
    for (const id of ['default', 'blossom'] as const) {
      const pop = CERASIFERA_CARD_POPULATIONS[id];
      const sum = pop.flowerFraction + pop.leafFraction + pop.bareFraction;
      expect(sum, `${id} 冠面配比三分量和应恒 1`).toBeCloseTo(1, 10);
      for (const value of [pop.flowerFraction, pop.leafFraction, pop.bareFraction]) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      }
    }
    // default = 紫叶长季满冠相（长季恒紫承重——零花卡结构性零消费 + 叶卡近满布 + 壳带
    // 地板 0.98 = yedoensis 校准终值起步）
    const def = CERASIFERA_CARD_POPULATIONS.default;
    expect(def.flowerFraction, 'default 应零花卡（flowerFraction = 0——紫叶长季相）').toBe(0);
    expect(def.leafFraction, 'default 叶卡配比应 ≥ 0.95（紫叶满冠近满布档）').toBeGreaterThanOrEqual(0.95);
    expect(def.bareFraction, 'default 裸枝配比应为小档（> 0 且 ≤ 0.08）').toBeGreaterThan(0);
    expect(def.bareFraction).toBeLessThanOrEqual(0.08);
    expect(def.shellSurvivalFloor, 'default 壳带存活地板应 ∈ (0.9, 1]（紫叶近满布键控——yedoensis 终值起步）').toBeGreaterThan(0.9);
    expect(def.shellSurvivalFloor).toBeLessThanOrEqual(1);
    // blossom = 花季花叶同放混布相（Spec 花叶比 50–60 : 40–50 双问承重带的中值工程设定）
    const blo = CERASIFERA_CARD_POPULATIONS.blossom;
    expect(blo.flowerFraction, 'blossom 花卡配比应落 Spec 双问带 0.50–0.60').toBeGreaterThanOrEqual(0.5);
    expect(blo.flowerFraction).toBeLessThanOrEqual(0.6);
    expect(blo.leafFraction, 'blossom 幼叶卡配比应落 Spec 双问带 0.40–0.50').toBeGreaterThanOrEqual(0.4);
    expect(blo.leafFraction).toBeLessThanOrEqual(0.5);
    expect(blo.bareFraction, 'blossom 裸枝配比应为小档（> 0 且 ≤ 0.10）').toBeGreaterThan(0);
    expect(blo.bareFraction).toBeLessThanOrEqual(0.1);
    expect(blo.shellSurvivalFloor, 'blossom 应无壳带满壳地板（0 = 不抬升——中档混布相非满壳）').toBe(0);
  });

  it('M25 双覆盖带：default 紫覆盖 [0.75, 0.90]（类比 yedoensis 起步）+ blossom 花覆盖 [0.40, 0.60]（Spec 双问带工程化）', () => {
    expect(CERASIFERA_M25_PURPLE_COVERAGE_BAND[0]).toBeCloseTo(0.75, 10);
    expect(CERASIFERA_M25_PURPLE_COVERAGE_BAND[1]).toBeCloseTo(0.9, 10);
    expect(CERASIFERA_M25_PURPLE_COVERAGE_BAND[0]).toBeLessThan(CERASIFERA_M25_PURPLE_COVERAGE_BAND[1]);
    expect(CERASIFERA_M25_FLOWER_COVERAGE_BAND[0], 'blossom 花覆盖带下沿应 = 0.40（Spec 双问带工程化）').toBeCloseTo(0.4, 10);
    expect(CERASIFERA_M25_FLOWER_COVERAGE_BAND[1], 'blossom 花覆盖带上沿应 = 0.60').toBeCloseTo(0.6, 10);
    expect(CERASIFERA_M25_FLOWER_COVERAGE_BAND[0]).toBeLessThan(CERASIFERA_M25_FLOWER_COVERAGE_BAND[1]);
    // 花覆盖带 ⊂ 紫覆盖带内值域不重叠（混布相花占比恒低于满冠相覆盖——中档 vs 近满布档）
    expect(CERASIFERA_M25_FLOWER_COVERAGE_BAND[1]).toBeLessThan(CERASIFERA_M25_PURPLE_COVERAGE_BAND[1]);
  });
});

describe('花卡语言 Spec 对账（CERASIFERA_FLOWER_CARD——单生稀 2 改写，identity 承重②）', () => {
  it('朵数域 1–2（FRPS「花1朵，稀2朵」直读——vs yedoensis 3–6 簇）、花径 0.020–0.025 m、花梗 0.010–0.022 m', () => {
    const card = CERASIFERA_FLOWER_CARD;
    expect(card.blossomsMin, '朵数域下限应 = 1（花单生主锚）').toBe(1);
    expect(card.blossomsMin + card.blossomsSpan, '朵数域上限应 = 2（「稀2朵」）').toBe(2);
    expect(card.blossomsMin).toBeLessThan(3);
    expect(card.blossomDiameterMin, '花径域下限应 = 2 cm（FRPS 量测原句）').toBeCloseTo(0.02, 10);
    expect(card.blossomDiameterMin + card.blossomDiameterSpan, '花径域上限应 = 2.5 cm').toBeCloseTo(0.025, 10);
    expect(card.pedicelLengthMin, '花梗域下限应 = 1 cm（FRPS）').toBeCloseTo(0.01, 10);
    expect(card.pedicelLengthMin + card.pedicelLengthSpan, '花梗域上限应 = 2.2 cm').toBeCloseTo(0.022, 10);
  });

  it('卡宽域 0.10–0.16 m 正域（yedoensis 0.16–0.24 小一档）+ 宽/长比冻结 0.85（材质-几何冻结接口）', () => {
    const card = CERASIFERA_FLOWER_CARD;
    expect(card.cardWidthMin).toBeGreaterThan(0);
    expect(card.cardWidthMin).toBeCloseTo(0.1, 10);
    expect(card.cardWidthMin + card.cardWidthSpan).toBeCloseTo(0.16, 10);
    expect(card.cardWidthLengthRatio, '宽/长比冻结值应 = 0.85').toBeCloseTo(0.85, 10);
    expect(card.cardWidthLengthRatio).toBeGreaterThan(0);
    expect(card.cardWidthLengthRatio).toBeLessThanOrEqual(1);
    // 小一档对账：花卡宽域上限 < yedoensis 域下限 0.16（同位不重叠——密度结构低一档的
    // 卡尺度面）
    expect(card.cardWidthMin + card.cardWidthSpan).toBeLessThanOrEqual(0.16);
  });
});

describe('叶卡域 Spec 对账（契约 leafWidth/leafAspect——default 主卡 + blossom 幼叶卡共用）', () => {
  it('卡宽域 = 真叶宽域 2–4 cm × ≈2 单叶映射（夏栎第一实例口径）逐位一致；长宽比域落配对推断带 [1.5, 2.0]', () => {
    const p = CERASIFERA_SHAPE_PROFILES[0]!;
    expect(p.leafWidthMin, '卡宽下限应 = 2 × 真叶宽下界 2 cm').toBeCloseTo(2 * 0.02, 10);
    expect(p.leafWidthMin + p.leafWidthSpan, '卡宽上限应 = 2 × 真叶宽上界 4 cm').toBeCloseTo(2 * 0.04, 10);
    expect(p.leafAspectMin, '长宽比下限应在配对推断带内（≥ 1.5——圆钝略宽读向）').toBeGreaterThanOrEqual(1.5);
    expect(p.leafAspectMin + p.leafAspectSpan, '长宽比上限应在配对推断带内（≤ 2.0）').toBeLessThanOrEqual(2);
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
   *  【紫叶李特有（定性 Verified + 幅度工程设定）】/【冠幅比类 = 家族共性候选】——
   *  关键词判据不变，严格全等会误杀带限定语的合法标注） */
  const TAG_RE = /【[^】]*(?:家族共性候选|紫叶李特有|工程设定无现实基准)[^】]*】/;

  /** slot-0 字段 → 其文档注释文本（紧邻共享注释语法：无自有注释的字段继承紧邻上一
   *  字段行的注释——min+span 对等成对字段的家族注释语法）；源文本经 ?raw import
   *  静态内联（项目惯例——node:fs 缺 @types/node，见 StylePresetRegistry.test 先例） */
  function fieldComments(): Record<string, string> {
    const source = profileSource;
    const startMarker = 'CERASIFERA_SLOT0_PROFILE: BroadleafShapeProfile = {';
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
      // 续行前缀 * 混入标注文本〔【工程设定无*现实基准〕〕，一并剥除——标注文本不含
      // 空白与星号，无假阳风险）
      expect(
        comments[field]!.replace(/[\s*]/g, ''),
        `slot-0 字段 ${field} 注释应含三标注之一（【家族共性候选】/【紫叶李特有】/【工程设定无现实基准】）`,
      ).toMatch(TAG_RE);
    }
  });

  it('源文件锚定 Spec @1.0 与三标注全存在（模块头记档纪律）', () => {
    const source = profileSource;
    expect(source, '应锚定 cerasifera-reference Spec').toContain('cerasifera-reference');
    expect(source, '应锚定 Spec Version 1.0（开工校验口径）').toContain('1.0');
    expect(source.match(/【家族共性候选】/g)!.length, '【家族共性候选】标注应存在').toBeGreaterThan(0);
    expect(source.match(/【紫叶李特有】/g)!.length, '【紫叶李特有】标注应存在').toBeGreaterThan(0);
    expect(source.match(/【工程设定无现实基准】/g)!.length, '【工程设定无现实基准】标注应存在').toBeGreaterThan(0);
  });
});
