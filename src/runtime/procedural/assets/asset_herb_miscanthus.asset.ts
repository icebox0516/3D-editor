/**
 * runtime/procedural/assets/asset_herb_miscanthus —— 程序化植物资产：芒
 * （园艺语境泛称「芒草」*Miscanthus sinensis* Andersson〔禾本科 Poaceae
 * （= Gramineae 异名同科）芒属——**项目新科第七位**；「芒草」中文泛称覆盖
 * 芒/五节芒/荻混称域——种界判据链（主轴 ≤1/2 花序长 ∥ 小穗 4.5-5mm ∥ 膝曲
 * 芒 ∥ 秆 1-2m 四判据）防混入；'Gracillimus'/'Morning Light'/'Zebrinus'/
 * 'Silberfeder' 品种域斑叶/矮型/迟穗谱域外记档归族门变体线〕），T015.7
 * 地被/草本族**第七成员——轻轨常轨第五例（D46：Baseline +
 * herbFamilyHarness 就位消费）+ HerbShapeProfile 转正定稿后纯消费第五例**
 * （23 字段纯消费零结构改动——五谱位承重：**禾草双层株型族内首次显式**
 * 〔fan 密丛 96 卡最密端新高 = 叶丛层 + 秆穗高出层，两层高差 ≥0.4m S2 双问
 * 直证；分蘖密丛 caespitose 族内第六型〕+ **穗轴形态语言族内首例**〔序级
 * 真比例穗面卡——花型谱系第十六式候选「圆锥穗系羽穗卡」〕+ 长带状禾草叶
 * aspect 第七位〔30-55〕+ 体量族内最大端新高〔1.2-1.8m——跨成员差至 12×〕
 * + 银白穗色轴第七位〔穗双色人口门 posHash〕+ 花建账跨族第十四例·草本
 * 第六例 + 果不建模第二十三例 + 落叶宿根第七点〔冬态保留 Constraints 记
 * 档〕）。入口契约组织方法复制自 asset_herb_hylotelephium / asset_herb_
 * zephyranthes（同构：morphSeed → slot → profile 路由 + preset 尾参路由 +
 * presetSplitsGeometry 卡内容分源 + LOD 三档透传 + customDepthMaterial 通道
 * + 资产模块头账目口径），几何/结构语言见 ./tree/miscanthus/
 * miscanthusGeometry 模块头（Step 3a 交付——草本第七参考系禾草双层株型的
 * 几何落地）。消费造型档观赏草境中龄成熟盛穗大丛 ≈1.57m 涌现〔config 域
 * 全典型带 [1.20, 1.80]m——志书秆高双源 Verified × 园艺带上沿收敛；**族内
 * 最大端新高**；M8 机位档 1.5m ×~7 ≈ 10.5m——hem ~1.0m 后体量序列第二点，
 * M3/M8 判定 3c 实测定档 + VIEW_TARGET_Y 双层株型中点候选 ~0.55 + 近帧
 * 协议（穗 20-40cm 大序 @2-2.5m ≈ 大序细读位——族近帧协议体量最大端上探
 * 判定 3c）〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32
 * (params.seed) 驱动全部 fan 位/fan 内叶位/秆高域/秆管游走/穗面卡序长与
 * 开展角随机量（**rng 消费顺序即契约**：同 seed 逐位同结果；**双卡 × 三档
 * 六组合 rng 消费恒等 584**〔slot-0 真流闭包实测——骨架全程不读 preset +
 * 档位只改发射 + 秆位零 rng（rank 错位 fan 绑定 + ladder 梯度）+ 穗面卡位/
 * 仰角/微倾/穗双色门 posHash 零派生，miscanthusShapeProfile 模块头设计
 * ①②③④〕，结构计数类跨槽恒等 ⇒ 8 槽 × 双卡 × 三档 48 组合逐位恒等 584
 * ——Slots 分件锁），几何生成全部在 ./tree/miscanthus/miscanthusGeometry
 * （分蘖密丛 fan 8 × 12 = 96 真比例长带状禾草叶卡弓垂拱喷泉密丛〔叶丛层〕
 * + 6 粗秆〔Ø 5.3-7.9mm〕ladder 丛心区确定性发射高出叶丛〔秆穗层——秆顶
 * 即包络顶 0.92-1.00×h〕+ 秆顶序级真比例穗面卡 6〔竖直卡面外向仰角 10-30°
 * posHash——开展扇形轮廓/梳齿/小穗点阵/丝毛/膝曲芒细丝/双色门归 3b SDF〕
 * + 四域卡组 v 域 + LOD 发射计划 + minY 精确贴地）；全部数值依据 docs/
 * research/miscanthus-reference.md Spec **@1.0**（2026-10-27 落盘——主代理
 * D38 终审 PASS 零修正；开工校验一致），逐字段注释见 ./tree/miscanthus/
 * miscanthusShapeProfile（Step 2 交付——**该文件只读**）。形态参数类型 =
 * 草本家族契约 ./tree/herb/herbShapeProfile（HerbShapeProfile 转正定稿
 * ——本资产 = 第七真实消费者：两扁平组 + scape 嵌套组全字段消费零增删）。
 * build 内做 morphSeed → slot → profile 路由（profileForSeed O(8) 纯查表
 * ，非槽种子回落 slot-0——公共签名不变，不扩 ProceduralBuild）。
 * params.seed 缺省回落 slot-0 锚点 morphSeed（morphSeedOf
 * ('asset_herb_miscanthus', 0)——与 ProceduralSourceCache 传入值逐位
 * 一致：无参路径 = 缓存路径 = 同一棵锚点株）。尺度参照真实草本：**消费
 * 主窗 1.20-1.80m 涌现高 × 等径偏宽双层丛**（config 域全槽 ⊆ 工程收敛带
 * 〔志书秆带 1-2m × 园艺带上沿修剪收敛〕）；8 槽实测涌现带〔双卡合读，
 * High 档，Step 3a 探针 2026-10-27〕高 **0.443-1.938m**（default 1.389-
 * 1.938 秆穗层整株 ∥ foliage 0.443-0.708 纯叶丛层——双层株型的双分置带）
 * / 宽 **0.856-1.574m** / **w/h 0.669-2.281**（default 0.669-0.826 等径
 * 偏宽主锚 ⊂ 族带 [0.53, 1.235] + foliage 1.519-2.281 纯叶丛宽>高相越族
 * 带上界——**recorded-band 例外记档**〔hem 1.478 ∥ hosta 1.983 同型第三
 * 例·弓垂喷泉叶丛更强端〕；**双层高差几何真值**：秆穗层 − 叶丛层 ≥
 * 0.603m ⊂ S2「高出 0.5m+」读向〔≥0.4m 承重地板富余〕）；原点 = 底部
 * 中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/miscanthus/
 * miscanthusMaterials——3b 并行交付 buildMiscanthusMaterials(level,
 * preset) 单入口三件套 { scape; canopy; canopyDepth }〔冻结签名——iris/
 * hemerocallis/ophiopogon/hosta/zephyranthes/hylotelephium buildXxx
 * Materials 同构；3a/3b 合并对账归主代理收口——冻结接口①② 穗面卡尺寸公式
 * /v 域 3b 侧 import 对账〕+ 色锚单源 MISCANTHUS_PRESET_COLOR_ANCHORS
 * **在 profile**〔Step 2 冻结 **7 键**：leaf/stem/spikeSilvery/spikeCopper
 * 三器官穗双端色 + awnBrown 芒细丝色层 + crownBlossom/crownFoliage 冠双行
 * ——观穗银白系资产增层位；3b/注册面/3c CROWN_PRESETS import 消费，本表
 * swatch 自该导出零手写十六进制〕）；按 uv v 域四域分流〔阈值 3.0/6.0/7.0
 * 族先例同构——**葶系统卡域 [3, 6) 本资产空置**（裸秆）；单源
 * miscanthusGeometry MISCANTHUS_CARD_V_DOMAINS（3b 侧 import 消费 re-
 * export——测试锁两侧逐位相等）〕：
 *      0 秆管（秆 6——branchCount 0 无侧枝管；default 单卡消费〔scape
 *        ClosesAtAlt true 标准型：foliage 管组空 count 0 组仍在 D15〕）
 *        ——scape 件：秆粗秆绿单色（stem 键）
 *      1 冠卡（fan 真比例长带状禾草叶卡 96 + **序级真比例穗面卡 6**
 *        〔default〕）——canopy 件：叶 SDF（**长带状禾草叶 aspect 30-55
 *        谱位第七位** + 基部渐窄/顶端渐尖 + 中肋白亮线色层〔Inferred〕+
 *        第八绿〔中绿-灰绿带粉霜〕+ 背光透射中透档 + 缘 scabrid 弱档/
 *        absence）+ 穗面卡 SDF（**第十六式候选「圆锥穗系羽穗卡」**：开展
 *        扇形轮廓 + 放射分枝梳齿纹理 + 小穗点阵沿分枝条带 + 丝毛边缘蓬松
 *        〔silkEdgeStrength 0.60 主锚端〕+ 膝曲芒细丝微表达〔awnBrown〕+
 *        **穗双色人口门**〔newSpikeFraction 0.35 posHash——gate < 阈值 ⇒
 *        粉紫新穗端 spikeCopper / 余银白成熟端 spikeSilvery；aLeafRand 宿
 *        主同值双消费〕+ 背光透射丝毛高透〔0.3-0.4 档族内新高候选〕）+
 *        风动（草本三档——禾草柔叶高摆幅端候选 + 秆层独立摆档 + 穗头随动
 *        〔穗面卡 aBend 归秆顶随动——3b 风动路由消费〕；树高锚
 *        heightDomain 涌现值同源——3b）——全归 3b SDF 域。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（管 0 / 卡 1，D15
 *      免组膨胀）；卡影裁切深度材质走 InstanceSource 契约通道
 *      customDepthMaterial（T009.5 立契）：build 返回三件套的 canopyDepth
 *      件（档位匹配；不随卡分叉——两卡共享深度链，SDF alpha 与表面材质
 *      共享同一 GLSL 字符串——shadow-visual-sop §1.4；GLSL 同源字符串归
 *      3b——几何/入口侧只透传引用）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡
 *      随机 fan 叶 ∈ [0,1) 同卡 6 顶点同值〔第 5 rng draw 双职能——微尺度
 *      同值派生〕；**穗面卡 = 穗双色门 posHash ∈ [0,1) 同值双消费**〔gate
 *      < newSpikeFraction 0.35 ⇒ 粉紫新穗端色层——3b 色层路由；序级器官
 *      大卡位点阵语义零 s_c 锚〕；管组恒 0）、aBend（风动摆幅权重，卡内
 *      根→尖非降；**穗面卡 hw ≈ 1 归秆顶随动**；管组恒 0）；aSeed = 实例级
 *      个体相位（Runtime/D20.4 注入，几何零提供）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：
 *      preset 进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类
 *      池键原生支持）；**default/foliage 两卡 geometry 不同**（default =
 *      葶系统全链保留〔秆管 300 + 穗面卡 6 → 银白穗冠高出层〕vs foliage =
 *      **葶系统全链路由关闭**〔**scapeClosesAtAlt = true 标准型**：生殖秆
 *      = 花器承体可关——管面恒 0，vs hyl 例外行 false 的茎生体骨架差分
 *      〔芒草 fan 密丛即株型本体，秆穗 = 生殖高出层〕；葶系统候选足额生成
 *      消费 rng 后不进 buffer——rng 消费恒等不破；穗器官层 alt=0 断言资产
 *      测试侧自锁；herbFamilyHarness dualCard 断言标准型消费〔基线成员行
 *      true——hyl 例外行后回标准〕〕——卡内容分源；**总面互异型**：对账
 *      不变量 default.卡面 102 = foliage.卡面（fan 叶卡 96）+ 葶系统卡面
 *      （穗面卡 6）——default 504 vs foliage 192 的结构性差分〔iris 502/70
 *      ∥ hem 1470/126 ∥ oph 400/160 ∥ hosta 462/32 ∥ zeph 218/50 ∥ hyl
 *      616/296 同型第七例——标准型管面随葶系统关〕），ProceduralSourceCache
 *      读 presetSplitsGeometry 令共享键含卡段（跨卡零共享）；Renderer
 *      resolvePoolKey 池键本含卡段无需消费。散布路径 provideSource 不携
 *      preset → 散布实例恒 default 卡（族先例同款记档——非阻塞：default =
 *      盛穗银白穗冠正是观赏草散布背景主用例〔散布链恒 default〕）。
 *      **Low 侧亦互异**：default = 管降档 144 + fan 壳 32 + 穗面壳 12
 *      （穗面壳 = 真实穗面卡位姿全量零重派生——序级银白色块远读承载观花
 *      资产判例）vs foliage = fan 壳 only 32——穗面壳的 Low 侧身份轴（观
 *      穗资产 Low 双卡几何互异草本第七例）。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行
 *      均 import profile 侧 MISCANTHUS_PRESET_COLOR_ANCHORS 消费〔单源
 *      在 profile〕，色值零双写零手写十六进制）**：default = 盛穗·转色中期
 *      混生谱（**#abbb9b** = crownBlossom 银白穗冠 × 灰绿叶丛混相 (171,187,
 *      155)——spikeSilvery ×0.42 + leaf ×0.58 派生〔profile 单源算式〕：6
 *      序 × 15-40cm 大型穗面 on 1.2-1.8m 大丛的顶视穗冠盖度 ~0.4 读向〔高出
 *      秆穗层 = 独立冠层——双层株型的冠色侧〕；**银白穗冠色键 herb 观花第
 *      六例 + 银白谱位 herb 首例**——键级计数对账归 3c 实数回填） /
 *      foliage = 纯叶·弓垂喷泉密丛（**#9fbe8c** = crownFoliage 叶中绿-
 *      灰绿锚远距提亮派生端 (159,190,140)——**族内中绿-灰绿低饱和带粉霜端**
 *      （同绿对教训锁逐位核验）；**落叶宿根——foliage 卡非全年有效**〔冬态
 *      保留 Constraints 记档——观赏草宿存枯株冬趣 + 早春 cut back 双 .edu
 *      直句；hem/hosta/hyl 同判第四例〕；无 autumn/winter 键〔落叶 + 花身
 *      份资产键控无先例 ⇒ presetSplitsGeometry 季相人口不触发〕；**冠变管
 *      不变**语义在标准型 = 管/穗层整体关闭〔vs hyl 管保留行〕）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存
 *      会 dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本
 *      资产不表达）：果（三判据否决第二十三例——颖果 2mm 亚像素 + 观穗资
 *      产穗主语境 + 无观果权威句）、短根茎/分蘖节地下（地下不可见双判定
 *      ——丛簇扩展机制以 fanCount + fanBaseRadius 消费承载）、穗分枝管 +
 *      小穗柄（mm 级亚像素/面数爆炸——穗面卡统计纹理承载〔裁定 1〕）、
 *      小穗/颖/外稃/内稃/雄蕊/花柱/柱头（mm-亚毫米级——柱头紫褐色 =
 *      spikeCopper 色相微观源记档不建模）、叶舌（1-3mm 亚像素）、秋色转
 *      铜黄谱（季相无 autumn 键——域外记档归 Constraints/族门）、冬态宿存
 *      枯株相（无 winter 键——冬相 = 全株枯黄宿存非消失，Constraints 记档
 *      归族门变体线）、品种域（'Gracillimus'/'Morning Light'/'Zebrinus'/
 *      'Silberfeder' 斑叶/矮型/迟穗谱域外记档归族门变体线——iris f. alba
 *      判例链第八例，「芒草/芭茅」混称域防混入）、入侵警示/不育品种族
 *      （NCS 记档不进消费）、香味维度（全源无声——不消费）——详见
 *      miscanthusShapeProfile 模块头。
 * LOD（T015.7 三档交付，家族方法复制 + 芒草差分④）：build 透传
 *      params.level（缺省 'high'——旧无参路径逐位不变）到几何与三件套
 *      材质工厂；三档同 rng 流同骨架/fan/叶位/秆位/穗面卡候选决策（档间
 *      不变量，发射计划见 miscanthusGeometry 模块头；**Mid fan 掩码 j%3<2
 *      保 64/96 + 穗面卡 12 全量**〔观穗资产花卡不掩码判例〕+ **管 300
 *      不降**〔Mid 440 ⊂ [400, 600] 带内——降管无预算对价〕；**Low = 管
 *      降档 radial 4 × 隔站 2 = 144**〔**band 上界地板驱动的降档必选**：
 *      full 300 + 壳 44 = 344 越上界 300——族内首例 Low 真降档 = band 上界
 *      驱动型 vs zeph/oph/hyl 下界地板保位的反向判定制〕+ fan 壳 8×2×2
 *      = 32 + 穗面壳全量 12——观穗资产 Low 双卡几何互异草本第七例〔穗面
 *      壳差〕）；levels 声明三档（D27 首版最小化 [{id}]——调度阈值归
 *      Runtime 常量不进 Profile）。
 * LOD 预算实测记档（预算制 D19.8——lod-spec §5.2 草本行消费，Step 3a
 *      探针 2026-10-27 实测，8 槽 × 3 档 × 双卡 48 组合逐组合同值〔结构
 *      计数类跨槽恒等〕）：**High default 504 ⊂ ≤ 2000 带内**（fan 96×2
 *      = 192 + 秆管 6×50 = 300 + 穗面卡 6×2 = 12——**Step 1 预估 450-510
 *      带内上段逐位对齐**；管面主导构型〔hem 1470 后 herb 第二例端〕）；
 *      **Mid default 440 ⊆ [400, 600] 带内**（fan 掩码 64 + 穗面卡 12 全量
 *      + 管 300 不降——Step 2「掩码 56-64 → 424-440」上段兑现）；**Low
 *      default 188 ⊆ [130, 300] 带内**（管降档 144 + fan 壳 32 + 穗面壳
 *      12）；**foliage 192/128/32 越带 measured-only 第七例**（标准型管面
 *      恒 0 ⇒ foliage 面 = fan 卡面 only）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildMiscanthusGeometry } from '../tree/miscanthus/miscanthusGeometry';
import { MISCANTHUS_PRESET_COLOR_ANCHORS, MISCANTHUS_SHAPE_PROFILES } from '../tree/miscanthus/miscanthusShapeProfile';
import type { MiscanthusCardPresetId } from '../tree/miscanthus/miscanthusShapeProfile';
// 3b 交付（park-shader-agent Step 3b——并行）：buildMiscanthusMaterials(level,
// preset) → { scape; canopy; canopyDepth } 单入口三件套（iris—hylotelephium
// buildXxxMaterials 同构冻结签名）+ 色锚单源 MISCANTHUS_PRESET_COLOR_
// ANCHORS 在 profile（Step 2 冻结 7 键——本文件 swatch 同源消费）+ 四域
// v 域常量 MISCANTHUS_CARD_V_DOMAINS 与穗面卡尺寸公式 miscanthusPlume
// CardWidthOf/LengthOf（**冻结接口 1/2：3a miscanthusGeometry 侧单源导出
// → 3b import/re-export 消费 → 测试锁两侧逐位相等**——合并对账位①②，
// 单源方向 = 3a 几何侧）
import { buildMiscanthusMaterials } from '../tree/miscanthus/miscanthusMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crownBlossom 盛穗银白穗冠混相身份卡 / foliage = ANCHORS.crownFoliage
 *  纯叶弓垂喷泉密丛〔CROWN_PRESETS foliage 行同源——3c 接线经同一导出〕） */
