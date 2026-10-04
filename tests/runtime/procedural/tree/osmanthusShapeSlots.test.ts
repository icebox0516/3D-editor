/**
 * tests/runtime/procedural/tree/osmanthusShapeSlots.test.ts —— 桂花 8 槽形态
 * 向量表参数面自检测试（T013.8 Step 2/3a——分件组织对称 lagerstroemiaShapeSlots
 * 先例〔heightDomain 机制复制第五例的最近先例〕；**本文件 = 参数面自检 + 涌现带锁**：
 * 模块头算术摘要 vs 数据行一致性 + 拓扑展开〔皮面数等〕+ 双卡人口参数完整性 +
 * 槽位差量轴〔含体量档 heightDomain 轴〕+ 契约位三标注纪律 + **腋生花簇卡语言
 * Spec 对账〔OSMANTHUS_FLOWER_CLUSTER_CARD〕** + **色锚六值冻结锁〔冻结接口①〕**
 * + **8 槽 × 双卡涌现带〔校准轮 1 收口：w/h 0.902–1.035 ⊂ 工程档 [0.9, 1.1] +
 * 涌现树高 3.998–6.231（slot-5 ⊂ 6.1 ±10% 目标带）——首版 0.863–1.175 两端越
 * 带 → 主代理授权回调（cwr 四槽 + heightDomain 八槽，persica 收冠 ∥ mume 域上抬
 * 先例同款路径）后收口〕**——tree workflow §Step 2 纪律，拦截笔误类缺陷〔012.1
 * childPlan 笔误实证〕）。
 * 几何构建类深断言〔确定性双建 / 资产路由 / rng 快照 / 通透 / 卡域 / 对生对账〕归
 * Step 3a 的 Structure / Lod 分件。
 *
 * 覆盖（零 mock——纯配置断言 + 涌现带真实构建，OSMANTHUS_SHAPE_PROFILES 八槽 +
 * 双卡人口表 = config 雏形的参数面锁）：
 * - 拓扑展开一致性：childPlan×scaffoldCount 展开五级枝数 [6,18,54,162,324]、簇位
 *   1134（**腋生节位列拓扑——L5 沿途外段两节 + 枝端一节 + L4 一节〔mume 拓扑
 *   复用〕**）、卡候选 6804（双卡共用 K=6 = 3 对生对）、皮面 22402（L4 5×5 /
 *   L5 4×3——管面 radial×segs×2 + 干基盖 radial 公式复算——**lagerstroemia/
 *   micromalus 同拓扑同数恒等**）——与模块头算术摘要逐项一致；High 总面结构性
 *   上限 36010 ≤ 家族行 40000（100% 存活最坏情形——blossom 卡混布档的预算结构性
 *   保证）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：trunk/levels radial/segs、
 *   childPlan、簇位数〔腋生节位列拓扑〕、每簇卡候选 K、voidCount、scaffoldCount
 *   与叶卡尺寸/长宽比域（叶身份——blossom 成叶与 default 成叶共用〔成叶同域零
 *   键控：常绿 + 秋花无幼叶相〕）逐位同 slot-0；barkRelief 槽间恒等；
 *   canopyDensity ≤ 1；childPlan 不变式（ts 升序 + 末位 1.0 延伸枝 + phaseStep >
 *   0）；树皮谐波奈奎斯特边际（max(harmonics) ≤ trunk.radial/2 − 1）；
 *   heightDomain（**体量档差异轴**——资产侧扩展字段：span 恒正 + slot-4 < slot-0
 *   < slot-5 体量序）；
 * - 槽位展开/差量正确：8 槽身份互异 + 逐槽差量轴锚点（圆头窄端〔冠高比全槽最高 +
 *   挂高段上移 + 领导偏强〕/ 圆头开展宽端〔角大 + 挂高段下移 + 冠心降〕/ 偏冠势差 /
 *   体量档轴 / 疏密端密度序）；
 * - 双卡人口参数完整性（**花叶同放型 cerasifera 型第五例**）：人口表恰两态
 *   （default/blossom）；**schema 封闭**（无任何结构计数/候选数字段——双卡 rng
 *   消费恒等的结构性保证）；冠面配比三分量和恒 1；default = 零花卡 + 叶卡 only +
 *   零裸枝 + 无地板（常绿满冠——族 foliage 同型 + **常绿身份卡**）；blossom =
 *   花簇卡 0.45 + 成叶卡 0.50 + 裸枝 0.05 + 无地板（**混布相——腋位满冠布点无
 *   分层键控**：绿冠白点层 0.45 起步 + 成叶同域零键控 0.50 + 裸枝小档）；
 *   M25 淡黄系双轴口径带 [0.30, 0.55]（起步带——带与口径成对标定记档）；
 * - **腋生花簇卡语言 Spec 对账（OSMANTHUS_FLOWER_CLUSTER_CARD——团簇卡第四
 *   消费者）**：卡宽域 0.05–0.09 m（真簇展幅 ≈2×(梗 4–10mm + 花冠半径 ~2mm)
 *   ≈ 1.2–2.4cm × ≈2 家族卡映射 + billboard 余量——**小卡档**）、宽/长比**冻结
 *   0.85**（近径向对称簇——各向同性布点读向）、朵数域 3–8（定性三源 + 照片双问
 *   带下段）、花径域 0.003–0.004 m（三源同值——**族内最小端**）、花梗域
 *   0.004–0.010 m（三源域直录——簇内紧凑证据）；
 * - 叶卡域 Spec 对账：卡宽域 = 真叶宽域 2.6–4.5 cm × ≈2 单叶工程映射（0.05–0.09
 *   ——**与花簇卡域同带：双卡共用布置球尺度共域**）；长宽比域 [2.3, 3.2]（真叶
 *   7–14.5 × 2.6–4.5 cm 三源同值的配对推断——椭圆-椭圆状披针谱位）；
 * - **色锚六值冻结锁（冻结接口①——3b/3c/注册面 import 单源）**：flower #e6e1b4
 *   （黄白端 R−G=5、R−B=50）/ flowerGold #e1b464（金黄端 R−G=45、R−B=125）/
 *   leaf #38683a（常绿深绿三源直锚）/ bark #8d8a85（灰褐——第 19 语言同系变体）/
 *   crownLeaf #496b4b（远距深绿冠）/ crownBlossom #889975（绿冠白点混相端）——
 *   六值 + 命名冻结，不得单侧改值（**谱系链第九点淡黄-金黄系首例——族内首黄端
 *   淡黄双轴亮支 R≥G≥B**）；
 * - **8 槽 × 双卡涌现带（真实构建——首版快照带锁）**：w/h 全带 0.863–1.175
 *   （**两端越工程档 [0.9, 1.1]——首版记档**：cwr/角域回调需求归主代理裁决，
 *   回调后重锁）；涌现树高全带 3.630–7.343 ⊂ 生产锚 3–5(–10)m 域（体量轴
 *   slot-4 ≈3.70 / slot-5 ≈7.34——**slot-5 超设计目标 ≈6.1 记档**）；体量序
 *   涌现面：slot-4 涌现最矮 / slot-5 涌现最高；
 * - 契约位三标注与 Spec 依据存在性：slot-0 全契约字段（51 契约字段 + heightDomain
 *   资产侧扩展）的文档注释含三标注之一（【家族共性候选】/【桂花特有】/【工程设定
 *   无现实基准】——紧邻共享注释语法〔min+span 对〕可继承），源文件锚定
 *   Spec @1.0。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import profileSource from '../../../../src/runtime/procedural/tree/osmanthus/osmanthusShapeProfile.ts?raw';
import { buildOsmanthusGeometry } from '../../../../src/runtime/procedural/tree/osmanthus/osmanthusGeometry';
import type { OsmanthusGeometryResult } from '../../../../src/runtime/procedural/tree/osmanthus/osmanthusGeometry';
import {
  OSMANTHUS_CARD_POPULATIONS,
  OSMANTHUS_FLOWER_CLUSTER_CARD,
  OSMANTHUS_M25_FLOWER_COVERAGE_BAND,
  OSMANTHUS_PRESET_COLOR_ANCHORS,
  OSMANTHUS_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/osmanthus/osmanthusShapeProfile';
import type { BroadleafShapeProfile } from '../../../../src/runtime/procedural/tree/broadleaf/broadleafShapeProfile';

const SLOT_NAMES = ['标准', '圆头窄端', '圆头开展宽端', '偏冠', '小体量', '大体量', '疏松', '丰满'] as const;
const ASSET_ID = 'asset_tree_osmanthus';

/** 五级枝数展开：L1 = scaffoldCount + 1 领导枝；逐级 × childPlan 挂点数 */
function levelBranches(p: BroadleafShapeProfile): number[] {
  const counts: number[] = [p.scaffoldCount + 1];
  for (const plan of p.childPlan) {
    counts.push(counts[counts.length - 1]! * plan.ts.length);
  }
  return counts;
}

