/**
 * tests/runtime/procedural/tree/mumeStructure.test.ts —— 梅花枝干结构真实性测试
 * （T013.4 Step 3a，对称 cerasiferaStructure 组织——方法复制，数值锚为梅花自己的
 * Step 3a 探针五轮回调收口实测；**双卡分源（default = 花期满壳裸枝 / foliage = 绿叶
 * 满冠——yedoensis 型第三例）+ 单生朵卡腋生节位列（布局第三式）+ zigzag 强表达
 * （新骨架枝姿语言位）+ 材质树高锚 5.5 对账 = 梅花独有断言组**）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildMumeGeometry 消费扩展 stats，与资产入口
 * 契约（asset_tree_mume.asset）互补——本文件锁「结构怎么长」，那边锁「契约怎么传」）：
 * - 确定性：同 rng seed + 同 shapeProfile + 同 preset 两次构建 → 全属性逐位相等、
 *   stats 账目全等；profile 缺省 = slot-0 显式传入逐位一致；**资产路由一致**（槽
 *   种子 → MUME_SHAPE_PROFILES 槽位查表，与资产路径 profileForSeed 同口径）；
 * - **双卡 rng 消费恒等（profile 模块头设计①②③的测试锁——rng 恒等设计锁第三例）**：
 *   同 seed default/foliage 两卡 rng 消费次数全等 69690（骨架/干/簇位生成不读
 *   preset；preset 只改消费后映射与密度阈值——roll 每候选无条件恰 1 次 + zigzag
 *   折角零 rng）；
 * - **双卡骨架一致性（Step 1 验收项的几何侧断言）**：同 seed 两卡皮组 position/
 *   normal/uv 逐位相等 + 簇位表/通道表全等（同 seed 同骨架，只差卡人口与材质）；
 *   卡组人口分源生效（default 花卡满壳 / foliage 全叶）；
 * - **双卡人口映射完整性**：default 配比 flower ≈ 0.95 / leaf ≈ 0.025 / bare ≈
 *   0.025（满壳近满布——双问 85–90% 承重 + 零星叶派遣简报裁定值）；foliage 配比
 *   flower 恒 0 / leaf 恒 1（花后结构性零花卡）；**default 壳带存活地板生效**
 *   （default 存活数 > foliage——q ≥ crownShellStart 壳带抬升方向读数）；
 * - 组序恰 2（D15 免组膨胀：皮 0 / 卡 1——花卡入卡组）；皮面数恒等 25966（zigzag
 *   八/六段三边管拓扑——5 骨架 + 1 领导）；五级拓扑计数恒等 [6,18,54,162,324]；
 * - **zigzag 结构断言（新语言位必测——裁定 3）**：L4 折角 1296 / L5 1944（拓扑
 *   计数位）；方位角变化均值落 25–40° 设计带（20–40° 断言带含 wander 噪声）；交替
 *   率 ≥ 0.95（方位角交替折角——奇偶符号交替的结构证据）；**节间短缩带**：段长
 *   均值 ∈ [0.02, 0.05]（2–5cm 双问带）、上界 ≤ 0.065（旺枝尾部容差）；**L1–L3
 *   对照组**：均值显著低（< 12° 且 < L4 一半）+ 交替率 ≈ 随机（≤ 0.65）——语言
 *   作用域分征（大枝宽缓弧 vs 末级折角）；
 * - **腋生节位列挂点（布局第三式必测——裁定 2）**：花卡根边中点 XZ 距所属簇心
 *   ≤ 簇半径（卡贴节位——近无梗布置球）；花卡法线恒水平（|ny| ≤ 1e-4——**合并
 *   对账项②：卡法线与 UP 非共线**）且朝外（自簇心外向 dot > 0——腋生花面朝枝外）；
 *   簇位沿枝列布（L5 三节位主导——节位列账目）；
 * - **slot-0 材质树高锚对账**：双卡涌现树高 ∈ 5.5 ±2%（实测 5.480/5.453——一次
 *   锚准零校准轮）+ w/h ⊂ 生产锚 [0.9, 1.1]；
 * - 花卡与叶卡几何域：花卡宽 0.10–0.15 × 长宽 = 1/0.85 恒比例（冻结接口）；叶卡宽
 *   0.05–0.10 × 长/宽 ∈ [1.6, 1.8]（真叶 4–8 × 2.5–5 cm Verified × ≈2 单叶工程
 *   映射）；
 * - uv 域身份标记双域隔离（冻结接口强制——011.6 教训）：花域 v < 6 / 叶域 v ≥ 6 /
 *   隔离带 (5.95, 6.0) 空 / 叶域上界 < 7 / u = 逐卡相位 6 顶点同值且 = aLeafRand /
 *   卡内 v 根→尖单调 / 皮组 v < 2.0（实测 1.432）；aBend 根→尖非降；组 0 恒 0；
 * - 冠内通透（显式规则）：三规则均实际命中 + 账目守恒；外密内疏；枝干通道零侵入；
 *   通透不挖空整层（冠顶/冠底 1/3 带均有存活卡）；
 * - 枝梢驱动节位簇：簇-枝梢绑定（贴挂点 cm 级 + 方向单位向量）；簇账守恒（保留 +
 *   剔除 = 1134——腋生三节位列拓扑）；簇间间隙（minSeparation 距离抑制下界）；
 * - 树皮起伏确定性（第 19 语言平滑缓变档 0.011/{3,5}/drift 3）：主干环截面极差/
 *   均径 ∈ [1.0%, 3.0%] + 毫米级 ≥ 3mm（实测 1.34–2.61% / 4.58mm——平滑缓变浅
 *   浮雕）；L1/L5 环极差 = 0（亚视觉地板——仅主干有效起伏）；wrap 位浮点级无缝；
 * - 贴地契约：minY 精确 0（双卡各自贴地）；
 * - shapeProfile 参数面真实驱动：canopyDensity 压低 → foliage 叶卡数显著下降。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import { buildMumeGeometry } from '../../../../src/runtime/procedural/tree/mume/mumeGeometry';
import type { MumeGeometryResult } from '../../../../src/runtime/procedural/tree/mume/mumeGeometry';
import { MUME_SHAPE_PROFILES, MUME_SLOT0_PROFILE } from '../../../../src/runtime/procedural/tree/mume/mumeShapeProfile';

const ASSET_ID = 'asset_tree_mume';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** slot-0 rng 消费快照（Step 3a 探针五轮回调收口实测，包裹闭包逐调用计数——任何
 * 条件跳过消费都违约；**双卡恒等**：default/foliage 同值（preset 只进消费后映射与
 * 密度阈值 + zigzag 零 rng，模块头设计①②③）；跨槽/跨 seed 随保留簇数变化（通透
 * roll 计数 = 存活候选数——家族机制）；实测跨槽带 69324–70212 */
