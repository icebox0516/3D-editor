/**
 * runtime/procedural/tree/cercis/cercisStage —— window.__cercis
 * DEV 出图面（T014.9 Step 3c；camelliaStage 同构复制——**灌木族第九成员 +
 * 族内观花子域第五例（卡序惯例纯消费第三例）+ 豆科灌木首例〔第九科〕+ 早春
 * 花轴首例〔花期轴第五式：春 4–5 ∥ 夏 7–10 ∥ 连续 4–9 ∥ 冬春 1–4 ∥ 早春
 * 3–4〕+ 干生花〔cauliflory〕挂点首例〔挂点第五式〕+ 先花后叶时序首例 +
 * 心形全缘近圆叶轮廓〔族内叶轮廓新语言〕**〔双卡（default 裸枝满花身份卡 ∥
 * foliage 无花绿叶态〔presetSplitsGeometry 结构级分源〕）的出图语义**：方法
 * 零新面，数值面换紫荆实数 + **shrub family 第九例 Stage〔taxonomy 8→9
 * 第九消费者的 DEV 载体〕+ 机位档 M14 中大档观花第三例**（slot-0 涌现
 * 3.3194m 主体 @17m ≈ 5.1×——任务书裁定 8〔主域中值 3.2 ×5.2 ≈ 16.6 ∈
 * 13–24m 视角比读窗，hibiscus 2.668@14 ≈ 5.2× / camellia 2.543@14 ≈ 5.5×
 * 同档带〕）。
 *
 * 职责：slot-0 锚点丛的构建+挂载+转台+取景句柄工厂——build({ preset })（缺省
 * morphSeed 即锚点；**preset 双卡透传**——几何路由两卡源（default 卡内容分源：
 * **干生束卡**〔皮面站位 posHash 零 rng 入选 + 反向梯度密度带主干密→幼枝稀
 * + 束内朵级统计 SDF〕+ 近零残叶稀疏掩码〔先花后叶裸枝相——hab2 盛花近无叶
 * 读向〕；foliage 恒全互生单叶大卡——花路由结构性关闭）、冠卡材质双卡尾参
 * 〔default 双域全配方 / foliage 叶域 only 键控兜底——叶色两卡同源〕）→ Mesh
 * 挂**独立 Group 直挂渲染 scene**（contentGroup 兄弟——天然不参与拾取/大纲/
 * 撤销栈，沿 T003.2 散布 root 的 D5 先例）；连续渲染模式下转台 = 自有 rAF
 * 每帧转 group；view() 定距/方位/仰角取景（写主相机 + controls.target——球
 * 坐标口径与家族 Stage 同款 = docs/procedural-assets/shadow-visual-sop.md
 * §3：主方位 az35 / 逆光 az215–275 / 侧方位 az110–125，缺省 **17m/35°/8° =
 * M14 机位档**〔3.3194m 涌现主体 @17m ≈ 5.1× 族视角比；包围球 ≈3.0m 核验
 * 通过〔bbox 半对角 = 0.5·√(3.83²+3.33²+3.15²)〕——012.3 culled 教训：M14
 * 级中距无 cull 风险，远景 canopy 帧机位按包围球体量另核〕。**mountCards
 * 双卡并排位**（Step 4 双卡验收载体——同 seed 同骨架对照：default ∥
 * foliage）：同槽同 seed 两卡沿 X 一字排开（A x=−0.5s default 左〔裸枝满花
 * 身份卡——早春 3–4 月身份季「先花后叶」盛花统计态〕→ B x=+0.5s foliage
 * 右〔无花绿叶态〕——n=2 居中序 (i−(n−1)/2)·s，排中心 = 组位恒真）：同
 * seed 同骨架（双卡 rng 恒等 71601——骨架/簇位/卡候选生成不读 preset + 卡
 * 内容分源只进消费后映射的结构性保证；default 残叶 281 + 束卡 511 = 792 卡
 * vs foliage 全单叶 3924 卡——**减载型双卡对账不变量**：default.leafCards
 * 〔近零掩码后〕⊂ foliage.leafCards〔全存活集〕+ default.fascicleCards =
 * 皮面站位 posHash 人口〔独立派生零 rng〕；**冠变干不变**：两卡干/皮相同渲
 * 〔皮 4644 跨卡恒等〕）；viewCards 排中心机位（目标 = 组位，视心高同
 * VIEW_TARGET_Y）。mountWindDemo(count) 风动验收载体——build() 一次锚点源
 * （default 卡）→ InstancedMesh ×N 间距 5m 一排，桶几何挂 aSeed
 * InstancedBufferAttribute（值各异 → 同槽丛不同相位摆动，D19.7）+
 * customDepthMaterial（build 产物自带 source.customDepthMaterial 同源消费 =
 * SOP §1.4「DEV 同源」；fake build 注入不带字段时才回退自建
 * createCercisCanopyDepthMaterial，见边界段）+ castShadow；
 * freezeTime/unfreezeTime 转调注入的 time deps（锚点取证冻结风相位）。
 * mountSlots 8 槽批量出图面（preset 可选缺省 default——散布背景主用例同相）
 * 4×2 行主序网格（间距缺省 5m——展开槽冠幅最大 ≈4.58m 防交叠余量 ≈0.42m
 * 〔proceduralProfile 实测带 w 2.9–4.58，slot-5 大体量端 foliage 4.575〕）；
 * mountLevels 档位强制出图面（preset 可选同缺省）——三档沿 X 一字排开
 * （high 左 / mid 中 / low 右；**Low 双卡几何互异最强化端**——卡种人口全异
 * 〔default 束面壳卡隔 2 取 1 256 + 顶位残叶最小壳档 55 ∥ foliage 隔簇叶壳
 * 316——观花资产花面壳卡唯一远读承载判例第五例，vs nandina Low 双卡恒等的
 * 记档差分〕；**Mid 身份集不掩码**——default Mid 卡集 = High 卡集恒等〔束卡
 * + 近零残叶不掩码；j%3<1 掩码仅 foliage 全叶载消费——减载型双卡的 Mid
 * 语义〕）；转台旋转目标 = 当前挂载的主组（单丛 / cards / slots / levels；
 * 风动排不转——平排观察语义不变）。deps.build 注入位 = 测试 seam（缺省
 * cercis asset build，产品路径不变）。边界：DEV 专用（组合根 bootstrap
 * import.meta.env.DEV 守卫挂 window.__cercis〔T032 表驱动装配——
 * speciesRegistry 行 stage 工厂派生〕，生产零痕迹）；资源所有权归本句柄——
 * unmount/dispose 摘自己的 group 并 dispose source 资源（geometry/material/
 * customDepthMaterial）与自建回退深度材质/InstancedMesh 实例缓冲（build 契约
 * 每次调用 new 全部资源，绝无缓存共享误拆——双卡两份 source 逐一释放；深度
 * 材质两路对账：源带的归 disposeSource、fake build 不带字段时回退自建的进
 * 自持数组释放）；rAF 成对取消、unmount/dispose 幂等；time deps 未注入时
 * freeze/unfreeze 为 no-op。
 * 丛高参考（机位 target y 基准——**3a 探针实测快照〔2026-10-14〕**）：紫荆
 * slot-0 锚 ≈**3.32m** 高（default 3.3194 / foliage 3.3334——骨架 rng 恒等
 * 同源；对 profile slot-0 锚 3.2 偏差 +3.7% ⊂ ±10% 几何锚准带——3a 两轮
 * 收档回调后〔枝级垂直化 + 干外拱 segs 6/5 段数比收档，见基线
 * note-cercis-budget〕），冠幅 X ≈3.74 / Z ≈3.12 段（8 槽带 h 3.02–4.33 /
 * w 2.9–4.58，w/h 0.840–1.203 ⊆ 族工程带 [0.74,1.22] **无越带槽**——扇形
 * 开张谱）；**多干扇形开张 V 形丛整丛剪影**（6 干基盘丛发射 + 近地面密生
 * 地板段的整丛连续读向——但 default 裸枝相透空度高，剪影重心仍取几何中点）
 * → 视心取 **1.6**（**丛心中点口径**（rosa 0.75 / hibiscus 1.3 / camellia
 * 1.35 / viburnum 2.15 同判——整丛剪影视觉重心 = 几何中点）：slot-0 高
 * 3.3194 中点 1.66——1.6 取整定档〔中点差 6cm @17m 帧内不可辨，出图连续性
 * ；hibiscus 2.668→1.3 同档步进取整法〕）；**材质树高锚 3.2m 本地单源直读**
 * （cercisMaterials 模块头——profile heightDomain 域中值 3.2 对账一致；涌现
 * 3.3194 偏差 **+3.7% 越 ±2% 锚准带**归校准轮〔材质侧回调位 = CER_WIND
 * position.y 行 + CER_LEAF_SHADE 冠基行 + 皮基部暗化带——本 Stage 零触碰，
 * 记档归 Step 4 判读输入；species 表 heightScale 0.3125 = 1/3.2 锚口径同源
 * 直录，漂移锁维持〕）；stats 锚点实数 = slot-0 High default 组 0 皮 4644 /
 * 残叶卡 281×2 = 562 / 干生束卡 511×2 = 1022（triangleCount **6228** =
 * 4644 + 1584——皮恒等拓扑跨槽跨卡源）；foliage 卡组 = 单叶 3924×2 = 7848
 * （foliage 总面 **12492** > default 6228——**减载型双卡**：default 总面
 * 结构性低于 foliage 全叶载〔先花后叶裸枝相〕，vs camellia 守恒式的记档
 * 差分——viburnum 裸枝丢弃同谱）；Mid default 2772（皮 1188 + 身份集不掩码
 * ——Mid 卡集 = High 卡集恒等）∥ foliage 3780；Low default 1234（束面壳
 * 卡 256 + 顶位残叶壳 55）∥ foliage 1244（隔簇叶壳 158 簇 ×2）。
 * 排距/机位档（随冠幅取距——族内同式防交叠档）：CARDS 5m（slot-0 冠幅
 * ≈3.83 防交叠余量 ≈1.17m）/ viewCards 10（双卡横向总跨 = 1×5 + 3.83 ≈
 * 8.8m，「distance ≈ 实宽上取留边」口径——camellia 7/6.25 同式〔对照帧
 * 适配档，单丛基线恒 M14〕）/ SLOTS 5m（展开槽冠幅最大 ≈4.58）/ viewSlots
 * 20（4×2×5m 网格含冠幅实宽 ≈3×5+4.58 ≈ 19.6m——20m 留边全入画可辨
 * 〔camellia 16/15.6 同式随冠幅取距档〕）/ LEVELS 5m / viewLevels 12（三丛
 * 跨 = 2×5+3.83 ≈ 13.8m，35° 斜视横向投影 ≈11.3m——12m 上取留边〔camellia
 * 10/9.1 同式档〕）/ WIND_DEMO 5m。
 * 取证机位能力缺口评估（3c 记档，归族门/Step 4 判读输入）：**干生束卡身份
 * 判读位**——束级统计花卡（物理束展布 0.032–0.048m + 朵 1–1.3cm 族内最小
 * 花档）@M14 档 ≈**2–3px 束级亚像素、朵级 ≈0.6px 零可辨**（任务书裁定 1
 * px 判读预算：同距 ≈山茶 6–10cm 大花的 1/8——朵级真比例链下界 3.5cm 的
 * 约 1/3；**束级判读 2m 超近帧承载**〔簇结构五要素纪律——杜鹃 2m/山茶
 * 3m+2m 同判：束簇成组性 + 紫红花色 + 干生贴枝位 + 反向梯度 + 老干灰白皮
 * 背景〕）；花色谱三端点统计谱紫红主导〔0.45/0.37/0.18〕远读 **crownBlossom
 * #9c5a72 紫红花雾冠色行承载**（远读分层第四例——hibiscus/杜鹃/山茶后；
 * 花被覆枝干面 30–50% hab1 读向——裸枝灰白 × 紫红花雾远距混相）；**
 * 观花覆盖读数沿花色主轴口径**〔014.7 带失效裁定延伸——**紫红花轴主读数 +
 * 白端伪影不入花读数**，归 Step 4 判读〕；**心形全缘单叶判读**——阔心形
 * /近圆形包络 + 基部深心形凹 + 先端急尖 + 全缘（0.055–0.095m 大卡 @2m ≈
 * 28–48px——近帧可辨档；远读全缘圆叶剪影）；**皮两段强对比档**——老干
 * 灰白-灰褐亮端 ↔ 当年生红褐-暗红褐暗端（段间 R−G 差 61→17——第九式强
 * 对比〔干生花近景载体：老干皮面即花束背景幕〕）+ 皮孔细点弱表达 High
 * only 在 near-2m 档可读；M14 主方位中距丛形/密度/盛花混相读向 + 远景
 * canopy 帧（表示过渡带外 + distribution 探针佐证——012.3 教训：机位按
 * 包围球体量校验，≈3.0m 包围球对 midToCanopy 屏高比换算勿 cull）。
 */
