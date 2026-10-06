/**
 * tests/runtime/procedural/tree/nandinaShapeSlots.test.ts —— 南天竹 8 槽形态
 * 向量表参数面自检测试（T014.4 Step 2——分件组织对称 euonymus/pittosporum/
 * viburnum ShapeSlots 先例；**本文件 = 参数面自检**：51 字段核对 + 模块头算术
 * 摘要 vs 数据行一致性 + 拓扑展开（皮面数等）+ heightDomain 消费主档 + **w/h
 * 越带锁 [0.60, 1.25]**（任务书裁定 5）+ 双卡分源 schema 封闭 + 色锚单源
 * DAG——tree workflow §Step 2 纪律，拦截笔误类缺陷〔012.1 childPlan 笔误实证〕。
 * 几何构建类断言〔皮面实测 / 确定性双建 / 资产路由一致 / 槽间真实差异 / 双卡
 * 分源 rng 恒等涌现面〕归 Step 3a 的 Structure / Lod 分件——几何尚不存在，本
 * 文件零几何依赖。
 *
 * 覆盖（零 mock——纯配置断言，NANDINA_SHAPE_PROFILES 八槽 + NANDINA_CARD_
 * PRESETS 双卡分源切换表 + NANDINA_PRESET_COLOR_ANCHORS 色锚 = config 雏形的
 * 参数面锁）：
 * - **51/51 纯消费核对（第三例续证——定稿稳定性）**：契约 9 接口 51 声明属性
 *   逐位可寻址（槽 profile 侧 46 = 35 扁平 + stemMaterial 2 + stems 3 +
 *   levels 4 + childPlan 2；preset 维 5 = envelopeType + shearedSurface +
 *   剪切面 3）——零字段增删/改名的配置侧锁；
 * - 拓扑展开一致性（**levels 短链 2 级实例映射**——「少分枝」= 分枝级退化）：
 *   childPlan×basalStemCount 展开枝级 [6, 12, 36]（干→L1 上部分枝位 2 叉 +
 *   L1→L2 上冠细分 3 叉）、簇位 144（**2 级短链下末两级 = L1/L2**：L1 12×3 +
 *   L2 36×3——clustersL3 承次末级 L1 / clustersL4 承末级 L2）、卡候选 432
 *   （双卡分源共用 K=3 互生稀排）、皮面 1116（基盖 per 干 + 管面公式复算）
 *   ——与模块头算术摘要逐项一致；High 总面结构性上限 1980 ≤ 灌木候选带 20000
 *   （100% 存活最坏情形——双卡分源共享同一结构性保证，不依赖实测；**预算带
 *   第四数据点预记**：卡面积 10–14× 先例 ⇒ 计数结构性下移记档归族门）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：basalStemCount、stems/levels
 *   radial/segs、childPlan、簇位数、每簇卡候选 K、stemRank 数组长度与叶身份类
 *   （复叶卡尺寸/长宽比域、stemMaterial）逐位同 slot-0；canopyDensity ≤ 1；
 *   childPlan 不变式（ts 升序 + 末位 1.0 延伸枝 + phaseStep = 黄金角互生螺旋
 *   ——pittosporum 同式第二成员；**首过渡 ts ≥ 0.40 高位**〔上部分枝位——cane
 *   下部裸茎读向，vs 族先例 < 0.3 近地面档的实例反转记档〕）；
 * - heightDomain 消费主档（Step 1 裁定 5）：8 槽域 ⊆ [1.0, 2.0]m 消费主档
 *   ⊂ NC State [0.9, 2.4]（种锚 1–3m 上端与矮型变体域外记档）；slot-0 域
 *   中值 = 锚 1.4（P4+P1/P3 照片消费态带中位）；体量轴槽分离（slot-4 域上界
 *   < slot-0 域下界 < slot-5 域下界）；
 * - **w/h 越带锁 [0.60, 1.25]**（裁定 5——w/h 工程带族普适性首证伪点）：8 槽
 *   冠幅比 ⊆ [0.60, 1.25]；slot-1 直立窄端 0.62 < 族工程带下界 0.74（越带
 *   记档——NC State 高>宽 Verified 现实身份优先不回调，归族门重估 w/h 带）；
 *   开展端 > 标准锚 > 直立窄端序；
 * - **裸茎身份反转锁**（「上部叶冠 + 下部裸茎」二段剪影——族先例密生地板
 *   0.55–0.62 高位的实例反转）：8 槽 branchDensityFloor ≤ 0.30 + 挂点律
 *   clusterInnerStartL3/L4 全 ≥ 0.50/0.55（族内最高位聚上部——「集生于茎
 *   的上部」[1]）+ 首过渡 ts ≥ 0.40 三位共构；
 * - 双卡分源字段可寻址（default 常绿深绿疏朗丛 ∥ autumn 红叶红果同窗两卡源
 *   位在 config 中可寻址——preset 维槽外恒定）：切换表恰 default/autumn 两态；
 *   **两态包络恒 natural**（季相/花果类 preset 经卡内容分源不改包络——契约
 *   ShrubEnvelopeSwitch doc 泛化句 014.2 消费实证第三例；无 clipped——裁定 6）；
 *   shearedSurface 两态零占位；**schema 封闭**（切换表无任何结构计数/候选数
 *   字段——双卡源 rng 消费恒等的结构性保证）；槽 profile 不含双形位；
 * - 复叶卡域 Spec 对账（裁定 1——族内首例复叶 + 最大卡档）：卡宽域 = 0.30–
 *   0.45（整叶 30–50cm 三源近 1:1 映射）逐位一致；卡长宽比 ⊆ [0.70, 0.90]
 *   全 < 1.0（**平展伞形宽>长——族内首例 sub-1.0 带**，P2 照片承重）；K = 3
 *   （koe 复叶大卡互生稀排合并抽象同型）；簇半径与卡半宽共带（卡贴挂点）；
 * - 密度轴槽差量：疏朗带 0.76–0.92（airy 双问 + Erect——**族内首例 sub-0.9
 *   密度带**）+ 账目存活率 ∈ (0,1] + **簇距换算档**（slot-0 0.28 > pittosporum
 *   终值 0.16——簇半径 0.16–0.22 大尺度换算上调，precedents/shrub.md 纪律；
 *   全槽 ⊆ [0.20, 0.40] 大卡换算带）；
 * - 枝干色组：幼枝红端与老干灰端两色恒定且互异（两段谱系——FRPS 幼枝红
 *   双源 ↔ 老后呈灰色单源记档）；
 * - **色锚单源 DAG**（本资产色锚单源在 profile——3b/3c/注册面 import 消费）：
 *   六键冻结（leaf/autumn/fruit/crownAutumn/twig/oldStem）；twig/oldStem =
 *   槽 profile stemMaterial 单源再导出（DAG 上游一致性）；叶深绿与族内四
 *   常绿成员绿底逐位互异（同绿对教训锁：euonymus 0x356844 / osmanthus
 *   0x38683a / pittosporum 0x31623e / viburnum 0x2e5e40）；autumn 红紫端与
 *   fruit 鲜红端互异且 fruit 更亮更红（purple-red vs bright red 谱系差分）；
 *   crownAutumn 混相合法性（R 通道 > leaf〔红移〕+ G 通道 > autumn〔绿叶
 *   保留〕+ R 通道 < fruit〔不亮于果〕——65:25:10 派生结构）。
 */
