/**
 * tests/runtime/procedural/assets/treeCanopyChain.test.ts —— 28 树种 canopy 能力声明
 * 与全链选档测试（T021.7 接线，D41 §三.2/§四；T012.1 起 conifer 首例 cedrus /
 * T012.2 转正例 metasequoia / T012.3 第三例 juniperus / T012.4 第四例 bungeana /
 * T012.6 第五例 kaizuka〔轻轨试点首例〕入链；T013.4 mume 花木族第四成员入链；
 * T014.1 euonymus **shrub family 首例入链**——首个非乔木 taxonomy 族成员）。
 *
 * 覆盖（零 mock——真实 28 树种 meta + domain 纯函数选档）：
 * - 声明面：28 树种 representations = ['high','mid','canopy']（链形 High → Mid →
 *   Canopy → Culled）且 levels 三档保持 [high,mid,low]（构建面零触碰回归锁）；
 *   声明集与 BroadleafCanopyProxy 工厂接入表逐 id 一致（声明 ⊆ 工厂可产——canopy
 *   请求永不落防御路径）；
 * - 零变化锁：设施资产（hydrant/parkbench/trashbin/signpost）无 representations
 *   声明；seedstack（shapeFamily + 单档 levels）与 streetlamp（['high','low']）
 *   声明零变化（T022 删 v1 四低模植物后不再参与本锁）；
 * - 全链选档（it.each 28 树种，链 = effectiveRepresentationChain(真实声明)）：
 *   m ≤ highToMid → high / (highToMid, midToCanopy] → mid / (midToCanopy,
 *   canopyToCulled] → canopy（**canopy 可达——021.7 起预期行为变化**）/ 越过
 *   canopyToCulled → culled；升档迟滞：current=canopy 带内保持、越 (1−band) 线回 mid；
 *   降档立即（mid → canopy 过名义线即切）；
 * - 退场分型：canopy → culled = fade-out（aFadeOut 退场带）、mid → canopy = dither
 *   （双表示共存）——021.3 分型表在新声明链上的组合锁。
 * 边界：只读 meta 纯数据与 domain 纯函数，零 THREE 实例化（check:layers 语义）；
 *      阈值以 LOD_THRESHOLDS 常量相对构造（±ε），021.8 重锁时随常量走。
 * 判别力裁决（T032 阶段三，D49 #5）：原手维 TREES 列表（每物种一 import + 一行 + 计数）
 * 退役——改「meta 声明面（*.asset.ts representations，glob 收割）↔ 单源物种表
 * SPECIES_REGISTRY」双向集合对账；两侧独立成面（资产文件声明 vs 注册表行），多登 /
 * 漏登 / 失配皆红，锁面 ⊇ 原「声明 ⊆ 工厂」单向锁；计数锚改派生（类级丢失由本对账
 * 与 assetTaxonomy 整表锁链式拦截）——新增物种零触碰本文件。
 */
import { describe, expect, it } from 'vitest';
import type { Vec3 } from '../../../../src/core/types';
import { effectiveRepresentationChain } from '../../../../src/domain/lod/representation';
import type { RuntimeRepresentation } from '../../../../src/domain/lod/representation';
import { evaluateLodRepresentation } from '../../../../src/domain/lod/lodEvaluation';
import { transitionKindOf } from '../../../../src/domain/lod/transition';
import { LOD_THRESHOLDS } from '../../../../src/domain/lod/lodPolicy';
import { BROADLEAF_CANOPY_ASSET_IDS } from '../../../../src/runtime/procedural/tree/broadleafCanopyProxy';

import { collectProceduralAssetMetas } from '../../../../src/runtime/procedural/routes';
// T032 阶段三：TREES 自单源物种表派生（meta 侧 = glob 收割的 representations 声明面——
// 与注册表双向对账，判别力裁决见文件头）
import { SPECIES_REGISTRY } from '../../../../src/runtime/procedural/tree/speciesRegistry';
import type { SpeciesRow } from '../../../../src/runtime/procedural/tree/speciesRegistry';
import { meta as seedstack } from '../../../../src/runtime/procedural/assets/asset_seedstack.asset';
import { meta as streetlamp } from '../../../../src/runtime/procedural/assets/streetlamp.asset';
import { meta as hydrant } from '../../../../src/runtime/procedural/assets/hydrant.asset';
import { meta as parkbench } from '../../../../src/runtime/procedural/assets/parkbench.asset';
import { meta as trashbin } from '../../../../src/runtime/procedural/assets/trashbin.asset';
import { meta as signpost } from '../../../../src/runtime/procedural/assets/signpost.asset';

const T = LOD_THRESHOLDS;
const ORIGIN: Vec3 = { x: 0, y: 0, z: 0 };

