/**
 * runtime/procedural/tree/fortunei/fortuneiStage —— window.__fortunei DEV 出图面
 * （T030.6 Step 3c；ventricosaStage/propinquaStage 同构复制——**竹族第六成员 +
 * 地被竹域界首证〔草本尺度档体量域——族内唯一常态 dm 级〕+ 观叶条纹差分主位
 * 〔族内首例叶面材质差分身份位——白条纹 = 3b 叶材质面色差读向，几何级零差分〕+
 * 复轴混生式位族内首例〔三式集齐〕+ 地被片植/林下覆盖/镶边消费语境承证位**〔菲白竹
 * *Pleioblastus fortunei*，禾本科竹亚科苦竹属常绿复轴混生地被矮竹——11 秆密集
 * 圆丘小丛 clumpRadius 0.35 ≈28.6 株/m² 族内谱系新最高端；**族内最小体量第六
 * 数据点 ≈0.49m 级 + 展幅/体量比 ≈4.9 族内最大**（冠幅 2.11–2.30m 锚秆高
 * 75–113%——满秆叶幕全覆盖地被相）〕的出图语义：方法零新面〔先例同构复制〕，
 * 数值面换菲白竹实数 + **independentCanopy 通道第六例消费**〔speciesRegistry
 * fortunei 行 independentCanopy 声明 buildFortuneiCanopyGeometry 工厂——
 * **丛剪影合并主位（multiplex/ventricosa 同构第三例）**：外缘 8 代表管
 * 〔min(8,11)〕× radial 4 × 4 段 = 256 + 圆丘整丛叶幕壳 2 带 × 9 方位 × 交叉
 * 双竖壳卡 = 72 → **328 恒值**（multiplex 328 同值同构）⊆ ≤600 竹族行；
 * CanopySourceCache 按 registry 单源分流，零每物种 Runtime 算法；本 Stage
 * 不触表示链（DEV 出图面只挂构建档，canopy 档归表示取证）〕）。
 *
 * 职责：slot-0 锚点丛的构建+挂载+转台+取景句柄工厂——build({ preset })（缺省
 * morphSeed 即锚点；**双卡成员**：default 常态混龄白纹地被相 ∥ striped 条纹
 * 强化相〔**族内首例观叶条纹差分主位的卡承载**——新叶/上段条纹增强重映射，
 * 部分叶近半白 §4 承证；龄相特化第四型记档候选——对位 powder 型同型第三例；
 * 两卡 = 色层路由零几何差分（F5 几何函数零 preset 参 ⇒ dualCard 几何恒等型
 * 沿族——对照帧差分 = 纯色层信号「叶变秆弱变」观叶主位读向〕）→ Mesh 挂
 * 独立 Group 直挂渲染 scene（contentGroup 兄弟——天然不参与拾取/大纲/撤销栈，
 * 沿 T003.2 散布 root 的 D5 先例）；连续渲染模式下转台 = 自有 rAF 每帧转 group；
 * view() 定距/方位/仰角取景（球坐标口径 = shadow-visual-sop §3：主方位 az35 /
 * 逆光 az215–275 / 侧方位 az110–125，缺省 **3m/35°/8° = 地被近地面特写机位档
 * 消费**——0.49m 级地被矮丛主体〔地被片植/林下覆盖/镶边消费语境 Spec §7 近
 * 地面主消费档直读；**机位按包围球体量校验（012.3 教训）——包围球半径
 * ≈1.12m〔h 0.49 × 展幅 2.19 的半长轴〕@3m ≈ ×2.7：族体量同构缩放带外
 * 特写档第二例〔moso 13.67m @25m ≈ ×1.83 / nigra 6.78 @12 ≈ ×1.77 /
 * multiplex 6.35 @12 ≈ ×1.89 / propinqua 7.93 @12 ≈ ×1.51 / ventricosa
 * 1.88 @4 ≈ ×2.13 特写档——本种草本尺度档体量再缩 + **展幅/体量比 ≈4.9
 * 族内最大** ⇒ 距离按展幅口径「distance ≈ 展幅 ×1.4」（2.19m ×1.37）取
 * 整丛入画 + 地被近地面读向：机位高 ≈0.67m（0.25 视心 + 3m×sin8°）人立
 * 地被旁俯视带；观叶条纹身份判读近帧 @1.5m 细读位 + 白条纹载波 SDF 域
 * 亚像素退化门远读 @6m 花叶混调过渡带双承〕〕）。
 * mountCards 双卡排（族四件式结构——双行 default ∥ striped：presets 缺省
 * ['default','striped']，A −0.5s / B +0.5s 居中双卡序）；**双卡几何恒等 F5
 * 的结构性保证** ⇒ 对照帧差分 = 纯色层信号（观叶主位：叶面条纹载波增强 +
 * 秆侧退化条痕弱变——「叶变秆弱变」与观秆卡「秆变叶不变」谱位差分记档）。
 * mountWindDemo(count) 风动验收载体——build() 一次锚点源（default 卡）→
 * InstancedMesh ×N 间距 3.5m 一排，桶几何挂 aSeed InstancedBufferAttribute
 * （值各异 → 同槽丛不同相位摆动，D19.7；**两尺度二分**〔位 8——沿承 moso
 * 裁定 9 + 密集圆丘满秆门控 multiplex/ventricosa 同型 + **矮化域两尺度权重
 * 再平衡**：悬臂摆幅 0.03825m〔= 0.085 × 0.45 矮化弱化——1–2mm 细秆 dm 级
 * 悬臂大挠度尺度弱化；0.4m 级相对摆幅 9.6% 谱系放大端记档〕× 满秆门控
 * smoothstep(0.0, 0.72) + **圆丘空间波波长 ~3.5m**〔x 1.82 / z 1.21——
 * clumpRadius 0.35 丛径 0.7m 适配，ventricosa 同丛径同值〕+ 沿秆滞后 4.375
 * rad/m（= 0.14×12.5/0.4 归一秆高——全秆滞后恒量 1.75 rad〕+ 叶簇高频细颤
 * ≤7mm 增强档〔4–7 叶/小枝族内最多位细颤主位——族先例 5mm ×1.4〕× 21–27
 * rad/s per-card hash 变奏 + customDepthMaterial（源带 source.
 * customDepthMaterial 同源消费 = SOP §1.4「DEV 同源」；fake build 不带字段时
 * 回退自建 createFortuneiCardDepthMaterial）+ castShadow；
 * freezeTime/unfreezeTime 转调注入的 time deps（锚点取证冻结风相位）。
 * mountSlots 8 槽批量出图面（preset 参数保留双卡签名）4×2 行主序网格（间距
 * 缺省 3.5m——展开槽冠幅最大 ≈2.30m〔proceduralProfile 实测带 w 2.11–2.30〕
 * 防交叠余量 ≈1.2m；随冠幅取距档——族前例 6m 档对 3.9–4.9m 冠幅、ventricosa
 * 4m 档对 2.79m，本种同比例下取）；mountLevels 档位强制出图面——三构建档沿
 * X 一字排开（high 左 / mid 中 / low 右；**canopy 独立工厂档不进 mountLevels**
 * ——表示链非构建档，Runtime 通道归 CanopySourceCache，DEV 出图归后续表示
 * 取证）；转台旋转目标 = 当前挂载的主组（单丛 / cards / slots / levels；风动排
 * 不转——平排观察语义）。
 * deps.build 注入位 = 测试 seam（缺省 fortunei asset build，产品路径不变）。
 * 边界：DEV 专用（组合根 bootstrap import.meta.env.DEV 守卫挂 window.__fortunei
 * 〔T032 表驱动装配——speciesRegistry 行 stage 工厂派生〕，生产零痕迹）；资源
 * 所有权归本句柄——unmount/dispose 摘自己的 group 并 dispose source 资源
 * （geometry/material〔culm+canopy 双件〕/customDepthMaterial）与自建回退深度
 * 材质 / InstancedMesh 实例缓冲（build 契约每次调用 new 全部资源，绝无缓存共享
 * 误拆——cards 排 source 逐一释放；深度材质两路对账：源带的归 disposeSource、
 * fake build 不带字段时回退自建的进自持数组释放）；rAF 成对取消、unmount/
 * dispose 幂等；time deps 未注入时 freeze/unfreeze 为 no-op。
 * 丛高参考（机位 target y 基准——**3c 探针实测〔2026-11-13，经 asset 入口
 * build 全链，probe-slot0.mjs / probe-arc.mjs 落 _step3c/tools/〕**）：菲白竹
 * slot-0 锚 ≈ **0.4866m 包络高**（11 秆最高者顶点 + 卡外伸共构——8 槽实测带
 * h 0.4024–0.5958，对 profile 全槽 config 域 ⊆ [0.25, 0.60] 生产定域涌现
 * 〔slot-0 heightDomain [0.30, 0.20] 域 + 弯垂弧长-垂直高差 + 满秆叶幕卡
 * 外伸〕；主秆弧高 0.4680 略低于包络 ⇒ 包络顶点由卡外伸越秆共构——vs
 * ventricosa 秆组顶点即包络顶点的满秆披垂冠差分位）/ 冠幅 ≈2.0–2.3m
 * （clumpRadius 0.35 密集圆丘散布圆域 + branchReach 0.24–0.50 圆丘平展冠沿
 * 双侧 + 卡外伸共构——proceduralProfile 实测带 w 2.11–2.30；**族内最大
 * 相对冠档——展幅/体量比 ≈4.9 族内最大**〔锚秆高 75–113%——地被矮丛叶幕
 * 全覆盖/株高比极大〕）；**密集圆丘剪影**（体量 = 基部近地面满秆叶幕圆丘
 * 覆盖带——满秆枝叶自基部 2–3 节 + 叶幕完全遮蔽秆 §3 照片双问）→ 视心取
 * **0.25**（**整丛包络中点口径**：slot-0 实测包络 0.4866 中点 0.2433 →
 * 0.05 步进近取——herb 族步进中点值近取法同档〔nigra 6.7762→3.40 /
 * multiplex 6.3528→3.20 / propinqua 7.9258→3.95 / ventricosa 1.8828→0.95
 * 的体量同构法〕）；**材质树高锚 0.40m 单源对账**（FORTUNEI_TREE_HEIGHT =
 * slot-0 heightDomain [0.30, 0.20] 域中值直读——3b 模块头同源红线；实测
 * 包络 0.4866 偏差 +21.7% / 主秆弧高 0.4680 +17.0% 越出 2% 带——**锚同步轮
 * 记档上报**〔moso +9.4/+10.4 / nigra +12.9/+14.8 / multiplex +15.5 /
 * propinqua +13.2/+14.2 / ventricosa +17.7/+17.7 谱系续点第六例且包络端
 * 新最大——弯垂弧长-垂直高差 + 卡外伸越秆读向的族内系统性偏差在草本尺度档
 * 定域〔体量再压缩 × 展幅比最大 4.9〕下再放大；域中值锚语义 = 8 槽全典型带
 * 代表锚非单槽锚；不改代码不回调——裁定权在主代理，回调位 =
 * FORTUNEI_WIND_H_SCALE 派生行 + FORTUNEI_BRANCH_MID 冠带门行，记档归
 * Step 4 判读输入 + 族门 030.7 复核位〕——slot-0 单槽锚偏差属带内正常读向；
 * 8 槽带 h 上沿 0.5958 比域中值 0.40 偏差更宽属涌现带）。
 * stats 锚点实数 = slot-0 High default 组合：总面 5401（秆组 4565 = 11 秆 ×
 * [管 220 + 顶帽 5 + 节环 10×盘 19 + 卡 4×盘 19]，盘 19 跨槽恒等〔Σ盘 209 =
 * 11×19 涌现——branchStart [0.08,0.12] × 22 节 ceil ⇒ 首盘第 2–3 节满秆低段
 * 结构性涌现〕+ 卡组 836——meta triangleCount 同源）；Mid 恒 2420（秆 1980 +
 * 卡 440——radial 4 派生 + 枝盘 stride 2，ventricosa 2996 恒值先例同型）；
 * Low 恒 1496（连续管 120 ×11 + 梢团卡 16×11 = 1320 + 176——11 秆同构恒值
 * 带同值）；canopy 独立档恒 328（代表管 256 + 圆丘壳 72——multiplex 同值
 * 同构；与基线 fortunei 行逐位；不进本 Stage 构建档账目）；8 槽 High 带
 * [5401, 5457]（盘带 19–20 涌现型——slot-0 下沿 5401 / slots 1·2·5 上沿
 * 5457）。
 * 排距/机位档（随冠幅取距——防交叠档，族前例 6m 对 3.9–4.9m 冠幅、ventricosa
 * 4m 对 2.79m 同比例下调）：
 * CARDS 3.5（slot-0 冠幅 ≈2.19 防交叠余量 ≈1.3m）/ viewCards 7（双卡排跨 =
 * 3.5+2.2 ≈ 5.7m「distance ≈ 实宽上取留边」口径）/ SLOTS 3.5（展开槽冠幅
 * 最大 ≈2.30 防交叠余量 ≈1.2m）/ viewSlots 13（4×2×3.5m 网格含冠幅实宽
 * ≈3×3.5+2.3 ≈ 12.8m——13m 留边全入画可辨）/ LEVELS 3.5 / viewLevels 10
 * （三丛跨 = 2×3.5+2.3 ≈ 9.3m——10m 上取留边）/ WIND_DEMO 3.5。
 * 取证机位能力缺口评估（3c 记档，归 Step 4 判读输入）：**白条纹载波判读位
 * ——观叶身份主位承重（族内首例叶面材质差分）**：@1.5m 近帧单叶条带可辨
 * 档（5–10 条/叶 × 单条 1–5mm——条纹 band fract/smoothstep 载波 + per-leaf
 * hash 相位/覆盖 20–80% §4；条带在 SDF 叶域内近距逐条可读 vs 亚像素退化门
 * 远距混调——**条纹档位递减读向 @3m/6m 双距判读**：High 条带全读向 →
 * Mid 降载 ×0.75 → Low 整体花叶混色零条带）；**双卡差分判读位**——default
 * 常态白纹 ∥ striped 条纹强化（部分叶近半白 §4）双卡并排帧 + diff-cards
 * 净条纹差（叶变秆弱变——观叶卡谱位差分 vs 观秆卡秆变叶不变）；**密集圆丘
 * 丛判读位**——11 秆 clumpRadius 0.35 圆丘覆盖相（28.6 株/m² 族内谱系新
 * 最高端——vs multiplex/ventricosa 抱团端谱位差分 + 秆被叶幕完全遮蔽 §3
 * 照片双问的读向承证：@3m 秆线不可辨为设计内读向非缺陷）；**退化单枝枝盘
 * 弱化读向**——branchesPerNode 1 族内第三种计数型（近节散生挂点——枝盘
 * 层叠读向弱化记档 3a）；**地被片植语境横照位**——10–12 丛/m² DB11/T 1128
 * Verified 丛间消费锚 + 林下覆盖/镶边/花坛色块次位（Spec §7 五式——布置参数
 * 归 Step 4 横照布置面 + T003 联动记档，位 7 不进 config）+ 耐阴林下语境记档，
 * 归 Step 4（身份判定含语境横照——本 Stage 单丛/槽阵出图供逐丛判读）；
 * **宿存箨节部浅色带弱读向**（High only——Single-source 弱承证工程读向，
 * 近帧节部 ×0.12 提亮带——mm 级秆径下亚像素弱可读预判记档归 Step 4）。
 */
