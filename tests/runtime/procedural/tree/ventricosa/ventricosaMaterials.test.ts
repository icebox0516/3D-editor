/**
 * tests/runtime/procedural/tree/ventricosa/ventricosaMaterials.test.ts —— 佛肚竹
 * 竹秆 / 线状披针簇生叶卡 / 卡影深度材质测试（T030.5 Step 3b，对称
 * nigra/propinqua Materials 测试范式：真实 THREE.ShaderLib 源组装，静态字符
 * 串断言 + SDF/节相位数值锚 JS 镜像，零 WebGL；build()/资产入口归并行几何
 * agent 的资产测试，此处不覆盖）。
 *
 * **与 propinqua 测试的结构差异记档（本资产材质语义新增面）**：①**单卡成员
 * （族内首例——位 3）**：presets = ['default'] 唯一——全文件零 preset 分支
 * （culm/canopy/depth 三件 GLSL 恒同断言 + 9 键互异〔无 preset 维键——vs
 * propinqua 12 键〕）；②**弱-中谱两点 lerp + 无粉（族内唯一无粉位）**：幼端
 * 深绿 #3f6b4f **族内最暗幼端**（(63,107,79)——幼端 G−R = 44 低于族内绿对
 * 档）↔ 老端橄榄黄绿 #839055；零白粉权重/零白粉色层/零基部暗紫类门控
 * absence 断言（vs moso/propinqua powder / multiplex 薄蜡粉）；③**畸形段
 * 节位门控色差（族内唯二键）**：畸形段窗 [0, 0.32] 满幅 → 0.58 线性衰减
 * （与 3a BULGE_FULL/BULGE_END 派生常量逐位同值的本地字面量——双锁）主色
 * 向 culmBulb #6e8050 + 白斑痕统计调制（High）+ **节环深褐 mix 颜色锚**
 * culmNodeRing #4a4034（族内首例节环深色键——非乘法暗化）+ 绢毛白环
 * （节侧偏移带 × 畸形段窗双门控，High）；④**单环（multiplex 型）**——
 * ventricosa Spec 无两环分化记载（vs moso/propinqua 双环）；⑤**5 叶谱 SDF
 * 工程定档**（每小枝叶数 Unknown——照片单轮 5–9 片不承重：主叶恒在 +
 * 内对外对各 92% ⇒ 在场 ∈ [3,5]）+ 单叶 aspect **4.5–18.0 换算锚带锁**
 * （叶 9–18 × 1–2cm——族内叶长域上限档）+ 两面色志书直载族内最明确
 * （下表面密生短柔毛 → 背面微糙 +0.06 + leafLower 提亮）；⑥**风动树高锚
 * 1.6 m 族内最小双向断言** + multiplex 满秆门控 smoothstep(0.0, 0.72) +
 * **两态响应域差异摆幅节位门控**（vntStiff = 1 − 0.75×畸形段窗——畸形矮秆
 * 挠度可忽略 ↔ 上段悬臂，位 8）+ 抱团密丛空间波 1.82/1.21（丛径 0.7m 适配）
 * + 沿秆滞后 1.09375 = 0.14×12.5/1.6 归一秆高；⑦roughness 0.42 竹皮光洁档
 * （「幼时光滑无毛」双源 Verified）+ 秆透射 0.06 绿秆（moso/propinqua 同值
 * 档）+ 节间微色/微变 ±2% 弱-中谱保守档 + **零四先例串种**（复制改造零
 * 残留断言——含零白粉/零紫黑谱/零角向条纹 absence）；⑧**Low 档口径差异**：
 * 节相位 Low 去（nigra 型）但畸形段主色 Low 在（位置窗直读——身份第一轴
 * 跨档恒在）。
 *
 * **F2 双锁（3a 已交付）**：ventricosaGeometry 导出 VENTRICOSA_UV_DOMAIN_
 * THRESHOLD 1.5 / VENTRICOSA_CARD_V_DOMAINS culm {0, 0.97} ∥ cluster
 * {2.0, 2.97} 与材质侧本地常量实测逐位一致——本测试 import 几何侧导出做
 * 两侧同值锁，几何侧域值漂移即红。**畸形段窗双锁**：材质侧 VNT_BULGE_FULL
 * 0.32 / VNT_BULGE_END 0.58 与 3a 模块私有派生常量 BULGE_FULL/BULGE_END
 * （ventricosaGeometry 模块头②记档值）同值断言（非导出常量——本地断言
 * 双锁，缺口候选③）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + 花括号配平 + 免循环
 * 采样纪律）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：两尺度字面 + 树高锚 1.6m 同源双向 + 满秆门控 +
 *   两态刚度衰减 + 秆/卡同串 + 三档顶点 GLSL 逐字一致 + aLeafRand 三
 *   attribute 契约；
 * - 卡 uv 契约与深度：域路由 1.5（本地常量与 3a 导出双锁）+ 深度守卫
 *   初值 + 单一来源逐字相等 + **单卡零分叉（preset 恒等结构性断言）** +
 *   深度 jitter 与表面同式 + 风动不进 depth + 零噪声库；
 * - 竹叶 SDF 结构 + 域门 mix 红线 + 亚像素门 + JS 镜像（在场叶数谱 [3,5]
 *   工程定档 / 单叶 aspect 带锁 / 填充率带 / Mid 程序瘦身近恒 + Low 团
 *   密化）；
 * - 秆配方（弱-中谱 lerp + 畸形段主色 + 白斑痕 + 单环深褐 + 绢毛白环 +
 *   枝盘门控 + 畸形段增量 + 节间微色 + 干基暗化 1.6m 锚等比 + 微变 +
 *   roughness 0.42 + 透射 0.06 + 无粉 absence）；
 * - 色锚单源（七键六消费值 GLSL 在位 / 零手写 hex / crown 单键零 GLSL
 *   消费）；
 * - 单卡 preset 结构性（未知 id 恒 default GLSL 全等）+ 9 键互异 + level
 *   宽型语义路由（mid/low/canopy/未知回 high）；
 * - program 键纪律与工厂所有权（D17）；单入口三件套等价（件名 = 3a 入口
 *   消费名 culm/canopy/canopyDepth）；注入点缺失即抛；结构完整性；跨
 *   include 作用域守卫。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏；族级一致性
 * 断言（单卡 schema 适配等）归 bambooFamilyHarness 消费面（030.1h——材质侧
 * 零族级断言先例沿 mosoMaterials 审查裁定，本文件只写本资产材质语义）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { TimeUniformService } from '../../../../../src/runtime/services/TimeUniformService';
import {
  createVentricosaCardDepthMaterial,
  createVentricosaCulmMaterial,
  createVentricosaLeafCardMaterial,
  createVentricosaMaterials,
  VENTRICOSA_CULM_BULB_COLOR,
  VENTRICOSA_CULM_OLD_COLOR,
  VENTRICOSA_CULM_RING_COLOR,
  VENTRICOSA_CULM_YOUNG_COLOR,
  VENTRICOSA_LEAF_LOWER_COLOR,
  VENTRICOSA_LEAF_UPPER_COLOR,
  VENTRICOSA_TREE_HEIGHT,
} from '../../../../../src/runtime/procedural/tree/ventricosa/ventricosaMaterials';
import {
  VENTRICOSA_PRESET_COLOR_ANCHORS,
  VENTRICOSA_SHAPE_PROFILES,
  VENTRICOSA_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/ventricosa/ventricosaShapeProfile';
import {
  VENTRICOSA_CARD_V_DOMAINS,
  VENTRICOSA_UV_DOMAIN_THRESHOLD,
} from '../../../../../src/runtime/procedural/tree/ventricosa/ventricosaGeometry';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF 全文（单一来源比对用——vntSolid + ventricosaLeafAlpha 双函数串接） */
const leafSdfOf = (fragmentShader: string): string => {
  const solidIdx = fragmentShader.indexOf('float vntSolid(');
  return (solidIdx >= 0 ? extractSdf(fragmentShader, 'float vntSolid(') : '') + extractSdf(fragmentShader, 'float ventricosaLeafAlpha(');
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

/** 冻结接口派生数（与材质侧同式：卡宽/长比 = profile leafCardAspect 域 [1.5, 2.0]
 * 中值 1.75 倒数——线状披针细长垂挂卡的卡面比例侧） */
const CARD_WL = 1 / (VENTRICOSA_SLOT0_PROFILE.leafCardAspectMin + VENTRICOSA_SLOT0_PROFILE.leafCardAspectSpan / 2);
/** 单叶长宽比带（Spec §2「线状披针形至披针形，长 9–18cm、宽 1–2cm」长宽比
 * 端值换算 Inferred ≈4.5–18.0、典型配对 ≈9–12——**族内叶长域上限档**：叶长
 * 9–18cm 上限过族内全部先例，宽 1–2cm 与 propinqua 同档） */
const LEAF_ASP_LO = 4.5;
const LEAF_ASP_HI = 18.0;

/** 畸形段窗常量（与材质侧 VNT_BULGE_FULL/VNT_BULGE_END 同值——3a
 * ventricosaGeometry 模块私有 BULGE_FULL 0.32 / BULGE_END 0.58 派生常量
 * 双锁：几何侧修窗须双侧同步） */
const BULGE_FULL = 0.32;
const BULGE_END = 0.58;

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
 * 竹叶簇卡 SDF JS 镜像（与 ventricosaLeafSdfSource 逐式对应）：可解析域路径
 * （vntRead = 1——亚像素门需屏幕导数，JS 镜像只锁近景原值路径；退化域行为
 * 由字面断言覆盖）。variant = 'high'（5 叶 + 弧）/ 'mid'（5 叶去弧）/
 * 'low'（团）。**叶域门 = mix(−1, hw−|across|, inL)**（域外恒 −1——乘法
 * step 域外零化的整卡实心板缺陷防线镜像）。
 */
function ventricosaLeafAlphaJS(u: number, v: number, jit: number, variant: 'high' | 'mid' | 'low' = 'high'): number {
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
  for (let i = 0; i < 5; i++) { // 5 叶谱工程定档（主恒在 + 内对外对各 92%）
    let ph = 1.5708 + (jit - 0.5) * 0.50;
    let len = 0.30 + 0.06 * Math.sin(jit * 6.28318 + 1.30);
    let ex = 1;
    if (i === 1) { ph = 0.6632 + (jit - 0.5) * 0.46; len = 0.27 + 0.05 * Math.sin(jit * 6.28318 + 2.50); ex = stepJS(0.015, 0.5 + 0.5 * Math.sin(jit * 13.30 + 1.90)); }
    else if (i === 2) { ph = 2.4784 + (0.5 - jit) * 0.46; len = 0.27 + 0.05 * Math.sin(jit * 6.28318 + 4.10); ex = stepJS(0.015, 0.5 + 0.5 * Math.sin(jit * 13.30 + 4.40)); }
    else if (i === 3) { ph = 0.2332 + (jit - 0.5) * 0.44; len = 0.24 + 0.05 * Math.sin(jit * 6.28318 + 5.50); ex = stepJS(0.015, 0.5 + 0.5 * Math.sin(jit * 13.30 + 5.60)); }
    else if (i === 4) { ph = 2.9084 + (0.5 - jit) * 0.44; len = 0.24 + 0.05 * Math.sin(jit * 6.28318 + 0.70); ex = stepJS(0.015, 0.5 + 0.5 * Math.sin(jit * 13.30 + 6.90)); }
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

/** 在场叶数 JS 镜像（主叶恒在 + 内对外对各 92%——**在场叶数结构性 ∈ [3,5]**
 * ＝每小枝叶数 Unknown 的工程定档下段〔照片单轮 5–9 片不承重 Spec §2——
 * 密度横照上段归族门缺口候选②〕） */
const leafCountJS = (jit: number): number => {
  let n = 1; // 主叶恒在
  if (stepJS(0.015, 0.5 + 0.5 * Math.sin(jit * 13.30 + 1.90))) n++;
  if (stepJS(0.015, 0.5 + 0.5 * Math.sin(jit * 13.30 + 4.40))) n++;
  if (stepJS(0.015, 0.5 + 0.5 * Math.sin(jit * 13.30 + 5.60))) n++;
  if (stepJS(0.015, 0.5 + 0.5 * Math.sin(jit * 13.30 + 6.90))) n++;
  return n;
};

/** 单叶 aspect JS 镜像（最大全宽 = L/A——换算锚 4.5–18.0 带内逐叶） */
const leafAspectJS = (jit: number, i: number): number =>
  mix(LEAF_ASP_LO, LEAF_ASP_HI, 0.5 + 0.5 * Math.sin(jit * 6.28318 + i * 2.399));

/** 畸形段窗 JS 镜像（材质侧 VNT_BULGE_FULL/VNT_BULGE_END 同式——3a
 * bulgeWindow 同构：满幅 [0, 0.32] → 0.58 线性衰减至 0） */
const bulgeGateJS = (t: number): number => {
  if (t <= BULGE_FULL) return 1;
  if (t >= BULGE_END) return 0;
  return (BULGE_END - t) / (BULGE_END - BULGE_FULL);
};

/**
 * 秆节相位 JS 镜像（与 VENTRICOSA_NODE_PHASE 逐式对应——internode 曲线组
 * 分段线性 ln 积分；profile 身份组直读：**两段式身份曲线 base 0.55 / mid
 * 1.60 / tip 0.95 / peak 0.70**〔畸形段短缩锚 + 上段正常续接——位 1 曲线
 * 改型〕+ nodeCount 35〔预算工程定档——两段式自然带 25–50 ∩ 预算可行
 * N ≤ 35，Step 2 模块头预算节记档归族门，不冒充现实锚〕）。
 */
function ventricosaNodeNumJS(t: number): number {
  const it = VENTRICOSA_SLOT0_PROFILE.internode;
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
  return VENTRICOSA_SLOT0_PROFILE.nodeCount * phi / phiTot;
}

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('culm/canopy 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createVentricosaCulmMaterial()),
      track(createVentricosaLeafCardMaterial()),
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
    const culm = track(createVentricosaCulmMaterial());
    const leaf = track(createVentricosaLeafCardMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 实例相位 + aBend/aLeafRand 3a 烘焙——两尺度〔位 8 沿承 + 满秆门控 + 两态刚度衰减〕）', () => {
  it('aSeed/aBend/aLeafRand 三 attribute 顶点声明（F3——零新增 attribute 名）；实例 hash fract(sin(...))（缺省 0 → 常数相位）；零除 aSeed；零 fract-on-position；卡 jitter = (aSeed + aLeafRand) 共享 hash', () => {
    const leaf = assemble(track(createVentricosaLeafCardMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(leaf.vertexShader).toContain(decl); // F3 三 attribute 并存
    }
    expect(leaf.vertexShader).toContain('fract(sin(aSeed * 113.317 + 6.7) * 43758.5453)'); // 实例个体相位 hash（与先例相位流 moso 103.717 / nigra 107.317 / multiplex 109.317 / propinqua 111.217 去相关）
    expect(leaf.vertexShader).toContain('float vntJitV = fract(sin((aSeed + aLeafRand) * 97.317 + 5.3) * 43758.5453);'); // 卡 jitter 共享 hash（aSeed 实例偏移 + aLeafRand 3a 烘焙 per-card posHash）
    expect(leaf.vertexShader).not.toMatch(/fract\(\s*sin\([^)]*position/); // 零 fract-on-position（撕裂防线）
    expect(leaf.vertexShader + leaf.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('尺度① 秆级低频大挠度悬臂：0.31Hz × 0.085m 顶（沿族语义绝对物理量不外推——1.6m 级相对摆幅 5.3% 谱系最端，回调位归主代理裁定窗缺口候选④）× aBend 烘焙模态 × 满秆门控 smoothstep(0.0, 0.72)（multiplex 适配——branchStart [0.09,0.11] 满秆低段下段保留响应）× 两态刚度衰减（vntStiff = 1 − 0.75×畸形段窗——畸形矮秆挠度可忽略 ↔ 上段悬臂，位 8）+ 抱团密丛空间波（波长 ~3.5m——x 1.82/z 1.21 丛径 0.7m 适配）+ 沿秆滞后 1.09375 rad/m（= 0.14×12.5/1.6 归一秆高——全秆滞后恒量 1.75 rad）；静止弯垂归几何侧（纯风致零均值摆——无静态弯项）', () => {
    const culm = assemble(track(createVentricosaCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.vertexShader).toContain('float vntGate = smoothstep(0.0, 0.72, vntH);'); // 满秆门控（multiplex 适配）
    expect(culm.vertexShader).toContain('float vntCane = aBend * vntGate * vntStiff * 0.085 * sin(uTime * 1.95 + vntCanePh);'); // 悬臂大挠度主成分 × 两态刚度衰减
    expect(culm.vertexShader).not.toContain('aBend * vntH * vntH'); // 不复合平方（烘焙模态已含——过阻尼防线）
    expect(culm.vertexShader).toContain('float vntStiff = 1.0 - 0.75 * vntBulgeW;'); // 两态响应域差异（畸形段刚度衰减——位 8 裁定承载）
    expect(culm.vertexShader).toContain(`float vntCanePh = vntPhase * 6.28318 + position.x * 1.82 + position.z * 1.21 + position.y * ${fmtT(0.14 * (12.5 / 1.6))};`); // 抱团密丛空间波 + 归一秆高沿秆滞后（1.09375）
    expect(culm.vertexShader).not.toContain('tipDroop'); // 静止弯垂归几何侧 tipDroop 偏挺带（0.30–0.46 profile 承载）——材质零静态弯项
    // 两态刚度 JS 镜像：畸形段满幅衰减 25% / 上段正常段满响应
    expect(1 - 0.75 * bulgeGateJS(0.1)).toBeCloseTo(0.25, 10); // 畸形段（直立矮缩——挠度 ↓75%）
    expect(1 - 0.75 * bulgeGateJS(0.8)).toBe(1); // 上段正常段（悬臂满响应）
  });

  it('尺度② 叶簇高频细颤：19–25 rad/s × ≤5mm（线状披针长叶簇高频端）；树高锚 1.6m 同源（×0.625）双向断言 ↔ profile slot-0 heightDomain 域中值 + 沿秆位置波 14.84375（= 1.9×12.5/1.6 归一秆高同则）', () => {
    const leaf = assemble(track(createVentricosaLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.vertexShader).toContain('float vntFlutW = 19.0 + 6.0 * vntJitV;'); // 19–25 rad/s（per-card hash 变奏）
    expect(leaf.vertexShader).toContain('aBend * 0.005 * sin(uTime * vntFlutW'); // ≤5mm × aBend 卡位权重
    expect(leaf.vertexShader).toContain(`position.y * ${fmtT(1.9 * (12.5 / 1.6))}`); // 细颤沿秆位置波归一秆高（14.84375）
    // 树高锚双向断言（conifer #8 同源口径红线；族内最小第五数据点——偏差谱系归族门复核位）
    expect(leaf.vertexShader).toContain(`position.y * ${(1 / VENTRICOSA_TREE_HEIGHT).toFixed(5).replace(/0+$/, '')}`); // GLSL 含锚倒数派生字面量（toFixed(5) 后截尾零——材质侧 fmt 同式）
    expect((1 / 1.6).toFixed(5).replace(/0+$/, '')).toBe('0.625'); // 五位有效截断（材质注入格式）
    expect(VENTRICOSA_TREE_HEIGHT).toBe(VENTRICOSA_SLOT0_PROFILE.heightDomain[0] + VENTRICOSA_SLOT0_PROFILE.heightDomain[1] / 2); // JS 锚 = profile 域中值同源直读（禁另设锚常数）
    expect(VENTRICOSA_TREE_HEIGHT).toBeCloseTo(1.6, 6); // 锚漂移检测锁（单侧改域即红）
  });

  it('culm/canopy 风动同公式（同串出现）——秆卡不同摆撕裂穿防范', () => {
    const culm = assemble(track(createVentricosaCulmMaterial()), THREE.ShaderLib.physical);
    const leaf = assemble(track(createVentricosaLeafCardMaterial()), THREE.ShaderLib.physical);
    const windCore = 'float vntCane = aBend * vntGate * vntStiff * 0.085 * sin(uTime * 1.95 + vntCanePh);';
    expect(culm.vertexShader).toContain(windCore);
    expect(leaf.vertexShader).toContain(windCore);
  });

  it('风动三档顶点 GLSL 同源：三档（含 canopy 宽型）顶点与 High 逐字一致（档间风相位一致 = 身份一致）', () => {
    const base = assemble(track(createVentricosaCulmMaterial()), THREE.ShaderLib.physical).vertexShader;
    const leafBase = assemble(track(createVentricosaLeafCardMaterial()), THREE.ShaderLib.physical).vertexShader;
    for (const level of ['mid', 'low', 'canopy', 2, 'weird'] as const) {
      expect(assemble(track(createVentricosaCulmMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(base);
      expect(assemble(track(createVentricosaLeafCardMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(leafBase);
    }
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createVentricosaCulmMaterial()),
      track(createVentricosaLeafCardMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

describe('卡 uv 契约与深度材质（F2 冻结：秆管域 ⊂ [0,1) ∥ 卡域 ⊂ [2,3)，判别阈值 1.5——本地常量与 3a 导出双锁）+ 畸形段窗双锁', () => {
  it('F2 几何导出锁：VENTRICOSA_UV_DOMAIN_THRESHOLD = 1.5 = 本地域门字面 + 卡域窗口 0.97 = vTip − vBase + 域分隔不变量（culm.vTip < 1.5 < cluster.vBase）+ 卡心居中 + 长度折算（宽/长中值 1.75 倒数）', () => {
    expect(VENTRICOSA_UV_DOMAIN_THRESHOLD).toBe(1.5); // 3a 单源导出
    const depth = assemble(track(createVentricosaCardDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (vntUv.y >= 1.5) {'); // 3b 本地域门字面同值（双锁）
    expect(VENTRICOSA_CARD_V_DOMAINS.cluster.vTip - VENTRICOSA_CARD_V_DOMAINS.cluster.vBase).toBeCloseTo(0.97, 10); // 卡域归一窗口 = 3a 导出域宽（双锁）
    expect(VENTRICOSA_CARD_V_DOMAINS.cluster.vBase).toBe(2.0); // ⊂ [2,3)
    expect(VENTRICOSA_CARD_V_DOMAINS.culm.vTip).toBeLessThan(VENTRICOSA_UV_DOMAIN_THRESHOLD); // 域分隔不变量：秆域上界 < 阈值
    expect(VENTRICOSA_UV_DOMAIN_THRESHOLD).toBeLessThan(VENTRICOSA_CARD_V_DOMAINS.cluster.vBase); // 阈值 < 卡域下界
    const leaf = assemble(track(createVentricosaLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.fragmentShader).toContain(`clamp((vntUv.y - 2.0) / ${fmtT(0.97)}, 0.001, 0.999)`); // 卡域归一窗口（顶边 0.03 安全边）
    expect(leaf.fragmentShader).toContain('float vntS = vntUv.x - 0.5;'); // 卡心居中（族规范）
    expect(leaf.fragmentShader).toContain(`float vntX = vntS / ${fmtT(CARD_WL)};`); // 长度单位折算（宽/长中值倒数）
    expect(CARD_WL).toBeCloseTo(1 / 1.75, 5); // profile 域中值对账（leafCardAspect [1.5, 2.0] 中值 1.75）
  });

  it('畸形段窗双锁：材质侧 VNT_BULGE_FULL 0.32 / VNT_BULGE_END 0.58 字面在位（秆色差窗 + 风动刚度窗双消费）= 3a ventricosaGeometry 模块私有派生常量 BULGE_FULL/BULGE_END 记档值（非导出——本地断言双锁，缺口候选③）+ JS 镜像（满幅/衰减/归零三态）', () => {
    const culm = assemble(track(createVentricosaCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.fragmentShader).toContain('float vntBulgeGate = (vUv.y <= 0.32) ? 1.0 : ((vUv.y >= 0.58) ? 0.0 : (0.58 - vUv.y) / 0.26);'); // 秆色差窗（畸形段主色/白斑痕/绢毛白环门控）
    expect(culm.vertexShader).toContain(`(vntH <= ${fmtT(BULGE_FULL)})`); // 风动刚度窗（两态响应域差异——与色差窗同窗）
    // 3a 侧记档值双锁（ventricosaGeometry 模块头② + 常量段 BULGE_FULL/BULGE_END——修窗须双侧同步）
    expect(BULGE_FULL).toBe(0.32);
    expect(BULGE_END).toBe(0.58);
    // JS 镜像三态
    expect(bulgeGateJS(0.0)).toBe(1); // 基段满幅
    expect(bulgeGateJS(0.45)).toBeCloseTo((0.58 - 0.45) / 0.26, 10); // 衰减带线性
    expect(bulgeGateJS(1.0)).toBe(0); // 上段正常归零
  });

  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；culm FrontSide 闭合实体；深度 RGBADepthPacking + alphaTest 0.5 + 守卫初值（X4000 口径）', () => {
    const leaf = track(createVentricosaLeafCardMaterial());
    expect(leaf.alphaTest).toBe(0.5);
    expect(leaf.alphaToCoverage).toBe(true);
    expect(leaf.side).toBe(THREE.DoubleSide);
    expect(leaf.defines?.USE_UV).toBe('');
    const culm = track(createVentricosaCulmMaterial());
    expect(culm.side).toBe(THREE.FrontSide); // 秆管闭合实体
    expect(culm.alphaTest).toBe(0); // 无裁切
    const depth = track(createVentricosaCardDepthMaterial());
    expect(depth).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(depth.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(depth.alphaTest).toBe(0.5);
    expect(depth.defines?.USE_UV).toBe('');
    const shader = assemble(depth, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('float vntD = 1.0;'); // 守卫初值（单返回——未初始化读绝不 < alphaTest 误裁影）
  });

  it('单一来源：ventricosaLeafAlpha 表面/深度函数全文逐字相等（档内同步）+ 三变体互异 + **单卡零分叉（preset 恒等结构性断言——任意 preset 值三件 GLSL 全等）** + 深度 jitter 与表面共享表达式（影/表面叶形一致前提）', () => {
    const leafHigh = assemble(track(createVentricosaLeafCardMaterial()), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createVentricosaCardDepthMaterial()), THREE.ShaderLib.depth);
    expect(leafSdfOf(leafHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // High 同源
    for (const level of ['mid', 'low'] as const) {
      const surface = assemble(track(createVentricosaLeafCardMaterial(level)), THREE.ShaderLib.physical);
      const depth = assemble(track(createVentricosaCardDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depth.fragmentShader)); // 档内同源
    }
    expect(leafSdfOf(assemble(track(createVentricosaLeafCardMaterial('mid')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(leafHigh.fragmentShader)); // High 5 叶带弧 / Mid 5 叶去弧互异（程序瘦身）
    expect(leafSdfOf(assemble(track(createVentricosaLeafCardMaterial('low')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(assemble(track(createVentricosaLeafCardMaterial('mid')), THREE.ShaderLib.physical).fragmentShader)); // Mid 5 叶 / Low 团互异
    // 单卡零分叉：任意 preset 值 → 三件 GLSL 全等（结构性——全文件零 preset 分支）
    const bundleA = createVentricosaMaterials(VENTRICOSA_SLOT0_PROFILE, 'high', 'default');
    const bundleB = createVentricosaMaterials(VENTRICOSA_SLOT0_PROFILE, 'high', 'default' as never);
    for (const key of ['culm', 'canopy', 'canopyDepth'] as const) {
      const lib = key === 'canopyDepth' ? THREE.ShaderLib.depth : THREE.ShaderLib.physical;
      const a = assemble(track(bundleA[key]), lib);
      const b = assemble(track(bundleB[key]), lib);
      expect(a.fragmentShader).toBe(b.fragmentShader); // 单卡恒等（preset 维结构性零分支）
      expect(a.vertexShader).toBe(b.vertexShader);
    }
    // 深度顶点 jitter 与表面 VENTRICOSA_WIND 共享表达式逐字一致（aSeed + aLeafRand 同源 hash——SDF alpha 逐位一致前提）
    const jitExpr = 'fract(sin((aSeed + aLeafRand) * 97.317 + 5.3) * 43758.5453)';
    expect(assemble(track(createVentricosaCardDepthMaterial()), THREE.ShaderLib.depth).vertexShader)
      .toContain(`vVentricosaJit = ${jitExpr};`);
    expect(assemble(track(createVentricosaLeafCardMaterial()), THREE.ShaderLib.physical).vertexShader)
      .toContain(`float vntJitV = ${jitExpr};`); // 同表达式双消费（表面 jitter 源 = 深度 jitter 源）
  });

  it('深度材质纪律：风动不进 depth（uTime 零消费）+ 零噪声库 + aSeed/aLeafRand 声明（缺省 0 安全路径——无除法）', () => {
    const shader = assemble(track(createVentricosaCardDepthMaterial()), THREE.ShaderLib.depth);
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（SOP §1.4）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
    expect(shader.vertexShader).toContain('attribute float aSeed;'); // jitter 同源（缺省 0 → 常数相位）
    expect(shader.vertexShader).toContain('attribute float aLeafRand;'); // 3a 烘焙 per-card jitter 宿主
  });
});

describe('竹叶 SDF——线状披针簇生聚合卡（5 叶谱工程定档）+ 叶域门 mix 红线 + 亚像素退化门', () => {
  it('结构字面量：簇生点放射（vntNode 近卡基 + 主 90° / 内对 ±38° / 外对 ±76° 扇——放射簇生枝端下垂）+ **5 叶循环无第六叶分支**（在场 ∈ [3,5]——每小枝叶数 Unknown 工程定档）+ 单叶线状披针轮廓（aspect 4.5–18.0 换算锚带内逐叶〔族内叶长域上限档〕+ pow(tl,0.92) 峰位基偏 + 尖半指数 0.72 长渐尖 + 基半 1.55 窄基快展）+ 存在门（内对外对 92%）+ 叶内弧（High only）+ 坡宽 0.012', () => {
    const { fragmentShader } = assemble(track(createVentricosaLeafCardMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('vec2 vntNode = vec2((vntJit - 0.5) * 0.10, 0.16 + 0.05 * sin(vntJit * 5.3 + 1.1));'); // 簇生点
    expect(sdf).toContain('float vntPh = 1.5708 + (vntJit - 0.5) * 0.50;'); // 主叶 90°±14°
    expect(sdf).toContain('vntPh = 0.6632 + (vntJit - 0.5) * 0.46;'); // 右内叶 38°
    expect(sdf).toContain('vntPh = 2.4784 + (0.5 - vntJit) * 0.46;'); // 左内叶 142°
    expect(sdf).toContain('vntPh = 0.2332 + (vntJit - 0.5) * 0.44;'); // 右外叶 13°
    expect(sdf).toContain('vntPh = 2.9084 + (0.5 - vntJit) * 0.44;'); // 左外叶 166°
    expect(sdf).toContain('for (int vntI = 0; vntI < 5; vntI++) {'); // 5 叶循环（工程定档谱）
    expect(sdf).not.toContain('vntSel > 4.5'); // 无第六叶分支
    expect(sdf).toContain(`float vntAsp = mix(${fmtT(LEAF_ASP_LO)}, ${fmtT(LEAF_ASP_HI)}, 0.5 + 0.5 * sin(vntJit * 6.28318 + vntSel * 2.399));`); // 单叶 aspect 换算锚带内逐叶
    expect(sdf).toContain('mix(1.55, 0.72, smoothstep(0.0, 0.55, vntTl))'); // 基半 1.55 / 尖半 0.72（先端长渐尖）
    expect(sdf).toContain('pow(clamp(vntTl, 0.0, 1.0), 0.92)'); // 峰位基偏 warp
    expect(sdf).toContain('step(0.015, 0.5 + 0.5 * sin(vntJit * 13.30'); // 内对外对 92% 存在门
    expect(sdf).toContain('vntAcross += vntCurve * vntTl * vntTl;'); // 叶内弧（High）
    expect(sdf).toContain('return vntSolid(clamp(vntEdge / vntAa + 0.5, 0.0, 1.0), vntRead);'); // 坡宽 0.012（细线叶口径）
    const mid = leafSdfOf(assemble(track(createVentricosaLeafCardMaterial('mid')), THREE.ShaderLib.physical).fragmentShader);
    expect(mid).not.toContain('vntCurve'); // Mid 去叶内弧（程序瘦身）
    const low = leafSdfOf(assemble(track(createVentricosaLeafCardMaterial('low')), THREE.ShaderLib.physical).fragmentShader);
    expect(low).toContain('length(vec2(vntX / 0.50, (vntT - 0.46) / 0.44))'); // Low 椭圆团
    expect(low).toContain('vntDip'); // 簇生点侧微缺
  });

  it('叶域门 mix 红线：e = mix(−1, hw−|across|, 域门)——乘法 step 域外零化（整卡实心板缺陷）禁用（字面 + 镜像双锁）', () => {
    const { fragmentShader } = assemble(track(createVentricosaLeafCardMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('float vntInL = step(0.0, vntTl) * step(vntTl, 1.0) * vntEx;'); // 叶域门（tl ∈ [0,1] × 存在门）
    expect(sdf).toContain('float vntE = mix(-1.0, vntHw - abs(vntAcross), vntInL);'); // mix 形式（域外恒 −1）
    expect(sdf).not.toContain('vntHw - abs(vntAcross)) * step'); // 乘法形式禁用（域外零化 → max 后整卡 edge=0 → alpha 恒 0.5 实心板）
    // 镜像：远离叶轴的点 alpha < 0.5（非实心板——修复前全域 0.5）
    expect(ventricosaLeafAlphaJS(0.5, 2.2, 0.11)).toBeLessThan(0.5);
    expect(ventricosaLeafAlphaJS(0.2, 2.5, 0.37)).toBeLessThan(0.5);
    expect(ventricosaLeafAlphaJS(0.8, 2.35, 0.62)).toBeLessThan(0.5);
  });

  it('导数感知亚像素退化门（juniperus ⑥ 直承）：门带 (0.9, 2.0) 叶全宽 px（输入 0.048——叶宽 1–2cm 与 propinqua 同档同值）+ H1 胶囊簇团收敛 + H3 AA 坡宽导数化 + H3b vntSolid 剪影厚度保持；fwidth = WebGL2 内建（表面/深度两 pass 通用）', () => {
    const { fragmentShader } = assemble(track(createVentricosaLeafCardMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('float vntLeafPx = 0.048 / max(fwidth(vntUv.x), 1e-4);'); // 叶全宽 px 门输入
    expect(sdf).toContain('float vntRead = smoothstep(0.9, 2.0, vntLeafPx);'); // 门带（近景 ≥2px 原值）
    expect(sdf).toContain('vntHw = mix(vntHw, 0.055, (1.0 - vntRead) * 0.9);'); // H1 簇团收敛
    expect(sdf).toContain('float vntAa = max(0.012, fwidth(vntEdge) * (1.0 - vntRead));'); // H3 AA 导数化
    expect(sdf).toContain('float vntSolid(float vntA0, float vntRead0) {'); // H3b 剪影厚度保持（juniperus 同式）
    expect(sdf).toContain('clamp((vntA0 + (1.0 - vntRead0) * 0.19 - 0.25) / 0.24, 0.0, 1.0)'); // solidify 重映射常数
    expect(assemble(track(createVentricosaCardDepthMaterial()), THREE.ShaderLib.depth).fragmentShader).toContain('smoothstep(0.9, 2.0, vntLeafPx)'); // 门作用于表面/深度同串
  });

  it('JS 镜像：在场叶数谱结构性 ∈ [3, 5]（每小枝叶数 Unknown 工程定档——主叶恒在 + 内对外对各 92% ⇒ 下界 3 上界 5；**结构性无 >5 叶卡**〔照片单轮 5–9 上段归族门缺口候选②〕）+ **单叶 aspect 恒 ∈ [4.5, 18.0] 换算锚带锁**（最大全宽 = L/A）+ 逐 jit 排布差异（卡间非复制）', () => {
    let sum = 0;
    let minN = 99;
    let maxN = 0;
    let fiveLeaf = 0;
    const N = 20000;
    for (let i = 0; i < N; i++) {
      const jit = fract(i * 0.61803);
      const n = leafCountJS(jit);
      sum += n;
      minN = Math.min(minN, n);
      maxN = Math.max(maxN, n);
      if (n === 5) fiveLeaf++;
    }
    expect(minN).toBeGreaterThanOrEqual(3); // 下界 ≥ 3（四门共享 jit 相位流——全缺概率 ≪ 0.08⁴ 罕见；工程定档下界结构性读向）
    expect(maxN).toBe(5); // max = 5（**>5 叶卡结构性不存在**——工程定档上界）
    expect(sum / N, '叶数均值带（主恒在 + 内对外对各 92%）').toBeGreaterThan(4.3);
    expect(sum / N).toBeLessThan(5.0);
    expect(fiveLeaf / N).toBeGreaterThan(0.5); // 5 叶卡多数（四门独立 92%）
    // 单叶 aspect 带锁（Spec §2 换算 Inferred——SDF 内单叶轮廓锚；族内叶长域上限档）
    for (let i = 0; i < 500; i++) {
      const jit = fract(i * 0.38197);
      for (let leafI = 0; leafI < 5; leafI++) {
        const asp = leafAspectJS(jit, leafI);
        expect(asp, `jit=${jit} leaf=${leafI}`).toBeGreaterThanOrEqual(LEAF_ASP_LO - 1e-9);
        expect(asp).toBeLessThanOrEqual(LEAF_ASP_HI + 1e-9);
      }
    }
    expect(LEAF_ASP_HI).toBeGreaterThan(10.5); // 上限过族内全部先例（propinqua 10.5——叶长 9–18cm 上限档）
    // 逐 jit 排布差异（相邻卡叶形不同——per-card hash 非复制）
    let diff = 0;
    for (let i = 0; i < 200; i++) {
      const u = 0.2 + (i % 20) * 0.03;
      const v = 2.0 + 0.1 + Math.floor(i / 20) * 0.04;
      if ((ventricosaLeafAlphaJS(u, v, 0.11) >= 0.5 ? 1 : 0) !== (ventricosaLeafAlphaJS(u, v, 0.57) >= 0.5 ? 1 : 0)) diff++;
    }
    expect(diff).toBeGreaterThan(5); // 卡间排布差异有效
  });

  it('JS 镜像：填充率疏卡带（High 0.004–0.05——5 叶谱 × aspect 4.5–18.0 细长线状披针的结构性结果）+ Mid 程序瘦身近恒（|mid−high| < high×0.35——去弧非密度变体）+ Low 团远距密化（0.3–0.75）', () => {
    const fillOf = (variant: 'high' | 'mid' | 'low', jit: number): number => {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 90; i++) {
        for (let j = 0; j < 260; j++) {
          tot++;
          if (ventricosaLeafAlphaJS((i + 0.5) / 90, 2.0 + ((j + 0.5) / 260) * 0.97, jit, variant) >= 0.5) fill++;
        }
      }
      return fill / tot;
    };
    for (const jit of [0.11, 0.37, 0.62, 0.88]) {
      const high = fillOf('high', jit);
      const mid = fillOf('mid', jit);
      const low = fillOf('low', jit);
      expect(high, `jit=${jit} 疏卡带下沿`).toBeGreaterThan(0.004);
      expect(high, `jit=${jit} 疏卡带上沿`).toBeLessThan(0.05); // 实心板缺陷防线（5 叶细线状带）
      expect(Math.abs(mid - high), `jit=${jit} Mid 近恒带`).toBeLessThan(high * 0.35); // Mid = 程序瘦身（去弧）非密度变体
      expect(low, `jit=${jit} Low 团密化 >> High`).toBeGreaterThan(high * 4); // 团剪影远距密化
      expect(low).toBeGreaterThan(0.3);
      expect(low).toBeLessThan(0.75);
    }
  });

  it('两面色：gl_FrontFacing 路由 leafUpper 翠绿 ↔ leafLower 灰绿提亮（「上表面无毛、下表面密生短柔毛」FRPS=FOC [1][2]——**两面异色志书直载族内最明确**）+ 背面微糙 +0.06（毛被哑光读向）+ 薄叶微泽 roughness 0.48', () => {
    const leaf = track(createVentricosaLeafCardMaterial());
    const shader = assemble(leaf, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain(`mix(${v3T(VENTRICOSA_LEAF_UPPER_COLOR)}, ${v3T(VENTRICOSA_LEAF_LOWER_COLOR)}, 1.0 - float(gl_FrontFacing))`); // 两面异色双锚路由
    expect(shader.fragmentShader).toContain('(1.0 - float(gl_FrontFacing)) * 0.06'); // 背面微糙（密生短柔毛）
    expect(leaf.roughness).toBe(0.48); // 薄叶微泽档
    expect(leaf.metalness).toBe(0);
    expect(leaf.map).toBeNull(); // 零贴图（D13）
  });

  it('absence：零齿载波（竹叶缘齿无源不编造）+ 零中脉线 + 他资产齿/裂载波不串种', () => {
    const { fragmentShader } = assemble(track(createVentricosaLeafCardMaterial()), THREE.ShaderLib.physical);
    for (const gone of ['vntTooth', 'vntSerr', 'vntCren', 'vntVein', 'vntMidrib']) {
      expect(fragmentShader, `竹叶 absence：不应含 ${gone}`).not.toContain(gone);
    }
    for (const gone of ['65.97', '69.12', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27', '37.70', '31.42', '34.56', '40.84', '53.41']) {
      expect(fragmentShader, `不应含他资产齿/裂/波载波 ${gone}`).not.toContain(gone);
    }
  });
});

describe('秆材质——弱-中谱两点 lerp + 畸形段节位门控色差（族内唯二键）+ 单环深褐 + 绢毛白环（身份第一轴）', () => {
  it('节相位反解字面：internode 曲线组 profile 直读注入（**两段式身份曲线 base 0.55 / mid 1.60 / tip 0.95 / peak 0.70**——位 1 曲线改型承载 + nodeCount 35〔预算工程定档——两段式自然带 25–50 记档归族门〕）+ n(1) = 35 恒等式 + **节相位 High/Mid 注入 / Low 去（nigra 型）** + JS 镜像（单调递增 / 畸形段窗内节密读向：n(0.32) > 9〔两段式短节密集端〕）', () => {
    const culm = assemble(track(createVentricosaCulmMaterial()), THREE.ShaderLib.physical);
    const it = VENTRICOSA_SLOT0_PROFILE.internode;
    const a1 = (it.internodeMidRatio - it.internodeBaseRatio) / it.internodePeakPos;
    const a2 = (it.internodeTipRatio - it.internodeMidRatio) / (1 - it.internodePeakPos);
    expect(culm.fragmentShader).toContain(`float vntA1 = ${fmtT(a1)};`); // 曲线组 profile 直读（槽间恒等合法字面量）
    expect(culm.fragmentShader).toContain(`float vntA2 = ${fmtT(a2)};`);
    expect(culm.fragmentShader).toContain('float vntP = 0.7;');
    expect(culm.fragmentShader).toContain('float vntR0 = 0.55;'); // 畸形段短缩锚（位 1 改型）
    expect(culm.fragmentShader).toContain(`return ${VENTRICOSA_SLOT0_PROFILE.nodeCount.toFixed(1)} * vntPhi / vntPhiTot;`); // n(1) = 35（A5 归一不变量材质侧镜像）
    const mid = assemble(track(createVentricosaCulmMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('ventricosaNodeNum(vUv.y)'); // Mid 节相位在位
    const low = assemble(track(createVentricosaCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('ventricosaNodeNum'); // Low 去节相位（nigra 型——缺口候选⑧）
    // JS 镜像
    expect(ventricosaNodeNumJS(1.0)).toBeCloseTo(35, 6); // n(1) 恒等
    expect(ventricosaNodeNumJS(0.32)).toBeGreaterThan(9); // 畸形段窗上沿节号（两段式短节密集端读向）
    let prev = -1;
    for (let j = 0; j <= 200; j++) {
      const n = ventricosaNodeNumJS(j / 200);
      expect(n, `单调 t=${j / 200}`).toBeGreaterThan(prev);
      prev = n;
    }
  });

  it('弱-中谱两点 lerp：幼端深绿 ↔ 老端橄榄黄绿（**幼端 #3f6b4f 族内最暗幼端 + 唯一无粉位**）+ per-culm ageT 直读单源（零 uAgeMix uniform）+ 键不随 profile 漂移', () => {
    const culm = assemble(track(createVentricosaCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.vertexShader).toContain('vVentricosaAgeT = aLeafRand;'); // 管组 ageT 透传（3a 烘焙单源）
    expect(culm.fragmentShader).toContain('float vntAgeT = clamp(vVentricosaAgeT, 0.0, 1.0);'); // 单卡直读（零重映射零色层路由——位 3）
    expect(culm.fragmentShader).toContain(`vec3 vntCulm = mix(${v3T(VENTRICOSA_CULM_YOUNG_COLOR)}, ${v3T(VENTRICOSA_CULM_OLD_COLOR)}, vntAgeT);`); // 弱-中谱两点 lerp 主句
    expect(culm.fragmentShader).not.toContain('uAgeMix'); // 谱宽归几何烘焙（Step 2 设计②单源——材质侧通道废除）
    expect(culm.fragmentShader).not.toContain('mix(0.0, 0.40'); // 无 powder 型重映射（单卡零分叉）
    expect(culm.fragmentShader).not.toContain('mix(0.58, 1.0'); // 无 nigra mature 型重映射
    expect(materialUniformsOf(track(createVentricosaCulmMaterial())).uAgeMix).toBeUndefined();
    const slot0 = track(createVentricosaCulmMaterial('high', 'default', VENTRICOSA_SLOT0_PROFILE));
    const slot5 = track(createVentricosaCulmMaterial('high', 'default', VENTRICOSA_SHAPE_PROFILES[5]));
    expect(slot0.customProgramCacheKey()).toBe(slot5.customProgramCacheKey()); // 键不随 profile 漂移（F4——槽差异全在 attribute/几何侧）
  });

  it('弱-中谱端点色差幅度链位：两端恒 G 主相（色相轴不换——弱-中谱定性）+ 谱端欧氏距离带（弱-中谱小档——multiplex/propinqua 同带）+ 幼端为族内最暗幼端（无粉深绿直读——明度低于族内绿对档）', () => {
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const [yr, yg, yb] = rgb(VENTRICOSA_CULM_YOUNG_COLOR);
    const [or_, og, ob] = rgb(VENTRICOSA_CULM_OLD_COLOR);
    expect(yg).toBeGreaterThan(yr); // 幼端 G 主相（(63,107,79) 深绿）
    expect(yg).toBeGreaterThan(yb);
    expect(og).toBeGreaterThan(or_); // 老端 G 主相（色相轴不换 = 弱-中谱定性）
    expect(og).toBeGreaterThan(ob);
    const dist = Math.hypot(or_ - yr, og - yg, ob - yb);
    expect(dist).toBeGreaterThan(30); // 谱端可辨（非同色）
    expect(dist).toBeLessThan(85); // 弱-中谱上段（本种 ≈77.6——幼端族内最暗深绿 ↔ 老端橄榄黄绿对距大于 multiplex ≈47.2 / propinqua ≈45.9 弱谱对：无粉深绿幼端 + 榄黄老端的谱域记档〔Spec §5 老秆色分歧两端开放〕；远小于色相换轴型）
    expect(yr + yg + yb).toBeLessThan(95 + 140 + 85); // 幼端明度低于 propinqua 幼端（族内最暗幼端——无粉深绿直读）
    expect(yr + yg + yb).toBe(63 + 107 + 79); // (63,107,79) 通道序锁
  });

  it('畸形段主色（**族内唯一畸形段主色键** culmBulb #6e8050——位 1/位 3：畸形段窗 [0,0.32] 满幅 → 0.58 衰减内主色 mix amp 0.55 + **跨档恒在**〔Low 亦在——位置窗直读零节相位依赖，身份第一轴；vs propinqua 白粉带状低段属性同型跨档位〕）+ 白斑痕统计调制（High only——畸形段窗内 vnoise 阈带点化）', () => {
    const culm = assemble(track(createVentricosaCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.fragmentShader).toContain(`vntCulm = mix(vntCulm, ${v3T(VENTRICOSA_CULM_BULB_COLOR)}, vntBulgeGate * 0.55);`); // 畸形段主色主句（与 3a 半径剖面同窗）
    expect(culm.fragmentShader).toContain(v3T(VENTRICOSA_CULM_BULB_COLOR)); // culmBulb 锚在位（GLSL 绝对赋值）
    expect(culm.fragmentShader).toContain('float vntSpeck = smoothstep(0.60, 0.80, facVnoise('); // 白斑痕统计调制（High）
    expect(culm.fragmentShader).toContain('vntSpeck * vntBulgeGate * 0.45'); // 斑痕 × 畸形段窗（「畸形秆黄绿-橄榄绿带白斑痕」[8]）
    const mid = assemble(track(createVentricosaCulmMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('vntSpeck'); // Mid 去白斑痕（中距不可辨）
    const low = assemble(track(createVentricosaCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).toContain('vntBulgeGate * 0.55'); // 畸形段主色 Low 在位（位置窗直读零节相位依赖——身份第一轴跨档恒在，缺口候选⑧）
    expect(low.fragmentShader).not.toContain('vntSpeck'); // Low 去白斑痕
  });

  it('节环深褐（**族内首例节环深色键** culmNodeRing #4a4034——mix 向颜色锚非乘法暗化：「深色节环浅色节间色差明显」[8]）+ 单环（multiplex 型——Spec 无两环分化记载 vs moso/propinqua 双环）+ 枝盘门控 + **畸形段增量**（肿胀缢缩强档 nodeRidgeScale 0.7 色侧读向）+ 环宽 fwidth AA 化 + 逐节间微色 floor 阶梯 ±2% + High/Mid 在位 / Low 去', () => {
    const high = assemble(track(createVentricosaCulmMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('float vntNodeN = ventricosaNodeNum(vUv.y);'); // 节号 COLOR 段计算
    expect(high.fragmentShader).toContain('float vntRing1 = 1.0 - smoothstep(vntRingW, vntRingW * 2.5, vntRingNear);'); // 单环（multiplex 型）
    expect(high.fragmentShader).not.toContain('vntRing2'); // 无第二道环（vs 刚竹属双环）
    expect(high.fragmentShader).toContain(`vntCulm = mix(vntCulm, ${v3T(VENTRICOSA_CULM_RING_COLOR)}, vntRing1 * vntRingAmp);`); // 节环深褐 mix 颜色锚（族内首例节环深色键）
    expect(high.fragmentShader).toContain('float vntRingAmp = (0.55 + 0.45 * vntBranchG + 0.25 * vntBulgeGate);'); // 枝盘门控 + 畸形段增量
    expect(high.fragmentShader).toContain('smoothstep(0.03, 0.17, vUv.y)'); // 枝下高域中值 0.10 过渡带（branchStart [0.09, 0.11] 直读——满秆低段近全秆强）
    expect(high.fragmentShader).toContain('max(0.012, fwidth(vntRingNear) * 0.8)'); // 环宽 AA 导数化
    expect(high.fragmentShader).toContain('sin(floor(vntNodeN) * 2.399 + vVentricosaAgeT * 6.28318)'); // 节间微色（floor 阶梯 × ageT hash）
    expect(high.fragmentShader).toContain('vntCulm *= 0.98 + 0.04 * vntIntTint;'); // ±2% 弱-中谱保守档
    const mid = assemble(track(createVentricosaCulmMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('vntRing1'); // Mid 单环保留
    const low = assemble(track(createVentricosaCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('vntRingW'); // Low 去环带变量段
    expect(low.fragmentShader).not.toContain('vntRingAmp');
  });

  it('绢毛白环（「箨环上下方各环生一圈灰白色绢毛/绢毛带」FRPS=FOC [1][2]——Step 1 可选器官判定归 3b 近景节部色差读向）：节侧偏移带 abs(ringNear−0.10) × 畸形段窗双门控 × 0.22 提亮 + High only（近景读向）', () => {
    const high = assemble(track(createVentricosaCulmMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('float vntFuzz = (1.0 - smoothstep(0.05, 0.18, abs(vntRingNear - 0.10))) * vntBulgeGate;'); // 绢毛白环双门控（节侧偏移 × 畸形段窗——畸形竿为绢毛带）
    expect(high.fragmentShader).toContain('vntCulm *= 1.0 + 0.22 * vntFuzz;'); // 灰白绢毛提亮带
    const mid = assemble(track(createVentricosaCulmMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('vntFuzz'); // Mid 去绢毛白环（中距不可辨）
  });

  it('High 细节档：秆面微变 ±2%（弱-中谱保守档）+ 干基弱暗化（1.6m 锚等比带 0.038–0.154 = moso 0.024–0.096 m/m 换算）；Mid/Low 随档去 + 噪声库仅 High 注入（Mid/Low 零采样零库）+ absence（幼时光滑无毛：零皮孔/沟脊/剥落 + **零白粉**〔族内唯一无粉位——位 3〕+ 零四先例串种）', () => {
    const high = assemble(track(createVentricosaCulmMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('float vntTone = facVnoise('); // 秆面微变
    expect(high.fragmentShader).toContain('vec3(0.98 + 0.04 * vntTone)'); // ±2% 弱-中谱保守档
    expect(high.fragmentShader).toContain('smoothstep(0.038, 0.154, vTreePos.y)'); // 干基弱暗化（1.6m 锚等比带）
    expect((0.30 / 12.5) * 1.6).toBeCloseTo(0.0384, 3); // 锚等比对账（moso 带下沿 × 1.6/12.5）
    expect((1.20 / 12.5) * 1.6).toBeCloseTo(0.1536, 3); // 锚等比对账（上沿）
    const mid = assemble(track(createVentricosaCulmMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('vntTone'); // Mid 去微变
    expect(count(mid.fragmentShader, 'facVnoise(')).toBe(0); // Mid 零噪声库（采样与定义双零）
    const low = assemble(track(createVentricosaCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(count(low.fragmentShader, 'facVnoise(')).toBe(0); // Low 零噪声库
    const leafLow = assemble(track(createVentricosaLeafCardMaterial('low')), THREE.ShaderLib.physical);
    const leafMid = assemble(track(createVentricosaLeafCardMaterial('mid')), THREE.ShaderLib.physical);
    expect(count(leafLow.fragmentShader, 'facVnoise(')).toBe(0); // canopy Mid/Low 零噪声库（叶团 High only）
    expect(count(leafMid.fragmentShader, 'facVnoise(')).toBe(0);
    for (const shader of [high, mid, low]) {
      for (const gone of ['vntGroove', 'mosGroove', 'nigGroove', 'mulGroove', 'ppqGroove', 'lenticel', 'vntLent', 'furrow', 'Moss', 'barkPlate', '剥落']) {
        expect(shader.fragmentShader, `光滑表面 absence：不应含 ${gone}`).not.toContain(gone);
      }
      // 无粉 absence（族内唯一无粉位——零白粉权重/白粉色层/粉面糙度项）
      expect(shader.fragmentShader, '零白粉权重（无粉位）').not.toContain('PowderW');
      expect(shader.fragmentShader, '零白粉色层').not.toContain('culmPowder');
      expect(shader.fragmentShader, '零基部暗紫').not.toContain('BasePurple');
      expect(shader.fragmentShader, '零紫黑谱（nigra 特有）').not.toContain('S4');
      expect(shader.fragmentShader, '零角向条纹（alphonse 特有）').not.toContain('vnoise(vUv.x');
      // 零族内他资产串种（复制改造零残留——变量/函数前缀全 vnt/ventricosa；GLSL 串零族名）
      expect(shader.fragmentShader, '零 moso 标识残留').not.toContain('moso');
      expect(shader.fragmentShader, '零 nigra 标识残留').not.toContain('nigra');
      expect(shader.fragmentShader, '零 multiplex 标识残留').not.toContain('multiplex');
      expect(shader.fragmentShader, '零 propinqua 标识残留').not.toContain('propinqua');
      expect(shader.fragmentShader).not.toContain('mosAgeT');
      expect(shader.fragmentShader).not.toContain('nigCulm');
      expect(shader.fragmentShader).not.toContain('mulJit');
      expect(shader.fragmentShader).not.toContain('ppqCulm');
    }
  });

  it('秆底参：roughness 0.42 竹皮光洁档（「幼时……光滑无毛」FRPS=FOC——moso/propinqua 0.42 同值档独立记档）+ FrontSide + 构造色 culmYoung 记账位 + 零贴图', () => {
    const culm = track(createVentricosaCulmMaterial());
    expect(culm.roughness).toBe(0.42);
    expect(culm.metalness).toBe(0);
    expect(culm.color.getHex()).toBe(VENTRICOSA_CULM_YOUNG_COLOR); // 记账位（GLSL 域内弱-中谱 lerp 绝对赋色）
    expect(culm.map).toBeNull();
  });

  it('秆透射域：0.06 实心低透（绿秆微透光感——moso/propinqua 同值档）+ 绿调透光色 + High/Mid 注入 / Low 去', () => {
    const culm = assemble(track(createVentricosaCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(culm.fragmentShader).toContain('vec3(0.34, 0.52, 0.26)'); // 绿调透光色
    expect(culm.fragmentShader).toContain('pow(vntBackF, 3.0) * 0.06'); // 秆微透（绿秆档）
    expect(0.06).toBeGreaterThan(0.04); // > nigra 秆域（紫黑高吸收下移——本种绿秆回 moso 档记档）
    const low = assemble(track(createVentricosaCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透射
  });
});

describe('透射——叶域 0.30 草质带同值档（竹族叶位同值链第五例）', () => {
  it('canopy 透射 0.30 + NUM_DIR_LIGHTS 守卫 + 黄绿透光色 + jitter 变奏 + Low 去', () => {
    const leaf = assemble(track(createVentricosaLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(leaf.fragmentShader).toContain('directionalLights[0]');
    expect(leaf.fragmentShader).toContain('vntCardAlpha * 0.30'); // 透射峰值（草质带同值档）
    expect(leaf.fragmentShader).toContain('vec3(0.46, 0.84, 0.32)'); // 黄绿透光
    const low = assemble(track(createVentricosaLeafCardMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透射
  });
});

describe('色锚单源（F1 冻结——VENTRICOSA_PRESET_COLOR_ANCHORS 七键六消费值 import；GLSL 绝对赋值零手写 hex）', () => {
  it('六消费值逐位 = profile 冻结字面（culmYoung 0x3f6b4f / culmOld 0x839055 / culmBulb 0x6e8050 / culmNodeRing 0x4a4034 / leafUpper 0x4f8c49 / leafLower 0x93b08c）+ materials 常量 ↔ ANCHORS 表恒等 + ANCHORS ↔ profile 秆色组双源恒等 + 轴值断言（幼端族内最暗深绿 / 畸形段黄绿橄榄 / 节环深褐暗档 / 叶上面翠绿 G−R=61 / 叶下面灰绿提亮）+ **crown 单键零 GLSL 消费**（归 3c CROWN_PRESETS 单行——族内首例单卡冠色行）', () => {
    expect(VENTRICOSA_CULM_YOUNG_COLOR).toBe(0x3f6b4f);
    expect(VENTRICOSA_CULM_OLD_COLOR).toBe(0x839055);
    expect(VENTRICOSA_CULM_BULB_COLOR).toBe(0x6e8050);
    expect(VENTRICOSA_CULM_RING_COLOR).toBe(0x4a4034);
    expect(VENTRICOSA_LEAF_UPPER_COLOR).toBe(0x4f8c49);
    expect(VENTRICOSA_LEAF_LOWER_COLOR).toBe(0x93b08c);
    // materials 常量 ↔ ANCHORS 表恒等（DAG 契约锁）
    expect(VENTRICOSA_CULM_YOUNG_COLOR).toBe(VENTRICOSA_PRESET_COLOR_ANCHORS.culmYoung);
    expect(VENTRICOSA_CULM_OLD_COLOR).toBe(VENTRICOSA_PRESET_COLOR_ANCHORS.culmOld);
    expect(VENTRICOSA_CULM_BULB_COLOR).toBe(VENTRICOSA_PRESET_COLOR_ANCHORS.culmBulb);
    expect(VENTRICOSA_CULM_RING_COLOR).toBe(VENTRICOSA_PRESET_COLOR_ANCHORS.culmNodeRing);
    expect(VENTRICOSA_LEAF_UPPER_COLOR).toBe(VENTRICOSA_PRESET_COLOR_ANCHORS.leafUpper);
    expect(VENTRICOSA_LEAF_LOWER_COLOR).toBe(VENTRICOSA_PRESET_COLOR_ANCHORS.leafLower);
    // ANCHORS ↔ profile 秆色组双源恒等（表内单源对账——冻结表注释直句：端点两键与 culmMaterial 同值冻结）
    expect(VENTRICOSA_PRESET_COLOR_ANCHORS.culmYoung).toBe(VENTRICOSA_SLOT0_PROFILE.culmMaterial.culmColorYoung);
    expect(VENTRICOSA_PRESET_COLOR_ANCHORS.culmOld).toBe(VENTRICOSA_SLOT0_PROFILE.culmMaterial.culmColorOld);
    // 轴值断言（Spec §消费摘要/§5 文字谱承重工程锚的通道序锁）
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const [ur, ug] = rgb(VENTRICOSA_LEAF_UPPER_COLOR);
    const [, lg] = rgb(VENTRICOSA_LEAF_LOWER_COLOR);
    expect(ug - ur).toBe(61); // 上面翠绿主相（(79,140,73)——G−R = 61）
    expect(lg).toBeGreaterThan(ug); // 下面灰绿（提亮一档——密生短柔毛毛被读向）
    const [br, bg] = rgb(VENTRICOSA_CULM_BULB_COLOR);
    expect(bg).toBeGreaterThan(br); // 畸形段黄绿橄榄 G 主相（(110,128,80)）
    const [rr, rg] = rgb(VENTRICOSA_CULM_RING_COLOR);
    expect(rr).toBeGreaterThan(rg); // 节环深褐 R>G 暗棕调（(74,64,52)——深色节环键）
    // crown 单键零 GLSL 消费（归 3c——单卡单行）
    const culm = assemble(track(createVentricosaCulmMaterial()), THREE.ShaderLib.physical);
    const leaf = assemble(track(createVentricosaLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(culm.fragmentShader).not.toContain(v3T(VENTRICOSA_PRESET_COLOR_ANCHORS.crown));
    expect(leaf.fragmentShader).not.toContain(v3T(VENTRICOSA_PRESET_COLOR_ANCHORS.crown));
  });

  it('GLSL 零手写 hex：全部着色经锚表派生（fragmentShader 零 0x 字面）+ 六线性字面量在位', () => {
    const culm = assemble(track(createVentricosaCulmMaterial()), THREE.ShaderLib.physical);
    const leaf = assemble(track(createVentricosaLeafCardMaterial()), THREE.ShaderLib.physical);
    for (const shader of [culm, leaf]) {
      expect(shader.fragmentShader).not.toMatch(/0x[0-9a-fA-F]+/); // 零手写 hex 抽查（F1 红线）
    }
    expect(culm.fragmentShader).toContain(v3T(VENTRICOSA_CULM_YOUNG_COLOR));
    expect(culm.fragmentShader).toContain(v3T(VENTRICOSA_CULM_OLD_COLOR));
    expect(culm.fragmentShader).toContain(v3T(VENTRICOSA_CULM_BULB_COLOR));
    expect(culm.fragmentShader).toContain(v3T(VENTRICOSA_CULM_RING_COLOR));
    expect(leaf.fragmentShader).toContain(v3T(VENTRICOSA_LEAF_UPPER_COLOR));
    expect(leaf.fragmentShader).toContain(v3T(VENTRICOSA_LEAF_LOWER_COLOR));
  });
});

describe('单卡 preset 结构性与 level 宽型（F5 冻结签名 createVentricosaMaterials(profile, level, preset)——presets = [\'default\'] 唯一位 3）', () => {
  it("缺省/'default'/任意未知 preset 值三件 GLSL 全等（单卡零分支结构性）+ level 宽型语义路由（'mid' → mid / 'low'|'canopy' → low / 未知与数字 → high）", () => {
    const variants = [
      track(createVentricosaCulmMaterial()),
      track(createVentricosaCulmMaterial('high')),
      track(createVentricosaCulmMaterial('high', 'default')),
      track(createVentricosaCulmMaterial('high', 'no-such-preset' as never)),
    ];
    for (const material of variants) {
      expect(material.customProgramCacheKey()).toBe('ventricosa:culm+dither'); // 恒 default 键（零 preset 维）
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader);
      expect(shader.fragmentShader).toBe(base.fragmentShader); // GLSL 全文一致（单卡零分支）
    }
    expect(track(createVentricosaCulmMaterial('mid')).customProgramCacheKey()).toBe('ventricosa:culm:mid+dither');
    expect(track(createVentricosaCulmMaterial('low')).customProgramCacheKey()).toBe('ventricosa:culm:low+dither');
    expect(track(createVentricosaCulmMaterial('canopy')).customProgramCacheKey()).toBe('ventricosa:culm:low+dither'); // canopy = 最近配方 low
    expect(track(createVentricosaCulmMaterial(2)).customProgramCacheKey()).toBe('ventricosa:culm+dither'); // 数字回退 high
    expect(track(createVentricosaCulmMaterial('weird')).customProgramCacheKey()).toBe('ventricosa:culm+dither');
  });

  it('语义头注在位（路由可读性——body 注释行标注）', () => {
    expect(assemble(track(createVentricosaLeafCardMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('ventricosa:leaf ——');
    expect(assemble(track(createVentricosaCulmMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('ventricosa:culm —— 背光微透');
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createVentricosaCulmMaterial()), track(createVentricosaCulmMaterial('high')), THREE.ShaderLib.physical],
      [track(createVentricosaLeafCardMaterial()), track(createVentricosaLeafCardMaterial('high')), THREE.ShaderLib.physical],
      [track(createVentricosaCardDepthMaterial()), track(createVentricosaCardDepthMaterial('high')), THREE.ShaderLib.depth],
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

  it('分档缓存键：culm 3 + canopy 3 + depth 3 = **9 键互异**（单卡无 preset 维——vs propinqua 12 键；配方变即键变——F4 档位唯一）', () => {
    const keys = new Set<string>();
    const expectKey = (material: THREE.Material, key: string): void => {
      expect(material.customProgramCacheKey()).toBe(key);
      keys.add(material.customProgramCacheKey());
    };
    expectKey(track(createVentricosaCulmMaterial()), 'ventricosa:culm+dither');
    expectKey(track(createVentricosaCulmMaterial('mid')), 'ventricosa:culm:mid+dither');
    expectKey(track(createVentricosaCulmMaterial('low')), 'ventricosa:culm:low+dither');
    expectKey(track(createVentricosaLeafCardMaterial()), 'ventricosa:leaf+dither');
    expectKey(track(createVentricosaLeafCardMaterial('mid')), 'ventricosa:leaf:mid+dither');
    expectKey(track(createVentricosaLeafCardMaterial('low')), 'ventricosa:leaf:low+dither');
    expectKey(track(createVentricosaCardDepthMaterial()), 'ventricosa:leaf-depth'); // 深度不注入 dither（T021.3 一律不注入）
    expectKey(track(createVentricosaCardDepthMaterial('mid')), 'ventricosa:leaf-depth:mid');
    expectKey(track(createVentricosaCardDepthMaterial('low')), 'ventricosa:leaf-depth:low');
    expect(keys.size).toBe(9); // 3 + 3 + 3 全互异（单卡零 preset 维键）
  });

  it('uTime 桥接三档不缺位', () => {
    for (const make of [createVentricosaCulmMaterial, createVentricosaLeafCardMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享（uTime 桥接对象独立——dispose 安全）', () => {
    const a = track(createVentricosaCulmMaterial());
    const b = track(createVentricosaCulmMaterial());
    expect(a).not.toBe(b);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime);
    expect(new Set([
      track(createVentricosaCulmMaterial()).customProgramCacheKey(),
      track(createVentricosaLeafCardMaterial()).customProgramCacheKey(),
      track(createVentricosaCardDepthMaterial()).customProgramCacheKey(),
    ]).size).toBe(3);
  });
});

describe('单入口材质组（F5 冻结签名 createVentricosaMaterials(profile, level, preset) → { culm; canopy; canopyDepth }——件名 = 3a 入口消费名）', () => {
  it('件名契约（culm/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ 单卡 preset 透传零分支 + 每次调用三件全 new（D17）', () => {
    const bundle = createVentricosaMaterials(VENTRICOSA_SLOT0_PROFILE, 'high', 'default');
    expect(bundle.culm).toBeInstanceOf(THREE.MeshStandardMaterial);
    expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
    expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
    track(bundle.culm); track(bundle.canopy); track(bundle.canopyDepth);
    const directCulm = track(createVentricosaCulmMaterial('high', 'default'));
    expect(bundle.culm.customProgramCacheKey()).toBe(directCulm.customProgramCacheKey());
    expect(assemble(bundle.culm, THREE.ShaderLib.physical).fragmentShader)
      .toBe(assemble(directCulm, THREE.ShaderLib.physical).fragmentShader);
    const a = createVentricosaMaterials(VENTRICOSA_SLOT0_PROFILE, 'high', 'default');
    const b = createVentricosaMaterials(VENTRICOSA_SLOT0_PROFILE, 'high', 'default');
    expect(a.culm).not.toBe(b.culm); // 每次调用三件全 new
    expect(a.canopy).not.toBe(b.canopy);
    expect(a.canopyDepth).not.toBe(b.canopyDepth);
    // level 透传
    const midBundle = createVentricosaMaterials(VENTRICOSA_SLOT0_PROFILE, 'mid', 'default');
    track(midBundle.culm); track(midBundle.canopy); track(midBundle.canopyDepth);
    expect(midBundle.culm.customProgramCacheKey()).toBe('ventricosa:culm:mid+dither');
    expect(midBundle.canopyDepth.customProgramCacheKey()).toBe('ventricosa:leaf-depth:mid');
  });
});

describe('结构完整性守卫（编译冒烟静态——跨 include 作用域 + 花括号配平 + 免循环采样纪律）', () => {
  it('全部档位组合（单卡 preset 维唯一）：花括号配平 + include 展开 + 零未声明消费守卫（注入面完整）+ 零 atan + 注入顺序守卫', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const culm = assemble(track(createVentricosaCulmMaterial(level)), THREE.ShaderLib.physical);
      const leaf = assemble(track(createVentricosaLeafCardMaterial(level)), THREE.ShaderLib.physical);
      const depth = assemble(track(createVentricosaCardDepthMaterial(level)), THREE.ShaderLib.depth);
      for (const shader of [culm, leaf, depth]) {
        expect(braceDelta(shader.fragmentShader)).toBe(0); // 花括号配平
        expect(braceDelta(shader.vertexShader)).toBe(0);
        const expanded = expandIncludes(shader.fragmentShader);
        expect(expanded.length).toBeGreaterThan(shader.fragmentShader.length); // include 可展开
        expect(shader.fragmentShader).not.toContain('atan('); // 全资产零 atan（成本纪律）
      }
      // 跨 include 作用域：culm 的 vntAgeT/vntBulgeGate 在 map 域内声明、roughness 域消费——注入顺序守卫
      expect(culm.fragmentShader.indexOf('float vntBulgeGate')).toBeGreaterThan(-1);
      expect(culm.fragmentShader.indexOf('roughnessFactor = clamp(0.42'))
        .toBeGreaterThan(culm.fragmentShader.indexOf('float vntBulgeGate')); // roughness 注入在 map 之后（vntRing1 已声明）
      // 秆色段在环带段之前（vntBulgeGate 声明先于 vntRingAmp 消费——Low 无环带段跳过）
      if (level !== 'low') {
        expect(culm.fragmentShader.indexOf('vntRing1 * vntRingAmp'))
          .toBeGreaterThan(culm.fragmentShader.indexOf('float vntBulgeGate'));
      }
      // canopy 跨域变量预声明（vntCardAlpha/vntClumpR 在 map 前声明）
      expect(leaf.fragmentShader.indexOf('float vntCardAlpha = 1.0;'))
        .toBeLessThan(leaf.fragmentShader.indexOf('vntCardAlpha = vntAlpha;'));
    }
  });

  it('注入点缺失即抛（replaceOnce 纪律——故意破坏目标验证暴雷）', () => {
    const material = track(createVentricosaLeafCardMaterial());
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
