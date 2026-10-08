/**
 * tests/support/procedural-tree/shrubFamilyHarness.ts —— shrub 族共享测试 Harness
 * （T032 阶段二 Step B）：**族级一致性断言的共享消费面**（决策锚 DECISIONS D49 第 1/4 条——
 * shrub 回补族级基建 + 族级 Harness 存在时禁逐成员复制族级断言；同族新成员测试直接
 * 消费本断言集、只写本资产新增语义测试）。
 *
 * 与 T020 工具脚手架（geometryHarness / materialHarness / stageFixture——工具函数层）
 * 是不同层次：本文件是**族级断言面**——断言语义 + 期望值全部来自工程基线产物
 * `docs/procedural-assets/baselines/shrub-engineering-baseline.json`（T032 阶段二
 * Step B 交付，schema 1.0-shrub）——**数值零硬编码**（数据源唯一 = Baseline 产物，
 * 防双源漂移：Baseline 数据腐化或代码现状漂移时本 harness 即红，双向对账）。
 *
 * 纯函数式断言集：断言函数接受显式数据输入（成员 id、实测 totals 表、rng 六组合
 * 计数、皮面三档、w/h 实测、档间 spans 等），失败即 throw（不 import vitest——
 * 消费方测试文件自行 it/expect 包装）；期望值从 Baseline JSON 读取。风格约束沿
 * T020 / coniferFamilyHarness 先例：工厂化、无模块级共享可变集合（基线载入为只读
 * memoize 产物，非可变登记数组）。
 *
 * 断言面（七族族级一致性，期望值来源字段见各函数 JSDoc）：
 * ① assertTriSweepAgainstBaseline —— tri 总面全表锁 + 预算带（16 键 × 3 档实测与
 *    基线逐位对账 + budgetRow 落带〔成员级 bandPolicy：nandina measured-only /
 *    rosa mid upper-only 越带记档结构化〕+ meta.triangleCount = slot-0 High default）
 * ② assertRngLedgerAgainstBaseline —— rng/结构计数恒等语义（六组合〔三档 × 双卡〕
 *    严格恒等——发射省略不省略消费；成员恒等数值锁 vs 基线 rngLedger）
 * ③ assertBarkTopologyAgainstBaseline —— 皮拓扑三档快照数值锁 + 跨槽恒等
 *    （bark 不读 preset/不读槽的结构性保证）
 * ④ assertWhBandAgainstBaseline —— High w/h 带（族工程带 [0.74, 1.22]；记档带
 *    成员〔nandina/hibiscus/rosa〕例外结构化——带类与例外 id 从基线读）
 * ⑤ assertSpanContinuityAgainstBaseline —— 档间 bbox 轮廓连续（成员容差行 +
 *    新成员 familyEnvelope 包络起步）
 * ＋ assertSweepComboHealth —— 横扫组合结构健康（恰 2 组 + materialIndex 契约序 +
 *    组账守恒 + minY 贴地 + 法线有限——纯族级语义，无基线数值）
 * ＋ assertDualCardAgainstBaseline —— 双卡几何互异守恒（position 互异 + 皮面跨卡
 *    恒等 + 置换/分源 parity vs 基线 dualCard）
 * ＋ assertPresetsAgainstBaseline —— presets 非空（D44 承接）+ default 居首 +
 *    与基线声明一致
 * ＋ assertBuildDeterminism —— 确定性逐位相等（同 seed 两次构建属性数组逐位 +
 *    stats 全等——纯族级语义，无基线数值）
 *
 * 判别力锁：tests/runtime/procedural/tree/shrubFamily.mutation.test.ts 四类必红
 * （数值带变异 / 恒等性破坏 / 规则违背 / 结构缺失·schema 破坏）。
 *
 * ── 新成员消费指引（第七成员杜鹃 014.7 起——最小代价消费，D49 #4）──────────────
 * 1) 本资产测试文件 import 本 harness 断言 + geometryHarness 的 createGeometryTracker /
 *    spanOf（构建产物登记与 bbox 账目），自建 buildSlot 粘合（资产特定 import 属粘合
 *    代码——T020 先例；总面公式 = 皮 + 叶卡 (+ 花卡|果卡 器官和)，双卡取本资产
 *    presetSplitsGeometry 两态）；
 * 2) 8 槽 × 双卡 × 3 档实测收集后：totals 表喂 ①（新成员无全表锁 → 只检预算行 +
 *    meta=slot-0 High 自洽；基线成员行在实测回填后生效——数值零发明）、每组合喂
 *    ＋assertSweepComboHealth、High w/h 喂 ④（族带起步）、档间 spans 喂 ⑤
 *    （familyEnvelope 起步）；
 * 3) slot-0 rng 六组合计数（真流包裹闭包逐调用计数）喂 ②——新成员恒等语义必测；
 *    皮面三档 + 跨槽喂 ③；双卡分源块喂 ＋assertDualCardAgainstBaseline；
 *    确定性块喂 ＋assertBuildDeterminism；presets 喂 ＋（D44 非空 + default 居首）；
 * 4) 阈值面从代码实测提取（勿凭任务书转抄——防双源漂移）；实测数值回填本基线
 *    JSON 成员行（新成员数据先行、资格随回填升档——conifer dormant 行先例）；
 * 5) 只写本资产新增语义测试（本资产身份/结构/材质语义），族级一致性断言全部走本
 *    harness——不为该成员复制（「同构复制」式测试脚手架停增，D49 #4）。
 * 真实消费先例 = 六成员 Structure/Lod 测试文件（T032 阶段二 Step B 迁移收口）。
 */
