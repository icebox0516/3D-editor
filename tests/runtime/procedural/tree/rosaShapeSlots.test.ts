/**
 * tests/runtime/procedural/tree/rosaShapeSlots.test.ts —— 月季 8 槽形态
 * 向量表参数面自检测试（T014.6 Step 2 + 3a〔中断恢复重验后补写〕，分件组织
 * 对称 euonymus/pittosporum/viburnum/nandina/hibiscus ShapeSlots 先例；
 * **本文件 = 参数面自检**：51 字段核对 + 模块头算术摘要 vs 数据行一致性 +
 * 拓扑展开（皮面数等）+ heightDomain 消费主档 + **w/h 本资产裁定谱带锁
 * [0.90, 1.25] + slot-2 宽幅端 1.25 微越族工程带上界 1.22 槽级记档锁**（裁定
 * 7——w/h 第六数据点宽端谱补全，记档归族门）+ 双卡分源 schema 封闭 + 色锚
 * 单源 DAG（**十四键**——含合并对账上栽 newLeaf）——tree workflow §Step 2
 * 纪律，拦截笔误类缺陷〔012.1 childPlan 笔误实证〕。几何构建类断言〔皮面实测
 * / 确定性双建 / 资产路由一致 / 槽间真实差异 / 双卡分源 rng 恒等涌现面〕归
 * Step 3a 的 Structure / Lod 分件。
 *
 * 覆盖（零 mock——纯配置断言，ROSA_SHAPE_PROFILES 八槽 + ROSA_CARD_PRESETS
 * 双卡分源切换表 + ROSA_PRESET_COLOR_ANCHORS 色锚 = config 雏形的参数面锁）：
 * - **51/51 纯消费核对（定稿后第四例——稳定性第五轮续证）**：契约 9 接口 51
 *   声明属性逐位可寻址（槽 profile 侧 46 = 35 扁平 + stemMaterial 2 + stems 3
 *   + levels 4 + childPlan 2；preset 维 5 = envelopeType + shearedSurface +
 *   剪切面 3）——零字段增删/改名的配置侧锁；
 * - 拓扑展开一致性（**4 级链族默认**——「小枝粗壮」自由分枝 vs nandina「少
 *   分枝」2 级短链的谱系差分）：childPlan×basalStemCount 展开枝级 [5, 10,
 *   20, 40, 80]（2/2/2/2 均匀叉）、簇位 360（L3 40×3 + L4 80×3——末两级
 *   挂簇）、卡候选 2520（双卡分源共用 K=7 互生复叶列）、皮面 2650（基盖 per
 *   干 + 管面公式复算）——与模块头算术摘要逐项一致；High 总面结构性上限
 *   7690 ≤ 灌木带 20000（100% 存活最坏情形——双卡分源共享同一结构性保证，
 *   不依赖实测）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：basalStemCount、stems/levels
 *   radial/segs、childPlan、簇位数、每簇卡候选 K、stemRank 数组长度与叶身份
 *   类（复叶卡尺寸/长宽比域、stemMaterial）逐位同 slot-0；canopyDensity ≤ 1；
 *   childPlan 不变式（ts 升序 + 末位 1.0 延伸枝 + phaseStep = 黄金角互生螺旋
 *   ——互生第四成员；**首过渡 ts = 0.30 中下位**〔直立圆整密丛下段带——族谱
 *   系中位：euonymus 0.14–0.18 近地面 ↔ hibiscus 0.38 vase 上中位〕）；
 * - heightDomain 消费主档（Step 1 裁定 7）：8 槽域 ⊆ [1.0, 2.0]m 消费主档
 *   （高 1–2m FRPS＝FOC 双志书逐字同）；slot-0 域中值 = 锚 1.5；体量轴槽分离
 *   （slot-4 域上界 < slot-0 域下界 < slot-5 域下界）；
 * - **w/h 本资产裁定谱带锁 [0.90, 1.25]**（裁定 7——NC State 等高宽 1.8–2.4
 *   × 1.8–2.4m 的 w/h ≈ 1.0 主锚 + 体量域配宽幅端谱补全；**slot-2 开展端
 *   1.25 微越族工程带 [0.74, 1.22] 上界 1.22 = 槽级记档**〔仅此一槽——w/h
 *   第六数据点宽端谱补全，归族门；vs nandina 下越 / hibiscus 涌现微越 /
 *   viburnum 宽幅的族内谱位〕）；开展端 > 标准锚 > 直立窄端序；
 * - 直立圆整谱系锁（slot-0 stemLean 5–13°：nandina 2–6° 直立窄带与
 *   hibiscus 5–14° 直立开张谱之间偏开张段〔探针回调终值——初值 3–9° 涌现
 *   w/h 0.63 失真〕+ stemCurve 0.34 拱曲）；
 * - 双卡分源字段可寻址（default 连续盛花绿叶同放 ∥ foliage 无花绿叶两卡源位
 *   在 config 中可寻址——preset 维槽外恒定）：切换表恰 default/foliage 两态；
 *   **两态包络恒 natural**（花相类 preset 经卡内容分源不改包络——契约 doc
 *   泛化句消费实证第五例；无 clipped〔裁定 4/6〕）；shearedSurface 两态零占位；
 *   **schema 封闭**（切换表无任何结构计数/候选数字段——双卡源 rng 消费恒等的
 *   结构性保证）；槽 profile 不含双形位；
 * - 互生复叶列卡域 Spec 对账（裁定 3）：卡宽域 = 0.04–0.07（真复叶连柄 5–11cm
 *   近 1:1 长轴侧的配对推断幅宽带——小卡档）逐位一致；卡长宽比 ⊆ [1.3, 1.9]
 *   （连柄长 ÷ 幅宽配对推断带中段——羽状复叶纵长读向）；**K = 7 奇数**（Mid
 *   掩码 j%2<1 下花位序 j = K−1 = 6 恒入选 = 花身份 Mid 延续的结构位——nandina
 *   K3 / hibiscus K9 同判例第三例）；簇半径与卡半宽共带（卡贴挂点）；
 * - 密度轴槽差量：密丛带 0.80–0.95（消费态密植树相）+ 账目存活率 ∈ (0,1] +
 *   簇距换算档全槽 ⊆ [0.10, 0.14]（小卡簇尺度换算带）；
 * - 枝干色组：嫩端红紫与老端褐两色恒定且互异（三段谱两端——**中段绿归色锚
 *   表第三段承载，不进 profile 两字段**：契约 stemMaterial 两色结构的纯消费
 *   组织，裁定 4）；
 * - **色锚单源 DAG（十四键冻结表——含合并对账上栽 newLeaf）**：leaf + newLeaf
 *   + 花谱四端点红/粉/白稀/紫 + 蕊黄 stamen + 皮三段谱 stemYoung/stemGreen/
 *   stemBrown + crown 双行 blossom/foliage + twig/oldStem；twig/oldStem/
 *   stemYoung/stemBrown = 槽 profile stemMaterial 单源再导出（DAG 上游一致
 *   性）；三段谱三色互异；叶绿与族内六常绿/观花成员绿底逐位互异（同绿对教训
 *   锁）；newLeaf 红紫端结构（R>G 且 ≠ leaf——新叶红紫 NC State + P1）；
 *   花谱四端点结构合法性（白端最亮、红端 R−G 最大〔主读向「月月红」名锚〕、
 *   紫端 B−R 最大、四端点互异）；crown 双行互异（卡序反转第二例的冠色双行
 *   需求）。
 */
