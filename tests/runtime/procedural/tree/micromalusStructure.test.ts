/**
 * tests/runtime/procedural/tree/micromalusStructure.test.ts —— 西府海棠枝干结构真实性
 * 测试（T013.6 Step 3a，对称 spectabilisStructure 组织——方法复制，数值锚为西府海棠
 * 自己的 Step 3a 探针回调收口实测；**双卡分源（default = 绿叶满冠 / blossom = 花叶
 * 同放混布——cerasifera 型第三例）+ 团簇卡复制第三消费者（顶生聚簇布位）+ 材质树高锚
 * 3.8 对账 + 瓣内径向渐变子域 aPetalRadial（冻结接口③——本资产独有断言组）=
 * 西府海棠独有断言面**）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildMicromalusGeometry 消费扩展 stats，与资产
 * 入口契约（asset_tree_micromalus.asset）互补——本文件锁「结构怎么长」，那边锁
 * 「契约怎么传」）：
 * - 确定性：同 rng seed + 同 shapeProfile + 同 preset 两次构建 → 全属性逐位相等、
 *   stats 账目全等；profile 缺省 = slot-0 显式传入逐位一致；**资产路由一致**（槽
 *   种子 → MICROMALUS_SHAPE_PROFILES 槽位查表，与资产路径 profileForSeed 同口径）；
 * - **双卡 rng 消费恒等（profile 模块头设计①②③的测试锁）**：同 seed default/
 *   blossom 两卡 rng 消费次数全等 76718（骨架/干/簇位生成不读 preset；preset 只改
 *   消费后映射——roll 每候选无条件恰 1 次）；
 * - **双卡骨架一致性（Step 1 验收项的几何侧断言）**：同 seed 两卡皮组 position/
 *   normal/uv 逐位相等 + 簇位表/通道表全等（同 seed 同骨架，只差卡人口与材质）；
 *   卡组人口分源生效（default 绿叶满冠 / blossom 花簇 + 幼叶混布）；
 * - **双卡人口映射完整性**：blossom 配比 flower ≈ 0.62 / leaf ≈ 0.33 / bare ≈
 *   0.05（任务书初值带 0.60–0.65 + 花量密集双源上修的实现读数）；default 配比
 *   flower 恒 0 / leaf 恒 1（长季结构性零花卡）；两卡均无壳带地板（存活数相等
 *   ——无键控抬升分支）；
 * - 组序恰 2（D15 免组膨胀：皮 0 / 卡 1——花簇卡入卡组）；皮面数恒等 22402
 *   （L4 5×5 / L5 4×3 拓扑——5 骨架 + 1 领导，spectabilis 同拓扑）；五级拓扑计数
 *   恒等 [6,18,54,162,324]；
 * - **团簇布位（顶生聚簇必测——裁定 2）**：花簇卡根边中点距所属簇心 ≤ 簇半径
 *   （卡贴聚簇位——r̂ ≤ 1 × 簇半径）；花簇卡法线恒水平（|ny| ≤ 1e-4——卡姿态
 *   前提）+ 花簇卡竖直（长边近铅垂——方案 A 重建前提）；簇位沿枝端布位（L5 簇
 *   占主导——顶生聚簇账目：枝端簇倒序优先 + 近端候选让位——「集生于小枝顶端」
 *   FRPS 直句）；
 * - **朵数带 4–7 结构断言（裁定 2 参数面）**：MICROMALUS_FLOWER_CLUSTER_CARD 朵数
 *   域 [4, 4+3] = 4–7 三源直录（vs spectabilis 4–6 上延 1 朵）——卡语言常量的
 *   Spec 对账（朵级 SDF 绘制归 3b）；
 * - **slot-0 材质树高锚对账**：双卡涌现树高 ∈ 3.8 ±2%（实测 3.727/3.860——两卡差
 *   = 花簇卡 0.21–0.25 卡长 > 叶卡竖向分量的卡尖上伸带，锚带对两卡各自成立——
 *   双卡锚带窗 0.152m 硬约束下花簇卡宽收档 0.18–0.21 的回调记档）+ w/h ⊂ 生产锚
 *   [0.7, 0.9]（族内最窄端）；
 * - 花簇卡与叶卡几何域：花簇卡宽 0.18–0.21 × 长宽 = 1/0.85 恒比例（冻结接口）；
 *   叶卡宽 0.05–0.10 × 长/宽 ∈ [2.0, 2.7]（真叶 5–10 × 2.5–5 cm Verified × ≈2
 *   单叶工程映射——尺度域放大一档）；
 * - uv 域身份标记双域隔离（冻结接口强制——011.6 教训）：花簇域 v < 6 / 叶域 v ≥ 6 /
 *   隔离带 (5.95, 6.0) 空 / 叶域上界 < 7 / u = 逐卡相位 6 顶点同值且 = aLeafRand /
 *   卡内 v 根→尖单调 / 皮组 v < 2.0（实测 ≈1.1）；aBend 根→尖非降；组 0 恒 0；
 * - **瓣内径向渐变子域（冻结接口③——族内首个开瓣自身双色的坐标通道）**：花簇卡
 *   aPetalRadial 根边（顶点 0,1,3）恒 0 = 朵心域 / 尖边（2,4,5）恒 1 = 瓣缘域
 *   （卡内线性插值 0→1——域值语义 = 朵心→瓣缘径向基坐标，3b SDF 渐变消费）；
 *   叶卡全 0（无径向语义）；皮组恒 0；
 * - 冠内通透（显式规则）：三规则账目守恒 + 通道/空腔/密度场实际命中（**slot-0 seed
 *   空腔即命中 voidRejects = 11**——3.8m 档空腔域 0.22–0.40 实效：vs spectabilis
 *   候选云小球化零命中现象，域缩放后命中恢复）；外密内疏；枝干通道零侵入；通透
 *   不挖空整层（冠顶/冠底 1/3 带均有存活卡）；
 * - 枝梢驱动顶生聚簇：簇-枝梢绑定（贴挂点 cm 级 + 方向单位向量）；簇账守恒
 *   （保留 + 剔除 = 810）；簇间间隙（minSeparation 距离抑制下界）；簇半径 ≤ 0.16
 *   （聚簇布置球域 0.075–0.13 × L4 1.15 + cap）；
 * - 树皮起伏确定性（第 19 spectabilis 变体平滑缓变档 0.011/{3,5}/drift 3）：主干环
 *   截面极差/环均径 ∈ [1.0%, 3.0%] + 毫米级 ≥ 2.2mm（平滑缓变浅浮雕——3.8m 档
 *   瘦干基环 ≈0.148–0.183m × 幅度比 1.1% 的量级带，vs spectabilis 6m 档 ≥3mm 一档
 *   下移）；L1/L5 环极差 = 0（亚视觉地板——仅主干有效起伏）；wrap 位浮点级无缝；
 * - 贴地契约：minY 精确 0（双卡各自贴地）；
 * - shapeProfile 参数面真实驱动：canopyDensity 压低 → default 叶卡数显著下降。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import { buildMicromalusGeometry } from '../../../../src/runtime/procedural/tree/micromalus/micromalusGeometry';
import type { MicromalusGeometryResult } from '../../../../src/runtime/procedural/tree/micromalus/micromalusGeometry';
import {
  MICROMALUS_FLOWER_CLUSTER_CARD,
  MICROMALUS_SHAPE_PROFILES,
  MICROMALUS_SLOT0_PROFILE,
} from '../../../../src/runtime/procedural/tree/micromalus/micromalusShapeProfile';

const ASSET_ID = 'asset_tree_micromalus';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** slot-0 rng 消费快照（Step 3a 探针回调收口实测，包裹闭包逐调用计数——任何
 *  条件跳过消费都违约；**双卡恒等**：default/blossom 同值（preset 只进消费后映射，
 *  模块头设计①②③）；跨槽/跨 seed 随保留簇数变化（通透 roll 计数 = 存活候选数
 *  ——家族机制） */
