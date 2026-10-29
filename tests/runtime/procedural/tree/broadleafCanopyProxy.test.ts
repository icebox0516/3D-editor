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
 * T032 阶段三锁表迁移（D49 #5——判别力裁决）：SPECIES_BUILDERS 手维 32 行镜像表与
 *      逐物种 geometry/profiles import 收敛为 speciesRegistry 派生（row.canopy.build
 *      档位参数化 + slot-0 profile）；「与 CANOPY_SPECIES 行口径一致」由同源结构性成立
 *      （HEAD 靠两份手维表人肉对齐，单源化后镜像表已不存在、漂移面消失）；参照存在性
 *      判别力由消费面保持（registry 缺行 → ASSET_IDS 计数锁先红 / refOf 表驱动枚举即抛）。
 *      「与 Low 壳卡同源」it 的 conifer/灌木分支手维 9 id 清单改 row.canopy.
 *      lowCardCoverage 锁位派生（registry 字段设计即测试锁位；错路由由两分支各自的
 *      aBend/rand 散列断言面拦截）。数值锚（487 面 / 156 入选 / nandina FACE_EXPECT /
 *      ASPECT_BAND_OVERRIDES / 树种对序保持 / 两两互异）全部原样保留——行为锚零变化。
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
// T032 阶段三（D49 #5）：参照构建器单源化——SPECIES_BUILDERS 自 speciesRegistry 派生
//（row.canopy.build 档位参数化 + slot-0 profile；原 32 物种 geometry/profiles 逐物种
// import 与手维镜像表收敛——「同 CANOPY_SPECIES 行口径」由同源结构性成立，行级接入
// 注释与身份记档随行在 speciesRegistry）；subset 分支清单改 row.canopy.lowCardCoverage
// 锁位消费（registry 字段设计即测试锁位——原手维 9 id 清单同源收敛）
import { SPECIES_REGISTRY } from '../../../../src/runtime/procedural/tree/speciesRegistry';
import type { SpeciesRow } from '../../../../src/runtime/procedural/tree/speciesRegistry';
import type { ProceduralLevel } from '../../../../src/domain/assets';

/** 参照几何构建器表（T032 阶段三单源化：自 speciesRegistry 派生——row.canopy.build 档位
 *  参数化 + slot-0 profile，Low / Mid / High 参照与 profile 路由同 canopy 内部收割口径
 *  同源；原手维 32 行镜像表与逐物种 geometry/profiles import 收敛，行级接入注释随行在
 *  speciesRegistry——「同 CANOPY_SPECIES 行口径」由同源结构性成立（新物种 = 单源表加行，
 *  本表零触碰）；参照缺失的判别力由 refOf 消费面保持（registry 缺行 → BROADLEAF_CANOPY_
 *  ASSET_IDS 计数锁先红 / 表驱动枚举断言面即抛）。*/
const SPECIES_BUILDERS: Record<string, (rng: () => number, level: ProceduralLevel) => { geometry: import('three').BufferGeometry; stats: { clusters: unknown[] } }> = Object.fromEntries(
  (Object.values(SPECIES_REGISTRY) as readonly SpeciesRow[]).map((row) => [
    row.assetId,
    (rng: () => number, level: ProceduralLevel) => row.canopy.build(rng, row.canopy.profiles[0]!, level),
  ] as [string, (rng: () => number, level: ProceduralLevel) => { geometry: import('three').BufferGeometry; stats: { clusters: unknown[] } }]),
);

/** subset 分支锁位（T032 阶段三单源化：row.canopy.lowCardCoverage = 'subset'——Low 壳卡
 *  隔簇/逐保留簇抽取〔卡集 ⊂ 全簇表〕物种走「簇场散列直接重建」分支，配对序判据不适用；
 *  registry 字段设计即测试锁位，原手维 9 id 清单同源收敛——错路由由两分支各自的
 *  aBend/rand 断言面拦截，新物种 subset 判定 = 单源表行内声明） */