import * as THREE from 'three';
import { build, meta } from '../../assets/asset_bamboo_fortunei.asset';
import { morphSeedOf } from '../../../../domain/assets';
import type { ProceduralLevel } from '../../../../domain/assets';
import type { ProceduralBuild } from '../../types';
import { createFortuneiCardDepthMaterial } from './fortuneiMaterials';
import type { FortuneiCardPresetId } from './fortuneiShapeProfile';
import type { InstanceSource } from '../../../instancing/InstancedAssetPool';

/** 取景依赖：主相机 + 轨道控制目标（结构类型——bootstrap 注入 renderer 实件，测试可注桩） */
export interface FortuneiStageDeps {
  /** 挂载目标（渲染 scene；scene 兄弟组不参与拾取——D5） */
  scene: THREE.Object3D;
  camera?: { position: THREE.Vector3 };
  controls?: { target: THREE.Vector3; update(): void };
  /** uTime 时钟控制（结构类型——bootstrap 注入 Renderer.uTime；锚点取证冻结风相位） */
  time?: { freeze(): void; unfreeze(): void };
  /** 构建函数注入位（缺省 = fortunei asset build；测试注桩 fake build——preset/level 透传断言
   *  不依赖真实路由落地时序；产品路径 bootstrap 不传，行为不变） */
  build?: ProceduralBuild;
}

