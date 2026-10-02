/**
 * tests/runtime/procedural/tree/mumeShapeSlots.test.ts —— 梅花 8 槽形态向量表
 * 参数面自检测试（T013.4 Step 2——分件组织对称 cerasiferaShapeSlots 先例〔单生朵卡
 * 最近先例〕；**本文件 = 参数面自检**：模块头算术摘要 vs 数据行一致性 + 拓扑展开
 * 〔皮面数等〕+ 双卡人口参数完整性 + 槽位差量轴〔含体量档 heightDomain 轴〕+ 契约位
 * 三标注纪律 + **zigzag 枝姿档 + 材质冻结接口对账项①**——tree workflow §Step 2 纪律，
 * 拦截笔误类缺陷〔012.1 childPlan 笔误实证〕）。几何构建类断言〔皮面实测 / 确定性
 * 双建 / 资产路由一致 / 槽间真实差异 / 物种锚点 / 通透与预算带 / rng 消费快照 / zigzag
 * 实测带〕归 Step 3a 的 Structure / Lod 分件。
 *
 * 覆盖（零 mock——纯配置断言，MUME_SHAPE_PROFILES 八槽 + 双卡人口表 = config 雏形的
 * 参数面锁）：
 * - 拓扑展开一致性：childPlan×scaffoldCount 展开五级枝数 [6,18,54,162,324]、簇位
 *   1134（**L5 三节位列——腋生列拓扑**）、卡候选 6804（双卡共用 K=6）、皮面 25966
 *   （**zigzag 拓扑：L4 3×8 / L5 3×6 三边管加段**——管面 radial×segs×2 + 干基盖
 *   radial 公式复算）——与模块头算术摘要逐项一致；High 总面结构性上限 39574 ≤ 家族
 *   行 40000（100% 存活最坏情形——default 卡满壳档的预算结构性保证）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：trunk/levels radial/segs、childPlan、
 *   簇位数、每簇卡候选 K、voidCount、scaffoldCount 与叶卡尺寸/长宽比域（叶身份——
 *   default 零星叶与 foliage 满冠叶共用）逐位同 slot-0；barkRelief/zigzag 档槽间
 *   恒等；canopyDensity ≤ 1；childPlan 不变式（ts 升序 + 末位 1.0 延伸枝 +
 *   phaseStep > 0）；树皮谐波奈奎斯特边际（max(harmonics) ≤ trunk.radial/2 − 1）；
 *   heightDomain（**体量档差异轴**——资产侧扩展字段：span 恒正 + slot-4 < slot-0 <
 *   slot-5 体量序）；
 * - 槽位展开/差量正确：8 槽身份互异 + 逐槽差量轴锚点（冠幅比谱带 / 圆头-椭圆变奏 /
 *   偏冠势差 / 体量档轴 / 疏密端密度序）；
 * - 双卡人口参数完整性（**yedoensis 型复制第三例**）：人口表恰两态（default/foliage）；
 *   **schema 封闭**（无任何结构计数/候选数字段——双卡 rng 消费恒等的结构性保证）；
 *   冠面配比三分量和恒 1；default = 花卡 0.95 近满布 + 零星叶 0.025 + 裸枝 0.025 +
 *   壳带地板 0.98（满壳最高档——yedoensis/persica 同带）；foliage = 零花卡 + 叶卡
 *   only（yedoensis/persica foliage 同型）+ 无地板；M25 白覆盖带 [0.75, 0.90]
 *   （**crownband-white 口径判据复用——白系第二点**）；
 * - 花卡语言 Spec 对账（单生朵卡第二例 + 腋生节位列第三式）：朵数域 1–2（FRPS
 *   「花单生或有时2朵同生于1芽内」三源直读）、花径域 0.02–0.025 m、花梗域
 *   0.001–0.003 m（**近无梗——FRPS「花梗短，长约1-3毫米」原句承重**，vs cerasifera
 *   0.01–0.022 悬垂：布局分化的梗长轴）、卡宽域 0.10–0.15 + 宽/长比冻结 0.85；
 *   **材质冻结接口对账项①：卡宽中值 cardWidthMin + cardWidthSpan/2 = 0.125**（
 *   mumeMaterials MUM_CARD_W_MID 同值单源）；
 * - zigzag 枝姿档（**新骨架语言位首例参数面**）：折角域 25–40°（工程定档——中距
 *   可辨下沿 + 近景交叠上沿）+ 段长带上限 0.05（双问 2–5cm 直读）；
 * - 叶卡域 Spec 对账：卡宽域 = 真叶宽域 2.5–5 cm × ≈2 单叶映射逐位一致；长宽比域
 *   [1.6, 1.8]（FRPS「叶片卵形或椭圆形」4–8 × 2.5–5 cm Verified 配对直录——库内
 *   卵-椭圆端成员）；
 * - 契约位三标注与 Spec 依据存在性：slot-0 全契约字段（51 契约字段 + heightDomain
 *   资产侧扩展）的文档注释含三标注之一（【家族共性候选】/【梅花特有】/【工程设定
 *   无现实基准】——紧邻共享注释语法〔min+span 对〕可继承），源文件锚定 Spec @1.0。
 */
