/**
 * tests/runtime/procedural/tree/cercisShapeSlots.test.ts —— 紫荆 8 槽形态
 * 向量表参数面自检测试（T014.9 Step 2，分件组织对称 euonymus/…/
 * camellia ShapeSlots 先例；**本文件 = 参数面自检**：51 字段核对 +
 * 模块头算术摘要 vs 数据行一致性 + 拓扑展开（皮面数等）+ heightDomain 消费
 * 主档 + **w/h 本资产裁定谱带锁 [0.76, 1.00] ⊆ 族工程带 [0.74, 1.22] 无越
 * 带槽**（裁定 8——NC State 高幅主锚 0.75–0.80 + hab2 V 形开张扇形读向
 * 折衷）+ 双卡分源 schema 封闭 + 色锚单源 DAG（八键——无白端/无蕊键的
 * 域外/减法记档锁）——tree workflow §Step 2 纪律，拦截笔误类缺陷〔012.1
 * childPlan 笔误实证〕。几何构建类断言〔皮面实测 / 确定性双建 / 资产路由
 * 一致 / 槽间真实差异 / 双卡分源 rng 恒等涌现面 / 干生束卡人口与反向梯度
 * 密度带〕归 Step 3a 的 Structure / Lod 分件。
 *
 * 覆盖（零 mock——纯配置断言，CERCIS_SHAPE_PROFILES 八槽 +
 * CERCIS_CARD_PRESETS 双卡分源切换表 + CERCIS_PRESET_COLOR_ANCHORS
 * 色锚 = config 雏形的参数面锁）：
 * - **51/51 纯消费核对（定稿后第七例——稳定性第八轮续证）**：契约 9 接口
 *   51 声明属性逐位可寻址（槽 profile 侧 46 = 35 扁平 + stemMaterial 2 +
 *   stems 3 + levels 4 + childPlan 2；preset 维 5 = envelopeType +
 *   shearedSurface + 剪切面 3）——零字段增删/改名的配置侧锁；
 * - 拓扑展开一致性（**4 级链族默认**——「多干扇形开张」自由分枝）：
 *   childPlan×basalStemCount 展开枝级 [6, 18, 36, 72, 144]（**首过渡
 *   3 叉三挂点 + 2/2/2——V 形开张冠沿干散布**）、簇位 648（L3 72×3 +
 *   L4 144×3——末两级挂簇）、卡候选 7776（双卡分源共用 K=12 心形全缘
 *   互生单叶大卡——叶幅负调中间档）、皮面 4644（基盖 per 干 + 管面公式
 *   复算——**segs 6 档**：体量 3.2m 干长匹配 + 干生花站位带分辨率）——与
 *   模块头算术摘要逐项一致；High 总面结构性上限 20196（皮 4644 + 候选
 *   7776×2——**公式口径微越带 +196 记档**：密度场结构性剔除恒在〔100%
 *   存活非物理态〕，foliage 实测带归 3a 探针回填——双卡分源共享同一结构
 *   性保证，不依赖实测）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：basalStemCount、stems/
 *   levels radial/segs、childPlan、簇位数、每簇卡候选 K、stemRank 数组
 *   长度与叶身份类（单叶卡尺寸/长宽比域、stemMaterial）逐位同 slot-0；
 *   canopyDensity ≤ 1；childPlan 不变式（ts 升序 + 末位 1.0 延伸枝 +
 *   phaseStep = 黄金角互生螺旋——互生第七例；**首过渡 ts = 0.16 近地面
 *   段**〔族谱系：euonymus 0.14–0.18 近地面 ↔ rhododendron 0.22 中低位
 *   ——多干扇形开张近地面分枝端〕）；
 * - heightDomain 消费主档（Step 1 裁定 8——M14 中大档观花第三例）：8 槽域
 *   ⊆ [2.0, 5.0]m 体量主档（FOC/FRPS/NC State/Bean's 四源交集；5–8m
 *   域外端不入默认实例）；slot-0 域中值 = 锚 3.2；体量轴槽分离（slot-4
 *   域上界 < slot-0 域下界 < slot-5 域下界）；
 * - **w/h 本资产裁定谱带锁 [0.76, 1.00]**（裁定 8——NC State 1.8–3.7m
 *   w × 2.4–4.6m h ≈ 0.75–0.80 主锚 + hab2 V 形开张扇形读向折衷；谱 ⊆
 *   族工程带 [0.74, 1.22]——**无越带槽**〔宽端 1.00 预留扇形开张涌现宽
 *   余量〕）；开展端 > 标准锚 > 直立窄端序；
 * - 扇形开张谱系锁（slot-0 stemLean 10–16°：rhododendron 收档 7–14° 与
 *   camellia 9–16° 之间档 + stemCurve 0.32 拱曲）+ **L4 zigzag 抬档锁**
 *   （levels[3].wander 0.16 > levels[2].wander——NC State "zigzag" 嫩端
 *   之字枝姿读向的枝级游走位，骨架枝几何语言位不入皮语言）+ arch 逐级
 *   增强（V 形丛冠收缘外拱梯度）；
 * - 双卡分源字段可寻址（default 裸枝盛花 ∥ foliage 无花两卡源位在 config
 *   中可寻址——preset 维槽外恒定）：切换表恰 default/foliage 两态；**两
 *   态包络恒 natural**（花相类 preset 经卡内容分源不改包络——消费实证第
 *   八例；无 clipped〔裁定 8/9/7〕）；shearedSurface 两态零占位；**schema
 *   封闭**（切换表无任何结构计数/候选数字段——双卡源 rng 消费恒等的结构性
 *   保证）；槽 profile 不含双形位；
 * - 心形全缘单叶卡域 Spec 对账（裁定 4）：卡宽域 = 0.055–0.095（真叶幅宽
 *   5.25–11cm 主段 × 纸质大叶单叶出面合并系数——中大-大卡档）逐位一致；
 *   卡长宽比 ⊆ [0.88, 0.96]（**族内第二例 sub-1.0 宽>长卡**——志书「宽
 *   与长相若或略短」相若端 + 照片「宽略大于长 ≈1.05–1.1」主锚折衷；卡长
 *   0.048–0.091 ⊇ 真叶长轴主段）；**K = 12（叶幅负调中间档：euonymus
 *   K12 小叶 ↔ viburnum K8 大叶对——本例卡宽 ≈1.7× camellia 中大卡）**；
 *   簇半径与卡半宽共带（卡贴挂点）；**沿枝全枝散生读向挂点锁**
 *   （clusterInnerStart 中段 0.34/0.40——紫荆叶互生全枝散生 vs 杜鹃枝端
 *   簇生 0.50/0.56）；
 * - 密度轴槽差量：密丛带 0.78–0.92 + 账目存活率 ∈ (0,1] + 簇距换算档全槽
 *   ⊆ [0.10, 0.14]（中卡簇尺度换算带——rhododendron/camellia 同值承接）；
 * - 枝干色组：嫩端红褐-暗红褐与老端灰白-灰褐两色恒定且互异（**两段强
 *   对比谱两端——无中段 + 老亮嫩暗方向锁**〔裁定 6 第九式——干生花载体
 *   可见性权重：老干皮面即花束背景幕〕）；
 * - **色锚单源 DAG（八键冻结表）**：leaf + 花谱三端点 purpleRed/magenta/
 *   pink + 皮两段谱 twig/oldStem + crown 双行 blossom/foliage；twig/
 *   oldStem = 槽 profile stemMaterial 单源再导出（DAG 上游一致性）；两段
 *   谱两色互异（强对比档）；叶绿与族内九成员绿底逐位互异（同绿对教训
 *   锁）；花谱三端点结构合法性（紫红端 R−G 最大〔紫红主读向 FOC/
 *   FRPS 主锚〕、紫红端为三端最暗、粉端最亮、三端点互异、**无白端键**
 *   〔f. alba 域外记档——裁定 9〕、无蕊键〔蕊 10 内藏表达减法位——裁定
 *   1〕）；crown 双行互异（卡序惯例纯消费第三例的冠色双行需求）。
 */
