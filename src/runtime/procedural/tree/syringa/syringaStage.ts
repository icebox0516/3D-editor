/**
 * runtime/procedural/tree/syringa/syringaStage —— window.__syringa
 * DEV 出图面（T014.11 Step 3c；gardeniaStage 同构复制——**灌木族第十一成员 + 族内
 * 观花子域第七例〔卡序惯例第七例——春 4–5 月身份季盛花花叶同放满冠相，无 cercis
 * 式裸枝相位减载〕+ 木犀科 Oleaceae 族内首例〔第十一科〕+ 紫花色谱位首例〔族内
 * 既有红/粉/紫红/白谱系外蓝紫新位——B−R ≥ +6 花谱〕+ 春花轴第二例〔花期轴六式
 * 谱内不新开：杜鹃 4–5 月同式〕+ 挂点第七式「侧芽大序·序直立·朵人 30–100/序
 * 统计态」+ 圆锥序卡第三消费者〔跨族 lagerstroemia → viburnum → 本资产〕+ 对列
 * 卡第四例〔Oleaceae 首例〕+ sub-1.0 宽>长单叶卡族内首张**〔双卡（default 盛花
 * 紫花序身份卡 ∥ foliage 纯叶无花〔presetSplitsGeometry 结构级分源〕）的出图
 * 语义**：方法零新面，数值面换紫丁香实数 + **shrub family 第十一例 Stage
 * 〔taxonomy 10→11 第十一消费者的 DEV 载体〕+ 机位档 M14 中大灌木档观花第四例
 * **（hibiscus/山茶/紫荆后——slot-0 涌现 2.814m 主体 @14.5m ≈ 5.2×〔任务书
 * 裁定 9：工程主窗 2.8m ×5.2 ≈ 14–15m——山茶 2.6m/14 ≈ 5.4× 同视角比带〕）。
 *
 * 职责：slot-0 锚点丛的构建+挂载+转台+取景句柄工厂——build({ preset })（缺省
 * morphSeed 即锚点；**preset 双卡透传**——几何路由两卡源（default 卡内容分源：
 * **对列宽卵-肾形叶卡**〔v∈[0,2.97] 对列域——π 对生二列步进 + K10 = 5 对生对
 * j0–9〕+ **侧芽圆锥序卡**〔入门末两级枝端簇 j = K−2 = 8 候选〔isTip + q≥0.72
 * 外冠壳路由门〕→ 圆锥序级三层统计卡，1 卡 = 1 序朵人 30–100 统计态〕；foliage
 * 恒全对列叶卡〔花路由结构性关闭——序位改伴生叶〕）、冠卡材质双卡尾参〔default
 * 双域全配方 / foliage 叶域 only 键控兜底——叶色两卡同源〕）→ Mesh 挂**独立
 * Group 直挂渲染 scene**（contentGroup 兄弟——天然不参与拾取/大纲/撤销栈，沿
 * T003.2 散布 root 的 D5 先例）；连续渲染模式下转台 = 自有 rAF 每帧转 group；
 * view() 定距/方位/仰角取景（写主相机 + controls.target——球坐标口径与家族
 * Stage 同款 = docs/procedural-assets/shadow-visual-sop.md §3：主方位 az35 /
 * 逆光 az215–275 / 侧方位 az110–125，缺省 **14.5m/35°/8° = M14 机位档**
 * 〔2.814m 涌现主体 @14.5m ≈ 5.2× 族视角比；包围球 ≈2.55m 核验通过〔bbox 半
 * 对角 = 0.5·√(3.078² + 2.814² + 3.045²)〕——012.3 culled 教训：M14 中距无
 * cull 风险，远景 canopy 帧机位按包围球体量另核〕。**mountCards 双卡并排位**
 * （Step 4 双卡验收载体——同 seed 同骨架对照：default ∥ foliage）：同槽同 seed
 * 两卡沿 X 一字排开（A x=−0.5s default 左〔盛花紫花序身份卡——春 4–5 月身份季
 * 盛花统计态：深绿叶幕 + 枝上段直立紫圆锥序群，hab1/hab2 花叶同放〕→ B x=+0.5s
 * foliage 右〔无花绿叶态〕——n=2 居中序 (i−(n−1)/2)·s，排中心 = 组位恒真）：
 * 同 seed 同骨架（双卡 rng 恒等 **40665** 六组合真流实测——骨架/干/簇位/对列叶
 * 位/序位候选生成不读 preset + 卡内容分源只进消费后映射的结构性保证；**置换
 * 守恒型双卡**：default 对列叶 2780 + 序卡 25 = foliage 全对列叶 2805〔对账
 * 不变量 foliage.leafCards = default.leafCards + default.flowerCards——rosa/
 * 杜鹃/山茶/栀子守恒式第五例〕+ 双卡总面同值 **8862**〔序卡 1:1 置换伴生叶 ⇒
 * 总面与 preset 无关的结构性保证——Mid 同值 3650；Low 互异（花面壳卡人口差
 * 28 面）〕；**冠变干不变**：两卡干/皮相同渲〔皮 3252 跨卡恒等〕）；
 * viewCards 排中心机位（目标 = 组位，视心高同 VIEW_TARGET_Y）。
 * mountWindDemo(count) 风动验收载体——build() 一次锚点源（default 卡）→
 * InstancedMesh ×N 间距 5m 一排，桶几何挂 aSeed InstancedBufferAttribute（值
 * 各异 → 同槽丛不同相位摆动，D19.7）+ customDepthMaterial（build 产物自带
 * source.customDepthMaterial 同源消费 = SOP §1.4「DEV 同源」；fake build 注入
 * 不带字段时才回退自建 createSyringaCanopyDepthMaterial，见边界段）+
 * castShadow；freezeTime/unfreezeTime 转调注入的 time deps（锚点取证冻结风相位
 * ）。mountSlots 8 槽批量出图面（preset 可选缺省 default——散布背景主用例同相）
 * 4×2 行主序网格（间距缺省 5m——展开槽冠幅最大 ≈3.952m 防交叠余量 ≈1.05m
 * 〔proceduralProfile 实测带 w 2.205–3.952 双卡合读，slot-5 大体量端 3.952〕）；
 * mountLevels 档位强制出图面（preset 可选同缺省）——三档沿 X 一字排开（high 左
 * / mid 中 / low 右；**Low 双卡几何互异**——default 序面壳卡人口〔1240 vs
 * foliage 1212——观花资产紫花冠混相无叶色承载位 ⇒ 花域壳卡 = 唯一远读承载，
 * hibiscus/rosa/杜鹃/栀子链后判例第四例〕；**Mid 序位恒入选**——末对首卡
 * j = 8 恒入选 ⇒ Mid 序卡 = High 序卡恒等〔25 = 25——1 序/簇的结构性保证，
 * 花身份 Mid 延续第七例〕）；转台旋转目标 = 当前挂载的主组（单丛 / cards /
 * slots / levels；风动排不转——平排观察语义不变）。deps.build 注入位 = 测试
 * seam（缺省 syringa asset build，产品路径不变）。边界：DEV 专用（组合根
 * bootstrap import.meta.env.DEV 守卫挂 window.__syringa〔T032 表驱动装配——
 * speciesRegistry 行 stage 工厂派生〕，生产零痕迹）；资源所有权归本句柄——
 * unmount/dispose 摘自己的 group 并 dispose source 资源（geometry/material/
 * customDepthMaterial）与自建回退深度材质/InstancedMesh 实例缓冲（build 契约
 * 每次调用 new 全部资源，绝无缓存共享误拆——双卡两份 source 逐一释放；深度
 * 材质两路对账：源带的归 disposeSource、fake build 不带字段时回退自建的进
 * 自持数组释放）；rAF 成对取消、unmount/dispose 幂等；time deps 未注入时
 * freeze/unfreeze 为 no-op。
 * 丛高参考（机位 target y 基准——**3c Stage 探针实测快照〔2026-10-18，经
 * asset 入口 build 全链〕**）：紫丁香 slot-0 锚 ≈**2.814m** 高（default/
 * foliage 同值——骨架 rng 恒等同源；对 profile slot-0 锚 2.8 偏差 +0.5% ⊂
 * ±10% 几何锚准带——三轮收档回调后〔树高补偿 0.633 + 枝级混合 0.52 + 延伸
 * 上举 0.16，见基线 note-syringa-budget〕），冠幅 X ≈3.078 / Z ≈3.045 段
 * （8 槽带 h 2.048–3.408 / w 2.205–3.952，w/h 0.742–1.189 ⊆ 族工程带
 * [0.74,1.22] **无越带槽**——开展圆丛近等主锚谱）；**落叶开展圆丛多干密丛
 * 整丛剪影**（6 干基盘丛发射 + branchDensityFloor 0.50 + 首过渡 ts 0.20 近
 * 地面密丛段的整丛连续叶幕——rosa/杜鹃/山茶/栀子同判）→ 视心取 **1.40**
 * （**丛心中点口径**（山茶 1.35 / hibiscus 1.3 / 杜鹃 0.75 / rosa 0.75 档
 * 同判——整丛剪影视觉重心 = 几何中点）：slot-0 高 2.814 中点 1.407——0.05
 * 步进下取 **1.40**〔gardenia 1.3257 中点 0.663→0.65 同档步进取整法；任务
 * 书裁定 9 派遣值 ≈1.4 落位〕）；**材质树高锚 2.80m 本地单源直读**
 * （syringaMaterials 模块头——profile heightDomain [2.65,0.3] 域中值 2.80
 * 对账一致；涌现 2.814 偏差 **+0.5% ⊂ ±2% 锚准带**〔< 2% 容差锚维持——
 * asset 入口合并对账项〕；species 表 heightScale 0.35714 = 1/2.80 锚口径
 * 同源直录，漂移锁维持〕）；stats 锚点实数 = slot-0 High default 组 0 皮
 * 3252 / 对列叶卡 2780×2 = 5560 / 侧芽圆锥序卡 25×2 = 50（triangleCount
 * **8862**——meta 锁定账目同值）；foliage 卡组 = 对列叶 2805×2 = 5610
 * （foliage 总面同 **8862**——**置换守恒型双卡**：序卡 1:1 置换伴生叶，两卡
 * 总面恒等〔vs cercis 减载型的记档差分〕）；Mid default 3650（皮 876 + 对列
 * 叶 1362×2 + 序卡 25×2——**Mid 序卡 = High 序卡恒等**〔j8 恒入选〕）∥
 * foliage 3650 同值；Low default **1240**（皮 492 + 对列叶壳 360×2 + 序面
 * 壳卡 14×2）∥ foliage **1212**（皮 492 + 对列叶壳 360×2——Low 双卡互异
 * 28 面 = 序面壳卡人口差）。
 * 排距/机位档（随冠幅取距——族内同式防交叠档，山茶/紫荆 4–5m 级同档）：
 * CARDS 5m（slot-0 冠幅 ≈3.08 防交叠余量 ≈1.92m）/ viewCards 9（双卡横向
 * 总跨 = 1×5 + 3.08 ≈ 8.1m，「distance ≈ 实宽上取留边」口径——山茶 7/6.6
 * 同档〔对照帧适配档，单丛基线恒 M14〕）/ SLOTS 5m（展开槽冠幅最大 ≈3.95）/
 * viewSlots 19（4×2×5m 网格含冠幅实宽 ≈3×5+3.95 ≈ 18.95m——19m 留边全入
 * 画可辨〔山茶 16/15.95 同式随冠幅取距档〕）/ LEVELS 5m / viewLevels 14
 * （三丛跨 = 2×5+3.95 ≈ 13.95m，35° 斜视横向投影 ≈11.5m——14m 上取留边
 * 〔山茶 10/9.9 同式档〕）/ WIND_DEMO 5m。
 * 取证机位能力缺口评估（3c 记档，归族门/Step 4 判读输入）：**序级花身份判读
 * 位**——圆锥序统计卡（序 10–25cm 级 1 卡 = 1 序）@M14 14.5m 单序 ≈8–18px
 * 成组性读向（序级判读中距帧承载——任务书裁定 9 序级判读带）；**朵级统计
 * 档判读 2m 超近帧**（花冠 1–2cm @2m ≈5–10px 蕾/开色层统计读向——cercis
 * 2m 判例同型纪律）；远读花身份 **crownBlossom 紫花键承载**（观花资产远读
 * 身份位——**族内首蓝紫主导冠色行登账**：紫花序群 × 深绿叶幕远距混相
 * 0x6d7a7f (109,122,127)——B 通道主导 B−R = +18，lgr 跨族紫端先例对位）；
 * **观花覆盖读数紫花轴口径**〔任务书 Acceptance 既定：default ∥ foliage
 * 双帧紫轴差分 + 红轴白端伪影护栏链——cercis 紫红轴先例对位；蕾深紫红端
 * r−g 主导 ∥ 开淡紫端 B−R 主导的双端谱窗〕；**对列宽卵-肾形叶卡判读**——
 * sub-1.0 宽>长轮廓 + 心形-截形基 + 全缘零齿剪影 + 上面深绿/下面淡绿二面性
 * （0.08–0.16m 大中卡 @2m ≈40–81px——近帧可辨档；全缘零齿 = 远读全缘宽卵
 * 剪影）；**枝龄两段第十一式**——嫩绿-绿褐端 ↔ 老灰褐-灰白端（皮不立号
 * 第十一例维持——密丛皮面可见度低，near-2m 档枝端可读）；M14 主方位中距
 * 丛形/密度/盛花紫花雾混相读向 + 远景 canopy 帧（表示过渡带外 + distribution
 * 探针佐证——012.3 教训：机位按包围球体量校验，≈2.55m 包围球对 midToCanopy
 * 屏高比换算勿 cull）。
 */