/** 树种 meta（T032 阶段三：TREES = 单源表声明序派生〔SpeciesName 序〕——物种身份记档随行迁至 speciesRegistry） **/
/** canopy 链声明 meta（声明面 = 各 *.asset.ts meta.representations——与注册表独立成面） */
const canopyDeclaredMetas = collectProceduralAssetMetas().filter((m) => m.representations?.includes('canopy'));
const metaOf = (id: string) => {
  const m = canopyDeclaredMetas.find((x) => x.id === id);
  if (!m) throw new Error(`canopy 链声明面缺物种: ${id}（*.asset.ts representations 或单源表失配）`);
  return m;
};
/** 树种 meta 列表（T032 阶段三：序 = 单源表声明序——TREES 手维列表退役，声明面 ↔ 注册面双向对账见下）。
 *  T030.1 起两通道分置：proxy 簇场行（BROADLEAF_CANOPY_ASSET_IDS）∥ 独立 canopy 通道行
 *  （row.independentCanopy 工厂直出——毛竹首例：buildMosoCanopyGeometry 秆线管 + 整丛
 *  叶幕壳，簇场收割面结构性不适用；CanopySourceCache 分流消费）；声明面双向对账 = 两通道并集 */
const PROXY_ROWS = (Object.values(SPECIES_REGISTRY) as readonly SpeciesRow[]).filter((row) => !row.independentCanopy);
const INDEPENDENT_ROWS = (Object.values(SPECIES_REGISTRY) as readonly SpeciesRow[]).filter((row) => row.independentCanopy);
const TREES = PROXY_ROWS.map((row) => metaOf(row.assetId));

/** 正交视图：配 orthoHeight 使 r=1 时 m 恰为给定制 */
function orthoAtM(m: number) {
  return { kind: 'orthographic', orthoHeight: 2 * m } as const;
}

/** 主评估器薄封装（r = radius × scale = 1；current = 迟滞参考，缺省名义档起步） */
function select(
  m: number,
  chain: readonly RuntimeRepresentation[],
  current?: 'canopy' | 'mid',
) {
  return evaluateLodRepresentation({
    view: orthoAtM(m),
    subject: { point: ORIGIN, radius: 1, scale: 1 },
    representations: chain,
    ...(current !== undefined ? { current } : {}),
  });
}

describe('36 树种 canopy 能力声明（T021.7；T012.1 conifer 首例 / T012.2 转正例 / T012.3 第三例 / T012.4 第四例 / T012.6 第五例 / T013.1–T013.8 花木族八成员 / T014.1 euonymus + T014.2 pittosporum + T014.3 viburnum + T014.4 nandina + T014.5 hibiscus + T014.6 rosa **shrub family 六例**入链；T030.1 moso **bamboo family 首例入链·独立 canopy 通道首例**；T030.2 nigra **bamboo family 第二例入链·独立 canopy 通道第二例**；T030.3 multiplex **bamboo family 第三例入链·独立 canopy 通道第三例 + 丛剪影合并首例**；T030.4 propinqua **bamboo family 第四例入链·独立 canopy 通道第四例——逐秆秆线管主位（nigra 同构散生式）**；T030.5 ventricosa **bamboo family 第五例入链·独立 canopy 通道第五例——丛剪影合并第二例 multiplex 同构**；T030.6 fortunei **bamboo family 第六例入链·独立 canopy 通道第六例——丛剪影合并第三例 multiplex 同值同构**〔地被竹域界首证〕）', () => {
  it('声明面：36 树种 representations = ["high","mid","canopy"] 且 levels 三档保持 [high,mid,low]（构建面零触碰）——声明集与 canopy 工厂接入表逐 id 一致（T030.1 起两通道并集：proxy 簇场表 ∪ 独立 canopy 通道行）', () => {
    expect(TREES.length).toBeGreaterThan(0); // 非空哨兵（类级丢失由下条双向对账 + taxonomy 整表锁拦截）
    expect(canopyDeclaredMetas.map((m) => m.id).sort(), '声明面 ↔ (proxy 单源表 ∪ 独立通道行) 双向对账（多登/漏登/失配皆红——T030.1 起声明 canopy 能力 ⇔ proxy 可产 ∨ 行声明 independentCanopy）').toEqual([...BROADLEAF_CANOPY_ASSET_IDS, ...INDEPENDENT_ROWS.map((row) => row.assetId)].sort());
    expect(TREES.map((meta) => meta.id)).toEqual(BROADLEAF_CANOPY_ASSET_IDS); // 声明 ⊆ 工厂可产（proxy 通道）
    for (const meta of TREES) {
      expect(meta.representations, `${meta.id} canopy 链声明`).toEqual(['high', 'mid', 'canopy']);
      expect(meta.levels?.map((l) => l.id), `${meta.id} 构建档位保持三档`).toEqual(['high', 'mid', 'low']);
      expect(meta.shapeFamily?.size, `${meta.id} 形态族 8 槽`).toBe(8);
    }
    // 独立 canopy 通道行（T030.1 毛竹首例 + T030.2 紫竹第二例 + T030.3 孝顺竹
    // 第三例·丛剪影合并首例 + T030.4 早园竹第四例·逐秆秆线管主位 nigra 同构 +
    // T030.5 佛肚竹第五例·丛剪影合并第二例 multiplex 同构〔丛生式 7 秆小丛〕 +
    // T030.6 菲白竹第六例·丛剪影合并第三例 multiplex 同值同构〔地被密集圆丘
    // 11 秆小丛——328 恒值与 multiplex 同值〕）：
    // 行声明工厂 + meta 声明
    // 同链（representations/levels/shapeFamily 与 proxy 行同锁——构建面零触碰）+ canopy
    // 工厂接入表不含该行（proxy 簇场结构性不适用——CanopySourceCache 分流消费）
    expect(INDEPENDENT_ROWS.map((row) => row.assetId)).toEqual(['asset_bamboo_moso', 'asset_bamboo_nigra', 'asset_bamboo_multiplex', 'asset_bamboo_propinqua', 'asset_bamboo_ventricosa', 'asset_bamboo_fortunei']);
    for (const row of INDEPENDENT_ROWS) {
      expect(typeof row.independentCanopy, `${row.assetId} 独立 canopy 工厂`).toBe('function');
      expect(BROADLEAF_CANOPY_ASSET_IDS, `${row.assetId} 不进 proxy 簇场接入表`).not.toContain(row.assetId);
      const meta = metaOf(row.assetId);
      expect(meta.representations, `${row.assetId} canopy 链声明（独立通道同链）`).toEqual(['high', 'mid', 'canopy']);
      expect(meta.levels?.map((l) => l.id), `${row.assetId} 构建档位保持三档`).toEqual(['high', 'mid', 'low']);
      expect(meta.shapeFamily?.size, `${row.assetId} 形态族 8 槽`).toBe(8);
    }
  });

  it('零变化锁：设施资产无 representations 声明；seedstack / streetlamp 声明零变化', () => {
    for (const meta of [hydrant, parkbench, trashbin, signpost]) {
      expect(meta.representations, `${meta.id} 无表示声明（恒单档 / levels 语义不变）`).toBeUndefined();
    }
    expect(seedstack.representations).toBeUndefined(); // shapeFamily + 单档 levels——键走 family 分支不变
    expect(seedstack.levels?.map((l) => l.id)).toEqual(['high']);
    expect(streetlamp.representations).toEqual(['high', 'low']); // 021.1 收编声明原样
    expect(streetlamp.levels?.map((l) => l.id)).toEqual(['high', 'low']);
  });
});

