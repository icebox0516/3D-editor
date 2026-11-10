/**
 * tests/runtime/procedural/tree/bambooFamily.mutation.test.ts —— 竹族族级
 * Harness 判别力锁（T030.1h）：**四类必红各至少一例 + 每类绿对照先行（防恒红）**。
 * 断言面 = bambooFamilyHarness（期望值唯一源 = bamboo-engineering-baseline.json
 * schema 1.0-bamboo）；绿对照数据 = **零 mock 真实构建**（buildMosoGeometry/
 * buildMosoCanopyGeometry 8 槽 × 四档 32 组合横扫 + 入口 build 双卡——资产特定
 * import 属粘合代码，T020/herb 先例）；红例 = 对绿数据施变异后断言必抛（vitest
 * toThrow 包装——harness 自身不 import vitest）。
 *
 * 四类（herb/shrub 判别力锁同构）：
 * - ① 数值带变异：预算带越界 / 实测带沿失配 / 恒值破坏 / 通道账目 / rng 数值锁；
 * - ② 恒等性破坏：rng 组合恒等 / profile 槽间恒等（伪差异 + 全等复制槽）/ 双卡
 *   几何恒等 / 档间同源 / 确定性逐位；
 * - ③ 规则违背：枝盘涌现带 / 档间比率带 / A5 节间不变量 / rank 配对 / presets
 *   default 居首 / 丛单元组装健康；
 * - ④ 结构缺失·schema 破坏：半表结构 / 空表 / 单元素 + 在盘基线 schema 破坏
 *   （validateBambooBaselineSchema 直驱——期望数据损坏即红靶面）。
 *
 * 边界：构建产物缓存全文件复用（32 组合横扫只跑一次）+ afterAll 统一 dispose；
 * 确定性绿对照用缓存外双建（同 seed 独立两次）；schema 红例用 structuredClone
 * 改副本——零触碰在盘基线。
 */
import { afterAll, describe, expect, it } from 'vitest';
import baselineJson from '../../../../docs/procedural-assets/baselines/bamboo-engineering-baseline.json';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import { buildMosoCanopyGeometry, buildMosoGeometry } from '../../../../src/runtime/procedural/tree/moso/mosoGeometry';
import type { MosoGeometryResult } from '../../../../src/runtime/procedural/tree/moso/mosoGeometry';
import { MOSO_SHAPE_PROFILES, MOSO_SLOT0_PROFILE } from '../../../../src/runtime/procedural/tree/moso/mosoShapeProfile';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import { build } from '../../../../src/runtime/procedural/assets/asset_bamboo_moso.asset';
import {
  assertBboxBandAgainstBaseline,
  assertBuildDeterminism,
  assertCanopyChannelAgainstBaseline,
  assertClumpAssemblyHealth,
  assertDualCardAgainstBaseline,
  assertHeightDiameterRankPair,
  assertInternodeInvariants,
  assertPresetsAgainstBaseline,
  assertProfileSlotUniformity,
  assertRngLedgerAgainstBaseline,
  assertSpanRatioBandAgainstBaseline,
  assertTierSourceInvariance,
  assertTriSweepAgainstBaseline,
  assertWhorlBandAgainstBaseline,
  loadBambooBaseline,
  validateBambooBaselineSchema,
} from '../../../support/procedural-tree/bambooFamilyHarness';
import type { BambooTotalsBySlot } from '../../../support/procedural-tree/bambooFamilyHarness';

const ASSET_ID = 'asset_bamboo_moso';
const MEMBER = 'moso';
const ALL_TIERS = ['high', 'mid', 'low', 'canopy'] as const;
type MosoTier = (typeof ALL_TIERS)[number];

// ── 真实构建缓存（32 组合横扫全文件复用；afterAll 统一 dispose）──────────────
const built: MosoGeometryResult[] = [];
const cache = new Map<string, MosoGeometryResult>();

function tierBuild(slot: number, tier: MosoTier): MosoGeometryResult {
  const key = `${slot}/${tier}`;
  let r = cache.get(key);
  if (!r) {
    const profile = MOSO_SHAPE_PROFILES[slot]!;
    r =
      tier === 'canopy'
        ? buildMosoCanopyGeometry(mulberry32(morphSeedOf(ASSET_ID, slot)), profile)
        : buildMosoGeometry(mulberry32(morphSeedOf(ASSET_ID, slot)), profile, tier);
    cache.set(key, r);
    built.push(r);
  }
  return r;
}

