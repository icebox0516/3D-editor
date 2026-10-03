/**
 * tests/runtime/procedural/tree/lagerstroemiaShapeSlots.test.ts —— 紫薇 8 槽形态
 * 向量表参数面自检测试（T013.7 Step 2——分件组织对称 micromalusShapeSlots 先例
 * 〔heightDomain 机制复制第四例的最近先例〕；**本文件 = 参数面自检 + 涌现带锁**：
 * 模块头算术摘要 vs 数据行一致性 + 拓扑展开〔皮面数等〕+ 双卡人口参数完整性 +
 * 槽位差量轴〔含体量档 heightDomain 轴〕+ 契约位三标注纪律 + **圆锥序卡语言
 * Spec 对账** + **色锚八值冻结锁〔冻结接口①〕** + **8 槽 × 双卡涌现带〔w/h ⊂
 * 工程档 [0.85, 1.05] + 涌现树高 3.667–4.961 ⊂ 生产锚 3.6–5.0〕**——tree
 * workflow §Step 2 纪律，拦截笔误类缺陷〔012.1 childPlan 笔误实证〕；本资产
 * Step 3a 探针回调收口后的带锁）。
 * 几何构建类深断言〔确定性双建 / 资产路由 / rng 快照 / 通透 / 卡域 / 顶生聚簇账〕归
 * Step 3a 的 Structure / Lod 分件。
 *
 * 覆盖（零 mock——纯配置断言 + 涌现带真实构建，LAGERSTROEMIA_SHAPE_PROFILES 八槽 +
 * 双卡人口表 = config 雏形的参数面锁）：
 * - 拓扑展开一致性：childPlan×scaffoldCount 展开五级枝数 [6,18,54,162,324]、簇位
 *   810（**顶生聚簇拓扑——L5 双位〔枝端 + 外段近端候选〕+ L4 一位**）、卡候选 8100
 *   （双卡共用 K=10）、皮面 22402（L4 5×5 / L5 4×3——管面 radial×segs×2 + 干基盖
 *   radial 公式复算——micromalus 同拓扑）——与模块头算术摘要逐项一致；High 总面
 *   结构性上限 38602 ≤ 家族行 40000（100% 存活最坏情形——blossom 卡混布档的预算
 *   结构性保证）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：trunk/levels radial/segs、childPlan、
 *   簇位数、每簇卡候选 K、voidCount、scaffoldCount 与叶卡尺寸/长宽比域（叶身份——
 *   blossom 成叶与 default 成叶共用〔夏花无幼叶相零键控〕）逐位同 slot-0；
 *   barkRelief 槽间恒等；canopyDensity ≤ 1；childPlan 不变式（ts 升序 + 末位 1.0
 *   延伸枝 + phaseStep > 0）；树皮谐波奈奎斯特边际（max(harmonics) ≤ trunk.radial/2
 *   − 1）；heightDomain（**体量档差异轴**——资产侧扩展字段：span 恒正 + slot-4 <
 *   slot-0 < slot-5 体量序）；
 * - 槽位展开/差量正确：8 槽身份互异 + 逐槽差量轴锚点（卵圆窄端〔冠高比全槽最高 +
 *   挂高段上移 + 领导偏强〕/ 圆头宽端〔角大 + 挂高段下移 + 冠心降〕/ 偏冠势差 /
 *   体量档轴 / 疏密端密度序——**窄端 cwr 1.0 / 宽端 cwr 0.68 = 回调轮补偿刻度**
 *   〔窄角端宽度涌现不敏感 + 宽端高度响应〕非排序轴，族内回调轮记档同款）；
 * - 双卡人口参数完整性（**花叶同放型 cerasifera 型第四例**）：人口表恰两态
 *   （default/blossom）；**schema 封闭**（无任何结构计数/候选数字段——双卡 rng
 *   消费恒等的结构性保证）；冠面配比三分量和恒 1；default = 零花卡 + 叶卡 only +
 *   零裸枝 + 无地板（族 foliage 同型）；blossom = 花序卡 0.55 + 成叶卡 0.40 + 裸枝
 *   0.05 + 无地板（**混布相——花外缘层语义起步：密花多源定性 + 成叶冠内透现设计**）；
 *   M25 紫红系双轴口径带 [0.60, 0.80]（起步带——带与口径成对标定记档）；
 * - **圆锥序卡语言 Spec 对账（LAGERSTROEMIA_PANICLE_CARD——花型谱系第四式）**：
 *   序长域 0.10–0.19 m（FRPS/FOC/Bean's 三源 7–20cm 直录 + 双卡锚带窗硬约束上限
 *   收档）、宽/长比域 0.55–0.70（FOC subpyramidal + Bean's 序宽工程带——锥形轮廓
 *   逐卡变幅）、朵数域 25–40（照片双问）、花径域 0.03–0.04 m（四源 3–4cm 档）；
 * - 叶卡域 Spec 对账：卡宽域 = 真叶宽域 1.5–4 cm × ≈2 单叶映射逐位一致（**族内
 *   小叶档**——真叶 2.5–7 × 1.5–4 偏小端谱位）；长宽比域 [1.6, 2.0]（椭圆-阔矩圆-
 *   倒卵 ≈1.6–2.0:1 Verified 配对直录——ligustrum 对位谱位）；
 * - **色锚八值冻结锁（冻结接口①——3b/3c/注册面 import 单源）**：petalEdge #e1deeb
 *   （R−G=3, B−R=+10 开瓣缘浅端）/ petalCore #c8bedc（R−G=10, B−R=+20 开瓣心深端
 *   ——心深缘浅方向翻转记档）/ bud #b5a3cf（R−G=18, B−R=+26 蕾深 mauve）/ leaf
 *   #55924d（工程档中绿——避开既有 24 树种冠色值）/ bark #908d86（冷灰域基）+
 *   exfoliateLight #b5b2aa / exfoliateDark #7a7268（剥落双色域）+ crownBlossom
 *   #cbbfd4（B−R=+9 远距混相端）——八值 + 命名冻结，不得单侧改值（**谱系链第八点
 *   紫端首例——族内首个蓝通道主导花色 B−R ≥ +6 特征轴**）；
 * - **8 槽 × 双卡涌现带（真实构建）**：w/h 全带 ⊂ 工程档 [0.85, 1.05]（卵圆-圆头
 *   ——实测 0.854–1.044；slot-1 窄端首版 0.726 / slot-2 宽端首版 1.377 两缘越带 →
 *   cwr/角域两轮回调对带）；涌现树高全带 ⊂ [3.6, 5.0]（生产锚——体量轴 slot-4 ≈
 *   3.67 / slot-5 ≈ 4.89–4.96）；体量序涌现面：slot-4 涌现最矮 / slot-5 涌现最高；
 * - 契约位三标注与 Spec 依据存在性：slot-0 全契约字段（51 契约字段 + heightDomain
 *   资产侧扩展）的文档注释含三标注之一（【家族共性候选】/【紫薇特有】/【工程设定
 *   无现实基准】——紧邻共享注释语法〔min+span 对〕可继承），源文件锚定
 *   Spec @1.0。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import profileSource from '../../../../src/runtime/procedural/tree/lagerstroemia/lagerstroemiaShapeProfile.ts?raw';
import { buildLagerstroemiaGeometry } from '../../../../src/runtime/procedural/tree/lagerstroemia/lagerstroemiaGeometry';
import type { LagerstroemiaGeometryResult } from '../../../../src/runtime/procedural/tree/lagerstroemia/lagerstroemiaGeometry';
import {
  LAGERSTROEMIA_CARD_POPULATIONS,
  LAGERSTROEMIA_M25_FLOWER_COVERAGE_BAND,
  LAGERSTROEMIA_PANICLE_CARD,
  LAGERSTROEMIA_PRESET_COLOR_ANCHORS,
  LAGERSTROEMIA_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/lagerstroemia/lagerstroemiaShapeProfile';
import type { BroadleafShapeProfile } from '../../../../src/runtime/procedural/tree/broadleaf/broadleafShapeProfile';

const SLOT_NAMES = ['标准', '卵圆窄端', '圆头宽端', '偏冠', '小体量', '大体量', '疏松', '丰满'] as const;
const ASSET_ID = 'asset_tree_lagerstroemia';

/** 五级枝数展开：L1 = scaffoldCount + 1 领导枝；逐级 × childPlan 挂点数 */
function levelBranches(p: BroadleafShapeProfile): number[] {
  const counts: number[] = [p.scaffoldCount + 1];
  for (const plan of p.childPlan) {
    counts.push(counts[counts.length - 1]! * plan.ts.length);
  }
  return counts;
}