import { describe, expect, it } from 'vitest';
import profileSource from '../../../../src/runtime/procedural/tree/mume/mumeShapeProfile.ts?raw';
import {
  MUME_CARD_POPULATIONS,
  MUME_FLOWER_CARD,
  MUME_M25_WHITE_COVERAGE_BAND,
  MUME_SHAPE_PROFILES,
  MUME_ZIGZAG,
} from '../../../../src/runtime/procedural/tree/mume/mumeShapeProfile';
import type { BroadleafShapeProfile } from '../../../../src/runtime/procedural/tree/broadleaf/broadleafShapeProfile';

const SLOT_NAMES = ['标准', '直立窄端', '开展宽端', '偏冠', '小体量', '大体量', '疏松', '丰满'] as const;

/** 五级枝数展开：L1 = scaffoldCount + 1 领导枝；逐级 × childPlan 挂点数 */
function levelBranches(p: BroadleafShapeProfile): number[] {
  const counts: number[] = [p.scaffoldCount + 1];
  for (const plan of p.childPlan) {
    counts.push(counts[counts.length - 1]! * plan.ts.length);
  }
  return counts;
}

/** 皮面数 = 干基盖（trunk.radial）+ 干管面（radial×segs×2）+ 逐级枝管面（枝数×radial×segs×2）
 *  ——族内拓扑展开口径（zigzag 加段三边管：L4 3×8 / L5 3×6） */
function skinFaces(p: BroadleafShapeProfile, branches: number[]): number {
  let total = p.trunk.radial + p.trunk.radial * p.trunk.segs * 2;
  p.levels.forEach((level, i) => {
    total += branches[i]! * level.radial * level.segs * 2;
  });
  return total;
}

/** 簇位数 = L4 枝数×clustersL4 + L5 枝数×clustersL5（腋生三节位列：L5 ×3） */
function clusterSites(p: BroadleafShapeProfile, branches: number[]): number {
  return branches[3]! * p.clustersL4 + branches[4]! * p.clustersL5;
}