const entryBuilt: InstanceSource[] = [];
function entryBuild(params?: Parameters<typeof build>[0]): InstanceSource {
  const source = build(params);
  entryBuilt.push(source);
  return source;
}

afterAll(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
  for (const s of entryBuilt.splice(0)) {
    s.geometry.dispose();
    const materials = Array.isArray(s.material) ? s.material : [s.material];
    for (const m of materials) m.dispose();
    s.customDepthMaterial?.dispose();
  }
});

/** 8 槽四档 totals 收集（绿对照数据） */
function collectTotals(): BambooTotalsBySlot {
  const totals: BambooTotalsBySlot = {};
  for (let slot = 0; slot < 8; slot++) {
    const r = { high: tierBuild(slot, 'high'), mid: tierBuild(slot, 'mid'), low: tierBuild(slot, 'low'), canopy: tierBuild(slot, 'canopy') };
    totals[String(slot)] = {
      high: r.high.stats.totalTriangles,
      mid: r.mid.stats.totalTriangles,
      low: r.low.stats.totalTriangles,
      canopy: r.canopy.stats.totalTriangles,
    };
  }
  return totals;
}

/** totals 深克隆（变异红例专用——不污染缓存绿数据） */
function cloneTotals(totals: BambooTotalsBySlot): BambooTotalsBySlot {
  const out: BambooTotalsBySlot = {};
  for (const [slot, row] of Object.entries(totals)) out[slot] = { ...row };
  return out;
}

/** 数组逐位相等（双卡恒等绿对照的粘合比较面） */
function arraysEqual(a: ArrayLike<number>, b: ArrayLike<number>): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

describe('判别力锁 —— 第一类：数值带变异（绿对照先行）', () => {
  it('绿对照：真实 32 组合（8 槽 × 四档）totals 过 ①（预算带 + 实测带沿精确锁 + Low/Canopy 恒值 + meta）', () => {
    const totals = collectTotals();
    assertTriSweepAgainstBaseline(MEMBER, totals, loadBambooBaseline().triSweep.members[MEMBER]!.metaTriangleCount!);
  }, 240000);

  it('红：High 越预算上限 8001（lod-spec §5.2 竹类行硬上限）', () => {
    const mutated = cloneTotals(collectTotals());
    mutated['3']!.high = 8001;
    expect(() => assertTriSweepAgainstBaseline(MEMBER, mutated)).toThrow('超家族预算行');
  }, 240000);

  it('红：Mid 越预算下界 1999（全带断言——下限防省面观感塌方）', () => {
    const mutated = cloneTotals(collectTotals());
    mutated['3']!.mid = 1999;
    expect(() => assertTriSweepAgainstBaseline(MEMBER, mutated)).toThrow('Mid 总面 1999 超家族预算行');
  }, 240000);

  it('红：High 实测带沿失配（slot-0 → 7069：带内检查 + min 带沿 ≠ 7070 双红位）', () => {
    const mutated = cloneTotals(collectTotals());
    mutated['0']!.high = 7069;
    expect(() => assertTriSweepAgainstBaseline(MEMBER, mutated)).toThrow('越实测带');
  }, 240000);

  it('红：Canopy 跨槽恒值破坏（slot-5 → 181 ≠ 180——独立 canopy 通道恒值）', () => {
    const mutated = cloneTotals(collectTotals());
    mutated['5']!.canopy = 181;
    expect(() => assertTriSweepAgainstBaseline(MEMBER, mutated)).toThrow('≠ 跨槽恒值 180');
  }, 240000);

  it('红：canopy 通道账目变异（shellCards 21——守恒红线：total ≠ culmLines + shellCards）', () => {
    const r = tierBuild(0, 'canopy');
    expect(() => assertCanopyChannelAgainstBaseline(MEMBER, { total: r.stats.totalTriangles, culmLines: r.stats.culmTriangles, shellCards: r.stats.cardTriangles + 1 })).toThrow('账目不守恒');
  }, 120000);

  it('红：rng 数值锁 3634（全组合同值但 ≠ 基线记档——Baseline↔代码对账失配）', () => {
    expect(() => assertRngLedgerAgainstBaseline(MEMBER, { '0/high': 3634, '0/mid': 3634 })).toThrow('≠ 基线记档 3635');
  });
});