/** 皮面数 = 干基盖（trunk.radial）+ 干管面（radial×segs×2）+ 逐级枝管面（枝数×radial×segs×2）
 *  ——族内拓扑展开口径（L4 5×5 / L5 4×3——micromalus 同拓扑） */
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
    const anchor = LAGERSTROEMIA_SHAPE_PROFILES[0]!;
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
      const p = LAGERSTROEMIA_SHAPE_PROFILES[slot]!;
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
    const anchor = LAGERSTROEMIA_SHAPE_PROFILES[0]!;
    expect(LAGERSTROEMIA_SHAPE_PROFILES).toHaveLength(8);
    for (let slot = 1; slot < 8; slot++) {
      const p = LAGERSTROEMIA_SHAPE_PROFILES[slot]!;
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
        `slot-${slot} levels radial/segs（槽间恒等——连续形态参数差量槽的 levels 覆写块同查）`,
      ).toEqual(anchor.levels.map((l) => `${l.radial}/${l.segs}`));
      expect(p.childPlan, `slot-${slot} childPlan`).toEqual(anchor.childPlan);
      // 叶身份（卡尺寸/长宽比域槽间不动——blossom 成叶与 default 成叶共用〔零键控〕）
      expect(p.leafWidthMin, `slot-${slot} leafWidthMin`).toBe(anchor.leafWidthMin);
      expect(p.leafWidthSpan, `slot-${slot} leafWidthSpan`).toBe(anchor.leafWidthSpan);
      expect(p.leafAspectMin, `slot-${slot} leafAspectMin`).toBe(anchor.leafAspectMin);
      expect(p.leafAspectSpan, `slot-${slot} leafAspectSpan`).toBe(anchor.leafAspectSpan);
      // 树皮微起伏槽间恒等（非形态差异维度——slot-0 定义 spread 继承；第 4 语言同系
      // 变体平滑基 + 剥落斑块补层的皮拓扑位槽间同样不动）
      expect(p.barkRelief, `slot-${slot} barkRelief 应 spread 继承 slot-0`).toEqual(anchor.barkRelief);
      // 消费端 Math.min(1,·) 截断——>1 为无效值禁出现
      expect(p.canopyDensity, `slot-${slot} canopyDensity 应 ≤ 1`).toBeLessThanOrEqual(1);
    }
  });

  it('拓扑展开逐槽复算：8 槽皮面全部 22402、五级枝数 [6,18,54,162,324]（恒等的公式面验证）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = LAGERSTROEMIA_SHAPE_PROFILES[slot]!;
      expect(levelBranches(p), `slot-${slot} ${SLOT_NAMES[slot]} 五级枝数应恒等`).toEqual([6, 18, 54, 162, 324]);
      expect(skinFaces(p, levelBranches(p)), `slot-${slot} ${SLOT_NAMES[slot]} 皮面数应恒等`).toBe(22402);
    }
  });

  it('树皮谐波奈奎斯特边际：max(harmonics) ≤ trunk.radial/2 − 1（家族边际纪律——剥落斑块补层 k4 归几何常量不入契约字段）', () => {
    const p = LAGERSTROEMIA_SHAPE_PROFILES[0]!;
    const maxHarmonic = Math.max(...p.barkRelief.harmonics);
    expect(maxHarmonic).toBeLessThanOrEqual(p.trunk.radial / 2 - 1);
  });

  it('体量档差异轴（heightDomain 资产侧扩展——mume/spectabilis/micromalus 机制链第四例）：span 恒正 + slot-4 < slot-0 < slot-5 体量序（域面）；体量序的涌现面锚（slot-4 涌现最矮 / slot-5 涌现最高）在涌现带测试锁', () => {
    const [s0, , , , s4, s5] = LAGERSTROEMIA_SHAPE_PROFILES;
    for (let slot = 0; slot < 8; slot++) {
      const [min, span] = LAGERSTROEMIA_SHAPE_PROFILES[slot]!.heightDomain;
      expect(min, `slot-${slot} heightDomain min 应 > 0`).toBeGreaterThan(0);
      expect(span, `slot-${slot} heightDomain span 应 > 0`).toBeGreaterThan(0);
    }
    // 域面序：slot-4 小体量 < slot-0 < slot-5 大体量（体量档差异轴的域面表达）。
    // 注：slot-3 偏冠端因首枝 ×1.72 上攀的高度强响应，探针回调后域下限（2.8）低于
    // slot-4 域下限（3.04）——参数域下限非体量语义锚（换槽高度响应系数不同），体量序
    // 的涌现面断言（slot-4 涌现最矮 / slot-5 涌现最高）见「8 槽 × 双卡涌现带」describe
    expect(s4!.heightDomain[0], 'slot-4 体量域应 < slot-0（小体量端）').toBeLessThan(s0.heightDomain[0]);
    expect(s5!.heightDomain[0], 'slot-5 体量域应 > slot-0（大体量端）').toBeGreaterThan(s0.heightDomain[0]);
    expect(s4!.heightDomain[0], 'slot-4 体量域应 < slot-5（体量轴两端序）').toBeLessThan(s5.heightDomain[0]);
  });
});

