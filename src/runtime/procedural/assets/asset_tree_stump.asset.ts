/**
 * runtime/procedural/assets/asset_tree_stump.asset —— 程序化自然资产：树桩
 * （T027.2 自然小物第二例——木本衍生残体；natural-prop family 第二消费者零扩）。
 *
 * 身份（Spec docs/research/tree-stump-reference.md @1.0 §0-1）：树桩 = 树木砍伐/
 * 截干/风折后遗留的近地残干，三要素 = **皮侧面 + 顶断面（年轮截面）+ 根盘接地**；
 * 顶断面是中距第一身份面（横向终结面 + 同心环带 + 放射裂）——与景观石（无断面
 * 语义）的域内分化点。城市/园区身份中心带 = 径 25–50cm × 高 25–60cm（§0-2
 * Inferred）。
 *
 * ── 变体机制（两级确定性，D19）────────────────────────
 * shapeFamily { size: 6 }：对象 seed → shapeSlotOf(seed, 6) 选槽（架构自动路由）
 * → build 收 morphSeedOf(assetId, slot) → mulberry32 派生形变参数。**rng 消费
 * 顺序即契约**：全部 rng 消费集中在 deriveStumpMorph（固定序 + 槽内恒定结构计数
 * ——径裂条数/萌条数/轮廓波数 3），几何生成本体零 rng——同 morphSeed 逐位一致。
 * params.seed 缺省回落 morphSeedOf(id, 0)（slot-0 锚点，沿 027.1——无参路径 =
 * 缓存 slot-0 路径同一个锚点桩）；非槽种子回落 slot-0 谱位消费该种子（garden
 * rock 先例同构）。
 *
 * ── 逐槽差异轴记档（径级 × 桩高 × 断面倾角 × 萌蘖，Spec §0-2/§0-7/§2/§3）────
 *  槽  定位（读向）            径级带 D      桩高带 maxY     埋深带       断面读向      径裂  心腐  萌蘖      tri
 *  0  坐凳桩（无参锚点槽）      0.30–0.40    0.38–0.45      0.06–0.09   水平截茬      2     无    无        768
 *     （#4 坐凳簇 D26–40×H38–40 + 园林坐凳高 40–45 跨域一致；敦实 ≈1:1）
 *  1  大径宽桩（风化老桩）      0.46–0.58    0.28–0.38      0.06–0.084  水平截茬      4     有    无        768
 *     （大径重端 45–60 显著档 + P1/P3 宽桩 ≈2:1 + 多条放射裂至心 + 心腐凹陷）
 *  2  矮桩留蔸                 0.22–0.30    0.20–0.28      0.05–0.058  水平截茬      2     无    无        768
 *     （#6 截干留蔸 ≈20cm + 萌芽带 5–30；矮桩端）
 *  3  中桩遗留（心腐中期）      0.26–0.38    0.50–0.60      0.07–0.11   水平截茬      3     有    无        768
 *     （#5 城市枯死树 ≈半米 + P3 中心深色凹陷 + 边缘向心放射裂）
 *  4  高桩撕裂断（变体读向）    0.20–0.30    0.80–1.00      0.08–0.14   撕裂斜断      2     无    无        768
 *     （遗留桩带 80–100 + §3 撕裂读向：阶梯状斜面 + 边缘不齐——torn 唯一槽）
 *  5  萌蘖桩（P4 语素槽）       0.16–0.24    0.55–0.75      0.06–0.10   水平截茬      2     无    14 根     1048
 *     （P4：D≈15–25 × H≈40–70、径:高 1:2–1:3；桩高带含萌条尖（桩体 = E−萌条
 *      升高），萌条 = 顶缘环状放射斜上 14 根细锥管——Spec #11 15–25 预算内减配）
 * 差异轴护栏见下「形态护栏」；桩高带为语义带非互斥带（槽 3/5 高度带重叠——以
 * 心腐/萌蘖语素分化，径级与断面读向才是护栏轴）。
 *
 * ── 断面语义四件套（Spec §3——中距身份面；几何/材质分工）────────
 * ① 同心年轮环带 → **材质 Step 2**（中距不逐环可辨，读向 = 同心环纹理 + 中心
 *    髓区；几何只建断面基面——极坐标扇环网格，uv v=r 直接承载环带读向）；
 * ② 断面倾角两读向 → 几何：水平截茬 = 近水平微起伏（tiltAmp+rimVar 微幅带）；
 *    撕裂斜断（槽 4）= 坡降沿方位量化为 3 级台阶（阶梯状台面）+ 顶缘高度噪声
 *    （边缘不齐），§3 Inferred 语义承重；
 * ③ 径裂 → **几何 V 槽**（真实几何非贴图）：从皮（rim）向髓心的放射楔槽，
 *    槽内 crackDepth 带上界 ≤ 2/3 R ≡ **深度 ≤1/3 柱径**（锚 #8 工程容忍界）；
 *    V 形角剖面 × 径向内衰减，顶面与顶缘侧壁同函数下陷（外视 rim 缺口）；
 * ④ 心腐凹陷（槽 1/3）→ 几何：断面中心漏斗下陷（(1−ρ/rH)² 剖面，深 0.15–0.30
 *    ×R）——§3 P3 直证；深色中心块归材质 Step 2 叠加。
 *
 * ── 皮语言引用记档（Spec §5 选型裁定：首选 camphor）────────────
 * **皮语言引用 broadleaf.md 皮语言谱系第 3 语言（camphor 香樟「纵裂规整」）——
 * 引用非复制**：城市截干最常见树种实证（[15][18]）+ 纵裂沟纹中距可辨；参数面
 * 本资产私有——几何侧仅低频瓣状轮廓（lobAmp ≤0.034R，沟纹细节归材质），沟纹
 * 密度/深度按桩径缩放（R 域 0.08–0.29m）归 Step 2 材质评估（创建期 uniform 可
 * 注入、不进 program cache key——见「材质需求面」2）。谱系纪律：单一先例语言，
 * decayed 卡剥落语义不混用 platanus 第 6 语言。
 *
 * ── 埋深语义（Spec §0-1 身份要素 + 027.1 先例）────────────────
 * 几何 minY = −B 严格负域（底面平盖 @ −B）：全槽 ≥5cm 浅埋（根盘语义——近地
 * 根盘微外扩裙边 flare 峰位近地面 y≈+2cm、地下衰减延伸）+ 上界 |minY| ≤ 0.30 ×
 * 槽桩高带上界（公共断言）。地下根系不建（任务书 Scope：平底浅埋侧）。meta.
 * proceduralProfile 报全高带（maxY−minY 含埋深段——027.1 口径统一）。
 *
 * ── 形态护栏（参数域钳制，非 rng 事后过滤——沿 027.1）──────────
 * ① 断面读向不跳变（水平↔撕裂）：水平槽顶面总变幅带（topVar+rimVar 上界，
 *    ×R）与撕裂槽坡降带（tornDrop 下界，×R）**互不相交**——水平 ≤0.058R <
 *    撕裂 ≥0.22R；② 径级不跨档：常见带槽柱径上界 0.40 < 大径槽下界 0.46。
 * 槽内 seed 形变只在槽谱位邻域内变（同读向保持）。
 *
 * ── 材质分层表（materialIndex → 部件 → 材质；Step 2 配方注入终态）──────────
 * Step 2 落位（park-shader-agent，2026-10-31）：三配方键（facilityMaterials 增补，
 * 分层表与分组序冻结）——皮随卡选配方 / 断面两卡共享键 / 萌条纯底材不注入：
 *      0 皮侧面（侧壁 + 根盘裙边 + 底盖）——preset 消费面（唯一基调面）：
 *        default 完整皮 灰褐 #6e6357 / roughness 0.92 + **stump-bark**（camphor
 *                  纵裂竖沟 u 高频×v 低频 + 皮色斑 + 基部土接壤暗带——P4 老干
 *                  灰褐纵裂；沟距 ≈1–3.6cm cm 级读向，径级缩放不建 uniform 记档）
 *        decayed 剥落皮 暗灰褐 #57524b / roughness 0.97 + **stump-bark-decayed**
 *                  （纵裂公共段 + 剥落谱〔斑内去沟露灰白风化木〕+ 下部苔覆带
 *                  〔v∈[0.30,0.62] 破碎带 ≈40–70% 面积；线性域通道比 #57524b→
 *                  #7b8760 苔绿与 rock-moss 苔同源〕——苔覆带烘进 GLSL ⇒ 独立键）
 *      1 顶断面（断面基面 + 心腐凹陷 + 径裂槽底）——**恒色不入卡**（任务书
 *        待裁决位 5 维持 + Spec §4 判定行：两卡断面年轮面同色系渲染）：浅黄白新茬
 *        #c8b892 / roughness 0.85 + **stump-face 两卡共享键**（同心年轮环带 v=ρ
 *        fract×fbm 扭曲 + 心材中心暖暗带〔髓区并入，全槽成立=心材色深现实语义；
 *        心腐槽漏斗自阴影叠上〕+ 放射纤维向心衰减 + rim 轻暗化）
 *      2 萌条（仅槽 5）——鲜绿 #6d8a4f / roughness 0.80 **纯底材不注入**（P4 新枝
 *        鲜绿 vs 老干灰褐强对比由底色承担；非 preset 面——两卡同色；花箱内衬
 *        纯底材先例同构）
 * 色卡消费（D44「冠变干不变」同则移植——**皮变断面不变**）：build 消费
 * params.preset 只改组 0 皮底材 color/roughness，几何/分层/结构不变；未知卡
 * 防御回落 default；swatch 与皮底色同源。
 *
 * ── 材质需求面（Step 2 输入声明 → 落位裁定记档）────────────────
 * 1) 顶断面（组 1）：**stump-face 落位**——同心环带 = v 域 fract 交替 ×10 环 ×
 *    fbm 扭曲（偏心）；中心髓区微暗 + 心腐深色块合并为「心材中心暖暗带」全槽成立
 *    （心材色深现实语义——P1/P3 中心深色读向；heartR per-seed 无 per-instance
 *    通道 ⇒ 心腐槽深色主体由几何漏斗自阴影承担，材质暗带增强叠色）。
 * 2) 皮侧面（组 0）：**stump-bark / stump-bark-decayed 落位**——camphor 纵裂
 *    竖沟 = u×50 高频 × v×2.6 低频；**沟纹密度径级缩放裁定不建创建期 uniform**
 *    （固定频率下两端沟距 1.0–3.6cm 均落 cm 级读向内，零 uniform 纪律优先）；
 *    decayed = 剥落谱（斑内去沟 + 灰白提亮）+ 苔覆带 v∈[0.30,0.62]±0.13 破碎
 *    （地平线 v=B/(maxY+B)∈[0.07,0.17]，带体 = 露出段中下部 ≈40–70%——需求
 *    满足；苔绿 = rock-moss 苔 #7b8760 同源、通道比按线性工作色域换算）。
 * 3) 径裂深色线：几何 V 槽自阴影为主 + **stump-face rim 轻暗化（v>0.70 带
 *    ×0.90）采纳轻档**——crack 方位 per-seed 无通道，u 域放射线不做（需求面
 *    预判维持；放射纤维 u 高频条 ≠ 放射线——方位无关的纤维质感）。
 * 4) 萌条（组 2）：**纯底材不注入**（最小集纪律——鲜绿底色对比已可辨）。
 * 5) 断面恒色裁定：**维持恒色**（stump-face 两卡共享键同底色——腐朽断面灰化
 *    未表达，主代理裁决位 5 维持；若需灰化回主代理重开；decayed 断面苔覆
 *    〔P2 顶面大部苔〕同未表达——观察位记档回传）。
 *
 * ── uv 策略（Step 2 配方依赖）──────────────────────────
 * 顶断面 = 极坐标映射：u = θ/2π（环绕单缝 θ=0/2π）、**v = ρ 归一半径（0=髓心
 * → 1=rim）**——同心环读向直接消费 v 域；侧壁 u = θ/2π（同缝）、v = 全高归一
 * （0 = 埋土底端 minY=−B，1 = 全几何 maxY——苔覆「中下部混合」可直接消费 v 域，
 * 地平线 y=0 ≈ v = B/(maxY+B)）；底盖 v=0；萌条 = cylinder 自带 uv（v 沿枝长）。
 * uv 满 [0,1]²。
 *
 * ── 面数账（工程记录；单槽 ≤1500 线——027.1 同域档，主代理定档）────
 * 结构计数槽内恒定：径向 32 段 × 高度 6 段 × 顶面同心 6 环——侧壁 384 tri +
 * 底盖 32 + 断面 352（中心扇 32 + 5 带 ×64）= 桩体 768 tri/槽（槽 0–4）；
 * 槽 5 萌蘖 = 768 + 14 萌条 × 20（锥管 5 段闭合）= 1048 tri。meta.triangleCount
 * = 1048（多槽上界实数 = 槽 5）。canonical 槽实测（探针）见 meta.proceduralProfile。
 *
 * 边界：单档缺省（不声明 levels/representations；params.level 忽略——恒 high，
 * 请求他档回落本档为防御面）；每次调用 new 全部 geometry/material（所有权随调用
 * 移交调用方，缓存会 dispose，禁止模块级共享对象）；变体 jitter 不进 build
 * （meta.variants 声明放置侧 scale/rotation——全向朝向自由 + 比例散布；hueJitter
 * 不用——皮/断面色域由分层与色卡表达，hue 漂移会跨皮语言色相）；presetSplits
 * Geometry 不声明（色不进几何——两卡 geometry 逐位同构）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mulberry32 } from '../../../core/random';
import { DEFAULT_COLOR_PRESET_ID, morphSeedOf, type ProceduralAssetMeta } from '../../../domain/assets';
import {
  createFacilityStumpBarkDecayedMaterial,
  createFacilityStumpBarkMaterial,
  createFacilityStumpFaceMaterial,
} from '../materials/facilityMaterials';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';

/** 槽差异轴规格（全部数值依据 = Spec @1.0 §2/§3/§7——模块头「逐槽差异轴记档」表） */
export interface StumpSlotSpec {
  /** 断面读向：水平截茬（主读向）/ 撕裂斜断（变体——阶梯状 + 边缘不齐） */
  cut: 'flat' | 'torn';
  /** 柱径带（米）——几何半径 R = D/2（Spec §2 #1/#4 径级带；护栏：常见带上界 < 大径带下界） */
  diameter: [number, number];
  /** 桩高带（米）——maxY 目标域（Spec §2 #4–#6 桩高带；槽 5 含萌条尖） */
  height: [number, number];
  /** 埋深带（米）——|minY| 域（全槽 ≥0.05 浅埋；上界 ≤0.30×height[1] 公共断言） */
  burial: [number, number];
  /** 断面椭圆度带（不对称——忌正圆机加工感） */
  ellipse: [number, number];
  /** 根盘裙边幅度带（×R——近地根盘微外扩，高斯峰位 y≈+2cm） */
  flare: [number, number];
  /** 裙边宽度带（×躯体总高——高斯半宽系数域） */
  flareBand: [number, number];
  /** 侧缘轮廓波幅度带（×R——低频瓣状起伏；纵裂沟纹细节归材质 Step 2） */
  lobAmp: [number, number];
  /** 顶面微倾幅度带（×R——水平截茬「近水平微起伏」；护栏轴 ① 成员） */
  topVar: [number, number];
  /** 顶缘高度噪声带（×R——边缘不齐度；撕裂槽取高带） */
  rimVar: [number, number];
  /** 撕裂坡降带（×R——torn 槽高侧→低侧总降差；护栏轴 ① 对偶端：与水平槽 topVar+rimVar 上界互不相交） */
  tornDrop: [number, number];
  /** 撕裂台阶级数（结构计数恒定——阶梯状台面） */
  tornSteps: number;
  /** 径裂条数（结构计数恒定 2–4——Spec §3 径裂多条并存） */
  cracks: number;
  /** 径裂深度带（×R——**上界 ≤ 2/3 ≡ 深度 ≤1/3 柱径**，锚 #8 工程容忍界） */
  crackDepth: [number, number];
  /** 心腐凹陷（true = 顶面中心漏斗下陷——Spec §3 ④，1–2 槽） */
  heartRot: boolean;
  /** 萌蘖（true = 顶缘环状萌条——Spec §7 P4 语素，1 槽） */
  shoots: boolean;
  /** 萌条数（结构计数恒定——Spec #11 15–25 根预算内减配） */
  shootCount: number;
  /** 径向分段（结构计数——面数账） */
  radialSegs: number;
  /** 侧壁高度分段（结构计数） */
  heightSegs: number;
  /** 顶面同心环数（结构计数——含 rim 环，不含中心点；uv v=r 采样密度） */
  capRings: number;
}