import { describe, expect, it } from 'vitest';
import {
  CERCIS_CARD_PRESETS,
  CERCIS_PRESET_COLOR_ANCHORS,
  CERCIS_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/cercis/cercisShapeProfile';
import type { ShrubShapeProfile } from '../../../../src/runtime/procedural/tree/shrub/shrubShapeProfile';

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

describe('51/51 纯消费核对（契约定稿后第七例——9 接口 51 声明属性逐位可寻址，零字段增删）', () => {
  it('槽 profile 侧 46：35 扁平字段恰集 + stemMaterial 2 + stems 3 + levels 逐项 4 + childPlan 逐项 2（4 级链）', () => {
    const anchor = CERCIS_SHAPE_PROFILES[0]!;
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
      const sw = CERCIS_CARD_PRESETS[id];
      expect(Object.keys(sw).sort(), `${id} 切换表应恰 2 键`).toEqual(['envelopeType', 'shearedSurface']);
      expect(Object.keys(sw.shearedSurface).sort(), `${id} 剪切面组应恰 3 键`).toEqual(
        ['shearCenterRatio', 'shearFuzz', 'shearRadiusRatio'],
      );
    }
    expect(46 + 5, '契约 9 接口 51 声明属性全消费').toBe(51);
  });
});

describe('拓扑展开与算术摘要一致性（模块头账目 vs 数据行——笔误拦截；4 级链族默认）', () => {
  it('枝级 [6,18,36,72,144]、簇位 648、卡候选 7776、皮面 4644、High 结构性上限 20196（微越带 +196 记档）', () => {
    const anchor = CERCIS_SHAPE_PROFILES[0]!;
    const branches = levelBranches(anchor);
    expect(branches, 'childPlan×basalStemCount 展开应与模块头摘要一致（6 干 × 3/2/2/2——4 级链首过渡三挂点）').toEqual([
      6, 18, 36, 72, 144,
    ]);
    const sites = clusterSites(anchor, branches);
    expect(sites, '簇位数应与模块头摘要一致（L3 72×3 + L4 144×3——末两级挂簇）').toBe(648);
    // K = 双卡分源共用候选数：L3/L4 每簇卡候选必须相等（「同槽同消费次数」的卡源间恒等面）
    expect(anchor.clusterLeavesL3, 'K 应 L3/L4 相等（双卡分源共用候选流）').toBe(anchor.clusterLeavesL4);
    const candidates = sites * anchor.clusterLeavesL3;
    expect(candidates, '卡候选总数应与模块头摘要一致（648×K=12——叶幅负调中间档，双卡分源共用）').toBe(7776);
    const faces = skinFaces(anchor, branches);
    expect(faces, '皮面数应与模块头摘要一致（基盖 per 干 6×6 + 管面和——segs 6 干生花站位档）').toBe(4644);
    const worstCaseHigh = faces + candidates * 2;
    expect(worstCaseHigh, 'High 总面结构性上限（皮 + 候选×2，100% 存活最坏情形公式）应与模块头摘要一致——公式口径微越带 +196 记档：密度场结构性剔除恒在下 100% 存活非物理态；§5.2 预算口径 = 实测面数，foliage 实测带归 3a 探针回填').toBe(20196);
  });

  it('4 级链锁（「多干扇形开张」自由分枝——4 级链族默认）：全槽 levels = childPlan = 4 级', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = CERCIS_SHAPE_PROFILES[slot]!;
      expect(p.levels.length, `slot-${slot} levels 应 = 4（4 级链族默认）`).toBe(4);
      expect(p.childPlan.length, `slot-${slot} childPlan 应 = levels 级数（4）`).toBe(p.levels.length);
    }
  });

  it('childPlan 不变式：ts 升序 + 末位 1.0（延伸延续枝）+ phaseStep = 黄金角互生螺旋（非对生 π）；首过渡 ts = 0.16 近地面段（多干扇形开张近地面分枝）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = CERCIS_SHAPE_PROFILES[slot]!;
      for (const plan of p.childPlan) {
        const sorted = [...plan.ts].sort((a, b) => a - b);
        expect(plan.ts, `slot-${slot} ts 应升序`).toEqual(sorted);
        expect(plan.ts[plan.ts.length - 1]!, `slot-${slot} ts 末位应 = 1.0（延伸延续枝）`).toBe(1);
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 > 0`).toBeGreaterThan(0);
        // 互生螺旋方位律：黄金角 ≈ 137.5° 步进（「叶互生」FOC 属句叶序读向——互生
        // 第七例 vs euonymus/viburnum π 对生二列）
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 = 黄金角 π(3−√5)（互生叶序级内方位律）`).toBeCloseTo(GOLDEN_ANGLE, 10);
        expect(Math.abs(plan.phaseStep - Math.PI), `slot-${slot} phaseStep 应非 π（互生 vs 对生差分）`).toBeGreaterThan(0.5);
      }
      // 首过渡近地面段 = 干→L1 多干扇形开张下段带（族谱系：euonymus 0.14–0.18
      // 近地面 ↔ rhododendron 0.22 中低位——本例 0.16 近地面带内）
      expect(p.childPlan[0]!.ts[0]!, '首过渡 ts 首值应为近地面段（≥ 0.14——euonymus 近地面段带内）').toBeGreaterThanOrEqual(0.14);
      expect(p.childPlan[0]!.ts[0]!, '首过渡 ts 首值应为近地面段（< 0.22——低于 rhododendron 中低位的谱系差分）').toBeLessThan(0.22);
    }
    expect(CERCIS_SHAPE_PROFILES[0]!.childPlan[0]!.ts[0]!, 'slot-0 首过渡 ts 应 = 0.16（模块头摘要）').toBeCloseTo(0.16, 10);
    expect(CERCIS_SHAPE_PROFILES[0]!.childPlan[0]!.ts.length, 'slot-0 首过渡应三挂点（0.16 近地面 + 0.52 冠中补充分枝位 + 1.0 延伸）').toBe(3);
  });

  it('L4 zigzag 抬档锁 + arch 逐级增强（V 形丛冠收缘外拱梯度——骨架枝几何语言位不入皮语言）', () => {
    const p = CERCIS_SHAPE_PROFILES[0]!;
    expect(p.levels[3]!.wander, 'L4 wander 应 = 0.16（zigzag 之字形嫩端抬档——camellia 0.13 → 0.16；NC State "zigzag" + 照片读向）').toBeCloseTo(0.16, 10);
    expect(p.levels[3]!.wander, 'L4 wander 应 > L3（嫩端游走增强序）').toBeGreaterThan(p.levels[2]!.wander);
    for (let li = 1; li < 4; li++) {
      expect(p.levels[li]!.arch, `L${li + 1} arch 应 > L${li}（末级外拱逐级增强——与干级 stemCurve 两段共构）`).toBeGreaterThan(p.levels[li - 1]!.arch);
    }
  });
});

