/**
 * runtime/procedural/tree/nigra/nigraStage —— window.__nigra DEV 出图面
 * （T030.2 Step 3c；mosoStage 同构复制——**竹族第二成员 + 观秆色卡谱系首位
 * 承证位**〔紫竹 *Phyllostachys nigra*，禾本科竹亚科刚竹属中型常绿散生竹
 * ·密集小丛 11 秆——散生密集端第二例〕的出图语义：方法零新面〔先例同构
 * 复制〕，数值面换紫竹实数 + **independentCanopy 通道第二例消费**〔speciesRegistry
 * nigra 行 independentCanopy 声明 buildNigraCanopyGeometry 工厂——CanopySourceCache
 * 按 registry 单源分流，零每物种 Runtime 算法；本 Stage 不触表示链（DEV 出图面
 * 只挂构建档，canopy 档归表示取证）〕）。
 *
 * 职责：slot-0 锚点丛的构建+挂载+转台+取景句柄工厂——build({ preset })（缺省
 * morphSeed 即锚点；**preset 双卡透传**——几何恒等色层路由〔F5：default 常态
 * 混龄点缀丛 ∥ mature 成熟紫黑观秆变体——零几何差分，对照帧即色层判读；**卡
 * 方向差异记档：moso powder = 幼相特化〔白粉色层〕∥ nigra mature = 成熟相特化
 * 〔ageT 分布重映射紫黑主导〕——物种观秆价值位差异非结构差异，位 2〕）→ Mesh
 * 挂独立 Group 直挂渲染 scene（contentGroup 兄弟——天然不参与拾取/大纲/撤销栈，
 * 沿 T003.2 散布 root 的 D5 先例）；连续渲染模式下转台 = 自有 rAF 每帧转 group；
 * view() 定距/方位/仰角取景（球坐标口径 = shadow-visual-sop §3：主方位 az35 /
 * 逆光 az215–275 / 侧方位 az110–125，缺省 **12m/35°/8° = M12 机位档消费**——
 * 6.8m 级中型丛主体〔×~1.77 放大档：moso M25 @13.67m ≈ ×1.8 的体量同构缩放档；
 * 012.3 教训「机位按包围球体量校验」——4–8m 级丛取 M12 非 M25〕）。
 * **mountCards 双卡并排位**（Step 4 双卡验收载体——同 seed 同骨架对照：
 * default ∥ mature）：同槽同 seed 两卡沿 X 一字排开（A x=−0.5s default 左
 * 〔常态混龄点缀丛——翠绿叶幕主导 + 绿/转色/紫黑三色秆线混置 per-culm ageT
 * S1–S4 全谱〕→ B x=+0.5s mature 右〔成熟紫黑观秆丛——ageT 重映射紫黑主导
 * ≈ S4 79% + S3 转色尾 21%——「以紫黑为主」直句谱〕）；**双卡几何恒等**
 * （F5——几何函数零 preset 参；4829 rng draw 恒等 8 槽 × 四档双卡真流实测）
 * ⇒ 对照帧差分 = 纯色层信号（coverage 双帧差分口径的天然载体）。
 * mountWindDemo(count) 风动验收载体——build() 一次锚点源（default 卡）→
 * InstancedMesh ×N 间距 6m 一排，桶几何挂 aSeed InstancedBufferAttribute
 * （值各异 → 同槽丛不同相位摆动，D19.7；**两尺度二分**〔位 7——沿承 moso
 * 裁定 9 + 密丛相位谱适配：悬臂摆幅 0.085m 语义值不外推 / 空间波波长收至
 * ~4.2m 密集小丛秆距 0.35–0.45m 适配——秆间相位互异可读；静止弯垂归几何
 * tipDroop 偏柔带 0.48–0.66——秆细径高比小于 moso 偏柔读向〕+ customDepth
 * Material（源带 source.customDepthMaterial 同源消费 = SOP §1.4「DEV 同源」；
 * fake build 不带字段时回退自建 createNigraCardDepthMaterial）+ castShadow；
 * freezeTime/unfreezeTime 转调注入的 time deps（锚点取证冻结风相位）。
 * mountSlots 8 槽批量出图面（preset 可选缺省 default——散布背景主用例同相）
 * 4×2 行主序网格（间距缺省 6m——展开槽冠幅最大 ≈4.07m〔proceduralProfile
 * 实测带 w 2.979–4.069〕防交叠余量 ≈1.9m；密集小丛 11 秆丛幅收窄的间距
 * 缩档 vs moso 8m）；mountLevels 档位强制出图面（preset 可选同缺省）——
 * 三构建档沿 X 一字排开（high 左 / mid 中 / low 右；**canopy 独立工厂档不进
 * mountLevels**——表示链非构建档，Runtime 通道归 CanopySourceCache，DEV 出图
 * 归后续表示取证）；转台旋转目标 = 当前挂载的主组（单丛 / cards / slots /
 * levels；风动排不转——平排观察语义）。
 * deps.build 注入位 = 测试 seam（缺省 nigra asset build，产品路径不变）。
 * 边界：DEV 专用（组合根 bootstrap import.meta.env.DEV 守卫挂 window.__nigra
 * 〔T032 表驱动装配——speciesRegistry 行 stage 工厂派生〕，生产零痕迹）；资源
 * 所有权归本句柄——unmount/dispose 摘自己的 group 并 dispose source 资源
 * （geometry/material〔culm+canopy 双件〕/customDepthMaterial）与自建回退深度
 * 材质 / InstancedMesh 实例缓冲（build 契约每次调用 new 全部资源，绝无缓存共享
 * 误拆——双卡两份 source 逐一释放；深度材质两路对账：源带的归 disposeSource、
 * fake build 不带字段时回退自建的进自持数组释放）；rAF 成对取消、unmount/
 * dispose 幂等；time deps 未注入时 freeze/unfreeze 为 no-op。
 * 丛高参考（机位 target y 基准——**3c 探针实测〔2026-11-10，经 asset 入口
 * build 全链〕**）：紫竹 slot-0 锚 ≈ **6.776m 包络高**（11 秆最高者顶点——
 * 8 槽实测带 h 5.278–7.774，对 profile 全槽 config 域 ⊆ [4.2, 8.0] ⊂ 物种带
 * 4–8m 涌现〔slot-0 heightDomain [5.0, 2.0] 域〕）/ 冠幅 ≈3.0–3.5m（clump
 * Radius 0.8 散布圆域 + branchReach 冠沿 + 卡外伸共构——proceduralProfile
 * 实测带 w 2.979–4.069 + canopy 档壳卡宽幅实测 4.31）；**竹丛剪影**（体量 =
 * 下段裸秆带 0.55–0.65×h 竖线列 + 上段枝盘叶簇冠带 ~0.35–0.45×h 披垂层——
 * 密丛二段式连续竖读向，枝下高比高于 moso 0.36–0.46〔密集小丛叶幕更集中
 * 上段〕）→ 视心取 **3.40**（**整丛包络中点口径**：slot-0 实测包络 6.7762
 * 中点 3.388 → 0.05 步进近取——herb 族步进中点值近取法同档〔moso 13.67→6.85
 * 的体量同构缩小档〕）；**材质树高锚 6.0m 单源对账**（NIGRA_TREE_HEIGHT =
 * NIGRA_SLOT0_PROFILE.heightDomain [5.0, 2.0] 域中值直读——3b 模块头同源
 * 红线；实测包络 6.7762 偏差 +12.9%〔主秆弧高 6.888 +14.8%〕越出 2% 带——
 * **锚同步轮记档上报**〔moso +9.4%/+10.4% 谱系续点第二例；域中值锚语义 =
 * 8 槽全典型带代表锚非单槽锚；不改代码不回调——裁定权在主代理，回调位 =
 * NIGRA_WIND_H_SCALE 派生行 + NIGRA_BRANCH_MID 冠带门行，记档归 Step 4 判读
 * 输入〕——nigra 8 槽带 h 上沿 7.774 比域中值 6.0 偏差更宽〔slot-2 上限域
 * 涌现〕，slot-0 单槽锚偏差属带内正常读向）。
 * stats 锚点实数 = slot-0 High default 组合：总面 6805（秆组 5565 = 11 秆 ×
 * [管 360 + 顶帽 5 + 节环 10×盘]，Σ盘 155 涌现 + 卡组 1240 = 11 秆 × 8×盘
 * /2×2——meta triangleCount 同源）；Mid ≈3828–3868 / Low 恒 1496（连续管
 * 120 ×11 + 梢团卡 16×11）；canopy 独立档恒 396（秆线管 352 + 壳卡 44——
 * 3c 探针复核与基线 nigra 行逐位；不进本 Stage 构建档账目）。
 * 排距/机位档（随冠幅取距——防交叠档）：CARDS 6（slot-0 冠幅 ≈3.5 防交叠
 * 余量 ≈2.5m）/ viewCards 10（双卡横向总跨 = 6+3.5 ≈ 9.5m，10m 上取留边——
 * 「distance ≈ 实宽上取留边」口径，单丛基线恒 M12）/ SLOTS 6（展开槽冠幅
 * 最大 ≈4.07 防交叠余量 ≈1.9m）/ viewSlots 24（4×2×6m 网格含冠幅实宽
 * ≈3×6+4.1 ≈ 22.1m——24m 留边全入画可辨）/ LEVELS 6 / viewLevels 16
 * （三丛跨 = 2×6+3.5 ≈ 15.5m——16m 上取留边）/ WIND_DEMO 6。
 * 取证机位能力缺口评估（3c 记档，归 Step 4 判读输入）：**观秆色相判读位**
 * ——紫黑秆身份承重（观秆色卡谱系首位）：default 三色混置〔绿/转色/紫黑秆线
 * 同丛〕@M12 中距 = 秆色竖线列混读 + mature 紫黑主导对比帧细读归近帧（12m
 * @6.8m 丛 = 半身视角秆身带拍——「观秆」语境机位）；**节环两道等强近对称**
 * （竿环≥箨环 Verified 的 collar 强档 nodeRidgeScale 0.7——vs moso 0.14/0.08
 * 主从）弱可辨档 @M12 亚厘米级；**披针叶簇卡判读位**——卡 @M12 ≈ 中卡可辨
 * （2–3 叶上限收紧 vs moso 2–4〔近缘差分④〕）；单叶 7–10 × ~1.2cm 细线
 * @M12 亚像素（亚像素退化门中距收敛——「簇状披垂面非单叶解析」机制位）；
 * **裸秆带竖线读向**——枝下高段 0.55–0.65×h〔3.7–4.4m〕裸秆列 @M12 竖线
 * 剪影身份承载（11 秆密集散布列 + 龄相三色混置的远读混相）；**冠带绿覆盖
 * 量化位**——冠带绿像素覆盖 + 行带剖面（coverage-nigra.mjs 承载——moso
 * 工具派生）；**双卡色层差分位**——default ∥ mature 双帧差分 = ageT 重映射
 * 紫黑信号净差（双卡几何恒等的结构性保证——「秆变叶不变」：culm 随卡分叉 /
 * canopy 叶面跨卡恒等）；**点缀丛/观赏列植语境横照位**——庭园点缀丛特写 +
 * 列植 0.9–1.5m 间距锚的横照归 Step 4（身份判定含语境横照——本 Stage 单丛/
 * 槽阵出图供逐丛判读）。
 */
