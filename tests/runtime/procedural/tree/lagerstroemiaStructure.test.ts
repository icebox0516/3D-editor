/**
 * tests/runtime/procedural/tree/lagerstroemiaStructure.test.ts —— 紫薇枝干结构真实性
 * 测试（T013.7 Step 3a，对称 micromalusStructure 组织——方法复制，数值锚为紫薇自己的
 * Step 3a 探针回调收口实测；**双卡分源（default = 绿叶满冠 / blossom = 夏季花叶同放
 * 混布——cerasifera 型第四例）+ 圆锥序卡新卡式（花型谱系第四式——序长/宽长比/
 * 顶生挂点/花外缘层分层）+ 干 twist 轴 + 混生叶序对生簇 + 无 aPetalRadial（冻结
 * 接口④）+ 材质树高锚 4.2 对账 = 紫薇独有断言面**）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildLagerstroemiaGeometry 消费扩展 stats，与
 * 资产入口契约（asset_tree_lagerstroemia.asset）互补——本文件锁「结构怎么长」，那边
 * 锁「契约怎么传」）：
 * - 确定性：同 rng seed + 同 shapeProfile + 同 preset 两次构建 → 全属性逐位相等、
 *   stats 账目全等；profile 缺省 = slot-0 显式传入逐位一致；**资产路由一致**（槽
 *   种子 → LAGERSTROEMIA_SHAPE_PROFILES 槽位查表，与资产路径 profileForSeed 同口径）；
 * - **双卡 rng 消费恒等（profile 模块头设计①②③的测试锁——第六例）**：同 seed
 *   default/blossom 两卡 rng 消费次数全等 77138（骨架/干/簇位生成不读 preset；preset
 *   只改消费后映射——roll 每候选无条件恰 1 次；twist/混生叶序/序卡方位轴/角色分层
 *   同为零 rng 确定性函数不破恒等）；
 * - **双卡骨架一致性（同 seed 同骨架，只差卡人口与材质）**：两卡皮组 position/
 *   normal/uv 逐位相等 + 簇位表/通道表/候选数全等 + 干 twist 侧移/对生簇账跨卡全等；
 *   卡组人口分源生效（default 绿叶满冠 / blossom 花序卡 + 成叶卡混布）；
 * - **双卡人口映射完整性**：blossom 配比 flower ≈ 0.55 / leaf ≈ 0.40 / bare ≈
 *   0.05（任务书初值 0.55/0.40/0.05——花外缘层语义起步；实测 0.540/0.412/0.048 =
 *   名义配比的实现读数：径向分层键控下花略低叶略高的全冠均值）；default 配比
 *   flower 恒 0 / leaf 恒 1（长季结构性零花卡）；两卡均无壳带地板（存活数相等
 *   ——无键控抬升分支）；
 * - 组序恰 2（D15 免组膨胀：皮 0 / 卡 1——圆锥序卡入卡组）+ **果不建模（裁定 10
 *   第七例——零果组零果账字段）**；皮面数恒等 22402（L4 5×5 / L5 4×3 拓扑——
 *   5 骨架 + 1 领导，micromalus 同拓扑）；五级拓扑计数恒等 [6,18,54,162,324]；
 * - **圆锥序卡布位（花型谱系第四式必测——裁定 2）**：花序卡根边中点距所属簇心 ≤
 *   簇半径（卡贴聚簇位——r̂ ≤ 1 × 簇半径）；花序卡法线恒水平（|ny| ≤ 1e-4——散列
 *   方位轴竖卡 + 方案 A 重建前提）+ 花序卡竖直（长边恰铅垂——序自枝梢向上竖立）；
 *   簇位沿枝端布位（L5 簇占主导——顶生聚簇账目：枝端簇倒序优先 + 近端候选让位
 *   ——Bean's "terminating the current year's growths" 直句）；**花外缘层 q 分层
 *   （裁定 1）**：花序卡候选径向深度 q 均值 0.764 > 成叶卡 0.675（花序顶生当年生
 *   新梢端 → 花层集中冠缘外层的方向证据）；
 * - **圆锥序卡几何域（冻结接口）**：序长 ∈ [0.10, 0.19] ⊂ Spec 7–20cm（三源直录
 *   + 双卡锚带窗硬约束收档）× 宽/长比 ∈ [0.55, 0.70]（锥形轮廓 subpyramidal——
 *   逐卡变幅）；朵数带 25–40 结构断言（LAGERSTROEMIA_PANICLE_CARD 常量——vs
 *   micromalus 朵数 4–7 一个量级上移 = 新卡式结构差异强度证据）；
 * - uv 域身份标记双域隔离（冻结接口强制——011.6 教训）：花序域 v < 6 / 叶域
 *   v ≥ 6 / 隔离带 (5.95, 6.0) 空 / 叶域上界 < 7 / u = 逐卡相位 6 顶点同值且 =
 *   aLeafRand / 卡内 v 根→尖单调 / 皮组 v < 1.1（实测 1.050——皮管弧长域，与卡域
 *   阈值 6.0 严格隔离）；aBend 根→尖非降；组 0 恒 0；**无 aPetalRadial（冻结接口
 *   ④——蕊/爪/心深缘浅径向全归 3b SDF 域内计算，vs micromalus 不需要）**；
 * - **slot-0 材质树高锚对账**：双卡涌现树高 ∈ 4.2 ±2%（实测 4.183/4.241——两卡差
 *   = 花序卡 0.10–0.19 卡长的卡尖上伸带，锚带对两卡各自成立——双卡锚带窗 0.058m ≤
 *   0.15 硬约束由序卡长上界 0.19 收档承载）+ w/h ⊂ 工程档 [0.85, 1.05]（卵圆-圆头
 *   ——冠形 Unknown 工程定档）；
 * - 冠内通透（显式规则）：三规则账目守恒 + 通道/空腔/密度场实际命中（slot-0 空腔
 *   命中 voidRejects = 136——4.2m 档空腔域 0.24–0.42 实效）；外密内疏；枝干通道
 *   零侵入；通透不挖空整层（冠顶/冠底 1/3 带均有存活卡）；
 * - 枝梢驱动顶生聚簇：簇-枝梢绑定（贴挂点 cm 级 + 方向单位向量）；簇账守恒
 *   （保留 392 + 剔除 418 = 810）；簇间间隙（minSeparation 0.46 距离抑制下界）；
 *   簇半径 ≤ 0.14（聚簇布置球域 0.07–0.12 × L4 1.15 + cap）；
 * - **干 twist 轴（裁定 6——「枝干多扭曲」FRPS 直证）**：主干站点最大 XZ 侧偏 ∈
 *   (0.1, 0.5)（实测 0.321——中距 S 剪影可辨档 + 单干立性不破；首轮 0.05 漂移实测
 *   0.734 近倾树读向 → 0.02 收档记档）；零 rng（跨卡恒等）；
 * - **混生叶序弱表达位（裁定 7）**：对生对 hash 门控子集簇存在（decussateClusters
 *   = 136 > 0）且 < 总簇的 0.45（门控 0.35 弱表达——主互生螺旋不翻转）；零 rng；
 * - 树皮起伏确定性（**第 4 语言同系变体冷灰域——平滑基 + 剥落斑块补层合成带**）：
 *   主干环截面极差/环均径 ∈ [1.5%, 3.2%] + 最大极差 ≥ 4.2mm（实测 [1.99%, 2.92%]/
 *   4.64mm——平滑基 0.011 + 斑块补层 0.006 合成，vs micromalus 纯平滑基 [1.0%,
 *   3.0%]/2.2mm 上移一档 = 补层读数）；L1/L5 首环极差 ≈ 0（亚视觉地板——仅主干
 *   有效起伏）；wrap 位浮点级无缝；
 * - 贴地契约：minY 精确 0（双卡各自贴地）；
 * - shapeProfile 参数面真实驱动：canopyDensity 压低 → default 叶卡数显著下降。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import { buildLagerstroemiaGeometry } from '../../../../src/runtime/procedural/tree/lagerstroemia/lagerstroemiaGeometry';
import type { LagerstroemiaGeometryResult } from '../../../../src/runtime/procedural/tree/lagerstroemia/lagerstroemiaGeometry';
import {
  LAGERSTROEMIA_PANICLE_CARD,
  LAGERSTROEMIA_SHAPE_PROFILES,
  LAGERSTROEMIA_SLOT0_PROFILE,
} from '../../../../src/runtime/procedural/tree/lagerstroemia/lagerstroemiaShapeProfile';

const ASSET_ID = 'asset_tree_lagerstroemia';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** slot-0 rng 消费快照（Step 3a 探针回调收口实测，包裹闭包逐调用计数——任何
 *  条件跳过消费都违约；**双卡恒等**：default/blossom 同值（preset 只进消费后映射，
 *  模块头设计①②③）；跨槽/跨 seed 随保留簇数变化（通透 roll 计数 = 存活候选数
 *  ——家族机制） */
