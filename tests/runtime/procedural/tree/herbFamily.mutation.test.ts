/**
 * tests/runtime/procedural/tree/herbFamily.mutation.test.ts —— herb 族级
 * Harness 判别力锁（T015.1h：mutation 四类必红，沿 shrubFamily.mutation /
 * coniferFamily.mutation 先例）。四类框架 = 主代理裁定（可具体化、不可缺类）：
 * ① 数值带变异——注入超预算带总面 / 越族带 w/h / 越比率带档间比 / 全表锁漂移 → 必红；
 * ② 恒等性破坏——rng 全组合不恒等 / 管面跨槽不恒等 / 管面 per-preset 数值漂移 /
 *    伪分源 / parity 反向 / scapeClosesAtAlt 违背（foliage 管面或花卡非 0）/
 *    结构均匀性破坏的假账目 → 必红；
 * ③ 规则违背——presets 空 / default 不居首 / 新成员越族带 / 新成员越包络比率带 → 必红；
 * ④ 结构缺失/schema 破坏——totals 缺键 / 缺档位 / 期望数据（基线）损坏 → 必红。
 *
 * 方法（沿 shrub/conifer 判别力锁先例）：每类**绿对照先行**（基线派生正确数据全过
 * ——证明红在注入点而非恒红），注入数据全部从工程基线派生（零硬编码数值——变异量
 * = 基线值 ± 派生偏移）；断言「harness 判别力存在」（红 = 期望 throw），不是断言
 * 假数据通过。边界：纯断言面测试（零几何构建、零 mock）——几何面真实消费在 iris
 * Structure/Lod/ShapeSlots/assets 四分件（T015.1h 迁移收口 = 双法对账）。
 */
import { describe, expect, it } from 'vitest';
import {
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertPresetsAgainstBaseline,
  assertRngLedgerAgainstBaseline,
  assertSpanRatioBandAgainstBaseline,
  assertStructuralUniformityAgainstBaseline,
  assertSweepComboHealth,
  assertTriSweepAgainstBaseline,
  assertTubeTopologyAgainstBaseline,
  assertWhBandAgainstBaseline,
  loadHerbBaseline,
  validateHerbBaselineSchema,
} from '../../../support/procedural-tree/herbFamilyHarness';
import type { HerbBaseline, HerbTotalsMap } from '../../../support/procedural-tree/herbFamilyHarness';

const baseline = loadHerbBaseline();

/** 正确 totals 构造器：基线成员全表 × 16 键复制（mutate 注入变异） */
function totalsFromBaseline(member: string, mutate?: (t: HerbTotalsMap) => void): HerbTotalsMap {
  const src = baseline.triSweep.members[member]!.totals;
  const copy: HerbTotalsMap = {};
  for (const key of Object.keys(src)) copy[key] = [...src[key]!] as [number, number, number];
  mutate?.(copy);
  return copy;
}

/** 新成员 id（非基线成员——015.2 萱草轻轨消费路径探针；断言走家族公共面） */
const NEW_MEMBER = 'daylily-probe';