/** 皮面数 = 干基盖（trunk.radial）+ 干管面（radial×segs×2）+ 逐级枝管面（枝数×radial×segs×2）
 *  ——族内拓扑展开口径（L4 5×5 / L5 4×3——lagerstroemia/micromalus 同拓扑） */
function skinFaces(p: BroadleafShapeProfile, branches: number[]): number {
  let total = p.trunk.radial + p.trunk.radial * p.trunk.segs * 2;
  p.levels.forEach((level, i) => {
    total += branches[i]! * level.radial * level.segs * 2;
  });
  return total;
}

/** 簇位数 = L4 枝数×clustersL4 + L5 枝数×clustersL5（腋生节位列：L5 沿途两节 + 枝端一节 + L4 一节） */
function clusterSites(p: BroadleafShapeProfile, branches: number[]): number {
  return branches[3]! * p.clustersL4 + branches[4]! * p.clustersL5;
}

describe('拓扑展开与算术摘要一致性（模块头账目 vs 数据行——笔误拦截）', () => {
  it('五级枝数 [6,18,54,162,324]、簇位 1134（腋生节位列）、卡候选 6804、皮面 22402、High 结构性上限 36010 ≤ 40000', () => {
    const anchor = OSMANTHUS_SHAPE_PROFILES[0]!;
    const branches = levelBranches(anchor);
    expect(branches, 'childPlan×scaffoldCount 展开应与模块头摘要一致').toEqual([6, 18, 54, 162, 324]);
    const sites = clusterSites(anchor, branches);
    expect(sites, '簇位数应与模块头摘要一致（L4 162×1 + L5 324×3——腋生节位列拓扑，mume 同数）').toBe(1134);
    // K = 双卡共用候选数：L4/L5 每簇卡候选必须相等（「同槽同消费次数」的卡间恒等面）
    expect(anchor.clusterLeavesL5, 'K 应 L4/L5 相等（双卡共用候选流）').toBe(anchor.clusterLeavesL4);
    expect(anchor.clusterLeavesL5, 'K 应 = 6 = 3 decussate 对生对（对内共享节位组织）').toBe(6);
    const candidates = sites * anchor.clusterLeavesL5;
    expect(candidates, '卡候选总数应与模块头摘要一致（1134×K=6——双卡共用）').toBe(6804);
    const faces = skinFaces(anchor, branches);
    expect(faces, '皮面数应与模块头摘要一致（干基盖 14 + 管面和——L4 5×5 / L5 4×3，lagerstroemia 同拓扑同数）').toBe(22402);
    const worstCaseHigh = faces + candidates * 2;
    expect(worstCaseHigh, 'High 总面结构性上限（皮 + 候选×2，100% 存活最坏情形）应 = 36010 ≤ 家族行 40000').toBe(36010);
    expect(worstCaseHigh).toBeLessThanOrEqual(40000);
  }, 30000);

  it('childPlan 不变式：ts 升序 + 末位 1.0（延伸延续枝）+ phaseStep > 0', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = OSMANTHUS_SHAPE_PROFILES[slot]!;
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
    const anchor = OSMANTHUS_SHAPE_PROFILES[0]!;
    expect(OSMANTHUS_SHAPE_PROFILES).toHaveLength(8);
    for (let slot = 1; slot < 8; slot++) {
      const p = OSMANTHUS_SHAPE_PROFILES[slot]!;
      // 结构计数类（改值即改皮面数 / rng 消费次数——槽间禁改）
      expect(p.trunk.radial, `slot-${slot} trunk.radial`).toBe(anchor.trunk.radial);
      expect(p.trunk.segs, `slot-${slot} trunk.segs`).toBe(anchor.trunk.segs);
      expect(p.scaffoldCount, `slot-${slot} scaffoldCount`).toBe(anchor.scaffoldCount);
      expect(p.voidCount, `slot-${slot} voidCount`).toBe(anchor.voidCount);
      expect(p.clustersL5, `slot-${slot} clustersL5（腋生节位列拓扑）`).toBe(anchor.clustersL5);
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
      // 树皮微起伏槽间恒等（非形态差异维度——slot-0 定义 spread 继承；第 19 语言
      // 同系变体平滑基的皮拓扑位槽间同样不动）
      expect(p.barkRelief, `slot-${slot} barkRelief 应 spread 继承 slot-0`).toEqual(anchor.barkRelief);
      // 消费端 Math.min(1,·) 截断——>1 为无效值禁出现
      expect(p.canopyDensity, `slot-${slot} canopyDensity 应 ≤ 1`).toBeLessThanOrEqual(1);
    }
  });

  it('拓扑展开逐槽复算：8 槽皮面全部 22402、五级枝数 [6,18,54,162,324]、簇位 1134（恒等的公式面验证）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = OSMANTHUS_SHAPE_PROFILES[slot]!;
      const branches = levelBranches(p);
      expect(branches, `slot-${slot} ${SLOT_NAMES[slot]} 五级枝数应恒等`).toEqual([6, 18, 54, 162, 324]);
      expect(skinFaces(p, branches), `slot-${slot} ${SLOT_NAMES[slot]} 皮面数应恒等`).toBe(22402);
      expect(clusterSites(p, branches), `slot-${slot} ${SLOT_NAMES[slot]} 簇位总数应恒等（腋生节位列）`).toBe(1134);
    }
  });

  it('树皮谐波奈奎斯特边际：max(harmonics) ≤ trunk.radial/2 − 1（家族边际纪律——{3,5} ≤ 6 留 2 档边际）', () => {
    const p = OSMANTHUS_SHAPE_PROFILES[0]!;
    const maxHarmonic = Math.max(...p.barkRelief.harmonics);
    expect(maxHarmonic).toBeLessThanOrEqual(p.trunk.radial / 2 - 1);
  });

  it('体量档差异轴（heightDomain 资产侧扩展——mume/spectabilis/micromalus/lagerstroemia 机制链第五例）：span 恒正 + 域上界 ⊂ 生产锚；体量序的涌现面锚（slot-4 涌现最矮 / slot-5 涌现最高）在涌现带测试锁', () => {
    for (let slot = 0; slot < 8; slot++) {
      const [min, span] = OSMANTHUS_SHAPE_PROFILES[slot]!.heightDomain;
      expect(min, `slot-${slot} heightDomain min 应 > 0`).toBeGreaterThan(0);
      expect(span, `slot-${slot} heightDomain span 应 > 0`).toBeGreaterThan(0);
      // 域上界 ⊂ 生产锚 3–5(–10)m（域是形态参数域非涌现域——涌现见涌现带测试）
      expect(min + span, `slot-${slot} 体量域上界应 ≤ 6.5（远不越 FOC (-10)m 域）`).toBeLessThanOrEqual(6.5);
    }
    // **校准轮 1 记档（lagerstroemia slot-3 同款口径）**：域中值不排序体量语义——
    // 换槽高度响应系数差异（涌现系数 0.92–1.34：窄/宽/偏冠/大体量端枝链上攀强、
    // 小体量/疏端弱），校准对锚后 slot-5 域中值（4.65）< slot-0（5.21）；**体量序
    // 的涌现面断言（slot-4 涌现最矮 / slot-5 涌现最高）见「8 槽 × 双卡涌现带」
    // describe——涌现高度才是体量读数**
  });
});