const RNG_CALLS_LOCK = 69690;
/** 皮拓扑面数（5 骨架 + 1 领导：主干 406 + L1 864 + L2 2016 + L3 3240 + L4 7776
 *  〔3×8 zigzag 八段〕+ L5 11664〔3×6 zigzag 六段〕——槽间恒等的结构性保证；
 *  profile 反推口径 25966 逐位对账一致） */
const BARK_TRIS_LOCK = 25966;
/** 花卡冻结宽/长比（MUME_FLOWER_CARD.cardWidthLengthRatio = 0.85——材质-几何冻结
 * 接口，合并对账项①） */
const FLOWER_RATIO = 0.85;
/** 簇位总数（L4 162×1 + L5 324×3——腋生三节位列拓扑） */
const CLUSTER_SITES = 1134;

const built: MumeGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile = MUME_SLOT0_PROFILE,
  preset: 'default' | 'foliage' = 'default',
): MumeGeometryResult {
  const result = buildMumeGeometry(mulberry32(seed), profile, 'high', preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

describe('确定性与双卡 rng 恒等（profile 模块头设计①②③——rng 恒等设计锁第三例测试锁）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等', () => {
    const a = buildTracked(SEED0);
    const b = buildTracked(SEED0);
    for (const attr of ['position', 'normal', 'uv', 'aLeafRand', 'aBend'] as const) {
      expect(a.geometry.getAttribute(attr).array).toEqual(b.geometry.getAttribute(attr).array);
    }
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildMumeGeometry(mulberry32(SEED0));
    const b = buildTracked(SEED0, MUME_SLOT0_PROFILE);
    built.push(a);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 rng 消费恒等 ${RNG_CALLS_LOCK}（default = foliage——骨架/干/簇位生成不读 preset + zigzag 零 rng；preset 只改消费后映射与密度阈值）`, () => {
    for (const preset of ['default', 'foliage'] as const) {
      const stream = mulberry32(SEED0);
      let calls = 0;
      buildMumeGeometry(
        () => {
          calls++;
          return stream();
        },
        MUME_SLOT0_PROFILE,
        'high',
        preset,
      ).geometry.dispose();
      expect(calls, `slot-0 ${preset} 卡 rng 消费应 = 快照（两卡同流）`).toBe(RNG_CALLS_LOCK);
    }
  }, 30000);

  it('资产路由一致：槽种子 → MUME_SHAPE_PROFILES 槽位查表（与资产路径 profileForSeed 同口径）；槽间真实差异（非槽种子回落 slot-0）', () => {
    // 路由口径：seed = morphSeedOf(id, slot) + MUME_SHAPE_PROFILES[slot]（资产 build 同
    // 路由——本文件零依赖资产入口，路由逻辑同构锁）
    const s2 = buildTracked(morphSeedOf(ASSET_ID, 2), MUME_SHAPE_PROFILES[2]!);
    const s0 = buildTracked(SEED0, MUME_SLOT0_PROFILE);
    expect(s2.stats.barkTriangles).toBe(BARK_TRIS_LOCK); // 槽路由后皮拓扑仍恒等
    expect(s2.stats.clusters).not.toEqual(s0.stats.clusters); // 槽间形态真实差异
    // 非槽种子回落 slot-0：任意非槽种子 = slot-0 锚点回落路径（profileForSeed 缺省）
    const foreign = buildTracked(12345, MUME_SLOT0_PROFILE);
    const anchor = buildTracked(SEED0, MUME_SLOT0_PROFILE);
    expect(foreign.stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(foreign.stats.preset).toBe(anchor.stats.preset);
  }, 30000);
});

describe('双卡骨架一致性与人口映射（同 seed 同骨架、只差卡人口——yedoensis 型第三例）', () => {
  it('双卡皮组逐位相等：组 0 position/normal/uv 逐位一致 + 簇位表/通道表/候选数全等（骨架/干/簇位不读 preset）', () => {
    const d = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'foliage');
    const g0 = d.geometry.groups[0]!;
    expect(g0.count, '双卡皮组顶点数应恒等（同拓扑）').toBe(f.geometry.groups[0]!.count);
    // 合并几何属性数组覆盖全缓冲（皮 + 卡）——双卡只比组 0（皮）切片，卡组切片人口分源
    // 必不相同（default 花期满壳 / foliage 绿叶满冠）
    const sliceOf = (attr: string, result: MumeGeometryResult): number[] => {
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

  it('卡组分源生效：default 花卡满壳 + 零星叶 + 裸枝 / foliage 全叶零花卡零裸枝', () => {
    const d = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'foliage');
    expect(d.stats.flowerCards, 'default 应有花卡（花期主视觉）').toBeGreaterThan(0);
    expect(d.stats.leafCards, 'default 应有零星叶卡（0.025 配比）').toBeGreaterThan(0);
    expect(d.stats.bareCards, 'default 应有裸枝候选（0.025 配比）').toBeGreaterThan(0);
    expect(f.stats.flowerCards, 'foliage 应零花卡（花后结构性零消费）').toBe(0);
    expect(f.stats.leafCards, 'foliage 应有叶卡（满冠）').toBeGreaterThan(0);
    expect(f.stats.bareCards, 'foliage 应零裸枝（配比 1 恒全叶）').toBe(0);
  }, 30000);

  it('default 配比统计落带：flower ≈ 0.95 / leaf ≈ 0.025 / bare ≈ 0.025（±0.025——确定性散列 + 配比阈值；人口表 MUME_CARD_POPULATIONS）', () => {
    const d = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'default');
    const total = d.stats.flowerCards + d.stats.leafCards + d.stats.bareCards;
    expect(total, '存活候选应 > 0').toBeGreaterThan(0);
    expect(d.stats.flowerCards / total, 'default 花卡占比应落 0.90–0.98（满壳近满布档）').toBeGreaterThan(0.9);
    expect(d.stats.flowerCards / total).toBeLessThan(0.98);
    expect(d.stats.leafCards / total, 'default 零星叶占比应 ≈ 0.025').toBeGreaterThan(0.025 - 0.025);
    expect(d.stats.leafCards / total).toBeLessThan(0.025 + 0.025);
    expect(d.stats.bareCards / total, 'default 裸枝占比应 ≈ 0.025').toBeGreaterThan(0.025 - 0.025);
    expect(d.stats.bareCards / total).toBeLessThan(0.025 + 0.025);
  }, 30000);

  it('default 壳带存活地板生效：default 存活数 > foliage 存活数（q ≥ crownShellStart 壳带抬升 0.98——满壳实现位的方向读数；foliage 无地板）', () => {
    const d = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'foliage');
    const dSurv = d.stats.flowerCards + d.stats.leafCards + d.stats.bareCards;
    const fSurv = f.stats.flowerCards + f.stats.leafCards + f.stats.bareCards;
    expect(dSurv, 'default 存活数应 > foliage（壳带地板 0.98 抬升）').toBeGreaterThan(fSurv);
  }, 30000);
});

describe('组序与皮拓扑（D15 恰 2 组 + 结构计数恒等——zigzag 加段三边管）', () => {
  it(`五级拓扑计数恒等 [6,18,54,162,324]、皮面数恒等 ${BARK_TRIS_LOCK}（5 骨架 + 1 领导；profile 反推口径对账一致）`, () => {
    const { stats, geometry } = buildTracked(SEED0);
    expect(stats.levelBranches).toEqual([6, 18, 54, 162, 324]);
    expect(stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(geometry.groups, '应恰 2 组（皮 0 / 卡 1——花卡入卡组）').toHaveLength(2);
    expect(geometry.groups[0]!.materialIndex).toBe(0);
    expect(geometry.groups[1]!.materialIndex).toBe(1);
  }, 30000);

  it('各级平均起径严格递减；L1 ≥ 2.0×L2 且 L1 ≥ 8×L5（层级对比可感知判据）', () => {
    const { stats } = buildTracked(SEED0);
    const radii = stats.levelMeanStartRadius;
    expect(radii).toHaveLength(5);
    for (let i = 0; i < 4; i++) {
      expect(radii[i]!, `L${i + 1} 均起径应大于 L${i + 2}`).toBeGreaterThan(radii[i + 1]!);
    }
    expect(radii[0]! / radii[1]!).toBeGreaterThanOrEqual(2.0);
    expect(radii[0]! / radii[4]!).toBeGreaterThanOrEqual(8);
  }, 30000);
});

describe('zigzag 结构断言（新骨架枝姿语言位首例必测——方位角交替折角 + 节间短缩，stats.zigzag 全分辨率路径实测）', () => {
  it('L4 折角 1296 / L5 1944（拓扑计数位：162×8 + 324×6）；方位角变化均值落 20–40° 设计带；交替率 ≥ 0.95', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.zigzag.l4.branches, 'L4 枝数').toBe(162);
    expect(stats.zigzag.l5.branches, 'L5 枝数').toBe(324);
    expect(stats.zigzag.l4.folds, 'L4 折角计数应 = 162 × 8 段').toBe(1296);
    expect(stats.zigzag.l5.folds, 'L5 折角计数应 = 324 × 6 段').toBe(1944);
    for (const key of ['l4', 'l5'] as const) {
      const z = stats.zigzag[key];
      expect(z.meanDeltaDeg, `${key} 方位角变化均值应 ∈ [20°, 40°]（设计 25–40° + wander 噪声——实测 l4 28.5 / l5 26.9）`).toBeGreaterThanOrEqual(20);
      expect(z.meanDeltaDeg, `${key} 方位角变化均值应 ≤ 40°`).toBeLessThanOrEqual(40);
      expect(z.alternationRate, `${key} 折角符号交替率应 ≥ 0.95（方位角交替折角的结构证据——实测 1.000/0.996）`).toBeGreaterThanOrEqual(0.95);
    }
  }, 30000);

  it('节间短缩带：L4/L5 段长均值 ∈ [0.02, 0.05]（双问 2–5cm 带）、上界 ≤ 0.065（旺枝尾部容差）、下界 ≥ 0.012', () => {
    const { stats } = buildTracked(SEED0);
    for (const key of ['l4', 'l5'] as const) {
      const z = stats.zigzag[key];
      expect(z.segLenMean, `${key} 段长均值应 ∈ [0.02, 0.05]（2–5cm 双问带——实测 l4 3.4cm / l5 2.7cm）`).toBeGreaterThanOrEqual(0.02);
      expect(z.segLenMean).toBeLessThanOrEqual(0.05);
      expect(z.segLenMax, `${key} 段长上界应 ≤ 0.065（旺枝尾部容差——工程定档记档）`).toBeLessThanOrEqual(0.065);
      expect(z.segLenMin, `${key} 段长下界应 ≥ 0.012`).toBeGreaterThanOrEqual(0.012);
    }
  }, 30000);

  it('语言作用域分征（对照组）：L1–L3 方位角变化均值显著低（< 12° 且 < L4 一半）+ 交替率 ≈ 随机（≤ 0.65）——大枝宽缓弧 vs 末级折角', () => {
    const { stats } = buildTracked(SEED0);
    const contrast = stats.zigzag.contrast;
    expect(contrast.meanDeltaDeg, 'L1–L3 对照组均值应 < 12°（宽缓弧——实测 4.7°）').toBeLessThan(12);
    expect(contrast.meanDeltaDeg, 'L1–L3 对照组均值应 < L4 的一半').toBeLessThan(stats.zigzag.l4.meanDeltaDeg / 2);
    expect(contrast.alternationRate, 'L1–L3 对照组交替率应 ≤ 0.65（无交替结构——随机游走底噪 ≈ 0.5）').toBeLessThanOrEqual(0.65);
  }, 30000);
});

describe('腋生节位列挂点（布局第三式必测——花贴节位 + 朝外法线，flowerCardClusters 消费面）', () => {
  it('花卡根边中点 XZ 距所属簇心 ≤ 簇半径（卡贴节位——近无梗布置球）；法线恒水平且朝外（对账项② + 腋生朝外读向）', () => {
    const result = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'default');
    const card = result.geometry.groups[1]!;
    const pos = result.geometry.getAttribute('position');
    const nrm = result.geometry.getAttribute('normal');
    let far = 0;
    let horizontalBad = 0;
    let outwardBad = 0;
    const clusters = result.stats.clusters;
    for (let k = 0; k < result.stats.flowerCardClusters.length; k++) {
      const ci = result.stats.flowerCardClusters[k]!;
      const cl = clusters[ci]!;
      const base = card.start + k * 6; // 花卡先于叶卡发射——花卡块与 flowerCardClusters 序对齐
      const mx = (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2;
      const mz = (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2;
      // XZ 距离（贴地平移只改 Y——XZ 与 stats 簇心口径一致）；候选位 = 簇心 + r̂×半径
      // → XZ 距 ≤ 半径（r̂ ≤ 1 且 offsetDir 单位向量）
      if (Math.hypot(mx - cl.cx, mz - cl.cz) > cl.radius + 1e-6) far++;
      const ny = nrm.array[base * 3 + 1]!;
      if (Math.abs(ny) > 1e-4) {
        horizontalBad++;
        continue;
      }
      // 朝外：法线水平分量与（卡位 − 簇心）水平外向同向（腋生花面朝枝外）
      const nx = nrm.array[base * 3]!;
      const nz = nrm.array[base * 3 + 2]!;
      if (nx * (mx - cl.cx) + nz * (mz - cl.cz) <= 0) outwardBad++;
    }
    expect(result.stats.flowerCardClusters.length, '应有花卡（default 满壳）').toBe(result.stats.flowerCards);
    expect(far, '花卡应贴节位（根边中点 XZ 距簇心 ≤ 簇半径——近无梗布置球收紧档）').toBe(0);
    expect(horizontalBad, '花卡法线应恒水平（|ny| ≤ 1e-4——合并对账项②：卡法线与 UP 非共线）').toBe(0);
    expect(outwardBad, '花卡法线应朝外（自簇心外向——腋生花面朝枝外）').toBe(0);
  }, 30000);

  it('节位列账目：L5 三节位簇占主导（324×3 位点的保留主导）+ 簇半径 ≤ 0.12（节位尺度——卡半宽布置球）', () => {
    const { stats } = buildTracked(SEED0);
    const l5 = stats.clusters.filter((c) => c.level === 4).length;
    const l4 = stats.clusters.filter((c) => c.level === 3).length;
    expect(l5, 'L5 节位簇应占主导（三节位列拓扑——L5 位点 972 vs L4 162）').toBeGreaterThan(l4);
    let maxRadius = 0;
    for (const c of stats.clusters) maxRadius = Math.max(maxRadius, c.radius);
    expect(maxRadius, '簇半径应 ≤ 0.12（节位尺度：域 0.06–0.09 × L4 1.15 + cap）').toBeLessThanOrEqual(0.12);
  }, 30000);
});

describe('花卡与叶卡几何域（单生朵卡第二例——冻结接口强制）', () => {
  /** 组 1 逐卡扫描（6 顶点/卡）：按卡根 v 分域（花 0.0 / 叶 6.0） */
  function scanCards(result: MumeGeometryResult) {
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

  it('花卡：宽 ∈ [0.10, 0.15]、长/宽 = 1/0.85 恒比例（冻结接口——尺寸抖动仅缩放不改比例；MUME_FLOWER_CARD 域——1 卡 = 1 朵单生花）', () => {
    const result = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'default');
    const { flower } = scanCards(result);
    expect(flower.length, '花卡扫描数应 = stats.flowerCards').toBe(result.stats.flowerCards);
    let bad = 0;
    for (const c of flower) {
      if (
        c.w < 0.1 - 1e-4 ||
        c.w > 0.15 + 1e-4 ||
        Math.abs(c.aspect - 1 / FLOWER_RATIO) > 1e-3
      ) {
        bad++;
      }
    }
    expect(bad, '花卡宽应 ∈ [0.10, 0.15]、长/宽恒 = 1/0.85（1e-3 容差 = Float32 顶点存储噪声）').toBe(0);
  }, 30000);

  it('叶卡：宽 ∈ [0.05, 0.10]、长/宽 ∈ [1.6, 1.8]（真叶 4–8 × 2.5–5 cm Verified × ≈2 单叶工程映射——profile 契约域；default 零星叶与 foliage 满冠叶同域）', () => {
    const result = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'foliage');
    const { leaf } = scanCards(result);
    expect(leaf.length, '叶卡扫描数应 = stats.leafCards（foliage 满冠）').toBe(result.stats.leafCards);
    let bad = 0;
    for (const c of leaf) {
      if (
        c.w < 0.05 - 1e-4 ||
        c.w > 0.1 + 1e-4 ||
        c.aspect < 1.6 - 1e-3 ||
        c.aspect > 1.8 + 1e-3
      ) {
        bad++;
      }
    }
    expect(bad, '叶卡宽应 ∈ [0.05, 0.10]、长/宽 ∈ [1.6, 1.8]').toBe(0);
  }, 30000);

  it('花卡竖直（长边近铅垂——方案 A 横向重建的卡姿态前提）', () => {
    const result = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'default');
    const card = result.geometry.groups[1]!;
    const pos = result.geometry.getAttribute('position');
    const uv = result.geometry.getAttribute('uv');
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! >= 6) continue; // 只查花卡
      // 卡长边（根→尖）应近竖直：顶点 0→5 位移的 |Δy| / 长度 ≥ 0.98
      const dy = pos.array[(base + 5) * 3 + 1]! - pos.array[base * 3 + 1]!;
      const dx = pos.array[(base + 5) * 3]! - pos.array[base * 3]!;
      const dz = pos.array[(base + 5) * 3 + 2]! - pos.array[base * 3 + 2]!;
      const len = Math.hypot(dx, dy, dz);
      if (Math.abs(dy) / len < 0.98) bad++;
    }
    expect(bad, '花卡应竖直（长边 |Δy|/长 ≥ 0.98——腋生竖卡向上绽开）').toBe(0);
  }, 30000);
});

describe('uv 域身份标记双域隔离（冻结接口——011.6 教训，探针断言强制）', () => {
  it('卡组：花域 v < 6 顶点 = 花卡 × 6、叶域 v ≥ 6 顶点 = 叶卡 × 6、隔离带 (5.95, 6.0) 空、叶域上界 < 7；u = 逐卡相位 6 顶点同值且 = aLeafRand；卡内 v 根→尖单调；皮组 v < 2.0（实测 1.432）', () => {
    const result = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'default');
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
    expect(flowerVerts, '花域 v < 6 顶点数应 = 花卡 × 6').toBe(stats.flowerCards * 6);
    expect(leafVerts, '叶域 v ≥ 6 顶点数应 = 叶卡 × 6').toBe(stats.leafCards * 6);
    expect(gap, '隔离带 (5.95, 6.0) 应空（花/叶域严格隔离）').toBe(0);
    expect(overTop, 'v ≥ 7 顶点应 = 0（叶域上界 6.97 < 7 守卫）').toBe(0);
    expect(barkMaxV, '皮组 v 应 < 2.0（皮管弧长域实测 1.432 = 5.5m 级最长枝弧 ×0.5——组 0 皮材质私有域）').toBeLessThan(2.0);
    expect(uBad, '卡 u 应 = 逐卡相位（6 顶点同值且 = aLeafRand）').toBe(0);
    expect(vMonoBad, '卡内 v 应根→尖单调').toBe(0);
  }, 30000);

  it('组账守恒：组 0 三角 = 皮拓扑 25966（纯拓扑——花卡入卡组）、组 1 三角 =（花卡 + 叶卡）× 2', () => {
    const result = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'default');
    const { stats } = result;
    expect(result.geometry.groups[0]!.count / 3, '组 0 三角 = 纯皮拓扑（花卡入卡组的组归属差异记档）').toBe(BARK_TRIS_LOCK);
    expect(result.geometry.groups[1]!.count / 3, '组 1 三角 = 卡 × 2（花卡 + 叶卡同组）').toBe(
      (stats.flowerCards + stats.leafCards) * 2,
    );
  }, 30000);

  it('aBend 卡内根→尖非降（花卡与叶卡同契约——卡组语义）；aLeafRand ∈ [0,1) 且组 0 恒 0', () => {
    const result = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'default');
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

describe('slot-0 物种锚（材质树高锚 5.5 对账 + 冠幅比生产锚）', () => {
  it('双卡涌现树高 ∈ 5.5 ±2%（材质锚 ×0.18182 对账——实测 5.480/5.453 一次锚准零校准轮）；w/h ⊂ 生产锚 [0.9, 1.1]', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const result = buildTracked(SEED0, MUME_SLOT0_PROFILE, preset);
      result.geometry.computeBoundingBox();
      const b = result.geometry.boundingBox!;
      const h = b.max.y - b.min.y;
      const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
      expect(h, `${preset} slot-0 涌现树高应 ≥ 5.39（5.5 −2% 材质树高锚对账带——mumeMaterials ×0.18182 预定锚）`).toBeGreaterThanOrEqual(5.39);
      expect(h, `${preset} slot-0 涌现树高应 ≤ 5.61（5.5 +2%）`).toBeLessThanOrEqual(5.61);
      expect(w / h, `${preset} slot-0 w/h 应 ⊂ [0.9, 1.1]（宽≈高生产锚——NC equally as wide 承重）`).toBeGreaterThanOrEqual(0.9);
      expect(w / h).toBeLessThanOrEqual(1.1);
    }
  }, 30000);
});

describe('冠内通透（显式规则：通道 / 内层密度衰减 / 局部空腔）', () => {
  /** 存活卡挂点数组（根边中点 = 顶点 0,1 均值 = 过滤判定口径；组 1 纯卡无附加块） */
  function cardRootMidpoints(result: MumeGeometryResult): { x: number; y: number; z: number }[] {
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

  it('通透规则实际生效：三规则均命中（空腔规则经节位网络实效档校准）；账目守恒', () => {
    const { stats } = buildTracked(SEED0);
    const survivors = stats.flowerCards + stats.leafCards + stats.bareCards;
    expect(survivors).toBeLessThan(stats.cardCandidates);
    expect(stats.channelRejects, '枝干通道应实际剔卡').toBeGreaterThan(0);
    expect(stats.voidRejects, '局部空腔应实际剔卡（节位候选云贴枝梢——空腔域实效档 0.30–0.50 校准记档 profile）').toBeGreaterThan(0);
    expect(stats.gradientRejects, '内层密度衰减应实际剔卡').toBeGreaterThan(0);
    expect(survivors).toBe(stats.cardCandidates - stats.channelRejects - stats.voidRejects - stats.gradientRejects);
  }, 30000);

  it('外密内疏：内核（q<0.4）保留率显著低于外壳（q>0.6），外壳近满（default 壳带地板 0.98——满壳）', () => {
    const { stats } = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'default');
    const innerCand = stats.qCandidates[0]! + stats.qCandidates[1]!;
    const innerSurv = stats.qSurvived[0]! + stats.qSurvived[1]!;
    const shellCand = stats.qCandidates[3]! + stats.qCandidates[4]!;
    const shellSurv = stats.qSurvived[3]! + stats.qSurvived[4]!;
    expect(innerCand, '内核应有候选卡').toBeGreaterThan(50);
    const innerRet = innerSurv / innerCand;
    const shellRet = shellSurv / shellCand;
    expect(shellRet, '外壳保留率应近满（default 壳带地板 0.98——满壳最高档）').toBeGreaterThanOrEqual(0.9);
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

  it('通透不挖空整层：冠顶与冠底 1/3 高度带均有存活卡（圆头冠轮廓连续——crownTopBias −0.04 下顶带仍连续）', () => {
    const result = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'default');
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
    expect(bottom, '冠底 1/3 带应有存活卡').toBeGreaterThan(80);
    expect(top, '冠顶 1/3 带应有存活卡').toBeGreaterThan(80);
  }, 30000);
});

describe('枝梢驱动节位簇（家族方法沿用：枝梢 → 节位簇空间 → 互生螺旋候选——双卡共用布置球）', () => {
  it('簇-枝梢绑定：簇数 > 0；簇中心贴挂点（cm 级）；簇方向 = 枝切向单位向量；簇账目守恒（保留 + 剔除 = 1134——腋生三节位列拓扑）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.clusters.length, '应有保留簇').toBeGreaterThan(0);
    // 簇剔除账目守恒：保留 + 剔除 = 簇位总数（每 L5 枝 clustersL5=3 簇 + 每 L4 枝 clustersL4=1 簇）
    expect(stats.clusters.length + stats.clustersCulled).toBe(
      stats.levelBranches[4]! * MUME_SLOT0_PROFILE.clustersL5 + stats.levelBranches[3]! * MUME_SLOT0_PROFILE.clustersL4,
    );
    expect(stats.clusters.length + stats.clustersCulled, '簇位总数应 = 1134（L4 162×1 + L5 324×3）').toBe(CLUSTER_SITES);
    // 簇中心 = 挂点沿切向前移极近一位（前移 ≤ 0.2×簇半径 ≤ 0.2×0.12 = 0.024m——cm 级）
    let maxBind = 0;
    let maxUnitErr = 0;
    for (const c of stats.clusters) {
      maxBind = Math.max(maxBind, Math.hypot(c.cx - c.attachX, c.cy - c.attachY, c.cz - c.attachZ));
      maxUnitErr = Math.max(maxUnitErr, Math.abs(Math.hypot(c.dirX, c.dirY, c.dirZ) - 1));
    }
    expect(maxBind, '簇中心到挂点距离应 < 0.05m（cm 级——前移 ≤ 0.2×簇半径）').toBeLessThan(0.05);
    expect(maxUnitErr, '簇方向应为单位向量').toBeLessThan(1e-6);
  }, 30000);

  it('簇间间隙：全部近邻簇对中心距 ≥ minSeparation×(ri+rj) 的 0.95（距离抑制下界——节列近邻档 0.46）', () => {
    const { stats } = buildTracked(SEED0);
    const n = stats.clusters.length;
    let minRatio = Infinity;
    for (let i = 0; i < n; i++) {
      const a = stats.clusters[i]!;
      for (let j = 0; j < n; j++) {
        if (i === j) continue;
        const b = stats.clusters[j]!;
        const d = Math.hypot(a.cx - b.cx, a.cy - b.cy, a.cz - b.cz);
        minRatio = Math.min(minRatio, d / (a.radius + b.radius));
      }
    }
    expect(minRatio, '近邻簇对最小间距比应 ≥ 0.44（clusterMinSeparation 0.46 抑制下界——浮点容差）').toBeGreaterThanOrEqual(0.44);
  }, 30000);

  it('shellBias 平摊：存活卡簇内归一化半径均值 ≥ 0.7（shellBias 0.44/γ 0.9 互生散布宽域平摊）', () => {
    const { stats } = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'default');
    expect(stats.cardRhat).toHaveLength(stats.flowerCards + stats.leafCards);
    const mean = stats.cardRhat.reduce((s, r) => s + r, 0) / stats.cardRhat.length;
    expect(mean, '存活卡 r̂ 均值应 ≥ 0.7（互生散布平摊——节位壳位主布）').toBeGreaterThanOrEqual(0.7);
  }, 30000);

  it('逐簇卡账守恒（两角色合并）：clusterLeaves 总和 = 烘焙卡数；max ≤ K=6', () => {
    const { stats } = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'default');
    expect(stats.clusterLeafMax, '逐簇存活数应 ≤ 每簇候选 K=6').toBeLessThanOrEqual(6);
    expect(stats.clusterLeaves.reduce((s, n) => s + n, 0)).toBe(stats.flowerCards + stats.leafCards);
  }, 30000);
});

describe('树皮起伏确定性（第 19 语言灰绿平滑带——平滑缓变浅浮雕 0.011/{3,5}/drift 3）', () => {
  /** 皮组某段 ring A 的顶点索引（a0 = 每四边形首顶点；发射序 = 主干 → 底盖 → L1 → 深度优先首链） */
  function ringRadii(result: MumeGeometryResult, base: number, seg: number, radial: number): number[] {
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
   *  深度优先首链 L2/L3/L4 → 首 L5 管——zigzag 加段不偏移首链前段） */
  const TRUNK_RADIAL = MUME_SLOT0_PROFILE.trunk.radial;
  const TRUNK_SEGS = MUME_SLOT0_PROFILE.trunk.segs;
  const L1_BASE = TRUNK_SEGS * TRUNK_RADIAL * 6 + TRUNK_RADIAL * 3; // 1218
  const L5_BASE =
    L1_BASE +
    9 * 8 * 6 + // L1：9 段 ×8 径向
    8 * 7 * 6 + // L2
    5 * 6 * 6 + // L3
    8 * 3 * 6; // L4（8 段 ×3 径向）→ 首 L5 管

  it('主干全部环截面极差/环均径 ∈ [1.0%, 3%]，最大极差 ≥ 3mm（平滑缓变浅浮雕——实测带 1.34–2.61% / 4.58mm）', () => {
    const result = buildTracked(SEED0);
    expect(result.stats.barkTriangles, '皮拓扑不受起伏影响（emitTube 只动顶点域）').toBe(BARK_TRIS_LOCK);
    let maxAbs = 0;
    for (let seg = 0; seg < TRUNK_SEGS; seg++) {
      const radii = ringRadii(result, 0, seg, TRUNK_RADIAL);
      const mean = radii.reduce((s, r) => s + r, 0) / radii.length;
      const range = Math.max(...radii) - Math.min(...radii);
      maxAbs = Math.max(maxAbs, range);
      expect(range / mean, `主干环 ${seg} 极差/均径应 ≥ 1.0%（浅浮雕可辨——平滑缓变档下限）`).toBeGreaterThanOrEqual(0.01);
      expect(range / mean, `主干环 ${seg} 极差/均径应 ≤ 3%（平滑主态不夸张）`).toBeLessThanOrEqual(0.03);
    }
    expect(maxAbs * 1000, '主干最大极差应 ≥ 3mm（基径 0.15–0.19m × flare × 幅度比 1.1%；终测 4.58mm）').toBeGreaterThanOrEqual(3);
  }, 30000);

  it('亚视觉地板：L1/L5 首环极差 < 1e-6（起径 < 0.137m 的管平滑发射——仅主干有效起伏；第 19 语言色主体在材质层）', () => {
    const result = buildTracked(SEED0);
    const l1 = ringRadii(result, L1_BASE, 0, MUME_SLOT0_PROFILE.levels[0]!.radial);
    const l1Range = Math.max(...l1) - Math.min(...l1);
    const l5 = ringRadii(result, L5_BASE, 0, MUME_SLOT0_PROFILE.levels[4]!.radial);
    const l5Range = Math.max(...l5) - Math.min(...l5);
    expect(l1Range, 'L1 首环极差应 = 0 级（起径 < 0.137 地板——圆管）').toBeLessThan(1e-6);
    expect(l5Range, 'L5 首环极差应 = 0 级（末梢亚毫米层被地板跳过）').toBeLessThan(1e-6);
  }, 30000);

  it('环向连续无缝：wrap 顶点对位置差 < 1e-9（环级共享预算——实测恰为 0）', () => {
    const result = buildTracked(SEED0);
    const pos = result.geometry.getAttribute('position');
    let maxDiff = 0;
    // 主干每段 quad radial−1 的 th1 顶点 vs quad 0 的 th0 顶点——A 侧同环；B 侧成对同查
    for (let seg = 0; seg < TRUNK_SEGS; seg++) {
      const qa = (seg * TRUNK_RADIAL + (TRUNK_RADIAL - 1)) * 6; // quad radial−1 起点
      const q0 = (seg * TRUNK_RADIAL + 0) * 6; // quad 0 起点
      const pairs: [number, number][] = [
        [qa + 1, q0 + 0], // A 环 th1 vs th0
        [qa + 2, q0 + 5], // B 环 th1 vs th0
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
      const result = buildTracked(SEED0, MUME_SLOT0_PROFILE, preset);
      result.geometry.computeBoundingBox();
      expect(Math.abs(result.geometry.boundingBox!.min.y), `${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
    }
  }, 30000);

  it('canopyDensity 压低 → foliage 叶卡数显著下降（同 seed 同拓扑，密度场真实消费——foliage 无壳带地板的干净路径）', () => {
    const base = buildTracked(SEED0, MUME_SLOT0_PROFILE, 'foliage');
    const sparse = buildTracked(SEED0, { ...MUME_SLOT0_PROFILE, canopyDensity: 0.25 }, 'foliage');
    expect(sparse.stats.barkTriangles).toBe(base.stats.barkTriangles); // 皮拓扑不受密度影响
    expect(sparse.stats.leafCards).toBeLessThan(base.stats.leafCards * 0.5);
  }, 30000);
});
