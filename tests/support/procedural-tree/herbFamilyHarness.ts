/**
 * tests/support/procedural-tree/herbFamilyHarness.ts —— herb（地被/草本族）共享测试
 * Harness（T015.1h）：**族级一致性断言的共享消费面**（决策锚 DECISIONS D49 #2/#4——
 * herb 族级 Harness 就位〔015.2 萱草立项门解除〕+ 族级 Harness 存在时禁逐成员复制
 * 族级断言；同族新成员测试直接消费本断言集、只写本资产新增语义测试）。
 *
 * 与 T020 工具脚手架（geometryHarness / materialHarness / stageFixture——工具函数层）
 * 是不同层次：本文件是**族级断言面**——断言语义 + 期望值全部来自工程基线产物
 * `docs/procedural-assets/baselines/herb-engineering-baseline.json`（T015.1h 交付，
 * schema 1.0-herb——green 字面量誊写 + 迁移后 48 组合真实构建对账双法收口）——
 * **数值零硬编码**（数据源唯一 = Baseline 产物，防双源漂移：Baseline 数据腐化或
 * 代码现状漂移时本 harness 即红，双向对账）。架构参照 = shrubFamilyHarness
 * （T032 阶段二 Step B 最新精炼先例），断言面按草本族适配（差异见各断言括注）。
 *
 * 纯函数式断言集：断言函数接受显式数据输入（成员 id、实测 totals 表、rng 全组合
 * 计数、管面 per-preset 三档、w/h 实测、档间 spans 等），失败即 throw（不 import
 * vitest——消费方测试文件自行 it/expect 包装）；期望值从 Baseline JSON 读取。风格
 * 约束沿 T020 / conifer/shrub FamilyHarness 先例：工厂化、无模块级共享可变集合
 * （基线载入为只读 memoize 产物，非可变登记数组）。
 *
 * 断言面（herb 族级一致性，期望值来源字段见各函数 JSDoc；vs shrub 差异在〔〕内）：
 * ① assertTriSweepAgainstBaseline —— tri 总面全表锁 + 预算带（16 键 × 3 档实测与
 *    基线逐位对账 + budgetRow 落带〔**bandPolicy 按卡分**：default band / foliage
 *    measured-only——同一成员不同卡可异策略；High 单上限恒检〕+ meta.triangleCount
 *    = slot-0 High default）
 * ② assertRngLedgerAgainstBaseline —— rng/结构计数恒等语义（**全组合严格恒等——
 *    组合数不限于六**，iris 为 8 槽 × 双卡 × 三档 48 组合的最强形式；成员恒等数值
 *    锁 vs 基线 rngLedger）
 * ③ assertTubeTopologyAgainstBaseline —— 管拓扑 per-preset 三档数值锁 + default
 *    High 跨槽恒等（**替代 shrub barkTopology——草本无皮；管读 preset：跨卡恒等
 *    不成立**，foliage 恒 0 属数值锁不另断言语义）
 * ④ assertWhBandAgainstBaseline —— High w/h 带（族带首定义 [0.756, 1.235]——
 *    等径主锚 ± 疏密轴，不套灌木带；记档带成员例外结构沿 shrub）
 * ⑤ assertSpanRatioBandAgainstBaseline —— 档间 bbox 轮廓连续（**herb 用比率带**：
 *    mid/high span 比 + low/high 高比/宽比 vs 成员带；体量跨成员差大〔0.1m 麦冬 ↔
 *    1.5m 芒草〕绝对容差不迁移；新成员 familyEnvelope 包络起步）
 * ⑥ assertStructuralUniformityAgainstBaseline —— 结构计数跨槽恒等（**herb 新增**：
 *    同卡种 8 键总面三档同值——HerbShapeProfile 槽间恒等纪律的账目面；
 *    uniformAcrossSlots=false 记档例外跳过；新成员恒等语义必测）
 * ＋ assertSweepComboHealth —— 横扫组合结构健康（恰 2 组〔**管 0 / 卡 1——管组
 *    可空 count 0〔foliage〕组仍在 D15**〕+ materialIndex 契约序 + 组账守恒 +
 *    minY 贴地 + 法线有限——纯族级语义，无基线数值）
 * ＋ assertDualCardAgainstBaseline —— 双卡几何互异守恒（position 互异 + parity
 *    vs 基线 + **scapeClosesAtAlt：alt 卡管面恒 0 && 花卡恒 0——葶系统全链路由
 *    关闭型的结构性声明，替代 shrub「皮面跨卡恒等」**）
 * ＋ assertPresetsAgainstBaseline —— presets 非空（D44 承接）+ default 居首 +
 *    与基线声明一致
 * ＋ assertBuildDeterminism —— 确定性逐位相等（同 seed 两次构建属性数组逐位 +
 *    stats 全等——纯族级语义，无基线数值）
 *
 * 判别力锁：tests/runtime/procedural/tree/herbFamily.mutation.test.ts 四类必红
 * （数值带变异 / 恒等性破坏 / 规则违背 / 结构缺失·schema 破坏）。
 *
 * ── 新成员消费指引（第二成员萱草 015.2 起——最小代价消费，D49 #4）──────────────
 * 1) 本资产测试文件 import 本 harness 断言 + geometryHarness 的 createGeometryTracker /
 *    spanOf（构建产物登记与 bbox 账目），自建 buildSlot 粘合（资产特定 import 属粘合
 *    代码——T020 先例；总面公式 = 管面 + 卡面 × 2〔fan 叶 + 茎生叶 + 苞片 + 花
 *    器官和〕，双卡取本资产卡集）；
 * 2) 8 槽 × 双卡 × 3 档实测收集后：totals 表喂 ①（新成员无全表锁 → 只检预算行
 *    〔bandPolicy 按卡分——alt 卡结构性越下界走 measured-only 记档〕+ meta =
 *    slot-0 High 自洽；基线成员行在实测回填后生效——数值零发明）、每组合每档喂
 *    ＋assertSweepComboHealth、High w/h 喂 ④（族带起步）、档间 spans 喂 ⑤
 *    （familyEnvelope 起步）、totals 另喂 ⑥（结构均匀性——新成员恒等语义必测）；
 * 3) rng 全组合计数（真流闭包逐调用计数——herb 最强形式 = 8 槽 × 双卡 × 三档）
 *    喂 ②——新成员恒等语义必测；管面 per-preset 三档 + default High 跨槽喂 ③；
 *    双卡分源块喂 ＋assertDualCardAgainstBaseline（parity 与 scapeClosesAtAlt 随
 *    成员行回填生效——回填前只判互异）；确定性块喂 ＋assertBuildDeterminism；
 *    presets 喂 ＋（D44 非空 + default 居首）；
 * 4) 阈值面从代码实测提取（勿凭任务书转抄——防双源漂移）；实测数值回填本基线
 *    JSON 成员行（新成员数据先行、资格随回填升档——conifer dormant 行先例）；
 * 5) 只写本资产新增语义测试（本资产身份/结构/材质语义），族级一致性断言全部走本
 *    harness——不为该成员复制（「同构复制」式测试脚手架停增，D49 #4）。
 * 真实消费先例 = iris Structure/Lod/ShapeSlots/assets 四分件（T015.1h 迁移收口）。
 */