import baselineJson from '../../../docs/procedural-assets/baselines/shrub-engineering-baseline.json';

// ═══════════════════════════════════════════════════════════════════
// 基线类型（消费面结构类型——schema 校验见 validateShrubBaselineSchema）
// ═══════════════════════════════════════════════════════════════════

/** 单组合三档总面实数（多材质组之和） */
export type ShrubTriRow = [number, number, number];

/** 8 槽 × 双卡 16 键总面表（键 = `${slot}/${preset}`） */
export type ShrubTotalsMap = Record<string, ShrubTriRow>;

export interface ShrubBaseline {
  members: string[];
  budgetRow: {
    high: { min: number | null; max: number };
    mid: { min: number; max: number };
    low: { min: number; max: number };
    bandPolicy: { unit: string; members: Record<string, { mid: string; low: string }>; note: string; source: string };
  };
  triSweep: {
    members: Record<string, { totals: ShrubTotalsMap; metaTriangleCount: number | null; metaEqualsSlot0HighDefault: boolean }>;
  };
  rngLedger: {
    members: Record<string, { rngConstantAcrossSixCombos: number }>;
  };
  barkTopology: {
    members: Record<string, { high: number; mid: number; low: number }>;
  };
  whBand: {
    familyBand: [number, number];
    members: Record<string, { band: [number, number]; kind: string; exception?: string }>;
  };
  spanContinuity: {
    members: Record<string, { midTol: number; lowHTol: number; lowWTol: number }>;
    familyEnvelope: { midTol: [number, number]; lowHTol: [number, number]; lowWTol: [number, number] };
  };
  dualCard: {
    members: Record<string, { altPreset: string; totalEqualAtSlot0High: boolean }>;
  };
  presets: {
    members: Record<string, string[]>;
  };
}

// ═══════════════════════════════════════════════════════════════════
// 基线载入 + schema 校验（期望数据损坏即红——mutation 第四类靶面）
// ═══════════════════════════════════════════════════════════════════

function schemaFail(what: string): never {
  throw new Error(`[shrub-family-harness][基线 schema] ${what}（期望数据损坏——修复走各成员测试实测回填 + 探针复测，勿手改产物，见基线 notes.note-no-generator）`);
}