/** 6 槽差异轴表（见模块头「逐槽差异轴记档」——径级常见带×4 + 大径×1、桩高四带 + 萌蘖带、水平×5 + 撕裂×1、心腐×2、萌蘖×1） */
export const TREE_STUMP_SLOTS: readonly StumpSlotSpec[] = [
  { // 槽 0 坐凳桩（无参锚点槽——#4 坐凳簇 + 园林坐凳高 40–45 跨域一致；敦实 ≈1:1）
    cut: 'flat', diameter: [0.3, 0.4], height: [0.38, 0.45], burial: [0.06, 0.09],
    ellipse: [0.02, 0.07], flare: [0.1, 0.18], flareBand: [0.3, 0.5],
    lobAmp: [0.012, 0.028], topVar: [0.008, 0.022], rimVar: [0.012, 0.028],
    tornDrop: [0, 0], tornSteps: 0, cracks: 2, crackDepth: [0.26, 0.42],
    heartRot: false, shoots: false, shootCount: 0,
    radialSegs: 32, heightSegs: 6, capRings: 6,
  },
  { // 槽 1 大径宽桩（大径重端 45–60 显著档 + P1/P3 宽桩 + 多放射裂 + 心腐）
    cut: 'flat', diameter: [0.46, 0.58], height: [0.28, 0.38], burial: [0.06, 0.084],
    ellipse: [0.03, 0.08], flare: [0.16, 0.26], flareBand: [0.35, 0.55],
    lobAmp: [0.016, 0.034], topVar: [0.01, 0.024], rimVar: [0.016, 0.034],
    tornDrop: [0, 0], tornSteps: 0, cracks: 4, crackDepth: [0.42, 0.62],
    heartRot: true, shoots: false, shootCount: 0,
    radialSegs: 32, heightSegs: 6, capRings: 6,
  },
  { // 槽 2 矮桩留蔸（#6 截干留蔸 ≈20cm + 萌芽带 5–30 矮桩端）
    cut: 'flat', diameter: [0.22, 0.3], height: [0.2, 0.28], burial: [0.05, 0.058],
    ellipse: [0.02, 0.06], flare: [0.08, 0.15], flareBand: [0.28, 0.45],
    lobAmp: [0.01, 0.024], topVar: [0.008, 0.02], rimVar: [0.012, 0.026],
    tornDrop: [0, 0], tornSteps: 0, cracks: 2, crackDepth: [0.24, 0.4],
    heartRot: false, shoots: false, shootCount: 0,
    radialSegs: 32, heightSegs: 6, capRings: 6,
  },
  { // 槽 3 中桩遗留（#5 城市枯死树 ≈半米 + P3 心腐中期 + 边缘向心放射裂）
    cut: 'flat', diameter: [0.26, 0.38], height: [0.5, 0.6], burial: [0.07, 0.11],
    ellipse: [0.02, 0.07], flare: [0.1, 0.2], flareBand: [0.3, 0.48],
    lobAmp: [0.012, 0.03], topVar: [0.01, 0.022], rimVar: [0.014, 0.03],
    tornDrop: [0, 0], tornSteps: 0, cracks: 3, crackDepth: [0.34, 0.55],
    heartRot: true, shoots: false, shootCount: 0,
    radialSegs: 32, heightSegs: 6, capRings: 6,
  },
  { // 槽 4 高桩撕裂断（遗留桩带 80–100 + §3 撕裂读向唯一槽——阶梯状斜面 + 边缘不齐）
    cut: 'torn', diameter: [0.2, 0.3], height: [0.8, 1.0], burial: [0.08, 0.14],
    ellipse: [0.02, 0.06], flare: [0.08, 0.16], flareBand: [0.25, 0.4],
    lobAmp: [0.014, 0.032], topVar: [0.012, 0.022], rimVar: [0.03, 0.055],
    tornDrop: [0.22, 0.38], tornSteps: 3, cracks: 2, crackDepth: [0.3, 0.5],
    heartRot: false, shoots: false, shootCount: 0,
    radialSegs: 32, heightSegs: 6, capRings: 6,
  },
  { // 槽 5 萌蘖桩（P4：D≈15–25 × 桩体 40–70 + 萌条尖；顶缘环状 14 萌条放射斜上）
    cut: 'flat', diameter: [0.16, 0.24], height: [0.55, 0.75], burial: [0.06, 0.1],
    ellipse: [0.02, 0.06], flare: [0.08, 0.15], flareBand: [0.28, 0.45],
    lobAmp: [0.01, 0.024], topVar: [0.008, 0.02], rimVar: [0.012, 0.026],
    tornDrop: [0, 0], tornSteps: 0, cracks: 2, crackDepth: [0.24, 0.4],
    heartRot: false, shoots: true, shootCount: 14,
    radialSegs: 32, heightSegs: 6, capRings: 6,
  },
];

