/**
 * tests/runtime/procedural/tree/coniferFamily.mutation.test.ts —— 族级 Harness
 * 判别力锁（T031 Step 3 强度判据：mutation 四类必红）。四类框架 = 主代理裁定
 * （可具体化、不可缺类）：
 * ① 数值带变异——注入超预算带 tri / 越界密度值 / 超带卡尺度 → 断言函数必红；
 * ② 恒等性破坏——rng 消费或皮面数跨槽/跨档不恒等的假账目 → 必红；
 * ③ 帧域规则违背——不从 1.0 起连续分域的假帧域表（含雪松例外误扩展）→ 必红；
 * ④ 结构缺失/schema 破坏——成员缺档位、缺字段、期望数据（基线）损坏 → 必红。
 *
 * 方法（沿 Step 2 测试 conifer-baseline.test.mjs 防假绿先例）：每类**绿对照先行**
 * （基线派生正确数据全过——证明红在注入点而非恒红），注入数据全部从工程基线
 * 派生（零硬编码数值——变异量 = 基线值 ± 派生偏移）；断言「harness 判别力存在」
 * （红 = 期望 throw），不是断言假数据通过。
 * 边界：纯断言面测试（零几何构建、零 mock）——几何面真实消费在 coniferFamily.test.ts。
 */
import { describe, expect, it } from 'vitest';
import {
  assertCanopyProxyAgainstBaseline,
  assertCardScaleBandAgainstBaseline,
  assertDensitySpectrumAgainstBaseline,
  assertPresetsAgainstBaseline,
  assertRngLedgerAgainstBaseline,
  assertTriBandsAgainstBaseline,
  assertUvFrameDomainsAgainstBaseline,
  loadConiferBaseline,
  validateConiferBaselineSchema,
} from '../../../support/procedural-tree/coniferFamilyHarness';
import type { ConiferBaseline, ConiferTriBySlot } from '../../../support/procedural-tree/coniferFamilyHarness';

const baseline = loadConiferBaseline();

/** 正确 tri 数据构造器：基线 slot-0 记档 × 8 槽（预算行内、成员带内、对账一致） */
function slotRowsFromBaseline(member: string, mutate?: (rows: ConiferTriBySlot[]) => void): ConiferTriBySlot[] {
  const slot0 = baseline.triBands[member].slot0;
  const rows: ConiferTriBySlot[] = Array.from({ length: 8 }, () => ({ high: slot0.high, mid: slot0.mid, low: slot0.low }));
  mutate?.(rows);
  return rows;
}

/** 新成员 id（非基线成员——轻轨消费路径探针；断言走家族公共面） */
const NEW_MEMBER = 'kaizuka-probe';

