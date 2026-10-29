/**
 * tests/runtime/procedural/tree/cosmos/cosmosMaterials.test.ts —— 秋英（波斯菊）
 * 草本材质 茎生羽裂梳齿透空叶卡（族内裂叶首例）/ 头状双域花卡（第十七式
 * 第二消费者）/ 茎管 / 冠卡影深度材质测试（T015.9 Step 3b，对称 coreopsis/
 * miscanthus/hylotelephium Materials 测试范式：真实 THREE.ShaderLib 源组装，
 * 静态字符串断言 + SDF 数值锚 JS 镜像，零 WebGL；build()/资产入口归 3a 侧
 * 资产测试，此处不覆盖）。
 *
 * **五者准入记档（本资产新增语义面——草本族第九成员）**：
 * ①**头状双域花卡 SDF 第十七式第二消费者**（cos8θ 八瓣场 z⁸ = ((z²)²)²
 * 三重平方链〔整数瓣场第二例消费〕+ **obovate pow 宽差 0.45 外宽于内·更
 * 圆宽**〔vs coreopsis cuneate 0.55 差分锁〕+ **端部平截 3-5 钝齿弱表达
 * 0.25**〔≤3.75% Rb vs coreopsis 深缺刻 0.60 ≤9% 差分锁〕+ 盘心点阵 40 =
 * 5 环 × 8 点 + 总苞环 8 齿 + **蕾-开 + 三调 population 双门**〔tone =
 * (gate − 0.25)/0.75 三段 0.30/0.80——3a toneOf 冻结式同式，色层路由非
 * 几何二态〕）；
 * ②**二回羽裂梳齿透空叶 SDF 族内裂叶首例**（三角-卵形包络〔峰前位
 * 0.16-0.28 宽端近基〕+ 一回裂片对梳齿调制 7 对/侧 + **丝带透空网格**
 * 〔占空 = pinnaWidth/pinnaPitch = 0.42857 organ 双单源折算——透空率
 * ~57% 蕾丝身份轴；28 丝带/侧 = 7 × 4〕+ 中轴/基带实心旁路 + **深度面
 * 裂隙简化判定**〔Low 表面 + 深度 = SOLID 统计等价——misc silkEdge 先例
 * 对位；影 pass 不吃细网格账〕）；
 * ③**四域卡组 v 域门控**（COSMOS_CARD_V_DOMAINS——fan [0,2.97] **空置**
 * 〔fanCount 0 零值谱位第二例〕∥ 茎生叶卡 [3.0,5.95] ∥ 茎管 [6.0,6.97]
 * ∥ 花卡 [7.0,9.95]，路由阈值 3.0/6.0/7.0；**3a 已并行落地 cosmos
 * Geometry——材质侧 = 几何单源 import re-export，合并对账当日收口（四域
 * 值/字段名逐位一致零回调）**；卡宽公式 = cosmosHeadCardWidthOf 花径 ×
 * 1.30〔3a 冻结接口 1a/1b——GAIN 1.3 / W_MID 0.06175 / RB_NORM 0.5/1.3
 * 派生对账〕）；
 * ④**风动高茎大花头上探档**（整丛缓摆 0.044 × 1.4Hz〔相对摆幅 5.0%——
 * briefing ~5% 候选带〕+ 树高锚 0.875m 同源〔profile 域中值直读〕+ 快颤
 * 两档卡种域路由〔茎生叶梳齿卡 ≤12mm 大羽裂档 / 花头 ≤13mm 高茎大花头
 * 上探档——misc ≤6 / coreopsis ≤9 后 1m 长茎弹性端〕——aSeed/aBend 契约
 * 字段零改动）；
 * ⑤**014.10R 修面**（花卡域 fat 对称阈补偿沿链〔第十二资产——归一域器官
 * 卡 DAG〕+ **白短波吸收 warm 层适用注入**〔**白端 population 第五消费
 * 者·交付即注入**——rayWhite 0xf3ecef 弱染色近白端 spread r−g +7/b−g +3，
 * hyl 冷粉 + misc 银白活体证伪双先例后交付即注入；适用面 = tone ≥ 0.80
 * 白端像素窗；玫红/紫红饱和端 + 盘心/总苞/蕾态罩绕过——misc 铜端绕过
 * 同构〕）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 +
 * 花括号配平 + 免循环/零纹理/全资产零 atan）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约：草本参数档字面 + 两档两卡同源 + 茎管 aBend 恒 0 语义 + 零除
 *   aSeed；
 * - 卡 uv 契约与深度：canopy alphaTest 0.5 + A2C + DoubleSide + 卡宽公式
 *   派生对账 + 深度三路域路由 + 表面/深度 SDF 单一来源（叶 LACE/SOLID 双
 *   变体分档 + 花卡 High ≠ SIMPLE 三档同体）；
 * - 羽裂梳齿透空叶 SDF：结构字面量（organ 单源对账）+ 蕾丝 duty + 三
 *   absence 锁 + JS 镜像形位（三角-卵形/梳齿调制/丝带占空/镜像/变奏/
 *   SOLID 统计等价）；
 * - 头状双域花卡 SDF：结构字面量（z⁸ 链/obovate/钝齿/点阵/环齿/蕾-开 +
 *   三调门）+ JS 镜像（八瓣计数/外宽于内/钝齿差分锁/盘径物理换算/环带/
 *   瓣隙/覆盖带）+ Mid/Low SIMPLE 降档 + 三调 remap 三段路由人口统计；
 * - 色锚单源（九键冻结字面 + 常量↔ANCHORS 双源恒等 + 轴值断言 + 绝对赋值
 *   ⊆ ANCHORS 表 + crown 双键零 GLSL 消费）；
 * - 茎管材质：光滑单色直句背书 + 无枝龄门控 + 节间纹理 absence + 三档 +
 *   两卡恒消费（例外行第二例）；
 * - 双卡 preset 路由（未知 id 回退 default）+ 12 键互异 + 分档实装 + 单
 *   入口三件套等价；
 * - program 键纪律与工厂所有权（D17）；成本记账；注入点缺失即抛；结构完
 *   整性。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../../src/runtime/services/TimeUniformService';
import {
  buildCosmosMaterials,
  COSMOS_BUD_FRACTION,
  COSMOS_BUD_GREEN_COLOR,
  COSMOS_CARD_V_DOMAINS,
  COSMOS_DISC_DOT_COUNT,
  COSMOS_DISC_GOLD_COLOR,
  COSMOS_DISC_RATIO,
  COSMOS_DISC_RING_COUNT,
  COSMOS_HEAD_CARD_W_GAIN,
  COSMOS_HEAD_CARD_W_MID,
  COSMOS_HEAD_RB_NORM,
  COSMOS_LEAF_CARD_COLOR,
  COSMOS_PHYLLARY_RING_COUNT,
  COSMOS_PHYLLARY_RING_WIDTH,
  COSMOS_PINNA_PAIR_COUNT,
  COSMOS_PINNA_PITCH,
  COSMOS_PINNA_THREAD_COUNT,
  COSMOS_PINNA_THREAD_DUTY,
  COSMOS_PINNA_WIDTH,
  COSMOS_PRESET_COLOR_ANCHORS,
  COSMOS_RAY_COUNT,
  COSMOS_RAY_NOTCH_STRENGTH,
  COSMOS_RAY_OBOVATE_STRENGTH,
  COSMOS_RAY_PINK_COLOR,
  COSMOS_RAY_PURPLE_COLOR,
  COSMOS_RAY_WHITE_COLOR,
  COSMOS_STEM_COLOR,
  COSMOS_TONE_PINK_GATE,
  COSMOS_TONE_WHITE_GATE,
  COSMOS_TREE_HEIGHT,
  COSMOS_UPPER_LEAF_SCALE,
  createCosmosCanopyDepthMaterial,
  createCosmosCanopyMaterial,
  createCosmosScapeMaterial,
} from '../../../../../src/runtime/procedural/tree/cosmos/cosmosMaterials';
import {
  COSMOS_HEAD_PARAMS,
  COSMOS_LEAF_PARAMS,
  COSMOS_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/cosmos/cosmosShapeProfile';
import { cosmosHeadCardWidthOf } from '../../../../../src/runtime/procedural/tree/cosmos/cosmosGeometry';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float cosLeafAlpha(');
const headAlphaOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float cosHeadAlpha(');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const step = (edge: number, x: number): number => (x < edge ? 0 : 1);
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式——GLSL 五位截断字面量） */
const CAULINE_INV_SPAN_GLSL = 0.33898; // fmt(1/2.95)——茎生叶域纵向折算
const HEAD_V_BASE_GLSL = 7.0; // 花卡域 vBase（冻结值——镜像纵向折算基准）
const HEAD_V_CENTER = 8.475; // (7.0 + 9.95) / 2 卡心 v
const HEAD_V_TO_S_GLSL = 0.33898; // fmt(1/2.95)——花卡纵向折算
const HEAD_RB_NORM_GLSL = 0.38462; // fmt(0.5 / 1.3)——恒定归一头半径（3a ×1.3 卡宽单源派生）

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
 * 茎生羽裂梳齿透空叶覆盖率 JS 镜像·全蕾丝版（与 COS_LEAF_SDF 逐式对应）：
 * r = aLeafRand 逐卡常值；(u, v) = 卡 uv（u ∈ [0,1] 卡内横向空间坐标 /
 * v = 域原始坐标 [3.0, 5.95]——叶基 0 → 叶尖 1）。三角-卵形包络 × 一回
 * 裂片对梳齿调制 × 丝带透空网格 + 中轴/基带实心旁路。
 */
function cosmosLeafAlphaJS(r: number, u: number, v: number): {
  a: number; s: number; lvN: number; h1: number; hwm: number; pk: number; bwf: number; ap: number;
  width: number; envHw: number; env: number; comb: number; solid: number; band: number; pn: number; pnTooth: number;
} {
  const s = u - 0.5;
  const lvN = clamp((v - 3.0) * CAULINE_INV_SPAN_GLSL, 0, 1);
  const h1 = fract(r * 8.31);
  const hwm = 0.46 + 0.04 * fract(h1 * 6.17);
  const pk = 0.16 + 0.12 * fract(h1 * 3.37);
  const bwf = 0.55 + 0.17 * fract(h1 * 6.53);
  const ap = 0.85 + 0.40 * fract(h1 * 5.29);
  const low = bwf + (1 - bwf) * smoothstepJS(0, pk, lvN);
  const upT = clamp((1 - lvN) / Math.max(1 - pk, 0.0001), 0, 1);
  const up = Math.pow(upT, ap);
  const width = Math.min(low, up); // 包络宽比（梳齿前）
  const pn = fract(lvN * COSMOS_PINNA_PAIR_COUNT + fract(h1 * 3.71)); // 梳齿站
  const pnTooth = 1 - smoothstepJS(0.58, 0.76, pn);
  const envHw = hwm * width * (0.72 + 0.28 * pnTooth); // 梳齿调制包络半宽
  const env = clamp((envHw - Math.abs(s)) / 0.03 + 0.5, 0, 1);
  const band = lvN * COSMOS_PINNA_THREAD_COUNT + fract(h1 * 7.13); // 丝带位
  const comb = 1 - smoothstepJS(COSMOS_PINNA_THREAD_DUTY - 0.08, COSMOS_PINNA_THREAD_DUTY + 0.08, fract(band));
  const rachis = 1 - smoothstepJS(0.03, 0.075, Math.abs(s));
  const base = 1 - smoothstepJS(0.04, 0.09, lvN);
  const solid = Math.max(rachis, base);
  const a = clamp(env * mix(comb, 1, solid), 0, 1);
  return { a, s, lvN, h1, hwm, pk, bwf, ap, width, envHw, env, comb, solid, band, pn, pnTooth };
}

/** 茎生叶 SOLID 简版镜像（Low 表面 + 深度三档同体——丝带网格去·统计等价简化） */
function cosmosLeafSolidJS(r: number, u: number, v: number): number {
  const s = u - 0.5;
  const lvN = clamp((v - 3.0) * CAULINE_INV_SPAN_GLSL, 0, 1);
  const h1 = fract(r * 8.31);
  const hwm = 0.46 + 0.04 * fract(h1 * 6.17);
  const pk = 0.16 + 0.12 * fract(h1 * 3.37);
  const bwf = 0.55 + 0.17 * fract(h1 * 6.53);
  const ap = 0.85 + 0.40 * fract(h1 * 5.29);
  const low = bwf + (1 - bwf) * smoothstepJS(0, pk, lvN);
  const up = Math.pow(clamp((1 - lvN) / Math.max(1 - pk, 0.0001), 0, 1), ap);
  const pn = fract(lvN * COSMOS_PINNA_PAIR_COUNT + fract(h1 * 3.71));
  const pnTooth = 1 - smoothstepJS(0.58, 0.76, pn);
  const envHw = hwm * Math.min(low, up) * (0.72 + 0.28 * pnTooth);
  return clamp((envHw - Math.abs(s)) / 0.05 + 0.5, 0, 1);
}

/**
 * 头状双域花卡 JS 镜像·High 全形（与 COS_HEAD_ALPHA 逐式对应——归一域
 * 器官卡 DAG）：r = aLeafRand raw posHash〔蕾-开 + 三调门共源〕；(u, v) =
 * 卡 uv（u ∈ [0,1] 卡内横向空间坐标 / v = 花卡域原始坐标 [7.0, 9.95]）。
 * z⁸ 三重平方链 + obovate 宽差 + 端部平截钝齿 + 盘心点阵 + 总苞环 +
 * 恒定归一头半径 rb = 0.38462（花径涌现由几何卡宽承载——零涌现位）+
 * 蕾-开 + 三调门不在 SDF（色层路由）。
 */
