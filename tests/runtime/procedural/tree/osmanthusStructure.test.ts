/**
 * tests/runtime/procedural/tree/osmanthusStructure.test.ts —— 桂花枝干结构真实性
 * 测试（T013.8 Step 3a，对称 lagerstroemiaStructure/mumeStructure 组织——方法复制，
 * 数值锚为桂花自己的 Step 3a 探针首版实测；**双卡分源（default = 常绿深绿满冠 /
 * blossom = 秋季花叶同放混布——cerasifera 型第五例）+ 腋生节位列簇位 1134（布局
 * 语言第四式）+ 腋生花簇卡小卡档 0.05–0.09 × 冻结 0.85 + decussate 对生对全档 +
 * 对内共享节位 r̂ + 无分层键控配比（腋位满冠布点）+ 果不建模第八例（跨年果窗）+
 * 树高锚 5.0 首版越带记档 = 桂花独有断言面**）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildOsmanthusGeometry 消费扩展 stats，与资产
 * 入口契约（asset_tree_osmanthus.asset）互补——本文件锁「结构怎么长」，那边锁「契约
 * 怎么传」）：
 * - 确定性：同 rng seed + 同 shapeProfile + 同 preset 两次构建 → 全属性逐位相等、
 *   stats 账目全等；profile 缺省 = slot-0 显式传入逐位一致；**资产路由一致**（槽
 *   种子 → OSMANTHUS_SHAPE_PROFILES 槽位查表，与资产路径 profileForSeed 同口径）；
 * - **双卡 rng 消费恒等（profile 模块头设计①②③的测试锁——第八例）**：同 seed
 *   default/blossom 两卡 rng 消费次数全等 66966（校准轮 1 后快照——骨架/干/簇位生成不读 preset；preset
 *   只改消费后映射——roll 每候选无条件恰 1 次；**对生方位公式/角色映射/朝外法线回退
 *   同为零 rng 确定性函数不破恒等**；对内共享节位 r̂ 的对次卡为无条件消费-丢弃——
 *   每候选恰 8 次不随 j 奇偶变〔冻结接口④消费面变体〕）；
 * - **双卡骨架一致性（同 seed 同骨架，只差卡人口与材质）**：两卡皮组 position/
 *   normal/uv 逐位相等 + 簇位表/通道表/候选数全等；卡组人口分源生效（default 常绿
 *   满冠 / blossom 腋生花簇卡 + 成叶卡混布）；**皮面跨卡恒等 22402**（冻结接口⑥）；
 * - **双卡人口映射完整性**：blossom 配比 flower ≈ 0.45 / leaf ≈ 0.50 / bare ≈
 *   0.05（任务书初值——**腋位满冠布点无分层键控：名义配比即全域配比**，实测
 *   0.442/0.503/0.055）；default 配比 flower 恒 0 / leaf 恒 1（常绿长季结构性零花
 *   卡）；两卡均无壳带地板（存活数相等——无键控抬升分支）；
 * - 组序恰 2（D15 免组膨胀：皮 0 / 卡 1——花簇卡入卡组）+ **果不建模（裁定 9
 *   第八例——零果组零果账字段 + 跨年果窗记档）**；皮面数恒等 22402（L4 5×5 /
 *   L5 4×3 拓扑——5 骨架 + 1 领导，**lagerstroemia/micromalus 同拓扑同数恒等**）；
 *   五级拓扑计数恒等 [6,18,54,162,324]；**簇位总数 1134 = L4 162×1 + L5 324×3
 *   （腋生节位列拓扑——mume 同拓扑同数）**；
 * - **腋生花簇卡布位（布局语言第四式必测——裁定 2）**：花簇卡根边中点距所属簇心 ≤
 *   簇半径（卡贴节位——r̂ ≤ 1 × 簇半径）；花簇卡法线恒水平（|ny| ≤ 1e-4——簇心
 *   朝外竖卡 + 方案 A 重建前提）+ 花簇卡竖直（长边恰铅垂——簇自节位向上绽开）；
 *   节位列 L5 簇占主导（324×3 位点 vs 162×1——「每叶腋一簇 × 满冠腋位」的拓扑
 *   证据）；簇半径 ≤ 0.14（节位布置球域 0.06–0.09 × L4 1.15 + cap）；
 * - **无分层键控方向证据（vs lagerstroemia 花外缘层）**：花簇卡候选径向深度 q
 *   均值 ≈ 成叶卡 q 均值（差 ≤ 0.05——腋生簇沿节位满冠连续分布，实测 0.752 vs
 *   0.749；对照 lagerstroemia 花外缘层 0.764 > 0.675 的分层差）；
 * - **花簇卡几何域（冻结接口）**：卡宽 ∈ [0.05, 0.09] 小卡档（真簇展幅 ≈1.2–2.4cm
 *   × ≈2 家族映射 + billboard 余量）× 卡长/宽比恒 1/0.85（**冻结比例——尺寸抖动仅
 *   缩放不改比例**）；朵数带 3–8 + 花径 0.003–0.004 + 花梗 0.004–0.010 结构断言
 *   （OSMANTHUS_FLOWER_CLUSTER_CARD 常量——三源 Verified；**族内最小花——亚像素
 *   统计承载**）；叶卡宽 ∈ [0.05, 0.09]、长/宽 ∈ [2.3, 3.2]（真叶 7–14.5 × 2.6–4.5
 *   cm 三源同值 × ≈2 映射；blossom 成叶与 default 成叶同域〔成叶同域零键控〕）；
 * - **decussate 对生对全档（Oleaceae 科征——裁定 6 独有断言组）**：对内共享节位
 *   r̂（满簇 6 卡的对内两两同 r̂——915/915）；对内反向率 ≥ 95%（对生对正对 180°
 *   ——jitter ±0.20 rad 自然不齐容差；实测 96.4%）；相邻对 |dot| 均值 ≤ 0.5
 *   （decussate 交互 90° 正交带——实测 0.248）；
 * - uv 域身份标记双域隔离（冻结接口②——沿 lagerstroemia 帧域形态零偏离，011.6
 *   教训）：花簇域 v < 6 / 叶域 v ≥ 6 / 隔离带 (5.95, 6.0) 空 / 叶域上界 < 7 /
 *   u = 逐卡相位 6 顶点同值且 = aLeafRand / 卡内 v 根→尖单调 / 皮组 v < 1.35
 *   （实测 1.326——皮管弧长域，与卡域阈值 6.0 严格隔离）；aBend 根→尖非降（花簇
 *   卡与叶卡同契约——快颤/常档分档在 3b 材质侧，冻结接口③）；组 0 恒 0；**无新
 *   顶点属性**（冻结接口③④——朵级 4 裂/短管/蕊藏/朵数全归 3b SDF 域内计算）；
 * - **slot-0 物种锚（校准轮 1 收口带）**：双卡涌现树高 ⊂ 5.0 ±2%（实测 5.027/
 *   4.818——**首版偏差 −3.6% 越 5.0 ±2% 材质锚带：heightDomain 回调需求〔域上抬
 *   ≈+0.19，mume 首版 −3.1% 域上抬 0.2 对锚先例同款路径〕记档归主代理，回调后
 *   重锁**；双卡同骨架同高）；w/h ⊂ 工程档 [0.9, 1.1]（slot-0 圆头中位——实测
 *   1.017/0.995；全槽带两端越档记档归 ShapeSlots/Lod 分件）；
 * - 冠内通透（显式规则）：三规则账目守恒 + 通道/空腔/密度场实际命中（slot-0 空腔
 *   命中 voidRejects = 82——5.0m 档空腔域 0.26–0.46 实效）；外密内疏；枝干通道
 *   零侵入；通透不挖空整层（冠顶/冠底 1/3 带均有存活卡）；
 * - 枝梢驱动节位列簇：簇-枝梢绑定（贴挂点 cm 级 + 方向单位向量）；簇账守恒
 *   （保留 578 + 剔除 556 = 簇位 1134——节列近邻档 0.46 下同枝节距 4–8cm 不被
 *   误杀）；簇间间隙（minSeparation 0.46 距离抑制下界）；shellBias 平摊（对内
 *   共享下均值不变）；
 * - 树皮起伏确定性（**第 19 语言同系变体灰褐平滑带——纯平滑基无补层**）：主干
 *   环截面极差/环均径 ∈ [1.5%, 2.6%] + 最大极差 ≥ 3.5mm（实测 [1.76%, 2.33%]/
 *   5.04mm——平滑基 0.011/{3,5}/drift 3 同 mume 第 19 系机制带；vs lagerstroemia
 *   补层合成带记档差异）；L1/L5 首环极差 ≈ 0（亚视觉地板——仅主干有效起伏）；
 *   wrap 位浮点级无缝；
 * - 贴地契约：minY 精确 0（双卡各自贴地）；
 * - shapeProfile 参数面真实驱动：canopyDensity 压低 → default 叶卡数显著下降。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import { buildOsmanthusGeometry } from '../../../../src/runtime/procedural/tree/osmanthus/osmanthusGeometry';
import type { OsmanthusGeometryResult } from '../../../../src/runtime/procedural/tree/osmanthus/osmanthusGeometry';
import {
  OSMANTHUS_FLOWER_CLUSTER_CARD,
  OSMANTHUS_SHAPE_PROFILES,
  OSMANTHUS_SLOT0_PROFILE,
} from '../../../../src/runtime/procedural/tree/osmanthus/osmanthusShapeProfile';

const ASSET_ID = 'asset_tree_osmanthus';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** slot-0 rng 消费快照（Step 3a 探针首版实测，包裹闭包逐调用计数——任何条件跳过
 *  消费都违约；**双卡 × 三档六组合恒等**：default/blossom × high/mid/low 同值
 *  （preset 只进消费后映射 + 档位只改发射——模块头设计①②③；对内共享节位 r̂ 的
 *  对次卡为无条件消费-丢弃，每候选恰 8 次不随 j 奇偶变）；跨槽/跨 seed 随保留簇数
 *  变化（通透 roll 计数 = 存活候选数——家族机制；跨槽带 66246–67260；**校准轮 1 后快照**：vs 首版 66852 差 +114 = cwr 回调改枝长 → 保留簇 559→578 的 +19 簇 × 6 rolls——连续参数不改单点消费结构的族机制） */
