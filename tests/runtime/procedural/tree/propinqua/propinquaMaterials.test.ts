/**
 * tests/runtime/procedural/tree/propinqua/propinquaMaterials.test.ts —— 早园竹
 * 竹秆 / 披针簇生叶卡 / 卡影深度材质测试（T030.4 Step 3b，对称 nigra/moso
 * Materials 测试范式：真实 THREE.ShaderLib 源组装，静态字符串断言 +
 * SDF/节相位数值锚 JS 镜像，零 WebGL；build()/资产入口归并行几何 agent 的
 * 资产测试，此处不覆盖）。
 *
 * **与 nigra 测试的结构差异记档（本资产材质语义新增面）**：①**弱龄相谱两点
 * lerp**（moso/multiplex 型——vs nigra S1–S4 四点谱；两端恒 G 主相 = 弱谱
 * 定性〔色相轴不换〕+ 谱端色差幅度族内小档链位断言）；②**powder 幼相特化
 * 卡**（moso powder 同型第二例——ageT 分布重映射 mix(0.0, 0.40, ageT)
 * 幼龄主导〔**方向与 nigra mature mix(0.58, 1.0) 成熟端相反**〕+ 白粉/暗紫
 * 幅度档上调〔0.16→0.42 / 0.35→0.55——白粉强化档 < moso 0.58 断言〕）；
 * ③**幼相双特征双门控**（白粉带状近节 pow(1−ageT, 2.4) × 节距窗 +
 * 基部暗紫 ageT 低段 × 节位低段双门控——**族内唯一键** culmBasePurple
 * #4e4653；ageT 低段属性非 preset 色层路由，两卡共用同段）；④**两道节环
 * 近等高微隆**（0.11/0.10——族内三档中位：moso 0.14/0.08 主从 ↔ 本种 ↔
 * nigra 0.12/0.11 均隆起）；⑤**3 叶谱 SDF**（nigra 逐字同判——在场 ∈ [2,3]
 * ＝Spec「末级小枝具 2 或 3 叶」Verified 直句谱 + 单叶 aspect **4.7–10.5
 * 换算锚带锁**〔族内最大叶——宽上限 2cm → 下限低于全族〕）；⑥**节相位
 * 跨档恒注入**（白粉带状/基部暗紫 = 龄相低段属性跨档在位——vs nigra Low
 * 去节相位的族内差异断言）；⑦风动树高锚 **7.0 m** 双向断言 + 中密散生
 * 相位谱适配（空间波 1.05/0.69 波长 ~5.0m + 沿秆滞后 0.25 = 0.14×12.5/7.0
 * 归一秆高）；⑧roughness 0.42 竹皮光洁档（「光滑无毛」双源 Verified）+
 * 秆透射 0.06 绿秆（vs nigra 0.04 紫黑高吸收）+ 节间微色/微变 ±2% 弱谱
 * 保守档 + absence 无浅纵沟 + **零 moso/nigra/multiplex 串种**（复制改造
 * 零残留断言）。
 *
 * **F2 双锁（3a 会话内并行落地——本会话补齐）**：propinquaGeometry 于 3b
 * 会话内并行落地（PROPINQUA_UV_DOMAIN_THRESHOLD 1.5 / PROPINQUA_CARD_V_DOMAINS
 * culm {0, 0.97} ∥ cluster {2.0, 2.97} 与材质侧本地常量实测逐位一致——零偏离）；
 * 本测试 import 几何侧导出做两侧同值锁（nigra F2 先例「3a 落地后补齐」同款——
 * moso F2 双锁同构），几何侧域值漂移即红。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + 花括号配平 + 免循环
 * 采样纪律）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：两尺度字面 + 树高锚 7.0m 同源双向 + 秆/卡同串 +
 *   三档两卡顶点 GLSL 逐字一致 + aLeafRand 三 attribute 契约；
 * - 卡 uv 契约与深度：域路由 1.5（本地常量与 3a 导出双锁）+ 深度守卫
 *   初值 + 单一来源逐字相等 + SDF 跨 preset 恒同 + 深度 jitter 与表面同式
 *   + 风动不进 depth + 零噪声库；
 * - 竹叶 SDF 结构 + 域门 mix 红线 + 亚像素门 + JS 镜像（在场叶数谱 [2,3]
 *   直句谱 / 单叶 aspect 带锁 / 填充率带 / Mid 程序瘦身近恒 + Low 团密化）；
 * - 秆配方（弱谱 lerp + powder 路由 + 白粉带状 + 基部暗紫双门控 + 双环
 *   近等高 + 枝盘门控 + 节间微色 + 干基暗化 7m 锚等比 + 微变 + roughness
 *   0.42 + 透射 0.06 + absence）；
 * - 色锚单源（八键六消费值 GLSL 在位 / 零手写 hex / crown 双键零 GLSL 消费）；
 * - 双卡 preset 路由（未知 id 回退 default）+ 12 键互异 + level 宽型语义
 *   路由（mid/low/canopy/未知回 high）；
 * - program 键纪律与工厂所有权（D17）；单入口三件套等价（件名 = 3a 入口
 *   消费名 culm/canopy/canopyDepth）；注入点缺失即抛；结构完整性；跨
 *   include 作用域守卫。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏；族级一致性
 * 断言（双卡几何恒等等）归 bambooFamilyHarness 消费面（030.1h——材质侧
 * 零族级断言先例沿 mosoMaterials 审查裁定，本文件只写本资产材质语义）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { TimeUniformService } from '../../../../../src/runtime/services/TimeUniformService';
import {
  createPropinquaCardDepthMaterial,
  createPropinquaCulmMaterial,
  createPropinquaLeafCardMaterial,
  createPropinquaMaterials,
  PROPINQUA_CULM_BASE_PURPLE_COLOR,
  PROPINQUA_CULM_OLD_COLOR,
  PROPINQUA_CULM_POWDER_COLOR,
  PROPINQUA_CULM_YOUNG_COLOR,
  PROPINQUA_LEAF_LOWER_COLOR,
  PROPINQUA_LEAF_UPPER_COLOR,
  PROPINQUA_TREE_HEIGHT,
} from '../../../../../src/runtime/procedural/tree/propinqua/propinquaMaterials';
import {
  PROPINQUA_PRESET_COLOR_ANCHORS,
  PROPINQUA_SHAPE_PROFILES,
  PROPINQUA_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/propinqua/propinquaShapeProfile';
import {
  PROPINQUA_CARD_V_DOMAINS,
  PROPINQUA_UV_DOMAIN_THRESHOLD,
} from '../../../../../src/runtime/procedural/tree/propinqua/propinquaGeometry';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF 全文（单一来源比对用——ppqSolid + propinquaLeafAlpha 双函数串接） */
const leafSdfOf = (fragmentShader: string): string => {
  const solidIdx = fragmentShader.indexOf('float ppqSolid(');
  return (solidIdx >= 0 ? extractSdf(fragmentShader, 'float ppqSolid(') : '') + extractSdf(fragmentShader, 'float propinquaLeafAlpha(');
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

/** 冻结接口派生数（与材质侧同式：卡宽/长比 = profile leafCardAspect 域 [1.3, 1.8]
 * 中值 1.55 倒数——带状披针微上移的卡面比例侧） */
const CARD_WL = 1 / (PROPINQUA_SLOT0_PROFILE.leafCardAspectMin + PROPINQUA_SLOT0_PROFILE.leafCardAspectSpan / 2);
/** 单叶长宽比带（Spec §2「7–16 × 1–2cm」长域 ÷ 宽中值 1.5cm 换算 Inferred
 * ≈4.7–10.5——**族内最大叶**：宽上限 2 → 下限低于全族〔nigra 5.8 / moso 6.9〕，
 * 典型配对 ≈7–8 带中） */
const LEAF_ASP_LO = 4.7;
const LEAF_ASP_HI = 10.5;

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
 * 竹叶簇卡 SDF JS 镜像（与 propinquaLeafSdfSource 逐式对应）：可解析域路径
 * （ppqRead = 1——亚像素门需屏幕导数，JS 镜像只锁近景原值路径；退化域行为
 * 由字面断言覆盖）。variant = 'high'（3 叶 + 弧）/ 'mid'（3 叶去弧）/
 * 'low'（团）。**叶域门 = mix(−1, hw−|across|, inL)**（域外恒 −1——乘法
 * step 域外零化的整卡实心板缺陷防线镜像）。
 */
function propinquaLeafAlphaJS(u: number, v: number, jit: number, variant: 'high' | 'mid' | 'low' = 'high'): number {
  const s = u - 0.5;
  const t = clamp((v - 2.0) / 0.97, 0.001, 0.999);
  const x = s / CARD_WL;
  if (variant === 'low') {
    let e = 1.0 - Math.hypot(x / 0.50, (t - 0.46) / 0.44);
    const dip = 0.22 * Math.exp(-(((x / 0.16) ** 2) + (((t - 0.18) / 0.14) ** 2)));
    e -= dip;
    return clamp(e / 0.02 + 0.5, 0, 1);
  }
  const nodeX = (jit - 0.5) * 0.10;
  const nodeY = 0.16 + 0.05 * Math.sin(jit * 5.3 + 1.1);
  let edge = -1;
  for (let i = 0; i < 3; i++) { // 3 叶谱（主恒在 + 左右各 88%——无第四叶分支）
    let ph = 1.5708 + (jit - 0.5) * 0.50;
    let len = 0.30 + 0.06 * Math.sin(jit * 6.28318 + 1.30);
    let ex = 1;
    if (i === 1) { ph = 2.5830 + (0.5 - jit) * 0.44; len = 0.25 + 0.05 * Math.sin(jit * 6.28318 + 3.70); ex = stepJS(0.12, 0.5 + 0.5 * Math.sin(jit * 12.90 + 2.60)); }
    else if (i === 2) { ph = 0.5585 + (jit - 0.5) * 0.44; len = 0.25 + 0.05 * Math.sin(jit * 6.28318 + 5.10); ex = stepJS(0.12, 0.5 + 0.5 * Math.sin(jit * 12.90 + 5.80)); }
    const dirX = Math.cos(ph);
    const dirY = Math.sin(ph);
    const qx = x - nodeX;
    const qy = t - nodeY;
    const along = qx * dirX + qy * dirY;
    let across = qx * -dirY + qy * dirX;
    const tl = along / len;
    if (variant === 'high') {
      across += 0.28 * Math.sin(jit * 5.1 + i * 1.7) * tl * tl; // 叶内弧（High only）
    }
    const asp = mix(LEAF_ASP_LO, LEAF_ASP_HI, 0.5 + 0.5 * Math.sin(jit * 6.28318 + i * 2.399));
    const hw = (len / (2 * asp))
      * Math.pow(Math.max(Math.sin(Math.PI * Math.pow(clamp(tl, 0, 1), 0.92)), 0), mix(1.55, 0.72, smoothstepJS(0, 0.55, tl)));
    const inL = stepJS(0, tl) * stepJS(tl, 1) * ex; // 叶域门（mix 形式红线——域外恒 −1）
    const e = mix(-1, hw - Math.abs(across), inL);
    edge = Math.max(edge, e);
  }
  return clamp(edge / 0.012 + 0.5, 0, 1);
}

/** 在场叶数 JS 镜像（主叶恒在 + 左右各 88%〔两门近反相 3.2 rad ≈ π ⇒ 不同时
 * 缺席〕——**在场叶数结构性 ∈ [2, 3]**＝Spec「末级小枝具 2 或 3 叶」直句谱） */
const leafCountJS = (jit: number): number => {
  let n = 1; // 主叶恒在
  if (stepJS(0.12, 0.5 + 0.5 * Math.sin(jit * 12.90 + 2.60))) n++;
  if (stepJS(0.12, 0.5 + 0.5 * Math.sin(jit * 12.90 + 5.80))) n++;
  return n;
};

/** 单叶 aspect JS 镜像（最大全宽 = L/A——换算锚 4.7–10.5 带内逐叶） */
const leafAspectJS = (jit: number, i: number): number =>
  mix(LEAF_ASP_LO, LEAF_ASP_HI, 0.5 + 0.5 * Math.sin(jit * 6.28318 + i * 2.399));

/**
 * 秆节相位 JS 镜像（与 PROPINQUA_NODE_PHASE 逐式对应——internode 曲线组分段
 * 线性 ln 积分；profile 身份组直读：base 0.18 / mid 1.75 / tip 0.50 / peak
 * 0.55〔刚竹属通性同属外推零偏离〕+ nodeCount 34〔预算工程定档——20cm
 * Verified 反推自然值 52–61 撞带记档归族门，不冒充现实锚〕）。
 */
function propinquaNodeNumJS(t: number): number {
  const it = PROPINQUA_SLOT0_PROFILE.internode;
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
  return PROPINQUA_SLOT0_PROFILE.nodeCount * phi / phiTot;
}

/** powder 卡 ageT 重映射 JS 镜像（mix(0.0, 0.40, ageT)——幼龄主导段分布） */
const powderAgeTJS = (ageT: number): number => clamp(mix(0.0, 0.40, clamp(ageT, 0, 1)), 0, 1);

/** 基部暗紫双门控 JS 镜像（ageT 低段 × 节位低段——「基部数节间」节号窗
 * smoothstep(3.0, 7.0) × 幼秆 ageT 窗 smoothstep(0.30, 0.55)） */
const basePurpleGateJS = (nodeN: number, ageT: number): number =>
  (1 - smoothstepJS(3.0, 7.0, nodeN)) * (1 - smoothstepJS(0.30, 0.55, ageT));

/** 白粉带状近节窗 JS 镜像（1 − smoothstep(0.045, 0.15, 节距)——带内 1 / 带外 0） */
const powderBandJS = (ringNear: number): number => 1 - smoothstepJS(0.045, 0.15, ringNear);

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('culm/canopy 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createPropinquaCulmMaterial()),
      track(createPropinquaCulmMaterial('high', 'powder')),
      track(createPropinquaLeafCardMaterial()),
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
    const culm = track(createPropinquaCulmMaterial());
    const leaf = track(createPropinquaLeafCardMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 实例相位 + aBend/aLeafRand 3a 烘焙——两尺度〔位 6 沿承〕悬臂 + 细颤）', () => {
  it('aSeed/aBend/aLeafRand 三 attribute 顶点声明（F3——零新增 attribute 名，miscanthus:442-444 全族先例同构）；实例 hash fract(sin(...))（缺省 0 → 常数相位）；零除 aSeed；零 fract-on-position；卡 jitter = (aSeed + aLeafRand) 共享 hash', () => {
    const leaf = assemble(track(createPropinquaLeafCardMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(leaf.vertexShader).toContain(decl); // F3 三 attribute 并存
    }
    expect(leaf.vertexShader).toContain('fract(sin(aSeed * 111.217 + 7.9) * 43758.5453)'); // 实例个体相位 hash（与先例相位流 moso 103.717 / nigra 107.317 / multiplex 109.317 去相关）
    expect(leaf.vertexShader).toContain('float ppqJitV = fract(sin((aSeed + aLeafRand) * 95.417 + 4.1) * 43758.5453);'); // 卡 jitter 共享 hash（aSeed 实例偏移 + aLeafRand 3a 烘焙 per-card posHash）
    expect(leaf.vertexShader).not.toMatch(/fract\(\s*sin\([^)]*position/); // 零 fract-on-position（撕裂防线）
    expect(leaf.vertexShader + leaf.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('尺度① 秆级低频大挠度悬臂：0.31Hz × 0.085m 顶（沿族语义值不外推——位 6 幅度域无专项来源；秆径 2–4cm 偏柔读向由几何侧静态弯垂带 0.44–0.62 承载）× aBend 烘焙模态 × smoothstep 梢段门控（不复合平方防 arc⁴ 过阻尼）+ 中密散生空间波（波长 ~5.0m——x 1.05/z 0.69 秆距 ≈0.59m/丛径 2.2m 适配）+ 沿秆滞后 0.25 rad/m（= 0.14×12.5/7.0 归一秆高——全秆滞后恒量 1.75 rad）；静止弯垂归几何侧（纯风致零均值摆——无静态弯项）', () => {
    const culm = assemble(track(createPropinquaCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.vertexShader).toContain('float ppqGate = smoothstep(0.05, 0.85, ppqH);'); // 梢段响应集中门控
    expect(culm.vertexShader).toContain('float ppqCane = aBend * ppqGate * 0.085 * sin(uTime * 1.95 + ppqCanePh);'); // 悬臂大挠度主成分（aBend 直乘——沿族语义值）
    expect(culm.vertexShader).not.toContain('aBend * ppqH * ppqH'); // 不复合平方（烘焙模态已含——过阻尼防线）
    expect(culm.vertexShader).toContain(`float ppqCanePh = ppqPhase * 6.28318 + position.x * 1.05 + position.z * 0.69 + position.y * ${fmtT(0.14 * (12.5 / 7.0))};`); // 中密散生空间波 + 归一秆高沿秆滞后（0.25）
    expect(culm.vertexShader).not.toContain('tipDroop'); // 静止弯垂归几何侧 tipDroop 偏柔带（0.44–0.62 profile 承载）——材质零静态弯项
  });

  it('尺度② 叶簇高频细颤：19–25 rad/s × ≤5mm（轻小披针叶簇高频端）；树高锚 7.0m 同源（×0.14286）双向断言 ↔ profile slot-0 heightDomain 域中值 + 沿秆位置波 3.39286（= 1.9×12.5/7.0 归一秆高同则）', () => {
    const leaf = assemble(track(createPropinquaLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.vertexShader).toContain('float ppqFlutW = 19.0 + 6.0 * ppqJitV;'); // 19–25 rad/s（per-card hash 变奏）
    expect(leaf.vertexShader).toContain('aBend * 0.005 * sin(uTime * ppqFlutW'); // ≤5mm × aBend 卡位权重
    expect(leaf.vertexShader).toContain(`position.y * ${fmtT(1.9 * (12.5 / 7.0))}`); // 细颤沿秆位置波归一秆高（3.39286）
    // 树高锚双向断言（conifer #8 同源口径红线；偏差谱系第四数据点归族门复核位）
    expect(leaf.vertexShader).toContain(`position.y * ${(1 / PROPINQUA_TREE_HEIGHT).toFixed(5)}`); // GLSL 含锚倒数派生字面量（toFixed(5) 与材质侧注入同式）
    expect((1 / 7.0).toFixed(5)).toBe('0.14286'); // 五位小数（材质注入格式）
    expect(PROPINQUA_TREE_HEIGHT).toBe(PROPINQUA_SLOT0_PROFILE.heightDomain[0] + PROPINQUA_SLOT0_PROFILE.heightDomain[1] / 2); // JS 锚 = profile 域中值同源直读（禁另设锚常数）
    expect(PROPINQUA_TREE_HEIGHT).toBeCloseTo(7.0, 6); // 锚漂移检测锁（单侧改域即红）
  });

  it('culm/canopy 风动同公式（同串出现）——秆卡不同摆撕裂穿防范', () => {
    const culm = assemble(track(createPropinquaCulmMaterial()), THREE.ShaderLib.physical);
    const leaf = assemble(track(createPropinquaLeafCardMaterial()), THREE.ShaderLib.physical);
    const windCore = 'float ppqCane = aBend * ppqGate * 0.085 * sin(uTime * 1.95 + ppqCanePh);';
    expect(culm.vertexShader).toContain(windCore);
    expect(leaf.vertexShader).toContain(windCore);
  });

  it('风动三档两卡同源：三档 + 两卡顶点 GLSL 与 High 逐字一致（档间/卡间风相位一致 = 身份一致）', () => {
    const base = assemble(track(createPropinquaCulmMaterial()), THREE.ShaderLib.physical).vertexShader;
    const leafBase = assemble(track(createPropinquaLeafCardMaterial()), THREE.ShaderLib.physical).vertexShader;
    for (const level of ['mid', 'low', 'canopy', 2, 'weird'] as const) {
      expect(assemble(track(createPropinquaCulmMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(base);
      expect(assemble(track(createPropinquaLeafCardMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(leafBase);
    }
    expect(assemble(track(createPropinquaCulmMaterial('high', 'powder')), THREE.ShaderLib.physical).vertexShader).toBe(base); // preset 不动风动（powder = 纯色层路由）
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createPropinquaCulmMaterial()),
      track(createPropinquaCulmMaterial('high', 'powder')),
      track(createPropinquaLeafCardMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

describe('卡 uv 契约与深度材质（F2 冻结：秆管域 ⊂ [0,1) ∥ 卡域 ⊂ [2,3)，判别阈值 1.5——本地常量与 3a 导出双锁〔3a 会话内并行落地，本会话补齐——nigra F2 先例同款〕）', () => {
  it('F2 几何导出锁：PROPINQUA_UV_DOMAIN_THRESHOLD = 1.5 = 本地域门字面 + 卡域窗口 0.97 = vTip − vBase + 域分隔不变量（culm.vTip < 1.5 < cluster.vBase）+ 卡心居中 + 长度折算（宽/长中值 1.55 倒数）', () => {
    expect(PROPINQUA_UV_DOMAIN_THRESHOLD).toBe(1.5); // 3a 单源导出
    const depth = assemble(track(createPropinquaCardDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (ppqUv.y >= 1.5) {'); // 3b 本地域门字面同值（双锁）
    expect(PROPINQUA_CARD_V_DOMAINS.cluster.vTip - PROPINQUA_CARD_V_DOMAINS.cluster.vBase).toBeCloseTo(0.97, 10); // 卡域归一窗口 = 3a 导出域宽（双锁）
    expect(PROPINQUA_CARD_V_DOMAINS.cluster.vBase).toBe(2.0); // ⊂ [2,3)
    expect(PROPINQUA_CARD_V_DOMAINS.culm.vTip).toBeLessThan(PROPINQUA_UV_DOMAIN_THRESHOLD); // 域分隔不变量：秆域上界 < 阈值
    expect(PROPINQUA_UV_DOMAIN_THRESHOLD).toBeLessThan(PROPINQUA_CARD_V_DOMAINS.cluster.vBase); // 阈值 < 卡域下界
    const leaf = assemble(track(createPropinquaLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.fragmentShader).toContain(`clamp((ppqUv.y - 2.0) / ${fmtT(0.97)}, 0.001, 0.999)`); // 卡域归一窗口（顶边 0.03 安全边）
    expect(leaf.fragmentShader).toContain('float ppqS = ppqUv.x - 0.5;'); // 卡心居中（族规范）
    expect(leaf.fragmentShader).toContain(`float ppqX = ppqS / ${fmtT(CARD_WL)};`); // 长度单位折算（宽/长中值倒数）
    expect(CARD_WL).toBeCloseTo(1 / 1.55, 5); // profile 域中值对账（leafCardAspect [1.3, 1.8] 中值 1.55）
  });

  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；culm FrontSide 闭合实体；深度 RGBADepthPacking + alphaTest 0.5 + 守卫初值（X4000 口径）', () => {
    const leaf = track(createPropinquaLeafCardMaterial());
    expect(leaf.alphaTest).toBe(0.5);
    expect(leaf.alphaToCoverage).toBe(true);
    expect(leaf.side).toBe(THREE.DoubleSide);
    expect(leaf.defines?.USE_UV).toBe('');
    const culm = track(createPropinquaCulmMaterial());
    expect(culm.side).toBe(THREE.FrontSide); // 秆管闭合实体
    expect(culm.alphaTest).toBe(0); // 无裁切
    const depth = track(createPropinquaCardDepthMaterial());
    expect(depth).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(depth.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(depth.alphaTest).toBe(0.5);
    expect(depth.defines?.USE_UV).toBe('');
    const shader = assemble(depth, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('float ppqD = 1.0;'); // 守卫初值（单返回——未初始化读绝不 < alphaTest 误裁影）
  });

  it('单一来源：propinquaLeafAlpha 表面/深度函数全文逐字相等（档内同步）+ 三变体互异 + **SDF 跨 preset 逐字恒同**（powder = 纯 ageT 重映射色层）+ 深度 jitter 与表面共享表达式（影/表面叶形一致前提）', () => {
    const leafHigh = assemble(track(createPropinquaLeafCardMaterial()), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createPropinquaCardDepthMaterial()), THREE.ShaderLib.depth);
    expect(leafSdfOf(leafHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // High 同源
    for (const level of ['mid', 'low'] as const) {
      const surface = assemble(track(createPropinquaLeafCardMaterial(level)), THREE.ShaderLib.physical);
      const depth = assemble(track(createPropinquaCardDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depth.fragmentShader)); // 档内同源
    }
    expect(leafSdfOf(assemble(track(createPropinquaLeafCardMaterial('mid')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(leafHigh.fragmentShader)); // High 3 叶带弧 / Mid 3 叶去弧互异（程序瘦身）
    expect(leafSdfOf(assemble(track(createPropinquaLeafCardMaterial('low')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(assemble(track(createPropinquaLeafCardMaterial('mid')), THREE.ShaderLib.physical).fragmentShader)); // Mid 3 叶 / Low 团互异
    // preset 不进 canopy/depth（工厂无 preset 路由——两卡共享的结构性保证；件名 = 3a 入口消费名）
    const bundleA = createPropinquaMaterials(PROPINQUA_SLOT0_PROFILE, 'high', 'default');
    const bundleB = createPropinquaMaterials(PROPINQUA_SLOT0_PROFILE, 'high', 'powder');
    const leafA = assemble(track(bundleA.canopy), THREE.ShaderLib.physical);
    const leafB = assemble(track(bundleB.canopy), THREE.ShaderLib.physical);
    expect(leafA.fragmentShader).toBe(leafB.fragmentShader); // 双卡 canopy 逐字恒等
    expect(leafA.vertexShader).toBe(leafB.vertexShader);
    const depthA = assemble(track(bundleA.canopyDepth), THREE.ShaderLib.depth);
    const depthB = assemble(track(bundleB.canopyDepth), THREE.ShaderLib.depth);
    expect(depthA.fragmentShader).toBe(depthB.fragmentShader); // 双卡 depth 逐字恒等（深度色无关——Runtime 跨卡共享一份）
    // 深度顶点 jitter 与表面 PROPINQUA_WIND 共享表达式逐字一致（aSeed + aLeafRand 同源 hash——SDF alpha 逐位一致前提）
    const jitExpr = 'fract(sin((aSeed + aLeafRand) * 95.417 + 4.1) * 43758.5453)';
    expect(assemble(track(createPropinquaCardDepthMaterial()), THREE.ShaderLib.depth).vertexShader)
      .toContain(`vPropinquaJit = ${jitExpr};`);
    expect(assemble(track(createPropinquaLeafCardMaterial()), THREE.ShaderLib.physical).vertexShader)
      .toContain(`float ppqJitV = ${jitExpr};`); // 同表达式双消费（表面 jitter 源 = 深度 jitter 源）
  });

  it('深度材质纪律：风动不进 depth（uTime 零消费）+ 零噪声库 + aSeed/aLeafRand 声明（缺省 0 安全路径——无除法）', () => {
    const shader = assemble(track(createPropinquaCardDepthMaterial()), THREE.ShaderLib.depth);
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（SOP §1.4）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
    expect(shader.vertexShader).toContain('attribute float aSeed;'); // jitter 同源（缺省 0 → 常数相位）
    expect(shader.vertexShader).toContain('attribute float aLeafRand;'); // 3a 烘焙 per-card jitter 宿主
  });
});

describe('竹叶 SDF——披针簇生聚合卡（3 叶谱：nigra 逐字同判）+ 叶域门 mix 红线 + 亚像素退化门', () => {
  it('结构字面量：簇生点放射（ppqNode 近卡基 + 主 90° / 左 148° / 右 32° 扇）+ **3 叶循环无第四叶分支**（在场 ∈ [2,3]——Spec「末级小枝具 2 或 3 叶」Verified 直句谱）+ 单叶披针轮廓（aspect 4.7–10.5 换算锚带内逐叶〔族内最大叶〕+ pow(tl,0.92) 峰位基偏 + 尖半指数 0.72 长渐尖 + 基半 1.55 窄基快展）+ 存在门（左右 88%）+ 叶内弧（High only）+ 坡宽 0.012', () => {
    const { fragmentShader } = assemble(track(createPropinquaLeafCardMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('vec2 ppqNode = vec2((ppqJit - 0.5) * 0.10, 0.16 + 0.05 * sin(ppqJit * 5.3 + 1.1));'); // 簇生点
    expect(sdf).toContain('float ppqPh = 1.5708 + (ppqJit - 0.5) * 0.50;'); // 主叶 90°±14°
    expect(sdf).toContain('ppqPh = 2.5830 + (0.5 - ppqJit) * 0.44;'); // 左叶 148°
    expect(sdf).toContain('ppqPh = 0.5585 + (ppqJit - 0.5) * 0.44;'); // 右叶 32°
    expect(sdf).toContain('for (int ppqI = 0; ppqI < 3; ppqI++) {'); // 3 叶循环（2–3 谱收紧）
    expect(sdf).not.toContain('ppqSel > 2.5'); // 无第四叶分支（moso High 4 叶谱不复制——结构性收紧）
    expect(sdf).toContain(`float ppqAsp = mix(${fmtT(LEAF_ASP_LO)}, ${fmtT(LEAF_ASP_HI)}, 0.5 + 0.5 * sin(ppqJit * 6.28318 + ppqSel * 2.399));`); // 单叶 aspect 换算锚带内逐叶
    expect(sdf).toContain('mix(1.55, 0.72, smoothstep(0.0, 0.55, ppqTl))'); // 基半 1.55 / 尖半 0.72（先端长渐尖）
    expect(sdf).toContain('pow(clamp(ppqTl, 0.0, 1.0), 0.92)'); // 峰位基偏 warp
    expect(sdf).toContain('step(0.12, 0.5 + 0.5 * sin(ppqJit * 12.90'); // 左右叶 88% 存在门
    expect(sdf).toContain('ppqAcross += ppqCurve * ppqTl * ppqTl;'); // 叶内弧（High）
    expect(sdf).toContain('return ppqSolid(clamp(ppqEdge / ppqAa + 0.5, 0.0, 1.0), ppqRead);'); // 坡宽 0.012（细披针口径）
    const mid = leafSdfOf(assemble(track(createPropinquaLeafCardMaterial('mid')), THREE.ShaderLib.physical).fragmentShader);
    expect(mid).not.toContain('ppqCurve'); // Mid 去叶内弧（程序瘦身）
    const low = leafSdfOf(assemble(track(createPropinquaLeafCardMaterial('low')), THREE.ShaderLib.physical).fragmentShader);
    expect(low).toContain('length(vec2(ppqX / 0.50, (ppqT - 0.46) / 0.44))'); // Low 椭圆团
    expect(low).toContain('ppqDip'); // 簇生点侧微缺
  });

  it('叶域门 mix 红线：e = mix(−1, hw−|across|, 域门)——乘法 step 域外零化（整卡实心板缺陷）禁用（字面 + 镜像双锁）', () => {
    const { fragmentShader } = assemble(track(createPropinquaLeafCardMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('float ppqInL = step(0.0, ppqTl) * step(ppqTl, 1.0) * ppqEx;'); // 叶域门（tl ∈ [0,1] × 存在门）
    expect(sdf).toContain('float ppqE = mix(-1.0, ppqHw - abs(ppqAcross), ppqInL);'); // mix 形式（域外恒 −1）
    expect(sdf).not.toContain('ppqHw - abs(ppqAcross)) * step'); // 乘法形式禁用（域外零化 → max 后整卡 edge=0 → alpha 恒 0.5 实心板）
    // 镜像：远离叶轴的点 alpha < 0.5（非实心板——修复前全域 0.5）
    expect(propinquaLeafAlphaJS(0.5, 2.2, 0.11)).toBeLessThan(0.5);
    expect(propinquaLeafAlphaJS(0.2, 2.5, 0.37)).toBeLessThan(0.5);
    expect(propinquaLeafAlphaJS(0.8, 2.35, 0.62)).toBeLessThan(0.5);
  });

  it('导数感知亚像素退化门（juniperus ⑥ 直承）：门带 (0.9, 2.0) 叶全宽 px（输入 0.048——族内最大叶单叶全宽 0.024–0.077 带中值上段，较 nigra 0.045 宽门更早开）+ H1 胶囊簇团收敛 + H3 AA 坡宽导数化 + H3b ppqSolid 剪影厚度保持；fwidth = WebGL2 内建（表面/深度两 pass 通用）', () => {
    const { fragmentShader } = assemble(track(createPropinquaLeafCardMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('float ppqLeafPx = 0.048 / max(fwidth(ppqUv.x), 1e-4);'); // 叶全宽 px 门输入
    expect(sdf).toContain('float ppqRead = smoothstep(0.9, 2.0, ppqLeafPx);'); // 门带（近景 ≥2px 原值）
    expect(sdf).toContain('ppqHw = mix(ppqHw, 0.055, (1.0 - ppqRead) * 0.9);'); // H1 簇团收敛
    expect(sdf).toContain('float ppqAa = max(0.012, fwidth(ppqEdge) * (1.0 - ppqRead));'); // H3 AA 导数化
    expect(sdf).toContain('float ppqSolid(float ppqA0, float ppqRead0) {'); // H3b 剪影厚度保持（juniperus 同式）
    expect(sdf).toContain('clamp((ppqA0 + (1.0 - ppqRead0) * 0.19 - 0.25) / 0.24, 0.0, 1.0)'); // solidify 重映射常数
    expect(assemble(track(createPropinquaCardDepthMaterial()), THREE.ShaderLib.depth).fragmentShader).toContain('smoothstep(0.9, 2.0, ppqLeafPx)'); // 门作用于表面/深度同串
  });

  it('JS 镜像：在场叶数谱结构性 ∈ [2, 3]（Spec「末级小枝具 2 或 3 叶」直句——左右门近反相 3.2 rad ≈ π ⇒ 不同时缺席 min=2；主叶恒在 / 3 叶卡多数；**结构性无 4 叶卡**〔vs moso 2–4 谱——nigra 逐字同判〕）+ **单叶 aspect 恒 ∈ [4.7, 10.5] 换算锚带锁**（最大全宽 = L/A）+ 逐 jit 排布差异（卡间非复制）', () => {
    let sum = 0;
    let minN = 99;
    let maxN = 0;
    let threeLeaf = 0;
    const N = 20000;
    for (let i = 0; i < N; i++) {
      const jit = fract(i * 0.61803);
      const n = leafCountJS(jit);
      sum += n;
      minN = Math.min(minN, n);
      maxN = Math.max(maxN, n);
      if (n === 3) threeLeaf++;
    }
    expect(minN).toBe(2); // min = 2（左右门近反相——单叶卡结构性不存在；Spec 谱 [2,3] 下界）
    expect(maxN).toBe(3); // max = 3（上限收紧——**4 叶卡结构性不存在**）
    expect(sum / N, '叶数均值带（主恒在 + 左右各 88%）').toBeGreaterThan(2.5);
    expect(sum / N).toBeLessThan(3.05);
    expect(threeLeaf / N).toBeGreaterThan(0.5); // 3 叶卡多数（两门独立 88%）
    // 单叶 aspect 带锁（Spec §2 换算 Inferred——SDF 内单叶轮廓锚；族内最大叶）
    for (let i = 0; i < 500; i++) {
      const jit = fract(i * 0.38197);
      for (let leafI = 0; leafI < 3; leafI++) {
        const asp = leafAspectJS(jit, leafI);
        expect(asp, `jit=${jit} leaf=${leafI}`).toBeGreaterThanOrEqual(LEAF_ASP_LO - 1e-9);
        expect(asp).toBeLessThanOrEqual(LEAF_ASP_HI + 1e-9);
      }
    }
    expect(LEAF_ASP_LO).toBeLessThan(5.8); // 下限低于 nigra 5.8——族内最大叶（宽上限 2cm → 单叶更宽）
    // 逐 jit 排布差异（相邻卡叶形不同——per-card hash 非复制）
    let diff = 0;
    for (let i = 0; i < 200; i++) {
      const u = 0.2 + (i % 20) * 0.03;
      const v = 2.0 + 0.1 + Math.floor(i / 20) * 0.04;
      if ((propinquaLeafAlphaJS(u, v, 0.11) >= 0.5 ? 1 : 0) !== (propinquaLeafAlphaJS(u, v, 0.57) >= 0.5 ? 1 : 0)) diff++;
    }
    expect(diff).toBeGreaterThan(5); // 卡间排布差异有效
  });

  it('JS 镜像：填充率疏卡带（High 0.004–0.06——3 叶谱 × aspect 4.7–10.5 宽披针的结构性结果：单卡绿量由枝盘卡数量承载 + 亚像素门中距收敛）+ Mid 程序瘦身近恒（|mid−high| < high×0.35——去弧非密度变体）+ Low 团远距密化（0.3–0.75）', () => {
    const fillOf = (variant: 'high' | 'mid' | 'low', jit: number): number => {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 90; i++) {
        for (let j = 0; j < 260; j++) {
          tot++;
          if (propinquaLeafAlphaJS((i + 0.5) / 90, 2.0 + ((j + 0.5) / 260) * 0.97, jit, variant) >= 0.5) fill++;
        }
      }
      return fill / tot;
    };
    for (const jit of [0.11, 0.37, 0.62, 0.88]) {
      const high = fillOf('high', jit);
      const mid = fillOf('mid', jit);
      const low = fillOf('low', jit);
      expect(high, `jit=${jit} 疏卡带下沿`).toBeGreaterThan(0.004);
      expect(high, `jit=${jit} 疏卡带上沿`).toBeLessThan(0.06); // 实心板缺陷防线（3 叶宽披针带——族内最大叶较 nigra 上沿放宽）
      expect(Math.abs(mid - high), `jit=${jit} Mid 近恒带`).toBeLessThan(high * 0.35); // Mid = 程序瘦身（去弧）非密度变体
      expect(low, `jit=${jit} Low 团密化 >> High`).toBeGreaterThan(high * 4); // 团剪影远距密化
      expect(low).toBeGreaterThan(0.3);
      expect(low).toBeLessThan(0.75);
    }
  });

  it('两面色：gl_FrontFacing 路由 leafUpper 翠绿鲜亮 ↔ leafLower 淡绿（「叶片为细长披针形，翠绿鲜亮」[6] + 两面异色工程沿族先例〔Spec §5 Unknown 记档〕）+ 背面微糙 +0.05 + 薄叶微泽 roughness 0.48', () => {
    const leaf = track(createPropinquaLeafCardMaterial());
    const shader = assemble(leaf, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain(`mix(${v3T(PROPINQUA_LEAF_UPPER_COLOR)}, ${v3T(PROPINQUA_LEAF_LOWER_COLOR)}, 1.0 - float(gl_FrontFacing))`); // 两面异色双锚路由
    expect(shader.fragmentShader).toContain('(1.0 - float(gl_FrontFacing)) * 0.05'); // 背面微糙
    expect(leaf.roughness).toBe(0.48); // 薄叶微泽档
    expect(leaf.metalness).toBe(0);
    expect(leaf.map).toBeNull(); // 零贴图（D13）
  });

  it('absence：零齿载波（竹叶缘齿无源不编造）+ 零中脉线 + 他资产齿/裂载波不串种', () => {
    const { fragmentShader } = assemble(track(createPropinquaLeafCardMaterial()), THREE.ShaderLib.physical);
    for (const gone of ['ppqTooth', 'ppqSerr', 'ppqCren', 'ppqVein', 'ppqMidrib']) {
      expect(fragmentShader, `竹叶 absence：不应含 ${gone}`).not.toContain(gone);
    }
    for (const gone of ['65.97', '69.12', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27', '37.70', '31.42', '34.56', '40.84', '53.41']) {
      expect(fragmentShader, `不应含他资产齿/裂/波载波 ${gone}`).not.toContain(gone);
    }
  });
});

describe('秆材质——弱谱两点 lerp + powder 幼相特化 + 白粉带状/基部暗紫双门控 + 近等高双环（幼相双特征身份承重）', () => {
  it('节相位反解字面：internode 曲线组 profile 直读注入（base 0.18 / mid 1.75 / tip 0.50 / peak 0.55——刚竹属通性同属外推零偏离 + nodeCount 34〔预算工程定档——20cm Verified 反推自然值 52–61 撞带记档归族门〕）+ n(1) = 34 恒等式 + **节相位跨档恒注入**（Low 亦在——白粉带状/基部暗紫龄相低段属性跨档消费〔vs nigra Low 去节相位差异记档〕）+ JS 镜像（基密段前 5% 已过 >4 节 / 单调递增 / 峰位 n(0.55) ∈ (21, 23)）', () => {
    const culm = assemble(track(createPropinquaCulmMaterial()), THREE.ShaderLib.physical);
    const it = PROPINQUA_SLOT0_PROFILE.internode;
    const a1 = (it.internodeMidRatio - it.internodeBaseRatio) / it.internodePeakPos;
    const a2 = (it.internodeTipRatio - it.internodeMidRatio) / (1 - it.internodePeakPos);
    expect(culm.fragmentShader).toContain(`float ppqA1 = ${fmtT(a1)};`); // 曲线组 profile 直读（槽间恒等合法字面量）
    expect(culm.fragmentShader).toContain(`float ppqA2 = ${fmtT(a2)};`);
    expect(culm.fragmentShader).toContain('float ppqP = 0.55;');
    expect(culm.fragmentShader).toContain(`return ${PROPINQUA_SLOT0_PROFILE.nodeCount.toFixed(1)} * ppqPhi / ppqPhiTot;`); // n(1) = 34（A5 归一不变量材质侧镜像）
    const low = assemble(track(createPropinquaCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).toContain('propinquaNodeNum(vUv.y)'); // 节相位跨档恒注入（龄相低段属性消费面——族内差异断言）
    // JS 镜像
    expect(propinquaNodeNumJS(1.0)).toBeCloseTo(34, 6); // n(1) 恒等
    expect(propinquaNodeNumJS(0.05)).toBeGreaterThan(4); // 基密段（前 5% 高度 ~5–6 节——34 节 × 族同曲线比例）
    expect(propinquaNodeNumJS(0.55)).toBeGreaterThan(21); // 峰位节号带
    expect(propinquaNodeNumJS(0.55)).toBeLessThan(23);
    let prev = -1;
    for (let j = 0; j <= 200; j++) {
      const n = propinquaNodeNumJS(j / 200);
      expect(n, `单调 t=${j / 200}`).toBeGreaterThan(prev);
      prev = n;
    }
  });

  it('弱谱两点 lerp：幼端白粉绿 ↔ 老端浅绿黄绿（两端恒 G 主相 = 弱谱定性——multiplex 弱谱同档非 nigra 四点谱）+ per-culm ageT 直读单源（零 uAgeMix uniform）+ 键不随 profile 漂移', () => {
    const culm = assemble(track(createPropinquaCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.vertexShader).toContain('vPropinquaAgeT = aLeafRand;'); // 管组 ageT 透传（3a 烘焙单源）
    expect(culm.fragmentShader).toContain(`vec3 ppqCulm = mix(${v3T(PROPINQUA_CULM_YOUNG_COLOR)}, ${v3T(PROPINQUA_CULM_OLD_COLOR)}, ppqAgeT);`); // 弱谱两点 lerp 主句
    expect(culm.fragmentShader).not.toContain('uAgeMix'); // 谱宽归几何烘焙（Step 2 设计②单源——材质侧通道废除）
    expect(culm.fragmentShader).not.toContain('ppqStageS2'); // 无 nigra 四点谱分段端点（弱谱两点型）
    expect(culm.fragmentShader).not.toContain('else if (ppqAgeT'); // 无分段插值分支（两点 lerp 单式）
    expect(materialUniformsOf(track(createPropinquaCulmMaterial())).uAgeMix).toBeUndefined();
    const slot0 = track(createPropinquaCulmMaterial('high', 'default', PROPINQUA_SLOT0_PROFILE));
    const slot5 = track(createPropinquaCulmMaterial('high', 'default', PROPINQUA_SHAPE_PROFILES[5]));
    expect(slot0.customProgramCacheKey()).toBe(slot5.customProgramCacheKey()); // 键不随 profile 漂移（F4——槽差异全在 attribute/几何侧）
  });

  it('弱谱端点色差幅度链位：两端恒 G 主相（色相轴不换——弱谱定性）+ 谱端欧氏距离 < 55（moso/multiplex 弱谱同带——无 nigra 紫黑相换轴大变）+ 基部暗紫键通道序（B > R > G——R≈B 高于 G 暗紫带绿）', () => {
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const [yr, yg, yb] = rgb(PROPINQUA_CULM_YOUNG_COLOR);
    const [or_, og, ob] = rgb(PROPINQUA_CULM_OLD_COLOR);
    expect(yg).toBeGreaterThan(yr); // 幼端 G 主相（(95,140,85)——G−R = 45 鲜绿工程锚）
    expect(yg).toBeGreaterThan(yb);
    expect(yg - yr).toBe(45); // 幼端鲜绿（照片「幼秆鲜亮青绿」判读工程锚——明度高于族内绿对）
    expect(og).toBeGreaterThan(or_); // 老端 G 主相（色相轴不换 = 弱谱定性）
    expect(og).toBeGreaterThan(ob);
    expect(og - or_).toBe(20); // 老端浅绿黄绿偏黄亮（(140,160,90)）
    const dist = Math.hypot(or_ - yr, og - yg, ob - yb);
    expect(dist).toBeGreaterThan(30); // 谱端可辨（非同色）
    expect(dist).toBeLessThan(55); // 弱谱小档（moso ≈45.9 / multiplex ≈47.2 同带——远小于色相换轴型）
    const [pr, pg, pb] = rgb(PROPINQUA_CULM_BASE_PURPLE_COLOR);
    expect(pb).toBeGreaterThan(pr); // 暗紫带绿通道序 B > R（(78,70,83)——R≈B）
    expect(pr).toBeGreaterThan(pg); // R 高于 G（带绿暗紫）
  });

  it('powder 卡 ageT 分布重映射（零几何差分纯色层路由——位 2）：mix(0.0, 0.40, ageT) 压分布至幼龄主导段〔**方向与 nigra mature mix(0.58,1.0) 成熟端相反** = 幼相特化〕+ JS 镜像（重映射上界 0.40；白粉权重 pow(1−ageT,2.4) ≥ 0.294 全丛覆盖；基部暗紫 ageT 门 ≥ 0.648 常开——「幼秆白粉特化相」直句谱）+ default 直读', () => {
    const def = assemble(track(createPropinquaCulmMaterial('high', 'default')), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('float ppqAgeT = clamp(vPropinquaAgeT, 0.0, 1.0);'); // default 直读（常态混龄三调）
    const powder = assemble(track(createPropinquaCulmMaterial('high', 'powder')), THREE.ShaderLib.physical);
    expect(powder.fragmentShader).toContain('float ppqAgeT = clamp(mix(0.0, 0.40, clamp(vPropinquaAgeT, 0.0, 1.0)), 0.0, 1.0);'); // powder 重映射字面（幼龄主导）
    // JS 镜像：幼龄主导分布
    expect(powderAgeTJS(1.0)).toBeCloseTo(0.40, 10); // 重映射上界（最老秆仍 ∈ 幼龄段）
    expect(powderAgeTJS(0.0)).toBe(0.0);
    expect(Math.pow(1 - powderAgeTJS(1.0), 2.4)).toBeGreaterThan(0.29); // 全丛白粉权重下界（幼相白粉覆盖——powder 特化相）
    expect(Math.pow(1 - powderAgeTJS(1.0), 2.4)).toBeLessThan(0.30);
    expect(basePurpleGateJS(2, powderAgeTJS(1.0))).toBeGreaterThan(0.64); // 基部暗紫 ageT 门常开（≥ 0.648——重映射的结构性结果）
    expect(basePurpleGateJS(2, powderAgeTJS(1.0))).toBeLessThan(0.66);
    // 差异仅 ageT 路由段 + 幅度档段：两卡顶点 GLSL 全等 + 弱谱/环带/节间段逐字一致（powder ≠ 几何二态）
    expect(def.vertexShader).toBe(powder.vertexShader); // 顶点（风动）全等
    for (const same of [
      `vec3 ppqCulm = mix(${v3T(PROPINQUA_CULM_YOUNG_COLOR)}, ${v3T(PROPINQUA_CULM_OLD_COLOR)}, ppqAgeT);`,
      'float ppqBaseGate = (1.0 - smoothstep(3.0, 7.0, ppqNodeN)) * (1.0 - smoothstep(0.30, 0.55, ppqAgeT));',
      'float ppqBand = 1.0 - smoothstep(0.045, 0.15, ppqRingNear);',
      'float ppqRingAmp = 0.55 + 0.45 * ppqBranchG;',
      'sin(floor(ppqNodeN) * 2.399',
    ]) {
      expect(def.fragmentShader).toContain(same); // 弱谱/双门控/环带/节间段两卡逐字一致
      expect(powder.fragmentShader).toContain(same);
    }
  });

  it('幼秆白粉 = ageT 低段属性 × 带状近节窗（位 2 ①——非 preset 色层路由，两卡共用同段）：pow(1−ageT, 2.4) 权重 × (0.35 基底 + 0.65×带) 混合谱向 culmPowder + roughness 粉面微糙 +0.08 + 幅度档（default 0.16 微白 ∥ powder 0.42 强化——**< moso powder 0.58 定档**〔单特征 vs 厚白粉+柔毛双特征，位 2 ③〕）', () => {
    const culm = assemble(track(createPropinquaCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.fragmentShader).toContain('float ppqPowderW = pow(1.0 - ppqAgeT, 2.4);'); // 白粉权重（ageT 低段属性）
    expect(culm.fragmentShader).toContain('float ppqBand = 1.0 - smoothstep(0.045, 0.15, ppqRingNear);'); // 带状近节窗（节下白环带 [13]——节距归一）
    expect(culm.fragmentShader).toContain('ppqPowderW * (0.35 + 0.65 * ppqBand) * ppqPowderAmp'); // 带状集中近节 + 节间弥散弱粉混合谱（色锚 culmPowder 单源）
    expect(culm.fragmentShader).toContain(v3T(PROPINQUA_CULM_POWDER_COLOR)); // culmPowder 锚在位（GLSL 绝对赋值）
    expect(culm.fragmentShader).toContain('ppqPowderW * 0.08'); // 粉面微糙（roughness 注入）
    // 幅度档 preset 路由（powder 重映射 + 幅度上调双路承载）
    const def = assemble(track(createPropinquaCulmMaterial('high', 'default')), THREE.ShaderLib.physical);
    const powder = assemble(track(createPropinquaCulmMaterial('high', 'powder')), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('float ppqPowderAmp = 0.16;'); // default 微白弱档（常态混龄丛新竹少数相）
    expect(powder.fragmentShader).toContain('float ppqPowderAmp = 0.42;'); // powder 强化档
    expect(0.42).toBeLessThan(0.58); // < moso powder 定档（单特征弱于双特征——位 2 ③记档断言）
    // 白粉门 JS 镜像：带内满值 / 带间基底 0.35 / 老秆归零
    expect(powderBandJS(0.0)).toBeCloseTo(1.0, 10); // 节线处带满
    expect(powderBandJS(0.5)).toBe(0); // 节间中部带外（弥散弱粉 0.35 基底承载）
    expect(0.35 + 0.65 * powderBandJS(0.0)).toBeCloseTo(1.0, 10); // 带内混合谱上界
    expect(0.35 + 0.65 * powderBandJS(0.5)).toBeCloseTo(0.35, 10); // 带外混合谱基底
    expect(Math.pow(1 - 0.95, 2.4)).toBeLessThan(0.002); // 老秆段（ageT ≥ 0.95）白粉权重 < 0.2%（低段属性——pow 2.4 集中）
  });

  it('基部暗紫带绿双门控（**族内唯一键**——位 2 ①「ageT 低段 × 节位低段」：节号窗 smoothstep(3.0, 7.0)〔基部数节间〕× 幼秆 ageT 窗 smoothstep(0.30, 0.55)）+ 幅度档（default 0.35 弱读向 ∥ powder 0.55 增强）+ Low 档白粉带状/基部暗紫在位（龄相低段属性跨档恒在——「Low 龄相 only」含其低段属性）', () => {
    const culm = assemble(track(createPropinquaCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.fragmentShader).toContain('float ppqBaseGate = (1.0 - smoothstep(3.0, 7.0, ppqNodeN)) * (1.0 - smoothstep(0.30, 0.55, ppqAgeT));'); // 双门控主句
    expect(culm.fragmentShader).toContain(v3T(PROPINQUA_CULM_BASE_PURPLE_COLOR)); // 暗紫锚在位（GLSL 绝对赋值）
    expect(culm.fragmentShader).toContain('ppqBaseGate * ppqPurpleAmp'); // 幅度档消费
    const def = assemble(track(createPropinquaCulmMaterial('high', 'default')), THREE.ShaderLib.physical);
    const powder = assemble(track(createPropinquaCulmMaterial('high', 'powder')), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('float ppqPurpleAmp = 0.35;'); // default 弱读向
    expect(powder.fragmentShader).toContain('float ppqPurpleAmp = 0.55;'); // powder 增强档（位 2 ①「基部暗紫增强」）
    // JS 镜像：双门控语义
    expect(basePurpleGateJS(2, 0.1)).toBeCloseTo(1.0, 10); // 幼秆基部数节（双门全开）
    expect(basePurpleGateJS(20, 0.1)).toBe(0); // 上段节（节位门关）
    expect(basePurpleGateJS(2, 0.8)).toBe(0); // 老秆（ageT 门关）
    expect(basePurpleGateJS(5, 0.4)).toBeGreaterThan(0); // 过渡带部分读向
    // Low 档在位（龄相低段属性跨档恒在——vs nigra Low 去节相位的族内差异）
    const low = assemble(track(createPropinquaCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).toContain('ppqBaseGate'); // 基部暗紫 Low 在位
    expect(low.fragmentShader).toContain('ppqBand'); // 白粉带状 Low 在位
    expect(low.fragmentShader).not.toContain('ppqRing1'); // 但环带变量段 Low 去除（远距节律归几何秆列）
  });

  it('节环带：High 两道环**近等高微隆**（箨环 0.11 + 竿环 0.10 偏移 0.062——「竿环微隆起与箨环同高」Spec §4 Verified〔族内三档中位：moso 0.14/0.08 主从 ↔ 本种 ↔ nigra 0.12/0.11 均隆起〕）+ 枝盘段强/裸秆段弱门控（0.55+0.45×smoothstep(枝下高 0.45 过渡带)）+ 环宽 fwidth AA 化 + 逐节间微色 floor 阶梯 ±2%（× per-culm ageT hash——弱谱保守档）；Mid 单环；Low 去环带（节相位在位）', () => {
    const high = assemble(track(createPropinquaCulmMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('float ppqNodeN = propinquaNodeNum(vUv.y);'); // 节号 COLOR 段计算
    expect(high.fragmentShader).toContain('float ppqRing1 = 1.0 - smoothstep(ppqRingW, ppqRingW * 2.5, ppqRingNear);'); // 主环
    expect(high.fragmentShader).toContain('abs(ppqRingNear - 0.062)'); // 第二道环（竿环偏移）
    expect(high.fragmentShader).toContain('(0.11 * ppqRing1 - 0.10 * ppqRing2) * ppqRingAmp'); // 两环暗带近等高微隆（0.11/0.10）
    expect(Math.abs(0.11 - 0.10)).toBeLessThan(0.02); // 近等高档（两环同高 Verified——族内三档中位）
    expect(0.10).toBeLessThan(0.12); // 微隆起弱于 nigra 0.12/0.11（均隆起档）
    expect(high.fragmentShader).toContain('float ppqRingAmp = 0.55 + 0.45 * ppqBranchG;'); // 枝盘门控
    expect(high.fragmentShader).toContain('smoothstep(0.38, 0.52, vUv.y)'); // 枝下高域中值 0.45 过渡带（branchStart [0.40, 0.50] 直读）
    expect(high.fragmentShader).toContain('max(0.012, fwidth(ppqRingNear) * 0.8)'); // 环宽 AA 导数化
    expect(high.fragmentShader).toContain('sin(floor(ppqNodeN) * 2.399 + vPropinquaAgeT * 6.28318)'); // 节间微色（floor 阶梯 × ageT hash）
    expect(high.fragmentShader).toContain('ppqCulm *= 0.98 + 0.04 * ppqIntTint;'); // ±2% 弱谱保守档（vs moso ±2.5%）
    const mid = assemble(track(createPropinquaCulmMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('ppqRing1'); // Mid 单环保留
    expect(mid.fragmentShader).not.toContain('ppqRing2'); // Mid 去第二道环
    const low = assemble(track(createPropinquaCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('ppqRingW'); // Low 去环带变量段
    expect(low.fragmentShader).not.toContain('ppqRingAmp');
  });

  it('High 细节档：秆面微变 ±2%（弱谱保守档）+ 干基弱暗化（7.0m 锚等比带 0.17–0.67 = moso 0.024–0.096 m/m 换算）；Mid/Low 随档去 + 噪声库仅 High 注入（Mid/Low 零采样零库）+ absence（光滑无毛：零皮孔/沟脊/剥落/苔藓 + **零浅纵沟**——propinqua Spec 无沟槽记载不编造 + **零 moso/nigra/multiplex 串种**——复制改造零残留）', () => {
    const high = assemble(track(createPropinquaCulmMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('float ppqTone = facVnoise('); // 秆面微变
    expect(high.fragmentShader).toContain('vec3(0.98 + 0.04 * ppqTone)'); // ±2% 弱谱保守档（vs moso ±2.5%）
    expect(high.fragmentShader).toContain('smoothstep(0.17, 0.67, vTreePos.y)'); // 干基弱暗化（7.0m 锚等比带）
    expect((0.30 / 12.5) * 7.0).toBeCloseTo(0.168, 2); // 锚等比对账（moso 带下沿 × 7/12.5）
    expect((1.20 / 12.5) * 7.0).toBeCloseTo(0.672, 2); // 锚等比对账（上沿）
    const mid = assemble(track(createPropinquaCulmMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('ppqTone'); // Mid 去微变
    expect(count(mid.fragmentShader, 'facVnoise(')).toBe(0); // Mid 零噪声库（采样与定义双零）
    const low = assemble(track(createPropinquaCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(count(low.fragmentShader, 'facVnoise(')).toBe(0); // Low 零噪声库
    const leafLow = assemble(track(createPropinquaLeafCardMaterial('low')), THREE.ShaderLib.physical);
    const leafMid = assemble(track(createPropinquaLeafCardMaterial('mid')), THREE.ShaderLib.physical);
    expect(count(leafLow.fragmentShader, 'facVnoise(')).toBe(0); // canopy Mid/Low 零噪声库（叶团 High only）
    expect(count(leafMid.fragmentShader, 'facVnoise(')).toBe(0);
    for (const shader of [high, mid, low]) {
      for (const gone of ['ppqGroove', 'mosGroove', 'nigGroove', 'mulGroove', 'lenticel', 'ppqLent', 'furrow', 'Moss', 'barkPlate', '剥落']) {
        expect(shader.fragmentShader, `光滑表面 absence：不应含 ${gone}`).not.toContain(gone);
      }
      // 零族内他资产串种（复制改造零残留——变量/函数前缀全 ppq/propinqua；GLSL 串零族名）
      expect(shader.fragmentShader, '零 moso 标识残留').not.toContain('moso');
      expect(shader.fragmentShader, '零 nigra 标识残留').not.toContain('nigra');
      expect(shader.fragmentShader, '零 multiplex 标识残留').not.toContain('multiplex');
      expect(shader.fragmentShader).not.toContain('mosAgeT');
      expect(shader.fragmentShader).not.toContain('nigCulm');
      expect(shader.fragmentShader).not.toContain('mulJit');
    }
  });

  it('秆底参：roughness 0.42 竹皮光洁档（「光滑无毛」FRPS=FOC 双源 Verified——moso 同值档独立记档）+ FrontSide + 构造色 culmYoung 记账位 + 零贴图', () => {
    const culm = track(createPropinquaCulmMaterial());
    expect(culm.roughness).toBe(0.42);
    expect(culm.metalness).toBe(0);
    expect(culm.color.getHex()).toBe(PROPINQUA_CULM_YOUNG_COLOR); // 记账位（GLSL 域内弱谱 lerp 绝对赋色）
    expect(culm.map).toBeNull();
  });

  it('秆透射域：0.06 实心低透（绿秆微透光感——moso 同值档；vs nigra 0.04 紫黑花色苷高吸收值域链记档）+ 绿调透光色 + High/Mid 注入 / Low 去', () => {
    const culm = assemble(track(createPropinquaCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(culm.fragmentShader).toContain('vec3(0.34, 0.52, 0.26)'); // 绿调透光色
    expect(culm.fragmentShader).toContain('pow(ppqBackF, 3.0) * 0.06'); // 秆微透（绿秆档）
    expect(0.06).toBeGreaterThan(0.04); // > nigra 秆域（紫黑高吸收下移——本种绿秆回 moso 档记档）
    const low = assemble(track(createPropinquaCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透射
  });
});

describe('透射——叶域 0.30 草质带同值档（竹族叶位同值链 moso = nigra = multiplex = propinqua 0.30）', () => {
  it('canopy 透射 0.30 + NUM_DIR_LIGHTS 守卫 + 黄绿透光色 + jitter 变奏 + Low 去', () => {
    const leaf = assemble(track(createPropinquaLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(leaf.fragmentShader).toContain('directionalLights[0]');
    expect(leaf.fragmentShader).toContain('ppqCardAlpha * 0.30'); // 透射峰值（草质带同值档）
    expect(leaf.fragmentShader).toContain('vec3(0.46, 0.84, 0.32)'); // 黄绿透光
    const low = assemble(track(createPropinquaLeafCardMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透射
  });
});

describe('色锚单源（F1 冻结——PROPINQUA_PRESET_COLOR_ANCHORS 八键六消费值 import；GLSL 绝对赋值零手写 hex）', () => {
  it('六消费值逐位 = profile 冻结字面（culmYoung 0x5f8c55 / culmOld 0x8ca05a / culmPowder 0xc6cdb8 / culmBasePurple 0x4e4653 / leafUpper 0x4e8746 / leafLower 0x8fb384）+ materials 常量 ↔ ANCHORS 表恒等 + ANCHORS ↔ profile 秆色组双源恒等 + 轴值断言（幼端鲜绿 G−R=45 / 老端偏黄亮 G−R=20 / 暗紫 B>R>G / 叶翠绿鲜亮 G−R=57）+ **crown/crownPowder 零 GLSL 消费**（归 3c CROWN_PRESETS 双行）', () => {
    expect(PROPINQUA_CULM_YOUNG_COLOR).toBe(0x5f8c55);
    expect(PROPINQUA_CULM_OLD_COLOR).toBe(0x8ca05a);
    expect(PROPINQUA_CULM_POWDER_COLOR).toBe(0xc6cdb8);
    expect(PROPINQUA_CULM_BASE_PURPLE_COLOR).toBe(0x4e4653);
    expect(PROPINQUA_LEAF_UPPER_COLOR).toBe(0x4e8746);
    expect(PROPINQUA_LEAF_LOWER_COLOR).toBe(0x8fb384);
    // materials 常量 ↔ ANCHORS 表恒等（DAG 契约锁）
    expect(PROPINQUA_CULM_YOUNG_COLOR).toBe(PROPINQUA_PRESET_COLOR_ANCHORS.culmYoung);
    expect(PROPINQUA_CULM_OLD_COLOR).toBe(PROPINQUA_PRESET_COLOR_ANCHORS.culmOld);
    expect(PROPINQUA_CULM_POWDER_COLOR).toBe(PROPINQUA_PRESET_COLOR_ANCHORS.culmPowder);
    expect(PROPINQUA_CULM_BASE_PURPLE_COLOR).toBe(PROPINQUA_PRESET_COLOR_ANCHORS.culmBasePurple);
    expect(PROPINQUA_LEAF_UPPER_COLOR).toBe(PROPINQUA_PRESET_COLOR_ANCHORS.leafUpper);
    expect(PROPINQUA_LEAF_LOWER_COLOR).toBe(PROPINQUA_PRESET_COLOR_ANCHORS.leafLower);
    // ANCHORS ↔ profile 秆色组双源恒等（表内单源对账——冻结表注释直句：端点两键与 culmMaterial 同值冻结）
    expect(PROPINQUA_PRESET_COLOR_ANCHORS.culmYoung).toBe(PROPINQUA_SLOT0_PROFILE.culmMaterial.culmColorYoung);
    expect(PROPINQUA_PRESET_COLOR_ANCHORS.culmOld).toBe(PROPINQUA_SLOT0_PROFILE.culmMaterial.culmColorOld);
    // 轴值断言（Spec §消费摘要/§5 文字谱承重工程锚的通道序锁）
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const [yr, yg] = rgb(PROPINQUA_CULM_YOUNG_COLOR);
    expect(yg - yr).toBe(45); // 幼端鲜绿（(95,140,85)——「幼秆鲜亮青绿」照片判读工程锚）
    const [or_, og] = rgb(PROPINQUA_CULM_OLD_COLOR);
    expect(og - or_).toBe(20); // 老端浅绿黄绿偏黄亮（(140,160,90)——弱谱两端色差族内小档）
    const [ur, ug] = rgb(PROPINQUA_LEAF_UPPER_COLOR);
    const [, lg] = rgb(PROPINQUA_LEAF_LOWER_COLOR);
    expect(ug - ur).toBe(57); // 上面翠绿鲜亮主相（(78,135,70)——G−R = 57 明度高于族内叶绿对）
    expect(lg).toBeGreaterThan(ug); // 下面淡绿（提亮一档）
    // crown 双键零 GLSL 消费（归 3c）
    const culm = assemble(track(createPropinquaCulmMaterial('high', 'powder')), THREE.ShaderLib.physical);
    const leaf = assemble(track(createPropinquaLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(culm.fragmentShader).not.toContain(v3T(PROPINQUA_PRESET_COLOR_ANCHORS.crown));
    expect(culm.fragmentShader).not.toContain(v3T(PROPINQUA_PRESET_COLOR_ANCHORS.crownPowder));
    expect(leaf.fragmentShader).not.toContain(v3T(PROPINQUA_PRESET_COLOR_ANCHORS.crown));
    expect(leaf.fragmentShader).not.toContain(v3T(PROPINQUA_PRESET_COLOR_ANCHORS.crownPowder));
  });

  it('GLSL 零手写 hex：全部着色经锚表派生（fragmentShader 零 0x 字面）+ 六线性字面量在位', () => {
    const culm = assemble(track(createPropinquaCulmMaterial('high', 'powder')), THREE.ShaderLib.physical);
    const leaf = assemble(track(createPropinquaLeafCardMaterial()), THREE.ShaderLib.physical);
    for (const shader of [culm, leaf]) {
      expect(shader.fragmentShader).not.toMatch(/0x[0-9a-fA-F]+/); // 零手写 hex 抽查（F1 红线）
    }
    expect(culm.fragmentShader).toContain(v3T(PROPINQUA_CULM_YOUNG_COLOR));
    expect(culm.fragmentShader).toContain(v3T(PROPINQUA_CULM_OLD_COLOR));
    expect(culm.fragmentShader).toContain(v3T(PROPINQUA_CULM_POWDER_COLOR));
    expect(culm.fragmentShader).toContain(v3T(PROPINQUA_CULM_BASE_PURPLE_COLOR));
    expect(leaf.fragmentShader).toContain(v3T(PROPINQUA_LEAF_UPPER_COLOR));
    expect(leaf.fragmentShader).toContain(v3T(PROPINQUA_LEAF_LOWER_COLOR));
  });
});

describe('双卡 preset 路由与 level 宽型（F5 冻结签名 createPropinquaMaterials(profile, level, preset)）', () => {
  it("缺省/'default'/未知 preset 回退 default；'powder' 幼相特化；level 宽型语义路由（'mid' → mid / 'low'|'canopy' → low / 未知与数字 → high）", () => {
    const variants = [
      track(createPropinquaCulmMaterial()),
      track(createPropinquaCulmMaterial('high')),
      track(createPropinquaCulmMaterial('high', 'default')),
      track(createPropinquaCulmMaterial('high', 'no-such-preset' as never)),
    ];
    for (const material of variants) {
      expect(material.customProgramCacheKey()).toBe('propinqua:culm+dither'); // 回退 default
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader);
      expect(shader.fragmentShader).toBe(base.fragmentShader); // GLSL 全文一致
    }
    expect(track(createPropinquaCulmMaterial('mid')).customProgramCacheKey()).toBe('propinqua:culm:mid+dither');
    expect(track(createPropinquaCulmMaterial('low')).customProgramCacheKey()).toBe('propinqua:culm:low+dither');
    expect(track(createPropinquaCulmMaterial('canopy')).customProgramCacheKey()).toBe('propinqua:culm:low+dither'); // canopy = 最近配方 low
    expect(track(createPropinquaCulmMaterial(2)).customProgramCacheKey()).toBe('propinqua:culm+dither'); // 数字回退 high
    expect(track(createPropinquaCulmMaterial('weird')).customProgramCacheKey()).toBe('propinqua:culm+dither');
  });

  it('语义头注在位（路由可读性——body 注释行标注）', () => {
    expect(assemble(track(createPropinquaLeafCardMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('propinqua:leaf ——');
    expect(assemble(track(createPropinquaCulmMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('propinqua:culm —— 背光微透');
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createPropinquaCulmMaterial()), track(createPropinquaCulmMaterial('high')), THREE.ShaderLib.physical],
      [track(createPropinquaCulmMaterial('high', 'powder')), track(createPropinquaCulmMaterial('high', 'powder')), THREE.ShaderLib.physical],
      [track(createPropinquaLeafCardMaterial()), track(createPropinquaLeafCardMaterial('high')), THREE.ShaderLib.physical],
      [track(createPropinquaCardDepthMaterial()), track(createPropinquaCardDepthMaterial('high')), THREE.ShaderLib.depth],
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
    expectKey(track(createPropinquaCulmMaterial()), 'propinqua:culm+dither');
    expectKey(track(createPropinquaCulmMaterial('mid')), 'propinqua:culm:mid+dither');
    expectKey(track(createPropinquaCulmMaterial('low')), 'propinqua:culm:low+dither');
    expectKey(track(createPropinquaCulmMaterial('high', 'powder')), 'propinqua:culm:powder+dither');
    expectKey(track(createPropinquaCulmMaterial('mid', 'powder')), 'propinqua:culm:mid:powder+dither');
    expectKey(track(createPropinquaCulmMaterial('low', 'powder')), 'propinqua:culm:low:powder+dither');
    expectKey(track(createPropinquaLeafCardMaterial()), 'propinqua:leaf+dither');
    expectKey(track(createPropinquaLeafCardMaterial('mid')), 'propinqua:leaf:mid+dither');
    expectKey(track(createPropinquaLeafCardMaterial('low')), 'propinqua:leaf:low+dither');
    expectKey(track(createPropinquaCardDepthMaterial()), 'propinqua:leaf-depth'); // 深度不注入 dither（T021.3 一律不注入）
    expectKey(track(createPropinquaCardDepthMaterial('mid')), 'propinqua:leaf-depth:mid');
    expectKey(track(createPropinquaCardDepthMaterial('low')), 'propinqua:leaf-depth:low');
    expect(keys.size).toBe(12); // 6 + 3 + 3 全互异
  });

  it('uTime 桥接三档两卡不缺位', () => {
    for (const make of [createPropinquaCulmMaterial, createPropinquaLeafCardMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    expect(materialUniformsOf(track(createPropinquaCulmMaterial('mid', 'powder'))).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享（uTime 桥接对象独立——dispose 安全）', () => {
    const a = track(createPropinquaCulmMaterial());
    const b = track(createPropinquaCulmMaterial());
    expect(a).not.toBe(b);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime);
    expect(new Set([
      track(createPropinquaCulmMaterial()).customProgramCacheKey(),
      track(createPropinquaLeafCardMaterial()).customProgramCacheKey(),
      track(createPropinquaCardDepthMaterial()).customProgramCacheKey(),
    ]).size).toBe(3);
  });
});

describe('单入口材质组（F5 冻结签名 createPropinquaMaterials(profile, level, preset) → { culm; canopy; canopyDepth }——件名 = 3a 入口消费名）', () => {
  it('件名契约（culm/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + canopy/depth 不随卡 + 每次调用三件全 new（D17）', () => {
    for (const preset of ['default', 'powder'] as const) {
      const bundle = createPropinquaMaterials(PROPINQUA_SLOT0_PROFILE, 'high', preset);
      expect(bundle.culm).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
      expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
      track(bundle.culm); track(bundle.canopy); track(bundle.canopyDepth);
      const directCulm = track(createPropinquaCulmMaterial('high', preset));
      expect(bundle.culm.customProgramCacheKey()).toBe(directCulm.customProgramCacheKey());
      expect(assemble(bundle.culm, THREE.ShaderLib.physical).fragmentShader)
        .toBe(assemble(directCulm, THREE.ShaderLib.physical).fragmentShader);
    }
    const a = createPropinquaMaterials(PROPINQUA_SLOT0_PROFILE, 'high', 'default');
    const b = createPropinquaMaterials(PROPINQUA_SLOT0_PROFILE, 'high', 'default');
    expect(a.culm).not.toBe(b.culm); // 每次调用三件全 new
    expect(a.canopy).not.toBe(b.canopy);
    expect(a.canopyDepth).not.toBe(b.canopyDepth);
    // level 透传
    const midBundle = createPropinquaMaterials(PROPINQUA_SLOT0_PROFILE, 'mid', 'powder');
    track(midBundle.culm); track(midBundle.canopy); track(midBundle.canopyDepth);
    expect(midBundle.culm.customProgramCacheKey()).toBe('propinqua:culm:mid:powder+dither');
    expect(midBundle.canopyDepth.customProgramCacheKey()).toBe('propinqua:leaf-depth:mid');
  });
});

describe('结构完整性守卫（编译冒烟静态——跨 include 作用域 + 花括号配平 + 免循环采样纪律）', () => {
  it('全部档位×卡组合：花括号配平 + include 展开 + 零未声明消费守卫（注入面完整）+ 零 atan + 双门控段花括号配平（if/else 分段结构）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of ['default', 'powder'] as const) {
        const culm = assemble(track(createPropinquaCulmMaterial(level, preset)), THREE.ShaderLib.physical);
        const leaf = assemble(track(createPropinquaLeafCardMaterial(level)), THREE.ShaderLib.physical);
        const depth = assemble(track(createPropinquaCardDepthMaterial(level)), THREE.ShaderLib.depth);
        for (const shader of [culm, leaf, depth]) {
          expect(braceDelta(shader.fragmentShader)).toBe(0); // 花括号配平
          expect(braceDelta(shader.vertexShader)).toBe(0);
          const expanded = expandIncludes(shader.fragmentShader);
          expect(expanded.length).toBeGreaterThan(shader.fragmentShader.length); // include 可展开
          expect(shader.fragmentShader).not.toContain('atan('); // 全资产零 atan（成本纪律）
        }
        // 跨 include 作用域：culm 的 ppqAgeT/ppqPowderW/ppqPowderAmp 在 map 域内声明、roughness 域消费——注入顺序守卫
        expect(culm.fragmentShader.indexOf('float ppqPowderW')).toBeGreaterThan(-1);
        expect(culm.fragmentShader.indexOf('roughnessFactor = clamp(0.42 + ppqPowderW'))
          .toBeGreaterThan(culm.fragmentShader.indexOf('float ppqPowderW')); // roughness 注入在 map 之后（ppqPowderW 已声明）
        // 秆色段在幅度档段之后（ppqPowderAmp/ppqPurpleAmp 声明先于消费）
        expect(culm.fragmentShader.indexOf('ppqBaseGate * ppqPurpleAmp'))
          .toBeGreaterThan(culm.fragmentShader.indexOf('float ppqPurpleAmp'));
        // canopy 跨域变量预声明（ppqCardAlpha/ppqClumpR 在 map 前声明）
        expect(leaf.fragmentShader.indexOf('float ppqCardAlpha = 1.0;'))
          .toBeLessThan(leaf.fragmentShader.indexOf('ppqCardAlpha = ppqAlpha;'));
      }
    }
  });

  it('注入点缺失即抛（replaceOnce 纪律——故意破坏目标验证暴雷）', () => {
    const material = track(createPropinquaLeafCardMaterial());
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