const RNG_CALLS_LOCK = 77138;
/** 皮拓扑面数（5 骨架 + 1 领导：主干 406 + L1 864 + L2 2016 + L3 3240 + L4 8100
 *  〔5×5〕+ L5 7776〔4×3〕——槽间恒等的结构性保证；profile 反推口径 22402 逐位
 *  对账一致；micromalus 同拓扑同数） */
const BARK_TRIS_LOCK = 22402;
/** 簇位总数（L4 162×1 + L5 324×2——顶生聚簇拓扑：枝端簇倒序优先 + 近端候选让位） */
const CLUSTER_SITES = 810;
/** slot-0 保留簇快照（探针实测——簇级距离抑制 + 跨枝共位后的保留读数） */
const CLUSTERS_KEPT = 392;

const built: LagerstroemiaGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile = LAGERSTROEMIA_SLOT0_PROFILE,
  preset: 'default' | 'blossom' = 'default',
): LagerstroemiaGeometryResult {
  const result = buildLagerstroemiaGeometry(mulberry32(seed), profile, 'high', preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

describe('确定性与双卡 rng 恒等（profile 模块头设计①②③——测试锁）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等', () => {
    const a = buildTracked(SEED0);
    const b = buildTracked(SEED0);
    for (const attr of ['position', 'normal', 'uv', 'aLeafRand', 'aBend'] as const) {
      expect(a.geometry.getAttribute(attr).array).toEqual(b.geometry.getAttribute(attr).array);
    }
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildLagerstroemiaGeometry(mulberry32(SEED0));
    const b = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE);
    built.push(a);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 rng 消费恒等 ${RNG_CALLS_LOCK}（default = blossom——骨架/干/簇位生成不读 preset；preset 只改消费后映射；twist/混生叶序/序卡方位轴/角色分层零 rng）`, () => {
    for (const preset of ['default', 'blossom'] as const) {
      const stream = mulberry32(SEED0);
      let calls = 0;
      buildLagerstroemiaGeometry(
        () => {
          calls++;
          return stream();
        },
        LAGERSTROEMIA_SLOT0_PROFILE,
        'high',
        preset,
      ).geometry.dispose();
      expect(calls, `slot-0 ${preset} 卡 rng 消费应 = 快照（两卡同流）`).toBe(RNG_CALLS_LOCK);
    }
  }, 30000);

  it('资产路由一致：槽种子 → LAGERSTROEMIA_SHAPE_PROFILES 槽位查表（与资产路径 profileForSeed 同口径）；槽间真实差异（非槽种子回落 slot-0）', () => {
    // 路由口径：seed = morphSeedOf(id, slot) + LAGERSTROEMIA_SHAPE_PROFILES[slot]（资产 build 同
    // 路由——本文件零依赖资产入口，路由逻辑同构锁）
    const s2 = buildTracked(morphSeedOf(ASSET_ID, 2), LAGERSTROEMIA_SHAPE_PROFILES[2]!);
    const s0 = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE);
    expect(s2.stats.barkTriangles).toBe(BARK_TRIS_LOCK); // 槽路由后皮拓扑仍恒等
    expect(s2.stats.clusters).not.toEqual(s0.stats.clusters); // 槽间形态真实差异
    // 非槽种子回落 slot-0：任意非槽种子 = slot-0 锚点回落路径（profileForSeed 缺省）
    const foreign = buildTracked(12345, LAGERSTROEMIA_SLOT0_PROFILE);
    const anchor = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE);
    expect(foreign.stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(foreign.stats.preset).toBe(anchor.stats.preset);
  }, 30000);
});

describe('双卡骨架一致性与人口映射（同 seed 同骨架、只差卡人口——花叶同放型第四例）', () => {
  it('双卡皮组逐位相等：组 0 position/normal/uv 逐位一致 + 簇位表/通道表/候选数全等 + 干 twist 侧移/对生簇账跨卡全等（骨架/干/簇位/twist/叶序门控不读 preset）', () => {
    const d = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'default');
    const b = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'blossom');
    const g0 = d.geometry.groups[0]!;
    expect(g0.count, '双卡皮组顶点数应恒等（同拓扑——冻结接口⑥皮面跨卡恒等）').toBe(b.geometry.groups[0]!.count);
    // 合并几何属性数组覆盖全缓冲（皮 + 卡）——双卡只比组 0（皮）切片，卡组切片人口分源
    // 必不相同（default 绿叶满冠 / blossom 花叶混布）
    const sliceOf = (attr: string, result: LagerstroemiaGeometryResult): number[] => {
      const a = result.geometry.getAttribute(attr);
      return Array.from(
        a.array.slice(g0.start * a.itemSize, (g0.start + g0.count) * a.itemSize),
      );
    };
    for (const attr of ['position', 'normal', 'uv'] as const) {
      expect(sliceOf(attr, d)).toEqual(sliceOf(attr, b));
    }
    expect(b.stats.clusters).toEqual(d.stats.clusters);
    expect(b.stats.clustersCulled).toBe(d.stats.clustersCulled);
    expect(b.stats.channels).toEqual(d.stats.channels);
    expect(b.stats.cardCandidates).toBe(d.stats.cardCandidates);
    // 零 rng 确定性骨架账跨卡全等（twist / 混生叶序门控——读取骨架不读 preset）
    expect(b.stats.trunkTwistLateral).toBe(d.stats.trunkTwistLateral);
    expect(b.stats.decussateClusters).toBe(d.stats.decussateClusters);
  }, 30000);

  it('卡组分源生效：default 绿叶满冠（零花卡零裸枝）/ blossom 花序卡 + 成叶卡 + 裸枝小档', () => {
    const d = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'default');
    const b = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'blossom');
    expect(d.stats.flowerCards, 'default 应零花卡（长季结构性零消费）').toBe(0);
    expect(d.stats.leafCards, 'default 应有叶卡（满冠）').toBeGreaterThan(0);
    expect(d.stats.bareCards, 'default 应零裸枝（配比 1 恒全叶）').toBe(0);
    expect(b.stats.flowerCards, 'blossom 应有花序卡（夏花主视觉——圆锥序卡）').toBeGreaterThan(0);
    expect(b.stats.leafCards, 'blossom 应有成叶卡（0.40 配比——花叶同放 + 成叶冠内透现）').toBeGreaterThan(0);
    expect(b.stats.bareCards, 'blossom 应有裸枝候选（0.05 配比）').toBeGreaterThan(0);
  }, 30000);

  it('blossom 配比统计落带：flower ≈ 0.55 / leaf ≈ 0.40 / bare ≈ 0.05（任务书初值——花外缘层语义起步；实测 0.540/0.412/0.048 = 名义配比的实现读数：径向分层键控下花略低叶略高的全冠均值）', () => {
    const b = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'blossom');
    const total = b.stats.flowerCards + b.stats.leafCards + b.stats.bareCards;
    expect(total, '存活候选应 > 0').toBeGreaterThan(0);
    expect(b.stats.flowerCards / total, 'blossom 花序卡占比应落 0.48–0.62（名义 0.55 ± 分层键控容差）').toBeGreaterThan(0.48);
    expect(b.stats.flowerCards / total).toBeLessThan(0.62);
    expect(b.stats.leafCards / total, 'blossom 成叶卡占比应落 0.33–0.48（名义 0.40 ± 容差）').toBeGreaterThan(0.33);
    expect(b.stats.leafCards / total).toBeLessThan(0.48);
    expect(b.stats.bareCards / total, 'blossom 裸枝占比应 ≈ 0.05').toBeGreaterThan(0.02);
    expect(b.stats.bareCards / total).toBeLessThan(0.09);
  }, 30000);

  it('两卡均无壳带地板：存活候选数相等（无键控抬升分支——default 满冠无地板 / blossom 混布相无地板，密度场原值直行）', () => {
    const d = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'default');
    const b = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'blossom');
    const dSurv = d.stats.flowerCards + d.stats.leafCards + d.stats.bareCards;
    const bSurv = b.stats.flowerCards + b.stats.leafCards + b.stats.bareCards;
    // 无地板 = 两卡走同一密度场阈值 → 存活数逐位相等（角色映射不剔卡——bare 是存活
    // 候选的角色归属而非剔除；族内无地板两卡同读数——混布相结构性读数）
    expect(bSurv, '双卡存活候选数应相等（同一密度场阈值 + 角色映射零剔除）').toBe(dSurv);
  }, 30000);
});

describe('组序与皮拓扑（D15 恰 2 组 + 结构计数恒等 + 果不建模第七例）', () => {
  it(`五级拓扑计数恒等 [6,18,54,162,324]、皮面数恒等 ${BARK_TRIS_LOCK}（5 骨架 + 1 领导；profile 反推口径对账一致——micromalus 同拓扑）；果不建模（零果组零果账字段——裁定 10 三判据第七例）`, () => {
    const { stats, geometry } = buildTracked(SEED0);
    expect(stats.levelBranches).toEqual([6, 18, 54, 162, 324]);
    expect(stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(geometry.groups, '应恰 2 组（皮 0 / 卡 1——圆锥序卡入卡组；果不建模无果组）').toHaveLength(2);
    expect(geometry.groups[0]!.materialIndex).toBe(0);
    expect(geometry.groups[1]!.materialIndex).toBe(1);
    // 果不建模第七例：stats 无任何果账字段（蒴果 1–1.3cm 亚像素档——三判据不建模）
    expect(
      Object.keys(stats).filter((k) => k.toLowerCase().includes('fruit')),
      '果账字段应不存在（裁定 10——果不建模第七例）',
    ).toHaveLength(0);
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

describe('圆锥序卡布位（花型谱系第四式必测——顶生序卡贴聚簇位 + 水平法线 + 竖卡 + 花外缘层分层，flowerCardClusters 消费面）', () => {
  it('花序卡根边中点距所属簇心 ≤ 簇半径（卡贴聚簇位——r̂ ≤ 1 × 簇半径的布置球）；法线恒水平（|ny| ≤ 1e-4——散列方位轴竖卡姿态前提）', () => {
    const result = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'blossom');
    const card = result.geometry.groups[1]!;
    const pos = result.geometry.getAttribute('position');
    const nrm = result.geometry.getAttribute('normal');
    let far = 0;
    let horizontalBad = 0;
    const clusters = result.stats.clusters;
    for (let k = 0; k < result.stats.flowerCardClusters.length; k++) {
      const ci = result.stats.flowerCardClusters[k]!;
      const cl = clusters[ci]!;
      const base = card.start + k * 6; // 花序卡先于叶卡发射——花序卡块与 flowerCardClusters 序对齐
      const mx = (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2;
      const mz = (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2;
      // XZ 距离（贴地平移只改 Y——XZ 与 stats 簇心口径一致）；候选位 = 簇心 + r̂×半径
      // → 距离 ≤ 半径（r̂ ≤ 1 且 offsetDir 单位向量——竖卡根边中点 = 候选中心）
      if (Math.hypot(mx - cl.cx, mz - cl.cz) > cl.radius + 1e-6) far++;
      const ny = nrm.array[base * 3 + 1]!;
      if (Math.abs(ny) > 1e-4) horizontalBad++;
    }
    expect(result.stats.flowerCardClusters.length, '应有花序卡（blossom 混布）').toBe(result.stats.flowerCards);
    expect(far, '花序卡应贴聚簇位（根边中点距簇心 ≤ 簇半径——顶生序卡布位）').toBe(0);
    expect(horizontalBad, '花序卡法线应恒水平（|ny| ≤ 1e-4——散列方位轴竖卡 + 方案 A 重建前提）').toBe(0);
  }, 30000);

  it('花序卡竖直（长边恰铅垂——序自枝梢向上竖立读向，序轴竖直-微垂归 3b SDF）', () => {
    const result = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'blossom');
    const card = result.geometry.groups[1]!;
    const pos = result.geometry.getAttribute('position');
    const uv = result.geometry.getAttribute('uv');
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! >= 6) continue; // 只查花序卡
      // 卡长边（根→尖）应近竖直：顶点 0→5 位移的 |Δy| / 长度 ≥ 0.98
      const dy = pos.array[(base + 5) * 3 + 1]! - pos.array[base * 3 + 1]!;
      const dx = pos.array[(base + 5) * 3]! - pos.array[base * 3]!;
      const dz = pos.array[(base + 5) * 3 + 2]! - pos.array[base * 3 + 2]!;
      const len = Math.hypot(dx, dy, dz);
      if (Math.abs(dy) / len < 0.98) bad++;
    }
    expect(bad, '花序卡应竖直（长边 |Δy|/长 ≥ 0.98——顶生序卡自枝梢向上竖立）').toBe(0);
  }, 30000);

  it(`顶生聚簇账目：L5 簇占主导（324×2 位点中枝端簇倒序优先保留——Bean's "terminating the current year's growths" 直句）+ 簇半径 ≤ 0.14（聚簇布置球域 0.07–0.12 × L4 1.15 + cap——花序卡 0.10–0.19 自簇心常态伸出）`, () => {
    const { stats } = buildTracked(SEED0);
    const l5 = stats.clusters.filter((c) => c.level === 4).length;
    const l4 = stats.clusters.filter((c) => c.level === 3).length;
    expect(l5, 'L5 簇应占主导（顶生聚簇拓扑——L5 位点 648 vs L4 162）').toBeGreaterThan(l4);
    let maxRadius = 0;
    for (const c of stats.clusters) maxRadius = Math.max(maxRadius, c.radius);
    expect(maxRadius, '簇半径应 ≤ 0.14（聚簇尺度：域 0.07–0.12 × L4 1.15 + cap）').toBeLessThanOrEqual(0.14);
  }, 30000);

  it('花外缘层 q 分层（裁定 1——花序顶生当年生新梢端 → 花层集中冠缘外层）：花序卡候选径向深度 q 均值 0.764 > 成叶卡 0.675（径向分层阈值的方向证据——roleOf 消费后映射键控）', () => {
    const result = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'blossom');
    const { crownCenterY, crownRadius, crownHalfHeight } = result.stats;
    // q = 冠内归一化径向深度（与密度场/角色分层同口径：水平半径 / 该高度冠壳半径，端盖保护 0.3）
    const qOf = (x: number, y: number, z: number): number => {
      const dy = (y - crownCenterY) / crownHalfHeight;
      const shellFactor = Math.sqrt(Math.max(0, 1 - dy * dy));
      return Math.hypot(x, z) / (Math.max(shellFactor, 0.3) * crownRadius);
    };
    const pos = result.geometry.getAttribute('position');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let fqSum = 0;
    let fqN = 0;
    let lqSum = 0;
    let lqN = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const mx = (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2;
      const my = (pos.array[base * 3 + 1]! + pos.array[(base + 1) * 3 + 1]!) / 2;
      const mz = (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2;
      const q = qOf(mx, my, mz);
      if (uv.array[base * 2 + 1]! < 6) {
        fqSum += q;
        fqN++;
      } else {
        lqSum += q;
        lqN++;
      }
    }
    expect(fqN, '花序卡数应 = stats.flowerCards').toBe(result.stats.flowerCards);
    expect(lqN, '叶卡数应 = stats.leafCards').toBe(result.stats.leafCards);
    const fqMean = fqSum / fqN;
    const lqMean = lqSum / lqN;
    expect(fqMean, `花序卡 q 均值应 > 成叶卡 + 0.05（实测 ${fqMean.toFixed(3)} vs ${lqMean.toFixed(3)}——花外缘层方向证据）`).toBeGreaterThan(lqMean + 0.05);
    expect(fqMean, '花序卡 q 均值应 > 0.7（外缘层主导）').toBeGreaterThan(0.7);
  }, 30000);
});