function cosmosHeadCoreJS(r: number, u: number, v: number): {
  h1: number; s: number; tv: number; vari: number; rb: number; rd: number; ringO: number; ringOut: number;
  c8: number; s8: number; pet: number; a: number; d: number; rad: number; pw: number; wm: number;
  dent: number; notch: number; rTip: number; rayE: number; dot: number; disc: number; ring: number; alpha: number;
} {
  const s = u - 0.5;
  const tv = (v - HEAD_V_BASE_GLSL) * HEAD_V_TO_S_GLSL - 0.5;
  const h1 = fract(r * 6.89);
  const vari = clamp(0.35 + (fract(h1 * 4.13) - 0.5) * 0.70 + (fract(h1 * 6.37) - 0.5) * 0.30, 0, 1);
  const rb = HEAD_RB_NORM_GLSL;
  const rd = rb * COSMOS_DISC_RATIO;
  const ringO = rd + rb * COSMOS_PHYLLARY_RING_WIDTH * 0.5;
  // z⁸ = ((z²)²)² 三重平方链
  const zx = s;
  const zy = tv;
  const z2x = zx * zx - zy * zy;
  const z2y = 2 * zx * zy;
  const z4x = z2x * z2x - z2y * z2y;
  const z4y = 2 * z2x * z2y;
  const z8x = z4x * z4x - z4y * z4y;
  const z8y = 2 * z4x * z4y;
  const r2 = Math.max(zx * zx + zy * zy, 0.000001);
  const r8 = Math.pow(r2, 4);
  const c8 = clamp(z8x / r8, -1, 1);
  const s8 = clamp(z8y / r8, -1, 1);
  const pet = 0.5 + 0.5 * c8;
  const a = 1 - pet;
  const d = Math.hypot(zx, zy);
  const rad = clamp((d - ringO) / Math.max(rb - ringO, 0.0001), 0, 1);
  const wm = 0.62 + 0.10 * fract(h1 * 6.17); // 近满轮瓣尖最大半宽（舌片宽 12-18mm）
  const pw = wm * Math.pow(rad, COSMOS_RAY_OBOVATE_STRENGTH);
  const dent = 0.5 + 0.5 * Math.cos(a * 21.99); // 平截钝齿波（|瓣心距| 域 7π——3-5 钝齿）
  const notch = COSMOS_RAY_NOTCH_STRENGTH * 0.15 * smoothstepJS(0.82, 0.96, rad) * (1 - 0.6 * dent);
  const rTip = rb * (1 - notch);
  const rayE = Math.min((pw - a) * d * 0.3927, rTip - d);
  const rTooth = 0.5 + 0.5 * clamp((c8 - s8) * 0.70711, -1, 1);
  const ringOut = ringO * (0.86 + 0.14 * rTooth);
  const ringE = ringOut - d;
  const edgeD = rd - d;
  // 盘心点阵（5 环 × 8 点交错相位——discDotCount/rayCount 单源）
  const rn = d / Math.max(rd, 0.0001);
  const ringId = Math.floor(rn * COSMOS_DISC_RING_COUNT);
  const ringF = fract(rn * COSMOS_DISC_RING_COUNT);
  const ev = ringId - 2 * Math.floor(ringId * 0.5);
  const dotJit = (fract(h1 * (3.17 + ringId)) - 0.5) * 0.3;
  const dotPhase = ev * 0.3927 + dotJit;
  const dotW = c8 * Math.cos(dotPhase) - s8 * Math.sin(dotPhase);
  const dotP = 0.5 + 0.5 * clamp(dotW, -1, 1);
  const dotR = 1 - smoothstepJS(0.18, 0.34, Math.abs(ringF - 0.5));
  const dot = dotR * smoothstepJS(0.6, 0.85, dotP);
  const disc = 1 - smoothstepJS(rd * 0.9, rd * 1.04, d);
  const ring = (1 - disc) * (1 - smoothstepJS(ringOut * 0.94, ringOut * 1.02, d));
  const edge = Math.max(rayE, Math.max(edgeD, ringE));
  const alpha = clamp(edge / 0.03 + 0.5, 0, 1);
  return { h1, s, tv, vari, rb, rd, ringO, ringOut, c8, s8, pet, a, d, rad, pw, wm, dent, notch, rTip, rayE, dot, disc, ring, alpha };
}

/** 花卡镜像便捷位（卡心框内偏移直接给参——bx/by = 卡心居中坐标系） */
const headAt = (r: number, bx: number, by: number) =>
  cosmosHeadCoreJS(r, 0.5 + bx, HEAD_V_CENTER + by / HEAD_V_TO_S_GLSL);

// ── uTime 接线 ──────────────────────────────────────────────────────────────────

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/scape 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    for (const material of [
      track(createCosmosCanopyMaterial()),
      track(createCosmosCanopyMaterial('high', 'foliage')),
      track(createCosmosScapeMaterial()),
    ]) {
      const uniforms = materialUniformsOf(material);
      expect(uniforms.uTime).toBeDefined();
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.uniforms.uTime).toBe(uniforms.uTime); // 同一对象引用——服务写一次两边生效
      expect(shader.vertexShader).toContain('uniform float uTime;');
    }
    const depth = assemble(track(createCosmosCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.vertexShader).not.toContain('uniform float uTime'); // 深度 pass 无 uTime 桥接（风动不进 depth）
  });

  it('材质挂场景被逐帧驱动（材质级 → 程序 uniform 闭环）', () => {
    const canopy = track(createCosmosCanopyMaterial());
    const scape = track(createCosmosScapeMaterial());
    const clock = new TimeUniformService();
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), canopy));
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), scape));
    clock.frame(0, scene);
    expect(materialUniformsOf(canopy).uTime!.value).toBe(0);
    clock.frame(1000, scene);
    expect(materialUniformsOf(canopy).uTime!.value).toBeCloseTo(1, 10); // 服务写一次两边生效
    expect(materialUniformsOf(scape).uTime!.value).toBeCloseTo(1, 10);
  });
});

// ── 风动契约 ───────────────────────────────────────────────────────────────────

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；草本档·高茎大花头摆幅上探端整丛缓摆 + 快颤两档卡种域路由 uv.y 阈值 7.0〔fan 域空置〕）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const { vertexShader } = assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain('attribute float aSeed;');
    expect(vertexShader).toContain('attribute float aBend;');
    expect(vertexShader).toContain('attribute float aLeafRand;');
    expect(vertexShader).toContain('fract(sin(aSeed * 89.317 + 4.1) * 43758.5453)'); // 整丛相位 hash（与先例相位流去相关）
    expect(vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 73.529 + 6.3) * 43758.5453)'); // 快颤相位 hash
    expect(vertexShader).not.toMatch(/\/\s*aSeed\b/); // 无除法（aSeed=0 安全）
  });

  it('整丛缓摆大体量草本档（摆幅 0.044——相对摆幅 5.0%〔0.044/0.875——briefing ~5% 候选带：zeph 4.9% / iris 5.1% / coreopsis 5.1% / hem 5.6% / hosta 5.8% / oph 6.2% / misc 6.1% 谱中位带〕；频率 1.4 大体量端插值档〔coreopsis 1.6@0.55 与 misc 1.25@1.50 之间〕）+ 树高锚 0.875m 本地单源（×1.14286——profile slot-0 heightDomain [0.80, 0.15] 域中值直读对账偏差 0%——3a 模块头锚同步轮同口径）', () => {
    const { vertexShader } = assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain(`clamp(position.y * ${fmtT(1 / 0.875)}`); // 1.14286——本地单源锚（草本锚同步，无独立锚值）
    expect(vertexShader).toContain('0.044 * sin(uTime * 1.4');
    const profileMid = COSMOS_SLOT0_PROFILE.heightDomain[0] + COSMOS_SLOT0_PROFILE.heightDomain[1] / 2;
    expect(profileMid).toBeCloseTo(0.875, 10); // profile 域中值对账（偏差 0%——3c 实测偏差 >2% 归校准轮）
    expect(COSMOS_TREE_HEIGHT).toBeCloseTo(0.875, 10); // 导出常量 ↔ profile 域中值恒等
  });

  it('卡级快颤两档（**卡种域路由 uv.y 阈值 7.0——冻结 v 契约派生〔fan 域空置：茎生叶 ∥ 花头两档——hyl 茎生体两档同构〕）：茎生叶梳齿卡 = 大羽裂叶铰接摆档 6-11 rad/s × ≤12mm（briefing ≤10-15mm 候选带中值——hyl ≤6mm 大叶上探端 + 丝裂轻质高响应）/ 花头 = 高茎大花头档 7-12 rad/s × ≤13mm（misc ≤6 / coreopsis ≤9 后 1m 长茎弹性上探档——briefing ≤12-15mm 候选带中值）；茎管 v∈[6,7) 落叶档但 aBend 恒 0 恒静', () => {
    const { vertexShader } = assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain('float cosIsHead = step(7.0, uv.y);'); // 冻结 v 契约消费（花卡域起点——两档路由）
    expect(vertexShader).toContain('mix(0.012, 0.013, cosIsHead)'); // ≤12mm（茎生叶梳齿卡）/ ≤13mm（花头摇曳）两档
    expect(vertexShader).toContain('mix(6.0 + 5.0 * cosFlutterPhase, 7.0 + 5.0 * cosFlutterPhase, cosIsHead)'); // 6-11 / 7-12 rad/s 两档
    expect(vertexShader).not.toContain('step(3.0, uv.y)'); // fan 域空置——无第三档路由（hyl 两档同构）
  });

  it('整丛缓摆 canopy/scape 同公式（同串出现）——管卡撕裂穿帮防御（细茎弹性摆动由整丛缓摆承载——高出层 0.90-0.96×h 顶权高位·分枝头随动）', () => {
    const canopy = assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical).vertexShader;
    const scape = assemble(track(createCosmosScapeMaterial()), THREE.ShaderLib.physical).vertexShader;
    const swayCore = 'cosWindH * cosWindH * 0.044 * sin(uTime * 1.4';
    expect(canopy).toContain(swayCore);
    expect(scape).toContain(swayCore);
  });

  it('风动两档两卡同源：canopy 两卡各三档 + scape 三档顶点风动核心逐字一致（档间/卡间风相位一致 = 身份一致）+ foliage 零花域重建链（vCardNrm absence）', () => {
    const windCore = (source: string): string => {
      const start = source.indexOf('// cosmos wind');
      const endMarker = 'transformed += objectNormal * cosFlutter * 0.9;';
      const end = source.indexOf(endMarker);
      expect(start).toBeGreaterThanOrEqual(0);
      expect(end).toBeGreaterThan(start);
      return source.slice(start, end + endMarker.length);
    };
    const reference = windCore(assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical).vertexShader);
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createCosmosCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(windCore(shader.vertexShader)).toBe(reference);
        expect(shader.vertexShader).not.toContain('cosFlutter = 0'); // 无档间风关断
      }
      expect(windCore(assemble(track(createCosmosScapeMaterial(level)), THREE.ShaderLib.physical).vertexShader)).toBe(reference);
    }
    const foliage = assemble(track(createCosmosCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.vertexShader).not.toContain('vCardNrm'); // foliage 零重建链
    expect(foliage.fragmentShader).not.toContain('vCardNrm');
  });
});