import baselineJson from '../../../docs/procedural-assets/baselines/herb-engineering-baseline.json';

// ═══════════════════════════════════════════════════════════════════
// 基线类型（消费面结构类型——schema 校验见 validateHerbBaselineSchema）
// ═══════════════════════════════════════════════════════════════════

/** 单组合三档总面实数（多材质组之和：管面 + 卡面 × 2） */
export type HerbTriRow = [number, number, number];

/** 8 槽 × 双卡 16 键总面表（键 = `${slot}/${preset}`） */
export type HerbTotalsMap = Record<string, HerbTriRow>;

/** 单 preset 三档管面（herb 差异：管读 preset——per-preset 行 vs shrub bark 单行） */
export interface HerbTubeRow {
  high: number;
  mid: number;
  low: number;
}

export interface HerbBaseline {
  members: string[];
  budgetRow: {
    high: { min: number | null; max: number };
    mid: { min: number; max: number };
    low: { min: number; max: number };
    /** herb 差异：bandPolicy 按卡分——tier → preset → 策略（band / upper-only / measured-only） */
    bandPolicy: { unit: string; members: Record<string, { mid: Record<string, string>; low: Record<string, string> }>; note: string; source: string };
  };
  triSweep: {
    members: Record<string, { totals: HerbTotalsMap; metaTriangleCount: number | null; metaEqualsSlot0HighDefault: boolean }>;
  };
  rngLedger: {
    members: Record<string, { rngConstantAcrossCombos: number }>;
  };
  tubeTopology: {
    members: Record<string, Record<string, HerbTubeRow>>;
  };
  whBand: {
    familyBand: [number, number];
    members: Record<string, { band: [number, number]; kind: string; exception?: string }>;
  };
  /** herb 差异：比率带（vs shrub spanContinuity 绝对容差）——体量跨成员差大 */
  spanRatio: {
    members: Record<string, { mid: [number, number]; lowH: [number, number]; lowW: [number, number] }>;
    familyEnvelope: { mid: [number, number]; lowH: [number, number]; lowW: [number, number] };
  };
  /** herb 新增：结构计数跨槽恒等账目（HerbShapeProfile 槽间恒等纪律） */
  structuralUniformity: {
    members: Record<string, { uniformAcrossSlots: boolean }>;
  };
  dualCard: {
    members: Record<string, { altPreset: string; totalEqualAtSlot0High: boolean; scapeClosesAtAlt: boolean }>;
  };
  presets: {
    members: Record<string, string[]>;
  };
}

// ═══════════════════════════════════════════════════════════════════
// 基线载入 + schema 校验（期望数据损坏即红——mutation 第四类靶面）
// ═══════════════════════════════════════════════════════════════════