describe('圆锥序卡几何域（花型谱系第四式——冻结接口 + LAGERSTROEMIA_PANICLE_CARD Spec 对账）', () => {
  /** 组 1 逐卡扫描（6 顶点/卡）：按卡根 v 分域（花序 0.0 / 叶 6.0） */
  function scanCards(result: LagerstroemiaGeometryResult) {
    const card = result.geometry.groups[1]!;
    const pos = result.geometry.getAttribute('position');
    const uv = result.geometry.getAttribute('uv');
    const flower: { w: number; len: number }[] = [];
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
      if (uv.array[base * 2 + 1]! < 6) flower.push({ w, len });
      else leaf.push({ w, aspect: len / w });
    }
    return { flower, leaf };
  }

  it('花序卡：序长 ∈ [0.10, 0.19] ⊂ Spec 7–20cm（三源直录 + 双卡锚带窗硬约束上限收档）× 宽/长比 ∈ [0.55, 0.70]（锥形轮廓宽基窄顶 subpyramidal——逐卡变幅；1 卡 = 1 个顶生圆锥花序，实测带 [0.100, 0.190]/[0.550, 0.700]）', () => {
    const result = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'blossom');
    const { flower } = scanCards(result);
    expect(flower.length, '花序卡扫描数应 = stats.flowerCards').toBe(result.stats.flowerCards);
    let bad = 0;
    for (const c of flower) {
      if (
        c.len < 0.1 - 1e-4 ||
        c.len > 0.19 + 1e-4 ||
        c.w / c.len < 0.55 - 1e-3 ||
        c.w / c.len > 0.7 + 1e-3
      ) {
        bad++;
      }
    }
    expect(bad, '花序卡序长应 ∈ [0.10, 0.19]、宽/长比 ∈ [0.55, 0.70]（1e-3 容差 = Float32 顶点存储噪声）').toBe(0);
  }, 30000);

  it('朵数带 25–40 + 花径 3–4cm 结构断言（LAGERSTROEMIA_PANICLE_CARD 常量——照片双问「25–40 朵/序」+ FRPS/Bean\'s/NC State/FOC 四源 3–4cm；vs micromalus 朵数 4–7 一个量级上移 = 新卡式结构差异强度证据；序内朵级 SDF 绘制归 3b）', () => {
    expect(LAGERSTROEMIA_PANICLE_CARD.panicleLengthMin, '序长域下限应 = 0.10（盛夏满序主视觉口径——幼短序不进卡域）').toBeCloseTo(0.1, 10);
    expect(
      LAGERSTROEMIA_PANICLE_CARD.panicleLengthMin + LAGERSTROEMIA_PANICLE_CARD.panicleLengthSpan,
      '序长域上限应 = 0.19（真序域上段 0.20 × 双卡锚带窗 0.15m 硬约束收档 −0.01）',
    ).toBeCloseTo(0.19, 10);
    expect(LAGERSTROEMIA_PANICLE_CARD.blossomsMin, '朵数域下限应 = 25（照片双问带直录）').toBe(25);
    expect(
      LAGERSTROEMIA_PANICLE_CARD.blossomsMin + LAGERSTROEMIA_PANICLE_CARD.blossomsSpan,
      '朵数域上限应 = 40（双问带上界）',
    ).toBe(40);
    expect(LAGERSTROEMIA_PANICLE_CARD.blossomDiameterMin, '花径域下限应 = 3 cm（FRPS「直径3-4厘米」四源档）').toBeCloseTo(0.03, 10);
    expect(
      LAGERSTROEMIA_PANICLE_CARD.blossomDiameterMin + LAGERSTROEMIA_PANICLE_CARD.blossomDiameterSpan,
      '花径域上限应 = 4 cm（四源档直录）',
    ).toBeCloseTo(0.04, 10);
  }, 30000);

  it('叶卡：宽 ∈ [0.03, 0.08]、长/宽 ∈ [1.6, 2.0]（真叶 2.5–7 × 1.5–4 cm Verified × ≈2 单叶工程映射——族内小叶档；profile 契约域；blossom 成叶与 default 成叶同域〔夏花无幼叶相——零键控〕）', () => {
    const result = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'default');
    const { leaf } = scanCards(result);
    expect(leaf.length, '叶卡扫描数应 = stats.leafCards（default 满冠）').toBe(result.stats.leafCards);
    let bad = 0;
    for (const c of leaf) {
      if (
        c.w < 0.03 - 1e-4 ||
        c.w > 0.08 + 1e-4 ||
        c.aspect < 1.6 - 1e-3 ||
        c.aspect > 2.0 + 1e-3
      ) {
        bad++;
      }
    }
    expect(bad, '叶卡宽应 ∈ [0.03, 0.08]、长/宽 ∈ [1.6, 2.0]').toBe(0);
  }, 30000);
});