function asFiniteNumber(value: unknown, what: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) schemaFail(`${what} 应为有限数值（实测 ${String(value)}）`);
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
export function validateShrubBaselineSchema(input: unknown): asserts input is ShrubBaseline {
  const root = asRecord(input, '基线根');
  const members = asStringArray(root.members, 'members');
  for (const key of ['budgetRow', 'triSweep', 'rngLedger', 'barkTopology', 'whBand', 'spanContinuity', 'dualCard', 'presets']) {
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
  const barkMembers = asRecord(asRecord(root.barkTopology, 'barkTopology').members, 'barkTopology.members');
  const whMembers = asRecord(asRecord(root.whBand, 'whBand').members, 'whBand.members');
  const spanMembers = asRecord(asRecord(root.spanContinuity, 'spanContinuity').members, 'spanContinuity.members');
  const dualMembers = asRecord(asRecord(root.dualCard, 'dualCard').members, 'dualCard.members');
  const presetMembers = asRecord(asRecord(root.presets, 'presets').members, 'presets.members');
  asPair(asRecord(root.whBand, 'whBand').familyBand, 'whBand.familyBand');
  asRecord(asRecord(root.spanContinuity, 'spanContinuity').familyEnvelope, 'spanContinuity.familyEnvelope');
  for (const id of members) {
    if (!(id in policyMembers)) schemaFail(`budgetRow.bandPolicy.members.${id} 缺失`);
    if (!(id in rngMembers)) schemaFail(`rngLedger.members.${id} 缺失`);
    if (!(id in barkMembers)) schemaFail(`barkTopology.members.${id} 缺失`);
    if (!(id in whMembers)) schemaFail(`whBand.members.${id} 缺失`);
    if (!(id in spanMembers)) schemaFail(`spanContinuity.members.${id} 缺失`);
    if (!(id in dualMembers)) schemaFail(`dualCard.members.${id} 缺失`);
    if (!(id in presetMembers)) schemaFail(`presets.members.${id} 缺失`);
    const tri = asRecord(triMembers[id], `triSweep.members.${id}`);
    const totals = asRecord(tri.totals, `triSweep.members.${id}.totals`);
    const keys = Object.keys(totals);
    if (keys.length !== 16) schemaFail(`triSweep.members.${id}.totals 应为 16 键（8 槽 × 双卡——实测 ${keys.length}）`);
    for (const key of keys) {
      const row = totals[key];
      if (!Array.isArray(row) || row.length !== 3) schemaFail(`triSweep.members.${id}.totals.${key} 应为 [high, mid, low] 三元组`);
      for (let i = 0; i < 3; i++) asFiniteNumber(row[i], `triSweep.members.${id}.totals.${key}[${i}]`);
    }
    asFiniteNumber(asRecord(rngMembers[id], `rngLedger.members.${id}`).rngConstantAcrossSixCombos, `rngLedger.members.${id}.rngConstantAcrossSixCombos`);
    const bark = asRecord(barkMembers[id], `barkTopology.members.${id}`);
    for (const tier of ['high', 'mid', 'low'] as const) asFiniteNumber(bark[tier], `barkTopology.members.${id}.${tier}`);
    asPair(asRecord(whMembers[id], `whBand.members.${id}`).band, `whBand.members.${id}.band`);
    const span = asRecord(spanMembers[id], `spanContinuity.members.${id}`);
    for (const t of ['midTol', 'lowHTol', 'lowWTol'] as const) asFiniteNumber(span[t], `spanContinuity.members.${id}.${t}`);
    asStringArray(presetMembers[id], `presets.members.${id}`);
  }
}

let cachedBaseline: ShrubBaseline | null = null;

/** 载入工程基线（只读 memoize——期望值唯一来源；schema 破损即 throw）。
 *  经 Vite JSON import 直接消费在盘产物（resolveJsonModule；运行时 = vitest 解析的
 *  同一 JSON 文件——与探针实测落盘口径等价，全表逐位一致由六成员测试消费面锁）。 */
export function loadShrubBaseline(): ShrubBaseline {
  if (cachedBaseline) return cachedBaseline;
  validateShrubBaselineSchema(baselineJson);
  cachedBaseline = baselineJson;
  return cachedBaseline;
}

// ═══════════════════════════════════════════════════════════════════
// 断言内部工具
// ═══════════════════════════════════════════════════════════════════

const FAIL_TAG = '[shrub-family-harness]';

function must(condition: boolean, message: string): void {
  if (!condition) throw new Error(`${FAIL_TAG} ${message}`);
}

function isKnownMember(member: string, baseline: ShrubBaseline): boolean {
  return baseline.members.includes(member);
}

function requireFinite(value: unknown, what: string): number {
  must(typeof value === 'number' && Number.isFinite(value), `${what} 应为有限数值（实测 ${String(value)}——结构缺失/schema 破坏）`);
  return value as number;
}

function sameStrings(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

// ═══════════════════════════════════════════════════════════════════
// ① tri 总面全表锁 + 预算带（期望值来源：budgetRow / triSweep.members.<id>.
//    {totals, metaTriangleCount}）
// ═══════════════════════════════════════════════════════════════════

/**
 * tri 横扫断言：
 * - 16 键（8 槽 × 双卡）× 3 档实测总面落家族预算行 budgetRow——任何成员（含新成员）
 *   恒检 High 硬上限；Mid/Low 按成员 bandPolicy（band = 全带 / upper-only = 仅上限 /
 *   measured-only = 不断族带——越带记档结构化，见基线 notes）；
 * - 基线成员另检：逐键逐档与 triSweep.members.<id>.totals 全表逐位对账（确定性下同
 *   seed 同面数——Baseline↔代码现状一致锁，任一侧漂移即红）；
 * - metaTriangleCount（可选输入）：= slot-0 High default 实测（多档起声明面取细模档
 *   ——lod-spec §7）；基线成员另对账基线记档值。
 * 新成员：无全表锁 → 只检预算行 + meta 自洽（成员行实测回填后自动升档）。
 */
export function assertTriSweepAgainstBaseline(
  member: string,
  totals: ShrubTotalsMap,
  metaTriangleCount?: number,
  baseline: ShrubBaseline = loadShrubBaseline(),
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
    must(high <= baseline.budgetRow.high.max, `[tri 横扫] ${member} ${key} High 总面 ${high} 超家族预算行 ≤ ${baseline.budgetRow.high.max}（lod-spec §5.2 灌木行硬上限）`);
    if (baseline.budgetRow.high.min !== null) must(high >= baseline.budgetRow.high.min, `[tri 横扫] ${member} ${key} High 总面 ${high} 低于预算行下沿 ${baseline.budgetRow.high.min}`);
    const midPolicy = policy?.mid ?? 'band';
    if (midPolicy === 'band') {
      must(mid >= baseline.budgetRow.mid.min && mid <= baseline.budgetRow.mid.max, `[tri 横扫] ${member} ${key} Mid 总面 ${mid} 超家族预算行 ${baseline.budgetRow.mid.min}–${baseline.budgetRow.mid.max}（下限防省面观感塌方）`);
    } else if (midPolicy === 'upper-only') {
      must(mid <= baseline.budgetRow.mid.max, `[tri 横扫] ${member} ${key} Mid 总面 ${mid} 超上限 ${baseline.budgetRow.mid.max}（下限越带记档——基线 notes bandPolicy）`);
    }
    const lowPolicy = policy?.low ?? 'band';
    if (lowPolicy === 'band') {
      must(low >= baseline.budgetRow.low.min && low <= baseline.budgetRow.low.max, `[tri 横扫] ${member} ${key} Low 总面 ${low} 超家族预算行 ${baseline.budgetRow.low.min}–${baseline.budgetRow.low.max}`);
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
//    rngConstantAcrossSixCombos + rngLedger.constraint）
// ═══════════════════════════════════════════════════════════════════

/**
 * rng 账目断言（三档 × 双卡六组合恒等——档位只改发射、preset 只进消费后映射：
 * 骨架/干/簇位/器官候选生成不读 preset；发射省略不省略消费，任何条件跳过消费都违约）：
 * - rngCallsByCombo（键 = `${level}/${preset}`，≥1 项——消费方典型为六组合）全组合
 *   严格恒等（任何成员恒检）；
 * - 基线成员：数值锁（rngConstantAcrossSixCombos——Baseline↔代码对账）。
 * 新成员：恒等语义必测（rngLedger.newMemberRule——014.7 起必测不变量）。
 */
export function assertRngLedgerAgainstBaseline(
  member: string,
  rngCallsByCombo: Readonly<Record<string, number>>,
  baseline: ShrubBaseline = loadShrubBaseline(),
): void {
  const keys = Object.keys(rngCallsByCombo);
  must(keys.length > 0, `[rng 账目] ${member} rng 计数表应非空（结构缺失）`);
  for (const key of keys) requireFinite(rngCallsByCombo[key], `[rng 账目] ${member} ${key} rng 消费`);
  const first = rngCallsByCombo[keys[0]!]!;
  for (const key of keys) {
    must(rngCallsByCombo[key] === first, `[rng 账目] ${member} rng 消费六组合应恒等（实测 ${key}=${rngCallsByCombo[key]} ≠ ${keys[0]}=${first}——发射省略不省略消费；档间/卡间破恒等即随机流重排）`);
  }
  if (isKnownMember(member, baseline)) {
    const ledger = baseline.rngLedger.members[member]!;
    must(first === ledger.rngConstantAcrossSixCombos, `[rng 账目] ${member} rng 恒等数值 ${first} ≠ 基线记档 ${ledger.rngConstantAcrossSixCombos}（Baseline↔代码对账失配）`);
  }
}

// ═══════════════════════════════════════════════════════════════════
// ③ 皮拓扑三档快照 + 跨槽恒等（期望值来源：barkTopology.members.<id>）
// ═══════════════════════════════════════════════════════════════════

/**
 * 皮拓扑断言（皮面 tri 数发射计划派生账——跨槽/跨卡恒等的结构性保证：bark 不读
 * preset、不读槽）：
 * - barkTris 三档数值锁 vs 基线（基线成员）；
 * - barkHighBySlot（可选输入）：High 档跨槽逐位恒等（皮拓扑槽间恒等的几何实证）；
 *   基线成员另对账 barkTopology.high。
 * 新成员：跨槽恒等语义必测（数值行实测回填后生效）。
 */
export function assertBarkTopologyAgainstBaseline(
  member: string,
  barkTris: { high: number; mid: number; low: number },
  barkHighBySlot?: readonly number[],
  baseline: ShrubBaseline = loadShrubBaseline(),
): void {
  for (const tier of ['high', 'mid', 'low'] as const) requireFinite(barkTris[tier], `[皮拓扑] ${member} ${tier} 档皮面`);
  if (barkHighBySlot !== undefined) {
    must(barkHighBySlot.length > 0, `[皮拓扑] ${member} barkHighBySlot 应非空（结构缺失）`);
    for (const b of barkHighBySlot) requireFinite(b, `[皮拓扑] ${member} 跨槽皮面实数`);
    const first = barkHighBySlot[0]!;
    must(barkHighBySlot.every((b) => b === first), `[皮拓扑] ${member} High 档皮面应跨槽恒等（实测 [${barkHighBySlot.join(', ')}]——皮拓扑槽间恒等约束）`);
  }
  if (isKnownMember(member, baseline)) {
    const locked = baseline.barkTopology.members[member]!;
    must(
      barkTris.high === locked.high && barkTris.mid === locked.mid && barkTris.low === locked.low,
      `[皮拓扑] ${member} 三档皮面 (${barkTris.high}, ${barkTris.mid}, ${barkTris.low}) 与基线记档 (${locked.high}, ${locked.mid}, ${locked.low}) 不一致（Baseline↔代码对账失配）`,
    );
    if (barkHighBySlot !== undefined) {
      must(barkHighBySlot[0]! === locked.high, `[皮拓扑] ${member} 跨槽皮面 ${barkHighBySlot[0]} ≠ 基线记档 ${locked.high}（Baseline↔代码对账失配）`);
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
// ④ High w/h 带（期望值来源：whBand.{familyBand, members.<id>.{band,kind}}）
// ═══════════════════════════════════════════════════════════════════

/**
 * w/h 带断言（High 档涌现 w/h——8 槽 × 双卡实测）：
 * - 族带成员（kind=family-band）：实测 ⊆ 族工程带 familyBand（euonymus 首定义——
 *   乔木圆丘带 [0.85, 1.15] 不约束灌木冠形差异轴）；
 * - 记档带成员（kind=recorded-band——nandina/hibiscus/rosa）：实测 ⊆ 各自记档带
 *   （涌现记档带，越族带边沿例外结构化于基线 notes，whBand.members.exception 索引）；
 * - 新成员：无例外记档——实测 ⊆ 族带即红约束（冠形轴设计位超出须槽级记档归族门）。
 */
export function assertWhBandAgainstBaseline(
  member: string,
  whHighByCombo: Readonly<Record<string, number>>,
  baseline: ShrubBaseline = loadShrubBaseline(),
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
// ⑤ 档间 bbox 轮廓连续（期望值来源：spanContinuity.{members.<id>,
//    familyEnvelope}）
// ═══════════════════════════════════════════════════════════════════

/**
 * 档间轮廓连续断言（档间身份一致——「同一棵丛远近都是那棵丛」）：
 * - Mid 双向 |Δ| ≤ midTol、Low |Δh| ≤ lowHTol、|Δw| ≤ lowWTol；
 * - 基线成员：各自容差行（体量/卡语言差分——大体量大卡档等比容差、竖向居中锚定
 *   壳卡紧容差）；
 * - 新成员：familyEnvelope 包络起步（六成员容差 min–max 机械包络——包络外即红）。
 */
export function assertSpanContinuityAgainstBaseline(
  member: string,
  spans: { high: { xz: number; y: number }; mid: { xz: number; y: number }; low: { xz: number; y: number } },
  tag = '',
  baseline: ShrubBaseline = loadShrubBaseline(),
): void {
  const where = tag ? `${member} ${tag}` : member;
  const known = isKnownMember(member, baseline);
  const memberTol = known ? baseline.spanContinuity.members[member] : undefined;
  const env = baseline.spanContinuity.familyEnvelope;
  const midTol = memberTol?.midTol ?? env.midTol[1];
  const lowHTol = memberTol?.lowHTol ?? env.lowHTol[1];
  const lowWTol = memberTol?.lowWTol ?? env.lowWTol[1];
  const tolSource = memberTol ? '成员容差行' : 'familyEnvelope 包络（新成员起步）';
  for (const axis of ['xz', 'y'] as const) {
    requireFinite(spans.high[axis], `[档间连续] ${where} high ${axis}`);
    requireFinite(spans.mid[axis], `[档间连续] ${where} mid ${axis}`);
    requireFinite(spans.low[axis], `[档间连续] ${where} low ${axis}`);
    must(Math.abs(spans.mid[axis] - spans.high[axis]) <= midTol, `[档间连续] ${where} Mid ${axis === 'xz' ? 'XZ 跨' : '总高'}差 ${Math.abs(spans.mid[axis] - spans.high[axis]).toFixed(4)} > ${midTol}（${tolSource}）`);
  }
  must(Math.abs(spans.low.y - spans.high.y) <= lowHTol, `[档间连续] ${where} Low 总高差 ${Math.abs(spans.low.y - spans.high.y).toFixed(4)} > ${lowHTol}（${tolSource}）`);
  must(Math.abs(spans.low.xz - spans.high.xz) <= lowWTol, `[档间连续] ${where} Low XZ 跨差 ${Math.abs(spans.low.xz - spans.high.xz).toFixed(4)} > ${lowWTol}（${tolSource}——壳卡半幅吞并簇半径的收缩读向带）`);
}

// ═══════════════════════════════════════════════════════════════════
// ＋ 横扫组合结构健康（纯族级语义——无基线数值）
// ═══════════════════════════════════════════════════════════════════

/** 单组合结构健康输入（消费方粘合层从几何实测提取） */
export interface ShrubComboHealth {
  /** 组合标签（如 `slot-3 mid/clipped`——失败消息定位） */
  tag: string;
  /** 几何组数（D15 免组膨胀——恰 2：皮 0 / 卡 1） */
  groupCount: number;
  /** 组 0 materialIndex（契约序首位；undefined〔three.js BufferGroup 可选〕→ 契约序断言即红） */
  group0MaterialIndex: number | undefined;
  /** 组 1 materialIndex（契约序次位；同上——undefined 即红） */
  group1MaterialIndex: number | undefined;
  /** 组 0 三角数（= 纯皮拓扑） */
  group0Tris: number;
  /** 皮面实数（stats.barkTriangles） */
  barkTris: number;
  /** 组 1 三角数（= 器官卡 × 2） */
  group1Tris: number;
  /** 器官卡总数（叶 (+ 花|果) 卡数和——消费方器官和公式） */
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
export function assertSweepComboHealth(combo: ShrubComboHealth): void {
  const { tag } = combo;
  must(combo.groupCount === 2, `[组合健康] ${tag} 应恰 2 组（D15 免组膨胀——皮 0 / 卡 1；实测 ${combo.groupCount}）`);
  must(combo.group0MaterialIndex === 0, `[组合健康] ${tag} 组 0 materialIndex 应 = 0（materialIndex 契约序）`);
  must(combo.group1MaterialIndex === 1, `[组合健康] ${tag} 组 1 materialIndex 应 = 1（materialIndex 契约序）`);
  must(combo.group0Tris === combo.barkTris, `[组合健康] ${tag} 组 0 三角 ${combo.group0Tris} 应 = 纯皮拓扑 ${combo.barkTris}（组账守恒）`);
  must(combo.group1Tris === combo.cardCount * 2, `[组合健康] ${tag} 组 1 三角 ${combo.group1Tris} 应 = 器官卡 ${combo.cardCount} × 2（组账守恒）`);
  must(Math.abs(combo.minY) <= 0.001, `[组合健康] ${tag} minY ${combo.minY} 应 ≈ 0（贴地契约——底部中心原点）`);
  must(combo.nonFiniteNormals === 0, `[组合健康] ${tag} 法线非有限分量 ${combo.nonFiniteNormals} 应 = 0（皮/卡/壳卡 flat 法线全覆盖）`);
}

// ═══════════════════════════════════════════════════════════════════
// ＋ 双卡几何互异守恒（期望值来源：dualCard.members.<id>.
//    {altPreset, totalEqualAtSlot0High}）
// ═══════════════════════════════════════════════════════════════════

/**
 * 双卡断言（D19.2 presetSplitsGeometry——presetSplitsGeometry 两态的分源/内容路由）：
 * - 皮面跨卡恒等（bark 不读 preset 的结构性保证）；
 * - 两卡 position 数组互异（分源/内容路由真实生效——同几何即伪分源）；
 * - 置换/分源 parity vs 基线：totalEqualAtSlot0High=true → 双卡总面同值（器官卡
 *   1:1 置换守恒）；false → 双卡总面互异（包络分源/伴生减载/裸枝丢弃）。
 * 新成员：恒等语义 + 互异语义必测（parity 随成员行回填生效——回填前按互异 + 皮恒等
 * 断言，parity 不判）。
 */
export function assertDualCardAgainstBaseline(
  member: string,
  dual: { barkDefault: number; barkAlt: number; totalDefault: number; totalAlt: number; positionsDiffer: boolean },
  baseline: ShrubBaseline = loadShrubBaseline(),
): void {
  requireFinite(dual.barkDefault, `[双卡] ${member} default 皮面`);
  requireFinite(dual.barkAlt, `[双卡] ${member} alt 皮面`);
  requireFinite(dual.totalDefault, `[双卡] ${member} default 总面`);
  requireFinite(dual.totalAlt, `[双卡] ${member} alt 总面`);
  must(dual.barkDefault === dual.barkAlt, `[双卡] ${member} 皮面应跨卡恒等（实测 ${dual.barkDefault} ≠ ${dual.barkAlt}——bark 不读 preset 的结构性保证）`);
  must(dual.positionsDiffer, `[双卡] ${member} 双卡 position 数组应互异（D19.2 presetSplitsGeometry——分源/内容路由真实生效，同几何即伪分源）`);
  const locked = baseline.dualCard.members[member];
  if (locked) {
    if (locked.totalEqualAtSlot0High) {
      must(dual.totalDefault === dual.totalAlt, `[双卡] ${member} 双卡总面应同值（器官卡 1:1 置换守恒——总面与 preset 无关的结构性保证；实测 ${dual.totalDefault} ≠ ${dual.totalAlt}）`);
    } else {
      must(dual.totalDefault !== dual.totalAlt, `[双卡] ${member} 双卡总面应互异（分源/减载——包络分源/伴生减载/裸枝丢弃；实测 ${dual.totalDefault} = ${dual.totalAlt} 即分源失效疑点）`);
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
// ＋ presets 非空（期望值来源：presets.members.<id>——D44 族门承接）
// ═══════════════════════════════════════════════════════════════════

/**
 * presets 断言：非空（D44——无证据不建卡、有证据必建卡，零卡 = 声明缺失）+
 * default 卡居首（DEFAULT_COLOR_PRESET_ID 语义位——浏览/散布缺省锚）；
 * 基线成员另对账基线声明（排序比较）。
 */
export function assertPresetsAgainstBaseline(
  member: string,
  presetIds: readonly string[],
  baseline: ShrubBaseline = loadShrubBaseline(),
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