import * as THREE from 'three';
import { build, meta } from '../../assets/asset_shrub_cercis.asset';
import { morphSeedOf } from '../../../../domain/assets';
import type { ProceduralLevel } from '../../../../domain/assets';
import type { ProceduralBuild } from '../../types';
import { createCercisCanopyDepthMaterial } from './cercisMaterials';
import type { CercisMaterialPresetId } from './cercisMaterials';
import type { InstanceSource } from '../../../instancing/InstancedAssetPool';

/** 取景依赖：主相机 + 轨道控制目标（结构类型——bootstrap 注入 renderer 实件，测试可注桩） */
export interface CercisStageDeps {
  /** 挂载目标（渲染 scene；scene 兄弟组不参与拾取——D5） */
  scene: THREE.Object3D;
  camera?: { position: THREE.Vector3 };
  controls?: { target: THREE.Vector3; update(): void };
  /** uTime 时钟控制（结构类型——bootstrap 注入 Renderer.uTime；锚点取证冻结风相位） */
  time?: { freeze(): void; unfreeze(): void };
  /** 构建函数注入位（缺省 = cercis asset build；测试注桩 fake build——preset/
   *  level 透传断言不依赖真实路由落地时序；产品路径 bootstrap 不传，行为不变） */
  build?: ProceduralBuild;
}