describe('uv 域身份标记双域隔离 + 无 aPetalRadial（冻结接口④——011.6 教训；v 分段色档表 = 组 0 皮域 / 组 1 卡域〔花序域 [0,6) / 叶域 [6,7)〕）', () => {
  it('卡组：花序域 v < 6 顶点 = 花序卡 × 6、叶域 v ≥ 6 顶点 = 叶卡 × 6、隔离带 (5.95, 6.0) 空、叶域上界 < 7；u = 逐卡相位 6 顶点同值且 = aLeafRand；卡内 v 根→尖单调；皮组 v < 1.1（实测 1.050——皮管弧长域远低于卡域阈值 6.0）', () => {
    const result = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'blossom');
    const { stats } = result;
    const uv = result.geometry.getAttribute('uv');
    const rand = result.geometry.getAttribute('aLeafRand');
    // 组 0（皮）独立扫：皮管弧长域上界
    const bark = result.geometry.groups[0]!;
    let barkMaxV = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      barkMaxV = Math.max(barkMaxV, uv.array[i * 2 + 1]!);
    }
    // 组 1（卡）逐卡分域（花序/叶按卡根 v）+ 逐顶点域计数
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
    expect(flowerCardsByUv, '花序域卡数应 = stats.flowerCards').toBe(stats.flowerCards);
    expect(leafCardsByUv, '叶域卡数应 = stats.leafCards').toBe(stats.leafCards);
    expect(flowerVerts, '花序域 v < 6 顶点数应 = 花序卡 × 6').toBe(stats.flowerCards * 6);
    expect(leafVerts, '叶域 v ≥ 6 顶点数应 = 叶卡 × 6').toBe(stats.leafCards * 6);
    expect(gap, '隔离带 (5.95, 6.0) 应空（花序/叶域严格隔离）').toBe(0);
    expect(overTop, 'v ≥ 7 顶点应 = 0（叶域上界 6.97 < 7 守卫）').toBe(0);
    expect(barkMaxV, '皮组 v 应 < 1.1（皮管弧长域实测 1.050 = 4.2m 级最长枝弧 ×0.5——与卡域阈值 6.0 严格隔离）').toBeLessThan(1.1);
    expect(uBad, '卡 u 应 = 逐卡相位（6 顶点同值且 = aLeafRand）').toBe(0);
    expect(vMonoBad, '卡内 v 应根→尖单调').toBe(0);
  }, 30000);

  it('无 aPetalRadial 属性（冻结接口④——蕊/爪/心深缘浅径向全归 3b SDF 域内计算，vs micromalus aPetalRadial 顶点属性先例不需要）；属性集恰五属性（merge 一致性）', () => {
    const result = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'blossom');
    expect(result.geometry.getAttribute('aPetalRadial'), 'aPetalRadial 属性应不存在（冻结接口④——零新顶点属性）').toBeUndefined();
    for (const attr of ['position', 'normal', 'uv', 'aLeafRand', 'aBend'] as const) {
      expect(result.geometry.getAttribute(attr), `属性 ${attr} 应存在（merge 属性集一致）`).toBeTruthy();
    }
  }, 30000);

  it('组账守恒：组 0 三角 = 皮拓扑 22402（纯拓扑——圆锥序卡入卡组）、组 1 三角 =（花序卡 + 叶卡）× 2', () => {
    const result = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'blossom');
    const { stats } = result;
    expect(result.geometry.groups[0]!.count / 3, '组 0 三角 = 纯皮拓扑（圆锥序卡入卡组的组归属差异记档）').toBe(BARK_TRIS_LOCK);
    expect(result.geometry.groups[1]!.count / 3, '组 1 三角 = 卡 × 2（花序卡 + 叶卡同组）').toBe(
      (stats.flowerCards + stats.leafCards) * 2,
    );
  }, 30000);

  it('aBend 卡内根→尖非降（花序卡与叶卡同契约——卡组语义：blossom 花序卡快颤中档〔序轴硬〕/ default 叶卡常档的顶点域基础）；aLeafRand ∈ [0,1) 且组 0 恒 0', () => {
    const result = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'blossom');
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

describe('slot-0 物种锚（材质树高锚 4.2 对账 + 冠幅比工程档——卵圆-圆头）', () => {
  it('双卡涌现树高 ∈ 4.2 ±2%（材质锚 ×1/4.2 对账——实测 4.183/4.241 一次锚准零校准轮；两卡差 = 花序卡卡尖上伸带，锚带对两卡各自成立——双卡锚带窗 0.058m ≤ 0.15 硬约束由序卡长上界 0.19 收档承载）；w/h ⊂ 工程档 [0.85, 1.05]（卵圆-圆头——冠形 Unknown 工程定档）', () => {
    for (const preset of ['default', 'blossom'] as const) {
      const result = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, preset);
      result.geometry.computeBoundingBox();
      const b = result.geometry.boundingBox!;
      const h = b.max.y - b.min.y;
      const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
      expect(h, `${preset} slot-0 涌现树高应 ≥ 4.116（4.2 −2% 材质树高锚对账带——lagerstroemiaMaterials ×1/4.2 预定锚）`).toBeGreaterThanOrEqual(4.116);
      expect(h, `${preset} slot-0 涌现树高应 ≤ 4.284（4.2 +2%）`).toBeLessThanOrEqual(4.284);
      expect(w / h, `${preset} slot-0 w/h 应 ⊂ [0.85, 1.05]（卵圆-圆头工程档——冠形 Unknown 记档）`).toBeGreaterThanOrEqual(0.85);
      expect(w / h).toBeLessThanOrEqual(1.05);
    }
  }, 30000);
});