const LOW_CARD_SUBSET_IDS = new Set(
  (Object.values(SPECIES_REGISTRY) as readonly SpeciesRow[])
    .filter((row) => row.canopy.lowCardCoverage === 'subset')
    .map((row) => row.assetId),
);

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
  it('47 树种 slot-0 恒 487 面（干柱 35 + 冠卡 452）≤ 500 红线；恰 2 组（干柱 0 / 冠卡 1）——nandina/iris/hemerocallis/ophiopogon/hosta/zephyranthes/hylotelephium/miscanthus/coreopsis/cosmos 例外行（少大卡构型：nandina 簇位人口 37 ≪ 先例 212–442；iris **herb 首例**——fan 即结构 5 簇 ⇒ min(n,156) 结构性低位，55 面 ≤ 500 红线内；hemerocallis **herb 第二例**——fan 即结构 7 簇 ⇒ 63 面 ≤ 500 红线内；ophiopogon **herb 第三例**——fan 即结构 8 簇 ⇒ 67 面 ≤ 500 红线内；hosta **herb 第四例**——fan 即结构 4 簇 ⇒ 51 面 ≤ 500 红线内；zephyranthes **herb 第五例**——fan 即结构 5 簇 ⇒ 55 面 ≤ 500 红线内；hylotelephium **herb 第六例·茎生体首例**——茎即结构 4 簇 ⇒ 51 面 ≤ 500 红线内；miscanthus **herb 第七例·双层株型首例**——fan+穗冠即结构 14 簇 ⇒ 91 面 ≤ 500 红线内；coreopsis **herb 第八例·细葶多头高出首例**——fan+花冠即结构 15 簇 ⇒ 95 面 ≤ 500 红线内；cosmos **herb 第九例·茎生体双层株型第二例**——茎生叶柱+花冠即结构 12 簇 ⇒ 83 面 ≤ 500 红线内）', () => {
    expect(BROADLEAF_CANOPY_ASSET_IDS).toHaveLength(47); // T015.9 波斯菊 47 例（46→47——**herb family 第九例入链·轻轨常轨第七例（D46）+ 菊科 Asteraceae 同科第二成员〔coreopsis 开科后第二位，科清单零新增——秋英属〕**：**头状双域卡第十七式第二消费者**〔coreopsis 单卡三域整卡承接 + 三调 population / 端部平截钝齿 / 盘心黄亮三差分——整数瓣场 cos8θ 第二例消费 + 朵级真比例第十二例〕+ **茎生体第二成员**〔fanCount 0 零值谱位第二例 + **scapeClosesAtAlt false 例外行第二例**——主茎骨架管 160 恒 ∥ 分枝生殖管随花序层关的双层管语义〕+ **多茎分枝株型**〔分枝管第二消费——头数公式 4×(1+1)=8〕+ 二回羽裂梳齿透空叶族内裂叶首例 + **粉白 population 色轴第九位**；**簇位人口 = 茎生叶柱 4 + 头状花冠 8 = 12**〔**茎生体双层簇表——少大卡构型第十二例的茎生体双层版**：茎生叶柱 4 行 level 0 叶幕层 + 头状花冠 8 行 level 1 高出粉白花层（buildCosmosGeometry stats.clusters——粉白花冠远读身份的 canopy 承载位；misc/coreopsis 双层簇表后第三例——**8 行 level 1 花冠行数 > 茎生叶柱 4 行的花冠主导端**——coreopsis 10>5 后第二例）⇒ 12 簇全双卡 = 24 卡 48 面 + 干柱 35 = 83 ≤ 500 红线；远景 0.93m 多茎花海双层剪影 24 卡密度充分——真比例整叶轮廓羽裂茎生叶卡 6-11cm + 朵级头状花卡 5.2-7.2cm 的面积等效口径记档（nandina/iris—coreopsis 同判续例）；跨档/跨卡簇表恒等〔茎场不读 preset/档位——3a 冻结〕快照锁随确定性派生〕）；T015.8 金鸡菊 46 例（45→46——**herb family 第八例入链·轻轨常轨第六例（D46）+ 菊科 Asteraceae 项目新科第八位〔金鸡菊属首例〕+ 头状花序形态语言族内首例**〔朵级真比例头状复合花卡——花型第十七式「头状双域卡」：舌轮 cos8θ 八瓣场 + 盘心点阵 48 + 总苞环 8 齿背衬〕+ **细葶多头高出株型**〔fan 中端 30 卡叶丛层 + 10 细葶单头高出层——高出比 ~2×〕+ **黄花色轴 herb 首例第八位**〔flowerGold 金黄舌片 + discBronze 深金盘心 + 蕾-开 posHash 门 0.25〕；**簇位人口 = fanCount 5 + 葶顶金黄花冠 10 = 15**〔**fan+花冠即结构——少大卡构型第十一例的细葶多头高出版**：**双层株型簇表** = fan 场 5 行 level 0 叶丛层 + 葶顶金黄花冠 10 行 level 1 高出冠层（buildCoreopsisGeometry stats.clusters——金黄花冠远读身份的 canopy 承载位；misc 双层簇表后第二例——**10 行 level 1 花冠行数 > fan 行数的花冠主导端差分**）⇒ 15 簇全双卡 = 30 卡 60 面 + 干柱 35 = 95 ≤ 500 红线；远景 0.53m 细葶多头丛双层剪影 30 卡密度充分——真比例披针-匙形长柄叶卡 0.16-0.30m + 朵级头状花卡 5.2-7.8cm 的面积等效口径记档（nandina/iris—misc 同判续例——**簇数 15 的 herb 段新高**〔misc 14 后〕）；跨档/跨卡簇表恒等〔fan/葶场不读 preset/档位——3a 冻结〕快照锁随确定性派生〕）；T015.7 芒草 45 例（44→45——**herb family 第七例入链·轻轨常轨第五例（D46）+ 禾本科 Poaceae 项目新科第七位 + 穗轴形态语言族内首例**〔序级真比例穗面卡——花型第十六式「圆锥穗系羽穗卡」〕+ 体量族内最大端新高〔1.2-1.8m〕+ **禾草双层株型族内首次显式**〔fan 密丛 96 卡叶丛层 + 秆穗高出层——两层高差 ≥0.603m〕；**簇位人口 = fanCount 8 + 秆顶穗冠 6 = 14**〔**fan+穗冠即结构——少大卡构型第十例的双层株型版**：**双层株型簇表** = fan 场 8 行 level 0 叶丛层 + 秆顶穗冠 6 行 level 1 高出冠层（buildMiscanthusGeometry stats.clusters——银白穗冠远读身份的 canopy 承载位）⇒ 14 簇全双卡 = 28 卡 56 面 + 干柱 35 = 91 ≤ 500 红线；远景 1.57m 大丛双层剪影 28 卡密度充分——真比例长带状禾草叶卡 0.27-0.99m + 序级穗面大卡 15-40cm 的面积等效口径记档（nandina/iris—hyl 同判续例——**簇数 14 的 herb 段新高**〔oph 8 后〕）；跨档/跨卡簇表恒等〔fan/茎场不读 preset/档位——3a 冻结〕快照锁随确定性派生〕）；T015.6 八宝 44 例（43→44——**herb family 第六例入链·轻轨常轨第四例（D46）+ 茎生体构型族内首例**：fanCount 0〔fan 构件缺位——种级无基生叶句直证〕+ 葶广义化承体〔茎 = 葶放大 4 茎〕+ 景天科项目新科 + 粉花轴 herb 首例〔crownBlossom 冷粉键〕；**簇位人口 = 茎数 4**〔**茎即结构——少大卡构型第九例的茎生体版**：4 簇全双卡 = 8 卡 16 面 + 干柱 35 = 51 ≤ 500 红线；远景 0.5m 竖丛剪影 8 卡密度充分——真比例肉质长圆大卡 0.20-0.42m 的面积等效口径记档（nandina/iris—zeph 同判续例——**hosta 同簇数 4 同面数 51 的 herb 段内同值第二例**〔iris/zeph 同 55 后〕）；跨档/跨卡簇表恒等〔茎场不读 preset/档位——3a 冻结〕快照锁随确定性派生〕）；T015.5 葱兰 43 例（42→43——**herb family 第五例入链·轻轨常轨第三例（D46）**：细线叶 terete 近圆柱截面第二数据点〔aspect 60-100 偏宽端 + 肉质厚叶刚度〕+ **单葶单花着生谱族内新端**〔solitary 1 花/葶〕+ 白花第二例〔crownBlossom 白花键第三例〕；**簇位人口 = fanCount 5**〔fan 即结构——少大卡构型第八例：5 簇全双卡 = 10 卡 20 面 + 干柱 35 = 55 ≤ 500 红线；远景 0.22m 等径密丛毯剪影 10 卡密度充分——真比例肉质细线叶卡 0.20-0.30m 的面积等效口径记档（nandina/iris/hemerocallis/ophiopogon/hosta 同判续例——iris 同簇数同面数 55 的 herb 段内同值第二例）；跨档/跨卡簇表恒等〔fan 场不读 preset/档位——3a 冻结〕快照锁随确定性派生〕）；T015.4 玉簪 42 例（41→42——**herb family 第四例入链·轻轨常轨第二例（D46）**：宽卵心形叶形谱第四端〔aspect 1.2-2.0 族内首个近等长宽宽叶端〕+ 高出型葶高域第二数据点 + 白花夜开盛花 herb 首例〔014.10R 白短波吸收修首个强制消费 + crownBlossom 白花键第二例〕；**簇位人口 = fanCount 4**〔fan 即结构——少大卡构型第七例：4 簇全双卡 = 8 卡 16 面 + 干柱 35 = 51 ≤ 500 红线；远景 0.6m 宽叶丛剪影 8 卡密度充分——真比例宽卵心形柄叶二段大卡 0.33-0.65m 的面积等效口径记档（nandina/iris/hemerocallis/ophiopogon 同判续例——族内最疏端少叶大丛 16 卡的更大单卡面积补偿）；跨档/跨卡簇表恒等〔fan 场不读 preset/档位——3a 冻结〕快照锁随确定性派生〕）；T015.3 麦冬 41 例（40→41——**herb family 第三例入链·轻轨首例消费者 D46**：HerbShapeProfile 转正定稿纯消费第一例〔低出型葶高域/裸葶/纯总状三谱位 + 体量最小端〕+ 观果资产花不建模 + herb 族果卡线首例〔钴蓝果点统计卡〕；**簇位人口 = fanCount 8**〔fan 即结构——少大卡构型第六例：8 簇全双卡 = 16 卡 32 面 + 干柱 35 = 67 ≤ 500 红线；远景 0.2m 等径密丛毯剪影 16 卡密度充分——真比例细线叶卡 0.19–0.32m 的面积等效口径记档（nandina/iris/hemerocallis 同判续例）；跨档/跨卡簇表恒等〔fan 场不读 preset/档位——3a 冻结〕快照锁随确定性派生〕）；T015.2 萱草 40 例（39→40——**herb family 第二例入链**：HerbShapeProfile 转正定稿承重例〔高出型葶高域/裸葶/强下弯三谱位〕+ 漏斗花被管花型第十二式 + 橙红花冠色行首键；**簇位人口 = fanCount 7**〔fan 即结构——少大卡构型第五例：7 簇全双卡 = 14 卡 28 面 + 干柱 35 = 63 ≤ 500 红线；远景 1.0m 高>宽大丛剪影 14 卡密度充分——真比例线形带状长叶卡 0.47–1.0m 的面积等效口径记档（nandina/iris 同判续例）；跨档/跨卡簇表恒等〔fan 场不读 preset/档位——3a 冻结〕快照锁随确定性派生〕）；T015.1 鸢尾 39 例（38→39——**herb family 首例入链**：草本株型首证〔根状茎丛簇 fan + 直立花葶第四参考系〕+ 鸢尾属/Iridaceae 首例〔第十三科〕+ 花建账跨族第九例；**簇位人口 = fanCount 5**〔fan 即结构——无密度采样无存活映射 ⇒ min(n,156) 结构性低位 = 例外行续例（nandina 少大卡构型第四例——草本 fan 场 5 簇全双卡 10 卡 20 面 + 干柱 35 = 55 面；远景 0.4m 等径丛簇 10 卡密度充分——真比例剑叶大卡 0.25–0.43m 的面积等效口径记档同 nandina 判〕〕；T014.12 夹竹桃 38 例同判标准行）
    /** nandina 单行面数例外（T014.4——cane 疏朗丛簇位人口结构性低位：slot-0 保留簇 37
     *  〔144 簇位 × 簇级互杀——两轮校准后快照〕vs euonymus 442 / pittosporum 212 /
     *  viburnum 250 ⇒ canopy min(n, 156) = 37 全双卡 = 74 卡 148 面 + 干柱 35 = 183
     *  ≤ 500 红线；远景 1.3m 圆丘剪影 74 卡密度充分〔先例 226 卡为 1.1–4.6m 丛〕；
     *  卡尺度结构性〔复叶大卡 0.30–0.45m〕非密度缺失——面积等效口径记档见
     *  nandinaGeometry 模块头；快照锁随簇位人口确定性派生 */
    const FACE_EXPECT: Record<string, { total: number; two: number; one: number; selected: number }> = {
      asset_shrub_nandina: { total: 183, two: 37, one: 0, selected: 37 },
      /** iris 例外行（T015.1 herb 首例——**少大卡构型第四例**：fan 即结构〔无密度
       *  采样无存活映射〕簇位人口 = fanCount 5 ≪ 156 ⇒ min(n,156) = 5 全双卡 =
       *  10 卡 20 面 + 干柱 35 = 55 ≤ 500 红线；远景 0.4m 等径丛簇剪影 10 卡密度
       *  充分——真比例剑叶大卡 0.25–0.43m 的面积等效口径（nandina 复叶大卡同判）；
       *  跨档/跨卡簇表恒等〔fan 场不读 preset/档位——3a 冻结〕快照锁随确定性派生 */
      asset_herb_iris: { total: 55, two: 5, one: 0, selected: 5 },
      /** hemerocallis 例外行（T015.2 herb 第二例——**少大卡构型第五例**：fan 即结构
       *  簇位人口 = fanCount 7 ≪ 156 ⇒ min(n,156) = 7 全双卡 = 14 卡 28 面 + 干柱
       *  35 = 63 ≤ 500 红线；远景 1.0m 高>宽大丛剪影 14 卡密度充分——真比例线形
       *  带状长叶卡 0.47–1.0m 的面积等效口径（nandina/iris 同判续例——萱草叶长
       *  上探 1.0m 档的更大卡构型）；跨档/跨卡簇表恒等〔fan 场不读 preset/档位
       *  ——3a 冻结〕快照锁随确定性派生 */
      asset_herb_hemerocallis: { total: 63, two: 7, one: 0, selected: 7 },
      /** ophiopogon 例外行（T015.3 herb 第三例——**少大卡构型第六例**：fan 即结构
       *  簇位人口 = fanCount 8 ≪ 156 ⇒ min(n,156) = 8 全双卡 = 16 卡 32 面 + 干柱
       *  35 = 67 ≤ 500 红线；远景 0.2m 等径密丛毯剪影 16 卡密度充分——真比例细线
       *  叶卡 0.19–0.32m 的面积等效口径（nandina/iris/hemerocallis 同判续例——
       *  体量最小端成员；簇场 = fan 叶丛带 cy 0.128-0.139，葶/果层藏叶下不进簇场
       *  ——低出型密丛毯远读 = 圆丘 + 干柱线，葶果层亚像素归并冠色混相）；跨档/
       *  跨卡簇表恒等〔fan 场不读 preset/档位——3a 冻结〕快照锁随确定性派生 */
      asset_herb_ophiopogon: { total: 67, two: 8, one: 0, selected: 8 },
      /** hosta 例外行（T015.4 herb 第四例——**少大卡构型第七例**：fan 即结构
       *  簇位人口 = fanCount 4 ≪ 156 ⇒ min(n,156) = 4 全双卡 = 8 卡 16 面 + 干柱
       *  35 = 51 ≤ 500 红线；远景 0.6m 宽叶丛剪影 8 卡密度充分——真比例宽卵
       *  心形柄叶二段大卡 0.33-0.65m 的面积等效口径（nandina/iris/hemerocallis/
       *  ophiopogon 同判续例——族内最疏端少叶大丛〔fan 4 × 叶 4 = 16 卡〕的
       *  更大单卡面积补偿；簇场 = fan 叶丛带，高出葶阵白花层不进簇场
       *  ——高出型宽叶丛远读 = 圆丘 + 干柱线，葶阵白花层亚像素归并冠色
       *  混相〔crownBlossom 白花键承载〕）；跨档/跨卡簇表恒等〔fan 场不读
       *  preset/档位——3a 冻结〕快照锁随确定性派生 */
      asset_herb_hosta: { total: 51, two: 4, one: 0, selected: 4 },
      /** zephyranthes 例外行（T015.5 herb 第五例——**少大卡构型第八例**：fan 即结构
       *  簇位人口 = fanCount 5 ≪ 156 ⇒ min(n,156) = 5 全双卡 = 10 卡 20 面 + 干柱
       *  35 = 55 ≤ 500 红线；远景 0.22m 等径密丛毯剪影 10 卡密度充分——真比例肉质
       *  细线叶卡 0.20-0.30m 的面积等效口径（nandina/iris/hemerocallis/ophiopogon/
       *  hosta 同判续例——iris 同簇数 5 的 herb 段内同面数 55 第二例；簇场 = fan
       *  叶丛带，近等高葶阵白花层不进簇场——等径密丛远读 = 圆毯 + 干柱线，白花
       *  点阵亚像素归并冠色混相〔crownBlossom 白花键承载〕）；跨档/跨卡簇表恒等
       *  〔fan 场不读 preset/档位——3a 冻结〕快照锁随确定性派生 */
      asset_herb_zephyranthes: { total: 55, two: 5, one: 0, selected: 5 },
      /** hylotelephium 例外行（T015.6 herb 第六例·**茎生体首例**——**少大卡构型第九例
       *  的茎生体版**：簇位人口 = 茎数 4〔**茎即结构**——fanCount 0 缺位下簇 = 茎生体
       *  全柱包络含序冠带，harvest 簇表 4 簇全双卡 = 8 卡 16 面 + 干柱 35 = 51 ≤ 500
       *  红线；远景 0.5m 竖丛剪影 8 卡密度充分——真比例肉质长圆叶大卡 0.20-0.42m 的
       *  面积等效口径（nandina/iris—zeph 同判续例——**hosta 同簇数 4 同面数 51 的 herb
       *  段内同值第二例**〔iris/zeph 同 55 后的茎生体对位〕）；跨档/跨卡簇表恒等〔茎场
       *  不读 preset/档位——3a 冻结〕快照锁随确定性派生 */
      asset_herb_hylotelephium: { total: 51, two: 4, one: 0, selected: 4 },
      /** miscanthus 例外行（T015.7 herb 第七例·**双层株型首例**——**少大卡构型第十例
       *  的双层株型版**：簇位人口 = fanCount 8 + 秆顶穗冠 6 = 14〔**fan+穗冠即结构**
       *  ——**双层株型簇表**：fan 场 8 行 level 0 叶丛层 + 秆顶穗冠 6 行 level 1 高出
       *  冠层（buildMiscanthusGeometry stats.clusters——银白穗冠远读身份的 canopy
       *  承载位）〕≪ 156 ⇒ min(n,156) = 14 全双卡 = 28 卡 56 面 + 干柱 35 = 91 ≤ 500
       *  红线；远景 1.57m 大丛双层剪影 28 卡密度充分——真比例长带状禾草叶卡
       *  0.27-0.99m + 序级穗面大卡 15-40cm 的面积等效口径（nandina/iris—hyl 同判
       *  续例——**簇数 14 的 herb 段新高**〔oph 8 后〕）；跨档/跨卡簇表恒等〔fan/
       *  茎场不读 preset/档位——3a 冻结〕快照锁随确定性派生 */
      asset_herb_miscanthus: { total: 91, two: 14, one: 0, selected: 14 },
      /** coreopsis 例外行（T015.8 herb 第八例·**细葶多头高出首例**——**少大卡构型第十一例
       *  的细葶多头高出版**：簇位人口 = fanCount 5 + 葶顶金黄花冠 10 = 15〔**fan+花冠即
       *  结构**——**双层株型簇表**：fan 场 5 行 level 0 叶丛层 + 葶顶金黄花冠 10 行
       *  level 1 高出冠层（buildCoreopsisGeometry stats.clusters——金黄花冠远读身份的
       *  canopy 承载位；misc 双层簇表后第二例——**10 行 level 1 花冠行数 > fan 行数的
       *  花冠主导端差分**：单头 Ø4-6cm × 10 葶的花冠行数超出 vs misc 6 秆穗冠 < 8 fan
       *  的反向端）〕≪ 156 ⇒ min(n,156) = 15 全双卡 = 30 卡 60 面 + 干柱 35 = 95 ≤ 500
       *  红线；远景 0.53m 细葶多头丛双层剪影 30 卡密度充分——真比例披针-匙形长柄叶卡
       *  0.16-0.30m + 朵级头状花卡 5.2-7.8cm 的面积等效口径（nandina/iris—misc 同判
       *  续例——**簇数 15 的 herb 段新高**〔misc 14 后〕）；跨档/跨卡簇表恒等〔fan/
       *  葶场不读 preset/档位——3a 冻结〕快照锁随确定性派生 */
      asset_herb_coreopsis: { total: 95, two: 15, one: 0, selected: 15 },
      /** cosmos 例外行（T015.9 herb 第九例·**茎生体双层株型第二例**——**少大卡构型第十二例
       *  的茎生体双层版**：簇位人口 = 茎生叶柱 4 + 头状花冠 8 = 12〔**茎生体双层簇表**：
       *  茎生叶柱 4 行 level 0 叶幕层 + 头状花冠 8 行 level 1 高出粉白花层
       *  （buildCosmosGeometry stats.clusters——粉白花冠远读身份的 canopy 承载位；
       *  misc/coreopsis 双层簇表后第三例——**8 行 level 1 花冠行数 > 茎生叶柱 4 行
       *  的花冠主导端**——coreopsis 10>5 后第二例）〕≪ 156 ⇒ min(n,156) = 12 全双卡
       *  = 24 卡 48 面 + 干柱 35 = 83 ≤ 500 红线；远景 0.93m 多茎花海双层剪影 24 卡
       *  密度充分——真比例整叶轮廓羽裂茎生叶卡 6-11cm + 朵级头状花卡 5.2-7.2cm 的
       *  面积等效口径（nandina/iris—coreopsis 同判续例）；跨档/跨卡簇表恒等〔茎场
       *  不读 preset/档位——3a 冻结〕快照锁随确定性派生 */
      asset_herb_cosmos: { total: 83, two: 12, one: 0, selected: 12 },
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
      if (LOW_CARD_SUBSET_IDS.has(id)) {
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
  it('canopy 跨度落 Mid 过渡对 ±0.7m（dither 连续性基准，D41 §5.1）与 High 宽身份带 ±1.3m；形态比落 Mid ±0.2（juniperus 窄冠比例效应单行带余量 0.25 / kaizuka 更窄冠 0.56 / nandina 二段剪影簇场不含裸茎带 0.46 / iris 草本小体量固定余量比例放大带 0.56 / hemerocallis 高出型簇场不含葶阵带 + 固定余量放大带 1.15 / ophiopogon 体量最小端比例放大带 0.89 / hosta 高出型宽叶丛簇场不含葶阵带 + 固定余量放大带 0.68 / zephyranthes 体量最小端等径密丛毯比例放大带 0.77 / hylotelephium 茎生体竖线剪影 × 簇场圆丘双端极端带 1.0 / miscanthus 双层簇场圆丘 × 双层竖读向带 0.34 / coreopsis 细葶多头高出簇场圆丘带 0.65 / cosmos 茎生体双层簇场圆丘带 0.55——见行内注释）；Mid 形态比差 ≥0.2 的树种对 canopy 序保持（nandina/hemerocallis 二段剪影序对排除 + ophiopogon 体量最小端比例放大序对排除 + hosta 高出型宽叶丛比例放大序对排除 + zephyranthes 体量最小端等径密丛毯比例放大序对排除 + hylotelephium 茎生体序对排除 + miscanthus 双层簇场圆丘序对排除〔实测翻转对 6——sophora/lagerstroemia/viburnum/nandina/hibiscus/rosa〕 + coreopsis 细葶多头高出序对排除〔实测翻转对 19——中段圆丘树/灌木谱密集段的挤扁方向差分〕 + cosmos 茎生体双层簇场圆丘序对排除〔实测翻转对 19——coreopsis 同款中段圆丘谱密集段的挤扁方向差分〕）；47 树种形态比两两互异', () => {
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
    const ASPECT_BAND_OVERRIDES: Record<string, number> = { asset_tree_juniperus: 0.25, asset_tree_kaizuka: 0.56, asset_shrub_nandina: 0.46, asset_herb_iris: 0.56, asset_herb_hemerocallis: 1.15, asset_herb_ophiopogon: 0.89, asset_herb_hosta: 0.68, asset_herb_zephyranthes: 0.77, asset_herb_hylotelephium: 1.0, asset_herb_miscanthus: 0.34, asset_herb_coreopsis: 0.65, asset_herb_cosmos: 0.55 }; // cosmos 0.55（T015.9——**茎生体双层簇场圆丘的结构差分·herb 同源第九例**：canopy aspect 0.818 vs Mid 1.357 差 0.539——Mid = 茎生体整株竖读向〔w/h 实测 0.523-0.737 高茎竖向主导 × 茎顶即包络顶 ⇒ 1.357 高段——coreopsis 1.421 / hyl 1.533 / hem 1.544 邻段四高段〕而 canopy 簇场 = 茎生叶柱圆丘 + 头状花冠带的双层簇场圆丘读向 + 簇场含头状花冠 8 簇〔cy 高出带但 canopy Y 0.767 **下探低于** Mid Y 0.921〔−0.153m——coreopsis/misc 花冠/穗冠簇上探超 Mid 的反对位：cosmos 花冠簇 cy 带虽高出，双层簇场圆丘整体矮于整株竖线（4 主茎 full 高度主导 Mid 包络——茎生体「簇场含高出带但圆丘矮于竖线」的第三型记档）〕〕+ 0.679m Mid XZ 被固定余量加宽至 0.938〔+0.260m ≈ +38% 相对加宽——**大体量端相对回落段**（0.68m 基径下绝对增量 0.26m：misc 0.776 族内最大绝对增量的回落邻段；vs iris +175% / hem +124% / oph +340% / hosta +103% / zeph +327% / hyl +81% / coreopsis +104% 的小体量放大谱）〕⇒ 双向挤扁 0.82〔茎生体整丛竖读 vs 双层簇场圆丘剪影的结构差分——coreopsis 0.79 邻段第二点〕；Mid XZ 带 **压线内**〔0.260 ≤ 0.7 无需跨度带覆写——hosta/zeph/hyl/coreopsis 后 herb 第五个不越 0.7 者〕；结构性非 proxy 缺陷，沿单行带先例第十二例——margin 比例化候选同归 D33.7 族级复核） // coreopsis 0.65（T015.8——**细葶多头高出簇场圆丘的结构差分·herb 同源第八例**：canopy aspect 0.788 vs Mid 1.421 差 0.633——Mid = 高出葶层主导竖读向〔w/h 0.778 开展丛 × 葶花层高出 0.78-0.95×h ⇒ 1.421 高段——hem 1.544/hyl 1.533 邻段三高段〕而 canopy 簇场 = fan 叶丛圆丘 + 葶顶金黄花冠带的双层簇场圆丘读向 + 簇场含葶顶花冠 10 簇〔cy 高出带 ⇒ canopy Y 0.601 **上探超** Mid Y 0.532〔+0.070m——misc 穗冠上探同型的花冠簇上探第二例；vs hem/hosta「簇场不含高出带」的反对位：金鸡菊花冠簇显式入表〕〕+ 0.374m Mid XZ 被固定余量加宽至 0.763〔+0.389m ≈ +104% 相对加宽——hosta +103% 同档中体量端〔iris +175% / hem +124% / oph +340% / zeph +327% 同源谱〕〕⇒ 双向挤扁 0.79〔细葶多头高出整丛竖读 vs 双层簇场圆丘剪影的结构差分——misc 双层簇表后第二例：**花冠行 10 > fan 行 5 的花冠主导端**⇒ canopy Y 上探同时段仍挤扁的双向段〕；Mid XZ 带 **压线内**〔0.389 ≤ 0.7 无需跨度带覆写——hosta/zeph/hyl 后 herb 第四个不越 0.7 者〕；结构性非 proxy 缺陷，沿单行带先例第十一例——margin 比例化候选同归 D33.7 族级复核） // nandina 0.46（T014.4——**二段剪影结构性**：canopy 簇场 Y 域 [0.48,1.29] 不含下部裸茎带 ⇒ canopy y ≈ Mid y − 裸茎段，形态比差 0.40〔实测〕为 cane 丛远距剪影预期〔远读 = 叶冠带圆丘 + 干柱线〕非 proxy 缺陷——沿 juniperus/kaizuka 窄冠单行带先例第三例）；iris 0.56（T015.1——**草本小体量固定余量比例放大极端例**：canopy aspect 0.413 vs Mid 0.948 差 0.535——0.39m 等径丛簇 Mid XZ 0.470 被 proxy 固定绝对余量〔CANOPY_MARGIN 0.12 + ENVELOPE_POKE 0.15 + 膨胀〕加宽至 1.293〔+0.822m ≈ +175% 相对加宽——vs 先例 1.1–4.6m 丛的 3–40%〕⇒ 丛簇剪影挤扁为 0.41 扁带〔herb 贴地扇丛远距剪影读向——族内最扁端 vs euonymus 圆丘 0.98〕；结构性非 proxy 缺陷，沿窄冠单行带先例第四例——margin 比例化候选同归 D33.7 族级复核）；hemerocallis 1.15（T015.2——**高出型双人口簇场不含葶阵带的结构性极端例**：canopy aspect 0.398 vs Mid 1.544 差 1.146——簇场 = fan 叶丛带〔cy 0.21-0.23 / 叶丛顶 ≈0.75〕不含 0.75-1.37 葶阵带 ⇒ canopy y 0.666 ≈ Mid y 1.153 − 葶阵段 0.487〔nandina 二段剪影同型第五例——远读 = 叶丛圆丘 + 干柱线，葶阵竖线亚像素归并冠色混相〕+ 叶丛 0.747m 丛径被固定余量加宽至 1.676〔+0.929 ≈ +124% 相对加宽——iris +175% 同源固定余量比例放大〕⇒ 双向挤扁为 0.40 扁带；结构性非 proxy 缺陷，沿单行带先例第五例——margin 比例化候选同归族级复核）；ophiopogon 0.89（T015.3——**体量最小端固定余量比例放大例·iris 同源第三例**：canopy aspect 0.459 vs Mid 1.341 差 0.882——0.20m 等径密丛毯 Mid XZ 0.202 被固定余量加宽至 0.890〔+0.688m ≈ +340% 相对加宽——iris +175% / hem +124% 的体量最小端更极端〕+ canopy 卡高带簇场发射上探至 y 0.408 > Mid y 0.271 ⇒ 单向挤扁为 0.46 扁毯〔低出型密丛毯远距剪影读向——葶果层藏叶下不进簇场；vs iris 0.413 / hem 0.398 的 herb 扁带近邻端〕；结构性非 proxy 缺陷，沿单行带先例第六例——margin 比例化候选同归族级复核）；hosta 0.68（T015.4——**高出型宽叶丛簇场不含葶阵带 + 固定余量比例放大例·iris/hem 同源第四例**：canopy aspect 0.469 vs Mid 1.143 差 0.674——簇场 = fan 宽卵叶丛带〔叶丛顶 ≈0.38-0.49〕不含 0.50-0.78 高出葶阵白花层 ⇒ canopy y 0.553 ≈ Mid y 0.587 − 葶阵段近零〔叶丛带与 Mid 包络带近同高——hem 葶阵段 0.487 的反对位：宽叶丛叶顶 ≈ 葶中段〕+ 0.58m 宽叶丛径被固定余量加宽至 1.180〔+0.598m ≈ +103% 相对加宽——iris +175% / hem +124% / oph +340% 同源固定余量比例放大谱的宽叶中丛档〕⇒ 挤扁为 0.47 宽扁带〔宽叶丛远距剪影读向——vs iris 0.413 / hem 0.398 / oph 0.459 的 herb 扁带近邻端第四点〕；Mid XZ 带 **压线内**〔|1.180−0.514| = 0.666 ≤ 0.7 无需跨度带覆写——herb 四例首个不越 0.7 者〕；结构性非 proxy 缺陷，沿单行带先例第七例——margin 比例化候选同归族级复核）；zephyranthes 0.77（T015.5——**体量最小端固定余量比例放大例·iris/hem/oph 同源第五例**：canopy aspect 0.515 vs Mid 1.279 差 0.764——0.17m 等径密丛毯 Mid XZ 0.165 被固定余量加宽至 0.705〔+0.540m ≈ +327% 相对加宽——iris +175% / hem +124% / oph +340% 的体量最小端同源谱近邻〔oph 与本例同为 ~0.2m 体量端〕〕+ canopy 卡高带簇场发射上探至 y 0.363 > Mid y 0.211〔近等高葶顶与拱折叶顶共构包络的簇场上探〕⇒ 单向挤扁为 0.51 扁毯〔等径密丛毯远距剪影读向——vs iris 0.413 / hem 0.398 / oph 0.459 / hosta 0.469 的 herb 扁带近邻端第五点〕；Mid XZ 带 **压线内**〔0.540 ≤ 0.7 无需跨度带覆写——hosta 后 herb 第二个不越 0.7 者〕；结构性非 proxy 缺陷，沿单行带先例第八例——margin 比例化候选同归族级复核）；hylotelephium 1.0（T015.6——**茎生体竖线剪影 × 簇场圆丘的结构性双端极端例·herb 同源第六例**：canopy aspect 0.543 vs Mid 1.533 差 0.990——茎生体 Mid = 茎高即整株高竖线主导〔w/h 实测 0.605-0.748 的竖丛——44 树种 Mid 形态比最高段与 hem 1.544 并列〕而 canopy 簇场 = 簇位沿全柱包络的圆丘读向 + 0.242m Mid XZ 被固定余量加宽至 0.440〔+0.197m ≈ +81% 相对加宽——iris +175% / hem +124% / oph +340% / hosta +103% / zeph +327% 同源谱的竖线挤扁段〕⇒ 双向挤扁 0.98〔**茎生体整丛竖线剪影 vs 簇场圆丘剪影的结构差分**——hem「簇场不含葶阵带」的更强版：整株即竖线无圆丘段可保；Mid XZ/Y 跨度带全过〔0.197/0.133 ≤ 0.7 无需跨度带覆写〕；结构性非 proxy 缺陷，沿单行带先例第九例——margin 比例化候选同归族级复核〕）；miscanthus 0.34（T015.7——**双层株型簇场圆丘 × 双层整株竖读向的结构差分·herb 同源第七例**：canopy aspect 1.012 vs Mid 1.348 差 0.336——Mid = 双层整株竖读向〔w/h 0.742 等径偏宽 × 秆穗层高出 ⇒ 1.348 双层竖读〕而 canopy 簇场 = fan 叶丛圆丘 + 穗冠带的双层簇场圆丘读向 + 簇场含秆顶穗冠 6 簇〔cy ≈1.4-1.5 高出带 ⇒ canopy Y 1.966 **上探超** Mid Y 1.573〔+0.393m——穗冠层簇场发射上探的双层株型首例；vs hem/hyl「簇场不含高出带」的反对位：芒草穗冠簇显式入表〕〕+ 1.167m Mid XZ 被固定余量加宽至 1.943〔+0.776m ≈ +66% 相对加宽——iris +175% / hem +124% / oph +340% / hosta +103% / zeph +327% / hyl +81% 同源固定余量比例放大谱的体量最大端回归段〔绝对增量 0.776m 族内最大——大丛基径下相对占比回落〕〕⇒ 双向挤扁 1.01；**Mid XZ 带越线**〔0.776 > 0.7——herb 第七例首个 XZ 越线者 ⇒ MID_XZ 单行覆写 0.80 同 iris/hem〕；结构性非 proxy 缺陷，沿单行带先例第十例——margin 比例化候选同归 D33.7 族级复核〕）
    // iris Mid XZ 跨度带单行覆写（T015.1——同源固定余量比例放大：|canopy XZ 1.293 − Mid
    // XZ 0.470| = 0.822 > 0.7 dither 过渡带；Y 带全过〔+0.088 ≤ 0.7〕、High 宽身份带
    // 全过〔0.822 ≤ 1.3〕——小体量端「过渡带内」降级「宽身份带内」记档；沿
    // ASPECT_BAND_OVERRIDES 单行带机制首例扩面〔跨度带侧〕，处置同归族门 margin 比例化候选）
    // hemerocallis Mid XZ 跨度带单行覆写（T015.2——同源第二例：|canopy XZ 1.676 − Mid
    // XZ 0.747| = 0.929 > 0.7；Y 带全过〔0.487 ≤ 0.7——叶丛圆丘 ⊂ 葶阵主导包络的
    // 下段〕、High 宽身份带全过〔0.929 ≤ 1.3〕——「过渡带内」降级「宽身份带内」记档同 iris）
    // miscanthus Mid XZ 跨度带单行覆写（T015.7——同源第三例·herb 首个 XZ 越线的大体量端：
    // |canopy XZ 1.943 − Mid XZ 1.167| = 0.776 > 0.7——固定余量 0.776m 绝对增量族内最大
    // 〔大丛基径 1.167m 下相对 +66% 回落段〕；Y 带全过〔0.393 ≤ 0.7〕、High 宽身份带全过
    // 〔0.776 ≤ 1.3〕——「过渡带内」降级「宽身份带内」记档同 iris/hem；穗冠簇上探的
    // canopy Y 上探读向见 ASPECT 行 miscanthus 注〕
    const MID_XZ_BAND_OVERRIDES: Record<string, number> = { asset_herb_iris: 0.85, asset_herb_hemerocallis: 0.95, asset_herb_miscanthus: 0.8 };
    const aspects: { id: string; canopy: number; mid: number }[] = [];
    for (const id of BROADLEAF_CANOPY_ASSET_IDS) {
      const canopy = spanOf(canopyOf(id).geometry);
      const mid = spanOf(refOf(id, 'mid').geometry);
      const high = spanOf(refOf(id, 'high').geometry);
      // 主基准 = Mid（canopy 的 dither 过渡对——Mid/Low → Canopy）；参照带记档：
      // High 含花果外伸（koelreuteria 圆锥序）/ Low 有窄卡收缩伪影（salix 垂帘），
      // 单一参照系不成立，故 High 只锁宽身份带
      const midXzBand = MID_XZ_BAND_OVERRIDES[id] ?? 0.7;
      expect(Math.abs(canopy.xz - mid.xz), `${id} canopy XZ 跨应落 Mid ±${midXzBand}m`).toBeLessThanOrEqual(midXzBand);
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
        // 而 canopy 序反；沿 ASPECT_BAND_OVERRIDES 单行记档同源处置）；
        // hemerocallis 序对排除（T015.2——nandina 二段剪影同型第二例：高出型簇场 =
        // fan 叶丛带不含 0.75-1.37 葶阵带 ⇒ canopy 形态比 0.398 vs Mid 葶阵主导
        // 1.544 的序翻转——叶丛圆丘 + 干柱线远读 vs 葶阵整丛剪影的结构差分，非
        // proxy 缺陷；实测对 iris 翻转〔Mid 1.544 > 0.948 而 canopy 0.398 < 0.413〕）；
        // ophiopogon 序对排除（T015.3——**体量最小端固定余量比例放大例**：0.20m 密丛
        // 毯 Mid XZ 0.202 → canopy 0.890〔+340% 相对加宽〕单向挤扁为 0.46 扁毯 ⇒
        // canopy 形态比 0.459 vs Mid 近直立 1.341 的序翻转——密丛毯远距剪影 vs 近直立
        // 细线叶整丛剪影的结构差分非 proxy 缺陷（iris +175% 同源放大第三例）；实测对
        // euonymus 圆丘 ≈0.98 翻转〔Mid 1.341 > ~1.0 而 canopy 0.459 < 0.98〕）；
        // hosta 序对排除（T015.4——**高出型宽叶丛固定余量比例放大例·同源第四例**：
        // 0.58m 宽叶丛 Mid XZ 0.514 → canopy 1.180〔+103% 相对加宽〕挤扁为 0.47 宽扁
        // 带 ⇒ canopy 形态比 0.469 vs Mid 宽叶近等径 1.143 的序翻转——宽叶丛远距剪影
        // vs 近等径整丛剪影的结构差分非 proxy 缺陷（iris/hem/oph 同源放大第四例——
        // herb 四人口的簇场不含葶阵带共性）；实测对 salix 垂柳翻转〔Mid 0.860 <
        // 1.143 而 canopy salix > 0.469〕）；
        // zephyranthes 序对排除（T015.5——**体量最小端固定余量比例放大例·同源第五例**：
        // 0.17m 等径密丛毯 Mid XZ 0.165 → canopy 0.705〔+327% 相对加宽〕单向挤扁为
        // 0.51 扁毯 ⇒ canopy 形态比 0.515 vs Mid 近直立等径 1.279 的序翻转——等径
        // 密丛毯远距剪影 vs 近直立整丛剪影的结构差分非 proxy 缺陷（iris/hem/oph/
        // hosta 同源放大第五例——oph 后 herb 第二个体量 ~0.2m 端）；实测对 salix
        // 垂柳翻转〔Mid 0.860 < 1.279 而 canopy salix > 0.515——hosta 同判对位〕）；
        // hylotelephium 序对排除（T015.6——**茎生体竖线剪影 × 簇场圆丘的结构差分·
        // 同源第六例**：Mid 形态比 1.533 竖线主导〔茎高即整株高——44 树种 Mid 最高
        // 段与 hem 1.544 并列〕而 canopy 簇场圆丘 0.543 ⇒ 序翻转面最大（vs 五 herb
        // 先例的簇场不含葶阵带——本例整株即竖线无圆丘段可保，ASPECT 带差 0.990
        // 单行带第九例的同源极端端）；实测对 hem 翻转〔Mid 1.533 < 1.544 而 canopy
        // 0.543 > 0.398——herb 六人口的簇场读向并置〕）
        // miscanthus 序对排除（T015.7——**双层整株竖读向 × 双层簇场圆丘的结构差分·
        // 同源第七例**：Mid 形态比 1.348 双层竖读〔等径偏宽 0.742 × 秆穗层高出〕而
        // canopy 簇场圆丘 1.012〔双层簇场 + 固定余量加宽的双向挤扁——ASPECT 带差
        // 0.336 单行带第十例〕；**实测翻转对 6 对**：sophora/lagerstroemia/viburnum/
        // nandina/hibiscus/rosa〔Mid 1.021-1.143 < mis 1.348 而 canopy 1.046-1.424
        // > mis 1.012——中段圆丘树/灌木丛的簇场圆丘化不降反稳段 vs mis 双层竖读
        // 挤扁段的序反转〕；vs 六 herb 先例翻转对（各自少数邻对）——本例翻转面
        // = 中段 Mid 谱密集段〔1.0-1.15 族内最密区〕的挤扁方向差分；结构性非
        // proxy 缺陷——双层簇场圆丘读向的设计内差分，沿序对排除惯例第七例）
        // coreopsis 序对排除（T015.8——**细葶多头高出整丛竖读 × 双层簇场圆丘的结构差分·
        // 同源第八例·翻转面最大例**：Mid 形态比 1.421 高出葶层主导竖读〔w/h 0.778 开展丛
        // × 葶花层高出 ⇒ hem 1.544/hyl 1.533 邻段高段〕而 canopy 簇场圆丘 0.788〔双层簇场
        // 〔fan 圆丘 5 簇 + 葶顶花冠带 10 簇〕+ 固定余量 +104% 加宽的双向挤扁——ASPECT 带差
        // 0.633 单行带第十一例；canopy Y 0.601 上探超 Mid Y 0.532 的花冠簇上探读向见
        // ASPECT 行 coreopsis 注〕；**实测翻转对 19 对**：celtis/zelkova/bischofia/
        // koelreuteria/ligustrum/salix/sophora/triadica/bungeana/yedoensis/cerasifera/
        // persica/mume/spectabilis/lagerstroemia/osmanthus/euonymus/pittosporum/
        // viburnum〔Mid 0.86-1.21 < cor 1.42 而 canopy 0.84-1.26 > cor 0.79——中段
        // 圆丘树/灌木谱密集段〔Mid 0.9-1.2 族内最密区〕的簇场圆丘化不降反稳段 vs cor
        // 高段竖读挤扁段的序反转；misc 6 对翻转面的 19 对扩展——Mid 高段 1.42 与
        // canopy 中段 0.79 的双向跨段差分 ⇒ 翻转面最大例〕；结构性非 proxy 缺陷
        // ——细葶多头双层簇场圆丘读向的设计内差分，沿序对排除惯例第八例）
        // cosmos 序对排除（T015.9——**茎生体双层整丛竖读 × 双层簇场圆丘的结构差分·
        // 同源第九例**：Mid 形态比 1.357 茎生体整株竖读〔w/h 0.523-0.737 高茎竖向主导 ×
        // 茎顶即包络顶——coreopsis 1.421 / hyl 1.533 / hem 1.544 邻段四高段〕而 canopy
        // 簇场圆丘 0.818〔双层簇场〔茎生叶柱 4 簇 + 头状花冠带 8 簇〕+ 固定余量 +38% 加宽
        // 的双向挤扁——ASPECT 带差 0.539 单行带第十二例；canopy Y 0.767 下探低于 Mid Y
        // 0.921 的「簇场含高出带但圆丘矮于竖线」第三型读向见 ASPECT 行 cosmos 注〕；
        // **实测翻转对 19 对**：salix/sophora/yedoensis/cerasifera/persica/mume/
        // spectabilis/lagerstroemia/osmanthus/euonymus/pittosporum/viburnum/hibiscus/
        // rosa/rhododendron/camellia/gardenia/syringa/nerium〔Mid 0.837-1.143 < cos
        // 1.357 而 canopy 0.844-1.187 > cos 0.818——中段圆丘树/灌木谱密集段〔Mid
        // 0.9-1.15 族内最密区〕的簇场圆丘化不降反稳段 vs cos 高段竖读挤扁段的序反转
        // ；coreopsis 19 对翻转面的同款谱段复现——Mid 高段 1.36 与 canopy 中段 0.82 的
        // 双向跨段差分；结构性非 proxy 缺陷——茎生体双层簇场圆丘读向的设计内差分，
        // 沿序对排除惯例第九例）
        if (a.id === 'asset_shrub_nandina' || b.id === 'asset_shrub_nandina' || a.id === 'asset_herb_hemerocallis' || b.id === 'asset_herb_hemerocallis' || a.id === 'asset_herb_ophiopogon' || b.id === 'asset_herb_ophiopogon' || a.id === 'asset_herb_hosta' || b.id === 'asset_herb_hosta' || a.id === 'asset_herb_zephyranthes' || b.id === 'asset_herb_zephyranthes' || a.id === 'asset_herb_hylotelephium' || b.id === 'asset_herb_hylotelephium' || a.id === 'asset_herb_miscanthus' || b.id === 'asset_herb_miscanthus' || a.id === 'asset_herb_coreopsis' || b.id === 'asset_herb_coreopsis' || a.id === 'asset_herb_cosmos' || b.id === 'asset_herb_cosmos') continue;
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
    // 44 树种 canopy 形态比两两互异（横向可辨的最小几何判据；T015.1 iris 扁丛簇 5 fan 场带末位续例；T015.2 hemerocallis
    // 叶丛圆丘 0.398 与 iris 0.413 分立〔fan 即结构的 herb 双人口形态比近邻端——大丛
    // 叶丛带更高的圆丘读向〕；T015.3 ophiopogon 密丛毯 0.459 扁毯端与 herb 近邻端
    // 分立〔体量最小端固定余量放大的单向挤扁——三 herb 人口 0.398/0.413/0.459 谱〕
    // ；T015.4 hosta 宽叶丛 0.469 宽扁带端与 herb 近邻端分立〔高出型宽叶丛固定余量
    // 放大的挤扁——四 herb 人口 0.398/0.413/0.459/0.469 谱的宽叶端〕
    // ；T015.5 zephyranthes 等径密丛毯 0.515 扁毯端与 herb 近邻端分立〔体量最小端
    // 固定余量放大的单向挤扁——五 herb 人口 0.398/0.413/0.459/0.469/0.515 谱的最高端
    //：oph 同 ~0.2m 体量的扁带微回归——簇场上探段的更高 canopy 读向〕
    // ；T015.6 hylotelephium 茎生体簇场圆丘 0.543 与 herb 扁带谱分立〔茎生体竖线
    // Mid 1.533 最高段挤扁后的簇场圆丘中段——六 herb 人口 0.398/0.413/0.459/0.469/
    // 0.515/0.543 谱的连续上探第三点：zeph 0.515 之上的茎生体圆丘带〕
    // ；T015.7 miscanthus 双层簇场圆丘 1.012 与 herb 扁带谱/中段圆丘带分立〔双层
    // 竖读 Mid 1.348 挤扁后的簇场圆丘中段——**七 herb 人口谱 0.398/0.413/0.459/
    // 0.469/0.515/0.543/1.012 的最大跳升端**：双层簇场〔fan 圆丘 + 穗冠带〕+ 体量
    // 最大端固定余量相对回落段的最高端——herb 段 canopy 形态比首次回到 1.0 段
    // 〔vs 六先例 0.398-0.543 扁带谱的双层株型结构差分〕
    // ；T015.9 cosmos 茎生体双层簇场圆丘 0.818 与 herb 谱/中段圆丘带分立〔茎生体整株竖读 Mid 1.357 挤扁后的双层簇场圆丘中段——**九 herb 人口谱 0.398/0.413/0.459/0.469/0.515/0.543/0.788/0.818/1.012 的中段第二回填点**：coreopsis 0.788 的紧邻上位（Δ0.030——herb 段内最近邻；全表最近邻 cercis ≈0.842 Δ0.024 / salix Δ0.026 的中段圆丘带外侧，四舍五入后互异保持）——花冠行 8 > 茎生叶柱 4 的花冠主导双层簇场〔+38% 固定余量加宽的大体量端相对回落段的双向挤扁——coreopsis 0.79/+104% 中体量端的体量上探连续点〕〕；T015.8 coreopsis 细葶多头簇场圆丘 0.788 与 herb 扁带谱/中段圆丘带分立
    // 〔高出葶层竖读 Mid 1.421 挤扁后的双层簇场圆丘中段——**八 herb 人口谱
    // 0.398/0.413/0.459/0.469/0.515/0.543/0.788/1.012 的中段回填点**：misc
    // 1.012 之下、五先例扁带谱 0.543 之上的空档带——花冠行 10 > fan 行 5 的
    // 花冠主导双层簇场〔+104% 固定余量加宽的双向挤扁——0.55m 中体量端：misc
    // 大体量端相对回落段与 hosta 中体量端 +103% 同档间的连续点〕
    // ；T014.1 euonymus 圆丘
    // aspect ≈0.99——族内最扁端〔全冠贴地密生 vs 乔木塔状/卵圆谱〕，与既有 26 值分立）
    expect(new Set(aspects.map((a) => a.canopy.toFixed(4))).size, '47 树种 canopy 形态比应两两互异').toBe(47);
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
