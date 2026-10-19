/**
 * runtime/procedural/tree/nerium/neriumStage —— window.__nerium
 * DEV 出图面（T014.12 Step 3c；syringaStage 同构复制——**灌木族第十二成员 + 族内
 * 观花子域第八例〔轻轨常轨第六例——夏秋盛「花期几乎全年，夏秋为最盛」连续花轴
 * 株级统计态，rosa 连续式第二例〕+ 夹竹桃科 Apocynaceae 族内首例〔第十二科——
 * 项目级新科〕+ 单种属（nandina 同型）+ 窄披针叶形首例〔族内最窄单叶 aspect
 * 4.4–6.4〕+ 轮生叶序首例〔叶序三态族内首次集齐：π 对生 ↔ 黄金角互生 ↔ 2π/3
 * 轮生——对列卡语言轮生改写，hibiscus 互生改写同型第二种〕+ 副花冠（corona）
 * 花型新语言〔漏斗长筒 + 喉部弱表达位——花型谱系第十式〕+ 朵级真比例花卡第六
 * 例·带下端贴边档（花径 3–3.8cm 近 1:1——rosa 集生簇方法 + 杜鹃枝顶位第二跳）
 * + 常绿观花第二例（山茶后）+ 果不建模第十三例〔「栽培很少结果」物理缺席强
 * 否决〕**的出图语义**：方法零新面，数值面换夹竹桃实数 + **shrub family 第十二
 * 例 Stage〔taxonomy 11→12 第十二消费者的 DEV 载体〕+ 机位档 M14 中大灌木档
 * 观花第五例**（hibiscus/山茶/紫荆/紫丁香后——slot-0 涌现 2.750m 主体 @14.5m
 * ≈ 5.3×〔任务书裁定 9：工程主窗 2.8m ×5.2 ≈ 14–15m——山茶 2.6m/14 ≈ 5.4×
 * 同视角比带；2.8m 锚 ×5.2 = 14.56，涌现 2.750 偏差侧 5.3×〕）。
 *
 * 职责：slot-0 锚点丛的构建+挂载+转台+取景句柄工厂——build({ preset })（缺省
 * morphSeed 即锚点；**preset 双卡透传**——几何路由两卡源（default 卡内容分源：
 * **轮生节列窄披针叶卡**〔v∈[0,2.97] 轮生域——2π/3 节列步进 + 每节 3(–4) 叶
 * 120° 环列 + 下段对生域门控回退 ±s 镜像〕+ **朵级集生花卡**〔入门 L4 顶位簇
 * 候选〔isTip + q≥0.72 外冠壳路由门〕→ 顶生聚伞簇朵级卡，1 卡 = 1 朵 3–3.8cm
 * 真比例近 1:1——卡心横向锚 s_c 014.10R 单朵锚定修第六资产〕；foliage 恒全轮
 * 生叶卡〔花路由结构性关闭——花位改伴生叶〕）、冠卡材质双卡尾参〔default 双域
 * 全配方 / foliage 叶域 only 键控兜底——叶色两卡同源〕）→ Mesh 挂**独立 Group
 * 直挂渲染 scene**（contentGroup 兄弟——天然不参与拾取/大纲/撤销栈，沿 T003.2
 * 散布 root 的 D5 先例）；连续渲染模式下转台 = 自有 rAF 每帧转 group；view()
 * 定距/方位/仰角取景（写主相机 + controls.target——球坐标口径与家族 Stage 同款
 * = docs/procedural-assets/shadow-visual-sop.md §3：主方位 az35 / 逆光 az215–275
 * / 侧方位 az110–125，缺省 **14.5m/35°/8° = M14 机位档**〔2.750m 涌现主体
 * @14.5m ≈ 5.3× 族视角比；包围球 ≈2.45m 核验通过〔bbox 半对角 = 0.5·√(3.098²
 * + 2.750² + 2.599²)——012.3 culled 教训：M14 中距无 cull 风险，远景 canopy 帧
 * 机位按包围球体量另核〕。**mountCards 双卡并排位**（Step 4 双卡验收载体——
 * 同 seed 同骨架对照：default ∥ foliage）：同槽同 seed 两卡沿 X 一字排开（A
 * x=−0.5s default 左〔盛花红粉花簇身份卡——夏秋盛身份季统计态：深绿叶幕 +
 * 枝顶红粉朵级集生花簇群，常绿花叶同放〕→ B x=+0.5s foliage 右〔无花绿叶态〕
 * ——n=2 居中序 (i−(n−1)/2)·s，排中心 = 组位恒真）：同 seed 同骨架（双卡 rng
 * 恒等 **36813** 六组合真流实测——骨架/干/簇位/轮生叶位/花位候选生成不读
 * preset + 卡内容分源只进消费后映射的结构性保证；**置换守恒型双卡**：default
 * 轮生叶 2032 + 花卡 217 = foliage 全轮生叶 2249〔对账不变量 foliage.leafCards
 * = default.leafCards + default.flowerCards——rosa/杜鹃/山茶/栀子/紫丁香守恒式
 * 第六例〕+ 双卡总面同值 **7750**〔花卡 1:1 置换伴生叶 ⇒ 总面与 preset 无关
 * 的结构性保证——Mid 同值 3376；Low 互异（花面壳卡人口差 36 面）〕；**冠变干
 * 不变**：两卡干/皮相同渲〔皮 3252 跨卡恒等〕）；viewCards 排中心机位（目标 =
 * 组位，视心高同 VIEW_TARGET_Y）。mountWindDemo(count) 风动验收载体——build()
 * 一次锚点源（default 卡）→ InstancedMesh ×N 间距 5m 一排，桶几何挂 aSeed
 * InstancedBufferAttribute（值各异 → 同槽丛不同相位摆动，D19.7）+
 * customDepthMaterial（build 产物自带 source.customDepthMaterial 同源消费 = SOP
 * §1.4「DEV 同源」；fake build 注入不带字段时才回退自建
 * createNeriumCanopyDepthMaterial，见边界段）+ castShadow；freezeTime/
 * unfreezeTime 转调注入的 time deps（锚点取证冻结风相位）。mountSlots 8 槽批量
 * 出图面（preset 可选缺省 default——散布背景主用例同相）4×2 行主序网格（间距
 * 缺省 5m——展开槽冠幅最大 ≈3.581m 防交叠余量 ≈1.42m〔proceduralProfile 实测带
 * w 2.548–3.581 双卡合读，slot-7 丰满端 3.581〕）；mountLevels 档位强制出图面
 * （preset 可选同缺省）——三档沿 X 一字排开（high 左 / mid 中 / low 右；**Low
 * 双卡几何互异**——default 花面壳卡人口〔1240 vs foliage 1204——观花资产红粉
 * 花冠混相无叶色承载位 ⇒ 花域壳卡 = 唯一远读承载，hibiscus/rosa/杜鹃/栀子/
 * 紫丁香链后判例第五例〕；**Mid 花位恒入选**——末 n 位段 ⊇ j=8 恒入选 ⇒ Mid
 * 花卡 118 = High 花卡 217 的偶数位子集〔每入门簇 ≥2 朵 Mid 存活——K9 奇数
 * 判例 nandina K3/hibiscus K9/rosa K7 同构；花身份 Mid 延续第八例〕）；转台
 * 旋转目标 = 当前挂载的主组（单丛 / cards / slots / levels；风动排不转——平排
 * 观察语义不变）。deps.build 注入位 = 测试 seam（缺省 nerium asset build，产品
 * 路径不变）。边界：DEV 专用（组合根 bootstrap import.meta.env.DEV 守卫挂
 * window.__nerium〔T032 表驱动装配——speciesRegistry 行 stage 工厂派生〕，生产
 * 零痕迹）；资源所有权归本句柄——unmount/dispose 摘自己的 group 并 dispose
 * source 资源（geometry/material/customDepthMaterial）与自建回退深度材质/
 * InstancedMesh 实例缓冲（build 契约每次调用 new 全部资源，绝无缓存共享误拆
 * ——双卡两份 source 逐一释放；深度材质两路对账：源带的归 disposeSource、
 * fake build 不带字段时回退自建的进自持数组释放）；rAF 成对取消、unmount/
 * dispose 幂等；time deps 未注入时 freeze/unfreeze 为 no-op。
 * 丛高参考（机位 target y 基准——**3c Stage 探针实测快照〔2026-10-19，经 asset
 * 入口 build 全链〕**）：夹竹桃 slot-0 锚 ≈**2.750m** 高（default/foliage 同值
 * ——骨架 rng 恒等同源；对 profile slot-0 锚 2.8 偏差 −1.8% ⊂ ±10% 几何锚准带
 * ——三轮收档回调后〔BOOST 0.68 + 干/枝外拱下垂双收窄 + CHILD_H_MIX 0.42 的
 * 五杠杆组，见 neriumGeometry 模块头定档记档〕），冠幅 X ≈3.033 / Z ≈2.571 段
 * （8 槽带 h 2.750–3.583 / w 2.548–3.581，w/h 0.786–1.209 ⊆ 族工程带
 * [0.74,1.22] **无越带槽**——slot-7 丰满端 1.209 贴上界带内；常绿直立开展
 * rounded 近等主锚谱）；**常绿开展 rounded 密丛多干整丛剪影**（6 干基盘丛发射
 * + 首过渡 ts 0.18 近地面密丛段的整丛连续叶幕——rosa/杜鹃/山茶/栀子/紫丁香同
 * 判）→ 视心取 **1.40**（**丛心中点口径**（山茶 1.35 / 紫丁香 1.40 / hibiscus
 * 1.3 / 杜鹃 0.75 / rosa 0.75 档同判——整丛剪影视觉重心 = 几何中点）：slot-0
 * 高 2.750 中点 1.375——0.05 步进中点值上取 **1.40**〔gardenia 1.3257 中点
 * 0.663→0.65 同档步进取整法；任务书裁定 9 派遣值 ≈1.4 落位——2.8m 锚半高口径
 * 侧承〕）；**材质树高锚 2.80m 本地单源直读**（neriumMaterials 模块头——profile
 * heightDomain [2.65,0.3] 域中值 2.80 对账一致；涌现 2.750 偏差 **1.8% < 2%
 * 锚准带**〔容差锚维持——asset 入口合并对账项〕；species 表 heightScale
 * 0.35714 = 1/2.80 锚口径同源直录，漂移锁维持〕）；stats 锚点实数 = slot-0
 * High default 组 0 皮 3252 / 轮生叶卡 2032×2 = 4064 / 朵级集生花卡 217×2 =
 * 434（triangleCount **7750**——meta 锁定账目同值）；foliage 卡组 = 轮生叶
 * 2249×2 = 4498（foliage 总面同 **7750**——**置换守恒型双卡**：花卡 1:1 置换
 * 伴生叶，两卡总面恒等〔vs cercis 减载型的记档差分〕）；Mid default 3376（皮
 * 876 + 轮生叶 1132×2 + 花卡 118×2——**Mid 花卡 = High 花卡偶数位子集**〔j8
 * 恒入选——花身份 Mid 延续第八例〕）∥ foliage 3376 同值；Low default **1240**
 * （皮 492 + 轮生叶壳 356×2 + 花面壳卡 18×2）∥ foliage **1204**（皮 492 +
 * 轮生叶壳 356×2——Low 双卡互异 36 面 = 花面壳卡人口差）。
 * 排距/机位档（随冠幅取距——族内同式防交叠档，山茶/紫丁香 4–5m 级同档）：
 * CARDS 5m（slot-0 冠幅 ≈3.03 防交叠余量 ≈1.97m）/ viewCards 9（双卡横向总跨
 * = 1×5 + 3.1 ≈ 8.1m，「distance ≈ 实宽上取留边」口径——山茶 7/6.6·紫丁香
 * 9/8.1 同档〔对照帧适配档，单丛基线恒 M14〕）/ SLOTS 5m（展开槽冠幅最大
 * ≈3.581）/ viewSlots 19（4×2×5m 网格含冠幅实宽 ≈3×5+3.581 ≈ 18.58m——19m
 * 留边全入画可辨〔山茶 16/紫丁香 19 同式随冠幅取距档〕）/ LEVELS 5m /
 * viewLevels 14（三丛跨 = 2×5+3.581 ≈ 13.58m，35° 斜视横向投影 ≈11.1m——14m
 * 上取留边〔山茶 10/紫丁香 14 同式档〕）/ WIND_DEMO 5m。
 * 取证机位能力缺口评估（3c 记档，归族门/Step 4 判读输入）：**朵级真比例判读
 * 位**——朵级集生花卡（3–3.8cm 近 1:1 卡宽 0.032–0.038）@M14 14.5m 单朵 ≈
 * 1.5–2px 物理亚像素（朵级统计谱成组性读向需近帧承载——**3m 近帧 ≈25–35px
 * 朵级/漏斗长筒/corona 弱表达可辨**〔任务书裁定 9：朵级判读 3m 近帧承载〕；
 * **2m 帧不用于 M14 体量资产**〔相机 near 1m + 冠半径 ~1.4m 近剪面伪影协议
 * ——syringa 第三数据点执规，朵级判读帧留 3m 给 Step 4 主代理〕）；远读花身份
 * **crownBlossom 红粉键承载**（观花资产远读身份位——**族内观花红粉双主混相
 * 冠色行**：红粉花簇群 × 深绿叶幕远距混相 0x966a6f (150,106,111)——R−G = 44
 * 红主相远读 + B−G +5 玫微尾〔rosa #a05855 红单主对位——本资产深红粉双主取
 * 混相值，谱位差分〕）；**观花覆盖读数红粉花轴口径**〔任务书 Acceptance 既定：
 * default ∥ foliage 双帧红轴差分 + 红轴白端伪影护栏链——山茶红轴先例对位；
 * 深红端 r−g 主导 ∥ 粉端 r>g>bl 的双端谱窗 + 行带剖面分离法（帧底状态栏文字
 * 污染护栏）〕；**轮生窄披针叶卡判读**——aspect 4.4–6.4 最窄单叶 + 先端急尖
 * + 楔基 + 全缘零齿剪影 + 革质光亮端 + 中脉二面色层（0.11–0.15m 长卡 @3m ≈
 * 40–55px——近帧可辨档；远读 = 密丛连续叶幕剪影）；**枝龄两段第十二式**——
 * 嫩绿灰 ↔ 老灰绿弱色差端（皮不立号第十二例维持——密丛皮面可见度低，near
 * 帧枝端可读）；M14 主方位中距丛形/密度/盛花红粉花雾混相读向 + 远景 canopy
 * 帧（表示过渡带外 + distribution 探针佐证——012.3 教训：机位按包围球体量
 * 校验，≈2.45m 包围球对 midToCanopy 屏高比换算勿 cull）。
 */
