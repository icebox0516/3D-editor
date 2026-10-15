/**
 * runtime/procedural/assets/asset_shrub_cercis —— 程序化植物资产：紫荆
 * （*Cercis chinensis* Bunge〔FOC 10 广义口径——**豆科 Fabaceae** 紫荆属；
 * 种下三变型 f. chinensis/alba/pubescens 全域外记档（FOC 归并为异名 + presets
 * 主锚原种紫红——裁定 9）〕），T014.9 灌木族**第九成员**——**族内观花子域
 * 第五例（卡序 default 盛花 ∥ foliage 无花——惯例两例后纯消费第三例）**+
 * **豆科灌木首例**（第九科）+ **早春花轴首例**（花期 3–4 月〔FOC "Fl. Mar-Apr"
 * ＝FRPS「花期3-4月」逐字双源——花期轴第五式：春 4–5 ∥ 夏 7–10 ∥ 连续 4–9 ∥
 * 冬春 1–4 ∥ 早春 3–4〕）+ **干生花（cauliflory）挂点首例**（挂点第五式——
 * 花束直接生于老枝/主干皮面 "2-10-clustered on old branches or especially
 * on trunk" FOC＝FRPS 直句 + **干密枝稀反向梯度密度带**〔「尤以主干上花束较
 * 多，越到上部幼嫩枝条则花越少」FRPS 直句——与族内前四式挂点梯度全部相反〕）
 * + **族内先花后叶时序首例**（default 裸枝满花相——束卡承重 + 叶卡近零最小
 * 面；**减载型双卡**：default 总面 < foliage 全叶载）+ **族内最小花档
 * 1–1.3(–1.5)cm**（束级统计 SDF 档零朵级真比例承诺——朵级真比例链下界
 * 3.5cm 的约 1/3）+ **假蝶形花型谱第八式**（旗瓣最小内位/龙骨瓣深紫斑/蕊 10
 * 内藏——色点统计档归 3b）+ **心形全缘近圆叶轮廓**（族内叶轮廓新语言——
 * 互生单叶大卡 K12 + 掌状脉 + sub-1.0 宽>长卡族内第二例）+ **枝龄两段门控
 * 第九式·强对比档**（老干灰白-灰褐亮端 ↔ 当年生红褐-暗红褐暗端——方向同
 * camellia 对比更强；zigzag = L4 骨架枝几何语言位不入皮语言）+ 落叶不建
 * winter 卡（hibiscus/rosa 同处置第五例——裁定 7）+ 果不建模第十例（裁定 5
 * ——四源无观果肯定句 + 花身份主导）。
 * 方法复制自 camellia asset_shrub_camellia（**主参照——同族最近先例 + 观花
 * 双卡直接前例**：入口契约组织 + preset 尾参路由 + presetSplitsGeometry 卡
 * 内容分源 + LOD 三档 + 资产模块头账目口径），差分 = **干生束卡挂点第五式**
 * + **减载型双卡**（viburnum 裸枝丢弃同谱）+ M14 中大档观花第三例，消费
 * 造型档庭园/绿地多干扇形开张 V 形丛裸枝盛花个体 ≈3.2m〔Spec 消费摘要体量
 * 工程主域 [2.0, 5.0]m〔FOC 2–5(–8) + FRPS 2–5 + NC State 2.4–4.6 +
 * Bean's 栽培灌木四源交集——裁定 8〕中值段；w/h 裁定谱 [0.76, 1.00] ⊆ 族
 * 工程带 [0.74, 1.22]——扇形开张谱〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32(params
 * .seed) 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同 seed 逐位同
 * 结果；**双卡 rng 恒等**：default/foliage 同槽同 seed 消费次数逐位恒等〔slot-0
 * 三档 × 双卡六组合真流实测 **71601**——骨架/干/枝/簇位/叶位候选生成不读
 * preset，preset 只进「消费后映射」〔default 近零残叶 posHash 稀疏掩码 + 干生
 * 束卡反向梯度入选 ∥ foliage 恒全单叶大卡——花路由结构性关闭，
 * cercisGeometry 模块头设计①②③〕），几何生成全部在 ./tree/cercis/
 * cercisGeometry（多干扇形开张 V 形丛发射骨架〔6 干 4 级链首过渡 3 叉〔ts
 * [0.16, 0.52, 1.0] 三挂点〕+ 互生单叶大卡/干生束卡双卡语言 + 三域卡组 v 域 +
 * 通透过滤 + minY 精确贴地〕）；全部数值依据 docs/research/cercis-reference.md
 * Spec **@1.0**（2026-10-14 落盘——开工校验一致），逐字段注释见
 * ./tree/cercis/cercisShapeProfile（Step 2 交付——**该文件只读**）。形态
 * 参数类型 = 灌木家族契约定稿 ./tree/shrub/shrubShapeProfile（**定稿后第七纯
 * 消费成员**——51/51 逐字段消费零字段增删/改名/类型变化，稳定性第八轮续证
 * 〔014.3–014.8 纯消费六例后本例续证——契约纯消费第七例预期达成，零
 * D31.2〕）；build 内做 morphSeed → slot → profile 路由（profileForSeed O(8)
 * 纯查表，非槽种子回落 slot-0——公共签名不变，不扩 ProceduralBuild）。
 * params.seed 缺省回落 slot-0 锚点 morphSeed（morphSeedOf('asset_shrub_cercis',
 * 0)——与 ProceduralSourceCache 传入值逐位一致：无参路径 = 缓存路径 = 同一棵
 * 锚点株）。尺度参照真实灌木：**消费主档 2.0–5.0m × 多干扇形开张丛**（8 槽
 * 体量带 ⊆ 主档）；8 槽实测带（双卡合读，High 档，Step 3a 探针 2026-10-14）
 * 高 **2.98–4.33m** / 宽 **2.9–4.45m**；**涌现 w/h 0.840–1.203 ⊆ 族工程带
 * [0.74, 1.22] 无越带槽**（扇形开张谱经 3a 两轮收档回调——枝级垂直化 +
 * 干外拱 segs 6/5 段数比收档，见基线 note-cercis-budget）；**M14 机位档**
 * （族内中大档观花第三例——3.2m 主体 @5.2× ≈ 16.6m ∈ 13–24m 视角比读窗，
 * 任务书裁定 8；VIEW_TARGET_Y ≈ 1.6 丛心中点——3c Stage 定档）；原点 =
 * 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/cercis/
 * cercisMaterials——**3b 交付（park-shader-agent 并行 Step）+ 合并对账收口
 * （冻结接口四工厂 + 色锚八键表单源在 profile，无并行对账项）**：
 * buildCercisMaterials(level, preset) 单入口三件套 { bark; canopy;
 * canopyDepth } + 色锚单源 CERCIS_PRESET_COLOR_ANCHORS **在 profile**
 * 〔Step 2 冻结——3b/注册面 import 消费，本表 swatch 与 3c CROWN_PRESETS
 * 均自该导出，零手写十六进制〕；按 uv v 域三域分流〔**族内三域卡组第九
 * 数据点**：单叶域 v ∈ [0.0, 2.97]（u = 卡内横向 0–1 空间坐标——族级契约）/
 * 花束域 v ∈ [3.0, 5.95]（u = 逐卡相位——花木族花/果卡契约，横向空间坐标
 * 由方案 A 位置投影重建，**归一分母 = 几何侧冻结导出
 * CERCIS_FASCICLE_CARD_W_MID = 0.04**〔cercisGeometry 单源——束展布带
 * 0.032–0.048 中值〕）/ 皮域 v ∈ [6.0, 6.97]（逐管归一弧长——**枝龄 v 域
 * 门控第九式·强对比档**：嫩端红褐-暗红褐 twigColor ↔ 老端灰白-灰褐
 * oldStemColor，域阈值 3.0 / 6.0〕）：
 *      0 树皮（6 基干 + 四级枝 + 底盖——纯拓扑 4644 恒等口径〔segs 6 档〕）
 *        —— bark 件：**皮语言不立号第十例维持**（裁定 6——多干密丛皮面
 *        近距可见度低；两段谱系由枝龄 v 域门控两端承载 + 皮孔细点弱表达
 *        High only〔hab1 双问〕；**bark 配方不读 preset**〔皮面跨卡恒等的
 *        材质面保证〕）
 *      1 冠卡（互生单叶大卡 + 干生束卡〔default〕——三域卡组）—— canopy
 *        件：单叶 SDF（**心形全缘互生单叶大卡**：阔心形/近圆形包络 + 基部
 *        深心形凹 + 先端急尖 + **全缘零齿载波**〔载波 absence 锁〕+ 掌状脉
 *        色层 5–7 基出脉 + 上面亮绿光泽/下面淡绿二面 tint + 纸质高透）+
 *        束 SDF（**束级统计花卡**：卡内 cos5θ 五瓣弱表达 + 深色中心斑/
 *        龙骨深紫斑色彩位 + 红萼深杯色点〔fl1/fl2 双问承重〕+ 束人口 3–8
 *        朵 posHash 逐簇统计变奏〔aLeafRand 宿主〕+ 花色谱三端点统计谱紫红
 *        主导〔紫红 0.45/玫紫 0.37/粉 0.18 工程谱归 3b——无白端 f. alba 域外〕
 *        + 旗瓣最小内位/瓣不等大/蕊 10 内藏几何零承诺——朵级统计档）+ 风动
 *        （aSeed 整丛缓摆〔3.2m M14 中大灌木档〕+ aBend 卡级两档 v 域路由——
 *        归 3b SDF 域）。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 卡 1，D15 免组
 *      膨胀）；卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial
 *      （T009.5 立契）：build 返回三件套的 canopyDepth 件（档位匹配；**不随卡
 *      分叉**——两卡共享深度链，SDF alpha 与表面材质共享同一 GLSL 字符串——
 *      shadow-visual-sop §1.4；GLSL 同源字符串归 3b——几何/入口侧只透传引用）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡随机
 *      ∈ [0,1) 同卡 6 顶点同值——两卡种共用变奏宿主；束卡 uv.u 与 aLeafRand
 *      同值双消费〔相位 + 花色谱统计谱 + 束人口统计变奏一源〕；皮组恒 0）、
 *      aBend（风动摆幅权重，卡内根→尖非降——两卡种同公式，**束卡面卡契约
 *      实值**；皮组恒 0）；aSeed = 实例级个体相位（Runtime/D20.4 注入，几何
 *      零提供）；vTreePos/vCardNrm = 3b varying 接线（几何侧零额外属性）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：preset
 *      进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类池键原生支持）；
 *      **default/foliage 两卡 geometry 不同**（default 束卡 + 近零残叶 vs
 *      foliage 全单叶大卡——卡内容分源；**卡序惯例纯消费第三例**〔default =
 *      裸枝满花身份卡 ∥ foliage = 无花绿叶——观花资产 default 即身份卡，散布
 *      链恒 default〕，euonymus…camellia 结构级分源第八数据点后第九例——
 *      **减载型**：default 总面结构性低于 foliage〔束卡 + 残叶 vs 全叶载——
 *      viburnum 裸枝丢弃同谱〕，对账不变量 = 同存活集子集路由 + 双人口
 *      posHash 零 rng），ProceduralSourceCache 读 presetSplitsGeometry 令共享键
 *      含卡段（跨卡零共享）；Renderer resolvePoolKey 池键本含卡段无需消费。
 *      散布路径 provideSource 不携 preset → 散布实例恒 default 卡（族先例同款
 *      记档——非阻塞：default = 裸枝满花正是观花资产散布背景主用例）。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行均
 *      import profile 侧 CERCIS_PRESET_COLOR_ANCHORS 消费〔单源在 profile
 *      ——rosa/…/camellia DAG 先例复制，色锚冻结表第五例〕，色值零双写零
 *      手写十六进制）**：default = 盛花·裸枝紫红花雾（**#9c5a72** =
 *      crownBlossom 紫红花雾 × 灰白裸枝的远距混相端 (156,90,114)——R>B>G
 *      紫红主相暖调〔花被覆枝干面 30–50% hab1 双问读向〕——**CROWN_PRESETS
 *      default 行同源**〔3c 接线——裁定 8/10 双行〕）/ foliage = 无花·绿叶丛
 *      （**#517548** = ANCHORS.crownFoliage 叶绿锚 #40703a 远距提亮派生端
 *      (81,117,72)——观花资产无花态冠色 = 远距读向端非近景记账位〔rosa/…
 *      camellia crownFoliage 同构第四、五例链〕；叶色两卡同源〔材质叶域
 *      GLSL 逐字同源〕，**冠变干不变**：两卡干/骨架/皮相同渲）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产不
 *      表达）：果（三判据否决裁定 5——FOC/FRPS/Bean's/NC State 四源均无观果
 *      肯定句 + 花身份主导——**果卡线第十数据点维持不建链**；荚果 4–8 ×
 *      1–1.2cm @M14 ≈2–5px 非严格亚像素承重改判记档）、winter 卡（落叶季相
 *      归族门/Style 线——hibiscus/rosa 同处置第五例，裁定 7）、clipped 卡
 *      （消费形制 = 庭园/绿地自然丛——绿篱修剪态归散布线，裁定 8）、变体卡
 *      （f. alba/f. pubescens 域外记档——presets 主锚原种紫红，裁定 9）、
 *      假蝶形朵级几何（旗瓣最小内位/瓣不等大/瓣柄——色点统计档零几何承诺，
 *      裁定 1）、蕊 10 内藏（表达减法位）、龙骨深紫斑/红萼（3b 花卡卡内材质
 *      位，不入 profile 花色轴——裁定 9）、朵级开谢时相（盛花统计态零承诺，
 *      裁定 2）、嫩叶红铜晕（lf2 单端不承重——3b 弱键控候选记档）——详见
 *      cercisShapeProfile 模块头。
 * LOD（T014.9 三档交付，家族方法复制）：build 透传 params.level（缺省 'high'
 *      ——旧无参路径逐位不变）到几何与三件套材质工厂；三档同 rng 流同骨架/
 *      簇位决策（档间不变量、发射计划见 cercisGeometry 模块头；**Mid 掩码
 *      j%3<1 仅 foliage 全叶载消费——default 身份集〔束卡 + 近零残叶〕不掩码
 *      〔减载型双卡的 Mid 语义：Mid 卡集 = High 卡集恒等，Mid ⊂ High 逐位
 *      子集仍严格成立〕**；**Low = 双卡分源壳模式**：default 束面壳卡隔 2 取
 *      1〔花雾远读承载——观花资产花面壳卡唯一远读承载判例第五例〕+ 顶位簇
 *      残叶最小壳档 ∥ foliage 隔簇叶壳 stride 3——**Low 双卡几何互异最强化
 *      端**〔卡种人口全异〕；壳卡零 rng ⇒ Low 双卡 rng 消费仍逐位恒等〕）；
 *      levels 声明三档（D27 首版最小化 [{id}]——调度阈值归 Runtime 常量不进
 *      Profile）。
 * LOD 预算锁定账目（预算制 D19.8——灌木族带 014.1 终态：High ≤ 20000 / Mid
 *      2500–5000 / Low 800–1600）。8 槽 × 3 档 × 双卡实测带（**Step 3a 探针
 *      2026-10-14**，规范种子 morphSeedOf——cercis Structure/Lod 分件全表锁 +
 *      基线 JSON 成员行）：
 *      **High default 6002–6422 ∥ foliage 9400–13300 ≤ 20000**（slot-0
 *      default 皮 4644 + 残叶 281×2 + 束卡 511×2 = **6228** / foliage 皮
 *      4644 + 单叶 3924×2 = 12492——**减载型双卡**：default 总面结构性低于
 *      foliage 全叶载〔先花后叶裸枝相〕，对账不变量 = default.leafCards（近
 *      零掩码后）⊂ foliage.leafCards（全存活集）+ default.fascicleCards =
 *      皮面站位 posHash 人口〔独立派生零 rng〕——减载型守恒式；roll 前候选
 *      结构性上限 20196〔皮 4644 + 卡候选 7776×2〕非实面口径——通透剔除
 *      恒在，带合规以实测锁〕；
 *      **Mid default 2546–2966 ∥ foliage 2788–4036 ⊆ [2500, 5000]**（default
 *      = 皮 1188 + 束卡〔身份集不掩码〕+ 残叶〔最小身份集〕——束人口
 *      462–617 档的 Mid 带下限对账驱动〔profile「预算余量内上调束卡人口」
 *      授权位〕；foliage = 皮 1188 + 存活卡 × 1/3 掩码）；**Low default
 *      1196–1348 ∥ foliage 1168–1300 ⊆ [800, 1600]**（Low 双卡分源壳模式
 *      ——default 束面壳卡 256 + 顶位残叶壳 55 / foliage 叶壳 158 簇 × 2，
 *      slot-0）；rng 消费 slot-0 三档 × 双卡六组合真流恒等 **71601**（快照锁
 *      ——Structure/Lod 测试）；minY 三档 × 双卡全 0；皮拓扑跨槽跨卡恒等
 *      4644 / 1188 / 612（High/Mid/Low——基线 shrub-engineering-baseline.json
 *      cercis 行）。
 * 涌现带校准记档：slot-0 涌现 **3.32m**（default/foliage 同值——骨架同源；
 *      对 profile slot-0 锚 3.2 偏差 +3.7% ⊂ ±10% 锚准带〔3a 两轮收档回调后
 *      ——枝级垂直化 + 干外拱消费系数 segs 6/5 段数比收档 STEM_ARCH_OUT
 *      0.43，初值下 w/h 1.26–1.32 越族带上界 + 涌现 −7.2% 双偏差同源收敛，
 *      见基线 note-cercis-budget〕；3b 材质侧锚回调位与 species 表
 *      heightScale 消费归收尾 Step 对账）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildCercisGeometry } from '../tree/cercis/cercisGeometry';
import {
  CERCIS_CARD_PRESETS,
  CERCIS_PRESET_COLOR_ANCHORS,
  CERCIS_SHAPE_PROFILES,
} from '../tree/cercis/cercisShapeProfile';
import type { CercisCardPresetId } from '../tree/cercis/cercisShapeProfile';
import { buildCercisMaterials } from '../tree/cercis/cercisMaterials';
// 3b 交付（park-shader-agent 并行 Step）+ 合并对账收口（冻结接口零对账项）：
// buildCercisMaterials(level, preset) → { bark; canopy; canopyDepth } 单入口三件套
// + 色锚单源 CERCIS_PRESET_COLOR_ANCHORS 在 profile（Step 2 冻结八键表——3b/
// 注册面 import 消费禁手写十六进制）+ 束卡宽几何派生导出
// CERCIS_FASCICLE_CARD_W_MID = 0.04（几何侧单源，材质 import 消费禁双写）+
// 树高锚 3.2m（heightDomain 域中值——3b 风动摆幅档同源直读）——冻结命名
// 逐位对上，本侧零偏离。

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crownBlossom 盛花裸枝紫红花雾身份卡 / foliage = ANCHORS.crownFoliage 无花
 *  绿叶态〔CROWN_PRESETS foliage 行同源——3c 接线经同一导出；观花资产无花态
 *  冠色 = 远距读向端 crownFoliage 非 leaf 记账位——camellia 同构第五例〕） */