import { describe, expect, it } from 'vitest';
import {
  NANDINA_CARD_PRESETS,
  NANDINA_PRESET_COLOR_ANCHORS,
  NANDINA_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/nandina/nandinaShapeProfile';
import type { ShrubShapeProfile } from '../../../../src/runtime/procedural/tree/shrub/shrubShapeProfile';

const SLOT_NAMES = ['标准', '直立窄端', '开展宽端', '偏丛', '小体量', '大体量', '疏朗', '丰满'] as const;

/** 枝级展开：branches[0] = 基干数；逐级 × childPlan[i].ts.length（首过渡 = 干→L1
 *  ——**2 级短链**：branches = [干, L1, L2]） */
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

/** 簇位数 = 次末级（L1）枝数×clustersL3 + 末级（L2）枝数×clustersL4（末两级
 *  挂簇——**2 级短链下末两级 = L1/L2**：branches[1] → clustersL3 / branches[2]
 *  → clustersL4 的实例映射） */
function clusterSites(p: ShrubShapeProfile, branches: number[]): number {
  return branches[1]! * p.clustersL3 + branches[2]! * p.clustersL4;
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

describe('51/51 纯消费核对（契约定稿第三例续证——9 接口 51 声明属性逐位可寻址，零字段增删）', () => {
  it('槽 profile 侧 46：35 扁平字段恰集 + stemMaterial 2 + stems 3 + levels 逐项 4 + childPlan 逐项 2', () => {
    const anchor = NANDINA_SHAPE_PROFILES[0]!;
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
    // 46 = 35 扁平 + 2 + 3 + 4 + 2（契约 ShrubShapeProfile 槽侧声明属性全消费）
    const consumed = flat.length + 2 + 3 + 4 * 1 + 2 * 1;
    expect(consumed, '槽 profile 侧消费属性计应 = 46').toBe(46);
  });

  it('preset 维 5：切换表 2 键 + 剪切面 3 键（合计 51 = 46 + 5）', () => {
    for (const id of ['default', 'autumn'] as const) {
      const sw = NANDINA_CARD_PRESETS[id];
      expect(Object.keys(sw).sort(), `${id} 切换表应恰 2 键`).toEqual(['envelopeType', 'shearedSurface']);
      expect(Object.keys(sw.shearedSurface).sort(), `${id} 剪切面组应恰 3 键`).toEqual(
        ['shearCenterRatio', 'shearFuzz', 'shearRadiusRatio'],
      );
    }
    expect(46 + 5, '契约 9 接口 51 声明属性全消费').toBe(51);
  });
});

describe('拓扑展开与算术摘要一致性（模块头账目 vs 数据行——笔误拦截；levels 短链 2 级）', () => {
  it('枝级 [6,12,36]、簇位 144、卡候选 432、皮面 1116、High 结构性上限 1980 ≤ 灌木候选带 20000', () => {
    const anchor = NANDINA_SHAPE_PROFILES[0]!;
    const branches = levelBranches(anchor);
    expect(branches, 'childPlan×basalStemCount 展开应与模块头摘要一致（6 干 × 2/3 叉——2 级短链）').toEqual([
      6, 12, 36,
    ]);
    const sites = clusterSites(anchor, branches);
    expect(sites, '簇位数应与模块头摘要一致（L1 12×3 + L2 36×3——2 级短链末两级 = L1/L2）').toBe(144);
    // K = 双卡分源共用候选数：L3/L4 每簇卡候选必须相等（「同槽同消费次数」的卡源间恒等面）
    expect(anchor.clusterLeavesL3, 'K 应 L3/L4 相等（双卡分源共用候选流）').toBe(anchor.clusterLeavesL4);
    const candidates = sites * anchor.clusterLeavesL3;
    expect(candidates, '卡候选总数应与模块头摘要一致（144×K=3——双卡分源共用）').toBe(432);
    const faces = skinFaces(anchor, branches);
    expect(faces, '皮面数应与模块头摘要一致（基盖 per 干 6×6 + 管面和——segs 5 干加长档）').toBe(1116);
    const worstCaseHigh = faces + candidates * 2;
    expect(worstCaseHigh, 'High 总面结构性上限（皮 + 候选×2，100% 存活最坏情形）应与模块头摘要一致').toBe(1980);
    expect(worstCaseHigh, '结构性上限应 ≤ 灌木 LOD 候选带 High 20000（§5.2 灌木行——实测锁定归 3a/3c；计数结构性下移记档归族门）').toBeLessThanOrEqual(20000);
  });

  it('levels 短链锁（裁定 10——「少分枝」= 分枝级退化）：全槽 levels = childPlan = 2 级（族先例 4 级链的实例退化）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = NANDINA_SHAPE_PROFILES[slot]!;
      expect(p.levels.length, `slot-${slot} levels 应 = 2（短链实例口径）`).toBe(2);
      expect(p.childPlan.length, `slot-${slot} childPlan 应 = levels 级数（2）`).toBe(p.levels.length);
    }
  });

  it('childPlan 不变式：ts 升序 + 末位 1.0（延伸延续枝）+ phaseStep = 黄金角互生螺旋（非对生 π）；首过渡 ts ≥ 0.40 高位（上部分枝位）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = NANDINA_SHAPE_PROFILES[slot]!;
      for (const plan of p.childPlan) {
        const sorted = [...plan.ts].sort((a, b) => a - b);
        expect(plan.ts, `slot-${slot} ts 应升序`).toEqual(sorted);
        expect(plan.ts[plan.ts.length - 1]!, `slot-${slot} ts 末位应 = 1.0（延伸延续枝）`).toBe(1);
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 > 0`).toBeGreaterThan(0);
        // 互生螺旋方位律：黄金角 ≈ 137.5° 步进（「叶互生」[1][2][5]——pittosporum 同式第二成员
        // vs euonymus/viburnum π 对生二列——族内叶序谱）
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 = 黄金角 π(3−√5)（互生叶序级内方位律）`).toBeCloseTo(GOLDEN_ANGLE, 10);
        expect(Math.abs(plan.phaseStep - Math.PI), `slot-${slot} phaseStep 应非 π（互生 vs 对生差分）`).toBeGreaterThan(0.5);
      }
      // 首过渡高位 = 干→L1 上部分枝位（cane 下部裸茎——「集生于茎的上部」[1] + P1/P2 双问；
      // vs 族先例 < 0.3 近地面档的实例反转——裸茎身份由 branchDensityFloor 低端承载，零契约缺口）
      expect(p.childPlan[0]!.ts[0]!, '首过渡 ts 首值应为高位（≥ 0.40 上部分枝——cane 裸茎读向）').toBeGreaterThanOrEqual(0.4);
    }
  });
});

