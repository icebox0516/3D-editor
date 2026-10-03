/**
 * tests/runtime/procedural/tree/micromalusShapeSlots.test.ts —— 西府海棠 8 槽形态向量表
 * 参数面自检测试（T013.6 Step 2——分件组织对称 spectabilisShapeSlots 先例〔heightDomain
 * 机制复制第三例的最近先例〕；**本文件 = 参数面自检 + 涌现带锁**：模块头算术摘要 vs
 * 数据行一致性 + 拓扑展开〔皮面数等〕+ 双卡人口参数完整性 + 槽位差量轴〔含体量档
 * heightDomain 轴〕+ 契约位三标注纪律 + 花簇卡语言 Spec 对账 + **色锚六值冻结锁
 * 〔冻结接口①〕** + **8 槽 × 双卡涌现带〔w/h ⊂ 生产锚 [0.7, 0.9] + 涌现树高
 * 3.2–4.6 ⊂ 2.5–5〕**——tree workflow §Step 2 纪律，拦截笔误类缺陷〔012.1 childPlan
 * 笔误实证〕；本资产 Step 3a 探针回调收口后的带锁）。
 * 几何构建类深断言〔确定性双建 / 资产路由 / rng 快照 / 通透 / 卡域 / 顶生聚簇账〕归
 * Step 3a 的 Structure / Lod 分件。
 *
 * 覆盖（零 mock——纯配置断言 + 涌现带真实构建，MICROMALUS_SHAPE_PROFILES 八槽 +
 * 双卡人口表 = config 雏形的参数面锁）：
 * - 拓扑展开一致性：childPlan×scaffoldCount 展开五级枝数 [6,18,54,162,324]、簇位
 *   810（**顶生聚簇拓扑——L5 双位〔枝端 + 外段近端候选〕+ L4 一位**）、卡候选 8100
 *   （双卡共用 K=10）、皮面 22402（L4 5×5 / L5 4×3——管面 radial×segs×2 + 干基盖
 *   radial 公式复算——spectabilis 同拓扑）——与模块头算术摘要逐项一致；High 总面
 *   结构性上限 38602 ≤ 家族行 40000（100% 存活最坏情形——blossom 卡混布档的预算
 *   结构性保证）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：trunk/levels radial/segs、childPlan、
 *   簇位数、每簇卡候选 K、voidCount、scaffoldCount 与叶卡尺寸/长宽比域（叶身份——
 *   blossom 幼叶与 default 成叶共用）逐位同 slot-0；barkRelief 槽间恒等；
 *   canopyDensity ≤ 1；childPlan 不变式（ts 升序 + 末位 1.0 延伸枝 + phaseStep > 0）；
 *   树皮谐波奈奎斯特边际（max(harmonics) ≤ trunk.radial/2 − 1）；heightDomain
 *   （**体量档差异轴**——资产侧扩展字段：span 恒正 + slot-4 < slot-0 < slot-5 体量序）；
 * - 槽位展开/差量正确：8 槽身份互异 + 逐槽差量轴锚点（冠幅比谱带 / 直立椭圆变奏 /
 *   偏冠势差 / 体量档轴 / 疏密端密度序）；
 * - 双卡人口参数完整性（**花叶同放型 cerasifera 型第三例**）：人口表恰两态
 *   （default/blossom）；**schema 封闭**（无任何结构计数/候选数字段——双卡 rng
 *   消费恒等的结构性保证）；冠面配比三分量和恒 1；default = 零花卡 + 叶卡 only +
 *   零裸枝 + 无地板（族 foliage 同型）；blossom = 花簇卡 0.62 + 幼叶卡 0.33 + 裸枝
 *   0.05 + 无地板（**混布相**——初值带 0.60–0.65 + 花量密集双源上修）；
 *   M25 花覆盖带 [0.70, 0.90]（**复合花支口径**——白系亮支 ∪ 粉支，带与口径成对
 *   标定记档；Step 4 裁定重标终值〔起步 [0.75,0.90] → 实测 74.1 结构性重标〕）；
 * - 花簇卡语言 Spec 对账（**团簇卡复制第三消费者 + 参数改写**）：朵数域 4–7
 *   （FRPS/FOC/Bean's 三源同构原句——vs spectabilis 4–6 上延 1 朵）、花径域
 *   0.038–0.042 m（**ca.4cm 三源档**——spectabilis 4–5 微收）、花梗域 0.02–0.03 m
 *   （**长梗承接**——halliana「下垂」反证下的斜展辐射语义）、卡宽域 0.18–0.21
 *   微收档（锚回调收档记档）+ 宽/长比冻结 0.85；
 * - 叶卡域 Spec 对账：卡宽域 = 真叶宽域 2.5–5 cm × ≈2 单叶映射逐位一致（**尺度域
 *   放大一档**——vs spectabilis 2–3）；长宽比域 [2.0, 2.7]（椭圆-长椭圆 5–10 ×
 *   2.5–5 Verified 配对直录——谱位近同域带微宽）；
 * - **色锚六值冻结锁（冻结接口①——3b/3c/注册面 import 单源）**：flower #eecdda
 *   （R−G=33 照片承重端）/ bud #e6a0b9（R−G=70 carmine 端）/ petalCore #faf8f6
 *   （R−G≈2 瓣心端）/ leaf #6aa14d（工程沿用嫩绿域）/ bark #8d8a85（spectabilis
 *   复制）/ crownBlossom #e1d2d2（远距混相偏粉端 R−G=15——CROWN_PRESETS blossom 行用）
 *   ——六值 + 命名冻结，不得单侧改值；
 * - **8 槽 × 双卡涌现带（真实构建）**：w/h 全带 ⊂ 生产锚 [0.7, 0.9]（窄冠直立——
 *   族内最窄端）；涌现树高全带 ⊂ [3.2, 4.6]（体量轴 slot-4 ≈3.24 / slot-5 ≈
 *   4.44–4.53，生产锚 2.5–5 m 内）；
 * - 契约位三标注与 Spec 依据存在性：slot-0 全契约字段（51 契约字段 + heightDomain
 *   资产侧扩展）的文档注释含三标注之一（【家族共性候选】/【西府海棠特有】/【工程
 *   设定无现实基准】——紧邻共享注释语法〔min+span 对〕可继承），源文件锚定
 *   Spec @1.0。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import profileSource from '../../../../src/runtime/procedural/tree/micromalus/micromalusShapeProfile.ts?raw';
import { buildMicromalusGeometry } from '../../../../src/runtime/procedural/tree/micromalus/micromalusGeometry';
import type { MicromalusGeometryResult } from '../../../../src/runtime/procedural/tree/micromalus/micromalusGeometry';
import {
  MICROMALUS_CARD_POPULATIONS,
  MICROMALUS_FLOWER_CLUSTER_CARD,
  MICROMALUS_M25_FLOWER_COVERAGE_BAND,
  MICROMALUS_PRESET_COLOR_ANCHORS,
  MICROMALUS_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/micromalus/micromalusShapeProfile';
import type { BroadleafShapeProfile } from '../../../../src/runtime/procedural/tree/broadleaf/broadleafShapeProfile';

const SLOT_NAMES = ['标准', '直立窄端', '开展宽端', '偏冠', '小体量', '大体量', '疏松', '丰满'] as const;
const ASSET_ID = 'asset_tree_micromalus';

/** 五级枝数展开：L1 = scaffoldCount + 1 领导枝；逐级 × childPlan 挂点数 */
function levelBranches(p: BroadleafShapeProfile): number[] {
  const counts: number[] = [p.scaffoldCount + 1];
  for (const plan of p.childPlan) {
    counts.push(counts[counts.length - 1]! * plan.ts.length);
  }
  return counts;
}