describe('判别力锁 —— 第二类：恒等性破坏（绿对照先行）', () => {
  it('绿对照：真实 rng 计数注入（slot-0 四档）全恒等过 ②', () => {
    const counts: Record<string, number> = {};
    for (const tier of ALL_TIERS) {
      const stream = mulberry32(morphSeedOf(ASSET_ID, 0));
      let n = 0;
      const rng = (): number => (n++, stream());
      if (tier === 'canopy') buildMosoCanopyGeometry(rng, MOSO_SLOT0_PROFILE);
      else buildMosoGeometry(rng, MOSO_SLOT0_PROFILE, tier);
      counts[`0/${tier}`] = n;
    }
    assertRngLedgerAgainstBaseline(MEMBER, counts);
  }, 120000);

  it('红：rng 单组合 3634（档位只改发射不进 rng——破恒等即随机流重排）', () => {
    expect(() => assertRngLedgerAgainstBaseline(MEMBER, { '0/high': 3635, '0/mid': 3635, '0/low': 3634 })).toThrow('全组合应恒等');
  });

  it('绿对照：真实 8 槽 profile 组过 ④（结构计数/身份类全等 + 槽差异 ⊆ 家族连续白名单）', () => {
    assertProfileSlotUniformity(MEMBER, MOSO_SHAPE_PROFILES);
  });

  it('红：结构计数类槽间差异（slot-1 nodeCount 61——伪差异禁止）', () => {
    const mutated = [...MOSO_SHAPE_PROFILES];
    mutated[1] = { ...mutated[1]!, nodeCount: 61 };
    expect(() => assertProfileSlotUniformity(MEMBER, mutated)).toThrow('nodeCount');
  });

  it('红：全等复制槽（slot-1 ≡ slot-0——连续形态参数承担槽差异）', () => {
    const mutated = [...MOSO_SHAPE_PROFILES];
    mutated[1] = MOSO_SLOT0_PROFILE;
    expect(() => assertProfileSlotUniformity(MEMBER, mutated)).toThrow('应有真实差异');
  });

  it('绿对照：入口 build 双卡（default ∥ powder）几何逐位恒等过 ＋assertDualCard', () => {
    const d = entryBuild({ preset: 'default' } as Parameters<typeof build>[0]);
    const p = entryBuild({ preset: 'powder' } as Parameters<typeof build>[0]);
    const attrs = ['position', 'uv', 'aLeafRand', 'aBend'] as const;
    const identical = attrs.every((name) => arraysEqual(d.geometry.getAttribute(name).array as ArrayLike<number>, p.geometry.getAttribute(name).array as ArrayLike<number>));
    assertDualCardAgainstBaseline(MEMBER, { positionsIdentical: identical, fingerprintsIdentical: identical, metaPresetSplitsGeometry: undefined });
  }, 120000);

  it('红：双卡几何恒等破坏（positionsIdentical false——伪色层路由）', () => {
    expect(() => assertDualCardAgainstBaseline(MEMBER, { positionsIdentical: false, metaPresetSplitsGeometry: undefined })).toThrow('应逐位恒等');
  });

  it('红：presetSplitsGeometry 声明位违约（meta 声明 true——缺省 = 色不进几何）', () => {
    expect(() => assertDualCardAgainstBaseline(MEMBER, { positionsIdentical: true, metaPresetSplitsGeometry: true })).toThrow('presetSplitsGeometry 应不声明');
  });

  it('绿对照：slot-0 四档真实 stats 同骨架过 ⑦（标量组/internodes/axis 逐位同源）', () => {
    const tiers = {
      high: tierBuild(0, 'high').stats,
      mid: tierBuild(0, 'mid').stats,
      low: tierBuild(0, 'low').stats,
      canopy: tierBuild(0, 'canopy').stats,
    };
    assertTierSourceInvariance(MEMBER, tiers);
  }, 120000);

  it('红：档间同源破坏（mid totalHeight +0.1——同 rng 流同骨架）', () => {
    const tiers = {
      high: tierBuild(0, 'high').stats,
      mid: { ...tierBuild(0, 'mid').stats, totalHeight: tierBuild(0, 'mid').stats.totalHeight + 0.1 },
      low: tierBuild(0, 'low').stats,
      canopy: tierBuild(0, 'canopy').stats,
    };
    expect(() => assertTierSourceInvariance(MEMBER, tiers)).toThrow('主秆涌现高');
  }, 120000);

  it('绿对照：缓存外同 seed 双建逐位相等过 ＋assertBuildDeterminism', () => {
    const a = buildMosoGeometry(mulberry32(morphSeedOf(ASSET_ID, 0)), MOSO_SLOT0_PROFILE, 'mid');
    const b = buildMosoGeometry(mulberry32(morphSeedOf(ASSET_ID, 0)), MOSO_SLOT0_PROFILE, 'mid');
    built.push(a, b);
    const attrsOf = (r: MosoGeometryResult): Record<string, ArrayLike<number>> => {
      const out: Record<string, ArrayLike<number>> = {};
      for (const name of ['position', 'normal', 'uv', 'aLeafRand', 'aBend'] as const) out[name] = r.geometry.getAttribute(name).array as ArrayLike<number>;
      return out;
    };
    assertBuildDeterminism(MEMBER, { attrArrays: attrsOf(a), stats: a.stats }, { attrArrays: attrsOf(b), stats: b.stats });
  }, 120000);

  it('红：确定性破坏（第二次构建 position 首位变异——逐位相等违约）', () => {
    const a = buildMosoGeometry(mulberry32(morphSeedOf(ASSET_ID, 0)), MOSO_SLOT0_PROFILE, 'mid');
    const b = buildMosoGeometry(mulberry32(morphSeedOf(ASSET_ID, 0)), MOSO_SLOT0_PROFILE, 'mid');
    built.push(a, b);
    const arr = b.geometry.getAttribute('position').array as Float32Array;
    arr[0] = (arr[0] ?? 0) + 0.5;
    expect(() =>
      assertBuildDeterminism(MEMBER, { attrArrays: { position: a.geometry.getAttribute('position').array }, stats: a.stats }, { attrArrays: { position: arr }, stats: b.stats }),
    ).toThrow('不逐位相等');
  }, 120000);
});