describe('槽位展开/差量正确（8 槽身份 = 多维取值整体组合——差量轴配置侧锁）', () => {
  it('8 槽互异（vs slot-0 至少一字段差）+ 逐槽差量轴锚点（卵圆窄端 / 圆头宽端 / 偏冠 / 体量 / 疏密）——窄端 cwr 1.0 / 宽端 cwr 0.68 为回调轮补偿刻度非排序轴（族内回调轮记档同款）', () => {
    const [s0, s1, s2, s3, , , s6, s7] = LAGERSTROEMIA_SHAPE_PROFILES;
    for (let slot = 1; slot < 8; slot++) {
      expect(LAGERSTROEMIA_SHAPE_PROFILES[slot]!, `slot-${slot} 应与 slot-0 有差量（非复制品）`).not.toEqual(s0);
    }
    // slot-1 卵圆窄端：冠高比全槽最高（窄端纵域）+ 冠心升 + 挂高段上移收窄 + 领导偏强
    // + 顶密偏置（窄端身份锚 = 纵域/挂高段/领导链——cwr 1.0 = 窄角端宽度涌现不敏感的
    // 外泄补偿刻度〔首版 0.73 涌现 0.726 大幅低于带 → 两轮回调〕，非窄端排序轴）
    expect(s1!.crownHeightRatio, 'slot-1 冠高比应 > slot-0（窄端纵域）').toBeGreaterThan(s0.crownHeightRatio);
    expect(
      Math.max(...LAGERSTROEMIA_SHAPE_PROFILES.map((p) => p.crownHeightRatio)),
      'slot-1 冠高比应为全槽最高（卵圆窄端身份锚——cwr 非排序轴记档）',
    ).toBe(s1.crownHeightRatio);
    expect(s1!.crownCenterRatio, 'slot-1 冠心应 > slot-0（窄端高冠心）').toBeGreaterThan(s0.crownCenterRatio);
    expect(s1!.scaffoldAttachMin, 'slot-1 挂高段应 > slot-0（上移）').toBeGreaterThan(s0.scaffoldAttachMin);
    expect(s1!.scaffoldAttachSpan, 'slot-1 挂高段跨度应 < slot-0（收窄）').toBeLessThan(s0.scaffoldAttachSpan);
    expect(s1!.leaderLengthRatio, 'slot-1 领导枝应 > slot-0（窄端）').toBeGreaterThan(s0.leaderLengthRatio);
    expect(s1!.crownTopBias, 'slot-1 顶偏置应 > slot-0（顶密）').toBeGreaterThan(s0.crownTopBias);
    // slot-2 圆头宽端：角大开展 + 挂高段下移放宽 + 冠高比降 + 冠心降 + 顶偏置负（圆化
    // 平展）+ 首枝长度势差强（开展读向由角域上沿 + 挂高段下移承载，cwr 0.68 收窄 =
    // 宽端高度响应补偿刻度〔首版 0.90 涌现 1.377 大幅越带 → 回调〕）
    expect(s2!.scaffoldAngleMin, 'slot-2 横展角下界应 > slot-0（开展端）').toBeGreaterThan(s0.scaffoldAngleMin);
    expect(s2!.scaffoldAttachMin, 'slot-2 挂高段应 < slot-0（低位）').toBeLessThan(s0.scaffoldAttachMin);
    expect(s2!.scaffoldAttachSpan, 'slot-2 挂高段跨度应 ≥ slot-0（松散低位）').toBeGreaterThanOrEqual(s0.scaffoldAttachSpan);
    expect(s2!.crownHeightRatio, 'slot-2 冠高比应 < slot-0（圆头端）').toBeLessThan(s0.crownHeightRatio);
    expect(s2!.crownCenterRatio, 'slot-2 冠心应 < slot-0（冠最宽带下压）').toBeLessThan(s0.crownCenterRatio);
    expect(s2!.crownTopBias, 'slot-2 顶偏置应 < slot-0（平展圆化）').toBeLessThan(s0.crownTopBias);
    expect(s2!.scaffoldRankLength[0]!, 'slot-2 首枝长度势差应 > slot-0').toBeGreaterThan(s0.scaffoldRankLength[0]!);
    // slot-3 偏冠：不对称升 + 首枝压倒性势差（族内同构量级带 ≥ ×1.5）
    expect(s3!.asymmetry, 'slot-3 不对称应 > slot-0').toBeGreaterThan(s0.asymmetry);
    expect(s3!.scaffoldRankLength[0]!, 'slot-3 首枝长度势差应 ≥ ×1.5（偏冠压倒性）').toBeGreaterThanOrEqual(1.5);
    expect(s3!.scaffoldRankLength[0]!, 'slot-3 首枝长度势差应 > slot-0').toBeGreaterThan(s0.scaffoldRankLength[0]!);
    // 疏密端：slot-6 疏 / slot-7 密（密度先验带两端——default 满冠身份跨槽稳定，疏密
    // 落冠缘参差/内衬/blossom 混布通透感）
    expect(s6!.canopyDensity, 'slot-6 密度应 < slot-0（疏端）').toBeLessThan(s0.canopyDensity);
    expect(s6!.coreDensityFloor, 'slot-6 芯层地板应 < slot-0').toBeLessThan(s0.coreDensityFloor);
    expect(s6!.crownShellStart, 'slot-6 壳带起点应 > slot-0（更薄壳带）').toBeGreaterThan(s0.crownShellStart);
    expect(s6!.clusterMinSeparation, 'slot-6 簇间距应 > slot-0（疏簇）').toBeGreaterThan(s0.clusterMinSeparation);
    expect(s6!.clusterShellBias, 'slot-6 簇壳偏置应 < slot-0（散布更宽）').toBeLessThan(s0.clusterShellBias);
    expect(s6!.leaderLengthRatio, 'slot-6 领导枝应 < slot-0（多枝共构开张端）').toBeLessThan(s0.leaderLengthRatio);
    expect(s7!.canopyDensity, 'slot-7 密度应 > slot-0（密端）').toBeGreaterThan(s0.canopyDensity);
    expect(s7!.coreDensityFloor, 'slot-7 芯层地板应 > slot-0（团冠）').toBeGreaterThan(s0.coreDensityFloor);
    expect(s7!.crownShellStart, 'slot-7 壳带起点应 < slot-0（更厚满密壳带）').toBeLessThan(s0.crownShellStart);
    expect(s7!.clusterMinSeparation, 'slot-7 簇间距应 < slot-0（密簇）').toBeLessThan(s0.clusterMinSeparation);
    expect(s7!.clusterShellBias, 'slot-7 簇壳偏置应 > slot-0（簇更实）').toBeGreaterThan(s0.clusterShellBias);
    expect(s7!.crownHeightRatio, 'slot-7 冠高比应 > slot-0（团冠体量）').toBeGreaterThan(s0.crownHeightRatio);
  });
});

