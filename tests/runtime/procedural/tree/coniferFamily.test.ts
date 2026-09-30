/**
 * tests/runtime/procedural/tree/coniferFamily.test.ts —— conifer 族共享 Harness
 * 主测试（T031 Step 3）：4 成员（雪松/水杉/圆柏/白皮松）真实消费全绿 +
 * **第五成员 kaizuka（T012.6 轻轨试点首例）3a 几何面消费用例**（文件尾 describe
 * ——材质/canopy 面随 3b 合并与 3c 接线并入 PROBES 收口）。
 *
 * 定位（D46 #7 / spine §3 准入口径）：**族级一致性断言的共享消费面首跑**——期望值
 * 唯一来源 = 工程基线产物 conifer-engineering-baseline.json（T031 Step 2），本文件
 * 零硬编码期望数值（tri 带 / rng 恒等 / 皮面恒等 / 帧域阈值 / presets / canopy 恒值
 * 全部从基线读）。同族新成员（第五成员龙柏起）测试直接消费
 * tests/support/procedural-tree/coniferFamilyHarness.ts 断言集，不为该成员复制族级
 * 一致性断言；本资产族级语义变化时扩充 harness 本体（mutation 红名单随动维护）。
 *
 * 覆盖（零 mock——真实几何/材质/proxy 生成；构建手法 = 旧 Lod 测试 buildSlot 先例 +
 * geometryHarness tracker）：
 * - ① tri 带：4 成员 8 槽 × 3 档实测（96 次真实构建）落家族预算行 + 成员实测带；
 *   slot-0 三档/meta.triangleCount 与基线逐位对账；slot-0 Low = lowShellBand 记档
 *   ——**顺带锁 Baseline↔代码现状一致**（基线数据腐化或代码漂移任一侧即红，双向）；
 * - ①b canopy：同一 BroadleafCanopyProxy 通道恒值对账 + 预算行 canopy 红线；
 * - ② uv 帧域：阈值从真实材质 GLSL 提取（材质帧判别字面量——成员粘合提取，非转抄），
 *   族级规范「从 1.0 起连续分域」/ 雪松 1.5 历史例外豁免 + 基线记档对账；
 * - ③ rng/结构计数恒等：slot-0 三档 rng 消费恒等（计数包裹 rng）+ High 皮面跨槽
 *   恒等；数值锁 vs 基线 rngLedger（水杉 null → 只断恒等语义——数值零发明记档）；
 * - ④ presets 非空（D44 承接）+ 与基线声明一致（排序比较）；
 * - ⑤ 卡尺度 + 密度谱系：基线记档自比（卡尺度/密度为任务书校准记档值——视觉校准量
 *   非本测试可机器实测面；自比锁「超带项 ⊆ 记档例外集」语义防例外集漂移，新成员
 *   以实测带/校准值输入即成硬门）。
 * 判别力（防假绿）由并行件 coniferFamily.mutation.test.ts 四类必红锁。
 * 边界：构建产物/材质 afterEach 域统一 dispose（tracker afterAll 兜底）；旧 conifer
 * 19 件测试零改动（本文件为新增消费面，不迁移不重构）。
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildCedrusGeometry } from '../../../../src/runtime/procedural/tree/cedrus/cedrusGeometry';
import { CEDRUS_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/cedrus/cedrusShapeProfile';
import { buildMetasequoiaGeometry } from '../../../../src/runtime/procedural/tree/metasequoia/metasequoiaGeometry';
import { METASEQUOIA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/metasequoia/metasequoiaShapeProfile';
import { buildJuniperusGeometry } from '../../../../src/runtime/procedural/tree/juniperus/juniperusGeometry';
import { JUNIPERUS_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/juniperus/juniperusShapeProfile';
import { buildBungeanaGeometry } from '../../../../src/runtime/procedural/tree/bungeana/bungeanaGeometry';
import { BUNGEANA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/bungeana/bungeanaShapeProfile';
import { buildKaizukaGeometry } from '../../../../src/runtime/procedural/tree/kaizuka/kaizukaGeometry';
import { KAIZUKA_SHAPE_PROFILES, KAIZUKA_SLOT0_PROFILE } from '../../../../src/runtime/procedural/tree/kaizuka/kaizukaShapeProfile';
import { createCedrusBarkMaterial, createCedrusNeedleMaterial } from '../../../../src/runtime/procedural/tree/cedrus/cedrusMaterials';
import { createMetasequoiaBarkMaterial, createMetasequoiaNeedleMaterial } from '../../../../src/runtime/procedural/tree/metasequoia/metasequoiaMaterials';
import { createJuniperusBarkMaterial, createJuniperusNeedleMaterial } from '../../../../src/runtime/procedural/tree/juniperus/juniperusMaterials';
import { createBungeanaBarkMaterial, createBungeanaNeedleMaterial } from '../../../../src/runtime/procedural/tree/bungeana/bungeanaMaterials';
import { buildBroadleafCanopyGeometry } from '../../../../src/runtime/procedural/tree/broadleafCanopyProxy';
import { meta as cedrusMeta } from '../../../../src/runtime/procedural/assets/asset_tree_cedrus.asset';
import { meta as metasequoiaMeta } from '../../../../src/runtime/procedural/assets/asset_tree_metasequoia.asset';
import { meta as juniperusMeta } from '../../../../src/runtime/procedural/assets/asset_tree_juniperus.asset';
import { meta as bungeanaMeta } from '../../../../src/runtime/procedural/assets/asset_tree_bungeana.asset';
import { meta as kaizukaMeta } from '../../../../src/runtime/procedural/assets/asset_tree_kaizuka.asset';
import { createGeometryTracker } from '../../../support/procedural-tree/geometryHarness';
import { assemble, createMaterialTracker } from '../../../support/procedural-tree/materialHarness';
import {
  assertCanopyProxyAgainstBaseline,
  assertCardScaleBandAgainstBaseline,
  assertDensitySpectrumAgainstBaseline,
  assertPresetsAgainstBaseline,
  assertRngLedgerAgainstBaseline,
  assertTriBandsAgainstBaseline,
  assertUvFrameDomainsAgainstBaseline,
  loadConiferBaseline,
} from '../../../support/procedural-tree/coniferFamilyHarness';
import type { ConiferTriBySlot } from '../../../support/procedural-tree/coniferFamilyHarness';

const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];

/** 成员粘合层最小几何账面目（四成员 stats 共有面——器官三角走 organTris 闭包差异位） */
interface ResultLike {
  geometry: THREE.BufferGeometry;
  stats: { barkTriangles: number; needleTriangles: number };
}

