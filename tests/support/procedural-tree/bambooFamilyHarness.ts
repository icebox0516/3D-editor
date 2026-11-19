/**
 * tests/support/procedural-tree/bambooFamilyHarness.ts —— bamboo（竹族）共享测试
 * Harness（T030.1h）：**族级一致性断言的共享消费面**（决策锚 DECISIONS D49 #2/#4——
 * bamboo 族级 Harness 就位〔030.2 紫竹立项门解除〕+ 族级 Harness 存在时禁逐成员复制
 * 族级断言；同族新成员测试直接消费本断言集、只写本资产新增语义测试）。
 *
 * 架构参照 = herbFamilyHarness（T015.1h）/ shrubFamilyHarness（T032 阶段二 Step B）
 * ——工程基线 JSON（docs/procedural-assets/baselines/bamboo-engineering-baseline.json，
 * schema 1.0-bamboo）= 期望值唯一源（green 字面量誊写 + 迁移后 32 组合真实构建对账
 * 双法收口）——**数值零硬编码**（数据源唯一 = Baseline 产物，防双源漂移：Baseline
 * 数据腐化或代码现状漂移时本 harness 即红，双向对账）。断言面按竹族适配（差异见
 * 各断言括注）。
 *
 * 纯函数式断言集：断言函数接受显式数据输入（成员 id、四档 totals 表、rng 全组合
 * 计数、枝盘数、profile 槽组、档间 spans、canopy 通道账目等），失败即 throw（不
 * import vitest——消费方测试文件自行 it/expect 包装）；期望值从 Baseline JSON 读取。
 * 风格约束沿 T020 / conifer/shrub/herb FamilyHarness 先例：工厂化、无模块级共享可变
 * 集合（基线载入为只读 memoize 产物，非可变登记数组）；**零 src import、零 three
 * import**（断言面若需几何侧新接口即设计错误——消费方粘合层从构建产物提取数据）。
 *
 * 断言面（bamboo 族级一致性，期望值来源字段见各函数 JSDoc；vs herb/shrub 差异在
 * 〔〕内）：
 * ① assertTriSweepAgainstBaseline —— 四档总面锁 + 预算带（8 槽 × 四档 32 组合
 *    实测〔**无卡维度**：preset 维零 profile 字段 ⇒ 双卡几何恒等〕对账 budgetRow
 *    四档带〔**无 bandPolicy 按卡分**——竹族单策略全带断言〕；High/Mid = 实测带
 *    沿精确锁〔min/max 逐位 = 带沿——枝盘 rng 涌现 ⇒ 跨槽非恒值 vs herb 全表同值〕
 *    + Low/Canopy 跨槽恒值 + meta.triangleCount = slot-0 High）
 * ② assertRngLedgerAgainstBaseline —— rng/结构计数恒等语义（**32 组合 8 槽 × 四档**
 *    最强形式 + 双卡同流结构性保证——档位只改发射不进 rng；成员恒等数值锁）
 * ③ assertWhorlBandAgainstBaseline —— 枝盘涌现带（**竹族新增**：逐秆盘数 ⊆ 成员
 *    实测带 ⊆ 成员 Spec 锚带——涌现侧锁，vs herb 无对应面）
 * ④ assertProfileSlotUniformity —— profile 槽间恒等纪律（结构计数/身份类跨槽全等
 *    + 槽差异 ⊆ 家族连续形态白名单〔**白名单为家族契约级字段**自基线读 vs moso
 *    旧本地常量〕+ 全等复制槽禁止）
 * ⑤ assertInternodeInvariants —— A5 节间归一不变量（**竹族新增**：Σ节间 = 涌现秆高
 *    + 峰位窗 + 三段序身份——真节几何的曲线缩放恒等，纯族级语义）
 * ⑥ assertHeightDiameterRankPair —— 秆高-胸径 rank 配对（**竹族新增**：正相关
 *    消费侧工程位，纯族级语义）
 * ⑦ assertTierSourceInvariance —— 档间同源不变量（**竹族新增**：四档 stats 同骨架
 *    ——标量组/internodes/axis 水平逐位同 + y 贴地常量差；纯族级语义）
 * ⑧ assertSpanRatioBandAgainstBaseline —— 档间 bbox 轮廓连续比率带（**四档面** vs
 *    herb 三档：y 比 mid/low/canopy 共带 + xz 比分档带；成员带 / familyEnvelope）
 * ⑨ assertBboxBandAgainstBaseline —— 8 槽 High 包围盒带（**绝对米制成员带不迁移
 *    族带**——竹族体量跨成员差大；与入口 proceduralProfile 声明带同数对账）
 * ⑩ assertCanopyChannelAgainstBaseline —— 独立 canopy 通道恒值账目（**竹族新增**：
 *    守恒 total = culmLines + shellCards + ≤ 预算上限恒检 + 成员三值锁〔独立通道
 *    非 BroadleafCanopyProxy 簇场〕）
 * ＋ assertDualCardAgainstBaseline —— 双卡几何恒等守恒（**竹族第三态：几何恒等型**
 *    vs herb 总面互异型 / 灌木置换守恒型——观秆色卡 = 色层路由，preset 维零 profile
 *    字段 ⇒ 双卡几何逐位恒等 + presetSplitsGeometry 不声明）
 * ＋ assertPresetsAgainstBaseline —— presets 非空（D44 承接）+ default 居首 +
 *    与基线声明一致
 * ＋ assertBuildDeterminism —— 确定性逐位相等（同 seed 两次构建属性数组逐位 +
 *    stats 全等——纯族级语义，无基线数值）
 * ＋ assertClumpAssemblyHealth —— 丛单元组装结构健康（恰 2 组 + materialIndex
 *    契约序 + 组账守恒 + minY 精确 0〔丛单元贴地〕——纯族级语义）
 * ＋ assertTierTotalAgainstBaseline —— 单档总面轻量锁（入口路由烟测消费面——
 *    预算带 + 成员带/恒值）
 * ＋ assertMetaTriangleCountAgainstBaseline —— meta.triangleCount 锁（多档起声明
 *    面取细模档——lod-spec §7）
 *
 * 判别力锁：tests/runtime/procedural/tree/bambooFamily.mutation.test.ts 四类必红
 * （数值带变异 / 恒等性破坏 / 规则违背 / 结构缺失·schema 破坏）。
 *
 * ── 新成员消费指引（第二成员紫竹 030.2 起——最小代价消费，D49 #4）──────────────
 * 1) 本资产测试文件 import 本 harness 断言，自建 buildSlot/buildTier 粘合（资产特定
 *    import 属粘合代码——T020 先例；四档取本资产构建档 + canopy 独立工厂）；
 * 2) 8 槽 × 四档实测收集后：totals 表喂 ①（新成员无行 → 只检预算行四档带；基线
 *    成员行在实测回填后生效——数值零发明）、每组合喂 ＋assertClumpAssemblyHealth、
 *    枝盘数喂 ③（成员行回填后生效）、profile 槽组喂 ④（白名单家族级恒检）、
 *    culms 喂 ⑤⑥（A5/rank——nodeCount/peakPos 自 profile 身份组）、档间 stats 喂 ⑦、
 *    档间 spans 喂 ⑧（familyEnvelope 起步）、High bbox 喂 ⑨（成员行回填后生效）、
 *    canopy 账目喂 ⑩（守恒 + 上限恒检，数值行回填后升档）；
 * 3) rng 全组合计数（真流闭包逐调用计数）喂 ②——新成员恒等语义必测；双卡分源块
 *    喂 ＋assertDualCardAgainstBaseline（观秆色卡几何恒等语义恒检——形态二态卡走
 *    行内 false 记档）；确定性块喂 ＋assertBuildDeterminism；presets 喂 ＋；
 * 4) 阈值面从代码实测提取（勿凭任务书转抄——防双源漂移）；实测数值回填本基线
 *    JSON 成员行（新成员数据先行、资格随回填升档——conifer dormant 行先例）；
 * 5) 只写本资产新增语义测试（本资产身份/结构/材质语义），族级一致性断言全部走本
 *    harness——不为该成员复制（「同构复制」式测试脚手架停增，D49 #4）。
 * 真实消费先例 = moso Structure/Lod/assets 三分件（T030.1h 迁移收口；mosoMaterials
 * 审查后零族级断言不迁移，见基线 notes.note-materials-no-family-assertions）。
 */