describe('双卡人口参数完整性（default / blossom 两态——花叶同放型 cerasifera 型第四例的参数面锁）', () => {
  /** 人口表 schema 封闭清单——任何结构计数/候选数字段进表即红（双卡 rng 消费恒等的结构性保证） */
  const POPULATION_SCHEMA = ['flowerFraction', 'leafFraction', 'bareFraction', 'shellSurvivalFloor'] as const;

  it('人口表恰两态 default/blossom，且 schema 封闭（无结构计数/候选数字段）', () => {
    expect(Object.keys(LAGERSTROEMIA_CARD_POPULATIONS).sort()).toEqual(['blossom', 'default']);
    for (const id of ['default', 'blossom'] as const) {
      const pop = LAGERSTROEMIA_CARD_POPULATIONS[id];
      expect(Object.keys(pop).sort(), `${id} 人口字段应为封闭 schema（无每卡计数字段）`).toEqual(
        [...POPULATION_SCHEMA].sort(),
      );
    }
  });

  it('冠面配比三分量和恒 1（两态）；default 叶卡 only 无地板（族 foliage 同型）；blossom 花叶混布 0.55/0.40/0.05 无地板（混布相——花外缘层语义起步 + 成叶冠内透现设计）', () => {
    for (const id of ['default', 'blossom'] as const) {
      const pop = LAGERSTROEMIA_CARD_POPULATIONS[id];
      const sum = pop.flowerFraction + pop.leafFraction + pop.bareFraction;
      expect(sum, `${id} 冠面配比三分量和应恒 1`).toBeCloseTo(1, 10);
      for (const value of [pop.flowerFraction, pop.leafFraction, pop.bareFraction]) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      }
    }
    // default = 长季绿叶满冠相（叶卡 only——零花卡零裸枝无地板：满冠由 canopyDensity
    // 0.90 密度场承载，族 foliage 同型）
    const def = LAGERSTROEMIA_CARD_POPULATIONS.default;
    expect(def.flowerFraction, 'default 应零花卡（长季相结构性零消费）').toBe(0);
    expect(def.leafFraction, 'default 应叶卡 only（配比 1）').toBe(1);
    expect(def.bareFraction, 'default 应零裸枝（满冠）').toBe(0);
    expect(def.shellSurvivalFloor, 'default 应无壳带地板（0 = 密度场原值直行——满冠型）').toBe(0);
    // blossom = 夏季花叶同放混布相（任务书初值 0.55/0.40/0.05——密花多源定性〔FOC
    // densely flowered + NC State numerous and showy + FRPS 花期长〕+ 外缘层语义低于
    // micromalus 全冠 0.62〔成叶冠内透现设计〕）
    const blo = LAGERSTROEMIA_CARD_POPULATIONS.blossom;
    expect(blo.flowerFraction, 'blossom 花序卡配比应 = 0.55（密花多源 + 花外缘层起步）').toBeCloseTo(0.55, 10);
    expect(blo.leafFraction, 'blossom 成叶卡配比应 = 0.40（三分量平衡 + 成叶冠内透现）').toBeCloseTo(0.4, 10);
    expect(blo.bareFraction, 'blossom 裸枝配比应 = 0.05（先例同值小档）').toBeCloseTo(0.05, 10);
    expect(blo.shellSurvivalFloor, 'blossom 应无壳带满壳地板（混布相非满壳——配比阈值承载）').toBe(0);
  });

  it('M25 紫红系双轴口径带 [0.60, 0.80] 起步（带与口径成对标定记档——人口 0.55 外缘层 + 成叶透现的结构性预期：低于 micromalus 粉系 [0.70,0.90] 一档；口径 = 紫红系双轴 |R−G|≤18 × B−R≥+6 × mean>100 ∪ 深蕾支兜底——判据工具扩展归 3c；Step 4 重标路径同 013.6）', () => {
    expect(LAGERSTROEMIA_M25_FLOWER_COVERAGE_BAND[0]).toBeCloseTo(0.6, 10);
    expect(LAGERSTROEMIA_M25_FLOWER_COVERAGE_BAND[1]).toBeCloseTo(0.8, 10);
    expect(LAGERSTROEMIA_M25_FLOWER_COVERAGE_BAND[0]).toBeLessThan(LAGERSTROEMIA_M25_FLOWER_COVERAGE_BAND[1]);
  });
});