import { describe, expect, it } from 'vitest';
import {
  ROSA_CARD_PRESETS,
  ROSA_PRESET_COLOR_ANCHORS,
  ROSA_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/rosa/rosaShapeProfile';
import type { ShrubShapeProfile } from '../../../../src/runtime/procedural/tree/shrub/shrubShapeProfile';

const SLOT_NAMES = ['标准', '直立窄端', '开展宽端', '偏丛', '小体量', '大体量', '疏朗', '丰满'] as const;

/** 枝级展开：branches[0] = 基干数；逐级 × childPlan[i].ts.length（首过渡 = 干→L1
 *  ——**4 级链**：branches = [干, L1, L2, L3, L4]） */
function levelBranches(p: ShrubShapeProfile): number[] {
  const counts: number[] = [p.basalStemCount];
  for (const plan of p.childPlan) {
    counts.push(counts[counts.length - 1]! * plan.ts.length);
  }
  return counts;
}

/** 皮面数 = 基盖（per 干 stems.radial）+ 基干管面（干数×radial×segs×2）+ 逐级枝管面
 *  （枝数×radial×segs×2）——多干基盘的拓扑展开口径（branches[i+1] 对 levels[i]） */
function skinFaces(p: ShrubShapeProfile, branches: number[]): number {
  let total = p.basalStemCount * p.stems.radial;
  total += p.basalStemCount * p.stems.radial * p.stems.segs * 2;
  p.levels.forEach((level, i) => {
    total += branches[i + 1]! * level.radial * level.segs * 2;
  });
  return total;
}

/** 簇位数 = 次末级（L3）枝数×clustersL3 + 末级（L4）枝数×clustersL4（末两级
 *  挂簇——4 级链下末两级 = L3/L4：branches[3] → clustersL3 / branches[4] →
 *  clustersL4 的实例映射） */
function clusterSites(p: ShrubShapeProfile, branches: number[]): number {
  return branches[3]! * p.clustersL3 + branches[4]! * p.clustersL4;
}

/** 契约槽 profile 侧 35 扁平字段清单（9 接口 51 声明属性中的三个 extends 组——
 *  ShrubClumpProfile 11 + ShrubEnvelopeProfile 5 + ShrubFoliageProfile 19） */
const FLAT_FIELDS = [
  // ShrubClumpProfile（11）
  'heightDomain', 'basalStemCount', 'basalOriginRadius', 'stemLeanMin', 'stemLeanSpan',
  'stemCurve', 'clumpCenterHeight', 'branchDensityFloor', 'clumpAsymmetry',
  'stemRankLength', 'stemRankRadius',
  // ShrubEnvelopeProfile（5）
  'envelopeWidthRatio', 'envelopeTopBias', 'envelopeShellStart', 'envelopeCoreStart',
  'envelopeCoreFloor',
  // ShrubFoliageProfile（19）
  'canopyDensity', 'cardKeepRatio', 'channelRadius', 'channelLengthRatio',
  'clustersL3', 'clustersL4', 'clusterInnerStartL3', 'clusterInnerStartL4',
  'clusterRadiusMin', 'clusterRadiusSpan', 'clusterRadiusScaleL3',
  'clusterRadiusLengthCap', 'clusterMinSeparation', 'clusterLeavesL3',
  'clusterLeavesL4', 'leafWidthMin', 'leafWidthSpan', 'leafAspectMin', 'leafAspectSpan',
] as const;

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

describe('51/51 纯消费核对（契约定稿后第四例——9 接口 51 声明属性逐位可寻址，零字段增删）', () => {
  it('槽 profile 侧 46：35 扁平字段恰集 + stemMaterial 2 + stems 3 + levels 逐项 4 + childPlan 逐项 2（4 级链）', () => {
    const anchor = ROSA_SHAPE_PROFILES[0]!;
    const keys = Object.keys(anchor);
    // 39 顶层键 = 35 扁平 + 4 嵌套组引用（stemMaterial / stems / levels / childPlan）
    expect(keys.length, 'slot-0 顶层键数应 = 39（35 扁平 + 4 组）').toBe(39);
    const flat = keys.filter((k) => !['stemMaterial', 'stems', 'levels', 'childPlan'].includes(k));
    expect([...flat].sort(), '35 扁平字段应与契约三 extends 组字段名恰集一致（零增删/改名）').toEqual(
      [...FLAT_FIELDS].sort(),
    );
    expect(Object.keys(anchor.stemMaterial).sort(), 'stemMaterial 应恰 2 键（twigColor/oldStemColor）').toEqual(
      ['oldStemColor', 'twigColor'],
    );
    expect(Object.keys(anchor.stems).sort(), 'stems 应恰 3 键（radial/segs/wander）').toEqual(
      ['radial', 'segs', 'wander'],
    );
    for (const level of anchor.levels) {
      expect(Object.keys(level).sort(), 'levels 逐项应恰 4 键（radial/segs/wander/arch）').toEqual(
        ['arch', 'radial', 'segs', 'wander'],
      );
    }
    for (const plan of anchor.childPlan) {
      expect(Object.keys(plan).sort(), 'childPlan 逐项应恰 2 键（ts/phaseStep）').toEqual(
        ['phaseStep', 'ts'],
      );
    }
    // 46 = 35 扁平 + stemMaterial 2 + stems 3 + levels 单条目 4 键 + childPlan 单条目
    // 2 键（契约 ShrubShapeProfile 槽侧声明属性全消费——键位口径非出现次数）
    const consumed = flat.length + 2 + 3 + 4 + 2;
    expect(consumed, '槽 profile 侧消费属性计应 = 46').toBe(46);
  });

  it('preset 维 5：切换表 2 键 + 剪切面 3 键（合计 51 = 46 + 5）', () => {
    for (const id of ['default', 'foliage'] as const) {
      const sw = ROSA_CARD_PRESETS[id];
      expect(Object.keys(sw).sort(), `${id} 切换表应恰 2 键`).toEqual(['envelopeType', 'shearedSurface']);
      expect(Object.keys(sw.shearedSurface).sort(), `${id} 剪切面组应恰 3 键`).toEqual(
        ['shearCenterRatio', 'shearFuzz', 'shearRadiusRatio'],
      );
    }
    expect(46 + 5, '契约 9 接口 51 声明属性全消费').toBe(51);
  });
});

describe('拓扑展开与算术摘要一致性（模块头账目 vs 数据行——笔误拦截；4 级链族默认）', () => {
  it('枝级 [5,10,20,40,80]、簇位 360、卡候选 2520、皮面 2650、High 结构性上限 7690 ≤ 灌木带 20000', () => {
    const anchor = ROSA_SHAPE_PROFILES[0]!;
    const branches = levelBranches(anchor);
    expect(branches, 'childPlan×basalStemCount 展开应与模块头摘要一致（5 干 × 2/2/2/2——4 级链）').toEqual([
      5, 10, 20, 40, 80,
    ]);
    const sites = clusterSites(anchor, branches);
    expect(sites, '簇位数应与模块头摘要一致（L3 40×3 + L4 80×3——末两级挂簇）').toBe(360);
    // K = 双卡分源共用候选数：L3/L4 每簇卡候选必须相等（「同槽同消费次数」的卡源间恒等面）
    expect(anchor.clusterLeavesL3, 'K 应 L3/L4 相等（双卡分源共用候选流）').toBe(anchor.clusterLeavesL4);
    const candidates = sites * anchor.clusterLeavesL3;
    expect(candidates, '卡候选总数应与模块头摘要一致（360×K=7——双卡分源共用）').toBe(2520);
    const faces = skinFaces(anchor, branches);
    expect(faces, '皮面数应与模块头摘要一致（基盖 per 干 5×6 + 管面和——segs 5 体量档）').toBe(2650);
    const worstCaseHigh = faces + candidates * 2;
    expect(worstCaseHigh, 'High 总面结构性上限（皮 + 候选×2，100% 存活最坏情形）应与模块头摘要一致').toBe(7690);
    expect(worstCaseHigh, '结构性上限应 ≤ 灌木 LOD 带 High 20000（§5.2 灌木行——实测锁定归 3a/3c）').toBeLessThanOrEqual(20000);
  });

  it('4 级链锁（「小枝粗壮」自由分枝——vs nandina 2 级短链的谱系差分）：全槽 levels = childPlan = 4 级', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = ROSA_SHAPE_PROFILES[slot]!;
      expect(p.levels.length, `slot-${slot} levels 应 = 4（4 级链族默认）`).toBe(4);
      expect(p.childPlan.length, `slot-${slot} childPlan 应 = levels 级数（4）`).toBe(p.levels.length);
    }
  });

  it('childPlan 不变式：ts 升序 + 末位 1.0（延伸延续枝）+ phaseStep = 黄金角互生螺旋（非对生 π）；首过渡 ts = 0.30 中下位（直立圆整密丛下段带）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = ROSA_SHAPE_PROFILES[slot]!;
      for (const plan of p.childPlan) {
        const sorted = [...plan.ts].sort((a, b) => a - b);
        expect(plan.ts, `slot-${slot} ts 应升序`).toEqual(sorted);
        expect(plan.ts[plan.ts.length - 1]!, `slot-${slot} ts 末位应 = 1.0（延伸延续枝）`).toBe(1);
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 > 0`).toBeGreaterThan(0);
        // 互生螺旋方位律：黄金角 ≈ 137.5° 步进（蔷薇属「叶互生」FRPS 属级——互生
        // 第四成员 vs euonymus/viburnum π 对生二列）
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 = 黄金角 π(3−√5)（互生叶序级内方位律）`).toBeCloseTo(GOLDEN_ANGLE, 10);
        expect(Math.abs(plan.phaseStep - Math.PI), `slot-${slot} phaseStep 应非 π（互生 vs 对生差分）`).toBeGreaterThan(0.5);
      }
      // 首过渡中下位 = 干→L1 直立圆整密丛下段带（族谱系：euonymus 0.14–0.18 近地面
      // ↔ hibiscus 0.38 vase 上中位——本例 0.30 中下位：直立丛生中下段分枝 + 密生
      // 地板 0.44 共构圆整满丛下段）
      expect(p.childPlan[0]!.ts[0]!, '首过渡 ts 首值应为中下位（≥ 0.20——高于 euonymus 近地面密丛段）').toBeGreaterThanOrEqual(0.2);
      expect(p.childPlan[0]!.ts[0]!, '首过渡 ts 首值应为中下位（< 0.35——低于 hibiscus vase 上中位的谱系差分）').toBeLessThan(0.35);
    }
    expect(ROSA_SHAPE_PROFILES[0]!.childPlan[0]!.ts[0]!, 'slot-0 首过渡 ts 应 = 0.30（模块头摘要）').toBeCloseTo(0.3, 10);
  });
});

