/**
 * tests/runtime/procedural/tree/moso/mosoMaterials.test.ts —— 毛竹竹秆 / 披针
 * 簇生叶卡 / 卡影深度材质测试（T030.1 Step 3b，对称 nandina/miscanthus
 * Materials 测试范式：真实 THREE.ShaderLib 源组装，静态字符串断言 + SDF/节相位
 * 数值锚 JS 镜像，零 WebGL；build()/资产入口归并行几何 agent 的资产测试，
 * 此处不覆盖）。
 *
 * **与 nandina/juniperus/miscanthus 测试的结构差异记档**：①**竹叶语言首证**
 * （披针簇生聚合卡——簇生点放射 2–4 披针单叶并集 + **单叶 aspect 6.9–8.5
 * 实测锚带断言**〔实测 [4] Verified——最大全宽 = L/A 恒带内〕+ 先端长渐尖指数
 * 结构 + **叶域门 mix 形式红线**〔乘法 step 域外零化 = 整卡实心板缺陷——
 * 填充率镜像拦截〕+ **导数感知亚像素退化门**〔juniperus ⑥ 直承〕）；②**秆
 * 节相位反解 JS 镜像**（internode 曲线组分段线性 ln 积分——n(1) = 60 恒等
 * 〔A5 归一不变量材质侧镜像〕+ 基密段前 5% 已过 ~10 节 + 单调 + 峰位带）；
 * ③**per-culm 龄相 ageT 直读单源**（管组 aLeafRand = 3a 烘焙 ageT〔culmAgeMix
 * 谱宽已含〕——vMosoAgeT varying 直读，零 uniform 零重算）；④**双卡恒等面**
 * （powder 仅色层路由：canopy/canopyDepth 两卡逐字恒等 + culm 差异 ⊆ 白粉段）；
 * ⑤风动两尺度（悬臂大挠度 0.085×4 差分 + 高频细颤 19–25 rad/s + 树高锚
 * 12.5 m 双向断言 + aBend 烘焙模态直乘不复合平方）；⑥透射域分置（叶 0.30
 * 草质带同值档 / 秆 0.06 实心低透 / Low 去）；⑦**F2 几何导出锁**（与 3a
 * mosoGeometry MOSO_UV_DOMAIN_THRESHOLD / MOSO_CARD_V_DOMAINS 两侧逐位相等）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + 花括号配平 + 免循环
 * 采样纪律）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：两尺度字面 + 树高锚同源双向 + 秆/卡同串 + 三档两卡
 *   顶点 GLSL 逐字一致 + aLeafRand 三 attribute 契约（miscanthus:442-444 同构）；
 * - 卡 uv 契约与深度：F2 域路由 1.5（本地常量与 3a 导出双锁）+ 深度守卫初值
 *   + 单一来源逐字相等 + SDF 跨 preset 恒同 + 深度 jitter 与表面同式（共享
 *   表达式）+ 风动不进 depth + 零噪声库；
 * - 竹叶 SDF 结构 + 域门 mix 红线 + 亚像素门 + JS 镜像（在场叶数谱 [2,4]
 *   结构性 = Spec 直句 / 单叶 aspect 带锁 / 填充率全族最疏卡带记档 / Mid
 *   程序瘦身近恒 + Low 团密化）+ 节相位 JS 镜像；
 * - 色锚单源（七键五消费值 GLSL 在位 / 零手写 hex / crown 双键零 GLSL 消费）；
 * - 秆配方（两道环 + 枝盘门控 + 节间微色 + 白粉 preset 档 + 浅沟 High +
 *   absence 零皮孔零沟脊 + 噪声库仅 High 注入）；
 * - 双卡 preset 路由（未知 id 回退 default）+ 12 键互异 + level 宽型语义
 *   路由（mid/low/canopy/未知回 high）；
 * - program 键纪律与工厂所有权（D17）；单入口三件套等价（件名 = 3a 入口
 *   消费名 culm/canopy/canopyDepth）；注入点缺失即抛；结构完整性；跨
 *   include 作用域守卫。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { TimeUniformService } from '../../../../../src/runtime/services/TimeUniformService';
import {
  createMosoCardDepthMaterial,
  createMosoCulmMaterial,
  createMosoLeafCardMaterial,
  createMosoMaterials,
  MOSO_CULM_OLD_COLOR,
  MOSO_CULM_POWDER_COLOR,
  MOSO_CULM_YOUNG_COLOR,
  MOSO_LEAF_LOWER_COLOR,
  MOSO_LEAF_UPPER_COLOR,
  MOSO_TREE_HEIGHT,
} from '../../../../../src/runtime/procedural/tree/moso/mosoMaterials';
import {
  MOSO_PRESET_COLOR_ANCHORS,
  MOSO_SHAPE_PROFILES,
  MOSO_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/moso/mosoShapeProfile';
import {
  MOSO_CARD_V_DOMAINS,
  MOSO_UV_DOMAIN_THRESHOLD,
} from '../../../../../src/runtime/procedural/tree/moso/mosoGeometry';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF 全文（单一来源比对用——mosSolid + mosoLeafAlpha 双函数串接） */
const leafSdfOf = (fragmentShader: string): string => {
  const solidIdx = fragmentShader.indexOf('float mosSolid(');
  return (solidIdx >= 0 ? extractSdf(fragmentShader, 'float mosSolid(') : '') + extractSdf(fragmentShader, 'float mosoLeafAlpha(');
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

/** 冻结接口派生数（与材质侧同式：卡宽/长比 = profile leafCardAspect 域中值 1.45 倒数） */
const CARD_WL = 1 / (MOSO_SLOT0_PROFILE.leafCardAspectMin + MOSO_SLOT0_PROFILE.leafCardAspectSpan / 2);
const LEAF_ASP_LO = 6.9;
const LEAF_ASP_HI = 8.5;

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
 * 竹叶簇卡 SDF JS 镜像（与 mosoLeafSdfSource 逐式对应）：可解析域路径
 * （mosRead = 1——亚像素门需屏幕导数，JS 镜像只锁近景原值路径；退化域行为
 * 由字面断言覆盖）。variant = 'high'（4 叶）/ 'mid'（3 叶）/ 'low'（团）。
 * **叶域门 = mix(−1, hw−|across|, inL)**（域外恒 −1——乘法 step 域外零化的
 * 整卡实心板缺陷防线镜像）。
 */
function mosoLeafAlphaJS(u: number, v: number, jit: number, variant: 'high' | 'mid' | 'low' = 'high'): number {
  const s = u - 0.5;
  const t = clamp((v - 2.0) / 0.97, 0.001, 0.999);
  const x = s / CARD_WL;
  if (variant === 'low') {
    let e = 1.0 - Math.hypot(x / 0.50, (t - 0.46) / 0.44);
    const dip = 0.22 * Math.exp(-(((x / 0.16) ** 2) + (((t - 0.18) / 0.14) ** 2)));
    e -= dip;
    return clamp(e / 0.02 + 0.5, 0, 1);
  }
  const loopN = variant === 'high' ? 4 : 3;
  const nodeX = (jit - 0.5) * 0.10;
  const nodeY = 0.16 + 0.05 * Math.sin(jit * 5.3 + 1.1);
  let edge = -1;
  for (let i = 0; i < loopN; i++) {
    let ph = 1.5708 + (jit - 0.5) * 0.50;
    let len = 0.30 + 0.06 * Math.sin(jit * 6.28318 + 1.30);
    let ex = 1;
    if (i === 1) { ph = 2.5830 + (0.5 - jit) * 0.44; len = 0.25 + 0.05 * Math.sin(jit * 6.28318 + 3.70); ex = stepJS(0.12, 0.5 + 0.5 * Math.sin(jit * 12.90 + 2.60)); }
    else if (i === 2) { ph = 0.5585 + (jit - 0.5) * 0.44; len = 0.25 + 0.05 * Math.sin(jit * 6.28318 + 5.10); ex = stepJS(0.12, 0.5 + 0.5 * Math.sin(jit * 12.90 + 5.80)); }
    else if (i === 3) { ph = 1.5708 + (jit - 0.5) * 0.80; len = 0.20 + 0.05 * Math.sin(jit * 6.28318 + 2.20); ex = stepJS(0.55, 0.5 + 0.5 * Math.sin(jit * 12.90 + 0.70)); }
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
 * 缺席〕+ 第四 45%——**在场叶数结构性 ∈ [2, 4]**＝Spec「叶簇 2–4 叶」直句谱） */
const leafCountJS = (jit: number, variant: 'high' | 'mid' = 'high'): number => {
  let n = 1; // 主叶恒在
  if (stepJS(0.12, 0.5 + 0.5 * Math.sin(jit * 12.90 + 2.60))) n++;
  if (stepJS(0.12, 0.5 + 0.5 * Math.sin(jit * 12.90 + 5.80))) n++;
  if (variant === 'high' && stepJS(0.55, 0.5 + 0.5 * Math.sin(jit * 12.90 + 0.70))) n++;
  return n;
};

/** 单叶 aspect JS 镜像（最大全宽 = L/A——实测锚 6.9–8.5 带内逐叶） */
const leafAspectJS = (jit: number, i: number): number =>
  mix(LEAF_ASP_LO, LEAF_ASP_HI, 0.5 + 0.5 * Math.sin(jit * 6.28318 + i * 2.399));

/**
 * 秆节相位 JS 镜像（与 MOSO_NODE_PHASE 逐式对应——internode 曲线组分段线性
 * ln 积分；profile 身份组直读：base 0.18 / mid 1.75 / tip 0.50 / peak 0.55）。
 */
function mosoNodeNumJS(t: number): number {
  const it = MOSO_SLOT0_PROFILE.internode;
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
  return MOSO_SLOT0_PROFILE.nodeCount * phi / phiTot;
}

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('culm/canopy 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createMosoCulmMaterial()),
      track(createMosoCulmMaterial('high', 'powder')),
      track(createMosoLeafCardMaterial()),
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
    const culm = track(createMosoCulmMaterial());
    const leaf = track(createMosoLeafCardMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 实例相位 + aBend/aLeafRand 3a 烘焙——两尺度〔裁定 9〕悬臂 + 细颤）', () => {
  it('aSeed/aBend/aLeafRand 三 attribute 顶点声明（F3 落地版——miscanthus:442-444 全族先例同构）；实例 hash fract(sin(...))（缺省 0 → 常数相位）；零除 aSeed；零 fract-on-position（卡内一致无撕裂）；卡 jitter = (aSeed + aLeafRand) 共享 hash', () => {
    const leaf = assemble(track(createMosoLeafCardMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(leaf.vertexShader).toContain(decl); // F3 三 attribute 并存（零新增 attribute 名）
    }
    expect(leaf.vertexShader).toContain('fract(sin(aSeed * 103.717 + 5.1) * 43758.5453)'); // 实例个体相位 hash（与先例相位流去重）
    expect(leaf.vertexShader).toContain('float mosJitV = fract(sin((aSeed + aLeafRand) * 93.713 + 3.7) * 43758.5453);'); // 卡 jitter 共享 hash（aSeed 实例偏移 + aLeafRand 3a 烘焙 per-card posHash——miscanthus misFlutterPhase 同构）
    expect(leaf.vertexShader).not.toMatch(/fract\(\s*sin\([^)]*position/); // 零 fract-on-position（撕裂防线）
    expect(leaf.vertexShader + leaf.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('尺度① 秆级低频大挠度悬臂：0.31Hz × 0.085m 顶 × aBend 烘焙模态 × smoothstep 梢段门控（不复合平方防 arc⁴ 过阻尼——3a aBend = (弧长)²/卡 hw 已含模态）+ 秆间空间波相位互异 + 沿秆滞后（悬臂弹性波）；静止弯垂归几何侧（纯风致零均值摆——无静态弯项）', () => {
    const culm = assemble(track(createMosoCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.vertexShader).toContain('float mosGate = smoothstep(0.05, 0.85, mosH);'); // 梢段响应集中门控（简报 smoothstep 上段权重口径）
    expect(culm.vertexShader).toContain('float mosCane = aBend * mosGate * 0.085 * sin(uTime * 1.95 + mosCanePh);'); // 悬臂大挠度主成分（aBend 直乘）
    expect(culm.vertexShader).not.toContain('aBend * mosH * mosH'); // 不复合平方（烘焙模态已含——过阻尼防线）
    expect(culm.vertexShader).toContain('float mosCanePh = mosPhase * 6.28318 + position.x * 0.71 + position.z * 0.47 + position.y * 0.14;'); // 秆间波 + 沿秆滞后
    expect(0.085).toBeGreaterThan(0.022 * 3); // 4× 摆幅差分（大挠度悬臂 vs juniperus 整冠小幅摆）
    expect(culm.vertexShader).not.toContain('tipDroop'); // 静止弯垂归几何侧——材质零静态弯项（含注释字面）
  });

  it('尺度② 叶簇高频细颤：19–25 rad/s × ≤5mm（轻小披针叶簇高频端——vs nandina 复叶大卡 9–14 低频档）；树高锚 12.5m 同源（×0.08000）双向断言 ↔ profile slot-0 heightDomain 域中值', () => {
    const leaf = assemble(track(createMosoLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.vertexShader).toContain('float mosFlutW = 19.0 + 6.0 * mosJitV;'); // 19–25 rad/s（per-card hash 变奏）
    expect(leaf.vertexShader).toContain('aBend * 0.005 * sin(uTime * mosFlutW'); // ≤5mm × aBend 卡位权重
    expect(19.0).toBeGreaterThan(14.0); // 高频端差分（vs nandina 大卡低频）
    // 树高锚双向断言（conifer #8 同源口径红线）
    expect(leaf.vertexShader).toContain(`position.y * ${(1 / MOSO_TREE_HEIGHT).toFixed(5)}`); // GLSL 含锚倒数派生字面量（toFixed(5) 与材质侧注入同式）
    expect((1 / 12.5).toFixed(5)).toBe('0.08000'); // 五位小数（材质注入格式）
    expect(MOSO_TREE_HEIGHT).toBe(MOSO_SLOT0_PROFILE.heightDomain[0] + MOSO_SLOT0_PROFILE.heightDomain[1] / 2); // JS 锚 = profile 域中值同源直读（禁另设锚常数）
    expect(MOSO_TREE_HEIGHT).toBeCloseTo(12.5, 6); // 锚漂移检测锁（单侧改域即红）
  });

  it('culm/canopy 风动同公式（同串出现）——秆卡不同摆撕裂穿防范', () => {
    const culm = assemble(track(createMosoCulmMaterial()), THREE.ShaderLib.physical);
    const leaf = assemble(track(createMosoLeafCardMaterial()), THREE.ShaderLib.physical);
    const windCore = 'float mosCane = aBend * mosGate * 0.085 * sin(uTime * 1.95 + mosCanePh);';
    expect(culm.vertexShader).toContain(windCore);
    expect(leaf.vertexShader).toContain(windCore);
  });

  it('风动三档两卡同源：三档 + 两卡顶点 GLSL 与 High 逐字一致（档间/卡间风相位一致 = 身份一致）', () => {
    const base = assemble(track(createMosoCulmMaterial()), THREE.ShaderLib.physical).vertexShader;
    const leafBase = assemble(track(createMosoLeafCardMaterial()), THREE.ShaderLib.physical).vertexShader;
    for (const level of ['mid', 'low', 'canopy', 2, 'weird'] as const) {
      expect(assemble(track(createMosoCulmMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(base);
      expect(assemble(track(createMosoLeafCardMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(leafBase);
    }
    expect(assemble(track(createMosoCulmMaterial('high', 'powder')), THREE.ShaderLib.physical).vertexShader).toBe(base); // preset 不动风动
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createMosoCulmMaterial()),
      track(createMosoCulmMaterial('high', 'powder')),
      track(createMosoLeafCardMaterial()),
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
  it('F2 几何导出锁：MOSO_UV_DOMAIN_THRESHOLD = 1.5 = 本地域门字面 + 卡域窗口 0.97 = vTip − vBase + 域分隔不变量（culm.vTip < 1.5 < cluster.vBase）', () => {
    expect(MOSO_UV_DOMAIN_THRESHOLD).toBe(1.5); // 3a 单源导出
    const depth = assemble(track(createMosoCardDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (mosUv.y >= 1.5) {'); // 3b 本地域门字面同值（双锁）
    expect(MOSO_CARD_V_DOMAINS.cluster.vTip - MOSO_CARD_V_DOMAINS.cluster.vBase).toBeCloseTo(0.97, 10); // 卡域归一窗口 = 3a 导出域宽（双锁）
    expect(MOSO_CARD_V_DOMAINS.cluster.vBase).toBe(2.0); // ⊂ [2,3)
    expect(MOSO_CARD_V_DOMAINS.culm.vTip).toBeLessThan(MOSO_UV_DOMAIN_THRESHOLD); // 域分隔不变量：秆域上界 < 阈值
    expect(MOSO_UV_DOMAIN_THRESHOLD).toBeLessThan(MOSO_CARD_V_DOMAINS.cluster.vBase); // 阈值 < 卡域下界
  });

  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；culm FrontSide 闭合实体；深度 RGBADepthPacking + alphaTest 0.5 + 守卫初值（X4000 口径）', () => {
    const leaf = track(createMosoLeafCardMaterial());
    expect(leaf.alphaTest).toBe(0.5);
    expect(leaf.alphaToCoverage).toBe(true);
    expect(leaf.side).toBe(THREE.DoubleSide);
    expect(leaf.defines?.USE_UV).toBe('');
    const culm = track(createMosoCulmMaterial());
    expect(culm.side).toBe(THREE.FrontSide); // 秆管闭合实体
    expect(culm.alphaTest).toBe(0); // 无裁切
    const depth = track(createMosoCardDepthMaterial());
    expect(depth).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(depth.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(depth.alphaTest).toBe(0.5);
    expect(depth.defines?.USE_UV).toBe('');
    const shader = assemble(depth, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('float mosD = 1.0;'); // 守卫初值（单返回——未初始化读绝不 < alphaTest 误裁影）
  });

  it('域路由字面：if (vUv >= 1.5) 卡 SDF / v < 1.5 秆实心 + 卡域归一 (v−2)/0.97 + 卡心居中 s = u−0.5 + 长度单位折算（profile leafCardAspect 域中值 1.45 倒数）', () => {
    const depth = assemble(track(createMosoCardDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (mosUv.y >= 1.5) {'); // F2 阈值（本地常量同值——3a 双锁）
    expect(depth.fragmentShader).toContain('float mosD = 1.0;'); // 秆域实心（守卫方向）
    const leaf = assemble(track(createMosoLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.fragmentShader).toContain('float mosS = mosUv.x - 0.5;'); // 卡心居中（族规范）
    expect(leaf.fragmentShader).toContain(`clamp((mosUv.y - 2.0) / ${fmtT(0.97)}, 0.001, 0.999)`); // 卡域归一窗口（顶边 0.03 安全边）
    expect(leaf.fragmentShader).toContain(`float mosX = mosS / ${fmtT(CARD_WL)};`); // 长度单位折算（宽/长中值倒数）
    expect(CARD_WL).toBeCloseTo(1 / 1.45, 5); // profile 域中值对账
    expect(leafSdfOf(leaf.fragmentShader)).not.toContain('vTreePos'); // SDF 零世界投影（卡内坐标即全部结构信息——014.1 修复轮族规范）
  });

  it('单一来源：mosoLeafAlpha 表面/深度函数全文逐字相等（档内同步）+ 三变体互异 + **SDF 跨 preset 逐字恒同**（powder = 纯色层）+ 深度 jitter 与表面共享表达式（影/表面叶形一致前提）', () => {
    const leafHigh = assemble(track(createMosoLeafCardMaterial()), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createMosoCardDepthMaterial()), THREE.ShaderLib.depth);
    expect(leafSdfOf(leafHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // High 同源
    for (const level of ['mid', 'low'] as const) {
      const surface = assemble(track(createMosoLeafCardMaterial(level)), THREE.ShaderLib.physical);
      const depth = assemble(track(createMosoCardDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depth.fragmentShader)); // 档内同源
    }
    expect(leafSdfOf(assemble(track(createMosoLeafCardMaterial('mid')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(leafHigh.fragmentShader)); // High 4 叶 / Mid 3 叶互异
    expect(leafSdfOf(assemble(track(createMosoLeafCardMaterial('low')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(assemble(track(createMosoLeafCardMaterial('mid')), THREE.ShaderLib.physical).fragmentShader)); // Mid 3 叶 / Low 团互异
    // preset 不进 canopy/depth（工厂无 preset 路由——两卡共享的结构性保证；件名 = 3a 入口消费名）
    const bundleA = createMosoMaterials(MOSO_SLOT0_PROFILE, 'high', 'default');
    const bundleB = createMosoMaterials(MOSO_SLOT0_PROFILE, 'high', 'powder');
    const leafA = assemble(track(bundleA.canopy), THREE.ShaderLib.physical);
    const leafB = assemble(track(bundleB.canopy), THREE.ShaderLib.physical);
    expect(leafA.fragmentShader).toBe(leafB.fragmentShader); // 双卡 canopy 逐字恒等
    expect(leafA.vertexShader).toBe(leafB.vertexShader);
    const depthA = assemble(track(bundleA.canopyDepth), THREE.ShaderLib.depth);
    const depthB = assemble(track(bundleB.canopyDepth), THREE.ShaderLib.depth);
    expect(depthA.fragmentShader).toBe(depthB.fragmentShader); // 双卡 depth 逐字恒等（深度色无关——Runtime 跨卡共享一份）
    // 深度顶点 jitter 与表面 MOSO_WIND 共享表达式逐字一致（aSeed + aLeafRand 同源 hash——SDF alpha 逐位一致前提）
    const jitExpr = 'fract(sin((aSeed + aLeafRand) * 93.713 + 3.7) * 43758.5453)';
    expect(assemble(track(createMosoCardDepthMaterial()), THREE.ShaderLib.depth).vertexShader)
      .toContain(`vMosoJit = ${jitExpr};`);
    expect(assemble(track(createMosoLeafCardMaterial()), THREE.ShaderLib.physical).vertexShader)
      .toContain(`float mosJitV = ${jitExpr};`); // 同表达式双消费（表面 jitter 源 = 深度 jitter 源）
  });

  it('深度材质纪律：风动不进 depth（uTime 零消费）+ 零噪声库 + aSeed/aLeafRand 声明（缺省 0 安全路径——无除法）', () => {
    const shader = assemble(track(createMosoCardDepthMaterial()), THREE.ShaderLib.depth);
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍——SOP §1.4）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
    expect(shader.vertexShader).toContain('attribute float aSeed;'); // jitter 同源（缺省 0 → 常数相位）
    expect(shader.vertexShader).toContain('attribute float aLeafRand;'); // 3a 烘焙 per-card jitter 宿主
  });
});

describe('竹叶 SDF——披针簇生聚合卡（竹叶语言首证）+ 叶域门 mix 红线 + 亚像素退化门', () => {
  it('结构字面量：簇生点放射（mosNode 近卡基 + 主 90° / 左 148° / 右 32° / 四 90°±23° 扇）+ 单叶披针轮廓（aspect 6.9–8.5 带内逐叶 mix + pow(tl,0.92) 峰位基偏 + 尖半指数 0.72 长渐尖 + 基半 1.55 窄基快展）+ 存在门（左右 88% / 第四 45%）+ 叶内弧（High only）+ 坡宽 0.012', () => {
    const { fragmentShader } = assemble(track(createMosoLeafCardMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('vec2 mosNode = vec2((mosJit - 0.5) * 0.10, 0.16 + 0.05 * sin(mosJit * 5.3 + 1.1));'); // 簇生点
    expect(sdf).toContain('float mosPh = 1.5708 + (mosJit - 0.5) * 0.50;'); // 主叶 90°±14°
    expect(sdf).toContain('mosPh = 2.5830 + (0.5 - mosJit) * 0.44;'); // 左叶 148°
    expect(sdf).toContain('mosPh = 0.5585 + (mosJit - 0.5) * 0.44;'); // 右叶 32°
    expect(sdf).toContain(`float mosAsp = mix(${fmtT(LEAF_ASP_LO)}, ${fmtT(LEAF_ASP_HI)}, 0.5 + 0.5 * sin(mosJit * 6.28318 + mosSel * 2.399));`); // 单叶 aspect 实测锚带内逐叶
    expect(sdf).toContain('mix(1.55, 0.72, smoothstep(0.0, 0.55, mosTl))'); // 基半 1.55 / 尖半 0.72（先端长渐尖）
    expect(sdf).toContain('pow(clamp(mosTl, 0.0, 1.0), 0.92)'); // 峰位基偏 warp
    expect(sdf).toContain('step(0.12, 0.5 + 0.5 * sin(mosJit * 12.90'); // 左右叶 88% 存在门
    expect(sdf).toContain('step(0.55, 0.5 + 0.5 * sin(mosJit * 12.90 + 0.70))'); // 第四叶 45%
    expect(sdf).toContain('mosAcross += mosCurve * mosTl * mosTl;'); // 叶内弧（High）
    expect(sdf).toContain('return mosSolid(clamp(mosEdge / mosAa + 0.5, 0.0, 1.0), mosRead);'); // 坡宽 0.012（细披针口径）
    const mid = leafSdfOf(assemble(track(createMosoLeafCardMaterial('mid')), THREE.ShaderLib.physical).fragmentShader);
    expect(mid).not.toContain('else if (mosSel > 2.5)'); // Mid 第四叶分支整段不拼入（程序瘦身——非死分支保留）
    expect(mid).not.toContain('mosCurve'); // Mid 去叶内弧
    expect(mid).not.toContain('step(0.55, 0.5 + 0.5 * sin(mosJit * 12.90 + 0.70)'); // Mid 去第四叶门
    const low = leafSdfOf(assemble(track(createMosoLeafCardMaterial('low')), THREE.ShaderLib.physical).fragmentShader);
    expect(low).toContain('length(vec2(mosX / 0.50, (mosT - 0.46) / 0.44))'); // Low 椭圆团
    expect(low).toContain('mosDip'); // 簇生点侧微缺
  });

  it('叶域门 mix 红线：e = mix(−1, hw−|across|, 域门)——乘法 step 域外零化（整卡实心板缺陷）禁用（字面 + 镜像双锁）', () => {
    const { fragmentShader } = assemble(track(createMosoLeafCardMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('float mosInL = step(0.0, mosTl) * step(mosTl, 1.0) * mosEx;'); // 叶域门（tl ∈ [0,1] × 存在门）
    expect(sdf).toContain('float mosE = mix(-1.0, mosHw - abs(mosAcross), mosInL);'); // mix 形式（域外恒 −1）
    expect(sdf).not.toContain('mosHw - abs(mosAcross)) * step'); // 乘法形式禁用（域外零化 → max 后整卡 edge=0 → alpha 恒 0.5 实心板）
    // 镜像：远离叶轴的点 alpha < 0.5（非实心板——修复前全域 0.5）
    expect(mosoLeafAlphaJS(0.5, 2.2, 0.11)).toBeLessThan(0.5);
    expect(mosoLeafAlphaJS(0.2, 2.5, 0.37)).toBeLessThan(0.5);
    expect(mosoLeafAlphaJS(0.8, 2.35, 0.62)).toBeLessThan(0.5);
  });

  it('导数感知亚像素退化门（juniperus ⑥ 直承——中距「簇状披垂面非单叶解析」）：门带 (0.9, 2.0) 叶全宽 px + H1 胶囊簇团收敛（0.055 半宽）+ H3 AA 坡宽导数化 + H3b mosSolid 剪影厚度保持；fwidth = WebGL2 内建（表面/深度两 pass 通用）', () => {
    const { fragmentShader } = assemble(track(createMosoLeafCardMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('float mosLeafPx = 0.062 / max(fwidth(mosUv.x), 1e-4);'); // 叶全宽 px 门输入
    expect(sdf).toContain('float mosRead = smoothstep(0.9, 2.0, mosLeafPx);'); // 门带（近景 ≥2px 原值）
    expect(sdf).toContain('mosHw = mix(mosHw, 0.055, (1.0 - mosRead) * 0.9);'); // H1 簇团收敛
    expect(sdf).toContain('float mosAa = max(0.012, fwidth(mosEdge) * (1.0 - mosRead));'); // H3 AA 导数化
    expect(sdf).toContain('float mosSolid(float mosA0, float mosRead0) {'); // H3b 剪影厚度保持（juniperus 同式）
    expect(sdf).toContain('clamp((mosA0 + (1.0 - mosRead0) * 0.19 - 0.25) / 0.24, 0.0, 1.0)'); // solidify 重映射常数
    expect(assemble(track(createMosoCardDepthMaterial()), THREE.ShaderLib.depth).fragmentShader).toContain('smoothstep(0.9, 2.0, mosLeafPx)'); // 门作用于表面/深度同串
  });

  it('JS 镜像：在场叶数谱结构性 ∈ [2, 4]（Spec「叶簇 2–4 叶」直句——左右门近反相 3.2 rad ≈ π ⇒ 不同时缺席 min=2；主叶恒在 / 4 叶卡非零；均值 ~3）+ **单叶 aspect 恒 ∈ [6.9, 8.5] 实测锚带锁**（最大全宽 = L/A）+ 逐 jit 排布差异（卡间非复制）', () => {
    let sum = 0;
    let minN = 99;
    let maxN = 0;
    let fourLeaf = 0;
    const N = 20000;
    for (let i = 0; i < N; i++) {
      const jit = fract(i * 0.61803);
      const n = leafCountJS(jit);
      sum += n;
      minN = Math.min(minN, n);
      maxN = Math.max(maxN, n);
      if (n === 4) fourLeaf++;
    }
    expect(sum / N, '叶数均值带（通常 2–3 + 第四叶 45%）').toBeGreaterThan(2.6);
    expect(sum / N).toBeLessThan(3.8);
    expect(minN).toBe(2); // min = 2（左右门近反相——单叶卡结构性不存在；Spec 谱 [2,4] 下界）
    expect(maxN).toBe(4); // 4 叶卡存在（谱上界）
    expect(fourLeaf / N).toBeGreaterThan(0.2); // 45% 门（连续 jit 近似——非严格均匀）
    // 单叶 aspect 带锁（实测 [4] Verified——SDF 内单叶轮廓锚）
    for (let i = 0; i < 500; i++) {
      const jit = fract(i * 0.38197);
      for (let leafI = 0; leafI < 4; leafI++) {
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
      if ((mosoLeafAlphaJS(u, v, 0.11) >= 0.5 ? 1 : 0) !== (mosoLeafAlphaJS(u, v, 0.57) >= 0.5 ? 1 : 0)) diff++;
    }
    expect(diff).toBeGreaterThan(5); // 卡间排布差异有效
  });

  it('JS 镜像：填充率全族最疏卡带（High 0.005–0.03 记档——细披针 aspect 6.9–8.5 实测锚的结构性结果：卡内容 = 2–4 真叶裁定 4 直句，单卡绿量由枝盘卡数量承载〔640–760 卡/丛〕+ 亚像素门中距收敛）+ Mid 程序瘦身近恒（|mid−high| < high×0.35——非密度变体）+ Low 团远距密化（0.3–0.75）', () => {
    const fillOf = (variant: 'high' | 'mid' | 'low', jit: number): number => {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 90; i++) {
        for (let j = 0; j < 260; j++) {
          tot++;
          if (mosoLeafAlphaJS((i + 0.5) / 90, 2.0 + ((j + 0.5) / 260) * 0.97, jit, variant) >= 0.5) fill++;
        }
      }
      return fill / tot;
    };
    for (const jit of [0.11, 0.37, 0.62, 0.88]) {
      const high = fillOf('high', jit);
      const mid = fillOf('mid', jit);
      const low = fillOf('low', jit);
      expect(high, `jit=${jit} 疏卡带下沿`).toBeGreaterThan(0.005);
      expect(high, `jit=${jit} 疏卡带上沿`).toBeLessThan(0.03); // 全族最疏卡带（实心板缺陷防线——修复前 0.97）
      expect(Math.abs(mid - high), `jit=${jit} Mid 近恒带`).toBeLessThan(high * 0.35); // Mid = 程序瘦身（去第四叶分支）非密度变体
      expect(low, `jit=${jit} Low 团密化 >> High`).toBeGreaterThan(high * 4); // 团剪影远距密化
      expect(low).toBeGreaterThan(0.3);
      expect(low).toBeLessThan(0.75);
    }
  });

  it('两面色：gl_FrontFacing 路由 leafUpper ↔ leafLower 双锚（「上面深绿 / 下面淡绿」[1][8] Verified——tree3a 叶背先例法）+ 背面微糙 +0.05（叶背柔毛弱档）+ 薄叶微泽 roughness 0.48', () => {
    const leaf = track(createMosoLeafCardMaterial());
    const shader = assemble(leaf, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain(`mix(${v3T(MOSO_LEAF_UPPER_COLOR)}, ${v3T(MOSO_LEAF_LOWER_COLOR)}, 1.0 - float(gl_FrontFacing))`); // 两面异色双锚路由
    expect(shader.fragmentShader).toContain('(1.0 - float(gl_FrontFacing)) * 0.05'); // 背面微糙
    expect(leaf.roughness).toBe(0.48); // 薄叶微泽档（革质光亮带内独立值记档）
    expect(leaf.metalness).toBe(0);
    expect(leaf.map).toBeNull(); // 零贴图（D13）
  });

  it('absence：零齿载波（竹叶缘齿无源不编造）+ 零中脉线（单叶细线亚像素无脉可读——记档不表达）+ 他资产齿/裂载波不串种', () => {
    const { fragmentShader } = assemble(track(createMosoLeafCardMaterial()), THREE.ShaderLib.physical);
    for (const gone of ['mosTooth', 'mosSerr', 'mosCren', 'mosVein', 'mosMidrib']) {
      expect(fragmentShader, `竹叶 absence：不应含 ${gone}`).not.toContain(gone);
    }
    for (const gone of ['65.97', '69.12', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27', '37.70', '31.42', '34.56', '40.84', '53.41']) {
      expect(fragmentShader, `不应含他资产齿/裂/波载波 ${gone}`).not.toContain(gone);
    }
  });
});

describe('秆材质——节环/节间分段读向 + per-culm 龄相 + 白粉 preset 色层路由', () => {
  it('节相位反解字面：internode 曲线组 profile 直读注入（base 0.18 / mid 1.75 / tip 0.50 / peak 0.55 + nodeCount 60）+ n(1) = 60 恒等式 + JS 镜像（基密段前 5% 已过 >8 节 / 单调递增 / 峰位 n(0.55) ∈ [37, 40]）', () => {
    const culm = assemble(track(createMosoCulmMaterial()), THREE.ShaderLib.physical);
    const it = MOSO_SLOT0_PROFILE.internode;
    const a1 = (it.internodeMidRatio - it.internodeBaseRatio) / it.internodePeakPos;
    const a2 = (it.internodeTipRatio - it.internodeMidRatio) / (1 - it.internodePeakPos);
    expect(culm.fragmentShader).toContain(`float mosA1 = ${fmtT(a1)};`); // 曲线组 profile 直读（槽间恒等合法字面量）
    expect(culm.fragmentShader).toContain(`float mosA2 = ${fmtT(a2)};`);
    expect(culm.fragmentShader).toContain('float mosP = 0.55;');
    expect(culm.fragmentShader).toContain(`return ${MOSO_SLOT0_PROFILE.nodeCount.toFixed(1)} * mosPhi / mosPhiTot;`); // n(1) = 60（A5 归一不变量材质侧镜像）
    // JS 镜像
    expect(mosoNodeNumJS(1.0)).toBeCloseTo(60, 6); // n(1) 恒等
    expect(mosoNodeNumJS(0.05)).toBeGreaterThan(8); // 基密段（1–6cm 基节 → 前 5% 高度 ~10 节）
    expect(mosoNodeNumJS(0.55)).toBeGreaterThan(37); // 峰位节号带
    expect(mosoNodeNumJS(0.55)).toBeLessThan(40);
    let prev = -1;
    for (let j = 0; j <= 200; j++) {
      const n = mosoNodeNumJS(j / 200);
      expect(n, `单调 t=${j / 200}`).toBeGreaterThan(prev);
      prev = n;
    }
  });

  it('节环带：High 两道环（箨环 0.14 主环 + 秆环 0.08 偏移 0.062）+ 枝盘段强/裸秆段弱门控（0.55+0.45×smoothstep(枝下高 0.41 过渡带)）+ 环宽 fwidth AA 化（亚像素环 1px 暗线）+ 逐节间微色 floor 阶梯（× per-culm ageT hash）；Mid 单环；Low 去环带（节纹理退化）', () => {
    const high = assemble(track(createMosoCulmMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('float mosNodeN = mosoNodeNum(vUv.y);');
    expect(high.fragmentShader).toContain('float mosRing1 = 1.0 - smoothstep(mosRingW, mosRingW * 2.5, mosRingNear);'); // 主环
    expect(high.fragmentShader).toContain('abs(mosRingNear - 0.062)'); // 第二道环（秆环偏移）
    expect(high.fragmentShader).toContain('(0.14 * mosRing1 - 0.08 * mosRing2) * mosRingAmp'); // 两环暗带
    expect(high.fragmentShader).toContain('float mosRingAmp = 0.55 + 0.45 * mosBranchG;'); // 枝盘门控（「无分枝节两环弱、分枝节更强」）
    expect(high.fragmentShader).toContain('smoothstep(0.34, 0.48, vUv.y)'); // 枝下高域中值 0.41 过渡带
    expect(high.fragmentShader).toContain('max(0.012, fwidth(mosRingNear) * 0.8)'); // 环宽 AA 导数化
    expect(high.fragmentShader).toContain('sin(floor(mosNodeN) * 2.399 + vMosoAgeT * 6.28318)'); // 节间微色（floor 阶梯 × ageT hash）
    const mid = assemble(track(createMosoCulmMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('mosRing1'); // Mid 单环保留
    expect(mid.fragmentShader).not.toContain('mosRing2'); // Mid 去第二道环
    const low = assemble(track(createMosoCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('mosoNodeNum(vUv.y)'); // Low 去节环（远距节律归几何秆列）
    expect(low.fragmentShader).not.toContain('mosRing');
  });

  it('per-culm 龄相直读单源：vMosoAgeT = 管组 aLeafRand（3a 烘焙 ageT——posHash × culmAgeMix 谱宽已含）透传 + mosAgeT = clamp(vMosoAgeT) 直读 + 零 uAgeMix uniform（谱宽归几何烘焙——材质零重算）+ 龄相 lerp 双锚绝对赋值 + 键不随 profile 漂移', () => {
    const culm = assemble(track(createMosoCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.vertexShader).toContain('vMosoAgeT = aLeafRand;'); // 管组 ageT 透传（3a 烘焙单源）
    expect(culm.fragmentShader).toContain('float mosAgeT = clamp(vMosoAgeT, 0.0, 1.0);'); // 直读（零重算零 uniform）
    expect(culm.fragmentShader).not.toContain('uAgeMix'); // 谱宽归几何烘焙（Step 2 设计②单源——材质侧通道废除）
    expect(culm.fragmentShader).toContain(`mix(${v3T(MOSO_CULM_YOUNG_COLOR)}, ${v3T(MOSO_CULM_OLD_COLOR)}, mosAgeT)`); // 龄相 lerp 双锚
    expect(materialUniformsOf(track(createMosoCulmMaterial())).uAgeMix).toBeUndefined(); // uniform 通道废除
    const slot0 = track(createMosoCulmMaterial('high', 'default', MOSO_SLOT0_PROFILE));
    const slot5 = track(createMosoCulmMaterial('high', 'default', MOSO_SHAPE_PROFILES[5]));
    expect(slot0.customProgramCacheKey()).toBe(slot5.customProgramCacheKey()); // 键不随 profile 漂移（F4——槽差异全在 attribute/几何侧）
  });

  it('白粉 preset 色层路由（零几何差分纯材质路由）：default 微白弱档 pow2.6×0.16（幼龄秆近景微白共用统计位）/ powder 观秆强档 pow1.8×0.58（幼端集中缓衰减）+ culmPowder 锚 + 白粉区微糙 +0.10', () => {
    const def = assemble(track(createMosoCulmMaterial('high', 'default')), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('float mosBloom = pow(1.0 - mosAgeT, 2.6) * 0.16;'); // default 微白
    expect(def.fragmentShader).not.toContain('0.58'); // default 无强档
    const powder = assemble(track(createMosoCulmMaterial('high', 'powder')), THREE.ShaderLib.physical);
    expect(powder.fragmentShader).toContain('float mosBloom = pow(1.0 - mosAgeT, 1.8) * 0.58;'); // powder 强档
    expect(powder.fragmentShader).toContain(v3T(MOSO_CULM_POWDER_COLOR)); // culmPowder 锚（两卡共用提亮端）
    expect(def.fragmentShader).toContain(v3T(MOSO_CULM_POWDER_COLOR)); // default 微白共用同锚（共用统计位）
    for (const preset of ['default', 'powder'] as const) {
      expect(assemble(track(createMosoCulmMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader)
        .toContain('mosBloom * 0.10'); // 白粉区微糙（粉面 + 柔毛弱档）
    }
    // 差异仅色层：两卡顶点 GLSL 全等 + 龄相段 substring 相等（powder ≠ 几何二态）
    const defCulm = assemble(track(createMosoCulmMaterial('high', 'default')), THREE.ShaderLib.physical);
    const powderCulm = assemble(track(createMosoCulmMaterial('high', 'powder')), THREE.ShaderLib.physical);
    expect(defCulm.vertexShader).toBe(powderCulm.vertexShader); // 顶点（风动）全等
    const ageSeg = 'float mosAgeT = clamp(vMosoAgeT, 0.0, 1.0);';
    expect(defCulm.fragmentShader).toContain(ageSeg);
    expect(powderCulm.fragmentShader).toContain(ageSeg); // 龄相段两卡同构
    for (const same of ['float mosNodeN = mosoNodeNum(vUv.y);', 'float mosRingAmp = 0.55 + 0.45 * mosBranchG;', 'sin(floor(mosNodeN) * 2.399']) {
      expect(defCulm.fragmentShader).toContain(same); // 环带/节间段两卡逐字一致
      expect(powderCulm.fragmentShader).toContain(same);
    }
  });

  it('High 细节档：节间分枝侧浅纵沟（Spec §7 近景——u 0.5 弱档 0.05）+ 秆面微变 ±2.5% + 干基弱暗化；Mid/Low 随档去 + 噪声库仅 High 注入（Mid/Low 零采样零库）+ absence（光滑绿秆：零皮孔/沟脊/剥落/苔藓）', () => {
    const high = assemble(track(createMosoCulmMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('float mosGroove ='); // 浅纵沟（High only）
    expect(high.fragmentShader).toContain('1.0 - 0.05 * mosGroove');
    expect(high.fragmentShader).toContain('float mosTone = facVnoise('); // 秆面微变
    expect(high.fragmentShader).toContain('smoothstep(0.30, 1.20, vTreePos.y)'); // 干基弱暗化（12.5m 锚等比带）
    const mid = assemble(track(createMosoCulmMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('mosGroove'); // Mid 去沟
    expect(mid.fragmentShader).not.toContain('mosTone'); // Mid 去微变
    expect(count(mid.fragmentShader, 'facVnoise(')).toBe(0); // Mid 零噪声库（采样与定义双零）
    const low = assemble(track(createMosoCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(count(low.fragmentShader, 'facVnoise(')).toBe(0); // Low 零噪声库
    const leafLow = assemble(track(createMosoLeafCardMaterial('low')), THREE.ShaderLib.physical);
    const leafMid = assemble(track(createMosoLeafCardMaterial('mid')), THREE.ShaderLib.physical);
    expect(count(leafLow.fragmentShader, 'facVnoise(')).toBe(0); // canopy Mid/Low 零噪声库（叶团 High only）
    expect(count(leafMid.fragmentShader, 'facVnoise(')).toBe(0);
    for (const shader of [high, mid, low]) {
      for (const gone of ['lenticel', 'mosLent', 'furrow', 'Moss', 'barkPlate', '剥落']) {
        expect(shader.fragmentShader, `光滑绿秆 absence：不应含 ${gone}`).not.toContain(gone);
      }
    }
  });

  it('秆底参：roughness 0.42 竹皮光洁档（竹表皮硅质光滑亮——亮于 camphor 0.50 革质带）+ FrontSide + 构造色 culmYoung 记账位 + 零贴图', () => {
    const culm = track(createMosoCulmMaterial());
    expect(culm.roughness).toBe(0.42);
    expect(0.42).toBeLessThan(0.5); // 亮于革质叶面带（链位记档）
    expect(culm.metalness).toBe(0);
    expect(culm.color.getHex()).toBe(MOSO_CULM_YOUNG_COLOR); // 记账位（GLSL 域内 lerp 绝对赋色）
    expect(culm.map).toBeNull();
  });

  it('透射域分置：秆 0.06 实心低透（密实秆壁——远低于一切叶位）+ High/Mid 注入 / Low 去', () => {
    const culm = assemble(track(createMosoCulmMaterial()), THREE.ShaderLib.physical);
    expect(culm.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(culm.fragmentShader).toContain('pow(mosBackF, 3.0) * 0.06'); // 秆微透
    expect(0.06).toBeLessThan(0.24); // 低于叶域值域链最低端（nandina 0.24）
    const low = assemble(track(createMosoCulmMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透射
  });
});

describe('透射——叶域 0.30 草质带同值档（值域链 nandina 0.24 < zeph 0.26 < oph 0.28 < moso = iris = hem 0.30 < hosta 0.32 < misc 穗 0.36）', () => {
  it('canopy 透射 0.30 + NUM_DIR_LIGHTS 守卫 + 黄绿透光色 + jitter 变奏 + Low 去', () => {
    const leaf = assemble(track(createMosoLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(leaf.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(leaf.fragmentShader).toContain('directionalLights[0]');
    expect(leaf.fragmentShader).toContain('mosCardAlpha * 0.30'); // 透射峰值（草质带同值档——iris/hem 同值）
    expect(leaf.fragmentShader).toContain('vec3(0.46, 0.84, 0.32)'); // 黄绿透光（竹林逆光透亮）
    expect(0.28).toBeLessThan(0.30); // 值域链（oph 草质薄叶 < moso）
    expect(0.30).toBeLessThan(0.32); // < hosta 薄大叶位（叶小光路短保守）
    const low = assemble(track(createMosoLeafCardMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透射
  });
});

describe('色锚单源（F1 冻结——MOSO_PRESET_COLOR_ANCHORS 七键 import；GLSL 绝对赋值零手写 hex）', () => {
  it('五消费值逐位 = profile 冻结字面（culmYoung 0x55854d / culmOld 0x7d9a55 / culmPowder 0xaebfaa / leafUpper 0x3e6f45 / leafLower 0x7fa570）+ materials 常量 ↔ ANCHORS 表恒等 + **crown/crownPowder 零 GLSL 消费**（归 3c CROWN_PRESETS 行——本文件不导入）', () => {
    expect(MOSO_CULM_YOUNG_COLOR).toBe(0x55854d);
    expect(MOSO_CULM_OLD_COLOR).toBe(0x7d9a55);
    expect(MOSO_CULM_POWDER_COLOR).toBe(0xaebfaa);
    expect(MOSO_LEAF_UPPER_COLOR).toBe(0x3e6f45);
    expect(MOSO_LEAF_LOWER_COLOR).toBe(0x7fa570);
    // materials 常量 ↔ ANCHORS 表恒等（DAG 契约锁）
    expect(MOSO_CULM_YOUNG_COLOR).toBe(MOSO_PRESET_COLOR_ANCHORS.culmYoung);
    expect(MOSO_CULM_OLD_COLOR).toBe(MOSO_PRESET_COLOR_ANCHORS.culmOld);
    expect(MOSO_CULM_POWDER_COLOR).toBe(MOSO_PRESET_COLOR_ANCHORS.culmPowder);
    expect(MOSO_LEAF_UPPER_COLOR).toBe(MOSO_PRESET_COLOR_ANCHORS.leafUpper);
    expect(MOSO_LEAF_LOWER_COLOR).toBe(MOSO_PRESET_COLOR_ANCHORS.leafLower);
    // ANCHORS ↔ profile 秆色组双源恒等（表内单源对账——冻结表注释直句）
    expect(MOSO_PRESET_COLOR_ANCHORS.culmYoung).toBe(MOSO_SLOT0_PROFILE.culmMaterial.culmColorYoung);
    expect(MOSO_PRESET_COLOR_ANCHORS.culmOld).toBe(MOSO_SLOT0_PROFILE.culmMaterial.culmColorOld);
    // 轴值断言（深绿 G 主相 / 绿黄尾 / 白粉高明度灰绿 / 两面色淡绿端提亮）
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const [yr, yg] = rgb(MOSO_CULM_YOUNG_COLOR);
    expect(yg - yr).toBe(48); // 幼秆绿主相（G−R = 48）
    const [or_, og] = rgb(MOSO_CULM_OLD_COLOR);
    expect(or_ - og).toBeLessThan(0); // 老秆绿黄尾（R 抬升）
    const [pr, pg2, pb] = rgb(MOSO_CULM_POWDER_COLOR);
    expect(pr).toBeGreaterThan(150); // 白粉高明度
    expect(Math.abs(pg2 - pr)).toBeLessThanOrEqual(25); // 灰绿低饱和
    expect(pb).toBeLessThan(pg2); // 微绿主相
    const [ur, ug] = rgb(MOSO_LEAF_UPPER_COLOR);
    const [, lg] = rgb(MOSO_LEAF_LOWER_COLOR);
    expect(ug - ur).toBeGreaterThan(35); // 上面深绿主相
    expect(lg).toBeGreaterThan(ug); // 下面淡绿（提亮一档）
    // crown 双键零 GLSL 消费（归 3c）
    const culm = assemble(track(createMosoCulmMaterial('high', 'powder')), THREE.ShaderLib.physical);
    const leaf = assemble(track(createMosoLeafCardMaterial()), THREE.ShaderLib.physical);
    expect(culm.fragmentShader).not.toContain(v3T(MOSO_PRESET_COLOR_ANCHORS.crown));
    expect(culm.fragmentShader).not.toContain(v3T(MOSO_PRESET_COLOR_ANCHORS.crownPowder));
    expect(leaf.fragmentShader).not.toContain(v3T(MOSO_PRESET_COLOR_ANCHORS.crown));
    expect(leaf.fragmentShader).not.toContain(v3T(MOSO_PRESET_COLOR_ANCHORS.crownPowder));
  });

  it('GLSL 零手写 hex：全部着色经锚表派生（fragmentShader 零 0x 字面）+ 五线性字面量在位', () => {
    const culm = assemble(track(createMosoCulmMaterial('high', 'powder')), THREE.ShaderLib.physical);
    const leaf = assemble(track(createMosoLeafCardMaterial()), THREE.ShaderLib.physical);
    for (const shader of [culm, leaf]) {
      expect(shader.fragmentShader).not.toMatch(/0x[0-9a-fA-F]+/); // 零手写 hex 抽查（F1 红线）
    }
    expect(culm.fragmentShader).toContain(v3T(MOSO_CULM_YOUNG_COLOR));
    expect(culm.fragmentShader).toContain(v3T(MOSO_CULM_OLD_COLOR));
    expect(culm.fragmentShader).toContain(v3T(MOSO_CULM_POWDER_COLOR));
    expect(leaf.fragmentShader).toContain(v3T(MOSO_LEAF_UPPER_COLOR));
    expect(leaf.fragmentShader).toContain(v3T(MOSO_LEAF_LOWER_COLOR));
  });
});

describe('双卡 preset 路由与 level 宽型（F5 冻结签名 createMosoMaterials(profile, level, preset)）', () => {
  it("缺省/'default'/未知 preset 回退 default；'powder' 强档；level 宽型语义路由（'mid' → mid / 'low'|'canopy' → low / 未知与数字 → high）", () => {
    const variants = [
      track(createMosoCulmMaterial()),
      track(createMosoCulmMaterial('high')),
      track(createMosoCulmMaterial('high', 'default')),
      track(createMosoCulmMaterial('high', 'no-such-preset' as never)),
    ];
    for (const material of variants) {
      expect(material.customProgramCacheKey()).toBe('moso:culm+dither'); // 回退 default
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader);
      expect(shader.fragmentShader).toBe(base.fragmentShader); // GLSL 全文一致
    }
    expect(track(createMosoCulmMaterial('mid')).customProgramCacheKey()).toBe('moso:culm:mid+dither');
    expect(track(createMosoCulmMaterial('low')).customProgramCacheKey()).toBe('moso:culm:low+dither');
    expect(track(createMosoCulmMaterial('canopy')).customProgramCacheKey()).toBe('moso:culm:low+dither'); // canopy = 最近配方 low
    expect(track(createMosoCulmMaterial(2)).customProgramCacheKey()).toBe('moso:culm+dither'); // 数字回退 high
    expect(track(createMosoCulmMaterial('weird')).customProgramCacheKey()).toBe('moso:culm+dither');
  });

  it('语义头注在位（路由可读性——body 注释行标注）', () => {
    expect(assemble(track(createMosoLeafCardMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('moso:leaf ——');
    expect(assemble(track(createMosoCulmMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('moso:culm —— 背光微透');
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createMosoCulmMaterial()), track(createMosoCulmMaterial('high')), THREE.ShaderLib.physical],
      [track(createMosoCulmMaterial('high', 'powder')), track(createMosoCulmMaterial('high', 'powder')), THREE.ShaderLib.physical],
      [track(createMosoLeafCardMaterial()), track(createMosoLeafCardMaterial('high')), THREE.ShaderLib.physical],
      [track(createMosoCardDepthMaterial()), track(createMosoCardDepthMaterial('high')), THREE.ShaderLib.depth],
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
    expectKey(track(createMosoCulmMaterial()), 'moso:culm+dither');
    expectKey(track(createMosoCulmMaterial('mid')), 'moso:culm:mid+dither');
    expectKey(track(createMosoCulmMaterial('low')), 'moso:culm:low+dither');
    expectKey(track(createMosoCulmMaterial('high', 'powder')), 'moso:culm:powder+dither');
    expectKey(track(createMosoCulmMaterial('mid', 'powder')), 'moso:culm:mid:powder+dither');
    expectKey(track(createMosoCulmMaterial('low', 'powder')), 'moso:culm:low:powder+dither');
    expectKey(track(createMosoLeafCardMaterial()), 'moso:leaf+dither');
    expectKey(track(createMosoLeafCardMaterial('mid')), 'moso:leaf:mid+dither');
    expectKey(track(createMosoLeafCardMaterial('low')), 'moso:leaf:low+dither');
    expectKey(track(createMosoCardDepthMaterial()), 'moso:leaf-depth'); // 深度不注入 dither（T021.3 一律不注入）
    expectKey(track(createMosoCardDepthMaterial('mid')), 'moso:leaf-depth:mid');
    expectKey(track(createMosoCardDepthMaterial('low')), 'moso:leaf-depth:low');
    expect(keys.size).toBe(12); // 6 + 3 + 3 全互异
  });

  it('uTime 桥接三档两卡不缺位', () => {
    for (const make of [createMosoCulmMaterial, createMosoLeafCardMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    expect(materialUniformsOf(track(createMosoCulmMaterial('mid', 'powder'))).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享（uTime 桥接对象独立——dispose 安全）', () => {
    const a = track(createMosoCulmMaterial());
    const b = track(createMosoCulmMaterial());
    expect(a).not.toBe(b);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime);
    expect(new Set([
      track(createMosoCulmMaterial()).customProgramCacheKey(),
      track(createMosoLeafCardMaterial()).customProgramCacheKey(),
      track(createMosoCardDepthMaterial()).customProgramCacheKey(),
    ]).size).toBe(3);
  });
});

describe('单入口材质组（F5 冻结签名 createMosoMaterials(profile, level, preset) → { culm; canopy; canopyDepth }——件名 = 3a 入口消费名）', () => {
  it('件名契约（culm/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + canopy/depth 不随卡 + 每次调用三件全 new（D17）', () => {
    for (const preset of ['default', 'powder'] as const) {
      const bundle = createMosoMaterials(MOSO_SLOT0_PROFILE, 'high', preset);
      expect(bundle.culm).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
      expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
      track(bundle.culm); track(bundle.canopy); track(bundle.canopyDepth);
      const directCulm = track(createMosoCulmMaterial('high', preset));
      expect(bundle.culm.customProgramCacheKey()).toBe(directCulm.customProgramCacheKey());
      expect(assemble(bundle.culm, THREE.ShaderLib.physical).fragmentShader)
        .toBe(assemble(directCulm, THREE.ShaderLib.physical).fragmentShader);
    }
    const a = createMosoMaterials(MOSO_SLOT0_PROFILE, 'high', 'default');
    const b = createMosoMaterials(MOSO_SLOT0_PROFILE, 'high', 'default');
    expect(a.culm).not.toBe(b.culm); // 每次调用三件全 new
    expect(a.canopy).not.toBe(b.canopy);
    expect(a.canopyDepth).not.toBe(b.canopyDepth);
    // level 透传
    const midBundle = createMosoMaterials(MOSO_SLOT0_PROFILE, 'mid', 'powder');
    track(midBundle.culm); track(midBundle.canopy); track(midBundle.canopyDepth);
    expect(midBundle.culm.customProgramCacheKey()).toBe('moso:culm:mid:powder+dither');
    expect(midBundle.canopyDepth.customProgramCacheKey()).toBe('moso:leaf-depth:mid');
  });
});

describe('结构完整性守卫（编译冒烟静态——跨 include 作用域 + 花括号配平 + 免循环采样纪律）', () => {
  it('全部档位×卡组合：花括号配平 + include 展开 + 零未声明消费守卫（注入面完整）+ 零 atan', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of ['default', 'powder'] as const) {
        const culm = assemble(track(createMosoCulmMaterial(level, preset)), THREE.ShaderLib.physical);
        const leaf = assemble(track(createMosoLeafCardMaterial(level)), THREE.ShaderLib.physical);
        const depth = assemble(track(createMosoCardDepthMaterial(level)), THREE.ShaderLib.depth);
        for (const shader of [culm, leaf, depth]) {
          expect(braceDelta(shader.fragmentShader)).toBe(0); // 花括号配平
          expect(braceDelta(shader.vertexShader)).toBe(0);
          const expanded = expandIncludes(shader.fragmentShader);
          expect(expanded.length).toBeGreaterThan(shader.fragmentShader.length); // include 可展开
          expect(shader.fragmentShader).not.toContain('atan('); // 全资产零 atan（成本纪律）
        }
        // 跨 include 作用域：culm 的 mosAgeT/mosBloom/mosCulm 在 map 域内声明、roughness 域消费——注入顺序守卫
        expect(culm.fragmentShader.indexOf('float mosBloom')).toBeGreaterThan(-1);
        expect(culm.fragmentShader.indexOf('roughnessFactor = clamp(0.42 + mosBloom'))
          .toBeGreaterThan(culm.fragmentShader.indexOf('float mosBloom')); // roughness 注入在 map 之后（mosBloom 已声明）
        // canopy 跨域变量预声明（mosCardAlpha/mosClumpR 在 map 前声明）
        expect(leaf.fragmentShader.indexOf('float mosCardAlpha = 1.0;'))
          .toBeLessThan(leaf.fragmentShader.indexOf('mosCardAlpha = mosAlpha;'));
      }
    }
  });

  it('注入点缺失即抛（replaceOnce 纪律——故意破坏目标验证暴雷）', () => {
    const material = track(createMosoLeafCardMaterial());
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