const RNG_CALLS_LOCK = 76718;
/** 皮拓扑面数（5 骨架 + 1 领导：主干 406 + L1 864 + L2 2016 + L3 3240 + L4 8100
 *  〔5×5〕+ L5 7776〔4×3〕——槽间恒等的结构性保证；profile 反推口径 22402 逐位
 *  对账一致；spectabilis 同拓扑同数） */
const BARK_TRIS_LOCK = 22402;
/** 花簇卡冻结宽/长比（MICROMALUS_FLOWER_CLUSTER_CARD.cardWidthLengthRatio = 0.85
 *  ——材质-几何冻结接口） */
const FLOWER_RATIO = 0.85;
/** 簇位总数（L4 162×1 + L5 324×2——顶生聚簇拓扑：枝端簇倒序优先 + 近端候选让位） */
const CLUSTER_SITES = 810;

const built: MicromalusGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile = MICROMALUS_SLOT0_PROFILE,
  preset: 'default' | 'blossom' = 'default',
): MicromalusGeometryResult {
  const result = buildMicromalusGeometry(mulberry32(seed), profile, 'high', preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

describe('确定性与双卡 rng 恒等（profile 模块头设计①②③——测试锁）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend/aPetalRadial 逐位相等、stats 账目全等', () => {
    const a = buildTracked(SEED0);
    const b = buildTracked(SEED0);
    for (const attr of ['position', 'normal', 'uv', 'aLeafRand', 'aBend', 'aPetalRadial'] as const) {
      expect(a.geometry.getAttribute(attr).array).toEqual(b.geometry.getAttribute(attr).array);
    }
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildMicromalusGeometry(mulberry32(SEED0));
    const b = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE);
    built.push(a);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 rng 消费恒等 ${RNG_CALLS_LOCK}（default = blossom——骨架/干/簇位生成不读 preset；preset 只改消费后映射）`, () => {
    for (const preset of ['default', 'blossom'] as const) {
      const stream = mulberry32(SEED0);
      let calls = 0;
      buildMicromalusGeometry(
        () => {
          calls++;
          return stream();
        },
        MICROMALUS_SLOT0_PROFILE,
        'high',
        preset,
      ).geometry.dispose();
      expect(calls, `slot-0 ${preset} 卡 rng 消费应 = 快照（两卡同流）`).toBe(RNG_CALLS_LOCK);
    }
  }, 30000);

  it('资产路由一致：槽种子 → MICROMALUS_SHAPE_PROFILES 槽位查表（与资产路径 profileForSeed 同口径）；槽间真实差异（非槽种子回落 slot-0）', () => {
    // 路由口径：seed = morphSeedOf(id, slot) + MICROMALUS_SHAPE_PROFILES[slot]（资产 build 同
    // 路由——本文件零依赖资产入口，路由逻辑同构锁）
    const s2 = buildTracked(morphSeedOf(ASSET_ID, 2), MICROMALUS_SHAPE_PROFILES[2]!);
    const s0 = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE);
    expect(s2.stats.barkTriangles).toBe(BARK_TRIS_LOCK); // 槽路由后皮拓扑仍恒等
    expect(s2.stats.clusters).not.toEqual(s0.stats.clusters); // 槽间形态真实差异
    // 非槽种子回落 slot-0：任意非槽种子 = slot-0 锚点回落路径（profileForSeed 缺省）
    const foreign = buildTracked(12345, MICROMALUS_SLOT0_PROFILE);
    const anchor = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE);
    expect(foreign.stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(foreign.stats.preset).toBe(anchor.stats.preset);
  }, 30000);
});

describe('双卡骨架一致性与人口映射（同 seed 同骨架、只差卡人口——花叶同放型第三例）', () => {
  it('双卡皮组逐位相等：组 0 position/normal/uv 逐位一致 + 簇位表/通道表/候选数全等（骨架/干/簇位不读 preset）', () => {
    const d = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'default');
    const b = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'blossom');
    const g0 = d.geometry.groups[0]!;
    expect(g0.count, '双卡皮组顶点数应恒等（同拓扑）').toBe(b.geometry.groups[0]!.count);
    // 合并几何属性数组覆盖全缓冲（皮 + 卡）——双卡只比组 0（皮）切片，卡组切片人口分源
    // 必不相同（default 绿叶满冠 / blossom 花叶混布）
    const sliceOf = (attr: string, result: MicromalusGeometryResult): number[] => {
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
  }, 30000);

  it('卡组分源生效：default 绿叶满冠（零花卡零裸枝）/ blossom 花簇卡 + 幼叶卡 + 裸枝小档', () => {
    const d = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'default');
    const b = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'blossom');
    expect(d.stats.flowerCards, 'default 应零花卡（长季结构性零消费）').toBe(0);
    expect(d.stats.leafCards, 'default 应有叶卡（满冠）').toBeGreaterThan(0);
    expect(d.stats.bareCards, 'default 应零裸枝（配比 1 恒全叶）').toBe(0);
    expect(b.stats.flowerCards, 'blossom 应有花簇卡（花季主视觉）').toBeGreaterThan(0);
    expect(b.stats.leafCards, 'blossom 应有幼叶卡（0.33 配比——花叶同放）').toBeGreaterThan(0);
    expect(b.stats.bareCards, 'blossom 应有裸枝候选（0.05 配比）').toBeGreaterThan(0);
  }, 30000);

  it('blossom 配比统计落带：flower ≈ 0.62 / leaf ≈ 0.33 / bare ≈ 0.05（任务书初值带 0.60–0.65 + 花量密集双源上修——确定性散列 + 配比阈值；实测 0.620/0.329/0.051）', () => {
    const b = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'blossom');
    const total = b.stats.flowerCards + b.stats.leafCards + b.stats.bareCards;
    expect(total, '存活候选应 > 0').toBeGreaterThan(0);
    expect(b.stats.flowerCards / total, 'blossom 花簇卡占比应落 0.55–0.69（初值带 0.60–0.65 + 双源上修容差）').toBeGreaterThan(0.55);
    expect(b.stats.flowerCards / total).toBeLessThan(0.69);
    expect(b.stats.leafCards / total, 'blossom 幼叶卡占比应落 0.26–0.40（初值带 0.30–0.40 容差）').toBeGreaterThan(0.26);
    expect(b.stats.leafCards / total).toBeLessThan(0.4);
    expect(b.stats.bareCards / total, 'blossom 裸枝占比应 ≈ 0.05').toBeGreaterThan(0.02);
    expect(b.stats.bareCards / total).toBeLessThan(0.09);
  }, 30000);

  it('两卡均无壳带地板：存活候选数相等（无键控抬升分支——default 满冠无地板同 foliage 型 / blossom 混布相无地板，密度场原值直行）', () => {
    const d = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'default');
    const b = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'blossom');
    const dSurv = d.stats.flowerCards + d.stats.leafCards + d.stats.bareCards;
    const bSurv = b.stats.flowerCards + b.stats.leafCards + b.stats.bareCards;
    // 无地板 = 两卡走同一密度场阈值 → 存活数逐位相等（角色映射不剔卡——bare 是存活
    // 候选的角色归属而非剔除；族内无地板两卡同读数——混布相结构性读数）
    expect(bSurv, '双卡存活候选数应相等（同一密度场阈值 + 角色映射零剔除）').toBe(dSurv);
  }, 30000);
});

describe('组序与皮拓扑（D15 恰 2 组 + 结构计数恒等）', () => {
  it(`五级拓扑计数恒等 [6,18,54,162,324]、皮面数恒等 ${BARK_TRIS_LOCK}（5 骨架 + 1 领导；profile 反推口径对账一致——spectabilis 同拓扑）`, () => {
    const { stats, geometry } = buildTracked(SEED0);
    expect(stats.levelBranches).toEqual([6, 18, 54, 162, 324]);
    expect(stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(geometry.groups, '应恰 2 组（皮 0 / 卡 1——花簇卡入卡组）').toHaveLength(2);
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

describe('团簇布位（顶生聚簇必测——花簇卡贴聚簇位 + 水平法线 + 竖卡，flowerCardClusters 消费面）', () => {
  it('花簇卡根边中点距所属簇心 ≤ 簇半径（卡贴聚簇位——r̂ ≤ 1 × 簇半径的布置球）；法线恒水平（|ny| ≤ 1e-4——卡姿态前提）', () => {
    const result = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'blossom');
    const card = result.geometry.groups[1]!;
    const pos = result.geometry.getAttribute('position');
    const nrm = result.geometry.getAttribute('normal');
    let far = 0;
    let horizontalBad = 0;
    const clusters = result.stats.clusters;
    for (let k = 0; k < result.stats.flowerCardClusters.length; k++) {
      const ci = result.stats.flowerCardClusters[k]!;
      const cl = clusters[ci]!;
      const base = card.start + k * 6; // 花簇卡先于叶卡发射——花簇卡块与 flowerCardClusters 序对齐
      const mx = (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2;
      const mz = (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2;
      // XZ 距离（贴地平移只改 Y——XZ 与 stats 簇心口径一致）；候选位 = 簇心 + r̂×半径
      // → 距离 ≤ 半径（r̂ ≤ 1 且 offsetDir 单位向量——竖卡根边中点 = 候选中心）
      if (Math.hypot(mx - cl.cx, mz - cl.cz) > cl.radius + 1e-6) far++;
      const ny = nrm.array[base * 3 + 1]!;
      if (Math.abs(ny) > 1e-4) horizontalBad++;
    }
    expect(result.stats.flowerCardClusters.length, '应有花簇卡（blossom 混布）').toBe(result.stats.flowerCards);
    expect(far, '花簇卡应贴聚簇位（根边中点距簇心 ≤ 簇半径——团簇布位）').toBe(0);
    expect(horizontalBad, '花簇卡法线应恒水平（|ny| ≤ 1e-4——散列方位轴竖卡 + 方案 A 重建前提）').toBe(0);
  }, 30000);

  it('花簇卡竖直（长边近铅垂——方案 A 横向重建的卡姿态前提）', () => {
    const result = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'blossom');
    const card = result.geometry.groups[1]!;
    const pos = result.geometry.getAttribute('position');
    const uv = result.geometry.getAttribute('uv');
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! >= 6) continue; // 只查花簇卡
      // 卡长边（根→尖）应近竖直：顶点 0→5 位移的 |Δy| / 长度 ≥ 0.98
      const dy = pos.array[(base + 5) * 3 + 1]! - pos.array[base * 3 + 1]!;
      const dx = pos.array[(base + 5) * 3]! - pos.array[base * 3]!;
      const dz = pos.array[(base + 5) * 3 + 2]! - pos.array[base * 3 + 2]!;
      const len = Math.hypot(dx, dy, dz);
      if (Math.abs(dy) / len < 0.98) bad++;
    }
    expect(bad, '花簇卡应竖直（长边 |Δy|/长 ≥ 0.98——聚簇自枝梢向上外绽放）').toBe(0);
  }, 30000);

  it('顶生聚簇账目：L5 簇占主导（324×2 位点中枝端簇倒序优先保留——「集生于小枝顶端」FRPS 直句）+ 簇半径 ≤ 0.16（聚簇布置球域 0.075–0.13 × L4 1.15 + cap）', () => {
    const { stats } = buildTracked(SEED0);
    const l5 = stats.clusters.filter((c) => c.level === 4).length;
    const l4 = stats.clusters.filter((c) => c.level === 3).length;
    expect(l5, 'L5 簇应占主导（顶生聚簇拓扑——L5 位点 648 vs L4 162）').toBeGreaterThan(l4);
    let maxRadius = 0;
    for (const c of stats.clusters) maxRadius = Math.max(maxRadius, c.radius);
    expect(maxRadius, '簇半径应 ≤ 0.16（聚簇尺度：域 0.075–0.13 × L4 1.15 + cap）').toBeLessThanOrEqual(0.16);
  }, 30000);
});

describe('花簇卡与叶卡几何域（团簇卡复制第三消费者——冻结接口强制）', () => {
  /** 组 1 逐卡扫描（6 顶点/卡）：按卡根 v 分域（花簇 0.0 / 叶 6.0） */
  function scanCards(result: MicromalusGeometryResult) {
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

  it('花簇卡：宽 ∈ [0.18, 0.21]、长/宽 = 1/0.85 恒比例（冻结接口——尺寸抖动仅缩放不改比例；MICROMALUS_FLOWER_CLUSTER_CARD 域〔卡宽收档回调记档见 profile〕——1 卡 = 1 个顶生伞形聚簇）', () => {
    const result = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'blossom');
    const { flower } = scanCards(result);
    expect(flower.length, '花簇卡扫描数应 = stats.flowerCards').toBe(result.stats.flowerCards);
    let bad = 0;
    for (const c of flower) {
      if (
        c.w < 0.18 - 1e-4 ||
        c.w > 0.21 + 1e-4 ||
        Math.abs(c.aspect - 1 / FLOWER_RATIO) > 1e-3
      ) {
        bad++;
      }
    }
    expect(bad, '花簇卡宽应 ∈ [0.18, 0.21]、长/宽恒 = 1/0.85（1e-3 容差 = Float32 顶点存储噪声）').toBe(0);
  }, 30000);

  it('叶卡：宽 ∈ [0.05, 0.10]、长/宽 ∈ [2.0, 2.7]（真叶 5–10 × 2.5–5 cm Verified × ≈2 单叶工程映射——尺度域放大一档；profile 契约域；blossom 幼叶与 default 成叶同域）', () => {
    const result = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'default');
    const { leaf } = scanCards(result);
    expect(leaf.length, '叶卡扫描数应 = stats.leafCards（default 满冠）').toBe(result.stats.leafCards);
    let bad = 0;
    for (const c of leaf) {
      if (
        c.w < 0.05 - 1e-4 ||
        c.w > 0.1 + 1e-4 ||
        c.aspect < 2.0 - 1e-3 ||
        c.aspect > 2.7 + 1e-3
      ) {
        bad++;
      }
    }
    expect(bad, '叶卡宽应 ∈ [0.05, 0.10]、长/宽 ∈ [2.0, 2.7]').toBe(0);
  }, 30000);

  it('朵数带 4–7 结构断言（MICROMALUS_FLOWER_CLUSTER_CARD 朵数域 = [blossomsMin, +span]——FRPS「伞形总状花序，有花4-7朵」三源直录，vs spectabilis 4–6 上延 1 朵；朵级 SDF 绘制归 3b）', () => {
    expect(MICROMALUS_FLOWER_CLUSTER_CARD.blossomsMin, '朵数域下限应 = 4（三源原句下界）').toBe(4);
    expect(
      MICROMALUS_FLOWER_CLUSTER_CARD.blossomsMin + MICROMALUS_FLOWER_CLUSTER_CARD.blossomsSpan,
      '朵数域上限应 = 7（三源原句上界——vs spectabilis 4–6 上延 1 朵）',
    ).toBe(7);
  }, 30000);
});

describe('uv 域身份标记双域隔离 + 瓣内径向渐变子域（冻结接口③——011.6 教训 + 族内首个瓣内径向双色坐标通道；v 分段色档表 = 组 0 皮域 / 组 1 卡域〔花簇域 [0,6) / 叶域 [6,7)〕）', () => {
  it('卡组：花簇域 v < 6 顶点 = 花簇卡 × 6、叶域 v ≥ 6 顶点 = 叶卡 × 6、隔离带 (5.95, 6.0) 空、叶域上界 < 7；u = 逐卡相位 6 顶点同值且 = aLeafRand；卡内 v 根→尖单调；皮组 v < 2.0（实测 ≈1.1）', () => {
    const result = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'blossom');
    const { stats } = result;
    const uv = result.geometry.getAttribute('uv');
    const rand = result.geometry.getAttribute('aLeafRand');
    // 组 0（皮）独立扫：皮管弧长域上界
    const bark = result.geometry.groups[0]!;
    let barkMaxV = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      barkMaxV = Math.max(barkMaxV, uv.array[i * 2 + 1]!);
    }
    // 组 1（卡）逐卡分域（花簇/叶按卡根 v）+ 逐顶点域计数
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
    expect(flowerCardsByUv, '花簇域卡数应 = stats.flowerCards').toBe(stats.flowerCards);
    expect(leafCardsByUv, '叶域卡数应 = stats.leafCards').toBe(stats.leafCards);
    expect(flowerVerts, '花簇域 v < 6 顶点数应 = 花簇卡 × 6').toBe(stats.flowerCards * 6);
    expect(leafVerts, '叶域 v ≥ 6 顶点数应 = 叶卡 × 6').toBe(stats.leafCards * 6);
    expect(gap, '隔离带 (5.95, 6.0) 应空（花簇/叶域严格隔离）').toBe(0);
    expect(overTop, 'v ≥ 7 顶点应 = 0（叶域上界 6.97 < 7 守卫）').toBe(0);
    expect(barkMaxV, '皮组 v 应 < 2.0（皮管弧长域实测 ≈1.1 = 3.8m 级最长枝弧 ×0.5——组 0 皮材质私有域）').toBeLessThan(2.0);
    expect(uBad, '卡 u 应 = 逐卡相位（6 顶点同值且 = aLeafRand）').toBe(0);
    expect(vMonoBad, '卡内 v 应根→尖单调').toBe(0);
  }, 30000);

  it('aPetalRadial（冻结接口③——瓣内径向渐变子域坐标通道）：花簇卡根边（顶点 0,1,3）恒 0 = 朵心域 / 尖边（2,4,5）恒 1 = 瓣缘域；叶卡全 0；皮组恒 0；属性存在于两组织（merge 属性集一致）', () => {
    const result = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'blossom');
    const petal = result.geometry.getAttribute('aPetalRadial');
    expect(petal, 'aPetalRadial 属性应存在（冻结接口③）').toBeTruthy();
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let flowerBad = 0;
    let leafBad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const isFlower = uv.array[base * 2 + 1]! < 6;
      if (isFlower) {
        // 花簇卡：根 0（顶点 0,1,3）/ 尖 1（顶点 2,4,5）——域值语义 = 朵心域→瓣缘域径向基
        for (const k of [0, 1, 3]) if (petal.array[base + k]! !== 0) flowerBad++;
        for (const k of [2, 4, 5]) if (petal.array[base + k]! !== 1) flowerBad++;
      } else {
        // 叶卡：无径向语义恒 0
        for (let k = 0; k < 6; k++) if (petal.array[base + k]! !== 0) leafBad++;
      }
    }
    expect(flowerBad, '花簇卡 aPetalRadial 应根 0 / 尖 1（朵心域→瓣缘域——冻结接口③域值语义）').toBe(0);
    expect(leafBad, '叶卡 aPetalRadial 应恒 0（叶域无径向语义）').toBe(0);
    const bark = result.geometry.groups[0]!;
    let barkBad = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      if (petal.array[i]! !== 0) barkBad++;
    }
    expect(barkBad, '皮组 aPetalRadial 应恒 0（merge 属性集一致 + 无径向语义）').toBe(0);
  }, 30000);

  it('组账守恒：组 0 三角 = 皮拓扑 22402（纯拓扑——花簇卡入卡组）、组 1 三角 =（花簇卡 + 叶卡）× 2', () => {
    const result = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'blossom');
    const { stats } = result;
    expect(result.geometry.groups[0]!.count / 3, '组 0 三角 = 纯皮拓扑（花簇卡入卡组的组归属差异记档）').toBe(BARK_TRIS_LOCK);
    expect(result.geometry.groups[1]!.count / 3, '组 1 三角 = 卡 × 2（花簇卡 + 叶卡同组）').toBe(
      (stats.flowerCards + stats.leafCards) * 2,
    );
  }, 30000);

  it('aBend 卡内根→尖非降（花簇卡与叶卡同契约——卡组语义）；aLeafRand ∈ [0,1) 且组 0 恒 0', () => {
    const result = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'blossom');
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

describe('slot-0 物种锚（材质树高锚 3.8 对账 + 冠幅比生产锚——族内最矮端/最窄端）', () => {
  it('双卡涌现树高 ∈ 3.8 ±2%（材质锚 ×1/3.8 对账——实测 3.727/3.860 一次锚准零校准轮；两卡差 = 花簇卡卡尖上伸带，锚带对两卡各自成立——双卡锚带窗 0.152m 硬约束下卡宽收档 0.18–0.21 回调记档）；w/h ⊂ 生产锚 [0.7, 0.9]（族内最窄端）', () => {
    for (const preset of ['default', 'blossom'] as const) {
      const result = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, preset);
      result.geometry.computeBoundingBox();
      const b = result.geometry.boundingBox!;
      const h = b.max.y - b.min.y;
      const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
      expect(h, `${preset} slot-0 涌现树高应 ≥ 3.724（3.8 −2% 材质树高锚对账带——micromalusMaterials ×1/3.8 预定锚）`).toBeGreaterThanOrEqual(3.724);
      expect(h, `${preset} slot-0 涌现树高应 ≤ 3.876（3.8 +2%）`).toBeLessThanOrEqual(3.876);
      expect(w / h, `${preset} slot-0 w/h 应 ⊂ [0.7, 0.9]（窄冠直立生产锚——直立椭圆弱读 + 直立枝姿四证推导）`).toBeGreaterThanOrEqual(0.7);
      expect(w / h).toBeLessThanOrEqual(0.9);
    }
  }, 30000);
});

describe('冠内通透（显式规则：通道 / 内层密度衰减 / 局部空腔）', () => {
  /** 存活卡挂点数组（根边中点 = 顶点 0,1 均值 = 过滤判定口径；组 1 纯卡无附加块） */
  function cardRootMidpoints(result: MicromalusGeometryResult): { x: number; y: number; z: number }[] {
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

  it('通透账目守恒：存活 = 候选 − 三规则剔卡和；通道/空腔/密度场实际命中（slot-0——**空腔即命中**：3.8m 档空腔域 0.22–0.40 实效，vs spectabilis 候选云小球化零命中现象域缩放后恢复）', () => {
    const { stats } = buildTracked(SEED0);
    const survivors = stats.flowerCards + stats.leafCards + stats.bareCards;
    expect(survivors).toBeLessThan(stats.cardCandidates);
    expect(stats.channelRejects, '枝干通道应实际剔卡').toBeGreaterThan(0);
    expect(stats.voidRejects, '局部空腔应实际剔卡（slot-0 命中——3.8m 档空腔域实效）').toBeGreaterThan(0);
    expect(stats.gradientRejects, '内层密度衰减应实际剔卡').toBeGreaterThan(0);
    expect(survivors).toBe(stats.cardCandidates - stats.channelRejects - stats.voidRejects - stats.gradientRejects);
  }, 30000);

  it('外密内疏：内核（q<0.4）保留率显著低于外壳（q>0.6）（密度场梯度——无地板下两卡同场）', () => {
    const { stats } = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'default');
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

  it('通透不挖空整层：冠顶与冠底 1/3 高度带均有存活卡（直立椭圆冠轮廓连续——crownTopBias 0.02 下顶带仍连续）', () => {
    const result = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'default');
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

describe('枝梢驱动顶生聚簇（家族方法沿用：枝梢 → 聚簇布置球 → 互生螺旋候选——双卡共用）', () => {
  it('簇-枝梢绑定：簇数 > 0；簇中心贴挂点（cm 级）；簇方向 = 枝切向单位向量；簇账目守恒（保留 + 剔除 = 810——顶生聚簇拓扑：近端候选让位 + 跨枝共位）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.clusters.length, '应有保留簇').toBeGreaterThan(0);
    // 簇剔除账目守恒：保留 + 剔除 = 簇位总数（每 L5 枝 clustersL5=2 簇 + 每 L4 枝 clustersL4=1 簇）
    expect(stats.clusters.length + stats.clustersCulled).toBe(
      stats.levelBranches[4]! * MICROMALUS_SLOT0_PROFILE.clustersL5 + stats.levelBranches[3]! * MICROMALUS_SLOT0_PROFILE.clustersL4,
    );
    expect(stats.clusters.length + stats.clustersCulled, '簇位总数应 = 810（L4 162×1 + L5 324×2）').toBe(CLUSTER_SITES);
    // 簇中心 = 挂点沿切向前移极近一位（前移 ≤ 0.2×簇半径 ≤ 0.2×0.16 = 0.032m——cm 级）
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

  it('shellBias 平摊：存活卡簇内归一化半径均值 ≥ 0.7（shellBias 0.44/γ 0.9 互生散布宽域平摊）', () => {
    const { stats } = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'default');
    expect(stats.cardRhat).toHaveLength(stats.flowerCards + stats.leafCards);
    const mean = stats.cardRhat.reduce((s, r) => s + r, 0) / stats.cardRhat.length;
    expect(mean, '存活卡 r̂ 均值应 ≥ 0.7（互生散布平摊——聚簇壳位主布）').toBeGreaterThanOrEqual(0.7);
  }, 30000);

  it('逐簇卡账守恒（两角色合并）：clusterLeaves 总和 = 烘焙卡数；max ≤ K=10', () => {
    const { stats } = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'blossom');
    expect(stats.clusterLeafMax, '逐簇存活数应 ≤ 每簇候选 K=10').toBeLessThanOrEqual(10);
    expect(stats.clusterLeaves.reduce((s, n) => s + n, 0)).toBe(stats.flowerCards + stats.leafCards);
  }, 30000);
});

describe('树皮起伏确定性（第 19 语言 spectabilis 变体灰褐平滑带直接复制——平滑缓变浅浮雕 0.011/{3,5}/drift 3）', () => {
  /** 皮组某段 ring A 的顶点索引（a0 = 每四边形首顶点；发射序 = 主干 → 底盖 → L1 → 深度优先首链） */
  function ringRadii(result: MicromalusGeometryResult, base: number, seg: number, radial: number): number[] {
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
  const TRUNK_RADIAL = MICROMALUS_SLOT0_PROFILE.trunk.radial;
  const TRUNK_SEGS = MICROMALUS_SLOT0_PROFILE.trunk.segs;
  const L1_BASE = TRUNK_SEGS * TRUNK_RADIAL * 6 + TRUNK_RADIAL * 3; // 1218
  const L5_BASE =
    L1_BASE +
    9 * 8 * 6 + // L1：9 段 ×8 径向
    8 * 7 * 6 + // L2
    5 * 6 * 6 + // L3
    5 * 5 * 6; // L4（5 段 ×5 径向）→ 首 L5 管

  it('主干全部环截面极差/环均径 ∈ [1.0%, 3%]，最大极差 ≥ 2.2mm（平滑缓变浅浮雕——3.8m 档瘦干基环 ≈0.148–0.183m × flare × 幅度比 1.1%：vs spectabilis 6m 档 ≥3mm 一档下移的量级带）', () => {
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
    expect(maxAbs * 1000, '主干最大极差应 ≥ 2.2mm（基环 ≈0.148–0.183m × flare × 幅度比 1.1%——3.8m 档量级带）').toBeGreaterThanOrEqual(2.2);
  }, 30000);

  it('亚视觉地板：L1/L5 首环极差 < 1e-6（起径 < 0.136m 的管平滑发射——仅主干有效起伏；第 19 语言色主体在材质层）', () => {
    const result = buildTracked(SEED0);
    const l1 = ringRadii(result, L1_BASE, 0, MICROMALUS_SLOT0_PROFILE.levels[0]!.radial);
    const l1Range = Math.max(...l1) - Math.min(...l1);
    const l5 = ringRadii(result, L5_BASE, 0, MICROMALUS_SLOT0_PROFILE.levels[4]!.radial);
    const l5Range = Math.max(...l5) - Math.min(...l5);
    expect(l1Range, 'L1 首环极差应 = 0 级（起径 < 0.136 地板——圆管）').toBeLessThan(1e-6);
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
    for (const preset of ['default', 'blossom'] as const) {
      const result = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, preset);
      result.geometry.computeBoundingBox();
      expect(Math.abs(result.geometry.boundingBox!.min.y), `${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
    }
  }, 30000);

  it('canopyDensity 压低 → default 叶卡数显著下降（同 seed 同拓扑，密度场真实消费——default 无地板的干净路径）', () => {
    const base = buildTracked(SEED0, MICROMALUS_SLOT0_PROFILE, 'default');
    const sparse = buildTracked(SEED0, { ...MICROMALUS_SLOT0_PROFILE, canopyDensity: 0.25 }, 'default');
    expect(sparse.stats.barkTriangles).toBe(base.stats.barkTriangles); // 皮拓扑不受密度影响
    expect(sparse.stats.leafCards).toBeLessThan(base.stats.leafCards * 0.5);
  }, 30000);
});