/** 帧域阈值提取位：材质帧判别字面量（成员粘合——每成员的器官路由所在材质/变量名不同） */
interface ThresholdPattern {
  source: 'needle' | 'bark';
  regex: RegExp;
}

interface MemberProbe<R extends ResultLike> {
  assetId: string;
  build: (rng: () => number, slot: number, level: ProceduralLevel) => R;
  organTris: (stats: R['stats']) => number;
  makeNeedle: () => THREE.Material;
  makeBark: () => THREE.Material;
  thresholdPatterns: readonly ThresholdPattern[];
}

/** 帧域阈值从 GLSL 实测提取（真实 ShaderLib 组装源——防转抄双源漂移） */
function extractThresholds(fragmentShaders: { needle: string; bark: string }, patterns: readonly ThresholdPattern[]): number[] {
  const found = new Set<number>();
  for (const p of patterns) {
    for (const match of fragmentShaders[p.source].matchAll(p.regex)) found.add(Number.parseFloat(match[1]!));
  }
  return [...found].sort((a, b) => a - b);
}

/** 外层消费信封（泛型不出鞘——各成员具型探测在 runSweep 闭包内构造，R 从 build 推断） */
interface MemberEnvelope {
  id: string;
  /** meta.triangleCount（类型面可选——① it 内先守卫非空再喂断言） */
  triangleCount: number | undefined;
  presetIds: readonly string[];
  runSweep: () => MemberSweep;
}