describe('圆锥序卡语言 Spec 对账（LAGERSTROEMIA_PANICLE_CARD——花型谱系第四式，identity 承重②）', () => {
  it('序长域 0.10–0.19 m（FRPS「常组成7-20厘米的顶生圆锥花序」＝ FOC "Panicles subpyramidal, 7-20 cm"＝ Bean\'s "6 to 8 in." 三源直录 + 双卡锚带窗 0.15m 硬约束上限收档）+ 宽/长比域 0.55–0.70（FOC subpyramidal Verified + Bean\'s 序宽单源工程带——锥形轮廓宽基窄顶）', () => {
    const card = LAGERSTROEMIA_PANICLE_CARD;
    expect(card.panicleLengthMin, '序长域下限应 = 0.10（盛夏满序主视觉口径——幼短序不进卡域）').toBeCloseTo(0.1, 10);
    expect(card.panicleLengthMin + card.panicleLengthSpan, '序长域上限应 = 0.19（真序域上段 0.20 × 锚带窗收档 −0.01）').toBeCloseTo(0.19, 10);
    expect(card.cardWidthLengthRatioMin, '宽/长比下限应 = 0.55（subpyramidal + 序宽工程带下端）').toBeCloseTo(0.55, 10);
    expect(card.cardWidthLengthRatioMin + card.cardWidthLengthRatioSpan, '宽/长比上限应 = 0.70（锥形轮廓工程带上端）').toBeCloseTo(0.7, 10);
    expect(card.cardWidthLengthRatioSpan, '宽/长比非冻结（span > 0——序卡逐卡变幅，vs micromalus 冻结比）').toBeGreaterThan(0);
  });

  it('朵数域 25–40（照片双问两读「25–40 朵/序」——main axis + 2–4 级分支）+ 花径域 0.03–0.04 m（FRPS/Bean\'s/NC State/FOC 四源 3–4cm 档——族内 spectabilis/micromalus 4–5/ca.4 下一档；3b SDF 朵尺度换算锚）', () => {
    const card = LAGERSTROEMIA_PANICLE_CARD;
    expect(card.blossomsMin, '朵数域下限应 = 25（双问带直录）').toBe(25);
    expect(card.blossomsMin + card.blossomsSpan, '朵数域上限应 = 40（vs micromalus 4–7 一个量级上移 = 新卡式结构差异强度证据）').toBe(40);
    expect(card.blossomDiameterMin, '花径域下限应 = 3 cm（四源档）').toBeCloseTo(0.03, 10);
    expect(card.blossomDiameterMin + card.blossomDiameterSpan, '花径域上限应 = 4 cm（四源档直录）').toBeCloseTo(0.04, 10);
  });
});