describe('34 树种全链选档（真实声明链——021.7 起 canopy 可达的预期行为变化锁）', () => {
  it.each(TREES.map((meta) => ({ id: meta.id })))(
    '$id：m ≤ highToMid high / 至 midToCanopy mid / 至 canopyToCulled canopy / 越线 culled + 升档迟滞 + 退场分型',
    ({ id }) => {
      const meta = TREES.find((m) => m.id === id)!;
      const chain = effectiveRepresentationChain({
        representations: meta.representations,
        levels: meta.levels?.map((l) => l.id),
      });
      expect(chain).toEqual(['high', 'mid', 'canopy']);
      // 名义区间（边界含下侧：m ≤ 边界归较近档）
      expect(select(T.highToMid * 0.99, chain)).toBe('high');
      expect(select(T.highToMid * 1.01, chain)).toBe('mid');
      expect(select(T.midToCanopy, chain)).toBe('mid'); // m = 16 归 mid
      expect(select(T.midToCanopy * 1.001, chain)).toBe('canopy'); // mid→canopy@16：过名义线即切（降档立即）
      expect(select(T.canopyToCulled, chain)).toBe('canopy'); // m = 60 归 canopy
      expect(select(T.canopyToCulled * 1.001, chain)).toBe('culled'); // canopy→culled@60：超远退场
      // 升档迟滞（current = canopy，回程）：带内保持、越过 (1 − band) 线才回 mid
      const bandLine = T.midToCanopy * (1 - T.hysteresisBand);
      expect(select(T.midToCanopy * 0.99, chain, 'canopy')).toBe('canopy'); // 名义线内带外保持
      expect(select(bandLine * 1.01, chain, 'canopy')).toBe('canopy'); // 迟滞带内保持（无震荡）
      expect(select(bandLine * 0.99, chain, 'canopy')).toBe('mid'); // 越迟滞线升档
      // 退场分型（021.3 分型表在新声明链上的组合锁）
      expect(transitionKindOf('mid', 'canopy')).toBe('dither'); // 双表示共存（dither 交叉）
      expect(transitionKindOf('canopy', 'culled')).toBe('fade-out'); // aFadeOut 退场带（超远 culled 走 fade）
    },
  );
});
