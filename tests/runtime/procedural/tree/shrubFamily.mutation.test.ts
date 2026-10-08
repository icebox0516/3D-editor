/**
 * tests/runtime/procedural/tree/shrubFamily.mutation.test.ts —— 族级 Harness
 * 判别力锁（T032 阶段二 Step B：mutation 四类必红，沿 coniferFamily.mutation 先例）。
 * 四类框架 = 主代理裁定（可具体化、不可缺类）：
 * ① 数值带变异——注入超预算带总面 / 越记档带 w/h / 超容差档间差 / 全表锁漂移 → 必红；
 * ② 恒等性破坏——rng 六组合不恒等 / 皮面跨槽不恒等 / 双卡皮面不等 / 伪分源 /
 *    置换守恒破坏（parity 反向）的假账目 → 必红；
 * ③ 规则违背——presets 空 / default 不居首 / 新成员越族带 / 越包络容差 → 必红；
 * ④ 结构缺失/schema 破坏——totals 缺键 / 缺档位 / 期望数据（基线）损坏 → 必红。
 *
 * 方法（沿 conifer 判别力锁先例）：每类**绿对照先行**（基线派生正确数据全过——证明
 * 红在注入点而非恒红），注入数据全部从工程基线派生（零硬编码数值——变异量 = 基线值
 * ± 派生偏移）；断言「harness 判别力存在」（红 = 期望 throw），不是断言假数据通过。
 * 边界：纯断言面测试（零几何构建、零 mock）——几何面真实消费在六成员
 * Structure/Lod 测试文件（T032 阶段二 Step B 迁移收口）。
 */
import { describe, expect, it } from 'vitest';
import {
  assertBarkTopologyAgainstBaseline,
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertPresetsAgainstBaseline,
  assertRngLedgerAgainstBaseline,
  assertSpanContinuityAgainstBaseline,
  assertSweepComboHealth,
  assertTriSweepAgainstBaseline,
  assertWhBandAgainstBaseline,
  loadShrubBaseline,
  validateShrubBaselineSchema,
} from '../../../support/procedural-tree/shrubFamilyHarness';
import type { ShrubBaseline, ShrubTotalsMap } from '../../../support/procedural-tree/shrubFamilyHarness';

const baseline = loadShrubBaseline();

/** 正确 totals 构造器：基线成员全表 × 8 槽对键复制（mutate 注入变异） */
function totalsFromBaseline(member: string, mutate?: (t: ShrubTotalsMap) => void): ShrubTotalsMap {
  const src = baseline.triSweep.members[member]!.totals;
  const copy: ShrubTotalsMap = {};
  for (const key of Object.keys(src)) copy[key] = [...src[key]!] as [number, number, number];
  mutate?.(copy);
  return copy;
}

/** 新成员 id（非基线成员——014.7 轻轨消费路径探针；断言走家族公共面） */
const NEW_MEMBER = 'rhododendron-probe';