describe('① 数值带变异（超预算带总面 / 越族带 w/h / 越比率带档间比 / 全表锁漂移）', () => {
  it('绿对照：iris 基线派生 totals/meta 全过（防恒红——判别力在注入点）', () => {
    assertTriSweepAgainstBaseline('iris', totalsFromBaseline('iris'), baseline.triSweep.members.iris!.metaTriangleCount ?? undefined);
  });

  it('绿对照：新成员消费路径——双卡预算行内合法数据全过（High 上限内 + Mid/Low 全带〔bandPolicy 按卡分对新成员全走 band 默认〕+ meta=slot-0 High 自洽）', () => {
    const totals: HerbTotalsMap = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage']) {
        totals[`${slot}/${preset}`] = [baseline.budgetRow.high.max - 1, baseline.budgetRow.mid.min, baseline.budgetRow.low.min];
      }
    }
    assertTriSweepAgainstBaseline(NEW_MEMBER, totals, totals['0/default']![0]);
  });

  it('High 超家族预算行 → 红（iris 0/default 注入 budgetRow.high.max + 100——bandPolicy 按卡分不豁免 High 单上限）', () => {
    expect(() =>
      assertTriSweepAgainstBaseline(
        'iris',
        totalsFromBaseline('iris', (t) => {
          t['0/default']![0] = baseline.budgetRow.high.max + 100;
        }),
      ),
    ).toThrow(/High 总面 .* 超家族预算行/);
  });

  it('default Mid 低于预算行下沿（省面塌方向）→ 红（iris 3/default 注入 budgetRow.mid.min − 50）', () => {
    expect(() =>
      assertTriSweepAgainstBaseline(
        'iris',
        totalsFromBaseline('iris', (t) => {
          t['3/default']![1] = baseline.budgetRow.mid.min - 50;
        }),
      ),
    ).toThrow(/Mid 总面 .* 超家族预算行/);
  });

  it('default Mid 超上限 / Low 超上沿 → 红（iris 2/default 注入 mid.max + 50 ∥ low.max + 50）', () => {
    expect(() =>
      assertTriSweepAgainstBaseline(
        'iris',
        totalsFromBaseline('iris', (t) => {
          t['2/default']![1] = baseline.budgetRow.mid.max + 50;
        }),
      ),
    ).toThrow(/Mid 总面 .* 超家族预算行/);
    expect(() =>
      assertTriSweepAgainstBaseline(
        'iris',
        totalsFromBaseline('iris', (t) => {
          t['2/default']![2] = baseline.budgetRow.low.max + 50;
        }),
      ),
    ).toThrow(/Low 总面 .* 超家族预算行/);
  });

  it('bandPolicy=measured-only（iris foliage）Mid 越下限不触发族带断言（越带记档通道）——但变异值仍被全表锁面捕获（两断言面正交的判别力证明）', () => {
    expect(() =>
      assertTriSweepAgainstBaseline(
        'iris',
        totalsFromBaseline('iris', (t) => {
          t['0/foliage']![1] = baseline.budgetRow.mid.min - 100;
        }),
      ),
    ).toThrow(/与基线全表锁/);
  });

  it('全表锁漂移 → 红（iris 5/foliage low +2——预算带内但 Baseline↔代码对账失配）', () => {
    expect(() =>
      assertTriSweepAgainstBaseline(
        'iris',
        totalsFromBaseline('iris', (t) => {
          t['5/foliage']![2] += 2;
        }),
      ),
    ).toThrow(/与基线全表锁 .* 不逐位一致/);
  });

  it('meta ≠ slot-0 High default → 红（声明面 = 实测契约）；基线 meta 记档漂移 → 红（对账面）', () => {
    const totals = totalsFromBaseline('iris');
    expect(() => assertTriSweepAgainstBaseline('iris', totals, (totals['0/default']![0] ?? 0) + 1)).toThrow(
      /meta\.triangleCount .* 应 = slot-0 High default/,
    );
    const corrupted = structuredClone(baseline) as HerbBaseline;
    corrupted.triSweep.members.iris!.metaTriangleCount = (corrupted.triSweep.members.iris!.metaTriangleCount ?? 0) + 1;
    expect(() => assertTriSweepAgainstBaseline('iris', totals, totals['0/default']![0], corrupted)).toThrow(
      /meta\.triangleCount .* 与基线记档 .* 不一致/,
    );
  });

  it('w/h 越族带 → 红（iris 注入族带下沿 − 0.05 / 上沿 + 0.03——herb 族带首定义带）', () => {
    const wh: Record<string, number> = Object.fromEntries(
      Object.keys(baseline.triSweep.members.iris!.totals).map((k) => [k, (baseline.whBand.familyBand[0] + baseline.whBand.familyBand[1]) / 2]),
    );
    wh['2/foliage'] = baseline.whBand.familyBand[0] - 0.05;
    expect(() => assertWhBandAgainstBaseline('iris', wh)).toThrow(/High w\/h .* 超带/);
    const whHi = { ...wh, '2/foliage': baseline.whBand.familyBand[1] + 0.03 };
    expect(() => assertWhBandAgainstBaseline('iris', whHi)).toThrow(/High w\/h .* 超带/);
  });

  it('档间比率越带 → 红（iris mid/high XZ 比注入成员带下沿 − 0.01 / low/high 宽比注入上沿 + 0.01）；新成员越包络 → 红', () => {
    const band = baseline.spanRatio.members.iris!;
    const midOf = (pair: readonly [number, number]): number => (pair[0] + pair[1]) / 2;
    const ok = {
      high: { xz: 1, y: 1 },
      mid: { xz: midOf(band.mid), y: midOf(band.mid) },
      low: { xz: midOf(band.lowW), y: midOf(band.lowH) },
    };
    expect(() => assertSpanRatioBandAgainstBaseline('iris', ok, 'slot-0 default')).not.toThrow();
    expect(() =>
      assertSpanRatioBandAgainstBaseline('iris', { ...ok, mid: { xz: band.mid[0] - 0.01, y: midOf(band.mid) } }, 'slot-0 default'),
    ).toThrow(/mid\/high XZ span 比 .* 超带/);
    expect(() =>
      assertSpanRatioBandAgainstBaseline('iris', { ...ok, low: { xz: band.lowW[1] + 0.01, y: midOf(band.lowH) } }, 'slot-0 default'),
    ).toThrow(/low\/high 宽 span 比 .* 超带/);
    const env = baseline.spanRatio.familyEnvelope;
    const spansNew = { high: { xz: 1, y: 1 }, mid: { xz: midOf(env.mid), y: midOf(env.mid) }, low: { xz: env.lowW[1] + 0.01, y: midOf(env.lowH) } };
    expect(() => assertSpanRatioBandAgainstBaseline(NEW_MEMBER, spansNew)).toThrow(/low\/high 宽 span 比 .* 超带/);
  });
});