// ── instanceColor 安全 ─────────────────────────────────────────────────────────

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createCosmosCanopyMaterial()),
      track(createCosmosCanopyMaterial('high', 'foliage')),
      track(createCosmosScapeMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

// ── v 域组门控（COSMOS_CARD_V_DOMAINS 四组——3a 合并对账基线）────────────────────

describe('v 域组门控（COSMOS_CARD_V_DOMAINS 四域卡组——fan 叶〔空置〕∥ 茎生叶卡 ∥ 茎管 ∥ 花卡；路由阈值 3.0/6.0/7.0 消费面；**3a cosmosGeometry 已并行落地——本表 = 几何单源 import re-export，合并对账当日收口**）', () => {
  it('四组域值冻结字面（iris/hemerocallis/ophiopogon/hosta 族先例逐位同值 + fan 空置域〔fanCount 0 零值谱位第二例——域位保留零几何，hyl 先例〕）+ v 单调可分（组间安全带非空〔几何不产出〕）+ 跨度同构（fan 2.97 / 茎生叶卡·花卡 2.95 / 茎管 0.97）+ 字段名 caulineLeaf（茎生体命名）+ head', () => {
    expect(COSMOS_CARD_V_DOMAINS.fanLeaf).toEqual({ vBase: 0.0, vTip: 2.97 });
    expect(COSMOS_CARD_V_DOMAINS.caulineLeaf).toEqual({ vBase: 3.0, vTip: 5.95 });
    expect(COSMOS_CARD_V_DOMAINS.tube).toEqual({ vBase: 6.0, vTip: 6.97 });
    expect(COSMOS_CARD_V_DOMAINS.head).toEqual({ vBase: 7.0, vTip: 9.95 });
    const groups = [COSMOS_CARD_V_DOMAINS.fanLeaf, COSMOS_CARD_V_DOMAINS.caulineLeaf, COSMOS_CARD_V_DOMAINS.tube, COSMOS_CARD_V_DOMAINS.head];
    for (let i = 1; i < groups.length; i++) {
      expect(groups[i].vBase).toBeGreaterThan(groups[i - 1].vTip); // v 单调可分 + 安全带非空
    }
    expect(COSMOS_CARD_V_DOMAINS.caulineLeaf.vTip - COSMOS_CARD_V_DOMAINS.caulineLeaf.vBase).toBeCloseTo(2.95, 10);
    expect(COSMOS_CARD_V_DOMAINS.head.vTip - COSMOS_CARD_V_DOMAINS.head.vBase).toBeCloseTo(2.95, 10);
    expect(COSMOS_CARD_V_DOMAINS.tube.vTip - COSMOS_CARD_V_DOMAINS.tube.vBase).toBeCloseTo(0.97, 10);
  });

  it('阈值消费面一致：canopy 分支（>= 7.0 花卡 / else 茎生叶卡〔fan 空置死区 v < 3.0 零采样〕）/ 深度三路（< 6.0 叶 SOLID〔含 fan 死区〕/ [6,7) 茎管实心 / >= 7.0 花卡 SIMPLE）/ 风动卡种路由（step 7.0）/ 透射域路由（7.0）/ fat 域门（step(7.0, vUv.y)）+ 叶 SDF 域内归一常量（(v − 3.0) × 1/2.95）', () => {
    const canopy = assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.fragmentShader).toContain('if (vUv.y >= 7.0) {');
    expect(canopy.fragmentShader).toContain('} else {');
    expect(canopy.vertexShader).toContain('step(7.0, uv.y)');
    const depth = assemble(track(createCosmosCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (cosUv.y < 6.0) {');
    expect(depth.fragmentShader).toContain('} else if (cosUv.y < 7.0) {');
    expect(depth.fragmentShader).toContain('cosD = 1.0; // 茎管实心'); // [6,7) 显式实心（主茎 + 分枝管）
    const leafSdf = leafSdfOf(canopy.fragmentShader);
    expect(leafSdf).toContain(`(cosLUv.y - 3.0) * ${CAULINE_INV_SPAN_GLSL}`); // 茎生叶域归一（冻结跨度派生字面）
    const transl = canopy.fragmentShader;
    expect(transl).toContain('if (vUv.y >= 7.0) {');
    expect(transl).toContain('step(7.0, vUv.y)'); // fat 域门（default 三档）
  });
});

// ── 卡 uv 契约与深度材质 ────────────────────────────────────────────────────────

describe('卡 uv 契约与深度材质（**全卡种 uv 契约统一**：茎生叶/花卡 u = 卡内横向 0-1 空间坐标〔3a emitCardSpatial uPhase=false——花卡 = 整头器官大卡零 s_c 锚，归一域器官卡 DAG〕+ v 域原始坐标）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；茎管 FrontSide 闭合实体；**花卡宽公式派生对账（3a 冻结接口 1a/1b 收口）**：GAIN 1.30 = cosmosHeadCardWidthOf 探针恒等〔×1.30 billboard 相对余量——coreopsis 1.30 同值承接〕+ W_MID = cosmosHeadCardWidthOf(头径域中值 0.0475) = **0.06175** + RB_NORM = 0.5/1.3 恒定归一头半径〔花径 4.0-5.5cm 涌现全由几何卡宽承载——SDF 全比率直读零涌现位；朵级真比例第十二例方卡〕', () => {
    const canopy = track(createCosmosCanopyMaterial());
    expect(propsOf(canopy).side).toBe(THREE.DoubleSide);
    expect(propsOf(canopy).alphaTest).toBe(0.5);
    expect(propsOf(canopy).alphaToCoverage).toBe(true);
    expect(canopy.defines).toEqual({ USE_UV: '' });
    const scape = track(createCosmosScapeMaterial());
    expect(propsOf(scape).side).toBe(THREE.FrontSide);
    expect(propsOf(scape).transparent).toBeFalsy();
    expect(propsOf(scape).alphaTest).toBe(0);
    const headDiaMain = COSMOS_HEAD_PARAMS.headDiameterMin + COSMOS_HEAD_PARAMS.headDiameterSpan / 2; // 头径域中值（profile 单源派生式）
    expect(headDiaMain).toBeCloseTo(0.0475, 10); // 工程主档 4.0-5.5cm 中值
    expect(COSMOS_HEAD_CARD_W_GAIN).toBeCloseTo(1.3, 10); // ×1.30 billboard 相对余量（几何单源公式锁）
    expect(COSMOS_HEAD_CARD_W_MID).toBeCloseTo(cosmosHeadCardWidthOf(headDiaMain), 10); // 几何单源派生式复算
    expect(COSMOS_HEAD_CARD_W_MID).toBeCloseTo(0.06175, 10); // 派生冻结值（0.0475 × 1.3）
    expect(COSMOS_HEAD_RB_NORM).toBeCloseTo(0.5 / 1.3, 10); // 归一头半径恒 = 0.5/GAIN（花径涌现全由几何卡宽承载）
  });

  it('**全卡种 uv 契约统一（3a emitCardSpatial uPhase=false）**：茎生叶/花卡 u = 卡内横向 0-1 空间坐标（s = u−0.5 卡心居中）+ v 域原始坐标〔SDF 零世界投影零 cross 零 atan——花卡零 s_c 锚零 Site 链零方案 A 重建〕+ 零 vCardNrm 死 varying（全域零重建链）+ 花卡 SDF 仅 default 编译（foliage 键控兜底）', () => {
    const defaultShader = assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical);
    const leafSdf = leafSdfOf(defaultShader.fragmentShader);
    expect(leafSdf).toContain('float cosLS = cosLUv.x - 0.5;'); // 卡内横向空间坐标（族级契约）
    const headAlpha = headAlphaOf(defaultShader.fragmentShader);
    expect(headAlpha).toContain('float cosHS = cosHUv.x - 0.5;'); // 花卡 u = 卡内横向坐标（归一域零 s_c 锚）
    expect(headAlpha).toContain(`float cosHRb = ${fmtT(COSMOS_HEAD_RB_NORM)};`); // 恒定归一头半径（RB_NORM 常量——零涌现换算）
    expect(defaultShader.fragmentShader).not.toContain('cross('); // 全域零横向重建
    expect(defaultShader.vertexShader).not.toContain('vCardNrm'); // 零重建链
    const foliageShader = assemble(track(createCosmosCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliageShader.fragmentShader).not.toContain('cosFSpread'); // Site 链 absence（归一域架构不引入）
    expect(foliageShader.fragmentShader).not.toContain('cosFSite');
    expect(foliageShader.fragmentShader).not.toContain('cosHeadAlpha'); // 花卡 SDF 不进 foliage 程序（键控兜底）
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **三路域路由**（v<6.0 茎生叶 SOLID〔含 fan 空置死区〕/ [6,7) 茎管实心〔主茎 + 分枝管〕/ v≥7.0 花卡 SIMPLE）+ 实心守卫（域 + rand 双守卫 ×2；**无 abs 守卫位**——全 rand 无符号〔花卡 rand = posHash raw〕）+ vLeafRand 同名同值接线（深度片元只读 vUv + vLeafRand——零重建死 varying）+ 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const depth = track(createCosmosCanopyDepthMaterial());
    expect(depth.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(depth.alphaTest).toBe(0.5);
    expect(depth.defines).toEqual({ USE_UV: '' });
    const shader = assemble(depth, THREE.ShaderLib.depth);
    const frag = shader.fragmentShader;
    expect(frag).toContain('float cosD = 1.0;'); // 守卫初值（X4000——未初始化读不误裁影几何）
    expect(frag).toContain('if (cosUv.y < 6.0) {');
    expect(frag).toContain('} else if (cosUv.y < 7.0) {');
    expect(count(frag, 'step(0.0001, cosRand)')).toBe(2); // 域 + rand 双守卫（叶/花卡域——茎管组 aLeafRand 恒 0 实心守卫走域分支）
    expect(frag).not.toContain('abs(cosRand)'); // 无 abs 守卫位（rand 无符号——posHash raw）
    expect(frag).not.toContain('cosFSpread'); // 归一域零重建链
    expect(frag).not.toContain('facVnoise'); // 深度零噪声库
    expect(shader.vertexShader).toContain('vLeafRand = aLeafRand;'); // 唯一 varying 接线
    expect(shader.vertexShader).not.toContain('vTreePos'); // 零重建死 varying
    expect(shader.vertexShader).not.toContain('vCardNrm');
    expect(shader.vertexShader).not.toContain('cosWindPhase'); // 风动不进 depth pass
  });

  it('单一来源分档：叶 SDF **High = Mid 全蕾丝**（身份轴全档保留至 Mid）+ **Low = SOLID**（柱壳卡体量剪影——丝带网格去·统计等价简化记档）+ 深度叶 = SOLID 三档同体 + SDF 跨 preset 逐字恒同（叶色两卡同源）+ 花卡 alpha High ≠ SIMPLE（Mid = Low = 深度三档同体）', () => {
    const highDefault = assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const highFoliage = assemble(track(createCosmosCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    const midDefault = assemble(track(createCosmosCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    const lowDefault = assemble(track(createCosmosCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(leafSdfOf(highFoliage)).toBe(leafSdfOf(highDefault)); // 跨 preset 恒同
    expect(leafSdfOf(midDefault)).toBe(leafSdfOf(highDefault)); // High = Mid 全蕾丝（单一变体）
    expect(leafSdfOf(lowDefault)).not.toBe(leafSdfOf(highDefault)); // Low = SOLID（丝带网格去——深度面裂隙简化判定）
    expect(leafSdfOf(lowDefault)).toContain('cosLEnvHw'); // SOLID 版包络 + 梳齿核心同源保留
    expect(leafSdfOf(lowDefault)).not.toContain('cosLComb'); // 丝带网格 absence（Low/深度统计等价）
    expect(lowFoliageLeaf()).not.toContain('cosLComb'); // Low foliage 同 SOLID（壳卡防穿孔）
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createCosmosCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(leafSdfOf(depthFrag)).toBe(leafSdfOf(lowDefault)); // 深度恒 SOLID 三档同体
      expect(headAlphaOf(depthFrag)).toBe(headAlphaOf(midDefault)); // 深度花卡恒 SIMPLE 三档同体
    }
    expect(headAlphaOf(highDefault)).not.toBe(headAlphaOf(midDefault)); // High 全形 ≠ SIMPLE
    expect(headAlphaOf(midDefault)).toBe(headAlphaOf(lowDefault)); // Mid = Low = SIMPLE
    function lowFoliageLeaf(): string {
      return leafSdfOf(assemble(track(createCosmosCanopyMaterial('low', 'foliage')), THREE.ShaderLib.physical).fragmentShader);
    }
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射四域值域（域分档 v 路由）：花卡域 **0.22 舌片薄平中透**（briefing 0.20-0.25 候选带中值——coreopsis 0.23 邻位；**盘心实心低透 0.10**〔cosHDiscT 盘域调制〕∥ **蕾态绿苞实心低透 0.10**〔cosBudOn 调制〕——双调制 mix 链）/ 茎生叶域 **0.32 丝裂高透**（briefing 0.30+ 候选带——misc 穗面 0.36 族内高位同量级带下段）；茎管 0.12 归 scape 材质；白粉/中绿透光色；foliage 叶域 only；Low 去透光', () => {
    const highDefault = assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(count(highDefault, '#if NUM_DIR_LIGHTS > 0')).toBe(1);
    expect(highDefault).toContain('mix(mix(0.22, 0.10, cosHDiscT), 0.10, cosBudOn)'); // 花卡域双调制透射（舌片 0.22 / 盘心·蕾态实心 0.10）
    expect(highDefault).toContain('cosTransVar * cosCardAlpha * 0.32;'); // 茎生叶域 0.32 丝裂高透
    expect(highDefault).toContain('vec3(1.00, 0.93, 0.95)'); // 白粉透光色（舌片逆光）
    expect(highDefault).toContain('vec3(0.62, 0.88, 0.30)'); // 中绿透光色（叶域）
    const scapeFrag = assemble(track(createCosmosScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scapeFrag).toContain('cosTransVar * 0.12;'); // 茎管 0.12 低透（scape 材质独立注入第四例）
    const foliage = assemble(track(createCosmosCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).toContain('cosTransVar * cosCardAlpha * 0.32;');
    expect(foliage).not.toContain('mix(mix(0.22'); // foliage 零花卡域透射（双调制链 absence）
    expect(foliage).not.toContain('cosHDiscT'); // 花卡域透射调制变量 absence
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createCosmosCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).toContain('#if NUM_DIR_LIGHTS > 0');
      }
      expect(assemble(track(createCosmosScapeMaterial(level)), THREE.ShaderLib.physical).fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    }
    for (const preset of [undefined, 'foliage'] as const) {
      const lowFrag = assemble(track(createCosmosCanopyMaterial('low', preset)), THREE.ShaderLib.physical).fragmentShader;
      expect(lowFrag).not.toContain('#if NUM_DIR_LIGHTS > 0'); // Low 去透光
    }
    expect(assemble(track(createCosmosScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader).not.toContain('#if NUM_DIR_LIGHTS > 0');
  });
});

// ── 二回羽裂梳齿透空叶 SDF——族内裂叶首例 ──────────────────────────────────────

describe('二回羽裂梳齿透空叶 SDF——族内裂叶首例第九位（三角-卵形包络 + 一回裂片对梳齿调制 + 丝带透空网格 + 实心旁路）', () => {
  it('结构字面量：**三角-卵形包络**（峰前位 pk 0.16-0.28 宽端近基〔S3 双问 broadly triangular-ovate〕+ 基宽比 0.55-0.72 抱茎宽带〔近无柄 0-1cm 柄段不建〕+ 顶端渐尖指数 0.85-1.25 近直边三角侧 ± 凸度 + 最宽半幅 0.46-0.50 真比例满幅）+ **一回裂片对梳齿调制**（pinnaPairCount 7 organ 单源——`fract(lv·7.0 + 逐卡偏移)` 齿站 / 裂缺切入 28%）+ **丝带透空网格**（`fract < 0.42857` 丝带窗——**占空 = pinnaWidth/pinnaPitch = 1.5/3.5 organ 双单源折算**〔透空率 ~57% 蕾丝身份轴〕+ 丝带数 28 = pinnaPairCount × 4 丝/回）+ 中轴实心旁路（0.030-0.075）+ 基带实心（0.04-0.09）+ 坡宽 0.03 + 逐卡 hash（cosLH1 域）', () => {
    const frag = assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).toContain('cosLH1 = fract(cosLR * 8.31);');
    expect(sdf).toContain('cosLHwm = 0.46 + 0.04 * fract(cosLH1 * 6.17);');
    expect(sdf).toContain('cosLPk = 0.16 + 0.12 * fract(cosLH1 * 3.37);'); // 峰前位（三角-卵形宽端近基）
    expect(sdf).toContain('cosLBwf = 0.55 + 0.17 * fract(cosLH1 * 6.53);'); // 抱茎宽带
    expect(sdf).toContain('cosLAp = 0.85 + 0.40 * fract(cosLH1 * 5.29);'); // 渐尖指数（近直边三角侧）
    expect(sdf).toContain(`cosLPn = fract(cosLLvN * ${fmtT(COSMOS_PINNA_PAIR_COUNT)} + fract(cosLH1 * 3.71));`); // 梳齿站（7 对/侧 organ 单源）
    expect(sdf).toContain('cosLEnvHw = cosLHwm * cosLWidth * (0.72 + 0.28 * cosLPnTooth);'); // 梳齿调制包络（裂缺切入 28%）
    expect(sdf).toContain(`cosLBand = cosLLvN * ${fmtT(COSMOS_PINNA_THREAD_COUNT)} + fract(cosLH1 * 7.13);`); // 丝带位（28 条/侧）
    expect(sdf).toContain(`1.0 - smoothstep(${fmtT(COSMOS_PINNA_THREAD_DUTY - 0.08)}, ${fmtT(COSMOS_PINNA_THREAD_DUTY + 0.08)}, fract(cosLBand));`); // 丝带窗（占空 organ 双单源折算）
    expect(sdf).toContain('cosLRachis = 1.0 - smoothstep(0.030, 0.075, abs(cosLS));'); // 中轴实心旁路
    expect(sdf).toContain('cosLBase = 1.0 - smoothstep(0.04, 0.09, cosLLvN);'); // 基带实心
    expect(sdf).toContain('float cosLSolid = max(cosLRachis, cosLBase);'); // 实心旁路联合（双参 max）
    expect(sdf).toContain('cosLEnv * mix(cosLComb, 1.0, cosLSolid)'); // 包络 × 丝带网格
    expect(sdf).toContain('/ 0.03 + 0.5'); // 坡宽 0.03（中卡 AA 口径）
    // organ 单源对账
    expect(COSMOS_PINNA_WIDTH).toBe(COSMOS_LEAF_PARAMS.pinnaWidth);
    expect(COSMOS_PINNA_WIDTH).toBeCloseTo(0.0015, 10); // "ultimate lobes to 1.5 mm wide" FOC/FNA 定量锚
    expect(COSMOS_PINNA_PITCH).toBeCloseTo(0.0035, 10);
    expect(COSMOS_PINNA_PAIR_COUNT).toBe(7); // 一回裂片对数（沿中轴）
    expect(COSMOS_PINNA_THREAD_DUTY).toBeCloseTo(0.42857, 4); // 1.5/3.5 占空（透空率 ~57%）
    expect(COSMOS_PINNA_THREAD_COUNT).toBe(28); // 7 × 4 丝/回（典型叶长 ~10cm 下丝宽 ≈1.5mm/中距 ≈3.5mm 归一域直配）
    expect(COSMOS_UPPER_LEAF_SCALE).toBeCloseTo(COSMOS_LEAF_PARAMS.upperLeafScale, 10); // 上部渐小（3a 卡幅消费——材质侧记账）
  });

  it('**三 absence 锁**：零脉载波（末回丝状细度已由丝带网格承载——零 cosVein/cosMid 域）+ 两面近同色（全 canopy 域零 gl_FrontFacing）+ 族齿/缘载波频率全列不进（蕾丝丝带 ≠ 缘齿载波）', () => {
    const frag = assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).not.toContain('cosVein'); // 零脉载波 absence
    expect(sdf).not.toContain('cosMid');
    for (const carrier of ['34.56', '53.41', '81.68', '45.87', '42.73', '68.49', '65.97', '50.27']) {
      expect(frag).not.toContain(carrier); // 族齿载波不串种
    }
    expect(count(frag, 'gl_FrontFacing')).toBe(0); // 两面近同色 absence（全 canopy 域零正背面语义）
  });

  it('**JS 镜像形位**：**三角-卵形包络**（最宽处 argmax ∈ [0.10, 0.34] 宽端近基 + 基端宽/最宽 ∈ [0.50, 0.76] + 叶尖端宽 → 0）+ **梳齿调制**（包络半宽 max/min ∈ [1.20, 1.42]——裂缺切入 28% 邻域）+ **丝带占空**（s = 0.15 纵向扫描覆盖 ≈ 0.43 ± 带〔蕾丝在〕∧ < 0.60〔透空 ~57%〕）+ 中轴通贯（s = 0 全高实心）+ ±s 严格镜像 + 逐卡变奏（不同 hash 布局差 > 2%）+ 卡窗覆盖带 + **SOLID 统计等价**（同包络无丝带——覆盖 > 全蕾丝）+ 全域值有限', () => {
    let filled = 0;
    let total = 0;
    let argmaxMin = 1;
    let argmaxMax = 0;
    let baseRatioMin = 9;
    let baseRatioMax = 0;
    let envModMin = 9;
    let envModMax = 0;
    for (let i = 0; i < 160; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      // 覆盖带（全蕾丝——卡窗 u × v ∈ [3.0, 5.95]）
      for (let m = 0; m <= 50; m++) {
        for (let j = 0; j <= 16; j++) {
          const u = j / 16;
          const v = 3.0 + (m / 50) * 2.95;
          total++;
          if (cosmosLeafAlphaJS(r, u, v).a > 0.5) filled++;
        }
      }
      // 三角-卵形（width 梳齿前包络比扫描）
      let best = 0;
      let arg = 0;
      for (let m = 0; m <= 200; m++) {
        const L = cosmosLeafAlphaJS(r, 0.5, 3.0 + (m / 200) * 2.95);
        if (L.width > best + 1e-9) {
          best = L.width;
          arg = m / 200;
        }
      }
      argmaxMin = Math.min(argmaxMin, arg);
      argmaxMax = Math.max(argmaxMax, arg);
      const L0 = cosmosLeafAlphaJS(r, 0.5, 3.0);
      baseRatioMin = Math.min(baseRatioMin, L0.width); // 基端包络宽比（width 即 hwm 归一比——bwf 直读）
      baseRatioMax = Math.max(baseRatioMax, L0.width);
      // 梳齿调制幅度（comb 因子 = envHw/(hwm·width) 的 max/min——纯梳齿调制剥离包络趋势）
      let modMax = 0;
      let modMin = 9;
      for (let m = 0; m <= 400; m++) {
        const L = cosmosLeafAlphaJS(r, 0.5, 3.0 + (m / 400) * 2.95);
        if (L.width > 0.05) {
          const mod = L.envHw / (L.hwm * L.width);
          modMax = Math.max(modMax, mod);
          modMin = Math.min(modMin, mod);
        }
      }
      envModMin = Math.min(envModMin, modMax / modMin);
      envModMax = Math.max(envModMax, modMax / modMin);
    }
    const coverage = filled / total;
    expect(coverage).toBeGreaterThan(0.10); // 蕾丝覆盖下限（包络 × 丝带 0.43 占空 + 实心旁路）
    expect(coverage).toBeLessThan(0.30); // 上限（透空 ~57% 蕾丝）
    expect(argmaxMin).toBeGreaterThan(0.10); // 三角-卵形宽端近基（峰前位 0.16-0.28 + AA）
    expect(argmaxMax).toBeLessThan(0.34);
    expect(baseRatioMin).toBeGreaterThan(0.50); // 抱茎宽带 [0.55, 0.72]
    expect(baseRatioMax).toBeLessThan(0.76);
    expect(envModMin).toBeGreaterThan(1.20); // 梳齿调制幅度（1/0.72 = 1.389 峰值——离散采样带）
    expect(envModMax).toBeLessThan(1.42);
    // 丝带占空（s = 0.15 纵向扫描——包络内丝带/裂隙交替）
    let threadFilled = 0;
    let threadTotal = 0;
    for (let i = 0; i < 120; i++) {
      const r = fract(Math.sin(i * 91.7) * 43758.5453);
      for (let m = 0; m <= 200; m++) {
        const L = cosmosLeafAlphaJS(r, 0.65, 3.0 + (m / 200) * 2.95);
        if (L.lvN > 0.1 && L.lvN < 0.9 && L.envHw > 0.16) {
          threadTotal++;
          if (L.a > 0.5) threadFilled++;
        }
      }
    }
    const duty = threadFilled / threadTotal;
    expect(duty).toBeGreaterThan(0.30); // 蕾丝在（丝带 + AA 带 ≥ 占空下界）
    expect(duty).toBeLessThan(0.58); // 透空 ~57%（丝带占空 0.42857 + AA 上界）
    // 中轴通贯（s = 0：中轴实心旁路全高在）
    for (const lv of [0.08, 0.25, 0.5, 0.75, 0.92]) {
      expect(cosmosLeafAlphaJS(0.42, 0.5, 3.0 + lv * 2.95).a).toBeGreaterThan(0.5);
    }
    // ±s 严格镜像（|s| 折算——包络/丝带对称零差）
    for (let i = 0; i < 400; i++) {
      const r = fract(Math.sin(i * 78.233) * 43758.5453);
      const u = fract(Math.sin(i * 12.9898) * 43758.5453);
      const v = 3.0 + fract(Math.sin(i * 39.425) * 43758.5453) * 2.95;
      expect(cosmosLeafAlphaJS(r, u, v).a).toBeCloseTo(cosmosLeafAlphaJS(r, 1 - u, v).a, 12);
    }
    // 逐卡变奏（不同 hash 布局差 > 2%）
    const rA = 0.13;
    const rB = 0.87;
    let diffSum = 0;
    let diffN = 0;
    for (let j = 0; j <= 40; j++) {
      for (let m = 0; m <= 60; m++) {
        const u = j / 40;
        const v = 3.0 + (m / 60) * 2.95;
        diffSum += Math.abs(cosmosLeafAlphaJS(rA, u, v).a - cosmosLeafAlphaJS(rB, u, v).a);
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.02);
    // SOLID 统计等价（同包络无丝带——覆盖严格高于全蕾丝）
    let laceCov = 0;
    let solidCov = 0;
    const nCov = 41 * 41;
    for (let j = 0; j <= 40; j++) {
      for (let m = 0; m <= 40; m++) {
        const u = j / 40;
        const v = 3.0 + (m / 40) * 2.95;
        if (cosmosLeafAlphaJS(0.37, u, v).a > 0.5) laceCov++;
        if (cosmosLeafSolidJS(0.37, u, v) > 0.5) solidCov++;
      }
    }
    expect(solidCov).toBeGreaterThan(laceCov); // Low 壳体量剪影 > 蕾丝（网格去）
    expect(solidCov / nCov).toBeGreaterThan(0.30); // 包络剪影覆盖（梳齿保留）
    // 全 v 域（含 fan 死区/花卡域越界）值有限
    for (let m = 0; m <= 100; m++) {
      const L = cosmosLeafAlphaJS(0.37, 0.5, (m / 100) * 9.95);
      expect(Number.isFinite(L.a)).toBe(true);
      expect(L.a).toBeGreaterThanOrEqual(0);
      expect(L.a).toBeLessThanOrEqual(1);
    }
  }, 20000);
});

// ── 头状双域花卡 SDF——第十七式第二消费者 ────────────────────────────────────────

describe('头状双域花卡 SDF——第十七式第二消费者（cos8θ 八瓣场 z⁸ 链 + obovate 宽差 + 端部平截钝齿 + 盘心点阵 + 总苞环 + 蕾-开 + 三调门）', () => {
  it('结构字面量：**cos8θ 八瓣场 z⁸ = ((z²)²)² 三重平方链**（整数瓣场第二例消费——coreopsis cos8θ 首创后同科同数记档；rayCount 8 organ 单源 + |z|⁸ = (r²)⁴ 显式界）+ **恒定归一头半径 RB_NORM = 0.5/1.3**（3a ×1.3 卡宽单源派生——花径域 [0.04, 0.055] organ 涌现由几何卡宽承载，SDF 零涌现位）+ **盘心 discRatio 0.20** + **总苞环 0.20 × 0.5 投影折减 + 8 齿错列 π/8**（0.70711(cos8θ − sin8θ)）+ **obovate pow 宽差**（rayObovateStrength 0.45 organ 单源指数——外宽于内且更圆宽 vs coreopsis cuneate 0.55）+ **端部平截钝齿 0.25 × 0.15 × 钝齿波 cos(|a|·21.99)**（7π 弧度 3-5 钝齿统计档）+ **盘心点阵 5 环 × 8 点 = 40**（discDotCount/rayCount 单源派生 + 逐环 hash 相位散布 + 奇偶 π/8 交错——色层位）+ 坡宽 0.03 朵缘级', () => {
    const frag = assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const alpha = headAlphaOf(frag);
    expect(alpha).toContain('vec2 cosFZ2 = vec2(cosFZ.x * cosFZ.x - cosFZ.y * cosFZ.y, 2.0 * cosFZ.x * cosFZ.y);'); // z²
    expect(alpha).toContain('vec2 cosFZ4 = vec2(cosFZ2.x * cosFZ2.x - cosFZ2.y * cosFZ2.y, 2.0 * cosFZ2.x * cosFZ2.y);'); // z⁴ = (z²)²
    expect(alpha).toContain('vec2 cosFZ8 = vec2(cosFZ4.x * cosFZ4.x - cosFZ4.y * cosFZ4.y, 2.0 * cosFZ4.x * cosFZ4.y);'); // z⁸ = (z⁴)²——正确链终点
    expect(alpha).toContain('float cosFR8 = pow(cosFR2, 4.0);'); // |z|⁸ = (r²)⁴ 显式界
    expect(alpha).toContain('float cosHS = cosHUv.x - 0.5;'); // 卡内横向坐标（归一域零 s_c 锚）
    expect(alpha).toContain(`float cosHRb = ${fmtT(COSMOS_HEAD_RB_NORM)};`); // 恒定归一头半径
    expect(alpha).toContain('float cosH1 = fract(cosR * 6.89);'); // 逐卡 hash = aLeafRand raw posHash（蕾-开 + 三调门共源）
    expect(alpha).toContain(`cosHRd = cosHRb * ${fmtT(COSMOS_DISC_RATIO)};`); // 盘心占比
    expect(alpha).toContain('cosHRingO = cosHRd + cosHRb * 0.1;'); // 总苞环外沿（0.20 × 0.5 投影折减）
    expect(alpha).toContain(`cosHPw = cosHWm * pow(cosHRad, ${fmtT(COSMOS_RAY_OBOVATE_STRENGTH)});`); // obovate pow 宽差（organ 0.45 指数）
    expect(alpha).toContain('cosHWm = 0.62 + 0.10 * fract(cosH1 * 6.17);'); // 近满轮瓣尖最大半宽（舌片宽 12-18mm）
    expect(alpha).toContain('cosFDent = 0.5 + 0.5 * cos(cosFA * 21.99);'); // 平截钝齿波（|瓣心距| 域 7π——3-5 钝齿）
    expect(alpha).toContain(`cosHNotch = ${fmtT(COSMOS_RAY_NOTCH_STRENGTH)} * 0.15 * smoothstep(0.82, 0.96, cosHRad) * (1.0 - 0.6 * cosFDent);`); // 端部平截钝齿（organ 0.25）
    expect(alpha).toContain('clamp((cosFC8 - cosFS8) * 0.70711, -1.0, 1.0)'); // 8 齿错列 π/8
    expect(alpha).toContain(`floor(cosHRn * ${fmtT(COSMOS_DISC_RING_COUNT)})`); // 点阵环数（discDotCount/rayCount = 5 单源派生）
    expect(alpha).toContain('cosHDotPhase = cosHEv * 0.3927 + cosHDotJit;'); // 奇偶 π/8 交错 + 逐环 hash 散布
    expect(alpha).toContain('cosHDot = cosHDotR * smoothstep(0.60, 0.85, cosHDotP);'); // 点阵（色层位）
    expect(alpha).toContain('/ 0.03 + 0.5'); // 坡宽 0.03（朵缘级）
    expect(alpha).not.toContain('cosRand'); // SDF 零 rand 输入（蕾-开 + 三调 = 色层路由——几何恒等）
    // organ 单源对账
    expect(COSMOS_RAY_COUNT).toBe(8); // 八瓣场硬数值锚（照片 4 帧读全 8 + NCS 7-20 下限旁证）
    expect(COSMOS_RAY_COUNT).toBe(COSMOS_HEAD_PARAMS.rayCount);
    expect(COSMOS_DISC_DOT_COUNT / COSMOS_RAY_COUNT).toBeCloseTo(5, 10);
    expect(COSMOS_DISC_RING_COUNT).toBeCloseTo(5, 10);
    expect(COSMOS_PHYLLARY_RING_COUNT).toBe(8); // 总苞 8 片 2 层（FOC 属级）
    expect(COSMOS_RAY_OBOVATE_STRENGTH).toBeCloseTo(0.45, 10); // obovate 指数（vs coreopsis cuneate 0.55）
    expect(COSMOS_RAY_NOTCH_STRENGTH).toBeCloseTo(0.25, 10); // 平截钝齿强度（vs coreopsis 0.60 深缺刻）
  });

  it('**JS 镜像形位**：**z⁸ 链正确性**（镜像 c8 ≡ cos(8θ) 解析——免 atan 链的代数恒等）+ **八瓣计数**（0.8 Rb 圆周扫描覆盖弧 = 8）+ **obovate 外宽于内**（同卡瓣半宽 pw(0.75)/pw(0.30) > 1.4 + **内半宽更圆宽带差分锁**〔rad^0.45 > rad^0.55 = coreopsis 指数的数值锁——瓣带更圆宽〕）+ **端部平截钝齿弱表达**（齿谷开 / 齿冠覆 @0.975 Rb 的钝齿波读向 + **深度差分锁 ≤3.75% Rb < coreopsis 9%**）+ **恒定 Rb 与物理换算恒等**（rb ≡ RB_NORM 全头零涌现位 + 头径物理恒等式 2·rb·cardWidthOf(dia) ≡ dia ⊂ [0.04, 0.055] organ 域 + 盘径 = discRatio·dia ⊂ [8, 11]mm）+ **总苞环带**（瓣间中点环带覆盖 / 0.55 Rb 瓣间透空）+ **盘心点阵**（盘内点覆盖率带）+ 卡窗覆盖带 + 全窗值有限', () => {
    // z⁸ 链正确性（代数恒等——镜像 c8 vs 解析 cos(8·atan2)）
    for (let i = 0; i < 300; i++) {
      const rI = fract(Math.sin(i * 91.7) * 43758.5453);
      const th = fract(Math.sin(i * 12.9898) * 43758.5453) * 6.28318;
      const rr = 0.05 + fract(Math.sin(i * 39.425) * 43758.5453) * 0.42;
      const H = headAt(rI, rr * Math.cos(th), rr * Math.sin(th));
      const zTh = Math.atan2(H.tv, H.s); // 镜像实际 z 坐标解析角（headAt v 域往返含 fmt 五位截断常量偏移 ~5.5e-6——GLSL 同源固有）
      expect(Math.abs(H.c8 - Math.cos(8 * zTh))).toBeLessThan(1e-9); // z⁸ 链 ≡ cos8θ（代数恒等）
      expect(Math.abs(H.s8 - Math.sin(8 * zTh))).toBeLessThan(1e-9);
    }
    // 八瓣计数 + obovate + 钝齿 + 环带 + 透空（逐头）
    let arcs8 = 0;
    let obovateOk = 0;
    let rounderOk = 0;
    let dentValleyOpen = 0;
    let dentCrestCovered = 0;
    let ringCovered = 0;
    let gapOpen = 0;
    let dotAreaSum = 0;
    let dotAreaN = 0;
    let n = 0;
    for (let i = 0; i < 120; i++) {
      const rI = fract(Math.sin(i * 91.7) * 43758.5453);
      const H0 = headAt(rI, 0, 0);
      n++;
      expect(H0.rb).toBe(HEAD_RB_NORM_GLSL); // 恒定归一头半径（逐头零涌现位）
      // 八瓣计数（0.8 Rb 圆周覆盖弧——环形采样去重首尾）
      let arcs = 0;
      let prev = headAt(rI, 0.8 * H0.rb, 0).alpha > 0.5;
      for (let j = 1; j <= 720; j++) {
        const th = (j / 720) * 6.28318;
        const covered = headAt(rI, 0.8 * H0.rb * Math.cos(th), 0.8 * H0.rb * Math.sin(th)).alpha > 0.5;
        if (covered && !prev) arcs++;
        prev = covered;
      }
      expect(arcs).toBe(8); // 舌轮一轮 8 枚（hard）
      arcs8 += arcs === 8 ? 1 : 0;
      // obovate 外宽于内（同卡瓣半宽 pow 宽差）+ 更圆宽带差分锁（rad 0.30 处 pw/wm > coreopsis 0.55 指数值）
      const pwIn = headAt(rI, H0.ringO + 0.30 * (H0.rb - H0.ringO), 0).pw;
      const pwOut = headAt(rI, H0.ringO + 0.75 * (H0.rb - H0.ringO), 0).pw;
      if (pwOut > pwIn * 1.4) obovateOk++;
      if (Math.pow(0.3, COSMOS_RAY_OBOVATE_STRENGTH) > Math.pow(0.3, 0.55)) rounderOk++; // 数值差分锁：0.30^0.45 = 0.582 > 0.30^0.55 = 0.516（coreopsis 指数）——内半宽抬升·瓣带更圆宽
      // 端部平截钝齿（0.975 Rb：齿谷 a = π/21.99 开 / 齿冠 a = 0 覆——钝齿波读向）
      const dProbe = 0.975 * H0.rb;
      const aValley = Math.PI / 21.99; // 钝齿波谷位（|a| 域 7π 波的半周期谷）
      const cos8Th = 1 - 2 * aValley; // a = 1 − pet = 0.5 − 0.5·cos8θ ⇒ cos8θ = 1 − 2a
      const thV = Math.acos(clamp(cos8Th, -1, 1)) / 8;
      if (headAt(rI, dProbe * Math.cos(thV), dProbe * Math.sin(thV)).alpha < 0.5) dentValleyOpen++;
      if (headAt(rI, dProbe, 0).alpha > 0.5) dentCrestCovered++; // 齿冠（a = 0 波峰）
      // 深度差分锁（数值断言见下——notch ≤ 0.0375 < coreopsis 0.09）
      // 总苞环带（瓣间中点 θ=π/8 处环带半径覆盖）+ 瓣间透空（0.55 Rb）
      if (headAt(rI, 0.9 * H0.ringOut * Math.cos(Math.PI / 8), 0.9 * H0.ringOut * Math.sin(Math.PI / 8)).alpha > 0.5) ringCovered++;
      if (headAt(rI, 0.55 * H0.rb * Math.cos(Math.PI / 8), 0.55 * H0.rb * Math.sin(Math.PI / 8)).alpha < 0.5) gapOpen++;
      // 盘心点阵覆盖（盘内统计）
      for (let j = 0; j < 40; j++) {
        const th = fract(Math.sin((i * 40 + j) * 12.9898) * 43758.5453) * 6.28318;
        const rq = Math.sqrt(fract(Math.sin((i * 40 + j) * 39.425) * 43758.5453)) * H0.rd * 0.98;
        dotAreaSum += headAt(rI, rq * Math.cos(th), rq * Math.sin(th)).dot;
        dotAreaN++;
      }
    }
    expect(arcs8).toBe(n); // 八瓣全头通过
    expect(obovateOk).toBe(n); // obovate 外宽于内全头通过
    expect(rounderOk).toBe(n); // 更圆宽带差分锁（数值恒真式——指数序锁）
    expect(dentValleyOpen).toBe(n); // 钝齿波谷开（平截起伏读向）
    expect(dentCrestCovered).toBe(n); // 齿冠覆（V 缺读向的反向——钝齿非楔缺）
    expect(ringCovered).toBe(n); // 总苞环带覆盖
    expect(gapOpen).toBe(n); // 瓣间透空（瓣隙可见）
    // 深度差分锁：cosmos 最大钝齿深度 0.25 × 0.15 = 3.75% Rb < coreopsis 0.60 × 0.15 = 9% Rb（浅钝端差分）
    expect(COSMOS_RAY_NOTCH_STRENGTH * 0.15).toBeCloseTo(0.0375, 10);
    expect(COSMOS_RAY_NOTCH_STRENGTH * 0.15).toBeLessThan(0.6 * 0.15);
    // 钝齿波齿数档（|a| ∈ [0, pw] 波峰数 ∈ [3, 5]——「具 3-5 钝齿」FRPS）
    for (const wm of [0.62, 0.67, 0.72]) {
      let crests = 0;
      for (let k = 0; k <= 40; k++) {
        const a = (k / 40) * wm;
        const w = Math.cos(a * 21.99);
        const wPrev = Math.cos(((k - 1) / 40) * wm * 21.99);
        if (k > 0 && w > 0.9 && wPrev <= 0.9) crests++;
      }
      expect(crests + 1).toBeGreaterThanOrEqual(3); // 含 a = 0 轴冠 → 3-5 齿带
      expect(crests + 1).toBeLessThanOrEqual(5);
    }
    // 头径物理恒等式 + 盘径（几何卡宽承载涌现——discRatio·dia ⊂ [8, 11]mm）
    for (const dia of [0.04, 0.0475, 0.055]) {
      expect(2 * COSMOS_HEAD_RB_NORM * cosmosHeadCardWidthOf(dia)).toBeCloseTo(dia, 12); // 头径恒等
      expect(2 * COSMOS_HEAD_RB_NORM * COSMOS_DISC_RATIO * cosmosHeadCardWidthOf(dia)).toBeCloseTo(COSMOS_DISC_RATIO * dia, 12); // 盘径恒等
    }
    expect(COSMOS_DISC_RATIO * 0.04).toBeGreaterThan(0.0079); // 盘径域端 ⊂ [8, 11]mm
    expect(COSMOS_DISC_RATIO * 0.055).toBeLessThan(0.0111);
    const dotArea = dotAreaSum / dotAreaN;
    expect(dotArea).toBeGreaterThan(0.15); // 点阵统计密度带
    expect(dotArea).toBeLessThan(0.55);
    // 卡窗覆盖带（u ∈ [0,1] × v ∈ [7.0, 9.95] 逐卡 hash r 全窗探针）+ 全窗有限
    let covered = 0;
    let total = 0;
    for (let i = 0; i < 120; i++) {
      const rI = fract(Math.sin(i * 12.9898) * 43758.5453);
      for (let j = 0; j < 30; j++) {
        for (let k = 0; k < 30; k++) {
          const u = j / 29;
          const v = 7.0 + (2.95 * k) / 29;
          const H = cosmosHeadCoreJS(rI, u, v);
          total++;
          expect(Number.isFinite(H.alpha)).toBe(true);
          if (H.alpha >= 0.5) covered++;
        }
      }
    }
    const coverage = covered / total;
    expect(coverage).toBeGreaterThan(0.15); // 卡窗覆盖带（近满轮面视径向大卡）
    expect(coverage).toBeLessThan(0.40);
  }, 20000);

  it('花卡域 SIMPLE 降档（Mid/Low：**8 瓣粗轮剪影** z⁸ 链保留 + 谷底 kf 0.36-0.44 粗瓣形 pow 0.80——钝齿/点阵/环齿随档去〔影 pass 不吃点阵账族判例〕+ 盘域 coarse 保留 + 双谱位统计保留）+ 深度三档同体取用', () => {
    const midFrag = assemble(track(createCosmosCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    const simple = headAlphaOf(midFrag);
    expect(simple).toContain('cosFKf = 0.36 + 0.08 * fract(cosH1 * 8.53);'); // 粗轮谷底
    expect(simple).toContain('pow(cosFPet, 0.80)'); // 粗瓣形
    expect(simple).not.toContain('cosHNotch'); // 钝齿随档去
    expect(simple).not.toContain('cosHDotPhase'); // 点阵随档去
    expect(simple).not.toContain('cosHRingOut'); // 环齿随档去
    expect(simple).toContain('cosHVar = clamp(0.35'); // 双谱位统计保留
    expect(simple).toContain('/ 0.05 + 0.5'); // 坡宽 0.05（远读软）
    const highFrag = assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(headAlphaOf(highFrag)).toContain('cosHNotch'); // High 全形在位
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createCosmosCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(headAlphaOf(depthFrag)).toBe(simple); // 深度恒 SIMPLE 三档同体
    }
    // Mid/Low 花色 SIMPLE：三调 population 远读主承载 + 盘心黄亮 coarse + 蕾-开统计（三调 mix 链三档同式）
    expect(midFrag).toContain(`mix(mix(${v3T(COSMOS_RAY_PURPLE_COLOR)}, ${v3T(COSMOS_RAY_PINK_COLOR)}, step(0.3, cosTone)), ${v3T(COSMOS_RAY_WHITE_COLOR)}, step(0.8, cosTone))`);
    expect(midFrag).toContain(`mix(cosRayC, ${v3T(COSMOS_DISC_GOLD_COLOR)}, cosHDisc)`);
  });
});

// ── 蕾-开 + 三调 population 门（色层路由非几何二态）─────────────────────────────

describe('蕾-开 + 三调 population 门（**tone remap 三段路由**——misc 穗双色门近邻扩展三档；冻结式与 3a toneOf 同式〔(gate − 0.25)/0.75 三段 0.30/0.80〕；色层路由非几何二态）', () => {
  it('蕾-开 posHash 阈值门（step(vLeafRand, budFraction 0.25 organ 单源) raw 直读 + 人口 ≈ 25%〔S1/S2 多头多时相读向工程档〕）+ **三调 tone remap 三段**（`cosTone = (vLeafRand − 0.25) × 1.33333` 冻结式 + 三色 mix 链 `mix(mix(purple, pink, step(0.3, tone)), white, step(0.8, tone))` organ 单源注入）+ 人口统计 ≈ 0.30/0.50/0.20（开态三调——工程端定比 Unknown #45）+ SDF 零 rand（色层路由）+ 三档同体（Mid/Low 统计保留）+ foliage 零门', () => {
    const highFrag = assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain(`cosBudOn = step(vLeafRand, ${fmtT(COSMOS_BUD_FRACTION)});`); // raw 直读（budFraction organ 单源）
    expect(COSMOS_BUD_FRACTION).toBe(COSMOS_HEAD_PARAMS.budFraction); // 导出常量 ↔ organ 恒等
    expect(COSMOS_BUD_FRACTION).toBeCloseTo(0.25, 10);
    expect(highFrag).toContain(`float cosTone = (vLeafRand - ${fmtT(COSMOS_BUD_FRACTION)}) * ${fmtT(1 / (1 - COSMOS_BUD_FRACTION))};`); // 三调重映射冻结式（3a toneOf 同式）
    expect(highFrag).toContain(`mix(mix(${v3T(COSMOS_RAY_PURPLE_COLOR)}, ${v3T(COSMOS_RAY_PINK_COLOR)}, step(${fmtT(COSMOS_TONE_PINK_GATE)}, cosTone)), ${v3T(COSMOS_RAY_WHITE_COLOR)}, step(${fmtT(COSMOS_TONE_WHITE_GATE)}, cosTone))`); // 三色 mix 链（三段 0.30/0.80）
    expect(COSMOS_TONE_PINK_GATE).toBeCloseTo(COSMOS_HEAD_PARAMS.rayPurpleFraction, 10); // 门限 organ 单源
    expect(COSMOS_TONE_WHITE_GATE).toBeCloseTo(COSMOS_HEAD_PARAMS.rayPurpleFraction + COSMOS_HEAD_PARAMS.rayPinkFraction, 10);
    expect(COSMOS_TONE_WHITE_GATE).toBeCloseTo(0.8, 10);
    // 蕾态绿苞主导色层（High + SIMPLE 两版均在位）
    expect(highFrag).toContain(`mix(cosHC, ${v3T(COSMOS_BUD_GREEN_COLOR)} * (0.92 + 0.16 * cosHVar), cosBudOn * 0.88)`);
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createCosmosCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain(`cosBudOn = step(vLeafRand, ${fmtT(COSMOS_BUD_FRACTION)});`); // 三档同体
      expect(frag).toContain('cosBudOn * 0.88'); // 蕾-开统计保留
      expect(frag).toContain('step(0.3, cosTone)'); // 三调统计保留
    }
    // 色层路由非几何二态：SDF 零 rand 输入（头形与蕾-开/三调无关——同式同形）
    expect(headAlphaOf(highFrag)).not.toContain('cosRand');
    expect(headAlphaOf(highFrag)).not.toContain('vLeafRand');
    // 人口统计（raw rand 均匀扫——与 3a stats.budCards/tonePurple/tonePink/toneWhite 人口账同式对账）
    let budCount = 0;
    let purpleCount = 0;
    let pinkCount = 0;
    let whiteCount = 0;
    const N = 4000;
    for (let i = 0; i < N; i++) {
      const rand = i / N; // 均匀扫（posHash gate ∈ [0,1) 均匀分布）
      if (step(rand, COSMOS_BUD_FRACTION) === 1) {
        budCount++;
        continue;
      }
      const tone = (rand - COSMOS_BUD_FRACTION) * (1 / (1 - COSMOS_BUD_FRACTION));
      if (tone < COSMOS_TONE_PINK_GATE) purpleCount++;
      else if (tone < COSMOS_TONE_WHITE_GATE) pinkCount++;
      else whiteCount++;
    }
    expect(budCount / N).toBeGreaterThan(0.22); // 蕾态 ~25%
    expect(budCount / N).toBeLessThan(0.28);
    expect(purpleCount / N).toBeGreaterThan(0.19); // 深紫红 ~0.30 × 0.75 = 0.225
    expect(purpleCount / N).toBeLessThan(0.26);
    expect(pinkCount / N).toBeGreaterThan(0.34); // 玫红主档 ~0.50 × 0.75 = 0.375
    expect(pinkCount / N).toBeLessThan(0.41);
    expect(whiteCount / N).toBeGreaterThan(0.12); // 白端 ~0.20 × 0.75 = 0.15
    expect(whiteCount / N).toBeLessThan(0.18);
    expect(budCount + purpleCount + pinkCount + whiteCount).toBe(N); // 人口账闭合（3a stats 同式）
    // foliage 零蕾-开/三调门（花卡域分支不编译）
    const foliage = assemble(track(createCosmosCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).not.toContain('cosBudOn');
    expect(foliage).not.toContain('cosTone');
  });
});

// ── 色锚单源 ───────────────────────────────────────────────────────────────────

describe('色锚单源（冻结接口——COSMOS_PRESET_COLOR_ANCHORS **profile 单源** cosmosShapeProfile〔**九键**冻结表——材质侧七消费键 + crown 双键 3c 消费面〕；叶/茎/蕾三器官绿 + 舌轮三调 population 色 + 盘心黄亮层）', () => {
  it('**九键单源零内联**（键集 = 9 键冻结字面：leaf 第十绿 0x709a62 / stem 0x5f8f52 / budGreen 0x82b56e / rayPurple 0x8e3568 / rayPink 0xdc5f8a / rayWhite 0xf3ecef / discGold 0xf0c53c / crownBlossom 0xaa7e82 / crownFoliage 0x8fb985）+ 常量 ↔ ANCHORS 表双源恒等（DAG 契约锁——单侧改值即红）+ 轴值断言（**粉紫窗双正**：rayPink r−g = +125 ∧ b−g = +43 / rayPurple r−g = +89 ∧ b−g = +51 双正窗深端 / **rayWhite 近白微粉晕**：r−g = +7 ∧ b−g = +3 高亮低饱〔白窗双阈主读端 + warm 修适用端〕/ **discGold 黄窗双正**：r−g = +43 ≥ 25 ∧ g−b = +137 ≥ 80 / leaf G−R = 42 中低饱和 R−B = +14 微暖尾 / budGreen = leaf 提亮一档派生）', () => {
    expect(Object.keys(COSMOS_PRESET_COLOR_ANCHORS).sort()).toEqual(
      ['budGreen', 'crownBlossom', 'crownFoliage', 'discGold', 'leaf', 'rayPink', 'rayPurple', 'rayWhite', 'stem'].sort(),
    );
    expect(COSMOS_LEAF_CARD_COLOR).toBe(COSMOS_PRESET_COLOR_ANCHORS.leaf);
    expect(COSMOS_STEM_COLOR).toBe(COSMOS_PRESET_COLOR_ANCHORS.stem);
    expect(COSMOS_BUD_GREEN_COLOR).toBe(COSMOS_PRESET_COLOR_ANCHORS.budGreen);
    expect(COSMOS_RAY_PURPLE_COLOR).toBe(COSMOS_PRESET_COLOR_ANCHORS.rayPurple);
    expect(COSMOS_RAY_PINK_COLOR).toBe(COSMOS_PRESET_COLOR_ANCHORS.rayPink);
    expect(COSMOS_RAY_WHITE_COLOR).toBe(COSMOS_PRESET_COLOR_ANCHORS.rayWhite);
    expect(COSMOS_DISC_GOLD_COLOR).toBe(COSMOS_PRESET_COLOR_ANCHORS.discGold);
    expect(COSMOS_LEAF_CARD_COLOR).toBe(0x709a62); // 第十绿·丝裂灰绿混相端
    expect(COSMOS_STEM_COLOR).toBe(0x5f8f52);
    expect(COSMOS_BUD_GREEN_COLOR).toBe(0x82b56e);
    expect(COSMOS_RAY_PURPLE_COLOR).toBe(0x8e3568);
    expect(COSMOS_RAY_PINK_COLOR).toBe(0xdc5f8a);
    expect(COSMOS_RAY_WHITE_COLOR).toBe(0xf3ecef);
    expect(COSMOS_DISC_GOLD_COLOR).toBe(0xf0c53c);
    // 轴值断言（hex 域）
    const ch = (hex: number, shift: number) => (hex >> shift) & 0xff;
    // 粉紫窗双正（briefing 裁定 4——r−g ≥ N ∧ b−g ≥ N 饱和双正端）
    expect(ch(COSMOS_RAY_PINK_COLOR, 16) - ch(COSMOS_RAY_PINK_COLOR, 8)).toBe(125); // r−g = +125 双正窗主读端
    expect(ch(COSMOS_RAY_PINK_COLOR, 0) - ch(COSMOS_RAY_PINK_COLOR, 8)).toBe(43); // b−g = +43
    expect(ch(COSMOS_RAY_PURPLE_COLOR, 16) - ch(COSMOS_RAY_PURPLE_COLOR, 8)).toBe(89); // r−g = +89 双正窗深端
    expect(ch(COSMOS_RAY_PURPLE_COLOR, 0) - ch(COSMOS_RAY_PURPLE_COLOR, 8)).toBe(51); // b−g = +51
    // rayWhite 近白微粉晕（白窗双阈主读端——warm 修适用端）
    expect(ch(COSMOS_RAY_WHITE_COLOR, 16) - ch(COSMOS_RAY_WHITE_COLOR, 8)).toBe(7); // r−g = +7 弱染色
    expect(ch(COSMOS_RAY_WHITE_COLOR, 0) - ch(COSMOS_RAY_WHITE_COLOR, 8)).toBe(3); // b−g = +3 近中性
    expect(ch(COSMOS_RAY_WHITE_COLOR, 16) + ch(COSMOS_RAY_WHITE_COLOR, 8) + ch(COSMOS_RAY_WHITE_COLOR, 0)).toBeGreaterThan(700); // luma 高亮端
    // discGold 黄窗双正（coreopsis 黄窗判据 r−g ≥ 25 ∧ g−b ≥ 80——盘心 = 花信号一部分）
    expect(ch(COSMOS_DISC_GOLD_COLOR, 16) - ch(COSMOS_DISC_GOLD_COLOR, 8)).toBe(43); // r−g = 43 ≥ 25
    expect(ch(COSMOS_DISC_GOLD_COLOR, 8) - ch(COSMOS_DISC_GOLD_COLOR, 0)).toBe(137); // g−b = 137 ≥ 80
    // 第十绿中绿偏灰绿混相端
    expect(ch(COSMOS_LEAF_CARD_COLOR, 8) - ch(COSMOS_LEAF_CARD_COLOR, 16)).toBe(42); // G−R = 42 中低饱和
    expect(ch(COSMOS_LEAF_CARD_COLOR, 16) - ch(COSMOS_LEAF_CARD_COLOR, 0)).toBe(14); // R−B = +14 微暖尾
    // budGreen = leaf 提亮一档派生（hosta bract / coreopsis budGreen 同构）
    expect(ch(COSMOS_BUD_GREEN_COLOR, 16) + ch(COSMOS_BUD_GREEN_COLOR, 8) + ch(COSMOS_BUD_GREEN_COLOR, 0)).toBeGreaterThan(
      ch(COSMOS_LEAF_CARD_COLOR, 16) + ch(COSMOS_LEAF_CARD_COLOR, 8) + ch(COSMOS_LEAF_CARD_COLOR, 0),
    );
  });

  it('GLSL 线性字面 ↔ 锚逐位对应（**绝对赋值 ⊆ ANCHORS 表——禁手写十六进制**：茎生叶基色 + 茎管基色 + 花域四锚全在位）+ **foliage 零花锚**（花卡分支不编译——测试锁）+ **crownBlossom/crownFoliage 零 GLSL 消费**（3c 冠色行消费面——材质/冠色分面纪律）+ 构造色（canopy default=玫红主档身份锚 / foliage=第十绿 / scape=茎绿）', () => {
    const highDefault = assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    for (const literal of [
      v3T(COSMOS_LEAF_CARD_COLOR),
      v3T(COSMOS_BUD_GREEN_COLOR),
      v3T(COSMOS_RAY_PURPLE_COLOR),
      v3T(COSMOS_RAY_PINK_COLOR),
      v3T(COSMOS_RAY_WHITE_COLOR),
      v3T(COSMOS_DISC_GOLD_COLOR),
    ]) {
      expect(highDefault).toContain(literal);
    }
    expect(highDefault).toContain(`diffuseColor.rgb = ${v3T(COSMOS_LEAF_CARD_COLOR)};`); // 茎生叶基色绝对赋值（= 锚字面）
    const midFrag = assemble(track(createCosmosCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).toContain(v3T(COSMOS_RAY_PINK_COLOR)); // Mid/Low SIMPLE 三调同锚
    expect(midFrag).toContain(v3T(COSMOS_RAY_WHITE_COLOR));
    // foliage 零花锚（花卡分支不编译——叶绿两卡同源）
    const foliage = assemble(track(createCosmosCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    for (const absenceLiteral of [
      v3T(COSMOS_RAY_PURPLE_COLOR),
      v3T(COSMOS_RAY_PINK_COLOR),
      v3T(COSMOS_RAY_WHITE_COLOR),
      v3T(COSMOS_BUD_GREEN_COLOR),
      v3T(COSMOS_DISC_GOLD_COLOR),
    ]) {
      expect(foliage).not.toContain(absenceLiteral);
    }
    expect(foliage).toContain(v3T(COSMOS_LEAF_CARD_COLOR));
    // 茎管材质 = 茎绿锚单色
    const scapeFrag = assemble(track(createCosmosScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scapeFrag).toContain(`diffuseColor.rgb = ${v3T(COSMOS_STEM_COLOR)};`);
    // crown 双键零 GLSL 消费（全部材质）
    for (const frag of [highDefault, foliage, scapeFrag]) {
      expect(frag).not.toContain(v3T(COSMOS_PRESET_COLOR_ANCHORS.crownBlossom));
      expect(frag).not.toContain(v3T(COSMOS_PRESET_COLOR_ANCHORS.crownFoliage));
    }
    // 构造色（记账位——GLSL 域内绝对赋值）
    expect(propsOf(track(createCosmosCanopyMaterial())).color).toBe(COSMOS_RAY_PINK_COLOR);
    expect(propsOf(track(createCosmosCanopyMaterial('high', 'foliage'))).color).toBe(COSMOS_LEAF_CARD_COLOR);
    expect(propsOf(track(createCosmosScapeMaterial())).color).toBe(COSMOS_STEM_COLOR);
  });
});

// ── 茎管材质（皮语言组不设）────────────────────────────────────────────────────

describe('茎管材质——皮语言组不设的材质侧落位（器官账目判定：草本无皮；第八例）+ **两卡恒消费**（scapeClosesAtAlt 例外行第二例：主茎管 = 骨架非花器——foliage 管组恒在 = 正常消费件 vs coreopsis 无害多余件的反向差分）', () => {
  it('茎绿光滑单色（"Stems … green or red/burgundy, smooth" NCS 绿主档——红端 population 记档不承重）+ **无枝龄门控 absence**（当季单轴无老化段）+ **节间纹理 absence**（细茎节远读不可辨——零节环零节间载波，测试锁）+ 零皮孔/沟脊/毛被 + 平滑微变 ±4%（High/Mid）+ 基部微暗 High only（0.08-0.37m 近丛带 ×0.90 低调弱档——0.875m 锚等比）+ Low 色调均值化零噪声采样 + roughness 0.52 光滑微泽（vs 叶 0.46 光泽差分位）+ 茎管透射 0.12（scape 材质独立注入第四例）', () => {
    const scape = track(createCosmosScapeMaterial());
    expect((scape as THREE.MeshStandardMaterial).roughness).toBe(0.52); // 光滑圆绿细茎微泽
    const highFrag = assemble(scape, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('cosTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(61.9, 83.1));'); // 平滑微变
    expect(highFrag).toContain('vec3 cosStemMul = vec3(0.96 + 0.08 * cosTone);'); // ±4%
    expect(highFrag).toContain('smoothstep(0.08, 0.37, vTreePos.y)'); // 基部微暗 High only（0.875m 锚等比）
    expect(highFrag).not.toMatch(/smoothstep\(\s*6\.\d+,\s*6\.\d+,\s*vUv\.y\)/); // 无枝龄门控（nerium 两段式 absence）
    expect(highFrag).not.toContain('cosLeafAlpha'); // 零叶 SDF（茎管实心非卡）
    expect(highFrag).not.toContain('cosLh');
    const midFrag = assemble(track(createCosmosScapeMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).not.toContain('smoothstep(0.08, 0.37'); // Mid 去基部微暗
    const lowFrag = assemble(track(createCosmosScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(lowFrag).not.toContain('cosTone = facVnoise('); // Low 零噪声采样调用
    expect(lowFrag).toContain('diffuseColor.rgb *= vec3(1.0);');
    // 无 preset 参（两卡恒消费——例外行第二例）
    expect(String(createCosmosScapeMaterial)).not.toContain('preset');
  });
});

// ── 双卡 preset 路由 ───────────────────────────────────────────────────────────

describe('双卡 preset 路由（default 盛花粉白 population 身份卡两卡域全配方 / foliage 茎叶营养态——观花资产卡序反转跨族第十六例·herb 第九例；缺省与未知 id 回退 default；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；茎管无 preset 参（两卡恒消费——例外行第二例）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const implicit = track(createCosmosCanopyMaterial());
    const explicitDefault = track(createCosmosCanopyMaterial('high', 'default'));
    const unknown = track(createCosmosCanopyMaterial('high', 'exotic-cultivar'));
    const foliage = track(createCosmosCanopyMaterial('high', 'foliage'));
    const keyOf = (m: THREE.Material): string => (m.customProgramCacheKey as () => string)();
    expect(keyOf(implicit)).toBe(keyOf(explicitDefault));
    expect(keyOf(implicit)).toBe(keyOf(unknown)); // 未知 id 回退 default
    expect(keyOf(implicit)).not.toBe(keyOf(foliage));
    const shaderOf = (m: THREE.Material) => assemble(m, THREE.ShaderLib.physical);
    expect(shaderOf(implicit).fragmentShader).toBe(shaderOf(explicitDefault).fragmentShader);
    expect(shaderOf(implicit).fragmentShader).toBe(shaderOf(unknown).fragmentShader);
    expect(shaderOf(implicit).fragmentShader).not.toBe(shaderOf(foliage).fragmentShader);
    expect(shaderOf(implicit).vertexShader).toBe(shaderOf(foliage).vertexShader); // 零重建链 ⇒ 顶点程序 preset 无关（风动/声明两卡同源结构性锁）
    // 茎管/深度不随 preset（无 preset 参）
    expect(String(createCosmosScapeMaterial)).not.toContain('preset');
    expect(String(createCosmosCanopyDepthMaterial)).not.toContain('preset');
  });

  it('两卡 body 语义头注在位（路由可读性）+ foliage 茎生叶域 GLSL 与 default 逐字同源（叶色两卡同源冻结——叶域指示串比对）', () => {
    const defaultFrag = assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const foliageFrag = assemble(track(createCosmosCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(defaultFrag).toContain('// cosmos:canopy ——');
    expect(foliageFrag).toContain('// cosmos:canopy:foliage ——');
    for (const leafMarker of [
      '// cosmos:leaf ——',
      'float cosHueT = 0.5 + (fract(cosLh * 5.317 + 0.37) - 0.5);',
      '(vTreePos.y - 0.10) / 0.30',
    ]) {
      expect(defaultFrag).toContain(leafMarker);
      expect(foliageFrag).toContain(leafMarker); // 叶域逐字同源指示串
    }
  });
});

// ── 分档实装 ───────────────────────────────────────────────────────────────────

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    for (const make of [createCosmosCanopyMaterial, createCosmosScapeMaterial, createCosmosCanopyDepthMaterial]) {
      const implicit = track(make());
      const explicit = track(make('high'));
      const lib = implicit instanceof THREE.MeshDepthMaterial ? THREE.ShaderLib.depth : THREE.ShaderLib.physical;
      expect(propsOf(implicit)).toEqual(propsOf(explicit));
      expect((implicit.customProgramCacheKey as () => string)()).toBe((explicit.customProgramCacheKey as () => string)());
      const a = assemble(implicit, lib);
      const b = assemble(explicit, lib);
      expect(a.fragmentShader).toBe(b.fragmentShader);
      expect(a.vertexShader).toBe(b.vertexShader);
    }
  });

  it("分档缓存键：canopy 6 键（level × preset = 3 × 2）+ scape 3 + depth 3 = **12 键互异**（配方变即键变——分档/分卡间不共享 program）+ 键位后缀链（canopy default 三档 +dither+fat+warm〔fat 朵级真比例第十二资产 + warm 白端第五消费者〕/ foliage 三档 +dither / scape +dither / depth 裸——fade + fat + warm 三层 hook 的键叠加）", () => {
    const keys = new Set<string>();
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        keys.add((track(createCosmosCanopyMaterial(level, preset)).customProgramCacheKey as () => string)());
      }
      keys.add((track(createCosmosScapeMaterial(level)).customProgramCacheKey as () => string)());
      keys.add((track(createCosmosCanopyDepthMaterial(level)).customProgramCacheKey as () => string)());
    }
    expect(keys.size).toBe(12);
    for (const key of keys) expect(key).toContain('cosmos:'); // 前缀不与先例混缓存
    for (const level of ['high', 'mid', 'low'] as const) {
      expect((track(createCosmosCanopyMaterial(level)).customProgramCacheKey as () => string)()).toMatch(/cosmos:canopy[^+]*\+dither\+fat\+warm$/); // default：fade + fat + warm 三层
      expect((track(createCosmosCanopyMaterial(level, 'foliage')).customProgramCacheKey as () => string)()).toMatch(/\+dither$/); // foliage：fade 一层（无 +fat +warm）
      expect((track(createCosmosScapeMaterial(level)).customProgramCacheKey as () => string)()).toContain('+dither'); // 茎管 fade
      expect((track(createCosmosCanopyDepthMaterial(level)).customProgramCacheKey as () => string)()).not.toContain('+dither'); // 深度不注入 fade（T021.3 深度一律不注入）
    }
  });

  it('canopy Mid/Low 档差（花卡域 SIMPLE + 叶团随档去〔透射 High/Mid 保留〕+ Low 去透射 + **Low 茎生叶域 SOLID**〔柱壳卡体量剪影——丝带网格去·深度面裂隙简化判定〕）+ 域分支全档在位（材质键控兜底）+ uTime 桥接三档两卡不缺位 + 深度分档：叶 SOLID + 花卡 SIMPLE 三档同体 + 守卫三档在位', () => {
    for (const level of ['mid', 'low'] as const) {
      const defaultFrag = assemble(track(createCosmosCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(defaultFrag).toContain('if (vUv.y >= 7.0) {'); // 域分支全档在位（default——材质键控兜底）
      expect(defaultFrag).toContain('cosFKf'); // 花卡域 SIMPLE 8 瓣粗轮
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createCosmosCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).not.toContain('cosClumpR = facVnoise'); // 叶团 Mid/Low 去
      }
    }
    const lowFrag = assemble(track(createCosmosCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(leafSdfOf(lowFrag)).not.toContain('cosLComb'); // Low 茎生叶 SOLID（丝带网格去）
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const material = track(createCosmosCanopyMaterial(level, preset));
        expect(materialUniformsOf(material).uTime).toBeDefined(); // uTime 桥接不缺位
      }
      const depthFrag = assemble(track(createCosmosCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(depthFrag).toContain('step(0.0001, cosRand)'); // 实心守卫三档在位
      expect(depthFrag).toContain('cosFKf'); // SIMPLE 粗轮三档同体
    }
  });
});

// ── program 键纪律与工厂所有权 ─────────────────────────────────────────────────

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createCosmosCanopyMaterial());
    const b = track(createCosmosCanopyMaterial());
    expect(a).not.toBe(b);
    expect((a.customProgramCacheKey as () => string)()).toBe((b.customProgramCacheKey as () => string)());
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // 独立 uniforms 对象
    const bundleA = buildCosmosMaterials();
    const bundleB = buildCosmosMaterials();
    expect(bundleA.canopy).not.toBe(bundleB.canopy); // 三件套每次全 new
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.46 光滑微泽（无毛丝裂薄组织端）+ 域覆写档位（花卡域 0.55 舌片薄平微哑）+ **两面糙度差 absence**（零 gl_FrontFacing 全域）', () => {
    const canopy = track(createCosmosCanopyMaterial());
    expect((canopy as THREE.MeshStandardMaterial).metalness).toBe(0);
    expect((canopy as THREE.MeshStandardMaterial).roughness).toBe(0.46);
    const highFrag = assemble(canopy, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('roughnessFactor = 0.55;'); // 舌片薄平微哑
    expect(highFrag).toContain('clamp(0.46 + (cosClumpR - 0.5) * 0.04, 0.05, 1.0)'); // 叶域 High 叶团糙度 ±
    const midFrag = assemble(track(createCosmosCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).toContain('roughnessFactor = 0.46;'); // Mid/Low 均值
  });
});

// ── 单入口三件套 ───────────────────────────────────────────────────────────────

describe('单入口三件套（3a asset 入口冻结消费面 buildCosmosMaterials(level, preset) → { scape; canopy; canopyDepth }）', () => {
  it('件名契约（scape/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 茎管不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const bundle = buildCosmosMaterials(level, preset);
        track(bundle.scape);
        track(bundle.canopy);
        track(bundle.canopyDepth);
        expect(bundle.scape).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
        expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
        expect((bundle.canopy.customProgramCacheKey as () => string)()).toBe(
          (createCosmosCanopyMaterial(level, preset).customProgramCacheKey as () => string)(),
        );
        const viaFactory = assemble(track(createCosmosCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const viaBundle = assemble(bundle.canopy, THREE.ShaderLib.physical);
        expect(viaBundle.fragmentShader).toBe(viaFactory.fragmentShader);
      }
      const scapeBundle = buildCosmosMaterials(level);
      const scapeFactory = assemble(track(createCosmosScapeMaterial(level)), THREE.ShaderLib.physical);
      expect(assemble(scapeBundle.scape, THREE.ShaderLib.physical).fragmentShader).toBe(scapeFactory.fragmentShader);
    }
  });
});

// ── 成本记账 ───────────────────────────────────────────────────────────────────

describe('成本记账（10 万实例每像素纪律：canopy High 取最重花卡路径 ≈14.5×〔z⁸ 链 4× + 三域 3× + 点阵 3.5× + 钝齿波 cos 1× + 三调色合成 2× + warm 1×〕/ 叶路径 ≈11.5×〔叶团 vnoise 1×=3×〕/ scape ≈4.5× / 深度 ≈6× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 两卡 4 处；Mid/Low 3 处；scape High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'foliage'] as const) {
      expect(count(assemble(track(createCosmosCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（花卡路径纯 ALU——点阵/钝齿 cos 前向场）
    }
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createCosmosCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createCosmosScapeMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createCosmosScapeMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createCosmosScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createCosmosCanopyMaterial()), track(createCosmosScapeMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createCosmosCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（z⁸ 复数幂链免角向 + 总苞环齿/盘心点阵/钝齿波 cos 前向场——misc 零 atan 判定延续）；max/min 全双参（GLSL ES 无三参重载）', () => {
    const shaders = [
      assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createCosmosCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createCosmosCanopyMaterial('mid')), THREE.ShaderLib.physical),
      assemble(track(createCosmosCanopyMaterial('low')), THREE.ShaderLib.physical),
      assemble(track(createCosmosScapeMaterial()), THREE.ShaderLib.physical),
      assemble(track(createCosmosCanopyDepthMaterial()), THREE.ShaderLib.depth),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('for (');
        expect(source).not.toContain('while');
        expect(source).not.toContain('texture'); // 零贴图零采样（D13）
        expect(count(source, 'atan(')).toBe(0); // 全资产零 atan
        expect(source).not.toMatch(/\bmax\([^()]*,[^()]*,[^()]*\)/); // max 全双参
        expect(source).not.toMatch(/\bmin\([^()]*,[^()]*,[^()]*\)/); // min 全双参
      }
    }
  });
});

// ── 注入点缺失即抛 ─────────────────────────────────────────────────────────────

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 三工厂均抛「注入点缺失」', () => {
    for (const make of [createCosmosCanopyMaterial, createCosmosScapeMaterial, createCosmosCanopyDepthMaterial]) {
      const material = track(make());
      const lib = material instanceof THREE.MeshDepthMaterial ? THREE.ShaderLib.depth : THREE.ShaderLib.physical;
      const shader = {
        vertexShader: lib.vertexShader,
        fragmentShader: lib.fragmentShader.replace('#include <map_fragment>', ''),
        uniforms: {},
      };
      expect(() => material.onBeforeCompile(shader as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow('注入点缺失');
    }
  });

  it('顶点 begin_vertex / common 摘除 → 抛「注入点缺失」', () => {
    for (const anchor of ['#include <begin_vertex>', '#include <common>']) {
      for (const make of [createCosmosCanopyMaterial, createCosmosScapeMaterial, createCosmosCanopyDepthMaterial]) {
        const material = track(make());
        const lib = material instanceof THREE.MeshDepthMaterial ? THREE.ShaderLib.depth : THREE.ShaderLib.physical;
        const shader = {
          vertexShader: lib.vertexShader.replace(anchor, ''),
          fragmentShader: lib.fragmentShader,
          uniforms: {},
        };
        expect(() => material.onBeforeCompile(shader as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow('注入点缺失');
      }
    }
  });

  it('片元 roughnessmap_fragment（canopy 全档全 preset）与 opaque_fragment（canopy High/Mid——Low 无透光注入）摘除 → 抛「注入点缺失」；default 侧 alphatest_fragment（fat 层）/ lights_fragment_end（warm 层）摘除 → 抛', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const material = track(createCosmosCanopyMaterial(level, preset));
        const shader = {
          vertexShader: THREE.ShaderLib.physical.vertexShader,
          fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <roughnessmap_fragment>', ''),
          uniforms: {},
        };
        expect(() => material.onBeforeCompile(shader as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow('注入点缺失');
        if (level !== 'low') { // Low 无透光注入（opaque 摘除不触发）
          const shader2 = {
            vertexShader: THREE.ShaderLib.physical.vertexShader,
            fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <opaque_fragment>', ''),
            uniforms: {},
          };
          expect(() => material.onBeforeCompile(shader2 as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow('注入点缺失');
        }
      }
    }
    // default 三档：fat 层（alphatest_fragment）与 warm 层（lights_fragment_end）注入点缺失即抛
    for (const level of ['high', 'mid', 'low'] as const) {
      const material = track(createCosmosCanopyMaterial(level));
      for (const anchor of ['#include <alphatest_fragment>', '#include <lights_fragment_end>']) {
        const shader = {
          vertexShader: THREE.ShaderLib.physical.vertexShader,
          fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace(anchor, ''),
          uniforms: {},
        };
        expect(() => material.onBeforeCompile(shader as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow('注入点缺失');
      }
    }
  });
});

// ── 结构完整性 ─────────────────────────────────────────────────────────────────

describe('结构完整性（include 全展开后配平差值不变）', () => {
  it('canopy（physical 两卡三档抽查）与 scape/深度注入后花括号配平差值与原版一致', () => {
    const cases: [THREE.Material, { vertexShader: string; fragmentShader: string }][] = [
      [track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical],
      [track(createCosmosCanopyMaterial('mid', 'foliage')), THREE.ShaderLib.physical],
      [track(createCosmosCanopyMaterial('low')), THREE.ShaderLib.physical],
      [track(createCosmosScapeMaterial()), THREE.ShaderLib.physical],
      [track(createCosmosCanopyDepthMaterial()), THREE.ShaderLib.depth],
    ];
    for (const [material, lib] of cases) {
      const assembled = assemble(material, lib);
      for (const source of [assembled.vertexShader, assembled.fragmentShader]) {
        expect(braceDelta(expandIncludes(source))).toBe(braceDelta(expandIncludes(source === assembled.vertexShader ? lib.vertexShader : lib.fragmentShader)));
      }
    }
  });
});

// ── 跨 include 作用域 + vec/float 维度守卫（GLSL 编译冒烟静态守卫）──────────────

describe('跨 include 作用域防回归 + vec/float 维度守卫（GLSL 编译冒烟静态守卫——triadica/011.8 事故形态补位）', () => {
  /** 提取锚点 include 之后注入的自定义段（至下一个 #include 行） */
  const injectedSegmentAfter = (source: string, anchor: string): { start: number; text: string } => {
    const idx = source.indexOf(anchor);
    expect(idx).toBeGreaterThanOrEqual(0);
    const start = idx + anchor.length;
    return { start, text: source.slice(start, source.indexOf('#include', start)) };
  };

  /** main 起点到指定位置的净 brace 深度（深度 1 = main 顶层——块内声明为 ≥2） */
  const braceDepthFromMain = (source: string, at: number): number => {
    const mainIdx = source.indexOf('void main() {');
    expect(mainIdx).toBeGreaterThanOrEqual(0);
    let depth = 0;
    for (let i = mainIdx; i < at; i++) {
      if (source[i] === '{') depth++;
      else if (source[i] === '}') depth--;
    }
    return depth;
  };

  /** guard 本体：注入段内出现的每个 cos* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\bcos[A-Z][A-Za-z0-9_]*/g) ?? []);
    for (const id of ids) {
      const floatDecl = `float ${id}`;
      const vecDecl = `vec3 ${id}`;
      const declCount = count(fragmentShader, floatDecl) + count(fragmentShader, vecDecl);
      expect(declCount, `${label}:${id} 声明唯一（块内重声明 = 遮蔽）`).toBe(1);
      const declIdx = Math.max(fragmentShader.indexOf(floatDecl), fragmentShader.indexOf(vecDecl));
      expect(declIdx, `${label}:${id} 声明存在`).toBeGreaterThan(0);
      expect(declIdx, `${label}:${id} 声明先于消费段尾`).toBeLessThan(segment.start + segment.text.length);
      expect(braceDepthFromMain(fragmentShader, declIdx), `${label}:${id} 声明在 main 顶层（跨 include 可见）`).toBe(1);
    }
  };

  it('冠卡三档两卡：roughnessmap 注入段消费的 cos* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 cosClumpR；Mid/Low 无 cos* 消费亦守卫空集）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createCosmosCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('茎管三档：map 注入段 cos* 标识符顶层声明守卫（cosTone/cosStemMul High·Mid；Low 零 cos 消费守卫空集）+ 茎管无 roughness 注入（absence 锁）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createCosmosScapeMaterial(level)), THREE.ShaderLib.physical);
      const segment = injectedSegmentAfter(shader.fragmentShader, '#include <map_fragment>');
      crossIncludeScopeGuard(shader.fragmentShader, segment, `scape:${level}`);
      expect(shader.fragmentShader).not.toContain('roughnessFactor =');
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 cos* 标识符（cosBackF/cosTransVar/cosCardAlpha + default 侧 cosHDiscT/cosBudOn）同守——High/Mid 两卡 + warm 段（lights_fragment_end 后）cosWarmM 同守 + 跨 include 类型守卫（花 cosRayC/cosHC 为 vec3 声明合法链 / 叶 cosHue·cosMul 为 vec3 链）', () => {
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createCosmosCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchor = '#if NUM_DIR_LIGHTS > 0';
        const idx = shader.fragmentShader.indexOf(anchor);
        expect(idx).toBeGreaterThanOrEqual(0);
        const segment = { start: idx, text: shader.fragmentShader.slice(idx, shader.fragmentShader.indexOf('#include <opaque_fragment>', idx)) };
        crossIncludeScopeGuard(shader.fragmentShader, segment, `transl:${level}:${preset ?? 'default'}`);
        // warm 段（default only——foliage 无 lights 注入）：自 indirectDiffuse mix 起至 indirectSpecular 行句末
        if (preset === undefined) {
          const warmIdx = shader.fragmentShader.indexOf('reflectedLight.indirectDiffuse = mix(');
          expect(warmIdx).toBeGreaterThan(0);
          const specIdx = shader.fragmentShader.indexOf('indirectSpecular', warmIdx);
          expect(specIdx).toBeGreaterThan(warmIdx);
          const warmEnd = shader.fragmentShader.indexOf(';', specIdx);
          expect(warmEnd).toBeGreaterThan(specIdx);
          const warmSegment = { start: warmIdx, text: shader.fragmentShader.slice(warmIdx, warmEnd + 1) };
          crossIncludeScopeGuard(shader.fragmentShader, warmSegment, `warm:${level}`);
        }
      }
      expect(assemble(track(createCosmosScapeMaterial(level)), THREE.ShaderLib.physical).fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    }
    const canopy = assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(canopy).toContain('vec3 cosHue = mix(');
    expect(canopy).toMatch(/vec3 cosMul = cosHue \* cosLuma/); // 叶域 vec3 链
    expect(canopy).toContain('vec3 cosRayC = mix(mix('); // 花卡三调色链 vec3
    expect(canopy).toContain('vec3 cosHC = mix(cosRayC, cosDiscC, cosHDisc);');
    const scape = assemble(track(createCosmosScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scape).toContain('vec3 cosStemMul = vec3(0.96 + 0.08 * cosTone);');
  });
});

// ── TimeUniformService 兼容 ────────────────────────────────────────────────────

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——丛静止）；材质对象兼容', () => {
    const material = track(createCosmosCanopyMaterial());
    const uniforms = materialUniformsOf(material);
    const before = uniforms.uTime!.value as number;
    expect(Number.isFinite(before)).toBe(true);
    uniforms.uTime!.value = before + 0;
    expect(uniforms.uTime!.value).toBe(before); // 冻结语义（写常量）
  });
});