function schemaFail(what: string): never {
  throw new Error(`[herb-family-harness][基线 schema] ${what}（期望数据损坏——修复走各成员测试实测回填，勿手改产物，见基线 notes.note-no-generator）`);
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
export function validateHerbBaselineSchema(input: unknown): asserts input is HerbBaseline {
  const root = asRecord(input, '基线根');
  const members = asStringArray(root.members, 'members');
  for (const key of ['budgetRow', 'triSweep', 'rngLedger', 'tubeTopology', 'whBand', 'spanRatio', 'structuralUniformity', 'dualCard', 'presets']) {
    if (!(key in root)) schemaFail(`缺顶层字段 ${key}`);
  }
  const budget = asRecord(root.budgetRow, 'budgetRow');
  for (const tier of ['high', 'mid', 'low'] as const) {
    const t = asRecord(budget[tier], `budgetRow.${tier}`);
    asFiniteNumber(t.max, `budgetRow.${tier}.max`);
    if (t.min !== null) asFiniteNumber(t.min, `budgetRow.${tier}.min`);
  }
  const policyMembers = asRecord(asRecord(budget.bandPolicy, 'budgetRow.bandPolicy').members, 'budgetRow.bandPolicy.members');
  const triMembers = asRecord(asRecord(root.triSweep, 'triSweep').members, 'triSweep.members');
  const rngMembers = asRecord(asRecord(root.rngLedger, 'rngLedger').members, 'rngLedger.members');
  const tubeMembers = asRecord(asRecord(root.tubeTopology, 'tubeTopology').members, 'tubeTopology.members');
  const whMembers = asRecord(asRecord(root.whBand, 'whBand').members, 'whBand.members');
  const spanMembers = asRecord(asRecord(root.spanRatio, 'spanRatio').members, 'spanRatio.members');
  const uniformMembers = asRecord(asRecord(root.structuralUniformity, 'structuralUniformity').members, 'structuralUniformity.members');
  const dualMembers = asRecord(asRecord(root.dualCard, 'dualCard').members, 'dualCard.members');
  const presetMembers = asRecord(asRecord(root.presets, 'presets').members, 'presets.members');
  asPair(asRecord(root.whBand, 'whBand').familyBand, 'whBand.familyBand');
  asRecord(asRecord(root.spanRatio, 'spanRatio').familyEnvelope, 'spanRatio.familyEnvelope');
  /** spanRatio 成员带值收集（familyEnvelope 机械包络一致性——B5-F1 口径统一执法点） */
  const spanLows: Record<'mid' | 'lowH' | 'lowW', number[]> = { mid: [], lowH: [], lowW: [] };
  const spanHighs: Record<'mid' | 'lowH' | 'lowW', number[]> = { mid: [], lowH: [], lowW: [] };
  for (const id of members) {
    if (!(id in policyMembers)) schemaFail(`budgetRow.bandPolicy.members.${id} 缺失`);
    if (!(id in rngMembers)) schemaFail(`rngLedger.members.${id} 缺失`);
    if (!(id in tubeMembers)) schemaFail(`tubeTopology.members.${id} 缺失`);
    if (!(id in whMembers)) schemaFail(`whBand.members.${id} 缺失`);
    if (!(id in spanMembers)) schemaFail(`spanRatio.members.${id} 缺失`);
    if (!(id in uniformMembers)) schemaFail(`structuralUniformity.members.${id} 缺失`);
    if (!(id in dualMembers)) schemaFail(`dualCard.members.${id} 缺失`);
    if (!(id in presetMembers)) schemaFail(`presets.members.${id} 缺失`);
    const memberPolicy = asRecord(policyMembers[id], `budgetRow.bandPolicy.members.${id}`);
    for (const tier of ['mid', 'low'] as const) {
      const policyTier = asRecord(memberPolicy[tier], `budgetRow.bandPolicy.members.${id}.${tier}`);
      for (const preset of Object.keys(policyTier)) {
        if (typeof policyTier[preset] !== 'string') schemaFail(`budgetRow.bandPolicy.members.${id}.${tier}.${preset} 应为字符串策略`);
      }
    }
    const tri = asRecord(triMembers[id], `triSweep.members.${id}`);
    const totals = asRecord(tri.totals, `triSweep.members.${id}.totals`);
    const keys = Object.keys(totals);
    if (keys.length !== 16) schemaFail(`triSweep.members.${id}.totals 应为 16 键（8 槽 × 双卡——实测 ${keys.length}）`);
    for (const key of keys) {
      const row = totals[key];
      if (!Array.isArray(row) || row.length !== 3) schemaFail(`triSweep.members.${id}.totals.${key} 应为 [high, mid, low] 三元组`);
      for (let i = 0; i < 3; i++) asFiniteNumber(row[i], `triSweep.members.${id}.totals.${key}[${i}]`);
    }
    if (tri.metaTriangleCount !== null) asFiniteNumber(tri.metaTriangleCount, `triSweep.members.${id}.metaTriangleCount`);
    asFiniteNumber(asRecord(rngMembers[id], `rngLedger.members.${id}`).rngConstantAcrossCombos, `rngLedger.members.${id}.rngConstantAcrossCombos`);
    const tubeRow = asRecord(tubeMembers[id], `tubeTopology.members.${id}`);
    if (!('default' in tubeRow)) schemaFail(`tubeTopology.members.${id} 缺 default 卡行（D44 default 必在）`);
    for (const preset of Object.keys(tubeRow)) {
      const t = asRecord(tubeRow[preset], `tubeTopology.members.${id}.${preset}`);
      for (const tier of ['high', 'mid', 'low'] as const) asFiniteNumber(t[tier], `tubeTopology.members.${id}.${preset}.${tier}`);
    }
    asPair(asRecord(whMembers[id], `whBand.members.${id}`).band, `whBand.members.${id}.band`);
    const span = asRecord(spanMembers[id], `spanRatio.members.${id}`);
    for (const t of ['mid', 'lowH', 'lowW'] as const) {
      const pair = asPair(span[t], `spanRatio.members.${id}.${t}`);
      spanLows[t].push(pair[0]);
      spanHighs[t].push(pair[1]);
    }
    asBool(asRecord(uniformMembers[id], `structuralUniformity.members.${id}`).uniformAcrossSlots, `structuralUniformity.members.${id}.uniformAcrossSlots`);
    const dual = asRecord(dualMembers[id], `dualCard.members.${id}`);
    if (typeof dual.altPreset !== 'string' || dual.altPreset === '') schemaFail(`dualCard.members.${id}.altPreset 应为非空字符串`);
    asBool(dual.totalEqualAtSlot0High, `dualCard.members.${id}.totalEqualAtSlot0High`);
    asBool(dual.scapeClosesAtAlt, `dualCard.members.${id}.scapeClosesAtAlt`);
    asStringArray(presetMembers[id], `presets.members.${id}`);
  }
  // familyEnvelope = 成员带 min–max 机械包络（spanRatio.rule 机械包络条款——B5-F1 口径统一：
  // 包络不得另用「实测极值取整」口径与成员行外沿留余量锁混出差档；herb 无常驻生成器，
  // 载入即对账——对齐 bamboo-baseline.mjs verify 模式包络对账口径）
  const envelope = asRecord(asRecord(root.spanRatio, 'spanRatio').familyEnvelope, 'spanRatio.familyEnvelope');
  for (const t of ['mid', 'lowH', 'lowW'] as const) {
    const pair = asPair(envelope[t], `spanRatio.familyEnvelope.${t}`);
    const lo = Math.min(...spanLows[t]);
    const hi = Math.max(...spanHighs[t]);
    if (pair[0] !== lo || pair[1] !== hi) {
      schemaFail(
        `spanRatio.familyEnvelope.${t} 应为成员带 min–max 机械包络 [${lo}, ${hi}]（实测 [${pair[0]}, ${pair[1]}]——包络口径漂移：修复 = 按成员带行机械重算回填包络，成员行勿手改，见 spanRatio.rule 机械包络条款 + B5-F1 整改注）`,
      );
    }
  }
}

let cachedBaseline: HerbBaseline | null = null;

/** 载入工程基线（只读 memoize——期望值唯一来源；schema 破损即 throw）。
 *  经 Vite JSON import 直接消费在盘产物（resolveJsonModule；运行时 = vitest 解析的
 *  同一 JSON 文件——与 green 字面量誊写口径等价，全表逐位一致由成员测试消费面锁）。 */
export function loadHerbBaseline(): HerbBaseline {
  if (cachedBaseline) return cachedBaseline;
  validateHerbBaselineSchema(baselineJson);
  cachedBaseline = baselineJson;
  return cachedBaseline;
}

// ═══════════════════════════════════════════════════════════════════
// 断言内部工具
// ═══════════════════════════════════════════════════════════════════

const FAIL_TAG = '[herb-family-harness]';

function must(condition: boolean, message: string): void {
  if (!condition) throw new Error(`${FAIL_TAG} ${message}`);
}

function isKnownMember(member: string, baseline: HerbBaseline): boolean {
  return baseline.members.includes(member);
}

function requireFinite(value: unknown, what: string): number {
  must(typeof value === 'number' && Number.isFinite(value), `${what} 应为有限数值（实测 ${String(value)}——结构缺失/schema 破坏）`);
  return value as number;
}

function sameStrings(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

/** totals 键 `${slot}/${preset}` → preset 段（无斜线键原样返回——防御半表结构） */
function presetOfKey(key: string): string {
  return key.includes('/') ? key.slice(key.indexOf('/') + 1) : key;
}

// ═══════════════════════════════════════════════════════════════════
// ① tri 总面全表锁 + 预算带（期望值来源：budgetRow / triSweep.members.<id>.
//    {totals, metaTriangleCount}——bandPolicy 按卡分）
// ═══════════════════════════════════════════════════════════════════

/**
 * tri 横扫断言：
 * - 16 键（8 槽 × 双卡）× 3 档实测总面落家族预算行 budgetRow——任何成员（含新成员）
 *   恒检 High 硬上限〔bandPolicy 按卡分不豁免 High〕；Mid/Low 按成员 × 卡策略
 *   （band = 全带 / upper-only = 仅上限 / measured-only = 不断族带——越带记档
 *   结构化，见基线 notes；herb 差异：策略从 totals 键的 preset 段取——同一成员
 *   default/foliage 可异策略）；
 * - 基线成员另检：逐键逐档与 triSweep.members.<id>.totals 全表逐位对账（确定性下同
 *   seed 同面数——Baseline↔代码现状一致锁，任一侧漂移即红）；
 * - metaTriangleCount（可选输入）：= slot-0 High default 实测（多档起声明面取细模档
 *   ——lod-spec §7）；基线成员另对账基线记档值。
 * 新成员：无全表锁 → 只检预算行 + meta 自洽（成员行实测回填后自动升档）。
 */
export function assertTriSweepAgainstBaseline(
  member: string,
  totals: HerbTotalsMap,
  metaTriangleCount?: number,
  baseline: HerbBaseline = loadHerbBaseline(),
): void {
  const keys = Object.keys(totals);
  must(keys.length === 16, `[tri 横扫] ${member} 需 16 键实测（8 槽 × 双卡——实测 ${keys.length} 键：结构缺失）`);
  const known = isKnownMember(member, baseline);
  const locked = known ? baseline.triSweep.members[member] : undefined;
  const policy = known ? baseline.budgetRow.bandPolicy.members[member] : undefined;
  for (const key of keys) {
    const row = totals[key];
    must(Array.isArray(row) && row.length === 3, `[tri 横扫] ${member} ${key} 应为 [high, mid, low] 三元组（结构缺失/schema 破坏）`);
    const [high, mid, low] = [
      requireFinite(row[0], `[tri 横扫] ${member} ${key} high`),
      requireFinite(row[1], `[tri 横扫] ${member} ${key} mid`),
      requireFinite(row[2], `[tri 横扫] ${member} ${key} low`),
    ];
    const preset = presetOfKey(key);
    must(high <= baseline.budgetRow.high.max, `[tri 横扫] ${member} ${key} High 总面 ${high} 超家族预算行 ≤ ${baseline.budgetRow.high.max}（lod-spec §5.2 草本行硬上限——bandPolicy 按卡分不豁免 High）`);
    if (baseline.budgetRow.high.min !== null) must(high >= baseline.budgetRow.high.min, `[tri 横扫] ${member} ${key} High 总面 ${high} 低于预算行下沿 ${baseline.budgetRow.high.min}`);
    const midPolicy = policy?.mid?.[preset] ?? 'band';
    if (midPolicy === 'band') {
      must(mid >= baseline.budgetRow.mid.min && mid <= baseline.budgetRow.mid.max, `[tri 横扫] ${member} ${key} Mid 总面 ${mid} 超家族预算行 ${baseline.budgetRow.mid.min}–${baseline.budgetRow.mid.max}（bandPolicy.${preset}=band 全带——下限防省面观感塌方）`);
    } else if (midPolicy === 'upper-only') {
      must(mid <= baseline.budgetRow.mid.max, `[tri 横扫] ${member} ${key} Mid 总面 ${mid} 超上限 ${baseline.budgetRow.mid.max}（bandPolicy.${preset}=upper-only 仅上限——越下带记档，基线 notes）`);
    }
    // measured-only：不断族带（越带记档结构化——基线 notes bandPolicy）
    const lowPolicy = policy?.low?.[preset] ?? 'band';
    if (lowPolicy === 'band') {
      must(low >= baseline.budgetRow.low.min && low <= baseline.budgetRow.low.max, `[tri 横扫] ${member} ${key} Low 总面 ${low} 超家族预算行 ${baseline.budgetRow.low.min}–${baseline.budgetRow.low.max}（bandPolicy.${preset}=band 全带）`);
    } else if (lowPolicy === 'upper-only') {
      must(low <= baseline.budgetRow.low.max, `[tri 横扫] ${member} ${key} Low 总面 ${low} 超上限 ${baseline.budgetRow.low.max}（bandPolicy.${preset}=upper-only 仅上限——越下带记档）`);
    }
    if (locked) {
      const expect = locked.totals[key];
      if (expect !== undefined) {
        must(
          high === expect[0] && mid === expect[1] && low === expect[2],
          `[tri 横扫] ${member} ${key} 实测 (${high}, ${mid}, ${low}) 与基线全表锁 (${expect[0]}, ${expect[1]}, ${expect[2]}) 不逐位一致——Baseline↔代码现状对账失配（代码漂移或基线腐化，报主代理裁定）`,
        );
      }
    }
  }
  if (metaTriangleCount !== undefined) {
    requireFinite(metaTriangleCount, `[tri 横扫] ${member} meta.triangleCount`);
    const slot0High = totals['0/default']?.[0];
    must(slot0High !== undefined, `[tri 横扫] ${member} totals 缺 '0/default' 键（8 槽 × 双卡表结构破坏）`);
    must(metaTriangleCount === slot0High, `[tri 横扫] ${member} meta.triangleCount ${metaTriangleCount} 应 = slot-0 High default 实测 ${slot0High}（多档起声明面取细模档——lod-spec §7）`);
    if (locked && locked.metaTriangleCount !== null) {
      must(metaTriangleCount === locked.metaTriangleCount, `[tri 横扫] ${member} meta.triangleCount ${metaTriangleCount} 与基线记档 ${locked.metaTriangleCount} 不一致（Baseline↔代码对账失配）`);
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
// ② rng/结构计数恒等语义（期望值来源：rngLedger.members.<id>.
//    rngConstantAcrossCombos——组合数不限于六）
// ═══════════════════════════════════════════════════════════════════

/**
 * rng 账目断言（**全组合严格恒等——组合数不限于六**〔vs shrub 六组合〕：herb 最强
 * 形式 = 8 槽 × 双卡 × 三档 48 组合〔iris〕——结构计数跨槽恒等 × 葶系统全链路由关闭
 * 型〔候选足额消费〕× 档位只改发射省略不省略消费；任何条件跳过消费都违约）：
 * - rngCallsByCombo（键 = 消费方自定组合标签，≥1 项——iris 典型为 48 组合
 *   `${slot}/${level}/${preset}`）全组合严格恒等（任何成员恒检）；
 * - 基线成员：数值锁（rngConstantAcrossCombos——Baseline↔代码对账）。
 * 新成员：恒等语义必测（rngLedger.newMemberRule）。
 */
export function assertRngLedgerAgainstBaseline(
  member: string,
  rngCallsByCombo: Readonly<Record<string, number>>,
  baseline: HerbBaseline = loadHerbBaseline(),
): void {
  const keys = Object.keys(rngCallsByCombo);
  must(keys.length > 0, `[rng 账目] ${member} rng 计数表应非空（结构缺失）`);
  for (const key of keys) requireFinite(rngCallsByCombo[key], `[rng 账目] ${member} ${key} rng 消费`);
  const first = rngCallsByCombo[keys[0]!]!;
  for (const key of keys) {
    must(rngCallsByCombo[key] === first, `[rng 账目] ${member} rng 消费全组合应恒等（实测 ${key}=${rngCallsByCombo[key]} ≠ ${keys[0]}=${first}——发射省略不省略消费；槽间/卡间/档间破恒等即随机流重排）`);
  }
  if (isKnownMember(member, baseline)) {
    const ledger = baseline.rngLedger.members[member]!;
    must(first === ledger.rngConstantAcrossCombos, `[rng 账目] ${member} rng 恒等数值 ${first} ≠ 基线记档 ${ledger.rngConstantAcrossCombos}（Baseline↔代码对账失配）`);
  }
}

// ═══════════════════════════════════════════════════════════════════
// ③ 管拓扑 per-preset 三档数值锁 + default High 跨槽恒等（期望值来源：
//    tubeTopology.members.<id>——替代 shrub barkTopology：草本无皮、管读 preset）
// ═══════════════════════════════════════════════════════════════════

/**
 * 管拓扑断言（葶系统发射计划派生账——**管读 preset**〔vs shrub bark 不读 preset：
 * 跨卡恒等不成立〕；foliage 葶系统全链路由关闭 ⇒ 管面恒 0 属数值锁不另断言语义）：
 * - tubeTrisByPreset（键 = preset id，≥1 项）逐 preset 三档有限性恒检；
 * - tubeHighBySlot（可选输入——default High 跨槽）：逐槽非空有限 + 跨槽逐位恒等
 *   （radial/segs 结构计数类跨槽恒等的几何实证）；
 * - 基线成员：逐 preset 三档数值锁 vs 基线（缺 preset 行 / 基线外 preset 行均红
 *   ——对账面完整性）+ 跨槽首值对账 default.high。
 * 新成员：跨槽恒等语义必测（数值行实测回填后生效）。
 */
export function assertTubeTopologyAgainstBaseline(
  member: string,
  tubeTrisByPreset: Readonly<Record<string, HerbTubeRow>>,
  tubeHighBySlot?: readonly number[],
  baseline: HerbBaseline = loadHerbBaseline(),
): void {
  const presets = Object.keys(tubeTrisByPreset);
  must(presets.length > 0, `[管拓扑] ${member} 管面表应非空（结构缺失）`);
  for (const preset of presets) {
    const row = tubeTrisByPreset[preset]!;
    for (const tier of ['high', 'mid', 'low'] as const) requireFinite(row[tier], `[管拓扑] ${member} ${preset} ${tier} 档管面`);
  }
  if (tubeHighBySlot !== undefined) {
    must(tubeHighBySlot.length > 0, `[管拓扑] ${member} tubeHighBySlot 应非空（结构缺失）`);
    for (const t of tubeHighBySlot) requireFinite(t, `[管拓扑] ${member} 跨槽管面实数`);
    const first = tubeHighBySlot[0]!;
    must(tubeHighBySlot.every((t) => t === first), `[管拓扑] ${member} default High 管面应跨槽恒等（实测 [${tubeHighBySlot.join(', ')}]——radial/segs 结构计数类跨槽恒等约束）`);
  }
  if (isKnownMember(member, baseline)) {
    const locked = baseline.tubeTopology.members[member]!;
    for (const preset of Object.keys(locked)) {
      const expect = locked[preset]!;
      const measured = tubeTrisByPreset[preset];
      must(measured !== undefined, `[管拓扑] ${member} 缺 ${preset} 卡管面实测行（Baseline↔代码对账面缺失）`);
      if (measured !== undefined) {
        must(
          measured.high === expect.high && measured.mid === expect.mid && measured.low === expect.low,
          `[管拓扑] ${member} ${preset} 三档管面 (${measured.high}, ${measured.mid}, ${measured.low}) 与基线记档 (${expect.high}, ${expect.mid}, ${expect.low}) 不一致（Baseline↔代码对账失配——管读 preset：foliage 恒 0 属数值锁）`,
        );
      }
    }
    for (const preset of presets) {
      must(preset in locked, `[管拓扑] ${member} 实测含基线外卡 ${preset}（Baseline↔代码对账失配）`);
    }
    if (tubeHighBySlot !== undefined) {
      must(tubeHighBySlot[0]! === locked.default.high, `[管拓扑] ${member} 跨槽管面 ${tubeHighBySlot[0]} ≠ 基线记档 default.high ${locked.default.high}（Baseline↔代码对账失配）`);
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
// ④ High w/h 带（期望值来源：whBand.{familyBand, members.<id>.{band,kind}}）
// ═══════════════════════════════════════════════════════════════════

/**
 * w/h 带断言（High 档涌现 w/h——8 槽 × 双卡实测）：
 * - 族带成员（kind=family-band）：实测 ⊆ 族工程带 familyBand（**herb 族带首定义
 *   [0.756, 1.235]**——等径主锚 ± 疏密轴，不套灌木带 [0.74, 1.22]）；
 * - 记档带成员（kind=recorded-band）：实测 ⊆ 各自记档带（涌现记档带，越族带边沿
 *   例外结构化于基线 notes，whBand.members.exception 索引）；
 * - 新成员：无例外记档——实测 ⊆ 族带即红约束（冠形轴设计位超出须槽级记档归族门）。
 */
export function assertWhBandAgainstBaseline(
  member: string,
  whHighByCombo: Readonly<Record<string, number>>,
  baseline: HerbBaseline = loadHerbBaseline(),
): void {
  const keys = Object.keys(whHighByCombo);
  must(keys.length > 0, `[w/h 带] ${member} 实测表应非空（结构缺失）`);
  for (const key of keys) requireFinite(whHighByCombo[key], `[w/h 带] ${member} ${key} w/h`);
  const known = isKnownMember(member, baseline);
  const memberBand = known ? baseline.whBand.members[member] : undefined;
  const [lo, hi] = memberBand ? memberBand.band : baseline.whBand.familyBand;
  const bandKind = memberBand?.kind ?? 'family-band（新成员起步）';
  for (const key of keys) {
    const wh = whHighByCombo[key]!;
    must(
      wh >= lo && wh <= hi,
      `[w/h 带] ${member} ${key} High w/h ${wh.toFixed(4)} 超带 [${lo}, ${hi}]（${bandKind}${memberBand?.exception ? `——例外记档 ${memberBand.exception}` : '——新成员无例外记档，冠形轴设计位超出须槽级记档归族门'}）`,
    );
  }
}

// ═══════════════════════════════════════════════════════════════════
// ⑤ 档间 bbox 轮廓连续比率带（期望值来源：spanRatio.{members.<id>,
//    familyEnvelope}——herb 用比率带 vs shrub 绝对容差）
// ═══════════════════════════════════════════════════════════════════

/** 单档 bbox 跨度（XZ 最大水平跨 / 总高——spanOf 粘合产物） */
export interface HerbSpanPoint {
  xz: number;
  y: number;
}

/**
 * 档间轮廓连续断言（档间身份一致——「同一丛远近都是那丛」；**herb 差异：比率带**
 * ——体量跨成员差大〔0.1m 麦冬 ↔ 1.5m 芒草〕，绝对容差不迁移）：
 * - mid/high span 比（xz ∥ y 同带）：奇偶位掩码可削极值卡——Mid 不涨出 High；
 * - low/high 高比：壳卡半幅吞并叶长 + 外弓代表域的读向带；
 * - low/high 宽比：正交位体量壳的宽侧——窄丛槽相对比大；
 * - 基线成员：各自比率带行；新成员：familyEnvelope 包络起步（包络外即红）。
 */
export function assertSpanRatioBandAgainstBaseline(
  member: string,
  spans: { high: HerbSpanPoint; mid: HerbSpanPoint; low: HerbSpanPoint },
  tag = '',
  baseline: HerbBaseline = loadHerbBaseline(),
): void {
  const where = tag ? `${member} ${tag}` : member;
  for (const tier of ['high', 'mid', 'low'] as const) {
    for (const axis of ['xz', 'y'] as const) requireFinite(spans[tier][axis], `[档间比率] ${where} ${tier} ${axis} span`);
  }
  must(spans.high.xz > 0 && spans.high.y > 0, `[档间比率] ${where} High span 应 > 0（比率分母——结构缺失）`);
  const known = isKnownMember(member, baseline);
  const memberBand = known ? baseline.spanRatio.members[member] : undefined;
  const band = memberBand ?? baseline.spanRatio.familyEnvelope;
  const source = memberBand ? '成员比率带' : 'familyEnvelope 包络（新成员起步）';
  const midRxz = spans.mid.xz / spans.high.xz;
  must(midRxz >= band.mid[0] && midRxz <= band.mid[1], `[档间比率] ${where} mid/high XZ span 比 ${midRxz.toFixed(4)} 超带 [${band.mid[0]}, ${band.mid[1]}]（${source}——Mid 不涨出 High）`);
  const midRy = spans.mid.y / spans.high.y;
  must(midRy >= band.mid[0] && midRy <= band.mid[1], `[档间比率] ${where} mid/high 总高比 ${midRy.toFixed(4)} 超带 [${band.mid[0]}, ${band.mid[1]}]（${source}）`);
  const lowH = spans.low.y / spans.high.y;
  must(lowH >= band.lowH[0] && lowH <= band.lowH[1], `[档间比率] ${where} low/high 高 span 比 ${lowH.toFixed(4)} 超带 [${band.lowH[0]}, ${band.lowH[1]}]（${source}——壳卡半幅吞并叶长 + 外弓代表域）`);
  const lowW = spans.low.xz / spans.high.xz;
  must(lowW >= band.lowW[0] && lowW <= band.lowW[1], `[档间比率] ${where} low/high 宽 span 比 ${lowW.toFixed(4)} 超带 [${band.lowW[0]}, ${band.lowW[1]}]（${source}——正交位体量壳的宽侧，窄丛槽相对比大）`);
}

// ═══════════════════════════════════════════════════════════════════
// ⑥ 结构计数跨槽恒等（期望值来源：structuralUniformity.members.<id>.
//    uniformAcrossSlots——herb 新增断言面）
// ═══════════════════════════════════════════════════════════════════

/**
 * 结构均匀性断言（HerbShapeProfile 槽间恒等纪律的账目面）：**同卡种 8 键跨槽同值**
 * ——结构计数类字段（fanCount/fanLeafCount/scape 计数组/radial·segs）跨槽恒定 ⇒
 * 同 preset 的 8 槽总面三档逐位同值（伪差异禁止；面数与 rng 消费次数恒等的结构性
 * 保证；各卡种键数一致——半表结构破坏即红）：
 * - 基线成员且 uniformAcrossSlots=true：恒等断言生效；
 * - uniformAcrossSlots=false：记档例外跳过（未来成员结构性破恒等——槽间差异化
 *   计数走基线记档 + notes 例外说明）；
 * - 新成员（无行）：恒等语义必测（同 rngLedger.newMemberRule 口径）。
 */
export function assertStructuralUniformityAgainstBaseline(
  member: string,
  totals: HerbTotalsMap,
  baseline: HerbBaseline = loadHerbBaseline(),
): void {
  const keys = Object.keys(totals);
  must(keys.length > 0, `[结构均匀性] ${member} totals 应非空（结构缺失）`);
  const byPreset = new Map<string, { keys: string[]; rows: HerbTriRow[] }>();
  for (const key of keys) {
    const row = totals[key];
    must(Array.isArray(row) && row.length === 3, `[结构均匀性] ${member} ${key} 应为 [high, mid, low] 三元组（结构缺失/schema 破坏）`);
    const normalized: HerbTriRow = [
      requireFinite(row[0], `[结构均匀性] ${member} ${key} high`),
      requireFinite(row[1], `[结构均匀性] ${member} ${key} mid`),
      requireFinite(row[2], `[结构均匀性] ${member} ${key} low`),
    ];
    const preset = presetOfKey(key);
    let entry = byPreset.get(preset);
    if (!entry) {
      entry = { keys: [], rows: [] };
      byPreset.set(preset, entry);
    }
    entry.keys.push(key);
    entry.rows.push(normalized);
  }
  const known = isKnownMember(member, baseline);
  const uniform = known ? baseline.structuralUniformity.members[member]?.uniformAcrossSlots !== false : true;
  if (!uniform) return; // 记档例外（uniformAcrossSlots=false——结构性破恒等走基线记档）
  const counts = [...byPreset.values()].map((e) => e.keys.length);
  must(new Set(counts).size === 1, `[结构均匀性] ${member} 各卡种键数应一致（实测 ${counts.join(' vs ')}——半表结构破坏）`);
  for (const [preset, entry] of byPreset) {
    const first = entry.rows[0]!;
    for (let i = 0; i < entry.rows.length; i++) {
      const row = entry.rows[i]!;
      must(
        row[0] === first[0] && row[1] === first[1] && row[2] === first[2],
        `[结构均匀性] ${member} ${preset} 卡种应跨槽同值（${entry.keys[i]} 实测 (${row[0]}, ${row[1]}, ${row[2]}) ≠ (${first[0]}, ${first[1]}, ${first[2]})——HerbShapeProfile 结构计数类跨槽恒等纪律破坏；结构性破恒等须基线记档 uniformAcrossSlots=false）`,
      );
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
// ＋ 横扫组合结构健康（纯族级语义——无基线数值）
// ═══════════════════════════════════════════════════════════════════

/** 单组合结构健康输入（消费方粘合层从几何实测提取） */
export interface HerbComboHealth {
  /** 组合标签（如 `slot-3 mid/foliage`——失败消息定位） */
  tag: string;
  /** 几何组数（D15 免组膨胀——恰 2：管 0 / 卡 1） */
  groupCount: number;
  /** 组 0 materialIndex（契约序首位；undefined〔three.js BufferGroup 可选〕→ 契约序断言即红） */
  group0MaterialIndex: number | undefined;
  /** 组 1 materialIndex（契约序次位；同上——undefined 即红） */
  group1MaterialIndex: number | undefined;
  /** 组 0 三角数（= 纯管拓扑；foliage 空 = 0——**管组可空 count 0 组仍在 D15**） */
  group0Tris: number;
  /** 管面实数（stats.tubeTriangles——foliage 恒 0） */
  tubeTris: number;
  /** 组 1 三角数（= 器官卡 × 2） */
  group1Tris: number;
  /** 器官卡总数（fan 叶 + 茎生叶 + 苞片 + 花 卡数和——消费方器官和公式） */
  cardCount: number;
  /** bbox minY（贴地契约） */
  minY: number;
  /** 法线非有限分量计数（法线健康） */
  nonFiniteNormals: number;
}

/**
 * 横扫组合结构健康断言（族级不变量——恰 2 组 + materialIndex 契约序 + 组账守恒 +
 * minY 贴地 + 法线有限；期望面为纯结构语义，无数值基线）。
 */
export function assertSweepComboHealth(combo: HerbComboHealth): void {
  const { tag } = combo;
  must(combo.groupCount === 2, `[组合健康] ${tag} 应恰 2 组（D15 免组膨胀——管 0 / 卡 1；实测 ${combo.groupCount}）`);
  must(combo.group0MaterialIndex === 0, `[组合健康] ${tag} 组 0 materialIndex 应 = 0（materialIndex 契约序）`);
  must(combo.group1MaterialIndex === 1, `[组合健康] ${tag} 组 1 materialIndex 应 = 1（materialIndex 契约序）`);
  must(combo.group0Tris === combo.tubeTris, `[组合健康] ${tag} 组 0 三角 ${combo.group0Tris} 应 = 纯管拓扑 ${combo.tubeTris}（组账守恒——管组可空 count 0〔foliage〕组仍在）`);
  must(combo.group1Tris === combo.cardCount * 2, `[组合健康] ${tag} 组 1 三角 ${combo.group1Tris} 应 = 器官卡 ${combo.cardCount} × 2（组账守恒）`);
  must(Math.abs(combo.minY) <= 0.001, `[组合健康] ${tag} minY ${combo.minY} 应 ≈ 0（贴地契约——底部中心原点）`);
  must(combo.nonFiniteNormals === 0, `[组合健康] ${tag} 法线非有限分量 ${combo.nonFiniteNormals} 应 = 0（管/卡 flat 法线全覆盖）`);
}

// ═══════════════════════════════════════════════════════════════════
// ＋ 双卡几何互异守恒（期望值来源：dualCard.members.<id>.
//    {altPreset, totalEqualAtSlot0High, scapeClosesAtAlt}）
// ═══════════════════════════════════════════════════════════════════

/** 双卡断言输入（消费方粘合层从 slot-0 High 双卡实测提取） */
export interface HerbDualCardInput {
  /** default 卡总面（管 + 卡面 × 2） */
  totalDefault: number;
  /** alt 卡总面 */
  totalAlt: number;
  /** 双卡 position 数组互异（分源/内容路由真实生效——消费方数组比对） */
  positionsDiffer: boolean;
  /** alt 卡管面（scapeClosesAtAlt 型应恒 0） */
  tubeAlt: number;
  /** alt 卡花卡数（scapeClosesAtAlt 型应恒 0） */
  flowerCardsAlt: number;
}

/**
 * 双卡断言（D19.2 presetSplitsGeometry——presetSplitsGeometry 两态的分源/内容路由）：
 * - 两卡 position 数组互异（分源/内容路由真实生效——同几何即伪分源）；
 * - 置换/分源 parity vs 基线：totalEqualAtSlot0High=true → 双卡总面同值（器官卡
 *   1:1 置换守恒）；false → 双卡总面互异（iris 葶系统全链路由关闭型——default 502
 *   vs foliage 70 的结构性差分）；
 * - **scapeClosesAtAlt=true 时断言 tubeAlt === 0 && flowerCardsAlt === 0**（葶系统
 *   全链路由关闭的结构性声明——管组空 + 花卡恒 0；替代 shrub「皮面跨卡恒等」的
 *   herb 结构性保证：候选足额消费 rng 后不发射，rng 恒等与系统关闭并存）。
 * 新成员：互异语义必测（parity 与 scapeClosesAtAlt 随成员行回填生效——回填前
 * 不判）。
 */
export function assertDualCardAgainstBaseline(
  member: string,
  dual: HerbDualCardInput,
  baseline: HerbBaseline = loadHerbBaseline(),
): void {
  requireFinite(dual.totalDefault, `[双卡] ${member} default 总面`);
  requireFinite(dual.totalAlt, `[双卡] ${member} alt 总面`);
  requireFinite(dual.tubeAlt, `[双卡] ${member} alt 管面`);
  requireFinite(dual.flowerCardsAlt, `[双卡] ${member} alt 花卡`);
  must(dual.positionsDiffer, `[双卡] ${member} 双卡 position 数组应互异（D19.2 presetSplitsGeometry——分源/内容路由真实生效，同几何即伪分源）`);
  const locked = baseline.dualCard.members[member];
  if (locked) {
    if (locked.totalEqualAtSlot0High) {
      must(dual.totalDefault === dual.totalAlt, `[双卡] ${member} 双卡总面应同值（器官卡 1:1 置换守恒——总面与 preset 无关的结构性保证；实测 ${dual.totalDefault} ≠ ${dual.totalAlt}）`);
    } else {
      must(dual.totalDefault !== dual.totalAlt, `[双卡] ${member} 双卡总面应互异（葶系统全链路由关闭 / 分源减载型；实测 ${dual.totalDefault} = ${dual.totalAlt} 即分源失效疑点）`);
    }
    if (locked.scapeClosesAtAlt) {
      must(dual.tubeAlt === 0, `[双卡] ${member} alt 卡管面应恒 0（scapeClosesAtAlt——葶系统全链路由关闭的结构性声明；实测 ${dual.tubeAlt}）`);
      must(dual.flowerCardsAlt === 0, `[双卡] ${member} alt 卡花卡应恒 0（scapeClosesAtAlt——葶系统全链路由关闭的结构性声明；实测 ${dual.flowerCardsAlt}）`);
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
  baseline: HerbBaseline = loadHerbBaseline(),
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
 * 确定性断言（同 seed + 同 profile + 同 preset 两次构建 → 全属性逐位相等、stats 全等
 * ——程序化确定性核心；属性表消费方传五属性 {position, normal, uv, aLeafRand, aBend}）。
 * stats 全等以 JSON 序列化比较承证（同构 plain 对象——两次构建同形状，键序稳定）。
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
