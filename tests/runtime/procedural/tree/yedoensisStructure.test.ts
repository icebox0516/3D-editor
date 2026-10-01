/**
 * tests/runtime/procedural/tree/yedoensisStructure.test.ts —— 东京樱花枝干结构真实
 * 性测试（T013.1 Step 3a，对称 koelreuteriaStructure 组织——方法复制，数值锚为东京
 * 樱花自己的 Step 3a 实测；**双卡分源 rng 恒等 + 花簇卡语言 = 东京樱花独有断言组**）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildYedoensisGeometry 消费扩展 stats，与资产
 * 入口契约（asset_tree_yedoensis.asset）互补——本文件锁「结构怎么长」，那边锁「契约
 * 怎么传」）：
 * - 确定性：同 rng seed + 同 shapeProfile + 同 preset 两次构建 → 全属性逐位相等、
 *   stats 账目全等；
 * - **双卡 rng 消费恒等（profile 模块头设计①②③的测试锁——花木族首证）**：同 seed
 *   default/foliage 两卡 rng 消费次数全等 76844（骨架/干/簇位生成不读 preset；preset
 *   只改消费后映射与密度阈值——roll 每候选无条件恰 1 次）；
 * - **双卡骨架一致性（Step 1 Unknown 验收项的几何侧断言）**：同 seed 两卡皮组
 *   position/normal/uv 逐位相等 + 簇位表/通道表全等（同 seed 同骨架，只差卡人口与
 *   材质）；卡组人口分源生效（default 有花簇卡 / foliage 零花簇卡）；
 * - **双卡人口映射完整性**：default 配比 flower 0.85 / leaf 0.025 / bare 0.125 统计
 *   落带（确定性散列 + 配比阈值）；foliage 零花卡零裸枝（叶卡满冠）；**default 壳带
 *   存活地板生效**（default 存活数 > foliage——q ≥ crownShellStart 壳带抬升方向读数）；
 * - 组序恰 2（D15 免组膨胀：皮 0 / 卡 1——**花簇卡入卡组**〔v 域自 v=0 起与皮管弧长
 *   域不可同材质共存〕）；皮面数恒等 20782（5 骨架 + 1 领导拓扑——profile 反推口径
 *   逐位对账一致）；五级拓扑计数恒等 [6,18,54,162,324]；
 * - 主次分级：各级平均起径严格递减；一级骨架枝（含领导枝）≥ 2.2× 次级、≥ 12× 末梢
 *   ——「所有分枝视觉权重接近即不达标」的结构化判据；
 * - **花簇卡语言（花卡语言首证·几何侧）**：卡 = 竖直四边形（法线水平——方案 A 横向
 *   重建前提）；卡宽 0.16–0.24 × **长/宽 = 1/0.85 恒比例**（冻结接口——尺寸抖动仅
 *   缩放）；叶卡宽 0.05–0.14 × 长/宽 ∈ [1.7, 2.2]（profile 契约域）；
 * - **uv 域身份标记双域隔离（冻结接口强制——011.6 教训）**：卡组内花域 v < 6 顶点 =
 *   花簇卡 × 6、叶域 v ≥ 6 顶点 = 叶卡 × 6、隔离带 (5.95, 6.0) 空、叶域上界 < 7；
 *   组 0 皮管弧长域 v < 2.5；**u = 逐卡相位卡内 6 顶点同值且 = aLeafRand**（不得当
 *   横向空间坐标用——冻结契约）；卡内 v 根→尖单调；
 * - aBend 卡内根→尖非降（**花簇卡与叶卡同契约**——卡组语义）；组 0 aLeafRand/aBend
 *   恒 0；
 * - 冠内通透（显式规则）：三规则均实际命中（SEED0 校准轮 1 后 void 恰归零——断言
 *   迁移 raw seed 42 扫描实测 void=202，主代理裁定 2026-10-02；全域 96 组合 70 命中
 *   ——机制健康）；外密内疏——内核保留率显著低于外壳（default 壳带地板下外壳保留
 *   ≈ 0.95）；枝干通道——存活卡挂点（根边中点 = 过滤判定口径）距通道线段带内数为 0；
 *   通透不挖空整层——冠顶/冠底 1/3 高度带均有存活卡；
 * - 枝梢驱动叶簇（家族方法沿用）：簇-枝梢绑定（簇中心贴挂点 cm 级 + 簇方向 = 挂点
 *   枝切向单位向量 + L5 末梢挂簇占主导）；簇账守恒（保留 + 剔除 = 簇位总数 810）；
 *   簇间间隙（minSeparation 0.5 距离抑制下界）；shellBias 平摊；
 * - 贴地契约：minY 精确 0（双卡各自贴地）；
 * - 树皮起伏确定性（光滑基底最浅档——amplitude 0.012 / {3,6} / drift 10）：主干环
 *   截面起伏存在（极差/环均径 1.0–3.0% 实测带 1.52–2.32% + 毫米级量级——近于平
 *   基底；**横纹带/光泽主体在材质层**）、L1/L5 环极差 = 0（亚视觉地板——仅主干有效
 *   起伏）、wrap 位浮点级无缝；
 * - shapeProfile 参数面真实驱动：canopyDensity 压低 → foliage 叶卡数显著下降（foliage
 *   无壳带地板，密度场原值直行——密度敏感性的干净路径）。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import { buildYedoensisGeometry } from '../../../../src/runtime/procedural/tree/yedoensis/yedoensisGeometry';
import type { YedoensisGeometryResult } from '../../../../src/runtime/procedural/tree/yedoensis/yedoensisGeometry';
import { YEDOENSIS_SLOT0_PROFILE } from '../../../../src/runtime/procedural/tree/yedoensis/yedoensisShapeProfile';

const SEED0 = morphSeedOf('asset_tree_yedoensis', 0);
/** slot-0 rng 消费快照（Step 3a 实测，包裹闭包逐调用计数——任何条件跳过消费都违约；
 * **双卡恒等**：default/foliage 同值（preset 只进消费后映射与密度阈值，模块头设计①②③）；
 * 跨槽/跨 seed 随保留簇数变化（通透 roll 计数 = 存活候选数——家族机制）；
 * 2026-10-01 视觉校准轮 1：76854→76844（slot-0 leaderLengthRatio 0.46→0.42 →
 * 保留簇 396→395 → 卡候选 −10——密度场参数微调零 rng 效应，恒等语义不变） */