import * as THREE from 'three';
import { build, meta } from '../../assets/asset_bamboo_nigra.asset';
import { morphSeedOf } from '../../../../domain/assets';
import type { ProceduralLevel } from '../../../../domain/assets';
import type { ProceduralBuild } from '../../types';
import { createNigraCardDepthMaterial } from './nigraMaterials';
import type { NigraCardPresetId } from './nigraShapeProfile';
import type { InstanceSource } from '../../../instancing/InstancedAssetPool';

/** 取景依赖：主相机 + 轨道控制目标（结构类型——bootstrap 注入 renderer 实件，测试可注桩） */
export interface NigraStageDeps {
  /** 挂载目标（渲染 scene；scene 兄弟组不参与拾取——D5） */
  scene: THREE.Object3D;
  camera?: { position: THREE.Vector3 };
  controls?: { target: THREE.Vector3; update(): void };
  /** uTime 时钟控制（结构类型——bootstrap 注入 Renderer.uTime；锚点取证冻结风相位） */
  time?: { freeze(): void; unfreeze(): void };
  /** 构建函数注入位（缺省 = nigra asset build；测试注桩 fake build——preset/level 透传断言
   *  不依赖真实路由落地时序；产品路径 bootstrap 不传，行为不变） */
  build?: ProceduralBuild;
}

