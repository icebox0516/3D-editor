/**
 * tests/runtime/procedural/tree/multiplex/multiplexMaterials.test.ts —— 孝顺竹
 * 竹秆 / 线形密簇叶卡 / 卡影深度材质测试（T030.3 Step 3b，对称 nigraMaterials
 * 测试范式：真实 THREE.ShaderLib 源组装，静态字符串断言 + SDF/节相位数值锚
 * JS 镜像，零 WebGL；build()/资产入口归并行几何 agent 的资产测试，此处不覆盖）。
 *
 * **与 nigra 测试的结构差异记档（本资产材质语义新增面）**：①**弱龄相谱两点
 * lerp**（幼青绿→老黄绿——vs nigra S1–S4 四点谱分段；弱谱两端色差族内最小
 * + 无分段节点断言〔反向——本资产结构性无 if 分段〕）；②**alphonse 品种
 * 条纹卡**（跨基因型品种卡谱位——黄底 + 绿/乳白角向 2× vnoise 图案 + 节间
 * 号阶梯〔「同一节间内连续、过节有变化」[15] 直句〕+ 新秆红粉 ageT 低段 +
 * **Mid 噪声库保留**〔条纹中距承重 vs nigra Mid 零库差异〕+ Low 静态黄绿
 * 混色）；③**9 叶谱两列羽状 SDF**（在场叶数结构性 ∈ [5,9] ⊂ Spec「末级
 * 小枝具 5–12 叶」Verified 直句谱下中段——上段 9–12 归族门密度横照 + 单叶
 * aspect **7.0–16.0 线形带锁**〔vs nigra 5.8–8.3 披针〕+ 轮廓线形化指数
 * 1.25/0.55）；④**单环弱档**（「节处稍隆起」单一直句——无第二道环 absence
 * 〔vs nigra 双环 0.12/0.11〕+ 满秆枝叶门控 0.135 近全秆强）；⑤**幼秆白粉
 * 灰蓝调**（B 分量抬高 vec3(1.09,1.11,1.15)——「灰蓝白粉霜感」[14] vs
 * nigra 泛白提亮）；⑥**干基枯箨枯黄褐调**（位 9 弱读向——High only +
 * 0.10–0.50m 带 5.5m 锚等比）；⑦风动树高锚 **5.5 m** 双向断言 + 密丛相位
 * 谱适配（空间波 1.60/1.06 波长 ~3.3m + 沿秆滞后 0.31818 = 0.14×12.5/5.5
 * + **门控 (0.0, 0.72) multiplex 满秆适配**〔vs nigra (0.05, 0.85)〕）；
 * ⑧roughness 0.46 成秆光滑 / 0.52 粉霜哑光 + 秆透射 **0.07 薄壁微上浮**
 * （「竿壁稍薄」vs moso 0.06）+ 叶透射 **0.28 柔毛遮光档**（vs 竹族 0.30）
 * + absence 无斑相/无双色 ramp（「无 nigra 蜡质缎面类特殊读向记载」）+
 * **零 nigra/moso 串种**（复制改造零残留断言）。
 *
 * **F2 单侧记档（3a 并行撰写中不阻塞——合并对账归 3c）**：本地常量
 * MULTIPLEX_UV_DOMAIN_GATE = 1.5 / 卡域窗口 0.97 沿竹族家族契约值（moso/
 * nigra F2 冻结值同值）；multiplexGeometry 落地导出后 3c 合并对账两侧同值
 * （nigra 双锁先例——本测试此刻锁 3b 单侧字面）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + 花括号配平 + 免循环
 * 采样纪律）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：两尺度字面 + 树高锚 5.5m 同源双向 + 秆/卡同串 +
 *   三档两卡顶点 GLSL 逐字一致 + aSeed/aBend/aLeafRand 三 attribute 契约；
 * - 卡 uv 契约与深度：域路由 1.5（本地常量单侧）+ 深度守卫初值 + 单一来源
 *   逐字相等 + SDF 跨 preset 恒同 + 深度 jitter 与表面同式 + 风动不进
 *   depth + 零噪声库；
 * - 竹叶 SDF 结构 + 域门 mix 红线 + 亚像素门 + JS 镜像（在场叶数谱 [5,9]
 *   直句谱下中段 / 单叶 aspect 7–16 带锁 / 填充率带 / Mid 程序瘦身近恒 +
 *   Low 团密化）；
 * - 秆配方（弱谱两点 + alphonse 条纹路由 + 单环弱档 + 满秆门控 + 节间微色
 *   + 幼粉灰蓝调 + 干基枯调 5.5m 锚等比 + 微变 + roughness 0.46 + 透射
 *   0.07 + absence 斑相/ramp/双环）；
 * - 色锚单源（十键八消费值 GLSL 在位 / 零手写 hex / crown 双键零 GLSL 消费）；
 * - 双卡 preset 路由（未知 id 回退 default）+ 12 键互异 + level 宽型语义
 *   路由（mid/low/canopy/未知回 high）；
 * - program 键纪律与工厂所有权（D17）；单入口三件套等价（件名 = 3a 入口
 *   消费名 culm/canopy/canopyDepth）；注入点缺失即抛；结构完整性；跨
 *   include 作用域守卫。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏；族级一致性
 * 断言（双卡几何恒等等）归 bambooFamilyHarness 消费面（030.1h——材质侧
 * 零族级断言先例沿 moso/nigraMaterials 审查裁定，本文件只写本资产材质语义）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { TimeUniformService } from '../../../../../src/runtime/services/TimeUniformService';
import {
  createMultiplexCardDepthMaterial,
  createMultiplexCulmMaterial,
  createMultiplexLeafCardMaterial,
  createMultiplexMaterials,
  MULTIPLEX_CULM_OLD_COLOR,
  MULTIPLEX_CULM_SHOOT_PINK_COLOR,
  MULTIPLEX_CULM_STRIPE_CREAM_COLOR,
  MULTIPLEX_CULM_STRIPE_GREEN_COLOR,
  MULTIPLEX_CULM_STRIPE_YELLOW_COLOR,
  MULTIPLEX_CULM_YOUNG_COLOR,
  MULTIPLEX_LEAF_LOWER_COLOR,
  MULTIPLEX_LEAF_UPPER_COLOR,
  MULTIPLEX_TREE_HEIGHT,
} from '../../../../../src/runtime/procedural/tree/multiplex/multiplexMaterials';
import {
  MULTIPLEX_PRESET_COLOR_ANCHORS,
  MULTIPLEX_SHAPE_PROFILES,
  MULTIPLEX_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/multiplex/multiplexShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF 全文（单一来源比对用——mulSolid + multiplexLeafAlpha 双函数串接） */
const leafSdfOf = (fragmentShader: string): string => {
  const solidIdx = fragmentShader.indexOf('float mulSolid(');
  return (solidIdx >= 0 ? extractSdf(fragmentShader, 'float mulSolid(') : '') + extractSdf(fragmentShader, 'float multiplexLeafAlpha(');
};

// ── SDF / 节相位 JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const stepJS = (edge: number, x: number): number => (x < edge ? 0 : 1);

/** 冻结接口派生数（与材质侧同式：卡宽/长比 = profile leafCardAspect 域中值 1.85 倒数——线形细长垂挂卡域上调） */
const CARD_WL = 1 / (MULTIPLEX_SLOT0_PROFILE.leafCardAspectMin + MULTIPLEX_SLOT0_PROFILE.leafCardAspectSpan / 2);
/** 单叶长宽比带（Spec §2「线形 5–16 × 0.7–1.6cm」换算 Inferred ≈7–16——线形窄长带，宽于 nigra 披针带的纵向比） */
const LEAF_ASP_LO = 7.0;
const LEAF_ASP_HI = 16.0;

/** GLSL float 字面量复算（与材质侧同式——五位有效截断） */
const fmtT = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};
const v3T = (hex: number): string => {
  const c = new THREE.Color(hex);
  return `vec3(${fmtT(c.r)}, ${fmtT(c.g)}, ${fmtT(c.b)})`;
};

/**
 * 竹叶簇卡 SDF JS 镜像（与 multiplexLeafSdfSource 逐式对应）：可解析域路径
 * （mulRead = 1——亚像素门需屏幕导数，JS 镜像只锁近景原值路径；退化域行为
 * 由字面断言覆盖）。variant = 'high'（9 叶 + 弧）/ 'mid'（9 叶去弧）/
 * 'low'（团）。**叶域门 = mix(−1, hw−|across|, inL)**（域外恒 −1——乘法
 * step 域外零化的整卡实心板缺陷防线镜像）。
 */