describe('拓扑展开与算术摘要一致性（模块头账目 vs 数据行——笔误拦截）', () => {
  it('五级枝数 [6,18,54,162,324]、簇位 1134（L5 三节位列）、卡候选 6804、皮面 25966、High 结构性上限 39574 ≤ 40000', () => {
    const anchor = MUME_SHAPE_PROFILES[0]!;
    const branches = levelBranches(anchor);
    expect(branches, 'childPlan×scaffoldCount 展开应与模块头摘要一致').toEqual([6, 18, 54, 162, 324]);
    const sites = clusterSites(anchor, branches);
    expect(sites, '簇位数应与模块头摘要一致（L4 162×1 + L5 324×3——腋生三节位列拓扑）').toBe(1134);
    // K = 双卡共用候选数：L4/L5 每簇卡候选必须相等（「同槽同消费次数」的卡间恒等面）
    expect(anchor.clusterLeavesL5, 'K 应 L4/L5 相等（双卡共用候选流）').toBe(anchor.clusterLeavesL4);
    const candidates = sites * anchor.clusterLeavesL5;
    expect(candidates, '卡候选总数应与模块头摘要一致（1134×K=6——双卡共用）').toBe(6804);
    const faces = skinFaces(anchor, branches);
    expect(faces, '皮面数应与模块头摘要一致（干基盖 14 + 管面和——zigzag 八/六段三边管）').toBe(25966);
    const worstCaseHigh = faces + candidates * 2;
    expect(worstCaseHigh, 'High 总面结构性上限（皮 + 候选×2，100% 存活最坏情形）应 ≤ 家族行 40000').toBe(39574);
    expect(worstCaseHigh).toBeLessThanOrEqual(40000);
  });

  it('childPlan 不变式：ts 升序 + 末位 1.0（延伸延续枝）+ phaseStep > 0', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = MUME_SHAPE_PROFILES[slot]!;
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
  it('8 槽结构计数类字段 / 叶卡尺寸域 / barkRelief / zigzag 档逐位同 slot-0；canopyDensity ≤ 1', () => {
    const anchor = MUME_SHAPE_PROFILES[0]!;
    expect(MUME_SHAPE_PROFILES).toHaveLength(8);
    for (let slot = 1; slot < 8; slot++) {
      const p = MUME_SHAPE_PROFILES[slot]!;
      // 结构计数类（改值即改皮面数 / rng 消费次数——槽间禁改）
      expect(p.trunk.radial, `slot-${slot} trunk.radial`).toBe(anchor.trunk.radial);
      expect(p.trunk.segs, `slot-${slot} trunk.segs`).toBe(anchor.trunk.segs);
      expect(p.scaffoldCount, `slot-${slot} scaffoldCount`).toBe(anchor.scaffoldCount);
      expect(p.voidCount, `slot-${slot} voidCount`).toBe(anchor.voidCount);
      expect(p.clustersL5, `slot-${slot} clustersL5（腋生三节位拓扑）`).toBe(anchor.clustersL5);
      expect(p.clustersL4, `slot-${slot} clustersL4`).toBe(anchor.clustersL4);
      expect(p.clusterLeavesL5, `slot-${slot} clusterLeavesL5（K——槽间卡间双恒等）`).toBe(anchor.clusterLeavesL5);
      expect(p.clusterLeavesL4, `slot-${slot} clusterLeavesL4`).toBe(anchor.clusterLeavesL4);
      expect(
        p.levels.map((l) => `${l.radial}/${l.segs}`),
        `slot-${slot} levels radial/segs（zigzag 段数含内——槽间恒等）`,
      ).toEqual(anchor.levels.map((l) => `${l.radial}/${l.segs}`));
      expect(p.childPlan, `slot-${slot} childPlan`).toEqual(anchor.childPlan);
      // 叶身份（卡尺寸/长宽比域槽间不动——default 零星叶与 foliage 满冠叶共用）
      expect(p.leafWidthMin, `slot-${slot} leafWidthMin`).toBe(anchor.leafWidthMin);
      expect(p.leafWidthSpan, `slot-${slot} leafWidthSpan`).toBe(anchor.leafWidthSpan);
      expect(p.leafAspectMin, `slot-${slot} leafAspectMin`).toBe(anchor.leafAspectMin);
      expect(p.leafAspectSpan, `slot-${slot} leafAspectSpan`).toBe(anchor.leafAspectSpan);
      // 树皮微起伏槽间恒等（非形态差异维度——slot-0 定义 spread 继承；第 19 语言
      // 平滑缓变档的皮拓扑位槽间同样不动）
      expect(p.barkRelief, `slot-${slot} barkRelief 应 spread 继承 slot-0`).toEqual(anchor.barkRelief);
      // 消费端 Math.min(1,·) 截断——>1 为无效值禁出现
      expect(p.canopyDensity, `slot-${slot} canopyDensity 应 ≤ 1`).toBeLessThanOrEqual(1);
    }
  });

  it('拓扑展开逐槽复算：8 槽皮面全部 25966、五级枝数 [6,18,54,162,324]（恒等的公式面验证）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = MUME_SHAPE_PROFILES[slot]!;
      expect(levelBranches(p), `slot-${slot} ${SLOT_NAMES[slot]} 五级枝数应恒等`).toEqual([6, 18, 54, 162, 324]);
      expect(skinFaces(p, levelBranches(p)), `slot-${slot} ${SLOT_NAMES[slot]} 皮面数应恒等`).toBe(25966);
    }
  });

  it('树皮谐波奈奎斯特边际：max(harmonics) ≤ trunk.radial/2 − 1（家族边际纪律）', () => {
    const p = MUME_SHAPE_PROFILES[0]!;
    const maxHarmonic = Math.max(...p.barkRelief.harmonics);
    expect(maxHarmonic).toBeLessThanOrEqual(p.trunk.radial / 2 - 1);
  });

  it('体量档差异轴（heightDomain 资产侧扩展）：span 恒正 + slot-4 < slot-0 < slot-5 体量序', () => {
    const [s0, , , , s4, s5] = MUME_SHAPE_PROFILES;
    for (let slot = 0; slot < 8; slot++) {
      const [min, span] = MUME_SHAPE_PROFILES[slot]!.heightDomain;
      expect(min, `slot-${slot} heightDomain min 应 > 0`).toBeGreaterThan(0);
      expect(span, `slot-${slot} heightDomain span 应 > 0`).toBeGreaterThan(0);
    }
    expect(s4!.heightDomain[0], 'slot-4 小体量端域下限应为 8 槽最低（NC 15ft 下沿读向）').toBe(
      Math.min(...MUME_SHAPE_PROFILES.map((p) => p.heightDomain[0])),
    );
    expect(s5!.heightDomain[0], 'slot-5 大体量端域下限应为 8 槽最高（FRPS 4–10m 上段）').toBe(
      Math.max(...MUME_SHAPE_PROFILES.map((p) => p.heightDomain[0])),
    );
    expect(s4!.heightDomain[0], 'slot-4 体量应 < slot-0').toBeLessThan(s0!.heightDomain[0]);
    expect(s5!.heightDomain[0], 'slot-5 体量应 > slot-0').toBeGreaterThan(s0!.heightDomain[0]);
  });
});

