/**
 * tests/scripts/bamboo-baseline.test.mjs —— BambooBaseline 常驻生成器测试
 * （T030.3 待裁决位⑦；参照 conifer-baseline.test.mjs 真实行为验证风格；纯 Node——
 * 不跑真实构建，构建对账 = scripts/bamboo-baseline.mjs 校验模式本身承担）。
 *
 * 覆盖（交付契约）：
 * - MEMBER_DEFS ↔ 在盘基线一致性：在盘 members ⊆ 定义表 + 模块路径文件在盘 +
 *   specAnchor 单源对账（moso [21,43] / nigra 无锚）+ spanRatioStyle 风格记档；
 * - 数值派生纯函数：floorTo/ceilTo 外沿取整 / bandOf / assertAllEqual 恒等守卫 /
 *   deriveTriRow（恒值 + meta = slot-0 High 双违约面）/ deriveSpanRowObserved（floor6/
 *   ceil6 实测带沿）/ deriveBboxRow（floor2/ceil2）/ deriveCanopyRow 守恒 /
 *   deriveDualRow 双卡结构性保证违约面 / derivePresetsRow default 居首；
 * - envelopeOf 机械包络：在盘两成员带实测复算 = 在盘 familyEnvelope 逐位（真实数据）；
 * - collectMemberDiffs 判别力：合成 measured 改一字段即捕获（exact 面逐位 / engineered
 *   带内面越带捕获 / specAnchor 单源失配捕获）——防「恒命中」假绿；
 * - resolveAction CLI 解析（generate/verify/--member/位置 outDir）。
 * 边界：不 import vite、不触 src/**、不写仓库产物；测后清理临时文件。
 */
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import {
  BBOX_TOLERANCE,
  MEMBER_DEFS,
  assertAllEqual,
  bandOf,
  ceilTo,
  collectEnvelopeDiff,
  collectMemberDiffs,
  deriveBboxRow,
  deriveCanopyRow,
  deriveDualRow,
  derivePresetsRow,
  deriveRngRow,
  deriveSpanRowObserved,
  deriveTriRow,
  deriveWhorlRow,
  envelopeOf,
  floorTo,
  resolveAction,
} from '../../scripts/bamboo-baseline.mjs';

const REPO_BASELINE = resolve(process.cwd(), 'docs/procedural-assets/baselines/bamboo-engineering-baseline.json');
const onDisk = JSON.parse(readFileSync(REPO_BASELINE, 'utf8'));

const tmpDirs = [];
afterAll(() => {
  for (const d of tmpDirs) rmSync(d, { recursive: true, force: true });
});

// ── 合成实测工厂（8 槽同值 + 可覆写——派生/对账纯函数的输入）──────────────────
function synthMeasured(overrides = {}) {
  const totals = {};
  const ratios = {};
  const bboxHigh = {};
  const rngCalls = {};
  for (let slot = 0; slot < 8; slot++) {
    totals[String(slot)] = { high: 7000 + slot, mid: 3800, low: 800, canopy: 180 };
    ratios[String(slot)] = {
      yMid: 1.0, yLow: 0.98 + slot * 0.001, yCanopy: 1.0,
      xzMid: 0.95, xzLow: 0.8, xzCanopy: 1.1 + slot * 0.01,
    };
    bboxHigh[String(slot)] = { h: 12 + slot * 0.1, w: 6 + slot * 0.05 };
    for (const tier of ['high', 'mid', 'low', 'canopy']) rngCalls[`${slot}/${tier}`] = 3635;
  }
  return {
    totals,
    rngCalls,
    whorlCounts: [32, 34, 35, 38, 36, 33, 35, 37],
    ratios,
    bboxHigh,
    canopy: { total: 180, culmLines: 160, shellCards: 20 },
    entry: { triangleCount: 7000, presets: [{ id: 'default' }, { id: 'alt' }], presetSplitsGeometry: undefined },
    dualCard: { positionsIdentical: true },
    ...overrides,
  };
}