function multiplexLeafAlphaJS(u: number, v: number, jit: number, variant: 'high' | 'mid' | 'low' = 'high'): number {
  const s = u - 0.5;
  const t = clamp((v - 2.0) / 0.97, 0.001, 0.999);
  const x = s / CARD_WL;
  if (variant === 'low') {
    let e = 1.0 - Math.hypot(x / 0.55, (t - 0.45) / 0.42);
    const dip = 0.24 * Math.exp(-(((x / 0.18) ** 2) + (((t - 0.16) / 0.15) ** 2)));
    e -= dip;
    return clamp(e / 0.02 + 0.5, 0, 1);
  }
  const nodeX = (jit - 0.5) * 0.08;
  const nodeY = 0.10 + 0.04 * Math.sin(jit * 5.3 + 1.1);
  let edge = -1;
  for (let i = 0; i < 9; i++) { // 9 叶两列羽状（顶叶 + 左右列各 4——在场 ∈ [5,9]）
    const k = Math.floor(i * 0.5); // 列内序 0..3（i=8 顶叶 k=4）
    const side = i - k * 2; // 0 左 / 1 右
    const top = stepJS(7.5, i); // 顶叶门
    const open = (0.9076 - k * 0.1745) * (1 - top); // 羽状开角 52°→22°
    const sgn = mix(side * 2 - 1, 0, top); // 左 -1 / 右 +1 / 顶 0
    const ph = 1.5708 + sgn * open + (jit - 0.5) * 0.24;
    const len = mix(0.30 - k * 0.045, 0.34, top) * (1 + 0.10 * Math.sin(jit * 6.28318 + i * 2.399));
    const gateJ = i - 4;
    const gateR = fract(Math.sin(jit * 91.7 + gateJ * 17.3) * 43758.5453); // 独立门 hash（大倍率准独立——偏移 17.3 避 2π 整倍）
    const ex = mix(1, stepJS(0.25, gateR), stepJS(1.5, k) * (1 - top)); // 存在门（k≥2 且非顶叶 ~75% 各独立）
    const anchorX = nodeX + sgn * 0.012 + (jit - 0.5) * 0.02;
    const anchorY = nodeY + 0.05 + k * 0.155;
    const qx = x - anchorX;
    const qy = t - anchorY;
    const dirX = Math.cos(ph);
    const dirY = Math.sin(ph);
    const along = qx * dirX + qy * dirY;
    let across = qx * -dirY + qy * dirX;
    const tl = along / len;
    if (variant === 'high') {
      across += 0.22 * Math.sin(jit * 4.7 + i * 1.3) * tl * tl; // 叶内弧（High only——线形叶下垂披挂微弯）
    }
    const asp = mix(LEAF_ASP_LO, LEAF_ASP_HI, 0.5 + 0.5 * Math.sin(jit * 6.28318 + i * 2.399));
    const hw = (len / (2 * asp))
      * Math.pow(Math.max(Math.sin(Math.PI * Math.pow(clamp(tl, 0, 1), 0.90)), 0), mix(1.25, 0.55, smoothstepJS(0, 0.5, tl)));
    const inL = stepJS(0, tl) * stepJS(tl, 1) * ex; // 叶域门（mix 形式红线——域外恒 −1）
    const e = mix(-1, hw - Math.abs(across), inL);
    edge = Math.max(edge, e);
  }
  return clamp(edge / 0.012 + 0.5, 0, 1);
}

/** 在场叶数 JS 镜像（恒在 5 片〔顶叶 + 左右 k=0,1〕+ k≥2 四门各 ~75% 独立
 * 〔频率/相位双去相关〕——**在场叶数结构性 ∈ [5, 9]** ⊂ Spec「末级小枝具
 * 5–12 叶」直句谱下中段） */
const leafCountJS = (jit: number): number => {
  let n = 5; // 恒在：i=0..3（左右 k=0,1）+ i=8 顶叶
  for (let i = 4; i <= 7; i++) { // k≥2 四门（左右 k=2,3——独立 hash 门）
    const j = i - 4;
    if (stepJS(0.25, fract(Math.sin(jit * 91.7 + j * 17.3) * 43758.5453))) n++;
  }
  return n;
};

/** 单叶 aspect JS 镜像（最大全宽 = L/A——换算锚 7–16 线形带内逐叶） */
const leafAspectJS = (jit: number, i: number): number =>
  mix(LEAF_ASP_LO, LEAF_ASP_HI, 0.5 + 0.5 * Math.sin(jit * 6.28318 + i * 2.399));

/**
 * 秆节相位 JS 镜像（与 MULTIPLEX_NODE_PHASE 逐式对应——internode 曲线组分段
 * 线性 ln 积分；profile 身份组直读：base 0.18 / mid 1.75 / tip 0.50 / peak
 * 0.55〔跨属通性外推零偏离——簕竹属弱外推记档〕+ nodeCount 22〔节间 30–50cm
 * Verified 反推〕）。
 */