/** 单条径裂（放射 V 槽——从皮向髓心，Spec §3 ③） */
export interface StumpCrack {
  /** 裂缝方位角（rad） */
  az: number;
  /** 径向深度（米——从 rim 向内；≤ 2/3 R ≡ ≤1/3 柱径锚 #8） */
  depth: number;
  /** 角半宽（rad——V 形剖面宽度） */
  halfWidth: number;
  /** 槽深（米——顶面下陷量） */
  groove: number;
}

/** 单根萌条（顶缘环状放射斜上——Spec §7 P4） */
export interface StumpShoot {
  /** 着生方位角（rad——顶缘环状均匀 + 抖动） */
  az: number;
  /** 斜上倾角（rad——自竖直向放射外倾） */
  lean: number;
  /** 倾斜方位（rad——az ± 偏，放射方向抖动） */
  leanAz: number;
  /** 枝长（米） */
  length: number;
  /** 基径（米——径 0.5–1.5cm 域，P4 #11） */
  radius: number;
}

/** 一棵桩的形态参数全集（deriveStumpMorph 产物——纯数据，测试护栏消费面） */
export interface StumpMorph {
  slot: number;
  /** 柱半径 R（米） */
  radius: number;
  /** 桩高 E（米——maxY 目标；槽 5 含萌条尖） */
  exposedHeight: number;
  /** 埋深 B（米——minY = −B） */
  burialDepth: number;
  ellipse: number;
  ellipseAz: number;
  flareAmp: number;
  flareBand: number;
  lobAmp: number;
  /** 侧缘轮廓波（3 固定波——结构计数槽内恒定） */
  lobes: { freq: number; phase: number; weight: number }[];
  /** 顶面微倾幅度（米——水平截茬近水平微起伏） */
  tiltAmp: number;
  tiltAz: number;
  /** 顶缘高度噪声幅度（米——边缘不齐） */
  rimAmp: number;
  rimPhase1: number;
  rimPhase2: number;
  /** 撕裂坡降（米——torn 槽唯一非 0；量化为 tornSteps 级台阶） */
  tornDrop: number;
  tornAz: number;
  cracks: StumpCrack[];
  /** 心腐凹陷（heartRot 槽唯一非 0——半径比/深度） */
  heartR: number;
  heartDepth: number;
  shoots: StumpShoot[];
}