import * as THREE from 'three';
import { build, meta } from '../../assets/asset_shrub_syringa.asset';
import { morphSeedOf } from '../../../../domain/assets';
import type { ProceduralLevel } from '../../../../domain/assets';
import type { ProceduralBuild } from '../../types';
import { createSyringaCanopyDepthMaterial } from './syringaMaterials';
import type { SyringaMaterialPresetId } from './syringaMaterials';
import type { InstanceSource } from '../../../instancing/InstancedAssetPool';

/** 取景依赖：主相机 + 轨道控制目标（结构类型——bootstrap 注入 renderer 实件，测试可注桩） */
export interface SyringaStageDeps {
  /** 挂载目标（渲染 scene；scene 兄弟组不参与拾取——D5） */
  scene: THREE.Object3D;
  camera?: { position: THREE.Vector3 };
  controls?: { target: THREE.Vector3; update(): void };
  /** uTime 时钟控制（结构类型——bootstrap 注入 Renderer.uTime；锚点取证冻结风相位） */
  time?: { freeze(): void; unfreeze(): void };
  /** 构建函数注入位（缺省 = syringa asset build；测试注桩 fake build——preset/
   *  level 透传断言不依赖真实路由落地时序；产品路径 bootstrap 不传，行为不变） */
  build?: ProceduralBuild;
}

