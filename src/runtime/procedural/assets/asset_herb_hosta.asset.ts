/**
 * runtime/procedural/assets/asset_herb_hosta —— 程序化植物资产：玉簪
 * （*Hosta plantaginea* (Lam.) Aschers.〔天门冬科 Asparagaceae〔APG——
 * NC State/iNat 分类链〕/ 百合科 Liliaceae〔FRPS/FOC 系统〕口径分置记档
 * 消费无影响——萱草/麦冬分置先例；玉簪属首例，基原异名 *Hemerocallis
 * plantaginea* Lam. 1789 基原在萱草属的跨属史实记档；品种系谱数千
 * cultivars 蓝灰/黄叶/花叶/皱叶/矮型 + 'Aphrodite' 重瓣与近缘种紫萼组
 * （紫萼/紫玉簪/东北玉簪/白粉玉簪紫花组）域外记档归族门变体线——iris
 * f. alba 判例链第五例〕），T015.4 地被/草本族**第四成员——轻轨常轨
 * 第二例（D46：Baseline + herbFamilyHarness 就位消费）+ HerbShapeProfile
 * 转正定稿后纯消费第二例**（23 字段全锚点零缺口——四谱位承重：宽卵心形
 * 叶形谱第四端〔aspect 1.2-2.0 族内首个近等长宽宽叶端 + 柄叶二段族内
 * 首例 + spiral 叶序〕+ 高出型葶高域第二数据点〔0.85-1.00×h 葶顶恒为
 * 包络顶〕+ 茎生叶回归 caulineLeafCount 2〔vs hem/oph 双零裸葶〕+ 纯总状
 * branchCount 0 第二例）+ **白花夜开盛花语言位**（herb 族白花首例——白花
 * 身份轴沿栀子 014.10 终判跨族承接：014.10R 白短波吸收修 herb 首个强制
 * 消费归 3b + bloomOpenCount 夜开开/蕾二态人口门 20/40 高比端〔vs hem
 * 6/42〕）+ 卡序 default 夜开盛花 ∥ foliage 纯叶（葶系统全链路由关闭型
 * 第四例；卡序反转跨族第十一例·herb 第四例）+ 落叶宿根无 winter/autumn
 * 键（hem 同判第二例——foliage 卡非全年有效注记）。
 * 入口契约组织方法复制自 asset_herb_ophiopogon（同构：morphSeed → slot
 * → profile 路由 + preset 尾参路由 + presetSplitsGeometry 卡内容分源 +
 * LOD 三档透传 + customDepthMaterial 通道 + 资产模块头账目口径），几何/
 * 结构语言见 ./tree/hosta/hostaGeometry 模块头（Step 3a 交付——草本
 * 第四参考系高出型宽叶大丛变体的几何落地）。消费造型档林下荫生中龄中丛
 * 夜开盛花个体 ≈0.59m〔全典型带 0.40-0.80m 含葶——叶丛 30-60 × 葶 40-80
 * 高出 1.5-2.5 的整株涌现带中位段；**族内体量轴第四点：落 iris 0.30-0.45
 * 与 hem 0.90-1.80 之间**；秋花窗 8-10 月族内最晚〔August Lily 互证〕；
 * M3 机位档消费（0.6m 主体 ×~7 ≈ 4.2m 近 M3 端——朵级 10-13cm @M3 ≈
 * 65-70px iris 同判中距可辨不新开；近帧协议 1.5m iris 同判〔大花端〕；
 * VIEW_TARGET_Y ≈0.35m 包络域中值归 3c 实测定档）〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32
 * (params.seed) 驱动全部 fan 位/叶位/葶位/苞节位/花位候选随机量（**rng
 * 消费顺序即契约**：同 seed 逐位同结果；**双卡 × 三档六组合 rng 消费恒等
 * 449**〔slot-0 真流闭包实测——骨架全程不读 preset + 档位只改发射 + 葶
 * 分配互素步进错位选取零 rng + 花位/外苞位 1:1 posHash 零 rng 派生 +
 * 夜开人口门卡内容路由零 rng〔不进 rng 流〕+ 柄叶配比 aLeafRand 派生零
 * rng，hostaShapeProfile 模块头设计①②③④〕，结构计数类跨槽恒等 ⇒
 * 8 槽 × 双卡 × 三档 48 组合逐位恒等 449——Slots 分件锁），几何生成全部
 * 在 ./tree/hosta/hostaGeometry（根状茎丛簇 fan 发射 + 宽卵心形柄叶二段
 * 卡 spiral 莲座 + 高出葶阵〔radial 5 × segs 5〕+ 总状葶轴位序着花 +
 * 四域卡组 + LOD 发射计划 + minY 精确贴地）；全部数值依据
 * docs/research/hosta-reference.md Spec **@1.0**（2026-10-25 落盘——
 * 主代理 D38 终审 PASS 零修正；开工校验一致），逐字段注释见
 * ./tree/hosta/hostaShapeProfile（Step 2 交付——**该文件只读**）。形态
 * 参数类型 = 草本家族契约 ./tree/herb/herbShapeProfile（HerbShapeProfile
 * 转正定稿——本资产 = 第四真实消费者：两扁平组 + scape 嵌套组全字段
 * 消费零增删）。build 内做 morphSeed → slot → profile 路由
 * （profileForSeed O(8) 纯查表，非槽种子回落 slot-0——公共签名不变，
 * 不扩 ProceduralBuild）。params.seed 缺省回落 slot-0 锚点 morphSeed
 * （morphSeedOf('asset_herb_hosta', 0)——与 ProceduralSourceCache 传入值
 * 逐位一致：无参路径 = 缓存路径 = 同一棵锚点株）。尺度参照真实草本：
 * **消费主窗 0.31-0.78m 涌现高（双卡合读——default = 葶顶包络 0.50-0.78
 * ∥ foliage = 纯叶丛 0.31-0.48）× 宽叶丛相宽 0.41-0.87m**（8 槽实测
 * 涌现带〔双卡合读，High 档，Step 3a 探针 2026-10-25〕高 **0.309-0.776m**
 * / 宽 **0.411-0.871m** / **w/h 0.819-1.983**（default 0.819-1.154 ⊂
 * 族带 [0.53, 1.235] 全槽不越界 + foliage 1.115-1.983 纯叶丛宽>高相越
 * 族带上界——recorded-band 预授权记档〔Step 1 裁定 5 + hem foliage
 * 先例同型第二例〕）；等径-宽叶丛相由 clumpWidthRatio 0.68-1.12 包络
 * 读向承载，物理冠幅 = fanBaseRadius + splay + fanArch 拱垂 + 卡宽共构）；
 * 原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/hosta/
 * hostaMaterials——3b 并行交付 buildHostaMaterials(level, preset) 单入口
 * 三件套 { scape; canopy; canopyDepth }〔冻结签名——iris/hemerocallis/
 * ophiopogon buildXxxMaterials 同构；**3a/3b 合并对账归主代理收口**〕+
 * 色锚单源 HOSTA_PRESET_COLOR_ANCHORS **在 profile**〔Step 2 冻结
 * **6 键**：leaf/scape/bract/flowerWhite 四器官色 + crownBlossom/
 * crownFoliage 冠双行——观花白系资产键面裁减位（白花单键 + 无蕊色键：
 * 雄蕊内藏不建模）；3b/注册面/3c CROWN_PRESETS import 消费，本表
 * swatch 自该导出零手写十六进制〕）；按 uv v 域四域分流〔阈值 3.0/
 * 6.0/7.0 族先例同构——3a hostaGeometry HOSTA_CARD_V_DOMAINS 与 3b
 * hostaMaterials 侧同值导出逐位一致（合并对账位①——单源方向归主代理
 * 裁定，测试锁两侧逐位相等）〕：
 *      0 葶管（葶管 5——branchCount 0 无侧枝管；default 侧；foliage 管组
 *        空〔葶系统全链关闭，组仍在 count 0——D15〕）——scape 件：葶绿
 *        单色（细圆截面光滑单轴单色直读；scape 件不随卡）
 *      1 冠卡（fan 宽卵心形柄叶二段卡 16 + 茎生叶苞片状小卡 10 + 外苞
 *        大型绿苞卡 40 + **夜开开/蕾二态白花卡 40**〔default〕）——
 *        canopy 件：叶 SDF（**宽卵心形新语言位第四端**：aspect 1.2-2.0
 *        近等长宽 + 心形基内凹 + 近渐尖端 + 弧形平行脉首例 + 柄叶两段
 *        分位 hostaPetioleRatioOf + 亮绿-莱姆绿光泽调 + 背光透射）+
 *        花卡 SDF（**长管骤扩钟式新式第十三式候选**：下半窄管 40-55% +
 *        上半骤扩钟 6 裂合生 + 纯白蜡质〔**014.10R 白短波吸收修 herb
 *        首个强制消费**〕+ 开/蕾二态 + 单朵卡心锚定 s_c）+ 风动（草本
 *        三档——大而薄心形叶 + 高葶受风面积族内最大候选；树高锚
 *        heightDomain 涌现值同源——3b）——全归 3b SDF 域。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（管 0 / 卡 1，
 *      D15 免组膨胀）；卡影裁切深度材质走 InstanceSource 契约通道
 *      customDepthMaterial（T009.5 立契）：build 返回三件套的 canopyDepth
 *      件（档位匹配；不随卡分叉——两卡共享深度链，SDF alpha 与表面材质
 *      共享同一 GLSL 字符串——shadow-visual-sop §1.4；GLSL 同源字符串归
 *      3b——几何/入口侧只透传引用）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡
 *      随机 fan 叶/茎生叶/外苞 ∈ [0,1) 同卡 6 顶点同值；**fan 叶卡兼柄叶
 *      配比派生源**〔hostaPetioleRatioOf——几何卡全长与 3b SDF 分位同式
 *      单源〕；花卡 = 卡心锚 s_c signed 同值双消费〔014.10R 单朵卡心锚定
 *      第九资产〕；管组恒 0）、aBend（风动摆幅权重，卡内根→尖非降；
 *      管组恒 0）；aSeed = 实例级个体相位（Runtime/D20.4 注入，几何零
 *      提供）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：
 *      preset 进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类
 *      池键原生支持）；**default/foliage 两卡 geometry 不同**（default =
 *      葶系统全链保留〔葶管 5 + 茎生叶 10 + 外苞 40 + 40 花位夜开开/蕾
 *      二态白花卡〕vs foliage = 葶系统全链路由关闭〔fan 叶卡 16 恒全——
 *      生长季叶丛持存结构，营养株/幼丛/花后态读向；**落叶宿根——foliage
 *      卡非全年有效**〔Foliage: Spring, Summer, and Fall 不含冬 [7]——
 *      vs 鸢尾/麦冬常绿〕〕——卡内容分源；**葶系统全链路由关闭型第四
 *      例**：对账不变量 default.卡面 106 = foliage.卡面 16 + 葶系统卡面
 *      90〔茎生叶 10 + 外苞 40 + 花 40〕——**双卡总面互异型**〔default
 *      462 vs foliage 32——iris 502/70 ∥ hem 1470/126 ∥ oph 400/160
 *      同型第四例〕），ProceduralSourceCache 读 presetSplitsGeometry 令
 *      共享键含卡段（跨卡零共享）；Renderer resolvePoolKey 池键本含卡段
 *      无需消费。散布路径 provideSource 不携 preset → 散布实例恒 default
 *      卡（族先例同款记档——非阻塞：default = 夜开盛花白花高出层正是
 *      观花地被散布背景主用例〔散布链恒 default〕）。**Low 侧亦互异**：
 *      default = 葶管 120 + 叶壳 16 + 花面壳 80（**大苞绿件不烘焙**——
 *      绿件归葶区近读〔hem 同判〕；白花层远读 = 花面壳全量承载）vs
 *      foliage = 叶壳 only 16——管组人口差的 Low 侧身份轴（观花资产 Low
 *      双卡几何互异草本第四例）。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行
 *      均 import profile 侧 HOSTA_PRESET_COLOR_ANCHORS 消费〔单源在
 *      profile〕，色值零双写零手写十六进制）**：default = 夜开盛花·白花
 *      高出层（**#bdd28a** = crownBlossom 白花 × 亮绿宽叶丛远距混相
 *      (189,210,138)——40 花位 20 开白花 on 高出葶阵〔葶 0.85-1.00×h
 *      高出层独占包络上半〕+ 亮绿宽叶基座的花盖度高位读向；灰绿白混相
 *      远读〔暗背景林下白花高出层 = 远中距最强识别特征，Spec §7〕；
 *      **crownBlossom 白花键第二例**〔gardenia 首例后首个消费者〕——
 *      键级计数对账归 3c 实数回填）/ foliage = 纯叶·亮绿宽叶丛
 *      （**#add158** = crownFoliage 叶莱姆绿锚远距提亮派生端 (173,209,88)
 *      ——G−R = 36 绿主相 + R−B = 85 族内最黄尾 + luma ≈ 184 族内最亮
 *      冠色；营养株/幼丛/花后态读向〔**落叶宿根非全年有效**——冬季枯相
 *      Constraints 记档，vs 鸢尾/麦冬常绿〕；无 autumn/winter 键〔落叶 +
 *      花身份资产键控无先例 ⇒ presetSplitsGeometry 季相人口不触发〕；
 *      **冠变管不变**：两卡 fan 叶/骨架相同渲）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存
 *      会 dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、
 *      本资产不表达）：果（三判据否决第二十例——NC State 果字段无 Showy
 *      + 观花资产白花主语境 + 剪葶惯例园艺消费态果少见〔"stems be cut
 *      off" 直句〕；蒴果 6×1cm 记档 Constraints）、内苞片（"very small"
 *      亚像素——每花 2 苞之外苞 1:1 建账）、根状茎（粗厚 1.5-3cm 地下
 *      ——地上不可见双判定，丛簇扩展机制以 fanCount 消费承载，族共识）、
 *      雄蕊/花柱细节（内藏近等长 + 基部 15-20mm 贴生管内——管内不外露
 *      亚像素）、弧形脉肋凸（「具弧形脉」无显著肋凸——SDF 载波归 3b
 *      弱表达）、微波状缘（margin slightly undulate 单句——消费距离
 *      不可见不进几何，缘载波归 3b 若需）、quilted 绗缝面（近景弱锚归
 *      3b）、香味维度（芳香四源记档不建模——gardenia 同判）、当日昼合
 *      萎蔫态（单帧夜开盛花态承诺）、品种系谱 + 近缘种紫萼组（域外记档
 *      归族门变体线）——详见 hostaShapeProfile 模块头。
 * LOD（T015.4 三档交付，家族方法复制 + 玉簪差分④）：build 透传
 *      params.level（缺省 'high'——旧无参路径逐位不变）到几何与三件套
 *      材质工厂；三档同 rng 流同 fan/葶系统决策（档间不变量、发射计划见
 *      hostaGeometry 模块头；**Mid 非花卡奇偶位掩码 + 花卡 40 全量**
 *      〔观花资产判例——iris/hem「花卡不掩码」第三例〕+ **管拓扑不降**
 *      〔iris/oph 同判〕；**Low = per fan 交叉双竖壳卡 + 花面壳全量 40
 *      + 管降档 radial 4 × 隔站 2**〔vs oph Low 全站点的体量差分——5
 *      高葶 250 管面占 High 462 的 54% 主导〕）；levels 声明三档（D27
 *      首版最小化 [{id}]——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算实测记档（预算制 D19.8——lod-spec §5.2 草本行消费，Step 3a
 *      探针 2026-10-25 实测，8 槽 × 3 档 × 双卡 48 组合逐组合同值〔结构
 *      计数类跨槽恒等〕）：**High default 462 ⊂ ≤ 2000 带内**（卡面
 *      106×2 = 212〔fan 16 + 茎生叶 10 + 外苞 40 + 花 40〕+ 管面 5×50
 *      = 250——**少叶大卡构型真实面数需求低**：16 大卡 × 双面 32 +
 *      高葶管面 250 主导〔vs Step 1 预估 400-700 带内〕）；**Mid default
 *      396 结构性越 Mid 下界 400**（fan 8 + 茎生叶 5 + 苞 20 掩码 + 花
 *      40 全量 ×2 + 管 250 不降——少叶构型的结构性结果非密度缺陷，
 *      bandPolicy 按卡分 measured-only 记档〔Step 1 裁定 7 预授权——oph
 *      default Mid 300 同判第二型第二例〕）；**Low default 216 ⊆
 *      [130, 300] 带内**（叶壳 4×2×2 = 16 + 花面壳 40×2 = 80 + 管
 *      radial 4 × 隔站 2 = 120）；**foliage 32/16/16 全越 Mid/Low 下界**
 *      （葶系统全链关闭的结构性结果——iris/hem/oph 同型第四例
 *      measured-only 记档）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildHostaGeometry } from '../tree/hosta/hostaGeometry';
import { HOSTA_PRESET_COLOR_ANCHORS, HOSTA_SHAPE_PROFILES } from '../tree/hosta/hostaShapeProfile';
import type { HostaCardPresetId } from '../tree/hosta/hostaShapeProfile';
// 3b 交付（park-shader-agent Step 3b——并行已落盘）：buildHostaMaterials
// (level, preset) → { scape; canopy; canopyDepth } 单入口三件套（iris/
// hemerocallis/ophiopogon buildXxxMaterials 同构冻结签名）+ 色锚单源
// HOSTA_PRESET_COLOR_ANCHORS 在 profile（Step 2 冻结 6 键——本文件
// swatch 同源消费）+ 四域 v 域常量与花卡宽 HOSTA_FLOWER_CARD_W_MID
// 0.135（3b 侧同值导出——**合并对账位①②：3a hostaGeometry 侧同值导出，
// 测试锁两侧逐位相等；单源方向归主代理裁定**）
import { buildHostaMaterials } from '../tree/hosta/hostaMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crownBlossom 夜开盛花白花高出层混相身份卡 / foliage = ANCHORS.
 *  crownFoliage 纯叶亮绿宽叶丛〔CROWN_PRESETS foliage 行同源——3c 接线
 *  经同一导出〕） */