/** 组 1 双卡种分项（单叶卡 / 干生束卡——v 域分治：v∈[0.0,2.97] 单叶卡 /
 *  v∈[3.0,5.95] 花束域〔u = 逐卡相位——花木族花/果卡契约〕；default = 近零
 *  残叶稀疏掩码 + 干生束卡〔**减载型**：残叶 ⊂ foliage 全存活集 + 束卡 =
 *  皮面站位 posHash 独立人口〕/ foliage 恒全单叶大卡〔花路由结构性关闭——花
 *  分项恒 0 的结构性保证〕；Low 壳卡归账同口径〔default Low = 顶位残叶最小
 *  壳档 + 束面壳卡隔 2 取 1——**Low 双卡几何互异最强化端**（卡种人口全异）
 *  vs nandina Low 双卡恒等记档——观花资产花域壳卡唯一远读承载判例第五例〕；
 *  2 tri/卡守恒；cardTriangles/cardCount = 组 1 合计口径〔camelliaStage
 *  同名口径的兼容位 = 分项之和〕） */
export interface CercisCardSplit {
  /** 单叶卡三角（组 1 叶域分项——default 近零残叶 / foliage 全人口） */
  leafTriangles: number;
  /** 干生束卡三角（组 1 花束域分项——default 干生束卡〔干生花 cauliflory
   *  挂点第五例人口——族内最小花档 1–1.3cm 束级统计〕；Low default = 束面
   *  壳卡人口） */
  flowerTriangles: number;
  /** 单叶卡数（= leafTriangles / 2） */
  leafCards: number;
  /** 束卡数（= flowerTriangles / 2） */
  flowerCards: number;
  /** 组 1 合计三角（= leaf + flower 分项之和） */
  cardTriangles: number;
  /** 组 1 合计卡数（= leafCards + flowerCards） */
  cardCount: number;
}

