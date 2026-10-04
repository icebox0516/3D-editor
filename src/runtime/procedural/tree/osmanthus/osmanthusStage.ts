/**
 * runtime/procedural/tree/osmanthus/osmanthusStage —— window.__osmanthus
 * DEV 出图面（T013.8；lagerstroemiaStage 同构复制——**花叶同放双卡镜像语义第五例直接
 * 复制源**〔长季常绿 default / 秋季花叶同放 blossom 同位序——cerasifera「default 左
 * / blossom 右」镜像型第五例〕，方法零新面，数值面换桂花实数 + **木犀科首例〔族内
 * 第三科〕+ 秋花轴首例〔花期 9–10 月六源〕+ 常绿花木首例〔前七成员全落叶——常绿 +
 * 秋花 ⇒ 花期满冠成叶必然〕+ 腋生簇布局语言第四式〔叶腋位簇挂点侧〕+ 香花身份视觉
 * 代理〔fragrans 命名本义——代理上移簇级/冠级记档〕的出图语义**：default = 常绿深绿
 * 满冠长季主视觉〔叶卡 only——常绿身份卡，秋冬亦绿冠〕/ blossom = 秋季花叶同放混布
 * 〔腋生花簇卡 0.45 + 成叶卡 0.50 + 裸枝 0.05——成叶同域零键控 + 腋位满冠布点无分层
 * 键控，任务书待裁决位 1 裁定〕）。
 *
 * 职责：slot-0 锚点树的构建+挂载+转台+取景句柄工厂——build({ preset })（缺省
 * morphSeed 即锚点；**preset 透传几何分源**——default 常绿满冠卡人口 / blossom 秋季
 * 花叶同放混布卡人口，双卡分源几何）→ Mesh 挂**独立 Group 直挂渲染 scene**（contentGroup
 * 兄弟——天然不参与拾取/大纲/撤销栈，沿 T003.2 散布 root 的 D5 先例）；连续渲染模式下
 * 转台 = 自有 rAF 每帧转 group；view() 定距/方位/仰角取景（写主相机 + controls.target
 * ——球坐标口径与家族 Stage 同款 = docs/procedural-assets/shadow-visual-sop.md §3：
 * 主方位 az35 / 逆光 az215–275 / 侧方位 az110–125，缺省 25m/35°/8° = M25 机位）。
 * **mountCards 双卡并排位**（Step 4 双卡验收载体）：同槽同 seed 双卡并排——A 卡 x=−s/2 /
 * B 卡 x=+s/2（缺省 default 左〔常绿满冠〕/ blossom 右〔花叶同放〕——cerasifera 镜像
 * 语义第五例）：同 seed 同骨架、只差卡人口与材质（卡间骨架一致性判读的对照前提）；
 * viewCards 排中心机位（目标 = 组位，视心高同 VIEW_TARGET_Y）。
 * mountWindDemo(count) 风动验收载体——build() 一次锚点源（default 卡——常绿满冠
 * 叶档常档颤）→ InstancedMesh ×N 间距 6m 一排，桶几何挂 aSeed
 * InstancedBufferAttribute（值各异 → 同槽树不同相位摆动，D19.7）+ customDepthMaterial
 * （build 产物自带 source.customDepthMaterial 同源消费 = SOP §1.4「DEV 同源」；fake
 * build 注入不带字段时才回退自建 createOsmanthusCanopyDepthMaterial，见边界段）+
 * castShadow；freezeTime/unfreezeTime 转调注入的 time deps（锚点取证冻结风相位）。
 * mountSlots 8 槽批量出图面（preset 可选缺省 default——常绿满冠主视觉）4×2 行主序网格
 * （间距缺省 7m——展开槽冠幅最大 ≈5.75m 防交叠〔proceduralProfile 实测带 w 4.011–
 * 5.752 双卡合读，Step 3a 探针 + 校准轮 1 收口〕）；mountLevels 档位强制出图面（preset
 * 可选同缺省）——三档沿 X 一字排开（high 左 / mid 中 / low 右）；转台旋转目标 = 当前
 * 挂载的主组（单树 / cards / slots / levels；风动排不转——平排观察语义不变）。deps.build
 * 注入位 = 测试 seam（缺省 osmanthus asset build，产品路径不变）。
 * 边界：DEV 专用（组合根 bootstrap import.meta.env.DEV 守卫挂 window.__osmanthus，
 *      生产零痕迹）；资源所有权归本句柄——unmount/dispose 摘自己的 group 并 dispose
 *      source 资源（geometry/material/customDepthMaterial）与自建回退深度材质/
 *      InstancedMesh 实例缓冲（build 契约每次 new 全部资源，绝无缓存共享误拆——双卡
 *      两份 source 逐一释放；深度材质两路对账：源带的归 disposeSource、fake build
 *      不带字段时回退自建的进自持数组释放）；rAF 成对取消、unmount/dispose 幂等；
 *      time deps 未注入时 freeze/unfreeze 为 no-op。
 * 树高参考（机位 target y 基准——3c 探针实测 2026-10-04）：桂花 slot-0 锚 ≈5.0275m
 *      高（default/blossom **双卡同骨架同高恒等 5.0275**——两卡卡尖同顶点带，锚带窗
 *      0 ⊆ 0.15 硬约束最紧例），冠卡组 Y 域 2.053–5.027（双卡同域——骨架共享 + 双卡
 *      布置球共域）→ 视心取**3.4**（族内「视心 ≈ 树高锚 × 0.67」惯例——micromalus
 *      3.8→2.6 / lagerstroemia 4.2→2.8 / persica 4.9→3.2 / mume 5.5→3.7 /
 *      spectabilis 6.0→4.0 同式：桂花 5.0 × 0.67 ≈ 3.35 → 3.4 上取整；冠卡域实测
 *      冠心 3.54 偏上——取惯例档使整树〔含 ≈1.6m 清干段〕居中）；vs lagerstroemia
 *      2.8 / micromalus 2.6 / persica 3.2 / mume 3.7 / spectabilis 4.0 / kaizuka 4.5
 *      / yedoensis 6.0——桂花 ≈5.0m 级观花小乔木中高体量端（8 槽树高带 3.998–6.231
 *      ⊂ 生产锚 3–5(–10)m，见资产模块头「proceduralProfile 实测带」）；**材质树高锚
 *      5.0 预定偏差 +0.5%（osmanthusMaterials 3b 预定锚 ×0.2 = ×1/5.0 vs 实测
 *      5.0275/5.0275——3c 探针复核确认 ⊂ ±2% 一次锚准带，零校准轮〔mume/spectabilis/
 *      micromalus/lagerstroemia 零校准先例链第五例〕——校准轮 1（主代理授权）域上抬
 *      对锚收口：heightDomain 重锁 [5.03, 0.36] × 涌现系数 0.965）**；stats 锚点实数
 *      = slot-0 High default 组 0 皮 22402 / 叶卡 2899×2 = 5798（triangleCount 28200
 *      = 22402 + 5798）；blossom 卡组 5480（花簇卡 1281×2 + 成叶卡 1459×2 = 2562 +
 *      2918 混布人口〔bare 159 不发射〕，卡数 2740，归资产侧测试锁定）。
 * 取证机位能力缺口评估（3c 记档，归族门）：皮第 19 语言同系变体灰褐平滑带（跨属第
 *      三例）= 平滑缓变浅浮雕基**无横纹带场无剥落斑**——无 persica/yedoensis/cerasifera
 *      的「干侧显纹需低机位」能力缺口（缺口 D 维持榉树单例；mume/spectabilis/
 *      micromalus/lagerstroemia 同判——本资产平滑主态中距剪影光滑、近景微起伏中低
 *      机位即可读）；小枝黄褐门控带 2.33–3.50m（OSM_BARK_TWIG 5.0m 锚等比重算）在
 *      冠心 3.4 取景域内可拍；**花簇卡簇级读向**（满冠腋生白-淡黄点簇层 on 深绿冠
 *      ——香花视觉代理主读向，裁定 10）在 M25 主方位中距 + shell 仰角 6m 直接可辨、
 *      朵级（cos4θ 4 裂 + 裂至近基短管 + 黄白-金黄统计变幅）4–5m 近帧参考（族内最
 *      严亚像素档 3–4mm @4m ≈1–2px——Bean's「visually rather insignificant」朵级可见
 *      性零承诺）——Stage 低目标机位能力本轮不补（同 013.1–013.7 口径，归族门
 *      011.13 收口）。
 */