const TAU = Math.PI * 2;
const lerp = (band: readonly [number, number], t: number): number => band[0] + t * (band[1] - band[0]);
const clamp01 = (x: number): number => Math.min(1, Math.max(0, x));
/** 角距归一 [−π, π]（径裂 V 槽角剖面消费） */
const angDist = (a: number, b: number): number => {
  let d = (a - b) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return Math.abs(d);
};

/**
 * (slot, seed) → 形态参数（纯函数；**rng 消费顺序即契约**）：固定序 draw（R/E/B/
 * 椭圆×2/裙边×2/轮廓幅/3 波×3/微倾×2/缘噪×3/[撕裂×2]/[心腐×2]/径裂×4/[萌条×5]）
 * ——槽内结构计数恒定 ⇒ 消费次数槽内恒等，同 seed 同结果逐位一致。全部形变参数
 * 经槽规格带 lerp 派生 = **参数域钳制**（形态护栏非事后过滤）。
 */
export function deriveStumpMorph(slot: number, seed: number): StumpMorph {
  const spec = TREE_STUMP_SLOTS[Math.min(Math.max(slot, 0), TREE_STUMP_SLOTS.length - 1)]!;
  const rng = mulberry32(seed);
  const radius = lerp(spec.diameter, rng()) / 2;
  const exposedHeight = lerp(spec.height, rng());
  const burialDepth = lerp(spec.burial, rng());
  const ellipse = lerp(spec.ellipse, rng());
  const ellipseAz = rng() * TAU;
  const flareAmp = lerp(spec.flare, rng());
  const flareBand = lerp(spec.flareBand, rng());
  const lobAmp = lerp(spec.lobAmp, rng());
  const lobes: { freq: number; phase: number; weight: number }[] = [];
  for (let k = 0; k < 3; k++) {
    lobes.push({ freq: 2 + Math.floor(rng() * 4), phase: rng() * TAU, weight: 0.4 + rng() * 0.6 }); // 整数频率（θ 缝连续）
  }
  const tiltAmp = lerp(spec.topVar, rng()) * radius;
  const tiltAz = rng() * TAU;
  const rimAmp = lerp(spec.rimVar, rng()) * radius;
  const rimPhase1 = rng() * TAU;
  const rimPhase2 = rng() * TAU;
  let tornDrop = 0;
  let tornAz = 0;
  if (spec.cut === 'torn') {
    tornAz = rng() * TAU;
    tornDrop = lerp(spec.tornDrop, rng()) * radius;
  }
  const cracks: StumpCrack[] = [];
  for (let k = 0; k < spec.cracks; k++) {
    cracks.push({
      az: rng() * TAU,
      depth: lerp(spec.crackDepth, rng()) * radius,
      halfWidth: lerp([0.14, 0.26], rng()),
      groove: lerp([0.05, 0.1], rng()) * radius,
    });
  }
  let heartR = 0;
  let heartDepth = 0;
  if (spec.heartRot) {
    heartR = lerp([0.24, 0.4], rng());
    heartDepth = lerp([0.15, 0.3], rng()) * radius;
  }
  const shoots: StumpShoot[] = [];
  if (spec.shoots) {
    for (let k = 0; k < spec.shootCount; k++) {
      shoots.push({
        az: (k / spec.shootCount) * TAU + (rng() - 0.5) * (TAU / spec.shootCount) * 0.7,
        lean: lerp([0.31, 0.66], rng()), // ≈18°–38° 放射斜上
        leanAz: 0, // 占位——下一 draw 回填（保持 az→lean→偏方位→长→径顺序）
        length: lerp([0.16, 0.3], rng()),
        radius: lerp([0.004, 0.008], rng()),
      });
      shoots[shoots.length - 1]!.leanAz = shoots[shoots.length - 1]!.az + (rng() - 0.5) * 0.5;
    }
  }
  return {
    slot: Math.min(Math.max(slot, 0), TREE_STUMP_SLOTS.length - 1),
    radius, exposedHeight, burialDepth,
    ellipse, ellipseAz, flareAmp, flareBand, lobAmp, lobes,
    tiltAmp, tiltAz, rimAmp, rimPhase1, rimPhase2,
    tornDrop, tornAz, cracks, heartR, heartDepth, shoots,
  };
}