describe('结构计数跨槽恒等（伪差异禁止——配置侧锁）', () => {
  it('8 槽结构计数类字段 / 叶身份类 / stemRank 数组长度逐位同 slot-0；canopyDensity ≤ 1', () => {
    const anchor = NANDINA_SHAPE_PROFILES[0]!;
    expect(NANDINA_SHAPE_PROFILES).toHaveLength(8);
    for (let slot = 1; slot < 8; slot++) {
      const p = NANDINA_SHAPE_PROFILES[slot]!;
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
      // 叶身份（复叶卡尺寸/长宽比域槽间不动——1 卡 = 1 复叶整叶）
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

  it('拓扑展开逐槽复算：8 槽皮面全部 1116、枝级 [6,12,36]（恒等的公式面验证）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = NANDINA_SHAPE_PROFILES[slot]!;
      expect(levelBranches(p), `slot-${slot} ${SLOT_NAMES[slot]} 枝级应恒等`).toEqual([6, 12, 36]);
      expect(skinFaces(p, levelBranches(p)), `slot-${slot} ${SLOT_NAMES[slot]} 皮面数应恒等`).toBe(1116);
    }
  });

  it('聚上部挂点律（「叶互生，集生于茎的上部」[1] 的参数面锁——族内最高位）：8 槽 clusterInnerStart 全 ≥ 0.50/0.55、slot-0 = 0.58/0.64', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = NANDINA_SHAPE_PROFILES[slot]!;
      expect(p.clusterInnerStartL3, `slot-${slot} clusterInnerStartL3 应 ≥ 0.50（聚上部——vs 族先例整枝均匀 ≤0.34 档）`).toBeGreaterThanOrEqual(0.5);
      expect(p.clusterInnerStartL4, `slot-${slot} clusterInnerStartL4 应 ≥ 0.55（聚上部族内最高位）`).toBeGreaterThanOrEqual(0.55);
    }
    const anchor = NANDINA_SHAPE_PROFILES[0]!;
    expect(anchor.clusterInnerStartL3, 'slot-0 聚上下限 L3 应 = 0.58（族内最高——pittosporum 0.52 聚顶档之上）').toBeCloseTo(0.58, 10);
    expect(anchor.clusterInnerStartL4, 'slot-0 聚上下限 L4 应 = 0.64（族内最高）').toBeCloseTo(0.64, 10);
  });

  it('裸茎身份反转锁（「上部叶冠 + 下部裸茎」二段剪影——密生地板的实例反转承载）：8 槽 branchDensityFloor ≤ 0.30、slot-0 = 0.18', () => {
    for (let slot = 0; slot < 8; slot++) {
      expect(NANDINA_SHAPE_PROFILES[slot]!.branchDensityFloor, `slot-${slot} 密生地板应 ≤ 0.30（族先例 0.55–0.62 高位的反转——裸茎带读向 [1][6]+[P1/P3]）`).toBeLessThanOrEqual(0.3);
    }
    expect(NANDINA_SHAPE_PROFILES[0]!.branchDensityFloor, 'slot-0 密生地板应 = 0.18（低端承载）').toBeCloseTo(0.18, 10);
  });
});