describe('槽位展开/差量正确（8 槽身份 = 多维取值整体组合——差量轴配置侧锁）', () => {
  it('8 槽互异（vs slot-0 至少一字段差）+ 逐槽差量轴锚点（圆头窄端 / 开展宽端 / 偏冠 / 体量 / 疏密）', () => {
    const [s0, s1, s2, s3, , , s6, s7] = OSMANTHUS_SHAPE_PROFILES;
    for (let slot = 1; slot < 8; slot++) {
      expect(OSMANTHUS_SHAPE_PROFILES[slot]!, `slot-${slot} 应与 slot-0 有差量（非复制品）`).not.toEqual(s0);
    }
    // slot-1 圆头窄端：冠高比全槽最高（窄端纵域）+ 冠心升 + 挂高段上移收窄 + 领导偏强
    // + 顶密偏置（窄端身份锚 = 纵域/挂高段/领导链——RHS「upright」读向；cwr 为外泄
    // 补偿刻度非窄端排序轴〔族内回调轮记档同款〕）
    expect(s1!.crownHeightRatio, 'slot-1 冠高比应 > slot-0（窄端纵域）').toBeGreaterThan(s0.crownHeightRatio);
    expect(
      Math.max(...OSMANTHUS_SHAPE_PROFILES.map((p) => p.crownHeightRatio)),
      'slot-1 冠高比应为全槽最高（圆头窄端身份锚）',
    ).toBe(s1!.crownHeightRatio);
    expect(s1!.crownCenterRatio, 'slot-1 冠心应 > slot-0（窄端高冠心）').toBeGreaterThan(s0.crownCenterRatio);
    expect(s1!.scaffoldAttachMin, 'slot-1 挂高段应 > slot-0（上移）').toBeGreaterThan(s0.scaffoldAttachMin);
    expect(s1!.scaffoldAttachSpan, 'slot-1 挂高段跨度应 < slot-0（收窄）').toBeLessThan(s0.scaffoldAttachSpan);
    expect(s1!.leaderLengthRatio, 'slot-1 领导枝应 > slot-0（窄端）').toBeGreaterThan(s0.leaderLengthRatio);
    expect(s1!.crownTopBias, 'slot-1 顶偏置应 > slot-0（顶密）').toBeGreaterThan(s0.crownTopBias);
    // slot-2 圆头开展宽端：角大开展 + 挂高段下移放宽 + 冠高比降 + 冠心降 + 顶偏置负
    // （圆化平展）+ 首枝长度势差强（NC State「Rounded」+ RHS「vigorous」宽展读向）
    expect(s2!.scaffoldAngleMin, 'slot-2 横展角下界应 > slot-0（开展端）').toBeGreaterThan(s0.scaffoldAngleMin);
    expect(s2!.scaffoldAttachMin, 'slot-2 挂高段应 < slot-0（低位）').toBeLessThan(s0.scaffoldAttachMin);
    expect(s2!.scaffoldAttachSpan, 'slot-2 挂高段跨度应 ≥ slot-0（松散低位）').toBeGreaterThanOrEqual(s0.scaffoldAttachSpan);
    expect(s2!.crownHeightRatio, 'slot-2 冠高比应 < slot-0（扁圆端）').toBeLessThan(s0.crownHeightRatio);
    expect(s2!.crownCenterRatio, 'slot-2 冠心应 < slot-0（冠最宽带下压）').toBeLessThan(s0.crownCenterRatio);
    expect(s2!.crownTopBias, 'slot-2 顶偏置应 < slot-0（平展圆化）').toBeLessThan(s0.crownTopBias);
    expect(s2!.scaffoldRankLength[0]!, 'slot-2 首枝长度势差应 > slot-0').toBeGreaterThan(s0.scaffoldRankLength[0]!);
    // slot-3 偏冠：不对称升 + 首枝压倒性势差（族内同构量级带 ≥ ×1.5）
    expect(s3!.asymmetry, 'slot-3 不对称应 > slot-0').toBeGreaterThan(s0.asymmetry);
    expect(s3!.scaffoldRankLength[0]!, 'slot-3 首枝长度势差应 ≥ ×1.5（偏冠压倒性）').toBeGreaterThanOrEqual(1.5);
    expect(s3!.scaffoldRankLength[0]!, 'slot-3 首枝长度势差应 > slot-0').toBeGreaterThan(s0.scaffoldRankLength[0]!);
    // 疏密端：slot-6 疏 / slot-7 密（密度先验带 0.92 起步带两端——default 常绿满冠
    // 身份跨槽稳定〔密度场承载〕，疏密落冠缘/内衬/blossom 混布通透感）
    expect(s6!.canopyDensity, 'slot-6 密度应 < slot-0（疏端）').toBeLessThan(s0.canopyDensity);
    expect(s6!.coreDensityFloor, 'slot-6 芯层地板应 < slot-0').toBeLessThan(s0.coreDensityFloor);
    expect(s6!.crownShellStart, 'slot-6 壳带起点应 > slot-0（更薄壳带）').toBeGreaterThan(s0.crownShellStart);
    expect(s6!.clusterMinSeparation, 'slot-6 簇间距应 > slot-0（疏簇）').toBeGreaterThan(s0.clusterMinSeparation);
    expect(s6!.clusterShellBias, 'slot-6 簇壳偏置应 < slot-0（散布更宽）').toBeLessThan(s0.clusterShellBias);
    expect(s6!.leaderLengthRatio, 'slot-6 领导枝应 < slot-0（多枝共构开张端）').toBeLessThan(s0.leaderLengthRatio);
    expect(s7!.canopyDensity, 'slot-7 密度应 > slot-0（密端——盛花季最密实浓密满冠）').toBeGreaterThan(s0.canopyDensity);
    expect(s7!.coreDensityFloor, 'slot-7 芯层地板应 > slot-0（团冠）').toBeGreaterThan(s0.coreDensityFloor);
    expect(s7!.crownShellStart, 'slot-7 壳带起点应 < slot-0（更厚满密壳带）').toBeLessThan(s0.crownShellStart);
    expect(s7!.clusterMinSeparation, 'slot-7 簇间距应 < slot-0（密簇——节列密端）').toBeLessThan(s0.clusterMinSeparation);
    expect(s7!.clusterShellBias, 'slot-7 簇壳偏置应 > slot-0（簇更实）').toBeGreaterThan(s0.clusterShellBias);
    expect(s7!.crownWidthRatio, 'slot-7 冠幅比应 > slot-0（团冠体量）').toBeGreaterThan(s0.crownWidthRatio);
  });
});