describe('判别力锁 —— 第三类：规则违背（绿对照先行）', () => {
  it('绿对照：真实枝盘数（8 槽全秆）⊆ 涌现带 ⊆ Spec 锚带过 ③', () => {
    const counts: number[] = [];
    for (let slot = 0; slot < 8; slot++) for (const culm of tierBuild(slot, 'high').stats.culms) counts.push(culm.whorlCount);
    assertWhorlBandAgainstBaseline(MEMBER, counts);
  }, 240000);

  it('红：枝盘 31 越涌现带下沿（枝下高比 × 节数结构性涌现）', () => {
    expect(() => assertWhorlBandAgainstBaseline(MEMBER, [32, 31, 38])).toThrow('越涌现带');
  });

  it('红：枝盘 44 越涌现带上沿（moso 涌现带 ⊂ Spec 锚带——带检先红）', () => {
    expect(() => assertWhorlBandAgainstBaseline(MEMBER, [32, 44])).toThrow('越涌现带 [32, 38]');
  });

  it('绿对照：slot-0 四档真实 spans 比率带过 ⑧（y 共带 + xz 分档带）', () => {
    const spanOf = (r: MosoGeometryResult): { y: number; xz: number } => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return { y: b.max.y - b.min.y, xz: Math.max(b.max.x - b.min.x, b.max.z - b.min.z) };
    };
    assertSpanRatioBandAgainstBaseline(MEMBER, {
      high: spanOf(tierBuild(0, 'high')),
      mid: spanOf(tierBuild(0, 'mid')),
      low: spanOf(tierBuild(0, 'low')),
      canopy: spanOf(tierBuild(0, 'canopy')),
    });
  }, 120000);

  it('红：low xz 比 0.70 越带（连续管 + 梢团代表域）', () => {
    const high = tierBuild(0, 'high');
    high.geometry.computeBoundingBox();
    const hb = high.geometry.boundingBox!;
    const highXz = Math.max(hb.max.x - hb.min.x, hb.max.z - hb.min.z);
    const spans = {
      high: { y: hb.max.y - hb.min.y, xz: highXz },
      mid: { y: hb.max.y - hb.min.y, xz: highXz },
      low: { y: hb.max.y - hb.min.y, xz: highXz * 0.7 },
      canopy: { y: hb.max.y - hb.min.y, xz: highXz * 1.1 },
    };
    expect(() => assertSpanRatioBandAgainstBaseline(MEMBER, spans)).toThrow('low xz 比 0.7000 超带');
  }, 120000);

  it('绿对照：真实 8 槽 bbox 过 ⑨（绝对米制成员带）', () => {
    const bboxBySlot: Record<string, { h: number; w: number }> = {};
    for (let slot = 0; slot < 8; slot++) {
      const r = tierBuild(slot, 'high');
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      bboxBySlot[String(slot)] = { h: b.max.y - b.min.y, w: Math.max(b.max.x - b.min.x, b.max.z - b.min.z) };
    }
    assertBboxBandAgainstBaseline(MEMBER, bboxBySlot);
  }, 240000);

  it('绿对照：真实 culms A5 节间不变量过 ⑤（Σ = 涌现秆高 + 峰位窗 + 三段序）', () => {
    const culms = [...tierBuild(0, 'high').stats.culms, ...tierBuild(5, 'high').stats.culms];
    assertInternodeInvariants(MEMBER, culms, MOSO_SLOT0_PROFILE.nodeCount, MOSO_SLOT0_PROFILE.internode.internodePeakPos);
  }, 120000);

  it('红：Σ节间 ≠ 涌现秆高（归一缩放恒等破坏——曲线与体量解耦失配）', () => {
    const culms = tierBuild(0, 'high').stats.culms.map((c) => ({ ...c, internodes: c.internodes.map((v) => v * 1.01) }));
    expect(() => assertInternodeInvariants(MEMBER, culms, MOSO_SLOT0_PROFILE.nodeCount, MOSO_SLOT0_PROFILE.internode.internodePeakPos)).toThrow('归一缩放恒等破坏');
  }, 120000);

  it('红：三段序破坏（梢段均长抬升越中段——基密-中长-梢短身份序）', () => {
    const mutated = tierBuild(0, 'high').stats.culms.map((c) => {
      const ins = [...c.internodes];
      for (let i = 54; i < ins.length; i++) ins[i] = ins[i]! * 3;
      return { ...c, internodes: ins };
    });
    expect(() => assertInternodeInvariants(MEMBER, mutated, MOSO_SLOT0_PROFILE.nodeCount, MOSO_SLOT0_PROFILE.internode.internodePeakPos)).toThrow();
  }, 120000);

  it('绿对照：真实 culms rank 配对过 ⑥（高秆配粗径）', () => {
    assertHeightDiameterRankPair(MEMBER, tierBuild(0, 'high').stats.culms);
  }, 120000);

  it('红：rank 配对破坏（细高秆 + 粗矮秆并列——正相关违约）', () => {
    const culms = tierBuild(0, 'high').stats.culms;
    const mutated = culms.map((c) => ({ height: c.height, diameter: c.diameter }));
    const sorted = [...mutated].sort((a, b) => a.height - b.height);
    const lo = sorted[0]!;
    const hi = sorted[sorted.length - 1]!;
    lo.diameter = hi.diameter + 0.05; // 最矮秆配最粗径 + 反超最高秆
    hi.diameter = Math.max(0.01, hi.diameter - 0.05);
    expect(() => assertHeightDiameterRankPair(MEMBER, mutated)).toThrow('正相关');
  }, 120000);

  it('绿对照：真实 presets [default, powder] 过 ＋assertPresets', () => {
    assertPresetsAgainstBaseline(MEMBER, ['default', 'powder']);
  });

  it('红：default 不居首（DEFAULT_COLOR_PRESET_ID 语义位）', () => {
    expect(() => assertPresetsAgainstBaseline(MEMBER, ['powder', 'default'])).toThrow('default 卡应居首');
  });

  it('绿对照：slot-0 high 真实组装结构过 ＋assertClumpAssemblyHealth（恰 2 组 + 组账守恒 + minY 精确 0）', () => {
    const r = tierBuild(0, 'high');
    r.geometry.computeBoundingBox();
    assertClumpAssemblyHealth({
      tag: 'slot-0 high',
      groupCount: r.geometry.groups.length,
      group0MaterialIndex: r.geometry.groups[0]!.materialIndex,
      group1MaterialIndex: r.geometry.groups[1]!.materialIndex,
      group0Tris: r.geometry.groups[0]!.count / 3,
      group1Tris: r.geometry.groups[1]!.count / 3,
      positionCount: r.geometry.getAttribute('position').count,
      culmTriangles: r.stats.culmTriangles,
      cardTriangles: r.stats.cardTriangles,
      totalTriangles: r.stats.totalTriangles,
      minY: r.geometry.boundingBox!.min.y,
    });
  }, 120000);

  it('红：组装结构破坏（3 组——D15 免组膨胀）', () => {
    const r = tierBuild(0, 'high');
    r.geometry.computeBoundingBox();
    expect(() =>
      assertClumpAssemblyHealth({
        tag: 'slot-0 high 变异',
        groupCount: 3,
        group0MaterialIndex: r.geometry.groups[0]!.materialIndex,
        group1MaterialIndex: r.geometry.groups[1]!.materialIndex,
        group0Tris: r.geometry.groups[0]!.count / 3,
        group1Tris: r.geometry.groups[1]!.count / 3,
        positionCount: r.geometry.getAttribute('position').count,
        culmTriangles: r.stats.culmTriangles,
        cardTriangles: r.stats.cardTriangles,
        totalTriangles: r.stats.totalTriangles,
        minY: r.geometry.boundingBox!.min.y,
      }),
    ).toThrow('应恰 2 组');
  }, 120000);
});