function multiplexNodeNumJS(t: number): number {
  const it = MULTIPLEX_SLOT0_PROFILE.internode;
  const a1 = (it.internodeMidRatio - it.internodeBaseRatio) / it.internodePeakPos;
  const a2 = (it.internodeTipRatio - it.internodeMidRatio) / (1 - it.internodePeakPos);
  const p = it.internodePeakPos;
  const r0 = it.internodeBaseRatio;
  const r1 = it.internodeMidRatio;
  const r2 = it.internodeTipRatio;
  const phi1p = Math.log((r0 + a1 * p) / r0) / a1;
  const phiTot = phi1p + (Math.log(r2) - Math.log(r1)) / a2;
  const phi = t < p
    ? Math.log((r0 + a1 * t) / r0) / a1
    : phi1p + (Math.log(r1 + a2 * (t - p)) - Math.log(r1)) / a2;
  return MULTIPLEX_SLOT0_PROFILE.nodeCount * phi / phiTot;
}

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('culm/canopy 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createMultiplexCulmMaterial()),
      track(createMultiplexCulmMaterial('high', 'alphonse')),
      track(createMultiplexLeafCardMaterial()),
    ];
    for (const material of materials) {
      expect(Object.prototype.hasOwnProperty.call(material, 'uniforms'), '材质级 uniforms（服务扫描面）').toBe(true);
      const materialUTime = materialUniformsOf(material).uTime;
      expect(materialUTime).toBeDefined();
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime); // 同对象引用
      expect(shader.vertexShader).toContain('uniform float uTime;');
    }
  });

  it('材质挂场景被逐帧驱动（材质级 → 程序 uniform 闭环）', () => {
    const culm = track(createMultiplexCulmMaterial());
    const leaf = track(createMultiplexLeafCardMaterial());
    const clock = new TimeUniformService();
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), culm));
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leaf));
    clock.frame(0, scene);
    expect(materialUniformsOf(culm).uTime!.value).toBe(0);
    clock.frame(1000, scene);
    expect(materialUniformsOf(culm).uTime!.value).toBeCloseTo(1, 10); // 服务写一次两边生效
    expect(materialUniformsOf(leaf).uTime!.value).toBeCloseTo(1, 10);
  });
});

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 实例相位 + aBend/aLeafRand 3a 烘焙——两尺度〔位 6 沿承 + 满秆门控适配〕悬臂 + 细颤）', () => {
  it('aSeed/aBend/aLeafRand 三 attribute 顶点声明（F3——零新增 attribute 名，miscanthus:442-444 全族先例同构）；实例 hash fract(sin(...))（缺省 0 → 常数相位）；零除 aSeed；零 fract-on-position；卡 jitter = (aSeed + aLeafRand) 共享 hash', () => {
    const leaf = assemble(track(createMultiplexLeafCardMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(leaf.vertexShader).toContain(decl); // F3 三 attribute 并存
    }
    expect(leaf.vertexShader).toContain('fract(sin(aSeed * 109.317 + 7.1) * 43758.5453)'); // 实例个体相位 hash（与先例相位流 nigra 107.317/6.3 去重）
    expect(leaf.vertexShader).toContain('float mulJitV = fract(sin((aSeed + aLeafRand) * 91.417 + 4.9) * 43758.5453);'); // 卡 jitter 共享 hash（aSeed 实例偏移 + aLeafRand 3a 烘焙 per-card posHash）
    expect(leaf.vertexShader).not.toMatch(/fract\(\s*sin\([^)]*position/); // 零 fract-on-position（撕裂防线）
    expect(leaf.vertexShader + leaf.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('尺度① 秆级低频大挠度悬臂：0.31Hz × 0.085m 顶（沿 moso 语义值不外推——位 6 幅度域无专项来源）× aBend 烘焙模态 × smoothstep(0.0, 0.72) 满秆门控适配（位 6——满秆枝叶风载沿全秆分布：下段保留响应 vs 族先例 (0.05,0.85)）+ 密丛空间波（波长 ~3.3m——x 1.60/z 1.06 抱团密丛秆距 ~0.27m 适配）+ 沿秆滞后 0.31818 rad/m（= 0.14×12.5/5.5 归一秆高——全秆滞后恒量 1.75 rad）；静止弯垂归几何侧（纯风致零均值摆——无静态弯项）', () => {
    const culm = assemble(track(createMultiplexCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.vertexShader).toContain('float mulGate = smoothstep(0.0, 0.72, mulH);'); // 梢段门控 multiplex 适配（位 6 满秆差异面）
    expect(culm.vertexShader).toContain('float mulCane = aBend * mulGate * 0.085 * sin(uTime * 1.95 + mulCanePh);'); // 悬臂大挠度主成分（aBend 直乘——沿 moso 语义值）
    expect(culm.vertexShader).not.toContain('aBend * mulH * mulH'); // 不复合平方（烘焙模态已含——过阻尼防线）
    expect(culm.vertexShader).toContain(`float mulCanePh = mulPhase * 6.28318 + position.x * 1.60 + position.z * 1.06 + position.y * ${fmtT(0.14 * (12.5 / 5.5))};`); // 密丛空间波 + 归一秆高沿秆滞后（0.31818）
    expect(culm.vertexShader).not.toContain('tipDroop'); // 静止弯垂归几何侧 tipDroop「尾梢近直或略弯」主相带——材质零静态弯项
  });

  it('尺度② 叶簇高频细颤：19–25 rad/s × ≤5mm（线形密簇——频率语义值沿族不外推〔位 6：Spec §9 密叶幕高频细颤定性、无量化源〕）；树高锚 5.5m 同源（×0.18182）双向断言 ↔ profile slot-0 heightDomain 域中值 + 沿秆位置波 4.31818（= 1.9×12.5/5.5 归一秆高同则）', () => {
    const leaf = assemble(track(createMultiplexLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.vertexShader).toContain('float mulFlutW = 19.0 + 6.0 * mulJitV;'); // 19–25 rad/s（per-card hash 变奏）
    expect(leaf.vertexShader).toContain('aBend * 0.005 * sin(uTime * mulFlutW'); // ≤5mm × aBend 卡位权重
    expect(leaf.vertexShader).toContain(`position.y * ${fmtT(1.9 * (12.5 / 5.5))}`); // 细颤沿秆位置波归一秆高（4.31818）
    // 树高锚双向断言（conifer #8 同源口径红线）
    expect(leaf.vertexShader).toContain(`position.y * ${(1 / MULTIPLEX_TREE_HEIGHT).toFixed(5)}`); // GLSL 含锚倒数派生字面量（toFixed(5) 与材质侧注入同式）
    expect((1 / 5.5).toFixed(5)).toBe('0.18182'); // 五位小数（材质注入格式）
    expect(MULTIPLEX_TREE_HEIGHT).toBe(MULTIPLEX_SLOT0_PROFILE.heightDomain[0] + MULTIPLEX_SLOT0_PROFILE.heightDomain[1] / 2); // JS 锚 = profile 域中值同源直读（禁另设锚常数）
    expect(MULTIPLEX_TREE_HEIGHT).toBeCloseTo(5.5, 6); // 锚漂移检测锁（单侧改域即红——位 6 丛高锚 4–7m 物种口径域中值）
  });

  it('culm/canopy 风动同公式（同串出现）——秆卡不同摆撕裂穿防范', () => {
    const culm = assemble(track(createMultiplexCulmMaterial()), THREE.ShaderLib.physical);
    const leaf = assemble(track(createMultiplexLeafCardMaterial()), THREE.ShaderLib.physical);
    const windCore = 'float mulCane = aBend * mulGate * 0.085 * sin(uTime * 1.95 + mulCanePh);';
    expect(culm.vertexShader).toContain(windCore);
    expect(leaf.vertexShader).toContain(windCore);
  });

  it('风动三档两卡同源：三档 + 两卡顶点 GLSL 与 High 逐字一致（档间/卡间风相位一致 = 身份一致）', () => {
    const base = assemble(track(createMultiplexCulmMaterial()), THREE.ShaderLib.physical).vertexShader;
    const leafBase = assemble(track(createMultiplexLeafCardMaterial()), THREE.ShaderLib.physical).vertexShader;
    for (const level of ['mid', 'low', 'canopy', 2, 'weird'] as const) {
      expect(assemble(track(createMultiplexCulmMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(base);
      expect(assemble(track(createMultiplexLeafCardMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(leafBase);
    }
    expect(assemble(track(createMultiplexCulmMaterial('high', 'alphonse')), THREE.ShaderLib.physical).vertexShader).toBe(base); // preset 不动风动（alphonse = 纯色层路由）
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createMultiplexCulmMaterial()),
      track(createMultiplexCulmMaterial('high', 'alphonse')),
      track(createMultiplexLeafCardMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

describe('卡 uv 契约与深度材质（F2 家族契约值：秆管域 ⊂ [0,1) ∥ 卡域 ⊂ [2,3)，判别阈值 1.5——本地常量单侧记档〔3a 并行撰写中，合并对账归 3c〕）', () => {
  it('F2 本地域门字面：1.5 阈值 + 卡域窗口 0.97 + 卡心居中 + 长度单位折算（宽/长 = profile leafCardAspect 域中值 1.85 倒数——线形细长垂挂卡域上调）', () => {
    const depth = assemble(track(createMultiplexCardDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (mulUv.y >= 1.5) {'); // 3b 本地域门字面（家族契约值 1.5）
    const leaf = assemble(track(createMultiplexLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.fragmentShader).toContain(`clamp((mulUv.y - 2.0) / ${fmtT(0.97)}, 0.001, 0.999)`); // 卡域归一窗口（顶边 0.03 安全边）
    expect(leaf.fragmentShader).toContain('float mulS = mulUv.x - 0.5;'); // 卡心居中（族规范）
    expect(leaf.fragmentShader).toContain(`float mulX = mulS / ${fmtT(CARD_WL)};`); // 长度单位折算（宽/长中值倒数）
    expect(CARD_WL).toBeCloseTo(1 / 1.85, 5); // profile 域中值对账（leafCardAspect [1.5,2.2] 域上调）
    expect(CARD_WL).toBeLessThan(1 / 1.45); // 较 nigra 卡更窄长（1.85 > 1.45——线形垂挂卡面）
  });

  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；culm FrontSide 闭合实体；深度 RGBADepthPacking + alphaTest 0.5 + 守卫初值（X4000 口径）', () => {
    const leaf = track(createMultiplexLeafCardMaterial());
    expect(leaf.alphaTest).toBe(0.5);
    expect(leaf.alphaToCoverage).toBe(true);
    expect(leaf.side).toBe(THREE.DoubleSide);
    expect(leaf.defines?.USE_UV).toBe('');
    const culm = track(createMultiplexCulmMaterial());
    expect(culm.side).toBe(THREE.FrontSide); // 秆管闭合实体
    expect(culm.alphaTest).toBe(0); // 无裁切
    const depth = track(createMultiplexCardDepthMaterial());
    expect(depth).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(depth.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(depth.alphaTest).toBe(0.5);
    expect(depth.defines?.USE_UV).toBe('');
    const shader = assemble(depth, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('float mulD = 1.0;'); // 守卫初值（单返回——未初始化读绝不 < alphaTest 误裁影）
  });

  it('单一来源：multiplexLeafAlpha 表面/深度函数全文逐字相等（档内同步）+ 三变体互异 + **SDF 跨 preset 逐字恒同**（alphonse = 纯色层条纹）+ 深度 jitter 与表面共享表达式（影/表面叶形一致前提）', () => {
    const leafHigh = assemble(track(createMultiplexLeafCardMaterial()), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createMultiplexCardDepthMaterial()), THREE.ShaderLib.depth);
    expect(leafSdfOf(leafHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // High 同源
    for (const level of ['mid', 'low'] as const) {
      const surface = assemble(track(createMultiplexLeafCardMaterial(level)), THREE.ShaderLib.physical);
      const depth = assemble(track(createMultiplexCardDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depth.fragmentShader)); // 档内同源
    }
    expect(leafSdfOf(assemble(track(createMultiplexLeafCardMaterial('mid')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(leafHigh.fragmentShader)); // High 9 叶带弧 / Mid 9 叶去弧互异（程序瘦身）
    expect(leafSdfOf(assemble(track(createMultiplexLeafCardMaterial('low')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(assemble(track(createMultiplexLeafCardMaterial('mid')), THREE.ShaderLib.physical).fragmentShader)); // Mid 9 叶 / Low 团互异
    // preset 不进 canopy/depth（工厂无 preset 路由——两卡共享的结构性保证；件名 = 3a 入口消费名）
    const bundleA = createMultiplexMaterials(MULTIPLEX_SLOT0_PROFILE, 'high', 'default');
    const bundleB = createMultiplexMaterials(MULTIPLEX_SLOT0_PROFILE, 'high', 'alphonse');
    const leafA = assemble(track(bundleA.canopy), THREE.ShaderLib.physical);
    const leafB = assemble(track(bundleB.canopy), THREE.ShaderLib.physical);
    expect(leafA.fragmentShader).toBe(leafB.fragmentShader); // 双卡 canopy 逐字恒等
    expect(leafA.vertexShader).toBe(leafB.vertexShader);
    const depthA = assemble(track(bundleA.canopyDepth), THREE.ShaderLib.depth);
    const depthB = assemble(track(bundleB.canopyDepth), THREE.ShaderLib.depth);
    expect(depthA.fragmentShader).toBe(depthB.fragmentShader); // 双卡 depth 逐字恒等（深度色无关——Runtime 跨卡共享一份）
    // 深度顶点 jitter 与表面 MULTIPLEX_WIND 共享表达式逐字一致（aSeed + aLeafRand 同源 hash——SDF alpha 逐位一致前提）
    const jitExpr = 'fract(sin((aSeed + aLeafRand) * 91.417 + 4.9) * 43758.5453)';
    expect(assemble(track(createMultiplexCardDepthMaterial()), THREE.ShaderLib.depth).vertexShader)
      .toContain(`vMultiplexJit = ${jitExpr};`);
    expect(assemble(track(createMultiplexLeafCardMaterial()), THREE.ShaderLib.physical).vertexShader)
      .toContain(`float mulJitV = ${jitExpr};`); // 同表达式双消费（表面 jitter 源 = 深度 jitter 源）
  });

  it('深度材质纪律：风动不进 depth（uTime 零消费）+ 零噪声库 + aSeed/aLeafRand 声明（缺省 0 安全路径——无除法）', () => {
    const shader = assemble(track(createMultiplexCardDepthMaterial()), THREE.ShaderLib.depth);
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（SOP §1.4）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
    expect(shader.vertexShader).toContain('attribute float aSeed;'); // jitter 同源（缺省 0 → 常数相位）
    expect(shader.vertexShader).toContain('attribute float aLeafRand;'); // 3a 烘焙 per-card jitter 宿主
  });
});

describe('竹叶 SDF——线形密簇聚合卡（9 叶谱两列羽状）+ 叶域门 mix 红线 + 亚像素退化门', () => {
  it('结构字面量：簇生点（mulNode 近卡基）+ **9 叶两列羽状循环**（顶叶 step(7.5) + 列内序 floor(i/2) + 开角 52°→22° 基开尖贴〔两列羽状 [14] 照片双问〕+ 锚点沿轴排布）+ 存在门（k≥2 四门 ~75% 独立——恒在 5 片）+ 线形单叶轮廓（aspect 7–16 带内逐叶 + warp 0.90 峰位基偏 + 基半 1.25 快展 + 尖半 0.55 长渐尖——平行段长于披针）+ 叶内弧（High only）+ 坡宽 0.012', () => {
    const { fragmentShader } = assemble(track(createMultiplexLeafCardMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('vec2 mulNode = vec2((mulJit - 0.5) * 0.08, 0.10 + 0.04 * sin(mulJit * 5.3 + 1.1));'); // 簇生点
    expect(sdf).toContain('for (int mulI = 0; mulI < 9; mulI++) {'); // 9 叶循环（5–12 直句谱下中段——上段归族门成本折衷）
    expect(sdf).toContain('float mulK = floor(mulSel * 0.5);'); // 列内序 0..3（i=8 顶叶 k=4）
    expect(sdf).toContain('float mulTop = step(7.5, mulSel);'); // 顶叶门（主轴直上叶恒在）
    expect(sdf).toContain('float mulOpen = (0.9076 - mulK * 0.1745) * (1.0 - mulTop);'); // 羽状开角（52°→22° 基开尖贴）
    expect(sdf).toContain(`float mulAsp = mix(${fmtT(LEAF_ASP_LO)}, ${fmtT(LEAF_ASP_HI)}, 0.5 + 0.5 * sin(mulJit * 6.28318 + mulSel * 2.399));`); // 单叶 aspect 线形带内逐叶
    expect(sdf).toContain('mix(1.25, 0.55, smoothstep(0.0, 0.5, mulTl))'); // 基半 1.25 / 尖半 0.55（线形平行段 + 长渐尖）
    expect(sdf).toContain('pow(clamp(mulTl, 0.0, 1.0), 0.90)'); // 峰位基偏 warp
    expect(sdf).toContain('float mulGateJ = mulSel - 4.0;'); // 随机门索引（i=4..7——k≥2 四门）
    expect(sdf).toContain('float mulGateR = fract(sin(mulJit * 91.7 + mulGateJ * 17.3) * 43758.5453);'); // 独立门 hash（大倍率准独立——偏移 17.3 避 2π 整倍；sin 相位流方案两轮结构性门互斥教训）
    expect(sdf).toContain('float mulEx = mix(1.0, step(0.25, mulGateR), step(1.5, mulK) * (1.0 - mulTop));'); // 存在门（k≥2 ~75% 各独立——四门全缺可达 ⇒ 在场下界 5）
    expect(sdf).toContain('step(1.5, mulK) * (1.0 - mulTop)'); // 门作用域（k≥2 且非顶叶——恒在 5 片结构性）
    expect(sdf).toContain('mulAcross += mulCurve * mulTl * mulTl;'); // 叶内弧（High）
    expect(sdf).toContain('return mulSolid(clamp(mulEdge / mulAa + 0.5, 0.0, 1.0), mulRead);'); // 坡宽 0.012（细线形口径）
    const mid = leafSdfOf(assemble(track(createMultiplexLeafCardMaterial('mid')), THREE.ShaderLib.physical).fragmentShader);
    expect(mid).not.toContain('mulCurve'); // Mid 去叶内弧（程序瘦身）
    const low = leafSdfOf(assemble(track(createMultiplexLeafCardMaterial('low')), THREE.ShaderLib.physical).fragmentShader);
    expect(low).toContain('length(vec2(mulX / 0.55, (mulT - 0.45) / 0.42))'); // Low 椭圆团
    expect(low).toContain('mulDip'); // 簇生点侧微缺
  });

  it('叶域门 mix 红线：e = mix(−1, hw−|across|, 域门)——乘法 step 域外零化（整卡实心板缺陷）禁用（字面 + 镜像双锁）', () => {
    const { fragmentShader } = assemble(track(createMultiplexLeafCardMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('float mulInL = step(0.0, mulTl) * step(mulTl, 1.0) * mulEx;'); // 叶域门（tl ∈ [0,1] × 存在门）
    expect(sdf).toContain('float mulE = mix(-1.0, mulHw - abs(mulAcross), mulInL);'); // mix 形式（域外恒 −1）
    expect(sdf).not.toContain('mulHw - abs(mulAcross)) * step'); // 乘法形式禁用（域外零化 → max 后整卡 edge=0 → alpha 恒 0.5 实心板）
    // 镜像：远离叶轴的点 alpha < 0.5（非实心板——修复前全域 0.5）
    expect(multiplexLeafAlphaJS(0.5, 2.2, 0.11)).toBeLessThan(0.5);
    expect(multiplexLeafAlphaJS(0.2, 2.5, 0.37)).toBeLessThan(0.5);
    expect(multiplexLeafAlphaJS(0.8, 2.35, 0.62)).toBeLessThan(0.5);
  });

  it('导数感知亚像素退化门（juniperus ⑥ 直承）：门带 (0.9, 2.0) 叶全宽 px（输入 0.028——线形叶 L/A 中值换算，较 nigra 0.045 窄门更早开）+ H1 胶囊簇团收敛 + H3 AA 坡宽导数化 + H3b mulSolid 剪影厚度保持；fwidth = WebGL2 内建（表面/深度两 pass 通用）', () => {
    const { fragmentShader } = assemble(track(createMultiplexLeafCardMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('float mulLeafPx = 0.028 / max(fwidth(mulUv.x), 1e-4);'); // 叶全宽 px 门输入
    expect(sdf).toContain('float mulRead = smoothstep(0.9, 2.0, mulLeafPx);'); // 门带（近景 ≥2px 原值）
    expect(sdf).toContain('mulHw = mix(mulHw, 0.05, (1.0 - mulRead) * 0.9);'); // H1 簇团收敛
    expect(sdf).toContain('float mulAa = max(0.012, fwidth(mulEdge) * (1.0 - mulRead));'); // H3 AA 导数化
    expect(sdf).toContain('float mulSolid(float mulA0, float mulRead0) {'); // H3b 剪影厚度保持（juniperus 同式）
    expect(sdf).toContain('clamp((mulA0 + (1.0 - mulRead0) * 0.19 - 0.25) / 0.24, 0.0, 1.0)'); // solidify 重映射常数
    expect(assemble(track(createMultiplexCardDepthMaterial()), THREE.ShaderLib.depth).fragmentShader).toContain('smoothstep(0.9, 2.0, mulLeafPx)'); // 门作用于表面/深度同串
  });

  it('JS 镜像：在场叶数谱结构性 ∈ [5, 9]（Spec「末级小枝具 5–12 叶」直句谱下中段——恒在 5 片〔顶叶 + 左右 k=0,1〕+ k≥2 四门各 ~75% 独立（去相关）；上段 9–12 归族门密度横照〔成本折衷记档〕；**vs nigra [2,3] 约 2.8× 密簇端 + vs moso [2,4] 2–4 倍档直句**）+ **单叶 aspect 恒 ∈ [7, 16] 线形带锁**（最大全宽 = L/A）+ 逐 jit 排布差异（卡间非复制）', () => {
    let sum = 0;
    let minN = 99;
    let maxN = 0;
    let nineLeaf = 0;
    const N = 50000;
    for (let i = 0; i < N; i++) {
      const jit = (i + 0.5) / N; // 均匀网格扫描（四门全缺席 ≈0.37% 低概率事件——黄金比例流覆盖不足实测教训，均匀网格确定性命中）
      const n = leafCountJS(jit);
      sum += n;
      minN = Math.min(minN, n);
      maxN = Math.max(maxN, n);
      if (n === 9) nineLeaf++;
    }
    expect(minN).toBe(5); // min = 5（恒在 5 片——Spec 直句谱 [5,12] 下界贴齐；四门全缺席 jit 存在性 = 结构性下界承证）
    expect(maxN).toBe(9); // max = 9（上段截断——9–12 归族门密度横照记档）
    expect(sum / N, '叶数均值带（恒在 5 + 四门 ~75% 独立）').toBeGreaterThan(7.0);
    expect(sum / N).toBeLessThan(9.05);
    expect(nineLeaf / N).toBeGreaterThan(0.25); // 9 叶满簇卡多数（四门独立 75%——密簇身份主相）
    // 单叶 aspect 带锁（Spec §2 线形换算 Inferred——SDF 内单叶轮廓锚）
    for (let i = 0; i < 500; i++) {
      const jit = fract(i * 0.38197);
      for (let leafI = 0; leafI < 9; leafI++) {
        const asp = leafAspectJS(jit, leafI);
        expect(asp, `jit=${jit} leaf=${leafI}`).toBeGreaterThanOrEqual(LEAF_ASP_LO - 1e-9);
        expect(asp).toBeLessThanOrEqual(LEAF_ASP_HI + 1e-9);
      }
    }
    expect(LEAF_ASP_LO).toBeGreaterThan(5.8); // 线形带下限 > nigra 披针带下限（近缘差分③——线形窄长）
    // 逐 jit 排布差异（相邻卡叶形不同——per-card hash 非复制）
    let diff = 0;
    for (let i = 0; i < 200; i++) {
      const u = 0.2 + (i % 20) * 0.03;
      const v = 2.0 + 0.1 + Math.floor(i / 20) * 0.04;
      if ((multiplexLeafAlphaJS(u, v, 0.11) >= 0.5 ? 1 : 0) !== (multiplexLeafAlphaJS(u, v, 0.57) >= 0.5 ? 1 : 0)) diff++;
    }
    expect(diff).toBeGreaterThan(5); // 卡间排布差异有效
  });

  it('JS 镜像：填充率带（High 0.01–0.10——9 叶窄线形密簇：单卡绿量由密簇叶数承载 + 亚像素门中距收敛）+ Mid 程序瘦身近恒（|mid−high| < high×0.35——去弧非密度变体）+ Low 团远距密化（0.3–0.75）', () => {
    const fillOf = (variant: 'high' | 'mid' | 'low', jit: number): number => {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 90; i++) {
        for (let j = 0; j < 260; j++) {
          tot++;
          if (multiplexLeafAlphaJS((i + 0.5) / 90, 2.0 + ((j + 0.5) / 260) * 0.97, jit, variant) >= 0.5) fill++;
        }
      }
      return fill / tot;
    };
    for (const jit of [0.11, 0.37, 0.62, 0.88]) {
      const high = fillOf('high', jit);
      const mid = fillOf('mid', jit);
      const low = fillOf('low', jit);
      expect(high, `jit=${jit} 密簇带下沿`).toBeGreaterThan(0.01); // 9 叶密簇（vs nigra 0.004 疏卡——2 倍以上）
      expect(high, `jit=${jit} 密簇带上沿`).toBeLessThan(0.10); // 实心板缺陷防线（9 窄线形带）
      expect(Math.abs(mid - high), `jit=${jit} Mid 近恒带`).toBeLessThan(high * 0.35); // Mid = 程序瘦身（去弧）非密度变体
      expect(low, `jit=${jit} Low 团密化 >> High`).toBeGreaterThan(high * 4); // 团剪影远距密化
      expect(low).toBeGreaterThan(0.3);
      expect(low).toBeLessThan(0.75);
    }
  });

  it('两面色：gl_FrontFacing 路由 leafUpper 亮绿 ↔ leafLower 粉绿（「上表面无毛亮绿 / 下表面粉绿密被短柔毛」[1][2] Verified——两面异色的叶侧锚）+ 背面微糙 +0.05（密被短柔毛）+ 粉霜感哑光 roughness 0.52', () => {
    const leaf = track(createMultiplexLeafCardMaterial());
    const shader = assemble(leaf, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain(`mix(${v3T(MULTIPLEX_LEAF_UPPER_COLOR)}, ${v3T(MULTIPLEX_LEAF_LOWER_COLOR)}, 1.0 - float(gl_FrontFacing))`); // 两面异色双锚路由
    expect(shader.fragmentShader).toContain('(1.0 - float(gl_FrontFacing)) * 0.05'); // 背面微糙（密被短柔毛）
    expect(leaf.roughness).toBe(0.52); // 粉霜感哑光档（「灰绿带粉霜感、哑光」[14]）
    expect(leaf.metalness).toBe(0);
    expect(leaf.map).toBeNull(); // 零贴图（D13）
  });

  it('absence：零齿载波（线形叶缘齿无源不编造）+ 零中脉线 + 他资产齿/裂载波不串种', () => {
    const { fragmentShader } = assemble(track(createMultiplexLeafCardMaterial()), THREE.ShaderLib.physical);
    for (const gone of ['mulTooth', 'mulSerr', 'mulCren', 'mulVein', 'mulMidrib']) {
      expect(fragmentShader, `竹叶 absence：不应含 ${gone}`).not.toContain(gone);
    }
    for (const gone of ['65.97', '69.12', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27', '37.70', '31.42', '34.56', '40.84', '53.41']) {
      expect(fragmentShader, `不应含他资产齿/裂/波载波 ${gone}`).not.toContain(gone);
    }
  });
});

describe('秆材质——弱谱两点龄相 + alphonse 品种条纹 + 单环弱档 + 满秆门控（丛构式身份让位于秆色轴）', () => {
  it('节相位反解字面：internode 曲线组 profile 直读注入（base 0.18 / mid 1.75 / tip 0.50 / peak 0.55——跨属通性外推零偏离 + nodeCount 22〔节间 30–50cm Verified 反推 Spec §2 Unknown〕）+ n(1) = 22 恒等式 + JS 镜像（基密段前 5% 已过 >2 节 / 单调递增 / 峰位 n(0.55) ∈ [13, 16]）', () => {
    const culm = assemble(track(createMultiplexCulmMaterial()), THREE.ShaderLib.physical);
    const it = MULTIPLEX_SLOT0_PROFILE.internode;
    const a1 = (it.internodeMidRatio - it.internodeBaseRatio) / it.internodePeakPos;
    const a2 = (it.internodeTipRatio - it.internodeMidRatio) / (1 - it.internodePeakPos);
    expect(culm.fragmentShader).toContain(`float mulA1 = ${fmtT(a1)};`); // 曲线组 profile 直读（槽间恒等合法字面量）
    expect(culm.fragmentShader).toContain(`float mulA2 = ${fmtT(a2)};`);
    expect(culm.fragmentShader).toContain('float mulP = 0.55;');
    expect(culm.fragmentShader).toContain(`return ${MULTIPLEX_SLOT0_PROFILE.nodeCount.toFixed(1)} * mulPhi / mulPhiTot;`); // n(1) = 22（A5 归一不变量材质侧镜像）
    // JS 镜像
    expect(multiplexNodeNumJS(1.0)).toBeCloseTo(22, 6); // n(1) 恒等
    expect(multiplexNodeNumJS(0.05)).toBeGreaterThan(2); // 基密段（前 5% 高度 ~3 节——22 节 × 同曲线比例）
    expect(multiplexNodeNumJS(0.55)).toBeGreaterThan(13); // 峰位节号带
    expect(multiplexNodeNumJS(0.55)).toBeLessThan(16);
    let prev = -1;
    for (let j = 0; j <= 200; j++) {
      const n = multiplexNodeNumJS(j / 200);
      expect(n, `单调 t=${j / 200}`).toBeGreaterThan(prev);
      prev = n;
    }
  });

  it('default 弱龄相谱：两点 lerp（幼青绿 → 老黄绿——弱谱两端色差族内最小，**结构性无 S1–S4 分段节点**〔vs nigra 四点谱反向断言〕）+ 两端锚绝对赋值在位 + per-culm ageT 直读单源（零 uAgeMix uniform）+ 键不随 profile 漂移', () => {
    const culm = assemble(track(createMultiplexCulmMaterial('high', 'default')), THREE.ShaderLib.physical);
    expect(culm.vertexShader).toContain('vMultiplexAgeT = aLeafRand;'); // 管组 ageT 透传（3a 烘焙单源）
    expect(culm.fragmentShader).toContain(`vec3 mulCulm = mix(${v3T(MULTIPLEX_CULM_YOUNG_COLOR)}, ${v3T(MULTIPLEX_CULM_OLD_COLOR)}, mulAgeT);`); // 弱谱两点 lerp 字面
    expect(culm.fragmentShader).not.toContain('nigAgeT < 0.33333'); // 无 nigra 型分段节点（弱谱 moso 型——absence）
    expect(culm.fragmentShader).not.toContain('mulAgeT < 0.33333'); // 本侧也无分段（两点谱结构性）
    expect(culm.fragmentShader).not.toContain('uAgeMix'); // 谱宽归几何烘焙（Step 2 设计②单源——材质侧通道废除）
    expect(materialUniformsOf(track(createMultiplexCulmMaterial())).uAgeMix).toBeUndefined();
    const slot0 = track(createMultiplexCulmMaterial('high', 'default', MULTIPLEX_SLOT0_PROFILE));
    const slot4 = track(createMultiplexCulmMaterial('high', 'default', MULTIPLEX_SHAPE_PROFILES[4]));
    expect(slot0.customProgramCacheKey()).toBe(slot4.customProgramCacheKey()); // 键不随 profile 漂移（F4——槽差异全在 attribute/几何侧；slot-4 疏枝相亦不破）
  });

  it('alphonse 品种条纹卡（位 2——跨基因型品种谱位）：黄底 + 绿纹门（u×13 周向随机宽）+ 乳白纹门（u×9 相位偏移去相关）+ **节间号阶梯**（floor(节号)——「条纹同一节间内连续、过节有变化」[15] Verified 直句谱）+ per-culm 相位偏移（秆间条纹互异）+ 新秆红粉 ageT 低段（pow(1−ageT,2.2)×0.55——「矮细新秆偏粉红/红褐」[15]×「magenta cast」[9] 互证）+ 条纹全龄稳定（品种级特征——无龄相消退段）', () => {
    const alphonse = assemble(track(createMultiplexCulmMaterial('high', 'alphonse')), THREE.ShaderLib.physical);
    expect(alphonse.fragmentShader).toContain('float mulInId = floor(mulInN);'); // 节间号阶梯（节间内连续/过节变化）
    expect(alphonse.fragmentShader).toContain('facVnoise(vec2(vUv.x * 13.0, mulInId * 3.7 + vMultiplexAgeT * 7.3))'); // 绿纹场（周向随机宽 + 节间相位 + per-culm 偏移）
    expect(alphonse.fragmentShader).toContain('float mulGreenG = smoothstep(0.60, 0.66, mulGreenN);'); // 绿纹门
    expect(alphonse.fragmentShader).toContain('facVnoise(vec2(vUv.x * 9.0 + 4.7, mulInId * 2.9 + vMultiplexAgeT * 5.1))'); // 乳白纹场（相位偏移去相关）
    expect(alphonse.fragmentShader).toContain('float mulCreamG = smoothstep(0.68, 0.74, mulCreamN) * (1.0 - mulGreenG);'); // 乳白纹门（绿纹优先——双色调相间）
    expect(alphonse.fragmentShader).toContain(`mix(mix(${v3T(MULTIPLEX_CULM_STRIPE_YELLOW_COLOR)}, ${v3T(MULTIPLEX_CULM_STRIPE_GREEN_COLOR)}, mulGreenG), ${v3T(MULTIPLEX_CULM_STRIPE_CREAM_COLOR)}, mulCreamG)`); // 黄底 + 绿/乳白角向条纹合成
    expect(alphonse.fragmentShader).toContain(`mix(mulCulm, ${v3T(MULTIPLEX_CULM_SHOOT_PINK_COLOR)}, pow(1.0 - mulAgeT, 2.2) * 0.55)`); // 新秆红粉低段
    expect(alphonse.fragmentShader).not.toContain('smoothstep(0.70, 0.90, mulAgeT)'); // 条纹无龄相消退段（品种级稳定特征）
    // 与 default 差异仅条纹段：顶点 GLSL 全等（零几何差分 D44 #3）
    const def = assemble(track(createMultiplexCulmMaterial('high', 'default')), THREE.ShaderLib.physical);
    expect(def.vertexShader).toBe(alphonse.vertexShader); // 顶点（风动）全等
    expect(def.fragmentShader).not.toContain('mulGreenG'); // default 无条纹段
  });

  it('alphonse Mid 条纹承重（中距竹篱消费档身份——噪声库 Mid 保留）+ Low 静态黄绿混色（远距均化——零噪声零库）+ default Mid 零库（档差按卡分叉记档——vs nigra Mid 零库的差异面）', () => {
    const alphonseMid = assemble(track(createMultiplexCulmMaterial('mid', 'alphonse')), THREE.ShaderLib.physical);
    expect(count(alphonseMid.fragmentShader, 'facVnoise(')).toBeGreaterThanOrEqual(2); // Mid 条纹 2× vnoise（库注入）
    expect(alphonseMid.fragmentShader).toContain('mulGreenG'); // Mid 条纹在位
    const defMid = assemble(track(createMultiplexCulmMaterial('mid', 'default')), THREE.ShaderLib.physical);
    expect(count(defMid.fragmentShader, 'facVnoise(')).toBe(0); // default Mid 零噪声库（弱谱两点 lerp 无采样）
    const alphonseLow = assemble(track(createMultiplexCulmMaterial('low', 'alphonse')), THREE.ShaderLib.physical);
    expect(count(alphonseLow.fragmentShader, 'facVnoise(')).toBe(0); // Low 零库
    expect(alphonseLow.fragmentShader).toContain(`mix(${v3T(MULTIPLEX_CULM_STRIPE_YELLOW_COLOR)}, ${v3T(MULTIPLEX_CULM_STRIPE_GREEN_COLOR)}, 0.18)`); // Low 静态黄绿混色（条纹均化读向）
    expect(alphonseLow.fragmentShader).not.toContain('mulGreenG'); // Low 无条纹门
    expect(alphonseLow.fragmentShader).not.toContain('multiplexNodeNum'); // Low 去节相位（远距节律归几何秆列）
  });

  it('幼秆白粉 = ageT 低段属性（位 2——非 preset 色层路由，两卡共用同段）：pow(1−ageT, 3) 权重 + 乘性**灰蓝调**微提亮（B 分量抬高 vec3(1.09,1.11,1.15)——「灰蓝白粉霜感」[14] vs nigra 泛白）+ roughness 粉面微糙 +0.10（白蜡粉哑光 + 幼秆刺毛弱读向〔位 9〕）', () => {
    const culm = assemble(track(createMultiplexCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.fragmentShader).toContain('float mulPowderW = pow(1.0 - mulAgeT, 3.0);'); // 白粉权重（ageT 低段属性）
    expect(culm.fragmentShader).toContain('mulCulm *= mix(vec3(1.0), vec3(1.09, 1.11, 1.15), mulPowderW * 0.5);'); // 灰蓝调乘性微提亮（B 分量抬高直句谱）
    expect(culm.fragmentShader).toContain('mulPowderW * 0.10'); // 粉面微糙（roughness 注入）
    // 两卡共用同段（非 preset 分叉——alphonse 白粉同段在位）
    const alphonse = assemble(track(createMultiplexCulmMaterial('high', 'alphonse')), THREE.ShaderLib.physical);
    expect(alphonse.fragmentShader).toContain('float mulPowderW = pow(1.0 - mulAgeT, 3.0);');
    expect(alphonse.fragmentShader).not.toContain('mulBloom'); // 无 moso powder 型色层路由（位 2——薄白粉归 ageT 低段属性）
  });

  it('节环带：**单环弱档 0.10**（「节处稍隆起、无毛」[1][2] Verified——同 moso 弱读向档；**无第二道环**〔nigra 两环直句 absence〕）+ 枝盘门控（branchStart 域中值 0.135 直读——满秆枝叶 ⇒ 门控近全秆强）+ 环宽 fwidth AA 化 + 逐节间微色 floor 阶梯（× per-culm ageT hash ±2% 弱谱保守档）；Low 去环带', () => {
    const high = assemble(track(createMultiplexCulmMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('float mulNodeN = multiplexNodeNum(vUv.y);');
    expect(high.fragmentShader).toContain('float mulRing1 = 1.0 - smoothstep(mulRingW, mulRingW * 2.5, mulRingNear);'); // 单环
    expect(high.fragmentShader).toContain('mulCulm *= 1.0 - 0.10 * mulRing1 * mulRingAmp;'); // 单环暗带 0.10 弱档（× 枝盘门控）
    expect(high.fragmentShader).not.toContain('mulRing2'); // 无第二道环（nigra「竿环箨环均隆起」两环直句 absence——单一直句不编造）
    expect(0.10).toBeLessThan(0.12); // 弱档 < nigra 主环 0.12（「弱于 nigra 两环均隆起」Spec §2 直句）
    expect(high.fragmentShader).toContain('float mulRingAmp = 0.55 + 0.45 * mulBranchG;'); // 枝盘门控机制沿族
    expect(high.fragmentShader).toContain('smoothstep(0.065, 0.205, vUv.y)'); // 枝下高域中值 0.135 过渡带（branchStart [0.09, 0.18] 直读——满秆枝叶近全秆强）
    expect(MULTIPLEX_SLOT0_PROFILE.branchStartMin + MULTIPLEX_SLOT0_PROFILE.branchStartSpan / 2).toBeCloseTo(0.135, 10); // 域中值对账
    expect(0.135).toBeLessThan(0.55); // 满秆枝叶低分枝（vs nigra 0.60 长裸秆段——第二骨架差异轴）
    expect(high.fragmentShader).toContain('max(0.012, fwidth(mulRingNear) * 0.8)'); // 环宽 AA 导数化
    expect(high.fragmentShader).toContain('sin(floor(mulNodeN) * 2.399 + vMultiplexAgeT * 6.28318)'); // 节间微色（floor 阶梯 × ageT hash）
    expect(high.fragmentShader).toContain('0.98 + 0.04 * mulIntTint'); // ±2% 弱谱保守档
    const mid = assemble(track(createMultiplexCulmMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('mulRing1'); // Mid 单环保留
    const low = assemble(track(createMultiplexCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('multiplexNodeNum(vUv.y)'); // Low 去节环（远距节律归几何秆列）
    expect(low.fragmentShader).not.toContain('mulRing');
  });

  it('High 细节档：秆面微变 ±1.8%（成秆光滑弱变档）+ **干基枯箨枯黄褐调**（位 9 弱读向——「基部枯箨/老秆残留堆积为常态视觉」[13][14]：0.10–0.50m 带 5.5m 锚等比 moso 0.30–1.20 × 0.44 + 枯黄褐 vec3(0.88,0.83,0.72)）+ Mid/Low 随档去 + absence（**无转色斑相 / 无双色 ramp**——「无 nigra 蜡质缎面光泽类特殊读向记载」Spec §5 明示 + 零皮孔/沟脊/剥落 + **零 nigra/moso 串种**——复制改造零残留）', () => {
    const high = assemble(track(createMultiplexCulmMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('float mulTone = facVnoise('); // 秆面微变
    expect(high.fragmentShader).toContain('vec3(0.982 + 0.036 * mulTone)'); // ±1.8% 成秆光滑弱档
    expect(high.fragmentShader).toContain('smoothstep(0.10, 0.50, vTreePos.y)'); // 干基枯调带（5.5m 锚等比）
    expect(high.fragmentShader).toContain('vec3(0.88, 0.83, 0.72)'); // 枯黄褐调（R>G>B 枯箨读向）
    expect(Math.abs(0.50 / 5.5 - 1.20 / 12.5)).toBeLessThan(0.006); // 干基带上沿 5.5m 锚等比对账（moso 0.30–1.20 同比例——工程取整 0.50 vs 精确等比 0.528 容差内）
    const mid = assemble(track(createMultiplexCulmMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('mulTone'); // Mid 去微变
    expect(mid.fragmentShader).not.toContain('smoothstep(0.10, 0.50, vTreePos.y)'); // Mid 去干基枯调
    const low = assemble(track(createMultiplexCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(count(low.fragmentShader, 'facVnoise(')).toBe(0); // Low 零噪声库
    const leafLow = assemble(track(createMultiplexLeafCardMaterial('low')), THREE.ShaderLib.physical);
    const leafMid = assemble(track(createMultiplexLeafCardMaterial('mid')), THREE.ShaderLib.physical);
    expect(count(leafLow.fragmentShader, 'facVnoise(')).toBe(0); // canopy Mid/Low 零噪声库（叶团 High only）
    expect(count(leafMid.fragmentShader, 'facVnoise(')).toBe(0);
    for (const shader of [high, mid, low]) {
      for (const gone of ['mulSpot', 'mulLit', 'mulGroove', 'lenticel', 'mulLent', 'furrow', 'Moss', 'barkPlate', '剥落']) {
        expect(shader.fragmentShader, `absence：不应含 ${gone}`).not.toContain(gone); // 无斑相 / 无 ramp / 无沟脊（Spec §5 absence）
      }
      // 零 nigra/moso 串种（复制改造零残留——变量/函数前缀全 mul/multiplex）
      expect(shader.fragmentShader, '零 nigra 标识残留').not.toContain('nigra');
      expect(shader.fragmentShader, '零 moso 标识残留').not.toContain('moso');
      expect(shader.fragmentShader).not.toContain('nigAgeT');
      expect(shader.fragmentShader).not.toContain('mosCulm');
    }
  });

  it('秆底参：roughness 0.46 成秆光滑档（「幼秆白蜡粉哑光、成秆光滑」Spec §5——链位 moso 0.42 < multiplex 0.46 < nigra 0.50）+ FrontSide + 构造色 culmYoung 记账位 + 零贴图', () => {
    const culm = track(createMultiplexCulmMaterial());
    expect(culm.roughness).toBe(0.46);
    expect(0.46).toBeGreaterThan(0.42); // 光滑档暗于 moso 竹皮光洁
    expect(0.46).toBeLessThan(0.5); // 亮于 nigra 蜡质半哑光（链位记档）
    expect(culm.metalness).toBe(0);
    expect(culm.color.getHex()).toBe(MULTIPLEX_CULM_YOUNG_COLOR); // 记账位（GLSL 域内谱/条纹绝对赋色）
    expect(culm.map).toBeNull();
  });

  it('秆透射域：0.07 薄壁微上浮（「竿壁稍薄」[1][2] Verified → > moso 0.06 值域链上浮记档——绿秆无 nigra 暗紫吸收）+ 黄绿透光色（族同值档）+ High/Mid 注入 / Low 去', () => {
    const culm = assemble(track(createMultiplexCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(culm.fragmentShader).toContain('vec3(0.46, 0.84, 0.32)'); // 黄绿透光（绿秆——vs nigra 暗紫）
    expect(culm.fragmentShader).toContain('pow(mulBackF, 3.0) * 0.07'); // 秆微透（薄壁微上浮）
    expect(0.07).toBeGreaterThan(0.06); // > moso 秆域（「竿壁稍薄」值域链上浮记档）
    const low = assemble(track(createMultiplexCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透射
  });
});

describe('透射——叶域 0.28 柔毛遮光档（「下表面粉绿密被短柔毛」[1][2]——较竹族 0.30 草质带微下浮）', () => {
  it('canopy 透射 0.28 + NUM_DIR_LIGHTS 守卫 + 黄绿透光色 + jitter 变奏 + Low 去', () => {
    const leaf = assemble(track(createMultiplexLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(leaf.fragmentShader).toContain('directionalLights[0]');
    expect(leaf.fragmentShader).toContain('mulCardAlpha * 0.28'); // 透射峰值（柔毛遮光档）
    expect(leaf.fragmentShader).toContain('vec3(0.46, 0.84, 0.32)'); // 黄绿透光
    expect(0.28).toBeLessThan(0.30); // < 竹族草质带（moso = iris = hem = nigra 0.30）——柔毛遮光下浮记档
    expect(0.28).toBeGreaterThan(0.26); // > zeph 0.26（值域链位记档）
    const low = assemble(track(createMultiplexLeafCardMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透射
  });
});

describe('色锚单源（F1 冻结——MULTIPLEX_PRESET_COLOR_ANCHORS 十键八消费值 import；GLSL 绝对赋值零手写 hex）', () => {
  it('八消费值逐位 = profile 冻结字面（culmYoung 0x4f7a58 / culmOld 0x75965a / culmStripeYellow 0xcec16e / culmStripeGreen 0x3f6b4a / culmStripeCream 0xd8d9c4 / culmShootPink 0xa86f5e / leafUpper 0x4c8748 / leafLower 0x8fae8c）+ materials 常量 ↔ ANCHORS 表恒等 + ANCHORS ↔ profile 秆色组双源恒等 + 轴值断言（青绿 B 抬高 / 弱谱两端色差小 / 黄底 R≥G / 乳白高明度 / 红粉 R>G>B / 亮绿 G 主相 / 粉绿提亮）+ **crown/crownAlphonse 零 GLSL 消费**（归 3c CROWN_PRESETS 双行）', () => {
    expect(MULTIPLEX_CULM_YOUNG_COLOR).toBe(0x4f7a58);
    expect(MULTIPLEX_CULM_OLD_COLOR).toBe(0x75965a);
    expect(MULTIPLEX_CULM_STRIPE_YELLOW_COLOR).toBe(0xcec16e);
    expect(MULTIPLEX_CULM_STRIPE_GREEN_COLOR).toBe(0x3f6b4a);
    expect(MULTIPLEX_CULM_STRIPE_CREAM_COLOR).toBe(0xd8d9c4);
    expect(MULTIPLEX_CULM_SHOOT_PINK_COLOR).toBe(0xa86f5e);
    expect(MULTIPLEX_LEAF_UPPER_COLOR).toBe(0x4c8748);
    expect(MULTIPLEX_LEAF_LOWER_COLOR).toBe(0x8fae8c);
    // materials 常量 ↔ ANCHORS 表恒等（DAG 契约锁）
    expect(MULTIPLEX_CULM_YOUNG_COLOR).toBe(MULTIPLEX_PRESET_COLOR_ANCHORS.culmYoung);
    expect(MULTIPLEX_CULM_OLD_COLOR).toBe(MULTIPLEX_PRESET_COLOR_ANCHORS.culmOld);
    expect(MULTIPLEX_CULM_STRIPE_YELLOW_COLOR).toBe(MULTIPLEX_PRESET_COLOR_ANCHORS.culmStripeYellow);
    expect(MULTIPLEX_CULM_STRIPE_GREEN_COLOR).toBe(MULTIPLEX_PRESET_COLOR_ANCHORS.culmStripeGreen);
    expect(MULTIPLEX_CULM_STRIPE_CREAM_COLOR).toBe(MULTIPLEX_PRESET_COLOR_ANCHORS.culmStripeCream);
    expect(MULTIPLEX_CULM_SHOOT_PINK_COLOR).toBe(MULTIPLEX_PRESET_COLOR_ANCHORS.culmShootPink);
    expect(MULTIPLEX_LEAF_UPPER_COLOR).toBe(MULTIPLEX_PRESET_COLOR_ANCHORS.leafUpper);
    expect(MULTIPLEX_LEAF_LOWER_COLOR).toBe(MULTIPLEX_PRESET_COLOR_ANCHORS.leafLower);
    // ANCHORS ↔ profile 秆色组双源恒等（表内单源对账——冻结表注释直句：端点两键与 culmMaterial 同值冻结）
    expect(MULTIPLEX_PRESET_COLOR_ANCHORS.culmYoung).toBe(MULTIPLEX_SLOT0_PROFILE.culmMaterial.culmColorYoung);
    expect(MULTIPLEX_PRESET_COLOR_ANCHORS.culmOld).toBe(MULTIPLEX_SLOT0_PROFILE.culmMaterial.culmColorOld);
    // 轴值断言（文字谱承重的工程锚通道序锁）
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const [yr, yg, yb] = rgb(MULTIPLEX_CULM_YOUNG_COLOR);
    expect(yg - yr).toBe(43); // 幼端青绿主相（G−R = 43——(79,122,88)）
    expect(yb).toBeGreaterThan(80); // B 分量抬高（「青绿偏蓝绿」[14]——vs moso 幼端 (85,133,77) B=77 中绿谱位）
    const [or_, og] = rgb(MULTIPLEX_CULM_OLD_COLOR);
    expect(og - or_).toBe(33); // 老端绿黄（G−R = 33——(117,150,90)）
    expect(Math.abs((yg - yr) - (og - or_))).toBeLessThan(15); // 弱谱两端色差幅度小（青绿→黄绿弱轴——观秆识别轴族内最弱端）
    const [syR, syG, syB] = rgb(MULTIPLEX_CULM_STRIPE_YELLOW_COLOR);
    expect(syR).toBeGreaterThanOrEqual(syG - 1); // 黄底 R≈G（「淡黄绿近乳黄」——(206,193,110)）
    expect(syG).toBeGreaterThan(syB); // 黄调主导（B 压低）
    const [sgR, sgG] = rgb(MULTIPLEX_CULM_STRIPE_GREEN_COLOR);
    expect(sgG - sgR).toBe(44); // 绿纹深绿主相（(63,107,74)——与 default 秆绿谱同系深化）
    const [scR, scG, scB] = rgb(MULTIPLEX_CULM_STRIPE_CREAM_COLOR);
    expect(Math.min(scR, scG, scB)).toBeGreaterThan(190); // 乳白高明度端（(216,217,196)）
    const [spR, spG, spB] = rgb(MULTIPLEX_CULM_SHOOT_PINK_COLOR);
    expect(spR).toBeGreaterThan(spG); // 红粉 R>G>B（(168,111,94)——「偏粉红/红褐」）
    expect(spG).toBeGreaterThan(spB);
    const [ur, ug] = rgb(MULTIPLEX_LEAF_UPPER_COLOR);
    const [, lg] = rgb(MULTIPLEX_LEAF_LOWER_COLOR);
    expect(ug - ur).toBe(59); // 上面亮绿主相（G−R = 59——(76,135,72)）
    expect(lg).toBeGreaterThan(ug); // 下面粉绿（提亮一档——「pale glaucous」）
    // crown 双键零 GLSL 消费（归 3c）
    const culm = assemble(track(createMultiplexCulmMaterial('high', 'alphonse')), THREE.ShaderLib.physical);
    const leaf = assemble(track(createMultiplexLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(culm.fragmentShader).not.toContain(v3T(MULTIPLEX_PRESET_COLOR_ANCHORS.crown));
    expect(culm.fragmentShader).not.toContain(v3T(MULTIPLEX_PRESET_COLOR_ANCHORS.crownAlphonse));
    expect(leaf.fragmentShader).not.toContain(v3T(MULTIPLEX_PRESET_COLOR_ANCHORS.crown));
    expect(leaf.fragmentShader).not.toContain(v3T(MULTIPLEX_PRESET_COLOR_ANCHORS.crownAlphonse));
  });

  it('GLSL 零手写 hex：全部着色经锚表派生（fragmentShader 零 0x 字面）+ 八线性字面量在位（default 弱谱两端 / alphonse 四端 / 叶两面）', () => {
    const culm = assemble(track(createMultiplexCulmMaterial('high', 'alphonse')), THREE.ShaderLib.physical);
    const leaf = assemble(track(createMultiplexLeafCardMaterial()), THREE.ShaderLib.physical);
    for (const shader of [culm, leaf]) {
      expect(shader.fragmentShader).not.toMatch(/0x[0-9a-fA-F]+/); // 零手写 hex 抽查（F1 红线）
    }
    const culmDefault = assemble(track(createMultiplexCulmMaterial('high', 'default')), THREE.ShaderLib.physical);
    expect(culmDefault.fragmentShader).toContain(v3T(MULTIPLEX_CULM_YOUNG_COLOR));
    expect(culmDefault.fragmentShader).toContain(v3T(MULTIPLEX_CULM_OLD_COLOR));
    expect(culm.fragmentShader).toContain(v3T(MULTIPLEX_CULM_STRIPE_YELLOW_COLOR));
    expect(culm.fragmentShader).toContain(v3T(MULTIPLEX_CULM_STRIPE_GREEN_COLOR));
    expect(culm.fragmentShader).toContain(v3T(MULTIPLEX_CULM_STRIPE_CREAM_COLOR));
    expect(culm.fragmentShader).toContain(v3T(MULTIPLEX_CULM_SHOOT_PINK_COLOR));
    expect(leaf.fragmentShader).toContain(v3T(MULTIPLEX_LEAF_UPPER_COLOR));
    expect(leaf.fragmentShader).toContain(v3T(MULTIPLEX_LEAF_LOWER_COLOR));
  });
});

describe('双卡 preset 路由与 level 宽型（F5 冻结签名 createMultiplexMaterials(profile, level, preset)）', () => {
  it("缺省/'default'/未知 preset 回退 default；'alphonse' 条纹路由；level 宽型语义路由（'mid' → mid / 'low'|'canopy' → low / 未知与数字 → high）", () => {
    const variants = [
      track(createMultiplexCulmMaterial()),
      track(createMultiplexCulmMaterial('high')),
      track(createMultiplexCulmMaterial('high', 'default')),
      track(createMultiplexCulmMaterial('high', 'no-such-preset' as never)),
    ];
    for (const material of variants) {
      expect(material.customProgramCacheKey()).toBe('multiplex:culm+dither'); // 回退 default
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader);
      expect(shader.fragmentShader).toBe(base.fragmentShader); // GLSL 全文一致
    }
    expect(track(createMultiplexCulmMaterial('mid')).customProgramCacheKey()).toBe('multiplex:culm:mid+dither');
    expect(track(createMultiplexCulmMaterial('low')).customProgramCacheKey()).toBe('multiplex:culm:low+dither');
    expect(track(createMultiplexCulmMaterial('canopy')).customProgramCacheKey()).toBe('multiplex:culm:low+dither'); // canopy = 最近配方 low
    expect(track(createMultiplexCulmMaterial(2)).customProgramCacheKey()).toBe('multiplex:culm+dither'); // 数字回退 high
    expect(track(createMultiplexCulmMaterial('weird')).customProgramCacheKey()).toBe('multiplex:culm+dither');
  });

  it('语义头注在位（路由可读性——body 注释行标注）', () => {
    expect(assemble(track(createMultiplexLeafCardMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('multiplex:leaf ——');
    expect(assemble(track(createMultiplexCulmMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('multiplex:culm —— 背光微透');
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createMultiplexCulmMaterial()), track(createMultiplexCulmMaterial('high')), THREE.ShaderLib.physical],
      [track(createMultiplexCulmMaterial('high', 'alphonse')), track(createMultiplexCulmMaterial('high', 'alphonse')), THREE.ShaderLib.physical],
      [track(createMultiplexLeafCardMaterial()), track(createMultiplexLeafCardMaterial('high')), THREE.ShaderLib.physical],
      [track(createMultiplexCardDepthMaterial()), track(createMultiplexCardDepthMaterial('high')), THREE.ShaderLib.depth],
    ];
    for (const [defaultMaterial, highMaterial, lib] of pairs) {
      expect(defaultMaterial).not.toBe(highMaterial); // 每次调用 new（D17）
      expect(defaultMaterial.customProgramCacheKey()).toBe(highMaterial.customProgramCacheKey());
      expect(propsOf(defaultMaterial)).toEqual(propsOf(highMaterial));
      const a = assemble(defaultMaterial, lib);
      const b = assemble(highMaterial, lib);
      expect(a.vertexShader).toBe(b.vertexShader);
      expect(a.fragmentShader).toBe(b.fragmentShader);
    }
  });

  it('分档缓存键：culm 6 键（level × preset = 3 × 2）+ canopy 3 + depth 3 = **12 键互异**（配方变即键变——F4 档位×卡唯一）', () => {
    const keys = new Set<string>();
    const expectKey = (material: THREE.Material, key: string): void => {
      expect(material.customProgramCacheKey()).toBe(key);
      keys.add(material.customProgramCacheKey());
    };
    expectKey(track(createMultiplexCulmMaterial()), 'multiplex:culm+dither');
    expectKey(track(createMultiplexCulmMaterial('mid')), 'multiplex:culm:mid+dither');
    expectKey(track(createMultiplexCulmMaterial('low')), 'multiplex:culm:low+dither');
    expectKey(track(createMultiplexCulmMaterial('high', 'alphonse')), 'multiplex:culm:alphonse+dither');
    expectKey(track(createMultiplexCulmMaterial('mid', 'alphonse')), 'multiplex:culm:mid:alphonse+dither');
    expectKey(track(createMultiplexCulmMaterial('low', 'alphonse')), 'multiplex:culm:low:alphonse+dither');
    expectKey(track(createMultiplexLeafCardMaterial()), 'multiplex:leaf+dither');
    expectKey(track(createMultiplexLeafCardMaterial('mid')), 'multiplex:leaf:mid+dither');
    expectKey(track(createMultiplexLeafCardMaterial('low')), 'multiplex:leaf:low+dither');
    expectKey(track(createMultiplexCardDepthMaterial()), 'multiplex:leaf-depth'); // 深度不注入 dither（T021.3 一律不注入）
    expectKey(track(createMultiplexCardDepthMaterial('mid')), 'multiplex:leaf-depth:mid');
    expectKey(track(createMultiplexCardDepthMaterial('low')), 'multiplex:leaf-depth:low');
    expect(keys.size).toBe(12); // 6 + 3 + 3 全互异
  });

  it('uTime 桥接三档两卡不缺位', () => {
    for (const make of [createMultiplexCulmMaterial, createMultiplexLeafCardMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    expect(materialUniformsOf(track(createMultiplexCulmMaterial('mid', 'alphonse'))).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享（uTime 桥接对象独立——dispose 安全）', () => {
    const a = track(createMultiplexCulmMaterial());
    const b = track(createMultiplexCulmMaterial());
    expect(a).not.toBe(b);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime);
    expect(new Set([
      track(createMultiplexCulmMaterial()).customProgramCacheKey(),
      track(createMultiplexLeafCardMaterial()).customProgramCacheKey(),
      track(createMultiplexCardDepthMaterial()).customProgramCacheKey(),
    ]).size).toBe(3);
  });
});

describe('单入口材质组（F5 冻结签名 createMultiplexMaterials(profile, level, preset) → { culm; canopy; canopyDepth }——件名 = 3a 入口消费名）', () => {
  it('件名契约（culm/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + canopy/depth 不随卡 + 每次调用三件全 new（D17）', () => {
    for (const preset of ['default', 'alphonse'] as const) {
      const bundle = createMultiplexMaterials(MULTIPLEX_SLOT0_PROFILE, 'high', preset);
      expect(bundle.culm).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
      expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
      track(bundle.culm); track(bundle.canopy); track(bundle.canopyDepth);
      const directCulm = track(createMultiplexCulmMaterial('high', preset));
      expect(bundle.culm.customProgramCacheKey()).toBe(directCulm.customProgramCacheKey());
      expect(assemble(bundle.culm, THREE.ShaderLib.physical).fragmentShader)
        .toBe(assemble(directCulm, THREE.ShaderLib.physical).fragmentShader);
    }
    const a = createMultiplexMaterials(MULTIPLEX_SLOT0_PROFILE, 'high', 'default');
    const b = createMultiplexMaterials(MULTIPLEX_SLOT0_PROFILE, 'high', 'default');
    expect(a.culm).not.toBe(b.culm); // 每次调用三件全 new
    expect(a.canopy).not.toBe(b.canopy);
    expect(a.canopyDepth).not.toBe(b.canopyDepth);
    // level 透传
    const midBundle = createMultiplexMaterials(MULTIPLEX_SLOT0_PROFILE, 'mid', 'alphonse');
    track(midBundle.culm); track(midBundle.canopy); track(midBundle.canopyDepth);
    expect(midBundle.culm.customProgramCacheKey()).toBe('multiplex:culm:mid:alphonse+dither');
    expect(midBundle.canopyDepth.customProgramCacheKey()).toBe('multiplex:leaf-depth:mid');
  });
});

describe('结构完整性守卫（编译冒烟静态——跨 include 作用域 + 花括号配平 + 免循环采样纪律）', () => {
  it('全部档位×卡组合：花括号配平 + include 展开 + 零未声明消费守卫（注入面完整）+ 零 atan + 条纹段花括号配平（alphonse 块域结构）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of ['default', 'alphonse'] as const) {
        const culm = assemble(track(createMultiplexCulmMaterial(level, preset)), THREE.ShaderLib.physical);
        const leaf = assemble(track(createMultiplexLeafCardMaterial(level)), THREE.ShaderLib.physical);
        const depth = assemble(track(createMultiplexCardDepthMaterial(level)), THREE.ShaderLib.depth);
        for (const shader of [culm, leaf, depth]) {
          expect(braceDelta(shader.fragmentShader)).toBe(0); // 花括号配平
          expect(braceDelta(shader.vertexShader)).toBe(0);
          const expanded = expandIncludes(shader.fragmentShader);
          expect(expanded.length).toBeGreaterThan(shader.fragmentShader.length); // include 可展开
          expect(shader.fragmentShader).not.toContain('atan('); // 全资产零 atan（成本纪律）
        }
        // 跨 include 作用域：culm 的 mulAgeT/mulPowderW 在 map 域内声明、roughness 域消费——注入顺序守卫
        expect(culm.fragmentShader.indexOf('float mulPowderW')).toBeGreaterThan(-1);
        expect(culm.fragmentShader.indexOf('roughnessFactor = clamp(0.46 + mulPowderW'))
          .toBeGreaterThan(culm.fragmentShader.indexOf('float mulPowderW')); // roughness 注入在 map 之后（mulPowderW 已声明）
        // canopy 跨域变量预声明（mulCardAlpha/mulClumpR 在 map 前声明）
        expect(leaf.fragmentShader.indexOf('float mulCardAlpha = 1.0;'))
          .toBeLessThan(leaf.fragmentShader.indexOf('mulCardAlpha = mulAlpha;'));
      }
    }
  });

  it('注入点缺失即抛（replaceOnce 纪律——故意破坏目标验证暴雷）', () => {
    const material = track(createMultiplexLeafCardMaterial());
    const original = material.onBeforeCompile;
    expect(() => {
      original({
        vertexShader: 'void main() {}',
        fragmentShader: 'void main() {}',
        uniforms: {},
      } as never, undefined as never);
    }).toThrow();
  });
});