describe('heightDomain 消费主档断言（Step 1 裁定 5——体量差异轴）', () => {
  it('8 槽域 ⊆ 消费主档 [1.0, 2.0]m ⊂ NC State [0.9, 2.4]（种锚 1–3m 上端老株语境与矮型变体均域外记档）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const [min, span] = NANDINA_SHAPE_PROFILES[slot]!.heightDomain;
      expect(span, `slot-${slot} span 应 > 0`).toBeGreaterThan(0);
      expect(min, `slot-${slot} 域下限应 ≥ 消费主档 1.0（0.9 下端 = NC State 带/矮型域外沿）`).toBeGreaterThanOrEqual(1.0);
      expect(min + span, `slot-${slot} 域上限应 ≤ 消费主档 2.0（种锚 1–3m 上端老株域外记档——FRPS/FOC）`).toBeLessThanOrEqual(2.0);
      // NC State 带内复核（0.9–2.4 [5]）
      expect(min).toBeGreaterThanOrEqual(0.9);
      expect(min + span).toBeLessThanOrEqual(2.4);
    }
  });

  it('slot-0 域中值 = 锚 1.4m（P4 昆明 1–1.5m + P1/P3 1.5–2m 消费态照片带中位——族内最小体量档 slot-0 锚谱系）', () => {
    const [min, span] = NANDINA_SHAPE_PROFILES[0]!.heightDomain;
    expect(min + span / 2, 'slot-0 锚应 = 1.4').toBeCloseTo(1.4, 10);
  });

  it('体量轴槽分离：slot-4（小体量）域上界 < slot-0 域下界 < slot-5（大体量）域下界——涌现域互不重叠', () => {
    const s4 = NANDINA_SHAPE_PROFILES[4]!.heightDomain;
    const s0 = NANDINA_SHAPE_PROFILES[0]!.heightDomain;
    const s5 = NANDINA_SHAPE_PROFILES[5]!.heightDomain;
    expect(s4[0] + s4[1], 'slot-4 域上界应 < slot-0 域下界').toBeLessThan(s0[0]);
    expect(s0[0], 'slot-0 域下界应 < slot-5 域下界').toBeLessThan(s5[0]);
  });
});