import * as THREE from 'three';
import { build, meta } from '../../assets/asset_tree_osmanthus.asset';
import { morphSeedOf } from '../../../../domain/assets';
import type { ProceduralLevel } from '../../../../domain/assets';
import type { ProceduralBuild } from '../../types';
import { createOsmanthusCanopyDepthMaterial } from './osmanthusMaterials';
import type { OsmanthusPresetId } from './osmanthusShapeProfile';
import type { InstanceSource } from '../../../instancing/InstancedAssetPool';

/** 取景依赖：主相机 + 轨道控制目标（结构类型——bootstrap 注入 renderer 实件，测试可注桩） */
export interface OsmanthusStageDeps {
  /** 挂载目标（渲染 scene；scene 兄弟组不参与拾取——D5） */
  scene: THREE.Object3D;
  camera?: { position: THREE.Vector3 };
  controls?: { target: THREE.Vector3; update(): void };
  /** uTime 时钟控制（结构类型——bootstrap 注入 Renderer.uTime；锚点取证冻结风相位） */
  time?: { freeze(): void; unfreeze(): void };
  /** 构建函数注入位（缺省 = osmanthus asset build；测试注桩 fake build——preset/
   *  level 透传断言不依赖真实路由落地时序；产品路径 bootstrap 不传，行为不变） */
  build?: ProceduralBuild;
}