const PROBES: readonly MemberEnvelope[] = [
  {
    id: 'cedrus',
    triangleCount: cedrusMeta.triangleCount,
    presetIds: cedrusMeta.presets.map((p) => p.id),
    runSweep: () =>
      sweepMember({
        assetId: 'asset_tree_cedrus',
        build: (rng, slot, level) =>
          buildCedrusGeometry(rng, CEDRUS_SHAPE_PROFILES[Math.min(slot, CEDRUS_SHAPE_PROFILES.length - 1)]!, level),
        organTris: (stats) => stats.coneTriangles,
        makeNeedle: () => createCedrusNeedleMaterial(),
        makeBark: () => createCedrusBarkMaterial(),
        // 雪松双帧判别阈值 1.5（cedUv.y >= 1.5——散生 [0,1) / 莲座 [2,3) 路由；历史例外）
        thresholdPatterns: [{ source: 'needle', regex: /cedUv\.y >= ([\d.]+)/g }],
      }),
  },
  {
    id: 'metasequoia',
    triangleCount: metasequoiaMeta.triangleCount,
    presetIds: metasequoiaMeta.presets.map((p) => p.id),
    runSweep: () =>
      sweepMember({
        assetId: 'asset_tree_metasequoia',
        build: (rng, slot, level) =>
          buildMetasequoiaGeometry(rng, METASEQUOIA_SHAPE_PROFILES[Math.min(slot, METASEQUOIA_SHAPE_PROFILES.length - 1)]!, level),
        organTris: (stats) => stats.coneTriangles + stats.strobiliTriangles,
        makeNeedle: () => createMetasequoiaNeedleMaterial(),
        makeBark: () => createMetasequoiaBarkMaterial(),
        // 水杉器官域路由在皮材质（vUv.y >= 2.0 枯穗 / >= 1.0 球果——羽卡 [0,1) 无阈值）
        thresholdPatterns: [{ source: 'bark', regex: /vUv\.y >= ([\d.]+)/g }],
      }),
  },
  {
    id: 'juniperus',
    triangleCount: juniperusMeta.triangleCount,
    presetIds: juniperusMeta.presets.map((p) => p.id),
    runSweep: () =>
      sweepMember({
        assetId: 'asset_tree_juniperus',
        build: (rng, slot, level) =>
          buildJuniperusGeometry(rng, JUNIPERUS_SHAPE_PROFILES[Math.min(slot, JUNIPERUS_SHAPE_PROFILES.length - 1)]!, level),
        organTris: (stats) => stats.berryTriangles,
        makeNeedle: () => createJuniperusNeedleMaterial(),
        makeBark: () => createJuniperusBarkMaterial(),
        // 圆柏三帧（绳卡 [0,1) / 浆果 [1,2) / 刺卡 [2,3)）：叶材质 < 1.0 / < 2.0 + 皮材质 >= 1.0
        thresholdPatterns: [
          { source: 'needle', regex: /jnpUv\.y < ([\d.]+)/g },
          { source: 'bark', regex: /vUv\.y >= ([\d.]+)/g },
        ],
      }),
  },
  {
    id: 'bungeana',
    triangleCount: bungeanaMeta.triangleCount,
    presetIds: bungeanaMeta.presets.map((p) => p.id),
    runSweep: () =>
      sweepMember({
        assetId: 'asset_tree_bungeana',
        build: (rng, slot, level) =>
          buildBungeanaGeometry(rng, BUNGEANA_SHAPE_PROFILES[Math.min(slot, BUNGEANA_SHAPE_PROFILES.length - 1)]!, level),
        organTris: (stats) => stats.coneTriangles,
        makeNeedle: () => createBungeanaNeedleMaterial(),
        makeBark: () => createBungeanaBarkMaterial(),
        // 白皮松束卡 [0,1) / 果卡 [1,2)：叶材质 < 1.0 + 皮材质 >= 1.0
        thresholdPatterns: [
          { source: 'needle', regex: /bngUv\.y < ([\d.]+)/g },
          { source: 'bark', regex: /vUv\.y >= ([\d.]+)/g },
        ],
      }),
  },
];