import baselineJson from '../../../docs/procedural-assets/baselines/bamboo-engineering-baseline.json';

// ═══════════════════════════════════════════════════════════════════
// 基线类型（消费面结构类型——schema 校验见 validateBambooBaselineSchema）
// ═══════════════════════════════════════════════════════════════════

/** 全档位（三构建档 + canopy 独立工厂档——竹族四档面 vs herb 三档） */
export type BambooTier = 'high' | 'mid' | 'low' | 'canopy';

/** 单槽四档总面实数（多材质组之和：秆组 + 卡组；无卡维度——preset 不读） */
export interface BambooTierTotals {
  high: number;
  mid: number;
  low: number;
  canopy: number;
}

/** 8 槽总面表（键 = `${slot}`——0..7） */
export type BambooTotalsBySlot = Record<string, BambooTierTotals>;

/** profile 槽记录（消费方粘合层传 BambooShapeProfile 数组——harness 零契约 import；
 *  object 宽型避免 interface ↔ Record 索引签名不兼容，内部以 Record 视图读键） */
export type BambooProfileRecord = object;

/** 单档 bbox 跨度（spanOf 粘合产物） */
export interface BambooSpanPoint {
  y: number;
  xz: number;
}

export interface BambooBaseline {
  members: string[];
  budgetRow: {
    high: { min: number | null; max: number };
    mid: { min: number; max: number };
    low: { min: number; max: number };
    canopy: { min: number | null; max: number };
  };
  triSweep: {
    members: Record<
      string,
      {
        highBand: [number, number];
        midBand: [number, number];
        lowConstant: number;
        canopyConstant: number;
        metaTriangleCount: number | null;
        metaEqualsSlot0High: boolean;
      }
    >;
  };
  rngLedger: {
    members: Record<string, { rngConstantAcrossCombos: number }>;
  };
  whorlBand: {
    members: Record<string, { band: [number, number]; specAnchor?: [number, number] }>;
  };
  profileUniformity: {
    familyContinuousKeys: string[];
  };
  spanRatio: {
    members: Record<string, { y: [number, number]; xzMid: [number, number]; xzLow: [number, number]; xzCanopy: [number, number] }>;
    familyEnvelope: { y: [number, number]; xzMid: [number, number]; xzLow: [number, number]; xzCanopy: [number, number] };
  };
  bboxBand: {
    members: Record<string, { heightBand: [number, number]; widthBand: [number, number]; tolerance: number }>;
  };
  canopyChannel: {
    members: Record<string, { total: number; culmLines: number; shellCards: number }>;
  };
  dualCard: {
    members: Record<string, { altPreset: string | null; geometryIdenticalAcrossPresets: boolean; presetSplitsGeometryUndeclared: boolean }>;
  };
  presets: {
    members: Record<string, string[]>;
  };
}

// ═══════════════════════════════════════════════════════════════════
// 基线载入 + schema 校验（期望数据损坏即红——mutation 第四类靶面）
// ═══════════════════════════════════════════════════════════════════

function schemaFail(what: string): never {
  throw new Error(`[bamboo-family-harness][基线 schema] ${what}（期望数据损坏——修复走各成员测试实测回填，勿手改产物，见基线 notes.note-no-generator）`);
}

function asFiniteNumber(value: unknown, what: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) schemaFail(`${what} 应为有限数值（实测 ${String(value)}）`);
  return value;
}

function asBool(value: unknown, what: string): boolean {
  if (typeof value !== 'boolean') schemaFail(`${what} 应为布尔值（实测 ${String(value)}）`);
  return value;
}

function asPair(value: unknown, what: string): [number, number] {
  if (!Array.isArray(value) || value.length !== 2) schemaFail(`${what} 应为二元数值区间`);
  return [asFiniteNumber(value[0], `${what}[0]`), asFiniteNumber(value[1], `${what}[1]`)];
}

function asRecord(value: unknown, what: string): Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) schemaFail(`${what} 应为对象`);
  return value as Record<string, unknown>;
}

function asStringArray(value: unknown, what: string): string[] {
  if (!Array.isArray(value) || value.length === 0 || value.some((v) => typeof v !== 'string')) {
    schemaFail(`${what} 应为非空字符串数组`);
  }
  return value as string[];
}

/** 基线 schema 校验（只校验本 harness 消费面字段——完整 schema 锁在 mutation 测试第四类） */
export function validateBambooBaselineSchema(input: unknown): asserts input is BambooBaseline {
  const root = asRecord(input, '基线根');
  const members = asStringArray(root.members, 'members');
  for (const key of ['budgetRow', 'triSweep', 'rngLedger', 'whorlBand', 'profileUniformity', 'spanRatio', 'bboxBand', 'canopyChannel', 'dualCard', 'presets']) {
    if (!(key in root)) schemaFail(`缺顶层字段 ${key}`);
  }
  const budget = asRecord(root.budgetRow, 'budgetRow');
  for (const tier of ['high', 'mid', 'low', 'canopy'] as const) {
    const t = asRecord(budget[tier], `budgetRow.${tier}`);
    asFiniteNumber(t.max, `budgetRow.${tier}.max`);
    if (t.min !== null) asFiniteNumber(t.min, `budgetRow.${tier}.min`);
  }
  const triMembers = asRecord(asRecord(root.triSweep, 'triSweep').members, 'triSweep.members');
  const rngMembers = asRecord(asRecord(root.rngLedger, 'rngLedger').members, 'rngLedger.members');
  const whorlMembers = asRecord(asRecord(root.whorlBand, 'whorlBand').members, 'whorlBand.members');
  const spanMembers = asRecord(asRecord(root.spanRatio, 'spanRatio').members, 'spanRatio.members');
  const bboxMembers = asRecord(asRecord(root.bboxBand, 'bboxBand').members, 'bboxBand.members');
  const canopyMembers = asRecord(asRecord(root.canopyChannel, 'canopyChannel').members, 'canopyChannel.members');
  const dualMembers = asRecord(asRecord(root.dualCard, 'dualCard').members, 'dualCard.members');
  const presetMembers = asRecord(asRecord(root.presets, 'presets').members, 'presets.members');
  asStringArray(asRecord(root.profileUniformity, 'profileUniformity').familyContinuousKeys, 'profileUniformity.familyContinuousKeys');
  asRecord(asRecord(root.spanRatio, 'spanRatio').familyEnvelope, 'spanRatio.familyEnvelope');
  for (const id of members) {
    if (!(id in rngMembers)) schemaFail(`rngLedger.members.${id} 缺失`);
    if (!(id in whorlMembers)) schemaFail(`whorlBand.members.${id} 缺失`);
    if (!(id in spanMembers)) schemaFail(`spanRatio.members.${id} 缺失`);
    if (!(id in dualMembers)) schemaFail(`dualCard.members.${id} 缺失`);
    if (!(id in presetMembers)) schemaFail(`presets.members.${id} 缺失`);
    const tri = asRecord(triMembers[id], `triSweep.members.${id}`);
    asPair(tri.highBand, `triSweep.members.${id}.highBand`);
    asPair(tri.midBand, `triSweep.members.${id}.midBand`);
    asFiniteNumber(tri.lowConstant, `triSweep.members.${id}.lowConstant`);
    asFiniteNumber(tri.canopyConstant, `triSweep.members.${id}.canopyConstant`);
    if (tri.metaTriangleCount !== null) asFiniteNumber(tri.metaTriangleCount, `triSweep.members.${id}.metaTriangleCount`);
    asBool(tri.metaEqualsSlot0High, `triSweep.members.${id}.metaEqualsSlot0High`);
    asFiniteNumber(asRecord(rngMembers[id], `rngLedger.members.${id}`).rngConstantAcrossCombos, `rngLedger.members.${id}.rngConstantAcrossCombos`);
    const whorl = asRecord(whorlMembers[id], `whorlBand.members.${id}`);
    asPair(whorl.band, `whorlBand.members.${id}.band`);
    if (whorl.specAnchor !== undefined) asPair(whorl.specAnchor, `whorlBand.members.${id}.specAnchor`);
    const span = asRecord(spanMembers[id], `spanRatio.members.${id}`);
    for (const t of ['y', 'xzMid', 'xzLow', 'xzCanopy'] as const) asPair(span[t], `spanRatio.members.${id}.${t}`);
    const bbox = asRecord(bboxMembers[id], `bboxBand.members.${id}`);
    asPair(bbox.heightBand, `bboxBand.members.${id}.heightBand`);
    asPair(bbox.widthBand, `bboxBand.members.${id}.widthBand`);
    asFiniteNumber(bbox.tolerance, `bboxBand.members.${id}.tolerance`);
    const canopy = asRecord(canopyMembers[id], `canopyChannel.members.${id}`);
    asFiniteNumber(canopy.total, `canopyChannel.members.${id}.total`);
    asFiniteNumber(canopy.culmLines, `canopyChannel.members.${id}.culmLines`);
    asFiniteNumber(canopy.shellCards, `canopyChannel.members.${id}.shellCards`);
    const dual = asRecord(dualMembers[id], `dualCard.members.${id}`);
    // altPreset：非空字符串 ∥ null（单卡成员——T030.5 ventricosa 首例 schema 适配，位 3/位 9 记档）
    if (!(dual.altPreset === null || (typeof dual.altPreset === 'string' && dual.altPreset !== ''))) {
      schemaFail(`dualCard.members.${id}.altPreset 应为非空字符串或 null（单卡成员）`);
    }
    asBool(dual.geometryIdenticalAcrossPresets, `dualCard.members.${id}.geometryIdenticalAcrossPresets`);
    asBool(dual.presetSplitsGeometryUndeclared, `dualCard.members.${id}.presetSplitsGeometryUndeclared`);
    asStringArray(presetMembers[id], `presets.members.${id}`);
  }
}