const wrapPi = (x: number): number => {
  let d = x % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return d;
};

/**
 * 桩体几何生成（零 rng——morph 参数纯消费；三部件组序 = 材质分层表）：
 * 侧壁（θ×高度网格 + 裙边高斯 + 椭圆 + 瓣状轮廓波 + 顶缘效应用 t³ 集中于上部）
 * + 底盖（平扇 @ −B）→ 组 0 皮侧面；顶断面（极坐标扇环 + 微倾 + 缘噪 + [撕裂
 * 台阶] + [心腐漏斗] + 径裂 V 槽下陷）→ 组 1 断面；[萌条锥管 ×N] → 组 2。
 * 部件间不焊接（断面缘/底缘硬折线——锯切截茬读向）；uv 策略见模块头。
 */
function buildStumpParts(morph: StumpMorph, spec: StumpSlotSpec): {
  bark: THREE.BufferGeometry;
  face: THREE.BufferGeometry;
  shoots: THREE.BufferGeometry | null;
  maxY: number;
} {
  const R = morph.radius;
  const B = morph.burialDepth;
  const segs = spec.radialSegs;
  const lobSum = morph.lobes.reduce((s, w) => s + w.weight, 0);
  const lobesAt = (theta: number): number =>
    (morph.lobes.reduce((s, w) => s + w.weight * Math.sin(w.freq * theta + w.phase), 0) / lobSum) * morph.lobAmp;
  const rimAt = (theta: number): number =>
    morph.rimAmp * (Math.sin(2 * theta + morph.rimPhase1) + Math.sin(3 * theta + morph.rimPhase2)) / 2;
  const tiltAt = (theta: number): number =>
    morph.tiltAmp * (0.5 + 0.5 * Math.cos(wrapPi(theta - morph.tiltAz)));
  const step = spec.tornSteps > 0 ? morph.tornDrop / spec.tornSteps : 0;
  const tornAt = (theta: number): number =>
    step > 0
      ? Math.floor(((0.5 + 0.5 * Math.cos(wrapPi(theta - morph.tornAz))) * morph.tornDrop) / step) * step
      : 0;
  // 萌条最大升高（槽 5 头顶预留——躯干顶面基线下移）
  let maxRise = 0;
  for (const s of morph.shoots) maxRise = Math.max(maxRise, Math.cos(s.lean) * s.length);
  const headroom = step > 0 ? morph.tornDrop : maxRise > 0 ? maxRise : morph.tiltAmp;
  const bodyTop = morph.exposedHeight - headroom;
  const topPlane = (theta: number): number => bodyTop + tiltAt(theta) + rimAt(theta) + tornAt(theta);
  /** 径裂 V 槽下陷量（θ, ρ——顶面与顶缘侧壁同函数 ⇒ rim 缺口连续） */
  const crackAt = (theta: number, rho: number): number => {
    let drop = 0;
    for (const c of morph.cracks) {
      const a = angDist(theta, c.az);
      if (a < c.halfWidth) {
        const radial = clamp01((rho - (1 - c.depth / R)) / 0.18); // 径向内衰减（0.18R 过渡带）
        drop += c.groove * (1 - a / c.halfWidth) ** 2 * radial;
      }
    }
    return drop;
  };
  const heartAt = (rho: number): number =>
    spec.heartRot && rho < morph.heartR ? -morph.heartDepth * (1 - rho / morph.heartR) ** 2 : 0;
  const flareW = morph.flareBand * (bodyTop + B) * 0.5;
  const flareAt = (y: number): number => morph.flareAmp * Math.exp(-(((y - 0.02) / flareW) ** 2));
  const radiusAt = (theta: number, y: number): number =>
    R * (1 + morph.ellipse * Math.cos(2 * wrapPi(theta - morph.ellipseAz)) + lobesAt(theta) + flareAt(y));
  let maxY = bodyTop;

  // ── 侧壁（组 0）：θ×高度网格；顶缘效应用 t³ 集中上部（撕裂/缘噪/裂口只切顶缘）──
  const wallVerts: number[] = [];
  const wallUvs: number[] = [];
  const wallIdx: number[] = [];
  const hs = spec.heightSegs;
  for (let i = 0; i <= hs; i++) {
    const t = i / hs;
    for (let j = 0; j <= segs; j++) {
      const theta = (j / segs) * TAU;
      const top = topPlane(theta) - crackAt(theta, 1);
      const y = -B + (bodyTop + B) * t + (top - bodyTop) * t * t * t;
      const r = radiusAt(theta, y);
      wallVerts.push(r * Math.cos(theta), y, r * Math.sin(theta));
      wallUvs.push(j / segs, 0); // v 后处理回填（需全几何 maxY）
      if (y > maxY) maxY = y;
    }
  }
  for (let i = 0; i < hs; i++) {
    for (let j = 0; j < segs; j++) {
      const a = i * (segs + 1) + j;
      const b = a + 1;
      const c = a + segs + 2;
      const d = a + segs + 1;
      wallIdx.push(a, c, b, a, d, c); // 外向法线（+X 侧验证序）
    }
  }

  // ── 底盖（组 0）：平扇 @ −B（埋土面——根盘裙边底缘）────────────────
  const botVerts: number[] = [0, -B, 0];
  const botUvs: number[] = [0, 0];
  const botIdx: number[] = [];
  for (let j = 0; j <= segs; j++) {
    const theta = (j / segs) * TAU;
    const r = radiusAt(theta, -B);
    botVerts.push(r * Math.cos(theta), -B, r * Math.sin(theta));
    botUvs.push(j / segs, 0);
  }
  for (let j = 0; j < segs; j++) botIdx.push(0, j + 1, j + 2); // 朝 −Y

  // ── 顶断面（组 1）：极坐标扇环（中心点 + capRings 环；v=ρ 同心环读向）────
  const capVerts: number[] = [];
  const capUvs: number[] = [];
  const capIdx: number[] = [];
  const rings = spec.capRings;
  const capTheta0 = 0; // 中心点取 θ=0 剖面（微倾+缘噪参考向）
  {
    const y = topPlane(capTheta0) + heartAt(0) - crackAt(capTheta0, 0);
    capVerts.push(0, y, 0);
    capUvs.push(0, 0);
    if (y > maxY) maxY = y;
  }
  for (let k = 1; k <= rings; k++) {
    const rho = k / rings;
    for (let j = 0; j <= segs; j++) {
      const theta = (j / segs) * TAU;
      const y = topPlane(theta) + heartAt(rho) - crackAt(theta, rho);
      const r = rho * radiusAt(theta, y);
      capVerts.push(r * Math.cos(theta), y, r * Math.sin(theta));
      capUvs.push(j / segs, rho);
      if (y > maxY) maxY = y;
    }
  }
  for (let j = 0; j < segs; j++) capIdx.push(0, j + 2, j + 1); // 中心扇（+Y）
  for (let k = 1; k < rings; k++) {
    const base = 1 + (k - 1) * (segs + 1);
    const upper = 1 + k * (segs + 1);
    for (let j = 0; j < segs; j++) {
      const a = base + j;
      const b = a + 1;
      const c = upper + j + 1;
      const d = upper + j;
      capIdx.push(a, b, c, a, c, d); // +Y
    }
  }

  // ── 萌条（组 2，槽 5）：顶缘环状着生锥管，放射斜上──────────────────
  let shootGeo: THREE.BufferGeometry | null = null;
  if (spec.shoots && morph.shoots.length > 0) {
    const parts: THREE.CylinderGeometry[] = [];
    const up = new THREE.Vector3(0, 1, 0);
    for (const s of morph.shoots) {
      const cyl = new THREE.CylinderGeometry(s.radius * 0.35, s.radius, s.length, 5, 1);
      const dir = new THREE.Vector3(
        Math.sin(s.lean) * Math.cos(s.leanAz),
        Math.cos(s.lean),
        Math.sin(s.lean) * Math.sin(s.leanAz),
      );
      const rimR = radiusAt(s.az, bodyTop) * 0.94; // 座位略入 rim 内侧（顶缘环状）
      const base = new THREE.Vector3(rimR * Math.cos(s.az), topPlane(s.az) - 0.015, rimR * Math.sin(s.az));
      const m = new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(up, dir));
      m.setPosition(base.clone().addScaledVector(dir, s.length / 2));
      cyl.applyMatrix4(m);
      cyl.computeBoundingBox();
      if (cyl.boundingBox!.max.y > maxY) maxY = cyl.boundingBox!.max.y;
      parts.push(cyl);
    }
    shootGeo = mergeGeometries(parts, false);
    for (const p of parts) p.dispose(); // 合并拷贝数据，中间体即弃
    if (!shootGeo) throw new Error(`程序化资产 asset_tree_stump 萌条合并不兼容`);
  }

  // ── 组装：侧壁 v 回填（全高归一 0=−B → 1=maxY）→ 部件几何 ──────────
  const wall = new THREE.BufferGeometry();
  wall.setAttribute('position', new THREE.Float32BufferAttribute(wallVerts, 3));
  wall.setAttribute('uv', new THREE.Float32BufferAttribute(wallUvs, 2));
  wall.setIndex(wallIdx);
  const wallPos = wall.getAttribute('position') as THREE.BufferAttribute;
  const wallUv = wall.getAttribute('uv') as THREE.BufferAttribute;
  for (let i = 0; i < wallPos.count; i++) {
    wallUv.setY(i, (wallPos.getY(i) + B) / (maxY + B));
  }
  const bot = new THREE.BufferGeometry();
  bot.setAttribute('position', new THREE.Float32BufferAttribute(botVerts, 3));
  bot.setAttribute('uv', new THREE.Float32BufferAttribute(botUvs, 2));
  bot.setIndex(botIdx);
  const cap = new THREE.BufferGeometry();
  cap.setAttribute('position', new THREE.Float32BufferAttribute(capVerts, 3));
  cap.setAttribute('uv', new THREE.Float32BufferAttribute(capUvs, 2));
  cap.setIndex(capIdx);

  const bark = mergeGeometries([wall, bot], false);
  wall.dispose();
  bot.dispose();
  if (!bark) throw new Error(`程序化资产 asset_tree_stump 皮侧面合并不兼容`);
  bark.computeVertexNormals(); // 平滑皮面（纵裂沟纹归材质）
  cap.computeVertexNormals(); // 平滑断面（心腐漏斗/裂槽自阴影）
  return { bark, face: cap, shoots: shootGeo, maxY };
}