describe('冠内通透（显式规则：通道 / 内层密度衰减 / 局部空腔）', () => {
  /** 存活卡挂点数组（根边中点 = 顶点 0,1 均值 = 过滤判定口径；组 1 纯卡无附加块） */
  function cardRootMidpoints(result: LagerstroemiaGeometryResult): { x: number; y: number; z: number }[] {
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

  it('通透账目守恒：存活 = 候选 − 三规则剔卡和；通道/空腔/密度场实际命中（slot-0——空腔命中 voidRejects = 136：4.2m 档空腔域 0.24–0.42 + 顶生聚簇实效偏置 0.95 实效）', () => {
    const { stats } = buildTracked(SEED0);
    const survivors = stats.flowerCards + stats.leafCards + stats.bareCards;
    expect(survivors).toBeLessThan(stats.cardCandidates);
    expect(stats.channelRejects, '枝干通道应实际剔卡').toBeGreaterThan(0);
    expect(stats.voidRejects, '局部空腔应实际剔卡（slot-0 命中 136——4.2m 档空腔域实效）').toBeGreaterThan(0);
    expect(stats.gradientRejects, '内层密度衰减应实际剔卡').toBeGreaterThan(0);
    expect(survivors).toBe(stats.cardCandidates - stats.channelRejects - stats.voidRejects - stats.gradientRejects);
  }, 30000);

  it('外密内疏：内核（q<0.4）保留率显著低于外壳（q>0.6）（密度场梯度——无地板下两卡同场）', () => {
    const { stats } = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'default');
    const innerCand = stats.qCandidates[0]! + stats.qCandidates[1]!;
    const innerSurv = stats.qSurvived[0]! + stats.qSurvived[1]!;
    const shellCand = stats.qCandidates[3]! + stats.qCandidates[4]!;
    const shellSurv = stats.qSurvived[3]! + stats.qSurvived[4]!;
    expect(innerCand, '内核应有候选卡').toBeGreaterThan(20);
    const innerRet = innerSurv / innerCand;
    const shellRet = shellSurv / shellCand;
    expect(shellRet, '外壳保留率应显著高（密度场壳带 1 × canopyDensity 0.90）').toBeGreaterThanOrEqual(0.7);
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

  it('通透不挖空整层：冠顶与冠底 1/3 高度带均有存活卡（卵圆-圆头冠轮廓连续——crownTopBias 0.04 下顶带仍连续）', () => {
    const result = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'default');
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

describe('枝梢驱动顶生聚簇（家族方法沿用：枝梢 → 聚簇布置球 → 互生/对生混生候选——双卡共用）', () => {
  it(`簇-枝梢绑定：簇数 > 0；簇中心贴挂点（cm 级）；簇方向 = 枝切向单位向量；簇账目守恒（保留 ${CLUSTERS_KEPT} + 剔除 418 = 簇位 810——顶生聚簇拓扑：近端候选让位 + 跨枝共位）`, () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.clusters.length, '应有保留簇').toBeGreaterThan(0);
    // 簇剔除账目守恒：保留 + 剔除 = 簇位总数（每 L5 枝 clustersL5=2 簇 + 每 L4 枝 clustersL4=1 簇）
    expect(stats.clusters.length + stats.clustersCulled).toBe(
      stats.levelBranches[4]! * LAGERSTROEMIA_SLOT0_PROFILE.clustersL5 + stats.levelBranches[3]! * LAGERSTROEMIA_SLOT0_PROFILE.clustersL4,
    );
    expect(stats.clusters.length + stats.clustersCulled, '簇位总数应 = 810（L4 162×1 + L5 324×2）').toBe(CLUSTER_SITES);
    // 簇中心 = 挂点沿切向前移极近一位（前移 ≤ 0.2×簇半径 ≤ 0.2×0.14 = 0.028m——cm 级）
    let maxBind = 0;
    let maxUnitErr = 0;
    for (const c of stats.clusters) {
      maxBind = Math.max(maxBind, Math.hypot(c.cx - c.attachX, c.cy - c.attachY, c.cz - c.attachZ));
      maxUnitErr = Math.max(maxUnitErr, Math.abs(Math.hypot(c.dirX, c.dirY, c.dirZ) - 1));
    }
    expect(maxBind, '簇中心到挂点距离应 < 0.05m（cm 级——前移 ≤ 0.2×簇半径）').toBeLessThan(0.05);
    expect(maxUnitErr, '簇方向应为单位向量').toBeLessThan(1e-6);
  }, 30000);

  it('簇间间隙：全部近邻簇对中心距 ≥ minSeparation×(ri+rj) 的 0.95（距离抑制下界——聚簇近邻档 0.46）', () => {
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

  it('shellBias 平摊：存活卡簇内归一化半径均值 ≥ 0.7（shellBias 0.44/γ 0.9 互生散布宽域平摊——花序卡主布簇壳位 = 花外缘层的簇内面）', () => {
    const { stats } = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'default');
    expect(stats.cardRhat).toHaveLength(stats.flowerCards + stats.leafCards);
    const mean = stats.cardRhat.reduce((s, r) => s + r, 0) / stats.cardRhat.length;
    expect(mean, '存活卡 r̂ 均值应 ≥ 0.7（互生散布平摊——聚簇壳位主布）').toBeGreaterThanOrEqual(0.7);
  }, 30000);

  it('逐簇卡账守恒（两角色合并）：clusterLeaves 总和 = 烘焙卡数；max ≤ K=10', () => {
    const { stats } = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'blossom');
    expect(stats.clusterLeafMax, '逐簇存活数应 ≤ 每簇候选 K=10').toBeLessThanOrEqual(10);
    expect(stats.clusterLeaves.reduce((s, n) => s + n, 0)).toBe(stats.flowerCards + stats.leafCards);
  }, 30000);
});

describe('干 twist 轴 + 混生叶序（紫薇独有断言组——裁定 6/7 连续参数域承载，零 rng 确定性）', () => {
  it('干 twist 侧移 ∈ (0.1, 0.5)：主干站点最大 XZ 偏移实测 0.321（「枝干多扭曲」FRPS 直证——中距 S 剪影可辨档 + 单干立性不破；首轮 0.05 漂移实测 0.734 近倾树读向 → 0.02 收档记档）；跨卡恒等（零 rng）', () => {
    const d = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'default');
    const b = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'blossom');
    expect(b.stats.trunkTwistLateral, '干 twist 侧移应跨卡恒等（零 rng 确定性骨架账）').toBe(d.stats.trunkTwistLateral);
    expect(d.stats.trunkTwistLateral, '干 twist 侧移应 > 0.1（S 剪影可辨档——实测 0.321）').toBeGreaterThan(0.1);
    expect(d.stats.trunkTwistLateral, '干 twist 侧移应 < 0.5（单干立性不破——首轮 0.734 近倾树读向的收档上界）').toBeLessThan(0.5);
    expect(Number.isFinite(d.stats.trunkTwistLateral), '干 twist 侧移应有限').toBe(true);
  }, 30000);

  it('混生叶序对生簇存在（裁定 7 近景弱表达位）：decussateClusters = 136 > 0 且 < 总簇 × 0.45（hash 门控 0.35 弱表达——主互生螺旋不翻转；实测 136/392 = 34.7%）；零 rng（跨卡恒等）', () => {
    const d = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'default');
    const b = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'blossom');
    expect(b.stats.decussateClusters, '对生簇账应跨卡恒等（零 rng 门控）').toBe(d.stats.decussateClusters);
    expect(d.stats.decussateClusters, '应有对生对子集簇（混生叶序弱表达存在性——实测 136）').toBeGreaterThan(0);
    const ratio = d.stats.decussateClusters / d.stats.clusters.length;
    expect(ratio, `对生簇占比应 < 0.45（门控 0.35 弱表达——实测 ${ratio.toFixed(3)}）`).toBeLessThan(0.45);
    expect(ratio, '对生簇占比应 > 0.2（子集非边缘化——门控 0.35 的统计带）').toBeGreaterThan(0.2);
  }, 30000);
});