describe('① 数值带变异（超预算带 tri / 越界密度 / 超带卡尺度 / 恒值漂移）', () => {
  it('绿对照：4 成员基线派生 tri/meta 数据全过（防恒红——判别力在注入点）', () => {
    for (const id of baseline.members) {
      assertTriBandsAgainstBaseline(id, slotRowsFromBaseline(id), baseline.triBands[id].meta);
      assertDensitySpectrumAgainstBaseline(id, baseline.densitySpectrum.fixedWindowHistorical.members[id]);
    }
  });

  it('绿对照：新成员消费路径——预算行内合法数据全过（tri/meta=High 自洽 + 带内密度/卡尺度）', () => {
    const rows = Array.from({ length: 8 }, () => ({
      high: baseline.budgetRow.high.max - 1,
      mid: baseline.budgetRow.mid.min,
      low: baseline.budgetRow.low.min,
    }));
    assertTriBandsAgainstBaseline(NEW_MEMBER, rows, rows[0].high);
    assertDensitySpectrumAgainstBaseline(NEW_MEMBER, baseline.densitySpectrum.fixedWindowHistorical.band[0]);
    assertCardScaleBandAgainstBaseline(NEW_MEMBER, [...baseline.cardScale.familyBand]);
  });

  it('High 超家族预算行 → 红（juniperus 注入 budgetRow.high.max + 5000）', () => {
    expect(() =>
      assertTriBandsAgainstBaseline(
        'juniperus',
        slotRowsFromBaseline('juniperus', (rows) => {
          rows[0].high = baseline.budgetRow.high.max + 5000;
        }),
      ),
    ).toThrow(/slot-0 High 实测 .* 超家族预算行/);
  });

  it('Mid 低于预算行下沿（省面塌方向）→ 红（cedrus 注入 budgetRow.mid.min − 500）', () => {
    expect(() =>
      assertTriBandsAgainstBaseline(
        'cedrus',
        slotRowsFromBaseline('cedrus', (rows) => {
          rows[3].mid = baseline.budgetRow.mid.min - 500;
        }),
      ),
    ).toThrow(/slot-3 Mid 实测 .* 超家族预算行/);
  });

  it('Low 超预算行上沿 → 红（bungeana 注入 budgetRow.low.max + 500）', () => {
    expect(() =>
      assertTriBandsAgainstBaseline(
        'bungeana',
        slotRowsFromBaseline('bungeana', (rows) => {
          rows[2].low = baseline.budgetRow.low.max + 500;
        }),
      ),
    ).toThrow(/slot-2 Low 实测 .* 超家族预算行/);
  });

  it('超成员实测带（预算行内）→ 红（cedrus slot-4 High 注入 band 上沿 + 预算余量内——带硬门独立于预算行存在；juniperus band 已实测重锁后同构）', () => {
    const band = baseline.triBands.cedrus.band.high;
    const overBand = Math.min(band[1] + 500, baseline.budgetRow.high.max - 1); // 预算行内、成员带外
    expect(overBand, '本用例前提：cedrus band 上沿与预算行上限间存在余量').toBeGreaterThan(band[1]);
    expect(() =>
      assertTriBandsAgainstBaseline(
        'cedrus',
        slotRowsFromBaseline('cedrus', (rows) => {
          rows[4].high = overBand;
        }),
      ),
    ).toThrow(/slot-4 High 实测 .* 超成员实测带/);
    const jBand = baseline.triBands.juniperus.band.high;
    const jOver = Math.min(jBand[1] + 500, baseline.budgetRow.high.max - 1);
    expect(() =>
      assertTriBandsAgainstBaseline(
        'juniperus',
        slotRowsFromBaseline('juniperus', (rows) => {
          rows[4].high = jOver;
        }),
      ),
    ).toThrow(/slot-4 High 实测 .* 超成员实测带/);
  });

  it('slot-0 对账漂移 → 红（cedrus slot-0 High +2——预算内/带内但 Baseline↔代码对账失配）', () => {
    expect(() =>
      assertTriBandsAgainstBaseline(
        'cedrus',
        slotRowsFromBaseline('cedrus', (rows) => {
          rows[0].high += 2;
        }),
      ),
    ).toThrow(/slot-0 实测 .* 与基线 slot0 .* 不逐位一致/);
  });

  it('meta ≠ slot-0 High → 红（meta = High 档实数契约）', () => {
    expect(() => assertTriBandsAgainstBaseline('cedrus', slotRowsFromBaseline('cedrus'), baseline.triBands.cedrus.meta + 1)).toThrow(
      /meta\.triangleCount .* 应 = slot-0 High/,
    );
  });

  it('密度越界 → 红（juniperus 注入族谱系带下沿 − 5pp）', () => {
    const [lo] = baseline.densitySpectrum.fixedWindowHistorical.band;
    expect(() => assertDensitySpectrumAgainstBaseline('juniperus', lo - 5)).toThrow(/超族谱系带/);
  });

  it('卡尺度：基线成员记档终态漂移 → 红（juniperus 注入与记档不同的带内带）', () => {
    const [lo, hi] = baseline.cardScale.familyBand;
    expect(() => assertCardScaleBandAgainstBaseline('juniperus', [lo + 0.01, hi])).toThrow(/与基线记档终态 .* 不一致/);
  });

  it('卡尺度：新成员超族终值带 → 红（无例外记档——族带起步硬门）', () => {
    const [lo] = baseline.cardScale.familyBand;
    expect(() => assertCardScaleBandAgainstBaseline(NEW_MEMBER, [lo - 0.05, lo - 0.01])).toThrow(/超族终值带/);
  });

  it('canopy 恒值漂移 → 红（cedrus 恒值 +1）；新成员超预算红线 → 红', () => {
    expect(() => assertCanopyProxyAgainstBaseline('cedrus', baseline.canopyProxy.members.cedrus + 1)).toThrow(/≠ 基线恒值记档/);
    expect(() => assertCanopyProxyAgainstBaseline(NEW_MEMBER, baseline.budgetRow.canopy.max + 1)).toThrow(/超预算行 canopy/);
  });
});