/** 皮色卡（preset 私有域——build 只改皮侧面基调底材；swatch 与此同源；断面恒色不入卡） */
const BARK_PRESETS = {
  [DEFAULT_COLOR_PRESET_ID]: { color: 0x6e6357, roughness: 0.92 }, // 新鲜完整皮（camphor 灰褐纵裂基——P4 老干灰褐）
  decayed: { color: 0x57524b, roughness: 0.97 }, // 腐朽剥落皮（P1/P3 风化灰暗端基调；剥落谱/苔覆归 Step 2）
} as const;

/** 顶断面恒色（两卡同色系——Spec §4 判定行 + 待裁决位 5：浅黄白新茬锚） */
const FACE_WOOD = { color: 0xc8b892, roughness: 0.85 } as const;
/** 萌条鲜绿（P4 新枝鲜绿 vs 老干灰褐强对比——非 preset 面） */
const SHOOT_GREEN = { color: 0x6d8a4f, roughness: 0.8 } as const;

/** 卡防御面：非 'decayed' 一律默认卡（读侧归一在 resolveDeclaredPreset；build 只认本资产两卡） */
function barkCardOf(preset: string | undefined): { color: number; roughness: number } {
  if (preset === 'decayed') return BARK_PRESETS.decayed;
  return BARK_PRESETS[DEFAULT_COLOR_PRESET_ID];
}