/** 组 1 双卡种分项（对列宽卵-肾形叶卡 / 侧芽圆锥序卡——v 域分治：v∈[0.0,2.97]
 *  对列叶卡 / v∈[3.0,5.95] 序卡域〔u = 逐卡相位——花木族花/果卡契约〕；default =
 *  对列叶 + 侧芽圆锥序卡〔**置换守恒型**：序卡 = 入门末两级枝端簇候选末对首卡
 *  j8 的 1:1 位点置换，default.leafCards + default.flowerCards = foliage.
 *  leafCards〕/ foliage 恒全对列叶卡〔花路由结构性关闭——花分项恒 0 的结构性
 *  保证〕；Low 壳卡归账同口径〔default Low = 逐保留簇对列叶壳卡 + 序面壳卡
 *  隔簇访问——**Low 双卡几何互异**（序面壳卡人口差 28 面——观花资产花域壳卡
 *  唯一远读承载判例第四例，vs nandina Low 双卡恒等记档〕；2 tri/卡守恒；
 *  cardTriangles/cardCount = 组 1 合计口径〔gardeniaStage 同名口径的兼容位 =
 *  分项之和〕） */
export interface SyringaCardSplit {
  /** 对列宽卵-肾形叶卡三角（组 1 对列域分项——default 花路由余量 / foliage 全人口） */
  leafTriangles: number;
  /** 序卡三角（组 1 花域分项——default 侧芽圆锥序卡〔挂点第七式人口——朵人
   *  30–100/序统计态〕；Low default = 序面壳卡人口） */
  flowerTriangles: number;
  /** 对列叶卡数（= leafTriangles / 2） */
  leafCards: number;
  /** 序卡数（= flowerTriangles / 2） */
  flowerCards: number;
  /** 组 1 合计三角（= leaf + flower 分项之和） */
  cardTriangles: number;
  /** 组 1 合计卡数（= leafCards + flowerCards） */
  cardCount: number;
}

