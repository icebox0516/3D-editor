/**
 * tests/runtime/procedural/tree/nigra/nigraMaterials.test.ts —— 紫竹竹秆 /
 * 披针簇生叶卡 / 卡影深度材质测试（T030.2 Step 3b，对称 mosoMaterials 测试
 * 范式：真实 THREE.ShaderLib 源组装，静态字符串断言 + SDF/节相位数值锚 JS
 * 镜像，零 WebGL；build()/资产入口归并行几何 agent 的资产测试，此处不覆盖）。
 *
 * **与 moso 测试的结构差异记档（本资产材质语义新增面）**：①**S1–S4 四点谱
 * 龄相分段插值**（绿→黄绿→棕褐→紫黑——vs moso 两点 lerp；分段节点等距 1/3
 * + 四端点锚在位断言 + **mature 卡 ageT 分布重映射**〔mix(0.58, 1.0, ageT)
 * 紫黑主导 ≈79% + S3 转色尾 ≈21% JS 镜像〕）；②**3 叶谱 SDF**（在场叶数
 * 结构性 ∈ [2,3]＝Spec「末级小枝具 2 或 3 叶」Verified 直句谱 + 单叶 aspect
 * **5.8–8.3 换算锚带锁**〔vs moso 6.9–8.5〕+ 无第四叶分支）；③**转色斑相**
 * （High only：S2 稀疏点斑 → S3 密斑——ageT 窗 + 密度场 + 紫黑斑色）；④
 * **受光灰紫 ∥ 背光黑紫 ramp**（N·L 乘性双色——High/Mid 注入 / Low 去）；
 * ⑤**两道节环等强近对称**（0.12/0.11 vs moso 0.14/0.08 主从——竿环≥箨环
 * Verified）；⑥**幼竿白粉 = ageT 低段属性**（pow(1−ageT,3) 非 preset 色层
 * ——mature 卡白粉近无结构性验证）；⑦风动树高锚 **6.0 m** 双向断言 + 密丛
 * 相位谱适配（空间波 1.24/0.82 波长 ~4.2m + 沿秆滞后 0.29167 = 0.14×12.5/6.0
 * 归一秆高）；⑧roughness 0.50 蜡质半哑光档 + 秆透射 0.04（花色苷高吸收
 * 值域链下移）+ absence 无浅纵沟（nigra Spec 无沟槽记载）+ **零 moso 串种**
 * （复制改造零残留断言）。
 *
 * **F2 双锁（3a 落地后补齐——合并对账提前达成）**：nigraGeometry 于 3b 会话内
 * 并行落地（NIGRA_UV_DOMAIN_THRESHOLD 1.5 / NIGRA_CARD_V_DOMAINS culm {0, 0.97} ∥
 * cluster {2.0, 2.97} 与材质侧本地常量实测逐位一致——零偏离）；本测试 import
 * 几何侧导出做两侧同值锁（moso F2 同款），几何侧域值漂移即红。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + 花括号配平 + 免循环
 * 采样纪律）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：两尺度字面 + 树高锚 6.0m 同源双向 + 秆/卡同串 +
 *   三档两卡顶点 GLSL 逐字一致 + aLeafRand 三 attribute 契约；
 * - 卡 uv 契约与深度：域路由 1.5（本地常量——3a 合并对账记档）+ 深度守卫
 *   初值 + 单一来源逐字相等 + SDF 跨 preset 恒同 + 深度 jitter 与表面同式
 *   + 风动不进 depth + 零噪声库；
 * - 竹叶 SDF 结构 + 域门 mix 红线 + 亚像素门 + JS 镜像（在场叶数谱 [2,3]
 *   直句谱 / 单叶 aspect 带锁 / 填充率带 / Mid 程序瘦身近恒 + Low 团密化）；
 * - 秆配方（四点谱 + mature 路由 + 斑相 + 双环等强 + 枝盘门控 + 节间微色 +
 *   幼粉低段 + ramp + 干基暗化 6m 锚等比 + 微变 + roughness 0.50 + 透射
 *   0.04 + absence）；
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
  createNigraCardDepthMaterial,
  createNigraCulmMaterial,
  createNigraLeafCardMaterial,
  createNigraMaterials,
  NIGRA_CULM_OLD_COLOR,
  NIGRA_CULM_STAGE_S2_COLOR,
  NIGRA_CULM_STAGE_S3_COLOR,
  NIGRA_CULM_YOUNG_COLOR,
  NIGRA_LEAF_LOWER_COLOR,
  NIGRA_LEAF_UPPER_COLOR,
  NIGRA_TREE_HEIGHT,
} from '../../../../../src/runtime/procedural/tree/nigra/nigraMaterials';
import {
  NIGRA_PRESET_COLOR_ANCHORS,
  NIGRA_SHAPE_PROFILES,
  NIGRA_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/nigra/nigraShapeProfile';
import {
  NIGRA_CARD_V_DOMAINS,
  NIGRA_UV_DOMAIN_THRESHOLD,
} from '../../../../../src/runtime/procedural/tree/nigra/nigraGeometry';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF 全文（单一来源比对用——nigSolid + nigraLeafAlpha 双函数串接） */
const leafSdfOf = (fragmentShader: string): string => {
  const solidIdx = fragmentShader.indexOf('float nigSolid(');
  return (solidIdx >= 0 ? extractSdf(fragmentShader, 'float nigSolid(') : '') + extractSdf(fragmentShader, 'float nigraLeafAlpha(');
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

/** 冻结接口派生数（与材质侧同式：卡宽/长比 = profile leafCardAspect 域中值 1.45 倒数——族校准终值带零偏离） */
const CARD_WL = 1 / (NIGRA_SLOT0_PROFILE.leafCardAspectMin + NIGRA_SLOT0_PROFILE.leafCardAspectSpan / 2);
/** 单叶长宽比带（Spec §2「7–10 × 约 1.2cm」换算 Inferred ≈5.8–8.3——宽 1.2cm 上带，下限低于 moso 6.9） */
const LEAF_ASP_LO = 5.8;
const LEAF_ASP_HI = 8.3;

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
 * 竹叶簇卡 SDF JS 镜像（与 nigraLeafSdfSource 逐式对应）：可解析域路径
 * （nigRead = 1——亚像素门需屏幕导数，JS 镜像只锁近景原值路径；退化域行为
 * 由字面断言覆盖）。variant = 'high'（3 叶 + 弧）/ 'mid'（3 叶去弧）/
 * 'low'（团）。**叶域门 = mix(−1, hw−|across|, inL)**（域外恒 −1——乘法
 * step 域外零化的整卡实心板缺陷防线镜像）。
 */
function nigraLeafAlphaJS(u: number, v: number, jit: number, variant: 'high' | 'mid' | 'low' = 'high'): number {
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

/** 单叶 aspect JS 镜像（最大全宽 = L/A——换算锚 5.8–8.3 带内逐叶） */
const leafAspectJS = (jit: number, i: number): number =>
  mix(LEAF_ASP_LO, LEAF_ASP_HI, 0.5 + 0.5 * Math.sin(jit * 6.28318 + i * 2.399));

/**
 * 秆节相位 JS 镜像（与 NIGRA_NODE_PHASE 逐式对应——internode 曲线组分段线性
 * ln 积分；profile 身份组直读：base 0.18 / mid 1.75 / tip 0.50 / peak 0.55
 * 〔同属通性外推零偏离〕+ nodeCount 36〔中部节间 25–30cm Verified 反推〕）。
 */
function nigraNodeNumJS(t: number): number {
  const it = NIGRA_SLOT0_PROFILE.internode;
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
  return NIGRA_SLOT0_PROFILE.nodeCount * phi / phiTot;
}

/** mature 卡 ageT 重映射 JS 镜像（mix(0.58, 1.0, ageT)——紫黑主导段分布） */
const matureAgeTJS = (ageT: number): number => clamp(mix(0.58, 1.0, clamp(ageT, 0, 1)), 0, 1);

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('culm/canopy 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createNigraCulmMaterial()),
      track(createNigraCulmMaterial('high', 'mature')),
      track(createNigraLeafCardMaterial()),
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
    const culm = track(createNigraCulmMaterial());
    const leaf = track(createNigraLeafCardMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 实例相位 + aBend/aLeafRand 3a 烘焙——两尺度〔位 7 沿承〕悬臂 + 细颤）', () => {
  it('aSeed/aBend/aLeafRand 三 attribute 顶点声明（F3——零新增 attribute 名，miscanthus:442-444 全族先例同构）；实例 hash fract(sin(...))（缺省 0 → 常数相位）；零除 aSeed；零 fract-on-position；卡 jitter = (aSeed + aLeafRand) 共享 hash', () => {
    const leaf = assemble(track(createNigraLeafCardMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(leaf.vertexShader).toContain(decl); // F3 三 attribute 并存
    }
    expect(leaf.vertexShader).toContain('fract(sin(aSeed * 107.317 + 6.3) * 43758.5453)'); // 实例个体相位 hash（与先例相位流 moso 103.717/5.1 去重）
    expect(leaf.vertexShader).toContain('float nigJitV = fract(sin((aSeed + aLeafRand) * 89.717 + 5.3) * 43758.5453);'); // 卡 jitter 共享 hash（aSeed 实例偏移 + aLeafRand 3a 烘焙 per-card posHash）
    expect(leaf.vertexShader).not.toMatch(/fract\(\s*sin\([^)]*position/); // 零 fract-on-position（撕裂防线）
    expect(leaf.vertexShader + leaf.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('尺度① 秆级低频大挠度悬臂：0.31Hz × 0.085m 顶（沿 moso 语义值不外推——位 7 幅度域无专项来源）× aBend 烘焙模态 × smoothstep 梢段门控（不复合平方防 arc⁴ 过阻尼）+ 密丛空间波（波长 ~4.2m——x 1.24/z 0.82 秆距 0.35–0.45m 适配）+ 沿秆滞后 0.29167 rad/m（= 0.14×12.5/6.0 归一秆高——全秆滞后恒量 1.75 rad）；静止弯垂归几何侧（纯风致零均值摆——无静态弯项）', () => {
    const culm = assemble(track(createNigraCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.vertexShader).toContain('float nigGate = smoothstep(0.05, 0.85, nigH);'); // 梢段响应集中门控
    expect(culm.vertexShader).toContain('float nigCane = aBend * nigGate * 0.085 * sin(uTime * 1.95 + nigCanePh);'); // 悬臂大挠度主成分（aBend 直乘——沿 moso 语义值）
    expect(culm.vertexShader).not.toContain('aBend * nigH * nigH'); // 不复合平方（烘焙模态已含——过阻尼防线）
    expect(culm.vertexShader).toContain(`float nigCanePh = nigPhase * 6.28318 + position.x * 1.24 + position.z * 0.82 + position.y * ${fmtT(0.14 * (12.5 / 6.0))};`); // 密丛空间波 + 归一秆高沿秆滞后（0.29167）
    expect(culm.vertexShader).not.toContain('tipDroop'); // 静止弯垂归几何侧 tipDroop 偏柔带（0.48–0.66 profile 承载）——材质零静态弯项
  });

  it('尺度② 叶簇高频细颤：19–25 rad/s × ≤5mm（轻小披针叶簇高频端）；树高锚 6.0m 同源（×0.16667）双向断言 ↔ profile slot-0 heightDomain 域中值 + 沿秆位置波 3.95833（= 1.9×12.5/6.0 归一秆高同则）', () => {
    const leaf = assemble(track(createNigraLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.vertexShader).toContain('float nigFlutW = 19.0 + 6.0 * nigJitV;'); // 19–25 rad/s（per-card hash 变奏）
    expect(leaf.vertexShader).toContain('aBend * 0.005 * sin(uTime * nigFlutW'); // ≤5mm × aBend 卡位权重
    expect(leaf.vertexShader).toContain(`position.y * ${fmtT(1.9 * (12.5 / 6.0))}`); // 细颤沿秆位置波归一秆高（3.95833）
    // 树高锚双向断言（conifer #8 同源口径红线）
    expect(leaf.vertexShader).toContain(`position.y * ${(1 / NIGRA_TREE_HEIGHT).toFixed(5)}`); // GLSL 含锚倒数派生字面量（toFixed(5) 与材质侧注入同式）
    expect((1 / 6.0).toFixed(5)).toBe('0.16667'); // 五位小数（材质注入格式）
    expect(NIGRA_TREE_HEIGHT).toBe(NIGRA_SLOT0_PROFILE.heightDomain[0] + NIGRA_SLOT0_PROFILE.heightDomain[1] / 2); // JS 锚 = profile 域中值同源直读（禁另设锚常数）
    expect(NIGRA_TREE_HEIGHT).toBeCloseTo(6.0, 6); // 锚漂移检测锁（单侧改域即红）
  });

  it('culm/canopy 风动同公式（同串出现）——秆卡不同摆撕裂穿防范', () => {
    const culm = assemble(track(createNigraCulmMaterial()), THREE.ShaderLib.physical);
    const leaf = assemble(track(createNigraLeafCardMaterial()), THREE.ShaderLib.physical);
    const windCore = 'float nigCane = aBend * nigGate * 0.085 * sin(uTime * 1.95 + nigCanePh);';
    expect(culm.vertexShader).toContain(windCore);
    expect(leaf.vertexShader).toContain(windCore);
  });

  it('风动三档两卡同源：三档 + 两卡顶点 GLSL 与 High 逐字一致（档间/卡间风相位一致 = 身份一致）', () => {
    const base = assemble(track(createNigraCulmMaterial()), THREE.ShaderLib.physical).vertexShader;
    const leafBase = assemble(track(createNigraLeafCardMaterial()), THREE.ShaderLib.physical).vertexShader;
    for (const level of ['mid', 'low', 'canopy', 2, 'weird'] as const) {
      expect(assemble(track(createNigraCulmMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(base);
      expect(assemble(track(createNigraLeafCardMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(leafBase);
    }
    expect(assemble(track(createNigraCulmMaterial('high', 'mature')), THREE.ShaderLib.physical).vertexShader).toBe(base); // preset 不动风动（mature = 纯色层路由）
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createNigraCulmMaterial()),
      track(createNigraCulmMaterial('high', 'mature')),
      track(createNigraLeafCardMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

describe('卡 uv 契约与深度材质（F2 冻结：秆管域 ⊂ [0,1) ∥ 卡域 ⊂ [2,3)，判别阈值 1.5——本地常量与 3a 导出双锁〔3a 落地后补齐〕）', () => {
  it('F2 几何导出锁：NIGRA_UV_DOMAIN_THRESHOLD = 1.5 = 本地域门字面 + 卡域窗口 0.97 = vTip − vBase + 域分隔不变量（culm.vTip < 1.5 < cluster.vBase）', () => {
    expect(NIGRA_UV_DOMAIN_THRESHOLD).toBe(1.5); // 3a 单源导出
    const depth = assemble(track(createNigraCardDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (nigUv.y >= 1.5) {'); // 3b 本地域门字面同值（双锁）
    expect(NIGRA_CARD_V_DOMAINS.cluster.vTip - NIGRA_CARD_V_DOMAINS.cluster.vBase).toBeCloseTo(0.97, 10); // 卡域归一窗口 = 3a 导出域宽（双锁）
    expect(NIGRA_CARD_V_DOMAINS.cluster.vBase).toBe(2.0); // ⊂ [2,3)
    expect(NIGRA_CARD_V_DOMAINS.culm.vTip).toBeLessThan(NIGRA_UV_DOMAIN_THRESHOLD); // 域分隔不变量：秆域上界 < 阈值
    expect(NIGRA_UV_DOMAIN_THRESHOLD).toBeLessThan(NIGRA_CARD_V_DOMAINS.cluster.vBase); // 阈值 < 卡域下界
    const leaf = assemble(track(createNigraLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.fragmentShader).toContain(`clamp((nigUv.y - 2.0) / ${fmtT(0.97)}, 0.001, 0.999)`); // 卡域归一窗口（顶边 0.03 安全边）
    expect(leaf.fragmentShader).toContain('float nigS = nigUv.x - 0.5;'); // 卡心居中（族规范）
    expect(leaf.fragmentShader).toContain(`float nigX = nigS / ${fmtT(CARD_WL)};`); // 长度单位折算（宽/长中值倒数）
    expect(CARD_WL).toBeCloseTo(1 / 1.45, 5); // profile 域中值对账（族校准终值带零偏离）
  });

  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；culm FrontSide 闭合实体；深度 RGBADepthPacking + alphaTest 0.5 + 守卫初值（X4000 口径）', () => {
    const leaf = track(createNigraLeafCardMaterial());
    expect(leaf.alphaTest).toBe(0.5);
    expect(leaf.alphaToCoverage).toBe(true);
    expect(leaf.side).toBe(THREE.DoubleSide);
    expect(leaf.defines?.USE_UV).toBe('');
    const culm = track(createNigraCulmMaterial());
    expect(culm.side).toBe(THREE.FrontSide); // 秆管闭合实体
    expect(culm.alphaTest).toBe(0); // 无裁切
    const depth = track(createNigraCardDepthMaterial());
    expect(depth).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(depth.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(depth.alphaTest).toBe(0.5);
    expect(depth.defines?.USE_UV).toBe('');
    const shader = assemble(depth, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('float nigD = 1.0;'); // 守卫初值（单返回——未初始化读绝不 < alphaTest 误裁影）
  });

  it('单一来源：nigraLeafAlpha 表面/深度函数全文逐字相等（档内同步）+ 三变体互异 + **SDF 跨 preset 逐字恒同**（mature = 纯 ageT 重映射色层）+ 深度 jitter 与表面共享表达式（影/表面叶形一致前提）', () => {
    const leafHigh = assemble(track(createNigraLeafCardMaterial()), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createNigraCardDepthMaterial()), THREE.ShaderLib.depth);
    expect(leafSdfOf(leafHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // High 同源
    for (const level of ['mid', 'low'] as const) {
      const surface = assemble(track(createNigraLeafCardMaterial(level)), THREE.ShaderLib.physical);
      const depth = assemble(track(createNigraCardDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depth.fragmentShader)); // 档内同源
    }
    expect(leafSdfOf(assemble(track(createNigraLeafCardMaterial('mid')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(leafHigh.fragmentShader)); // High 3 叶带弧 / Mid 3 叶去弧互异（程序瘦身）
    expect(leafSdfOf(assemble(track(createNigraLeafCardMaterial('low')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(assemble(track(createNigraLeafCardMaterial('mid')), THREE.ShaderLib.physical).fragmentShader)); // Mid 3 叶 / Low 团互异
    // preset 不进 canopy/depth（工厂无 preset 路由——两卡共享的结构性保证；件名 = 3a 入口消费名）
    const bundleA = createNigraMaterials(NIGRA_SLOT0_PROFILE, 'high', 'default');
    const bundleB = createNigraMaterials(NIGRA_SLOT0_PROFILE, 'high', 'mature');
    const leafA = assemble(track(bundleA.canopy), THREE.ShaderLib.physical);
    const leafB = assemble(track(bundleB.canopy), THREE.ShaderLib.physical);
    expect(leafA.fragmentShader).toBe(leafB.fragmentShader); // 双卡 canopy 逐字恒等
    expect(leafA.vertexShader).toBe(leafB.vertexShader);
    const depthA = assemble(track(bundleA.canopyDepth), THREE.ShaderLib.depth);
    const depthB = assemble(track(bundleB.canopyDepth), THREE.ShaderLib.depth);
    expect(depthA.fragmentShader).toBe(depthB.fragmentShader); // 双卡 depth 逐字恒等（深度色无关——Runtime 跨卡共享一份）
    // 深度顶点 jitter 与表面 NIGRA_WIND 共享表达式逐字一致（aSeed + aLeafRand 同源 hash——SDF alpha 逐位一致前提）
    const jitExpr = 'fract(sin((aSeed + aLeafRand) * 89.717 + 5.3) * 43758.5453)';
    expect(assemble(track(createNigraCardDepthMaterial()), THREE.ShaderLib.depth).vertexShader)
      .toContain(`vNigraJit = ${jitExpr};`);
    expect(assemble(track(createNigraLeafCardMaterial()), THREE.ShaderLib.physical).vertexShader)
      .toContain(`float nigJitV = ${jitExpr};`); // 同表达式双消费（表面 jitter 源 = 深度 jitter 源）
  });

  it('深度材质纪律：风动不进 depth（uTime 零消费）+ 零噪声库 + aSeed/aLeafRand 声明（缺省 0 安全路径——无除法）', () => {
    const shader = assemble(track(createNigraCardDepthMaterial()), THREE.ShaderLib.depth);
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（SOP §1.4）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
    expect(shader.vertexShader).toContain('attribute float aSeed;'); // jitter 同源（缺省 0 → 常数相位）
    expect(shader.vertexShader).toContain('attribute float aLeafRand;'); // 3a 烘焙 per-card jitter 宿主
  });
});

describe('竹叶 SDF——披针簇生聚合卡（3 叶谱收紧）+ 叶域门 mix 红线 + 亚像素退化门', () => {
  it('结构字面量：簇生点放射（nigNode 近卡基 + 主 90° / 左 148° / 右 32° 扇）+ **3 叶循环无第四叶分支**（在场 ∈ [2,3]——Spec「末级小枝具 2 或 3 叶」Verified 直句谱）+ 单叶披针轮廓（aspect 5.8–8.3 换算锚带内逐叶 + pow(tl,0.92) 峰位基偏 + 尖半指数 0.72 长渐尖 + 基半 1.55 窄基快展）+ 存在门（左右 88%）+ 叶内弧（High only）+ 坡宽 0.012', () => {
    const { fragmentShader } = assemble(track(createNigraLeafCardMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('vec2 nigNode = vec2((nigJit - 0.5) * 0.10, 0.16 + 0.05 * sin(nigJit * 5.3 + 1.1));'); // 簇生点
    expect(sdf).toContain('float nigPh = 1.5708 + (nigJit - 0.5) * 0.50;'); // 主叶 90°±14°
    expect(sdf).toContain('nigPh = 2.5830 + (0.5 - nigJit) * 0.44;'); // 左叶 148°
    expect(sdf).toContain('nigPh = 0.5585 + (nigJit - 0.5) * 0.44;'); // 右叶 32°
    expect(sdf).toContain('for (int nigI = 0; nigI < 3; nigI++) {'); // 3 叶循环（2–3 谱收紧）
    expect(sdf).not.toContain('nigSel > 2.5'); // 无第四叶分支（moso High 4 叶谱不复制——结构性收紧）
    expect(sdf).toContain(`float nigAsp = mix(${fmtT(LEAF_ASP_LO)}, ${fmtT(LEAF_ASP_HI)}, 0.5 + 0.5 * sin(nigJit * 6.28318 + nigSel * 2.399));`); // 单叶 aspect 换算锚带内逐叶
    expect(sdf).toContain('mix(1.55, 0.72, smoothstep(0.0, 0.55, nigTl))'); // 基半 1.55 / 尖半 0.72（先端长渐尖）
    expect(sdf).toContain('pow(clamp(nigTl, 0.0, 1.0), 0.92)'); // 峰位基偏 warp
    expect(sdf).toContain('step(0.12, 0.5 + 0.5 * sin(nigJit * 12.90'); // 左右叶 88% 存在门
    expect(sdf).toContain('nigAcross += nigCurve * nigTl * nigTl;'); // 叶内弧（High）
    expect(sdf).toContain('return nigSolid(clamp(nigEdge / nigAa + 0.5, 0.0, 1.0), nigRead);'); // 坡宽 0.012（细披针口径）
    const mid = leafSdfOf(assemble(track(createNigraLeafCardMaterial('mid')), THREE.ShaderLib.physical).fragmentShader);
    expect(mid).not.toContain('nigCurve'); // Mid 去叶内弧（程序瘦身）
    const low = leafSdfOf(assemble(track(createNigraLeafCardMaterial('low')), THREE.ShaderLib.physical).fragmentShader);
    expect(low).toContain('length(vec2(nigX / 0.50, (nigT - 0.46) / 0.44))'); // Low 椭圆团
    expect(low).toContain('nigDip'); // 簇生点侧微缺
  });

  it('叶域门 mix 红线：e = mix(−1, hw−|across|, 域门)——乘法 step 域外零化（整卡实心板缺陷）禁用（字面 + 镜像双锁）', () => {
    const { fragmentShader } = assemble(track(createNigraLeafCardMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('float nigInL = step(0.0, nigTl) * step(nigTl, 1.0) * nigEx;'); // 叶域门（tl ∈ [0,1] × 存在门）
    expect(sdf).toContain('float nigE = mix(-1.0, nigHw - abs(nigAcross), nigInL);'); // mix 形式（域外恒 −1）
    expect(sdf).not.toContain('nigHw - abs(nigAcross)) * step'); // 乘法形式禁用（域外零化 → max 后整卡 edge=0 → alpha 恒 0.5 实心板）
    // 镜像：远离叶轴的点 alpha < 0.5（非实心板——修复前全域 0.5）
    expect(nigraLeafAlphaJS(0.5, 2.2, 0.11)).toBeLessThan(0.5);
    expect(nigraLeafAlphaJS(0.2, 2.5, 0.37)).toBeLessThan(0.5);
    expect(nigraLeafAlphaJS(0.8, 2.35, 0.62)).toBeLessThan(0.5);
  });

  it('导数感知亚像素退化门（juniperus ⑥ 直承）：门带 (0.9, 2.0) 叶全宽 px（输入 0.045——nigra 叶宽上带 L/A 中值换算，较 moso 0.062 宽门更早开）+ H1 胶囊簇团收敛 + H3 AA 坡宽导数化 + H3b nigSolid 剪影厚度保持；fwidth = WebGL2 内建（表面/深度两 pass 通用）', () => {
    const { fragmentShader } = assemble(track(createNigraLeafCardMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('float nigLeafPx = 0.045 / max(fwidth(nigUv.x), 1e-4);'); // 叶全宽 px 门输入
    expect(sdf).toContain('float nigRead = smoothstep(0.9, 2.0, nigLeafPx);'); // 门带（近景 ≥2px 原值）
    expect(sdf).toContain('nigHw = mix(nigHw, 0.055, (1.0 - nigRead) * 0.9);'); // H1 簇团收敛
    expect(sdf).toContain('float nigAa = max(0.012, fwidth(nigEdge) * (1.0 - nigRead));'); // H3 AA 导数化
    expect(sdf).toContain('float nigSolid(float nigA0, float nigRead0) {'); // H3b 剪影厚度保持（juniperus 同式）
    expect(sdf).toContain('clamp((nigA0 + (1.0 - nigRead0) * 0.19 - 0.25) / 0.24, 0.0, 1.0)'); // solidify 重映射常数
    expect(assemble(track(createNigraCardDepthMaterial()), THREE.ShaderLib.depth).fragmentShader).toContain('smoothstep(0.9, 2.0, nigLeafPx)'); // 门作用于表面/深度同串
  });

  it('JS 镜像：在场叶数谱结构性 ∈ [2, 3]（Spec「末级小枝具 2 或 3 叶」直句——左右门近反相 3.2 rad ≈ π ⇒ 不同时缺席 min=2；主叶恒在 / 3 叶卡多数；**结构性无 4 叶卡**〔vs moso 2–4 谱〕）+ **单叶 aspect 恒 ∈ [5.8, 8.3] 换算锚带锁**（最大全宽 = L/A）+ 逐 jit 排布差异（卡间非复制）', () => {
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
    expect(maxN).toBe(3); // max = 3（上限收紧——**4 叶卡结构性不存在**〔近缘差分④ vs moso 2–4〕）
    expect(sum / N, '叶数均值带（主恒在 + 左右各 88%）').toBeGreaterThan(2.5);
    expect(sum / N).toBeLessThan(3.05);
    expect(threeLeaf / N).toBeGreaterThan(0.5); // 3 叶卡多数（两门独立 88%）
    // 单叶 aspect 带锁（Spec §2 换算 Inferred——SDF 内单叶轮廓锚）
    for (let i = 0; i < 500; i++) {
      const jit = fract(i * 0.38197);
      for (let leafI = 0; leafI < 3; leafI++) {
        const asp = leafAspectJS(jit, leafI);
        expect(asp, `jit=${jit} leaf=${leafI}`).toBeGreaterThanOrEqual(LEAF_ASP_LO - 1e-9);
        expect(asp).toBeLessThanOrEqual(LEAF_ASP_HI + 1e-9);
      }
    }
    // 逐 jit 排布差异（相邻卡叶形不同——per-card hash 非复制）
    let diff = 0;
    for (let i = 0; i < 200; i++) {
      const u = 0.2 + (i % 20) * 0.03;
      const v = 2.0 + 0.1 + Math.floor(i / 20) * 0.04;
      if ((nigraLeafAlphaJS(u, v, 0.11) >= 0.5 ? 1 : 0) !== (nigraLeafAlphaJS(u, v, 0.57) >= 0.5 ? 1 : 0)) diff++;
    }
    expect(diff).toBeGreaterThan(5); // 卡间排布差异有效
  });

  it('JS 镜像：填充率疏卡带（High 0.004–0.05——3 叶谱 × aspect 5.8–8.3 宽披针的结构性结果：单卡绿量由枝盘卡数量承载 + 亚像素门中距收敛）+ Mid 程序瘦身近恒（|mid−high| < high×0.35——去弧非密度变体）+ Low 团远距密化（0.3–0.75）', () => {
    const fillOf = (variant: 'high' | 'mid' | 'low', jit: number): number => {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 90; i++) {
        for (let j = 0; j < 260; j++) {
          tot++;
          if (nigraLeafAlphaJS((i + 0.5) / 90, 2.0 + ((j + 0.5) / 260) * 0.97, jit, variant) >= 0.5) fill++;
        }
      }
      return fill / tot;
    };
    for (const jit of [0.11, 0.37, 0.62, 0.88]) {
      const high = fillOf('high', jit);
      const mid = fillOf('mid', jit);
      const low = fillOf('low', jit);
      expect(high, `jit=${jit} 疏卡带下沿`).toBeGreaterThan(0.004);
      expect(high, `jit=${jit} 疏卡带上沿`).toBeLessThan(0.05); // 实心板缺陷防线（3 叶宽披针带——较 moso 上沿放宽）
      expect(Math.abs(mid - high), `jit=${jit} Mid 近恒带`).toBeLessThan(high * 0.35); // Mid = 程序瘦身（去弧）非密度变体
      expect(low, `jit=${jit} Low 团密化 >> High`).toBeGreaterThan(high * 4); // 团剪影远距密化
      expect(low).toBeGreaterThan(0.3);
      expect(low).toBeLessThan(0.75);
    }
  });

  it('两面色：gl_FrontFacing 路由 leafUpper 翠绿 ↔ leafLower 淡绿（「叶翠绿–中绿」+ 上面深/下面淡——「绿叶、紫竿」高对比并置的叶侧锚）+ 背面微糙 +0.05 + 薄叶微泽 roughness 0.48', () => {
    const leaf = track(createNigraLeafCardMaterial());
    const shader = assemble(leaf, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain(`mix(${v3T(NIGRA_LEAF_UPPER_COLOR)}, ${v3T(NIGRA_LEAF_LOWER_COLOR)}, 1.0 - float(gl_FrontFacing))`); // 两面异色双锚路由
    expect(shader.fragmentShader).toContain('(1.0 - float(gl_FrontFacing)) * 0.05'); // 背面微糙
    expect(leaf.roughness).toBe(0.48); // 薄叶微泽档（「质薄」[1][2]）
    expect(leaf.metalness).toBe(0);
    expect(leaf.map).toBeNull(); // 零贴图（D13）
  });

  it('absence：零齿载波（竹叶缘齿无源不编造）+ 零中脉线 + 他资产齿/裂载波不串种', () => {
    const { fragmentShader } = assemble(track(createNigraLeafCardMaterial()), THREE.ShaderLib.physical);
    for (const gone of ['nigTooth', 'nigSerr', 'nigCren', 'nigVein', 'nigMidrib']) {
      expect(fragmentShader, `竹叶 absence：不应含 ${gone}`).not.toContain(gone);
    }
    for (const gone of ['65.97', '69.12', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27', '37.70', '31.42', '34.56', '40.84', '53.41']) {
      expect(fragmentShader, `不应含他资产齿/裂/波载波 ${gone}`).not.toContain(gone);
    }
  });
});

describe('秆材质——S1–S4 四点谱龄相 + mature 重映射 + 斑相 + 双环等强 + ramp（紫黑相身份承重）', () => {
  it('节相位反解字面：internode 曲线组 profile 直读注入（base 0.18 / mid 1.75 / tip 0.50 / peak 0.55——同属通性零偏离 + nodeCount 36〔中部节间 25–30cm Verified 反推〕）+ n(1) = 36 恒等式 + JS 镜像（基密段前 5% 已过 >4 节 / 单调递增 / 峰位 n(0.55) ∈ [21, 25]）', () => {
    const culm = assemble(track(createNigraCulmMaterial()), THREE.ShaderLib.physical);
    const it = NIGRA_SLOT0_PROFILE.internode;
    const a1 = (it.internodeMidRatio - it.internodeBaseRatio) / it.internodePeakPos;
    const a2 = (it.internodeTipRatio - it.internodeMidRatio) / (1 - it.internodePeakPos);
    expect(culm.fragmentShader).toContain(`float nigA1 = ${fmtT(a1)};`); // 曲线组 profile 直读（槽间恒等合法字面量）
    expect(culm.fragmentShader).toContain(`float nigA2 = ${fmtT(a2)};`);
    expect(culm.fragmentShader).toContain('float nigP = 0.55;');
    expect(culm.fragmentShader).toContain(`return ${NIGRA_SLOT0_PROFILE.nodeCount.toFixed(1)} * nigPhi / nigPhiTot;`); // n(1) = 36（A5 归一不变量材质侧镜像）
    // JS 镜像
    expect(nigraNodeNumJS(1.0)).toBeCloseTo(36, 6); // n(1) 恒等
    expect(nigraNodeNumJS(0.05)).toBeGreaterThan(4); // 基密段（前 5% 高度 ~5 节——36 节 × moso 同曲线比例）
    expect(nigraNodeNumJS(0.55)).toBeGreaterThan(21); // 峰位节号带
    expect(nigraNodeNumJS(0.55)).toBeLessThan(25);
    let prev = -1;
    for (let j = 0; j <= 200; j++) {
      const n = nigraNodeNumJS(j / 200);
      expect(n, `单调 t=${j / 200}`).toBeGreaterThan(prev);
      prev = n;
    }
  });

  it('四点谱龄相：S1 绿→S2 黄绿→S3 棕褐→S4 紫黑 分段插值（分段节点等距 1/3——位 3「端点扩展非新通道」）+ 四端点锚绝对赋值在位 + per-culm ageT 直读单源（零 uAgeMix uniform）+ 键不随 profile 漂移', () => {
    const culm = assemble(track(createNigraCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.vertexShader).toContain('vNigraAgeT = aLeafRand;'); // 管组 ageT 透传（3a 烘焙单源）
    expect(culm.fragmentShader).toContain('if (nigAgeT < 0.33333) {'); // 分段节点 1/3
    expect(culm.fragmentShader).toContain('} else if (nigAgeT < 0.66667) {'); // 分段节点 2/3
    expect(culm.fragmentShader).toContain(`mix(${v3T(NIGRA_CULM_YOUNG_COLOR)}, ${v3T(NIGRA_CULM_STAGE_S2_COLOR)}, nigAgeT * 3.0)`); // S1→S2
    expect(culm.fragmentShader).toContain(`mix(${v3T(NIGRA_CULM_STAGE_S2_COLOR)}, ${v3T(NIGRA_CULM_STAGE_S3_COLOR)}, nigAgeT * 3.0 - 1.0)`); // S2→S3
    expect(culm.fragmentShader).toContain(`mix(${v3T(NIGRA_CULM_STAGE_S3_COLOR)}, ${v3T(NIGRA_CULM_OLD_COLOR)}, clamp(nigAgeT * 3.0 - 2.0, 0.0, 1.0))`); // S3→S4
    expect(culm.fragmentShader).not.toContain('uAgeMix'); // 谱宽归几何烘焙（Step 2 设计②单源——材质侧通道废除）
    expect(materialUniformsOf(track(createNigraCulmMaterial())).uAgeMix).toBeUndefined();
    const slot0 = track(createNigraCulmMaterial('high', 'default', NIGRA_SLOT0_PROFILE));
    const slot5 = track(createNigraCulmMaterial('high', 'default', NIGRA_SHAPE_PROFILES[5]));
    expect(slot0.customProgramCacheKey()).toBe(slot5.customProgramCacheKey()); // 键不随 profile 漂移（F4——槽差异全在 attribute/几何侧）
  });

  it('mature 卡 ageT 分布重映射（零几何差分纯色层路由——位 2）：mix(0.58, 1.0, ageT) 压分布至紫黑主导段 + JS 镜像（S4 段〔ageT ≥ 2/3〕占 ≈79% + S3 转色尾 ≈21%——「以紫黑为主」直句谱 + 最幼秆 ageT 0.58 仍 > S3 段中点）+ default 直读', () => {
    const def = assemble(track(createNigraCulmMaterial('high', 'default')), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('float nigAgeT = clamp(vNigraAgeT, 0.0, 1.0);'); // default 直读（常态混龄三色）
    const mature = assemble(track(createNigraCulmMaterial('high', 'mature')), THREE.ShaderLib.physical);
    expect(mature.fragmentShader).toContain('float nigAgeT = clamp(mix(0.58, 1.0, clamp(vNigraAgeT, 0.0, 1.0)), 0.0, 1.0);'); // mature 重映射字面
    // JS 镜像：紫黑主导分布
    const N = 20000;
    let s4 = 0;
    for (let i = 0; i < N; i++) {
      const ageT = fract(i * 0.61803);
      if (matureAgeTJS(ageT) >= 2 / 3) s4++;
    }
    expect(s4 / N, 'mature 分布 S4 紫黑段占比').toBeGreaterThan(0.75);
    expect(s4 / N).toBeLessThan(0.85);
    expect(matureAgeTJS(0.0)).toBeCloseTo(0.58, 10); // 最幼秆仍 > S3 段中点（成熟相非全黑——少量转色秆读向保留）
    expect(matureAgeTJS(1.0)).toBe(1.0);
    // 差异仅 ageT 路由段：两卡顶点 GLSL 全等 + 四点谱/环带/节间段逐字一致（mature ≠ 几何二态）
    expect(def.vertexShader).toBe(mature.vertexShader); // 顶点（风动）全等
    for (const same of [
      'if (nigAgeT < 0.33333) {',
      `mix(${v3T(NIGRA_CULM_STAGE_S3_COLOR)}, ${v3T(NIGRA_CULM_OLD_COLOR)}, clamp(nigAgeT * 3.0 - 2.0, 0.0, 1.0))`,
      'float nigNodeN = nigraNodeNum(vUv.y);',
      'float nigRingAmp = 0.55 + 0.45 * nigBranchG;',
      'sin(floor(nigNodeN) * 2.399',
    ]) {
      expect(def.fragmentShader).toContain(same); // 四点谱/环带/节间段两卡逐字一致
      expect(mature.fragmentShader).toContain(same);
    }
  });

  it('幼竿白粉 = ageT 低段属性（位 3——非 preset 色层路由，两卡共用同段）：pow(1−ageT, 3) 权重 + 乘性微提亮 0.55 弱档 + roughness 粉面微糙 +0.08；mature 卡白粉近无（ageT ≥ 0.58 ⇒ 权重 ≤ 0.074）结构性验证', () => {
    const culm = assemble(track(createNigraCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.fragmentShader).toContain('float nigPowderW = pow(1.0 - nigAgeT, 3.0);'); // 白粉权重（ageT 低段属性）
    expect(culm.fragmentShader).toContain('nigPowderW * 0.55'); // 乘性微提亮（「密被细柔毛及白粉」弱档）
    expect(culm.fragmentShader).toContain('nigPowderW * 0.08'); // 粉面微糙（roughness 注入）
    // 两卡共用同段（非 preset 分叉——mature 白粉近无为 ageT 分布的结构性结果非路由差异）
    const mature = assemble(track(createNigraCulmMaterial('high', 'mature')), THREE.ShaderLib.physical);
    expect(mature.fragmentShader).toContain('float nigPowderW = pow(1.0 - nigAgeT, 3.0);');
    expect(mature.fragmentShader).not.toContain('nigBloom'); // 无 moso powder 型色层路由（位 3——本物种两卡不消费）
    expect(Math.pow(1 - 0.58, 3)).toBeLessThan(0.075); // mature 最幼秆白粉权重近无
  });

  it('转色斑相（High only）：S2 稀疏点斑 → S3 密斑（Spec §5 [4] 分期——ageT 窗 smoothstep + 密度场稀疏→密 + vnoise 斑块场节间粒度 + per-culm 相位偏移 + 紫黑斑色乘性压暗偏紫）；Mid/Low 无斑相', () => {
    const high = assemble(track(createNigraCulmMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('float nigSpotWin = smoothstep(0.12, 0.30, nigAgeT) * (1.0 - smoothstep(0.70, 0.90, nigAgeT));'); // 斑相窗（S1 无斑 / S4 均一紫黑窗归零）
    expect(high.fragmentShader).toContain('float nigDens = mix(0.30, 1.0, smoothstep(0.28, 0.62, nigAgeT));'); // 密度稀疏→密
    expect(high.fragmentShader).toContain('facVnoise(vec2(vUv.x * 7.0, vUv.y * 20.0) + vec2(vNigraAgeT * 41.7, vNigraAgeT * 57.3))'); // 斑块场（节间尺度粒度 + per-culm 相位偏移）
    expect(high.fragmentShader).toContain('vec3(0.55, 0.50, 0.60)'); // 紫黑斑色（乘性压暗偏紫）
    const mid = assemble(track(createNigraCulmMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('nigSpot'); // Mid 去斑相（中距三色混置由底色谱承载）
    const low = assemble(track(createNigraCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('nigSpot'); // Low 去斑相
  });

  it('节环带：High 两道环**等强近对称**（箨环 0.12 + 竿环 0.11 偏移 0.062——「竿环与箨环均隆起、竿环高于箨环或两环等高」Spec §4 Verified vs moso 0.14/0.08 主从）+ 枝盘段强/裸秆段弱门控（0.55+0.45×smoothstep(枝下高 0.60 过渡带)）+ 环宽 fwidth AA 化 + 逐节间微色 floor 阶梯（× per-culm ageT hash）；Mid 单环；Low 去环带', () => {
    const high = assemble(track(createNigraCulmMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('float nigNodeN = nigraNodeNum(vUv.y);');
    expect(high.fragmentShader).toContain('float nigRing1 = 1.0 - smoothstep(nigRingW, nigRingW * 2.5, nigRingNear);'); // 主环
    expect(high.fragmentShader).toContain('abs(nigRingNear - 0.062)'); // 第二道环（竿环偏移）
    expect(high.fragmentShader).toContain('(0.12 * nigRing1 - 0.11 * nigRing2) * nigRingAmp'); // 两环暗带等强近对称（0.12/0.11 vs moso 0.14/0.08）
    expect(Math.abs(0.12 - 0.11)).toBeLessThan(0.02); // 近对称档（两环均隆起 Verified——方向假定暗环记档归位 3）
    expect(high.fragmentShader).toContain('float nigRingAmp = 0.55 + 0.45 * nigBranchG;'); // 枝盘门控
    expect(high.fragmentShader).toContain('smoothstep(0.53, 0.67, vUv.y)'); // 枝下高域中值 0.60 过渡带（branchStart [0.55, 0.65] 直读）
    expect(high.fragmentShader).toContain('max(0.012, fwidth(nigRingNear) * 0.8)'); // 环宽 AA 导数化
    expect(high.fragmentShader).toContain('sin(floor(nigNodeN) * 2.399 + vNigraAgeT * 6.28318)'); // 节间微色（floor 阶梯 × ageT hash）
    const mid = assemble(track(createNigraCulmMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('nigRing1'); // Mid 单环保留
    expect(mid.fragmentShader).not.toContain('nigRing2'); // Mid 去第二道环
    const low = assemble(track(createNigraCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('nigraNodeNum(vUv.y)'); // Low 去节环（远距节律归几何秆列）
    expect(low.fragmentShader).not.toContain('nigRing');
  });

  it('受光灰紫 ∥ 背光黑紫光照 ramp（Spec §5 Verified 双色读向 + 采样带亮部 B≥R,G [4]）：N·L 乘性 mix（背光 vec3(0.80,0.74,0.86) 黑紫加深 ↔ 受光 vec3(1.12,1.08,1.18) 灰紫泛蜡光）+ High/Mid 注入 / Low 去（远距双色 ramp 不可辨）', () => {
    const high = assemble(track(createNigraCulmMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('#ifndef FLAT_SHADED'); // vNormal 消费守卫（几何缺 normal 时 three 判定 FLAT_SHADED 剔除 vNormal 声明——ramp 整段优雅退化；真实路径 3a normal 恒在位不触发——编译验证实测教训记档）
    expect(high.fragmentShader).toContain('float nigLit = saturate(dot(normalize(vNormal), -directionalLights[0].direction));'); // 受光因子（主光方向）
    expect(high.fragmentShader).toContain('mix(vec3(0.80, 0.74, 0.86), vec3(1.12, 1.08, 1.18), nigLit * 0.8 + 0.1)'); // 双色 ramp
    expect(high.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0'); // 无平行光守卫
    const mid = assemble(track(createNigraCulmMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('float nigLit ='); // Mid 保留（中景观秆双色读向）
    const low = assemble(track(createNigraCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('nigLit'); // Low 去 ramp
  });

  it('High 细节档：秆面微变 ±2%（蜡质均匀弱档）+ 干基弱暗化（6.0m 锚等比带 0.15–0.60）；Mid/Low 随档去 + 噪声库仅 High 注入（Mid/Low 零采样零库）+ absence（蜡质表面：零皮孔/沟脊/剥落/苔藓 + **零浅纵沟**——nigra Spec 无沟槽记载不编造 + 零 moso 串种——复制改造零残留）', () => {
    const high = assemble(track(createNigraCulmMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('float nigTone = facVnoise('); // 秆面微变
    expect(high.fragmentShader).toContain('vec3(0.98 + 0.04 * nigTone)'); // ±2% 蜡质均匀弱档（vs moso ±2.5%）
    expect(high.fragmentShader).toContain('smoothstep(0.15, 0.60, vTreePos.y)'); // 干基弱暗化（6.0m 锚等比带）
    const mid = assemble(track(createNigraCulmMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('nigTone'); // Mid 去微变
    expect(count(mid.fragmentShader, 'facVnoise(')).toBe(0); // Mid 零噪声库（采样与定义双零——去斑相去微变）
    const low = assemble(track(createNigraCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(count(low.fragmentShader, 'facVnoise(')).toBe(0); // Low 零噪声库
    const leafLow = assemble(track(createNigraLeafCardMaterial('low')), THREE.ShaderLib.physical);
    const leafMid = assemble(track(createNigraLeafCardMaterial('mid')), THREE.ShaderLib.physical);
    expect(count(leafLow.fragmentShader, 'facVnoise(')).toBe(0); // canopy Mid/Low 零噪声库（叶团 High only）
    expect(count(leafMid.fragmentShader, 'facVnoise(')).toBe(0);
    for (const shader of [high, mid, low]) {
      for (const gone of ['nigGroove', 'mosGroove', 'lenticel', 'nigLent', 'furrow', 'Moss', 'barkPlate', '剥落']) {
        expect(shader.fragmentShader, `蜡质表面 absence：不应含 ${gone}`).not.toContain(gone);
      }
      // 零 moso 串种（复制改造零残留——变量/函数前缀全 nig/nigra）
      expect(shader.fragmentShader, '零 moso 标识残留').not.toContain('moso');
      expect(shader.fragmentShader).not.toContain('mosAgeT');
      expect(shader.fragmentShader).not.toContain('mosCulm');
    }
  });

  it('秆底参：roughness 0.50 蜡质半哑光缎面档（「半哑光缎面微光，无镜面高光」Spec §5 Verified——vs moso 0.42 竹皮光洁档）+ FrontSide + 构造色 culmYoung 记账位 + 零贴图', () => {
    const culm = track(createNigraCulmMaterial());
    expect(culm.roughness).toBe(0.5);
    expect(0.5).toBeGreaterThan(0.42); // 半哑光暗于 moso 竹皮光洁档（链位记档）
    expect(culm.metalness).toBe(0);
    expect(culm.color.getHex()).toBe(NIGRA_CULM_YOUNG_COLOR); // 记账位（GLSL 域内四点谱绝对赋色）
    expect(culm.map).toBeNull();
  });

  it('秆透射域：0.04 实心低透（紫黑花色苷高吸收「背光面纯黑」读向——< moso 0.06 值域链下移）+ 暗紫透光色 + High/Mid 注入 / Low 去', () => {
    const culm = assemble(track(createNigraCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(culm.fragmentShader).toContain('vec3(0.30, 0.26, 0.34)'); // 暗紫透光色
    expect(culm.fragmentShader).toContain('pow(nigBackF, 3.0) * 0.04'); // 秆微透（高吸收低透）
    expect(0.04).toBeLessThan(0.06); // < moso 秆域（值域链下移记档）
    const low = assemble(track(createNigraCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透射
  });
});

describe('透射——叶域 0.30 草质带同值档（「质薄」[1][2] Verified——值域链 moso = iris = hem = nigra 0.30）', () => {
  it('canopy 透射 0.30 + NUM_DIR_LIGHTS 守卫 + 黄绿透光色 + jitter 变奏 + Low 去', () => {
    const leaf = assemble(track(createNigraLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(leaf.fragmentShader).toContain('directionalLights[0]');
    expect(leaf.fragmentShader).toContain('nigCardAlpha * 0.30'); // 透射峰值（草质带同值档）
    expect(leaf.fragmentShader).toContain('vec3(0.46, 0.84, 0.32)'); // 黄绿透光
    const low = assemble(track(createNigraLeafCardMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透射
  });
});

describe('色锚单源（F1 冻结——NIGRA_PRESET_COLOR_ANCHORS 八键六消费值 import；GLSL 绝对赋值零手写 hex）', () => {
  it('六消费值逐位 = profile 冻结字面（culmYoung 0x6b774c / culmStageS2 0x727152 / culmStageS3 0x615141 / culmOld 0x574f53 / leafUpper 0x46753f / leafLower 0x86a878）+ materials 常量 ↔ ANCHORS 表恒等 + ANCHORS ↔ profile 秆色组双源恒等 + 轴值断言（紫黑 B≥G 偏紫通道序 / 翠绿 G 主相 / 两面色淡绿端提亮）+ **crown/crownMature 零 GLSL 消费**（归 3c CROWN_PRESETS 双行）', () => {
    expect(NIGRA_CULM_YOUNG_COLOR).toBe(0x6b774c);
    expect(NIGRA_CULM_STAGE_S2_COLOR).toBe(0x727152);
    expect(NIGRA_CULM_STAGE_S3_COLOR).toBe(0x615141);
    expect(NIGRA_CULM_OLD_COLOR).toBe(0x574f53);
    expect(NIGRA_LEAF_UPPER_COLOR).toBe(0x46753f);
    expect(NIGRA_LEAF_LOWER_COLOR).toBe(0x86a878);
    // materials 常量 ↔ ANCHORS 表恒等（DAG 契约锁）
    expect(NIGRA_CULM_YOUNG_COLOR).toBe(NIGRA_PRESET_COLOR_ANCHORS.culmYoung);
    expect(NIGRA_CULM_STAGE_S2_COLOR).toBe(NIGRA_PRESET_COLOR_ANCHORS.culmStageS2);
    expect(NIGRA_CULM_STAGE_S3_COLOR).toBe(NIGRA_PRESET_COLOR_ANCHORS.culmStageS3);
    expect(NIGRA_CULM_OLD_COLOR).toBe(NIGRA_PRESET_COLOR_ANCHORS.culmOld);
    expect(NIGRA_LEAF_UPPER_COLOR).toBe(NIGRA_PRESET_COLOR_ANCHORS.leafUpper);
    expect(NIGRA_LEAF_LOWER_COLOR).toBe(NIGRA_PRESET_COLOR_ANCHORS.leafLower);
    // ANCHORS ↔ profile 秆色组双源恒等（表内单源对账——冻结表注释直句：端点两键与 culmMaterial 同值冻结）
    expect(NIGRA_PRESET_COLOR_ANCHORS.culmYoung).toBe(NIGRA_SLOT0_PROFILE.culmMaterial.culmColorYoung);
    expect(NIGRA_PRESET_COLOR_ANCHORS.culmOld).toBe(NIGRA_SLOT0_PROFILE.culmMaterial.culmColorOld);
    // 轴值断言（PMC 采样带 [4] Inferred 工程锚的通道序锁）
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const [yr, yg] = rgb(NIGRA_CULM_YOUNG_COLOR);
    expect(yg - yr).toBe(12); // S1 均一绿主相（G−R = 12——(107,119,76)）
    const [s2r, s2g] = rgb(NIGRA_CULM_STAGE_S2_COLOR);
    expect(Math.abs(s2g - s2r)).toBeLessThan(2); // S2 黄绿（G≈R——(114,113,82)）
    const [s3r, s3g] = rgb(NIGRA_CULM_STAGE_S3_COLOR);
    expect(s3r - s3g).toBe(16); // S3 棕褐（R 抬升——(97,81,65)）
    const [or_, og, ob] = rgb(NIGRA_CULM_OLD_COLOR);
    expect(ob).toBeGreaterThan(og); // S4 紫黑 B≥G 偏紫通道序（(87,79,83)——petunidin/malvidin 花色苷机理佐证）
    const [ur, ug] = rgb(NIGRA_LEAF_UPPER_COLOR);
    const [, lg] = rgb(NIGRA_LEAF_LOWER_COLOR);
    expect(ug - ur).toBe(47); // 上面翠绿主相（G−R = 47——(70,117,63)）
    expect(lg).toBeGreaterThan(ug); // 下面淡绿（提亮一档）
    expect(ug).toBeGreaterThan(or_); // 叶翠绿 × 秆紫黑高对比并置（明度差拉开——第一视觉特征）
    // crown 双键零 GLSL 消费（归 3c）
    const culm = assemble(track(createNigraCulmMaterial('high', 'mature')), THREE.ShaderLib.physical);
    const leaf = assemble(track(createNigraLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(culm.fragmentShader).not.toContain(v3T(NIGRA_PRESET_COLOR_ANCHORS.crown));
    expect(culm.fragmentShader).not.toContain(v3T(NIGRA_PRESET_COLOR_ANCHORS.crownMature));
    expect(leaf.fragmentShader).not.toContain(v3T(NIGRA_PRESET_COLOR_ANCHORS.crown));
    expect(leaf.fragmentShader).not.toContain(v3T(NIGRA_PRESET_COLOR_ANCHORS.crownMature));
  });

  it('GLSL 零手写 hex：全部着色经锚表派生（fragmentShader 零 0x 字面）+ 六线性字面量在位', () => {
    const culm = assemble(track(createNigraCulmMaterial('high', 'mature')), THREE.ShaderLib.physical);
    const leaf = assemble(track(createNigraLeafCardMaterial()), THREE.ShaderLib.physical);
    for (const shader of [culm, leaf]) {
      expect(shader.fragmentShader).not.toMatch(/0x[0-9a-fA-F]+/); // 零手写 hex 抽查（F1 红线）
    }
    expect(culm.fragmentShader).toContain(v3T(NIGRA_CULM_YOUNG_COLOR));
    expect(culm.fragmentShader).toContain(v3T(NIGRA_CULM_STAGE_S2_COLOR));
    expect(culm.fragmentShader).toContain(v3T(NIGRA_CULM_STAGE_S3_COLOR));
    expect(culm.fragmentShader).toContain(v3T(NIGRA_CULM_OLD_COLOR));
    expect(leaf.fragmentShader).toContain(v3T(NIGRA_LEAF_UPPER_COLOR));
    expect(leaf.fragmentShader).toContain(v3T(NIGRA_LEAF_LOWER_COLOR));
  });
});

describe('双卡 preset 路由与 level 宽型（F5 冻结签名 createNigraMaterials(profile, level, preset)）', () => {
  it("缺省/'default'/未知 preset 回退 default；'mature' 重映射；level 宽型语义路由（'mid' → mid / 'low'|'canopy' → low / 未知与数字 → high）", () => {
    const variants = [
      track(createNigraCulmMaterial()),
      track(createNigraCulmMaterial('high')),
      track(createNigraCulmMaterial('high', 'default')),
      track(createNigraCulmMaterial('high', 'no-such-preset' as never)),
    ];
    for (const material of variants) {
      expect(material.customProgramCacheKey()).toBe('nigra:culm+dither'); // 回退 default
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader);
      expect(shader.fragmentShader).toBe(base.fragmentShader); // GLSL 全文一致
    }
    expect(track(createNigraCulmMaterial('mid')).customProgramCacheKey()).toBe('nigra:culm:mid+dither');
    expect(track(createNigraCulmMaterial('low')).customProgramCacheKey()).toBe('nigra:culm:low+dither');
    expect(track(createNigraCulmMaterial('canopy')).customProgramCacheKey()).toBe('nigra:culm:low+dither'); // canopy = 最近配方 low
    expect(track(createNigraCulmMaterial(2)).customProgramCacheKey()).toBe('nigra:culm+dither'); // 数字回退 high
    expect(track(createNigraCulmMaterial('weird')).customProgramCacheKey()).toBe('nigra:culm+dither');
  });

  it('语义头注在位（路由可读性——body 注释行标注）', () => {
    expect(assemble(track(createNigraLeafCardMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('nigra:leaf ——');
    expect(assemble(track(createNigraCulmMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('nigra:culm —— 背光微透');
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createNigraCulmMaterial()), track(createNigraCulmMaterial('high')), THREE.ShaderLib.physical],
      [track(createNigraCulmMaterial('high', 'mature')), track(createNigraCulmMaterial('high', 'mature')), THREE.ShaderLib.physical],
      [track(createNigraLeafCardMaterial()), track(createNigraLeafCardMaterial('high')), THREE.ShaderLib.physical],
      [track(createNigraCardDepthMaterial()), track(createNigraCardDepthMaterial('high')), THREE.ShaderLib.depth],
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
    expectKey(track(createNigraCulmMaterial()), 'nigra:culm+dither');
    expectKey(track(createNigraCulmMaterial('mid')), 'nigra:culm:mid+dither');
    expectKey(track(createNigraCulmMaterial('low')), 'nigra:culm:low+dither');
    expectKey(track(createNigraCulmMaterial('high', 'mature')), 'nigra:culm:mature+dither');
    expectKey(track(createNigraCulmMaterial('mid', 'mature')), 'nigra:culm:mid:mature+dither');
    expectKey(track(createNigraCulmMaterial('low', 'mature')), 'nigra:culm:low:mature+dither');
    expectKey(track(createNigraLeafCardMaterial()), 'nigra:leaf+dither');
    expectKey(track(createNigraLeafCardMaterial('mid')), 'nigra:leaf:mid+dither');
    expectKey(track(createNigraLeafCardMaterial('low')), 'nigra:leaf:low+dither');
    expectKey(track(createNigraCardDepthMaterial()), 'nigra:leaf-depth'); // 深度不注入 dither（T021.3 一律不注入）
    expectKey(track(createNigraCardDepthMaterial('mid')), 'nigra:leaf-depth:mid');
    expectKey(track(createNigraCardDepthMaterial('low')), 'nigra:leaf-depth:low');
    expect(keys.size).toBe(12); // 6 + 3 + 3 全互异
  });

  it('uTime 桥接三档两卡不缺位', () => {
    for (const make of [createNigraCulmMaterial, createNigraLeafCardMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    expect(materialUniformsOf(track(createNigraCulmMaterial('mid', 'mature'))).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享（uTime 桥接对象独立——dispose 安全）', () => {
    const a = track(createNigraCulmMaterial());
    const b = track(createNigraCulmMaterial());
    expect(a).not.toBe(b);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime);
    expect(new Set([
      track(createNigraCulmMaterial()).customProgramCacheKey(),
      track(createNigraLeafCardMaterial()).customProgramCacheKey(),
      track(createNigraCardDepthMaterial()).customProgramCacheKey(),
    ]).size).toBe(3);
  });
});

describe('单入口材质组（F5 冻结签名 createNigraMaterials(profile, level, preset) → { culm; canopy; canopyDepth }——件名 = 3a 入口消费名）', () => {
  it('件名契约（culm/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + canopy/depth 不随卡 + 每次调用三件全 new（D17）', () => {
    for (const preset of ['default', 'mature'] as const) {
      const bundle = createNigraMaterials(NIGRA_SLOT0_PROFILE, 'high', preset);
      expect(bundle.culm).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
      expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
      track(bundle.culm); track(bundle.canopy); track(bundle.canopyDepth);
      const directCulm = track(createNigraCulmMaterial('high', preset));
      expect(bundle.culm.customProgramCacheKey()).toBe(directCulm.customProgramCacheKey());
      expect(assemble(bundle.culm, THREE.ShaderLib.physical).fragmentShader)
        .toBe(assemble(directCulm, THREE.ShaderLib.physical).fragmentShader);
    }
    const a = createNigraMaterials(NIGRA_SLOT0_PROFILE, 'high', 'default');
    const b = createNigraMaterials(NIGRA_SLOT0_PROFILE, 'high', 'default');
    expect(a.culm).not.toBe(b.culm); // 每次调用三件全 new
    expect(a.canopy).not.toBe(b.canopy);
    expect(a.canopyDepth).not.toBe(b.canopyDepth);
    // level 透传
    const midBundle = createNigraMaterials(NIGRA_SLOT0_PROFILE, 'mid', 'mature');
    track(midBundle.culm); track(midBundle.canopy); track(midBundle.canopyDepth);
    expect(midBundle.culm.customProgramCacheKey()).toBe('nigra:culm:mid:mature+dither');
    expect(midBundle.canopyDepth.customProgramCacheKey()).toBe('nigra:leaf-depth:mid');
  });
});

describe('结构完整性守卫（编译冒烟静态——跨 include 作用域 + 花括号配平 + 免循环采样纪律）', () => {
  it('全部档位×卡组合：花括号配平 + include 展开 + 零未声明消费守卫（注入面完整）+ 零 atan + 四点谱分支花括号配平（if/else 分段结构）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of ['default', 'mature'] as const) {
        const culm = assemble(track(createNigraCulmMaterial(level, preset)), THREE.ShaderLib.physical);
        const leaf = assemble(track(createNigraLeafCardMaterial(level)), THREE.ShaderLib.physical);
        const depth = assemble(track(createNigraCardDepthMaterial(level)), THREE.ShaderLib.depth);
        for (const shader of [culm, leaf, depth]) {
          expect(braceDelta(shader.fragmentShader)).toBe(0); // 花括号配平
          expect(braceDelta(shader.vertexShader)).toBe(0);
          const expanded = expandIncludes(shader.fragmentShader);
          expect(expanded.length).toBeGreaterThan(shader.fragmentShader.length); // include 可展开
          expect(shader.fragmentShader).not.toContain('atan('); // 全资产零 atan（成本纪律）
        }
        // 跨 include 作用域：culm 的 nigAgeT/nigPowderW 在 map 域内声明、roughness 域消费——注入顺序守卫
        expect(culm.fragmentShader.indexOf('float nigPowderW')).toBeGreaterThan(-1);
        expect(culm.fragmentShader.indexOf('roughnessFactor = clamp(0.50 + nigPowderW'))
          .toBeGreaterThan(culm.fragmentShader.indexOf('float nigPowderW')); // roughness 注入在 map 之后（nigPowderW 已声明）
        // canopy 跨域变量预声明（nigCardAlpha/nigClumpR 在 map 前声明）
        expect(leaf.fragmentShader.indexOf('float nigCardAlpha = 1.0;'))
          .toBeLessThan(leaf.fragmentShader.indexOf('nigCardAlpha = nigAlpha;'));
      }
    }
  });

  it('注入点缺失即抛（replaceOnce 纪律——故意破坏目标验证暴雷）', () => {
    const material = track(createNigraLeafCardMaterial());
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