/** mountSlots 模式逐槽账目（slot 序号 + 秆组/卡组三角——结构计数类跨槽恒等的读数面） */
export interface NigraSlotStats {
  slot: number;
  /** 秆组三角（组 0——管 + 节环 + 顶帽） */
  culmTriangles: number;
  /** 卡组三角（组 1——叶簇聚合卡 / Low 梢团卡） */
  cardTriangles: number;
}

/** mountLevels 模式逐档账目（LOD 档位 + 秆组/卡组三角——档间可比的取证面） */
export interface NigraLevelStats {
  level: ProceduralLevel;
  culmTriangles: number;
  cardTriangles: number;
}

/** mountCards 模式逐卡账目（卡位 + 秆组/卡组三角——双卡几何恒等的读数面） */
export interface NigraCardModeStats {
  preset: string;
  culmTriangles: number;
  cardTriangles: number;
}

/** window.__nigra 句柄（类型在 runtime，bootstrap 经表驱动 Record 槽挂载） */
export interface NigraHandle {
  /** 构建锚点丛并挂载（已挂则先摘再建——同位重建）；x/z 为落点（缺省原点）；preset =
   *  双卡卡位（缺省 'default' 常态混龄点缀丛身份卡〔散布链恒 default〕；'mature'
   *  成熟紫黑观秆变体〔ageT 重映射色层路由——几何与 default 逐位恒等，F5〕） */
  mount(opts?: { x?: number; z?: number; preset?: NigraCardPresetId }): void;
  /** 双卡并排挂载（Step 4 双卡验收载体）：同槽同 seed 双卡沿 X 一字排开（i−0.5×
   *  spacing——A 左 default / B 右 mature）；spacing 缺省 6m（slot-0 冠幅 ≈3.5m
   *  防交叠）；presets 可选覆写卡序（缺省双卡序）；与 mount/mountWindDemo/
   *  mountSlots 互斥（先 unmount 再建）；每 Mesh castShadow + customDepthMaterial
   *  （与 mount 单丛同待遇） */
  mountCards(opts?: { spacing?: number; presets?: readonly NigraCardPresetId[] }): void;
  /** 风动演示：build() 一次锚点源（default 卡）→ InstancedMesh ×N（缺省 3）间距 6m
   *  一排挂 scene 兄弟组；桶几何挂 aSeed 各异（≥2 棵同槽丛不同相位摆动的验收载体
   *  ——**两尺度二分**〔位 7〕：秆级低频大挠度悬臂 0.085m 顶 × 0.31Hz 梢段集中
   *  门控 + 叶簇高频细颤 ≤5mm × 19-25rad/s per-card hash 变奏 + 密丛空间波
   *  波长 ~4.2m 秆间相位互异）；已挂先摘再建 */
  mountWindDemo(count?: number): void;
  /** 8 槽批量挂载（批量出图面）：slot i ∈ 0..7 各 build({seed: morphSeedOf(id,i), preset})
   *  独立 Mesh（跨槽几何各异——InstancedMesh 不适用）挂一个 'nigra-dev-slots' 组直挂
   *  scene 兄弟层；4×2 行主序网格（slot 0–3 前排 z=0、slot 4–7 后排 z=+spacing；
   *  x=(i%4−1.5)×spacing）；spacing 缺省 6m（展开槽冠幅最大 ≈4.07m 防交叠）；
   *  preset 缺省 'default'（散布背景主用例同相——点缀丛/列植散布恒 default）；
   *  与 mount/mountCards/mountWindDemo 互斥（先 unmount 再建） */
  mountSlots(opts?: { spacing?: number; preset?: NigraCardPresetId }): void;
  /** 档位强制挂载（档间取证面）：指定槽（缺省 0；越界 warn + no-op）三构建档沿 X
   *  一字排开——high 左（−spacing）/ mid 中（0）/ low 右（+spacing），spacing 缺省 6m；
   *  每档 build({seed: morphSeedOf(id, slot), level, preset}) 独立 Mesh（castShadow）+
   *  逐档深度材质同源消费 source.customDepthMaterial（level 已档位匹配；fake build
   *  不带字段回退自建 createNigraCardDepthMaterial(level)）；preset 缺省 'default'；
   *  canopy 独立工厂档不进本面（表示链非构建档）；与 mount/mountCards/mountWindDemo/
   *  mountSlots 互斥（先 unmount 再建） */
  mountLevels(opts?: { slot?: number; spacing?: number; preset?: NigraCardPresetId }): void;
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
  /** 固定机位取景：distance 米（缺省 12 = **M12 机位档消费**——6.8m 级中型丛主体
   *  〔×~1.77 放大档：moso M25 @13.67m ≈ ×1.8 的体量同构缩放；012.3 教训「机位
   *  按包围球体量校验」〕；M12 = 统一基线帧参数 12m/35°/8° 的 Step 3c 像素量化
   *  主位）/ azimuthDeg 方位（缺省 35）/ elevationDeg 仰角（缺省 8，水平为 0） */
  view(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 双卡排中心机位：目标 = 组位（双卡 −0.5s/+0.5s 的几何中心即组位）视心高 3.40；
   *  缺省 distance 10 / azimuth 35 / elevation 8——双卡横向总跨 = 6+3.5 ≈ 9.5m
   *  （「distance ≈ 实宽上取留边」口径——对照帧适配档，单丛基线恒 M12） */
  viewCards(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 8 槽全景固定机位：目标 = 网格中心（组位 + (0, 0, spacing/2)）；缺省 distance
   *  24 / azimuth 35 / elevation 16——4×2×6m 网格含冠幅实宽 ≈22.1m，24m 留边全入画可辨 */
  viewSlots(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单槽特写机位：球坐标绕该槽丛位（复用 view 公式，目标 = 该槽 x/z、视心高 3.40）；
   *  缺省 distance 12 / azimuth 35 / elevation 8（同 view = M12 档）；slot 越界（<0
   *  或 >7）warn + no-op */
  viewSlot(slot: number, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 三丛全景固定机位：目标 = 排中心（组位，三丛 −s/0/+s 几何中心即组位）视心高 3.40；
   *  缺省 distance 16 / azimuth 35 / elevation 16——三丛一字排横向总跨 = 2×6+3.5 ≈
   *  15.5m，16m 上取留边 */
  viewLevels(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单档特写机位（viewSlot 的档位版）：球坐标绕该档丛位（复用 view 公式，目标 = 该档
   *  x/z、视心高 3.40）；缺省 distance 12 / azimuth 35 / elevation 8（M12 档）；
   *  level 非 high|mid|low 时 warn + no-op */
  viewLevel(level: ProceduralLevel, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 账目：挂载态 + 面数（秆组 0 + 卡组 1——nigra 恰 2 组口径；顶层恒「总量」语义，
   *  cards 模式 = 双卡合计、slots 模式 = 8 丛合计、levels 模式 = 三档合计；
   *  **双卡几何恒等**（F5）⇒ cards 模式两行逐位同值即双卡对账读数） */
  stats(): {
    mounted: boolean;
    culmTriangles: number;
    cardTriangles: number;
    /** mountCards 模式逐卡账目（2 项序 A/B；其余模式 = undefined） */
    cards?: NigraCardModeStats[];
    /** mountSlots 模式逐槽账目（8 项；其余模式 = undefined） */
    slots?: NigraSlotStats[];
    /** mountLevels 模式逐档账目（3 项序 high/mid/low；其余模式 = undefined——不锁真实
     *  档位面数，档间数值由 LOD 测试覆盖） */
    levels?: NigraLevelStats[];
  };
  /** 终结：unmount + 停转台（幂等；window 槽摘除由组合根负责） */
  dispose(): void;
}

/** 风动演示 aSeed 值（前 3 实例固定各异；超出走黄金角序列续接，任意 count 互异） */
const WIND_DEMO_SEEDS = [0.13, 0.41, 0.87];
/** 风动演示实例间距（米）——同槽丛一排摆动差异的观察距离（slot-0 冠幅 ≈3.5m 防交叠余量 ≈2.5m） */
const WIND_DEMO_SPACING = 6;
/** 形态族槽位数（meta.shapeFamily.size = 8——常量镜像，避免仅取整数为 import 整个 meta 类型面） */
const SLOT_COUNT = 8;
/** slots 网格列数（4×2 行主序：slot 0–3 前排、slot 4–7 后排） */
const SLOT_COLUMNS = 4;
/** slots 缺省间距（米）——展开槽冠幅最大 ≈4.07m（8 槽实测带 w 2.979–4.069——Step 3a
 *  探针 2026-11-10），6m 留 ≈1.9m 防交叠（体量最大端随冠幅取距；密集小丛丛幅收窄
 *  的间距缩档 vs moso 8m；网格机位与网格几何绑定） */
const SLOTS_DEFAULT_SPACING = 6;
/** LOD 三构建档排布与账目序（mountLevels：high 左 / mid 中 / low 右；canopy 独立工厂档不进） */
const LEVEL_ORDER: ProceduralLevel[] = ['high', 'mid', 'low'];
/** levels 缺省间距（米）——沿用 SLOTS_DEFAULT_SPACING 防交叠依据（展开槽冠幅最大 ≈4.07m） */
const LEVELS_DEFAULT_SPACING = SLOTS_DEFAULT_SPACING;
/** viewLevels 缺省距离（米）——三丛横向总跨 = 2×6 + 3.5 ≈ 15.5m，35° 斜视横向投影 ≈12.7m
 *  「distance ≈ 实宽投影」口径上取 16m 留边 */
const LEVELS_VIEW_DISTANCE = 16;
/** 双卡排缺省间距（米）——双卡并排对照：slot-0 冠幅 ≈3.5（双卡同骨架共享——F5 几何
 *  恒等），6m 留 ≈2.5m 防交叠（双卡同骨架不同色层，对照判读清晰间隔——随冠幅取距） */
const CARDS_DEFAULT_SPACING = 6;
/** viewCards 缺省距离（米）——双卡横向总跨 = 6 + 3.5 ≈ 9.5m，10m 上取留边（对照帧
 *  适配档「distance ≈ 实宽上取」口径——单丛基线恒 M12 不复用） */
const CARDS_VIEW_DISTANCE = 10;
/** viewSlots 缺省距离（米）——4×2×6m 网格含冠幅实宽 = 3×6 + 4.1 ≈ 22.1m，24m 留边
 *  全入画可辨（随冠幅取距档） */
const SLOTS_VIEW_DISTANCE = 24;
/** 取景视心高（米）——**整丛包络中点口径**（竹丛二段式剪影：下段裸秆竖线列 + 上段
 *  枝盘披垂冠带的连续竖读向）：slot-0 实测包络 6.7762m〔3c 探针 2026-11-10——
 *  minY 恒 0〕中点 3.388 → 0.05 步进近取 **3.40**（herb 族步进中点值近取法的
 *  体量同构档——moso 13.6701→6.85 同型缩小档），见模块头「丛高参考」 */
const VIEW_TARGET_Y = 3.4;
/** view 缺省距离（米）——**M12 机位档消费**（6.8m 级中型丛主体·灌木上-小乔木下
 *  体量档）：M12 = 6.8m 丛 @12m ≈ ×1.77（moso 13.67 @25m ≈ ×1.8 的体量同构
 *  缩放档；012.3 教训「canopy 远景取证机位须按包围球体量校验」——4–8m 级
 *  丛取 M12；紫竹秆/节环/三色秆线细读归近帧〔M12 即半身视角秆身带——观秆
 *  语境机位，双承〕） */
const VIEW_DISTANCE = 12;

/** 组账扫描（恰 2 组：秆 0 / 卡 1——D15；双卡几何恒等 F5 ⇒ cards 两行同值即对账） */
const splitGroups = (geometry: THREE.BufferGeometry): { culm: number; card: number } => ({
  culm: (geometry.groups[0]?.count ?? 0) / 3,
  card: (geometry.groups[1]?.count ?? 0) / 3,
});

/** 句柄工厂：资源全封闭于闭包，句柄间零共享 */
export function createNigraHandle(deps: NigraStageDeps): NigraHandle {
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
  /** 构建函数（deps.build 注入位——测试 seam；缺省 nigra asset build 行为不变） */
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
  const makeClumpMesh = (
    clump: InstanceSource,
    depths: THREE.MeshDepthMaterial[],
    level: ProceduralLevel = 'high',
  ): THREE.Mesh => {
    const mesh = new THREE.Mesh(clump.geometry, clump.material);
    mesh.castShadow = true; // 锚点取证含丛影（地面 receiveShadow 已开）
    const sourceDepth = clump.customDepthMaterial;
    if (sourceDepth) {
      mesh.customDepthMaterial = sourceDepth;
    } else {
      const depth = createNigraCardDepthMaterial(level);
      depths.push(depth);
      mesh.customDepthMaterial = depth;
    }
    return mesh;
  };

  return {
    mount(opts = {}) {
      this.unmount();
      source = buildAsset({ preset: opts.preset ?? 'default' }); // 缺省 = slot-0 锚点 morphSeed + default 常态混龄点缀丛身份卡（散布链恒 default）
      group = new THREE.Group();
      group.name = 'nigra-dev-stage';
      group.position.set(opts.x ?? 0, 0, opts.z ?? 0);
      group.add(makeClumpMesh(source, mountDepths));
      deps.scene.add(group);
    },
    mountCards(opts = {}) {
      this.unmount();
      cardsSpacing = opts.spacing ?? CARDS_DEFAULT_SPACING;
      cardsGroup = new THREE.Group();
      cardsGroup.name = 'nigra-dev-cards';
      // 双卡同 seed 同骨架（F5 几何恒等——4829 rng draw 恒等的结构性保证）：只差色层
      // 路由（culm ageT 分布重映射——3b preset 维纯材质路由）；A default 常态混龄
      // （翠绿叶幕主导 + 绿/转色/紫黑三色秆线 per-culm ageT S1–S4 全谱）/ B mature
      // 成熟紫黑（ageT 重映射紫黑主导 ≈ S4 79% + S3 尾——观秆变体端）；对照帧差分
      // = 纯色层净信号（秆变叶不变——canopy 叶面跨卡恒等）
      const presets: NigraCardPresetId[] = opts.presets ? [...opts.presets] : ['default', 'mature'];
      cardsPresets = presets;
      for (let i = 0; i < presets.length; i++) {
        const clump = buildAsset({ preset: presets[i]! });
        cardsSources.push(clump);
        const mesh = makeClumpMesh(clump, cardsDepths);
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
      mesh.computeBoundingSphere(); // 覆盖全实例（几何球不含实例位移，不补则整排误剔除——密丛排同款护栏）
      geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1)); // 逐实例风相位（InstancedAssetPool 同款绑定方式）
      mesh.castShadow = true;
      // 卡影 SDF 裁切（同源单一真相）：源带消费之（归 disposeSource），fake build 不带
      // 字段才回退自建（进 windCardDepth 自持释放）
      const windSourceDepth = windSource.customDepthMaterial;
      if (windSourceDepth) {
        mesh.customDepthMaterial = windSourceDepth;
      } else {
        windCardDepth = createNigraCardDepthMaterial();
        mesh.customDepthMaterial = windCardDepth;
      }
      windGroup = new THREE.Group();
      windGroup.name = 'nigra-dev-wind';
      windGroup.add(mesh);
      deps.scene.add(windGroup);
    },
    mountSlots(opts = {}) {
      this.unmount();
      slotsSpacing = opts.spacing ?? SLOTS_DEFAULT_SPACING;
      slotsGroup = new THREE.Group();
      slotsGroup.name = 'nigra-dev-slots';
      const preset = opts.preset ?? 'default';
      for (let slot = 0; slot < SLOT_COUNT; slot++) {
        // 槽形态路由全在 build 内（morphSeed → slot → profile）；本模块不感知槽内容
        const clump = buildAsset({ seed: morphSeedOf(meta.id, slot), preset });
        slotsSources.push(clump);
        const mesh = makeClumpMesh(clump, slotsDepths); // 跨槽几何各异——独立 Mesh
        mesh.position.set(slotOffsetX(slot), 0, slotOffsetZ(slot));
        slotsGroup.add(mesh);
      }
      deps.scene.add(slotsGroup);
    },
    mountLevels(opts = {}) {
      const slot = opts.slot ?? 0;
      if (slot < 0 || slot >= SLOT_COUNT) {
        // 越界 no-op 不动既有挂载（同 viewSlot 语义——坏输入不拆好现场）
        console.warn(`[nigraStage] mountLevels: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      this.unmount();
      levelsSpacing = opts.spacing ?? LEVELS_DEFAULT_SPACING;
      levelsGroup = new THREE.Group();
      levelsGroup.name = 'nigra-dev-levels';
      const preset = opts.preset ?? 'default';
      for (let index = 0; index < LEVEL_ORDER.length; index++) {
        const level = LEVEL_ORDER[index]!;
        // 同槽同 seed 三档：档位是唯一变量（档间色/形连续可比的取证前提——四档同 rng 流
        // 4829 恒等、轮廓体量连续〔lod-spec〕：High 真节全结构 6697–6841 / Mid 真节
        // 简化 3828–3868 / Low 连续秆+梢团 1496；canopy 独立工厂档恒 396 不进本面）
        const clump = buildAsset({ seed: morphSeedOf(meta.id, slot), level, preset });
        levelsSources.push(clump);
        const mesh = makeClumpMesh(clump, levelsDepths, level); // 档间几何各异——独立 Mesh；深度材质随档匹配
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
      for (const clump of cardsSources) disposeSource(clump); // 2 份 source（几何+双材质）逐一释放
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
      for (const clump of slotsSources) disposeSource(clump); // 8 份 source（几何+双材质）逐一释放
      slotsSources = [];
      for (const depth of slotsDepths) depth.dispose();
      slotsDepths = [];
      slotsSpacing = SLOTS_DEFAULT_SPACING;
      if (levelsGroup) deps.scene.remove(levelsGroup);
      levelsGroup = null;
      for (const clump of levelsSources) disposeSource(clump); // 3 份 source（几何+双材质）逐一释放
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
      // 目标高 = 整丛包络中点视心档（slot-0 实测包络 6.7762 中点 3.388 → 3.40——见模块头「丛高参考」；丛未挂时回退原点）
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
        console.warn(`[nigraStage] viewSlot: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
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
        console.warn(`[nigraStage] viewLevel: 未知档位 ${String(level)}（high|mid|low）——no-op`);
        return;
      }
      const gx = levelsGroup?.position.x ?? 0;
      const gz = levelsGroup?.position.z ?? 0;
      placeCamera(gx + levelOffsetX(index), gz, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    stats() {
      const sum = (list: { culmTriangles: number; cardTriangles: number }[]) => {
        let culm = 0;
        let card = 0;
        for (const item of list) {
          culm += item.culmTriangles;
          card += item.cardTriangles;
        }
        return { culm, card };
      };
      if (levelsSources.length > 0) {
        const levels: NigraLevelStats[] = levelsSources.map((clump, index) => {
          const split = splitGroups(clump.geometry);
          return { level: LEVEL_ORDER[index]!, culmTriangles: split.culm, cardTriangles: split.card };
        });
        // 顶层保持「总量」语义（三档合计）；不锁真实档位面数（LOD 数值归资产侧测试）
        const total = sum(levels);
        return { mounted: levelsGroup !== null, culmTriangles: total.culm, cardTriangles: total.card, levels };
      }
      if (slotsSources.length > 0) {
        const slots: NigraSlotStats[] = slotsSources.map((clump, slot) => {
          const split = splitGroups(clump.geometry);
          return { slot, culmTriangles: split.culm, cardTriangles: split.card };
        });
        // 顶层保持「总量」语义（8 丛合计）
        const total = sum(slots);
        return { mounted: slotsGroup !== null, culmTriangles: total.culm, cardTriangles: total.card, slots };
      }
      if (cardsSources.length > 0) {
        const cards: NigraCardModeStats[] = cardsSources.map((clump, i) => {
          const split = splitGroups(clump.geometry);
          return { preset: cardsPresets[i] ?? String(i), culmTriangles: split.culm, cardTriangles: split.card };
        });
        // 顶层保持「总量」语义（双卡合计）；preset 位 = 挂载序 A/B 的真实卡 id（default/mature）
        const total = sum(cards);
        return { mounted: cardsGroup !== null, culmTriangles: total.culm, cardTriangles: total.card, cards };
      }
      const geometry = source?.geometry ?? windSource?.geometry;
      const split = geometry ? splitGroups(geometry) : { culm: 0, card: 0 };
      return {
        mounted: (group ?? windGroup) !== null,
        culmTriangles: split.culm,
        cardTriangles: split.card,
      };
    },
    dispose() {
      this.unmount();
    },
  };
}