import * as THREE from 'three';
import { build, meta } from '../../assets/asset_shrub_nerium.asset';
import { morphSeedOf } from '../../../../domain/assets';
import type { ProceduralLevel } from '../../../../domain/assets';
import type { ProceduralBuild } from '../../types';
import { createNeriumCanopyDepthMaterial } from './neriumMaterials';
import type { NeriumMaterialPresetId } from './neriumMaterials';
import type { InstanceSource } from '../../../instancing/InstancedAssetPool';

/** 取景依赖：主相机 + 轨道控制目标（结构类型——bootstrap 注入 renderer 实件，测试可注桩） */
export interface NeriumStageDeps {
  /** 挂载目标（渲染 scene；scene 兄弟组不参与拾取——D5） */
  scene: THREE.Object3D;
  camera?: { position: THREE.Vector3 };
  controls?: { target: THREE.Vector3; update(): void };
  /** uTime 时钟控制（结构类型——bootstrap 注入 Renderer.uTime；锚点取证冻结风相位） */
  time?: { freeze(): void; unfreeze(): void };
  /** 构建函数注入位（缺省 = nerium asset build；测试注桩 fake build——preset/
   *  level 透传断言不依赖真实路由落地时序；产品路径 bootstrap 不传，行为不变） */
  build?: ProceduralBuild;
}