const CERCIS_PRESET_SWATCH = {
  /** default 盛花·裸枝紫红花雾（= 锚 crownBlossom #9c5a72——紫红花雾 × 灰白
   *  裸枝远距混相身份端；profile 单源；观花资产 default 即身份卡〔散布链
   *  恒 default〕——先花后叶裸枝满花相） */
  default: CERCIS_PRESET_COLOR_ANCHORS.crownBlossom,
  /** foliage 无花·绿叶丛（= 锚 crownFoliage #517548——叶绿锚 #40703a 远距
   *  提亮派生端；profile 单源；叶色两卡同源——非盛花读向的绿叶冠；
   *  CROWN_PRESETS foliage 行同源） */
  foliage: CERCIS_PRESET_COLOR_ANCHORS.crownFoliage,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_shrub_cercis',
  name: '紫荆',
  category: 'plant',
  tags: ['植物', '灌木', '紫荆', '紫荆属', '观花', '落叶', '早春花', '干生花', '豆科', 'shrub'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T014.9 八槽形态向量——体量 × 冠形 × 密度 × 偏丛四差异轴，扇形开张谱系）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 6228, // 实数 = slot-0 锚点 High 档结构计数（皮 4644 恒定 + 残叶卡 281×2 + 干生束卡 511×2——Step 3a 探针实测 2026-10-14；多档起声明面取细模档；**减载型双卡**：default 实面结构性低于 foliage 全叶载 12492——meta 取 default 身份卡口径）；见模块头预算锁定账目
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：canopy 链 High → Mid → Canopy →
  // Culled（**灌木第九例入链**——2.0–5.0m 多干扇形开张丛的远距剪影 + 紫红花雾
  // 冠色远读〔CROWN_PRESETS default/foliage 双行 3c 接线——经 ANCHORS.
  // crownBlossom/crownFoliage 与本表 swatch 同源〕）；canopy 源由
  // CanopySourceCache 经 broadleafCanopyProxy 工厂提供（物种表/CROWN_PRESETS
  // 增行归 3c 注册面——本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'shrub' }, // **shrub family 第九消费者**（taxonomy 8→9 归 3c 注册面——定稿后第七纯消费成员：51/51 零字段增删的稳定性第八轮续证）
  // 色卡（T014.9 两卡——裁定 2/9：default 身份卡〔裸枝满花——观花资产 default
  // 即身份卡，散布链恒 default〕+ foliage 无花绿叶态〔T024 'foliage' id 域——
  // hibiscus/rosa/rhododendron/camellia 后第五消费者语义位〕；无 autumn〔落叶
  // ——无季相色征，裁定 7 记档归族门季相线〕、无 clipped〔消费形制 = 庭园/
  // 绿地自然丛——绿篱修剪态归散布线，裁定 8〕、无变体卡〔f. alba/f.
  // pubescens 归族门变体线——裁定 9〕；swatch 两处同源：default = ANCHORS.
  // crownBlossom / foliage = ANCHORS.crownFoliage——零手写十六进制；
  // **冠变干不变**：两卡干/皮相同渲）
  presets: [
    { id: 'default', label: '盛花·裸枝紫红花雾', swatch: hexOf(CERCIS_PRESET_SWATCH.default) },
    { id: 'foliage', label: '无花·绿叶丛', swatch: hexOf(CERCIS_PRESET_SWATCH.foliage) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——euonymus…camellia 同例第九
  // 数据点，仅此一处）：default/foliage 两卡 geometry 不同（default 干生束卡 +
  // 近零残叶 vs foliage 全单叶大卡——卡内容分源；**减载型**：default 总面
  // 结构性低于 foliage〔先花后叶裸枝相〕；**Low 侧亦互异且最强化**：卡种
  // 人口全异〔default 束面壳卡 + 顶位残叶壳 ∥ foliage 隔簇叶壳〕）——
  // ProceduralSourceCache 读本字段令共享键含卡段（跨卡零共享）；Renderer
  // resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（Step 3a 探针 2026-10-14：h 2.98–4.33 / w
    // 2.9–4.58——双卡合读〔骨架 rng 恒等〕；foliage 全叶载端宽于 default——
    // slot-5 大体量端 4.58 外沿取整）。物种锚 slot-0 **3.32m 高**（锚 3.2 的
    // +3.7% ⊂ ±10% 锚准带——3a 两轮收档回调后）；体量差异轴 8 槽 ⊆ 消费
    // 主档 [2.0, 5.0]；**涌现 w/h 0.840–1.203 ⊆ 族工程带 [0.74, 1.22] 无越
    // 带槽**（扇形开张谱经枝级垂直化 + 干外拱 segs 6/5 段数比收档——见基线
    // note-cercis-budget）
    heightRange: { min: 2.95, max: 4.35 },
    widthRange: { min: 2.9, max: 4.6 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T014.9 八槽形态向量）：枚举 8 槽 morphSeedOf
 * 逐位比对还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）
 * 与未填槽一并回落 slot-0 标准组合（先例前后行为兼容同构）。**不扩展
 * ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return CERCIS_SHAPE_PROFILES[Math.min(slot, CERCIS_SHAPE_PROFILES.length - 1)]!;
  }
  return CERCIS_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（T014.9 裁定 2——**卡序惯例纯消费第三例**：default =
  // 裸枝满花身份卡）：几何路由 default/foliage 两卡源（foliage = 卡内容
  // 分源〔结构级〕；卡位键域消费 CERCIS_CARD_PRESETS 表——冻结接口 2 的
  // import 消费位，未知卡 id 回退 default）
  const preset: CercisCardPresetId =
    params?.preset != null && params.preset in CERCIS_CARD_PRESETS
      ? (params.preset as CercisCardPresetId)
      : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildCercisGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [皮, 冠卡]——mergeGeometries 层序）：bark 不随卡 / canopy 随
  // 两卡色域路由（default = 双域全配方〔干生束卡束级统计花 SDF + 互生单叶大卡〕
  // / foliage = 叶域 only 键控兜底——叶色两卡同源）/ canopyDepth 不随卡分叉（两卡
  // 共享深度链——档位随 level 匹配）；customDepthMaterial 通道接线（T009.5
  // 契约通道）
  const { bark, canopy, canopyDepth } = buildCercisMaterials(level, preset);
  return {
    geometry,
    material: [bark, canopy],
    customDepthMaterial: canopyDepth,
  };
}