describe('结构计数跨槽恒等（伪差异禁止——配置侧锁）', () => {
  it('8 槽结构计数类字段 / 叶身份类 / stemRank 数组长度逐位同 slot-0；canopyDensity ≤ 1', () => {
    const anchor = ROSA_SHAPE_PROFILES[0]!;
    expect(ROSA_SHAPE_PROFILES).toHaveLength(8);
    for (let slot = 1; slot < 8; slot++) {
      const p = ROSA_SHAPE_PROFILES[slot]!;
      // 结构计数类（改值即改皮面数 / rng 消费次数——槽间禁改）
      expect(p.basalStemCount, `slot-${slot} basalStemCount`).toBe(anchor.basalStemCount);
      expect(p.stems.radial, `slot-${slot} stems.radial`).toBe(anchor.stems.radial);
      expect(p.stems.segs, `slot-${slot} stems.segs`).toBe(anchor.stems.segs);
      expect(p.clustersL3, `slot-${slot} clustersL3`).toBe(anchor.clustersL3);
      expect(p.clustersL4, `slot-${slot} clustersL4`).toBe(anchor.clustersL4);
      expect(p.clusterLeavesL3, `slot-${slot} clusterLeavesL3（K——槽间卡源间双恒等）`).toBe(anchor.clusterLeavesL3);
      expect(p.clusterLeavesL4, `slot-${slot} clusterLeavesL4`).toBe(anchor.clusterLeavesL4);
      expect(
        p.levels.map((l) => `${l.radial}/${l.segs}`),
        `slot-${slot} levels radial/segs`,
      ).toEqual(anchor.levels.map((l) => `${l.radial}/${l.segs}`));
      expect(p.childPlan, `slot-${slot} childPlan`).toEqual(anchor.childPlan);
      // stemRank 数组长度恒等（值 = 连续可差量——偏丛槽 3 覆写）
      expect(p.stemRankLength.length, `slot-${slot} stemRankLength 长度`).toBe(anchor.basalStemCount);
      expect(p.stemRankRadius.length, `slot-${slot} stemRankRadius 长度`).toBe(anchor.basalStemCount);
      // 叶身份（复叶卡尺寸/长宽比域槽间不动——1 卡 = 1 奇数羽状复叶整叶）
      expect(p.leafWidthMin, `slot-${slot} leafWidthMin`).toBe(anchor.leafWidthMin);
      expect(p.leafWidthSpan, `slot-${slot} leafWidthSpan`).toBe(anchor.leafWidthSpan);
      expect(p.leafAspectMin, `slot-${slot} leafAspectMin`).toBe(anchor.leafAspectMin);
      expect(p.leafAspectSpan, `slot-${slot} leafAspectSpan`).toBe(anchor.leafAspectSpan);
      // 枝干色组槽间恒等（身份）
      expect(p.stemMaterial, `slot-${slot} stemMaterial 应 spread 继承 slot-0`).toEqual(anchor.stemMaterial);
      // 消费端 Math.min(1,·) 截断——>1 为无效值禁出现
      expect(p.canopyDensity, `slot-${slot} canopyDensity 应 ≤ 1`).toBeLessThanOrEqual(1);
    }
  });

  it('拓扑展开逐槽复算：8 槽皮面全部 2650、枝级 [5,10,20,40,80]（恒等的公式面验证）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = ROSA_SHAPE_PROFILES[slot]!;
      expect(levelBranches(p), `slot-${slot} ${SLOT_NAMES[slot]} 枝级应恒等`).toEqual([5, 10, 20, 40, 80]);
      expect(skinFaces(p, levelBranches(p)), `slot-${slot} ${SLOT_NAMES[slot]} 皮面数应恒等`).toBe(2650);
    }
  });

  it('直立圆整谱系锁（「直立灌木」三源 + 枝条拱曲 P1/Bean’s——探针回调终值）：slot-0 stemLean 5–13°（nandina 2–6° 直立窄带与 hibiscus 5–14° 直立开张谱之间偏开张段）+ stemCurve 0.34 拱曲', () => {
    const p = ROSA_SHAPE_PROFILES[0]!;
    expect(p.stemLeanMin, 'slot-0 干倾角下限应 = 5°（直立圆整谱工程定档——初值 3° 涌现 w/h 0.63 失真回调）').toBeCloseTo(5, 10);
    expect(p.stemLeanMin + p.stemLeanSpan, 'slot-0 干倾角域上界应 = 13°（谱系偏开张段——散布混合）').toBeCloseTo(13, 10);
    expect(p.stemCurve, 'slot-0 干外拱应 = 0.34（拱曲显著档——初值 0.22 涌现 w/h 0.63 失真加深一档）').toBeCloseTo(0.34, 10);
    // 谱系对位：直立端收 / 开张端放（干姿物理轴跨槽展开）
    const s1 = ROSA_SHAPE_PROFILES[1]!;
    expect(s1.stemLeanMin + s1.stemLeanSpan, 'slot-1 直立窄端域上界应 < slot-0').toBeLessThan(13);
    const s2 = ROSA_SHAPE_PROFILES[2]!;
    expect(s2.stemLeanMin, 'slot-2 开展端域下限应 > slot-0').toBeGreaterThan(5);
  });
});