describe('双卡人口参数完整性（default / blossom 两态——花叶同放型 cerasifera 型第五例的参数面锁）', () => {
  /** 人口表 schema 封闭清单——任何结构计数/候选数字段进表即红（双卡 rng 消费恒等的结构性保证） */
  const POPULATION_SCHEMA = ['flowerFraction', 'leafFraction', 'bareFraction', 'shellSurvivalFloor'] as const;

  it('人口表恰两态 default/blossom，且 schema 封闭（无结构计数/候选数字段）', () => {
    expect(Object.keys(OSMANTHUS_CARD_POPULATIONS).sort()).toEqual(['blossom', 'default']);
    for (const id of ['default', 'blossom'] as const) {
      const pop = OSMANTHUS_CARD_POPULATIONS[id];
      expect(Object.keys(pop).sort(), `${id} 人口字段应为封闭 schema（无每卡计数字段）`).toEqual(
        [...POPULATION_SCHEMA].sort(),
      );
    }
  });

  it('冠面配比三分量和恒 1（两态）；default 叶卡 only 无地板（常绿满冠——族 foliage 同型 + 常绿身份卡）；blossom 花叶混布 0.45/0.50/0.05 无地板（混布相——腋位满冠布点无分层键控 + 成叶同域零键控 + 绿冠白点层读向）', () => {
    for (const id of ['default', 'blossom'] as const) {
      const pop = OSMANTHUS_CARD_POPULATIONS[id];
      const sum = pop.flowerFraction + pop.leafFraction + pop.bareFraction;
      expect(sum, `${id} 冠面配比三分量和应恒 1`).toBeCloseTo(1, 10);
      for (const value of [pop.flowerFraction, pop.leafFraction, pop.bareFraction]) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      }
    }
    // default = 常绿深绿满冠长季主视觉相（叶卡 only——零花卡零裸枝无地板：满冠由
    // canopyDensity 0.92 密度场承载，族 foliage 同型；**常绿身份 = 秋冬亦绿冠——
    // 族内前七成员 default 均落叶相的本资产新面**）
    const def = OSMANTHUS_CARD_POPULATIONS.default;
    expect(def.flowerFraction, 'default 应零花卡（常绿长季相结构性零消费）').toBe(0);
    expect(def.leafFraction, 'default 应叶卡 only（配比 1）').toBe(1);
    expect(def.bareFraction, 'default 应零裸枝（常绿满冠）').toBe(0);
    expect(def.shellSurvivalFloor, 'default 应无壳带地板（0 = 密度场原值直行——满冠型）').toBe(0);
    // blossom = 秋季花叶同放混布相（任务书初值 0.45/0.50/0.05——绿冠白点层读向
    // 〔M25 覆盖带 [0.30,0.55] 中值 0.42 对齐 + billboard 放大 + 腋位高人口的结构性
    // 预期，低于 cerasifera/lagerstroemia 全冠混布 0.55 一档：朵级 mm 级亚像素统计
    // 承载 + 成叶冠面透现设计〕）
    const blo = OSMANTHUS_CARD_POPULATIONS.blossom;
    expect(blo.flowerFraction, 'blossom 花簇卡配比应 = 0.45（绿冠白点层起步）').toBeCloseTo(0.45, 10);
    expect(blo.leafFraction, 'blossom 成叶卡配比应 = 0.50（成叶同域零键控——常绿 + 秋花无幼叶相）').toBeCloseTo(0.5, 10);
    expect(blo.bareFraction, 'blossom 裸枝配比应 = 0.05（先例同值小档）').toBeCloseTo(0.05, 10);
    expect(blo.shellSurvivalFloor, 'blossom 应无壳带满壳地板（混布相非满壳——配比阈值承载）').toBe(0);
  });

  it('M25 淡黄系双轴口径带 [0.30, 0.55] 起步（带与口径成对标定记档——人口 0.45 小卡 + 成叶透现的结构性预期：低于 cerasifera [0.40,0.60] 一档、低于 lagerstroemia [0.60,0.80] 两档；口径 = 淡黄系双轴亮支 r≥g≥b × r−g 带判据 × 亮支——绿冠深绿基底上黄白-淡黄点层的防误剔轴设计；判据工具扩展归 3c；Step 4 重标路径同 013.6/013.7）', () => {
    expect(OSMANTHUS_M25_FLOWER_COVERAGE_BAND[0]).toBeCloseTo(0.3, 10);
    expect(OSMANTHUS_M25_FLOWER_COVERAGE_BAND[1]).toBeCloseTo(0.55, 10);
    expect(OSMANTHUS_M25_FLOWER_COVERAGE_BAND[0]).toBeLessThan(OSMANTHUS_M25_FLOWER_COVERAGE_BAND[1]);
  });
});