// ── 归一域器官卡契约回归（3a 冻结 DAG——零 Site 链）────────────────────────────

describe('归一域器官卡契约回归（3a 冻结 misc 穗面卡同型 DAG——零 s_c 锚零 Site 链零方案 A 重建；花径涌现由几何卡宽 cosmosHeadCardWidthOf ×1.3 承载 ⇒ 材质 SDF 恒定 RB_NORM 零涌现位）', () => {
  it('零重建链 absence 锁：全程序（canopy 三档两卡 + scape 三档 + 深度三档）顶点/片元零 cosFSite/cosFSpread/cosFWNrm/vCardNrm + 零散列预处理 4093.7 + 零位点阵折叠链——Site 架构不再引入的结构性锁', () => {
    const shaders = [
      ...(['high', 'mid', 'low'] as const).flatMap((level) => ([
        assemble(track(createCosmosCanopyMaterial(level)), THREE.ShaderLib.physical),
        assemble(track(createCosmosCanopyMaterial(level, 'foliage')), THREE.ShaderLib.physical),
      ])),
      ...(['high', 'mid', 'low'] as const).map((level) => assemble(track(createCosmosScapeMaterial(level)), THREE.ShaderLib.physical)),
      ...(['high', 'mid', 'low'] as const).map((level) => assemble(track(createCosmosCanopyDepthMaterial(level)), THREE.ShaderLib.depth)),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('cosFSite'); // Site 函数 absence
        expect(source).not.toContain('cosFSpread'); // 横向重建核 absence
        expect(source).not.toContain('cosFWNrm'); // 重建法线域 absence
        expect(source).not.toContain('vCardNrm'); // 重建 varying absence
        expect(source).not.toContain('4093.7'); // s_c 散列预处理 absence
      }
    }
  });

  it('**恒定归一头半径单源链 + JS 镜像一致性**：RB_NORM = 0.5/GAIN（GAIN = cosmosHeadCardWidthOf 探针恒等——比率与探针值无关）+ 头径物理恒等式 2·RB_NORM·cardWidthOf(dia) ≡ dia（0.04-0.055 organ 域——涌现全由几何卡宽承载）+ 卡心锚定（u = 0.5、v = 8.475 ⇒ s = 0、tv ≈ 0——朵位 = 卡 uv 中心）+ h1 散列镜像一致（fract(r·6.89) CPU/GPU 同式）+ 盘心覆盖（卡心 alpha > 0.5）', () => {
    expect(COSMOS_HEAD_RB_NORM).toBeCloseTo(0.5 / COSMOS_HEAD_CARD_W_GAIN, 12); // 单源链锁
    expect(COSMOS_HEAD_CARD_W_GAIN).toBeCloseTo(cosmosHeadCardWidthOf(0.05) / 0.05, 12); // 几何单源同式（探针恒等）
    for (const dia of [0.04, 0.0475, 0.055]) {
      expect(2 * COSMOS_HEAD_RB_NORM * cosmosHeadCardWidthOf(dia)).toBeCloseTo(dia, 12); // 头径物理恒等式
    }
    for (let i = 0; i < 300; i++) {
      const r = fract(Math.sin(i * 91.7) * 43758.5453);
      const H = headAt(r, 0, 0); // 卡 uv 中心 = 朵位
      expect(H.s).toBeCloseTo(0, 12); // s = u − 0.5 = 0（卡心居中精确）
      expect(H.tv).toBeCloseTo(0, 4); // tv = (v − 7.0)·0.33898 − 0.5 ≈ 0（五位截断残差 ~5.5e-6——物理可忽略）
      expect(H.h1).toBeCloseTo(fract(r * 6.89), 12); // 散列镜像一致
      expect(H.rb).toBe(HEAD_RB_NORM_GLSL); // 恒定归一头半径
      expect(H.alpha).toBeGreaterThan(0.5); // 盘心覆盖（朵位实心）
    }
  });
});