describe('② 恒等性破坏（rng 消费跨档不恒等 / 皮面跨槽不恒等 / 数值锁漂移的假账目）', () => {
  it('绿对照：4 成员基线派生账目全过（水杉 null → 任一恒等值即可——恒等语义面）', () => {
    for (const id of baseline.members) {
      const rng = baseline.rngLedger.members[id].rngConstantAcrossLods ?? 1234;
      const bark = baseline.rngLedger.members[id].barkFaceConstant ?? 4321;
      assertRngLedgerAgainstBaseline(id, {
        rngCallsByLevel: { high: rng, mid: rng, low: rng },
        barkHighBySlot: Array.from({ length: 8 }, () => bark),
      });
    }
  });

  it('rng 三档不恒等 → 红（cedrus low 档 +1——发射省略不省略消费纪律）', () => {
    const rng = baseline.rngLedger.members.cedrus.rngConstantAcrossLods!;
    const bark = baseline.rngLedger.members.cedrus.barkFaceConstant!;
    expect(() =>
      assertRngLedgerAgainstBaseline('cedrus', {
        rngCallsByLevel: { high: rng, mid: rng, low: rng + 1 },
        barkHighBySlot: Array.from({ length: 8 }, () => bark),
      }),
    ).toThrow(/rng 消费三档应恒等/);
  });

  it('水杉数值 null 不豁免恒等语义 → 红（metasequoia 高/低档不等的假账目）', () => {
    const bark = baseline.rngLedger.members.metasequoia.barkFaceConstant ?? 4321;
    expect(() =>
      assertRngLedgerAgainstBaseline('metasequoia', {
        rngCallsByLevel: { high: 1234, mid: 1234, low: 1235 },
        barkHighBySlot: Array.from({ length: 8 }, () => bark),
      }),
    ).toThrow(/rng 消费三档应恒等/);
  });

  it('rng 恒等数值漂移 → 红（bungeana 三档同值但 ≠ 记档 51863 系数值——Baseline↔代码对账）', () => {
    const wrong = (baseline.rngLedger.members.bungeana.rngConstantAcrossLods ?? 0) + 7;
    const bark = baseline.rngLedger.members.bungeana.barkFaceConstant!;
    expect(() =>
      assertRngLedgerAgainstBaseline('bungeana', {
        rngCallsByLevel: { high: wrong, mid: wrong, low: wrong },
        barkHighBySlot: Array.from({ length: 8 }, () => bark),
      }),
    ).toThrow(/rng 恒等数值 .* ≠ 基线记档/);
  });

  it('皮面跨槽不恒等 → 红（juniperus slot-3 注入 +1——皮拓扑槽间恒等约束）', () => {
    const rng = baseline.rngLedger.members.juniperus.rngConstantAcrossLods!;
    const bark = baseline.rngLedger.members.juniperus.barkFaceConstant!;
    const barkBySlot = Array.from({ length: 8 }, () => bark);
    barkBySlot[3] = bark + 1;
    expect(() =>
      assertRngLedgerAgainstBaseline('juniperus', {
        rngCallsByLevel: { high: rng, mid: rng, low: rng },
        barkHighBySlot: barkBySlot,
      }),
    ).toThrow(/皮面应跨槽恒等/);
  });

  it('皮面恒等数值漂移 → 红（cedrus 跨槽同值但 ≠ 记档——皮面恒等数值锁）', () => {
    const rng = baseline.rngLedger.members.cedrus.rngConstantAcrossLods!;
    const wrong = (baseline.rngLedger.members.cedrus.barkFaceConstant ?? 0) + 3;
    expect(() =>
      assertRngLedgerAgainstBaseline('cedrus', {
        rngCallsByLevel: { high: rng, mid: rng, low: rng },
        barkHighBySlot: Array.from({ length: 8 }, () => wrong),
      }),
    ).toThrow(/皮面恒等数值 .* ≠ 基线记档/);
  });
});

describe('③ 帧域规则违背（不从 1.0 起 / 非连续步进 / 雪松例外误扩展）', () => {
  it('绿对照：4 成员基线记档阈值全过（cedrus 1.5 走历史例外豁免通道）', () => {
    for (const id of baseline.members) {
      assertUvFrameDomainsAgainstBaseline(id, [...baseline.uvFrameDomains.members[id].thresholds]);
    }
  });

  it('绿对照：新成员按族规范起步（[1] / [1, 2]）全过', () => {
    assertUvFrameDomainsAgainstBaseline(NEW_MEMBER, [1]);
    assertUvFrameDomainsAgainstBaseline(NEW_MEMBER, [1, 2]);
  });

  it('雪松 1.5 例外误扩展 → 红（juniperus 注入 [1.5]——例外仅限 historicalException 本员）', () => {
    expect(() => assertUvFrameDomainsAgainstBaseline('juniperus', [1.5])).toThrow(/首阈值 1\.5 应从 1\.0 起连续分域/);
  });

  it('不从 1.0 起 → 红（新成员注入 [2, 3]）', () => {
    expect(() => assertUvFrameDomainsAgainstBaseline(NEW_MEMBER, [2, 3])).toThrow(/首阈值 2 应从 1\.0 起连续分域/);
  });

  it('非连续步进 → 红（metasequoia 注入 [1, 3]——跳档分域）', () => {
    expect(() => assertUvFrameDomainsAgainstBaseline('metasequoia', [1, 3])).toThrow(/逐项 \+1 连续分域/);
  });

  it('历史例外成员阈值漂移 → 红（cedrus 注入 [1]——族规范形态但 ≠ 记档 1.5，例外不得改写）', () => {
    expect(() => assertUvFrameDomainsAgainstBaseline('cedrus', [1])).toThrow(/历史例外成员.*逐位一致/);
  });

  it('例外成员阈值表扩展 → 红（cedrus 注入 [1.5, 2.5]——例外不得向新帧域扩展）', () => {
    expect(() => assertUvFrameDomainsAgainstBaseline('cedrus', [1.5, 2.5])).toThrow(/历史例外成员.*逐位一致/);
  });

  it('族规范成员记档漂移 → 红（bungeana 注入 [1, 2]——规范合法但 ≠ 记档 [1]，对账锁）', () => {
    expect(() => assertUvFrameDomainsAgainstBaseline('bungeana', [1, 2])).toThrow(/与基线记档 .* 不一致/);
  });
});