describe('腋生花簇卡语言 Spec 对账（OSMANTHUS_FLOWER_CLUSTER_CARD——团簇卡第四消费者，identity 承重①）', () => {
  it('卡宽域 0.05–0.09 m（真簇展幅 = 2×(梗 4–10mm + 花冠半径 ~2mm) ≈ 1.2–2.4cm × ≈2 家族卡映射 + billboard 余量——**小卡档**：族内先例卡宽校准终值带 lagerstroemia 序卡 0.10–0.19 / cerasifera 朵卡 0.10–0.16 下小一档）+ 宽/长比冻结 0.85（近径向对称簇——梗与花冠同量级的各向同性布点读向）', () => {
    const card = OSMANTHUS_FLOWER_CLUSTER_CARD;
    expect(card.cardWidthMin, '卡宽域下限应 = 0.05（小卡档下沿——真簇展幅 ×≈2 映射）').toBeCloseTo(0.05, 10);
    expect(card.cardWidthMin + card.cardWidthSpan, '卡宽域上限应 = 0.09（小卡档上沿 + billboard 余量）').toBeCloseTo(0.09, 10);
    expect(card.cardWidthLengthRatio, '宽/长比应冻结 = 0.85（材质-几何冻结接口——尺寸抖动仅缩放不改比例）').toBeCloseTo(0.85, 10);
  });

  it('朵数域 3–8（「每腋内有花多朵」定性三源 + 照片双问带下段保守档）+ 花径域 0.003–0.004 m（FRPS「长3-4毫米」＝ FOC "3-4 mm"＝ Bean\'s "0.3–0.4 cm" 三源同值——**族内最小端亚像素档**）+ 花梗域 0.004–0.010 m（三源「花梗细弱，长4-10毫米」——**梗与花冠同量级 ⇒ 簇内紧凑**，vs spectabilis 长梗疏松的布局分化轴）', () => {
    const card = OSMANTHUS_FLOWER_CLUSTER_CARD;
    expect(card.blossomsMin, '朵数域下限应 = 3（定性三源 + 双问带下段）').toBe(3);
    expect(card.blossomsMin + card.blossomsSpan, '朵数域上限应 = 8（绝对值 Unknown 工程带）').toBe(8);
    expect(card.blossomDiameterMin, '花径域下限应 = 3 mm（三源同值——族内最小端）').toBeCloseTo(0.003, 10);
    expect(card.blossomDiameterMin + card.blossomDiameterSpan, '花径域上限应 = 4 mm（三源同值直录）').toBeCloseTo(0.004, 10);
    expect(card.pedicelLengthMin, '花梗域下限应 = 4 mm（三源直录）').toBeCloseTo(0.004, 10);
    expect(card.pedicelLengthMin + card.pedicelLengthSpan, '花梗域上限应 = 10 mm（簇内紧凑读向承重）').toBeCloseTo(0.01, 10);
  });
});