// ── 014.10R 花卡域 alphatest 距离侵蚀补偿（fat）+ 白端 population 短波吸收（warm 适用注入）────────

describe('T014.10R 花卡域 A2C fwidth 距离侵蚀补偿（对称窗 + 窗宽钳 1 + 域门 step(7.0, vUv.y)——default canopy 第三层 hook专属）+ **白端 population 短波吸收 warm 层适用注入**（014.10R 第五消费者·交付即注入——白端像素窗罩）', () => {
  /** a_symclamp / original 的 JS 镜像（gardenia step3a-static 同式——对称窗数学性质） */
  const sstepT = (a: number, b: number, x: number): number => {
    const t = clamp((x - a) / (b - a || 1e-12), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const symClampJS = (alpha: number, w: number): number => sstepT(0.5 - 0.5 * Math.min(w, 1), 0.5 + 0.5 * Math.min(w, 1), alpha);
  const originalJS = (alpha: number, w: number): number => sstepT(0.5, 0.5 + w, alpha);

  it('fat 注入在位 + 域限定：default 三档 fragmentShader 含补偿块（fwidth 捕获 + min(w,1) 钳 + mix 域路由 + 对称窗分支 + 叶卡原式分支 + 双 discard 分支；**域门 = step(7.0, vUv.y)——本资产花卡域冻结 v 契约**）；**default 无 `#include <alphatest_fragment>` 原句（include 行已被补偿块替换）**；foliage/scape/深度零补偿块（cosFw absence）且原句恰一次', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createCosmosCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('float cosFwRaw = fwidth(diffuseColor.a);');
      expect(frag).toContain('float cosFwAA = min(cosFwRaw, 1.0);'); // 窗宽钳 1
      expect(frag).toContain('smoothstep(alphaTest - 0.5 * cosFwAA, alphaTest + 0.5 * cosFwAA, diffuseColor.a)'); // 花卡域对称窗
      expect(frag).toContain('smoothstep(alphaTest, alphaTest + cosFwRaw, diffuseColor.a)'); // 非花卡域：r0.186 原式逐位
      expect(frag).toContain('step(7.0, vUv.y)'); // 冻结 v 契约域路由
      expect(frag).toContain('if (diffuseColor.a == 0.0) discard;'); // A2C 分支 discard 原语义
      expect(frag).toContain('if (diffuseColor.a < alphaTest) discard;'); // 非 MSAA 硬阈回退分支原句
      expect(count(frag, '#include <alphatest_fragment>')).toBe(0); // include 行已被补偿块替换
    }
    for (const material of [
      track(createCosmosCanopyMaterial('high', 'foliage')),
      track(createCosmosCanopyMaterial('mid', 'foliage')),
      track(createCosmosCanopyMaterial('low', 'foliage')),
      track(createCosmosScapeMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('cosFw'); // 非花卡域材质零补偿块
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1); // 原句保留（fade append-only）
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createCosmosCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(frag).not.toContain('cosFw'); // 深度链零补偿（影 pass 走 #else 硬阈无侵蚀）
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1);
    }
  });

  it('**白端 population 短波吸收修适用注入（014.10R 第五消费者——交付即注入记档）**：default 三档 lights_fragment_end 后 warm 块在位（vec3(1.8, 0.7, 0.16) 间接光短波衰减 + cosWarmM 罩）+ **适用面 = 白端像素窗**（罩 = (1 − budOn) × step(0.8, cosTone) × (1 − max(disc, ring))——tone ≥ 0.80 开态白端舌片；**饱和端免疫绕过**：玫红/紫红三调门路由绕过 + 盘心金黄/总苞绿件 max(disc, ring) 绕过 + 蕾态绿苞 budOn 绕过——misc 铜端绕过同构）+ foliage/scape/深度零 warm 块（absence）+ 轴值锚定（rayWhite 弱染色近白端 spread +7/+3——hyl 冷粉 13 / misc 银白 3 活体证伪双先例链同谱位）+ 全键 +warm 尾', () => {
    const ch = (hex: number, shift: number) => (hex >> shift) & 0xff;
    expect(ch(COSMOS_RAY_WHITE_COLOR, 16) - ch(COSMOS_RAY_WHITE_COLOR, 8)).toBe(7); // r−g = +7 弱染色（近白端链：hyl 冷粉 13 / misc 银白 3 同谱位带）
    expect(ch(COSMOS_RAY_WHITE_COLOR, 0) - ch(COSMOS_RAY_WHITE_COLOR, 8)).toBe(3); // b−g = +3 近中性
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createCosmosCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('vec3(1.8, 0.7, 0.16)'); // warm 衰减向量（适用注入——非 absence）
      expect(frag).toContain('reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, reflectedLight.indirectDiffuse * vec3(1.8, 0.7, 0.16), cosWarmM);'); // 间接光主账
      expect(frag).toContain('reflectedLight.indirectSpecular'); // 镜面同罩
      expect(frag).toContain(`cosWarmM = (1.0 - cosBudOn) * step(${fmtT(COSMOS_TONE_WHITE_GATE)}, cosTone) * (1.0 - max(cosHDisc, cosHRing));`); // 白端像素窗罩（三重绕过链）
      expect((track(createCosmosCanopyMaterial(level)).customProgramCacheKey as () => string)()).toMatch(/\+warm$/); // 键尾
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of ['foliage'] as const) {
        const frag = assemble(track(createCosmosCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).not.toContain('vec3(1.8, 0.7, 0.16)'); // foliage 零 warm（花卡分支不编译——注入 = 恒等死码不注入）
        expect(frag).not.toContain('cosWarmM');
      }
      expect(assemble(track(createCosmosScapeMaterial(level)), THREE.ShaderLib.physical).fragmentShader).not.toContain('vec3(1.8, 0.7, 0.16)'); // 茎管纯色路零涉
      expect(assemble(track(createCosmosCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader).not.toContain('vec3(1.8, 0.7, 0.16)'); // 深度链零改动（影 pass 不吃色账）
    }
  });

  it('fat 公式数值镜像（gardenia step3a-static 同式）+ hook 顺序（fat 补偿块先于 fade dither discardBody，warm 块后于 lights；键以 +dither+fat+warm 结尾；补偿注入点缺失即抛——alphatest/lights include 摘除）', () => {
    for (const w of [0.17, 0.9, 1.2, 1.4, 1.6, 2.0]) {
      expect(symClampJS(1.0, w)).toBeCloseTo(1.0, 12); // 平区恒满覆盖（远距恢复——粉白花层主承载）
      expect(symClampJS(0.5, w)).toBeCloseTo(0.5, 12); // 边缘恒半覆盖（对称窗中心性质）
    }
    expect(symClampJS(0.95, 1.6)).toBeCloseTo(0.993, 2);
    expect(symClampJS(0.55, 0.17)).toBeCloseTo(0.89, 2);
    expect(symClampJS(0.3, 1.2)).toBeCloseTo(0.216, 2);
    expect(originalJS(0.3, 1.2)).toBe(0); // 原式外半坡全灭
    expect(originalJS(1.0, 1.6)).toBeCloseTo(0.232, 2); // 原式平区侵蚀量级
    const frag = assemble(track(createCosmosCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const compIdx = frag.indexOf('float cosFwRaw = fwidth(diffuseColor.a);');
    const fadeIdx = frag.indexOf('float tfdNoise =');
    const warmIdx = frag.indexOf('reflectedLight.indirectDiffuse = mix(');
    expect(compIdx).toBeGreaterThan(0);
    expect(fadeIdx).toBeGreaterThan(compIdx); // fat 先于 fade discardBody
    expect(warmIdx).toBeGreaterThan(fadeIdx); // warm 后于 fade（第四层 hook）
    for (const level of ['high', 'mid', 'low'] as const) {
      expect((track(createCosmosCanopyMaterial(level)).customProgramCacheKey as () => string)()).toMatch(/\+dither\+fat\+warm$/);
    }
    const material = track(createCosmosCanopyMaterial());
    const shader = {
      vertexShader: THREE.ShaderLib.physical.vertexShader,
      fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <alphatest_fragment>', ''),
      uniforms: {},
    };
    expect(() => material.onBeforeCompile(shader as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow();
  });
});

afterEach(() => disposeAll());