describe('w/h 越带锁 [0.60, 1.25]（Step 1 裁定 5——w/h 工程带族普适性首证伪点）', () => {
  it('8 槽冠幅比 ⊆ [0.60, 1.25]（任务书裁定锁——族带 [0.74, 1.22] 越带记档归族门重估，候选新带 [0.60, 1.22]）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const w = NANDINA_SHAPE_PROFILES[slot]!.envelopeWidthRatio;
      expect(w, `slot-${slot} 冠幅比应落测试锁 [0.60, 1.25]（Spec 现实身份优先——NC State 高>宽 Verified）`).toBeGreaterThanOrEqual(0.6);
      expect(w).toBeLessThanOrEqual(1.25);
    }
  });

  it('直立窄幅主锚：slot-0 = 0.68；slot-1 直立窄端 0.62 < 族工程带下界 0.74（越带记档——不回调）；开展端 > 标准锚 > 直立窄端序', () => {
    expect(NANDINA_SHAPE_PROFILES[0]!.envelopeWidthRatio, 'slot-0 直立窄幅主锚应 = 0.68').toBeCloseTo(0.68, 10);
    expect(NANDINA_SHAPE_PROFILES[1]!.envelopeWidthRatio, 'slot-1 应 < 0.74 族工程带下界（Erect [5] + 高>宽——越带记档归族门）').toBeLessThan(0.74);
    expect(NANDINA_SHAPE_PROFILES[2]!.envelopeWidthRatio, 'slot-2 开展端应 > slot-0').toBeGreaterThan(
      NANDINA_SHAPE_PROFILES[0]!.envelopeWidthRatio,
    );
    expect(NANDINA_SHAPE_PROFILES[0]!.envelopeWidthRatio, 'slot-0 应 > slot-1 直立窄端').toBeGreaterThan(
      NANDINA_SHAPE_PROFILES[1]!.envelopeWidthRatio,
    );
  });
});