describe('heightDomain 消费主档断言（Step 1 裁定 7——体量差异轴）', () => {
  it('8 槽域 ⊆ 消费主档 [1.0, 2.0]m（高 1–2m FRPS＝FOC「直立灌木，高1-2米 / Shrubs erect, 1–2 m tall」双志书逐字同）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const [min, span] = ROSA_SHAPE_PROFILES[slot]!.heightDomain;
      expect(span, `slot-${slot} span 应 > 0`).toBeGreaterThan(0);
      expect(min, `slot-${slot} 域下限应 ≥ 消费主档 1.0（1m 志书带下界）`).toBeGreaterThanOrEqual(1.0);
      expect(min + span, `slot-${slot} 域上限应 ≤ 消费主档 2.0（2m 志书带上界——NC State 6–8ft 栽培老株语境收录 slot-5 上段）`).toBeLessThanOrEqual(2.0);
    }
  });

  it('slot-0 域中值 = 锚 1.5m（消费主档中位段——M8 主机位档 1.5m×5.4 ≈ 8m，裁定 7）', () => {
    const [min, span] = ROSA_SHAPE_PROFILES[0]!.heightDomain;
    expect(min + span / 2, 'slot-0 锚应 = 1.5').toBeCloseTo(1.5, 10);
  });

  it('体量轴槽分离：slot-4（小体量）域上界 < slot-0 域下界 < slot-5（大体量）域下界——涌现域互不重叠', () => {
    const s4 = ROSA_SHAPE_PROFILES[4]!.heightDomain;
    const s0 = ROSA_SHAPE_PROFILES[0]!.heightDomain;
    const s5 = ROSA_SHAPE_PROFILES[5]!.heightDomain;
    expect(s4[0] + s4[1], 'slot-4 域上界应 < slot-0 域下界').toBeLessThan(s0[0]);
    expect(s0[0], 'slot-0 域下界应 < slot-5 域下界').toBeLessThan(s5[0]);
  });
});