describe('叶卡域 Spec 对账（契约 leafWidth/leafAspect——blossom 成叶与 default 成叶共用〔常绿 + 秋花无幼叶相零键控〕）', () => {
  it('卡宽域 0.05–0.09（真叶宽域 2.6–4.5 cm 三源同值 × ≈2 单叶工程映射——**与花簇卡域同带：双卡共用布置球尺度共域**；族内小叶档——真叶 7–14.5 × 2.6–4.5 小于 ligustrum 6–17 × 3–8 一档）；长宽比域 [2.3, 3.2]（真叶长宽独立域配对推断 Spec §5.2 直读——椭圆-椭圆状披针谱位〔≈spectabilis 邻域上延〕）', () => {
    const p = OSMANTHUS_SHAPE_PROFILES[0]!;
    expect(p.leafWidthMin, '卡宽下限应 ≈ 2 × 真叶宽下界 2.6 cm（FRPS「宽2.6-4.5厘米」三源同值——小卡档取整带 0.05）').toBeCloseTo(0.05, 10);
    expect(p.leafWidthMin + p.leafWidthSpan, '卡宽上限应 ≈ 2 × 真叶宽上界 4.5 cm（0.09——与花簇卡域同带）').toBeCloseTo(0.09, 10);
    expect(p.leafAspectMin, '长宽比下限应 = 2.3（Spec §5.2 配对推断直录——椭圆端）').toBeCloseTo(2.3, 10);
    expect(p.leafAspectMin + p.leafAspectSpan, '长宽比上限应 = 3.2（椭圆状披针端）').toBeCloseTo(3.2, 10);
    expect(p.leafAspectSpan, '单叶卡长宽比非冻结（span > 0）').toBeGreaterThan(0);
  });
});