describe('双卡分源字段断言（default 常绿深绿疏朗丛 ∥ autumn 红叶红果同窗两卡源位在 config 中可寻址——preset 维槽外恒定）', () => {
  /** 切换表 schema 封闭清单——任何结构计数/候选数字段进表即红（双卡源 rng 消费恒等的结构性保证） */
  const SWITCH_SCHEMA = ['envelopeType', 'shearedSurface'] as const;
  const SHEAR_SCHEMA = ['shearCenterRatio', 'shearFuzz', 'shearRadiusRatio'] as const;

  it('切换表恰两态 default/autumn，且 schema 封闭（无结构计数/候选数字段）', () => {
    expect(Object.keys(NANDINA_CARD_PRESETS).sort()).toEqual(['autumn', 'default']);
    for (const id of ['default', 'autumn'] as const) {
      const sw = NANDINA_CARD_PRESETS[id];
      expect(Object.keys(sw).sort(), `${id} 卡分源开关键应为封闭 schema（无结构计数字段）`).toEqual(
        [...SWITCH_SCHEMA].sort(),
      );
      expect(Object.keys(sw.shearedSurface).sort(), `${id} 剪切面组应为封闭 schema`).toEqual(
        [...SHEAR_SCHEMA].sort(),
      );
    }
  });

  it('两卡源包络恒 natural（季相/花果类 preset 经卡内容分源不改包络——014.4 无 clipped〔裁定 6〕）；剪切面两态零占位', () => {
    const def = NANDINA_CARD_PRESETS.default;
    expect(def.envelopeType, 'default 包络类型应 = natural（常绿深绿疏朗丛长季身份卡）').toBe('natural');
    const aut = NANDINA_CARD_PRESETS.autumn;
    expect(aut.envelopeType, 'autumn 包络类型应恒 = natural（红叶+红果卡内容分源——envelopeType 开关不消费）').toBe('natural');
    for (const id of ['default', 'autumn'] as const) {
      const sw = NANDINA_CARD_PRESETS[id];
      expect(sw.shearedSurface.shearRadiusRatio, `${id} 剪切面应零占位（专路不实现——shearedSurface 零占位同 natural 语义）`).toBe(0);
      expect(sw.shearedSurface.shearCenterRatio, `${id} 剪切球心比应零占位`).toBe(0);
      expect(sw.shearedSurface.shearFuzz, `${id} 剪切面微参差应零占位`).toBe(0);
    }
    // 包络逐字段相同 = 卡分源零包络差异的显式锁（default ∥ autumn 唯一差异 = 卡内容源〔3a/3b〕）
    expect(NANDINA_CARD_PRESETS.autumn, 'autumn 与 default 包络位应逐字段相同（卡内容分源）').toEqual(
      NANDINA_CARD_PRESETS.default,
    );
  });

  it('双形位不在槽 profile（preset 维槽外恒定——骨架/簇位生成不读 preset 的参数面锁）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = NANDINA_SHAPE_PROFILES[slot]!;
      expect('envelopeType' in p, `slot-${slot} 槽 profile 不应含 envelopeType（preset 维）`).toBe(false);
      expect('shearedSurface' in p, `slot-${slot} 槽 profile 不应含 shearedSurface（preset 维）`).toBe(false);
    }
  });
});