describe('叶卡域 Spec 对账（契约 leafWidth/leafAspect——blossom 成叶与 default 成叶共用〔夏花无幼叶相零键控〕）', () => {
  it('卡宽域 = 真叶宽域 1.5–4 cm × ≈2 单叶映射（族内小叶档——真叶 2.5–7 × 1.5–4 偏小端谱位）逐位一致；长宽比域 [1.6, 2.0]（椭圆-阔矩圆-倒卵 ≈1.6–2.0:1 Verified 配对直录——ligustrum 对位谱位）', () => {
    const p = LAGERSTROEMIA_SHAPE_PROFILES[0]!;
    expect(p.leafWidthMin, '卡宽下限应 = 2 × 真叶宽下界 1.5 cm（FRPS「宽1.5-4厘米」Verified——族内小叶档）').toBeCloseTo(2 * 0.015, 10);
    expect(p.leafWidthMin + p.leafWidthSpan, '卡宽上限应 = 2 × 真叶宽上界 4 cm').toBeCloseTo(2 * 0.04, 10);
    expect(p.leafAspectMin, '长宽比下限应 = 1.6（Spec §5.2 配对推断直录——椭圆-倒卵全缘谱位）').toBeCloseTo(1.6, 10);
    expect(p.leafAspectMin + p.leafAspectSpan, '长宽比上限应 = 2.0（椭圆-阔矩圆-倒卵 1.6–2.0:1）').toBeCloseTo(2.0, 10);
    expect(p.leafAspectSpan, '单叶卡长宽比非冻结（span > 0）').toBeGreaterThan(0);
  });
});