describe('色锚六值冻结锁（冻结接口①——OSMANTHUS_PRESET_COLOR_ANCHORS 单源在 profile，3b/3c/注册面 import 消费；槽间槽外恒等 = 种级身份）', () => {
  it('六值 + 命名冻结：flower #e6e1b4（R−G=5, R−B=50——黄白端双问承重直录）/ flowerGold #e1b464（R−G=45, R−B=125——金黄端）/ leaf #38683a（常绿深绿三源直锚——全仓零碰撞）/ bark #8d8a85（灰褐——第 19 语言同系变体跨属第三例）/ crownLeaf #496b4b（远距深绿冠）/ crownBlossom #889975（绿冠白点混相端）', () => {
    const anchors = OSMANTHUS_PRESET_COLOR_ANCHORS;
    // 六键命名封闭
    expect(Object.keys(anchors).sort()).toEqual([
      'bark',
      'crownBlossom',
      'crownLeaf',
      'flower',
      'flowerGold',
      'leaf',
    ]);
    // 逐值冻结（照片双问承重端直录——Spec §5.1 花色域 + §5.2 叶色 + §5.3 干皮相）
    expect(anchors.flower).toBe(0xe6e1b4); // 开花黄白端 (230,225,180)——default 银桂-金桂主带白端主锚
    expect(anchors.flowerGold).toBe(0xe1b464); // 开花金黄端 (225,180,100)——金桂深端（朵级 hash 子域深端）
    expect(anchors.leaf).toBe(0x38683a); // 常绿深绿 (56,104,58)——三源直锚 lustrous dark green（全仓零碰撞核验）
    expect(anchors.bark).toBe(0x8d8a85); // 干皮灰褐 (141,138,133)——FRPS「树皮灰褐色」唯一直句
    expect(anchors.crownLeaf).toBe(0x496b4b); // 远距深绿冠 (73,107,75)——leaf 距离混亮工程定档
    expect(anchors.crownBlossom).toBe(0x889975); // 绿冠白点混相端 (136,153,117)——深绿×黄白点 60:40 混相
    // 谱系链读向锚：淡黄-金黄系首例——**族内首黄端**（淡黄双轴亮支 R≥G≥B 特征轴）
    const channels = (hex: number) => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    for (const hex of [anchors.flower, anchors.flowerGold]) {
      const [r, g, b] = channels(hex);
      expect(r, `淡黄端锚 ${hex.toString(16)} 应 R≥G（双轴首轴）`).toBeGreaterThanOrEqual(g);
      expect(g, `淡黄端锚 ${hex.toString(16)} 应 G≥B（亮支）`).toBeGreaterThanOrEqual(b);
    }
    const [fr, fg, fb] = channels(anchors.flower);
    expect(fr - fg).toBe(5); // 黄白端 R−G = 5（低正带——白-黄白端）
    expect(fr - fb).toBe(50); // 黄白端 R−B = 50
    const [gr, gg, gb] = channels(anchors.flowerGold);
    expect(gr - gg).toBe(45); // 金黄端 R−G = 45（金黄带深度）
    expect(gr - gb).toBe(125); // 金黄端 R−B = 125
    // 绿基底锚：leaf/crownLeaf 绿通道主导（深绿冠 = 香花视觉代理绿基底）
    expect(channels(anchors.leaf)[1]).toBeGreaterThan(channels(anchors.leaf)[0]);
    expect(channels(anchors.crownLeaf)[1]).toBeGreaterThan(channels(anchors.crownLeaf)[0]);
    // 混相端不等于任一端点（真混相——非单色）
    expect(anchors.crownBlossom).not.toBe(anchors.crownLeaf);
    expect(anchors.crownBlossom).not.toBe(anchors.flower);
  });
});