describe('scripts/bamboo-baseline.mjs：MEMBER_DEFS ↔ 在盘基线一致性', () => {
  it('在盘 members ⊆ 定义表 + 全部模块路径文件在盘（生成器可校验全部在盘成员）', () => {
    for (const id of onDisk.members) {
      expect(MEMBER_DEFS[id], `${id} 应有定义条目`).toBeDefined();
      const def = MEMBER_DEFS[id];
      for (const p of [def.geometryModule, def.profileModule, def.entryModule]) {
        expect(existsSync(resolve(process.cwd(), `.${p}`)), `${id} 模块 ${p} 应在盘`).toBe(true);
      }
    }
  });

  it('specAnchor 单源对齐：moso [21,43]（Spec 终审锚带）/ nigra 无锚（基线行无键）', () => {
    expect(MEMBER_DEFS.moso.specAnchor).toEqual([21, 43]);
    expect(onDisk.whorlBand.members.moso.specAnchor).toEqual([21, 43]);
    expect(MEMBER_DEFS.nigra.specAnchor).toBeNull();
    expect(onDisk.whorlBand.members.nigra.specAnchor).toBeUndefined();
  });

  it('spanRatioStyle 风格记档：moso engineered（030.1h 锁定带）/ nigra observed（030.2 实测带沿）', () => {
    expect(MEMBER_DEFS.moso.spanRatioStyle).toBe('engineered');
    expect(MEMBER_DEFS.nigra.spanRatioStyle).toBe('observed');
  });

  it('taskRecord 锚与在盘 sources.taskRecords 逐位一致', () => {
    for (const id of onDisk.members) {
      expect(MEMBER_DEFS[id].taskRecord).toBe(onDisk.sources.taskRecords[id]);
    }
  });
});