describe('w/h 本资产裁定谱带锁 [0.90, 1.25]（Step 1 裁定 7——宽幅端微越族带记档）', () => {
  it('8 槽冠幅比 ⊆ [0.90, 1.25]（NC State 等高宽 1.8–2.4 × 1.8–2.4m 的 w/h ≈ 1.0 主锚 + 体量域配宽幅端谱补全——本资产裁定谱）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const w = ROSA_SHAPE_PROFILES[slot]!.envelopeWidthRatio;
      expect(w, `slot-${slot} 冠幅比应 ≥ 0.90（裁定谱下界——直立主相极端端）`).toBeGreaterThanOrEqual(0.9);
      expect(w, `slot-${slot} 冠幅比应 ≤ 1.25（裁定谱上界——开展散丛极端个体）`).toBeLessThanOrEqual(1.25);
    }
  });

  it('圆整等宽主锚：slot-0 = 0.98；开展端 > 标准锚 > 直立窄端序（冠形轴槽内展开）', () => {
    expect(ROSA_SHAPE_PROFILES[0]!.envelopeWidthRatio, 'slot-0 主锚应 = 0.98（rounded 等高宽带内中位偏内）').toBeCloseTo(0.98, 10);
    expect(ROSA_SHAPE_PROFILES[2]!.envelopeWidthRatio, 'slot-2 开展端应 > slot-0').toBeGreaterThan(
      ROSA_SHAPE_PROFILES[0]!.envelopeWidthRatio,
    );
    expect(ROSA_SHAPE_PROFILES[0]!.envelopeWidthRatio, 'slot-0 应 > slot-1 直立窄端').toBeGreaterThan(
      ROSA_SHAPE_PROFILES[1]!.envelopeWidthRatio,
    );
  });

  it('slot-2 宽幅端 1.25 微越族工程带 [0.74, 1.22] 上界 1.22 = 槽级记档（w/h 第六数据点宽端谱补全——归族门；族内首例配置面越带上端槽，仅此一槽）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const w = ROSA_SHAPE_PROFILES[slot]!.envelopeWidthRatio;
      if (slot === 2) continue;
      expect(w, `slot-${slot} 冠幅比应不越族工程带上界 1.22（微越仅 slot-2 一槽）`).toBeLessThanOrEqual(1.22);
    }
    expect(ROSA_SHAPE_PROFILES[2]!.envelopeWidthRatio, 'slot-2 开展端应 = 1.25（裁定谱上界 = 微越族带 1.22 的记档端）').toBeCloseTo(1.25, 10);
  });
});