describe('8 槽 × 双卡涌现带（真实构建——首版快照带锁：越带记档归主代理，回调后重锁）', () => {
  const built: OsmanthusGeometryResult[] = [];
  afterEach(() => {
    for (const { geometry } of built.splice(0)) geometry.dispose();
  });

  it('w/h 全带 ⊂ 工程档 [0.9, 1.1]（**校准轮 1 收口**：实测 0.902–1.035——首版 0.863–1.175 两端越带 → cwr 四槽回调〔slot-1 0.64→0.76 窄端宽涌现补偿 / slot-2 0.76→0.80 / slot-4 0.72→0.62 小体量收冠 / slot-5 0.74→0.85 大体量补偿〕，persica 收冠 ∥ lagerstroemia 两轮回调先例同款路径）；涌现树高全带 ⊂ [3.9, 6.3]（实测 3.998–6.231 ⊂ 生产锚 3–5(–10)m 域——体量轴 slot-4 ≈4.07 / slot-5 ≈6.23 ⊂ 6.1 ±10% 目标带〔首版 7.343 超标 → cwr 联动域深降收口〕）；体量序涌现面：slot-4 涌现最矮 / slot-5 涌现最高（default 卡逐槽——域中值不排序体量语义，见体量档差异轴测试记档）', () => {
    let whMin = Infinity;
    let whMax = 0;
    let hMin = Infinity;
    let hMax = 0;
    const defaultHeights: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'blossom'] as const) {
        const result = buildOsmanthusGeometry(
          mulberry32(morphSeedOf(ASSET_ID, slot)),
          OSMANTHUS_SHAPE_PROFILES[slot]!,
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
    expect(whMin, `8 槽 × 双卡 High w/h 全带应 ⊂ 工程档 [0.9, 1.1]（实测带 [${whMin.toFixed(3)}, ${whMax.toFixed(3)}]——校准轮 1 收口）`).toBeGreaterThanOrEqual(0.9);
    expect(whMax).toBeLessThanOrEqual(1.1);
    expect(hMin, `8 槽 × 双卡涌现树高全带应 ⊂ [3.9, 6.3]（实测带 [${hMin.toFixed(3)}, ${hMax.toFixed(3)}]——生产锚 3–5(–10)m 域内）`).toBeGreaterThanOrEqual(3.9);
    expect(hMax).toBeLessThanOrEqual(6.3);
    // 体量序涌现面（体量档差异轴的语义锚——参数域下限非体量锚〔换槽高度响应系数不同
    // 记档〕，涌现高度才是体量读数）：slot-4 全槽最矮 / slot-5 全槽最高
    expect(defaultHeights[4]!, `slot-4 涌现树高应 = 8 槽最矮（小体量端——实测 ${defaultHeights[4]!.toFixed(3)}）`).toBe(
      Math.min(...defaultHeights),
    );
    expect(defaultHeights[5]!, `slot-5 涌现树高应 = 8 槽最高（大体量端——实测 ${defaultHeights[5]!.toFixed(3)} ⊂ 6.1 ±10% 目标带）`).toBe(
      Math.max(...defaultHeights),
    );
  }, 300000);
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
  const TAG_RE = /【[^】]*(?:家族共性候选|桂花特有|工程设定无现实基准)[^】]*】/;

  /** slot-0 字段 → 其文档注释文本（紧邻共享注释语法：无自有注释的字段继承紧邻上一
   *  字段行的注释——min+span 对等成对字段的家族注释语法）；源文本经 ?raw import
   *  静态内联（项目惯例——node:fs 缺 @types/node，见 StylePresetRegistry.test 先例） */
  function fieldComments(): Record<string, string> {
    const source = profileSource;
    const startMarker = 'OSMANTHUS_SLOT0_PROFILE: OsmanthusShapeProfile = {';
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
        `slot-0 字段 ${field} 注释应含三标注之一（【家族共性候选】/【桂花特有】/【工程设定无现实基准】）`,
      ).toMatch(TAG_RE);
    }
  });

  it('源文件锚定 Spec @1.0 与三标注全存在（模块头记档纪律）', () => {
    const source = profileSource;
    expect(source, '应锚定 osmanthus-reference Spec').toContain('osmanthus-reference');
    expect(source, '应锚定 Spec Version 1.0（开工校验口径）').toContain('1.0');
    expect(source.match(/【家族共性候选】/g)!.length, '【家族共性候选】标注应存在').toBeGreaterThan(0);
    expect(source.match(/【桂花特有】/g)!.length, '【桂花特有】标注应存在').toBeGreaterThan(0);
    expect(source.match(/【工程设定无现实基准】/g)!.length, '【工程设定无现实基准】标注应存在').toBeGreaterThan(0);
  });
});