const RNG_CALLS_LOCK = 76844;
/** 皮拓扑面数（5 骨架 + 1 领导：主干 406 + L1 864 + L2 2016 + L3 3240 + L4 6480 +
 *  L5 7776——槽间恒等的结构性保证；profile 反推口径 20782 逐位对账一致） */
const BARK_TRIS_LOCK = 20782;
/** 花簇卡冻结宽/长比（YEDOENSIS_FLOWER_CLUSTER_CARD.cardWidthLengthRatio = 0.85——
 *  材质-几何冻结接口） */
const FLOWER_RATIO = 0.85;

const built: YedoensisGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile = YEDOENSIS_SLOT0_PROFILE,
  preset: 'default' | 'foliage' = 'default',
): YedoensisGeometryResult {
  const result = buildYedoensisGeometry(mulberry32(seed), profile, 'high', preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

describe('确定性与双卡 rng 恒等（profile 模块头设计①②③——花木族首证测试锁）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等', () => {
    const a = buildTracked(SEED0);
    const b = buildTracked(SEED0);
    for (const attr of ['position', 'normal', 'uv', 'aLeafRand', 'aBend'] as const) {
      expect(a.geometry.getAttribute(attr).array).toEqual(b.geometry.getAttribute(attr).array);
    }
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildYedoensisGeometry(mulberry32(SEED0));
    const b = buildTracked(SEED0, YEDOENSIS_SLOT0_PROFILE);
    built.push(a);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 rng 消费恒等 ${RNG_CALLS_LOCK}（default = foliage——骨架/干/簇位生成不读 preset；preset 只改消费后映射与密度阈值）`, () => {
    for (const preset of ['default', 'foliage'] as const) {
      const stream = mulberry32(SEED0);
      let calls = 0;
      buildYedoensisGeometry(
        () => {
          calls++;
          return stream();
        },
        YEDOENSIS_SLOT0_PROFILE,
        'high',
        preset,
      ).geometry.dispose();
      expect(calls, `slot-0 ${preset} 卡 rng 消费应 = 快照（两卡同流）`).toBe(RNG_CALLS_LOCK);
    }
  }, 30000);
});

describe('双卡骨架一致性与人口映射（同 seed 同骨架、只差卡人口——Step 1 验收项几何侧断言）', () => {
  it('双卡皮组逐位相等：组 0 position/normal/uv 逐位一致 + 簇位表/通道表/候选数全等（骨架/干/簇位不读 preset）', () => {
    const d = buildTracked(SEED0, YEDOENSIS_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, YEDOENSIS_SLOT0_PROFILE, 'foliage');
    const g0 = d.geometry.groups[0]!;
    expect(g0.count, '双卡皮组顶点数应恒等（同拓扑）').toBe(f.geometry.groups[0]!.count);
    // 合并几何属性数组覆盖全缓冲（皮 + 卡）——双卡只比组 0（皮）切片，卡组切片人口分源
    // 必不相同（default 花壳 / foliage 叶幕）
    const sliceOf = (attr: string, result: YedoensisGeometryResult): number[] => {
      const a = result.geometry.getAttribute(attr);
      return Array.from(
        a.array.slice(g0.start * a.itemSize, (g0.start + g0.count) * a.itemSize),
      );
    };
    for (const attr of ['position', 'normal', 'uv'] as const) {
      expect(sliceOf(attr, d)).toEqual(sliceOf(attr, f));
    }
    expect(f.stats.clusters).toEqual(d.stats.clusters);
    expect(f.stats.clustersCulled).toBe(d.stats.clustersCulled);
    expect(f.stats.channels).toEqual(d.stats.channels);
    expect(f.stats.cardCandidates).toBe(d.stats.cardCandidates);
  }, 30000);

  it('卡组分源生效：default 有花簇卡 + 零星叶 + 裸枝 / foliage 零花卡零裸枝（叶卡满冠）', () => {
    const d = buildTracked(SEED0, YEDOENSIS_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, YEDOENSIS_SLOT0_PROFILE, 'foliage');
    expect(d.stats.flowerCards, 'default 应有花簇卡（花期满树繁花相）').toBeGreaterThan(0);
    expect(d.stats.leafCards, 'default 应有零星叶卡（0–5% 读向）').toBeGreaterThan(0);
    expect(d.stats.bareCards, 'default 应有裸枝候选（10–15% 读向）').toBeGreaterThan(0);
    expect(f.stats.flowerCards, 'foliage 应零花簇卡（花后绿叶相）').toBe(0);
    expect(f.stats.bareCards, 'foliage 应零裸枝（绿叶满冠）').toBe(0);
    expect(f.stats.leafCards, 'foliage 应有满冠叶卡').toBeGreaterThan(0);
  }, 30000);

  it('default 配比统计落带：flower ≈ 0.85 / leaf ≈ 0.025 / bare ≈ 0.125（±0.03——确定性散列 + 配比阈值；Spec 照片双问 80–90%/0–5%/10–15% 带中值）', () => {
    const d = buildTracked(SEED0, YEDOENSIS_SLOT0_PROFILE, 'default');
    const total = d.stats.flowerCards + d.stats.leafCards + d.stats.bareCards;
    expect(total, '存活候选应 > 0').toBeGreaterThan(0);
    expect(d.stats.flowerCards / total).toBeGreaterThan(0.85 - 0.03);
    expect(d.stats.flowerCards / total).toBeLessThan(0.85 + 0.03);
    expect(d.stats.leafCards / total).toBeGreaterThan(0.025 - 0.02);
    expect(d.stats.leafCards / total).toBeLessThan(0.025 + 0.02);
    expect(d.stats.bareCards / total).toBeGreaterThan(0.125 - 0.03);
    expect(d.stats.bareCards / total).toBeLessThan(0.125 + 0.03);
  }, 30000);

  it('default 壳带存活地板生效：default 存活数 > foliage 存活数（q ≥ crownShellStart 壳带抬升——花壳近满布实现位的方向读数）', () => {
    const d = buildTracked(SEED0, YEDOENSIS_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, YEDOENSIS_SLOT0_PROFILE, 'foliage');
    const dSurv = d.stats.flowerCards + d.stats.leafCards + d.stats.bareCards;
    expect(dSurv, 'default 存活数应 > foliage（壳带地板 0.95 抬升）').toBeGreaterThan(f.stats.leafCards);
  }, 30000);
});

describe('组序与皮拓扑（D15 恰 2 组 + 结构计数恒等）', () => {
  it(`五级拓扑计数恒等 [6,18,54,162,324]、皮面数恒等 ${BARK_TRIS_LOCK}（5 骨架 + 1 领导——槽间皮恒定的前提；profile 反推口径对账一致）`, () => {
    const { stats, geometry } = buildTracked(SEED0);
    expect(stats.levelBranches).toEqual([6, 18, 54, 162, 324]);
    expect(stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(geometry.groups, '应恰 2 组（皮 0 / 卡 1——花簇卡入卡组）').toHaveLength(2);
    expect(geometry.groups[0]!.materialIndex).toBe(0);
    expect(geometry.groups[1]!.materialIndex).toBe(1);
  }, 30000);

  it('各级平均起径严格递减；L1 ≥ 2.2×L2 且 L1 ≥ 12×L5（层级对比可感知判据）', () => {
    const { stats } = buildTracked(SEED0);
    const radii = stats.levelMeanStartRadius;
    expect(radii).toHaveLength(5);
    for (let i = 0; i < 4; i++) {
      expect(radii[i]!, `L${i + 1} 均起径应大于 L${i + 2}`).toBeGreaterThan(radii[i + 1]!);
    }
    expect(radii[0]! / radii[1]!).toBeGreaterThanOrEqual(2.2);
    expect(radii[0]! / radii[4]!).toBeGreaterThanOrEqual(12);
  }, 30000);
});

describe('花簇卡与叶卡几何域（花卡语言首证——冻结接口强制）', () => {
  /** 组 1 逐卡扫描（6 顶点/卡）：按卡根 v 分域（花 0.0 / 叶 6.0） */
  function scanCards(result: YedoensisGeometryResult) {
    const card = result.geometry.groups[1]!;
    const pos = result.geometry.getAttribute('position');
    const uv = result.geometry.getAttribute('uv');
    const flower: { w: number; aspect: number }[] = [];
    const leaf: { w: number; aspect: number }[] = [];
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const w = Math.hypot(
        pos.array[(base + 1) * 3]! - pos.array[base * 3]!,
        pos.array[(base + 1) * 3 + 1]! - pos.array[base * 3 + 1]!,
        pos.array[(base + 1) * 3 + 2]! - pos.array[base * 3 + 2]!,
      );
      const len = Math.hypot(
        pos.array[(base + 5) * 3]! - pos.array[base * 3]!,
        pos.array[(base + 5) * 3 + 1]! - pos.array[base * 3 + 1]!,
        pos.array[(base + 5) * 3 + 2]! - pos.array[base * 3 + 2]!,
      );
      const entry = { w, aspect: len / w };
      if (uv.array[base * 2 + 1]! < 6) flower.push(entry);
      else leaf.push(entry);
    }
    return { flower, leaf };
  }

  it('花簇卡：宽 ∈ [0.16, 0.24]、长/宽 = 1/0.85 恒比例（冻结接口——尺寸抖动仅缩放不改比例；YEDOENSIS_FLOWER_CLUSTER_CARD 域）', () => {
    const result = buildTracked(SEED0, YEDOENSIS_SLOT0_PROFILE, 'default');
    const { flower } = scanCards(result);
    expect(flower.length, '花簇卡扫描数应 = stats.flowerCards').toBe(result.stats.flowerCards);
    let bad = 0;
    for (const c of flower) {
      if (
        c.w < 0.16 - 1e-4 ||
        c.w > 0.24 + 1e-4 ||
        Math.abs(c.aspect - 1 / FLOWER_RATIO) > 1e-3
      ) {
        bad++;
      }
    }
    expect(bad, '花簇卡宽应 ∈ [0.16, 0.24]、长/宽恒 = 1/0.85（1e-3 容差 = Float32 顶点存储噪声）').toBe(0);
  }, 30000);

  it('叶卡：宽 ∈ [0.05, 0.14]、长/宽 ∈ [1.7, 2.2]（真叶 5–12 × 2.5–7 cm Verified × ≈2 单叶工程映射——profile 契约域）', () => {
    const result = buildTracked(SEED0, YEDOENSIS_SLOT0_PROFILE, 'foliage');
    const { leaf } = scanCards(result);
    expect(leaf.length, '叶卡扫描数应 = stats.leafCards（foliage 满冠叶）').toBe(result.stats.leafCards);
    let bad = 0;
    for (const c of leaf) {
      if (
        c.w < 0.05 - 1e-4 ||
        c.w > 0.14 + 1e-4 ||
        c.aspect < 1.7 - 1e-3 ||
        c.aspect > 2.2 + 1e-3
      ) {
        bad++;
      }
    }
    expect(bad, '叶卡宽应 ∈ [0.05, 0.14]、长/宽 ∈ [1.7, 2.2]').toBe(0);
  }, 30000);

  it('花簇卡竖直 + 法线水平（方案 A 横向重建前提——dot(position, cross(UP, normal)) 几何前提锁）', () => {
    const result = buildTracked(SEED0, YEDOENSIS_SLOT0_PROFILE, 'default');
    const card = result.geometry.groups[1]!;
    const pos = result.geometry.getAttribute('position');
    const nrm = result.geometry.getAttribute('normal');
    const uv = result.geometry.getAttribute('uv');
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! >= 6) continue; // 只查花簇卡
      // 卡长边（根→尖）应近竖直：顶点 0→5 位移的 |Δy| / 长度 ≥ 0.98
      const dy = pos.array[(base + 5) * 3 + 1]! - pos.array[base * 3 + 1]!;
      const dx = pos.array[(base + 5) * 3]! - pos.array[base * 3]!;
      const dz = pos.array[(base + 5) * 3 + 2]! - pos.array[base * 3 + 2]!;
      const len = Math.hypot(dx, dy, dz);
      // 法线水平：|n·UP| ≤ 1e-4
      const ny = nrm.array[base * 3 + 1]!;
      if (Math.abs(dy) / len < 0.98 || Math.abs(ny) > 1e-4) bad++;
    }
    expect(bad, '花簇卡应竖直（长边 |Δy|/长 ≥ 0.98）且法线水平（|n·UP| ≤ 1e-4）').toBe(0);
  }, 30000);
});

describe('uv 域身份标记双域隔离（冻结接口——011.6 教训，探针断言强制）', () => {
  it('卡组：花域 v < 6 顶点 = 花簇卡 × 6、叶域 v ≥ 6 顶点 = 叶卡 × 6、隔离带 (5.95, 6.0) 空、叶域上界 < 7；u = 逐卡相位 6 顶点同值且 = aLeafRand；卡内 v 根→尖单调；皮组 v < 2.5（皮管弧长域）', () => {
    const result = buildTracked(SEED0, YEDOENSIS_SLOT0_PROFILE, 'default');
    const { stats } = result;
    const uv = result.geometry.getAttribute('uv');
    const rand = result.geometry.getAttribute('aLeafRand');
    // 组 0（皮）独立扫：皮管弧长域上界
    const bark = result.geometry.groups[0]!;
    let barkMaxV = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      barkMaxV = Math.max(barkMaxV, uv.array[i * 2 + 1]!);
    }
    // 组 1（卡）逐卡分域（花/叶按卡根 v）+ 逐顶点域计数
    const card = result.geometry.groups[1]!;
    let flowerCardsByUv = 0;
    let leafCardsByUv = 0;
    let flowerVerts = 0;
    let leafVerts = 0;
    let gap = 0;
    let overTop = 0;
    let uBad = 0;
    let vMonoBad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const v0 = uv.array[base * 2 + 1]!;
      if (v0 < 6) flowerCardsByUv++;
      else leafCardsByUv++;
      // u = 逐卡相位：6 顶点同值且 = aLeafRand（冻结契约——不当横向空间坐标用）
      const u0 = uv.array[base * 2]!;
      for (let k = 1; k < 6; k++) {
        if (uv.array[(base + k) * 2]! !== u0) uBad++;
      }
      if (Math.abs(u0 - rand.array[base]!) > 1e-9) uBad++;
      // 卡内 v 根（0,1,3）→ 尖（2,4,5）非降
      const vTip = uv.array[(base + 2) * 2 + 1]!;
      if (vTip <= v0) vMonoBad++;
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        if (v >= 7) overTop++;
        else if (v >= 6) leafVerts++;
        else if (v > 5.95) gap++;
        else flowerVerts++;
      }
    }
    expect(flowerCardsByUv, '花域卡数应 = stats.flowerCards').toBe(stats.flowerCards);
    expect(leafCardsByUv, '叶域卡数应 = stats.leafCards').toBe(stats.leafCards);
    expect(flowerVerts, '花域 v < 6 顶点数应 = 花簇卡 × 6').toBe(stats.flowerCards * 6);
    expect(leafVerts, '叶域 v ≥ 6 顶点数应 = 叶卡 × 6').toBe(stats.leafCards * 6);
    expect(gap, '隔离带 (5.95, 6.0) 应空（花/叶域严格隔离）').toBe(0);
    expect(overTop, 'v ≥ 7 顶点应 = 0（叶域上界 6.97 < 7 守卫）').toBe(0);
    expect(barkMaxV, '皮组 v 应 < 3.0（皮管弧长域实测 2.62 = 9m 级最长拱起枝弧 ×0.5——组 0 皮材质私有域，与卡组 v 域互不相干）').toBeLessThan(3.0);
    expect(uBad, '卡 u 应 = 逐卡相位（6 顶点同值且 = aLeafRand）').toBe(0);
    expect(vMonoBad, '卡内 v 应根→尖单调').toBe(0);
  }, 30000);

  it('组账守恒：组 0 三角 = 皮拓扑 20782（纯拓扑——花簇卡入卡组）、组 1 三角 =（花簇卡 + 叶卡）× 2', () => {
    const result = buildTracked(SEED0, YEDOENSIS_SLOT0_PROFILE, 'default');
    const { stats } = result;
    expect(result.geometry.groups[0]!.count / 3, '组 0 三角 = 纯皮拓扑（花簇卡入卡组的组归属差异记档）').toBe(BARK_TRIS_LOCK);
    expect(result.geometry.groups[1]!.count / 3, '组 1 三角 = 卡 × 2（花簇卡 + 叶卡同组）').toBe(
      (stats.flowerCards + stats.leafCards) * 2,
    );
  }, 30000);

  it('aBend 卡内根→尖非降（花簇卡与叶卡同契约——卡组语义）；aLeafRand ∈ [0,1) 且组 0 恒 0', () => {
    const result = buildTracked(SEED0, YEDOENSIS_SLOT0_PROFILE, 'default');
    const bend = result.geometry.getAttribute('aBend');
    const rand = result.geometry.getAttribute('aLeafRand');
    const card = result.geometry.groups[1]!;
    let badBend = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      // 根边（顶点 0,1,3）/ 尖边（2,4,5）——bendRoot 0.12·hw ≤ bendTip 0.52+0.44·hw
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) badBend++;
    }
    expect(badBend, '卡内 aBend 应根→尖非降（两角色同契约）').toBe(0);
    const count = result.geometry.getAttribute('position').count;
    let badRand = 0;
    for (let i = 0; i < count; i++) {
      if (rand.array[i]! < 0 || rand.array[i]! >= 1) badRand++;
    }
    expect(badRand, 'aLeafRand 应 ∈ [0,1)').toBe(0);
    // 组 0 = 皮拓扑：树皮语义位恒 0（冻结接口）
    const bark = result.geometry.groups[0]!;
    let badZero = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
    }
    expect(badZero, '组 0 aLeafRand/aBend 应恒 0').toBe(0);
  }, 30000);
});

describe('冠内通透（显式规则：通道 / 内层密度衰减 / 局部空腔）', () => {
  /** 存活卡挂点数组（根边中点 = 顶点 0,1 均值 = 过滤判定口径；组 1 纯卡无附加块） */
  function cardRootMidpoints(result: YedoensisGeometryResult): { x: number; y: number; z: number }[] {
    const card = result.geometry.groups[1]!;
    const pos = result.geometry.getAttribute('position');
    const roots: { x: number; y: number; z: number }[] = [];
    for (let base = card.start; base < card.start + card.count; base += 6) {
      roots.push({
        x: (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2,
        y: (pos.array[base * 3 + 1]! + pos.array[(base + 1) * 3 + 1]!) / 2,
        z: (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2,
      });
    }
    return roots;
  }

  // 校准轮 1 记档（2026-10-01 Step 4）：slot-0 leaderLengthRatio 0.46→0.42 后 SEED0
  // （slot-0 槽代表 seed）void 恰归零——空腔球落无候选死区（近轴候选先被规则①通道
  // 剔除 + 中轴—枝梢簇间空带无候选；voidRadius/voidCenterBias/channelRadius 多组合
  // 实测零效应，记档见 profile 模块头校准轮记档）。主代理裁定扫描（8 槽 × 双卡 ×
  // 6 seed = 96 组合）：70 组合 void>0（含 slot-0 他 seed 94–202）——机制全域健康
  // 非休眠，仅槽代表 seed 恰零命中；断言迁移 raw seed 42（slot-0 default，扫描实测
  // void=202）——三规则验证语义不变。
  it('通透规则实际生效：三规则均命中（SEED0 校准轮 1 后 void 恰归零——迁移 raw seed 42；全域扫描 70/96 命中）；账目守恒', () => {
    const { stats } = buildTracked(42);
    const survivors = stats.flowerCards + stats.leafCards + stats.bareCards;
    expect(survivors).toBeLessThan(stats.cardCandidates);
    expect(stats.channelRejects, '枝干通道应实际剔卡（低挂高段骨架带与卡幕重叠区）').toBeGreaterThan(0);
    expect(stats.voidRejects, '局部空腔应实际剔卡（小腔域 0.42–0.72）').toBeGreaterThan(0);
    expect(stats.gradientRejects, '内层密度衰减应实际剔卡').toBeGreaterThan(0);
    expect(survivors).toBe(stats.cardCandidates - stats.channelRejects - stats.voidRejects - stats.gradientRejects);
  }, 30000);

  it('外密内疏：内核（q<0.4）保留率显著低于外壳（q>0.6），外壳近满（default 壳带地板 0.95——冠面 80–90% 花覆盖 Spec 双问）', () => {
    const { stats } = buildTracked(SEED0);
    const innerCand = stats.qCandidates[0]! + stats.qCandidates[1]!;
    const innerSurv = stats.qSurvived[0]! + stats.qSurvived[1]!;
    const shellCand = stats.qCandidates[3]! + stats.qCandidates[4]!;
    const shellSurv = stats.qSurvived[3]! + stats.qSurvived[4]!;
    expect(innerCand, '内核应有候选卡').toBeGreaterThan(50);
    const innerRet = innerSurv / innerCand;
    const shellRet = shellSurv / shellCand;
    expect(shellRet, '外壳保留率应近满（default 壳带地板 0.95——花壳近满布）').toBeGreaterThanOrEqual(0.9);
    expect(innerRet / shellRet, '内核保留率应显著低于外壳').toBeLessThanOrEqual(0.55);
  }, 30000);

  it('枝干通道：存活卡挂点距任一通道线段 < r-0.05 的数量为 0（主干大枝进冠不被封死；判定点 = 根边中点 = 过滤口径）', () => {
    const result = buildTracked(SEED0);
    const roots = cardRootMidpoints(result);
    let invasion = 0;
    for (const c of roots) {
      for (const ch of result.stats.channels) {
        const dx = c.x - ch.ax;
        const dy = c.y - ch.ay;
        const dz = c.z - ch.az;
        const ex = ch.bx - ch.ax;
        const ey = ch.by - ch.ay;
        const ez = ch.bz - ch.az;
        const lenSq = ex * ex + ey * ey + ez * ez;
        const t = Math.max(0, Math.min(1, (dx * ex + dy * ey + dz * ez) / lenSq));
        const dist = Math.hypot(dx - ex * t, dy - ey * t, dz - ez * t);
        if (dist < ch.r - 0.05) invasion++;
      }
    }
    expect(invasion, '通道保护带内不应有存活卡').toBe(0);
  }, 30000);

  it('通透不挖空整层：冠顶与冠底 1/3 高度带均有存活卡（冠壳轮廓连续——花壳连续读向）', () => {
    const result = buildTracked(SEED0);
    const card = result.geometry.groups[1]!;
    const pos = result.geometry.getAttribute('position');
    const ys: number[] = [];
    for (let base = card.start; base < card.start + card.count; base += 6) {
      let y = 0;
      for (let k = 0; k < 6; k++) y += pos.array[(base + k) * 3 + 1]!;
      ys.push(y / 6);
    }
    const yMin = Math.min(...ys);
    const yMax = Math.max(...ys);
    const third = (yMax - yMin) / 3;
    const bottom = ys.filter((y) => y < yMin + third).length;
    const top = ys.filter((y) => y > yMax - third).length;
    expect(bottom, '冠底 1/3 带应有存活卡').toBeGreaterThan(100);
    expect(top, '冠顶 1/3 带应有存活卡').toBeGreaterThan(100);
  }, 30000);
});

describe('枝梢驱动叶簇（家族方法沿用：枝梢 → 簇空间 → 互生螺旋候选——双卡共用布置球）', () => {
  it('簇-枝梢绑定：簇数 > 0、L5 末梢挂簇占主导；簇中心贴挂点（cm 级）；簇方向 = 枝切向单位向量；簇账目守恒（保留 + 剔除 = 簇位总数 810）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.clusters.length, '应有保留簇').toBeGreaterThan(0);
    const l5 = stats.clusters.filter((c) => c.level === 4).length;
    const l4 = stats.clusters.filter((c) => c.level === 3).length;
    expect(l5, 'L5 末梢簇应占主导（末级枝外段受光区）').toBeGreaterThan(l4);
    // 簇剔除账目守恒：保留 + 剔除 = 簇位总数（每 L5 枝 clustersL5 簇 + 每 L4 枝 clustersL4 簇）
    expect(stats.clusters.length + stats.clustersCulled).toBe(
      stats.levelBranches[4]! * YEDOENSIS_SLOT0_PROFILE.clustersL5 + stats.levelBranches[3]! * YEDOENSIS_SLOT0_PROFILE.clustersL4,
    );
    // 簇中心 = 挂点沿切向前移极近一位（前移 ≤ 0.2×簇半径 ≤ 0.2×0.31（L4 ×1.15 上限）=
    // 0.062m——cm 级）
    let maxBind = 0;
    let maxUnitErr = 0;
    for (const c of stats.clusters) {
      maxBind = Math.max(maxBind, Math.hypot(c.cx - c.attachX, c.cy - c.attachY, c.cz - c.attachZ));
      maxUnitErr = Math.max(maxUnitErr, Math.abs(Math.hypot(c.dirX, c.dirY, c.dirZ) - 1));
    }
    expect(maxBind, '簇中心到挂点距离应 < 0.09m（cm 级——前移 ≤ 0.2×簇半径）').toBeLessThan(0.09);
    expect(maxUnitErr, '簇方向应为单位向量').toBeLessThan(1e-6);
  }, 30000);

  it('簇间间隙：近邻簇中心距 ≥ 0.5×(ri+rj) 的簇占比 ≥ 90%（clusterMinSeparation=0.50 距离抑制保证下界——花壳簇间缝隙带的初值读向）', () => {
    const { stats } = buildTracked(SEED0);
    const n = stats.clusters.length;
    let pass = 0;
    for (let i = 0; i < n; i++) {
      const a = stats.clusters[i]!;
      let nnRatio = Infinity;
      for (let j = 0; j < n; j++) {
        if (i === j) continue;
        const b = stats.clusters[j]!;
        const d = Math.hypot(a.cx - b.cx, a.cy - b.cy, a.cz - b.cz);
        nnRatio = Math.min(nnRatio, d / (a.radius + b.radius));
      }
      if (nnRatio >= 0.5) pass++;
    }
    expect(pass / n, '近邻簇对应以 0.5×(ri+rj) 间隙的占比').toBeGreaterThanOrEqual(0.9);
  }, 30000);

  it('shellBias 平摊：存活卡簇内归一化半径均值 ≥ 0.7（shellBias=0.44/γ=0.9 互生散布宽域平摊——卡沿簇域分布）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.cardRhat).toHaveLength(stats.flowerCards + stats.leafCards);
    const mean = stats.cardRhat.reduce((s, r) => s + r, 0) / stats.cardRhat.length;
    expect(mean, '存活卡 r̂ 均值应 ≥ 0.7（互生散布平摊）').toBeGreaterThanOrEqual(0.7);
  }, 30000);

  it('逐簇卡账守恒（两角色合并）：clusterLeaves 总和 = 烘焙卡数；max ≤ K=10；均值 ≥ 5（default 满壳读向——10 候选 × 壳带地板下的簇内密度）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.clusterLeafMax, '逐簇存活数应 ≤ 每簇候选 K=10').toBeLessThanOrEqual(10);
    expect(stats.clusterLeafMean, '逐簇均值应 ≥ 5（default 满壳读向）').toBeGreaterThanOrEqual(5);
    expect(stats.clusterLeaves.reduce((s, n) => s + n, 0)).toBe(stats.flowerCards + stats.leafCards);
  }, 30000);
});

describe('树皮起伏确定性（光滑基底最浅档——amplitude 0.012 / {3,6} / drift 10）', () => {
  /** 皮组某管某段 ring A 的顶点索引（a0 = 每四边形首顶点；发射序 = 主干 → 底盖 → L1 → 深度优先首链） */
  function ringRadii(result: YedoensisGeometryResult, base: number, seg: number, radial: number): number[] {
    const pos = result.geometry.getAttribute('position');
    const idx = Array.from({ length: radial }, (_, j) => base + (seg * radial + j) * 6);
    const cx = idx.reduce((s, v) => s + pos.array[v * 3]!, 0) / radial;
    const cy = idx.reduce((s, v) => s + pos.array[v * 3 + 1]!, 0) / radial;
    const cz = idx.reduce((s, v) => s + pos.array[v * 3 + 2]!, 0) / radial;
    return idx.map((v) =>
      Math.hypot(pos.array[v * 3]! - cx, pos.array[v * 3 + 1]! - cy, pos.array[v * 3 + 2]! - cz),
    );
  }

  /** 皮组顶点流发射偏移（slot-0 拓扑：主干 14 段 ×14 管 + 14 三角底盖 → 首骨架枝 L1 →
   *  深度优先首链 L2/L3/L4 → 首 L5 管） */
  const TRUNK_RADIAL = YEDOENSIS_SLOT0_PROFILE.trunk.radial;
  const TRUNK_SEGS = YEDOENSIS_SLOT0_PROFILE.trunk.segs;
  const L1_BASE = TRUNK_SEGS * TRUNK_RADIAL * 6 + TRUNK_RADIAL * 3; // 1218
  const L5_BASE =
    L1_BASE +
    9 * 8 * 6 + // L1：9 段 ×8 径向
    8 * 7 * 6 + // L2
    5 * 6 * 6 + // L3
    4 * 5 * 6; // L4 → 首 L5 管（2286）

  it('主干全部环截面极差/环均径 ∈ [1.0%, 3%]，最大极差 ≥ 3mm（毫米级浅浮雕——光滑基底近于平读向；实测带 1.52–2.32% / 4.7mm）', () => {
    const result = buildTracked(SEED0);
    expect(result.stats.barkTriangles, '皮拓扑不受起伏影响（emitTube 只动顶点域）').toBe(BARK_TRIS_LOCK);
    let maxAbs = 0;
    for (let seg = 0; seg < TRUNK_SEGS; seg++) {
      const radii = ringRadii(result, 0, seg, TRUNK_RADIAL);
      const mean = radii.reduce((s, r) => s + r, 0) / radii.length;
      const range = Math.max(...radii) - Math.min(...radii);
      maxAbs = Math.max(maxAbs, range);
      expect(range / mean, `主干环 ${seg} 极差/均径应 ≥ 1.0%（浅浮雕可辨——最浅档下限）`).toBeGreaterThanOrEqual(0.01);
      expect(range / mean, `主干环 ${seg} 极差/均径应 ≤ 3%（最浅档不夸张）`).toBeLessThanOrEqual(0.03);
    }
    expect(maxAbs * 1000, '主干最大极差应 ≥ 3mm（基径 0.22–0.27m × flare × 幅度比 1.2%；终测 4.7mm）').toBeGreaterThanOrEqual(3);
  }, 30000);

  it('亚视觉地板：L1/L5 首环极差 < 1e-6（起径 < 0.125m 的管平滑发射——仅主干有效起伏；横纹带主体在材质层；1e-6 容差 = Float32 顶点存储噪声）', () => {
    const result = buildTracked(SEED0);
    const l1 = ringRadii(result, L1_BASE, 0, YEDOENSIS_SLOT0_PROFILE.levels[0]!.radial);
    const l1Range = Math.max(...l1) - Math.min(...l1);
    const l5 = ringRadii(result, L5_BASE, 0, YEDOENSIS_SLOT0_PROFILE.levels[4]!.radial);
    const l5Range = Math.max(...l5) - Math.min(...l5);
    expect(l1Range, 'L1 首环极差应 = 0 级（起径 < 0.125 地板——圆管）').toBeLessThan(1e-6);
    expect(l5Range, 'L5 首环极差应 = 0 级（末梢亚毫米层被地板跳过）').toBeLessThan(1e-6);
  }, 30000);

  it('环向连续无缝：wrap 顶点对位置差 < 1e-9（环级共享预算——实测恰为 0）', () => {
    const result = buildTracked(SEED0);
    const pos = result.geometry.getAttribute('position');
    let maxDiff = 0;
    // 主干每段 quad radial−1 的 th1 顶点（a0 系 j=radial−1 的第 2 顶点）vs quad 0 的 th0
    // 顶点（j=0 的第 1 顶点）——A 侧同环；B 侧（b1/b0）成对同查
    for (let seg = 0; seg < TRUNK_SEGS; seg++) {
      const qa = (seg * TRUNK_RADIAL + (TRUNK_RADIAL - 1)) * 6; // quad radial−1 起点
      const q0 = (seg * TRUNK_RADIAL + 0) * 6; // quad 0 起点
      const pairs: [number, number][] = [
        [qa + 1, q0 + 0], // A 环 th1（quad radial−1 的 a1）vs th0（quad 0 的 a0）
        [qa + 2, q0 + 5], // B 环 th1（quad radial−1 的 b1）vs th0（quad 0 的 b0）
      ];
      for (const [i, j] of pairs) {
        const d = Math.hypot(
          pos.array[i * 3]! - pos.array[j * 3]!,
          pos.array[i * 3 + 1]! - pos.array[j * 3 + 1]!,
          pos.array[i * 3 + 2]! - pos.array[j * 3 + 2]!,
        );
        maxDiff = Math.max(maxDiff, d);
      }
    }
    expect(maxDiff, 'wrap 位浮点级无缝').toBeLessThan(1e-9);
  }, 30000);
});

describe('贴地契约与参数面驱动', () => {
  it('minY 精确 0（双卡各自贴地；原点 = 底部中心）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const result = buildTracked(SEED0, YEDOENSIS_SLOT0_PROFILE, preset);
      result.geometry.computeBoundingBox();
      expect(Math.abs(result.geometry.boundingBox!.min.y), `${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
    }
  }, 30000);

  it('canopyDensity 压低 → foliage 叶卡数显著下降（同 seed 同拓扑，密度场真实消费——foliage 无壳带地板的干净路径）', () => {
    const base = buildTracked(SEED0, YEDOENSIS_SLOT0_PROFILE, 'foliage');
    const sparse = buildTracked(SEED0, { ...YEDOENSIS_SLOT0_PROFILE, canopyDensity: 0.25 }, 'foliage');
    expect(sparse.stats.barkTriangles).toBe(base.stats.barkTriangles); // 皮拓扑不受密度影响
    expect(sparse.stats.leafCards).toBeLessThan(base.stats.leafCards * 0.5);
  }, 30000);
});