describe('双卡分源字段断言（default 连续盛花绿叶同放 ∥ foliage 无花绿叶两卡源位在 config 中可寻址——preset 维槽外恒定）', () => {
  /** 切换表 schema 封闭清单——任何结构计数/候选数字段进表即红（双卡源 rng 消费恒等的结构性保证） */
  const SWITCH_SCHEMA = ['envelopeType', 'shearedSurface'] as const;
  const SHEAR_SCHEMA = ['shearCenterRatio', 'shearFuzz', 'shearRadiusRatio'] as const;

  it('切换表恰两态 default/foliage（卡序反转第二例——观花子域族内惯例），且 schema 封闭（无结构计数/候选数字段）', () => {
    expect(Object.keys(ROSA_CARD_PRESETS).sort()).toEqual(['default', 'foliage']);
    for (const id of ['default', 'foliage'] as const) {
      const sw = ROSA_CARD_PRESETS[id];
      expect(Object.keys(sw).sort(), `${id} 卡分源开关键应为封闭 schema（无结构计数字段）`).toEqual(
        [...SWITCH_SCHEMA].sort(),
      );
      expect(Object.keys(sw.shearedSurface).sort(), `${id} 剪切面组应为封闭 schema`).toEqual(
        [...SHEAR_SCHEMA].sort(),
      );
    }
  });

  it('两卡源包络恒 natural（花相类 preset 经卡内容分源不改包络——014.6 无 clipped〔裁定 4/6：绿篱修剪态归散布线〕）；剪切面两态零占位', () => {
    const def = ROSA_CARD_PRESETS.default;
    expect(def.envelopeType, 'default 包络类型应 = natural（连续盛花绿叶同放身份卡）').toBe('natural');
    const fol = ROSA_CARD_PRESETS.foliage;
    expect(fol.envelopeType, 'foliage 包络类型应恒 = natural（无花卡内容分源——envelopeType 开关不消费）').toBe('natural');
    for (const id of ['default', 'foliage'] as const) {
      const sw = ROSA_CARD_PRESETS[id];
      expect(sw.shearedSurface.shearRadiusRatio, `${id} 剪切面应零占位（专路不实现——shearedSurface 零占位同 natural 语义）`).toBe(0);
      expect(sw.shearedSurface.shearCenterRatio, `${id} 剪切球心比应零占位`).toBe(0);
      expect(sw.shearedSurface.shearFuzz, `${id} 剪切面微参差应零占位`).toBe(0);
    }
    // 包络逐字段相同 = 卡分源零包络差异的显式锁（default ∥ foliage 唯一差异 = 卡内容源〔3a/3b〕）
    expect(ROSA_CARD_PRESETS.foliage, 'foliage 与 default 包络位应逐字段相同（卡内容分源）').toEqual(
      ROSA_CARD_PRESETS.default,
    );
  });

  it('双形位不在槽 profile（preset 维槽外恒定——骨架/簇位/复叶位/花位候选生成不读 preset 的参数面锁）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = ROSA_SHAPE_PROFILES[slot]!;
      expect('envelopeType' in p, `slot-${slot} 槽 profile 不应含 envelopeType（preset 维）`).toBe(false);
      expect('shearedSurface' in p, `slot-${slot} 槽 profile 不应含 shearedSurface（preset 维）`).toBe(false);
    }
  });
});

