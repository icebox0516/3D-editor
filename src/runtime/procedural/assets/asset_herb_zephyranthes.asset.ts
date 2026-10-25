/**
 * runtime/procedural/assets/asset_herb_zephyranthes —— 程序化植物资产：葱兰
 * （葱莲 *Zephyranthes candida* (Lindl.) Herb.〔石蒜科 Amaryllidaceae **四源
 * 一致**〔FRPS 16(1) = FOC Vol.24 = NC State = iNat APG——**项目内新科**首个
 * 「志卷即现代科口径」成员，无 Liliaceae 分置注记〕；葱莲属首例——属内白花
 * 狭线叶端〔检索表第一位；vs 韭莲 *Z. carinata*〔FRPS 用名 *Z. grandiflora*
 * = FOC 判定 illegitimate 的命名分置记档〕粉红花长管 1-2.5cm 宽扁叶 6-8mm
 * 四判据域外 + 「风雨兰」商品混称域防混入〕），T015.5 地被/草本族**第五成员
 * ——轻轨常轨第三例（D46：Baseline + herbFamilyHarness 就位消费）+
 * HerbShapeProfile 转正定稿后纯消费第三例**（23 字段全锚点零缺口——四谱位
 * 承重：**单葶单花着生谱族内新端**〔solitary 1 花/葶——iris 1-2 ∥ hem 总状
 * 7 ∥ hosta 总状多花 ∥ oph 果序 ∥ zeph 单花端〕+ 近等高-微高出葶高域
 * 〔0.78-1.00×h——iris 近等高带偏上端变体〕+ 裸葶 caulineLeafCount 0 谱位
 * 第三例 + 纯总状 branchCount 0 零值谱位第四例）+ **白花单生葶顶语言位**
 * （观花资产 default 盛花身份卡——白花第二例〔hosta 首例后〕：朵级真比例
 * 第十例 + 单朵卡心锚定修第十资产〔014.10R〕+ **开幅态零承诺**〔无
 * bloomOpenCount 二态门——单花持续 2-3 天无开合律，iris 同判〕）+ 褐红
 * 总苞卡（族内首个非绿苞片色锚）+ 卡序 default 盛花 ∥ foliage 纯叶（葶系统
 * 全链路由关闭型第五例）+ 半常绿双卡（Semi-evergreen [8]——**foliage 卡
 * 全年有效**〔Zones 7-10 暖地带常绿——vs hosta 落叶冬枯；冷地起球域外〕）。
 * 入口契约组织方法复制自 asset_herb_hosta / asset_herb_ophiopogon（同构：
 * morphSeed → slot → profile 路由 + preset 尾参路由 + presetSplitsGeometry
 * 卡内容分源 + LOD 三档透传 + customDepthMaterial 通道 + 资产模块头账目
 * 口径），几何/结构语言见 ./tree/zephyranthes/zephyranthesGeometry 模块头
 * （Step 3a 交付——草本第四参考系近等高单葶单花变体的几何落地）。消费造型
 * 档路缘地被中龄密丛盛花个体 ≈0.22m〔园艺典型带 [0.15, 0.30]m——NC State
 * Dimensions 0.5-1 ft Verified 单源；**族内体量第二小端成员**：与麦冬 0.15-
 * 0.30 同带并列；近等高带：葶 0.78-1.00×h 与拱折叶顶共构包络上沿；M3 机位
 * 消费不新开（0.2m 主体 ×~7 ≈ 1.4m < M3 3m——密丛毯观感 oph 同判 + 近帧
 * 1m 地被变体〔白花开幅 4-5cm @1m ≈90px 大花端可辨——vs oph 果级 15px
 * 的花径回摆；VIEW_TARGET_Y ≈0.15m 域中值候选归 3c 实测定档〕〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32
 * (params.seed) 驱动全部 fan 位/叶位/葶位/总苞位/花位候选随机量（**rng
 * 消费顺序即契约**：同 seed 逐位同结果；**双卡 × 三档六组合 rng 消费恒等
 * 214**〔slot-0 真流闭包实测——骨架全程不读 preset + 档位只改发射 + 葶
 * 分配互素步进错位选取零 rng + 花位/总苞位零 rng 派生〔本资产新增消费位
 * ——开幅态无人口门零分支，bloomOpenCount 门类整类 absence〕，
 * zephyranthesShapeProfile 模块头设计①②③④〕，结构计数类跨槽恒等 ⇒
 * 8 槽 × 双卡 × 三档 48 组合逐位恒等 214——Slots 分件锁），几何生成全部
 * 在 ./tree/zephyranthes/zephyranthesGeometry（鳞茎分生密丛 fan 发射 +
 * 细线肉质叶微弯拱垂映射〔oph 曲线族增益同值、幅度域上移半档〕+ 近等高
 * 葶阵最简拓扑〔radial 4 × segs 3〕+ 葶顶总苞/单花位 + 四域卡组 + LOD
 * 发射计划 + minY 精确贴地）；全部数值依据 docs/research/
 * zephyranthes-reference.md Spec **@1.0**（2026-10-26 落盘——主代理 D38
 * 终审 PASS 零修正；开工校验一致），逐字段注释见 ./tree/zephyranthes/
 * zephyranthesShapeProfile（Step 2 交付——**该文件只读**）。形态参数类型 =
 * 草本家族契约 ./tree/herb/herbShapeProfile（HerbShapeProfile 转正定稿
 * ——本资产 = 第五真实消费者：两扁平组 + scape 嵌套组全字段消费零增删）。
 * build 内做 morphSeed → slot → profile 路由（profileForSeed O(8) 纯查表
 * ，非槽种子回落 slot-0——公共签名不变，不扩 ProceduralBuild）。
 * params.seed 缺省回落 slot-0 锚点 morphSeed（morphSeedOf
 * ('asset_herb_zephyranthes', 0)——与 ProceduralSourceCache 传入值逐位
 * 一致：无参路径 = 缓存路径 = 同一棵锚点株）。尺度参照真实草本：**消费
 * 主窗 0.17-0.36m 涌现高 × 等径-偏窄密丛**（config 域全槽 ⊆ 园艺带
 * [0.15, 0.30]m × 近直立微弯叶顶 1.09-1.28×株高涌现〔极端配对上探记档
 * ——同 iris/oph「域内现实」口径，锚点槽 0.224 ⊂ 15-30cm 主窗〕）；8 槽
 * 实测涌现带〔双卡合读，High 档，Step 3a 探针 2026-10-26〕高 **0.166-
 * 0.363m** / 宽 **0.122-0.280m** / **w/h 0.594-0.924**（**等径-偏窄主锚
 * 读向**：全槽 ⊂ 族带 [0.53, 1.235] 不越界无需例外记档——slot-6 密聚端
 * 0.594 低沿 / slot-2 疏密上端 0.924 高沿；fanBaseRadius 0.28 密聚端主导
 * 物理结构涌现）；原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/zephyranthes/
 * zephyranthesMaterials——3b 并行交付 buildZephyranthesMaterials(level,
 * preset) 单入口三件套 { scape; canopy; canopyDepth }〔冻结签名——iris/
 * hemerocallis/ophiopogon/hosta buildXxxMaterials 同构；**3a/3b 合并对账
 * 归主代理收口**〕+ 色锚单源 ZEPHYRANTHES_PRESET_COLOR_ANCHORS **在
 * profile**〔Step 2 冻结 **8 键**：leaf/scape/involucrumRed/flowerWhite
 * 四器官色 + budBlush/antherOrange 两色层 + crownBlossom/crownFoliage 冠
 * 双行——观花白系资产增层位（白花主体单键 + 外晕/药点两色层键）；3b/
 * 注册面/3c CROWN_PRESETS import 消费，本表 swatch 自该导出零手写十六
 * 进制〕）；按 uv v 域四域分流〔阈值 3.0/6.0/7.0 族先例同构——单源
 * zephyranthesGeometry ZEPHYRANTHES_CARD_V_DOMAINS（3b 侧 import 消费
 * re-export——测试锁两侧逐位相等）〕：
 *      0 葶管（葶管 6——branchCount 0 无侧枝管；default 侧；foliage 管组
 *        空〔葶系统全链关闭，组仍在 count 0——D15〕）——scape 件：葶绿
 *        单色（纤细中空膜质管单色直读；scape 件不随卡）
 *      1 冠卡（fan 细线形近圆柱叶卡 25 + **褐红总苞蕾鞘卡 6** + **白花单生
 *        星状碟形卡 6**〔default〕）——canopy 件：叶 SDF（**细线形偏宽端
 *        aspect 60-100 + terete 近圆柱截面差分**——oph 极窄端 SDF 谱位第
 *        二数据点直接承接三差分 + 亮绿第五绿 + 背光透射）+ 总苞 SDF（褐红
 *        蕾鞘管 + 顶 2 裂）+ 花卡 SDF（**星状碟形新式第十四式**：cos6θ 六瓣
 *        场〔lagerstroemia z⁶ 正确链复制〕+ 披针片 pow 档 + 纯白银白〔014.
 *        10R 白短波吸收修第二强制消费〕+ 蕾外粉晕色层 + 橙药点层 + 单朵
 *        卡心锚 s_c）+ 风动（草本三档参数档——肉质细叶刚度较高偏小端候选 +
 *        细中空葶；树高锚 heightDomain 涌现值同源——3b）——全归 3b SDF 域。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（管 0 / 卡 1，D15
 *      免组膨胀）；卡影裁切深度材质走 InstanceSource 契约通道
 *      customDepthMaterial（T009.5 立契）：build 返回三件套的 canopyDepth
 *      件（档位匹配；不随卡分叉——两卡共享深度链，SDF alpha 与表面材质
 *      共享同一 GLSL 字符串——shadow-visual-sop §1.4；GLSL 同源字符串归
 *      3b——几何/入口侧只透传引用）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡
 *      随机 fan 叶/总苞 ∈ [0,1) 同卡 6 顶点同值；**花卡 = 卡心锚 s_c
 *      signed 同值双消费**〔014.10R 单朵卡心锚定第十资产〕；管组恒 0）、
 *      aBend（风动摆幅权重，卡内根→尖非降；管组恒 0）；aSeed = 实例级
 *      个体相位（Runtime/D20.4 注入，几何零提供）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：
 *      preset 进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类
 *      池键原生支持）；**default/foliage 两卡 geometry 不同**（default =
 *      葶系统全链保留〔葶管 6 + 总苞 6 + 6 花位白花星状碟形卡〕vs foliage
 *      = 葶系统全链路由关闭〔fan 叶卡 25 恒全——半常绿暖地叶丛持存结构，
 *      **foliage 卡全年有效** vs hosta 落叶冬枯〕——卡内容分源；**葶系统
 *      全链路由关闭型第五例**：对账不变量 default.卡面 37 = foliage.卡面
 *      25 + 葶系统卡面 12〔总苞 6 + 花 6〕——**双卡总面互异型**〔default
 *      218 vs foliage 50——iris 502/70 ∥ hem 1470/126 ∥ oph 400/160 ∥
 *      hosta 462/32 同型第五例〕），ProceduralSourceCache 读
 *      presetSplitsGeometry 令共享键含卡段（跨卡零共享）；Renderer
 *      resolvePoolKey 池键本含卡段无需消费。散布路径 provideSource 不携
 *      preset → 散布实例恒 default 卡（族先例同款记档——非阻塞：default
 *      = 盛花白点绿毯正是观花地被散布背景主用例〔散布链恒 default〕）。
 *      **Low 侧亦互异**：default = 葶管 144 + 叶壳 20 + 花面壳 12（**褐红
 *      总苞不烘焙**——蕾鞘绿件归葶区近读〔hem/hosta 大苞同判〕；白花层
 *      远读 = 花面壳全量承载——单花端 6 花 ×2 面预算记档）vs foliage =
 *      叶壳 only 20——管组人口差 + 花面壳的 Low 侧身份轴（观花资产 Low
 *      双卡几何互异草本第五例）。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行
 *      均 import profile 侧 ZEPHYRANTHES_PRESET_COLOR_ANCHORS 消费〔单源在
 *      profile〕，色值零双写零手写十六进制）**：default = 盛花·白花葶点阵
 *      （**#79c187** = crownBlossom 白花点阵 × 亮绿丝丛远距混相 (121,193,
 *      135)——6 花位 × 开幅 4.5cm on ~0.22m 等径丛的顶视盖度 ~20-25% 读向
 *      〔白花点阵 = 远读身份主锚 Spec §7「路缘白点绿带」〕；**crownBlossom
 *      白花键第三例**〔gardenia → hosta 后〕——键级计数对账归 3c 实数回填）
 *      / foliage = 纯叶·亮绿丝丛毯（**#63c47c** = crownFoliage 叶亮绿锚
 *      远距提亮派生端 (99,196,124)——族内绿通道主导最强鲜亮端；**foliage
 *      卡全年有效**〔Semi-evergreen 暖地带常绿 [8]〕；无 autumn/winter 键
 *      〔半常绿 + 花身份资产键控无先例 ⇒ presetSplitsGeometry 季相人口
 *      不触发〕；**冠变管不变**：两卡 fan 叶/骨架相同渲）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存
 *      会 dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本
 *      资产不表达）：果（三判据否决第二十一例——蒴果近球形 1.2cm 记档
 *      Constraints + 剪花惯例第二例〔"cut the flowers back at the base"
 *      [8]〕）、鳞茎与颈部（地下不可见双判定——族内地下器官第三例：根状茎
 *      /块根/鳞茎三型集齐记档；丛簇扩展机制以 fanCount + fanBaseRadius
 *      密聚消费承载）、雄蕊细丝/花柱柱头（内藏亚毫米——药点层归 3b 色层
 *      〔antherOrange 键〕非独立几何件）、近喉小鳞片（亚像素——弱表达位
 *      absence 记档归 3b）、芳香（全源无声弱证记档不建模——hosta 芳香四源
 *      的对位）、韭莲（粉红花 + 长管 1-2.5cm + 宽扁叶 6-8mm + 夏秋花四判据
 *      域外 [5][6]——「风雨兰」商品混称域防混入）与属内品种系谱（粉/黄/
 *      重瓣域）域外记档归族门变体线（iris f. alba 判例链第六例）——详见
 *      zephyranthesShapeProfile 模块头。
 * LOD（T015.5 三档交付，家族方法复制 + 葱兰差分④）：build 透传
 *      params.level（缺省 'high'——旧无参路径逐位不变）到几何与三件套
 *      材质工厂；三档同 rng 流同 fan/葶系统决策（档间不变量、发射计划见
 *      zephyranthesGeometry 模块头；**Mid 非花卡奇偶位掩码 + 花卡 6 全量**
 *      〔观花资产判例——iris/hem/hosta「花卡不掩码」第三例同构〕+ **管
 *      拓扑不降 × 三档**〔Mid 198 已越下界降管无预算对价 + Low full 站点
 *      ——band 地板判定制：隔站抽稀 128 < 族带下界 130 违约 + 最简拓扑
 *      剪影连续双否决，oph 同判第二例〕；**Low = per fan 交叉双竖壳卡 +
 *      花面壳全量 6 + 褐红总苞不烘焙**——观花资产 Low 双卡几何互异草本
 *      第五例〔管组人口差 + 花面壳〕）；levels 声明三档（D27 首版最小化
 *      [{id}]——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算实测记档（预算制 D19.8——lod-spec §5.2 草本行消费，Step 3a
 *      探针 2026-10-26 实测，8 槽 × 3 档 × 双卡 48 组合逐组合同值〔结构
 *      计数类跨槽恒等〕）：**High default 218 ⊂ ≤ 2000 带内**（卡面 37×2
 *      = 74〔fan 25 + 总苞 6 + 花 6〕+ 管面 6×24 = 144——**单花端最简器官
 *      账目**：密丛 25 卡 × 双面 50 + 最简管面 144〔vs Step 1 预估 300-500
 *      下沿下探的预判印证——oph「vs 预估 600-900 下探至 400」同型记档〕）；
 *      **Mid default 198 结构性越 Mid 下界 400**（fan 15 掩码 + 总苞 6 全量
 *      + 花 6 全量 ×2 + 管 144 不降——细卡构型〔小体量 + 细线叶 + 最简管
 *      拓扑 + 单花端最简账目〕的结构性结果非密度缺陷，bandPolicy 按卡分
 *      measured-only 记档〔Step 1 裁定 7 预授权第三型——oph 第一 / hosta
 *      第二后〕）；**Low default 176 ⊆ [130, 300] 带内**（管 full 站点
 *      144 + 叶壳 5×2×2 = 20 + 花面壳 6×2 = 12）；**foliage 50/30/20 全越
 *      Mid/Low 下界**（葶系统全链关闭的结构性结果——iris/hem/oph/hosta
 *      同型第五例 measured-only 记档）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildZephyranthesGeometry } from '../tree/zephyranthes/zephyranthesGeometry';
import { ZEPHYRANTHES_PRESET_COLOR_ANCHORS, ZEPHYRANTHES_SHAPE_PROFILES } from '../tree/zephyranthes/zephyranthesShapeProfile';
import type { ZephyranthesCardPresetId } from '../tree/zephyranthes/zephyranthesShapeProfile';
// 3b 交付（park-shader-agent Step 3b——并行已落盘）：buildZephyranthesMaterials
// (level, preset) → { scape; canopy; canopyDepth } 单入口三件套（iris/
// hemerocallis/ophiopogon/hosta buildXxxMaterials 同构冻结签名）+ 色锚单源
// ZEPHYRANTHES_PRESET_COLOR_ANCHORS 在 profile（Step 2 冻结 8 键——本文件
// swatch 同源消费）+ 四域 v 域常量 ZEPHYRANTHES_CARD_V_DOMAINS 与花卡宽
// ZEPHYRANTHES_FLOWER_CARD_W_MID 0.054（**冻结接口 1/2：3a zephyranthes
// Geometry 侧单源导出 → 3b import/re-export 消费 → 测试锁两侧逐位相等**
// ——合并对账位①②，单源方向 = 3a 几何侧）
import { buildZephyranthesMaterials } from '../tree/zephyranthes/zephyranthesMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crownBlossom 盛花白花葶点阵混相身份卡 / foliage = ANCHORS.crownFoliage
 *  纯叶亮绿丝丛毯〔CROWN_PRESETS foliage 行同源——3c 接线经同一导出〕） */