describe('① 数值带变异（超预算带总面 / 越记档带 w/h / 超容差档间差 / 全表锁漂移）', () => {
  it('绿对照：六成员基线派生 totals/meta 全过（防恒红——判别力在注入点）', () => {
    for (const id of baseline.members) {
      assertTriSweepAgainstBaseline(id, totalsFromBaseline(id), baseline.triSweep.members[id]!.metaTriangleCount ?? undefined);
    }
  });

  it('绿对照：新成员消费路径——预算行内合法数据全过（High 上限内 + Mid/Low 全带 + meta=slot-0 High 自洽）', () => {
    const totals: ShrubTotalsMap = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'alt']) {
        totals[`${slot}/${preset}`] = [baseline.budgetRow.high.max - 1, baseline.budgetRow.mid.min, baseline.budgetRow.low.min];
      }
    }
    assertTriSweepAgainstBaseline(NEW_MEMBER, totals, totals['0/default']![0]);
  });

  it('High 超家族预算行 → 红（euonymus 注入 budgetRow.high.max + 5000）', () => {
    expect(() =>
      assertTriSweepAgainstBaseline(
        'euonymus',
        totalsFromBaseline('euonymus', (t) => {
          t['0/default']![0] = baseline.budgetRow.high.max + 5000;
        }),
      ),
    ).toThrow(/High 总面 .* 超家族预算行/);
  });

  it('Mid 低于预算行下沿（省面塌方向）→ 红（pittosporum 注入 budgetRow.mid.min − 500）', () => {
    expect(() =>
      assertTriSweepAgainstBaseline(
        'pittosporum',
        totalsFromBaseline('pittosporum', (t) => {
          t['3/default']![1] = baseline.budgetRow.mid.min - 500;
        }),
      ),
    ).toThrow(/Mid 总面 .* 超家族预算行/);
  });

  it('Low 超预算行上沿 → 红（viburnum 注入 budgetRow.low.max + 500）', () => {
    expect(() =>
      assertTriSweepAgainstBaseline(
        'viburnum',
        totalsFromBaseline('viburnum', (t) => {
          t['2/blossom']![2] = baseline.budgetRow.low.max + 500;
        }),
      ),
    ).toThrow(/Low 总面 .* 超家族预算行/);
  });

  it('bandPolicy=upper-only（rosa）Mid 超上限仍红 / 低于下限不触发族带断言（越带记档通道——nandina measured-only 同理零下限断言）', () => {
    expect(() =>
      assertTriSweepAgainstBaseline(
        'rosa',
        totalsFromBaseline('rosa', (t) => {
          t['0/foliage']![1] = baseline.budgetRow.mid.max + 100;
        }),
      ),
    ).toThrow(/Mid 总面 .* 超上限/);
    // 越下限方向：upper-only 成员低于下限不触发族带断言（结构性低位记档——基线 notes）；
    // 变异值仍被全表锁面捕获（drift 检测在锁面不在带面——两断言面正交的判别力证明）
    const rosaLow = totalsFromBaseline('rosa', (t) => {
      t['0/foliage']![1] = baseline.budgetRow.mid.min - 300;
    });
    expect(() => assertTriSweepAgainstBaseline('rosa', rosaLow)).toThrow(/与基线全表锁/);
  });

  it('全表锁漂移 → 红（euonymus slot-4 High +2——预算内但 Baseline↔代码对账失配）', () => {
    expect(() =>
      assertTriSweepAgainstBaseline(
        'euonymus',
        totalsFromBaseline('euonymus', (t) => {
          t['4/default']![0] += 2;
        }),
      ),
    ).toThrow(/与基线全表锁 .* 不逐位一致/);
  });

  it('meta ≠ slot-0 High default → 红（声明面 = 实测契约）；基线记档漂移 → 红（对账面）', () => {
    const totals = totalsFromBaseline('nandina');
    expect(() => assertTriSweepAgainstBaseline('nandina', totals, (totals['0/default']![0] ?? 0) + 1)).toThrow(
      /meta\.triangleCount .* 应 = slot-0 High default/,
    );
    // 基线 meta 记档被篡改（实测侧自洽）→ 对账面必红
    const corrupted = structuredClone(baseline) as ShrubBaseline;
    corrupted.triSweep.members.nandina!.metaTriangleCount = (corrupted.triSweep.members.nandina!.metaTriangleCount ?? 0) + 1;
    expect(() =>
      assertTriSweepAgainstBaseline('nandina', totals, totals['0/default']![0], corrupted),
    ).toThrow(/meta\.triangleCount .* 与基线记档 .* 不一致/);
  });

  it('w/h 越族带 → 红（euonymus 注入族带下沿 − 0.05）；越记档带 → 红（rosa 注入记档带上沿 + 0.03）', () => {
    const whEu = Object.fromEntries(Object.keys(baseline.triSweep.members.euonymus!.totals).map((k) => [k, 1.0]));
    whEu['2/clipped'] = baseline.whBand.familyBand[0] - 0.05;
    expect(() => assertWhBandAgainstBaseline('euonymus', whEu)).toThrow(/High w\/h .* 超带/);
    const whRo = Object.fromEntries(Object.keys(baseline.triSweep.members.rosa!.totals).map((k) => [k, 1.0]));
    whRo['1/default'] = baseline.whBand.members.rosa!.band[1] + 0.03;
    expect(() => assertWhBandAgainstBaseline('rosa', whRo)).toThrow(/High w\/h .* 超带/);
  });

  it('档间连续超容差 → 红（viburnum Mid XZ 差注入成员容差 + 余量）；新成员超包络 → 红', () => {
    const tol = baseline.spanContinuity.members.viburnum!;
    const spans = { high: { xz: 2, y: 2 }, mid: { xz: 2 + tol.midTol + 0.01, y: 2 }, low: { xz: 2, y: 2 } };
    expect(() => assertSpanContinuityAgainstBaseline('viburnum', spans, 'slot-0 default')).toThrow(/Mid XZ 跨差 .* > /);
    const envMax = baseline.spanContinuity.familyEnvelope.lowWTol[1];
    const spansNew = { high: { xz: 2, y: 2 }, mid: { xz: 2, y: 2 }, low: { xz: 2 + envMax + 0.01, y: 2 } };
    expect(() => assertSpanContinuityAgainstBaseline(NEW_MEMBER, spansNew)).toThrow(/Low XZ 跨差 .* > /);
  });
});