/** mountSlots 模式逐槽账目（slot 序号 + 该槽组 0 皮/双卡种分项——皮含跨槽恒等拓扑） */
export interface SyringaSlotStats extends SyringaCardSplit {
  slot: number;
  barkTriangles: number;
}

/** mountLevels 模式逐档账目（LOD 档位 + 该档组 0 皮/双卡种分项——档间可比的取证面） */
export interface SyringaLevelStats extends SyringaCardSplit {
  level: ProceduralLevel;
  barkTriangles: number;
}

/** mountCards 模式逐卡账目（卡位 + 该卡组 0 皮/双卡种分项——双卡人口对照的取证面） */
export interface SyringaCardModeStats extends SyringaCardSplit {
  preset: string;
  barkTriangles: number;
}

/** window.__syringa 句柄（类型在 runtime，bootstrap 经 import type 声明 window 槽） */
export interface SyringaHandle {
  /** 构建锚点丛并挂载（已挂则先摘再建——同位重建）；x/z 为落点（缺省原点）；preset =
   *  双卡卡位（缺省 'default' 盛花紫花序身份卡——观花资产 default 即身份卡〔春
   *  4–5 月身份季盛花统计态：深绿叶幕 + 枝上段直立紫圆锥序群〕；'foliage' 纯叶
   *  无花态〔几何随卡分源——侧芽圆锥序卡路由改全对列叶卡〕） */
  mount(opts?: { x?: number; z?: number; preset?: SyringaMaterialPresetId }): void;
  /** 双卡并排挂载（Step 4 双卡验收载体）：同槽同 seed 双卡沿 X 一字排开（i−0.5×
   *  spacing——A 左 default / B 右 foliage）；spacing 缺省 5m（slot-0 冠幅 ≈3.08m
   *  防交叠）；presets 可选覆写卡序（缺省双卡序）；与 mount/mountWindDemo/
   *  mountSlots 互斥（先 unmount 再建）；每 Mesh castShadow +
   *  customDepthMaterial（与 mount 单丛同待遇） */
  mountCards(opts?: { spacing?: number; presets?: readonly SyringaMaterialPresetId[] }): void;
  /** 风动演示：build() 一次锚点源（default 卡）→ InstancedMesh ×N（缺省 3）间距 5m
   *  一排挂 scene 兄弟组；桶几何挂 aSeed 各异（≥2 棵同槽丛不同相位摆动的验收载体）
   *  ；已挂先摘再建 */
  mountWindDemo(count?: number): void;
  /** 8 槽批量挂载（批量出图面）：slot i ∈ 0..7 各 build({seed: morphSeedOf(id,i), preset})
   *  独立 Mesh（跨槽几何各异——InstancedMesh 不适用）挂一个 'syringa-dev-slots'
   *  组直挂 scene 兄弟层；4×2 行主序网格（slot 0–3 前排 z=0、slot 4–7 后排 z=+spacing
   *  ；x=(i%4−1.5)×spacing）；spacing 缺省 5m（展开槽冠幅最大 ≈3.952m 防交叠——
   *  slot-5 大体量端 3.952）；preset 缺省 'default'（散布背景主用例同相）；
   *  与 mount/mountCards/mountWindDemo 互斥（先 unmount 再建） */
  mountSlots(opts?: { spacing?: number; preset?: SyringaMaterialPresetId }): void;
  /** 档位强制挂载（档间取证面）：指定槽（缺省 0；越界 warn + no-op）三档实例沿 X
   *  一字排开——high 左（−spacing）/ mid 中（0）/ low 右（+spacing），spacing 缺省 5m；
   *  每档 build({seed: morphSeedOf(id, slot), level, preset}) 独立 Mesh（castShadow）+
   *  逐档深度材质同源消费 source.customDepthMaterial（level 已档位匹配；fake build
   *  不带字段回退自建 createSyringaCanopyDepthMaterial(level)）；preset 缺省
   *  'default'；与 mount/mountCards/mountWindDemo/mountSlots 互斥（先 unmount 再建） */
  mountLevels(opts?: { slot?: number; spacing?: number; preset?: SyringaMaterialPresetId }): void;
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
  /** 固定机位取景：distance 米（缺省 14.5 = **M14 档**——2.814m 涌现主体 @14.5m ≈
   *  5.2× 族视角比〔任务书裁定 9：工程主窗 2.8m ×5.2 ≈ 14–15m——山茶 2.6m/14 ≈
   *  5.4× 同带〕；包围球 ≈2.55m 核验通过）/ azimuthDeg 方位（缺省 35）/ elevationDeg 仰角（缺省 8，水平为 0） */
  view(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 双卡排中心机位：目标 = 组位（双卡 −0.5s/+0.5s 的几何中心即组位）视心高 ≈1.40；
   *  缺省 distance 9 / azimuth 35 / elevation 8——双卡横向总跨 = 1×5 + 3.08 ≈
   *  8.1m（「distance ≈ 实宽上取留边」族内定档法——对照帧适配档，单丛基线恒
   *  M14 同距比不复用；山茶 7/6.6 同档） */
  viewCards(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 8 槽全景固定机位：目标 = 网格中心（组位 + (0, 0, spacing/2)）；缺省 distance
   *  19 / azimuth 35 / elevation 16——4×2×5m 网格含冠幅实宽 ≈18.95m，19m 距离
   *  35° 斜视 16° 俯角下 8 丛全入画可辨留边（山茶 16/15.95 同式随冠幅取距档） */
  viewSlots(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单槽特写机位：球坐标绕该槽丛位（复用 view 公式，目标 = 该槽 x/z、视心高 ≈1.40）；
   *  缺省 distance 14.5 / azimuth 35 / elevation 8（同 view = M14 档）；slot 越界（<0
   *  或 >7）warn + no-op */
  viewSlot(slot: number, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 三丛全景固定机位：目标 = 排中心（组位，三丛 −s/0/+s 几何中心即组位）视心高
   *  ≈1.40；缺省 distance 14 / azimuth 35 / elevation 16——三丛一字排横向总跨 =
   *  2×5 + 3.95 ≈ 13.95m（35° 斜视横向投影 ≈11.5m），14m 上取留边（山茶 10/9.9
   *  同式随冠幅取距档） */
  viewLevels(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单档特写机位（viewSlot 的档位版）：球坐标绕该档丛位（复用 view 公式，目标 = 该档
   *  x/z、视心高 ≈1.40）；缺省 distance 14.5 / azimuth 35 / elevation 8（M14 档）；
   *  level 非 high|mid|low 时 warn + no-op */
  viewLevel(level: ProceduralLevel, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 账目：挂载态 + 面数（组 0 皮 + 组 1 卡**双卡种分项**——对列叶/序卡 v 域分治扫描；
   *  顶层恒「总量」语义，cards 模式 = 双卡合计、slots 模式 = 8 丛合计、levels 模式 =
   *  三档合计；皮 = 骨架/干拓扑跨槽跨卡源恒等 3252〔High〕，卡 = 双卡种分源人口
   *  〔default 对列叶 2780 + 序卡 25 / foliage 全对列叶 2805——**置换守恒型**双卡
   *  总面同值 8862；Low default = 对列叶壳 + 序面壳卡〕；
   *  cardTriangles/cardCount = 组 1 合计口径〔分项之和〕） */
  stats(): {
    mounted: boolean;
    barkTriangles: number;
    leafTriangles: number;
    flowerTriangles: number;
    leafCards: number;
    flowerCards: number;
    /** 组 1 合计（= leaf + flower 分项之和——gardeniaStage 同名口径的兼容位） */
    cardTriangles: number;
    /** 组 1 合计卡数（= leafCards + flowerCards） */
    cardCount: number;
    /** mountCards 模式逐卡账目（2 项序 A/B；其余模式 = undefined） */
    cards?: SyringaCardModeStats[];
    /** mountSlots 模式逐槽账目（8 项；其余模式 = undefined） */
    slots?: SyringaSlotStats[];
    /** mountLevels 模式逐档账目（3 项序 high/mid/low；其余模式 = undefined——不锁真实
     *  档位面数，档间数值由 LOD 代理侧测试覆盖） */
    levels?: SyringaLevelStats[];
  };
  /** 终结：unmount + 停转台（幂等；window 槽摘除由组合根负责） */
  dispose(): void;
}

/** 风动演示 aSeed 值（前 3 实例固定各异；超出走黄金角序列续接，任意 count 互异） */
const WIND_DEMO_SEEDS = [0.13, 0.41, 0.87];
/** 风动演示实例间距（米）——同槽丛一排摆动差异的观察距离（slot-0 冠幅 ≈3.08m 防交叠余量） */
const WIND_DEMO_SPACING = 5;
/** 形态族槽位数（meta.shapeFamily.size = 8——常量镜像，避免仅取整数为 import 整个 meta 类型面） */
const SLOT_COUNT = 8;
/** slots 网格列数（4×2 行主序：slot 0–3 前排、slot 4–7 后排） */
const SLOT_COLUMNS = 4;
/** slots 缺省间距（米）——展开槽冠幅最大 ≈3.952m（8 槽实测带 w 2.205–3.952 双卡合读，
 *  slot-5 大体量端 3.952——Step 3a 探针 2026-10-18 + 3c 复核），5m 留 ≈1.05m
 *  防交叠（山茶/紫荆 4–5m 的同式防交叠档随冠幅取距；网格机位与网格几何绑定） */
const SLOTS_DEFAULT_SPACING = 5;
/** LOD 三档排布与账目序（mountLevels：high 左 / mid 中 / low 右） */
const LEVEL_ORDER: ProceduralLevel[] = ['high', 'mid', 'low'];
/** levels 缺省间距（米）——沿用 SLOTS_DEFAULT_SPACING 防交叠依据（展开槽冠幅最大 ≈3.952m） */
const LEVELS_DEFAULT_SPACING = SLOTS_DEFAULT_SPACING;
/** viewLevels 缺省距离（米）——三丛横向总跨 = 2×5 + 3.95 ≈ 13.95m，35° 斜视横向
 * 投影 ≈11.5m「distance ≈ 实宽投影」口径上取留边（山茶 10/9.9 同式随冠幅取距档） */
const LEVELS_VIEW_DISTANCE = 14;
/** 双卡排缺省间距（米）——双卡并排对照：slot-0 冠幅 ≈3.08（High 实测 X 段——双卡
 *  同骨架共享 + 皮面跨卡恒等 3252），5m 留 ≈1.92m 防交叠（双卡同骨架不同人口/
 *  材质，对照判读清晰间隔——山茶 4/2.6 同式随冠幅取距档） */
const CARDS_DEFAULT_SPACING = 5;
/** viewCards 缺省距离（米）——双卡横向总跨 = 1×5 + 3.08 ≈ 8.1m，9m 上取留边（对照
 *  帧适配档「distance ≈ 实宽」族内定档法——单丛基线恒 M14 不复用；山茶 7/6.6
 *  同式随冠幅取距档） */
const CARDS_VIEW_DISTANCE = 9;
/** viewSlots 缺省距离（米）——4×2×5m 网格含冠幅实宽 ≈3×5+3.95 ≈ 18.95m，19m
 *  （山茶 16/15.95 同式随冠幅取距档——8 丛全入画可辨留边） */
const SLOTS_VIEW_DISTANCE = 19;
/** 取景视心高（米）——**丛心中点口径**（落叶开展圆丛多干密丛整丛剪影——视觉重心
 *  = 几何中点：slot-0 涌现 2.814 中点 1.407——0.05 步进下取 **1.40**〔任务书
 *  裁定 9 派遣值 ≈1.4 落位——2.8m 丛高半高；gardenia 1.3257 中点 0.663→0.65
 *  同档步进取整法〕；山茶 1.35 / hibiscus 1.3 / 杜鹃 0.75 / rosa 0.75 同判〔密丛
 *  整丛剪影〕；vs euonymus 0.55 / pittosporum 0.75 / nandina 0.85 叶冠带口径
 *  〔二段剪影端〕——本例密生地板 0.50 + 首过渡 0.20 近地面密丛 = 整丛连续叶幕，
 *  无二段剪影不取叶冠带口径记档，见模块头「丛高参考」） */
const VIEW_TARGET_Y = 1.4;
/** view 缺省距离（米）——**M14 中大灌木档**（族内回归第四例、观花第四例——hibiscus/
 *  山茶/紫荆后）：slot-0 涌现 2.814m 主体 @14.5m ≈ 5.2× 族视角比（任务书裁定 9：
 *  工程主窗 2.8m ×5.2 ≈ 14–15m——山茶 2.6m/14 ≈ 5.4× 同带）；包围球 ≈2.55m
 *  核验通过（012.3 culled 教训） */
const VIEW_DISTANCE = 14.5;

/** 组 1 双卡种分项（v 域分治扫描：三角形首顶点 v ∈ [3.0, 6.0) → 侧芽圆锥序卡，
 *  其余 → 对列叶卡——冻结 uv 契约②的消费面读数；卡 6 顶点同 v 域，首顶点判别
 *  即整卡判别） */
const splitCards = (geometry: THREE.BufferGeometry): SyringaCardSplit => {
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
export function createSyringaHandle(deps: SyringaStageDeps): SyringaHandle {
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
  /** 构建函数（deps.build 注入位——测试 seam；缺省 syringa asset build 行为不变） */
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
      const depth = createSyringaCanopyDepthMaterial(level);
      depths.push(depth);
      mesh.customDepthMaterial = depth;
    }
    return mesh;
  };

  return {
    mount(opts = {}) {
      this.unmount();
      source = buildAsset({ preset: opts.preset ?? 'default' }); // 缺省 = slot-0 锚点 morphSeed + default 盛花紫花序身份卡（观花身份资产 default 即身份卡——视觉定调基准）
      group = new THREE.Group();
      group.name = 'syringa-dev-stage';
      group.position.set(opts.x ?? 0, 0, opts.z ?? 0);
      group.add(makeTreeMesh(source, mountDepths));
      deps.scene.add(group);
    },
    mountCards(opts = {}) {
      this.unmount();
      cardsSpacing = opts.spacing ?? CARDS_DEFAULT_SPACING;
      cardsGroup = new THREE.Group();
      cardsGroup.name = 'syringa-dev-cards';
      // 双卡同 seed 同骨架（卡间骨架一致性判读前提——双卡 rng 恒等 40665 六组合真流实测）：
      // 只差卡人口与材质（foliage 几何分源：侧芽圆锥序卡路由改全对列叶卡）；A default /
      // B foliage（双卡并排位——结构级变体同框对照：盛花紫花序 ∥ 无花绿叶〔冠变干不变〕
      // ——卡序惯例第七例的出图语义；**置换守恒型**：A/B 卡总数互差恰序卡人口
      // 〔2780 + 25 vs 2805〕、总面同值 8862——序卡 1:1 置换伴生叶的结构性保证）
      const presets: SyringaMaterialPresetId[] = opts.presets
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
        windCardDepth = createSyringaCanopyDepthMaterial();
        mesh.customDepthMaterial = windCardDepth;
      }
      windGroup = new THREE.Group();
      windGroup.name = 'syringa-dev-wind';
      windGroup.add(mesh);
      deps.scene.add(windGroup);
    },
    mountSlots(opts = {}) {
      this.unmount();
      slotsSpacing = opts.spacing ?? SLOTS_DEFAULT_SPACING;
      slotsGroup = new THREE.Group();
      slotsGroup.name = 'syringa-dev-slots';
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
        console.warn(`[syringaStage] mountLevels: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      this.unmount();
      levelsSpacing = opts.spacing ?? LEVELS_DEFAULT_SPACING;
      levelsGroup = new THREE.Group();
      levelsGroup.name = 'syringa-dev-levels';
      const preset = opts.preset ?? 'default';
      for (let index = 0; index < LEVEL_ORDER.length; index++) {
        const level = LEVEL_ORDER[index]!;
        // 同槽同 seed 三档：档位是唯一变量（档间色/形连续可比的取证前提；default
        // Low = 逐保留簇对列叶壳卡 + 序面壳卡隔簇访问——**Low 双卡几何互异**（序面
        // 壳卡人口差 28 面——观花资产紫花冠混相无叶色承载位 ⇒ 花域壳卡唯一远读承载
        // ，判例第四例〕；**Mid 序位恒入选**——末对首卡 j = 8 恒入选 ⇒ Mid 序卡 =
        // High 序卡恒等〔25 = 25——1 序/簇的结构性保证，花身份 Mid 延续第七例〕；
        // seed 口径同 mountSlots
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
      // 目标高 ≈ 丛心中点视心档（2.814m 锚点丛中点 1.407 → 0.05 步进下取 1.40，见模块头「丛高参考」；丛未挂时回退原点）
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
        console.warn(`[syringaStage] viewSlot: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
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
        console.warn(`[syringaStage] viewLevel: 未知档位 ${String(level)}（high|mid|low）——no-op`);
        return;
      }
      const gx = levelsGroup?.position.x ?? 0;
      const gz = levelsGroup?.position.z ?? 0;
      placeCamera(gx + levelOffsetX(index), gz, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    stats() {
      const sumSplit = (list: (SyringaCardSplit & { barkTriangles: number })[]): SyringaCardSplit & { bark: number } => {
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
        const levels: SyringaLevelStats[] = levelsSources.map((tree, index) => {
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
        const slots: SyringaSlotStats[] = slotsSources.map((tree, slot) => {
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
        const cardStats: SyringaCardModeStats[] = cardsSources.map((tree, i) => {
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