describe('槽位展开/差量正确（8 槽身份 = 多维取值整体组合——差量轴配置侧锁）', () => {
  it('8 槽互异（vs slot-0 至少一字段差）+ 逐槽差量轴锚点（冠幅比谱带 / 圆头-椭圆 / 偏冠 / 体量 / 疏密）', () => {
    const [s0, s1, s2, s3, , , s6, s7] = MUME_SHAPE_PROFILES;
    for (let slot = 1; slot < 8; slot++) {
      expect(MUME_SHAPE_PROFILES[slot]!, `slot-${slot} 应与 slot-0 有差量（非复制品）`).not.toEqual(s0);
    }
    // slot-1 直立窄端：冠高比全槽最高（直立纵域——cwr 为外泄补偿刻度非窄端排序轴的
    // cerasifera 回调轮记档同款：窄端身份锚 = 冠高比 + 角上界收 + 高挂段 + 领导强）
    expect(s1!.crownHeightRatio, 'slot-1 冠高比应 > slot-0（直立卵圆纵域）').toBeGreaterThan(s0.crownHeightRatio);
    expect(
      Math.max(...MUME_SHAPE_PROFILES.map((p) => p.crownHeightRatio)),
      'slot-1 冠高比应为全槽最高（直立窄端身份锚——cwr 非排序轴记档）',
    ).toBe(s1.crownHeightRatio);
    expect(s1!.scaffoldAngleMax, 'slot-1 横展角上界应 < slot-0（上举）').toBeLessThan(s0.scaffoldAngleMax);
    expect(s1!.scaffoldAttachMin, 'slot-1 挂高段应 > slot-0').toBeGreaterThan(s0.scaffoldAttachMin);
    expect(s1!.leaderLengthRatio, 'slot-1 领导枝应 > slot-0（直立端）').toBeGreaterThan(s0.leaderLengthRatio);
    // slot-2 开展宽端：角大 + 挂高段下移 + 冠高比降 + 顶偏置负 + 首枝势差强
    expect(s2!.scaffoldAngleMin, 'slot-2 横展角下界应 > slot-0（开展端）').toBeGreaterThan(s0.scaffoldAngleMin);
    expect(s2!.scaffoldAttachMin, 'slot-2 挂高段应 < slot-0（低位）').toBeLessThan(s0.scaffoldAttachMin);
    expect(s2!.scaffoldAttachSpan, 'slot-2 挂高段跨度应 ≥ slot-0（松散低位）').toBeGreaterThanOrEqual(s0.scaffoldAttachSpan);
    expect(s2!.crownHeightRatio, 'slot-2 冠高比应 < slot-0（扁圆端）').toBeLessThan(s0.crownHeightRatio);
    expect(s2!.crownTopBias, 'slot-2 顶偏置应 < slot-0（平展圆化）').toBeLessThan(s0.crownTopBias);
    expect(s2!.scaffoldRankLength[0]!, 'slot-2 首枝长度势差应 > slot-0').toBeGreaterThan(s0.scaffoldRankLength[0]!);
    // slot-3 偏冠：不对称升 + 首枝压倒性势差（族内同构量级带 ≥ ×1.5）
    expect(s3!.asymmetry, 'slot-3 不对称应 > slot-0').toBeGreaterThan(s0.asymmetry);
    expect(s3!.scaffoldRankLength[0]!, 'slot-3 首枝长度势差应 ≥ ×1.5（偏冠压倒性）').toBeGreaterThanOrEqual(1.5);
    expect(s3!.scaffoldRankLength[0]!, 'slot-3 首枝长度势差应 > slot-0').toBeGreaterThan(s0.scaffoldRankLength[0]!);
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

describe('双卡人口参数完整性（default / foliage 两态——yedoensis 型复制第三例的参数面锁）', () => {
  /** 人口表 schema 封闭清单——任何结构计数/候选数字段进表即红（双卡 rng 消费恒等的结构性保证） */
  const POPULATION_SCHEMA = ['flowerFraction', 'leafFraction', 'bareFraction', 'shellSurvivalFloor'] as const;

  it('人口表恰两态 default/foliage，且 schema 封闭（无结构计数/候选数字段）', () => {
    expect(Object.keys(MUME_CARD_POPULATIONS).sort()).toEqual(['default', 'foliage']);
    for (const id of ['default', 'foliage'] as const) {
      const pop = MUME_CARD_POPULATIONS[id];
      expect(Object.keys(pop).sort(), `${id} 人口字段应为封闭 schema（无每卡计数字段）`).toEqual(
        [...POPULATION_SCHEMA].sort(),
      );
    }
  });

  it('冠面配比三分量和恒 1（两态）；default 花卡近满布 + 零星叶 + 裸枝 + 壳带地板 0.98；foliage 叶卡 only 无地板', () => {
    for (const id of ['default', 'foliage'] as const) {
      const pop = MUME_CARD_POPULATIONS[id];
      const sum = pop.flowerFraction + pop.leafFraction + pop.bareFraction;
      expect(sum, `${id} 冠面配比三分量和应恒 1`).toBeCloseTo(1, 10);
      for (const value of [pop.flowerFraction, pop.leafFraction, pop.bareFraction]) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      }
    }
    // default = 花期白-淡粉单瓣满壳裸枝相（满壳最高档：花卡 0.95 近满布 + 零星叶 0.025
    // + 裸枝 0.025 + 壳带地板 0.98——yedoensis/persica 满壳带起步，双问 85–90% 承重）
    const def = MUME_CARD_POPULATIONS.default;
    expect(def.flowerFraction, 'default 花卡配比应 ≥ 0.90（满壳近满布档）').toBeGreaterThanOrEqual(0.9);
    expect(def.flowerFraction, 'default 花卡配比应 ≤ 0.98').toBeLessThanOrEqual(0.98);
    expect(def.leafFraction, 'default 零星叶配比应 = 0.025（盛花末段花叶过渡读向——派遣简报裁定值）').toBeCloseTo(0.025, 10);
    expect(def.bareFraction, 'default 裸枝配比应 = 0.025（花壳间隙通透面）').toBeCloseTo(0.025, 10);
    expect(def.shellSurvivalFloor, 'default 壳带存活地板应 = 0.98（满壳最高档——yedoensis/persica 终值同值）').toBeCloseTo(0.98, 10);
    // foliage = 花后绿叶满冠相（叶卡 only——yedoensis/persica foliage 同型）
    const fol = MUME_CARD_POPULATIONS.foliage;
    expect(fol.flowerFraction, 'foliage 应零花卡（花后相结构性零消费）').toBe(0);
    expect(fol.leafFraction, 'foliage 应叶卡 only（配比 1）').toBe(1);
    expect(fol.bareFraction, 'foliage 应零裸枝（满冠）').toBe(0);
    expect(fol.shellSurvivalFloor, 'foliage 应无壳带地板（0 = 密度场原值直行）').toBe(0);
  });

  it('M25 白覆盖带 [0.75, 0.90]（crownband-white 口径判据复用——白系第二点，yedoensis 同带起步）', () => {
    expect(MUME_M25_WHITE_COVERAGE_BAND[0]).toBeCloseTo(0.75, 10);
    expect(MUME_M25_WHITE_COVERAGE_BAND[1]).toBeCloseTo(0.9, 10);
    expect(MUME_M25_WHITE_COVERAGE_BAND[0]).toBeLessThan(MUME_M25_WHITE_COVERAGE_BAND[1]);
  });
});

describe('花卡语言 Spec 对账（MUME_FLOWER_CARD——单生朵卡第二例 + 腋生节位列第三式，identity 承重②）', () => {
  it('朵数域 1–2（FRPS「花单生或有时2朵同生于1芽内」三源直读）、花径 0.020–0.025 m、花梗 0.001–0.003 m（近无梗原句承重）', () => {
    const card = MUME_FLOWER_CARD;
    expect(card.blossomsMin, '朵数域下限应 = 1（花单生主锚）').toBe(1);
    expect(card.blossomsMin + card.blossomsSpan, '朵数域上限应 = 2（「稀同芽2朵」）').toBe(2);
    expect(card.blossomsMin).toBeLessThan(3);
    expect(card.blossomDiameterMin, '花径域下限应 = 2 cm（FRPS 种级主锚）').toBeCloseTo(0.02, 10);
    expect(card.blossomDiameterMin + card.blossomDiameterSpan, '花径域上限应 = 2.5 cm').toBeCloseTo(0.025, 10);
    expect(card.pedicelLengthMin, '花梗域下限应 = 1 mm（FRPS「长约1-3毫米」原句）').toBeCloseTo(0.001, 10);
    expect(card.pedicelLengthMin + card.pedicelLengthSpan, '花梗域上限应 = 3 mm（近无梗——vs cerasifera 1–2.2cm 悬垂的布局分化主轴）').toBeCloseTo(0.003, 10);
  });

  it('卡宽域 0.10–0.15 m 正域 + 宽/长比冻结 0.85 + **材质冻结接口对账项①：卡宽中值 = 0.125**（mumeMaterials MUM_CARD_W_MID 单源对账）', () => {
    const card = MUME_FLOWER_CARD;
    expect(card.cardWidthMin).toBeGreaterThan(0);
    expect(card.cardWidthMin).toBeCloseTo(0.1, 10);
    expect(card.cardWidthMin + card.cardWidthSpan, '卡宽域上限应 = 0.15（派遣简报裁定 2 卡宽域）').toBeCloseTo(0.15, 10);
    expect(card.cardWidthLengthRatio, '宽/长比冻结值应 = 0.85（三先例冻结比）').toBeCloseTo(0.85, 10);
    expect(card.cardWidthLengthRatio).toBeGreaterThan(0);
    expect(card.cardWidthLengthRatio).toBeLessThanOrEqual(1);
    // 对账项①：卡宽中值 = cardWidthMin + cardWidthSpan/2 须 = 0.125（材质侧横向归一
    // 分母 MUM_CARD_W_MID 同值——主代理合并对账项）
    expect(card.cardWidthMin + card.cardWidthSpan / 2, '卡宽中值应 = 0.125（合并对账项①——材质 SDF 横向归一分母）').toBeCloseTo(0.125, 10);
  });
});

describe('zigzag 枝姿档（MUME_ZIGZAG——新骨架枝姿语言位首例参数面，裁定 3 工程定档）', () => {
  it('折角域 25–40°（中距可辨下沿 + 近景交叠上沿——工程定档记档）+ 段长带上限 0.05 m（双问 2–5cm 直读）', () => {
    expect(MUME_ZIGZAG.foldDegMin, '折角下限应 = 25°（中距裸枝折角可辨下沿）').toBe(25);
    expect(MUME_ZIGZAG.foldDegMin + MUME_ZIGZAG.foldDegSpan, '折角上限应 = 40°（近景枝交代叉失真上沿）').toBe(40);
    expect(MUME_ZIGZAG.internodeMax, '节间段长带上限应 = 0.05 m（双问 ~2–5cm 直读）').toBeCloseTo(0.05, 10);
  });
});

describe('叶卡域 Spec 对账（契约 leafWidth/leafAspect——default 零星叶与 foliage 满冠叶共用）', () => {
  it('卡宽域 = 真叶宽域 2.5–5 cm × ≈2 单叶映射（夏栎第一实例口径）逐位一致；长宽比域 [1.6, 1.8]（卵-椭圆端成员）', () => {
    const p = MUME_SHAPE_PROFILES[0]!;
    expect(p.leafWidthMin, '卡宽下限应 = 2 × 真叶宽下界 2.5 cm').toBeCloseTo(2 * 0.025, 10);
    expect(p.leafWidthMin + p.leafWidthSpan, '卡宽上限应 = 2 × 真叶宽上界 5 cm').toBeCloseTo(2 * 0.05, 10);
    expect(p.leafAspectMin, '长宽比下限应 = 1.6（FRPS 卵/椭圆 4–8 × 2.5–5 cm Verified 配对直录）').toBeCloseTo(1.6, 10);
    expect(p.leafAspectMin + p.leafAspectSpan, '长宽比上限应 = 1.8').toBeCloseTo(1.8, 10);
    expect(p.leafAspectSpan, '单叶卡长宽比非冻结（span > 0）').toBeGreaterThan(0);
  });
});

describe('契约位三标注与 Spec 依据存在性（slot-0 全字段注释纪律——源文件锁）', () => {
  /** BroadleafShapeProfile 顶层契约字段全集（51）+ 资产侧扩展 heightDomain（体量档差异轴） */
  const EXPECTED_FIELDS = [
    'heightDomain',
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
  /** 三标注 = 标注短语内含关键词即可（源文件约定允许限定语前后缀——关键词判据不变） */
  const TAG_RE = /【[^】]*(?:家族共性候选|梅花特有|工程设定无现实基准)[^】]*】/;

  /** slot-0 字段 → 其文档注释文本（紧邻共享注释语法：无自有注释的字段继承紧邻上一
   *  字段行的注释——min+span 对等成对字段的家族注释语法）；源文本经 ?raw import
   *  静态内联（项目惯例——node:fs 缺 @types/node，见 StylePresetRegistry.test 先例） */
  function fieldComments(): Record<string, string> {
    const source = profileSource;
    const startMarker = 'MUME_SLOT0_PROFILE: MumeShapeProfile = {';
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

  it('slot-0 顶层字段 52 项全覆盖（51 契约 + heightDomain 资产侧扩展），逐字段注释含三标注之一', () => {
    const comments = fieldComments();
    expect(Object.keys(comments).sort(), '解析出的 slot-0 字段集应 = 契约字段全集 + heightDomain（解析面自证）').toEqual(EXPECTED_FIELDS);
    for (const field of EXPECTED_FIELDS) {
      expect(comments[field], `slot-0 字段 ${field} 应有文档注释（含紧邻共享语法）`).toBeTruthy();
      // 注释换行归一（标签可能跨行折行——去空白与续行星号后匹配）
      expect(
        comments[field]!.replace(/[\s*]/g, ''),
        `slot-0 字段 ${field} 注释应含三标注之一（【家族共性候选】/【梅花特有】/【工程设定无现实基准】）`,
      ).toMatch(TAG_RE);
    }
  });

  it('源文件锚定 Spec @1.0 与三标注全存在（模块头记档纪律）', () => {
    const source = profileSource;
    expect(source, '应锚定 mume-reference Spec').toContain('mume-reference');
    expect(source, '应锚定 Spec Version 1.0（开工校验口径）').toContain('1.0');
    expect(source.match(/【家族共性候选】/g)!.length, '【家族共性候选】标注应存在').toBeGreaterThan(0);
    expect(source.match(/【梅花特有】/g)!.length, '【梅花特有】标注应存在').toBeGreaterThan(0);
    expect(source.match(/【工程设定无现实基准】/g)!.length, '【工程设定无现实基准】标注应存在').toBeGreaterThan(0);
  });
});