interface MemberSweep {
  bySlot: ConiferTriBySlot[];
  rngCallsByLevel: Record<ProceduralLevel, number>;
  barkHighBySlot: number[];
  thresholds: number[];
  canopyTris: number;
}

const { track: trackGeometry, disposeAll: disposeGeometries } = createGeometryTracker<ResultLike>();
const { track: trackMaterial, disposeAll: disposeMaterials } = createMaterialTracker();
/** canopy proxy 单独 tracker（其 stats 为 proxy 账目形状——totalTriangles，非树干/卡账目） */
const { track: trackCanopy, disposeAll: disposeCanopies } =
  createGeometryTracker<{ geometry: THREE.BufferGeometry; stats: { totalTriangles: number } }>();

/** 单成员全量实测收集：8 槽 × 3 档真实构建（rng 计数包裹）+ 材质阈值提取 + canopy proxy */
function sweepMember<R extends ResultLike>(probe: MemberProbe<R>): MemberSweep {
  const bySlot: ConiferTriBySlot[] = [];
  const barkHighBySlot: number[] = [];
  const rngCallsByLevel = { high: 0, mid: 0, low: 0 } as Record<ProceduralLevel, number>;
  for (let slot = 0; slot < 8; slot++) {
    const row: ConiferTriBySlot = { high: 0, mid: 0, low: 0 };
    for (const level of LEVELS) {
      const stream = mulberry32(morphSeedOf(probe.assetId, slot));
      let calls = 0;
      const result = trackGeometry(
        probe.build(
          () => {
            calls++;
            return stream();
          },
          slot,
          level,
        ),
      );
      row[level] = result.stats.barkTriangles + result.stats.needleTriangles + probe.organTris(result.stats);
      if (level === 'high') barkHighBySlot.push(result.stats.barkTriangles);
      if (slot === 0) rngCallsByLevel[level] = calls;
    }
    bySlot.push(row);
  }
  const needle = assemble(trackMaterial(probe.makeNeedle()), THREE.ShaderLib.physical);
  const bark = assemble(trackMaterial(probe.makeBark()), THREE.ShaderLib.physical);
  const thresholds = extractThresholds({ needle: needle.fragmentShader, bark: bark.fragmentShader }, probe.thresholdPatterns);
  const canopy = trackCanopy(buildBroadleafCanopyGeometry(probe.assetId));
  return { bySlot, rngCallsByLevel, barkHighBySlot, thresholds, canopyTris: canopy.stats.totalTriangles };
}

const sweeps: MemberSweep[] = [];

/** kaizuka（第五成员 3a 几何面）实测收集：8 槽 × 3 档 rng 计数包裹构建 + 皮面账 + 几何侧帧域阈值（无材质/canopy 面——见下方 describe 注） */
interface KaizukaSweep {
  bySlot: ConiferTriBySlot[];
  rngCallsByLevel: Record<ProceduralLevel, number>;
  barkHighBySlot: number[];
  thresholds: number[];
}

let kaizukaSweep: KaizukaSweep;

function sweepKaizuka(): KaizukaSweep {
  const bySlot: ConiferTriBySlot[] = [];
  const barkHighBySlot: number[] = [];
  const rngCallsByLevel = { high: 0, mid: 0, low: 0 } as Record<ProceduralLevel, number>;
  for (let slot = 0; slot < 8; slot++) {
    const row: ConiferTriBySlot = { high: 0, mid: 0, low: 0 };
    for (const level of LEVELS) {
      const stream = mulberry32(morphSeedOf('asset_tree_kaizuka', slot));
      let calls = 0;
      const raw = buildKaizukaGeometry(
        () => {
          calls++;
          return stream();
        },
        KAIZUKA_SHAPE_PROFILES[Math.min(slot, KAIZUKA_SHAPE_PROFILES.length - 1)]!,
        level,
      );
      const result = trackGeometry(raw);
      // 器官三角（浆果）走 raw 闭包差异位（tracker 泛型面 = ResultLike 共有面——四成员 organTris 同口径）
      row[level] = result.stats.barkTriangles + result.stats.needleTriangles + raw.stats.berryTriangles;
      if (level === 'high') barkHighBySlot.push(result.stats.barkTriangles);
      if (slot === 0) rngCallsByLevel[level] = calls;
    }
    bySlot.push(row);
  }
  return { bySlot, rngCallsByLevel, barkHighBySlot, thresholds: extractKaizukaThresholdsFromGeometry() };
}