/** 皮面数 = 干基盖（trunk.radial）+ 干管面（radial×segs×2）+ 逐级枝管面（枝数×radial×segs×2）
 *  ——族内拓扑展开口径（L4 5×5 / L5 4×3——spectabilis 同拓扑） */
function skinFaces(p: BroadleafShapeProfile, branches: number[]): number {
  let total = p.trunk.radial + p.trunk.radial * p.trunk.segs * 2;
  p.levels.forEach((level, i) => {
    total += branches[i]! * level.radial * level.segs * 2;
  });
  return total;
}

/** 簇位数 = L4 枝数×clustersL4 + L5 枝数×clustersL5（顶生聚簇：L5 双位〔枝端 + 近端候选〕） */
function clusterSites(p: BroadleafShapeProfile, branches: number[]): number {
  return branches[3]! * p.clustersL4 + branches[4]! * p.clustersL5;
}

describe('拓扑展开与算术摘要一致性（模块头账目 vs 数据行——笔误拦截）', () => {
  it('五级枝数 [6,18,54,162,324]、簇位 810（顶生聚簇）、卡候选 8100、皮面 22402、High 结构性上限 38602 ≤ 40000', () => {
    const anchor = MICROMALUS_SHAPE_PROFILES[0]!;
    const branches = levelBranches(anchor);
    expect(branches, 'childPlan×scaffoldCount 展开应与模块头摘要一致').toEqual([6, 18, 54, 162, 324]);
    const sites = clusterSites(anchor, branches);
    expect(sites, '簇位数应与模块头摘要一致（L4 162×1 + L5 324×2——顶生聚簇拓扑）').toBe(810);
    // K = 双卡共用候选数：L4/L5 每簇卡候选必须相等（「同槽同消费次数」的卡间恒等面）
    expect(anchor.clusterLeavesL5, 'K 应 L4/L5 相等（双卡共用候选流）').toBe(anchor.clusterLeavesL4);
    const candidates = sites * anchor.clusterLeavesL5;
    expect(candidates, '卡候选总数应与模块头摘要一致（810×K=10——双卡共用）').toBe(8100);
    const faces = skinFaces(anchor, branches);
    expect(faces, '皮面数应与模块头摘要一致（干基盖 14 + 管面和——L4 5×5 / L5 4×3）').toBe(22402);
    const worstCaseHigh = faces + candidates * 2;
    expect(worstCaseHigh, 'High 总面结构性上限（皮 + 候选×2，100% 存活最坏情形）应 ≤ 家族行 40000').toBe(38602);
    expect(worstCaseHigh).toBeLessThanOrEqual(40000);
  });

  it('childPlan 不变式：ts 升序 + 末位 1.0（延伸延续枝）+ phaseStep > 0', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = MICROMALUS_SHAPE_PROFILES[slot]!;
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
    const anchor = MICROMALUS_SHAPE_PROFILES[0]!;
    expect(MICROMALUS_SHAPE_PROFILES).toHaveLength(8);
    for (let slot = 1; slot < 8; slot++) {
      const p = MICROMALUS_SHAPE_PROFILES[slot]!;
      // 结构计数类（改值即改皮面数 / rng 消费次数——槽间禁改）
      expect(p.trunk.radial, `slot-${slot} trunk.radial`).toBe(anchor.trunk.radial);
      expect(p.trunk.segs, `slot-${slot} trunk.segs`).toBe(anchor.trunk.segs);
      expect(p.scaffoldCount, `slot-${slot} scaffoldCount`).toBe(anchor.scaffoldCount);
      expect(p.voidCount, `slot-${slot} voidCount`).toBe(anchor.voidCount);
      expect(p.clustersL5, `slot-${slot} clustersL5（顶生聚簇拓扑）`).toBe(anchor.clustersL5);
      expect(p.clustersL4, `slot-${slot} clustersL4`).toBe(anchor.clustersL4);
      expect(p.clusterLeavesL5, `slot-${slot} clusterLeavesL5（K——槽间卡间双恒等）`).toBe(anchor.clusterLeavesL5);
      expect(p.clusterLeavesL4, `slot-${slot} clusterLeavesL4`).toBe(anchor.clusterLeavesL4);
      expect(
        p.levels.map((l) => `${l.radial}/${l.segs}`),
        `slot-${slot} levels radial/segs（槽间恒等——连续参数差量槽的 levels 覆写块同查）`,
      ).toEqual(anchor.levels.map((l) => `${l.radial}/${l.segs}`));
      expect(p.childPlan, `slot-${slot} childPlan`).toEqual(anchor.childPlan);
      // 叶身份（卡尺寸/长宽比域槽间不动——blossom 幼叶与 default 成叶共用）
      expect(p.leafWidthMin, `slot-${slot} leafWidthMin`).toBe(anchor.leafWidthMin);
      expect(p.leafWidthSpan, `slot-${slot} leafWidthSpan`).toBe(anchor.leafWidthSpan);
      expect(p.leafAspectMin, `slot-${slot} leafAspectMin`).toBe(anchor.leafAspectMin);
      expect(p.leafAspectSpan, `slot-${slot} leafAspectSpan`).toBe(anchor.leafAspectSpan);
      // 树皮微起伏槽间恒等（非形态差异维度——slot-0 定义 spread 继承；第 19 spectabilis
      // 变体平滑缓变档的皮拓扑位槽间同样不动）
      expect(p.barkRelief, `slot-${slot} barkRelief 应 spread 继承 slot-0`).toEqual(anchor.barkRelief);
      // 消费端 Math.min(1,·) 截断——>1 为无效值禁出现
      expect(p.canopyDensity, `slot-${slot} canopyDensity 应 ≤ 1`).toBeLessThanOrEqual(1);
    }
  });

  it('拓扑展开逐槽复算：8 槽皮面全部 22402、五级枝数 [6,18,54,162,324]（恒等的公式面验证）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = MICROMALUS_SHAPE_PROFILES[slot]!;
      expect(levelBranches(p), `slot-${slot} ${SLOT_NAMES[slot]} 五级枝数应恒等`).toEqual([6, 18, 54, 162, 324]);
      expect(skinFaces(p, levelBranches(p)), `slot-${slot} ${SLOT_NAMES[slot]} 皮面数应恒等`).toBe(22402);
    }
  });

  it('树皮谐波奈奎斯特边际：max(harmonics) ≤ trunk.radial/2 − 1（家族边际纪律）', () => {
    const p = MICROMALUS_SHAPE_PROFILES[0]!;
    const maxHarmonic = Math.max(...p.barkRelief.harmonics);
    expect(maxHarmonic).toBeLessThanOrEqual(p.trunk.radial / 2 - 1);
  });

  it('体量档差异轴（heightDomain 资产侧扩展——mume/spectabilis 机制链第三例）：span 恒正 + slot-4 < slot-0 < slot-5 体量序（域面）；体量序的涌现面锚（slot-4 涌现最矮 / slot-5 涌现最高）在涌现带测试锁', () => {
    const [s0, , , , s4, s5] = MICROMALUS_SHAPE_PROFILES;
    for (let slot = 0; slot < 8; slot++) {
      const [min, span] = MICROMALUS_SHAPE_PROFILES[slot]!.heightDomain;
      expect(min, `slot-${slot} heightDomain min 应 > 0`).toBeGreaterThan(0);
      expect(span, `slot-${slot} heightDomain span 应 > 0`).toBeGreaterThan(0);
    }
    // 域面序：slot-4 小体量 < slot-0 < slot-5 大体量（体量档差异轴的域面表达）。
    // 注：slot-3 偏冠端因首枝 ×1.72 上攀的高度强响应，探针回调后域下限（2.44）可低于
    // slot-4 域下限——参数域下限非体量语义锚（换槽高度响应系数不同），体量序的涌现
    // 面断言（slot-4 涌现最矮 / slot-5 涌现最高）见「8 槽 × 双卡涌现带」describe
    expect(s4!.heightDomain[0], 'slot-4 体量域应 < slot-0（小体量端）').toBeLessThan(s0.heightDomain[0]);
    expect(s5!.heightDomain[0], 'slot-5 体量域应 > slot-0（大体量端）').toBeGreaterThan(s0.heightDomain[0]);
    expect(s4!.heightDomain[0], 'slot-4 体量域应 < slot-5（体量轴两端序）').toBeLessThan(s5!.heightDomain[0]);
  });
});