/** 组 1 双卡种分项（轮生节列窄披针叶卡 / 朵级集生花卡——v 域分治：v∈[0.0,2.97]
 *  轮生叶卡 / v∈[3.0,5.95] 花卡域〔u = 花卡卡心横向锚 s_c——014.10R 单朵锚定〕；
 *  default = 轮生叶 + 朵级集生花卡〔**置换守恒型**：花卡 = 入门 L4 顶位簇候选
 *  的 1:1 位点置换，default.leafCards + default.flowerCards = foliage.leafCards〕
 *  / foliage 恒全轮生叶卡〔花路由结构性关闭——花分项恒 0 的结构性保证〕；Low
 *  壳卡归账同口径〔default Low = 逐保留簇轮生叶壳卡 + 花面壳卡隔簇访问——
 *  **Low 双卡几何互异**（花面壳卡人口差 36 面——观花资产花域壳卡唯一远读承载
 *  判例第五例，vs nandina Low 双卡恒等记档〕；2 tri/卡守恒；
 *  cardTriangles/cardCount = 组 1 合计口径〔syringaStage 同名口径的兼容位 =
 *  分项之和〕） */
export interface NeriumCardSplit {
  /** 轮生节列窄披针叶卡三角（组 1 轮生域分项——default 花路由余量 / foliage 全人口） */
  leafTriangles: number;
  /** 花卡三角（组 1 花域分项——default 朵级集生花卡〔顶生聚伞簇朵人 n∈{4..8}
   *  统计态真比例近 1:1〕；Low default = 花面壳卡人口） */
  flowerTriangles: number;
  /** 轮生叶卡数（= leafTriangles / 2） */
  leafCards: number;
  /** 花卡数（= flowerTriangles / 2） */
  flowerCards: number;
  /** 组 1 合计三角（= leaf + flower 分项之和） */
  cardTriangles: number;
  /** 组 1 合计卡数（= leafCards + flowerCards） */
  cardCount: number;
}

/** mountSlots 模式逐槽账目（slot 序号 + 该槽组 0 皮/双卡种分项——皮含跨槽恒等拓扑） */
export interface NeriumSlotStats extends NeriumCardSplit {
  slot: number;
  barkTriangles: number;
}

/** mountLevels 模式逐档账目（LOD 档位 + 该档组 0 皮/双卡种分项——档间可比的取证面） */
export interface NeriumLevelStats extends NeriumCardSplit {
  level: ProceduralLevel;
  barkTriangles: number;
}

/** mountCards 模式逐卡账目（卡位 + 该卡组 0 皮/双卡种分项——双卡人口对照的取证面） */
export interface NeriumCardModeStats extends NeriumCardSplit {
  preset: string;
  barkTriangles: number;
}