describe('② 恒等性破坏（rng 六组合不恒等 / 皮面跨槽不恒等 / 双卡皮面不等 / 伪分源 / 置换守恒破坏）', () => {
  it('绿对照：六成员基线派生账目全过（rng 六组合同值 = 基线记档 + 皮面三档对账）', () => {
    for (const id of baseline.members) {
      const rng = baseline.rngLedger.members[id]!.rngConstantAcrossSixCombos;
      assertRngLedgerAgainstBaseline(id, {
        'high/default': rng,
        'mid/default': rng,
        'low/default': rng,
        'high/alt': rng,
        'mid/alt': rng,
        'low/alt': rng,
      });
      const bark = baseline.barkTopology.members[id]!;
      assertBarkTopologyAgainstBaseline(id, bark, Array.from({ length: 8 }, () => bark.high));
      const dual = baseline.dualCard.members[id]!;
      const slot0 = baseline.triSweep.members[id]!.totals['0/default']![0]!;
      const slot0Alt = baseline.triSweep.members[id]!.totals[`0/${dual.altPreset}`]![0]!;
      assertDualCardAgainstBaseline(id, {
        barkDefault: bark.high,
        barkAlt: bark.high,
        totalDefault: slot0,
        totalAlt: slot0Alt,
        positionsDiffer: true,
      });
    }
  });

  it('rng 六组合不恒等 → 红（rosa low/alt +1——发射省略不省略消费纪律）', () => {
    const rng = baseline.rngLedger.members.rosa!.rngConstantAcrossSixCombos;
    expect(() =>
      assertRngLedgerAgainstBaseline('rosa', {
        'high/default': rng,
        'mid/default': rng,
        'low/default': rng,
        'high/foliage': rng,
        'mid/foliage': rng,
        'low/foliage': rng + 1,
      }),
    ).toThrow(/rng 消费六组合应恒等/);
  });

  it('rng 恒等数值漂移 → 红（hibiscus 六组合同值但 ≠ 记档——Baseline↔代码对账）', () => {
    const wrong = baseline.rngLedger.members.hibiscus!.rngConstantAcrossSixCombos + 7;
    expect(() => assertRngLedgerAgainstBaseline('hibiscus', { 'high/default': wrong, 'mid/default': wrong })).toThrow(
      /rng 恒等数值 .* ≠ 基线记档/,
    );
  });

  it('皮面跨槽不恒等 → 红（pittosporum slot-3 注入 +1——皮拓扑槽间恒等约束）', () => {
    const bark = baseline.barkTopology.members.pittosporum!;
    const bySlot = Array.from({ length: 8 }, () => bark.high);
    bySlot[3] = bark.high + 1;
    expect(() => assertBarkTopologyAgainstBaseline('pittosporum', bark, bySlot)).toThrow(/皮面应跨槽恒等/);
  });

  it('皮面三档数值漂移 → 红（nandina mid 注入 +2——Baseline↔代码对账）', () => {
    const bark = { ...baseline.barkTopology.members.nandina! };
    bark.mid += 2;
    expect(() => assertBarkTopologyAgainstBaseline('nandina', bark)).toThrow(/三档皮面 .* 与基线记档 .* 不一致/);
  });

  it('双卡皮面不等 → 红（bark 不读 preset 的结构性保证）', () => {
    const bark = baseline.barkTopology.members.euonymus!.high;
    const total = baseline.triSweep.members.euonymus!.totals['0/default']![0]!;
    expect(() =>
      assertDualCardAgainstBaseline('euonymus', { barkDefault: bark, barkAlt: bark + 1, totalDefault: total, totalAlt: total - 1, positionsDiffer: true }),
    ).toThrow(/皮面应跨卡恒等/);
  });

  it('伪分源 → 红（双卡 position 相同——D19.2 presetSplitsGeometry 违背）', () => {
    const bark = baseline.barkTopology.members.viburnum!.high;
    const d = baseline.triSweep.members.viburnum!.totals['0/default']![0]!;
    const b = baseline.triSweep.members.viburnum!.totals['0/blossom']![0]!;
    expect(() =>
      assertDualCardAgainstBaseline('viburnum', { barkDefault: bark, barkAlt: bark, totalDefault: d, totalAlt: b, positionsDiffer: false }),
    ).toThrow(/双卡 position 数组应互异/);
  });

  it('置换守恒破坏 → 红（rosa 双卡总面应同值而注入不等；euonymus 应互异而注入相等）', () => {
    const bark = baseline.barkTopology.members.rosa!.high;
    const total = baseline.triSweep.members.rosa!.totals['0/default']![0]!;
    expect(() =>
      assertDualCardAgainstBaseline('rosa', { barkDefault: bark, barkAlt: bark, totalDefault: total, totalAlt: total + 2, positionsDiffer: true }),
    ).toThrow(/双卡总面应同值/);
    const barkE = baseline.barkTopology.members.euonymus!.high;
    expect(() =>
      assertDualCardAgainstBaseline('euonymus', { barkDefault: barkE, barkAlt: barkE, totalDefault: total, totalAlt: total, positionsDiffer: true }),
    ).toThrow(/双卡总面应互异/);
  });

  it('确定性破坏 → 红（属性逐位不等 / stats 不全等）', () => {
    const attrs = { position: [1, 2, 3], uv: [0, 0.5, 1] };
    expect(() =>
      assertBuildDeterminism('rosa-probe', { attrArrays: attrs, stats: { a: 1 } }, { attrArrays: { position: [1, 2, 4], uv: [0, 0.5, 1] }, stats: { a: 1 } }),
    ).toThrow(/属性 position\[2\] 两次构建不逐位相等/);
    expect(() =>
      assertBuildDeterminism('rosa-probe', { attrArrays: attrs, stats: { a: 1 } }, { attrArrays: attrs, stats: { a: 2 } }),
    ).toThrow(/stats 账目两次构建应全等/);
  });
});