describe('② 恒等性破坏（rng 全组合不恒等 / 管面跨槽不恒等 / 管面 per-preset 漂移 / 伪分源 / parity 反向 / scapeClosesAtAlt 违背 / 结构均匀性破坏）', () => {
  it('绿对照：iris 基线派生账目全过（rng 48 组合同值 = 基线记档 + 管面双卡三档对账 + 跨槽恒等 + 双卡 parity + 结构均匀性）', () => {
    const rng = baseline.rngLedger.members.iris!.rngConstantAcrossCombos;
    const rngCalls: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const level of ['high', 'mid', 'low']) {
        for (const preset of ['default', 'foliage']) {
          rngCalls[`${slot}/${level}/${preset}`] = rng;
        }
      }
    }
    assertRngLedgerAgainstBaseline('iris', rngCalls);
    const tube = baseline.tubeTopology.members.iris!;
    assertTubeTopologyAgainstBaseline('iris', structuredClone(tube), Array.from({ length: 8 }, () => tube.default.high));
    const slot0 = baseline.triSweep.members.iris!.totals['0/default']![0]!;
    const slot0Alt = baseline.triSweep.members.iris!.totals['0/foliage']![0]!;
    assertDualCardAgainstBaseline('iris', {
      totalDefault: slot0,
      totalAlt: slot0Alt,
      positionsDiffer: true,
      tubeAlt: tube.foliage.high,
      flowerCardsAlt: 0,
    });
    assertStructuralUniformityAgainstBaseline('iris', totalsFromBaseline('iris'));
  });

  it('rng 全组合不恒等 → 红（iris 3/mid/foliage +1——发射省略不省略消费纪律）', () => {
    const rng = baseline.rngLedger.members.iris!.rngConstantAcrossCombos;
    const calls: Record<string, number> = {
      '0/high/default': rng,
      '0/high/foliage': rng,
      '0/mid/default': rng,
      '0/mid/foliage': rng,
      '0/low/default': rng,
      '0/low/foliage': rng,
      '3/mid/foliage': rng + 1,
    };
    expect(() => assertRngLedgerAgainstBaseline('iris', calls)).toThrow(/rng 消费全组合应恒等/);
  });

  it('rng 恒等数值漂移 → 红（iris 全组合同值但 ≠ 记档 393——Baseline↔代码对账）', () => {
    const wrong = baseline.rngLedger.members.iris!.rngConstantAcrossCombos + 7;
    expect(() => assertRngLedgerAgainstBaseline('iris', { 'high/default': wrong, 'mid/foliage': wrong })).toThrow(
      /rng 恒等数值 .* ≠ 基线记档/,
    );
  });

  it('管面跨槽不恒等 → 红（iris slot-3 注入 +1——radial/segs 结构计数类跨槽恒等约束）', () => {
    const tube = baseline.tubeTopology.members.iris!;
    const bySlot = Array.from({ length: 8 }, () => tube.default.high);
    bySlot[3] = tube.default.high + 1;
    expect(() => assertTubeTopologyAgainstBaseline('iris', structuredClone(tube), bySlot)).toThrow(/default High 管面应跨槽恒等/);
  });

  it('管面 per-preset 数值漂移 → 红（iris default mid +2）；foliage 恒 0 违背 → 红（葶系统全链路由关闭的数值锁）', () => {
    const tube = structuredClone(baseline.tubeTopology.members.iris!);
    tube.default.mid += 2;
    expect(() => assertTubeTopologyAgainstBaseline('iris', tube)).toThrow(/三档管面 .* 与基线记档 .* 不一致/);
    const scapeOpen = structuredClone(baseline.tubeTopology.members.iris!);
    scapeOpen.foliage.high = tube.default.high;
    expect(() => assertTubeTopologyAgainstBaseline('iris', scapeOpen)).toThrow(/foliage 三档管面 .* 与基线记档/);
  });

  it('伪分源 → 红（双卡 position 相同——D19.2 presetSplitsGeometry 违背）', () => {
    const d = baseline.triSweep.members.iris!.totals['0/default']![0]!;
    const f = baseline.triSweep.members.iris!.totals['0/foliage']![0]!;
    expect(() =>
      assertDualCardAgainstBaseline('iris', { totalDefault: d, totalAlt: f, positionsDiffer: false, tubeAlt: 0, flowerCardsAlt: 0 }),
    ).toThrow(/双卡 position 数组应互异/);
  });

  it('parity 反向 → 红（iris totalEqualAtSlot0High=false 应互异而注入相等——总面互异型分源失效疑点）', () => {
    const d = baseline.triSweep.members.iris!.totals['0/default']![0]!;
    expect(() =>
      assertDualCardAgainstBaseline('iris', { totalDefault: d, totalAlt: d, positionsDiffer: true, tubeAlt: 0, flowerCardsAlt: 0 }),
    ).toThrow(/双卡总面应互异/);
  });

  it('scapeClosesAtAlt 违背 → 红（foliage 管面非 0 ∥ 花卡非 0——葶系统全链路由关闭的结构性声明）', () => {
    const d = baseline.triSweep.members.iris!.totals['0/default']![0]!;
    const f = baseline.triSweep.members.iris!.totals['0/foliage']![0]!;
    expect(() =>
      assertDualCardAgainstBaseline('iris', { totalDefault: d, totalAlt: f, positionsDiffer: true, tubeAlt: 12, flowerCardsAlt: 0 }),
    ).toThrow(/alt 卡管面应恒 0/);
    expect(() =>
      assertDualCardAgainstBaseline('iris', { totalDefault: d, totalAlt: f, positionsDiffer: true, tubeAlt: 0, flowerCardsAlt: 3 }),
    ).toThrow(/alt 卡花卡应恒 0/);
  });

  it('结构均匀性破坏 → 红（iris 单槽 default mid 漂移 +2——HerbShapeProfile 槽间恒等纪律破坏；半表（default 8 键 / foliage 4 键）→ 红）', () => {
    expect(() =>
      assertStructuralUniformityAgainstBaseline(
        'iris',
        totalsFromBaseline('iris', (t) => {
          t['3/default']![1] += 2;
        }),
      ),
    ).toThrow(/应跨槽同值/);
    const half = totalsFromBaseline('iris');
    for (let slot = 4; slot < 8; slot++) delete half[`${slot}/foliage`];
    expect(() => assertStructuralUniformityAgainstBaseline('iris', half)).toThrow(/各卡种键数应一致/);
  });

  it('确定性破坏 → 红（属性逐位不等 / stats 不全等）', () => {
    const attrs = { position: [1, 2, 3], uv: [0, 0.5, 1] };
    expect(() =>
      assertBuildDeterminism('daylily-probe', { attrArrays: attrs, stats: { a: 1 } }, { attrArrays: { position: [1, 2, 4], uv: [0, 0.5, 1] }, stats: { a: 1 } }),
    ).toThrow(/属性 position\[2\] 两次构建不逐位相等/);
    expect(() =>
      assertBuildDeterminism('daylily-probe', { attrArrays: attrs, stats: { a: 1 } }, { attrArrays: attrs, stats: { a: 2 } }),
    ).toThrow(/stats 账目两次构建应全等/);
  });
});