describe('色锚八值冻结锁（冻结接口①——LAGERSTROEMIA_PRESET_COLOR_ANCHORS 单源在 profile，3b/3c/注册面 import 消费；槽间槽外恒等 = 种级身份）', () => {
  it('八值 + 命名冻结：petalEdge #e1deeb（R−G=3, B−R=+10）/ petalCore #c8bedc（R−G=10, B−R=+20）/ bud #b5a3cf（R−G=18, B−R=+26）/ leaf #55924d（工程档中绿）/ bark #908d86（冷灰域基）/ exfoliateLight #b5b2aa + exfoliateDark #7a7268（剥落双色域）/ crownBlossom #cbbfd4（B−R=+9）', () => {
    const anchors = LAGERSTROEMIA_PRESET_COLOR_ANCHORS;
    // 八键命名封闭
    expect(Object.keys(anchors).sort()).toEqual([
      'bark',
      'bud',
      'crownBlossom',
      'exfoliateDark',
      'exfoliateLight',
      'leaf',
      'petalCore',
      'petalEdge',
    ]);
    // 逐值冻结（照片双问承重端直录——Spec §5.1 花色域 + §5.3 干皮相）
    expect(anchors.petalEdge).toBe(0xe1deeb); // 开瓣缘浅 (225,222,235)——心深缘浅径向渐变外端
    expect(anchors.petalCore).toBe(0xc8bedc); // 开瓣心深 (200,190,220)——方向翻转第二例记档
    expect(anchors.bud).toBe(0xb5a3cf); // 蕾深 mauve (181,163,207)——深蕾支兜底判据色端
    expect(anchors.leaf).toBe(0x55924d); // 成叶中绿工程档（避开既有 24 树种冠色值——全仓零碰撞）
    expect(anchors.bark).toBe(0x908d86); // 干皮灰褐基（第 4 语言同系变体冷灰域）
    expect(anchors.exfoliateLight).toBe(0xb5b2aa); // 剥落斑灰白外片端
    expect(anchors.exfoliateDark).toBe(0x7a7268); // 剥落露褐灰内皮端
    expect(anchors.crownBlossom).toBe(0xcbbfd4); // 远距混相紫粉端（CROWN_PRESETS blossom 行用）
    // 谱系链读向锚：紫端首例——蓝通道主导（B−R ≥ +6 特征轴）
    const channels = (hex: number) => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    for (const hex of [anchors.petalEdge, anchors.petalCore, anchors.bud, anchors.crownBlossom]) {
      const [r, , b] = channels(hex);
      expect(b - r, `紫端锚 ${hex.toString(16)} 应 B−R ≥ +6（蓝优势特征轴）`).toBeGreaterThanOrEqual(6);
    }
    const [er, eg] = [channels(anchors.petalEdge)[0], channels(anchors.petalEdge)[1]];
    expect(er - eg).toBe(3); // 开瓣缘浅 R−G = 3（低正双轴）
    const [cr2, cg2] = [channels(anchors.petalCore)[0], channels(anchors.petalCore)[1]];
    expect(cr2 - cg2).toBe(10); // 开瓣心深 R−G = 10
    const [br, bg] = [channels(anchors.bud)[0], channels(anchors.bud)[1]];
    expect(br - bg).toBe(18); // 蕾深 R−G = 18（|R−G|≤18 低正域上端）
    expect(channels(anchors.bud)[2] - br).toBe(26); // 蕾深 B−R = +26（最深蕾支）
    expect(channels(anchors.crownBlossom)[2] - channels(anchors.crownBlossom)[0]).toBe(9); // 混相端 B−R = +9
  });
});