describe('③ 规则违背（presets 空 / default 不居首 / 组合结构破坏 / 新成员越族带起步门）', () => {
  it('绿对照：六成员基线记档 presets 全过（非空 + default 居首 + 声明对账）', () => {
    for (const id of baseline.members) {
      assertPresetsAgainstBaseline(id, [...baseline.presets.members[id]!]);
    }
  });

  it('presets 空 → 红（D44 非空门）；default 不居首 → 红（单一真相源语义位）', () => {
    expect(() => assertPresetsAgainstBaseline('euonymus', [])).toThrow(/presets 声明应非空/);
    expect(() => assertPresetsAgainstBaseline('euonymus', ['clipped', 'default'])).toThrow(/default 卡应居首/);
    expect(() => assertPresetsAgainstBaseline('euonymus', ['default', 'clipped', 'golden-edge'])).toThrow(/与基线声明 .* 不一致/);
  });

  it('组合结构破坏 → 红（组数 3 / materialIndex 反序 / 组账失配 / minY 悬空 / 法线 NaN）', () => {
    const ok = { tag: 'slot-0 high/default', groupCount: 2, group0MaterialIndex: 0, group1MaterialIndex: 1, group0Tris: 10, barkTris: 10, group1Tris: 20, cardCount: 10, minY: 0, nonFiniteNormals: 0 };
    expect(() => assertSweepComboHealth(ok)).not.toThrow();
    expect(() => assertSweepComboHealth({ ...ok, groupCount: 3 })).toThrow(/应恰 2 组/);
    expect(() => assertSweepComboHealth({ ...ok, group1MaterialIndex: 0 })).toThrow(/组 1 materialIndex 应 = 1/);
    expect(() => assertSweepComboHealth({ ...ok, group1Tris: 21 })).toThrow(/组 1 三角 .* 应 = 器官卡/);
    expect(() => assertSweepComboHealth({ ...ok, minY: 0.02 })).toThrow(/minY .* 应 ≈ 0/);
    expect(() => assertSweepComboHealth({ ...ok, nonFiniteNormals: 3 })).toThrow(/法线非有限分量 .* 应 = 0/);
  });

  it('新成员 w/h 越族带起步门 → 红（无例外记档——族带起步硬门）', () => {
    const hi = baseline.whBand.familyBand[1];
    expect(() => assertWhBandAgainstBaseline(NEW_MEMBER, { '0/default': hi + 0.05 })).toThrow(/High w\/h .* 超带/);
  });
});