/** window.__nerium 句柄（类型在 runtime，bootstrap 经 import type 声明 window 槽） */
export interface NeriumHandle {
  /** 构建锚点丛并挂载（已挂则先摘再建——同位重建）；x/z 为落点（缺省原点）；preset =
   *  双卡卡位（缺省 'default' 盛花红粉花簇身份卡——观花资产 default 即身份卡〔夏
   *  秋盛身份季统计态：深绿叶幕 + 枝顶红粉朵级集生花簇群，常绿花叶同放〕；
   *  'foliage' 纯叶无花态〔几何随卡分源——朵级集生花卡路由改全轮生叶卡〕） */
  mount(opts?: { x?: number; z?: number; preset?: NeriumMaterialPresetId }): void;
  /** 双卡并排挂载（Step 4 双卡验收载体）：同槽同 seed 双卡沿 X 一字排开（i−0.5×
   *  spacing——A 左 default / B 右 foliage）；spacing 缺省 5m（slot-0 冠幅 ≈3.03m
   *  防交叠）；presets 可选覆写卡序（缺省双卡序）；与 mount/mountWindDemo/
   *  mountSlots 互斥（先 unmount 再建）；每 Mesh castShadow +
   *  customDepthMaterial（与 mount 单丛同待遇） */
  mountCards(opts?: { spacing?: number; presets?: readonly NeriumMaterialPresetId[] }): void;
  /** 风动演示：build() 一次锚点源（default 卡）→ InstancedMesh ×N（缺省 3）间距 5m
   *  一排挂 scene 兄弟组；桶几何挂 aSeed 各异（≥2 棵同槽丛不同相位摆动的验收载体）
   *  ；已挂先摘再建 */
  mountWindDemo(count?: number): void;
  /** 8 槽批量挂载（批量出图面）：slot i ∈ 0..7 各 build({seed: morphSeedOf(id,i), preset})
   *  独立 Mesh（跨槽几何各异——InstancedMesh 不适用）挂一个 'nerium-dev-slots'
   *  组直挂 scene 兄弟层；4×2 行主序网格（slot 0–3 前排 z=0、slot 4–7 后排 z=+spacing
   *  ；x=(i%4−1.5)×spacing）；spacing 缺省 5m（展开槽冠幅最大 ≈3.581m 防交叠——
   *  slot-7 丰满端 3.581）；preset 缺省 'default'（散布背景主用例同相）；
   *  与 mount/mountCards/mountWindDemo 互斥（先 unmount 再建） */
  mountSlots(opts?: { spacing?: number; preset?: NeriumMaterialPresetId }): void;
  /** 档位强制挂载（档间取证面）：指定槽（缺省 0；越界 warn + no-op）三档实例沿 X
   *  一字排开——high 左（−spacing）/ mid 中（0）/ low 右（+spacing），spacing 缺省 5m；
   *  每档 build({seed: morphSeedOf(id, slot), level, preset}) 独立 Mesh（castShadow）+
   *  逐档深度材质同源消费 source.customDepthMaterial（level 已档位匹配；fake build
   *  不带字段回退自建 createNeriumCanopyDepthMaterial(level)）；preset 缺省
   *  'default'；与 mount/mountCards/mountWindDemo/mountSlots 互斥（先 unmount 再建） */
  mountLevels(opts?: { slot?: number; spacing?: number; preset?: NeriumMaterialPresetId }): void;
  /** 摘除并释放本句柄自建的全部资源（单丛 + 双卡 + 风动演示 + 8 槽批量 + 档位三连
   *  ——source 资源含其 customDepthMaterial 随 disposeSource 释放、自建回退深度材质
   *  随自持数组释放；幂等） */
  unmount(): void;
  /** 冻结 uTime 时钟（deps.time 未注入 no-op）——锚点取证固定风相位（slots/cards 模式同生效） */
  freezeTime(): void;
  /** 解冻 uTime 时钟（deps.time 未注入 no-op） */
  unfreezeTime(): void;
  /** 转台：speed rad/s（缺省 0.3；0 或负 = 停）；自有 rAF 每帧转当前挂载的主组（单丛 / cards / slots / levels） */
  turntable(speed?: number): void;
  /** 固定机位取景：distance 米（缺省 14.5 = **M14 档**——2.750m 涌现主体 @14.5m ≈
   *  5.3× 族视角比〔任务书裁定 9：工程主窗 2.8m ×5.2 ≈ 14–15m——山茶 2.6m/14 ≈
   *  5.4× 同带〕；包围球 ≈2.45m 核验通过）/ azimuthDeg 方位（缺省 35）/ elevationDeg 仰角（缺省 8，水平为 0） */
  view(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 双卡排中心机位：目标 = 组位（双卡 −0.5s/+0.5s 的几何中心即组位）视心高 ≈1.40；
   *  缺省 distance 9 / azimuth 35 / elevation 8——双卡横向总跨 = 1×5 + 3.1 ≈
   *  8.1m（「distance ≈ 实宽上取留边」族内定档法——对照帧适配档，单丛基线恒
   *  M14 同距比不复用；山茶 7/紫丁香 9 同档） */
  viewCards(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 8 槽全景固定机位：目标 = 网格中心（组位 + (0, 0, spacing/2)）；缺省 distance
   *  19 / azimuth 35 / elevation 16——4×2×5m 网格含冠幅实宽 ≈18.58m，19m 距离
   *  35° 斜视 16° 俯角下 8 丛全入画可辨留边（山茶 16/紫丁香 19 同式随冠幅取距档） */
  viewSlots(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单槽特写机位：球坐标绕该槽丛位（复用 view 公式，目标 = 该槽 x/z、视心高 ≈1.40）；
   *  缺省 distance 14.5 / azimuth 35 / elevation 8（同 view = M14 档）；slot 越界（<0
   *  或 >7）warn + no-op */
  viewSlot(slot: number, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 三丛全景固定机位：目标 = 排中心（组位，三丛 −s/0/+s 几何中心即组位）视心高
   *  ≈1.40；缺省 distance 14 / azimuth 35 / elevation 16——三丛一字排横向总跨 =
   *  2×5 + 3.581 ≈ 13.58m（35° 斜视横向投影 ≈11.1m），14m 上取留边（山茶 10/
   *  紫丁香 14 同式随冠幅取距档） */
  viewLevels(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单档特写机位（viewSlot 的档位版）：球坐标绕该档丛位（复用 view 公式，目标 = 该档
   *  x/z、视心高 ≈1.40）；缺省 distance 14.5 / azimuth 35 / elevation 8（M14 档）；
   *  level 非 high|mid|low 时 warn + no-op */
  viewLevel(level: ProceduralLevel, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 账目：挂载态 + 面数（组 0 皮 + 组 1 卡**双卡种分项**——轮生叶/花卡 v 域分治扫描；
   *  顶层恒「总量」语义，cards 模式 = 双卡合计、slots 模式 = 8 丛合计、levels 模式 =
   *  三档合计；皮 = 骨架/干拓扑跨槽跨卡源恒等 3252〔High〕，卡 = 双卡种分源人口
   *  〔default 轮生叶 2032 + 花卡 217 / foliage 全轮生叶 2249——**置换守恒型**双卡
   *  总面同值 7750；Low default = 轮生叶壳 + 花面壳卡〕；
   *  cardTriangles/cardCount = 组 1 合计口径〔分项之和〕） */
  stats(): {
    mounted: boolean;
    barkTriangles: number;
    leafTriangles: number;
    flowerTriangles: number;
    leafCards: number;
    flowerCards: number;
    /** 组 1 合计（= leaf + flower 分项之和——syringaStage 同名口径的兼容位） */
    cardTriangles: number;
    /** 组 1 合计卡数（= leafCards + flowerCards） */
    cardCount: number;
    /** mountCards 模式逐卡账目（2 项序 A/B；其余模式 = undefined） */
    cards?: NeriumCardModeStats[];
    /** mountSlots 模式逐槽账目（8 项；其余模式 = undefined） */
    slots?: NeriumSlotStats[];
    /** mountLevels 模式逐档账目（3 项序 high/mid/low；其余模式 = undefined——不锁真实
     *  档位面数，档间数值由 LOD 代理侧测试覆盖） */
    levels?: NeriumLevelStats[];
  };
  /** 终结：unmount + 停转台（幂等；window 槽摘除由组合根负责） */
  dispose(): void;
}

/** 风动演示 aSeed 值（前 3 实例固定各异；超出走黄金角序列续接，任意 count 互异） */
const WIND_DEMO_SEEDS = [0.13, 0.41, 0.87];
/** 风动演示实例间距（米）——同槽丛一排摆动差异的观察距离（slot-0 冠幅 ≈3.03m 防交叠余量） */
const WIND_DEMO_SPACING = 5;
/** 形态族槽位数（meta.shapeFamily.size = 8——常量镜像，避免仅取整数为 import 整个 meta 类型面） */
const SLOT_COUNT = 8;
/** slots 网格列数（4×2 行主序：slot 0–3 前排、slot 4–7 后排） */
const SLOT_COLUMNS = 4;
/** slots 缺省间距（米）——展开槽冠幅最大 ≈3.581m（8 槽实测带 w 2.548–3.581 双卡合读，
 *  slot-7 丰满端 3.581——Step 3a 探针 2026-10-19 + 3c 复核），5m 留 ≈1.42m
 *  防交叠（山茶/紫丁香 4–5m 的同式防交叠档随冠幅取距；网格机位与网格几何绑定） */
const SLOTS_DEFAULT_SPACING = 5;
/** LOD 三档排布与账目序（mountLevels：high 左 / mid 中 / low 右） */
const LEVEL_ORDER: ProceduralLevel[] = ['high', 'mid', 'low'];
/** levels 缺省间距（米）——沿用 SLOTS_DEFAULT_SPACING 防交叠依据（展开槽冠幅最大 ≈3.581m） */
const LEVELS_DEFAULT_SPACING = SLOTS_DEFAULT_SPACING;
/** viewLevels 缺省距离（米）——三丛横向总跨 = 2×5 + 3.581 ≈ 13.58m，35° 斜视横向
 *  投影 ≈11.1m「distance ≈ 实宽投影」口径上取留边（山茶 10/紫丁香 14 同式随冠幅取距档） */
const LEVELS_VIEW_DISTANCE = 14;
/** 双卡排缺省间距（米）——双卡并排对照：slot-0 冠幅 ≈3.03（High 实测 X 段——双卡
 *  同骨架共享 + 皮面跨卡恒等 3252），5m 留 ≈1.97m 防交叠（双卡同骨架不同人口/
 *  材质，对照判读清晰间隔——山茶 4/紫丁香 5 同式随冠幅取距档） */
const CARDS_DEFAULT_SPACING = 5;
/** viewCards 缺省距离（米）——双卡横向总跨 = 1×5 + 3.1 ≈ 8.1m，9m 上取留边（对照
 *  帧适配档「distance ≈ 实宽」族内定档法——单丛基线恒 M14 不复用；紫丁香 9/8.1
 *  同档同值随冠幅取距档） */
const CARDS_VIEW_DISTANCE = 9;
/** viewSlots 缺省距离（米）——4×2×5m 网格含冠幅实宽 = 3×5+3.581 ≈ 18.58m，19m
 *  （山茶 16/紫丁香 19 同式随冠幅取距档——8 丛全入画可辨留边） */
const SLOTS_VIEW_DISTANCE = 19;
/** 取景视心高（米）——**丛心中点口径**（常绿直立开展 rounded 密丛多干整丛剪影
 *  ——视觉重心 = 几何中点：slot-0 涌现 2.750 中点 1.375——0.05 步进中点值上取
 *  **1.40**〔任务书裁定 9 派遣值 ≈1.4 落位——2.8m 锚半高口径侧承；gardenia
 *  1.3257 中点 0.663→0.65 同档步进取整法〕；紫丁香 1.40 / 山茶 1.35 / hibiscus
 *  1.3 / 杜鹃 0.75 / rosa 0.75 同判〔密丛整丛剪影〕；vs euonymus 0.55 /
 *  pittosporum 0.75 / nandina 0.85 叶冠带口径〔二段剪影端〕——本例密生地板 +
 *  首过渡 0.18 近地面密丛 = 整丛连续叶幕，无二段剪影不取叶冠带口径记档，见
 *  模块头「丛高参考」） */
const VIEW_TARGET_Y = 1.4;
/** view 缺省距离（米）——**M14 中大灌木档**（族内第五例、观花第五例——hibiscus/
 *  山茶/紫荆/紫丁香后）：slot-0 涌现 2.750m 主体 @14.5m ≈ 5.3× 族视角比（任务书
 *  裁定 9：工程主窗 2.8m ×5.2 ≈ 14–15m——山茶 2.6m/14 ≈ 5.4× 同带）；包围球
 *  ≈2.45m 核验通过（012.3 culled 教训） */
const VIEW_DISTANCE = 14.5;

/** 组 1 双卡种分项（v 域分治扫描：三角形首顶点 v ∈ [3.0, 6.0) → 朵级集生花卡，
 *  其余 → 轮生叶卡——冻结 uv 契约②的消费面读数；卡 6 顶点同 v 域，首顶点判别
 *  即整卡判别） */
const splitCards = (geometry: THREE.BufferGeometry): NeriumCardSplit => {
  const group = geometry.groups[1];
  const uv = geometry.getAttribute('uv') as THREE.BufferAttribute | undefined;
  if (!group || !uv) return { leafTriangles: 0, flowerTriangles: 0, leafCards: 0, flowerCards: 0, cardTriangles: 0, cardCount: 0 };
  let leaf = 0;
  let flower = 0;
  for (let i = group.start; i < group.start + group.count; i += 3) {
    const v = uv.getY(i);
    if (v >= 3.0 && v < 6.0) flower++;
    else leaf++;
  }
  return { leafTriangles: leaf, flowerTriangles: flower, leafCards: leaf / 2, flowerCards: flower / 2, cardTriangles: leaf + flower, cardCount: (leaf + flower) / 2 };
};

/** 句柄工厂：资源全封闭于闭包，句柄间零共享 */
export function createNeriumHandle(deps: NeriumStageDeps): NeriumHandle {
  let group: THREE.Group | null = null;
  let source: InstanceSource | null = null;
  /** mount() 单丛的回退深度材质（fake build 不带字段时自建；unmount dispose） */
  let mountDepths: THREE.MeshDepthMaterial[] = [];
  /** 双卡并排组与两份资源（mountCards 自建；unmount 逐一 dispose——2 份 source + 2 份深度材质） */
  let cardsGroup: THREE.Group | null = null;
  let cardsSources: InstanceSource[] = [];
  let cardsPresets: string[] = [];
  let cardsDepths: THREE.MeshDepthMaterial[] = [];
  /** 当前双卡排间距（viewCards 机位复算用；unmount 归位缺省） */
  let cardsSpacing = CARDS_DEFAULT_SPACING;
  /** 风动演示组与源（mountWindDemo 自建；unmount dispose 含 aSeed 桶几何与实例缓冲） */
  let windGroup: THREE.Group | null = null;
  let windSource: InstanceSource | null = null;
  let windCardDepth: THREE.MeshDepthMaterial | null = null;
  /** 8 槽批量组与逐槽资源（mountSlots 自建；unmount 逐一 dispose——8 份 source + 8 份深度材质） */
  let slotsGroup: THREE.Group | null = null;
  let slotsSources: InstanceSource[] = [];
  let slotsDepths: THREE.MeshDepthMaterial[] = [];
  /** 当前 slots 网格间距（viewSlots/viewSlot 机位复算用；unmount 归位缺省） */
  let slotsSpacing = SLOTS_DEFAULT_SPACING;
  /** 档位三连组与逐档资源（mountLevels 自建；unmount 逐一 dispose——3 份 source + 3 份深度材质） */
  let levelsGroup: THREE.Group | null = null;
  let levelsSources: InstanceSource[] = [];
  let levelsDepths: THREE.MeshDepthMaterial[] = [];
  /** 当前 levels 排布间距（viewLevels/viewLevel 机位复算用；unmount 归位缺省） */
  let levelsSpacing = LEVELS_DEFAULT_SPACING;
  /** 构建函数（deps.build 注入位——测试 seam；缺省 nerium asset build 行为不变） */
  const buildAsset = deps.build ?? build;
  let rafId = 0;
  let speed = 0;
  let lastT = 0;

  const stopTurntable = (): void => {
    if (rafId !== 0 && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId);
    rafId = 0;
    lastT = 0;
  };

  const spin = (t: number): void => {
    // 转台旋转目标 = 当前挂载的主组（单丛 / cards / slots / levels 互斥至多其一；风动排不转——平排观察语义）
    const target = group ?? cardsGroup ?? slotsGroup ?? levelsGroup;
    if (speed <= 0 || !target) {
      rafId = 0;
      return;
    }
    if (lastT !== 0) target.rotation.y += speed * ((t - lastT) / 1000);
    lastT = t;
    rafId = requestAnimationFrame(spin);
  };

  /** InstanceSource 资源释放（build 契约 new 全部——本句柄自建，无共享误拆；
   *  含 source.customDepthMaterial——源带深度材质的释放归此处） */
  const disposeSource = (target: InstanceSource | null): void => {
    if (!target) return;
    target.geometry.dispose();
    const material = target.material;
    if (Array.isArray(material)) for (const m of material) m.dispose();
    else material.dispose();
    target.customDepthMaterial?.dispose();
  };

  /** 槽 i 网格落点（行主序 4×2：col=i%4 定 x 等距、row=floor(i/4) 定 z——前排 0 / 后排 +spacing） */
  const slotOffsetX = (slot: number): number => ((slot % SLOT_COLUMNS) - (SLOT_COLUMNS - 1) / 2) * slotsSpacing;
  const slotOffsetZ = (slot: number): number => Math.floor(slot / SLOT_COLUMNS) * slotsSpacing;
  /** 档位 i（LEVEL_ORDER 下标）X 向落点——high(0) −s / mid(1) 0 / low(2) +s 一字排开 */
  const levelOffsetX = (index: number): number => (index - (LEVEL_ORDER.length - 1) / 2) * levelsSpacing;

  /** 球坐标取景落位（view/viewCards/viewSlots/viewSlot/viewLevels/viewLevel 共用语义，与家族
   *  Stage 度→弧度换算同款）：绕 (tx, targetY, tz) 以方位/仰角定距放相机 */
  const placeCamera = (
    tx: number,
    tz: number,
    targetY: number,
    distance: number,
    azimuthDeg: number,
    elevationDeg: number,
  ): void => {
    const az = (azimuthDeg * Math.PI) / 180;
    const el = (elevationDeg * Math.PI) / 180;
    const cosEl = Math.cos(el);
    if (deps.camera) {
      deps.camera.position.set(
        tx + distance * cosEl * Math.cos(az),
        targetY + distance * Math.sin(el),
        tz + distance * cosEl * Math.sin(az),
      );
    }
    if (deps.controls) {
      deps.controls.target.set(tx, targetY, tz);
      deps.controls.update();
    }
  };

  /** 单丛 Mesh 装配（mount/mountCards 共用待遇）：castShadow + 卡影 SDF 裁切（同源单一
   *  真相，SOP §1.4「DEV 同源」）——源带深度材质直接消费（归 disposeSource 释放）；
   *  仅 fake build 注入不带字段时回退自建（depths 自持数组释放，level 随档） */
  const makeTreeMesh = (
    tree: InstanceSource,
    depths: THREE.MeshDepthMaterial[],
    level: ProceduralLevel = 'high',
  ): THREE.Mesh => {
    const mesh = new THREE.Mesh(tree.geometry, tree.material);
    mesh.castShadow = true; // 锚点取证含丛影（地面 receiveShadow 已开）
    const sourceDepth = tree.customDepthMaterial;
    if (sourceDepth) {
      mesh.customDepthMaterial = sourceDepth;
    } else {
      const depth = createNeriumCanopyDepthMaterial(level);
      depths.push(depth);
      mesh.customDepthMaterial = depth;
    }
    return mesh;
  };

  return {
    mount(opts = {}) {
      this.unmount();
      source = buildAsset({ preset: opts.preset ?? 'default' }); // 缺省 = slot-0 锚点 morphSeed + default 盛花红粉花簇身份卡（观花身份资产 default 即身份卡——视觉定调基准）
      group = new THREE.Group();
      group.name = 'nerium-dev-stage';
      group.position.set(opts.x ?? 0, 0, opts.z ?? 0);
      group.add(makeTreeMesh(source, mountDepths));
      deps.scene.add(group);
    },
    mountCards(opts = {}) {
      this.unmount();
      cardsSpacing = opts.spacing ?? CARDS_DEFAULT_SPACING;
      cardsGroup = new THREE.Group();
      cardsGroup.name = 'nerium-dev-cards';
      // 双卡同 seed 同骨架（卡间骨架一致性判读前提——双卡 rng 恒等 36813 六组合真流实测）：
      // 只差卡人口与材质（foliage 几何分源：朵级集生花卡路由改全轮生叶卡）；A default /
      // B foliage（双卡并排位——结构级变体同框对照：盛花红粉花簇 ∥ 无花绿叶〔冠变干不变〕
      // ——卡序惯例第八例的出图语义；**置换守恒型**：A/B 卡总数互差恰花卡人口
      // 〔2032 + 217 vs 2249〕、总面同值 7750——花卡 1:1 置换伴生叶的结构性保证）
      const presets: NeriumMaterialPresetId[] = opts.presets
        ? [...opts.presets]
        : ['default', 'foliage'];
      cardsPresets = presets;
      for (let i = 0; i < presets.length; i++) {
        const tree = buildAsset({ preset: presets[i]! });
        cardsSources.push(tree);
        const mesh = makeTreeMesh(tree, cardsDepths);
        mesh.position.x = (i - (presets.length - 1) / 2) * cardsSpacing; // A −0.5s / B +0.5s（居中双卡序——排中心 = 组位）
        cardsGroup.add(mesh);
      }
      deps.scene.add(cardsGroup);
    },
    mountWindDemo(count = 3) {
      this.unmount();
      windSource = buildAsset({ preset: 'default' }); // 一次锚点源（default 卡）——同槽丛，形态逐位相同（相位差只在 aSeed）
      const geometry = windSource.geometry;
      const total = Math.max(1, Math.floor(count));
      const mesh = new THREE.InstancedMesh(geometry, windSource.material, total);
      const seeds = new Float32Array(total);
      const matrix = new THREE.Matrix4();
      for (let i = 0; i < total; i++) {
        matrix.makeTranslation((i - (total - 1) / 2) * WIND_DEMO_SPACING, 0, 0); // 一排等距
        mesh.setMatrixAt(i, matrix);
        // 前 3 固定种子（验收口径）；超出黄金角序列续接（任意 count 互异）
        seeds[i] = i < WIND_DEMO_SEEDS.length ? WIND_DEMO_SEEDS[i]! : (0.13 + i * 0.6180339887) % 1;
      }
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere(); // 覆盖全实例（几何球不含实例位移，不补则整排误剔除——丛体量排尤须）
      geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1)); // 逐实例风相位（InstancedAssetPool 同款绑定方式）
      mesh.castShadow = true;
      // 卡影 SDF 裁切（同源单一真相）：源带消费之（归 disposeSource），fake build 不带
      // 字段才回退自建（进 windCardDepth 自持释放）
      const windSourceDepth = windSource.customDepthMaterial;
      if (windSourceDepth) {
        mesh.customDepthMaterial = windSourceDepth;
      } else {
        windCardDepth = createNeriumCanopyDepthMaterial();
        mesh.customDepthMaterial = windCardDepth;
      }
      windGroup = new THREE.Group();
      windGroup.name = 'nerium-dev-wind';
      windGroup.add(mesh);
      deps.scene.add(windGroup);
    },
    mountSlots(opts = {}) {
      this.unmount();
      slotsSpacing = opts.spacing ?? SLOTS_DEFAULT_SPACING;
      slotsGroup = new THREE.Group();
      slotsGroup.name = 'nerium-dev-slots';
      const preset = opts.preset ?? 'default';
      for (let slot = 0; slot < SLOT_COUNT; slot++) {
        // 槽形态路由全在 build 内（morphSeed → slot → profile）；本模块不感知槽内容
        const tree = buildAsset({ seed: morphSeedOf(meta.id, slot), preset });
        slotsSources.push(tree);
        const mesh = makeTreeMesh(tree, slotsDepths); // 跨槽几何各异——独立 Mesh
        mesh.position.set(slotOffsetX(slot), 0, slotOffsetZ(slot));
        slotsGroup.add(mesh);
      }
      deps.scene.add(slotsGroup);
    },
    mountLevels(opts = {}) {
      const slot = opts.slot ?? 0;
      if (slot < 0 || slot >= SLOT_COUNT) {
        // 越界 no-op 不动既有挂载（同 viewSlot 语义——坏输入不拆好现场）
        console.warn(`[neriumStage] mountLevels: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      this.unmount();
      levelsSpacing = opts.spacing ?? LEVELS_DEFAULT_SPACING;
      levelsGroup = new THREE.Group();
      levelsGroup.name = 'nerium-dev-levels';
      const preset = opts.preset ?? 'default';
      for (let index = 0; index < LEVEL_ORDER.length; index++) {
        const level = LEVEL_ORDER[index]!;
        // 同槽同 seed 三档：档位是唯一变量（档间色/形连续可比的取证前提；default
        // Low = 逐保留簇轮生叶壳卡 + 花面壳卡隔簇访问——**Low 双卡几何互异**（花面
        // 壳卡人口差 36 面——观花资产红粉花冠混相无叶色承载位 ⇒ 花域壳卡唯一远读承载
        // ，判例第五例〕；**Mid 花位恒入选**——花位末 n 位段 ⊇ j=8 恒入选 ⇒ Mid 花卡
        // 118 = High 花卡 217 偶数位子集〔每入门簇 ≥2 朵 Mid 存活——花身份 Mid 延续
        // 第八例〕；seed 口径同 mountSlots
        const tree = buildAsset({ seed: morphSeedOf(meta.id, slot), level, preset });
        levelsSources.push(tree);
        const mesh = makeTreeMesh(tree, levelsDepths, level); // 档间几何各异——独立 Mesh；深度材质随档匹配
        mesh.position.set(levelOffsetX(index), 0, 0);
        levelsGroup.add(mesh);
      }
      deps.scene.add(levelsGroup);
    },
    unmount() {
      stopTurntable();
      speed = 0;
      if (group) deps.scene.remove(group);
      group = null;
      disposeSource(source);
      source = null;
      for (const depth of mountDepths) depth.dispose();
      mountDepths = [];
      if (cardsGroup) deps.scene.remove(cardsGroup);
      cardsGroup = null;
      for (const tree of cardsSources) disposeSource(tree); // 2 份 source（几何+双材质）逐一释放
      cardsSources = [];
      cardsPresets = [];
      for (const depth of cardsDepths) depth.dispose();
      cardsDepths = [];
      cardsSpacing = CARDS_DEFAULT_SPACING;
      if (windGroup) deps.scene.remove(windGroup);
      windGroup = null;
      disposeSource(windSource); // 含桶几何上的 aSeed 实例缓冲（随几何释放）
      windSource = null;
      if (windCardDepth) windCardDepth.dispose();
      windCardDepth = null;
      if (slotsGroup) deps.scene.remove(slotsGroup);
      slotsGroup = null;
      for (const tree of slotsSources) disposeSource(tree); // 8 份 source（几何+双材质）逐一释放
      slotsSources = [];
      for (const depth of slotsDepths) depth.dispose();
      slotsDepths = [];
      slotsSpacing = SLOTS_DEFAULT_SPACING;
      if (levelsGroup) deps.scene.remove(levelsGroup);
      levelsGroup = null;
      for (const tree of levelsSources) disposeSource(tree); // 3 份 source（几何+双材质）逐一释放
      levelsSources = [];
      for (const depth of levelsDepths) depth.dispose();
      levelsDepths = [];
      levelsSpacing = LEVELS_DEFAULT_SPACING;
    },
    freezeTime() {
      deps.time?.freeze();
    },
    unfreezeTime() {
      deps.time?.unfreeze();
    },
    turntable(fast = 0.3) {
      speed = fast;
      if (speed <= 0) {
        stopTurntable();
        return;
      }
      if (rafId === 0 && typeof requestAnimationFrame === 'function') rafId = requestAnimationFrame(spin);
    },
    view(opts = {}) {
      // 目标高 ≈ 丛心中点视心档（2.750m 锚点丛中点 1.375 → 0.05 步进中点值上取 1.40，见模块头「丛高参考」；丛未挂时回退原点）
      placeCamera(group?.position.x ?? 0, group?.position.z ?? 0, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    viewCards(opts = {}) {
      // 目标 = 排中心：双卡 −0.5s/+0.5s 的几何中心即组位（未挂时按原点回退）
      const gx = cardsGroup?.position.x ?? 0;
      const gz = cardsGroup?.position.z ?? 0;
      placeCamera(gx, gz, VIEW_TARGET_Y, opts.distance ?? CARDS_VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    viewSlots(opts = {}) {
      // 目标 = 网格中心：组位 + 后排偏移一半（4×2 网格 z 向重心在 spacing/2；未挂时按缺省间距落位）
      const gx = slotsGroup?.position.x ?? 0;
      const gz = slotsGroup?.position.z ?? 0;
      placeCamera(gx, gz + slotsSpacing / 2, VIEW_TARGET_Y, opts.distance ?? SLOTS_VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 16);
    },
    viewSlot(slot, opts = {}) {
      if (slot < 0 || slot >= SLOT_COUNT) {
        console.warn(`[neriumStage] viewSlot: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      const gx = slotsGroup?.position.x ?? 0;
      const gz = slotsGroup?.position.z ?? 0;
      placeCamera(gx + slotOffsetX(slot), gz + slotOffsetZ(slot), VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    viewLevels(opts = {}) {
      // 目标 = 排中心：三丛 −s/0/+s 的几何中心即组位（未挂时按原点回退）
      const gx = levelsGroup?.position.x ?? 0;
      const gz = levelsGroup?.position.z ?? 0;
      placeCamera(gx, gz, VIEW_TARGET_Y, opts.distance ?? LEVELS_VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 16);
    },
    viewLevel(level, opts = {}) {
      const index = LEVEL_ORDER.indexOf(level);
      if (index < 0) {
        console.warn(`[neriumStage] viewLevel: 未知档位 ${String(level)}（high|mid|low）——no-op`);
        return;
      }
      const gx = levelsGroup?.position.x ?? 0;
      const gz = levelsGroup?.position.z ?? 0;
      placeCamera(gx + levelOffsetX(index), gz, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    stats() {
      const sumSplit = (list: (NeriumCardSplit & { barkTriangles: number })[]): NeriumCardSplit & { bark: number } => {
        let bark = 0;
        let leaf = 0;
        let flower = 0;
        for (const item of list) {
          bark += item.barkTriangles;
          leaf += item.leafTriangles;
          flower += item.flowerTriangles;
        }
        return { bark, leafTriangles: leaf, flowerTriangles: flower, leafCards: leaf / 2, flowerCards: flower / 2, cardTriangles: leaf + flower, cardCount: (leaf + flower) / 2 };
      };
      if (levelsSources.length > 0) {
        const levels: NeriumLevelStats[] = levelsSources.map((tree, index) => {
          const levelBark = tree.geometry.groups[0]?.count ?? 0;
          const split = splitCards(tree.geometry);
          return { level: LEVEL_ORDER[index]!, barkTriangles: levelBark / 3, ...split };
        });
        // 顶层保持「总量」语义（三档合计）；不锁真实档位面数（LOD 数值归资产侧测试）
        const total = sumSplit(levels);
        return {
          mounted: levelsGroup !== null,
          barkTriangles: total.bark,
          leafTriangles: total.leafTriangles,
          flowerTriangles: total.flowerTriangles,
          leafCards: total.leafCards,
          flowerCards: total.flowerCards,
          cardTriangles: total.leafTriangles + total.flowerTriangles,
          cardCount: total.leafCards + total.flowerCards,
          levels,
        };
      }
      if (slotsSources.length > 0) {
        const slots: NeriumSlotStats[] = slotsSources.map((tree, slot) => {
          const slotBark = tree.geometry.groups[0]?.count ?? 0;
          const split = splitCards(tree.geometry);
          return { slot, barkTriangles: slotBark / 3, ...split };
        });
        // 顶层保持「总量」语义（8 丛合计）
        const total = sumSplit(slots);
        return {
          mounted: slotsGroup !== null,
          barkTriangles: total.bark,
          leafTriangles: total.leafTriangles,
          flowerTriangles: total.flowerTriangles,
          leafCards: total.leafCards,
          flowerCards: total.flowerCards,
          cardTriangles: total.leafTriangles + total.flowerTriangles,
          cardCount: total.leafCards + total.flowerCards,
          slots,
        };
      }
      if (cardsSources.length > 0) {
        const cardStats: NeriumCardModeStats[] = cardsSources.map((tree, i) => {
          const cardBark = tree.geometry.groups[0]?.count ?? 0;
          const split = splitCards(tree.geometry);
          return { preset: cardsPresets[i] ?? String(i), barkTriangles: cardBark / 3, ...split };
        });
        // 顶层保持「总量」语义（双卡合计）；preset 位 = 挂载序 A/B 的真实卡 id（default/foliage）
        const total = sumSplit(cardStats);
        return {
          mounted: cardsGroup !== null,
          barkTriangles: total.bark,
          leafTriangles: total.leafTriangles,
          flowerTriangles: total.flowerTriangles,
          leafCards: total.leafCards,
          flowerCards: total.flowerCards,
          cardTriangles: total.leafTriangles + total.flowerTriangles,
          cardCount: total.leafCards + total.flowerCards,
          cards: cardStats,
        };
      }
      const geometry = source?.geometry ?? windSource?.geometry;
      const bark = (geometry?.groups[0]?.count ?? 0) / 3;
      const split = geometry ? splitCards(geometry) : { leafTriangles: 0, flowerTriangles: 0, leafCards: 0, flowerCards: 0 };
      return {
        mounted: (group ?? windGroup) !== null,
        barkTriangles: bark,
        leafTriangles: split.leafTriangles,
        flowerTriangles: split.flowerTriangles,
        leafCards: split.leafCards,
        flowerCards: split.flowerCards,
        cardTriangles: split.leafTriangles + split.flowerTriangles,
        cardCount: split.leafCards + split.flowerCards,
      };
    },
    dispose() {
      this.unmount();
    },
  };
}