/** seed → 槽序号（morphSeedOf 逐位比对还原；非槽种子回落 slot-0 谱位——garden rock 先例同构） */
function slotIndexOfSeed(seed: number): number {
  for (let slot = 0; slot < TREE_STUMP_SLOTS.length; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return slot;
  }
  return 0;
}

export const meta: ProceduralAssetMeta = {
  id: 'asset_tree_stump',
  name: '树桩',
  category: 'nature',
  tags: ['自然', '树桩', '伐桩', 'tree stump'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  // 放置侧变体：比例散布 + 全向朝向（断面/皮无偏好朝向）；hueJitter 不用——
  // 皮/断面色域由分层与色卡表达，hue 漂移会跨皮语言色相（模块头「边界」）
  variants: { scaleJitter: 0.1, rotationJitter: 180 },
  shapeFamily: { size: 6 }, // D19：6 形态槽（径级×桩高×断面倾角×萌蘖——模块头逐槽差异轴记档）
  taxonomy: { category: 'nature', family: 'natural-prop' }, // 自然小物域第二消费者（零扩——枚举与配对表已有值）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '新鲜', swatch: '#6e6357' }, // swatch 与 BARK_PRESETS default 皮底色同源
    { id: 'decayed', label: '腐朽', swatch: '#57524b' }, // 皮剥落灰暗端基调（剥落谱/苔覆语义归 Step 2 材质评估）
  ],
  proceduralProfile: { heightRange: { min: 0.28, max: 1.1 }, widthRange: { min: 0.25, max: 0.65 } }, // 全高（maxY−minY 含埋深段——027.1 口径统一）跨 6 槽 canonical 实测带（探针 2026-10-31：槽 2 矮桩 0.284 最小 / 槽 4 高桩 1.101 最大；宽幅槽 1 大径 0.655 / 窄幅槽 2 0.245）
  triangleCount: 1048, // 多槽上界实数 = 槽 5（768 桩体 + 14 萌条 ×20）；槽 0–4 = 768（模块头面数账）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.preset = 色卡 id（皮变断面不变——只改组 0 皮底材；非本资产两卡一律默认卡）
  const card = barkCardOf(params?.preset);
  // params.level 忽略：单档 high（不声明 levels/representations；请求他档回落本档为防御面）
  const slot = slotIndexOfSeed(seed);
  const spec = TREE_STUMP_SLOTS[slot]!;
  const morph = deriveStumpMorph(slot, seed);
  const parts = buildStumpParts(morph, spec);
  const groups: THREE.BufferGeometry[] = [parts.bark, parts.face];
  if (parts.shoots) groups.push(parts.shoots);
  const geometry = mergeGeometries(groups, true); // 组序 = 材质分层表（0 皮 / 1 断面 / [2 萌条]）
  for (const g of groups) g.dispose(); // 合并拷贝数据，部件中间体即弃
  if (!geometry) {
    throw new Error(`程序化资产 ${meta.id} 部件合并不兼容（属性集应一致：position/normal/uv）`);
  }
  // 材质（Step 2 配方注入——分层表与分组序冻结；皮随卡选配方、断面两卡共享键、萌条纯底材）
  const barkMat =
    params?.preset === 'decayed'
      ? createFacilityStumpBarkDecayedMaterial({ color: card.color, metalness: 0, roughness: card.roughness })
      : createFacilityStumpBarkMaterial({ color: card.color, metalness: 0, roughness: card.roughness });
  const faceMat = createFacilityStumpFaceMaterial({ color: FACE_WOOD.color, metalness: 0, roughness: FACE_WOOD.roughness });
  const materials: THREE.MeshStandardMaterial[] = [barkMat, faceMat];
  if (parts.shoots) {
    materials.push(new THREE.MeshStandardMaterial({ color: SHOOT_GREEN.color, metalness: 0, roughness: SHOOT_GREEN.roughness }));
  }
  return { geometry, material: materials }; // 数组形态（组序 0 皮 / 1 断面 / [2 萌条]——分层表）
}
