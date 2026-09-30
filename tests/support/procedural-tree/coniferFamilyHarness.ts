/**
 * tests/support/procedural-tree/coniferFamilyHarness.ts —— conifer 族共享测试 Harness
 * （T031 Step 3）：**族级一致性断言的共享消费面**（决策锚 DECISIONS D46 第 7 条 +
 * spine §3 准入口径修订——同族新成员测试直接消费本断言集、只写本资产新增语义测试，
 * 不为该成员复制族级一致性断言）。
 *
 * 与 T020 工具脚手架（geometryHarness / materialHarness / stageFixture——工具函数层）
 * 是不同层次：本文件是**族级断言面**——断言语义 + 期望值全部来自工程基线产物
 * `docs/procedural-assets/baselines/conifer-engineering-baseline.json`（T031 Step 2 交付，
 * schema 1.0）——**数值零硬编码**（数据源唯一 = Baseline 产物，防双源漂移：Baseline
 * 数据腐化或代码现状漂移时本 harness 即红，双向对账）。
 *
 * 纯函数式断言集：断言函数接受显式数据输入（成员 id、tri 实测、帧域阈值表、rng 账目
 * 等），失败即 throw（不 import vitest——消费方测试文件自行 it/expect 包装）；期望值
 * 从 Baseline JSON 读取。风格约束沿 T020 先例：工厂化、无模块级共享可变集合（基线
 * 载入为只读 memoize 产物，非可变登记数组）。
 *
 * 断言面（≥五项族级一致性 + 密度/canopy 附加面，期望值来源字段见各函数 JSDoc）：
 * ① assertTriBandsAgainstBaseline —— tri 带（8 槽 × 3 档落 budgetRow + 成员实测带 +
 *    slot-0/meta 与基线逐位对账 + slot-0 Low = lowShellBand 记档；juniperus band
 *    2026-09-30 已实测重锁——见基线 notes note-juniperus-band-relock）
 * ② assertUvFrameDomainsAgainstBaseline —— uv 帧域族级规范（阈值从 1.0 起连续 +1 步进；
 *    雪松 1.5 历史例外豁免——仅限 historicalException.member 本员）
 * ③ assertRngLedgerAgainstBaseline —— rng/结构计数恒等语义（三档恒等 + 皮面跨槽恒等；
 *    成员恒等数值非 null 时数值锁——水杉 null 记档 → 只断恒等语义不断数值）
 * ④ assertPresetsAgainstBaseline —— presets 非空（D44 族门承接口径）+ 与基线声明一致
 * ⑤ assertCardScaleBandAgainstBaseline —— 卡尺度带（自比超带项 ⊆ 基线记档例外集——
 *    Step 2 测试同款防漂移锁；新成员无例外记档、超族带即红）
 * ＋ assertDensitySpectrumAgainstBaseline —— 密度谱系固定窗带（带外即疑点——caveat
 *    归因指引见基线 densitySpectrum.fixedWindowHistorical.caveat）
 * ＋ assertCanopyProxyAgainstBaseline —— canopy 代理恒值（≤ 预算行 canopy 上限 + 与
 *    基线 canopyProxy.members 逐位对账）
 *
 * 判别力锁：tests/runtime/procedural/tree/coniferFamily.mutation.test.ts 四类必红
 * （数值带变异 / 恒等性破坏 / 帧域规则违背 / 结构缺失·schema 破坏）。
 *
 * ── 新成员消费指引（第五成员龙柏起——最小代价消费，D46 #7）──────────────────
 * 1) 本资产测试文件 import 本 harness 断言 + geometryHarness 的 createGeometryTracker
 *    （构建产物登记），自建 buildSlot 粘合（资产特定 import 属粘合代码——T020 先例）；
 * 2) 8 槽 × 3 档实测收集后一次喂给 ①（新成员无成员实测带 → 自动只检家族预算行 +
 *    slot-0 自洽；基线成员带在龙柏试点采集回填后生效）；
 * 3) 阈值面从代码实测提取（材质帧判别字面量——参照 coniferFamily.test.ts 各成员
 *    extractThresholds 粘合），勿凭任务书转抄（防双源漂移）；
 * 4) 只写本资产新增语义测试（本资产身份/结构/材质语义），族级一致性断言全部走本
 *    harness——不为该成员复制；
 * 5) rng 恒等与器官零 rng 账目为必测不变量（基线 rngLedger.newMemberRule——③即其
 *    断言面）；卡尺度从族带 0.24–0.32 起步（基线 cardScale.rule / tree.md Step 2
 *    先验句——⑤即其门）。
 * 示例调用（真实消费先例 = tests/runtime/procedural/tree/coniferFamily.test.ts）：
 *    assertTriBandsAgainstBaseline('kaizuka', bySlot, meta.triangleCount);
 *    assertUvFrameDomainsAgainstBaseline('kaizuka', [1, 2]);
 *    assertRngLedgerAgainstBaseline('kaizuka', {
 *      rngCallsByLevel: { high: n, mid: n, low: n },
 *      barkHighBySlot: [b, b, b, b, b, b, b, b],
 *    });
 *    assertPresetsAgainstBaseline('kaizuka', meta.presets.map((p) => p.id));
 *    assertCardScaleBandAgainstBaseline('kaizuka', [0.24, 0.32]);
 */