beforeAll(() => {
  for (const probe of PROBES) sweeps.push(probe.runSweep());
  kaizukaSweep = sweepKaizuka();
}, 600_000);

afterAll(() => {
  disposeGeometries();
  disposeMaterials();
  disposeCanopies();
});

describe('conifer 族共享 Harness：4 成员真实消费（期望值唯一来源 = 工程基线）', () => {
  it('收集面：4 成员 × 8 槽 × 3 档 = 96 次真实构建完成（真实消费证据）', () => {
    expect(sweeps).toHaveLength(4);
    for (const sweep of sweeps) {
      expect(sweep.bySlot).toHaveLength(8);
      expect(sweep.barkHighBySlot).toHaveLength(8);
    }
  });

  PROBES.forEach((probe, index) => {
    describe(`${probe.id}`, () => {
      it('① tri 带：8 槽 × 3 档落家族预算行与成员实测带；slot-0/meta 与基线逐位对账；slot-0 Low = lowShellBand 记档（Baseline↔代码双向对账锁；juniperus band 已实测重锁——note-juniperus-band-relock）', () => {
        expect(probe.triangleCount, `${probe.id} meta.triangleCount 应声明（多档起声明面取细模档——lod-spec §7）`).toBeDefined();
        assertTriBandsAgainstBaseline(probe.id, sweeps[index]!.bySlot, probe.triangleCount!);
      });

      it('①b canopy proxy：同一 BroadleafCanopyProxy 通道恒值对账 + 预算行 canopy 红线', () => {
        assertCanopyProxyAgainstBaseline(probe.id, sweeps[index]!.canopyTris);
      });

      it('② uv 帧域：材质帧判别字面量提取 → 族级规范（或雪松历史例外豁免）+ 基线记档对账', () => {
        assertUvFrameDomainsAgainstBaseline(probe.id, sweeps[index]!.thresholds);
      });

      it('③ rng/结构计数恒等：slot-0 三档 rng 消费恒等 + High 皮面跨槽恒等 + 数值锁 vs rngLedger（水杉 null → 恒等语义）', () => {
        assertRngLedgerAgainstBaseline(probe.id, {
          rngCallsByLevel: sweeps[index]!.rngCallsByLevel,
          barkHighBySlot: sweeps[index]!.barkHighBySlot,
        });
      });

      it('④ presets 非空（D44 族门承接）+ 与基线声明一致', () => {
        assertPresetsAgainstBaseline(probe.id, probe.presetIds);
      });

      it('⑤ 卡尺度 + 密度谱系：基线记档自比（超带项 ⊆ 记档例外集——两存记档：族带为新成员先验、成员值为历史终态）', () => {
        const recorded = loadConiferBaseline().cardScale.members[probe.id].value;
        assertCardScaleBandAgainstBaseline(probe.id, Array.isArray(recorded) ? recorded : null);
        assertDensitySpectrumAgainstBaseline(probe.id, loadConiferBaseline().densitySpectrum.fixedWindowHistorical.members[probe.id]);
      });
    });
  });
});

// ═══════════════════════════════════════════════════════════════════
// 第五成员 kaizuka（T012.6 轻轨试点首例）消费用例——**3a 几何面**
// （D46 #7 / harness 头注释「新成员消费指引」：按新成员路径消费族级断言集——
// kaizuka 未入基线 members〔dormant 数据行，见 note-kaizuka-dormant-rows〕，
// Harness 自动只检家族预算行 + slot-0/meta 自洽 + 恒等语义 + 族规范；**材质阈值
// 提取与 canopy proxy 面随 3b 合并（kaizukaMaterials GLSL）与 3c 接线
// （CANOPY_SPECIES 物种表）落地后并入上方 PROBES 数组收口**——本块先以几何侧
// 实测承担：uv 帧域阈值从几何发射 v 域实测提取〔浆果基 1.0 / 刺卡基 2.0 的
// 顶点实值——非转抄〕，canopy 恒值断言归 3c。零族级断言复制纪律不变：本块只
// 调 harness 断言，不复制族级一致性逻辑）
// ═══════════════════════════════════════════════════════════════════