const ZEPHYRANTHES_PRESET_SWATCH = {
  /** default 盛花·白花葶点阵（= 锚 crownBlossom #79c187——白花点阵 × 亮绿
   *  丝丛远距混相身份端；profile 单源；观花资产 default 即身份卡〔散布链恒
   *  default〕；**crownBlossom 白花键第三例**〔gardenia → hosta 后〕——
   *  3c 键级计数对账实数回填承载位） */
  default: ZEPHYRANTHES_PRESET_COLOR_ANCHORS.crownBlossom,
  /** foliage 纯叶·亮绿丝丛毯（= 锚 crownFoliage #63c47c——叶亮绿锚远距
   *  提亮派生端；profile 单源；叶色两卡同源——营养株/幼丛/非花期叶毯读向
   *  〔**半常绿——foliage 卡全年有效**：Zones 7-10 暖地带常绿 [8]，vs
   *  hosta 落叶冬枯；冷地起球域外记档〕；CROWN_PRESETS foliage 行同源） */
  foliage: ZEPHYRANTHES_PRESET_COLOR_ANCHORS.crownFoliage,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_herb_zephyranthes',
  name: '葱莲',
  category: 'plant',
  tags: ['植物', '草本', '葱莲', '葱兰', '玉帘', '葱莲属', '石蒜科', 'Amaryllidaceae', '观花', '白花', '秋花', '半常绿', '地被', '路缘', '密丛', '细线叶', 'fan', 'herb', 'zephyranthes', 'rain lily', '白点绿带'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T015.5 八槽形态向量——体量 × 叶:花层比例 × 疏密三差异轴，近等高单葶单花谱系）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 218, // 实数 = slot-0 锚点 High 档 default 结构计数（卡面 37×2 = 74 + 管面 6×24 = 144——Step 3a 探针 2026-10-26 实测；多档起声明面取细模档）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（iris/hemerocallis/ophiopogon/hosta 同构通道——canopy
  // 链 High → Mid → Canopy → Culled；葱莲 ~0.2m 主体 ×~7 ≈ 1.4m < M3 3m 现有档
  // （密丛毯观感 oph 同判 + 近帧 1m 地被变体〔白花开幅 4-5cm @1m ≈90px 大花端
  // 可辨〕）；canopy 源由 CanopySourceCache 经 broadleafCanopyProxy 工厂提供
  // （fan 场簇表 = buildZephyranthesGeometry stats.clusters〔BroadleafCluster
  // StatsRecord 同构——跨档/跨卡恒等〕；物种表/CROWN_PRESETS 增行归 3c 注册面
  // ——本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'herb' }, // herb family 第五消费者（地被/草本族第五成员——轻轨常轨第三例；注册面计数对账归 3c）
  // 色卡（T015.5 两卡——裁定 6：default 身份卡〔盛花白花葶点阵——观花资产
  // 散布恒 default 即盛花〕+ foliage 纯叶亮绿丝丛毯〔T024 'foliage' id 域
  // 消费者语义位；**半常绿——foliage 卡全年有效**——暖地带常绿，vs hosta
  // 落叶非全年〕；无 autumn/winter〔半常绿 + 花身份资产键控无先例 ⇒ 季相
  // 新增人口不触发〕、无变体卡〔韭莲粉花端 + 属内品种系谱粉/黄/重瓣域域外
  // 记档归族门变体线——iris f. alba 判例链第六例〕；swatch 两处同源：default
  // = ANCHORS.crownBlossom / foliage = ANCHORS.crownFoliage——零手写十六
  // 进制；**冠变管不变**：两卡 fan 叶/骨架相同渲）
  presets: [
    { id: 'default', label: '盛花·白花葶点阵', swatch: hexOf(ZEPHYRANTHES_PRESET_SWATCH.default) },
    { id: 'foliage', label: '纯叶·亮绿丝丛毯', swatch: hexOf(ZEPHYRANTHES_PRESET_SWATCH.foliage) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——葶系统全链路由关闭型第五例
  // 〔iris 首例 ∥ hemerocallis 第二 ∥ ophiopogon 第三 ∥ hosta 第四〕，仅此
  // 一处）：default/foliage 两卡 geometry 不同（default 葶系统全链保留 vs
  // foliage 葶系统全链路由关闭——卡内容分源；**总面互异型**：default 218 vs
  // foliage 50 的结构性差分；**Low 侧亦互异**：default 葶管 144 + 叶壳 +
  // 花面壳 12 vs foliage 叶壳 only 20——管组人口差 + 花面壳的 Low 侧身份轴）
  // ——ProceduralSourceCache 读本字段令共享键含卡段（跨卡零共享）；Renderer
  // resolvePoolKey 池键本含卡段无需消费。散布路径 provideSource 不携
  // preset → 散布实例恒 default 卡（族先例同款记档——非阻塞）
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**Step 3a 探针实测 2026-10-26：h 0.166-0.363
    // / w 0.122-0.280**——双卡合读〔近等高带：葶顶与拱折叶顶共构包络上沿——
    // 近直立微弯叶顶 1.09-1.28×株高涌现〕；外沿取整对账：min 向下 / max 向上
    // ——0.1664→0.16 / 0.3629→0.37 / 0.1219→0.12 / 0.2803→0.29。物种锚
    // slot-0 default **0.224m 高**（域中值 0.225 的锚点株——路缘地被中龄
    // 密丛盛花个体）；**w/h 0.594-0.924**（等径-偏窄主锚读向：全槽 ⊂ 族带
    // [0.53, 1.235] 不越界无需例外记档——slot-6 密聚端 0.594 / slot-2 疏密
    // 上端 0.924；fanBaseRadius 0.28 密聚端主导）；等径主锚由 clumpWidth
    // Ratio 1.0 包络读向承载，物理冠幅 = fanBaseRadius + fanSpread×FAN_
    // SPREAD_TILT_GAIN 0.62 + fanArch 微弯拱 + 叶长外伸共构）
    heightRange: { min: 0.16, max: 0.37 },
    widthRange: { min: 0.12, max: 0.29 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T015.5 八槽形态向量——iris/hemerocallis/
 * ophiopogon/hosta profileForSeed 同构）：枚举 8 槽 morphSeedOf 逐位比对还原
 * slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）与未填槽
 * 一并回落 slot-0 标准组合（先例前后行为兼容同构）。**不扩展 ProceduralBuild
 * 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return ZEPHYRANTHES_SHAPE_PROFILES[Math.min(slot, ZEPHYRANTHES_SHAPE_PROFILES.length - 1)]!;
  }
  return ZEPHYRANTHES_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（Step 1 裁定 6——观花资产卡序：default = 盛花
  // 白花葶点阵身份卡〔散布链恒 default 即盛花〕）：几何路由 default/foliage
  // 两卡源（foliage = 葶系统全链路由关闭〔结构级〕；ZephyranthesCardPresetId
  // 双值卡位——未知卡 id 回退 default）
  const preset: ZephyranthesCardPresetId = params?.preset === 'foliage' ? 'foliage' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildZephyranthesGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [葶管, 冠卡]——mergeGeometries 层序）：scape 不随卡（两卡
  // 同渲语义〔foliage 几何下管组不存在 = 材质无害多余件——3b 模块头记档〕）/
  // canopy 随两卡色域路由（default = 四域全配方〔fan 细线叶 + 褐红总苞 + 白花
  // 星状碟形卡〕/ foliage = fan 叶域 only 键控兜底——叶色两卡同源）/
  // canopyDepth 不随卡分叉（两卡共享深度链——档位随 level 匹配）；
  // customDepthMaterial 通道接线（T009.5 契约通道——合并对账归 3c）
  const { scape, canopy, canopyDepth } = buildZephyranthesMaterials(level, preset);
  return {
    geometry,
    material: [scape, canopy],
    customDepthMaterial: canopyDepth,
  };
}