import baselineJson from '../../../docs/procedural-assets/baselines/conifer-engineering-baseline.json';

// ═══════════════════════════════════════════════════════════════════
// 基线类型（消费面结构类型——schema 校验见 validateConiferBaselineSchema）
// ═══════════════════════════════════════════════════════════════════

/** 单槽三档 tri 实数（多材质组之和） */
export interface ConiferTriBySlot {
  high: number;
  mid: number;
  low: number;
}

export interface ConiferBudgetRow {
  high: { min: number | null; max: number };
  mid: { min: number; max: number };
  low: { min: number; max: number };
  canopy: { min: number | null; max: number };
}

export interface ConiferBaseline {
  members: string[];
  budgetRow: ConiferBudgetRow;
  triBands: Record<
    string,
    {
      band: { high: [number, number]; mid: [number, number]; low: [number, number] };
      slot0: ConiferTriBySlot;
      meta: number;
      metaEqualsHigh: boolean;
    }
  >;
  canopyProxy: { constant: number; members: Record<string, number> };
  densitySpectrum: {
    fixedWindowHistorical: { members: Record<string, number>; band: [number, number] };
  };
  cardScale: {
    familyBand: [number, number];
    members: Record<string, { value: number[] | string }>;
  };
  uvFrameDomains: {
    historicalException: { member: string };
    members: Record<string, { thresholds: number[]; status: string }>;
  };
  rngLedger: {
    members: Record<string, { rngConstantAcrossLods: number | null; barkFaceConstant: number | null }>;
  };
  lowShellBand: { familyObservedBand: [number, number]; members: Record<string, number> };
  presets: Record<string, string[]>;
}

// ═══════════════════════════════════════════════════════════════════
// 基线载入 + schema 校验（期望数据损坏即红——mutation 第四类靶面）
// ═══════════════════════════════════════════════════════════════════