describe('互生复叶列卡域与密度轴 Spec 对账（契约 leafWidth/leafAspect——双卡分源共用叶身份；裁定 3 nandina 先例承接）', () => {
  it('卡宽域 = 0.04–0.07（真复叶连柄长 5–11cm 近 1:1 长轴侧的配对推断幅宽带——小卡档）逐位一致；卡长宽比 ⊆ [1.3, 1.9]（连柄长 ÷ 幅宽 4–7cm 配对推断带中段——羽状复叶纵长主形）', () => {
    const p = ROSA_SHAPE_PROFILES[0]!;
    expect(p.leafWidthMin, '卡宽下限应 = 0.04（真复叶幅宽带下界——小卡档）').toBeCloseTo(0.04, 10);
    expect(p.leafWidthMin + p.leafWidthSpan, '卡宽上限应 = 0.07（euonymus 0.04–0.06 与 hibiscus 0.05–0.08 之间偏小——小卡档第二例）').toBeCloseTo(0.07, 10);
    // 卡内小叶 3–5 宽卵形羽列 + 锐锯齿 + 托叶耳状归 3b SDF（契约「真叶微观细节由 SDF 内部承载不进本域」）
    expect(p.leafAspectMin, '卡长宽比下限应 ≥ 1.3（配对推断带中段）').toBeGreaterThanOrEqual(1.3);
    expect(p.leafAspectMin + p.leafAspectSpan, '卡长宽比上限应 ≤ 1.9（羽状纵长带）').toBeLessThanOrEqual(1.9);
    expect(p.leafAspectSpan, '复叶卡长宽比非冻结（span > 0）').toBeGreaterThan(0);
    // 簇半径与卡尺度共带（卡贴挂点纪律：簇半径 ≈ 卡半宽 0.02–0.035 + 互生螺旋展开余量）
    expect(p.clusterRadiusMin, '簇半径下限应 ≥ 卡半宽下限（0.04/2——卡贴挂点）').toBeGreaterThanOrEqual(p.leafWidthMin / 2);
    expect(p.clusterRadiusMin + p.clusterRadiusSpan, '簇半径上限应 ≈ 卡半宽带外沿（0.085——小卡簇档）').toBeLessThanOrEqual(0.09);
  });

  it('K = 7 奇数（互生复叶列 + **花位 Mid 延续结构位**：Mid 掩码 j%2<1 下花位末位 j = K−1 = 6 恒入选——nandina K3 果卡 / hibiscus K9 花卡同判例第三例；vs euonymus K12 对列 / pittosporum K16 轮盘 / viburnum K8 对列）', () => {
    const p = ROSA_SHAPE_PROFILES[0]!;
    expect(p.clusterLeavesL3, 'K 应 = 7（小卡中位 + 奇数花位延续结构位）').toBe(7);
    expect(p.clusterLeavesL3 % 2, 'K 应为奇数（掩码 j%2<1 保持末位 j = K−1——花身份 Mid 延续）').toBe(1);
  });

  it('密度轴槽差量：密丛带 0.80–0.95（消费态密植树相 + 4–9 月连续盛花满树统计态）；slot-6 < slot-0 < slot-7', () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = ROSA_SHAPE_PROFILES[slot]!.canopyDensity;
      expect(d, `slot-${slot} canopyDensity 应落密丛带 [0.80, 0.95]（密植树相差分）`).toBeGreaterThanOrEqual(0.8);
      expect(d).toBeLessThanOrEqual(0.95);
      const keep = ROSA_SHAPE_PROFILES[slot]!.cardKeepRatio;
      expect(keep, `slot-${slot} 账目存活率应 ∈ (0, 1]`).toBeGreaterThan(0);
      expect(keep).toBeLessThanOrEqual(1);
    }
    expect(ROSA_SHAPE_PROFILES[6]!.canopyDensity, 'slot-6 疏端应 < slot-0').toBeLessThan(
      ROSA_SHAPE_PROFILES[0]!.canopyDensity,
    );
    expect(ROSA_SHAPE_PROFILES[0]!.canopyDensity, 'slot-0 应 < slot-7 密端').toBeLessThan(
      ROSA_SHAPE_PROFILES[7]!.canopyDensity,
    );
  });

  it('簇距换算档（簇尺度换算纪律——precedents/shrub.md）：slot-0 = 0.12 小卡换算定档；全槽 ⊆ [0.10, 0.14]；疏密相对覆写', () => {
    expect(ROSA_SHAPE_PROFILES[0]!.clusterMinSeparation, 'slot-0 簇距应 = 0.12（簇 nominal 半径 0.045–0.075 ≈ euonymus 有效档 2–3× 的小卡换算下调）').toBeCloseTo(0.12, 10);
    for (let slot = 0; slot < 8; slot++) {
      const sep = ROSA_SHAPE_PROFILES[slot]!.clusterMinSeparation;
      expect(sep, `slot-${slot} 簇距应 ≥ 0.10（密端收口下限）`).toBeGreaterThanOrEqual(0.1);
      expect(sep, `slot-${slot} 簇距应 ≤ 0.14（疏端覆写上限）`).toBeLessThanOrEqual(0.14);
    }
    expect(ROSA_SHAPE_PROFILES[6]!.clusterMinSeparation, 'slot-6 疏端簇距应 > slot-0').toBeGreaterThan(
      ROSA_SHAPE_PROFILES[0]!.clusterMinSeparation,
    );
    expect(ROSA_SHAPE_PROFILES[7]!.clusterMinSeparation, 'slot-7 密端簇距应 < slot-0').toBeLessThan(
      ROSA_SHAPE_PROFILES[0]!.clusterMinSeparation,
    );
  });

  it('枝干色组：嫩端红紫与老端褐两色恒定且互异（三段谱两端——「嫩茎红紫 → 绿 → 褐」NC State；**中段绿归色锚表 stemGreen 第三段承载不进本两字段**，裁定 4 枝龄门控第六式）', () => {
    const m = ROSA_SHAPE_PROFILES[0]!.stemMaterial;
    expect(m.twigColor, '嫩枝色应 > 0（sRGB hex——红紫端 0x8f4f5b）').toBeGreaterThan(0);
    expect(m.oldStemColor, '老干色应 > 0（sRGB hex——褐端 0x7d6a5e）').toBeGreaterThan(0);
    expect(m.twigColor, '嫩端红紫与老端褐应互异（枝龄梯度两端）').not.toBe(m.oldStemColor);
  });
});