describe('8 槽 × 双卡涌现带（真实构建——Step 3a 探针回调收口后的带锁）', () => {
  const built: LagerstroemiaGeometryResult[] = [];
  afterEach(() => {
    for (const { geometry } of built.splice(0)) geometry.dispose();
  });

  it('w/h 全带 ⊂ 工程档 [0.85, 1.05]（卵圆-圆头——实测 0.854–1.044：slot-1 窄端首版 0.726 / slot-2 宽端首版 1.377 两缘越带 → cwr/角域两轮回调对带）；涌现树高全带 ⊂ [3.6, 5.0] 生产锚（实测 3.667–4.961——体量轴 slot-4 ≈3.67 / slot-5 ≈4.89–4.96）；体量序涌现面：slot-4 涌现最矮 / slot-5 涌现最高（default 卡逐槽）', () => {
    let whMin = Infinity;
    let whMax = 0;
    let hMin = Infinity;
    let hMax = 0;
    const defaultHeights: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'blossom'] as const) {
        const result = buildLagerstroemiaGeometry(
          mulberry32(morphSeedOf(ASSET_ID, slot)),
          LAGERSTROEMIA_SHAPE_PROFILES[slot]!,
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
    expect(whMin, `8 槽 × 双卡 High w/h 全带应 ⊂ [0.85, 1.05]（实测带 [${whMin.toFixed(3)}, ${whMax.toFixed(3)}]——卵圆-圆头工程档；Mid/Low 档弦近似/壳卡路径的水平跨收缩读向〔实测 0.831–1.047 越下沿〕为涌现越带记档 + 归主代理裁定，本带以 High 档锁——模板惯例）`).toBeGreaterThanOrEqual(0.85);
    expect(whMax).toBeLessThanOrEqual(1.05);
    expect(hMin, `8 槽 × 双卡涌现树高全带应 ⊂ [3.6, 5.0]（实测带 [${hMin.toFixed(3)}, ${hMax.toFixed(3)}]——体量轴展开，≤7m 双源生产锚域内典型带）`).toBeGreaterThanOrEqual(3.6);
    expect(hMax).toBeLessThanOrEqual(5.0);
    // 体量序涌现面（体量档差异轴的语义锚——参数域下限非体量锚〔slot-3 偏冠端首枝
    // ×1.72 高度强响应域深降记档〕，涌现高度才是体量读数）：slot-4 全槽最矮 / slot-5 全槽最高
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
  const TAG_RE = /【[^】]*(?:家族共性候选|紫薇特有|工程设定无现实基准)[^】]*】/;

  /** slot-0 字段 → 其文档注释文本（紧邻共享注释语法：无自有注释的字段继承紧邻上一
   *  字段行的注释——min+span 对等成对字段的家族注释语法）；源文本经 ?raw import
   *  静态内联（项目惯例——node:fs 缺 @types/node，见 StylePresetRegistry.test 先例） */
  function fieldComments(): Record<string, string> {
    const source = profileSource;
    const startMarker = 'LAGERSTROEMIA_SLOT0_PROFILE: LagerstroemiaShapeProfile = {';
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
        `slot-0 字段 ${field} 注释应含三标注之一（【家族共性候选】/【紫薇特有】/【工程设定无现实基准】）`,
      ).toMatch(TAG_RE);
    }
  });

  it('源文件锚定 Spec @1.0 与三标注全存在（模块头记档纪律）', () => {
    const source = profileSource;
    expect(source, '应锚定 lagerstroemia-reference Spec').toContain('lagerstroemia-reference');
    expect(source, '应锚定 Spec Version 1.0（开工校验口径）').toContain('1.0');
    expect(source.match(/【家族共性候选】/g)!.length, '【家族共性候选】标注应存在').toBeGreaterThan(0);
    expect(source.match(/【紫薇特有】/g)!.length, '【紫薇特有】标注应存在').toBeGreaterThan(0);
    expect(source.match(/【工程设定无现实基准】/g)!.length, '【工程设定无现实基准】标注应存在').toBeGreaterThan(0);
  });
});