let cachedBaseline: BambooBaseline | null = null;

/** 载入工程基线（只读 memoize——期望值唯一来源；schema 破损即 throw）。
 *  经 Vite JSON import 直接消费在盘产物（resolveJsonModule；运行时 = vitest 解析的
 *  同一 JSON 文件——与 green 字面量誊写口径等价，全表逐位一致由成员测试消费面锁）。 */
export function loadBambooBaseline(): BambooBaseline {
  if (cachedBaseline) return cachedBaseline;
  validateBambooBaselineSchema(baselineJson);
  cachedBaseline = baselineJson;
  return cachedBaseline;
}

// ═══════════════════════════════════════════════════════════════════
// 断言内部工具
// ═══════════════════════════════════════════════════════════════════

const FAIL_TAG = '[bamboo-family-harness]';

function must(condition: boolean, message: string): void {
  if (!condition) throw new Error(`${FAIL_TAG} ${message}`);
}

function isKnownMember(member: string, baseline: BambooBaseline): boolean {
  return baseline.members.includes(member);
}

function requireFinite(value: unknown, what: string): number {
  must(typeof value === 'number' && Number.isFinite(value), `${what} 应为有限数值（实测 ${String(value)}——结构缺失/schema 破坏）`);
  return value as number;
}

function sameStrings(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

/** 8 槽键结构检查（'0'..'7' 全在——半表结构破坏即红） */
function requireEightSlotKeys(keys: readonly string[], what: string): void {
  must(keys.length === 8, `${what} 需 8 键实测（8 槽——实测 ${keys.length} 键：结构缺失）`);
  for (let slot = 0; slot < 8; slot++) {
    must(keys.includes(String(slot)), `${what} 缺槽键 '${slot}'（8 槽表结构破坏）`);
  }
}

// ═══════════════════════════════════════════════════════════════════
// ① 四档总面锁 + 预算带（期望值来源：budgetRow / triSweep.members.<id>.
//    {highBand, midBand, lowConstant, canopyConstant, metaTriangleCount}）
// ═══════════════════════════════════════════════════════════════════

/**
 * tri 横扫断言（8 槽 × 四档 32 组合——**无卡维度**〔preset 维零 profile 字段 ⇒ 双卡
 * 几何恒等，totals 不读 preset〕；vs herb 差异：**High/Mid = 实测带沿精确锁**——枝盘
 * 数逐秆 rng 涌现 ⇒ 跨槽非恒值，带沿 = 实测 min/max 逐位相等〔防带内漂移静默通过〕；
 * Low/Canopy = 跨槽恒值〔结构计数派生〕；预算带**无 bandPolicy 按卡分**——竹族单策
 * 略全带断言）：
 * - 任何成员（含新成员）恒检：每槽四档落 budgetRow（High ≤ 上限 / Mid ⊆ 区间 /
 *   Low ⊆ 区间 / Canopy ≤ 上限）；
 * - 基线成员另检：High/Mid 每槽 ⊆ 实测带 + 跨槽 min/max = 带沿逐位；Low = 恒值、
 *   Canopy = 恒值逐槽（Baseline↔代码现状一致锁，任一侧漂移即红）；
 * - metaTriangleCount（可选输入）：= slot-0 High 实测 + 基线记档值对账（多档起
 *   声明面取细模档——lod-spec §7）。
 * 新成员：无带锁 → 只检预算行 + meta 自洽（成员行实测回填后自动升档）。
 */
export function assertTriSweepAgainstBaseline(
  member: string,
  totals: BambooTotalsBySlot,
  metaTriangleCount?: number,
  baseline: BambooBaseline = loadBambooBaseline(),
): void {
  requireEightSlotKeys(Object.keys(totals), `[tri 横扫] ${member} totals`);
  const budget = baseline.budgetRow;
  const locked = isKnownMember(member, baseline) ? baseline.triSweep.members[member] : undefined;
  let highMin = Infinity;
  let highMax = -Infinity;
  let midMin = Infinity;
  let midMax = -Infinity;
  for (let slot = 0; slot < 8; slot++) {
    const row = totals[String(slot)]!;
    const high = requireFinite(row.high, `[tri 横扫] ${member} slot-${slot} high`);
    const mid = requireFinite(row.mid, `[tri 横扫] ${member} slot-${slot} mid`);
    const low = requireFinite(row.low, `[tri 横扫] ${member} slot-${slot} low`);
    const canopy = requireFinite(row.canopy, `[tri 横扫] ${member} slot-${slot} canopy`);
    must(high <= budget.high.max, `[tri 横扫] ${member} slot-${slot} High 总面 ${high} 超家族预算行 ≤ ${budget.high.max}（lod-spec §5.2 竹类行硬上限）`);
    if (budget.high.min !== null) must(high >= budget.high.min, `[tri 横扫] ${member} slot-${slot} High 总面 ${high} 低于预算行下沿 ${budget.high.min}`);
    must(mid >= budget.mid.min && mid <= budget.mid.max, `[tri 横扫] ${member} slot-${slot} Mid 总面 ${mid} 超家族预算行 ${budget.mid.min}–${budget.mid.max}（全带断言——下限防省面观感塌方）`);
    must(low >= budget.low.min && low <= budget.low.max, `[tri 横扫] ${member} slot-${slot} Low 总面 ${low} 超家族预算行 ${budget.low.min}–${budget.low.max}（全带断言）`);
    must(canopy <= budget.canopy.max, `[tri 横扫] ${member} slot-${slot} Canopy 总面 ${canopy} 超家族预算行 ≤ ${budget.canopy.max}（独立 canopy 通道——竹林背景高密度散布预算关键位）`);
    if (budget.canopy.min !== null) must(canopy >= budget.canopy.min, `[tri 横扫] ${member} slot-${slot} Canopy 总面 ${canopy} 低于预算行下沿 ${budget.canopy.min}`);
    highMin = Math.min(highMin, high);
    highMax = Math.max(highMax, high);
    midMin = Math.min(midMin, mid);
    midMax = Math.max(midMax, mid);
    if (locked) {
      must(
        high >= locked.highBand[0] && high <= locked.highBand[1],
        `[tri 横扫] ${member} slot-${slot} High 总面 ${high} 越实测带 [${locked.highBand[0]}, ${locked.highBand[1]}]（Baseline↔代码对账失配——代码漂移或基线腐化，报主代理裁定）`,
      );
      must(mid >= locked.midBand[0] && mid <= locked.midBand[1], `[tri 横扫] ${member} slot-${slot} Mid 总面 ${mid} 越实测带 [${locked.midBand[0]}, ${locked.midBand[1]}]（Baseline↔代码对账失配）`);
      must(low === locked.lowConstant, `[tri 横扫] ${member} slot-${slot} Low 总面 ${low} ≠ 跨槽恒值 ${locked.lowConstant}（结构计数派生恒值破坏——连续管/梢团计数或基线漂移）`);
      must(canopy === locked.canopyConstant, `[tri 横扫] ${member} slot-${slot} Canopy 总面 ${canopy} ≠ 跨槽恒值 ${locked.canopyConstant}（独立 canopy 通道恒值破坏）`);
    }
  }
  if (locked) {
    must(highMin === locked.highBand[0] && highMax === locked.highBand[1], `[tri 横扫] ${member} High 实测带沿 (${highMin}, ${highMax}) ≠ 基线带沿 (${locked.highBand[0]}, ${locked.highBand[1]})（带沿精确锁——min/max 逐位对账失配）`);
    must(midMin === locked.midBand[0] && midMax === locked.midBand[1], `[tri 横扫] ${member} Mid 实测带沿 (${midMin}, ${midMax}) ≠ 基线带沿 (${locked.midBand[0]}, ${locked.midBand[1]})（带沿精确锁对账失配）`);
  }
  if (metaTriangleCount !== undefined) {
    requireFinite(metaTriangleCount, `[tri 横扫] ${member} meta.triangleCount`);
    const slot0High = totals['0']?.high;
    must(slot0High !== undefined, `[tri 横扫] ${member} totals 缺 '0' 槽键（8 槽表结构破坏）`);
    must(metaTriangleCount === slot0High, `[tri 横扫] ${member} meta.triangleCount ${metaTriangleCount} 应 = slot-0 High 实测 ${slot0High}（多档起声明面取细模档——lod-spec §7）`);
    if (locked && locked.metaEqualsSlot0High && locked.metaTriangleCount !== null) {
      must(metaTriangleCount === locked.metaTriangleCount, `[tri 横扫] ${member} meta.triangleCount ${metaTriangleCount} 与基线记档 ${locked.metaTriangleCount} 不一致（Baseline↔代码对账失配）`);
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
// ＋ 单档总面轻量锁（入口路由烟测消费面——期望值来源：budgetRow +
//    triSweep.members.<id> 对应档位）
// ═══════════════════════════════════════════════════════════════════

/**
 * 单档总面断言（level 透传烟测等的轻量消费面——非全表锁）：预算带恒检（任何成员）
 * + 基线成员档位锁（high/mid ⊆ 实测带、low/canopy = 恒值）。
 */
export function assertTierTotalAgainstBaseline(
  member: string,
  tier: BambooTier,
  value: number,
  baseline: BambooBaseline = loadBambooBaseline(),
): void {
  requireFinite(value, `[单档总面] ${member} ${tier}`);
  const budget = baseline.budgetRow;
  if (tier === 'high') {
    must(value <= budget.high.max, `[单档总面] ${member} High ${value} 超预算 ≤ ${budget.high.max}`);
    if (budget.high.min !== null) must(value >= budget.high.min, `[单档总面] ${member} High ${value} 低于下沿 ${budget.high.min}`);
  } else if (tier === 'mid') {
    must(value >= budget.mid.min && value <= budget.mid.max, `[单档总面] ${member} Mid ${value} 超预算行 ${budget.mid.min}–${budget.mid.max}`);
  } else if (tier === 'low') {
    must(value >= budget.low.min && value <= budget.low.max, `[单档总面] ${member} Low ${value} 超预算行 ${budget.low.min}–${budget.low.max}`);
  } else {
    must(value <= budget.canopy.max, `[单档总面] ${member} Canopy ${value} 超预算 ≤ ${budget.canopy.max}`);
  }
  const locked = isKnownMember(member, baseline) ? baseline.triSweep.members[member] : undefined;
  if (locked) {
    if (tier === 'high') {
      must(value >= locked.highBand[0] && value <= locked.highBand[1], `[单档总面] ${member} High ${value} 越实测带 [${locked.highBand[0]}, ${locked.highBand[1]}]（Baseline↔代码对账失配）`);
    } else if (tier === 'mid') {
      must(value >= locked.midBand[0] && value <= locked.midBand[1], `[单档总面] ${member} Mid ${value} 越实测带 [${locked.midBand[0]}, ${locked.midBand[1]}]（Baseline↔代码对账失配）`);
    } else if (tier === 'low') {
      must(value === locked.lowConstant, `[单档总面] ${member} Low ${value} ≠ 恒值 ${locked.lowConstant}（结构计数派生恒值破坏）`);
    } else {
      must(value === locked.canopyConstant, `[单档总面] ${member} Canopy ${value} ≠ 恒值 ${locked.canopyConstant}（独立 canopy 通道恒值破坏）`);
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
// ② rng/结构计数恒等语义（期望值来源：rngLedger.members.<id>.
//    rngConstantAcrossCombos——组合数不限于三十二）
// ═══════════════════════════════════════════════════════════════════

/**
 * rng 账目断言（**全组合严格恒等**——组合数不限于三十二；moso 最强形式 = 8 槽 ×
 * 四档 32 组合 + 双卡同流〔preset 维零 profile 字段的结构性保证〕：档位只改发射不
 * 进 rng〔Low 连续管/梢团卡/Canopy 叶幕壳全部自同一消费流映射派生〕+ 卡候选足额
 * 消费后按枝下高段/存活率丢弃——丢弃 = 消费后映射不破恒等；任何条件跳过消费都违约）：
 * - rngCallsByCombo（键 = 消费方自定组合标签，≥1 项——moso 典型为 32 组合
 *   `${slot}/${tier}`）全组合严格恒等（任何成员恒检）；
 * - 基线成员：数值锁（rngConstantAcrossCombos——Baseline↔代码对账）。
 * 新成员：恒等语义必测（rngLedger.newMemberRule）。
 */
export function assertRngLedgerAgainstBaseline(
  member: string,
  rngCallsByCombo: Readonly<Record<string, number>>,
  baseline: BambooBaseline = loadBambooBaseline(),
): void {
  const keys = Object.keys(rngCallsByCombo);
  must(keys.length > 0, `[rng 账目] ${member} rng 计数表应非空（结构缺失）`);
  for (const key of keys) requireFinite(rngCallsByCombo[key], `[rng 账目] ${member} ${key} rng 消费`);
  const first = rngCallsByCombo[keys[0]!]!;
  for (const key of keys) {
    must(rngCallsByCombo[key] === first, `[rng 账目] ${member} rng 消费全组合应恒等（实测 ${key}=${rngCallsByCombo[key]} ≠ ${keys[0]}=${first}——档位只改发射不进 rng；槽间/档间破恒等即随机流重排）`);
  }
  if (isKnownMember(member, baseline)) {
    const ledger = baseline.rngLedger.members[member]!;
    must(first === ledger.rngConstantAcrossCombos, `[rng 账目] ${member} rng 恒等数值 ${first} ≠ 基线记档 ${ledger.rngConstantAcrossCombos}（Baseline↔代码对账失配）`);
  }
}

// ═══════════════════════════════════════════════════════════════════
// ③ 枝盘涌现带（期望值来源：whorlBand.members.<id>.{band, specAnchor}）
// ═══════════════════════════════════════════════════════════════════

/**
 * 枝盘涌现带断言（**竹族新增**：冠部枝盘数 = 枝下高比域 × 节数结构性涌现——非独立
 * profile 字段，涌现侧锁）：
 * - whorlCounts（逐秆盘数实数列表，非空——消费方自 8 槽构建 stats 展平）逐秆 ⊆
 *   成员实测带 band + ⊆ 成员 Spec 锚带 specAnchor（若声明——Spec 事实非族带）；
 * - 新成员：成员行实测回填后生效（回填前只检非负有限——涌现带为成员实测带，竹种
 *   间枝盘谱差异归各自 Spec）。
 */
export function assertWhorlBandAgainstBaseline(
  member: string,
  whorlCounts: readonly number[],
  baseline: BambooBaseline = loadBambooBaseline(),
): void {
  must(whorlCounts.length > 0, `[枝盘带] ${member} 枝盘数列表应非空（结构缺失）`);
  for (let i = 0; i < whorlCounts.length; i++) {
    const n = requireFinite(whorlCounts[i], `[枝盘带] ${member} [${i}]`);
    must(n >= 0 && Number.isInteger(n), `[枝盘带] ${member} [${i}] 枝盘数 ${n} 应为非负整数（结构缺失）`);
  }
  const locked = isKnownMember(member, baseline) ? baseline.whorlBand.members[member] : undefined;
  if (!locked) return; // 新成员回填前只检结构（成员行实测回填后带断言生效）
  for (let i = 0; i < whorlCounts.length; i++) {
    const n = whorlCounts[i]!;
    must(n >= locked.band[0] && n <= locked.band[1], `[枝盘带] ${member} [${i}] 枝盘 ${n} 越涌现带 [${locked.band[0]}, ${locked.band[1]}]（枝下高比 × 节数结构性涌现——越带即回调 branchStart 域）`);
    if (locked.specAnchor) {
      must(n >= locked.specAnchor[0] && n <= locked.specAnchor[1], `[枝盘带] ${member} [${i}] 枝盘 ${n} 越 Spec 锚带 [${locked.specAnchor[0]}, ${locked.specAnchor[1]}]（成员 Reference Spec 事实锚——现实依据失配报主代理）`);
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
// ④ profile 槽间恒等纪律（期望值来源：profileUniformity.familyContinuousKeys
//    ——家族契约级连续形态白名单）
// ═══════════════════════════════════════════════════════════════════

/**
 * profile 槽间恒等断言（BambooShapeProfile 槽间恒等纪律的账目面——家族契约模块级
 * 承诺）：结构计数类（culmCount/nodeCount/branchesPerNode/clusterCardT/culmTopology）
 * 与身份类（culmTaper/internode 全组/culumMaterial 全组/卡尺寸域）跨槽逐位全等
 * ——**伪差异禁止**（非白名单键任何差异即红）；槽差异 ⊆ 家族连续形态白名单
 * （自基线读——契约转正时同步复核，见基线 notes.note-profile-draft-contract）；
 * 全等复制槽禁止（slot>0 应有真实差异）。
 */
export function assertProfileSlotUniformity(
  member: string,
  profiles: readonly BambooProfileRecord[],
  baseline: BambooBaseline = loadBambooBaseline(),
): void {
  must(profiles.length >= 2, `[profile 槽恒等] ${member} profiles 应 ≥2 槽（实测 ${profiles.length}——结构缺失）`);
  const whitelist = new Set(baseline.profileUniformity.familyContinuousKeys);
  const base = profiles[0]! as Record<string, unknown>;
  const baseKeys = Object.keys(base);
  const sameValue = (a: unknown, b: unknown): boolean => {
    if (a !== null && typeof a === 'object') return JSON.stringify(a) === JSON.stringify(b);
    return a === b;
  };
  for (let slot = 1; slot < profiles.length; slot++) {
    const p = profiles[slot]! as Record<string, unknown>;
    const keys = Object.keys(p);
    must(
      keys.length === baseKeys.length && baseKeys.every((k) => k in p),
      `[profile 槽恒等] ${member} slot-${slot} 键集与 slot-0 不一致（结构缺失——profile 字段面槽间破坏）`,
    );
    const diffs: string[] = [];
    for (const key of baseKeys) {
      if (!sameValue(base[key], p[key])) diffs.push(key);
    }
    for (const key of diffs) {
      must(whitelist.has(key), `[profile 槽恒等] ${member} slot-${slot} 差异键 ${key} 不在家族连续形态白名单（伪差异禁止——结构计数/身份类跨槽恒等纪律破坏；白名单扩充走契约转正复核）`);
    }
    must(diffs.length > 0, `[profile 槽恒等] ${member} slot-${slot} 应有真实差异（非全等复制槽——连续形态参数承担槽差异）`);
  }
}

// ═══════════════════════════════════════════════════════════════════
// ⑤ A5 节间归一不变量（纯族级语义——nodeCount/peakPos 消费方自 profile 身份组）
// ═══════════════════════════════════════════════════════════════════

/** 单秆节间账目输入（消费方粘合层自构建 stats.culms 提取） */
export interface BambooInternodeCulm {
  /** 秆序号（失败消息定位） */
  index: number;
  /** 节间长序列（长度 = nodeCount） */
  internodes: readonly number[];
  /** 涌现秆高（Σ节间归一缩放目标） */
  height: number;
}

/**
 * A5 节间归一不变量断言（**竹族新增**——真节几何的曲线缩放恒等）：
 * - Σ(节间长) = 涌现秆高（±1e-9——曲线形状与体量解耦：体量轴槽内展开不动曲线身份）；
 * - internodes 长度 = nodeCount（节位分段拓扑基）；
 * - 峰位窗：argmax ∈ [round(peakPos×nodeCount−0.5)−1, round(peakPos×nodeCount−0.5)]
 *   （峰位工程位 ±1——曲线摆位涌现窗）；
 * - 三段序身份：严格增至峰位再递减（基密-中长-梢短）+ 段均长序 base < mid > tip
 *   （段界 = nodeCount 比例分位 10% / 45%–66.7% / 90%——n=60 复现 (0,6)/(27,40)/(54,60)）。
 */
export function assertInternodeInvariants(
  member: string,
  culms: readonly BambooInternodeCulm[],
  nodeCount: number,
  peakPos: number,
  baseline: BambooBaseline = loadBambooBaseline(),
): void {
  must(culms.length > 0, `[A5 节间] ${member} culms 应非空（结构缺失）`);
  requireFinite(nodeCount, `[A5 节间] ${member} nodeCount`);
  requireFinite(peakPos, `[A5 节间] ${member} peakPos`);
  void baseline; // 语义断言无基线数值（nodeCount/peakPos 消费方自 profile 身份组传入）
  const peakIndex = Math.round(peakPos * nodeCount - 0.5);
  const baseEnd = Math.max(1, Math.round(nodeCount * 0.1));
  const midStart = Math.round(nodeCount * 0.45);
  const midEnd = Math.round((nodeCount * 2) / 3);
  const tipStart = Math.round(nodeCount * 0.9);
  for (const culm of culms) {
    const ins = culm.internodes;
    must(ins.length === nodeCount, `[A5 节间] ${member} 秆 ${culm.index} 节间数 ${ins.length} ≠ nodeCount ${nodeCount}（节位分段拓扑基破坏）`);
    let sum = 0;
    for (let i = 0; i < ins.length; i++) sum += requireFinite(ins[i], `[A5 节间] ${member} 秆 ${culm.index} 节间[${i}]`);
    must(Math.abs(sum - culm.height) < 1e-9, `[A5 节间] ${member} 秆 ${culm.index} Σ节间 ${sum} ≠ 涌现秆高 ${culm.height}（归一缩放恒等破坏——曲线与体量解耦失配）`);
    let argmax = 0;
    for (let i = 1; i < ins.length; i++) if (ins[i]! > ins[argmax]!) argmax = i;
    must(argmax >= peakIndex - 1 && argmax <= peakIndex, `[A5 节间] ${member} 秆 ${culm.index} 峰位 ${argmax} 越窗 [${peakIndex - 1}, ${peakIndex}]（peakPos ${peakPos} × nodeCount ${nodeCount} 曲线摆位涌现窗破坏）`);
    for (let i = 1; i <= argmax; i++) {
      must(ins[i]! > ins[i - 1]!, `[A5 节间] ${member} 秆 ${culm.index} 基段应严格增长（i=${i}：${ins[i]} ≤ ${ins[i - 1]}）`);
    }
    for (let i = argmax + 1; i < ins.length; i++) {
      must(ins[i]! < ins[i - 1]!, `[A5 节间] ${member} 秆 ${culm.index} 梢段应递减（i=${i}：${ins[i]} ≥ ${ins[i - 1]}）`);
    }
    const segMean = (a: number, b: number): number => ins.slice(a, b).reduce((x, y) => x + y, 0) / (b - a);
    const baseMean = segMean(0, baseEnd);
    const midMean = segMean(midStart, midEnd);
    const tipMean = segMean(tipStart, nodeCount);
    must(baseMean < midMean, `[A5 节间] ${member} 秆 ${culm.index} 基段均长 ${baseMean} 应 < 中段均长 ${midMean}（基密-中长-梢短三段身份序破坏）`);
    must(tipMean < midMean, `[A5 节间] ${member} 秆 ${culm.index} 梢段均长 ${tipMean} 应 < 中段均长 ${midMean}（三段身份序破坏）`);
  }
}

// ═══════════════════════════════════════════════════════════════════
// ⑥ 秆高-胸径 rank 配对（纯族级语义——正相关消费侧工程位）
// ═══════════════════════════════════════════════════════════════════

/** 单秆体量输入（消费方粘合层自构建 stats.culms 提取） */
export interface BambooRankCulm {
  height: number;
  diameter: number;
}

/**
 * 秆高-胸径 rank 配对断言：丛内两两配对非降序（高秆配粗径——正相关读向的消费侧
 * 工程位；等值并列合法——非严格序）。
 */
export function assertHeightDiameterRankPair(member: string, culms: readonly BambooRankCulm[]): void {
  must(culms.length > 0, `[rank 配对] ${member} culms 应非空（结构缺失）`);
  for (const culm of culms) {
    requireFinite(culm.height, `[rank 配对] ${member} height`);
    requireFinite(culm.diameter, `[rank 配对] ${member} diameter`);
  }
  for (let i = 0; i < culms.length; i++) {
    for (let j = i + 1; j < culms.length; j++) {
      const a = culms[i]!;
      const b = culms[j]!;
      if (a.height < b.height) {
        must(a.diameter <= b.diameter, `[rank 配对] ${member} 秆高序与胸径序应正相关（${a.height} < ${b.height} 但 ${a.diameter} > ${b.diameter}——高秆配粗径消费侧配对破坏）`);
      } else if (a.height > b.height) {
        must(a.diameter >= b.diameter, `[rank 配对] ${member} 秆高序与胸径序应正相关（${a.height} > ${b.height} 但 ${a.diameter} < ${b.diameter}）`);
      }
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
// ⑦ 档间同源不变量（纯族级语义——同 rng 流同骨架，档位只改发射）
// ═══════════════════════════════════════════════════════════════════

/** 单档同源 stats 输入（消费方粘合层自构建产物提取） */
export interface BambooTierSourceStats {
  totalHeight: number;
  cardCandidates: number;
  culms: readonly {
    index: number;
    baseX: number;
    baseZ: number;
    height: number;
    diameter: number;
    leanDeg: number;
    branchStartRatio: number;
    whorlCount: number;
    tipDroop: number;
    ageT: number;
    internodes: readonly number[];
    axis: readonly { x: number; y: number; z: number }[];
  }[];
}

/**
 * 档间同源不变量断言（**竹族新增**——lod-spec §2.3 档间不变量义务面；同 rng 流 ⇒
 * 同骨架，发射阶段零 rng）：
 * - 四档 stats 标量组（totalHeight/cardCandidates）恒等 + 逐秆标量组〔体量/径/倾角/
 *   枝下高比/盘数/弯垂/ageT〕+ internodes 逐位全等；
 * - axis 水平逐位同（x/z）+ y = 同骨架 − 档位贴地常量差（|dy| < 5mm——管帧/径向差
 *   ⇒ minY 微差；贴地语义一致由 minY 恒 0 承担〔assertClumpAssemblyHealth〕）。
 */
export function assertTierSourceInvariance(
  member: string,
  tiers: Readonly<Record<BambooTier, BambooTierSourceStats>>,
  baseline: BambooBaseline = loadBambooBaseline(),
): void {
  void baseline; // 语义断言无基线数值
  for (const tier of ['high', 'mid', 'low', 'canopy'] as const) {
    if (tiers[tier] === undefined) throw new Error(`${FAIL_TAG} [档间同源] ${member} 缺 ${tier} 档 stats（结构缺失——四档面不完整）`);
  }
  const high = tiers.high;
  requireFinite(high.totalHeight, `[档间同源] ${member} high totalHeight`);
  for (const tier of ['mid', 'low', 'canopy'] as const) {
    const t = tiers[tier];
    must(t.totalHeight === high.totalHeight, `[档间同源] ${member} ${tier} 主秆涌现高 ${t.totalHeight} ≠ High ${high.totalHeight}（同 rng 流同骨架破坏——发射阶段零 rng）`);
    must(t.cardCandidates === high.cardCandidates, `[档间同源] ${member} ${tier} 卡候选 ${t.cardCandidates} ≠ High ${high.cardCandidates}（候选计划档间漂移）`);
    must(t.culms.length === high.culms.length, `[档间同源] ${member} ${tier} 秆数 ${t.culms.length} ≠ High ${high.culms.length}`);
    for (let i = 0; i < high.culms.length; i++) {
      const a = high.culms[i]!;
      const b = t.culms[i]!;
      for (const key of ['index', 'baseX', 'baseZ', 'height', 'diameter', 'leanDeg', 'branchStartRatio', 'whorlCount', 'tipDroop', 'ageT'] as const) {
        must(b[key] === a[key], `[档间同源] ${member} ${tier} 秆 ${i} 字段 ${key} 应逐位同源（${String(b[key])} ≠ ${String(a[key])}）`);
      }
      must(JSON.stringify(b.internodes) === JSON.stringify(a.internodes), `[档间同源] ${member} ${tier} 秆 ${i} 节间序列应逐位同源（A5 曲线不读档位）`);
      must(b.axis.length === a.axis.length, `[档间同源] ${member} ${tier} 秆 ${i} 轴点数 ${b.axis.length} ≠ High ${a.axis.length}`);
      const dy = b.axis[0]!.y - a.axis[0]!.y;
      must(Math.abs(dy) < 5e-3, `[档间同源] ${member} ${tier} 秆 ${i} 贴地常量差 ${dy} 应 <5mm（管帧/径向差 ⇒ minY 微差）`);
      for (let k = 0; k < a.axis.length; k++) {
        must(b.axis[k]!.x === a.axis[k]!.x, `[档间同源] ${member} ${tier} 秆 ${i} 轴 x 应逐位同（水平零平移）`);
        must(b.axis[k]!.z === a.axis[k]!.z, `[档间同源] ${member} ${tier} 秆 ${i} 轴 z 应逐位同`);
        must(Math.abs(b.axis[k]!.y - a.axis[k]!.y - dy) < 1e-9, `[档间同源] ${member} ${tier} 秆 ${i} 轴 y 差应恒为单一贴地常量`);
      }
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
// ⑧ 档间 bbox 轮廓连续比率带（期望值来源：spanRatio.{members.<id>,
//    familyEnvelope}——竹族四档面）
// ═══════════════════════════════════════════════════════════════════

/**
 * 档间轮廓连续断言（「同一丛远近都是那丛」——**四档面** vs herb 三档）：
 * - y 比（mid/low/canopy 共带）：thinStations 恒保末站 ⇒ 秆顶档间同高；
 * - xz 比分档带：mid = stride 卡减不塌轮廓 / low = 连续管 + 梢团代表域 /
 *   canopy = 壳卡余量外扩（远读剪影吞并语义）；
 * - 基线成员：各自比率带行；新成员：familyEnvelope 包络起步（包络外即红）。
 */
export function assertSpanRatioBandAgainstBaseline(
  member: string,
  spans: { high: BambooSpanPoint; mid: BambooSpanPoint; low: BambooSpanPoint; canopy: BambooSpanPoint },
  tag = '',
  baseline: BambooBaseline = loadBambooBaseline(),
): void {
  const where = tag ? `${member} ${tag}` : member;
  for (const tier of ['high', 'mid', 'low', 'canopy'] as const) {
    requireFinite(spans[tier].y, `[档间比率] ${where} ${tier} y span`);
    requireFinite(spans[tier].xz, `[档间比率] ${where} ${tier} xz span`);
  }
  must(spans.high.y > 0 && spans.high.xz > 0, `[档间比率] ${where} High span 应 > 0（比率分母——结构缺失）`);
  const known = isKnownMember(member, baseline);
  const memberBand = known ? baseline.spanRatio.members[member] : undefined;
  const band = memberBand ?? baseline.spanRatio.familyEnvelope;
  const source = memberBand ? '成员比率带' : 'familyEnvelope 包络（新成员起步）';
  for (const tier of ['mid', 'low', 'canopy'] as const) {
    const yRatio = spans[tier].y / spans.high.y;
    must(yRatio >= band.y[0] && yRatio <= band.y[1], `[档间比率] ${where} ${tier} y 比 ${yRatio.toFixed(4)} 超带 [${band.y[0]}, ${band.y[1]}]（${source}——秆顶档间同高）`);
  }
  const xzChecks: ReadonlyArray<readonly [BambooTier, [number, number], string]> = [
    ['mid', band.xzMid, 'stride 卡减不塌轮廓'],
    ['low', band.xzLow, '连续管 + 梢团代表域'],
    ['canopy', band.xzCanopy, '壳卡余量外扩（远读剪影吞并语义）'],
  ];
  for (const [tier, xzBand, why] of xzChecks) {
    const xzRatio = spans[tier].xz / spans.high.xz;
    must(xzRatio >= xzBand[0] && xzRatio <= xzBand[1], `[档间比率] ${where} ${tier} xz 比 ${xzRatio.toFixed(4)} 超带 [${xzBand[0]}, ${xzBand[1]}]（${source}——${why}）`);
  }
}

// ═══════════════════════════════════════════════════════════════════
// ⑨ 8 槽 High 包围盒带（期望值来源：bboxBand.members.<id>.
//    {heightBand, widthBand, tolerance}——绝对米制成员带）
// ═══════════════════════════════════════════════════════════════════

/**
 * 8 槽 High bbox 带断言（**绝对米制成员带——不迁移族带**：竹族体量跨成员差大
 * 〔毛竹 10–16m ↔ 紫竹 2–5m 级〕；与入口 meta.proceduralProfile 声明带同数对账）：
 * - bboxBySlot（键 '0'..'7'——8 槽 High 实测 {h, w}）逐槽 h ⊆ heightBand ± tolerance、
 *   w ⊆ widthBand ± tolerance；
 * - 新成员：成员行实测回填后生效（回填前只检有限性——体量带为成员实测带非族带）。
 */
export function assertBboxBandAgainstBaseline(
  member: string,
  bboxBySlot: Readonly<Record<string, { h: number; w: number }>>,
  baseline: BambooBaseline = loadBambooBaseline(),
): void {
  requireEightSlotKeys(Object.keys(bboxBySlot), `[bbox 带] ${member} bboxBySlot`);
  const locked = isKnownMember(member, baseline) ? baseline.bboxBand.members[member] : undefined;
  for (let slot = 0; slot < 8; slot++) {
    const b = bboxBySlot[String(slot)]!;
    const h = requireFinite(b.h, `[bbox 带] ${member} slot-${slot} h`);
    const w = requireFinite(b.w, `[bbox 带] ${member} slot-${slot} w`);
    if (!locked) continue; // 新成员回填前只检结构（成员行实测回填后带断言生效）
    must(h >= locked.heightBand[0] - locked.tolerance && h <= locked.heightBand[1] + locked.tolerance, `[bbox 带] ${member} slot-${slot} bbox 高 ${h} 越声明带 [${locked.heightBand[0]}, ${locked.heightBand[1]}]（±${locked.tolerance}——与入口 proceduralProfile 对账同数）`);
    must(w >= locked.widthBand[0] - locked.tolerance && w <= locked.widthBand[1] + locked.tolerance, `[bbox 带] ${member} slot-${slot} bbox 宽 ${w} 越声明带 [${locked.widthBand[0]}, ${locked.widthBand[1]}]（±${locked.tolerance}）`);
  }
}

// ═══════════════════════════════════════════════════════════════════
// ⑩ 独立 canopy 通道恒值账目（期望值来源：canopyChannel.members.<id>.
//    {total, culmLines, shellCards} + budgetRow.canopy）
// ═══════════════════════════════════════════════════════════════════

/**
 * 独立 canopy 通道账目断言（**竹族新增**——独立 canopy 通道首例：非
 * BroadleafCanopyProxy 簇场，speciesRegistry independentCanopy 行声明 +
 * CanopySourceCache 分流；整丛合并 = 竹林背景高密度散布预算关键位）：
 * - 恒检（任何成员）：total = culmLines + shellCards（账目守恒）+ total ≤
 *   budgetRow.canopy.max；
 * - 基线成员：三值逐位锁（跨槽恒值——结构计数派生）。
 * 新成员：守恒 + 上限恒检（恒等语义必测），数值行实测回填后升档。
 */
export function assertCanopyChannelAgainstBaseline(
  member: string,
  channel: { total: number; culmLines: number; shellCards: number },
  baseline: BambooBaseline = loadBambooBaseline(),
): void {
  const total = requireFinite(channel.total, `[canopy 通道] ${member} total`);
  const culmLines = requireFinite(channel.culmLines, `[canopy 通道] ${member} culmLines`);
  const shellCards = requireFinite(channel.shellCards, `[canopy 通道] ${member} shellCards`);
  must(total === culmLines + shellCards, `[canopy 通道] ${member} 账目不守恒：total ${total} ≠ culmLines ${culmLines} + shellCards ${shellCards}（秆线管 + 叶幕壳分解账破坏）`);
  must(total <= baseline.budgetRow.canopy.max, `[canopy 通道] ${member} total ${total} 超预算 ≤ ${baseline.budgetRow.canopy.max}（独立 canopy 通道预算关键位）`);
  const locked = isKnownMember(member, baseline) ? baseline.canopyChannel.members[member] : undefined;
  if (locked) {
    must(total === locked.total, `[canopy 通道] ${member} total ${total} ≠ 基线恒值 ${locked.total}（独立通道恒值破坏——跨槽/跨批次漂移）`);
    must(culmLines === locked.culmLines, `[canopy 通道] ${member} culmLines ${culmLines} ≠ 基线记档 ${locked.culmLines}（Baseline↔代码对账失配）`);
    must(shellCards === locked.shellCards, `[canopy 通道] ${member} shellCards ${shellCards} ≠ 基线记档 ${locked.shellCards}（Baseline↔代码对账失配）`);
  }
}

// ═══════════════════════════════════════════════════════════════════
// ＋ 双卡几何恒等守恒（期望值来源：dualCard.members.<id>.
//    {altPreset, geometryIdenticalAcrossPresets, presetSplitsGeometryUndeclared}）
// ═══════════════════════════════════════════════════════════════════

/** 双卡断言输入（消费方粘合层自入口 build 双卡实测提取） */
export interface BambooDualCardInput {
  /** 双卡 position 数组逐位恒等（观秆色卡 = 色层路由——家族结构性保证） */
  positionsIdentical: boolean;
  /** 四属性 FNV 指纹同构（可选消费面——入口烟测侧） */
  fingerprintsIdentical?: boolean;
  /** meta.presetSplitsGeometry 声明值（undefined = 不声明——色不进几何） */
  metaPresetSplitsGeometry: unknown;
}

/**
 * 双卡断言（D19.2 presetSplitsGeometry 语义位——**竹族第三态：几何恒等型** vs herb
 * 总面互异型 / 灌木置换守恒型）：
 * - 双卡 position 恒等**任何成员恒检**（家族结构性保证：preset 维零 profile 字段 =
 *   双卡 rng 恒等 + 几何逐位恒等——观秆类 preset = 色层路由，同几何即真共享；
 *   culm 材质随卡分叉、geometry/深度跨卡共享单份归 Runtime 侧）；
 * - 基线成员：geometryIdenticalAcrossPresets=true → 指纹消费面（若传入）同构；
 *   presetSplitsGeometryUndeclared=true → meta 声明位必须缺省。
 * 未来成员形态二态卡走行内 geometryIdenticalAcrossPresets=false 记档 + 资产测试侧
 * 自锁差分账目（herb 分源型同构）。
 */
export function assertDualCardAgainstBaseline(
  member: string,
  dual: BambooDualCardInput,
  baseline: BambooBaseline = loadBambooBaseline(),
): void {
  const locked = isKnownMember(member, baseline) ? baseline.dualCard.members[member] : undefined;
  // 单卡成员（altPreset = null——T030.5 ventricosa 首例）：双卡恒等面不适用
  // （无第二卡——恒等由「preset 维零 profile 字段 + 几何函数零 preset 参」
  // 结构性承担）；只检 presetSplitsGeometry 声明位
  if (locked && locked.altPreset === null) {
    if (locked.presetSplitsGeometryUndeclared) {
      must(dual.metaPresetSplitsGeometry === undefined, `[双卡] ${member} presetSplitsGeometry 应不声明（单卡成员——缺省 = 色不进几何；实测 ${String(dual.metaPresetSplitsGeometry)}）`);
    }
    return;
  }
  must(dual.positionsIdentical, `[双卡] ${member} 双卡 position 数组应逐位恒等（竹族观秆色卡结构性保证——preset 维零 profile 字段 ⇒ 双卡几何恒等；同几何差异即伪色层路由）`);
  if (locked) {
    if (locked.geometryIdenticalAcrossPresets) {
      must(dual.fingerprintsIdentical !== false, `[双卡] ${member} 双卡四属性 FNV 指纹应同构（geometryIdenticalAcrossPresets=true——几何/uv/烘焙 attribute 全恒等的紧凑对账面）`);
    }
    if (locked.presetSplitsGeometryUndeclared) {
      must(dual.metaPresetSplitsGeometry === undefined, `[双卡] ${member} presetSplitsGeometry 应不声明（缺省 = 色不进几何——D44 #3 跨卡共享 geometry/深度链；实测 ${String(dual.metaPresetSplitsGeometry)}）`);
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
// ＋ presets 非空（期望值来源：presets.members.<id>——D44 族门承接）
// ═══════════════════════════════════════════════════════════════════

/**
 * presets 断言：非空（D44——无证据不建卡、有证据必建卡，零卡 = 声明缺失）+
 * default 卡居首（DEFAULT_COLOR_PRESET_ID 语义位——浏览/散布缺省锚）；
 * 基线成员另对账基线声明（排序比较——恰卡集由基线对账承证）。
 */
export function assertPresetsAgainstBaseline(
  member: string,
  presetIds: readonly string[],
  baseline: BambooBaseline = loadBambooBaseline(),
): void {
  must(Array.isArray(presetIds) && presetIds.length > 0, `[presets] ${member} presets 声明应非空（实测 ${presetIds.length} 卡——D44 族门承接：零卡 = 声明缺失）`);
  for (const id of presetIds) must(typeof id === 'string' && id.length > 0, `[presets] ${member} preset id 应为非空字符串（实测 ${String(id)}）`);
  must(presetIds[0] === 'default', `[presets] ${member} default 卡应居首（实测首位 ${String(presetIds[0])}——DEFAULT_COLOR_PRESET_ID 单一真相源语义位）`);
  if (isKnownMember(member, baseline)) {
    const expected = [...baseline.presets.members[member]!].sort();
    const actual = [...presetIds].sort();
    must(sameStrings(actual, expected), `[presets] ${member} presets [${actual.join(', ')}] 与基线声明 [${expected.join(', ')}] 不一致（Baseline↔代码对账失配）`);
  }
}

// ═══════════════════════════════════════════════════════════════════
// ＋ 确定性逐位相等（纯族级语义——无基线数值）
// ═══════════════════════════════════════════════════════════════════

/**
 * 确定性断言（同 seed + 同 profile + 同档位两次构建 → 全属性逐位相等、stats 全等
 * ——程序化确定性核心；属性表消费方传 moso 五属性 {position, normal, uv, aLeafRand,
 * aBend} 或其子集）。stats 全等以 JSON 序列化比较承证（同构 plain 对象——两次构建
 * 同形状，键序稳定）。
 */
export function assertBuildDeterminism(
  member: string,
  a: { attrArrays: Readonly<Record<string, ArrayLike<number>>>; stats: unknown },
  b: { attrArrays: Readonly<Record<string, ArrayLike<number>>>; stats: unknown },
): void {
  for (const key of Object.keys(a.attrArrays)) {
    const arrA = a.attrArrays[key]!;
    const arrB = b.attrArrays[key];
    must(arrB !== undefined, `[确定性] ${member} 属性 ${key} 第二次构建缺失（结构缺失）`);
    must(arrA.length === arrB!.length, `[确定性] ${member} 属性 ${key} 长度 ${arrA.length} ≠ ${arrB!.length}（两次构建应逐位相等）`);
    for (let i = 0; i < arrA.length; i++) {
      must(arrA[i] === arrB![i], `[确定性] ${member} 属性 ${key}[${i}] 两次构建不逐位相等（${String(arrA[i])} ≠ ${String(arrB![i])}——确定性破坏）`);
    }
  }
  must(JSON.stringify(a.stats) === JSON.stringify(b.stats), `[确定性] ${member} stats 账目两次构建应全等（确定性破坏——逐字段对账见消费方粘合）`);
}

// ═══════════════════════════════════════════════════════════════════
// ＋ 丛单元组装结构健康（纯族级语义——无基线数值）
// ═══════════════════════════════════════════════════════════════════

/** 单组合结构健康输入（消费方粘合层从几何实测提取） */
export interface BambooClumpHealth {
  /** 组合标签（如 `slot-3 mid`——失败消息定位） */
  tag: string;
  /** 几何组数（D15 免组膨胀——恰 2：秆 0 / 卡 1） */
  groupCount: number;
  /** 组 0 materialIndex（契约序首位；undefined〔three.js BufferGroup 可选〕→ 契约序断言即红） */
  group0MaterialIndex: number | undefined;
  /** 组 1 materialIndex（契约序次位；同上——undefined 即红） */
  group1MaterialIndex: number | undefined;
  /** 组 0 三角数（= 秆组：真节几何/连续管） */
  group0Tris: number;
  /** 组 1 三角数（= 卡组：叶簇卡 × 2） */
  group1Tris: number;
  /** position 顶点总数 */
  positionCount: number;
  /** stats.culmTriangles（组账守恒对账面） */
  culmTriangles: number;
  /** stats.cardTriangles（组账守恒对账面） */
  cardTriangles: number;
  /** stats.totalTriangles */
  totalTriangles: number;
  /** bbox minY（贴地契约——丛单元语义：地面秆基贴地，精确 0） */
  minY: number;
}

/**
 * 丛单元组装结构健康断言（族级不变量——恰 2 组 + materialIndex 契约序 + 组账守恒 +
 * minY 精确 0〔丛单元贴地语义——竹族地面秆基贴地，无 herb 型 ±1e-3 容差位〕；
 * 期望面为纯结构语义，无数值基线）。
 */
export function assertClumpAssemblyHealth(combo: BambooClumpHealth): void {
  const { tag } = combo;
  must(combo.groupCount === 2, `[组合健康] ${tag} 应恰 2 组（D15 免组膨胀——秆 0 / 卡 1；实测 ${combo.groupCount}）`);
  must(combo.group0MaterialIndex === 0, `[组合健康] ${tag} 组 0 materialIndex 应 = 0（materialIndex 契约序）`);
  must(combo.group1MaterialIndex === 1, `[组合健康] ${tag} 组 1 materialIndex 应 = 1（materialIndex 契约序）`);
  must(combo.group0Tris === combo.culmTriangles, `[组合健康] ${tag} 组 0 三角 ${combo.group0Tris} 应 = stats.culmTriangles ${combo.culmTriangles}（组账守恒——秆组）`);
  must(combo.group1Tris === combo.cardTriangles, `[组合健康] ${tag} 组 1 三角 ${combo.group1Tris} 应 = stats.cardTriangles ${combo.cardTriangles}（组账守恒——卡组）`);
  must(combo.group0Tris + combo.group1Tris === combo.positionCount / 3, `[组合健康] ${tag} 组账和 ${combo.group0Tris + combo.group1Tris} 应 = positionCount/3 ${combo.positionCount / 3}（全账守恒）`);
  must(combo.totalTriangles === combo.positionCount / 3, `[组合健康] ${tag} stats.totalTriangles ${combo.totalTriangles} 应 = positionCount/3 ${combo.positionCount / 3}（总账守恒）`);
  must(combo.minY === 0, `[组合健康] ${tag} minY ${combo.minY} 应精确 0（丛单元贴地语义——地面秆基贴地）`);
}

// ═══════════════════════════════════════════════════════════════════
// ＋ meta.triangleCount 锁（期望值来源：triSweep.members.<id>.metaTriangleCount）
// ═══════════════════════════════════════════════════════════════════

/**
 * meta.triangleCount 断言（多档起声明面取细模档——lod-spec §7）：undefined/非有限
 * 即红（声明缺失）；基线成员对账基线记档值（= slot-0 High 实数）；新成员回填前只
 * 检有限性。
 */
export function assertMetaTriangleCountAgainstBaseline(
  member: string,
  value: number | undefined,
  baseline: BambooBaseline = loadBambooBaseline(),
): void {
  requireFinite(value, `[meta 面] ${member} meta.triangleCount`);
  const locked = isKnownMember(member, baseline) ? baseline.triSweep.members[member] : undefined;
  if (locked && locked.metaTriangleCount !== null) {
    must(value === locked.metaTriangleCount, `[meta 面] ${member} meta.triangleCount ${value} ≠ 基线记档 ${locked.metaTriangleCount}（= slot-0 High 实数——多档起声明面取细模档，Baseline↔代码对账失配）`);
  }
}