describe('scripts/bamboo-baseline.mjs：数值派生纯函数', () => {
  it('floorTo/ceilTo 外沿取整（bbox 2 位 / span 6 位——在盘带沿数值复现锚）', () => {
    // 030.1 外沿取整实录：11.247→11.24 / 15.333→15.34 / 6.048→6.04 / 6.757→6.76
    expect(floorTo(11.247, 2)).toBe(11.24);
    expect(ceilTo(15.333, 2)).toBe(15.34);
    expect(floorTo(6.048, 2)).toBe(6.04);
    expect(ceilTo(6.757, 2)).toBe(6.76);
    // 030.2 span 6 位实录：y 下沿 0.999777 / 上沿 1.000009（带沿值本身 = 取整产物）
    expect(floorTo(0.9997771, 6)).toBe(0.999777);
    expect(ceilTo(1.0000087, 6)).toBe(1.000009);
    // 恰整数位不动（无浮点漂移放大）
    expect(floorTo(2.0, 6)).toBe(2);
    expect(ceilTo(1.0, 6)).toBe(1);
  });

  it('bandOf min–max 机械派生 / 空集拒绝', () => {
    expect(bandOf([5, 3, 9, 7])).toEqual([3, 9]);
    expect(() => bandOf([])).toThrow();
  });

  it('assertAllEqual：恒等返回首值 / 非恒等拒绝产出', () => {
    expect(assertAllEqual([3635, 3635, 3635], 'rng')).toBe(3635);
    expect(() => assertAllEqual([800, 801], 'Low')).toThrow(/拒绝产出/);
  });

  it('deriveTriRow：带 = min/max + 恒值 + meta = slot-0 High；Low 非恒等 / meta 失配双违约面', () => {
    const row = deriveTriRow(synthMeasured());
    expect(row.highBand).toEqual([7000, 7007]);
    expect(row.midBand).toEqual([3800, 3800]);
    expect(row.lowConstant).toBe(800);
    expect(row.canopyConstant).toBe(180);
    expect(row.metaTriangleCount).toBe(7000);
    expect(row.metaEqualsSlot0High).toBe(true);
    const brokenLow = synthMeasured();
    brokenLow.totals['3'].low = 801;
    expect(() => deriveTriRow(brokenLow)).toThrow(/Low 总面跨槽/);
    const brokenMeta = synthMeasured({ entry: { triangleCount: 6999, presets: [{ id: 'default' }, { id: 'alt' }], presetSplitsGeometry: undefined } });
    expect(() => deriveTriRow(brokenMeta)).toThrow(/slot-0 High/);
  });

  it('deriveRngRow 全组合恒等取值 / deriveWhorlRow 非负整数涌现带', () => {
    expect(deriveRngRow(synthMeasured()).rngConstantAcrossCombos).toBe(3635);
    expect(deriveWhorlRow(synthMeasured()).band).toEqual([32, 38]);
    const brokenRng = synthMeasured();
    brokenRng.rngCalls['0/canopy'] = 3636;
    expect(() => deriveRngRow(brokenRng)).toThrow(/32 组合/);
    expect(() => deriveWhorlRow(synthMeasured({ whorlCounts: [32, 33.5] }))).toThrow(/非负整数/);
  });

  it('deriveCanopyRow 守恒拒绝 / deriveBboxRow 外沿取整锁 + tolerance 常量', () => {
    expect(deriveCanopyRow(synthMeasured())).toEqual({ total: 180, culmLines: 160, shellCards: 20 });
    expect(() => deriveCanopyRow(synthMeasured({ canopy: { total: 181, culmLines: 160, shellCards: 20 } }))).toThrow(/不守恒/);
    const row = deriveBboxRow(synthMeasured());
    expect(row.heightBand).toEqual([12, ceilTo(12.7, 2)]);
    expect(row.widthBand).toEqual([6, ceilTo(6.35, 2)]);
    expect(row.tolerance).toBe(BBOX_TOLERANCE);
    expect(onDisk.bboxBand.members.moso.tolerance).toBe(BBOX_TOLERANCE); // 在盘工程常量同值
  });

  it('deriveSpanRowObserved：y 三档共带 + xz 分档带 floor6/ceil6 实测带沿', () => {
    const row = deriveSpanRowObserved(synthMeasured());
    expect(row.y).toEqual([floorTo(0.98, 6), ceilTo(1.0, 6)]); // yLow 0.98–0.987 ⊂ 共带
    // 合成 xzCanopy = 1.1 + slot×0.01（浮点和 1.1+0.07 = 1.1700000000000002 → ceil6 = 1.170001——外沿取整方向自证）
    expect(row.xzCanopy).toEqual([floorTo(1.1, 6), ceilTo(1.1 + 7 * 0.01, 6)]);
  });

  it('derivePresetsRow default 居首 / deriveDualRow 双卡结构性保证违约面', () => {
    expect(derivePresetsRow(synthMeasured())).toEqual(['default', 'alt']);
    expect(() => derivePresetsRow(synthMeasured({ entry: { triangleCount: 7000, presets: [{ id: 'alt' }, { id: 'default' }], presetSplitsGeometry: undefined } }))).toThrow(/default 居首/);
    expect(deriveDualRow(synthMeasured())).toEqual({ altPreset: 'alt', geometryIdenticalAcrossPresets: true, presetSplitsGeometryUndeclared: true });
    expect(() => deriveDualRow(synthMeasured({ dualCard: { positionsIdentical: false } }))).toThrow(/逐位恒等/);
    expect(() => deriveDualRow(synthMeasured({ entry: { triangleCount: 7000, presets: [{ id: 'default' }, { id: 'alt' }], presetSplitsGeometry: true } }))).toThrow(/presetSplitsGeometry/);
  });

  it('deriveDualRow 单卡成员适配（T030.5 ventricosa 首例——presets 单行 ⇒ altPreset = null + 恒等面由「几何零 preset 参」结构性承担）', () => {
    const singleCard = synthMeasured({ entry: { triangleCount: 7000, presets: [{ id: 'default' }], presetSplitsGeometry: undefined } });
    expect(deriveDualRow(singleCard)).toEqual({ altPreset: null, geometryIdenticalAcrossPresets: true, presetSplitsGeometryUndeclared: true });
    // 单卡仍不得声明 presetSplitsGeometry（缺省 = 色不进几何——D44 #3 同判）
    expect(() => deriveDualRow(synthMeasured({ entry: { triangleCount: 7000, presets: [{ id: 'default' }], presetSplitsGeometry: true } }))).toThrow(/presetSplitsGeometry/);
  });
});