describe('③ 规则违背（presets 空 / default 不居首 / 组合结构破坏 / 新成员越族带与包络起步门）', () => {
  it('绿对照：iris 基线记档 presets 全过（非空 + default 居首 + 声明对账）+ 组合健康合法数据过（管组空 count 0 型 foliage 全过）', () => {
    assertPresetsAgainstBaseline('iris', [...baseline.presets.members.iris!]);
    const ok = { tag: 'slot-0 high/default', groupCount: 2, group0MaterialIndex: 0, group1MaterialIndex: 1, group0Tris: 40, tubeTris: 40, group1Tris: 20, cardCount: 10, minY: 0, nonFiniteNormals: 0 };
    expect(() => assertSweepComboHealth(ok)).not.toThrow();
    // herb 差异：管组可空（foliage——count 0 组仍在 D15）
    const emptyTube = { ...ok, tag: 'slot-0 high/foliage', group0Tris: 0, tubeTris: 0 };
    expect(() => assertSweepComboHealth(emptyTube)).not.toThrow();
  });

  it('presets 空 → 红（D44 非空门）；default 不居首 → 红（单一真相源语义位）；与基线声明不一致 → 红', () => {
    expect(() => assertPresetsAgainstBaseline('iris', [])).toThrow(/presets 声明应非空/);
    expect(() => assertPresetsAgainstBaseline('iris', ['foliage', 'default'])).toThrow(/default 卡应居首/);
    expect(() => assertPresetsAgainstBaseline('iris', ['default', 'foliage', 'alba'])).toThrow(/与基线声明 .* 不一致/);
  });

  it('组合结构破坏 → 红（组数 3 / materialIndex 反序 / 组账失配〔管组 ∥ 卡组〕/ minY 悬空 / 法线 NaN）', () => {
    const ok = { tag: 'slot-0 high/default', groupCount: 2, group0MaterialIndex: 0, group1MaterialIndex: 1, group0Tris: 40, tubeTris: 40, group1Tris: 20, cardCount: 10, minY: 0, nonFiniteNormals: 0 };
    expect(() => assertSweepComboHealth({ ...ok, groupCount: 3 })).toThrow(/应恰 2 组/);
    expect(() => assertSweepComboHealth({ ...ok, group0MaterialIndex: 1 })).toThrow(/组 0 materialIndex 应 = 0/);
    expect(() => assertSweepComboHealth({ ...ok, group0Tris: 41 })).toThrow(/组 0 三角 .* 应 = 纯管拓扑/);
    expect(() => assertSweepComboHealth({ ...ok, group1Tris: 21 })).toThrow(/组 1 三角 .* 应 = 器官卡/);
    expect(() => assertSweepComboHealth({ ...ok, minY: 0.02 })).toThrow(/minY .* 应 ≈ 0/);
    expect(() => assertSweepComboHealth({ ...ok, nonFiniteNormals: 3 })).toThrow(/法线非有限分量 .* 应 = 0/);
  });

  it('新成员 w/h 越族带起步门 → 红（无例外记档——herb 族带首定义带起步硬门）', () => {
    const hi = baseline.whBand.familyBand[1];
    expect(() => assertWhBandAgainstBaseline(NEW_MEMBER, { '0/default': hi + 0.05 })).toThrow(/High w\/h .* 超带/);
  });
});