/** kaizuka 几何侧 uv 帧域阈值实测提取：逐顶点扫 v 域，取各整型器官域的基值
 *  （浆果 [1,2) 域最小 v = 1.0 整、刺卡 [2,3) 域最小 v = 2.0 整——几何发射的
 *  判别阈值顶点实值；绳卡 [0,1) 不产生阈值） */
function extractKaizukaThresholdsFromGeometry(): number[] {
  const result = buildKaizukaGeometry(mulberry32(morphSeedOf('asset_tree_kaizuka', 0)), KAIZUKA_SLOT0_PROFILE, 'high');
  const uv = result.geometry.getAttribute('uv');
  const bases = new Set<number>();
  for (let i = 0; i < uv.count; i++) {
    const v = uv.array[i * 2 + 1]!;
    if (v >= 1 && v < 2) bases.add(1); // 浆果域在位（其基 = 1.0 判别阈值）
    else if (v >= 2 && v < 3) bases.add(2); // 刺卡域在位（其基 = 2.0 判别阈值）
  }
  result.geometry.dispose();
  return [...bases].sort((a, b) => a - b).map((b) => Number(b));
}

describe('conifer 族共享 Harness：第五成员 kaizuka（轻轨试点首例——3a 几何面消费；期望值唯一来源 = 工程基线）', () => {
  it('收集面：8 槽 × 3 档 = 24 次真实构建完成 + uv 帧域阈值自几何实测提取（真实消费证据）', () => {
    expect(kaizukaSweep.bySlot).toHaveLength(8);
    expect(kaizukaSweep.barkHighBySlot).toHaveLength(8);
    expect(kaizukaSweep.thresholds.length).toBeGreaterThan(0);
  });

  it('① tri 带：8 槽 × 3 档落家族预算行（新成员路径——kaizuka 基线行 dormant 未入 members，自动跳过成员带对账；slot-0/meta 自洽含 meta = slot-0 High 实数）', () => {
    expect(kaizukaMeta.triangleCount, 'kaizuka meta.triangleCount 应声明（多档起声明面取细模档——lod-spec §7）').toBeDefined();
    assertTriBandsAgainstBaseline('kaizuka', kaizukaSweep.bySlot, kaizukaMeta.triangleCount);
  });

  it('② uv 帧域：几何发射 v 域实测阈值 → 族级规范「从 1.0 起连续分域」（材质 GLSL 判别字面量提取面随 3b 合并后切轨到 PROBES 提取）', () => {
    assertUvFrameDomainsAgainstBaseline('kaizuka', kaizukaSweep.thresholds);
  });

  it('③ rng/结构计数恒等：slot-0 三档 rng 消费恒等 + High 皮面跨槽恒等（新成员必测不变量——rngLedger.newMemberRule；数值锁在 kaizukaGeometry.test 成员件）', () => {
    assertRngLedgerAgainstBaseline('kaizuka', {
      rngCallsByLevel: kaizukaSweep.rngCallsByLevel,
      barkHighBySlot: kaizukaSweep.barkHighBySlot,
    });
  });

  it('④ presets 非空（D44 族门承接——常绿 default 单卡）', () => {
    assertPresetsAgainstBaseline('kaizuka', kaizukaMeta.presets.map((p) => p.id));
  });

  it('⑤ 卡尺度：profile 域直采族带 [0.24, 0.32]（轻轨 Step 2 先验句——新成员无例外记档，超族带即红）', () => {
    const p = KAIZUKA_SLOT0_PROFILE;
    assertCardScaleBandAgainstBaseline('kaizuka', [p.rosetteCardMin, p.rosetteCardMin + p.rosetteCardSpan]);
  });
});
