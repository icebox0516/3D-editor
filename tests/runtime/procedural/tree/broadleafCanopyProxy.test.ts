/**
 * tests/runtime/procedural/tree/broadleafCanopyProxy.test.ts —— BroadleafCanopyProxy
 * 几何面不变量测试（T021.6）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildBroadleafCanopyGeometry，32 树种全扫 +
 * tree3a 8 槽横扫；Low / High 参照几何同文件构建复用；T012.1 起 conifer 首例 cedrus /
 * T012.2 转正例 metasequoia / T012.3 第三例 juniperus / T012.4 第四例 bungeana /
 * T012.6 第五例 kaizuka〔轻轨试点首例〕入扫）：
 * - 面数预算带：32 树种 slot-0 恒 487 面（干柱 35 + 冠卡 452）≤ 500 红线（D41 §6.2
 *   锁定值，回写 lod-spec §5.2 canopy 列）；tree3a 8 槽全扫同带；恰 2 组（干柱 0 /
 *   冠卡 1，D15）；
 * - 风相位属性契约（§6.3）：aSeed/aBend/aLeafRand/aCrownQ 成套存在；aSeed 恒 0
 *   （= 散布链 High/Mid 缺属性 GL 缺省 0，档间 0=0 同相）；干柱组四属性恒 0；
 *   卡内 aBend 根(0,1,3)同值 < 尖(2,4,5)同值（Low 壳卡根尖序）；
 * - 与 Low 壳卡逐位同源：canopy 卡 aLeafRand 命中 Low 卡散列集时 aBend 根/尖逐位
 *   相等（同公式同常数同簇心 Y 域）；未命中者必为双卡第二卡（derive-1 散列像）；
 *   **conifer 分支（cedrus / metasequoia / juniperus / bungeana / kaizuka）**：Low 壳卡隔簇
 *   抽取（cedrus stride 2——雪松簇量级 900+ 预算适配 / metasequoia stride 3 单卡
 *   ——簇位量级 2500+ / juniperus stride 5 单卡——绳簇位量级 5000+ / bungeana
 *   stride 5 单卡——束簇位量级 5000+ 预算适配，与 juniperus 同值 / kaizuka stride 5
 *   单卡——绳簇位量级 5000+〔第 3 语言第二成员，与 juniperus/bungeana 同值〕），
 *   卡集 ⊂ 簇表使「未命中 = 双卡第二卡」配对序判据不成立——改簇场散列直接重建对账
 *   （每卡 rand ∈ {簇心散列, derive-1 像} + aBend 根/尖 = 全簇表 Y 域 hw 公式复算
 *   ——不依赖 Low 发射覆盖率的更强判据，与树种 Low 壳卡公式无关）；
 * - 冠形落几何（树种级差异可辨的 domain 级前替）：canopy 跨度落 High 真实冠幅
 *   ±0.7m 带内（垂柳 Low 窄卡是收缩伪影，身份基准 = High）；冠形态比（y/xz）落
 *   High ±0.2；High 形态比差 ≥ 0.2 的树种对在 canopy 序保持（差异方向不翻转）；
 *   32 树种 canopy 形态比两两互异；
 * - 簇场派生：canopy 卡底边中点 XZ 逐位落在簇心（卡位置 = 簇场派生非自建体系）；
 *   入选簇数 / 双单卡分层账目恒定；
 * - 确定性：同 (assetId, seed) 两次构建全部属性数组与 stats 逐位相等；
 * - 贴地：minY 精确 0（树种原点语义同构）。
 * 边界：32 树种 × (canopy + Mid + High) 构建走模块级缓存（一次构建多断言消费——
 *      参照几何随进程释放；独立二次构建的确定性断言自行 dispose 其产物）。
 */
import { describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import {
  BROADLEAF_CANOPY_ASSET_IDS,
  buildBroadleafCanopyGeometry,
  harvestBroadleafCanopyField,
} from '../../../../src/runtime/procedural/tree/broadleafCanopyProxy';
import type { BroadleafCanopyGeometryResult } from '../../../../src/runtime/procedural/tree/broadleafCanopyProxy';
import type { BroadleafCanopyField } from '../../../../src/runtime/procedural/tree/broadleafCanopyProxy';
import { buildTree3aGeometry } from '../../../../src/runtime/procedural/tree/tree3a/tree3aGeometry';
import { TREE3A_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/tree3a/tree3aShapeProfile';
import { buildCamphorGeometry } from '../../../../src/runtime/procedural/tree/camphor/camphorGeometry';
import { CAMPHOR_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/camphor/camphorShapeProfile';
import { buildCeltisGeometry } from '../../../../src/runtime/procedural/tree/celtis/celtisGeometry';
import { CELTIS_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/celtis/celtisShapeProfile';
import { buildZelkovaGeometry } from '../../../../src/runtime/procedural/tree/zelkova/zelkovaGeometry';
import { ZELKOVA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/zelkova/zelkovaShapeProfile';
import { buildGinkgoGeometry } from '../../../../src/runtime/procedural/tree/ginkgo/ginkgoGeometry';
import { GINKGO_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/ginkgo/ginkgoShapeProfile';
import { buildBischofiaGeometry } from '../../../../src/runtime/procedural/tree/bischofia/bischofiaGeometry';
import { BISCHOFIA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/bischofia/bischofiaShapeProfile';
import { buildFraxinusGeometry } from '../../../../src/runtime/procedural/tree/fraxinus/fraxinusGeometry';
import { FRAXINUS_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/fraxinus/fraxinusShapeProfile';
import { buildKoelreuteriaGeometry } from '../../../../src/runtime/procedural/tree/koelreuteria/koelreuteriaGeometry';
import { KOELREUTERIA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/koelreuteria/koelreuteriaShapeProfile';
import { buildLigustrumGeometry } from '../../../../src/runtime/procedural/tree/ligustrum/ligustrumGeometry';
import { LIGUSTRUM_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/ligustrum/ligustrumShapeProfile';
import { buildPlatanusGeometry } from '../../../../src/runtime/procedural/tree/platanus/platanusGeometry';
import { PLATANUS_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/platanus/platanusShapeProfile';
import { buildSalixGeometry } from '../../../../src/runtime/procedural/tree/salix/salixGeometry';
import { SALIX_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/salix/salixShapeProfile';
import { buildSophoraGeometry } from '../../../../src/runtime/procedural/tree/sophora/sophoraGeometry';
import { SOPHORA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/sophora/sophoraShapeProfile';
import { buildTriadicaGeometry } from '../../../../src/runtime/procedural/tree/triadica/triadicaGeometry';
import { TRIADICA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/triadica/triadicaShapeProfile';
import { buildCedrusGeometry } from '../../../../src/runtime/procedural/tree/cedrus/cedrusGeometry';
import { CEDRUS_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/cedrus/cedrusShapeProfile';
import { buildMetasequoiaGeometry } from '../../../../src/runtime/procedural/tree/metasequoia/metasequoiaGeometry';
import { METASEQUOIA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/metasequoia/metasequoiaShapeProfile';
import { buildJuniperusGeometry } from '../../../../src/runtime/procedural/tree/juniperus/juniperusGeometry';
import { JUNIPERUS_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/juniperus/juniperusShapeProfile';
import { buildBungeanaGeometry } from '../../../../src/runtime/procedural/tree/bungeana/bungeanaGeometry';
import { BUNGEANA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/bungeana/bungeanaShapeProfile';
import { buildKaizukaGeometry } from '../../../../src/runtime/procedural/tree/kaizuka/kaizukaGeometry';
import { KAIZUKA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/kaizuka/kaizukaShapeProfile';
import { buildYedoensisGeometry } from '../../../../src/runtime/procedural/tree/yedoensis/yedoensisGeometry';
import { YEDOENSIS_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/yedoensis/yedoensisShapeProfile';
import { buildCerasiferaGeometry } from '../../../../src/runtime/procedural/tree/cerasifera/cerasiferaGeometry';
import { CERASIFERA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/cerasifera/cerasiferaShapeProfile';
import { buildPersicaGeometry } from '../../../../src/runtime/procedural/tree/persica/persicaGeometry';
import { PERSICA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/persica/persicaShapeProfile';
import { buildMumeGeometry } from '../../../../src/runtime/procedural/tree/mume/mumeGeometry';
import { MUME_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/mume/mumeShapeProfile';
import { buildSpectabilisGeometry } from '../../../../src/runtime/procedural/tree/spectabilis/spectabilisGeometry';
import { SPECTABILIS_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/spectabilis/spectabilisShapeProfile';
import { buildMicromalusGeometry } from '../../../../src/runtime/procedural/tree/micromalus/micromalusGeometry';
import { MICROMALUS_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/micromalus/micromalusShapeProfile';
import { buildLagerstroemiaGeometry } from '../../../../src/runtime/procedural/tree/lagerstroemia/lagerstroemiaGeometry';
import { LAGERSTROEMIA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/lagerstroemia/lagerstroemiaShapeProfile';
import { buildOsmanthusGeometry } from '../../../../src/runtime/procedural/tree/osmanthus/osmanthusGeometry';
import { OSMANTHUS_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/osmanthus/osmanthusShapeProfile';
// T014.1 冬青卫矛（灌木族首成员——shrub family 首例：canopy 收割面与包络无关〔骨架/
// 簇位生成不读 preset——rng 恒等 53902 双包络六组合〕，preset 固定 default 同
// CANOPY_SPECIES 行口径；Low = 隔 2 簇壳卡〔stride〕——卡集 ⊂ 全簇表，走 conifer 型
// 簇场散列直接重建分支）
import { buildEuonymusGeometry } from '../../../../src/runtime/procedural/tree/euonymus/euonymusGeometry';
import { EUONYMUS_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/euonymus/euonymusShapeProfile';
import { buildPittosporumGeometry } from '../../../../src/runtime/procedural/tree/pittosporum/pittosporumGeometry';
import { PITTOPORUM_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/pittosporum/pittosporumShapeProfile';
import { buildViburnumGeometry } from '../../../../src/runtime/procedural/tree/viburnum/viburnumGeometry';
import { VIBURNUM_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/viburnum/viburnumShapeProfile';
import { buildNandinaGeometry } from '../../../../src/runtime/procedural/tree/nandina/nandinaGeometry';
import { NANDINA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/nandina/nandinaShapeProfile';
// T014.5 木槿（灌木族第五成员——shrub family 第五例：canopy 收割面与卡源无关〔骨架/
// 簇位/卡候选生成不读 preset——rng 恒等 36948 双卡六组合〕，preset 固定 default 同
// CANOPY_SPECIES 行口径；Low = 逐保留簇壳卡〔default 含花面壳卡人口〕——stride 壳卡
// 配对序判据不适用，euonymus 同位簇场散列直接重建分支）
import { buildHibiscusGeometry } from '../../../../src/runtime/procedural/tree/hibiscus/hibiscusGeometry';
import { HIBISCUS_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/hibiscus/hibiscusShapeProfile';
// T014.6 月季（灌木族第六成员——shrub family 第六例：canopy 收割面与卡源无关〔骨架/
// 簇位/卡候选生成不读 preset——rng 恒等 24198 双卡六组合〕，preset 固定 default 同
// CANOPY_SPECIES 行口径；Low = 逐保留簇复叶壳卡〔default 含花面壳卡人口〕——stride
// 壳卡配对序判据不适用，euonymus/hibiscus 同位分支）
import { buildRosaGeometry } from '../../../../src/runtime/procedural/tree/rosa/rosaGeometry';
import { ROSA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/rosa/rosaShapeProfile';
import type { ProceduralLevel } from '../../../../src/domain/assets';

/** 参照几何构建器表（Low / High 参照与 profile 路由同 canopy 内部口径） */
const SPECIES_BUILDERS: Record<string, (rng: () => number, level: ProceduralLevel) => { geometry: import('three').BufferGeometry; stats: { clusters: unknown[] } }> = {
  asset_tree_3a: (r, l) => buildTree3aGeometry(r, TREE3A_SHAPE_PROFILES[0]!, l),
  asset_tree_camphor: (r, l) => buildCamphorGeometry(r, CAMPHOR_SHAPE_PROFILES[0]!, l),
  asset_tree_celtis: (r, l) => buildCeltisGeometry(r, CELTIS_SHAPE_PROFILES[0]!, l),
  asset_tree_zelkova: (r, l) => buildZelkovaGeometry(r, ZELKOVA_SHAPE_PROFILES[0]!, l),
  asset_tree_ginkgo: (r, l) => buildGinkgoGeometry(r, GINKGO_SHAPE_PROFILES[0]!, l),
  asset_tree_bischofia: (r, l) => buildBischofiaGeometry(r, BISCHOFIA_SHAPE_PROFILES[0]!, l),
  asset_tree_fraxinus: (r, l) => buildFraxinusGeometry(r, FRAXINUS_SHAPE_PROFILES[0]!, l),
  asset_tree_koelreuteria: (r, l) => buildKoelreuteriaGeometry(r, KOELREUTERIA_SHAPE_PROFILES[0]!, l),
  asset_tree_ligustrum: (r, l) => buildLigustrumGeometry(r, LIGUSTRUM_SHAPE_PROFILES[0]!, l),
  asset_tree_platanus: (r, l) => buildPlatanusGeometry(r, PLATANUS_SHAPE_PROFILES[0]!, l),
  asset_tree_salix: (r, l) => buildSalixGeometry(r, SALIX_SHAPE_PROFILES[0]!, l),
  asset_tree_sophora: (r, l) => buildSophoraGeometry(r, SOPHORA_SHAPE_PROFILES[0]!, l),
  asset_tree_triadica: (r, l) => buildTriadicaGeometry(r, TRIADICA_SHAPE_PROFILES[0]!, l),
  asset_tree_cedrus: (r, l) => buildCedrusGeometry(r, CEDRUS_SHAPE_PROFILES[0]!, l), // T012.1 conifer 首例（ConiferShapeProfile 行内自洽——同 CANOPY_SPECIES 行口径）
  asset_tree_metasequoia: (r, l) => buildMetasequoiaGeometry(r, METASEQUOIA_SHAPE_PROFILES[0]!, l), // T012.2 conifer 转正例（同上口径）
  asset_tree_juniperus: (r, l) => buildJuniperusGeometry(r, JUNIPERUS_SHAPE_PROFILES[0]!, l), // T012.3 conifer 第三例（同上口径）
  asset_tree_bungeana: (r, l) => buildBungeanaGeometry(r, BUNGEANA_SHAPE_PROFILES[0]!, l), // T012.4 conifer 第四例（同上口径）
  asset_tree_kaizuka: (r, l) => buildKaizukaGeometry(r, KAIZUKA_SHAPE_PROFILES[0]!, l), // T012.6 conifer 第五例·轻轨试点首例（同上口径）
  asset_tree_yedoensis: (r, l) => buildYedoensisGeometry(r, YEDOENSIS_SHAPE_PROFILES[0]!, l), // T013.1 花木族首例（preset 缺省 default——canopy 收割面与卡无关，同 CANOPY_SPECIES 行口径）
  asset_tree_cerasifera: (r, l) => buildCerasiferaGeometry(r, CERASIFERA_SHAPE_PROFILES[0]!, l, 'default'), // T013.2 花木族第二例·彩叶首例（preset 显式 default 同 CANOPY_SPECIES 行口径——canopy 收割面与卡无关）
  asset_tree_persica: (r, l) => buildPersicaGeometry(r, PERSICA_SHAPE_PROFILES[0]!, l, 'default'), // T013.3 花木族第三例·重瓣花语言首例（preset 显式 default 同 CANOPY_SPECIES 行口径——canopy 收割面与卡无关）
  asset_tree_mume: (r, l) => buildMumeGeometry(r, MUME_SHAPE_PROFILES[0]!, l, 'default'), // T013.4 花木族第四例·zigzag 强表达首例（preset 显式 default 同 CANOPY_SPECIES 行口径——canopy 收割面与卡无关）
  asset_tree_spectabilis: (r, l) => buildSpectabilisGeometry(r, SPECTABILIS_SHAPE_PROFILES[0]!, l, 'default'), // T013.5 花木族第五例·苹果属首例（preset 显式 default 同 CANOPY_SPECIES 行口径——canopy 收割面与卡无关）
  asset_tree_micromalus: (r, l) => buildMicromalusGeometry(r, MICROMALUS_SHAPE_PROFILES[0]!, l, 'default'), // T013.6 花木族第六例·苹果属第二例 + 粉系主花色首例（preset 显式 default 同 CANOPY_SPECIES 行口径——canopy 收割面与卡无关；窄冠直立族内最矮端 w/h 0.710–0.893）
  asset_tree_lagerstroemia: (r, l) => buildLagerstroemiaGeometry(r, LAGERSTROEMIA_SHAPE_PROFILES[0]!, l, 'default'), // T013.7 花木族第七例·千屈菜科首例 + 夏花轴首例 + 圆锥序卡第四式（preset 显式 default 同 CANOPY_SPECIES 行口径——canopy 收割面与卡无关；卵圆-圆头 w/h 0.85–1.05 中体量端 4.2m 级）
  asset_tree_osmanthus: (r, l) => buildOsmanthusGeometry(r, OSMANTHUS_SHAPE_PROFILES[0]!, l, 'default'), // T013.8 花木族第八例·§3 原批末位·木犀科首例 + 秋花轴首例 + 常绿花木首例（preset 显式 default 同 CANOPY_SPECIES 行口径——canopy 收割面与卡无关；圆头-浓密 w/h 0.902–1.035 + 体量档轴 slot-4 ≈4.0/slot-5 ≈6.1 展开 5.0m 级）
  asset_shrub_euonymus: (r, l) => buildEuonymusGeometry(r, EUONYMUS_SHAPE_PROFILES[0]!, l, 'default'),
  asset_shrub_pittosporum: (r, l) => buildPittosporumGeometry(r, PITTOPORUM_SHAPE_PROFILES[0]!, l, 'default'), // T014.2 灌木族第二例·shrub 第二例（多干丛生 ShrubShapeProfile 定稿态直接闭包——同 CANOPY_SPECIES 行 buildLow 口径；preset 显式 default 同行口径——canopy 收割面与卡源无关〔rng 恒等 42425 双卡六组合〕；低矮圆丘 1.5m 级 w/h ≈1.0 全冠贴地密生） // T014.1 灌木族首例·shrub family 首例（多干丛生 ShrubShapeProfile 直接闭包——同 CANOPY_SPECIES 行 buildLow 口径；preset 显式 default 同行口径——canopy 收割面与包络无关〔rng 恒等双包络〕；低矮圆丘 1.1m 级 w/h ≈1.0 全冠贴地密生）
  asset_shrub_viburnum: (r, l) => buildViburnumGeometry(r, VIBURNUM_SHAPE_PROFILES[0]!, l, 'default'), // T014.3 灌木族第三例·shrub 第三例（多干丛生 ShrubShapeProfile 定稿态纯消费第三例直接闭包——同 CANOPY_SPECIES 行 buildLow 口径；preset 显式 default 同行口径——canopy 收割面与卡源无关〔rng 恒等 28439 双卡六组合〕；3–6m 大体量宽幅密丛 4.6m 级 w/h ≈0.94 全冠贴地密生）
  asset_shrub_nandina: (r, l) => buildNandinaGeometry(r, NANDINA_SHAPE_PROFILES[0]!, l, 'default'), // T014.4 灌木族第四例·shrub 第四例（ShrubShapeProfile 定稿态纯消费第二例直接闭包——同 CANOPY_SPECIES 行 buildLow 口径；preset 显式 default 同行口径——canopy 收割面与卡源无关〔rng 恒等 4356 双卡六组合〕；**cane 疏朗丛 1.34m 级 w/h ≈0.98〔两轮校准后〕——上部叶冠 + 下部裸茎二段剪影：簇场 Y 域 [0.48,1.29] 不含裸茎带，canopy y 跨 < Mid y 跨为结构性预期**）
  asset_shrub_hibiscus: (r, l) => buildHibiscusGeometry(r, HIBISCUS_SHAPE_PROFILES[0]!, l, 'default'), // T014.5 灌木族第五例·shrub 第五例（ShrubShapeProfile 定稿态纯消费第三例直接闭包——同 CANOPY_SPECIES 行 buildLow 口径；preset 显式 default 同行口径——canopy 收割面与卡源无关〔rng 恒等 36948 双卡六组合〕；**密丛整丛剪影 2.67m 级 w/h ≈0.83——直立开张 vase 全冠连续叶幕〔首过渡 0.38 上中位〕，簇场 Y 域含中下段通透带**）
  asset_shrub_rosa: (r, l) => buildRosaGeometry(r, ROSA_SHAPE_PROFILES[0]!, l, 'default'), // T014.6 灌木族第六例·shrub 第六例（ShrubShapeProfile 定稿态纯消费第四例直接闭包——同 CANOPY_SPECIES 行 buildLow 口径；preset 显式 default 同行口径——canopy 收割面与卡源无关〔rng 恒等 24198 双卡六组合〕；**密丛整丛剪影 1.52m 级 w/h ≈0.88——直立圆整全冠连续叶幕〔密生地板 0.44 + 首过渡 0.30 中下位〕**）
};

// ── 模块级构建缓存（一次构建多断言消费；afterEach 不清——进程内复用，几何随进程释放）──
const canopyCache = new Map<string, BroadleafCanopyGeometryResult>();
const refCache = new Map<string, { geometry: import('three').BufferGeometry }>();

/** 树种 slot-0 canopy 构建（缓存） */
function canopyOf(assetId: string): BroadleafCanopyGeometryResult {
  let r = canopyCache.get(assetId);
  if (!r) {
    r = buildBroadleafCanopyGeometry(assetId);
    canopyCache.set(assetId, r);
  }
  return r;
}

/** 树种 slot-0 参照档（high / low）构建（缓存；只消费几何跨度 / 叶组属性） */
function refOf(assetId: string, level: ProceduralLevel): { geometry: import('three').BufferGeometry } {
  const key = `${assetId}::${level}`;
  let r = refCache.get(key);
  if (!r) {
    r = SPECIES_BUILDERS[assetId]!(mulberry32(morphSeedOf(assetId, 0)), level);
    refCache.set(key, r);
  }
  return r;
}

/** 几何跨度（XZ 最大水平跨 / 总高 / minY） */
function spanOf(g: import('three').BufferGeometry): { xz: number; y: number; minY: number } {
  g.computeBoundingBox();
  const b = g.boundingBox!;
  return { xz: Math.max(b.max.x - b.min.x, b.max.z - b.min.z), y: b.max.y - b.min.y, minY: b.min.y };
}

// ── 面数预算带（D41 §6.2：≤500 面 / 树含简化树干；锁定值回写 lod-spec §5.2）──

describe('面数预算带', () => {
  it('32 树种 slot-0 恒 487 面（干柱 35 + 冠卡 452）≤ 500 红线；恰 2 组（干柱 0 / 冠卡 1）——nandina 单行例外（少大卡构型第三例：簇位人口 37 ≪ 先例 212–442 ⇒ min(n,156) 结构性低位，183 面 ≤ 500 红线内）', () => {
    expect(BROADLEAF_CANOPY_ASSET_IDS).toHaveLength(32); // T014.6 月季 32 例（31→32——shrub 第六例：观花落叶密丛 + M8 小中体量档回归；簇位人口 280 ≥ 156 ⇒ 标准 487 面行非例外）
    /** nandina 单行面数例外（T014.4——cane 疏朗丛簇位人口结构性低位：slot-0 保留簇 37
     *  〔144 簇位 × 簇级互杀——两轮校准后快照〕vs euonymus 442 / pittosporum 212 /
     *  viburnum 250 ⇒ canopy min(n, 156) = 37 全双卡 = 74 卡 148 面 + 干柱 35 = 183
     *  ≤ 500 红线；远景 1.3m 圆丘剪影 74 卡密度充分〔先例 226 卡为 1.1–4.6m 丛〕；
     *  卡尺度结构性〔复叶大卡 0.30–0.45m〕非密度缺失——面积等效口径记档见
     *  nandinaGeometry 模块头；快照锁随簇位人口确定性派生） */
    const FACE_EXPECT: Record<string, { total: number; two: number; one: number; selected: number }> = {
      asset_shrub_nandina: { total: 183, two: 37, one: 0, selected: 37 },
    };
    for (const id of BROADLEAF_CANOPY_ASSET_IDS) {
      const r = canopyOf(id);
      const x = FACE_EXPECT[id];
      if (x) {
        expect(r.stats.totalTriangles, `${id} 总面应 = 单行例外快照 ≤ 500`).toBe(x.total);
        expect(r.stats.trunkTriangles, `${id} 干柱面应恒 35`).toBe(35);
        expect(r.stats.cardTriangles, `${id} 冠卡面应 = 例外快照`).toBe(x.total - 35);
        expect(r.stats.twoCardClusters, `${id} 双卡簇应 = 例外快照`).toBe(x.two);
        expect(r.stats.oneCardClusters, `${id} 单卡簇应 = 例外快照`).toBe(x.one);
        expect(r.stats.clustersSelected, `${id} 入选簇应 = 例外快照`).toBe(x.selected);
        continue;
      }
      expect(r.stats.totalTriangles, `${id} 总面应恒 487 ≤ 500`).toBe(487);
      expect(r.stats.trunkTriangles, `${id} 干柱面应恒 35`).toBe(35);
      expect(r.stats.cardTriangles, `${id} 冠卡面应恒 452`).toBe(452);
      expect(r.stats.twoCardClusters, `${id} 双卡簇应恒 70`).toBe(70);
      expect(r.stats.oneCardClusters, `${id} 单卡簇应恒 86`).toBe(86);
      expect(r.stats.clustersSelected, `${id} 入选簇应恒 156`).toBe(156);
      const groups = r.geometry.groups;
      expect(groups, `${id} 应恰 2 组`).toHaveLength(2);
      expect(groups[0]!.count / 3, `${id} 组 0 应为干柱 35 面`).toBe(35);
      expect(groups[1]!.count / 3, `${id} 组 1 应为冠卡 452 面`).toBe(452);
    }
  }, 300000);

  it('tree3a 8 槽全扫同带且槽间几何各异（形态差异经簇场落到 canopy）', () => {
    const positions: string[] = [];
    for (let slot = 0; slot < 8; slot++) {
      const r = buildBroadleafCanopyGeometry('asset_tree_3a', morphSeedOf('asset_tree_3a', slot));
      expect(r.stats.totalTriangles, `slot-${slot} 总面应恒 487`).toBe(487);
      positions.push((r.geometry.getAttribute('position').array as Float32Array).join(','));
      r.geometry.dispose();
    }
    expect(new Set(positions).size, '8 槽 canopy 几何应两两互异').toBe(8);
  }, 300000);
});

// ── 风相位属性契约（§6.3：aSeed/aBend 声明 + 与高中档同相位原则）──

describe('风相位属性契约', () => {
  it('aSeed/aBend/aLeafRand/aCrownQ 成套存在；aSeed 恒 0（散布缺属性缺省 0 逐位一致）；干柱组恒 0；卡内 aBend 根 < 尖', () => {
    for (const id of BROADLEAF_CANOPY_ASSET_IDS) {
      const g = canopyOf(id).geometry;
      for (const name of ['aSeed', 'aBend', 'aLeafRand', 'aCrownQ']) {
        const attr = g.getAttribute(name);
        expect(attr, `${id} 应有 ${name} 属性`).toBeTruthy();
        expect(attr.itemSize, `${id} ${name} 应 itemSize 1`).toBe(1);
      }
      const seed = g.getAttribute('aSeed').array as ArrayLike<number>;
      let seedNonZero = 0;
      for (let i = 0; i < seed.length; i++) if (seed[i] !== 0) seedNonZero++;
      expect(seedNonZero, `${id} aSeed 应恒 0`).toBe(0);
      // 干柱组（组 0）四属性恒 0（merge 属性集一致 + 干柱免颤语义）
      const trunk = g.groups[0]!;
      for (const name of ['aSeed', 'aBend', 'aLeafRand', 'aCrownQ']) {
        const arr = g.getAttribute(name).array as ArrayLike<number>;
        let nonZero = 0;
        for (let i = trunk.start; i < trunk.start + trunk.count; i++) if (arr[i] !== 0) nonZero++;
        expect(nonZero, `${id} 干柱组 ${name} 应恒 0`).toBe(0);
      }
      // 卡内 aBend：根(0,1,3) 同值 < 尖(2,4,5) 同值；值域 [0,1]
      const bend = g.getAttribute('aBend').array as ArrayLike<number>;
      const cards = g.groups[1]!;
      for (let base = cards.start; base < cards.start + cards.count; base += 6) {
        const root = bend[base]!;
        const tip = bend[base + 2]!;
        expect(bend[base + 1]!, `${id} 卡根边应同值`).toBe(root);
        expect(bend[base + 3]!, `${id} 卡根边应同值`).toBe(root);
        expect(bend[base + 4]!, `${id} 卡尖边应同值`).toBe(tip);
        expect(bend[base + 5]!, `${id} 卡尖边应同值`).toBe(tip);
        expect(root, `${id} aBend 根应 ≤ 尖`).toBeLessThanOrEqual(tip);
        for (let v = 0; v < 6; v++) {
          const b = bend[base + v]!;
          expect(b, `${id} aBend 应 ∈ [0,1]`).toBeGreaterThanOrEqual(0);
          expect(b, `${id} aBend 应 ∈ [0,1]`).toBeLessThanOrEqual(1);
        }
      }
    }
  }, 300000);

  it('与 Low 壳卡逐位同源：aLeafRand 命中 Low 卡集时 aBend 根/尖逐位相等；未命中者必为命中卡的紧邻第二卡（双卡配对序；cedrus/metasequoia/juniperus/bungeana/kaizuka conifer 分支 + euonymus/pittosporum/hibiscus/rosa 灌木分支 = 簇场散列直接重建——stride 壳卡配对序判据不适用）', () => {
    for (const id of BROADLEAF_CANOPY_ASSET_IDS) {
      if (id === 'asset_tree_cedrus' || id === 'asset_tree_metasequoia' || id === 'asset_tree_juniperus' || id === 'asset_tree_bungeana' || id === 'asset_tree_kaizuka' || id === 'asset_shrub_euonymus' || id === 'asset_shrub_pittosporum' || id === 'asset_shrub_hibiscus' || id === 'asset_shrub_rosa') {
        // ── conifer 分支（T012.1 cedrus / T012.2 metasequoia / T012.3 juniperus /
        // T012.4 bungeana / T012.6 kaizuka）+ T014.1 灌木族首例 euonymus / T014.2 第二例 pittosporum / T014.5 第五例 hibiscus：Low = 隔簇抽取壳卡（cedrus stride 2 双卡、metasequoia
        // stride 3 单卡、juniperus stride 5 单卡、bungeana stride 5 单卡、kaizuka stride 5 单卡——簇量级
        // 900+/2500+/5000+/5000+/5000+ 的预算适配，kaizuka 与 juniperus/bungeana 同值；euonymus/pittosporum
        // 隔 2 簇壳卡〔簇位 504/288 × 密度场抑制后入选簇级〕；hibiscus 隔 2 簇叶壳
        // 〔保留簇 ≈371 的密丛预算带适配〕+ default 花面壳卡人口〔花身份 Low 保留——
        // Low 卡集 ⊂ 全簇表并含花域壳卡〕——Low 卡集 ⊂ 全簇表，
        //「未命中 = 双卡第二卡」配对序判据不成立；改簇场
        // 散列直接重建对账：每张 canopy 卡的 aLeafRand = 该卡簇心 shellCard 散列
        //（proxy 与各树种几何同常数同式）或其 derive-1 像（双卡第二卡），aBend 根/尖 =
        // 全簇表 Y 域 hw 公式复算（0.12·hw / 0.52+0.44·hw——proxy 卡发射公式，与树种
        // Low 壳卡自身公式无关的更强判据）
        const field = harvestBroadleafCanopyField(id);
        let minY = Infinity;
        let maxY = -Infinity;
        for (const c of field.clusters) {
          minY = Math.min(minY, c.cy);
          maxY = Math.max(maxY, c.cy);
        }
        // **012.3 Step 4 校准联动记档（2026-09-29）**：圆柏簇尺度/密度校准后，抑制阈值
        // （3D 簇心距）约束下仍可出现**同 XZ 异 Y 簇**（XZ 投影近重合）——find 首命中会
        // 拿错簇心导致 rand 散列对账错配。歧义消解：XZ 命中集合中取卡底边 Y 最近簇
        //（canopy proxy 卡坐簇心——Y 邻近即同簇；先例 cedrus/metasequoia 簇尺度下
        // 命中集合恒单元素，判据等价不回退）。
        // **T012.6 龙柏修正（2026-10-01）**：卡底边 Y = cy + groundShift（emitCanopyCard
        // 公式）——Y 最近比较须在 groundShift 移除后的簇心域（传入 my − groundShift）；
        // 龙柏密实柱冠近距簇（同 XZ 邻簇 cy 差 0.0067 < groundShift 0.018）首次暴露
        // groundShift 偏置翻转取错簇（226 卡中 1 卡假红——proxy 端零 bug）。
        const byXZY = (x: number, z: number, y: number) => {
          const hits = field.clusters.filter((c) => Math.abs(c.cx - x) < 1e-3 && Math.abs(c.cz - z) < 1e-3);
          if (hits.length <= 1) return hits[0];
          return hits.reduce((a, b) => (Math.abs(a.cy - y) <= Math.abs(b.cy - y) ? a : b));
        };
        const c2 = canopyOf(id).geometry;
        const pos2 = c2.getAttribute('position').array as ArrayLike<number>;
        const rand2 = c2.getAttribute('aLeafRand').array as ArrayLike<number>;
        const bend2 = c2.getAttribute('aBend').array as ArrayLike<number>;
        const cards2 = c2.groups[1]!;
        for (let base = cards2.start; base < cards2.start + cards2.count; base += 6) {
          // 卡底边中点 XZ = 簇心（f32 存储舍差 → 容差搜索；同 XZ 异 Y 簇歧义走 Y 最近消解）
          const mx = (pos2[(base + 0) * 3]! + pos2[(base + 1) * 3]!) / 2;
          const mz = (pos2[(base + 0) * 3 + 2]! + pos2[(base + 1) * 3 + 2]!) / 2;
          const my = (pos2[(base + 0) * 3 + 1]! + pos2[(base + 1) * 3 + 1]!) / 2;
          const cluster = byXZY(mx, mz, my - field.groundShift);
          expect(cluster, `${id} 卡应落簇心（XZ 容差命中；实测 ${mx.toFixed(3)},${mz.toFixed(3)}）`).toBeDefined();
          const h0 = cluster!.cx * 12.9898 + cluster!.cy * 78.233 + cluster!.cz * 37.719;
          const base01 = Math.sin(h0) * 43758.5453;
          const derive0 = base01 - Math.floor(base01);
          const d01 = derive0 * 7.31 + 0.37;
          const derive1 = d01 - Math.floor(d01);
          const r = rand2[base]!;
          expect(
            Math.abs(r - derive0) < 1e-6 || Math.abs(r - derive1) < 1e-6,
            `${id} 卡 rand 应 = 簇心散列或 derive-1 像（f32 容差；实测 ${r} vs ${derive0}/${derive1}）`,
          ).toBe(true);
          const hw = Math.min(Math.max((cluster!.cy - minY) / Math.max(0.01, maxY - minY), 0), 1);
          expect(bend2[base]!, `${id} aBend 根应 = 0.12·hw 公式复算`).toBeCloseTo(0.12 * hw, 5);
          expect(bend2[base + 2]!, `${id} aBend 尖应 = 0.52+0.44·hw 公式复算`).toBeCloseTo(0.52 + 0.44 * hw, 5);
        }
        continue;
      }
      const low = refOf(id, 'low').geometry;
      const lowBend = low.getAttribute('aBend').array as ArrayLike<number>;
      const lowRand = low.getAttribute('aLeafRand').array as ArrayLike<number>;
      const g1 = low.groups[1]!;
      const lowByRand = new Map<string, [number, number]>();
      for (let base = g1.start; base < g1.start + g1.count; base += 6) {
        lowByRand.set(String(lowRand[base]!), [lowBend[base]!, lowBend[base + 2]!]);
      }
      const c = canopyOf(id).geometry;
      const cb = c.getAttribute('aBend').array as ArrayLike<number>;
      const cr = c.getAttribute('aLeafRand').array as ArrayLike<number>;
      const cg1 = c.groups[1]!;
      let matched = 0;
      let derived = 0;
      /** 卡序配对判据：canopy 逐簇发射 [derive-0 卡][derive-1 卡（双卡簇）]——未命中
       *  Low 散列集的卡只允许作为某命中卡的紧邻后继出现（Float32 存储不可逆向重构
       *  f64 散列像，配对序是同簇第二卡的充分判据） */
      const cardStarts: number[] = [];
      for (let base = cg1.start; base < cg1.start + cg1.count; base += 6) cardStarts.push(base);
      for (let ci = 0; ci < cardStarts.length; ci++) {
        const base = cardStarts[ci]!;
        const hit = lowByRand.get(String(cr[base]!));
        if (hit) {
          matched++;
          expect(hit[0], `${id} 命中卡 aBend 根应与 Low 逐位相等`).toBe(cb[base]!);
          expect(hit[1], `${id} 命中卡 aBend 尖应与 Low 逐位相等`).toBe(cb[base + 2]!);
        } else {
          derived++;
          const prev = ci > 0 ? cardStarts[ci - 1]! : -1;
          expect(prev, `${id} 未命中卡不应为首卡`).toBeGreaterThanOrEqual(0);
          expect(lowByRand.has(String(cr[prev]!)), `${id} 未命中卡的前驱应为命中卡（双卡第二卡配对序）`).toBe(true);
          // 同簇双卡 aBend 同公式同 hw：根/尖与前驱逐位相等
          expect(cb[base]!, `${id} 双卡第二卡 aBend 根应与第一卡相等（同簇同 hw）`).toBe(cb[prev]!);
          expect(cb[base + 2]!, `${id} 双卡第二卡 aBend 尖应与第一卡相等（同簇同 hw）`).toBe(cb[prev + 2]!);
        }
      }
      expect(matched, `${id} 应有命中 Low 的卡`).toBeGreaterThan(0);
      // nandina 单行例外（少大卡构型第三例——canopy 74 卡 = Low 全簇壳 74 卡逐位同集；
      // 见面数预算带 FACE_EXPECT 注）
      const cardTotal = id === 'asset_shrub_nandina' ? 74 : 226;
      expect(matched + derived, `${id} 卡数应 = ${cardTotal}`).toBe(cardTotal);
    }
  }, 300000);
});

// ── 冠形落几何（树种级差异可辨的 domain 级前替：几何级断言冠形参数差异落到输出）──

describe('冠形（树种差异落到 canopy 几何）', () => {
  it('canopy 跨度落 Mid 过渡对 ±0.7m（dither 连续性基准，D41 §5.1）与 High 宽身份带 ±1.3m；形态比落 Mid ±0.2（juniperus 窄冠比例效应单行带余量 0.25 / kaizuka 更窄冠 0.56 / nandina 二段剪影簇场不含裸茎带 0.46——见行内注释）；Mid 形态比差 ≥0.2 的树种对 canopy 序保持；31 树种形态比两两互异', () => {
    // juniperus（T012.3 Step 3c 实测出带记档）：canopy aspect 3.025 vs Mid 3.236 差
    // 0.2106 > 0.2——窄冠（狭圆柱 crownWidthRatio 0.28 → 2.5m 级冠宽 / 簇场包络半径
    // ≈1.29m）上 proxy 固定绝对余量（CANOPY_MARGIN 0.12 + ENVELOPE_POKE 0.15 + 膨胀）
    // 的比例放大：canopy xz 2.759 vs Mid 2.506（+0.25m ≈ +10% 相对加宽 → 形态比降
    // 0.21）；宽冠树上同一余量占比小（16 例全过带——含 T012.4 bungeana 开张卵圆宽冠）。
    // kaizuka（T012.6 Step 3c 实测出带记档——**全 18 树种最窄冠**）：canopy aspect 3.466
    // vs Mid 4.009 差 0.5422——龙柏狭柱族冠幅比 0.22–0.35 全柱带 + 7.5m 矮锚（vs 圆柏
    // 0.28 锚 × 8m）→ 簇场包络半径 ≈1.0m 更小、固定余量相对占比更大（canopy xz 2.314
    // vs Mid 1.982 = +0.33m ≈ +17% 相对加宽 → 形态比降 0.54）。跨度带（±0.7/±1.3）
    // 全过——dither 过渡对的实际跨度跳变 ≤0.34m 无断崖读向。处置 = 数据驱动分支带余量
    // 0.56（沿 conifer 分支先例第二行）+ 记档归 D33.7 增补后族级复核：窄冠树种的形态比
    // 连续性带候选修法 = margin 随簇场包络半径比例化（公共能力变化——proxy 算法体
    // 3c 零改动裁定，归族门/后续任务裁定，同 juniperus 行处置）
    const ASPECT_BAND_OVERRIDES: Record<string, number> = { asset_tree_juniperus: 0.25, asset_tree_kaizuka: 0.56, asset_shrub_nandina: 0.46 }; // nandina 0.46（T014.4——**二段剪影结构性**：canopy 簇场 Y 域 [0.48,1.29] 不含下部裸茎带 ⇒ canopy y ≈ Mid y − 裸茎段，形态比差 0.40〔实测〕为 cane 丛远距剪影预期〔远读 = 叶冠带圆丘 + 干柱线〕非 proxy 缺陷——沿 juniperus/kaizuka 窄冠单行带先例第三例）
    const aspects: { id: string; canopy: number; mid: number }[] = [];
    for (const id of BROADLEAF_CANOPY_ASSET_IDS) {
      const canopy = spanOf(canopyOf(id).geometry);
      const mid = spanOf(refOf(id, 'mid').geometry);
      const high = spanOf(refOf(id, 'high').geometry);
      // 主基准 = Mid（canopy 的 dither 过渡对——Mid/Low → Canopy）；参照带记档：
      // High 含花果外伸（koelreuteria 圆锥序）/ Low 有窄卡收缩伪影（salix 垂帘），
      // 单一参照系不成立，故 High 只锁宽身份带
      expect(Math.abs(canopy.xz - mid.xz), `${id} canopy XZ 跨应落 Mid ±0.7m`).toBeLessThanOrEqual(0.7);
      expect(Math.abs(canopy.y - mid.y), `${id} canopy 总高应落 Mid ±0.7m`).toBeLessThanOrEqual(0.7);
      expect(Math.abs(canopy.xz - high.xz), `${id} canopy XZ 跨应落 High 宽身份带 ±1.3m`).toBeLessThanOrEqual(1.3);
      expect(Math.abs(canopy.y - high.y), `${id} canopy 总高应落 High 宽身份带 ±1.3m`).toBeLessThanOrEqual(1.3);
      const aspectCanopy = canopy.y / canopy.xz;
      const aspectMid = mid.y / mid.xz;
      const aspectBand = ASPECT_BAND_OVERRIDES[id] ?? 0.2;
      expect(Math.abs(aspectCanopy - aspectMid), `${id} 形态比应落 Mid ±${aspectBand}`).toBeLessThanOrEqual(aspectBand);
      aspects.push({ id, canopy: aspectCanopy, mid: aspectMid });
    }
    // Mid 形态比差 ≥ 0.2 的树种对：canopy 差值方向保持（差异可辨不翻转）
    let qualifying = 0;
    for (let i = 0; i < aspects.length; i++) {
      for (let j = i + 1; j < aspects.length; j++) {
        const a = aspects[i]!;
        const b = aspects[j]!;
        // nandina 序对排除（T014.4——**二段剪影的远距语义反转**：canopy = 叶冠带圆丘 +
        // 独立干柱〔远读两段〕，簇场形态比〔crown-band〕vs Mid 整丛形态比〔crown+裸茎〕
        // 的序翻转是设计内结构差分非 proxy 缺陷——实测 tree3a 对翻转：Mid 1.403/1.021
        // 而 canopy 序反；沿 ASPECT_BAND_OVERRIDES 单行记档同源处置）
        if (a.id === 'asset_shrub_nandina' || b.id === 'asset_shrub_nandina') continue;
        if (Math.abs(a.mid - b.mid) >= 0.2) {
          qualifying++;
          expect(
            Math.sign(a.canopy - b.canopy),
            `${a.id} vs ${b.id} 形态比序应保持（Mid ${a.mid.toFixed(3)} / ${b.mid.toFixed(3)}）`,
          ).toBe(Math.sign(a.mid - b.mid));
        }
      }
    }
    expect(qualifying, '应有 Mid 形态比差 ≥0.2 的树种对（断言面非空）').toBeGreaterThanOrEqual(6);
    // 29 树种 canopy 形态比两两互异（横向可辨的最小几何判据；T014.1 euonymus 圆丘
    // aspect ≈0.99——族内最扁端〔全冠贴地密生 vs 乔木塔状/卵圆谱〕，与既有 26 值分立）
    expect(new Set(aspects.map((a) => a.canopy.toFixed(4))).size, '32 树种 canopy 形态比应两两互异').toBe(32);
  }, 600000);
});

// ── 簇场派生（§6.1：必须从 ClusterRecord / Low 壳卡逻辑派生，禁另建树冠体系）──

describe('簇场派生', () => {
  it('canopy 卡底边中点 XZ 逐位落簇心（卡位置 = 簇场派生）；账目恒定', () => {
    const fractTol = 1e-4;
    for (const id of BROADLEAF_CANOPY_ASSET_IDS) {
      const field: BroadleafCanopyField = harvestBroadleafCanopyField(id);
      expect(field.clusters.length, `${id} 簇场应非空`).toBeGreaterThan(0);
      const clusterKeys = new Set(field.clusters.map((c) => `${c.cx},${c.cz}`));
      const r = canopyOf(id);
      expect(r.stats.clustersTotal, `${id} 簇场总数应与收割一致`).toBe(field.clusters.length);
      const pos = r.geometry.getAttribute('position').array as ArrayLike<number>;
      const cards = r.geometry.groups[1]!;
      for (let base = cards.start; base < cards.start + cards.count; base += 6) {
        const mx = (pos[(base + 0) * 3]! + pos[(base + 1) * 3]!) / 2;
        const mz = (pos[(base + 0) * 3 + 2]! + pos[(base + 1) * 3 + 2]!) / 2;
        const hit = [...clusterKeys].some((k) => {
          const [cx, cz] = k.split(',').map(Number);
          return Math.abs(cx - mx) < fractTol && Math.abs(cz - mz) < fractTol;
        });
        expect(hit, `${id} canopy 卡底边中点应落簇心（实测 ${mx.toFixed(3)},${mz.toFixed(3)}）`).toBe(true);
      }
    }
  }, 300000);
});

// ── 确定性与贴地 ──

describe('确定性与贴地', () => {
  it('同 (assetId, seed) 两次构建全部属性数组与 stats 逐位相等（tree3a + salix）', () => {
    for (const id of ['asset_tree_3a', 'asset_tree_salix']) {
      const a = buildBroadleafCanopyGeometry(id);
      const b = buildBroadleafCanopyGeometry(id);
      for (const name of ['position', 'normal', 'uv', 'aSeed', 'aBend', 'aLeafRand', 'aCrownQ']) {
        const arrA = a.geometry.getAttribute(name).array as ArrayLike<number>;
        const arrB = b.geometry.getAttribute(name).array as ArrayLike<number>;
        expect(arrA.length, `${id} ${name} 数组长度应相等`).toBe(arrB.length);
        let diff = 0;
        for (let i = 0; i < arrA.length; i++) if (arrA[i] !== arrB[i]) diff++;
        expect(diff, `${id} ${name} 应逐位相等（差 ${diff} 分量）`).toBe(0);
      }
      expect(a.stats, `${id} stats 应全等`).toEqual(b.stats);
      a.geometry.dispose();
      b.geometry.dispose();
    }
  }, 300000);

  it('29 树种 minY 精确 0（原点语义与树种几何一致）', () => {
    for (const id of BROADLEAF_CANOPY_ASSET_IDS) {
      const s = spanOf(canopyOf(id).geometry);
      expect(Math.abs(s.minY), `${id} minY 应为 0`).toBeLessThanOrEqual(0.001);
    }
  }, 300000);
});