describe('复叶卡域与密度轴 Spec 对账（契约 leafWidth/leafAspect——双卡分源共用叶身份；裁定 1 复叶首例）', () => {
  it('卡宽域 = 0.30–0.45（整叶 30–50cm 三源 [1][5][6] 近 1:1 映射——族内最大卡档）逐位一致；卡长宽比 ⊆ [0.70, 0.90] 全 < 1.0（平展伞形宽>长——族内首例 sub-1.0 带）', () => {
    const p = NANDINA_SHAPE_PROFILES[0]!;
    expect(p.leafWidthMin, '卡宽下限应 = 0.30（整叶 30cm 近 1:1——复叶已是质量单元）').toBeCloseTo(0.3, 10);
    expect(p.leafWidthMin + p.leafWidthSpan, '卡宽上限应 = 0.45（整叶 50cm 近 1:1——族内最大卡档）').toBeCloseTo(0.45, 10);
    // 平展伞形轮廓（P2 照片双问 one flat plane / umbrella——宽 > 长 ⇒ 长/宽 < 1；小叶形与三回羽状结构归 3b SDF）
    expect(p.leafAspectMin, '卡长宽比下限应 ≥ 0.70（伞形轮廓带）').toBeGreaterThanOrEqual(0.7);
    expect(p.leafAspectMin + p.leafAspectSpan, '卡长宽比上限应 ≤ 0.90（伞形轮廓带——宽>长全带）').toBeLessThanOrEqual(0.9);
    expect(p.leafAspectMin + p.leafAspectSpan, '卡长宽比上限应 < 1.0（族内首例 sub-1.0 带——vs koe 羽叶卡 1.6667 恒长）').toBeLessThan(1.0);
    expect(p.leafAspectSpan, '复叶卡长宽比非冻结（span > 0）').toBeGreaterThan(0);
    // 簇半径与卡尺度共带（卡贴挂点纪律：簇半径 ≈ 卡半宽 0.15–0.225 + 展开余量）
    expect(p.clusterRadiusMin, '簇半径下限应 ≥ 卡半宽下限（0.30/2——卡贴挂点）').toBeGreaterThanOrEqual(p.leafWidthMin / 2);
    expect(p.clusterRadiusMin + p.clusterRadiusSpan, '簇半径上限应 ≈ 卡半宽带上沿（0.22——大尺度簇档）').toBeLessThanOrEqual(0.23);
  });

  it('K = 3（互生复叶卡稀排——koe 复叶先例「连续节位合并抽象」同型；簇内黄金角互生螺旋归 3a 零 rng）', () => {
    const p = NANDINA_SHAPE_PROFILES[0]!;
    expect(p.clusterLeavesL3, 'K 应 = 3（互生稀排——vs euonymus K12 对列 / pittosporum K16 轮盘 / viburnum K8 对列）').toBe(3);
  });

  it('密度轴槽差量：疏朗带 0.76–0.92（airy 双问 + Erect——族内首例 sub-0.9 密度带）；slot-6 < slot-0 < slot-7', () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = NANDINA_SHAPE_PROFILES[slot]!.canopyDensity;
      expect(d, `slot-${slot} canopyDensity 应落疏朗带 [0.76, 0.92]（疏朗丛身份 vs 族先例密生带 0.92–0.97）`).toBeGreaterThanOrEqual(0.76);
      expect(d).toBeLessThanOrEqual(0.92);
      const keep = NANDINA_SHAPE_PROFILES[slot]!.cardKeepRatio;
      expect(keep, `slot-${slot} 账目存活率应 ∈ (0, 1]`).toBeGreaterThan(0);
      expect(keep).toBeLessThanOrEqual(1);
    }
    expect(NANDINA_SHAPE_PROFILES[6]!.canopyDensity, 'slot-6 疏端应 < slot-0').toBeLessThan(
      NANDINA_SHAPE_PROFILES[0]!.canopyDensity,
    );
    expect(NANDINA_SHAPE_PROFILES[0]!.canopyDensity, 'slot-0 应 < slot-7 密端').toBeLessThan(
      NANDINA_SHAPE_PROFILES[7]!.canopyDensity,
    );
  });

  it('簇距换算档（簇尺度换算纪律——precedents/shrub.md）：slot-0 > pittosporum 终值 0.16；全槽 ⊆ [0.20, 0.40] 大卡换算带；疏密相对覆写', () => {
    expect(NANDINA_SHAPE_PROFILES[0]!.clusterMinSeparation, 'slot-0 簇距应 > 0.16（pittosporum 终值——簇半径 0.16–0.22 大尺度换算上调）').toBeGreaterThan(0.16);
    for (let slot = 0; slot < 8; slot++) {
      const sep = NANDINA_SHAPE_PROFILES[slot]!.clusterMinSeparation;
      expect(sep, `slot-${slot} 簇距应 ≥ 0.20（大卡换算带下段——0.22×(ri+rj) ≈ 7cm 仍 ≥ z-fighting 下限）`).toBeGreaterThanOrEqual(0.2);
      expect(sep, `slot-${slot} 簇距应 ≤ 0.40（大卡换算带上段——防互杀校验带内）`).toBeLessThanOrEqual(0.4);
    }
    expect(NANDINA_SHAPE_PROFILES[6]!.clusterMinSeparation, 'slot-6 疏端簇距应 > slot-0').toBeGreaterThan(
      NANDINA_SHAPE_PROFILES[0]!.clusterMinSeparation,
    );
    expect(NANDINA_SHAPE_PROFILES[7]!.clusterMinSeparation, 'slot-7 密端簇距应 < slot-0').toBeLessThan(
      NANDINA_SHAPE_PROFILES[0]!.clusterMinSeparation,
    );
  });

  it('枝干色组：幼枝红端与老干灰端两色恒定且互异（两段谱系——FRPS/FOC 幼枝红双源 ↔ 老后呈灰色 [1]）', () => {
    const m = NANDINA_SHAPE_PROFILES[0]!.stemMaterial;
    expect(m.twigColor, '幼枝色应 > 0（sRGB hex）').toBeGreaterThan(0);
    expect(m.oldStemColor, '老干色应 > 0（sRGB hex）').toBeGreaterThan(0);
    expect(m.twigColor, '幼枝红端与老干灰端应互异（枝龄梯度）').not.toBe(m.oldStemColor);
  });
});