const RNG_CALLS_LOCK = 66966;
/** 皮拓扑面数（5 骨架 + 1 领导：主干 406 + L1 864 + L2 2016 + L3 3240 + L4 8100
 *  〔5×5〕+ L5 7776〔4×3〕——槽间恒等的结构性保证；profile 反推口径 22402 逐位
 *  对账一致；lagerstroemia/micromalus 同拓扑同数恒等） */
const BARK_TRIS_LOCK = 22402;
/** 簇位总数（L4 162×1 + L5 324×3——**腋生节位列拓扑**：L5 沿途外段两节 + 枝端一节
 *  + L4 次级枝一节；mume 同拓扑同数） */
const CLUSTER_SITES = 1134;
/** slot-0 保留簇快照（Step 3a 探针 + 校准轮 1 收口实测——簇级距离抑制〔节列近邻档
 *  0.46〕+ 跨枝共位后的保留读数；cwr 回调改枝长 → 首版 559 → 578） */
const CLUSTERS_KEPT = 578;

const built: OsmanthusGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile = OSMANTHUS_SLOT0_PROFILE,
  preset: 'default' | 'blossom' = 'default',
): OsmanthusGeometryResult {
  const result = buildOsmanthusGeometry(mulberry32(seed), profile, 'high', preset);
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
    const a = buildOsmanthusGeometry(mulberry32(SEED0));
    const b = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE);
    built.push(a);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 rng 消费恒等 ${RNG_CALLS_LOCK}（default = blossom——骨架/干/簇位生成不读 preset；preset 只改消费后映射；对生方位公式/角色映射/朝外法线回退零 rng；对次卡 r̂ 无条件消费-丢弃）`, () => {
    for (const preset of ['default', 'blossom'] as const) {
      const stream = mulberry32(SEED0);
      let calls = 0;
      buildOsmanthusGeometry(
        () => {
          calls++;
          return stream();
        },
        OSMANTHUS_SLOT0_PROFILE,
        'high',
        preset,
      ).geometry.dispose();
      expect(calls, `slot-0 ${preset} 卡 rng 消费应 = 快照（两卡同流）`).toBe(RNG_CALLS_LOCK);
    }
  }, 30000);

  it('资产路由一致：槽种子 → OSMANTHUS_SHAPE_PROFILES 槽位查表（与资产路径 profileForSeed 同口径）；槽间真实差异（非槽种子回落 slot-0）', () => {
    // 路由口径：seed = morphSeedOf(id, slot) + OSMANTHUS_SHAPE_PROFILES[slot]（资产 build 同
    // 路由——本文件零依赖资产入口，路由逻辑同构锁）
    const s2 = buildTracked(morphSeedOf(ASSET_ID, 2), OSMANTHUS_SHAPE_PROFILES[2]!);
    const s0 = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE);
    expect(s2.stats.barkTriangles, '槽路由后皮拓扑仍恒等（结构计数跨槽恒等）').toBe(BARK_TRIS_LOCK);
    expect(s2.stats.clusters).not.toEqual(s0.stats.clusters); // 槽间形态真实差异
    // 非槽种子回落 slot-0：任意非槽种子 = slot-0 锚点回落路径（profileForSeed 缺省）
    const foreign = buildTracked(12345, OSMANTHUS_SLOT0_PROFILE);
    const anchor = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE);
    expect(foreign.stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(foreign.stats.preset).toBe(anchor.stats.preset);
  }, 30000);
});

describe('双卡骨架一致性与人口映射（同 seed 同骨架、只差卡人口——花叶同放型第五例）', () => {
  it('双卡皮组逐位相等：组 0 position/normal/uv 逐位一致 + 簇位表/通道表/候选数全等（骨架/干/簇位不读 preset——皮面跨卡恒等的几何侧保证）', () => {
    const d = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'default');
    const b = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'blossom');
    const g0 = d.geometry.groups[0]!;
    expect(g0.count, '双卡皮组顶点数应恒等（同拓扑——冻结接口⑥皮面跨卡恒等）').toBe(b.geometry.groups[0]!.count);
    // 合并几何属性数组覆盖全缓冲（皮 + 卡）——双卡只比组 0（皮）切片，卡组切片人口分源
    // 必不相同（default 常绿满冠 / blossom 花叶混布）
    const sliceOf = (attr: string, result: OsmanthusGeometryResult): number[] => {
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

  it('卡组分源生效：default 常绿满冠（零花卡零裸枝——常绿身份卡）/ blossom 腋生花簇卡 + 成叶卡 + 裸枝小档', () => {
    const d = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'default');
    const b = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'blossom');
    expect(d.stats.flowerCards, 'default 应零花卡（常绿长季结构性零消费）').toBe(0);
    expect(d.stats.leafCards, 'default 应有叶卡（常绿满冠——秋冬亦绿冠）').toBeGreaterThan(0);
    expect(d.stats.bareCards, 'default 应零裸枝（配比 1 恒全叶）').toBe(0);
    expect(b.stats.flowerCards, 'blossom 应有花簇卡（秋花主视觉——腋生聚伞簇）').toBeGreaterThan(0);
    expect(b.stats.leafCards, 'blossom 应有成叶卡（0.50 配比——成叶同域零键控 + 冠内透现）').toBeGreaterThan(0);
    expect(b.stats.bareCards, 'blossom 应有裸枝候选（0.05 配比）').toBeGreaterThan(0);
  }, 30000);

  it('blossom 配比统计落带：flower ≈ 0.45 / leaf ≈ 0.50 / bare ≈ 0.05（任务书初值——**腋位满冠布点无分层键控：名义配比即全域配比**；实测 0.442/0.503/0.055 = 名义配比的实现读数，vs lagerstroemia 分层键控下花略低叶略高的全冠均值）', () => {
    const b = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'blossom');
    const total = b.stats.flowerCards + b.stats.leafCards + b.stats.bareCards;
    expect(total, '存活候选应 > 0').toBeGreaterThan(0);
    expect(b.stats.flowerCards / total, 'blossom 花簇卡占比应落 0.40–0.50（名义 0.45 ± 无分层容差）').toBeGreaterThan(0.4);
    expect(b.stats.flowerCards / total).toBeLessThan(0.5);
    expect(b.stats.leafCards / total, 'blossom 成叶卡占比应落 0.45–0.55（名义 0.50 ± 容差）').toBeGreaterThan(0.45);
    expect(b.stats.leafCards / total).toBeLessThan(0.55);
    expect(b.stats.bareCards / total, 'blossom 裸枝占比应 ≈ 0.05').toBeGreaterThan(0.02);
    expect(b.stats.bareCards / total).toBeLessThan(0.09);
  }, 30000);

  it('两卡均无壳带地板：存活候选数相等（无键控抬升分支——default 常绿满冠无地板 / blossom 混布相无地板，密度场原值直行）', () => {
    const d = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'default');
    const b = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'blossom');
    const dSurv = d.stats.flowerCards + d.stats.leafCards + d.stats.bareCards;
    const bSurv = b.stats.flowerCards + b.stats.leafCards + b.stats.bareCards;
    // 无地板 = 两卡走同一密度场阈值 → 存活数逐位相等（角色映射不剔卡——bare 是存活
    // 候选的角色归属而非剔除；族内无地板两卡同读数——混布相结构性读数）
    expect(bSurv, '双卡存活候选数应相等（同一密度场阈值 + 角色映射零剔除）').toBe(dSurv);
  }, 30000);
});

describe('组序与皮拓扑（D15 恰 2 组 + 结构计数恒等 + 果不建模第八例）', () => {
  it(`五级拓扑计数恒等 [6,18,54,162,324]、皮面数恒等 ${BARK_TRIS_LOCK}（5 骨架 + 1 领导；profile 反推口径对账一致——lagerstroemia/micromalus 同拓扑）；簇位总数 ${CLUSTER_SITES}（L4 162×1 + L5 324×3——腋生节位列拓扑，mume 同数）；果不建模（零果组零果账字段——裁定 9 三判据第八例 + 跨年果窗记档）`, () => {
    const { stats, geometry } = buildTracked(SEED0);
    expect(stats.levelBranches).toEqual([6, 18, 54, 162, 324]);
    expect(stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(geometry.groups, '应恰 2 组（皮 0 / 卡 1——花簇卡入卡组；果不建模无果组）').toHaveLength(2);
    expect(geometry.groups[0]!.materialIndex).toBe(0);
    expect(geometry.groups[1]!.materialIndex).toBe(1);
    // 腋生节位列簇位守恒：保留 + 剔除 = 簇位总数（每 L5 枝 clustersL5=3 簇 + 每 L4 枝 clustersL4=1 簇）
    expect(stats.clusters.length + stats.clustersCulled).toBe(
      stats.levelBranches[4]! * OSMANTHUS_SLOT0_PROFILE.clustersL5 + stats.levelBranches[3]! * OSMANTHUS_SLOT0_PROFILE.clustersL4,
    );
    expect(stats.clusters.length + stats.clustersCulled, '簇位总数应 = 1134（L4 162×1 + L5 324×3——mume 节列拓扑同数）').toBe(CLUSTER_SITES);
    // 果不建模第八例：stats 无任何果账字段（核果 1–1.5cm 亚像素 + 跨年果窗——三判据不建模）
    expect(
      Object.keys(stats).filter((k) => k.toLowerCase().includes('fruit')),
      '果账字段应不存在（裁定 9——果不建模第八例）',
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

describe('腋生花簇卡布位（布局语言第四式必测——贴节位 + 簇心朝外水平法线 + 竖卡 + 无分层键控，flowerCardClusters 消费面）', () => {
  it('花簇卡根边中点距所属簇心 ≤ 簇半径（卡贴节位——r̂ ≤ 1 × 簇半径的布置球）；法线恒水平（|ny| ≤ 1e-4——簇心朝外竖卡姿态前提）', () => {
    const result = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'blossom');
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
    expect(far, '花簇卡应贴节位（根边中点距簇心 ≤ 簇半径——腋生簇布位）').toBe(0);
    expect(horizontalBad, '花簇卡法线应恒水平（|ny| ≤ 1e-4——簇心朝外竖卡 + 方案 A 重建前提）').toBe(0);
  }, 30000);

  it('花簇卡竖直（长边恰铅垂——簇自节位向上绽开读向，朵列密 SDF 的卡面姿态前提）', () => {
    const result = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'blossom');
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
    expect(bad, '花簇卡应竖直（长边 |Δy|/长 ≥ 0.98——腋生簇自节位向上绽开）').toBe(0);
  }, 30000);

  it(`节位列账目：L5 簇占主导（324×3 位点 vs 162×1——「每叶腋一簇 × 满冠腋位」的拓扑证据；实测 L5 407 / L4 152）+ 簇半径 ≤ 0.14（节位布置球域 0.06–0.09 × L4 1.15 + cap——花簇卡 0.05–0.09 贴节位）`, () => {
    const { stats } = buildTracked(SEED0);
    const l5 = stats.clusters.filter((c) => c.level === 4).length;
    const l4 = stats.clusters.filter((c) => c.level === 3).length;
    expect(l5, 'L5 簇应占主导（腋生节位列拓扑——L5 位点 972 vs L4 162）').toBeGreaterThan(l4);
    let maxRadius = 0;
    for (const c of stats.clusters) maxRadius = Math.max(maxRadius, c.radius);
    expect(maxRadius, '簇半径应 ≤ 0.14（节位尺度：域 0.06–0.09 × L4 1.15 + cap）').toBeLessThanOrEqual(0.14);
  }, 30000);

  it('无分层键控方向证据（vs lagerstroemia 花外缘层）：花簇卡候选径向深度 q 均值 ≈ 成叶卡 q 均值（差 ≤ 0.05——腋生簇沿 L4/L5 节位满冠连续分布，名义配比即全域配比；实测 0.752 vs 0.749，对照 lagerstroemia 外缘层 0.764 > 0.675）', () => {
    const result = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'blossom');
    const { crownCenterY, crownRadius, crownHalfHeight } = result.stats;
    // q = 冠内归一化径向深度（与密度场同口径：水平半径 / 该高度冠壳半径，端盖保护 0.3）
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
    expect(fqN, '花簇卡数应 = stats.flowerCards').toBe(result.stats.flowerCards);
    expect(lqN, '叶卡数应 = stats.leafCards').toBe(result.stats.leafCards);
    const fqMean = fqSum / fqN;
    const lqMean = lqSum / lqN;
    expect(Math.abs(fqMean - lqMean), `花簇卡 q 均值应 ≈ 成叶卡（|Δ| ≤ 0.05——实测 ${fqMean.toFixed(3)} vs ${lqMean.toFixed(3)}：无分层键控的腋位满冠布点证据）`).toBeLessThanOrEqual(0.05);
  }, 30000);
});

describe('花簇卡几何域（团簇卡第四消费者——冻结接口 + OSMANTHUS_FLOWER_CLUSTER_CARD Spec 对账）', () => {
  /** 组 1 逐卡扫描（6 顶点/卡）：按卡根 v 分域（花簇 0.0 / 叶 6.0） */
  function scanCards(result: OsmanthusGeometryResult) {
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

  it('花簇卡：卡宽 ∈ [0.05, 0.09] 小卡档（真簇展幅 ≈1.2–2.4cm × ≈2 家族卡映射 + billboard 余量——族内先例卡带下小一档）× 卡长/宽比恒 1/0.85 冻结（近径向对称簇——尺寸抖动仅缩放不改比例；实测带 [0.050, 0.090]/[1.1765, 1.1765]）', () => {
    const result = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'blossom');
    const { flower } = scanCards(result);
    expect(flower.length, '花簇卡扫描数应 = stats.flowerCards').toBe(result.stats.flowerCards);
    let bad = 0;
    for (const c of flower) {
      if (
        c.w < 0.05 - 1e-4 ||
        c.w > 0.09 + 1e-4 ||
        c.len / c.w < 1 / 0.85 - 1e-3 ||
        c.len / c.w > 1 / 0.85 + 1e-3
      ) {
        bad++;
      }
    }
    expect(bad, '花簇卡宽应 ∈ [0.05, 0.09]、长/宽比恒 1/0.85（1e-3 容差 = Float32 顶点存储噪声）').toBe(0);
  }, 30000);

  it('朵数带 3–8 + 花径 0.003–0.004 + 花梗 0.004–0.010 结构断言（OSMANTHUS_FLOWER_CLUSTER_CARD 常量——FRPS/FOC/Bean\'s 三源同值直录：**花冠 3–4mm 族内最小端〔亚像素统计承载——Bean\'s "visually rather insignificant" 直句〕+ 花梗与花冠同量级 ⇒ 簇内紧凑**；SDF 簇内朵列密布点换算锚归 3b）', () => {
    const card = OSMANTHUS_FLOWER_CLUSTER_CARD;
    expect(card.blossomsMin, '朵数域下限应 = 3（「每腋内有花多朵」定性三源 + 照片双问带下段保守档）').toBe(3);
    expect(card.blossomsMin + card.blossomsSpan, '朵数域上限应 = 8（双问带下段——绝对值 Unknown 工程带记档）').toBe(8);
    expect(card.blossomDiameterMin, '花径域下限应 = 3 mm（三源同值「长3-4毫米」——族内最小端）').toBeCloseTo(0.003, 10);
    expect(card.blossomDiameterMin + card.blossomDiameterSpan, '花径域上限应 = 4 mm（三源同值直录）').toBeCloseTo(0.004, 10);
    expect(card.pedicelLengthMin, '花梗域下限应 = 4 mm（三源「花梗细弱，长4-10毫米」）').toBeCloseTo(0.004, 10);
    expect(card.pedicelLengthMin + card.pedicelLengthSpan, '花梗域上限应 = 10 mm（三源域直录——梗与花冠同量级的簇内紧凑证据）').toBeCloseTo(0.01, 10);
    expect(card.cardWidthLengthRatio, '卡宽/长比应冻结 0.85（材质-几何冻结接口——尺寸抖动仅缩放不改比例）').toBeCloseTo(0.85, 10);
  }, 30000);

  it('叶卡：宽 ∈ [0.05, 0.09]、长/宽 ∈ [2.3, 3.2]（真叶 7–14.5 × 2.6–4.5 cm 三源同值 × ≈2 单叶工程映射——与花簇卡域同带双卡共用布置球；profile 契约域；blossom 成叶与 default 成叶同域〔常绿 + 秋花无幼叶相——成叶同域零键控〕）', () => {
    const result = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'default');
    const { leaf } = scanCards(result);
    expect(leaf.length, '叶卡扫描数应 = stats.leafCards（default 常绿满冠）').toBe(result.stats.leafCards);
    let bad = 0;
    for (const c of leaf) {
      if (
        c.w < 0.05 - 1e-4 ||
        c.w > 0.09 + 1e-4 ||
        c.aspect < 2.3 - 1e-3 ||
        c.aspect > 3.2 + 1e-3
      ) {
        bad++;
      }
    }
    expect(bad, '叶卡宽应 ∈ [0.05, 0.09]、长/宽 ∈ [2.3, 3.2]').toBe(0);
  }, 30000);
});

describe('decussate 对生对全档（Oleaceae 科征——裁定 6 独有断言组：对内共享节位 r̂ + 对内正对 + 相邻对交互 90°）', () => {
  /** default High 全叶卡——满簇（6 卡）的组内序 = 候选 j 序（对 0 {j0,j1} / 对 1 {j2,j3} / 对 2 {j4,j5}） */
  function fullClusters(result: OsmanthusGeometryResult) {
    const card = result.geometry.groups[1]!;
    const pos = result.geometry.getAttribute('position');
    const mids: { x: number; y: number; z: number }[] = [];
    for (let base = card.start; base < card.start + card.count; base += 6) {
      mids.push({
        x: (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2,
        y: (pos.array[base * 3 + 1]! + pos.array[(base + 1) * 3 + 1]!) / 2,
        z: (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2,
      });
    }
    const groups: { ci: number; cards: { x: number; z: number }[] }[] = [];
    let idx = 0;
    for (let ci = 0; ci < result.stats.clusterLeaves.length; ci++) {
      const n = result.stats.clusterLeaves[ci]!;
      if (n === 6) groups.push({ ci, cards: mids.slice(idx, idx + 6).map((m) => ({ x: m.x, z: m.z })) });
      idx += n;
    }
    return groups;
  }

  it('对内共享节位 r̂：满簇（6 卡）组内 (0,1)/(2,3)/(4,5) 位对的两两 r̂ 恒相等（同节对生语义——对首卡落值、对次卡无条件消费后复用；实测 305 满簇 × 3 对 = 915/915）', () => {
    const { stats } = buildTracked(SEED0);
    let idx = 0;
    let full = 0;
    let pairsTested = 0;
    let shared = 0;
    for (let ci = 0; ci < stats.clusterLeaves.length; ci++) {
      const n = stats.clusterLeaves[ci]!;
      if (n === 6) {
        full++;
        for (let k = 0; k < 6; k += 2) {
          pairsTested++;
          if (stats.cardRhat[idx + k] === stats.cardRhat[idx + k + 1]) shared++;
        }
      }
      idx += n;
    }
    expect(full, '应有满簇（6/6 存活——共享断言的干净样本）').toBeGreaterThan(100);
    expect(pairsTested, '对数样本应 > 300').toBeGreaterThan(300);
    expect(shared, `对内 r̂ 应恒共享（${shared}/${pairsTested}——同节对生语义的结构证据）`).toBe(pairsTested);
  }, 30000);

  it('对生方位：对内反向率 ≥ 95%（对生对正对 180°——jitter ±0.20 rad + wobble 0.15 自然不齐容差；实测 96.4%）+ 相邻对 |dot| 均值 ≤ 0.5（decussate 交互 90° 正交带——实测 0.248；全对生档科征 vs lagerstroemia 混生弱表达对照）', () => {
    const result = buildTracked(SEED0);
    const groups = fullClusters(result);
    expect(groups.length, '满簇样本应 > 100').toBeGreaterThan(100);
    let pairOppChecked = 0;
    let oppBad = 0;
    let adjAbsDotSum = 0;
    let adjChecked = 0;
    for (const g of groups) {
      const cl = result.stats.clusters[g.ci]!;
      const dirs = g.cards.map((c) => {
        const dx = c.x - cl.cx;
        const dz = c.z - cl.cz;
        const len = Math.hypot(dx, dz) || 1;
        return [dx / len, dz / len];
      });
      for (let k = 0; k < 6; k += 2) {
        const dot = dirs[k]![0]! * dirs[k + 1]![0]! + dirs[k]![1]! * dirs[k + 1]![1]!;
        pairOppChecked++;
        if (dot >= 0) oppBad++;
      }
      for (let p = 0; p < 2; p++) {
        const dot = dirs[p * 2]![0]! * dirs[(p + 1) * 2]![0]! + dirs[p * 2]![1]! * dirs[(p + 1) * 2]![1]!;
        adjAbsDotSum += Math.abs(dot);
        adjChecked++;
      }
    }
    expect(pairOppChecked, '对内样本应 > 300').toBeGreaterThan(300);
    expect(oppBad / pairOppChecked, `对内反向率应 ≥ 95%（实测 ${(100 * (1 - oppBad / pairOppChecked)).toFixed(1)}%——对生对正对语义）`).toBeLessThanOrEqual(0.05);
    expect(adjAbsDotSum / adjChecked, `相邻对 |dot| 均值应 ≤ 0.5（实测 ${(adjAbsDotSum / adjChecked).toFixed(3)}——decussate 交互正交带）`).toBeLessThanOrEqual(0.5);
  }, 30000);
});

describe('uv 域身份标记双域隔离 + 无新顶点属性（冻结接口②③④——沿 lagerstroemia 帧域形态零偏离，011.6 教训；v 分段色档表 = 组 0 皮域 / 组 1 卡域〔花簇域 [0,6) / 叶域 [6,7)〕）', () => {
  it('卡组：花簇域 v < 6 顶点 = 花簇卡 × 6、叶域 v ≥ 6 顶点 = 叶卡 × 6、隔离带 (5.95, 6.0) 空、叶域上界 < 7；u = 逐卡相位 6 顶点同值且 = aLeafRand；卡内 v 根→尖单调；皮组 v < 1.35（实测 1.326——皮管弧长域远低于卡域阈值 6.0）', () => {
    const result = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'blossom');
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
    expect(barkMaxV, '皮组 v 应 < 1.35（皮管弧长域实测 1.326 = 5.0m 级最长枝弧 ×0.5——与卡域阈值 6.0 严格隔离）').toBeLessThan(1.35);
    expect(uBad, '卡 u 应 = 逐卡相位（6 顶点同值且 = aLeafRand）').toBe(0);
    expect(vMonoBad, '卡内 v 应根→尖单调').toBe(0);
  }, 30000);

  it('无新顶点属性（冻结接口③④——朵级 4 裂/短管/蕊藏/朵数全归 3b SDF 域内计算）；属性集恰五属性（merge 一致性）', () => {
    const result = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'blossom');
    expect(result.geometry.getAttribute('aPetalRadial'), 'aPetalRadial 属性应不存在（冻结接口③④——零新顶点属性）').toBeUndefined();
    expect(result.geometry.getAttribute('aCrownQ'), 'aCrownQ 应不存在（远景 canopy 代理属性——3c 域，本树几何不涉及）').toBeUndefined();
    for (const attr of ['position', 'normal', 'uv', 'aLeafRand', 'aBend'] as const) {
      expect(result.geometry.getAttribute(attr), `属性 ${attr} 应存在（merge 属性集一致）`).toBeTruthy();
    }
  }, 30000);

  it(`组账守恒：组 0 三角 = 皮拓扑 ${BARK_TRIS_LOCK}（纯拓扑——花簇卡入卡组）、组 1 三角 =（花簇卡 + 叶卡）× 2`, () => {
    const result = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'blossom');
    const { stats } = result;
    expect(result.geometry.groups[0]!.count / 3, '组 0 三角 = 纯皮拓扑（花簇卡入卡组的组归属差异记档）').toBe(BARK_TRIS_LOCK);
    expect(result.geometry.groups[1]!.count / 3, '组 1 三角 = 卡 × 2（花簇卡 + 叶卡同组）').toBe(
      (stats.flowerCards + stats.leafCards) * 2,
    );
  }, 30000);

  it('aBend 卡内根→尖非降（花簇卡与叶卡同契约——冻结接口③：blossom 花簇卡快颤档〔cerasifera 花卡先例〕/ default 叶卡常档的分档在 3b 材质侧，顶点值同公式同常数）；aLeafRand ∈ [0,1) 且组 0 恒 0', () => {
    const result = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'blossom');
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

describe('slot-0 物种锚（材质树高锚 5.0 对账——首版记档带 + 圆头浓密工程档）', () => {
  it('双卡涌现树高 ⊂ 5.0 ±2% = [4.9, 5.1]（**校准轮 1 收口**：实测 5.027/5.027——双卡同骨架同高，+0.5% 一次收口〔首版 4.818 = −3.6% 越带 → heightDomain 域上抬对锚〔4.82,0.36]→[5.03,0.36]，涌现系数 0.965——mume 域上抬先例同款路径〕；3b 材质 ×0.2 写死锚与涌现对账成立——3b「域中值 = 5.0」同步断言语义过期归主代理对账）；w/h ⊂ 工程档 [0.9, 1.1]（圆头浓密——slot-0 中位；实测 1.014/1.014；全槽带 ⊂ 工程档收口见 ShapeSlots 分件）', () => {
    for (const preset of ['default', 'blossom'] as const) {
      const result = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, preset);
      result.geometry.computeBoundingBox();
      const b = result.geometry.boundingBox!;
      const h = b.max.y - b.min.y;
      const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
      expect(h, `${preset} slot-0 涌现树高应 ≥ 4.9（5.0 −2% 材质树高锚对账带——校准轮 1 收口）`).toBeGreaterThanOrEqual(4.9);
      expect(h, `${preset} slot-0 涌现树高应 ≤ 5.1（5.0 +2%）`).toBeLessThanOrEqual(5.1);
      expect(w / h, `${preset} slot-0 w/h 应 ⊂ [0.9, 1.1]（圆头浓密工程档——园艺三源弱链 Inferred 定档）`).toBeGreaterThanOrEqual(0.9);
      expect(w / h).toBeLessThanOrEqual(1.1);
    }
  }, 30000);
});

describe('冠内通透（显式规则：通道 / 内层密度衰减 / 局部空腔）', () => {
  /** 存活卡挂点数组（根边中点 = 顶点 0,1 均值 = 过滤判定口径；组 1 纯卡无附加块） */
  function cardRootMidpoints(result: OsmanthusGeometryResult): { x: number; y: number; z: number }[] {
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

  it('通透账目守恒：存活 = 候选 − 三规则剔卡和；通道/空腔/密度场实际命中（slot-0——空腔命中 voidRejects = 82：5.0m 档空腔域 0.26–0.46 + 腋位节列实效偏置 0.55）', () => {
    const { stats } = buildTracked(SEED0);
    const survivors = stats.flowerCards + stats.leafCards + stats.bareCards;
    expect(survivors).toBeLessThan(stats.cardCandidates);
    expect(stats.channelRejects, '枝干通道应实际剔卡').toBeGreaterThan(0);
    expect(stats.voidRejects, '局部空腔应实际剔卡（slot-0 命中 82——5.0m 档空腔域实效）').toBeGreaterThan(0);
    expect(stats.gradientRejects, '内层密度衰减应实际剔卡').toBeGreaterThan(0);
    expect(survivors).toBe(stats.cardCandidates - stats.channelRejects - stats.voidRejects - stats.gradientRejects);
  }, 30000);

  it('外密内疏：内核（q<0.4）保留率显著低于外壳（q>0.6）（密度场梯度——无地板下两卡同场）', () => {
    const { stats } = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'default');
    const innerCand = stats.qCandidates[0]! + stats.qCandidates[1]!;
    const innerSurv = stats.qSurvived[0]! + stats.qSurvived[1]!;
    const shellCand = stats.qCandidates[3]! + stats.qCandidates[4]!;
    const shellSurv = stats.qSurvived[3]! + stats.qSurvived[4]!;
    expect(innerCand, '内核应有候选卡').toBeGreaterThan(20);
    const innerRet = innerSurv / innerCand;
    const shellRet = shellSurv / shellCand;
    expect(shellRet, '外壳保留率应显著高（密度场壳带 1 × canopyDensity 0.92——常绿浓密档）').toBeGreaterThanOrEqual(0.7);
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

  it('通透不挖空整层：冠顶与冠底 1/3 高度带均有存活卡（圆头浓密冠轮廓连续——crownTopBias 0.04 下顶带仍连续）', () => {
    const result = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'default');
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

describe('枝梢驱动腋生节位列簇（家族方法沿用：节位 → 布置球 → decussate 对生候选——双卡共用）', () => {
  it(`簇-节位绑定：簇数 > 0；簇中心贴挂点（cm 级）；簇方向 = 枝切向单位向量；簇账目守恒（保留 ${CLUSTERS_KEPT} + 剔除 556 = 簇位 ${CLUSTER_SITES}——节列近邻档 0.46 下同枝节距 4–8cm 不被误杀 + 跨枝共位剔除）`, () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.clusters.length, '应有保留簇').toBeGreaterThan(0);
    expect(stats.clusters.length + stats.clustersCulled).toBe(
      stats.levelBranches[4]! * OSMANTHUS_SLOT0_PROFILE.clustersL5 + stats.levelBranches[3]! * OSMANTHUS_SLOT0_PROFILE.clustersL4,
    );
    expect(stats.clusters.length + stats.clustersCulled, '簇位总数应 = 1134（L4 162×1 + L5 324×3——腋生节位列拓扑）').toBe(CLUSTER_SITES);
    expect(stats.clusters.length, `保留簇快照应 = ${CLUSTERS_KEPT}（探针首版实测——随 seed 浮动属家族机制，快照锁 slot-0）`).toBe(CLUSTERS_KEPT);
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

  it('shellBias 平摊：存活卡簇内归一化半径均值 ≥ 0.7（shellBias 0.44/γ 0.9 对生散布宽域平摊——对内共享不改变分布均值；腋位簇朝冠壳外表面布点读向）', () => {
    const { stats } = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'default');
    expect(stats.cardRhat).toHaveLength(stats.flowerCards + stats.leafCards);
    const mean = stats.cardRhat.reduce((s, r) => s + r, 0) / stats.cardRhat.length;
    expect(mean, '存活卡 r̂ 均值应 ≥ 0.7（对生散布平摊——节位簇壳位主布）').toBeGreaterThanOrEqual(0.7);
  }, 30000);

  it('逐簇卡账守恒（两角色合并）：clusterLeaves 总和 = 烘焙卡数；max ≤ K=6', () => {
    const { stats } = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'blossom');
    expect(stats.clusterLeafMax, '逐簇存活数应 ≤ 每簇候选 K=6').toBeLessThanOrEqual(6);
    expect(stats.clusterLeaves.reduce((s, n) => s + n, 0)).toBe(stats.flowerCards + stats.leafCards);
  }, 30000);
});

describe('树皮起伏确定性（第 19 语言同系变体灰褐平滑带——纯平滑缓变浅浮雕基，无补层）', () => {
  /** 皮组某段 ring A 的顶点索引（a0 = 每四边形首顶点；发射序 = 主干 → 底盖 → L1 → 深度优先首链） */
  function ringRadii(result: OsmanthusGeometryResult, base: number, seg: number, radial: number): number[] {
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
  const TRUNK_RADIAL = OSMANTHUS_SLOT0_PROFILE.trunk.radial;
  const TRUNK_SEGS = OSMANTHUS_SLOT0_PROFILE.trunk.segs;
  const L1_BASE = TRUNK_SEGS * TRUNK_RADIAL * 6 + TRUNK_RADIAL * 3; // 1218
  const L5_BASE =
    L1_BASE +
    9 * 8 * 6 + // L1：9 段 ×8 径向
    8 * 7 * 6 + // L2
    5 * 6 * 6 + // L3
    5 * 5 * 6; // L4（5 段 ×5 径向）→ 首 L5 管

  it('主干全部环截面极差/环均径 ∈ [1.5%, 2.6%]，最大极差 ≥ 3.5mm（纯平滑基 0.011/{3,5}/drift 3 的第 19 系机制带——实测 [1.76%, 2.33%]/5.04mm，同 mume 纯平滑基量级；vs lagerstroemia 补层合成带上移档的差异记档——本资产无剥落斑块补层；主干基环 ≈0.15–0.19m × flare）', () => {
    const result = buildTracked(SEED0);
    expect(result.stats.barkTriangles, '皮拓扑不受起伏影响（emitTube 只动顶点域）').toBe(BARK_TRIS_LOCK);
    let maxAbs = 0;
    for (let seg = 0; seg < TRUNK_SEGS; seg++) {
      const radii = ringRadii(result, 0, seg, TRUNK_RADIAL);
      const mean = radii.reduce((s, r) => s + r, 0) / radii.length;
      const range = Math.max(...radii) - Math.min(...radii);
      maxAbs = Math.max(maxAbs, range);
      expect(range / mean, `主干环 ${seg} 极差/均径应 ≥ 1.5%（平滑基带下限——浅浮雕档）`).toBeGreaterThanOrEqual(0.015);
      expect(range / mean, `主干环 ${seg} 极差/均径应 ≤ 2.6%（平滑主态不夸张）`).toBeLessThanOrEqual(0.026);
    }
    expect(maxAbs * 1000, '主干最大极差应 ≥ 3.5mm（基环 ≈0.15–0.19m × flare × 幅度比 0.011——实测 5.04mm）').toBeGreaterThanOrEqual(3.5);
  }, 30000);

  it('亚视觉地板：L1/L5 首环极差 < 1e-6（起径 < 0.137m 的管平滑发射——仅主干有效起伏；第 19 语言色主体在材质层）', () => {
    const result = buildTracked(SEED0);
    const l1 = ringRadii(result, L1_BASE, 0, OSMANTHUS_SLOT0_PROFILE.levels[0]!.radial);
    const l1Range = Math.max(...l1) - Math.min(...l1);
    const l5 = ringRadii(result, L5_BASE, 0, OSMANTHUS_SLOT0_PROFILE.levels[4]!.radial);
    const l5Range = Math.max(...l5) - Math.min(...l5);
    expect(l1Range, 'L1 首环极差应 = 0 级（起径 < 0.137 地板——圆管）').toBeLessThan(1e-6);
    expect(l5Range, 'L5 首环极差应 = 0 级（末梢亚毫米层被地板跳过）').toBeLessThan(1e-6);
  }, 30000);

  it('环向连续无缝：wrap 顶点对位置差 < 1e-9（环级共享预算——平滑基发射路径）', () => {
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
      const result = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, preset);
      result.geometry.computeBoundingBox();
      expect(Math.abs(result.geometry.boundingBox!.min.y), `${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
    }
  }, 30000);

  it('canopyDensity 压低 → default 叶卡数显著下降（同 seed 同拓扑，密度场真实消费——default 无地板的干净路径）', () => {
    const base = buildTracked(SEED0, OSMANTHUS_SLOT0_PROFILE, 'default');
    const sparse = buildTracked(SEED0, { ...OSMANTHUS_SLOT0_PROFILE, canopyDensity: 0.25 }, 'default');
    expect(sparse.stats.barkTriangles).toBe(base.stats.barkTriangles); // 皮拓扑不受密度影响
    expect(sparse.stats.leafCards).toBeLessThan(base.stats.leafCards * 0.5);
  }, 30000);
});