describe('④ 结构缺失 / schema 破坏（totals 缺键 / 缺档位 / 期望数据损坏）', () => {
  it('绿对照：在盘基线 schema 校验通过 + 新成员全断言面合法数据过（rng 恒等 / 管面 / 双卡 / presets / 比率包络 / 结构均匀性）', () => {
    expect(() => validateHerbBaselineSchema(loadHerbBaseline())).not.toThrow();
    const rng = baseline.rngLedger.members.iris!.rngConstantAcrossCombos;
    assertRngLedgerAgainstBaseline(NEW_MEMBER, { 'high/default': rng, 'low/foliage': rng });
    const tube = structuredClone(baseline.tubeTopology.members.iris!);
    assertTubeTopologyAgainstBaseline(NEW_MEMBER, tube, Array.from({ length: 8 }, () => tube.default.high));
    const d = baseline.triSweep.members.iris!.totals['0/default']![0]!;
    const f = baseline.triSweep.members.iris!.totals['0/foliage']![0]!;
    assertDualCardAgainstBaseline(NEW_MEMBER, { totalDefault: d, totalAlt: f, positionsDiffer: true, tubeAlt: tube.foliage.high, flowerCardsAlt: 0 });
    assertPresetsAgainstBaseline(NEW_MEMBER, ['default']);
    const env = baseline.spanRatio.familyEnvelope;
    const midOf = (pair: readonly [number, number]): number => (pair[0] + pair[1]) / 2;
    assertSpanRatioBandAgainstBaseline(NEW_MEMBER, { high: { xz: 1, y: 1 }, mid: { xz: midOf(env.mid), y: midOf(env.mid) }, low: { xz: midOf(env.lowW), y: midOf(env.lowH) } });
    const uniformTotals: HerbTotalsMap = {};
    for (let slot = 0; slot < 8; slot++) for (const preset of ['default', 'foliage']) uniformTotals[`${slot}/${preset}`] = [d, d, d];
    assertStructuralUniformityAgainstBaseline(NEW_MEMBER, uniformTotals);
  });

  it('totals 缺键（16 → 15）→ 红；缺档位（三元组缺一）→ 红', () => {
    const totals = totalsFromBaseline('iris');
    delete totals['7/foliage'];
    expect(() => assertTriSweepAgainstBaseline('iris', totals)).toThrow(/需 16 键实测/);
    const broken = totalsFromBaseline('iris');
    broken['5/default'] = [broken['5/default']![0], broken['5/default']![1], undefined as unknown as number];
    expect(() => assertTriSweepAgainstBaseline('iris', broken)).toThrow(/5\/default low 应为有限数值/);
  });

  it('期望数据损坏：基线 schema 变异逐项必红（triSweep 缺成员 / budgetRow 缺上限 / bandPolicy 缺行 / tube 缺 default 卡行 / tube 档位损坏 / wh 缺带 / spanRatio 缺带 / 结构均匀性缺行 / dualCard 缺字段 / presets 缺行 / rng 缺行 / totals 缺键 / members 非字符串 / familyEnvelope 口径漂移）', () => {
    const corrupt = (mutate: (b: HerbBaseline) => void): HerbBaseline => {
      const clone = structuredClone(baseline) as HerbBaseline;
      mutate(clone);
      return clone;
    };
    /** schema 破坏注入：属性删除（delete 经 Record 视图——绕开必选属性类型面） */
    const del = (obj: object, key: string): void => {
      delete (obj as Record<string, unknown>)[key];
    };
    expect(() => validateHerbBaselineSchema(corrupt((b) => del(b.triSweep.members, 'iris')))).toThrow(/triSweep\.members\.iris/);
    expect(() => validateHerbBaselineSchema(corrupt((b) => del(b.budgetRow.high, 'max')))).toThrow(/budgetRow\.high\.max/);
    expect(() => validateHerbBaselineSchema(corrupt((b) => del(b.budgetRow.bandPolicy.members, 'iris')))).toThrow(/budgetRow\.bandPolicy\.members\.iris/);
    expect(() => validateHerbBaselineSchema(corrupt((b) => del(b.tubeTopology.members.iris!, 'default')))).toThrow(/tubeTopology\.members\.iris 缺 default 卡行/);
    expect(() => validateHerbBaselineSchema(corrupt((b) => del(b.tubeTopology.members.iris!.foliage!, 'high')))).toThrow(/tubeTopology\.members\.iris\.foliage\.high/);
    expect(() => validateHerbBaselineSchema(corrupt((b) => del(b.whBand.members.iris!, 'band')))).toThrow(/whBand\.members\.iris\.band/);
    expect(() => validateHerbBaselineSchema(corrupt((b) => del(b.spanRatio.members.iris!, 'lowW')))).toThrow(/spanRatio\.members\.iris\.lowW/);
    expect(() => validateHerbBaselineSchema(corrupt((b) => del(b.structuralUniformity.members, 'iris')))).toThrow(/structuralUniformity\.members\.iris/);
    expect(() => validateHerbBaselineSchema(corrupt((b) => del(b.dualCard.members.iris!, 'scapeClosesAtAlt')))).toThrow(/dualCard\.members\.iris\.scapeClosesAtAlt/);
    expect(() => validateHerbBaselineSchema(corrupt((b) => del(b.presets.members, 'iris')))).toThrow(/presets\.members\.iris/);
    expect(() => validateHerbBaselineSchema(corrupt((b) => del(b.rngLedger.members, 'iris')))).toThrow(/rngLedger\.members\.iris/);
    expect(() => validateHerbBaselineSchema(corrupt((b) => del(b.triSweep.members.iris!.totals, '0/default')))).toThrow(/totals 应为 16 键/);
    expect(() => validateHerbBaselineSchema(corrupt((b) => ((b.members = [1, 2] as unknown as string[]), b)))).toThrow(/members 应为非空字符串数组/);
    // B5-F1：包络口径漂移（实测极值取整 ≠ 成员带行机械包络——hosta lowH 0.94 vs 0.95 缺陷型）
    expect(() => validateHerbBaselineSchema(corrupt((b) => (b.spanRatio.familyEnvelope.lowH[0] += 0.01)))).toThrow(
      /familyEnvelope\.lowH 应为成员带 min–max 机械包络/,
    );
  });

  it('期望数据损坏注入断言 → 红（基线 totals 篡改 / rng 记档篡改后与正确代码实测对账必红——双向对账）', () => {
    const corrupted = structuredClone(baseline) as HerbBaseline;
    corrupted.triSweep.members.iris!.totals['0/foliage']![0] += 1;
    expect(() =>
      assertTriSweepAgainstBaseline('iris', totalsFromBaseline('iris'), baseline.triSweep.members.iris!.metaTriangleCount ?? undefined, corrupted),
    ).toThrow(/与基线全表锁 .* 不逐位一致/);
    const corruptedRng = structuredClone(baseline) as HerbBaseline;
    corruptedRng.rngLedger.members.iris!.rngConstantAcrossCombos += 1;
    const rng = baseline.rngLedger.members.iris!.rngConstantAcrossCombos;
    expect(() => assertRngLedgerAgainstBaseline('iris', { 'high/default': rng }, corruptedRng)).toThrow(/rng 恒等数值 .* ≠ 基线记档/);
  });
});