const MISCANTHUS_PRESET_SWATCH = {
  /** default 盛穗·银白穗冠（= 锚 crownBlossom #abbb9b——银白穗冠 × 灰绿
   *  叶丛远距混相身份端；profile 单源派生算式；观穗资产 default 即身份卡
   *  〔散布链恒 default〕；**银白冠色键 herb 观花第六例 + 银白谱位 herb
   *  首例**——3c 键级计数对账实数回填承载位） */
  default: MISCANTHUS_PRESET_COLOR_ANCHORS.crownBlossom,
  /** foliage 纯叶·弓垂喷泉密丛（= 锚 crownFoliage #9fbe8c——叶中绿-灰绿
   *  锚远距提亮派生端；profile 单源；营养株/花后-早春相读向〔**落叶宿根
   *  ——foliage 卡非全年有效**：冬态保留 Constraints 记档，hem/hosta/hyl
   *  同判第四例；scapeClosesAtAlt true 标准型——葶系统全链关闭管面恒 0〕；
   *  CROWN_PRESETS foliage 行同源） */
  foliage: MISCANTHUS_PRESET_COLOR_ANCHORS.crownFoliage,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_herb_miscanthus',
  name: '芒草',
  category: 'plant',
  tags: ['植物', '草本', '芒', '芒草', '芒属', '禾本科', 'Poaceae', 'Gramineae', '观穗', '银白穗冠', '秋穗', '穗轴形态语言', '观赏草', '密丛', '双层株型', '弓垂喷泉姿', '落叶宿根', '地被', 'herb', 'miscanthus', '品种谱域外记档'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T015.7 八槽形态向量——体量 × 叶:穗层比例 × 丛簇密度三差异轴，禾草双层谱系）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 504, // 实数 = slot-0 锚点 High 档 default 结构计数（fan 96×2 192 + 秆管 6×50 300 + 穗面卡 6×2 12——Step 3a 探针 2026-10-27 实测；多档起声明面取细模档；Step 1 预估 450-510 带内上段逐位对齐）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（iris—hylotelephium 同构通道——canopy 链 High →
  // Mid → Canopy → Culled；1.5m 主体 ×~7 ≈ 10.5m M8 机位档〔hem ~1.0m 后
  // 体量序列第二点——M3/M8 判定 3c 实测定档〕）；canopy 源由
  // CanopySourceCache 经 broadleafCanopyProxy 工厂提供（**双层株型簇表** =
  // buildMiscanthusGeometry stats.clusters〔fan 场 8 行 level 0 叶丛层 +
  // 秆顶穗冠 6 行 level 1 高出冠层——BroadleafClusterStatsRecord 同构，
  // 跨档/跨卡恒等〕；物种表/CROWN_PRESETS 增行归 3c 注册面——本文件不触
  // 共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'herb' }, // herb family 第七消费者（地被/草本族第七成员——轻轨常轨第五例；注册面计数对账归 3c）
  // 色卡（T015.7 两卡——Step 1 裁定 6：default 身份卡〔盛穗·转色中期混生谱
  // ——观穗资产散布恒 default 即盛穗：银白 0.65 / 粉紫新穗 0.35 posHash 双
  // 色人口〕+ foliage 纯叶弓垂喷泉密丛〔T024 'foliage' id 域消费者语义位；
  // **落叶宿根——foliage 卡非全年有效**：冬态保留 Constraints 记档，vs 鸢尾
  // /麦冬常绿〕；无 autumn/winter〔落叶 + 花身份资产键控无先例 ⇒ 季相新增
  // 人口不触发〕、无变体卡〔'Gracillimus'/'Morning Light'/'Zebrinus'/
  // 'Silberfeder' 品种域斑叶/矮型/迟穗谱域外记档归族门变体线——iris f.
  // alba 判例链第八例〕；swatch 两处同源：default = ANCHORS.crownBlossom /
  // foliage = ANCHORS.crownFoliage——零手写十六进制）
  presets: [
    { id: 'default', label: '盛穗·银白穗冠喷泉丛', swatch: hexOf(MISCANTHUS_PRESET_SWATCH.default) },
    { id: 'foliage', label: '纯叶·弓垂喷泉密丛', swatch: hexOf(MISCANTHUS_PRESET_SWATCH.foliage) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——**葶系统全链路由关闭型·
  // scapeClosesAtAlt true 标准型第七例**〔hyl 例外行 false 后回标准〕，仅此
  // 一处）：default/foliage 两卡 geometry 不同（default 葶系统全链保留 vs
  // foliage 葶系统全链关闭——卡内容分源；**总面互异型**：default 504 vs
  // foliage 192 的结构性差分；**Low 侧亦互异**：default 管降档 144 + fan 壳
  // 32 + 穗面壳 12 vs foliage fan 壳 only——穗面壳的 Low 侧身份轴）——
  // ProceduralSourceCache 读本字段令共享键含卡段（跨卡零共享）；Renderer
  // resolvePoolKey 池键本含卡段无需消费。散布路径 provideSource 不携
  // preset → 散布实例恒 default 卡（族先例同款记档——非阻塞）
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**Step 3a 探针实测 2026-10-27：h 0.443-1.938
    // / w 0.856-1.574**——双卡合读的双分置带：default 1.389-1.938 秆穗层
    // 整株 ∥ foliage 0.443-0.708 纯叶丛层〔双层株型双分置——叶丛层/整株
    // ≈ 0.27-0.46×h〕；外沿取整对账：min 向下 / max 向上——0.4433→0.44 /
    // 1.9384→1.94 / 0.8562→0.85 / 1.5736→1.58。物种锚 slot-0 default
    // **1.573m 高**涌现（全典型带 [1.20, 1.80] 域内种子涌现的锚点株——
    // 观赏草境中龄成熟盛穗大丛；w/h 0.742 等径偏宽主锚 ⊂ 族带）；物理冠幅
    // = fan 基盘散布 fanBaseRadius + fan 开展外伸 + 弓垂拱外向分量共构）
    heightRange: { min: 0.44, max: 1.94 },
    widthRange: { min: 0.85, max: 1.58 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T015.7 八槽形态向量——iris—hylotelephium
 * profileForSeed 同构）：枚举 8 槽 morphSeedOf 逐位比对还原 slot 索引（O(8)
 * 纯查表，确定性）；非槽种子（如测试直传任意 seed）与未填槽一并回落 slot-0
 * 标准组合（先例前后行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return MISCANTHUS_SHAPE_PROFILES[Math.min(slot, MISCANTHUS_SHAPE_PROFILES.length - 1)]!;
  }
  return MISCANTHUS_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（Step 1 裁定 6——观穗资产卡序：default = 盛穗
  // 银白穗冠身份卡〔散布链恒 default 即盛穗〕）：几何路由 default/foliage
  // 两卡源（foliage = 葶系统全链路由关闭〔结构级·标准型〕；
  // MiscanthusCardPresetId 双值卡位——未知卡 id 回退 default）
  const preset: MiscanthusCardPresetId = params?.preset === 'foliage' ? 'foliage' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildMiscanthusGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [秆管, 冠卡]——mergeGeometries 层序）：scape 随葶系统关
  // （**标准型：foliage 管组空——管随葶系统关**，vs hyl 茎管保留例外行）/
  // canopy 随两卡色域路由（default = 四域全配方〔fan 长带状禾草叶 SDF + 穗
  // 面卡羽穗三色层〕/ foliage = fan 叶域 only 键控兜底）/ canopyDepth 不随卡
  // 分叉（两卡共享深度链——档位随 level 匹配）；
  // customDepthMaterial 通道接线（T009.5 契约通道——合并对账归 3c）
  const { scape, canopy, canopyDepth } = buildMiscanthusMaterials(level, preset);
  return {
    geometry,
    material: [scape, canopy],
    customDepthMaterial: canopyDepth,
  };
}