/** mountSlots 模式逐槽账目（slot 序号 + 秆组/卡组三角——High band 涌现型的读数面） */
export interface FortuneiSlotStats {
  slot: number;
  /** 秆组三角（组 0——管 + 节环 + 顶帽） */
  culmTriangles: number;
  /** 卡组三角（组 1——叶簇聚合卡 / Low 梢团卡） */
  cardTriangles: number;
}

/** mountLevels 模式逐档账目（LOD 档位 + 秆组/卡组三角——档间可比的取证面） */
export interface FortuneiLevelStats {
  level: ProceduralLevel;
  culmTriangles: number;
  cardTriangles: number;
}

/** mountCards 模式逐卡账目（卡位 + 秆组/卡组三角——双卡排的读数面） */
export interface FortuneiCardModeStats {
  preset: string;
  culmTriangles: number;
  cardTriangles: number;
}

/** window.__fortunei 句柄（类型在 runtime，bootstrap 经表驱动 Record 槽挂载） */
export interface FortuneiHandle {
  /** 构建锚点丛并挂载（已挂则先摘再建——同位重建）；x/z 为落点（缺省原点）；preset =
   *  卡位（双卡成员——'default' 常态白纹地被 ∥ 'striped' 条纹强化；未知卡 id 回退
   *  default〔build 宽防御〕） */
  mount(opts?: { x?: number; z?: number; preset?: FortuneiCardPresetId }): void;
  /** 双卡排挂载（族四件式结构——双行 default ∥ striped：A −0.5s / B +0.5s 居中双卡序，
   *  presets 缺省 ['default','striped']）；与 mount/mountWindDemo/mountSlots 互斥
   *  （先 unmount 再建）；每 Mesh castShadow + customDepthMaterial（与 mount 单丛
   *  同待遇）；**双卡几何恒等**（F5）⇒ 排内逐行读数即卡位对账面（观叶色层路由
   *  零几何差分的运行时承证） */
  mountCards(opts?: { spacing?: number; presets?: readonly FortuneiCardPresetId[] }): void;
  /** 风动演示：build() 一次锚点源（default 卡）→ InstancedMesh ×N（缺省 3）间距 3.5m
   *  一排挂 scene 兄弟组；桶几何挂 aSeed 各异（≥2 棵同槽丛不同相位摆动的验收载体
   *  ——**两尺度二分 + 矮化域再平衡**〔位 8〕：秆级低频大挠度悬臂 0.03825m 顶
   *  〔= 0.085 × 0.45 矮化弱化〕× 1.95 rad/s 满秆门控 smoothstep(0.0, 0.72)
   *  multiplex/ventricosa 同型 + 沿秆滞后 4.375 rad/m 悬臂弹性波 + 圆丘空间波
   *  波长 ~3.5m 秆间相位互异 ∥ 叶簇高频细颤 ≤7mm 增强档 × 21–27 rad/s
   *  per-card hash 变奏）；已挂先摘再建 */
  mountWindDemo(count?: number): void;
  /** 8 槽批量挂载（批量出图面）：slot i ∈ 0..7 各 build({seed: morphSeedOf(id,i), preset})
   *  独立 Mesh（跨槽几何各异——InstancedMesh 不适用）挂一个 'fortunei-dev-slots' 组直挂
   *  scene 兄弟层；4×2 行主序网格（slot 0–3 前排 z=0、slot 4–7 后排 z=+spacing；
   *  x=(i%4−1.5)×spacing）；spacing 缺省 3.5m（展开槽冠幅最大 ≈2.30m 防交叠）；
   *  preset 缺省 'default'；与 mount/mountCards/mountWindDemo 互斥（先 unmount 再建） */
  mountSlots(opts?: { spacing?: number; preset?: FortuneiCardPresetId }): void;
  /** 档位强制挂载（档间取证面）：指定槽（缺省 0；越界 warn + no-op）三构建档沿 X
   *  一字排开——high 左（−spacing）/ mid 中（0）/ low 右（+spacing），spacing 缺省 3.5m；
   *  每档 build({seed: morphSeedOf(id, slot), level, preset}) 独立 Mesh（castShadow）+
   *  逐档深度材质同源消费 source.customDepthMaterial（level 已档位匹配；fake build
   *  不带字段回退自建 createFortuneiCardDepthMaterial(level)）；preset 缺省 'default'；
   *  canopy 独立工厂档不进本面（表示链非构建档）；与 mount/mountCards/mountWindDemo/
   *  mountSlots 互斥（先 unmount 再建） */
  mountLevels(opts?: { slot?: number; spacing?: number; preset?: FortuneiCardPresetId }): void;
  /** 摘除并释放本句柄自建的全部资源（单丛 + 双卡排 + 风动演示 + 8 槽批量 + 档位三连
   *  ——source 资源含其 customDepthMaterial 随 disposeSource 释放、自建回退深度材质
   *  随自持数组释放；幂等） */
  unmount(): void;
  /** 冻结 uTime 时钟（deps.time 未注入 no-op）——锚点取证固定风相位（slots/cards 模式同生效） */
  freezeTime(): void;
  /** 解冻 uTime 时钟（deps.time 未注入 no-op） */
  unfreezeTime(): void;
  /** 转台：speed rad/s（缺省 0.3；0 或负 = 停）；自有 rAF 每帧转当前挂载的主组（单丛 / cards / slots / levels） */
  turntable(speed?: number): void;
  /** 固定机位取景：distance 米（缺省 3 = **地被近地面特写机位档消费**——0.49m 级地被
   *  矮丛主体〔地被片植/林下覆盖/镶边 Spec §7 近地面主消费档；机位按包围球体量校验
   *  ——包围球 ≈1.12m @3m ≈ ×2.7 族体量同构带外特写档第二例（ventricosa ×2.13 后）
   *  + 展幅口径 distance ≈ 冠幅 2.19m ×1.4；机位高 ≈0.67m 近地面俯视带；特写档 =
   *  统一基线帧参数 3m/35°/8° 的 Step 3c 像素量化主位〕）/ azimuthDeg 方位（缺省
   *  35）/ elevationDeg 仰角（缺省 8，水平为 0） */
  view(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 双卡排中心机位：目标 = 排中心（双卡 −0.5s/+0.5s 几何中心即组位）视心高 0.25；缺省
   *  distance 7 / azimuth 35 / elevation 8——双卡排跨 ≈5.7m「distance ≈ 实宽上取留边」
   *  口径（单丛基线恒 3m 特写档） */
  viewCards(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 8 槽全景固定机位：目标 = 网格中心（组位 + (0, 0, spacing/2)）；缺省 distance
   *  13 / azimuth 35 / elevation 16——4×2×3.5m 网格含冠幅实宽 ≈12.8m，13m 留边
   *  全入画可辨 */
  viewSlots(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单槽特写机位：球坐标绕该槽丛位（复用 view 公式，目标 = 该槽 x/z、视心高 0.25）；
   *  缺省 distance 3 / azimuth 35 / elevation 8（同 view = 特写档）；slot 越界（<0
   *  或 >7）warn + no-op */
  viewSlot(slot: number, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 三丛全景固定机位：目标 = 排中心（组位，三丛 −s/0/+s 几何中心即组位）视心高 0.25；
   *  缺省 distance 10 / azimuth 35 / elevation 16——三丛一字排横向总跨 = 2×3.5+2.3 ≈
   *  9.3m，10m 上取留边 */
  viewLevels(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单档特写机位（viewSlot 的档位版）：球坐标绕该档丛位（复用 view 公式，目标 = 该档
   *  x/z、视心高 0.25）；缺省 distance 3 / azimuth 35 / elevation 8（特写档）；
   *  level 非 high|mid|low 时 warn + no-op */
  viewLevel(level: ProceduralLevel, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 账目：挂载态 + 面数（秆组 0 + 卡组 1——fortunei 恰 2 组口径；顶层恒「总量」语义，
   *  cards 模式 = 排合计（双卡两行）、slots 模式 = 8 丛合计、levels 模式 = 三档合计；
   *  **双卡几何恒等**（F5）⇒ cards 模式两行读数即卡位对账面） */
  stats(): {
    mounted: boolean;
    culmTriangles: number;
    cardTriangles: number;
    /** mountCards 模式逐卡账目（双卡 2 项；其余模式 = undefined） */
    cards?: FortuneiCardModeStats[];
    /** mountSlots 模式逐槽账目（8 项；其余模式 = undefined） */
    slots?: FortuneiSlotStats[];
    /** mountLevels 模式逐档账目（3 项序 high/mid/low；其余模式 = undefined——不锁真实
     *  档位面数，档间数值由 LOD 测试覆盖） */
    levels?: FortuneiLevelStats[];
  };
  /** 终结：unmount + 停转台（幂等；window 槽摘除由组合根负责） */
  dispose(): void;
}

/** 风动演示 aSeed 值（前 3 实例固定各异；超出走黄金角序列续接，任意 count 互异） */
const WIND_DEMO_SEEDS = [0.13, 0.41, 0.87];
/** 风动演示实例间距（米）——同槽丛一排摆动差异的观察距离（slot-0 冠幅 ≈2.19m 防交叠余量 ≈1.3m） */
const WIND_DEMO_SPACING = 3.5;
/** 形态族槽位数（meta.shapeFamily.size = 8——常量镜像，避免仅取整数为 import 整个 meta 类型面） */
const SLOT_COUNT = 8;
/** slots 网格列数（4×2 行主序：slot 0–3 前排、slot 4–7 后排） */
const SLOT_COLUMNS = 4;
/** slots 缺省间距（米）——展开槽冠幅最大 ≈2.30m（8 槽实测带 w 2.11–2.30——Step 3a
 * 探针 2026-11-13），3.5m 留 ≈1.2m 防交叠（族前例 6m 对 3.9–4.9m / ventricosa
 * 4m 对 2.79m 冠幅同比例下调档；网格机位与网格几何绑定） */
const SLOTS_DEFAULT_SPACING = 3.5;
/** LOD 三构建档排布与账目序（mountLevels：high 左 / mid 中 / low 右；canopy 独立工厂档不进） */
const LEVEL_ORDER: ProceduralLevel[] = ['high', 'mid', 'low'];
/** levels 缺省间距（米）——沿用 SLOTS_DEFAULT_SPACING 防交叠依据（展开槽冠幅最大 ≈2.30m） */
const LEVELS_DEFAULT_SPACING = SLOTS_DEFAULT_SPACING;
/** viewLevels 缺省距离（米）——三丛横向总跨 = 2×3.5 + 2.3 ≈ 9.3m「distance ≈ 实宽上取留边」口径上取 10m 留边 */
const LEVELS_VIEW_DISTANCE = 10;
/** 双卡排缺省间距（米）——双卡 A −0.5s / B +0.5s（slot-0 冠幅 ≈2.19m 防交叠余量 ≈1.3m） */
const CARDS_DEFAULT_SPACING = 3.5;
/** viewCards 缺省距离（米）——双卡排跨 = 3.5 + 2.2 ≈ 5.7m，7m 上取留边（「distance ≈ 实宽上取留边」口径——单丛基线恒 3m 特写档不复用） */
const CARDS_VIEW_DISTANCE = 7;
/** viewSlots 缺省距离（米）——4×2×3.5m 网格含冠幅实宽 = 3×3.5 + 2.3 ≈ 12.8m，13m 留边
 *  全入画可辨（随冠幅取距档） */
const SLOTS_VIEW_DISTANCE = 13;
/** 取景视心高（米）——**整丛包络中点口径**（密集圆丘剪影：满秆叶幕圆丘覆盖带的连续
 *  竖读向）：slot-0 实测包络 0.4866m〔3c 探针 2026-11-13——minY 恒 0〕中点
 *  0.2433 → 0.05 步进近取 **0.25**（herb 族步进中点值近取法的体量同构档——
 * nigra 6.7762→3.40 / multiplex 6.3528→3.20 / propinqua 7.9258→3.95 /
 * ventricosa 1.8828→0.95 同型），见模块头「丛高参考」 */
const VIEW_TARGET_Y = 0.25;
/** view 缺省距离（米）——**地被近地面特写机位档消费**（0.49m 级地被矮丛主体·Spec §7
 *  近地面主消费档直读）：机位按包围球体量校验（012.3 教训）——包围球半径
 *  ≈1.12m @3m ≈ ×2.7 族体量同构缩放带外**特写档第二例**（moso ×1.83 /
 *  nigra ×1.77 / multiplex ×1.89 / propinqua ×1.51 / ventricosa ×2.13 特写档
 *  后——草本尺度档体量再缩）；**展幅口径**：distance ≈ 冠幅 2.19m ×1.4
 *  （展幅/体量比 ≈4.9 族内最大 ⇒ 距离按展幅非株高取档——整丛圆丘入画 +
 *  地被近地面读向：机位高 ≈0.67m 人立地被旁俯视带；白条纹载波近帧细读
 *  @1.5m / 亚像素退化远读 @6m 归 Step 4 取证面） */
const VIEW_DISTANCE = 3;

/** 组账扫描（恰 2 组：秆 0 / 卡 1——D15；双卡几何恒等 F5 ⇒ cards 两行读数即对账） */
const splitGroups = (geometry: THREE.BufferGeometry): { culm: number; card: number } => ({
  culm: (geometry.groups[0]?.count ?? 0) / 3,
  card: (geometry.groups[1]?.count ?? 0) / 3,
});

/** 句柄工厂：资源全封闭于闭包，句柄间零共享 */
export function createFortuneiHandle(deps: FortuneiStageDeps): FortuneiHandle {
  let group: THREE.Group | null = null;
  let source: InstanceSource | null = null;
  /** mount() 单丛的回退深度材质（fake build 不带字段时自建；unmount dispose） */
  let mountDepths: THREE.MeshDepthMaterial[] = [];
  /** 双卡排组与资源（mountCards 自建；unmount 逐一 dispose——source + 深度材质） */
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
  /** 构建函数（deps.build 注入位——测试 seam；缺省 fortunei asset build 行为不变） */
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
      const depth = createFortuneiCardDepthMaterial(level);
      depths.push(depth);
      mesh.customDepthMaterial = depth;
    }
    return mesh;
  };

  return {
    mount(opts = {}) {
      this.unmount();
      source = buildAsset({ preset: opts.preset ?? 'default' }); // 缺省 = slot-0 锚点 morphSeed + default 卡（散布链恒 default）
      group = new THREE.Group();
      group.name = 'fortunei-dev-stage';
      group.position.set(opts.x ?? 0, 0, opts.z ?? 0);
      group.add(makeClumpMesh(source, mountDepths));
      deps.scene.add(group);
    },
    mountCards(opts = {}) {
      this.unmount();
      cardsSpacing = opts.spacing ?? CARDS_DEFAULT_SPACING;
      cardsGroup = new THREE.Group();
      cardsGroup.name = 'fortunei-dev-cards';
      // 双卡成员（位 2/3——族内首例观叶条纹差分主位）：A default 常态白纹地被 ∥
      // B striped 条纹强化——双卡几何恒等 F5（几何函数零 preset 参）⇒ 对照帧差分
      // = 纯色层信号（「叶变秆弱变」——观叶卡与观秆卡「秆变叶不变」的谱位差分）
      const presets: FortuneiCardPresetId[] = opts.presets ? [...opts.presets] : ['default', 'striped'];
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
      mesh.computeBoundingSphere(); // 覆盖全实例（几何球不含实例位移，不补则整排误剔除——散生排同款护栏）
      geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1)); // 逐实例风相位（InstancedAssetPool 同款绑定方式）
      mesh.castShadow = true;
      // 卡影 SDF 裁切（同源单一真相）：源带消费之（归 disposeSource），fake build 不带
      // 字段才回退自建（进 windCardDepth 自持释放）
      const windSourceDepth = windSource.customDepthMaterial;
      if (windSourceDepth) {
        mesh.customDepthMaterial = windSourceDepth;
      } else {
        windCardDepth = createFortuneiCardDepthMaterial();
        mesh.customDepthMaterial = windCardDepth;
      }
      windGroup = new THREE.Group();
      windGroup.name = 'fortunei-dev-wind';
      windGroup.add(mesh);
      deps.scene.add(windGroup);
    },
    mountSlots(opts = {}) {
      this.unmount();
      slotsSpacing = opts.spacing ?? SLOTS_DEFAULT_SPACING;
      slotsGroup = new THREE.Group();
      slotsGroup.name = 'fortunei-dev-slots';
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
        console.warn(`[fortuneiStage] mountLevels: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      this.unmount();
      levelsSpacing = opts.spacing ?? LEVELS_DEFAULT_SPACING;
      levelsGroup = new THREE.Group();
      levelsGroup.name = 'fortunei-dev-levels';
      const preset = opts.preset ?? 'default';
      for (let index = 0; index < LEVEL_ORDER.length; index++) {
        const level = LEVEL_ORDER[index]!;
        // 同槽同 seed 三档：档位是唯一变量（档间色/形连续可比的取证前提——四档同 rng 流
        // 1529 恒等、轮廓体量连续〔lod-spec〕：High band [5401,5457] 涌现型 / Mid
        // 恒 2420 / Low 恒 1496；canopy 独立工厂档恒 328 不进本面）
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
      for (const clump of cardsSources) disposeSource(clump); // 排内 source（几何+双材质）逐一释放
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
      // 目标高 = 整丛包络中点视心档（slot-0 实测包络 0.4866 中点 0.2433 → 0.25——见模块头「丛高参考」；丛未挂时回退原点）
      placeCamera(group?.position.x ?? 0, group?.position.z ?? 0, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    viewCards(opts = {}) {
      // 目标 = 排中心：双卡 −0.5s/+0.5s 几何中心即组位（未挂时按原点回退）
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
        console.warn(`[fortuneiStage] viewSlot: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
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
        console.warn(`[fortuneiStage] viewLevel: 未知档位 ${String(level)}（high|mid|low）——no-op`);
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
        const levels: FortuneiLevelStats[] = levelsSources.map((clump, index) => {
          const split = splitGroups(clump.geometry);
          return { level: LEVEL_ORDER[index]!, culmTriangles: split.culm, cardTriangles: split.card };
        });
        // 顶层保持「总量」语义（三档合计）；不锁真实档位面数（LOD 数值归资产侧测试）
        const total = sum(levels);
        return { mounted: levelsGroup !== null, culmTriangles: total.culm, cardTriangles: total.card, levels };
      }
      if (slotsSources.length > 0) {
        const slots: FortuneiSlotStats[] = slotsSources.map((clump, slot) => {
          const split = splitGroups(clump.geometry);
          return { slot, culmTriangles: split.culm, cardTriangles: split.card };
        });
        // 顶层保持「总量」语义（8 丛合计）
        const total = sum(slots);
        return { mounted: slotsGroup !== null, culmTriangles: total.culm, cardTriangles: total.card, slots };
      }
      if (cardsSources.length > 0) {
        const cards: FortuneiCardModeStats[] = cardsSources.map((clump, i) => {
          const split = splitGroups(clump.geometry);
          return { preset: cardsPresets[i] ?? String(i), culmTriangles: split.culm, cardTriangles: split.card };
        });
        // 顶层保持「总量」语义（排合计）；preset 位 = 挂载序真实卡 id（双卡 default/striped）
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