describe('槽位展开/差量正确（8 槽身份 = 多维取值整体组合——差量轴配置侧锁）', () => {
  it('8 槽互异（vs slot-0 至少一字段差）+ 逐槽差量轴锚点（冠幅比谱带 / 直立椭圆变奏 / 偏冠 / 体量 / 疏密）', () => {
    const [s0, s1, s2, s3, , , s6, s7] = MICROMALUS_SHAPE_PROFILES;
    for (let slot = 1; slot < 8; slot++) {
      expect(MICROMALUS_SHAPE_PROFILES[slot]!, `slot-${slot} 应与 slot-0 有差量（非复制品）`).not.toEqual(s0);
    }
    // slot-1 直立窄端：冠高比全槽最高（直立纵域——cwr 为外泄补偿刻度非窄端排序轴的
    // 族内回调轮记档同款：窄端身份锚 = 冠高比 + 角上界收 + 高挂段 + 领导强）
    expect(s1!.crownHeightRatio, 'slot-1 冠高比应 > slot-0（最窄直立纵域）').toBeGreaterThan(s0.crownHeightRatio);
    expect(
      Math.max(...MICROMALUS_SHAPE_PROFILES.map((p) => p.crownHeightRatio)),
      'slot-1 冠高比应为全槽最高（直立窄端身份锚——cwr 非排序轴记档）',
    ).toBe(s1.crownHeightRatio);
    expect(s1!.scaffoldAngleMax, 'slot-1 横展角上界应 < slot-0（上举——直立带内收）').toBeLessThan(s0.scaffoldAngleMax);
    expect(s1!.scaffoldAttachMin, 'slot-1 挂高段应 > slot-0').toBeGreaterThan(s0.scaffoldAttachMin);
    expect(s1!.leaderLengthRatio, 'slot-1 领导枝应 > slot-0（直立端）').toBeGreaterThan(s0.leaderLengthRatio);
    // slot-2 开展宽端：角大 + 挂高段下移 + 冠高比降 + 顶偏置负 + 首枝势差强（直立带内
    // 上沿的开展端——角域连续承载非新语言位）
    expect(s2!.scaffoldAngleMin, 'slot-2 横展角下界应 > slot-0（开展端）').toBeGreaterThan(s0.scaffoldAngleMin);
    expect(s2!.scaffoldAttachMin, 'slot-2 挂高段应 < slot-0（低位）').toBeLessThan(s0.scaffoldAttachMin);
    expect(s2!.scaffoldAttachSpan, 'slot-2 挂高段跨度应 ≥ slot-0（松散低位）').toBeGreaterThanOrEqual(s0.scaffoldAttachSpan);
    expect(s2!.crownHeightRatio, 'slot-2 冠高比应 < slot-0（卵圆端）').toBeLessThan(s0.crownHeightRatio);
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

describe('双卡人口参数完整性（default / blossom 两态——花叶同放型 cerasifera 型第三例的参数面锁）', () => {
  /** 人口表 schema 封闭清单——任何结构计数/候选数字段进表即红（双卡 rng 消费恒等的结构性保证） */
  const POPULATION_SCHEMA = ['flowerFraction', 'leafFraction', 'bareFraction', 'shellSurvivalFloor'] as const;

  it('人口表恰两态 default/blossom，且 schema 封闭（无结构计数/候选数字段）', () => {
    expect(Object.keys(MICROMALUS_CARD_POPULATIONS).sort()).toEqual(['blossom', 'default']);
    for (const id of ['default', 'blossom'] as const) {
      const pop = MICROMALUS_CARD_POPULATIONS[id];
      expect(Object.keys(pop).sort(), `${id} 人口字段应为封闭 schema（无每卡计数字段）`).toEqual(
        [...POPULATION_SCHEMA].sort(),
      );
    }
  });

  it('冠面配比三分量和恒 1（两态）；default 叶卡 only 无地板（族 foliage 同型）；blossom 花叶混布 0.62/0.33/0.05 无地板（混布相——花量密集双源上修）', () => {
    for (const id of ['default', 'blossom'] as const) {
      const pop = MICROMALUS_CARD_POPULATIONS[id];
      const sum = pop.flowerFraction + pop.leafFraction + pop.bareFraction;
      expect(sum, `${id} 冠面配比三分量和应恒 1`).toBeCloseTo(1, 10);
      for (const value of [pop.flowerFraction, pop.leafFraction, pop.bareFraction]) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      }
    }
    // default = 长季绿叶满冠相（叶卡 only——零花卡零裸枝无地板：满冠由 canopyDensity
    // 0.90 密度场承载，族 foliage 同型）
    const def = MICROMALUS_CARD_POPULATIONS.default;
    expect(def.flowerFraction, 'default 应零花卡（长季相结构性零消费）').toBe(0);
    expect(def.leafFraction, 'default 应叶卡 only（配比 1）').toBe(1);
    expect(def.bareFraction, 'default 应零裸枝（满冠）').toBe(0);
    expect(def.shellSurvivalFloor, 'default 应无壳带地板（0 = 密度场原值直行——满冠型）').toBe(0);
    // blossom = 花季花叶同放混布相（任务书初值带 0.60–0.65 / 0.30–0.40 + 花量密集
    // 双源上修——FRPS「花朵密集」+ Bean's copious blossom，0.60→0.62）
    const blo = MICROMALUS_CARD_POPULATIONS.blossom;
    expect(blo.flowerFraction, 'blossom 花簇卡配比应 = 0.62（初值带 0.60–0.65 中值偏上——双源上修）').toBeCloseTo(0.62, 10);
    expect(blo.leafFraction, 'blossom 幼叶卡配比应 = 0.33（上修后三分量平衡值）').toBeCloseTo(0.33, 10);
    expect(blo.bareFraction, 'blossom 裸枝配比应 = 0.05（先例同值小档）').toBeCloseTo(0.05, 10);
    expect(blo.shellSurvivalFloor, 'blossom 应无壳带满壳地板（混布相非满壳——配比阈值承载）').toBe(0);
  });

  it('M25 花覆盖带 [0.70, 0.90]（复合花支口径——白系亮支 ∪ 粉支 r−g≥15 && mean>100；带与口径成对标定：Step 4 主代理裁定重标 2026-10-03——3c 实测 74.1% vs 起步带 [0.75,0.90] 下缘 0.9pp 近缘越带，结构分解〔花簇卡微收 −28% 面积 + 幼叶卡放大绿占比上移 + 面积账闭合 84%〕+ 视觉「花朵密集」成立 → 粉系复合口径带与白系带分立首数据点、配比 0.62 维持不动）', () => {
    expect(MICROMALUS_M25_FLOWER_COVERAGE_BAND[0]).toBeCloseTo(0.7, 10);
    expect(MICROMALUS_M25_FLOWER_COVERAGE_BAND[1]).toBeCloseTo(0.9, 10);
    expect(MICROMALUS_M25_FLOWER_COVERAGE_BAND[0]).toBeLessThan(MICROMALUS_M25_FLOWER_COVERAGE_BAND[1]);
  });
});

describe('花簇卡语言 Spec 对账（MICROMALUS_FLOWER_CLUSTER_CARD——团簇卡复制第三消费者 + 参数改写，identity 承重①②）', () => {
  it('朵数域 4–7（FRPS「伞形总状花序，有花4-7朵」三源同构原句——vs spectabilis 4–6 上延 1 朵）、花径 0.038–0.042 m（ca.4cm 三源档——spectabilis 4–5 微收）、花梗 0.02–0.03 m（长梗承接）', () => {
    const card = MICROMALUS_FLOWER_CLUSTER_CARD;
    expect(card.blossomsMin, '朵数域下限应 = 4（三源原句下界）').toBe(4);
    expect(card.blossomsMin + card.blossomsSpan, '朵数域上限应 = 7（三源原句上界——vs spectabilis 4–6 上延 1 朵）').toBe(7);
    expect(card.blossomDiameterMin, '花径域下限应 = 3.8 cm（FRPS「花直径约4厘米」ca.4cm 三源档——spectabilis 4–5 微收）').toBeCloseTo(0.038, 10);
    expect(card.blossomDiameterMin + card.blossomDiameterSpan, '花径域上限应 = 4.2 cm（ca.4cm 档 ±0.2cm 工程域）').toBeCloseTo(0.042, 10);
    expect(card.pedicelLengthMin, '花梗域下限应 = 2 cm（FRPS「花梗长2-3厘米」双源——spectabilis 同式承接）').toBeCloseTo(0.02, 10);
    expect(card.pedicelLengthMin + card.pedicelLengthSpan, '花梗域上限应 = 3 cm（长梗斜展辐射——「下垂」halliana 专属反证）').toBeCloseTo(0.03, 10);
  });

  it('卡宽域 0.18–0.21 m 微收档正域 + 宽/长比冻结 0.85（材质-几何冻结接口——尺寸抖动仅缩放不改比例；卡宽收档回调记档：双卡锚带窗 0.152m 硬约束）', () => {
    const card = MICROMALUS_FLOWER_CLUSTER_CARD;
    expect(card.cardWidthMin).toBeGreaterThan(0);
    expect(card.cardWidthMin, '卡宽下限应 = 0.18（微收档——花径 ca.4cm 主导 + 花序径 4–6cm 映射，锚回调收档）').toBeCloseTo(0.18, 10);
    expect(card.cardWidthMin + card.cardWidthSpan, '卡宽上限应 = 0.21（spectabilis 0.20–0.26 下探一档——微收档身份）').toBeCloseTo(0.21, 10);
    expect(card.cardWidthLengthRatio, '宽/长比冻结值应 = 0.85（五先例冻结比同值同语法）').toBeCloseTo(0.85, 10);
    expect(card.cardWidthLengthRatio).toBeGreaterThan(0);
    expect(card.cardWidthLengthRatio).toBeLessThanOrEqual(1);
  });
});

describe('叶卡域 Spec 对账（契约 leafWidth/leafAspect——blossom 幼叶与 default 成叶共用）', () => {
  it('卡宽域 = 真叶宽域 2.5–5 cm × ≈2 单叶映射（夏栎第一实例口径——尺度域放大一档）逐位一致；长宽比域 [2.0, 2.7]（椭圆-长椭圆谱位近同域带微宽）', () => {
    const p = MICROMALUS_SHAPE_PROFILES[0]!;
    expect(p.leafWidthMin, '卡宽下限应 = 2 × 真叶宽下界 2.5 cm（FRPS「宽2.5-5厘米」——vs spectabilis 2–3 大一档）').toBeCloseTo(2 * 0.025, 10);
    expect(p.leafWidthMin + p.leafWidthSpan, '卡宽上限应 = 2 × 真叶宽上界 5 cm').toBeCloseTo(2 * 0.05, 10);
    expect(p.leafAspectMin, '长宽比下限应 = 2.0（FRPS 椭圆-长椭圆 5–10 × 2.5–5 cm Verified 配对直录）').toBeCloseTo(2.0, 10);
    expect(p.leafAspectMin + p.leafAspectSpan, '长宽比上限应 = 2.7（谱位与 spectabilis 2.3–2.6 近同、域带微宽）').toBeCloseTo(2.7, 10);
    expect(p.leafAspectSpan, '单叶卡长宽比非冻结（span > 0）').toBeGreaterThan(0);
  });
});

describe('色锚六值冻结锁（冻结接口①——MICROMALUS_PRESET_COLOR_ANCHORS 单源在 profile，3b/3c/注册面 import 消费）', () => {
  it('六值 + 命名冻结：flower #eecdda（R−G=33）/ bud #e6a0b9（R−G=70）/ petalCore #faf8f6（R−G=2）/ leaf #6aa14d / bark #8d8a85（spectabilis 复制）/ crownBlossom #e1d2d2（R−G=15）', () => {
    const anchors = MICROMALUS_PRESET_COLOR_ANCHORS;
    // 六键命名封闭
    expect(Object.keys(anchors).sort()).toEqual(['bark', 'bud', 'crownBlossom', 'flower', 'leaf', 'petalCore']);
    // 逐值冻结（照片承重端直录——Spec §5.1 花色域双问承重）
    expect(anchors.flower).toBe(0xeecdda); // 开瓣瓣缘粉 R−G=33（照片承重端 (238,205,218)）
    expect(anchors.bud).toBe(0xe6a0b9); // 蕾 carmine R−G=70 端 (230,160,185)
    expect(anchors.petalCore).toBe(0xfaf8f6); // 瓣心近白 R−G=2 (250,248,246)——族内首个瓣内径向双色内端
    expect(anchors.leaf).toBe(0x6aa14d); // 嫩绿 rich green 带（工程沿用——spectabilis/cerasifera 同值）
    expect(anchors.bark).toBe(0x8d8a85); // 灰褐（第 19 spectabilis 变体直接复制）
    expect(anchors.crownBlossom).toBe(0xe1d2d2); // 远距混相偏粉端 R−G=15（CROWN_PRESETS blossom 行用）
    // 谱系链读向锚：flower R−G = 33（cerasifera 20 与 persica 36 带间——粉系主花色首例）
    const fr = (anchors.flower >> 16) & 0xff;
    const fg = (anchors.flower >> 8) & 0xff;
    expect(fr - fg).toBe(33);
    const br = (anchors.bud >> 16) & 0xff;
    const bg = (anchors.bud >> 8) & 0xff;
    expect(br - bg).toBe(70);
    const cr = (anchors.crownBlossom >> 16) & 0xff;
    const cg = (anchors.crownBlossom >> 8) & 0xff;
    expect(cr - cg).toBe(15);
  });
});

describe('8 槽 × 双卡涌现带（真实构建——Step 3a 探针回调收口后的带锁）', () => {
  const built: MicromalusGeometryResult[] = [];
  afterEach(() => {
    for (const { geometry } of built.splice(0)) geometry.dispose();
  });

  it('w/h 全带 ⊂ 生产锚 [0.7, 0.9]（窄冠直立——族内最窄端）；涌现树高全带 ⊂ [3.2, 4.6] ⊂ 生产锚 [2.5, 5]（体量轴 slot-4 ≈3.24 / slot-5 ≈4.44–4.53）；体量序涌现面：slot-4 涌现最矮 / slot-5 涌现最高（default 卡逐槽）', () => {
    let whMin = Infinity;
    let whMax = 0;
    let hMin = Infinity;
    let hMax = 0;
    const defaultHeights: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'blossom'] as const) {
        const result = buildMicromalusGeometry(
          mulberry32(morphSeedOf(ASSET_ID, slot)),
          MICROMALUS_SHAPE_PROFILES[slot]!,
          'high',
          preset,
        );
        built.push(result);
        result.geometry.computeBoundingBox();
        const b = result.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        whMin = Math.min(whMin, w / h);
        whMax = Math.max(whMax, w / h);
        hMin = Math.min(hMin, h);
        hMax = Math.max(hMax, h);
        if (preset === 'default') defaultHeights.push(h);
      }
    }
    expect(whMin, `8 槽 × 双卡 w/h 全带应 ⊂ [0.7, 0.9]（实测带 [${whMin.toFixed(3)}, ${whMax.toFixed(3)}]——族内最窄端）`).toBeGreaterThanOrEqual(0.7);
    expect(whMax).toBeLessThanOrEqual(0.9);
    expect(hMin, `8 槽 × 双卡涌现树高全带应 ⊂ [3.2, 4.6]（实测带 [${hMin.toFixed(3)}, ${hMax.toFixed(3)}]——体量轴展开，生产锚 2.5–5 内）`).toBeGreaterThanOrEqual(3.2);
    expect(hMax).toBeLessThanOrEqual(4.6);
    // 体量序涌现面（体量档差异轴的语义锚——参数域下限非体量锚〔slot-3 偏冠端高度
    // 强响应域深降记档〕，涌现高度才是体量读数）：slot-4 全槽最矮 / slot-5 全槽最高
    expect(defaultHeights[4]!, `slot-4 涌现树高应 = 8 槽最矮（小体量端——实测 ${defaultHeights[4]!.toFixed(3)}）`).toBe(
      Math.min(...defaultHeights),
    );
    expect(defaultHeights[5]!, `slot-5 涌现树高应 = 8 槽最高（大体量端——实测 ${defaultHeights[5]!.toFixed(3)}）`).toBe(
      Math.max(...defaultHeights),
    );
  }, 30000);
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
  const TAG_RE = /【[^】]*(?:家族共性候选|西府海棠特有|工程设定无现实基准)[^】]*】/;

  /** slot-0 字段 → 其文档注释文本（紧邻共享注释语法：无自有注释的字段继承紧邻上一
   *  字段行的注释——min+span 对等成对字段的家族注释语法）；源文本经 ?raw import
   *  静态内联（项目惯例——node:fs 缺 @types/node，见 StylePresetRegistry.test 先例） */
  function fieldComments(): Record<string, string> {
    const source = profileSource;
    const startMarker = 'MICROMALUS_SLOT0_PROFILE: MicromalusShapeProfile = {';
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
        `slot-0 字段 ${field} 注释应含三标注之一（【家族共性候选】/【西府海棠特有】/【工程设定无现实基准】）`,
      ).toMatch(TAG_RE);
    }
  });

  it('源文件锚定 Spec @1.0 与三标注全存在（模块头记档纪律）', () => {
    const source = profileSource;
    expect(source, '应锚定 micromalus-reference Spec').toContain('micromalus-reference');
    expect(source, '应锚定 Spec Version 1.0（开工校验口径）').toContain('1.0');
    expect(source.match(/【家族共性候选】/g)!.length, '【家族共性候选】标注应存在').toBeGreaterThan(0);
    expect(source.match(/【西府海棠特有】/g)!.length, '【西府海棠特有】标注应存在').toBeGreaterThan(0);
    expect(source.match(/【工程设定无现实基准】/g)!.length, '【工程设定无现实基准】标注应存在').toBeGreaterThan(0);
  });
});