describe('④ 结构缺失 / schema 破坏（totals 缺键 / 缺档位 / 期望数据损坏）', () => {
  it('绿对照：在盘基线 schema 校验通过 + 新成员全断言面合法数据过', () => {
    expect(() => validateShrubBaselineSchema(loadShrubBaseline())).not.toThrow();
    const rng = 99;
    assertRngLedgerAgainstBaseline(NEW_MEMBER, { 'high/default': rng, 'low/alt': rng });
    assertBarkTopologyAgainstBaseline(NEW_MEMBER, { high: 7, mid: 7, low: 7 }, [7, 7, 7, 7, 7, 7, 7, 7]);
    assertDualCardAgainstBaseline(NEW_MEMBER, { barkDefault: 7, barkAlt: 7, totalDefault: 10, totalAlt: 11, positionsDiffer: true });
    assertPresetsAgainstBaseline(NEW_MEMBER, ['default']);
  });

  it('totals 缺键（16 → 15）→ 红；缺档位（三元组缺一）→ 红', () => {
    const totals = totalsFromBaseline('euonymus');
    delete totals['7/clipped'];
    expect(() => assertTriSweepAgainstBaseline('euonymus', totals)).toThrow(/需 16 键实测/);
    const broken = totalsFromBaseline('euonymus');
    broken['5/default'] = [broken['5/default']![0], broken['5/default']![1], undefined as unknown as number];
    expect(() => assertTriSweepAgainstBaseline('euonymus', broken)).toThrow(/5\/default low 应为有限数值/);
  });

  it('期望数据损坏：基线 schema 变异逐项必红（triSweep 缺成员 / budgetRow 缺上限 / bark 缺档 / wh 缺带 / presets 缺行 / totals 缺键 / members 非字符串）', () => {
    const corrupt = (mutate: (b: ShrubBaseline) => void): ShrubBaseline => {
      const clone = structuredClone(baseline) as ShrubBaseline;
      mutate(clone);
      return clone;
    };
    /** schema 破坏注入：属性删除（delete 经 Record 视图——绕开必选属性类型面） */
    const del = (obj: object, key: string): void => {
      delete (obj as Record<string, unknown>)[key];
    };
    expect(() => validateShrubBaselineSchema(corrupt((b) => del(b.triSweep.members, 'rosa')))).toThrow(/triSweep\.members\.rosa/);
    expect(() => validateShrubBaselineSchema(corrupt((b) => del(b.budgetRow.high, 'max')))).toThrow(/budgetRow\.high\.max/);
    expect(() => validateShrubBaselineSchema(corrupt((b) => del(b.barkTopology.members.nandina!, 'low')))).toThrow(/barkTopology\.members\.nandina\.low/);
    expect(() => validateShrubBaselineSchema(corrupt((b) => del(b.whBand.members.hibiscus!, 'band')))).toThrow(/whBand\.members\.hibiscus\.band/);
    expect(() => validateShrubBaselineSchema(corrupt((b) => del(b.presets.members, 'viburnum')))).toThrow(/presets\.members\.viburnum/);
    expect(() => validateShrubBaselineSchema(corrupt((b) => del(b.triSweep.members.euonymus!.totals, '0/default')))).toThrow(/totals 应为 16 键/);
    expect(() => validateShrubBaselineSchema(corrupt((b) => ((b.members = [1, 2] as unknown as string[]), b)))).toThrow(/members 应为非空字符串数组/);
  });

  it('期望数据损坏注入断言 → 红（基线 totals 篡改后与正确代码实测对账必红）', () => {
    const corrupted = structuredClone(baseline) as ShrubBaseline;
    corrupted.triSweep.members.euonymus!.totals['0/clipped']![0] += 1;
    expect(() =>
      assertTriSweepAgainstBaseline('euonymus', totalsFromBaseline('euonymus'), baseline.triSweep.members.euonymus!.metaTriangleCount ?? undefined, corrupted),
    ).toThrow(/与基线全表锁 .* 不逐位一致/);
  });
});