/** mountSlots 模式逐槽账目（slot 序号 + 该槽组 0 皮/双卡种分项——皮含跨槽恒等拓扑） */
export interface CercisSlotStats extends CercisCardSplit {
  slot: number;
  barkTriangles: number;
}

/** mountLevels 模式逐档账目（LOD 档位 + 该档组 0 皮/双卡种分项——档间可比的取证面） */
export interface CercisLevelStats extends CercisCardSplit {
  level: ProceduralLevel;
  barkTriangles: number;
}

/** mountCards 模式逐卡账目（卡位 + 该卡组 0 皮/双卡种分项——双卡人口对照的取证面） */
export interface CercisCardModeStats extends CercisCardSplit {
  preset: string;
  barkTriangles: number;
}

/** window.__cercis 句柄（类型在 runtime，bootstrap 经 import type 声明 window 槽） */
export interface CercisHandle {
  /** 构建锚点丛并挂载（已挂则先摘再建——同位重建）；x/z 为落点（缺省原点）；preset =
   *  双卡卡位（缺省 'default' 裸枝满花身份卡——观花资产 default 即身份卡〔先花后叶
   *  早春盛花统计态〕；'foliage' 无花绿叶态〔几何随卡分源——default 干生束卡 + 近零
   *  残叶路由改全单叶大卡〕） */
  mount(opts?: { x?: number; z?: number; preset?: CercisMaterialPresetId }): void;
  /** 双卡并排挂载（Step 4 双卡验收载体）：同槽同 seed 双卡沿 X 一字排开（i−0.5×
   *  spacing——A 左 default / B 右 foliage）；spacing 缺省 5m（slot-0 冠幅 ≈3.83m
   *  防交叠）；presets 可选覆写卡序（缺省双卡序）；与 mount/mountWindDemo/
   *  mountSlots 互斥（先 unmount 再建）；每 Mesh castShadow +
   *  customDepthMaterial（与 mount 单丛同待遇） */
  mountCards(opts?: { spacing?: number; presets?: readonly CercisMaterialPresetId[] }): void;
  /** 风动演示：build() 一次锚点源（default 卡）→ InstancedMesh ×N（缺省 3）间距 5m
   *  一排挂 scene 兄弟组；桶几何挂 aSeed 各异（≥2 棵同槽丛不同相位摆动的验收载体）
   *  ；已挂先摘再建 */
  mountWindDemo(count?: number): void;
  /** 8 槽批量挂载（批量出图面）：slot i ∈ 0..7 各 build({seed: morphSeedOf(id,i), preset})
   *  独立 Mesh（跨槽几何各异——InstancedMesh 不适用）挂一个 'cercis-dev-slots'
   *  组直挂 scene 兄弟层；4×2 行主序网格（slot 0–3 前排 z=0、slot 4–7 后排 z=+spacing
   *  ；x=(i%4−1.5)×spacing）；spacing 缺省 5m（展开槽冠幅最大 ≈4.58m 防交叠——
   *  slot-5 大体量端 foliage 4.575）；preset 缺省 'default'（散布背景主用例同相）；
   *  与 mount/mountCards/mountWindDemo 互斥（先 unmount 再建） */
  mountSlots(opts?: { spacing?: number; preset?: CercisMaterialPresetId }): void;
  /** 档位强制挂载（档间取证面）：指定槽（缺省 0；越界 warn + no-op）三档实例沿 X
   *  一字排开——high 左（−spacing）/ mid 中（0）/ low 右（+spacing），spacing 缺省 5m；
   *  每档 build({seed: morphSeedOf(id, slot), level, preset}) 独立 Mesh（castShadow）+
   *  逐档深度材质同源消费 source.customDepthMaterial（level 已档位匹配；fake build
   *  不带字段回退自建 createCercisCanopyDepthMaterial(level)）；preset 缺省
   *  'default'；与 mount/mountCards/mountWindDemo/mountSlots 互斥（先 unmount 再建） */
  mountLevels(opts?: { slot?: number; spacing?: number; preset?: CercisMaterialPresetId }): void;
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
  /** 固定机位取景：distance 米（缺省 17 = **M14 档**——3.3194m 涌现主体 @17m ≈ 5.1×
   *  族视角比〔任务书裁定 8：主域中值 3.2 ×5.2 ≈ 16.6 上取——13–24m 读窗〕；包围球
   *  ≈3.0m 核验通过）/ azimuthDeg 方位（缺省 35）/ elevationDeg 仰角（缺省 8，水平为 0） */
  view(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 双卡排中心机位：目标 = 组位（双卡 −0.5s/+0.5s 的几何中心即组位）视心高 ≈1.6；
   *  缺省 distance 10 / azimuth 35 / elevation 8——双卡横向总跨 = 1×5 + 3.83 ≈
   *  8.8m（「distance ≈ 实宽上取留边」族内定档法——对照帧适配档，单丛基线恒
   *  M14 同距比不复用；camellia 7/6.25 同档） */
  viewCards(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 8 槽全景固定机位：目标 = 网格中心（组位 + (0, 0, spacing/2)）；缺省 distance
   *  20 / azimuth 35 / elevation 16——4×2×5m 网格含冠幅实宽 ≈19.6m，20m 距离
   *  35° 斜视 16° 俯角下 8 丛全入画可辨留边（camellia 16/15.6 同式随冠幅
   *  取距档） */
  viewSlots(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单槽特写机位：球坐标绕该槽丛位（复用 view 公式，目标 = 该槽 x/z、视心高 ≈1.6）；
   *  缺省 distance 17 / azimuth 35 / elevation 8（同 view = M14 档）；slot 越界（<0
   *  或 >7）warn + no-op */
  viewSlot(slot: number, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 三丛全景固定机位：目标 = 排中心（组位，三丛 −s/0/+s 几何中心即组位）视心高
   *  ≈1.6；缺省 distance 12 / azimuth 35 / elevation 16——三丛一字排横向总跨 =
   *  2×5 + 3.83 ≈ 13.8m（35° 斜视横向投影 ≈11.3m），12m 上取留边（camellia
   *  10/9.1 同式随冠幅取距档） */
  viewLevels(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单档特写机位（viewSlot 的档位版）：球坐标绕该档丛位（复用 view 公式，目标 = 该档
   *  x/z、视心高 ≈1.6）；缺省 distance 17 / azimuth 35 / elevation 8（M14 档）；
   *  level 非 high|mid|low 时 warn + no-op */
  viewLevel(level: ProceduralLevel, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 账目：挂载态 + 面数（组 0 皮 + 组 1 卡**双卡种分项**——单叶/束卡 v 域分治扫描；
   *  顶层恒「总量」语义，cards 模式 = 双卡合计、slots 模式 = 8 丛合计、levels 模式 =
   *  三档合计；皮 = 骨架/干拓扑跨槽跨卡源恒等 4644〔High〕，卡 = 双卡种分源人口
   *  〔default 残叶 281 + 束卡 511 / foliage 全单叶 3924——**减载型** default
   *  总面 6228 < foliage 12492；Low default = 顶位残叶壳 + 束面壳卡〕；
   *  cardTriangles/cardCount = 组 1 合计口径〔分项之和〕） */
  stats(): {
    mounted: boolean;
    barkTriangles: number;
    leafTriangles: number;
    flowerTriangles: number;
    leafCards: number;
    flowerCards: number;
    /** 组 1 合计（= leaf + flower 分项之和——camelliaStage 同名口径的兼容位） */
    cardTriangles: number;
    /** 组 1 合计卡数（= leafCards + flowerCards） */
    cardCount: number;
    /** mountCards 模式逐卡账目（2 项序 A/B；其余模式 = undefined） */
    cards?: CercisCardModeStats[];
    /** mountSlots 模式逐槽账目（8 项；其余模式 = undefined） */
    slots?: CercisSlotStats[];
    /** mountLevels 模式逐档账目（3 项序 high/mid/low；其余模式 = undefined——不锁真实
     *  档位面数，档间数值由 LOD 代理侧测试覆盖） */
    levels?: CercisLevelStats[];
  };
  /** 终结：unmount + 停转台（幂等；window 槽摘除由组合根负责） */
  dispose(): void;
}

/** 风动演示 aSeed 值（前 3 实例固定各异；超出走黄金角序列续接，任意 count 互异） */
const WIND_DEMO_SEEDS = [0.13, 0.41, 0.87];
/** 风动演示实例间距（米）——同槽丛一排摆动差异的观察距离（slot-0 冠幅 ≈3.83m 防交叠余量） */
const WIND_DEMO_SPACING = 5;
/** 形态族槽位数（meta.shapeFamily.size = 8——常量镜像，避免仅取整数为 import 整个 meta 类型面） */
const SLOT_COUNT = 8;
/** slots 网格列数（4×2 行主序：slot 0–3 前排、slot 4–7 后排） */
const SLOT_COLUMNS = 4;
/** slots 缺省间距（米）——展开槽冠幅最大 ≈4.58m（8 槽实测带 w 2.9–4.58，slot-5
 * 大体量端 foliage 4.575——Step 3a 探针 2026-10-14），5m 留 ≈0.42m 防交叠
 * （camellia 4m/3.56 的同式防交叠档随冠幅取距；网格机位与网格几何绑定） */
const SLOTS_DEFAULT_SPACING = 5;
/** LOD 三档排布与账目序（mountLevels：high 左 / mid 中 / low 右） */
const LEVEL_ORDER: ProceduralLevel[] = ['high', 'mid', 'low'];
/** levels 缺省间距（米）——沿用 SLOTS_DEFAULT_SPACING 防交叠依据（slot-0 冠幅 X ≈3.83m） */
const LEVELS_DEFAULT_SPACING = SLOTS_DEFAULT_SPACING;
/** viewLevels 缺省距离（米）——三丛横向总跨 = 2×5 + 3.83 ≈ 13.8m，35° 斜视横向
 * 投影 ≈11.3m「distance ≈ 实宽投影」口径上取留边（camellia 10/9.1、rosa
 * 9/8.2 同式随冠幅取距档） */
const LEVELS_VIEW_DISTANCE = 12;
/** 双卡排缺省间距（米）——双卡并排对照：slot-0 冠幅 ≈3.83（High 实测 X 段——双卡
 * 同骨架共享 + 皮面跨卡恒等 4644），5m 留 ≈1.17m 防交叠（双卡同骨架不同人口/
 * 材质，对照判读清晰间隔——camellia 4m/2.25 同式随冠幅取距档） */
const CARDS_DEFAULT_SPACING = 5;
/** viewCards 缺省距离（米）——双卡横向总跨 = 1×5 + 3.83 ≈ 8.8m，10m 上取留边（对照
 * 帧适配档「distance ≈ 实宽」族内定档法——单丛基线恒 M14 不复用；camellia
 * 7/6.25 同式随冠幅取距档） */
const CARDS_VIEW_DISTANCE = 10;
/** viewSlots 缺省距离（米）——4×2×5m 网格含冠幅实宽 ≈3×5+4.58 ≈ 19.6m，20m
 * （camellia 16/15.6 同式随冠幅取距档——8 丛全入画可辨留边） */
const SLOTS_VIEW_DISTANCE = 20;
/** 取景视心高（米）——**丛心中点口径**（多干扇形开张 V 形丛整丛剪影——视觉重心
 * = 几何中点：slot-0 涌现 3.3194 中点 1.66——**1.6 取整定档**〔中点差 6cm
 * @17m 帧内不可辨，出图连续性；hibiscus 2.668→1.3 同档步进取整法〕；rosa
 * 0.75 / hibiscus 1.3 / camellia 1.35 / viburnum 2.15 同判〔整丛剪影〕；vs
 * euonymus 0.55 / pittosporum 0.75 / nandina 0.85 叶冠带口径〔二段剪影端〕
 * ——本例 6 干基盘丛发射整丛连续读向，不取叶冠带口径记档，见模块头「丛高参考」） */
const VIEW_TARGET_Y = 1.6;
/** view 缺省距离（米）——**M14 档**（族内中大档观花第三例——hibiscus/camellia
 * *Cercis* 对位带）：slot-0 涌现 3.3194m 主体 @17m ≈ 5.1× 族视角比（任务书
 * 裁定 8：主域中值 3.2 ×5.2 ≈ 16.6 上取——13–24m 读窗；hibiscus 2.668/14
 * ≈ 5.2× / camellia 2.543/14 ≈ 5.5× 同档带）；包围球 ≈3.0m 核验通过
 * （012.3 culled 教训） */
const VIEW_DISTANCE = 17;

/** 组 1 双卡种分项（v 域分治扫描：三角形首顶点 v ∈ [3.0, 6.0) → 干生束卡，
 *  其余 → 单叶卡——冻结 uv 契约②的消费面读数；卡 6 顶点同 v 域，首顶点判别
 *  即整卡判别） */
const splitCards = (geometry: THREE.BufferGeometry): CercisCardSplit => {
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
export function createCercisHandle(deps: CercisStageDeps): CercisHandle {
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
  /** 构建函数（deps.build 注入位——测试 seam；缺省 cercis asset build 行为不变） */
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
      const depth = createCercisCanopyDepthMaterial(level);
      depths.push(depth);
      mesh.customDepthMaterial = depth;
    }
    return mesh;
  };

  return {
    mount(opts = {}) {
      this.unmount();
      source = buildAsset({ preset: opts.preset ?? 'default' }); // 缺省 = slot-0 锚点 morphSeed + default 裸枝满花身份卡（观花身份资产 default 即身份卡——视觉定调基准）
      group = new THREE.Group();
      group.name = 'cercis-dev-stage';
      group.position.set(opts.x ?? 0, 0, opts.z ?? 0);
      group.add(makeTreeMesh(source, mountDepths));
      deps.scene.add(group);
    },
    mountCards(opts = {}) {
      this.unmount();
      cardsSpacing = opts.spacing ?? CARDS_DEFAULT_SPACING;
      cardsGroup = new THREE.Group();
      cardsGroup.name = 'cercis-dev-cards';
      // 双卡同 seed 同骨架（卡间骨架一致性判读前提——双卡 rng 恒等 71601）：只差卡人口
      // 与材质（foliage 几何分源：default 干生束卡 + 近零残叶路由改全单叶大卡）；
      // A default / B foliage（双卡并排位——结构级变体同框对照：裸枝满花 ∥ 无花
      // 绿叶〔冠变干不变〕——卡序惯例纯消费第三例的出图语义；**减载型**：A 卡面
      // 结构性少于 B〔先花后叶裸枝相〕）
      const presets: CercisMaterialPresetId[] = opts.presets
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
        windCardDepth = createCercisCanopyDepthMaterial();
        mesh.customDepthMaterial = windCardDepth;
      }
      windGroup = new THREE.Group();
      windGroup.name = 'cercis-dev-wind';
      windGroup.add(mesh);
      deps.scene.add(windGroup);
    },
    mountSlots(opts = {}) {
      this.unmount();
      slotsSpacing = opts.spacing ?? SLOTS_DEFAULT_SPACING;
      slotsGroup = new THREE.Group();
      slotsGroup.name = 'cercis-dev-slots';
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
        console.warn(`[cercisStage] mountLevels: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      this.unmount();
      levelsSpacing = opts.spacing ?? LEVELS_DEFAULT_SPACING;
      levelsGroup = new THREE.Group();
      levelsGroup.name = 'cercis-dev-levels';
      const preset = opts.preset ?? 'default';
      for (let index = 0; index < LEVEL_ORDER.length; index++) {
        const level = LEVEL_ORDER[index]!;
        // 同槽同 seed 三档：档位是唯一变量（档间色/形连续可比的取证前提；default
        // Low = 顶位残叶最小壳档 + 束面壳卡隔 2 取 1——**Low 双卡几何互异最强化端**
        // （卡种人口全异——花雾远读唯一承载 vs nandina Low 双卡恒等记档差分，
        // 判例第五例）；**Mid 身份集不掩码**（default Mid 卡集 = High 卡集恒等——
        // 减载型双卡的 Mid 语义）；seed 口径同 mountSlots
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
      // 目标高 ≈ 丛心中点视心档（3.3194m 锚点丛中点 1.66 → 1.6 取整定档，见模块头「丛高参考」；丛未挂时回退原点）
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
        console.warn(`[cercisStage] viewSlot: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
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
        console.warn(`[cercisStage] viewLevel: 未知档位 ${String(level)}（high|mid|low）——no-op`);
        return;
      }
      const gx = levelsGroup?.position.x ?? 0;
      const gz = levelsGroup?.position.z ?? 0;
      placeCamera(gx + levelOffsetX(index), gz, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    stats() {
      const sumSplit = (list: (CercisCardSplit & { barkTriangles: number })[]): CercisCardSplit & { bark: number } => {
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
        const levels: CercisLevelStats[] = levelsSources.map((tree, index) => {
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
        const slots: CercisSlotStats[] = slotsSources.map((tree, slot) => {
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
        const cardStats: CercisCardModeStats[] = cardsSources.map((tree, i) => {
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