const HOSTA_PRESET_SWATCH = {
  /** default 夜开盛花·白花高出层（= 锚 crownBlossom #bdd28a——白花 × 亮绿
   *  宽叶丛远距混相身份端；profile 单源；观花资产 default 即身份卡〔散布链
   *  恒 default〕；**crownBlossom 白花键第二例**〔gardenia 首例后首个消费
   *  者〕——3c 键级计数对账实数回填承载位） */
  default: HOSTA_PRESET_COLOR_ANCHORS.crownBlossom,
  /** foliage 纯叶·亮绿宽叶丛（= 锚 crownFoliage #add158——叶莱姆绿锚远距
   *  提亮派生端；profile 单源；叶色两卡同源——营养株/幼丛/花后态读向
   *  〔**落叶宿根非全年有效**——冬季枯相 Constraints 记档〕；CROWN_PRESETS
   *  foliage 行同源） */
  foliage: HOSTA_PRESET_COLOR_ANCHORS.crownFoliage,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_herb_hosta',
  name: '玉簪',
  category: 'plant',
  tags: ['植物', '草本', '玉簪', '玉簪属', '天门冬科', 'Asparagaceae', '观花', '白花', '夜开', '芳香', '秋花', '落叶宿根', '地被', '林下', '耐荫', '宽叶', 'fan', 'herb', 'hosta', 'plantain lily', 'August lily'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T015.4 八槽形态向量——体量 × 叶:花层比例 × 疏密三差异轴，高出型宽叶大丛谱系）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 462, // 实数 = slot-0 锚点 High 档 default 结构计数（卡面 106×2 = 212 + 管面 5×50 = 250——Step 3a 探针 2026-10-25 实测；多档起声明面取细模档）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（iris/hemerocallis/ophiopogon 同构通道——canopy 链
  // High → Mid → Canopy → Culled；hosta ~0.6m 主体 ×~7 ≈ 4.2m 近 M3 3m 端
  // （大花端 iris 同判中距可辨不新开档）；canopy 源由 CanopySourceCache 经
  // broadleafCanopyProxy 工厂提供（fan 场簇表 = buildHostaGeometry
  // stats.clusters〔BroadleafClusterStatsRecord 同构——跨档/跨卡恒等〕；
  // 物种表/CROWN_PRESETS 增行归 3c 注册面——本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'herb' }, // herb family 第四消费者（地被/草本族第四成员——轻轨常轨第二例；注册面计数对账归 3c）
  // 色卡（T015.4 两卡——裁定 6：default 身份卡〔夜开盛花白花高出层——观花
  // 资产散布恒 default 即盛花〕+ foliage 纯叶亮绿宽叶丛〔T024 'foliage' id
  // 域消费者语义位；**落叶宿根非全年有效**——冬季枯相 Constraints 记档〕；
  // 无 autumn/winter〔落叶 + 花身份资产键控无先例 ⇒ 季相新增人口不触发〕、
  // 无变体卡〔品种系谱数千 cultivars + 近缘种紫萼组域外记档归族门变体线
  // ——iris f. alba 判例链第五例〕；swatch 两处同源：default = ANCHORS.
  // crownBlossom / foliage = ANCHORS.crownFoliage——零手写十六进制；
  // **冠变管不变**：两卡 fan 叶/骨架相同渲）
  presets: [
    { id: 'default', label: '夜开盛花·白花高出层', swatch: hexOf(HOSTA_PRESET_SWATCH.default) },
    { id: 'foliage', label: '纯叶·亮绿宽叶丛', swatch: hexOf(HOSTA_PRESET_SWATCH.foliage) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——葶系统全链路由关闭型第四例
  // 〔iris 首例 ∥ hemerocallis 第二 ∥ ophiopogon 第三〕，仅此一处）：
  // default/foliage 两卡 geometry 不同（default 葶系统全链保留 vs foliage
  // 葶系统全链路由关闭——卡内容分源；**总面互异型**：default 462 vs
  // foliage 32 的结构性差分；**Low 侧亦互异**：default 葶管 120 + 叶壳 +
  // 花面壳 80 vs foliage 叶壳 only 16——管组人口差的 Low 侧身份轴）——
  // ProceduralSourceCache 读本字段令共享键含卡段（跨卡零共享）；Renderer
  // resolvePoolKey 池键本含卡段无需消费。散布路径 provideSource 不携
  // preset → 散布实例恒 default 卡（族先例同款记档——非阻塞）
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**Step 3a 探针实测 2026-10-25：h 0.309-0.776
    // / w 0.411-0.871**——双卡合读〔default = 葶顶包络 0.50-0.78〔高出型：
    // 葶 0.85-1.00×h 恒为包络顶〕∥ foliage = 纯叶丛 0.31-0.48〔拱垂丛高
    // 0.55-0.76×h ⇒ 绝对 0.33-0.45 ⊂ Spec 叶丛带 30-60cm〕〕；外沿取整
    // 对账：min 向下 / max 向上——0.3087→0.30 / 0.7762→0.78 / 0.4110→0.40 /
    // 0.8705→0.88）。物种锚 slot-0 default ≈0.55-0.65m 涌现高（夜开盛花
    // 中龄中丛）；**w/h 0.819-1.983**（default 0.819-1.154 ⊂ 族带 [0.53,
    // 1.235] 全槽不越界 + foliage 1.115-1.983 纯叶丛宽>高相越族带上界
    // ——recorded-band 预授权记档〔Step 1 裁定 5 + hem foliage 先例同型
    // 第二例〕）；宽叶丛相由 clumpWidthRatio 0.68-1.12 包络读向承载，
    // 物理冠幅 = fanBaseRadius + splay + fanArch 拱垂 + 卡宽共构）
    heightRange: { min: 0.3, max: 0.78 },
    widthRange: { min: 0.4, max: 0.88 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T015.4 八槽形态向量——iris/hemerocallis/
 * ophiopogon profileForSeed 同构）：枚举 8 槽 morphSeedOf 逐位比对还原
 * slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）与
 * 未填槽一并回落 slot-0 标准组合（先例前后行为兼容同构）。**不扩展
 * ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return HOSTA_SHAPE_PROFILES[Math.min(slot, HOSTA_SHAPE_PROFILES.length - 1)]!;
  }
  return HOSTA_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（Step 1 裁定 6——观花资产卡序：default = 夜开
  // 盛花白花高出层身份卡〔散布链恒 default 即盛花〕）：几何路由 default/
  // foliage 两卡源（foliage = 葶系统全链路由关闭〔结构级〕；
  // HostaCardPresetId 双值卡位——未知卡 id 回退 default）
  const preset: HostaCardPresetId = params?.preset === 'foliage' ? 'foliage' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildHostaGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [葶管, 冠卡]——mergeGeometries 层序）：scape 不随卡（两卡
  // 同渲语义〔foliage 几何下管组不存在 = 材质无害多余件——3b 模块头记档〕）/
  // canopy 随两卡色域路由（default = 四域全配方〔fan 宽卵心形叶 + 茎生叶 +
  // 大型绿苞 + 夜开开/蕾二态白花卡〕/ foliage = fan 叶域 only 键控兜底——
  // 叶色两卡同源）/ canopyDepth 不随卡分叉（两卡共享深度链——档位随
  // level 匹配）；customDepthMaterial 通道接线（T009.5 契约通道——合并
  // 对账归 3c）
  const { scape, canopy, canopyDepth } = buildHostaMaterials(level, preset);
  return {
    geometry,
    material: [scape, canopy],
    customDepthMaterial: canopyDepth,
  };
}