describe('scripts/bamboo-baseline.mjs：familyEnvelope 机械包络（在盘真实数据）', () => {
  it('两成员带实测复算 = 在盘 familyEnvelope 逐位（spanRatio.rule 机械包络条款）', () => {
    expect(envelopeOf(onDisk.spanRatio.members)).toEqual(onDisk.spanRatio.familyEnvelope);
  });

  it('collectEnvelopeDiff：在盘一致零差异 / 改动一沿即捕获', () => {
    expect(collectEnvelopeDiff(onDisk)).toEqual([]);
    const broken = JSON.parse(JSON.stringify(onDisk));
    broken.spanRatio.familyEnvelope.xzMid = [0.9, 1.01];
    const diffs = collectEnvelopeDiff(broken);
    expect(diffs).toHaveLength(1);
    expect(diffs[0].field).toBe('spanRatio.familyEnvelope');
  });
});

describe('scripts/bamboo-baseline.mjs：对账判别力（防恒命中假绿）', () => {
  // 合成与在盘 moso 行逐位对齐的 rows（engineered 风格带内面对账）——
  // totals 两值对齐在盘带沿 / ratios 取在盘锁定带域内合成（带内校验不比带沿）
  function mosoLikeRows() {
    const m = synthMeasured({
      totals: Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((s) => [String(s), { high: s < 4 ? 7070 : 7290, mid: s < 4 ? 3721 : 3769, low: 800, canopy: 180 }])),
      whorlCounts: [32, 38],
      canopy: { total: 180, culmLines: 160, shellCards: 20 },
      entry: { triangleCount: 7070, presets: [{ id: 'default' }, { id: 'powder' }], presetSplitsGeometry: undefined },
    });
    // moso 工程锁定带内合成（y ≥ 0.99 下沿）
    for (const s of [0, 1, 2, 3, 4, 5, 6, 7]) {
      m.ratios[String(s)] = { yMid: 1.0, yLow: 0.995, yCanopy: 1.0, xzMid: 0.95, xzLow: 0.8, xzCanopy: 1.1 + s * 0.01 };
    }
    return { measured: m, rows: {
      triSweep: deriveTriRow(m),
      rngLedger: { rngConstantAcrossCombos: 3635 },
      whorlBand: deriveWhorlRow(m),
      canopyChannel: deriveCanopyRow(m),
      bboxBand: { heightBand: [11.24, 15.34], widthBand: [6.04, 6.76], tolerance: BBOX_TOLERANCE },
      spanRatioObserved: deriveSpanRowObserved(m),
      presets: ['default', 'powder'],
      dualCard: { altPreset: 'powder', geometryIdenticalAcrossPresets: true, presetSplitsGeometryUndeclared: true },
    } };
  }

  it('exact 面逐位判别：rng 改一值即捕获（在盘 3635 ↔ 合成 3635 零差异先行）', () => {
    const { measured, rows } = mosoLikeRows();
    expect(collectMemberDiffs(MEMBER_DEFS.moso, 'moso', measured, rows, onDisk)).toEqual([]);
    const mutated = { ...rows, rngLedger: { rngConstantAcrossCombos: 3636 } };
    const diffs = collectMemberDiffs(MEMBER_DEFS.moso, 'moso', measured, mutated, onDisk);
    expect(diffs).toHaveLength(1);
    expect(diffs[0].field).toBe('rngLedger.rngConstantAcrossCombos');
  });

  it('engineered 带内面判别：实测比率越锁定带即捕获（xzCanopy 2.0 > 1.32 上沿）', () => {
    const { rows } = mosoLikeRows();
    const outOfBand = synthMeasured();
    for (const s of [0, 1, 2, 3, 4, 5, 6, 7]) {
      outOfBand.ratios[String(s)] = { yMid: 1.0, yLow: 1.0, yCanopy: 1.0, xzMid: 0.95, xzLow: 0.8, xzCanopy: 2.0 };
    }
    const diffs = collectMemberDiffs(MEMBER_DEFS.moso, 'moso', outOfBand, rows, onDisk);
    expect(diffs.map((d) => d.field)).toContain('spanRatio.xzCanopy');
    expect(diffs.find((d) => d.field === 'spanRatio.xzCanopy').kind).toBe('in-band');
  });

  it('specAnchor 单源判别：定义表锚与基线失配即捕获', () => {
    const { measured, rows } = mosoLikeRows();
    const tamperedDisk = JSON.parse(JSON.stringify(onDisk));
    tamperedDisk.whorlBand.members.moso.specAnchor = [20, 40];
    const diffs = collectMemberDiffs(MEMBER_DEFS.moso, 'moso', measured, rows, tamperedDisk);
    expect(diffs.map((d) => d.field)).toContain('whorlBand.specAnchor');
  });

  it('nigra observed 逐位判别：spanRatio 带沿改一位即捕获', () => {
    const nigraLike = synthMeasured({
      // slot-0 High = 6805（= meta.triangleCount 在盘值）；band 下沿 6697 落槽 1、上沿 6841 落槽 7
      totals: Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((s) => [String(s), { high: s === 1 ? 6697 : s === 7 ? 6841 : 6805, mid: s < 4 ? 3828 : 3868, low: 1496, canopy: 396 }])),
      whorlCounts: [12, 16],
      canopy: { total: 396, culmLines: 352, shellCards: 44 },
      rngCalls: Object.fromEntries(Object.entries(synthMeasured().rngCalls).map(([k]) => [k, 4829])),
      entry: { triangleCount: 6805, presets: [{ id: 'default' }, { id: 'mature' }], presetSplitsGeometry: undefined },
    });
    const rows = {
      triSweep: deriveTriRow(nigraLike),
      rngLedger: deriveRngRow(nigraLike),
      whorlBand: deriveWhorlRow(nigraLike),
      canopyChannel: deriveCanopyRow(nigraLike),
      bboxBand: { heightBand: [5.27, 7.78], widthBand: [2.97, 4.07], tolerance: BBOX_TOLERANCE },
      spanRatioObserved: { y: onDisk.spanRatio.members.nigra.y, xzMid: onDisk.spanRatio.members.nigra.xzMid, xzLow: onDisk.spanRatio.members.nigra.xzLow, xzCanopy: onDisk.spanRatio.members.nigra.xzCanopy },
      presets: ['default', 'mature'],
      dualCard: { altPreset: 'mature', geometryIdenticalAcrossPresets: true, presetSplitsGeometryUndeclared: true },
    };
    // spanRatio 带沿直接用在盘值 ⇒ 全对账零差异；y 下沿改 0.999000 ⇒ exact 捕获
    expect(collectMemberDiffs(MEMBER_DEFS.nigra, 'nigra', nigraLike, rows, onDisk)).toEqual([]);
    const mutated = { ...rows, spanRatioObserved: { ...rows.spanRatioObserved, y: [0.999, rows.spanRatioObserved.y[1]] } };
    const diffs = collectMemberDiffs(MEMBER_DEFS.nigra, 'nigra', nigraLike, mutated, onDisk);
    expect(diffs).toHaveLength(1);
    expect(diffs[0].field).toBe('spanRatio.y');
    expect(diffs[0].kind).toBe('exact');
  });
});

describe('scripts/bamboo-baseline.mjs：CLI 解析', () => {
  it('resolveAction：默认/verify = 校验；generate --member = 生产；位置参数 = outDir', () => {
    expect(resolveAction([])).toEqual({ mode: 'verify', member: null, outDir: null });
    expect(resolveAction(['generate'])).toEqual({ mode: 'verify', member: null, outDir: null });
    expect(resolveAction(['verify'])).toEqual({ mode: 'verify', member: null, outDir: null });
    expect(resolveAction(['generate', 'docs/procedural-assets/baselines'])).toEqual({ mode: 'verify', member: null, outDir: 'docs/procedural-assets/baselines' });
    expect(resolveAction(['generate', '--member', 'multiplex'])).toEqual({ mode: 'generate', member: 'multiplex', outDir: null });
    expect(resolveAction(['--member', 'multiplex', 'some/dir'])).toEqual({ mode: 'generate', member: 'multiplex', outDir: 'some/dir' });
    expect(() => resolveAction(['bogus'])).toThrow(/未知子命令/);
  });
});