describe('结构计数跨槽恒等 + heightDomain 消费主档 + w/h 裁定谱带（伪差异禁止——配置侧锁）', () => {
  it('结构计数类与叶身份类全槽逐位同 slot-0：basalStemCount / radial·segs / childPlan / 簇位数 / K / stemRank 数组长度 / 单叶卡域 / stemMaterial', () => {
    const anchor = CERCIS_SHAPE_PROFILES[0]!;
    for (let slot = 0; slot < 8; slot++) {
      const p = CERCIS_SHAPE_PROFILES[slot]!;
      expect(p.basalStemCount, `slot-${slot} 干数应跨槽恒等（结构计数类）`).toBe(anchor.basalStemCount);
      expect(p.stems.radial).toBe(anchor.stems.radial);
      expect(p.stems.segs).toBe(anchor.stems.segs);
      for (let li = 0; li < 4; li++) {
        expect(p.levels[li]!.radial, `slot-${slot} L${li + 1} radial 应跨槽恒等`).toBe(anchor.levels[li]!.radial);
        expect(p.levels[li]!.segs).toBe(anchor.levels[li]!.segs);
      }
      expect(p.childPlan, `slot-${slot} childPlan 应跨槽恒等（结构计数类）`).toEqual(anchor.childPlan);
      expect(p.clustersL3).toBe(anchor.clustersL3);
      expect(p.clustersL4).toBe(anchor.clustersL4);
      expect(p.clusterLeavesL3, `slot-${slot} K 应跨槽恒等（结构计数类）`).toBe(anchor.clusterLeavesL3);
      expect(p.clusterLeavesL4).toBe(anchor.clusterLeavesL4);
      expect(p.stemRankLength, `slot-${slot} stemRankLength 数组长度应跨槽恒等`).toHaveLength(anchor.stemRankLength.length);
      // 叶身份类（槽间不动——叶与枝干身份）
      expect(p.leafWidthMin, `slot-${slot} 卡宽域下限应跨槽恒等（叶身份类）`).toBe(anchor.leafWidthMin);
      expect(p.leafWidthSpan).toBe(anchor.leafWidthSpan);
      expect(p.leafAspectMin).toBe(anchor.leafAspectMin);
      expect(p.leafAspectSpan).toBe(anchor.leafAspectSpan);
      expect(p.stemMaterial, `slot-${slot} 枝干色组应跨槽恒等（叶身份类）`).toEqual(anchor.stemMaterial);
      expect(p.canopyDensity, `slot-${slot} canopyDensity 应 ≤ 1`).toBeLessThanOrEqual(1);
      expect(p.cardKeepRatio, `slot-${slot} 存活率应 ∈ (0, 1]`).toBeGreaterThan(0);
      expect(p.cardKeepRatio).toBeLessThanOrEqual(1);
    }
  });

  it(`heightDomain 消费主档：8 槽域 ⊆ [2.0, 5.0]m（FOC/FRPS/NC State/Bean's 四源交集主域——裁定 8 M14 中大档观花第三例；5–8m 域外端不入默认实例）；slot-0 域中值 = 锚 3.2；体量轴槽分离（slot-4 上界 < slot-0 下界 < slot-5 下界）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const [min, span] = CERCIS_SHAPE_PROFILES[slot]!.heightDomain;
      expect(min, `slot-${slot} 域下限应 ≥ 体量主档下界 2.0`).toBeGreaterThanOrEqual(2.0);
      expect(min! + span!, `slot-${slot} 域上限应 ≤ 体量主档上界 5.0`).toBeLessThanOrEqual(5.0);
    }
    const s0 = CERCIS_SHAPE_PROFILES[0]!.heightDomain;
    expect(s0[0]! + s0[1]! / 2, 'slot-0 域中值应 = 锚 3.2').toBeCloseTo(3.2, 6);
    const s4 = CERCIS_SHAPE_PROFILES[4]!.heightDomain;
    const s5 = CERCIS_SHAPE_PROFILES[5]!.heightDomain;
    expect(s4[0]! + s4[1]!, 'slot-4 域上界应 < slot-0 域下界（体量轴槽分离）').toBeLessThan(s0[0]!);
    expect(s0[0]!, 'slot-0 域下界应 < slot-5 域下界（体量轴槽分离）').toBeLessThan(s5[0]!);
  });

  it(`w/h 本资产裁定谱带锁 [0.76, 1.00] ⊆ 族工程带 [0.74, 1.22] 无越带槽（裁定 8——NC State 高幅主锚 0.75–0.80 + hab2 V 形开张扇形读向折衷；宽端预留扇形开张涌现宽余量）；开展端 > 标准锚 > 直立窄端序`, () => {
    const wh = CERCIS_SHAPE_PROFILES.map((p) => p.envelopeWidthRatio);
    for (let slot = 0; slot < 8; slot++) {
      expect(wh[slot]!, `slot-${slot} 配置 w/h 应 ⊆ 裁定谱带 [0.76, 1.00]`).toBeGreaterThanOrEqual(0.76);
      expect(wh[slot]!, `slot-${slot} 配置 w/h 应 ⊆ 裁定谱带 [0.76, 1.00]（族工程带内——无越带槽）`).toBeLessThanOrEqual(1.0);
    }
    expect(wh[2]!, '开展宽端应 > 标准锚（冠形轴序）').toBeGreaterThan(wh[0]!);
    expect(wh[0]!, '标准锚应 > 直立窄端（冠形轴序）').toBeGreaterThan(wh[1]!);
    expect(wh[0]!, 'slot-0 应 = V 形开张主锚 0.84（NC State 主锚 + hab2 扇形折衷）').toBeCloseTo(0.84, 10);
  });

  it('扇形开张谱系锁（slot-0 stemLean 10–16° + stemCurve 0.32——rhododendron 收档 7–14° 与 camellia 9–16° 之间档）+ 密度轴槽差量（密丛带 0.78–0.92 + 簇距换算档 ⊆ [0.10, 0.14]）', () => {
    const s0 = CERCIS_SHAPE_PROFILES[0]!;
    expect(s0.stemLeanMin, 'slot-0 干倾角下限应 = 10°（扇形开张中带）').toBe(10);
    expect(s0.stemLeanMin + s0.stemLeanSpan, 'slot-0 干倾角域上界应 = 16°（扇形开张中带——hab2 扇形 + 庭园 erect 折衷）').toBe(16);
    expect(s0.stemCurve, '干外拱 0.32（V 形开张拱——rhododendron 收档同值）').toBeCloseTo(0.32, 10);
    for (let slot = 0; slot < 8; slot++) {
      const p = CERCIS_SHAPE_PROFILES[slot]!;
      expect(p.canopyDensity, `slot-${slot} canopyDensity 应 ⊂ 密丛带 [0.78, 0.92]（槽 6/7 显式覆写端——V 形开张内膛透光谱）`).toBeGreaterThanOrEqual(0.78);
      expect(p.canopyDensity).toBeLessThanOrEqual(0.92);
      expect(p.clusterMinSeparation, `slot-${slot} 簇抑制应 ⊆ [0.10, 0.14] 中卡换算带`).toBeGreaterThanOrEqual(0.1);
      expect(p.clusterMinSeparation).toBeLessThanOrEqual(0.14);
    }
  });
});

describe('双卡分源字段可寻址与 schema 封闭（default 裸枝盛花 ∥ foliage 无花——preset 维槽外恒定）', () => {
  it('切换表恰 default/foliage 两态 + 两态包络恒 natural（花相类 preset 经卡内容分源不改包络——消费实证第八例）+ shearedSurface 两态零占位 + schema 封闭（无任何结构计数/候选数字段——K 不进卡分源表 = 双卡源 rng 消费恒等的结构性保证）+ 槽 profile 不含双形位', () => {
    expect(Object.keys(CERCIS_CARD_PRESETS).sort()).toEqual(['default', 'foliage']);
    for (const id of ['default', 'foliage'] as const) {
      const sw = CERCIS_CARD_PRESETS[id];
      expect(Object.keys(sw).sort(), `${id} 卡分源开关键应封闭`).toEqual(['envelopeType', 'shearedSurface']);
      expect(sw.envelopeType, `${id} 包络应恒 natural（卡内容分源不改包络）`).toBe('natural');
      expect(Object.keys(sw.shearedSurface).sort(), `${id} 剪切面组键应封闭`).toEqual([
        'shearCenterRatio',
        'shearFuzz',
        'shearRadiusRatio',
      ]);
      for (const v of Object.values(sw.shearedSurface)) {
        expect(v, `${id} 剪切面数值应为零占位——任何 ≥1 整数计数（K/簇位/干数/束卡人口）进表即红`).toBe(0);
      }
    }
    expect(CERCIS_CARD_PRESETS.foliage, 'foliage 与 default 包络位应逐字段相同（卡内容分源零包络差异）').toEqual(
      CERCIS_CARD_PRESETS.default,
    );
    expect('envelopeType' in CERCIS_SHAPE_PROFILES[0]!, '槽 profile 不应含双形位（preset 维槽外恒定）').toBe(false);
  });
});

describe('心形全缘单叶卡域 Spec 对账（裁定 4——近圆形 5–10cm 宽 ≈ 长 ×1.05–1.1 配对推断 + 沿枝全枝散生挂点）', () => {
  it('卡宽域 = 0.055–0.095（真叶幅宽主段 × 纸质大叶单叶出面合并系数——中大-大卡档）+ 长宽比 ⊆ [0.88, 0.96] sub-1.0 近圆微宽端（族内第二例——卡长 0.048–0.091 ⊇ 真叶长轴主段）+ K = 12（叶幅负调中间档）+ 簇半径与卡半宽共带（卡贴挂点）', () => {
    const p = CERCIS_SHAPE_PROFILES[0]!;
    expect([p.leafWidthMin, p.leafWidthMin + p.leafWidthSpan], '卡宽域应 = [0.055, 0.095]（真叶幅宽 5.25–11cm 主段近 1:1——9.5–11cm 园艺偏大端收敛记档）；中大-大卡档').toEqual([0.055, 0.095]);
    expect(p.leafAspectMin, '长宽比下限应 ≥ 0.88（照片「宽略大于长 ≈1.05–1.1」主锚折衷端）').toBeGreaterThanOrEqual(0.88);
    expect(p.leafAspectMin + p.leafAspectSpan, '长宽比上限应 ≤ 0.96（志书「宽与长相若或略短」相若端——sub-1.0 近圆微宽端〔族内第二例：nandina 复叶伞形后〕）').toBeLessThanOrEqual(0.96);
    expect(p.clusterLeavesL3, 'K 应 = 12（K 按叶幅负调中间档：euonymus K12 小叶 ↔ viburnum K8 大叶对——本例卡宽 ≈1.7× camellia 中大卡）').toBe(12);
    const leafHalfMax = (p.leafWidthMin + p.leafWidthSpan) / 2;
    expect(p.clusterRadiusMin, '簇半径下限应 ≥ 卡半宽上界（卡贴挂点纪律——簇尺度与卡尺度共带）').toBeGreaterThanOrEqual(leafHalfMax);
    expect(p.clusterRadiusMin + p.clusterRadiusSpan, '簇半径域上界应 ≤ 0.095（大卡档簇域同比上探 0.065–0.095——≈1.4–2× 卡半宽）').toBeLessThanOrEqual(0.095);
  });

  it('沿枝全枝散生读向挂点锁：clusterInnerStart 中段带（L3 0.34 / L4 0.40——紫荆叶互生全枝散生〔FOC 属句 + lf1 互生错位〕；vs 杜鹃枝端簇生 0.50/0.56 的差分——幼枝端稀带 + 近顶残留幼叶由 L4 末位簇承接）', () => {
    const p = CERCIS_SHAPE_PROFILES[0]!;
    expect(p.clusterInnerStartL3, 'L3 簇位 t 下限应 = 0.34（沿枝全枝散生读向中段带）').toBeCloseTo(0.34, 10);
    expect(p.clusterInnerStartL4, 'L4 簇位 t 下限应 = 0.40（末级中段带——近顶残留幼叶承接位）').toBeCloseTo(0.4, 10);
    expect(p.clusterInnerStartL4, 'L4 应 ≥ L3（末级外段差分）').toBeGreaterThanOrEqual(p.clusterInnerStartL3);
    for (let slot = 0; slot < 8; slot++) {
      const q = CERCIS_SHAPE_PROFILES[slot]!;
      expect(q.clusterInnerStartL3, `slot-${slot} L3 簇位应 ⊆ [0.30, 0.42] 中段带（槽 6/7 疏密覆写端）`).toBeGreaterThanOrEqual(0.3);
      expect(q.clusterInnerStartL3).toBeLessThanOrEqual(0.42);
      expect(q.clusterInnerStartL4).toBeGreaterThanOrEqual(0.36);
      expect(q.clusterInnerStartL4).toBeLessThanOrEqual(0.48);
    }
  });
});

describe('枝干色组与色锚单源 DAG（八键冻结表——两段强对比谱两端 + 花谱三端点 + 双卡冠色行）', () => {
  it('枝干色组：嫩端红褐-暗红褐与老端灰白-灰褐两色恒定且互异 + 老亮嫩暗方向锁（两段强对比谱两端——无中段〔裁定 6 第九式——干生花载体可见性权重：老干皮面即花束背景幕〕）', () => {
    const p = CERCIS_SHAPE_PROFILES[0]!;
    expect(p.stemMaterial.twigColor, '嫩端红褐-暗红褐应 = 0x7d4030（NC State "dark reddish brown to black, zigzag" + 照片双问工程暗端）').toBe(0x7d4030);
    expect(p.stemMaterial.oldStemColor, '老端灰白-灰褐应 = 0x8b8578（FOC "grayish white"＝FRPS「灰白色」双源 + 照片灰褐端合并基调带工程亮端）').toBe(0x8b8578);
    expect(p.stemMaterial.twigColor, '两段谱两端应互异').not.toBe(p.stemMaterial.oldStemColor);
    const lum = (c: number): number => ((c >> 16) & 255) + ((c >> 8) & 255) + (c & 255);
    expect(lum(p.stemMaterial.oldStemColor), '老端应亮于嫩端（灰白亮端 ↔ 红褐暗端——第九式强对比方向锁：志书灰白直证 + NC State 嫩枝暗红褐）').toBeGreaterThan(lum(p.stemMaterial.twigColor));
  });

  it('色锚 DAG 上游一致性：twig/oldStem = 槽 profile stemMaterial 单源再导出（八键冻结表——裁定 9 键集：无白端〔f. alba 域外〕无蕊键〔蕊 10 内藏减法位〕）', () => {
    const a = CERCIS_PRESET_COLOR_ANCHORS;
    const p = CERCIS_SHAPE_PROFILES[0]!;
    expect(Object.keys(a).sort(), '色锚表应恰八键（leaf + 花谱三端点 purpleRed/magenta/pink + twig/oldStem + crown 双行）').toEqual(
      ['crownBlossom', 'crownFoliage', 'flowerMagenta', 'flowerPink', 'flowerPurpleRed', 'leaf', 'oldStem', 'twig'].sort(),
    );
    expect(a.twig).toBe(p.stemMaterial.twigColor);
    expect(a.oldStem).toBe(p.stemMaterial.oldStemColor);
  });

  it('叶绿同绿对教训锁：leaf = 0x40703a 与族内九成员绿底逐位互异（euonymus/osmanthus/pittosporum/viburnum/nandina/hibiscus/rosa/rhododendron/camellia）', () => {
    const a = CERCIS_PRESET_COLOR_ANCHORS;
    const familyGreens = [
      0x356844, // euonymus
      0x38683a, // osmanthus
      0x31623e, // pittosporum
      0x2e5e40, // viburnum
      0x2c5a4c, // nandina
      0x3a6344, // hibiscus
      0x2f5a37, // rosa
      0x335c46, // rhododendron
      0x27523d, // camellia
    ];
    expect(a.leaf, '紫荆叶绿应 = 0x40703a（"glossy green" Bean\'s + "lustrous dark green" NC State + lf1 亮深绿双问——族内最高 G 端亮绿读向工程端）').toBe(0x40703a);
    for (const green of familyGreens) {
      expect(a.leaf, `叶绿应与族内绿底 ${green.toString(16)} 逐位互异（同绿对教训锁）`).not.toBe(green);
    }
  });

  it('花谱三端点结构合法性（紫红主读向 FOC "purplish red" + FRPS「紫红色」主锚）：紫红端 R−G 最大（主读向）、紫红端为三端最暗（深紫红端）、粉端最亮、三端点互异', () => {
    const a = CERCIS_PRESET_COLOR_ANCHORS;
    const endpoints = [a.flowerPurpleRed, a.flowerMagenta, a.flowerPink];
    expect(new Set(endpoints).size, '花谱三端点应互异').toBe(3);
    const lum = (c: number): number => ((c >> 16) & 255) + ((c >> 8) & 255) + (c & 255);
    expect(lum(a.flowerPink), '粉端应为最亮端（FRPS「或粉红色」+ NC State Pink-Purple/Lavender 粉带）').toBeGreaterThan(Math.max(lum(a.flowerPurpleRed), lum(a.flowerMagenta)));
    const rg = (c: number): number => ((c >> 16) & 255) - ((c >> 8) & 255);
    expect(rg(a.flowerPurpleRed), '紫红端 R−G 应为三端最大（紫红主读向——FOC "purplish red" + FRPS「紫红色」主锚）').toBeGreaterThan(Math.max(rg(a.flowerMagenta), rg(a.flowerPink)));
    expect(lum(a.flowerPurpleRed), '紫红端应为三端最暗（深紫红端）').toBeLessThan(Math.min(lum(a.flowerMagenta), lum(a.flowerPink)));
    expect(a.flowerPurpleRed, '紫红端应 = 0xb03a63').toBe(0xb03a63);
    expect(a.flowerMagenta, '玫紫端应 = 0xc2528f（hab1/hab2/fl2 照片 magenta-pink/red-purple 双问端）').toBe(0xc2528f);
    expect(a.flowerPink, '粉端应 = 0xe3a8c8（FRPS 粉端 + NC State 园艺谱粉带）').toBe(0xe3a8c8);
  });

  it('crown 双行互异 + 色调结构（crownBlossom 紫红主相远读混相端——花被覆枝干面 30–50% 裸枝读向 × 灰白枝干混相 / crownFoliage 叶绿远距提亮端——卡序惯例纯消费第三例的双卡冠色行需求）', () => {
    const a = CERCIS_PRESET_COLOR_ANCHORS;
    expect(a.crownBlossom).not.toBe(a.crownFoliage);
    const rOf = (c: number): number => (c >> 16) & 255;
    const gOf = (c: number): number => (c >> 8) & 255;
    const bOf = (c: number): number => c & 255;
    expect(rOf(a.crownBlossom), 'crownBlossom 应 R 主相（紫红花雾 × 灰白裸枝远距混相端——Spec §7 远距「裸枝紫红花被覆无叶紫红雾冠」）').toBeGreaterThan(gOf(a.crownBlossom));
    expect(bOf(a.crownBlossom), 'crownBlossom 应 B > G（紫调主相——紫红主读向的远读延续）').toBeGreaterThan(gOf(a.crownBlossom));
    expect(gOf(a.crownFoliage), 'crownFoliage 应 G 主相（绿叶冠远距端）').toBeGreaterThan(rOf(a.crownFoliage));
    expect(a.crownBlossom).toBe(0x9c5a72);
    expect(a.crownFoliage).toBe(0x517548);
  });
});