describe('树皮起伏确定性（第 4 语言同系变体冷灰域——平滑缓变浅浮雕基 + 剥落斑块补层合成带）', () => {
  /** 皮组某段 ring A 的顶点索引（a0 = 每四边形首顶点；发射序 = 主干 → 底盖 → L1 → 深度优先首链） */
  function ringRadii(result: LagerstroemiaGeometryResult, base: number, seg: number, radial: number): number[] {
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
   *  深度优先首链 L2/L3/L4 → 首 L5 管；growBranch = 先发射本管再递归子级） */
  const TRUNK_RADIAL = LAGERSTROEMIA_SLOT0_PROFILE.trunk.radial;
  const TRUNK_SEGS = LAGERSTROEMIA_SLOT0_PROFILE.trunk.segs;
  const L1_BASE = TRUNK_SEGS * TRUNK_RADIAL * 6 + TRUNK_RADIAL * 3; // 1218
  const L5_BASE =
    L1_BASE +
    9 * 8 * 6 + // L1：9 段 ×8 径向
    8 * 7 * 6 + // L2
    5 * 6 * 6 + // L3
    5 * 5 * 6; // L4（5 段 ×5 径向）→ 首 L5 管

  it('主干全部环截面极差/环均径 ∈ [1.5%, 3.2%]，最大极差 ≥ 4.2mm（平滑基 0.011 + 剥落斑块补层 0.006 的合成带——实测 [1.99%, 2.92%]/4.64mm：vs micromalus 纯平滑基 [1.0%, 3.0%]/2.2mm 上移一档 = 补层读数；主干基环 ≈0.16–0.19m × flare）', () => {
    const result = buildTracked(SEED0);
    expect(result.stats.barkTriangles, '皮拓扑不受起伏影响（emitTube 只动顶点域）').toBe(BARK_TRIS_LOCK);
    let maxAbs = 0;
    for (let seg = 0; seg < TRUNK_SEGS; seg++) {
      const radii = ringRadii(result, 0, seg, TRUNK_RADIAL);
      const mean = radii.reduce((s, r) => s + r, 0) / radii.length;
      const range = Math.max(...radii) - Math.min(...radii);
      maxAbs = Math.max(maxAbs, range);
      expect(range / mean, `主干环 ${seg} 极差/均径应 ≥ 1.5%（合成带下限——补层后仍浅浮雕档）`).toBeGreaterThanOrEqual(0.015);
      expect(range / mean, `主干环 ${seg} 极差/均径应 ≤ 3.2%（合成带上限——平滑主态不夸张）`).toBeLessThanOrEqual(0.032);
    }
    expect(maxAbs * 1000, '主干最大极差应 ≥ 4.2mm（基环 ≈0.16–0.19m × flare × 合成幅度比——补层上移一档）').toBeGreaterThanOrEqual(4.2);
  }, 30000);

  it('亚视觉地板：L1/L5 首环极差 < 1e-6（起径 < 0.136m 的管平滑发射——仅主干有效起伏；斑块补层同门控同管；第 4 语言色主体在材质层）', () => {
    const result = buildTracked(SEED0);
    const l1 = ringRadii(result, L1_BASE, 0, LAGERSTROEMIA_SLOT0_PROFILE.levels[0]!.radial);
    const l1Range = Math.max(...l1) - Math.min(...l1);
    const l5 = ringRadii(result, L5_BASE, 0, LAGERSTROEMIA_SLOT0_PROFILE.levels[4]!.radial);
    const l5Range = Math.max(...l5) - Math.min(...l5);
    expect(l1Range, 'L1 首环极差应 = 0 级（起径 < 0.136 地板——圆管）').toBeLessThan(1e-6);
    expect(l5Range, 'L5 首环极差应 = 0 级（末梢亚毫米层被地板跳过）').toBeLessThan(1e-6);
  }, 30000);

  it('环向连续无缝：wrap 顶点对位置差 < 1e-9（环级共享预算——平滑基与斑块补层共用发射路径）', () => {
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
    for (const preset of ['default', 'blossom'] as const) {
      const result = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, preset);
      result.geometry.computeBoundingBox();
      expect(Math.abs(result.geometry.boundingBox!.min.y), `${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
    }
  }, 30000);

  it('canopyDensity 压低 → default 叶卡数显著下降（同 seed 同拓扑，密度场真实消费——default 无地板的干净路径）', () => {
    const base = buildTracked(SEED0, LAGERSTROEMIA_SLOT0_PROFILE, 'default');
    const sparse = buildTracked(SEED0, { ...LAGERSTROEMIA_SLOT0_PROFILE, canopyDensity: 0.25 }, 'default');
    expect(sparse.stats.barkTriangles).toBe(base.stats.barkTriangles); // 皮拓扑不受密度影响
    expect(sparse.stats.leafCards).toBeLessThan(base.stats.leafCards * 0.5);
  }, 30000);
});