describe('④ 结构缺失 / schema 破坏（缺档位 / 缺字段 / 期望数据损坏）', () => {
  it('绿对照：在盘基线 schema 校验通过 + 新成员全断言面合法数据过', () => {
    expect(() => validateConiferBaselineSchema(loadConiferBaseline())).not.toThrow();
    assertPresetsAgainstBaseline(NEW_MEMBER, ['default']);
    assertUvFrameDomainsAgainstBaseline(NEW_MEMBER, [1, 2]);
    assertRngLedgerAgainstBaseline(NEW_MEMBER, {
      rngCallsByLevel: { high: 99, mid: 99, low: 99 },
      barkHighBySlot: Array.from({ length: 8 }, () => 7),
    });
  });

  it('缺档位（8 槽缺一）→ 红', () => {
    const rows = slotRowsFromBaseline('cedrus');
    rows.pop();
    expect(() => assertTriBandsAgainstBaseline('cedrus', rows)).toThrow(/需 8 槽实测/);
  });

  it('缺字段（slot-5 low 缺失）→ 红', () => {
    expect(() =>
      assertTriBandsAgainstBaseline(
        'cedrus',
        slotRowsFromBaseline('cedrus', (rows) => {
          rows[5].low = undefined as unknown as number;
        }),
      ),
    ).toThrow(/slot-5 low 应为有限数值/);
  });

  it('presets 空 → 红（D44 非空门）；阈值表空 → 红', () => {
    expect(() => assertPresetsAgainstBaseline('cedrus', [])).toThrow(/presets 声明应非空/);
    expect(() => assertUvFrameDomainsAgainstBaseline('cedrus', [])).toThrow(/阈值表应非空/);
  });

  it('期望数据损坏：基线 schema 变异逐项必红（triBands 缺成员 / budgetRow 缺下限 / 帧域阈值缺 / lowShell·presets 缺 / members 非字符串）', () => {
    const corrupt = (mutate: (b: ConiferBaseline) => void): ConiferBaseline => {
      const clone = structuredClone(baseline) as ConiferBaseline;
      mutate(clone);
      return clone;
    };
    /** schema 破坏注入：属性删除（delete 经 Record 视图——绕开必选属性类型面） */
    const del = (obj: object, key: string): void => {
      delete (obj as Record<string, unknown>)[key];
    };
    expect(() => validateConiferBaselineSchema(corrupt((b) => del(b.triBands, 'cedrus')))).toThrow(/triBands\.cedrus/);
    expect(() => validateConiferBaselineSchema(corrupt((b) => del(b.budgetRow.low, 'min')))).toThrow(/budgetRow\.low\.min/);
    expect(() => validateConiferBaselineSchema(corrupt((b) => del(b.uvFrameDomains.members.cedrus, 'thresholds')))).toThrow(
      /uvFrameDomains\.members\.cedrus\.thresholds/,
    );
    expect(() => validateConiferBaselineSchema(corrupt((b) => del(b.lowShellBand.members, 'cedrus')))).toThrow(/lowShellBand\.members\.cedrus/);
    expect(() => validateConiferBaselineSchema(corrupt((b) => del(b.presets, 'cedrus')))).toThrow(/presets\.cedrus/);
    expect(() => validateConiferBaselineSchema(corrupt((b) => ((b.members = [1, 2, 3] as unknown as string[]), b)))).toThrow(/members 应为非空字符串数组/);
  });

  it('期望数据损坏注入断言 → 红（基线 triBands.meta 篡改后与正确代码实测对账必红）', () => {
    const corrupted = structuredClone(baseline) as ConiferBaseline;
    corrupted.triBands.cedrus.meta += 1;
    expect(() =>
      assertTriBandsAgainstBaseline('cedrus', slotRowsFromBaseline('cedrus'), baseline.triBands.cedrus.meta, corrupted),
    ).toThrow(/meta\.triangleCount .* 与基线 triBands\.meta .* 不一致/);
  });
});
