/**
 * tests/runtime/procedural/tree/fortunei/fortuneiMaterials.test.ts —— 菲白竹
 * 竹秆 / 披针簇生叶卡（白条纹载波主位）/ 卡影深度材质测试（T030.6 Step 3b，
 * 对称 ventricosa/propinqua Materials 测试范式：真实 THREE.ShaderLib 源组装，
 * 静态字符串断言 + SDF/节相位数值锚 JS 镜像，零 WebGL；build()/资产入口归
 * 并行几何 agent 的资产测试，此处不覆盖）。
 *
 * **与 ventricosa 测试的结构差异记档（本资产材质语义新增面）**：①**观叶
 * 条纹主位（族内首例叶面材质差分——位 2 裁定）**：条纹载波 = SDF 最近叶
 * 归属域 out 扩展（ftnStW/ftnStH/ftnRd 三 out——SDF alpha 本体零变化）+
 * 横向条带 fract 化（条数 5–10 §4）+ per-leaf 覆盖 hash（叶间波动 20–80%
 * §4）+ 色相谱浅黄 ↔ 近白白端主调 + **龄相弱化「上强下弱」**（vTreePos.y
 * 树高锚归一门——按 Spec 事实非全龄恒定，vs multiplex alphonse 品种级条纹
 * 全龄稳定的差分）+ 亚像素退化（band × rd + 远距混调残量）；②**双卡
 * default ∥ striped（位 3——龄相特化第四型）**：culm/leaf 两面随卡分叉
 * （leaf = 条纹载波重映射〔cov 带 0.25–0.85 ∥ 0.55–1.0 + 偏白强化〕/
 * culm = 退化条痕 ≤6%）+ **depth 零 preset 分叉（跨卡恒等结构性断言——
 * dualCard 承证位）**；③**秆材质弱化退化档语义**：弱谱两点 lerp **族内谱
 * 端色差最小档**（≈38.5 欧氏距离——秆色非身份位）+ 单环最平档 0.26 乘法
 * 暗化（「竿环较平坦」FRPS=FOC——nodeRidgeScale 0.4 族内最平位；无 ring
 * 色锚键）+ 宿存箨节部浅色带 High only（「箨鞘宿存」族内例外位——可选
 * 器官判定段候选归 3b）；④**7 叶谱 SDF 工程定档**（每小枝 4–7 叶
 * FRPS=FOC Verified 族内最多位：主 + 内对 + 中对恒在 + 外对 92% ⇒ 在场
 * ∈ [5,7]）+ 单叶 aspect **5–12 换算锚带锁**（叶 6–15 × 0.8–1.4cm 族内
 * 宽域中位）+ 叶背密毛族内独有（两面白色柔毛下表面较密 Verified——背面
 * 灰绿微糙 +0.06）；⑤**风动树高锚 0.40 m 族内最小双向断言 + 矮化域两尺度
 * 再平衡**（悬臂 0.085×0.45 = 0.03825 m 弱化档 + 细颤 0.007 m 增强档 +
 * 21–27 rad/s 高频端——位 8 记档，回调位归主代理裁定窗）+ 满秆门控
 * smoothstep(0.0, 0.72) + 密集圆丘空间波 1.82/1.21（丛径 0.7m 适配）+
 * 沿秆滞后 4.375 = 0.14×12.5/0.4 归一秆高；⑥roughness 0.42 竹皮光洁档
 * （「光滑无毛」双源 Verified）+ 秆透射 0.06 + 节间微色/微变 ±2% 保守档 +
 * 零五先例串种（含零白粉/零紫黑/零畸形段窗 absence）；⑦**键集 15 键 =
 * culm 6 + leaf 6 + depth 3**（leaf 随卡分叉 = 本资产键集差异记档——vs
 * multiplex leaf 3 键零分叉）。
 *
 * **F2 双锁（3a 已落地）**：fortuneiGeometry 导出 FORTUNEI_UV_DOMAIN_
 * THRESHOLD 1.5 / FORTUNEI_CARD_V_DOMAINS culm {0, 0.97} ∥ cluster
 * {2.0, 2.97} 与材质侧本地常量实测逐位一致——本测试 import 几何侧导出做
 * 两侧同值锁，几何侧域值漂移即红。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + 花括号配平 + 免循环
 * 采样纪律）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：两尺度字面 + 树高锚 0.4m 同源双向 + 满秆门控 +
 *   矮化再平衡 + 秆/卡同串 + 三档顶点 GLSL 逐字一致 + aLeafRand 三
 *   attribute 契约；
 * - 卡 uv 契约与深度：域路由 1.5（本地常量与 3a 导出双锁）+ 深度守卫
 *   初值 + 单一来源逐字相等 + **深度跨卡恒等（dualCard——观叶色卡几何/
 *   深度零差分承证）** + 深度 jitter 与表面同式 + 风动不进 depth + 零噪声库；
 * - 竹叶 SDF 结构 + 域门 mix 红线 + 亚像素门 + JS 镜像（在场叶数谱 [5,7]
 *   工程定档 ⊂ Verified [4,7] / 单叶 aspect 带锁 / 填充率带 / Mid 程序瘦身
 *   近恒 + Low 团密化）；
 * - 条纹载波（身份主位）：结构字面（bandN 5–10 / cov 带 / ageW 上强下弱 /
 *   rd 亚像素退化 + 远距残量）+ preset 双卡分叉（cov/yellowW/幅度重映射
 *   互异 + depth 跨卡恒等）+ 档位递减（Mid ×0.75 / Low 整体花叶混色零条带）；
 * - 秆配方（弱谱 lerp + 单环最平档 + 宿存箨带 + 枝盘门控 + 节间微色 +
 *   干基暗化 0.4m 锚等比 + 微变 + roughness 0.42 + 透射 0.06 + 无粉/
 *   无紫黑/无畸形段 absence + striped 退化条痕 ≤6%）；
 * - 色锚单源（八键六消费值 GLSL 在位 / 零手写 hex / crown 双行零 GLSL 消费）；
 * - preset/level 结构性（未知 id 恒 default）+ **15 键互异** + level 宽型
 *   语义路由（mid/low/canopy/未知回 high）；
 * - program 键纪律与工厂所有权（D17）；单入口三件套等价（件名 = 3a 入口
 *   消费名 culm/canopy/canopyDepth）；注入点缺失即抛；结构完整性；跨
 *   include 作用域守卫。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏；族级一致性
 * 断言归 bambooFamilyHarness 消费面（030.1h——材质侧零族级断言先例沿
 * mosoMaterials 审查裁定，本文件只写本资产材质语义）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { TimeUniformService } from '../../../../../src/runtime/services/TimeUniformService';
import {
  createFortuneiCardDepthMaterial,
  createFortuneiCulmMaterial,
  createFortuneiLeafCardMaterial,
  createFortuneiMaterials,
  FORTUNEI_CULM_OLD_COLOR,
  FORTUNEI_CULM_YOUNG_COLOR,
  FORTUNEI_LEAF_GREEN_COLOR,
  FORTUNEI_LEAF_LOWER_COLOR,
  FORTUNEI_STRIPE_WHITE_COLOR,
  FORTUNEI_STRIPE_YELLOW_COLOR,
  FORTUNEI_TREE_HEIGHT,
} from '../../../../../src/runtime/procedural/tree/fortunei/fortuneiMaterials';
import {
  FORTUNEI_PRESET_COLOR_ANCHORS,
  FORTUNEI_SHAPE_PROFILES,
  FORTUNEI_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/fortunei/fortuneiShapeProfile';
import {
  FORTUNEI_CARD_V_DOMAINS,
  FORTUNEI_UV_DOMAIN_THRESHOLD,
} from '../../../../../src/runtime/procedural/tree/fortunei/fortuneiGeometry';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF 全文（单一来源比对用——ftnSolid + fortuneiLeafAlpha 双函数串接） */
const leafSdfOf = (fragmentShader: string): string => {
  const solidIdx = fragmentShader.indexOf('float ftnSolid(');
  return (solidIdx >= 0 ? extractSdf(fragmentShader, 'float ftnSolid(') : '') + extractSdf(fragmentShader, 'float fortuneiLeafAlpha(');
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

/** 冻结接口派生数（与材质侧同式：卡宽/长比 = profile leafCardAspect 域 [1.6, 2.1]
 * 中值 1.85 倒数——披针垂挂细长卡的卡面比例侧） */
const CARD_WL = 1 / (FORTUNEI_SLOT0_PROFILE.leafCardAspectMin + FORTUNEI_SLOT0_PROFILE.leafCardAspectSpan / 2);
/** 单叶长宽比带（Spec §2「披针形，长 6–15cm、宽 8–14mm」长宽比端值换算
 * Inferred ≈5–12——族内宽域中位〔propinqua 4.7–10.5 邻位〕） */
const LEAF_ASP_LO = 5.0;
const LEAF_ASP_HI = 12.0;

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
 * 竹叶簇卡 SDF JS 镜像（与 fortuneiLeafSdfSource 逐式对应）：可解析域路径
 * （ftnRead = 1——亚像素门需屏幕导数，JS 镜像只锁近景原值路径；退化域行为
 * 由字面断言覆盖）。variant = 'high'（7 叶 + 弧）/ 'mid'（7 叶去弧）/
 * 'low'（团）。**叶域门 = mix(−1, hw−|across|, inL)**（域外恒 −1——乘法
 * step 域外零化的整卡实心板缺陷防线镜像）。
 */
function fortuneiLeafAlphaJS(u: number, v: number, jit: number, variant: 'high' | 'mid' | 'low' = 'high'): number {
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
  const nodeY = 0.16 + 0.05 * Math.sin(jit * 4.7 + 1.3);
  let edge = -1;
  for (let i = 0; i < 7; i++) { // 7 叶谱工程定档（主 + 内对 + 中对恒在 + 外对 92%）
    let ph = 1.5708 + (jit - 0.5) * 0.48;
    let len = 0.26 + 0.05 * Math.sin(jit * 6.28318 + 1.10);
    let ex = 1;
    if (i === 1) { ph = 0.5934 + (jit - 0.5) * 0.42; len = 0.24 + 0.04 * Math.sin(jit * 6.28318 + 2.30); }
    else if (i === 2) { ph = 2.5482 + (0.5 - jit) * 0.42; len = 0.24 + 0.04 * Math.sin(jit * 6.28318 + 3.50); }
    else if (i === 3) { ph = 1.0821 + (jit - 0.5) * 0.40; len = 0.22 + 0.04 * Math.sin(jit * 6.28318 + 4.70); }
    else if (i === 4) { ph = 2.0595 + (0.5 - jit) * 0.40; len = 0.22 + 0.04 * Math.sin(jit * 6.28318 + 5.90); }
    else if (i === 5) { ph = 0.2827 + (jit - 0.5) * 0.38; len = 0.20 + 0.04 * Math.sin(jit * 6.28318 + 0.50); ex = stepJS(0.015, 0.5 + 0.5 * Math.sin(jit * 12.70 + 1.70)); }
    else if (i === 6) { ph = 2.8589 + (0.5 - jit) * 0.38; len = 0.20 + 0.04 * Math.sin(jit * 6.28318 + 7.10); ex = stepJS(0.015, 0.5 + 0.5 * Math.sin(jit * 12.70 + 4.10)); }
    const dirX = Math.cos(ph);
    const dirY = Math.sin(ph);
    const qx = x - nodeX;
    const qy = t - nodeY;
    const along = qx * dirX + qy * dirY;
    let across = qx * -dirY + qy * dirX;
    const tl = along / len;
    if (variant === 'high') {
      across += 0.26 * Math.sin(jit * 4.9 + i * 1.6) * tl * tl; // 叶内弧（High only）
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

/** 在场叶数 JS 镜像（主 + 内对 + 中对恒在 5 基 + 外对各 92%——**在场叶数
 * 结构性 ∈ [5,7]** ＝每小枝 4–7 叶 Verified §2 族内最多位的工程定档带内
 * 取〔上段 4 叶与密度横照读向归族门缺口候选②〕） */
const leafCountJS = (jit: number): number => {
  let n = 5; // 主叶 + 内对 + 中对恒在
  if (stepJS(0.015, 0.5 + 0.5 * Math.sin(jit * 12.70 + 1.70))) n++;
  if (stepJS(0.015, 0.5 + 0.5 * Math.sin(jit * 12.70 + 4.10))) n++;
  return n;
};

/** 单叶 aspect JS 镜像（最大全宽 = L/A——换算锚 5–12 带内逐叶） */
const leafAspectJS = (jit: number, i: number): number =>
  mix(LEAF_ASP_LO, LEAF_ASP_HI, 0.5 + 0.5 * Math.sin(jit * 6.28318 + i * 2.399));

/**
 * 秆节相位 JS 镜像（与 FORTUNEI_NODE_PHASE 逐式对应——internode 曲线组
 * 分段线性 ln 积分；profile 身份组直读：**族值通性曲线 base 0.18 / mid
 * 1.75 / tip 0.50 / peak 0.55 零改型**〔节间数值 Unknown 无改型证据——
 * A6 锁工程值带不冒充现实锚〕+ nodeCount 22〔预算工程定档——Step 2 模块
 * 头预算节记档归族门〕）。
 */
function fortuneiNodeNumJS(t: number): number {
  const it = FORTUNEI_SLOT0_PROFILE.internode;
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
  return FORTUNEI_SLOT0_PROFILE.nodeCount * phi / phiTot;
}

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('culm/canopy 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createFortuneiCulmMaterial()),
      track(createFortuneiLeafCardMaterial()),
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
    const culm = track(createFortuneiCulmMaterial());
    const leaf = track(createFortuneiLeafCardMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 实例相位 + aBend/aLeafRand 3a 烘焙——两尺度〔位 8 沿承 + 满秆门控 + 矮化域再平衡〕）', () => {
  it('aSeed/aBend/aLeafRand 三 attribute 顶点声明（F3——零新增 attribute 名）；实例 hash fract(sin(...))（缺省 0 → 常数相位）；零除 aSeed；零 fract-on-position；卡 jitter = (aSeed + aLeafRand) 共享 hash', () => {
    const leaf = assemble(track(createFortuneiLeafCardMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(leaf.vertexShader).toContain(decl); // F3 三 attribute 并存
    }
    expect(leaf.vertexShader).toContain('fract(sin(aSeed * 117.113 + 7.3) * 43758.5453)'); // 实例个体相位 hash（与先例相位流 ventricosa 113.317/6.7 后顺延去相关）
    expect(leaf.vertexShader).toContain('float ftnJitV = fract(sin((aSeed + aLeafRand) * 99.317 + 5.9) * 43758.5453);'); // 卡 jitter 共享 hash
    expect(leaf.vertexShader).not.toMatch(/fract\(\s*sin\([^)]*position/); // 零 fract-on-position（撕裂防线）
    expect(leaf.vertexShader + leaf.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('尺度① 秆级低频大挠度悬臂：0.31Hz × 0.03825m 顶（= 0.085 × 0.45 **矮化域悬臂弱化**〔1–2mm 细秆 dm 级大挠度尺度弱化——位 8 再平衡工程系数，回调位归主代理裁定窗缺口候选③〕）× aBend 烘焙模态 × 满秆门控 smoothstep(0.0, 0.72)（branchStart [0.08,0.12] 满秆低段下段保留响应）+ 密集圆丘空间波（波长 ~3.5m——x 1.82/z 1.21 丛径 0.7m 适配 ventricosa 同丛径同值）+ 沿秆滞后 4.375 rad/m（= 0.14×12.5/0.4 归一秆高——全秆滞后恒量 1.75 rad）；静止弯垂归几何侧（纯风致零均值摆——无静态弯项）', () => {
    const culm = assemble(track(createFortuneiCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.vertexShader).toContain('float ftnGate = smoothstep(0.0, 0.72, ftnH);'); // 满秆门控
    expect(culm.vertexShader).toContain('float ftnCane = aBend * ftnGate * 0.03825 * sin(uTime * 1.95 + ftnCanePh);'); // 悬臂大挠度主成分 × 矮化弱化档
    expect(culm.vertexShader).not.toContain('aBend * ftnH * ftnH'); // 不复合平方（烘焙模态已含——过阻尼防线）
    expect(culm.vertexShader).toContain(`float ftnCanePh = ftnPhase * 6.28318 + position.x * 1.82 + position.z * 1.21 + position.y * ${fmtT(0.14 * (12.5 / 0.4))};`); // 空间波 + 归一秆高沿秆滞后（4.375）
    expect(culm.vertexShader).not.toContain('tipDroop'); // 静止弯垂归几何侧 tipDroop 带（0.35–0.55 细软中档）——材质零静态弯项
    // 矮化再平衡对账（0.085 × 0.45）
    expect(0.085 * 0.45).toBeCloseTo(0.03825, 10);
  });

  it('尺度② 叶簇高频细颤：21–27 rad/s × ≤7mm（**4–7 叶/小枝族内最多位细颤主位增强档**——族先例 5mm ×1.4，位 8 再平衡）；树高锚 0.4m 同源（×2.5）双向断言 ↔ profile slot-0 heightDomain 域中值 + 沿秆位置波 59.375（= 1.9×12.5/0.4 归一秆高同则）', () => {
    const leaf = assemble(track(createFortuneiLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.vertexShader).toContain('float ftnFlutW = 21.0 + 6.0 * ftnJitV;'); // 21–27 rad/s（per-card hash 变奏——高频端上移）
    expect(leaf.vertexShader).toContain('aBend * 0.007 * sin(uTime * ftnFlutW'); // ≤7mm × aBend 卡位权重（增强档）
    expect(leaf.vertexShader).toContain(`position.y * ${fmtT(1.9 * (12.5 / 0.4))}`); // 细颤沿秆位置波归一秆高（59.375）
    // 树高锚双向断言（conifer #8 同源口径红线；族内最小第六数据点——偏差谱系归族门复核位）
    expect(leaf.vertexShader).toContain(`position.y * ${(1 / FORTUNEI_TREE_HEIGHT).toFixed(5).replace(/0+$/, '')}`); // GLSL 含锚倒数派生字面量
    expect((1 / 0.4).toFixed(5).replace(/0+$/, '')).toBe('2.5'); // 五位有效截断（材质注入格式）
    expect(FORTUNEI_TREE_HEIGHT).toBe(FORTUNEI_SLOT0_PROFILE.heightDomain[0] + FORTUNEI_SLOT0_PROFILE.heightDomain[1] / 2); // JS 锚 = profile 域中值同源直读（禁另设锚常数）
    expect(FORTUNEI_TREE_HEIGHT).toBeCloseTo(0.4, 6); // 锚漂移检测锁（单侧改域即红）
  });

  it('culm/canopy 风动同公式（同串出现）——秆卡不同摆撕裂穿防范', () => {
    const culm = assemble(track(createFortuneiCulmMaterial()), THREE.ShaderLib.physical);
    const leaf = assemble(track(createFortuneiLeafCardMaterial()), THREE.ShaderLib.physical);
    const windCore = 'float ftnCane = aBend * ftnGate * 0.03825 * sin(uTime * 1.95 + ftnCanePh);';
    expect(culm.vertexShader).toContain(windCore);
    expect(leaf.vertexShader).toContain(windCore);
  });

  it('风动三档顶点 GLSL 同源：三档（含 canopy 宽型）顶点与 High 逐字一致（档间风相位一致 = 身份一致）；双卡顶点亦逐字一致（preset 分叉零顶点面）', () => {
    const base = assemble(track(createFortuneiCulmMaterial()), THREE.ShaderLib.physical).vertexShader;
    const leafBase = assemble(track(createFortuneiLeafCardMaterial()), THREE.ShaderLib.physical).vertexShader;
    for (const level of ['mid', 'low', 'canopy', 2, 'weird'] as const) {
      expect(assemble(track(createFortuneiCulmMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(base);
      expect(assemble(track(createFortuneiLeafCardMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(leafBase);
    }
    const striped = assemble(track(createFortuneiLeafCardMaterial('high', 'striped')), THREE.ShaderLib.physical);
    expect(striped.vertexShader).toBe(leafBase); // preset 分叉零顶点面（条纹 = 纯片元色层）
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createFortuneiCulmMaterial()),
      track(createFortuneiLeafCardMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

describe('卡 uv 契约与深度材质（F2 冻结：秆管域 ⊂ [0,1) ∥ 卡域 ⊂ [2,3)，判别阈值 1.5——本地常量与 3a 导出双锁）', () => {
  it('F2 几何导出锁：FORTUNEI_UV_DOMAIN_THRESHOLD = 1.5 = 本地域门字面 + 卡域窗口 0.97 = vTip − vBase + 域分隔不变量（culm.vTip < 1.5 < cluster.vBase）+ 卡心居中 + 长度折算（宽/长中值 1.85 倒数）', () => {
    expect(FORTUNEI_UV_DOMAIN_THRESHOLD).toBe(1.5); // 3a 单源导出
    const depth = assemble(track(createFortuneiCardDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (ftnUv.y >= 1.5) {'); // 3b 本地域门字面同值（双锁）
    expect(FORTUNEI_CARD_V_DOMAINS.cluster.vTip - FORTUNEI_CARD_V_DOMAINS.cluster.vBase).toBeCloseTo(0.97, 10); // 卡域归一窗口 = 3a 导出域宽（双锁）
    expect(FORTUNEI_CARD_V_DOMAINS.cluster.vBase).toBe(2.0); // ⊂ [2,3)
    expect(FORTUNEI_CARD_V_DOMAINS.culm.vTip).toBeLessThan(FORTUNEI_UV_DOMAIN_THRESHOLD); // 域分隔不变量：秆域上界 < 阈值
    expect(FORTUNEI_UV_DOMAIN_THRESHOLD).toBeLessThan(FORTUNEI_CARD_V_DOMAINS.cluster.vBase); // 阈值 < 卡域下界
    const leaf = assemble(track(createFortuneiLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.fragmentShader).toContain(`clamp((ftnUv.y - 2.0) / ${fmtT(0.97)}, 0.001, 0.999)`); // 卡域归一窗口（顶边 0.03 安全边）
    expect(leaf.fragmentShader).toContain('float ftnS = ftnUv.x - 0.5;'); // 卡心居中（族规范）
    expect(leaf.fragmentShader).toContain(`float ftnX = ftnS / ${fmtT(CARD_WL)};`); // 长度单位折算（宽/长中值倒数）
    expect(CARD_WL).toBeCloseTo(1 / 1.85, 5); // profile 域中值对账（leafCardAspect [1.6, 2.1] 中值 1.85）
  });

  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；culm FrontSide 闭合实体；深度 RGBADepthPacking + alphaTest 0.5 + 守卫初值（X4000 口径）', () => {
    const leaf = track(createFortuneiLeafCardMaterial());
    expect(leaf.alphaTest).toBe(0.5);
    expect(leaf.alphaToCoverage).toBe(true);
    expect(leaf.side).toBe(THREE.DoubleSide);
    expect(leaf.defines?.USE_UV).toBe('');
    const culm = track(createFortuneiCulmMaterial());
    expect(culm.side).toBe(THREE.FrontSide); // 秆管闭合实体
    expect(culm.alphaTest).toBe(0); // 无裁切
    const depth = track(createFortuneiCardDepthMaterial());
    expect(depth).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(depth.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(depth.alphaTest).toBe(0.5);
    expect(depth.defines?.USE_UV).toBe('');
    const shader = assemble(depth, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('float ftnD = 1.0;'); // 守卫初值（单返回——未初始化读绝不 < alphaTest 误裁影）
  });

  it('单一来源：fortuneiLeafAlpha 表面/深度函数全文逐字相等（档内同步——**条纹 out 参数哑元弃用 = alpha 本体零变化的前提**）+ 三变体互异 + 深度 jitter 与表面共享表达式（影/表面叶形一致前提）', () => {
    const leafHigh = assemble(track(createFortuneiLeafCardMaterial()), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createFortuneiCardDepthMaterial()), THREE.ShaderLib.depth);
    expect(leafSdfOf(leafHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // High 同源
    for (const level of ['mid', 'low'] as const) {
      const surface = assemble(track(createFortuneiLeafCardMaterial(level)), THREE.ShaderLib.physical);
      const depth = assemble(track(createFortuneiCardDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depth.fragmentShader)); // 档内同源
    }
    expect(leafSdfOf(assemble(track(createFortuneiLeafCardMaterial('mid')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(leafHigh.fragmentShader)); // High 7 叶带弧 / Mid 7 叶去弧互异（程序瘦身）
    expect(leafSdfOf(assemble(track(createFortuneiLeafCardMaterial('low')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(assemble(track(createFortuneiLeafCardMaterial('mid')), THREE.ShaderLib.physical).fragmentShader)); // Mid 7 叶 / Low 团互异
    // 深度顶点 jitter 与表面 FORTUNEI_WIND 共享表达式逐字一致（aSeed + aLeafRand 同源 hash——SDF alpha 逐位一致前提）
    const jitExpr = 'fract(sin((aSeed + aLeafRand) * 99.317 + 5.9) * 43758.5453)';
    expect(assemble(track(createFortuneiCardDepthMaterial()), THREE.ShaderLib.depth).vertexShader)
      .toContain(`vFortuneiJit = ${jitExpr};`);
    expect(assemble(track(createFortuneiLeafCardMaterial()), THREE.ShaderLib.physical).vertexShader)
      .toContain(`float ftnJitV = ${jitExpr};`); // 同表达式双消费
  });

  it('深度跨卡恒等（dualCard 承证位——观叶色卡 = 纯色层条纹，几何/深度跨 preset 零差分结构性）+ 深度纪律：风动不进 depth（uTime 零消费）+ 零噪声库 + aSeed/aLeafRand 声明（缺省 0 安全路径——无除法）+ 深度零条纹色层（ftnCov/ftnStCol 不在深度片元）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const depth = assemble(track(createFortuneiCardDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(depth.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（SOP §1.4）
      expect(count(depth.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
      expect(depth.fragmentShader).not.toContain('facHash21');
      expect(depth.fragmentShader).not.toContain('ftnCov'); // 深度零条纹色层（跨卡恒等结构性——条纹载波 out 弃用）
      expect(depth.fragmentShader).not.toContain('ftnStCol');
      expect(depth.vertexShader).toContain('attribute float aSeed;'); // jitter 同源
      expect(depth.vertexShader).toContain('attribute float aLeafRand;'); // 3a 烘焙 per-card jitter 宿主
    }
  });
});

describe('竹叶 SDF——披针簇生聚合卡（7 叶谱工程定档）+ 叶域门 mix 红线 + 亚像素退化门', () => {
  it('结构字面量：簇生点放射（ftnNode 近卡基 + 主 90° / 内对 ±34° / 中对 ±62° / 外对 ±82° 扇——近水平放射簇生）+ **7 叶循环无第八叶分支**（在场 ∈ [5,7]——每小枝 4–7 叶 Verified 族内最多位工程定档）+ 单叶披针轮廓（aspect 5–12 换算锚带内逐叶〔族内宽域中位〕+ pow(tl,0.92) 峰位基偏 + 尖半指数 0.72 长渐尖 + 基半 1.55 窄基快展）+ 存在门（外对 92%）+ 叶内弧（High only）+ 坡宽 0.012 + **条纹载波 out 扩展**（ftnStW/ftnStH/ftnRd 三 out 在最近叶归属位覆写）', () => {
    const { fragmentShader } = assemble(track(createFortuneiLeafCardMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('vec2 ftnNode = vec2((ftnJit - 0.5) * 0.10, 0.16 + 0.05 * sin(ftnJit * 4.7 + 1.3));'); // 簇生点
    expect(sdf).toContain('float ftnPh = 1.5708 + (ftnJit - 0.5) * 0.48;'); // 主叶 90°±14°
    expect(sdf).toContain('ftnPh = 0.5934 + (ftnJit - 0.5) * 0.42;'); // 右内叶 34°
    expect(sdf).toContain('ftnPh = 2.5482 + (0.5 - ftnJit) * 0.42;'); // 左内叶 146°
    expect(sdf).toContain('ftnPh = 1.0821 + (ftnJit - 0.5) * 0.40;'); // 右中叶 62°
    expect(sdf).toContain('ftnPh = 2.0595 + (0.5 - ftnJit) * 0.40;'); // 左中叶 118°
    expect(sdf).toContain('ftnPh = 0.2827 + (ftnJit - 0.5) * 0.38;'); // 右外叶 82°
    expect(sdf).toContain('ftnPh = 2.8589 + (0.5 - ftnJit) * 0.38;'); // 左外叶 98°
    expect(sdf).toContain('for (int ftnI = 0; ftnI < 7; ftnI++) {'); // 7 叶循环（工程定档谱）
    expect(sdf).not.toContain('ftnSel > 6.5'); // 无第八叶分支
    expect(sdf).toContain(`float ftnAsp = mix(${fmtT(LEAF_ASP_LO)}, ${fmtT(LEAF_ASP_HI)}, 0.5 + 0.5 * sin(ftnJit * 6.28318 + ftnSel * 2.399));`); // 单叶 aspect 换算锚带内逐叶
    expect(sdf).toContain('mix(1.55, 0.72, smoothstep(0.0, 0.55, ftnTl))'); // 基半 1.55 / 尖半 0.72（先端长渐尖）
    expect(sdf).toContain('pow(clamp(ftnTl, 0.0, 1.0), 0.92)'); // 峰位基偏 warp
    expect(sdf).toContain('step(0.015, 0.5 + 0.5 * sin(ftnJit * 12.70'); // 外对 92% 存在门
    expect(sdf).toContain('ftnAcross += ftnCurve * ftnTl * ftnTl;'); // 叶内弧（High）
    expect(sdf).toContain('return ftnSolid(clamp(ftnEdge / ftnAa + 0.5, 0.0, 1.0), ftnRead);'); // 坡宽 0.012（细披针叶口径）
    expect(sdf).toContain('ftnStW = clamp(ftnAcross / (2.0 * ftnHw + 1e-4), -1.0, 1.0);'); // 条纹载波 out（最近叶横向归一坐标）
    expect(sdf).toContain('ftnStH = 0.5 + 0.5 * sin(ftnJit * 6.28318 + ftnSel * 3.7 + 2.1);'); // per-leaf 条纹相位/覆盖 hash
    expect(sdf).toContain('ftnRd = ftnRead;'); // 亚像素读向因子 out（远距条带退化门）
    const mid = leafSdfOf(assemble(track(createFortuneiLeafCardMaterial('mid')), THREE.ShaderLib.physical).fragmentShader);
    expect(mid).not.toContain('ftnCurve'); // Mid 去叶内弧（程序瘦身）
    const low = leafSdfOf(assemble(track(createFortuneiLeafCardMaterial('low')), THREE.ShaderLib.physical).fragmentShader);
    expect(low).toContain('length(vec2(ftnX / 0.50, (ftnT - 0.46) / 0.44))'); // Low 椭圆团
    expect(low).toContain('ftnDip'); // 簇生点侧微缺
  });

  it('叶域门 mix 红线：e = mix(−1, hw−|across|, 域门)——乘法 step 域外零化（整卡实心板缺陷）禁用（字面 + 镜像双锁）', () => {
    const { fragmentShader } = assemble(track(createFortuneiLeafCardMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('float ftnInL = step(0.0, ftnTl) * step(ftnTl, 1.0) * ftnEx;'); // 叶域门（tl ∈ [0,1] × 存在门）
    expect(sdf).toContain('float ftnE = mix(-1.0, ftnHw - abs(ftnAcross), ftnInL);'); // mix 形式（域外恒 −1）
    expect(sdf).not.toContain('ftnHw - abs(ftnAcross)) * step'); // 乘法形式禁用
    // 镜像：远离叶轴的点 alpha < 0.5（非实心板——修复前全域 0.5；7 叶谱近簇
    // 生点基域覆盖面更宽，取样避开簇心放射域的四角远点）
    expect(fortuneiLeafAlphaJS(0.07, 2.9, 0.11)).toBeLessThan(0.5);
    expect(fortuneiLeafAlphaJS(0.2, 2.5, 0.37)).toBeLessThan(0.5);
    expect(fortuneiLeafAlphaJS(0.8, 2.35, 0.62)).toBeLessThan(0.5);
  });

  it('导数感知亚像素退化门（juniperus ⑥ 直承）：门带 (0.9, 2.0) 叶全宽 px（输入 0.032——叶宽 0.8–1.4cm 的缩小档输入〔propinqua 0.048 同式〕）+ H1 胶囊簇团收敛 + H3 AA 坡宽导数化 + H3b ftnSolid 剪影厚度保持；fwidth = WebGL2 内建（表面/深度两 pass 通用）', () => {
    const { fragmentShader } = assemble(track(createFortuneiLeafCardMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('float ftnLeafPx = 0.032 / max(fwidth(ftnUv.x), 1e-4);'); // 叶全宽 px 门输入
    expect(sdf).toContain('float ftnRead = smoothstep(0.9, 2.0, ftnLeafPx);'); // 门带（近景 ≥2px 原值）
    expect(sdf).toContain('ftnHw = mix(ftnHw, 0.055, (1.0 - ftnRead) * 0.9);'); // H1 簇团收敛
    expect(sdf).toContain('float ftnAa = max(0.012, fwidth(ftnEdge) * (1.0 - ftnRead));'); // H3 AA 导数化
    expect(sdf).toContain('float ftnSolid(float ftnA0, float ftnRead0) {'); // H3b 剪影厚度保持
    expect(sdf).toContain('clamp((ftnA0 + (1.0 - ftnRead0) * 0.19 - 0.25) / 0.24, 0.0, 1.0)'); // solidify 重映射常数
    expect(assemble(track(createFortuneiCardDepthMaterial()), THREE.ShaderLib.depth).fragmentShader).toContain('smoothstep(0.9, 2.0, ftnLeafPx)'); // 门作用于表面/深度同串
  });

  it('JS 镜像：在场叶数谱结构性 ∈ [5, 7]（每小枝 4–7 叶 Verified 族内最多位工程定档——主 + 内对 + 中对恒在 5 基 + 外对各 92% ⇒ 下界 5 上界 7 ⊂ [4,7]；**结构性无 >7 叶卡**〔密度横照上段归族门缺口候选②〕）+ **单叶 aspect 恒 ∈ [5, 12] 换算锚带锁**（最大全宽 = L/A）+ 逐 jit 排布差异（卡间非复制）', () => {
    let sum = 0;
    let minN = 99;
    let maxN = 0;
    let sevenLeaf = 0;
    const N = 20000;
    for (let i = 0; i < N; i++) {
      const jit = fract(i * 0.61803);
      const n = leafCountJS(jit);
      sum += n;
      minN = Math.min(minN, n);
      maxN = Math.max(maxN, n);
      if (n === 7) sevenLeaf++;
    }
    expect(minN).toBeGreaterThanOrEqual(5); // 下界 ≥ 5（恒在 5 基）
    expect(maxN).toBe(7); // max = 7（**>7 叶卡结构性不存在**——工程定档上界）
    expect(sum / N, '叶数均值带（恒在 5 基 + 外对各 92%）').toBeGreaterThan(6.5);
    expect(sum / N).toBeLessThan(7.0);
    expect(sevenLeaf / N).toBeGreaterThan(0.7); // 7 叶卡多数（两门独立 92%）
    // 单叶 aspect 带锁（Spec §2 换算 Inferred——SDF 内单叶轮廓锚；族内宽域中位）
    for (let i = 0; i < 500; i++) {
      const jit = fract(i * 0.38197);
      for (let leafI = 0; leafI < 7; leafI++) {
        const asp = leafAspectJS(jit, leafI);
        expect(asp, `jit=${jit} leaf=${leafI}`).toBeGreaterThanOrEqual(LEAF_ASP_LO - 1e-9);
        expect(asp).toBeLessThanOrEqual(LEAF_ASP_HI + 1e-9);
      }
    }
    expect(LEAF_ASP_LO).toBeGreaterThanOrEqual(5); // 宽域中位下沿（propinqua 4.7 邻位）
    // 逐 jit 排布差异（相邻卡叶形不同——per-card hash 非复制）
    let diff = 0;
    for (let i = 0; i < 200; i++) {
      const u = 0.2 + (i % 20) * 0.03;
      const v = 2.0 + 0.1 + Math.floor(i / 20) * 0.04;
      if ((fortuneiLeafAlphaJS(u, v, 0.11) >= 0.5 ? 1 : 0) !== (fortuneiLeafAlphaJS(u, v, 0.57) >= 0.5 ? 1 : 0)) diff++;
    }
    expect(diff).toBeGreaterThan(5); // 卡间排布差异有效
  });

  it('JS 镜像：填充率疏卡带（High 0.004–0.06——7 叶谱 × aspect 5–12 细披针的结构性结果）+ Mid 程序瘦身近恒（|mid−high| < high×0.35——去弧非密度变体）+ Low 团远距密化（0.3–0.75）', () => {
    const fillOf = (variant: 'high' | 'mid' | 'low', jit: number): number => {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 90; i++) {
        for (let j = 0; j < 260; j++) {
          tot++;
          if (fortuneiLeafAlphaJS((i + 0.5) / 90, 2.0 + ((j + 0.5) / 260) * 0.97, jit, variant) >= 0.5) fill++;
        }
      }
      return fill / tot;
    };
    for (const jit of [0.11, 0.37, 0.62, 0.88]) {
      const high = fillOf('high', jit);
      const mid = fillOf('mid', jit);
      const low = fillOf('low', jit);
      expect(high, `jit=${jit} 疏卡带下沿`).toBeGreaterThan(0.004);
      expect(high, `jit=${jit} 疏卡带上沿`).toBeLessThan(0.06); // 实心板缺陷防线（7 叶细披针带）
      expect(Math.abs(mid - high), `jit=${jit} Mid 近恒带`).toBeLessThan(high * 0.35); // Mid = 程序瘦身（去弧）非密度变体
      expect(low, `jit=${jit} Low 团密化 >> High`).toBeGreaterThan(high * 4); // 团剪影远距密化
      expect(low).toBeGreaterThan(0.3);
      expect(low).toBeLessThan(0.75);
    }
  });

  it('两面色：gl_FrontFacing 路由 leafGreen 绿底 ↔ leafLower 灰绿提亮（「两面均具白色柔毛、下表面较密」FRPS=FOC Verified——**叶背密毛族内独有位**）+ 背面微糙 +0.06（毛被哑光读向）+ 薄叶微泽 roughness 0.48 + **条纹两面恒在**（底色路由之上叠加——非条纹门）', () => {
    const leaf = track(createFortuneiLeafCardMaterial());
    const shader = assemble(leaf, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain(`mix(${v3T(FORTUNEI_LEAF_GREEN_COLOR)}, ${v3T(FORTUNEI_LEAF_LOWER_COLOR)}, 1.0 - float(gl_FrontFacing))`); // 两面异色双锚路由
    const stripeIdx = shader.fragmentShader.indexOf('diffuseColor.rgb = mix(diffuseColor.rgb, ftnStCol');
    const baseIdx = shader.fragmentShader.indexOf('diffuseColor.rgb = mix(' + v3T(FORTUNEI_LEAF_GREEN_COLOR));
    expect(stripeIdx).toBeGreaterThan(baseIdx); // 条纹叠加在两面底色之后（两面恒在）
    expect(shader.fragmentShader).toContain('(1.0 - float(gl_FrontFacing)) * 0.06'); // 背面微糙（密毛）
    expect(leaf.roughness).toBe(0.48); // 薄叶微泽档
    expect(leaf.metalness).toBe(0);
    expect(leaf.map).toBeNull(); // 零贴图（D13）
  });

  it('absence：零齿载波（竹叶缘齿无源不编造）+ 零中脉线 + 他资产齿/裂载波不串种', () => {
    const { fragmentShader } = assemble(track(createFortuneiLeafCardMaterial()), THREE.ShaderLib.physical);
    for (const gone of ['ftnTooth', 'ftnSerr', 'ftnCren', 'ftnVein', 'ftnMidrib']) {
      expect(fragmentShader, `竹叶 absence：不应含 ${gone}`).not.toContain(gone);
    }
    for (const gone of ['65.97', '69.12', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27', '37.70', '31.42', '34.56', '40.84', '53.41']) {
      expect(fragmentShader, `不应含他资产齿/裂/波载波 ${gone}`).not.toContain(gone);
    }
  });
});

describe('观叶条纹载波（身份主位——族内首例叶面材质差分，位 2 裁定）', () => {
  it('条纹结构字面：横向条带 fract 化（条数 bandN ∈ [5.5, 9.0] per-leaf hash——5–10 条/叶 §4 照片三槽双问）+ per-leaf 覆盖 hash（cov = mix(covLo, covHi, ftnStH)——叶间波动 20–80% §4）+ 色相谱浅黄 ↔ 近白（white 主调 × yellow 混入）+ **龄相弱化「上强下弱」**（ftnAgeW = mix(0.5, 1.0, smoothstep(0.0, 0.85, y×2.5))——§4 双问一致按 Spec 事实非全龄恒定）+ 亚像素退化（band × ftnRd + (1−rd)×amp×0.30 远距混调残量——条带退化防闪烁）', () => {
    const leaf = assemble(track(createFortuneiLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.fragmentShader).toContain('float ftnAgeW = mix(0.5, 1.0, smoothstep(0.0, 0.85, clamp(vTreePos.y * 2.5, 0.0, 1.0)));'); // 龄相弱化门（上强下弱——树高锚同源）
    expect(leaf.fragmentShader).toContain('float ftnBandN = 5.5 + 3.5 * sin(ftnStH * 6.28318 + vFortuneiJit * 3.1);'); // 条数 5–10（§4）
    expect(leaf.fragmentShader).toContain('float ftnBc = (ftnStW * 0.5 + 0.5) * ftnBandN + ftnStH * 6.28318 + vFortuneiJit * 2.7;'); // 条带坐标（横向归一 × 条数 + per-leaf 相位——沿叶长轴恒定 = 纵条）
    expect(leaf.fragmentShader).toContain('float ftnBand = smoothstep(0.30, 0.48, ftnB) * (1.0 - smoothstep(0.52, 0.70, ftnB));'); // 平行条带
    expect(leaf.fragmentShader).toContain(v3T(FORTUNEI_STRIPE_WHITE_COLOR)); // 条纹白端主调锚在位
    expect(leaf.fragmentShader).toContain(v3T(FORTUNEI_STRIPE_YELLOW_COLOR)); // 条纹黄端变体锚在位
    expect(leaf.fragmentShader).toContain('float ftnStMix = ftnBand * ftnRd * ftnAmp + (1.0 - ftnRd) * ftnAmp * 0.30;'); // 近景条带 + 远距均化残量（亚像素退化）
    expect(leaf.fragmentShader).toContain('diffuseColor.rgb = mix(diffuseColor.rgb, ftnStCol, clamp(ftnStMix, 0.0, 1.0));'); // 条纹叠加主句
  });

  it('preset 双卡分叉（位 3——龄相特化第四型）：default cov [0.25, 0.85] × yellow 0.35 ∥ striped cov [0.55, 1.0] × yellow 0.175（强化重映射——「部分叶近半白」§4 + 偏白强化）；两卡 leaf GLSL 互异 + culm GLSL 互异（退化条痕）+ **depth 跨卡 GLSL 全等（dualCard——观叶色卡几何/深度零差分承证）**', () => {
    const leafDefault = assemble(track(createFortuneiLeafCardMaterial('high', 'default')), THREE.ShaderLib.physical);
    const leafStriped = assemble(track(createFortuneiLeafCardMaterial('high', 'striped')), THREE.ShaderLib.physical);
    expect(leafDefault.fragmentShader).toContain('float ftnCov = mix(0.25, 0.85, ftnStH);'); // default 覆盖带（§4 叶间波动 20–80%）
    expect(leafDefault.fragmentShader).toContain('ftnStH * 0.35'); // 黄端混入权（白端主调）
    expect(leafStriped.fragmentShader).toContain('float ftnCov = mix(0.55, 1.0, ftnStH);'); // striped 强化重映射（部分叶近半白）
    expect(leafStriped.fragmentShader).toContain('ftnStH * 0.175'); // 偏白强化（黄端混入减半）
    expect(leafDefault.fragmentShader).not.toBe(leafStriped.fragmentShader); // leaf 双卡分叉（条纹主位）
    const culmDefault = assemble(track(createFortuneiCulmMaterial('high', 'default')), THREE.ShaderLib.physical);
    const culmStriped = assemble(track(createFortuneiCulmMaterial('high', 'striped')), THREE.ShaderLib.physical);
    expect(culmDefault.fragmentShader).not.toBe(culmStriped.fragmentShader); // culm 双卡分叉（退化条痕）
    expect(culmDefault.fragmentShader).not.toContain('ftnCSt'); // default 零条痕段
    // depth 跨卡恒等（结构性——条纹纯色层；深度工厂零 preset 形参 = 观叶色卡
    // 几何/深度零差分的结构性承证，经 F5 bundle 同档对拍主断言）
    const bundleDefault = createFortuneiMaterials(FORTUNEI_SLOT0_PROFILE, 'high', 'default');
    const bundleStriped = createFortuneiMaterials(FORTUNEI_SLOT0_PROFILE, 'high', 'striped');
    track(bundleDefault.canopyDepth); track(bundleStriped.canopyDepth);
    expect(assemble(bundleDefault.canopyDepth, THREE.ShaderLib.depth).fragmentShader)
      .toBe(assemble(bundleStriped.canopyDepth, THREE.ShaderLib.depth).fragmentShader); // depth 跨卡恒等（dualCard 承证主断言）
  });

  it('档位递减（位 2）：High 全读向 ×1.0 → Mid 降载 ×0.75 → Low 整体花叶混色零条带（amp 带 default [0.18,0.32] ∥ striped [0.30,0.45]——「Low 整体花叶混色调」；零条带字面 ftnBand 不在 Low 片元）', () => {
    const high = assemble(track(createFortuneiLeafCardMaterial('high')), THREE.ShaderLib.physical);
    const mid = assemble(track(createFortuneiLeafCardMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createFortuneiLeafCardMaterial('low')), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('float ftnAmp = ftnCov * ftnAgeW * 1.0;'); // High 全读向
    expect(mid.fragmentShader).toContain('float ftnAmp = ftnCov * ftnAgeW * 0.75;'); // Mid 降载
    expect(low.fragmentShader).not.toContain('ftnBand'); // Low 零条带（整体混色）
    expect(low.fragmentShader).not.toContain('ftnBandN');
    expect(low.fragmentShader).toContain('float ftnLoAmp = mix(0.18, 0.32, vFortuneiJit) * ftnAgeW;'); // Low 混色幅度（default）
    const lowStriped = assemble(track(createFortuneiLeafCardMaterial('low', 'striped')), THREE.ShaderLib.physical);
    expect(lowStriped.fragmentShader).toContain('float ftnLoAmp = mix(0.30, 0.45, vFortuneiJit) * ftnAgeW;'); // Low 混色幅度（striped 强化档）
  });
});

describe('秆材质——弱谱两点 lerp + 单环最平档 + 宿存箨节部浅色带 + striped 退化条痕（弱化退化档语义）', () => {
  it('节相位反解字面：internode 曲线组 profile 直读注入（**族值通性曲线 base 0.18 / mid 1.75 / tip 0.50 / peak 0.55 零改型**——节间数值 Unknown 无改型证据 + nodeCount 22〔预算工程定档记档归族门〕）+ n(1) = 22 恒等式 + **节相位 High/Mid 注入 / Low 去（nigra/ventricosa 型）** + JS 镜像（单调递增）', () => {
    const culm = assemble(track(createFortuneiCulmMaterial()), THREE.ShaderLib.physical);
    const it = FORTUNEI_SLOT0_PROFILE.internode;
    const a1 = (it.internodeMidRatio - it.internodeBaseRatio) / it.internodePeakPos;
    const a2 = (it.internodeTipRatio - it.internodeMidRatio) / (1 - it.internodePeakPos);
    expect(culm.fragmentShader).toContain(`float ftnA1 = ${fmtT(a1)};`); // 曲线组 profile 直读（槽间恒等合法字面量）
    expect(culm.fragmentShader).toContain(`float ftnA2 = ${fmtT(a2)};`);
    expect(culm.fragmentShader).toContain('float ftnP = 0.55;');
    expect(culm.fragmentShader).toContain('float ftnR0 = 0.18;'); // 族值通性（零改型）
    expect(culm.fragmentShader).toContain(`return ${FORTUNEI_SLOT0_PROFILE.nodeCount.toFixed(1)} * ftnPhi / ftnPhiTot;`); // n(1) = 22（A5 归一不变量材质侧镜像）
    const mid = assemble(track(createFortuneiCulmMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('fortuneiNodeNum(vUv.y)'); // Mid 节相位在位
    const low = assemble(track(createFortuneiCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('fortuneiNodeNum'); // Low 去节相位
    // JS 镜像
    expect(fortuneiNodeNumJS(1.0)).toBeCloseTo(22, 6); // n(1) 恒等
    let prev = -1;
    for (let j = 0; j <= 200; j++) {
      const n = fortuneiNodeNumJS(j / 200);
      expect(n, `单调 t=${j / 200}`).toBeGreaterThan(prev);
      prev = n;
    }
  });

  it('弱谱两点 lerp：幼秆黄绿 ↔ 老秆淡绿黄 + per-culm ageT 直读单源（零 uAgeMix uniform；双卡直读零重映射——条纹龄相在叶位不在秆位）+ 键不随 profile 漂移', () => {
    const culm = assemble(track(createFortuneiCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.vertexShader).toContain('vFortuneiAgeT = aLeafRand;'); // 管组 ageT 透传（3a 烘焙单源）
    expect(culm.fragmentShader).toContain('float ftnAgeT = clamp(vFortuneiAgeT, 0.0, 1.0);'); // 双卡直读（零重映射）
    expect(culm.fragmentShader).toContain(`vec3 ftnCulm = mix(${v3T(FORTUNEI_CULM_YOUNG_COLOR)}, ${v3T(FORTUNEI_CULM_OLD_COLOR)}, ftnAgeT);`); // 弱谱两点 lerp 主句
    expect(culm.fragmentShader).not.toContain('uAgeMix'); // 谱宽归几何烘焙
    expect(culm.fragmentShader).not.toContain('mix(0.0, 0.40'); // 无 powder 型重映射
    expect(culm.fragmentShader).not.toContain('mix(0.58, 1.0'); // 无 nigra mature 型重映射
    expect(materialUniformsOf(track(createFortuneiCulmMaterial())).uAgeMix).toBeUndefined();
    const slot0 = track(createFortuneiCulmMaterial('high', 'default', FORTUNEI_SLOT0_PROFILE));
    const slot5 = track(createFortuneiCulmMaterial('high', 'default', FORTUNEI_SHAPE_PROFILES[5]));
    expect(slot0.customProgramCacheKey()).toBe(slot5.customProgramCacheKey()); // 键不随 profile 漂移（F4）
  });

  it('弱谱端点色差幅度链位：**族内谱端色差最小档**（两端恒 G 主相——色相轴不换；欧氏距离 < 45〔弱谱最小档——秆色非身份位：志书未载色相 + Single-source 照片不承重 + 秆被叶幕遮蔽 §3〕）', () => {
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const [yr, yg, yb] = rgb(FORTUNEI_CULM_YOUNG_COLOR);
    const [or_, og, ob] = rgb(FORTUNEI_CULM_OLD_COLOR);
    expect(yg).toBeGreaterThan(yr); // 幼端 G 主相（(111,143,90) 黄绿）
    expect(yg).toBeGreaterThan(yb);
    expect(og).toBeGreaterThan(or_); // 老端 G 主相（色相轴不换 = 弱谱定性）
    expect(og).toBeGreaterThan(ob);
    const dist = Math.hypot(or_ - yr, og - yg, ob - yb);
    expect(dist).toBeGreaterThan(25); // 谱端可辨（非同色）
    expect(dist).toBeLessThan(45); // 族内谱端色差最小档（vs multiplex ≈47.2 / propinqua ≈45.9 / ventricosa ≈77.6）
    expect(yr + yg + yb).toBe(111 + 143 + 90); // (111,143,90) 通道序锁
    expect(or_ + og + ob).toBe(138 + 154 + 96); // (138,154,96) 通道序锁
  });

  it('单环最平档（「竿环较平坦或微有隆起」FRPS=FOC——nodeRidgeScale 0.4 族内最平位的色侧读向：0.26 乘法暗化低档 × 枝盘门控；无 ring 颜色锚键——8 键冻结表无节环键，弱环不入色锚面）+ 单环（multiplex/ventricosa 型）+ 环宽 fwidth AA 化 + 逐节间微色 floor 阶梯 ±2% + High/Mid 在位 / Low 去', () => {
    const high = assemble(track(createFortuneiCulmMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('float ftnNodeN = fortuneiNodeNum(vUv.y);'); // 节号 COLOR 段计算
    expect(high.fragmentShader).toContain('float ftnRing1 = 1.0 - smoothstep(ftnRingW, ftnRingW * 2.5, ftnRingNear);'); // 单环
    expect(high.fragmentShader).not.toContain('ftnRing2'); // 无第二道环（vs 刚竹属双环）
    expect(high.fragmentShader).toContain('ftnCulm *= 1.0 - 0.26 * ftnRing1 * (0.5 + 0.5 * ftnBranchG);'); // 单环最平档（0.26 低档乘法暗化 + 枝盘门控）
    expect(high.fragmentShader).toContain('smoothstep(0.03, 0.17, vUv.y)'); // 枝下高域中值 0.10 过渡带（branchStart [0.08, 0.12] 直读——满秆低段）
    expect(high.fragmentShader).toContain('max(0.012, fwidth(ftnRingNear) * 0.8)'); // 环宽 AA 导数化
    expect(high.fragmentShader).toContain('sin(floor(ftnNodeN) * 2.399 + vFortuneiAgeT * 6.28318)'); // 节间微色（floor 阶梯 × ageT hash）
    expect(high.fragmentShader).toContain('ftnCulm *= 0.98 + 0.04 * ftnIntTint;'); // ±2% 弱谱保守档
    const mid = assemble(track(createFortuneiCulmMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('ftnRing1'); // Mid 单环保留
    const low = assemble(track(createFortuneiCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('ftnRingW'); // Low 去环带变量段
    expect(low.fragmentShader).not.toContain('ftnRingAmp');
  });

  it('宿存箨节部浅色带（「箨鞘宿存」FRPS=FOC 族内例外位 + 照片「节部或有浅色环」Single-source 弱读向——Step 1 可选器官判定段候选归 3b 材质面）：节侧偏移带 ×0.12 提亮 + High only（近景读向）', () => {
    const high = assemble(track(createFortuneiCulmMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('float ftnSheath = 1.0 - smoothstep(0.04, 0.15, abs(ftnRingNear - 0.08));'); // 宿存箨节侧偏移带
    expect(high.fragmentShader).toContain('ftnCulm *= 1.0 + 0.12 * ftnSheath;'); // 浅色环提亮（弱承证工程读向）
    const mid = assemble(track(createFortuneiCulmMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('ftnSheath'); // Mid 去宿存箨带（中距不可辨）
  });

  it('striped 退化条痕（preset 分叉位——观叶条纹的秆侧退化回声，弱读向非现实锚缺口候选⑧）：周向 7 周波 vnoise 阈带纵条 ≤6% 提亮 + High/Mid 注入（multiplex alphonse Mid 承重同判——**striped Mid 保留噪声库 / default Mid 零库**）/ Low 去 / default 零此段', () => {
    const stripedHigh = assemble(track(createFortuneiCulmMaterial('high', 'striped')), THREE.ShaderLib.physical);
    expect(stripedHigh.fragmentShader).toContain('float ftnCSt = smoothstep(0.62, 0.70, facVnoise(vec2(vUv.x * 7.0, vUv.y * 0.35)'); // 周向 7 周波纵条
    expect(stripedHigh.fragmentShader).toContain('ftnCulm *= 1.0 + 0.06 * ftnCSt'); // ≤6% 提亮（退化弱读向）
    const stripedMid = assemble(track(createFortuneiCulmMaterial('mid', 'striped')), THREE.ShaderLib.physical);
    expect(stripedMid.fragmentShader).toContain('ftnCSt'); // striped Mid 条痕在位
    expect(count(stripedMid.fragmentShader, 'facVnoise(')).toBeGreaterThan(0); // striped Mid 噪声库注入（差异记档——vs ventricosa Mid 零库）
    const defaultMid = assemble(track(createFortuneiCulmMaterial('mid', 'default')), THREE.ShaderLib.physical);
    expect(count(defaultMid.fragmentShader, 'facVnoise(')).toBe(0); // default Mid 零噪声库
    const stripedLow = assemble(track(createFortuneiCulmMaterial('low', 'striped')), THREE.ShaderLib.physical);
    expect(stripedLow.fragmentShader).not.toContain('ftnCSt'); // Low 去条痕（远距不可辨）
  });

  it('High 细节档：秆面微变 ±2%（弱谱保守档）+ 干基弱暗化（0.4m 锚等比带 0.0096–0.0384 = moso 0.30–1.20 × 0.4/12.5 换算）；Mid/Low 随档去 + absence（光滑无毛：零皮孔/沟脊/剥落 + 零白粉 + 零紫黑谱 + 零畸形段窗 + 零五先例串种）', () => {
    const high = assemble(track(createFortuneiCulmMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('float ftnTone = facVnoise('); // 秆面微变
    expect(high.fragmentShader).toContain('vec3(0.98 + 0.04 * ftnTone)'); // ±2% 弱谱保守档
    expect(high.fragmentShader).toContain('smoothstep(0.0096, 0.0384, vTreePos.y)'); // 干基弱暗化（0.4m 锚等比带）
    expect((0.30 / 12.5) * 0.4).toBeCloseTo(0.0096, 4); // 锚等比对账（moso 带下沿 × 0.4/12.5）
    expect((1.20 / 12.5) * 0.4).toBeCloseTo(0.0384, 4); // 锚等比对账（上沿）
    const mid = assemble(track(createFortuneiCulmMaterial('mid', 'default')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('ftnTone'); // Mid 去微变
    expect(count(mid.fragmentShader, 'facVnoise(')).toBe(0); // default Mid 零噪声库
    const low = assemble(track(createFortuneiCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(count(low.fragmentShader, 'facVnoise(')).toBe(0); // Low 零噪声库
    const leafLow = assemble(track(createFortuneiLeafCardMaterial('low')), THREE.ShaderLib.physical);
    const leafMid = assemble(track(createFortuneiLeafCardMaterial('mid')), THREE.ShaderLib.physical);
    expect(count(leafLow.fragmentShader, 'facVnoise(')).toBe(0); // canopy Mid/Low 零噪声库（叶团 High only）
    expect(count(leafMid.fragmentShader, 'facVnoise(')).toBe(0);
    for (const shader of [high, mid, low]) {
      for (const gone of ['ftnGroove', 'mosGroove', 'nigGroove', 'mulGroove', 'ppqGroove', 'vntGroove', 'lenticel', 'ftnLent', 'furrow', 'Moss', 'barkPlate', '剥落']) {
        expect(shader.fragmentShader, `光滑表面 absence：不应含 ${gone}`).not.toContain(gone);
      }
      // 无粉/紫黑/畸形段 absence（本种无证据不编造——差异⑤）
      expect(shader.fragmentShader, '零白粉权重').not.toContain('PowderW');
      expect(shader.fragmentShader, '零白粉色层').not.toContain('culmPowder');
      expect(shader.fragmentShader, '零基部暗紫').not.toContain('BasePurple');
      expect(shader.fragmentShader, '零紫黑谱（nigra 特有）').not.toContain('S4');
      expect(shader.fragmentShader, '零畸形段窗（ventricosa 特有）').not.toContain('BulgeGate');
      expect(shader.fragmentShader, '零畸形段刚度（ventricosa 特有）').not.toContain('Stiff');
      // 零族内他资产串种（复制改造零残留——变量/函数前缀全 ftn/fortunei；GLSL 串零族名）
      expect(shader.fragmentShader, '零 moso 标识残留').not.toContain('moso');
      expect(shader.fragmentShader, '零 nigra 标识残留').not.toContain('nigra');
      expect(shader.fragmentShader, '零 multiplex 标识残留').not.toContain('multiplex');
      expect(shader.fragmentShader, '零 propinqua 标识残留').not.toContain('propinqua');
      expect(shader.fragmentShader, '零 ventricosa 标识残留').not.toContain('ventricosa');
      expect(shader.fragmentShader).not.toContain('mosAgeT');
      expect(shader.fragmentShader).not.toContain('nigCulm');
      expect(shader.fragmentShader).not.toContain('mulJit');
      expect(shader.fragmentShader).not.toContain('ppqCulm');
      expect(shader.fragmentShader).not.toContain('vntCulm');
    }
  });

  it('秆底参：roughness 0.42 竹皮光洁档（「光滑无毛」FRPS=FOC——0.42 同值档独立记档）+ FrontSide + 构造色 culmYoung 记账位 + 零贴图', () => {
    const culm = track(createFortuneiCulmMaterial());
    expect(culm.roughness).toBe(0.42);
    expect(culm.metalness).toBe(0);
    expect(culm.color.getHex()).toBe(FORTUNEI_CULM_YOUNG_COLOR); // 记账位
    expect(culm.map).toBeNull();
  });

  it('秆透射域：0.06 实心低透（绿秆微透光感——moso/propinqua/ventricosa 同值档）+ 绿调透光色 + High/Mid 注入 / Low 去', () => {
    const culm = assemble(track(createFortuneiCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(culm.fragmentShader).toContain('vec3(0.34, 0.52, 0.26)'); // 绿调透光色
    expect(culm.fragmentShader).toContain('pow(ftnBackF, 3.0) * 0.06'); // 秆微透（绿秆档）
    const low = assemble(track(createFortuneiCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透射
  });
});

describe('透射——叶域 0.30 草质带同值档（竹族叶位同值链第六例；条纹为反射色层不进透射域）', () => {
  it('canopy 透射 0.30 + NUM_DIR_LIGHTS 守卫 + 黄绿透光色 + jitter 变奏 + Low 去 + 透射项零条纹色（ftnStCol 不进透射段）', () => {
    const leaf = assemble(track(createFortuneiLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(leaf.fragmentShader).toContain('directionalLights[0]');
    expect(leaf.fragmentShader).toContain('vftCardAlpha * 0.30'); // 透射峰值（草质带同值档）
    expect(leaf.fragmentShader).toContain('vec3(0.46, 0.84, 0.32)'); // 黄绿透光
    const transIdx = leaf.fragmentShader.indexOf('#if NUM_DIR_LIGHTS');
    const transBlock = leaf.fragmentShader.slice(transIdx, leaf.fragmentShader.indexOf('#endif', transIdx));
    expect(transBlock).not.toContain('ftnStCol'); // 条纹反射色层不进透射域
    const low = assemble(track(createFortuneiLeafCardMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透射
  });
});

describe('色锚单源（F1 冻结——FORTUNEI_PRESET_COLOR_ANCHORS 八键六消费值 import；GLSL 绝对赋值零手写 hex）', () => {
  it('六消费值逐位 = profile 冻结字面（culmYoung 0x6f8f5a / culmOld 0x8a9a60 / leafGreen 0x4d7c46 / leafLower 0x8fae86 / leafStripeWhite 0xdfe8d8 / leafStripeYellow 0xcfd39a）+ materials 常量 ↔ ANCHORS 表恒等 + ANCHORS ↔ profile 秆色组双源恒等 + 轴值断言（**族内首例观叶条纹键对**：白端主调高明度低饱和 / 黄端谱内变体 / 叶背灰绿提亮密毛位）+ **crown/crownStriped 双行零 GLSL 消费**（归 3c CROWN_PRESETS 双卡双行——ventricosa 单卡后回归）', () => {
    expect(FORTUNEI_CULM_YOUNG_COLOR).toBe(0x6f8f5a);
    expect(FORTUNEI_CULM_OLD_COLOR).toBe(0x8a9a60);
    expect(FORTUNEI_LEAF_GREEN_COLOR).toBe(0x4d7c46);
    expect(FORTUNEI_LEAF_LOWER_COLOR).toBe(0x8fae86);
    expect(FORTUNEI_STRIPE_WHITE_COLOR).toBe(0xdfe8d8);
    expect(FORTUNEI_STRIPE_YELLOW_COLOR).toBe(0xcfd39a);
    // materials 常量 ↔ ANCHORS 表恒等（DAG 契约锁）
    expect(FORTUNEI_CULM_YOUNG_COLOR).toBe(FORTUNEI_PRESET_COLOR_ANCHORS.culmYoung);
    expect(FORTUNEI_CULM_OLD_COLOR).toBe(FORTUNEI_PRESET_COLOR_ANCHORS.culmOld);
    expect(FORTUNEI_LEAF_GREEN_COLOR).toBe(FORTUNEI_PRESET_COLOR_ANCHORS.leafGreen);
    expect(FORTUNEI_LEAF_LOWER_COLOR).toBe(FORTUNEI_PRESET_COLOR_ANCHORS.leafLower);
    expect(FORTUNEI_STRIPE_WHITE_COLOR).toBe(FORTUNEI_PRESET_COLOR_ANCHORS.leafStripeWhite);
    expect(FORTUNEI_STRIPE_YELLOW_COLOR).toBe(FORTUNEI_PRESET_COLOR_ANCHORS.leafStripeYellow);
    // ANCHORS ↔ profile 秆色组双源恒等（表内单源对账——冻结表注释直句：端点两键与 culmMaterial 同值冻结）
    expect(FORTUNEI_PRESET_COLOR_ANCHORS.culmYoung).toBe(FORTUNEI_SLOT0_PROFILE.culmMaterial.culmColorYoung);
    expect(FORTUNEI_PRESET_COLOR_ANCHORS.culmOld).toBe(FORTUNEI_SLOT0_PROFILE.culmMaterial.culmColorOld);
    // 轴值断言（Spec §消费摘要/§4 文字谱承重工程锚的通道序锁）
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const [wr, wg, wb] = rgb(FORTUNEI_STRIPE_WHITE_COLOR);
    expect(wr + wg + wb).toBe(223 + 232 + 216); // 乳白通道序锁（高明度低饱和——白端主调）
    expect(Math.max(wr, wg, wb) - Math.min(wr, wg, wb)).toBeLessThan(20); // 近中性乳白（低饱和）
    const [yr, yg] = rgb(FORTUNEI_STRIPE_YELLOW_COLOR);
    expect(yr).toBeGreaterThan(wr - 30); // 黄端谱内变体（同谱邻位非换轴）
    expect(yg).toBeGreaterThan(yr - 10); // 浅黄 G 邻位
    const [gr, gg] = rgb(FORTUNEI_LEAF_GREEN_COLOR);
    const [, lg] = rgb(FORTUNEI_LEAF_LOWER_COLOR);
    expect(gg - gr).toBeGreaterThan(35); // 绿底 G 主相（(77,124,70)）
    expect(lg).toBeGreaterThan(gg); // 叶背灰绿（提亮一档——密毛毛被读向族内独有位）
    // crown 双行零 GLSL 消费（归 3c——双卡双行回归）
    const culm = assemble(track(createFortuneiCulmMaterial()), THREE.ShaderLib.physical);
    const leaf = assemble(track(createFortuneiLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(culm.fragmentShader).not.toContain(v3T(FORTUNEI_PRESET_COLOR_ANCHORS.crown));
    expect(leaf.fragmentShader).not.toContain(v3T(FORTUNEI_PRESET_COLOR_ANCHORS.crown));
    expect(culm.fragmentShader).not.toContain(v3T(FORTUNEI_PRESET_COLOR_ANCHORS.crownStriped));
    expect(leaf.fragmentShader).not.toContain(v3T(FORTUNEI_PRESET_COLOR_ANCHORS.crownStriped));
  });

  it('GLSL 零手写 hex：全部着色经锚表派生（fragmentShader 零 0x 字面）+ 六线性字面量在位（双卡组合抽查）', () => {
    for (const preset of ['default', 'striped'] as const) {
      const culm = assemble(track(createFortuneiCulmMaterial('high', preset)), THREE.ShaderLib.physical);
      const leaf = assemble(track(createFortuneiLeafCardMaterial('high', preset)), THREE.ShaderLib.physical);
      for (const shader of [culm, leaf]) {
        expect(shader.fragmentShader).not.toMatch(/0x[0-9a-fA-F]+/); // 零手写 hex 抽查（F1 红线）
      }
      expect(culm.fragmentShader).toContain(v3T(FORTUNEI_CULM_YOUNG_COLOR));
      expect(culm.fragmentShader).toContain(v3T(FORTUNEI_CULM_OLD_COLOR));
      expect(leaf.fragmentShader).toContain(v3T(FORTUNEI_LEAF_GREEN_COLOR));
      expect(leaf.fragmentShader).toContain(v3T(FORTUNEI_LEAF_LOWER_COLOR));
      expect(leaf.fragmentShader).toContain(v3T(FORTUNEI_STRIPE_WHITE_COLOR));
      expect(leaf.fragmentShader).toContain(v3T(FORTUNEI_STRIPE_YELLOW_COLOR));
    }
  });
});

describe("preset/level 结构性（F5 冻结签名 createFortuneiMaterials(profile, level, preset)——双卡 ['default', 'striped'] 位 3）", () => {
  it("preset 宽防御路由（缺省/'default'/'striped'/未知 → default 键恒等 GLSL / striped 键分叉）+ level 宽型语义路由（'mid' → mid / 'low'|'canopy' → low / 未知与数字 → high）", () => {
    const defaults = [
      track(createFortuneiCulmMaterial()),
      track(createFortuneiCulmMaterial('high')),
      track(createFortuneiCulmMaterial('high', 'default')),
      track(createFortuneiCulmMaterial('high', 'no-such-preset' as never)),
    ];
    for (const material of defaults) {
      expect(material.customProgramCacheKey()).toBe('fortunei:culm+dither'); // 恒 default 键
    }
    const base = assemble(defaults[0]!, THREE.ShaderLib.physical);
    for (const material of defaults.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader);
      expect(shader.fragmentShader).toBe(base.fragmentShader); // GLSL 全文一致（default 族）
    }
    expect(track(createFortuneiCulmMaterial('high', 'striped')).customProgramCacheKey()).toBe('fortunei:culm:striped+dither'); // striped 键分叉
    expect(track(createFortuneiCulmMaterial('mid')).customProgramCacheKey()).toBe('fortunei:culm:mid+dither');
    expect(track(createFortuneiCulmMaterial('low')).customProgramCacheKey()).toBe('fortunei:culm:low+dither');
    expect(track(createFortuneiCulmMaterial('canopy')).customProgramCacheKey()).toBe('fortunei:culm:low+dither'); // canopy = 最近配方 low
    expect(track(createFortuneiCulmMaterial(2)).customProgramCacheKey()).toBe('fortunei:culm+dither'); // 数字回退 high
    expect(track(createFortuneiCulmMaterial('weird')).customProgramCacheKey()).toBe('fortunei:culm+dither');
  });

  it('语义头注在位（路由可读性——body 注释行标注）', () => {
    expect(assemble(track(createFortuneiLeafCardMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('fortunei:leaf ——');
    expect(assemble(track(createFortuneiCulmMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('fortunei:culm —— 背光微透');
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文；双 preset 抽查）', () => {
    for (const preset of ['default', 'striped'] as const) {
      const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
        [track(createFortuneiCulmMaterial('high', preset)), track(createFortuneiCulmMaterial(undefined, preset)), THREE.ShaderLib.physical],
        [track(createFortuneiLeafCardMaterial('high', preset)), track(createFortuneiLeafCardMaterial(undefined, preset)), THREE.ShaderLib.physical],
        [track(createFortuneiCardDepthMaterial('high')), track(createFortuneiCardDepthMaterial()), THREE.ShaderLib.depth],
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
    }
  });

  it('分档缓存键：culm 6 + canopy 6 + depth 3 = **15 键互异**（level × preset 两维——leaf 随卡分叉 = 本资产键集差异记档〔vs multiplex leaf 3 键零分叉〕；配方变即键变——F4 档位×卡唯一）', () => {
    const keys = new Set<string>();
    const expectKey = (material: THREE.Material, key: string): void => {
      expect(material.customProgramCacheKey()).toBe(key);
      keys.add(material.customProgramCacheKey());
    };
    for (const preset of ['default', 'striped'] as const) {
      const ps = preset === 'striped' ? ':striped' : '';
      expectKey(track(createFortuneiCulmMaterial('high', preset)), `fortunei:culm${ps}+dither`);
      expectKey(track(createFortuneiCulmMaterial('mid', preset)), `fortunei:culm:mid${ps}+dither`);
      expectKey(track(createFortuneiCulmMaterial('low', preset)), `fortunei:culm:low${ps}+dither`);
      expectKey(track(createFortuneiLeafCardMaterial('high', preset)), `fortunei:leaf${ps}+dither`);
      expectKey(track(createFortuneiLeafCardMaterial('mid', preset)), `fortunei:leaf:mid${ps}+dither`);
      expectKey(track(createFortuneiLeafCardMaterial('low', preset)), `fortunei:leaf:low${ps}+dither`);
    }
    expectKey(track(createFortuneiCardDepthMaterial()), 'fortunei:leaf-depth'); // 深度不注入 dither（T021.3 一律不注入）+ 零 preset 维
    expectKey(track(createFortuneiCardDepthMaterial('mid')), 'fortunei:leaf-depth:mid');
    expectKey(track(createFortuneiCardDepthMaterial('low')), 'fortunei:leaf-depth:low');
    expect(keys.size).toBe(15); // 6 + 6 + 3 全互异
  });

  it('uTime 桥接三档不缺位（双 preset）', () => {
    for (const preset of ['default', 'striped'] as const) {
      for (const make of [createFortuneiCulmMaterial, createFortuneiLeafCardMaterial] as const) {
        for (const level of ['mid', 'low'] as const) {
          const material = track(make(level, preset));
          const materialUTime = materialUniformsOf(material).uTime;
          expect(materialUTime).toBeDefined();
          const shader = assemble(material, THREE.ShaderLib.physical);
          expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
        }
      }
    }
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享（uTime 桥接对象独立——dispose 安全）', () => {
    const a = track(createFortuneiCulmMaterial());
    const b = track(createFortuneiCulmMaterial());
    expect(a).not.toBe(b);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime);
    expect(new Set([
      track(createFortuneiCulmMaterial()).customProgramCacheKey(),
      track(createFortuneiLeafCardMaterial()).customProgramCacheKey(),
      track(createFortuneiCardDepthMaterial()).customProgramCacheKey(),
    ]).size).toBe(3);
  });
});

describe('单入口材质组（F5 冻结签名 createFortuneiMaterials(profile, level, preset) → { culm; canopy; canopyDepth }——件名 = 3a 入口消费名）', () => {
  it('件名契约（culm/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 透传分叉 + 每次调用三件全 new（D17）', () => {
    for (const preset of ['default', 'striped'] as const) {
      const bundle = createFortuneiMaterials(FORTUNEI_SLOT0_PROFILE, 'high', preset);
      expect(bundle.culm).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
      expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
      track(bundle.culm); track(bundle.canopy); track(bundle.canopyDepth);
      const directCulm = track(createFortuneiCulmMaterial('high', preset));
      const directLeaf = track(createFortuneiLeafCardMaterial('high', preset));
      expect(bundle.culm.customProgramCacheKey()).toBe(directCulm.customProgramCacheKey());
      expect(bundle.canopy.customProgramCacheKey()).toBe(directLeaf.customProgramCacheKey());
      expect(assemble(bundle.culm, THREE.ShaderLib.physical).fragmentShader)
        .toBe(assemble(directCulm, THREE.ShaderLib.physical).fragmentShader);
      expect(assemble(bundle.canopy, THREE.ShaderLib.physical).fragmentShader)
        .toBe(assemble(directLeaf, THREE.ShaderLib.physical).fragmentShader);
      const other = createFortuneiMaterials(FORTUNEI_SLOT0_PROFILE, 'high', preset);
      expect(bundle.culm).not.toBe(other.culm); // 每次调用三件全 new
      expect(bundle.canopy).not.toBe(other.canopy);
      expect(bundle.canopyDepth).not.toBe(other.canopyDepth);
      track(other.culm); track(other.canopy); track(other.canopyDepth);
    }
    // level 透传
    const midBundle = createFortuneiMaterials(FORTUNEI_SLOT0_PROFILE, 'mid', 'striped');
    track(midBundle.culm); track(midBundle.canopy); track(midBundle.canopyDepth);
    expect(midBundle.culm.customProgramCacheKey()).toBe('fortunei:culm:mid:striped+dither');
    expect(midBundle.canopyDepth.customProgramCacheKey()).toBe('fortunei:leaf-depth:mid');
  });
});

describe('结构完整性守卫（编译冒烟静态——跨 include 作用域 + 花括号配平 + 免循环采样纪律）', () => {
  it('全部档位 × 双卡组合：花括号配平 + include 展开 + 零未声明消费守卫（注入面完整）+ 零 atan + 注入顺序守卫', () => {
    for (const preset of ['default', 'striped'] as const) {
      for (const level of ['high', 'mid', 'low'] as const) {
        const culm = assemble(track(createFortuneiCulmMaterial(level, preset)), THREE.ShaderLib.physical);
        const leaf = assemble(track(createFortuneiLeafCardMaterial(level, preset)), THREE.ShaderLib.physical);
        const depth = assemble(track(createFortuneiCardDepthMaterial(level)), THREE.ShaderLib.depth);
        for (const shader of [culm, leaf, depth]) {
          expect(braceDelta(shader.fragmentShader)).toBe(0); // 花括号配平
          expect(braceDelta(shader.vertexShader)).toBe(0);
          const expanded = expandIncludes(shader.fragmentShader);
          expect(expanded.length).toBeGreaterThan(shader.fragmentShader.length); // include 可展开
          expect(shader.fragmentShader).not.toContain('atan('); // 全资产零 atan（成本纪律）
        }
        // 跨 include 作用域：culm 的 ftnAgeT 在 map 域内声明、roughness 域消费——注入顺序守卫
        expect(culm.fragmentShader.indexOf('float ftnAgeT')).toBeGreaterThan(-1);
        expect(culm.fragmentShader.indexOf('roughnessFactor = clamp(0.42'))
          .toBeGreaterThan(culm.fragmentShader.indexOf('float ftnAgeT')); // roughness 注入在 map 之后（ftnRing1 已声明）
        if (level !== 'low') {
          expect(culm.fragmentShader.indexOf('ftnRing1'))
            .toBeGreaterThan(culm.fragmentShader.indexOf('vec3 ftnCulm')); // 环带段在秆色段之后
        }
        // canopy 跨域变量预声明（vftCardAlpha/vftClumpR 在 map 前声明）
        expect(leaf.fragmentShader.indexOf('float vftCardAlpha = 1.0;'))
          .toBeLessThan(leaf.fragmentShader.indexOf('vftCardAlpha = ftnAlpha;'));
      }
    }
  });

  it('注入点缺失即抛（replaceOnce 纪律——故意破坏目标验证暴雷）', () => {
    const material = track(createFortuneiLeafCardMaterial());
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