describe('色锚单源 DAG（NANDINA_PRESET_COLOR_ANCHORS——3b/3c/注册面 import 单源，禁手写十六进制散布）', () => {
  it('六键冻结表：恰 leaf/autumn/fruit/crownAutumn/twig/oldStem', () => {
    expect(Object.keys(NANDINA_PRESET_COLOR_ANCHORS).sort()).toEqual(
      ['autumn', 'crownAutumn', 'fruit', 'leaf', 'oldStem', 'twig'],
    );
    for (const v of Object.values(NANDINA_PRESET_COLOR_ANCHORS)) {
      expect(v, '色锚值应 > 0（sRGB hex）').toBeGreaterThan(0);
    }
  });

  it('twig/oldStem = 槽 profile stemMaterial 单源再导出（DAG 上游一致性）', () => {
    const m = NANDINA_SHAPE_PROFILES[0]!.stemMaterial;
    expect(NANDINA_PRESET_COLOR_ANCHORS.twig, 'twig 锚应 = profile stemMaterial.twigColor（单源无双写）').toBe(m.twigColor);
    expect(NANDINA_PRESET_COLOR_ANCHORS.oldStem, 'oldStem 锚应 = profile stemMaterial.oldStemColor（单源无双写）').toBe(m.oldStemColor);
  });

  it('叶深绿与族内四常绿成员绿底逐位互异（同绿对教训锁——euonymus 0x356844 / osmanthus 0x38683a / pittosporum 0x31623e / viburnum 0x2e5e40）', () => {
    const leaf = NANDINA_PRESET_COLOR_ANCHORS.leaf;
    expect(leaf, '≠ euonymus 0x356844（逐位）').not.toBe(0x356844);
    expect(leaf, '≠ osmanthus 0x38683a（逐位）').not.toBe(0x38683a);
    expect(leaf, '≠ pittosporum 0x31623e（逐位）').not.toBe(0x31623e);
    expect(leaf, '≠ viburnum 0x2e5e40（逐位）').not.toBe(0x2e5e40);
  });

  it('autumn 红紫端与 fruit 鲜红端互异（purple-red vs bright red 谱系差分——NC State [5] 双端）；fruit 更亮更红、autumn 紫调更深（B−G 更高）', () => {
    const a = NANDINA_PRESET_COLOR_ANCHORS;
    expect(a.autumn, '红叶端与果红端应互异（秋冬红紫 vs 浆果鲜红）').not.toBe(a.fruit);
    const ch = (c: number, i: number) => (c >> (16 - i * 8)) & 0xff;
    expect(ch(a.fruit, 0), 'fruit R 通道应 > autumn（鲜红更亮红——bright red [5][6]）').toBeGreaterThan(ch(a.autumn, 0));
    const lum = (c: number) => ch(c, 0) + ch(c, 1) + ch(c, 2);
    expect(lum(a.fruit), 'fruit 亮度应 > autumn（鲜红高饱和）').toBeGreaterThan(lum(a.autumn));
    expect(ch(a.autumn, 2) - ch(a.autumn, 1), 'autumn B−G 应 > fruit（purple-red 紫调 undertone [5]）').toBeGreaterThan(
      ch(a.fruit, 2) - ch(a.fruit, 1),
    );
  });

  it('crownAutumn 混相派生锚结构合法性（autumn×0.65 + leaf×0.25 + fruit×0.10——P3 红叶红果同窗远读混相）：R > leaf（红移）+ G > autumn（绿叶保留）+ R < fruit（不亮于果）', () => {
    const a = NANDINA_PRESET_COLOR_ANCHORS;
    const ch = (c: number, i: number) => (c >> (16 - i * 8)) & 0xff;
    expect(ch(a.crownAutumn, 0), 'crownAutumn R 通道应 > leaf（混相红移——红叶主导）').toBeGreaterThan(ch(a.leaf, 0));
    expect(ch(a.crownAutumn, 1), 'crownAutumn G 通道应 > autumn（约半树红调——绿叶保留 [P3]）').toBeGreaterThan(ch(a.autumn, 1));
    expect(ch(a.crownAutumn, 0), 'crownAutumn R 通道应 < fruit（红果点彩非主导）').toBeLessThan(ch(a.fruit, 0));
  });
});