describe('判别力锁 —— 第四类：结构缺失·schema 破坏（绿对照先行）', () => {
  it('绿对照：在盘基线 schema 完整（loadBambooBaseline 校验通过且不抛）', () => {
    expect(loadBambooBaseline().members).toContain(MEMBER);
  });

  it('红：totals 半表结构（7 键缺槽——结构缺失）', () => {
    const mutated = cloneTotals(collectTotals());
    delete mutated['7'];
    expect(() => assertTriSweepAgainstBaseline(MEMBER, mutated)).toThrow('8 键实测');
  }, 240000);

  it('红：rng 计数表空（结构缺失）', () => {
    expect(() => assertRngLedgerAgainstBaseline(MEMBER, {})).toThrow('应非空');
  });

  it('红：profiles 单元素（槽结构不完整）', () => {
    expect(() => assertProfileSlotUniformity(MEMBER, [MOSO_SLOT0_PROFILE])).toThrow('≥2 槽');
  });

  it('红：schema 破坏——删 triSweep 成员行（成员行完整性校验——期望数据损坏即红）', () => {
    const bad = structuredClone(baselineJson);
    delete (bad as { triSweep: { members: Record<string, unknown> } }).triSweep.members[MEMBER];
    expect(() => validateBambooBaselineSchema(bad)).toThrow('triSweep.members.moso');
  });

  it('红：schema 破坏——familyContinuousKeys 空数组（家族白名单缺失）', () => {
    const bad = structuredClone(baselineJson) as { profileUniformity: { familyContinuousKeys: string[] } };
    bad.profileUniformity.familyContinuousKeys = [];
    expect(() => validateBambooBaselineSchema(bad)).toThrow('familyContinuousKeys');
  });

  it('红：schema 破坏——budgetRow.canopy.max 缺失（竹族四档带不完整）', () => {
    const bad = structuredClone(baselineJson) as { budgetRow: Record<string, { max?: number }> };
    delete bad.budgetRow.canopy!.max;
    expect(() => validateBambooBaselineSchema(bad)).toThrow('budgetRow.canopy.max');
  });
});