/** mountSlots 模式逐槽账目（slot 序号 + 该槽组 0 皮/卡三角与卡数——皮含跨槽恒等拓扑） */
export interface OsmanthusSlotStats {
  slot: number;
  barkTriangles: number;
  cardTriangles: number;
  cardCount: number;
}

/** mountLevels 模式逐档账目（LOD 档位 + 该档组 0 皮/卡三角与卡数——档间可比的取证面） */
export interface OsmanthusLevelStats {
  level: ProceduralLevel;
  barkTriangles: number;
  cardTriangles: number;
  cardCount: number;
}

/** mountCards 模式逐卡账目（卡位 + 该卡组 0 皮/卡三角与卡数——双卡人口对照的取证面） */
export interface OsmanthusCardModeStats {
  preset: string;
  barkTriangles: number;
  cardTriangles: number;
  cardCount: number;
}

/** window.__osmanthus 句柄（类型在 runtime，bootstrap 经 import type 声明 window 槽） */
export interface OsmanthusHandle {
  /** 构建锚点树并挂载（已挂则先摘再建——同位重建）；x/z 为落点（缺省原点）；preset =
   *  双卡卡位（缺省 'default' 常绿深绿满冠长季主视觉〔常绿身份卡〕；'blossom' 秋季
   *  花叶同放混布相——几何随卡分源） */
  mount(opts?: { x?: number; z?: number; preset?: OsmanthusPresetId }): void;
  /** 双卡并排挂载（Step 4 双卡验收载体）：同槽同 seed 两卡沿 X 一字排开（A 左 −s/2 /
   *  B 右 +s/2——同 seed 同骨架、只差卡人口与材质，卡间骨架一致性判读前提）；
   *  spacing 缺省 6m（同槽冠幅 ≈5.10m 防交叠）；presetA/presetB 缺省 'default'
   *  （常绿满冠）/ 'blossom'（花叶同放）——cerasifera「default 左 / blossom 右」
   *  镜像语义第五例；与 mount/mountWindDemo/mountSlots/mountLevels 互斥（先 unmount
   *  再建）；每 Mesh castShadow + customDepthMaterial（与 mount 单树同待遇） */
  mountCards(opts?: { spacing?: number; presetA?: OsmanthusPresetId; presetB?: OsmanthusPresetId }): void;
  /** 风动演示：build() 一次锚点源（default 卡）→ InstancedMesh ×N（缺省 3）间距 6m 一排
   *  挂 scene 兄弟组；桶几何挂 aSeed 各异（≥2 棵同槽树不同相位摆动的验收载体）；
   *  已挂先摘再建 */
  mountWindDemo(count?: number): void;
  /** 8 槽批量挂载（批量出图面）：slot i ∈ 0..7 各 build({seed: morphSeedOf(id,i), preset})
   *  独立 Mesh（跨槽几何各异——InstancedMesh 不适用）挂一个 'osmanthus-dev-slots'
   *  组直挂 scene 兄弟层；4×2 行主序网格（slot 0–3 前排 z=0、slot 4–7 后排 z=+spacing；
   *  x=(i%4−1.5)×spacing）；spacing 缺省 7m（展开槽冠幅最大 ≈5.75m 防交叠——圆头-
   *  浓密 w/h 0.902–1.035 + 体量档轴 slot-4 ≈4.0/slot-5 ≈6.1 展开；persica 9m/6.63m
   *  的同式防交叠档随冠幅取距）；preset 缺省 'default'（常绿满冠主视觉——散布背景
   *  主用例同相）；与 mount/mountCards/mountWindDemo 互斥（先 unmount 再建） */
  mountSlots(opts?: { spacing?: number; preset?: OsmanthusPresetId }): void;
  /** 档位强制挂载（档间取证面）：指定槽（缺省 0；越界 warn + no-op）三档实例沿 X
   *  一字排开——high 左（−spacing）/ mid 中（0）/ low 右（+spacing），spacing 缺省 7m；
   *  每档 build({seed: morphSeedOf(id, slot), level, preset}) 独立 Mesh（castShadow）+
   *  逐档深度材质同源消费 source.customDepthMaterial（level 已档位匹配；fake build
   *  不带字段回退自建 createOsmanthusCanopyDepthMaterial(level)）；preset 缺省
   *  'default'；与 mount/mountCards/mountWindDemo/mountSlots 互斥（先 unmount 再建） */
  mountLevels(opts?: { slot?: number; spacing?: number; preset?: OsmanthusPresetId }): void;
  /** 摘除并释放本句柄自建的全部资源（单树 + 双卡 + 风动演示 + 8 槽批量 + 档位三连
   *  ——source 资源含其 customDepthMaterial 随 disposeSource 释放、自建回退深度材质
   *  随自持数组释放；幂等） */
  unmount(): void;
  /** 冻结 uTime 时钟（deps.time 未注入 no-op）——锚点取证固定风相位（slots/cards 模式同生效） */
  freezeTime(): void;
  /** 解冻 uTime 时钟（deps.time 未注入 no-op） */
  unfreezeTime(): void;
  /** 转台：speed rad/s（缺省 0.3；0 或负 = 停）；自有 rAF 每帧转当前挂载的主组（单树 / cards / slots / levels） */
  turntable(speed?: number): void;
  /** 固定机位取景：distance 米（缺省 25 = M25）/ azimuthDeg 方位（缺省 35）/ elevationDeg 仰角（缺省 8，水平为 0） */
  view(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 双卡排中心机位：目标 = 组位（两卡 −s/2/+s/2 几何中心）视心高 ≈3.4；缺省 distance 12
   *  / azimuth 35 / elevation 8——两卡横向总跨 = 6 + 5.10 ≈ 11.1m（同槽冠幅 XZ 实测
   *  双卡同值 5.1003，3c 探针），12m 距离 35° 斜视 8° 仰角下两棵全入画可辨且留边
   *  （「distance ≈ 实宽上取留边」族内定档法——lagerstroemia 10m/9m 跨、persica
   *  14m/12.6m 跨的同式随冠幅取距档；两卡并排对照取同机位同参数——M25 口径的排宽
   *  适配版） */
  viewCards(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 8 槽全景固定机位：目标 = 网格中心（组位 + (0, 3.4, spacing/2)）；缺省 distance 30
   *  / azimuth 35 / elevation 16——4×2×7m 网格含冠幅实宽 ≈3×7+5.75 ≈ 26.75m、纵深
   *  ≈7m，30m 距离 35° 斜视 16° 俯角下 8 棵可辨且留边（persica 36m/9m、lagerstroemia
   *  25m/6m 网格的同式适配版——间距与机位随冠幅取距同调） */
  viewSlots(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单槽特写机位：球坐标绕该槽树位（复用 view 公式，目标 = 该槽 x/z、视心高 ≈3.4）；
   *  缺省 distance 25 / azimuth 35 / elevation 8（同 view）；slot 越界（<0 或 >7）warn + no-op */
  viewSlot(slot: number, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 三树全景固定机位：目标 = 排中心（组位，三树 −s/0/+s 几何中心即组位）视心高 ≈3.4；
   *  缺省 distance 22 / azimuth 35 / elevation 16——三树一字排横向总跨 = 2×7 + 5.75 ≈
   *  19.75m，22m 距离 35° 斜视 16° 俯角下三棵全入画可辨且留边（spectabilis 24/22.9、
   *  lagerstroemia 18/16.5 同位定档法的随冠幅取距版） */
  viewLevels(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单档特写机位（viewSlot 的档位版）：球坐标绕该档树位（复用 view 公式，目标 = 该档
   *  x/z、视心高 ≈3.4）；缺省 distance 25 / azimuth 35 / elevation 8；level 非
   *  high|mid|low 时 warn + no-op */
  viewLevel(level: ProceduralLevel, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 账目：挂载态 + 面数（组 0 皮/组 1 卡三角 + 卡数——顶层恒「总量」语义，cards 模式
   *  = 两卡合计、slots 模式 = 8 棵合计、levels 模式 = 三档合计；皮 = 骨架/干拓扑跨槽
   *  恒等 22402，卡 = 双卡分源人口〔default 常绿叶卡满冠 / blossom 腋生花簇卡+成叶卡
   *  混布〕） */
  stats(): {
    mounted: boolean;
    barkTriangles: number;
    cardTriangles: number;
    cardCount: number;
    /** mountCards 模式逐卡账目（2 项序 A/B；其余模式 = undefined） */
    cards?: OsmanthusCardModeStats[];
    /** mountSlots 模式逐槽账目（8 项；其余模式 = undefined） */
    slots?: OsmanthusSlotStats[];
    /** mountLevels 模式逐档账目（3 项序 high/mid/low；其余模式 = undefined——不锁真实
     *  档位面数，档间数值由 LOD 代理侧测试覆盖） */
    levels?: OsmanthusLevelStats[];
  };
  /** 终结：unmount + 停转台（幂等；window 槽摘除由组合根负责） */
  dispose(): void;
}

/** 风动演示 aSeed 值（前 3 实例固定各异；超出走黄金角序列续接，任意 count 互异） */
const WIND_DEMO_SEEDS = [0.13, 0.41, 0.87];
/** 风动演示实例间距（米）——同槽树一排摆动差异的观察距离（slot-0 冠幅 ≈5.10m 防交叠余量） */
const WIND_DEMO_SPACING = 6;
/** 形态族槽位数（meta.shapeFamily.size = 8——常量镜像，避免仅取整数为 import 整个 meta 类型面） */
const SLOT_COUNT = 8;
/** slots 网格列数（4×2 行主序：slot 0–3 前排、slot 4–7 后排） */
const SLOT_COLUMNS = 4;
/** slots 缺省间距（米）——展开槽冠幅最大 ≈5.75m（proceduralProfile 实测带 w 4.011–5.752，
 *  2026-10-04 Step 3a 探针 + 校准轮 1 收口），7m 留 ≈1.25m 防交叠（圆头-浓密 + 体量档
 * 轴端 slot-5 ≈6.1m 展开——persica 9m/6.63m 的同式防交叠档随冠幅取距；网格机位与
 * 网格几何绑定） */
const SLOTS_DEFAULT_SPACING = 7;
/** LOD 三档排布与账目序（mountLevels：high 左 / mid 中 / low 右） */
const LEVEL_ORDER: ProceduralLevel[] = ['high', 'mid', 'low'];
/** levels 缺省间距（米）——沿用 SLOTS_DEFAULT_SPACING 防交叠依据（展开槽冠幅 XZ 最大 ≈5.75m） */
const LEVELS_DEFAULT_SPACING = SLOTS_DEFAULT_SPACING;
/** viewLevels 缺省距离（米）——三树横向总跨 = 2×7 + 5.75 ≈ 19.75m，「distance ≈ 实宽」
 * 口径上取留边（lagerstroemia 18/16.5、spectabilis 24/22.9 同式随冠幅取距档） */
const LEVELS_VIEW_DISTANCE = 22;
/** 双卡排缺省间距（米）——两卡并排对照：同槽冠幅 default/blossom 同值 ≈5.10（slot-0
 *  探针实测——双卡骨架共享 + 布置球共域），6m 留 ≈0.9m 防交叠（两卡同骨架不同人口，
 *  对照判读取清晰间隔——lagerstroemia 5m/3.97、mume 7m/5.3 同式随冠幅取距档） */
const CARDS_DEFAULT_SPACING = 6;
/** viewCards 缺省距离（米）——两卡横向总跨 = 6 + 5.10 ≈ 11.1m，12m 上取留边（M25 口径
 * 的排宽适配——双卡同框对照判读；lagerstroemia 10/9、persica 14/12.6 的同式随冠幅取距档） */
const CARDS_VIEW_DISTANCE = 12;
/** 取景视心高（米）——族内「视心 ≈ 树高锚 × 0.67」惯例档（桂花 5.0 × 0.67 ≈ 3.35 →
 * 3.4 上取整；vs lagerstroemia 2.8 / micromalus 2.6 / persica 3.2 / mume 3.7 /
 * spectabilis 4.0，见模块头「树高参考」——3c 探针实测定档：slot-0 双卡同高 5.0275、
 * 冠卡域 2.053–5.027〔冠心实测 3.54 偏上——惯例档使整树含 ≈1.6m 清干段居中〕） */
const VIEW_TARGET_Y = 3.4;

/** 句柄工厂：资源全封闭于闭包，句柄间零共享 */
export function createOsmanthusHandle(deps: OsmanthusStageDeps): OsmanthusHandle {
  let group: THREE.Group | null = null;
  let source: InstanceSource | null = null;
  /** mount() 单树的回退深度材质（fake build 不带字段时自建；unmount dispose） */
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
  /** 构建函数（deps.build 注入位——测试 seam；缺省 osmanthus asset build 行为不变） */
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
    // 转台旋转目标 = 当前挂载的主组（单树 / cards / slots / levels 互斥至多其一；风动排不转——平排观察语义）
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

  /** 单树 Mesh 装配（mount/mountCards 共用待遇）：castShadow + 卡影 SDF 裁切（同源单一
   *  真相，SOP §1.4「DEV 同源」）——源带深度材质直接消费（归 disposeSource 释放）；
   *  仅 fake build 注入不带字段时回退自建（depths 自持数组释放，level 随档） */
  const makeTreeMesh = (
    tree: InstanceSource,
    depths: THREE.MeshDepthMaterial[],
    level: ProceduralLevel = 'high',
  ): THREE.Mesh => {
    const mesh = new THREE.Mesh(tree.geometry, tree.material);
    mesh.castShadow = true; // 锚点取证含树影（地面 receiveShadow 已开）
    const sourceDepth = tree.customDepthMaterial;
    if (sourceDepth) {
      mesh.customDepthMaterial = sourceDepth;
    } else {
      const depth = createOsmanthusCanopyDepthMaterial(level);
      depths.push(depth);
      mesh.customDepthMaterial = depth;
    }
    return mesh;
  };

  return {
    mount(opts = {}) {
      this.unmount();
      source = buildAsset({ preset: opts.preset ?? 'default' }); // 缺省 = slot-0 锚点 morphSeed + default 常绿深绿满冠卡（长季主视觉——常绿身份卡，视觉定调基准）
      group = new THREE.Group();
      group.name = 'osmanthus-dev-stage';
      group.position.set(opts.x ?? 0, 0, opts.z ?? 0);
      group.add(makeTreeMesh(source, mountDepths));
      deps.scene.add(group);
    },
    mountCards(opts = {}) {
      this.unmount();
      cardsSpacing = opts.spacing ?? CARDS_DEFAULT_SPACING;
      cardsGroup = new THREE.Group();
      cardsGroup.name = 'osmanthus-dev-cards';
      // 双卡同 seed 同骨架（卡间骨架一致性判读前提）——只差卡人口与材质（几何分源）；
      // A 左 default 常绿满冠 / B 右 blossom 花叶同放（cerasifera「default 左 / blossom 右」镜像语义第五例）
      const presets: OsmanthusPresetId[] = [opts.presetA ?? 'default', opts.presetB ?? 'blossom'];
      cardsPresets = presets;
      for (let i = 0; i < presets.length; i++) {
        const tree = buildAsset({ preset: presets[i]! });
        cardsSources.push(tree);
        const mesh = makeTreeMesh(tree, cardsDepths);
        mesh.position.x = (i - (presets.length - 1) / 2) * cardsSpacing; // A 左 −s/2 / B 右 +s/2
        cardsGroup.add(mesh);
      }
      deps.scene.add(cardsGroup);
    },
    mountWindDemo(count = 3) {
      this.unmount();
      windSource = buildAsset({ preset: 'default' }); // 一次锚点源（default 卡）——同槽树，形态逐位相同（相位差只在 aSeed）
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
      mesh.computeBoundingSphere(); // 覆盖全实例（几何球不含实例位移，不补则整排误剔除）
      geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1)); // 逐实例风相位（InstancedAssetPool 同款绑定方式）
      mesh.castShadow = true;
      // 卡影 SDF 裁切（同源单一真相）：源带消费之（归 disposeSource），fake build 不带
      // 字段才回退自建（进 windCardDepth 自持释放）
      const windSourceDepth = windSource.customDepthMaterial;
      if (windSourceDepth) {
        mesh.customDepthMaterial = windSourceDepth;
      } else {
        windCardDepth = createOsmanthusCanopyDepthMaterial();
        mesh.customDepthMaterial = windCardDepth;
      }
      windGroup = new THREE.Group();
      windGroup.name = 'osmanthus-dev-wind';
      windGroup.add(mesh);
      deps.scene.add(windGroup);
    },
    mountSlots(opts = {}) {
      this.unmount();
      slotsSpacing = opts.spacing ?? SLOTS_DEFAULT_SPACING;
      slotsGroup = new THREE.Group();
      slotsGroup.name = 'osmanthus-dev-slots';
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
        console.warn(`[osmanthusStage] mountLevels: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      this.unmount();
      levelsSpacing = opts.spacing ?? LEVELS_DEFAULT_SPACING;
      levelsGroup = new THREE.Group();
      levelsGroup.name = 'osmanthus-dev-levels';
      const preset = opts.preset ?? 'default';
      for (let index = 0; index < LEVEL_ORDER.length; index++) {
        const level = LEVEL_ORDER[index]!;
        // 同槽同 seed 三档：档位是唯一变量（档间色/形连续可比的取证前提）；seed 口径同 mountSlots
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
      // 目标高 ≈ 视心惯例档（5.0275m 锚点树 × 0.67 ≈ 3.4，见模块头「树高参考」；树未挂时回退原点）
      placeCamera(group?.position.x ?? 0, group?.position.z ?? 0, VIEW_TARGET_Y, opts.distance ?? 25, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    viewCards(opts = {}) {
      // 目标 = 排中心：两卡 −s/2/+s/2 的几何中心即组位（未挂时按原点回退）
      const gx = cardsGroup?.position.x ?? 0;
      const gz = cardsGroup?.position.z ?? 0;
      placeCamera(gx, gz, VIEW_TARGET_Y, opts.distance ?? CARDS_VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    viewSlots(opts = {}) {
      // 目标 = 网格中心：组位 + 后排偏移一半（4×2 网格 z 向重心在 spacing/2；未挂时按缺省间距落位）
      const gx = slotsGroup?.position.x ?? 0;
      const gz = slotsGroup?.position.z ?? 0;
      placeCamera(gx, gz + slotsSpacing / 2, VIEW_TARGET_Y, opts.distance ?? 30, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 16);
    },
    viewSlot(slot, opts = {}) {
      if (slot < 0 || slot >= SLOT_COUNT) {
        console.warn(`[osmanthusStage] viewSlot: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      const gx = slotsGroup?.position.x ?? 0;
      const gz = slotsGroup?.position.z ?? 0;
      placeCamera(gx + slotOffsetX(slot), gz + slotOffsetZ(slot), VIEW_TARGET_Y, opts.distance ?? 25, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    viewLevels(opts = {}) {
      // 目标 = 排中心：三树 −s/0/+s 的几何中心即组位（未挂时按原点回退）
      const gx = levelsGroup?.position.x ?? 0;
      const gz = levelsGroup?.position.z ?? 0;
      placeCamera(gx, gz, VIEW_TARGET_Y, opts.distance ?? LEVELS_VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 16);
    },
    viewLevel(level, opts = {}) {
      const index = LEVEL_ORDER.indexOf(level);
      if (index < 0) {
        console.warn(`[osmanthusStage] viewLevel: 未知档位 ${String(level)}（high|mid|low）——no-op`);
        return;
      }
      const gx = levelsGroup?.position.x ?? 0;
      const gz = levelsGroup?.position.z ?? 0;
      placeCamera(gx + levelOffsetX(index), gz, VIEW_TARGET_Y, opts.distance ?? 25, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    stats() {
      if (levelsSources.length > 0) {
        let bark = 0;
        let cards = 0;
        const levels: OsmanthusLevelStats[] = levelsSources.map((tree, index) => {
          const levelBark = tree.geometry.groups[0]?.count ?? 0;
          const levelCards = tree.geometry.groups[1]?.count ?? 0;
          bark += levelBark;
          cards += levelCards;
          return { level: LEVEL_ORDER[index]!, barkTriangles: levelBark / 3, cardTriangles: levelCards / 3, cardCount: levelCards / 6 };
        });
        // 顶层保持「总量」语义（三档合计）；不锁真实档位面数（LOD 数值归资产侧测试）
        return { mounted: levelsGroup !== null, barkTriangles: bark / 3, cardTriangles: cards / 3, cardCount: cards / 6, levels };
      }
      if (slotsSources.length > 0) {
        let bark = 0;
        let cards = 0;
        const slots: OsmanthusSlotStats[] = slotsSources.map((tree, slot) => {
          const slotBark = tree.geometry.groups[0]?.count ?? 0;
          const slotCards = tree.geometry.groups[1]?.count ?? 0;
          bark += slotBark;
          cards += slotCards;
          return { slot, barkTriangles: slotBark / 3, cardTriangles: slotCards / 3, cardCount: slotCards / 6 };
        });
        // 顶层保持「总量」语义（8 棵合计）
        return { mounted: slotsGroup !== null, barkTriangles: bark / 3, cardTriangles: cards / 3, cardCount: cards / 6, slots };
      }
      if (cardsSources.length > 0) {
        let bark = 0;
        let cards = 0;
        const cardStats: OsmanthusCardModeStats[] = cardsSources.map((tree, i) => {
          const cardBark = tree.geometry.groups[0]?.count ?? 0;
          const cardCards = tree.geometry.groups[1]?.count ?? 0;
          bark += cardBark;
          cards += cardCards;
          return { preset: cardsPresets[i] ?? String(i), barkTriangles: cardBark / 3, cardTriangles: cardCards / 3, cardCount: cardCards / 6 };
        });
        // 顶层保持「总量」语义（两卡合计）；preset 位 = 挂载序 A/B 的真实卡 id（default/blossom）
        return { mounted: cardsGroup !== null, barkTriangles: bark / 3, cardTriangles: cards / 3, cardCount: cards / 6, cards: cardStats };
      }
      const geometry = source?.geometry ?? windSource?.geometry;
      const bark = geometry?.groups[0]?.count ?? 0;
      const cards = geometry?.groups[1]?.count ?? 0;
      return { mounted: (group ?? windGroup) !== null, barkTriangles: bark / 3, cardTriangles: cards / 3, cardCount: cards / 6 };
    },
    dispose() {
      this.unmount();
    },
  };
}