describe('色锚单源 DAG（ROSA_PRESET_COLOR_ANCHORS 十四键——3b/3c/注册面 import 单源，禁手写十六进制散布）', () => {
  it('十四键冻结表（含合并对账上栽 newLeaf）：恰 leaf/newLeaf/flowerRed/flowerPink/flowerWhite/flowerPurple/stamen/stemYoung/stemGreen/stemBrown/crownBlossom/crownFoliage/twig/oldStem', () => {
    expect(Object.keys(ROSA_PRESET_COLOR_ANCHORS).sort()).toEqual(
      [
        'crownBlossom', 'crownFoliage', 'flowerPink', 'flowerPurple', 'flowerRed',
        'flowerWhite', 'leaf', 'newLeaf', 'oldStem', 'stamen', 'stemBrown',
        'stemGreen', 'stemYoung', 'twig',
      ],
    );
    for (const v of Object.values(ROSA_PRESET_COLOR_ANCHORS)) {
      expect(v, '色锚值应 > 0（sRGB hex）').toBeGreaterThan(0);
    }
  });

  it('twig/oldStem/stemYoung/stemBrown = 槽 profile stemMaterial 单源再导出（DAG 上游一致性——双源键同值同源）', () => {
    const m = ROSA_SHAPE_PROFILES[0]!.stemMaterial;
    expect(ROSA_PRESET_COLOR_ANCHORS.twig, 'twig 锚应 = profile stemMaterial.twigColor（单源无双写）').toBe(m.twigColor);
    expect(ROSA_PRESET_COLOR_ANCHORS.oldStem, 'oldStem 锚应 = profile stemMaterial.oldStemColor（单源无双写）').toBe(m.oldStemColor);
    expect(ROSA_PRESET_COLOR_ANCHORS.stemYoung, 'stemYoung 锚应 = profile stemMaterial.twigColor（与 twig 同值同源）').toBe(m.twigColor);
    expect(ROSA_PRESET_COLOR_ANCHORS.stemBrown, 'stemBrown 锚应 = profile stemMaterial.oldStemColor（与 oldStem 同值同源）').toBe(m.oldStemColor);
  });

  it('皮三段谱三色互异（嫩红紫 ↔ 中绿 ↔ 老褐——NC State 三段谱；中段绿 = 表内单源第三段，段点阈值归 3b）', () => {
    const a = ROSA_PRESET_COLOR_ANCHORS;
    expect(new Set([a.stemYoung, a.stemGreen, a.stemBrown]).size, '三段谱三色应互异').toBe(3);
  });

  it('叶上面暗绿与族内六成员绿底逐位互异（同绿对教训锁——euonymus 0x356844 / osmanthus 0x38683a / pittosporum 0x31623e / viburnum 0x2e5e40 / nandina 0x2c5a4c / hibiscus 0x3a6344）', () => {
    const leaf = ROSA_PRESET_COLOR_ANCHORS.leaf;
    expect(leaf, '≠ euonymus 0x356844（逐位）').not.toBe(0x356844);
    expect(leaf, '≠ osmanthus 0x38683a（逐位）').not.toBe(0x38683a);
    expect(leaf, '≠ pittosporum 0x31623e（逐位）').not.toBe(0x31623e);
    expect(leaf, '≠ viburnum 0x2e5e40（逐位）').not.toBe(0x2e5e40);
    expect(leaf, '≠ nandina 0x2c5a4c（逐位）').not.toBe(0x2c5a4c);
    expect(leaf, '≠ hibiscus 0x3a6344（逐位）').not.toBe(0x3a6344);
  });

  it('newLeaf 新叶红紫端（NC State "Young leaves are reddish purple" + P1 照片双问——合并对账上栽键）：R > G 红紫主相、与叶绿互异、与 stemYoung 红紫端互异（新叶/嫩茎同谱不同值）', () => {
    const a = ROSA_PRESET_COLOR_ANCHORS;
    const ch = (c: number, i: number) => (c >> (16 - i * 8)) & 0xff;
    expect(ch(a.newLeaf, 0), 'newLeaf R 应 > G（红紫主相——(131,65,78)）').toBeGreaterThan(ch(a.newLeaf, 1));
    expect(a.newLeaf, 'newLeaf 应 ≠ leaf（红紫新叶 vs 暗绿成熟叶）').not.toBe(a.leaf);
    expect(a.newLeaf, 'newLeaf 应 ≠ stemYoung（新叶端与嫩茎端同谱独立取值）').not.toBe(a.stemYoung);
  });

  it('花谱四端点结构合法性（红/粉/白稀/紫 FRPS＝FOC + 紫端）：白端全谱最亮、红端 R−G 最大（主读向——「月月红」名锚 + var. spontanea 单瓣红原始种端）、紫端 B−R 最大（紫调主相）、四端点互异', () => {
    const a = ROSA_PRESET_COLOR_ANCHORS;
    const ch = (c: number, i: number) => (c >> (16 - i * 8)) & 0xff;
    const lum = (c: number) => ch(c, 0) + ch(c, 1) + ch(c, 2);
    const four = [a.flowerRed, a.flowerPink, a.flowerWhite, a.flowerPurple] as const;
    // 四端点互异
    expect(new Set(four).size, '花谱四端点应互异').toBe(4);
    // 白端最亮（near-white 暖调）
    for (const c of [a.flowerRed, a.flowerPink, a.flowerPurple]) {
      expect(lum(a.flowerWhite), 'flowerWhite 应为全谱最亮端（Spec「白稀」低频端）').toBeGreaterThan(lum(c));
    }
    // 红端 R−G 最大（高饱和深红——default 谱主位）
    for (const c of [a.flowerWhite, a.flowerPink, a.flowerPurple]) {
      expect(ch(a.flowerRed, 0) - ch(a.flowerRed, 1), 'flowerRed R−G 应为四端最大（红主读向饱和端）').toBeGreaterThan(
        ch(c, 0) - ch(c, 1),
      );
    }
    // 紫端 B/G 通道比最大（紫调主相——蓝通道对绿通道优势度：红紫平衡端 (147,72,123)
    // 的 B>G 显著；vs 白端近中性 / 粉红端低紫调 / 红端 R 主相——FOC purple +
    // var. semperflorens 深紫端）
    for (const c of [a.flowerWhite, a.flowerPink, a.flowerRed]) {
      expect(ch(a.flowerPurple, 2) / ch(a.flowerPurple, 1), 'flowerPurple B/G 应为四端最大（红紫调主相——蓝对绿通道优势）').toBeGreaterThan(
        ch(c, 2) / ch(c, 1),
      );
    }
  });

  it('蕊黄与冠色双行：stamen 明黄端独立（P2 双问中央黄蕊群——半重瓣蕊心残存）；crownBlossom ≠ crownFoliage（卡序反转第二例的冠色双行需求——hibiscus 单 crownBlossom 键扩展）', () => {
    const a = ROSA_PRESET_COLOR_ANCHORS;
    const ch = (c: number, i: number) => (c >> (16 - i * 8)) & 0xff;
    const lum = (c: number) => ch(c, 0) + ch(c, 1) + ch(c, 2);
    expect(lum(a.stamen), 'stamen 应为高亮端（明黄 (230,195,77)——蕊心域色）').toBeGreaterThanOrEqual(470);
    expect(ch(a.stamen, 0) + ch(a.stamen, 1), 'stamen R+G 应显著高于 B（黄色主相）').toBeGreaterThan(
      2 * ch(a.stamen, 2),
    );
    expect(a.crownBlossom, 'crownBlossom（远距红调混相）应 ≠ crownFoliage（远距叶绿提亮）').not.toBe(a.crownFoliage);
  });
});