function schemaFail(what: string): never {
  throw new Error(`[conifer-family-harness][基线 schema] ${what}（期望数据损坏——修复走基线生成器 scripts/conifer-baseline.mjs 再生成，勿手改产物）`);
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

function asNumberArray(value: unknown, what: string): number[] {
  if (!Array.isArray(value) || value.length === 0 || value.some((v) => typeof v !== 'number' || !Number.isFinite(v))) {
    schemaFail(`${what} 应为非空数值数组`);
  }
  return value as number[];
}

/** 基线 schema 校验（只校验本 harness 消费面字段——完整 schema 锁在 Step 2 测试） */
export function validateConiferBaselineSchema(input: unknown): asserts input is ConiferBaseline {
  const root = asRecord(input, '基线根');
  const members = asStringArray(root.members, 'members');
  for (const key of ['budgetRow', 'triBands', 'canopyProxy', 'densitySpectrum', 'cardScale', 'uvFrameDomains', 'rngLedger', 'lowShellBand', 'presets']) {
    if (!(key in root)) schemaFail(`缺顶层字段 ${key}`);
  }
  const budget = asRecord(root.budgetRow, 'budgetRow');
  for (const tier of ['high', 'mid', 'low', 'canopy'] as const) {
    const t = asRecord(budget[tier], `budgetRow.${tier}`);
    asFiniteNumber(t.max, `budgetRow.${tier}.max`);
    if (t.min !== null) asFiniteNumber(t.min, `budgetRow.${tier}.min`);
  }
  const triBands = asRecord(root.triBands, 'triBands');
  const lowShellMembers = asRecord(asRecord(root.lowShellBand, 'lowShellBand').members, 'lowShellBand.members');
  asPair(asRecord(root.lowShellBand, 'lowShellBand').familyObservedBand, 'lowShellBand.familyObservedBand');
  for (const id of members) {
    const t = asRecord(triBands[id], `triBands.${id}`);
    const band = asRecord(t.band, `triBands.${id}.band`);
    for (const tier of ['high', 'mid', 'low'] as const) asPair(band[tier], `triBands.${id}.band.${tier}`);
    const slot0 = asRecord(t.slot0, `triBands.${id}.slot0`);
    for (const tier of ['high', 'mid', 'low'] as const) asFiniteNumber(slot0[tier], `triBands.${id}.slot0.${tier}`);
    asFiniteNumber(t.meta, `triBands.${id}.meta`);
    asFiniteNumber(lowShellMembers[id], `lowShellBand.members.${id}`);
    asStringArray(asRecord(root.presets, 'presets')[id], `presets.${id}`);
  }
  const uv = asRecord(root.uvFrameDomains, 'uvFrameDomains');
  asRecord(uv.historicalException, 'uvFrameDomains.historicalException');
  if (typeof asRecord(uv.historicalException, 'uvFrameDomains.historicalException').member !== 'string') {
    schemaFail('uvFrameDomains.historicalException.member 应为字符串');
  }
  const uvMembers = asRecord(uv.members, 'uvFrameDomains.members');
  for (const id of members) asNumberArray(asRecord(uvMembers[id], `uvFrameDomains.members.${id}`).thresholds, `uvFrameDomains.members.${id}.thresholds`);
  const rngMembers = asRecord(asRecord(root.rngLedger, 'rngLedger').members, 'rngLedger.members');
  const cardMembers = asRecord(asRecord(root.cardScale, 'cardScale').members, 'cardScale.members');
  asPair(asRecord(root.cardScale, 'cardScale').familyBand, 'cardScale.familyBand');
  for (const id of members) {
    if (!(id in rngMembers)) schemaFail(`rngLedger.members.${id} 缺失`);
    if (!(id in cardMembers)) schemaFail(`cardScale.members.${id} 缺失`);
  }
  const density = asRecord(asRecord(root.densitySpectrum, 'densitySpectrum').fixedWindowHistorical, 'densitySpectrum.fixedWindowHistorical');
  asPair(density.band, 'densitySpectrum.fixedWindowHistorical.band');
  for (const id of members) asFiniteNumber(asRecord(density.members, 'densitySpectrum.fixedWindowHistorical.members')[id], `densitySpectrum.fixedWindowHistorical.members.${id}`);
  for (const id of members) asFiniteNumber(asRecord(asRecord(root.canopyProxy, 'canopyProxy').members, 'canopyProxy.members')[id], `canopyProxy.members.${id}`);
}

let cachedBaseline: ConiferBaseline | null = null;

/** 载入工程基线（只读 memoize——期望值唯一来源；schema 破损即 throw）。
 *  经 Vite JSON import 直接消费在盘产物（resolveJsonModule；运行时 = vitest 解析的
 *  同一 JSON 文件——与 Step 2 测试 readFileSync 口径等价，产物再生成逐位一致由
 *  tests/scripts/conifer-baseline.test.mjs 锁）。 */
export function loadConiferBaseline(): ConiferBaseline {
  if (cachedBaseline) return cachedBaseline;
  validateConiferBaselineSchema(baselineJson);
  cachedBaseline = baselineJson;
  return cachedBaseline;
}

// ═══════════════════════════════════════════════════════════════════
// 断言内部工具
// ═══════════════════════════════════════════════════════════════════

const FAIL_TAG = '[conifer-family-harness]';

function must(condition: boolean, message: string): void {
  if (!condition) throw new Error(`${FAIL_TAG} ${message}`);
}

function isKnownMember(member: string, baseline: ConiferBaseline): boolean {
  return baseline.members.includes(member);
}

function requireFiniteTri(value: number, what: string): number {
  must(typeof value === 'number' && Number.isFinite(value), `${what} 应为有限数值（实测 ${String(value)}——结构缺失/schema 破坏）`);
  return value;
}

function sameNumbers(a: readonly number[], b: readonly number[]): boolean {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

// ═══════════════════════════════════════════════════════════════════
// ① tri 带（期望值来源：budgetRow / triBands.<id>.{band,slot0,meta} /
//    lowShellBand.{members,familyObservedBand}）
// ═══════════════════════════════════════════════════════════════════

/**
 * tri 带断言：
 * - 8 槽 × 3 档实测落家族预算行 budgetRow（High 单上限 / Mid、Low 区间——下限防省面
 *   观感塌方）——任何成员（含新成员）恒检；
 * - 基线成员另检：逐槽逐档落 triBands.<id>.band 实测带（band 硬门——2026-09-30
 *   T031 Step 3 主代理裁定后已以实测重锁：juniperus 旧记档带缘系 012.3 中间校准态
 *   数据腐化，Baseline 是活产物反映当前真实，见基线 notes note-juniperus-band-relock；
 *   其余三成员带原对账一致零改动）；slot-0 三档与基线 slot0 逐位对账（Baseline↔
 *   代码现状一致锁——代码漂移或基线腐化即红）；slot-0 Low = lowShellBand.members
 *   记档（Low 壳卡带双块对账）；
 * - meta（meta.triangleCount）= slot-0 High 逐位一致（lod-spec「meta = High 档实数」；
 *   基线成员另对账 triBands.<id>.meta）。
 * 新成员：无成员带 → 只检预算行 + meta=High 自洽（族带收集回填后自动升档）。
 */
export function assertTriBandsAgainstBaseline(
  member: string,
  bySlot: readonly ConiferTriBySlot[],
  metaTriangleCount?: number,
  baseline: ConiferBaseline = loadConiferBaseline(),
): void {
  must(Array.isArray(bySlot) && bySlot.length === 8, `[tri 带] ${member} 需 8 槽实测（实测 ${bySlot.length} 槽——结构缺失/schema 破坏）`);
  const known = isKnownMember(member, baseline);
  const tierBand = known ? baseline.triBands[member] : undefined;
  for (let slot = 0; slot < 8; slot++) {
    const row = bySlot[slot];
    must(row !== null && typeof row === 'object', `[tri 带] ${member} slot-${slot} 实测行缺失（结构缺失/schema 破坏）`);
    const high = requireFiniteTri(row.high, `[tri 带] ${member} slot-${slot} high`);
    const mid = requireFiniteTri(row.mid, `[tri 带] ${member} slot-${slot} mid`);
    const low = requireFiniteTri(row.low, `[tri 带] ${member} slot-${slot} low`);
    must(high <= baseline.budgetRow.high.max, `[tri 带] ${member} slot-${slot} High 实测 ${high} 超家族预算行 ≤ ${baseline.budgetRow.high.max}（lod-spec §5.2 conifer 行）`);
    if (baseline.budgetRow.high.min !== null) must(high >= baseline.budgetRow.high.min, `[tri 带] ${member} slot-${slot} High 实测 ${high} 低于预算行下沿 ${baseline.budgetRow.high.min}`);
    must(mid >= baseline.budgetRow.mid.min && mid <= baseline.budgetRow.mid.max, `[tri 带] ${member} slot-${slot} Mid 实测 ${mid} 超家族预算行 ${baseline.budgetRow.mid.min}–${baseline.budgetRow.mid.max}（下限防省面观感塌方）`);
    must(low >= baseline.budgetRow.low.min && low <= baseline.budgetRow.low.max, `[tri 带] ${member} slot-${slot} Low 实测 ${low} 超家族预算行 ${baseline.budgetRow.low.min}–${baseline.budgetRow.low.max}`);
    if (tierBand) {
      const { band } = tierBand;
      must(high >= band.high[0] && high <= band.high[1], `[tri 带] ${member} slot-${slot} High 实测 ${high} 超成员实测带 [${band.high[0]}, ${band.high[1]}]（基线 triBands 记档——漂移即红）`);
      must(mid >= band.mid[0] && mid <= band.mid[1], `[tri 带] ${member} slot-${slot} Mid 实测 ${mid} 超成员实测带 [${band.mid[0]}, ${band.mid[1]}]`);
      must(low >= band.low[0] && low <= band.low[1], `[tri 带] ${member} slot-${slot} Low 实测 ${low} 超成员实测带 [${band.low[0]}, ${band.low[1]}]`);
    }
  }
  if (tierBand) {
    const expect0 = tierBand.slot0;
    must(
      bySlot[0].high === expect0.high && bySlot[0].mid === expect0.mid && bySlot[0].low === expect0.low,
      `[tri 带] ${member} slot-0 实测 (${bySlot[0].high}, ${bySlot[0].mid}, ${bySlot[0].low}) 与基线 slot0 (${expect0.high}, ${expect0.mid}, ${expect0.low}) 不逐位一致——Baseline↔代码现状对账失配（代码漂移或基线腐化，报主代理裁定）`,
    );
    const lowShell = baseline.lowShellBand.members[member];
    must(bySlot[0].low === lowShell, `[tri 带] ${member} slot-0 Low 实测 ${bySlot[0].low} ≠ lowShellBand 记档 ${lowShell}（Low 壳卡带双块对账失配）`);
  }
  if (metaTriangleCount !== undefined) {
    requireFiniteTri(metaTriangleCount, `[tri 带] ${member} meta.triangleCount`);
    must(metaTriangleCount === bySlot[0].high, `[tri 带] ${member} meta.triangleCount ${metaTriangleCount} 应 = slot-0 High 实测 ${bySlot[0].high}（meta = High 档实数——lod-spec §5.2）`);
    if (tierBand) must(metaTriangleCount === tierBand.meta, `[tri 带] ${member} meta.triangleCount ${metaTriangleCount} 与基线 triBands.meta ${tierBand.meta} 不一致（Baseline↔代码对账失配）`);
  }
}

// ═══════════════════════════════════════════════════════════════════
// ② uv 帧域族级规范（期望值来源：uvFrameDomains.{familyRule,
//    historicalException, members.<id>.{thresholds,status}}）
// ═══════════════════════════════════════════════════════════════════

/**
 * uv 帧域断言（「组内器官身份按 v 域连续分段、阈值从 1.0 起（1.0/2.0/…）」——
 * precedents/conifer.md「uv 帧域族级规范」+ 012.5 ⑥ #2 四例三比一）：
 * - 历史例外成员（uvFrameDomains.historicalException.member——雪松）：阈值表必须与
 *   基线记档例外值逐位一致（1.5 首例历史值维持不回改；例外不得向其他成员/新形态扩展）；
 * - 其余成员（含新成员）：首阈值 = 1.0 且逐项 +1 连续步进；
 * - 基线成员另对账 members.<id>.thresholds 记档。
 */
export function assertUvFrameDomainsAgainstBaseline(
  member: string,
  thresholds: readonly number[],
  baseline: ConiferBaseline = loadConiferBaseline(),
): void {
  must(Array.isArray(thresholds) && thresholds.length > 0, `[uv 帧域] ${member} 阈值表应非空（实测 ${thresholds.length} 项——结构缺失）`);
  for (const t of thresholds) requireFiniteTri(t, `[uv 帧域] ${member} 阈值`);
  const isException = baseline.uvFrameDomains.historicalException.member === member;
  const recorded = baseline.uvFrameDomains.members[member]?.thresholds;
  if (isException) {
    must(
      sameNumbers(thresholds, recorded ?? []),
      `[uv 帧域] ${member} 为历史例外成员（1.5 首例历史值维持不回改）：阈值表 [${thresholds.join(', ')}] 应与基线记档 [${(recorded ?? []).join(', ')}] 逐位一致（例外不得扩展——行为正确 + 零触碰纪律）`,
    );
    return;
  }
  must(thresholds[0] === 1.0, `[uv 帧域] ${member} 首阈值 ${thresholds[0]} 应从 1.0 起连续分域（族级规范——012.5 ⑥ #2；1.5 仅雪松历史例外）`);
  must(
    thresholds.every((t, i) => i === 0 || Math.abs(t - thresholds[i - 1] - 1.0) < 1e-9),
    `[uv 帧域] ${member} 阈值表 [${thresholds.join(', ')}] 应逐项 +1 连续分域（族级规范「从 1.0 起连续分域」）`,
  );
  if (isKnownMember(member, baseline) && recorded) {
    must(sameNumbers(thresholds, recorded), `[uv 帧域] ${member} 阈值表 [${thresholds.join(', ')}] 与基线记档 [${recorded.join(', ')}] 不一致（Baseline↔代码对账失配）`);
  }
}

// ═══════════════════════════════════════════════════════════════════
// ③ rng/结构计数恒等语义（期望值来源：rngLedger.{members.<id>.
//    {rngConstantAcrossLods,barkFaceConstant}, newMemberRule}）
// ═══════════════════════════════════════════════════════════════════

/**
 * rng 账目断言（lod-spec §2.3 档间不变量义务 + 基线 rngLedger.constraint——
 * 三档恒等 / 器官零 rng（消费恒等性的构成面）/ 皮面恒等）：
 * - rngCallsByLevel 三档严格恒等（任何成员恒检——「发射省略不省略消费」纪律；
 *   器官账目零 rng 由三档恒等 + 数值锁共同承证：器官发射随档省略时若其布点消费
 *   rng，三档恒等即破）；
 * - barkHighBySlot：High 档皮面跨槽逐位恒等（皮拓扑槽间恒等的几何实证）；
 * - 基线成员且 rngConstantAcrossLods / barkFaceConstant 非 null：数值锁（Baseline↔
 *   代码对账）；**null（水杉）= 数值零发明记档 → 只断恒等语义、不断数值**。
 * 新成员：恒等语义必测（rngLedger.newMemberRule——第五成员起必测不变量）。
 */
export function assertRngLedgerAgainstBaseline(
  member: string,
  measured: { rngCallsByLevel: { high: number; mid: number; low: number }; barkHighBySlot: readonly number[] },
  baseline: ConiferBaseline = loadConiferBaseline(),
): void {
  const { high, mid, low } = measured.rngCallsByLevel;
  requireFiniteTri(high, `[rng 账目] ${member} high 档 rng 消费`);
  requireFiniteTri(mid, `[rng 账目] ${member} mid 档 rng 消费`);
  requireFiniteTri(low, `[rng 账目] ${member} low 档 rng 消费`);
  must(high === mid && mid === low, `[rng 账目] ${member} rng 消费三档应恒等（实测 high=${high} / mid=${mid} / low=${low}——发射省略不省略消费；档间破恒等即随机流重排）`);
  must(
    Array.isArray(measured.barkHighBySlot) && measured.barkHighBySlot.length > 0,
    `[rng 账目] ${member} barkHighBySlot 应非空（结构缺失/schema 破坏）`,
  );
  for (const b of measured.barkHighBySlot) requireFiniteTri(b, `[rng 账目] ${member} 皮面实数`);
  const bark0 = measured.barkHighBySlot[0];
  must(
    measured.barkHighBySlot.every((b) => b === bark0),
    `[rng 账目] ${member} High 档皮面应跨槽恒等（实测 [${measured.barkHighBySlot.join(', ')}]——皮拓扑槽间恒等约束）`,
  );
  if (isKnownMember(member, baseline)) {
    const ledger = baseline.rngLedger.members[member];
    if (ledger.rngConstantAcrossLods !== null) {
      must(high === ledger.rngConstantAcrossLods, `[rng 账目] ${member} rng 恒等数值 ${high} ≠ 基线记档 ${ledger.rngConstantAcrossLods}（Baseline↔代码对账失配）`);
    }
    if (ledger.barkFaceConstant !== null) {
      must(bark0 === ledger.barkFaceConstant, `[rng 账目] ${member} 皮面恒等数值 ${bark0} ≠ 基线记档 ${ledger.barkFaceConstant}（Baseline↔代码对账失配）`);
    }
    // null（水杉）= 完成记录未记数值——恒等语义在（本函数上半已断），数值零发明不补测
  }
}

// ═══════════════════════════════════════════════════════════════════
// ④ presets 非空（期望值来源：presets.<id>——D44 族门承接口径）
// ═══════════════════════════════════════════════════════════════════

/** presets 断言：非空（D44——无季相证据不建卡、有证据必建卡，零卡 = 声明缺失）；基线成员另对账基线声明（排序比较） */
export function assertPresetsAgainstBaseline(
  member: string,
  presetIds: readonly string[],
  baseline: ConiferBaseline = loadConiferBaseline(),
): void {
  must(Array.isArray(presetIds) && presetIds.length > 0, `[presets] ${member} presets 声明应非空（实测 ${presetIds.length} 卡——D44 族门承接：常绿单卡 / 落叶双卡，零卡 = 声明缺失）`);
  for (const id of presetIds) must(typeof id === 'string' && id.length > 0, `[presets] ${member} preset id 应为非空字符串（实测 ${String(id)}）`);
  if (isKnownMember(member, baseline)) {
    const expected = [...baseline.presets[member]].sort();
    const actual = [...presetIds].sort();
    must(sameStrings(actual, expected), `[presets] ${member} presets [${actual.join(', ')}] 与基线声明 [${expected.join(', ')}] 不一致（Baseline↔代码对账失配）`);
  }
}

function sameStrings(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

// ═══════════════════════════════════════════════════════════════════
// ⑤ 卡尺度带（期望值来源：cardScale.{familyBand, members.<id>.value}
//    + notes「note-card-scale-member-vs-family-band」两存记档）
// ═══════════════════════════════════════════════════════════════════

/**
 * 卡尺度断言（自比超带项 ⊆ 基线记档例外集——Step 2 测试同款防漂移锁）：
 * - 族带 [0.24, 0.32]（012.5 ⑥ #12 三代收敛）——亚像素卡 <0.2 中距不可辨、
 *   「面」质量杠杆②（普适族内各叶语言）；
 * - 基线成员：实测带须与 cardScale.members.<id>.value 记档逐位一致（成员值为历史
 *   终态不回改——drift 即红）；记档值本身超族带（水杉 0.18 低段 / 雪松文字值）属
 *   「两存」记档例外集、不判红；
 * - 新成员：无例外记档——实测带超族带即红（卡尺度从族带起步，tree.md Step 2 先验句）；
 * - null/undefined = 记档为文字值或未采集（雪松「≥0.3 无上界」记档形态）——跳过
 *   数值判定（Diff「缺省维度不判定」同口径）。
 */
export function assertCardScaleBandAgainstBaseline(
  member: string,
  range: readonly [number, number] | number[] | null | undefined,
  baseline: ConiferBaseline = loadConiferBaseline(),
): void {
  if (range === null || range === undefined) return; // 文字记档形态（如 cedrus「>=0.3 无上界」）——无数值可判
  must(Array.isArray(range) && range.length === 2, `[卡尺度] ${member} 输入应为二元带 [min, max]（实测长度 ${range.length}——schema 破坏）`);
  const [a, b] = [requireFiniteTri(range[0], `[卡尺度] ${member} 下沿`), requireFiniteTri(range[1], `[卡尺度] ${member} 上沿`)];
  must(a <= b, `[卡尺度] ${member} 带下沿 ${a} 应 ≤ 上沿 ${b}（schema 破坏）`);
  const [lo, hi] = baseline.cardScale.familyBand;
  if (isKnownMember(member, baseline)) {
    const recorded = baseline.cardScale.members[member].value;
    if (Array.isArray(recorded)) {
      must(
        a === recorded[0] && b === recorded[1],
        `[卡尺度] ${member} 实测带 [${a}, ${b}] 与基线记档终态 [${recorded[0]}, ${recorded[1]}] 不一致（成员值为历史终态不回改——drift 即红）`,
      );
    }
    // 记档超族带（水杉低段 / 雪松文字值）= notes 两存例外集成员——自比超带项 ⊆ 例外集，不判红
    return;
  }
  must(a >= lo && b <= hi, `[卡尺度] ${member} 实测带 [${a}, ${b}] 超族终值带 [${lo}, ${hi}]（新成员无例外记档——卡尺度从族带起步，亚像素卡 <0.2 中距不可辨，杠杆普适族内各叶语言）`);
}

// ═══════════════════════════════════════════════════════════════════
// ＋ 密度谱系固定窗带（期望值来源：densitySpectrum.fixedWindowHistorical.band）
// ═══════════════════════════════════════════════════════════════════

/**
 * 密度谱系断言（固定窗历史口径 %M25 冠带绿——族谱系定量带 [22.8, 45.2]）：
 * 带外即疑点信号（初版显著低于带即疑点——带外值按体量归因记档或走树冠投影带口径，
 * 见基线 caveat；本断言面不带 caveat 通道——带外即红，归因后回填基线再绿）。
 */
export function assertDensitySpectrumAgainstBaseline(
  member: string,
  fixedWindowM25: number,
  baseline: ConiferBaseline = loadConiferBaseline(),
): void {
  requireFiniteTri(fixedWindowM25, `[密度谱系] ${member} 固定窗 M25 冠带绿`);
  const [lo, hi] = baseline.densitySpectrum.fixedWindowHistorical.band;
  must(
    fixedWindowM25 >= lo && fixedWindowM25 <= hi,
    `[密度谱系] ${member} 固定窗 M25 冠带绿 ${fixedWindowM25}% 超族谱系带 [${lo}, ${hi}]（固定窗对体量敏感为口径特性：小树稀释 ~10pt+ / 大树反向偏高——带外值按体量归因记档或走树冠投影带口径，非密度缺陷判定）`,
  );
}

// ═══════════════════════════════════════════════════════════════════
// ＋ canopy 代理恒值（期望值来源：canopyProxy.members.<id> + budgetRow.canopy）
// ═══════════════════════════════════════════════════════════════════

/** canopy proxy 断言：≤ 预算行 canopy 上限（硬红线）；基线成员另对账 canopyProxy.members 恒值记档 */
export function assertCanopyProxyAgainstBaseline(
  member: string,
  totalTriangles: number,
  baseline: ConiferBaseline = loadConiferBaseline(),
): void {
  requireFiniteTri(totalTriangles, `[canopy] ${member} proxy 总面`);
  must(totalTriangles <= baseline.budgetRow.canopy.max, `[canopy] ${member} proxy 总面 ${totalTriangles} 超预算行 canopy ≤ ${baseline.budgetRow.canopy.max}（lod-spec §5.2 硬红线）`);
  if (isKnownMember(member, baseline)) {
    must(totalTriangles === baseline.canopyProxy.members[member], `[canopy] ${member} proxy 总面 ${totalTriangles} ≠ 基线恒值记档 ${baseline.canopyProxy.members[member]}（同一 BroadleafCanopyProxy 通道恒值——Baseline↔代码对账失配）`);
  }
}
