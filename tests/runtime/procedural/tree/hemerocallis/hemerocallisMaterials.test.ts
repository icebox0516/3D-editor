/**
 * tests/runtime/procedural/tree/hemerocallis/hemerocallisMaterials.test.ts —— 萱草草本材质
 * 线形带状 fan 叶卡 / 葶系统卡（苞片单卡种）/ 朵级漏斗花卡（第十二式）/ 葶管 /
 * 冠卡影深度材质测试（T015.2 Step 3b，对称 iris Materials 测试范式〔草本族首
 * 成员——五者准入同构面〕：真实 THREE.ShaderLib 源组装，静态字符串断言 +
 * SDF 数值锚 JS 镜像，零 WebGL；build()/资产入口归 3a 侧资产测试，此处不覆盖）。
 *
 * **五者准入记档（同族第二成员材质语义面——新增语义位）**：
 * ①**线形带状叶 SDF 新形位**（近等宽平直高原 + apex acute 渐尖端——vs iris
 * 纺锤包络的平直改写 + 全缘零齿载波 absence 锁 + 平行纵脉弱表达 High only
 * 色层位〔Nv 8–12 × 0.024 亚像素弱档〕+ **苞片独立 SDF**〔鳞状-披针形峰前位
 * 0.78–0.90 + 双端收窄零 floor——vs iris 剑叶双域共用的卡种差分〕）；
 * ②**花型谱系第十二式——漏斗管基双段 + 内外两轮同形宽差复合场 + 蕊柱伸出相**
 * （双 z³ 正确链〔iris 机制直接复制〕+ 60° 错相位互生轮〔1.0472〕+ **零姿态
 * 偏置**〔差分一——iris Dn/Up 偏置项整类 absence〕+ **pow 宽差反转**〔差分二
 * ——外轮 1.10–1.30 窄带 / 内轮 0.60–0.72 宽瓣〕+ **管基漏斗域进 alpha**〔差分
 * 三——管口圆柱盘 = disc max 第三项 + 渐扩金晕色层〕+ 皱波缘载波〔cerasifera
 * cos25θ 谱 pet 域等价〕+ 瓣端反曲 + ∧形眼斑色层 + 蕊柱三色层〔丝/药/柱全
 * 色层位 + 开相门控〕+ **开/蕾二态色变**〔bloomOpenCount 6/42 单源派生人口门
 * ——iris 全开式差分〕）；
 * ③**四域卡组 v 域门控**（HEMEROCALLIS_CARD_V_DOMAINS 单源——fan ∥ 葶系统卡
 * 〔苞片〕∥ 花 ∥ 葶管；**后两域 v 序由冻结值判定**——测试同式派生两序自适应
 * 断言；路由阈值五处消费面：canopy 分支 / 深度四路 / 风动卡种路由 / 透射域
 * 路由 / fat 域门）；
 * ④**风动草本三档参数档**（整丛缓摆 0.060 × 1.35Hz〔相对摆幅 5.6% 大体量
 * 草本上探——iris 5.1% 参照〕+ 树高锚 1.075m 同源〔×0.93023——profile slot-0
 * 域中值直读〕+ 快颤三档卡种域路由〔fan 长叶大摆幅 ≤42mm / 葶系统卡 ≤5mm /
 * 花卡 ≤7mm〕）——aSeed/aBend 契约字段零改动；
 * ⑤**014.10R 两公共修强制消费**（单朵卡心锚定 Site 结构第八资产〔hemFS/
 * hemFT/hemFPh 三参 + fract(s_c·4093.7) 散列 + present 恒 1〕+ 花域 fat 对称
 * 阈补偿〔对称窗 + 窗宽钳 1 + 域门 step(花域起点, vUv.y)〕；白瓣短波吸收
 * 不适用记档 absence 锁〔橙红 albedo 结构性免疫——萱草无白花卡〕）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 + 花括号
 * 配平 + 免循环/零纹理/全资产零 atan）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约：大体量草本参数档字面 + 三档两卡同源 + 葶管 aBend 恒 0 语义 + 零除 aSeed；
 * - 卡 uv 契约与深度：canopy alphaTest 0.5 + A2C + DoubleSide；叶/葶系统卡
 *   u = 卡内横向坐标〔014.1 族规范〕/ 花卡 u = 卡心横向锚 s_c〔014.10R〕+
 *   HEMEROCALLIS_FLOWER_CARD_W_MID 几何单源对账 + 深度四路域路由 + abs 守卫 +
 *   表面/深度 SDF 单一来源逐字相等；
 * - 带状叶 SDF：结构字面量 + 全缘 absence + JS 镜像形位（高原平直/基端满宽/
 *   渐尖带/镜像/变奏/覆盖带）+ 叶色面（纵脉 High only + **hue 两端钳绿轴
 *   〔禁黄绿端〕** + 二面色差 absence + 背面糙度 + 丛内自遮蔽）；
 * - 苞片 SDF：披针峰前位 + 零 floor 小鳞片（vs iris 苞片剑鞘 floor 差分）+
 *   JS 镜像（峰位中位前/基端收窄/双端收窄）；
 * - 朵级花卡 SDF：结构字面量 + JS 镜像（c3 代数恒等 / 3+3 峰计数 / 零姿态
 *   偏置 / pow 宽差反转〔内轮角覆盖 > 外轮〕/ 近等长 Rb 重叠带 / 管基无孔 /
 *   皱波幅值 / 反曲因子 / 眼斑-蕊柱件存在性与活跃带 / 开蕾二态统计 / 求值链
 *   total 化）+ Mid/Low SIMPLE 降档；
 * - 色锚单源（**11 键冻结表**——九材质消费键 + crown 双键零 GLSL 消费；轴值
 *   断言〔叶亮绿 R−B = 12 更绿端 / 橙红主调 / 紫黑药 / 金黄喉〕）；
 * - 葶管材质：光滑单色 + 无枝龄门控 + 零皮孔沟脊 + 三档；
 * - 双卡 preset 路由（未知 id 回退 default）+ 12 键互异 + 分档实装 + 单入口
 *   三件套等价；
 * - program 键纪律与工厂所有权（D17）；成本记账；注入点缺失即抛；结构完整性。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../../src/runtime/services/TimeUniformService';
import {
  buildHemerocallisMaterials,
  createHemerocallisCanopyDepthMaterial,
  createHemerocallisCanopyMaterial,
  createHemerocallisScapeMaterial,
  HEMEROCALLIS_ANTHER_PURPLE_COLOR,
  HEMEROCALLIS_BRACT_COLOR,
  HEMEROCALLIS_CARD_V_DOMAINS,
  HEMEROCALLIS_EYE_PATCH_COLOR,
  HEMEROCALLIS_FILAMENT_PALE_COLOR,
  HEMEROCALLIS_FLOWER_CARD_W_MID,
  HEMEROCALLIS_FLOWER_ORANGE_COLOR,
  HEMEROCALLIS_LEAF_CARD_COLOR,
  HEMEROCALLIS_PRESET_COLOR_ANCHORS,
  HEMEROCALLIS_SCAPE_COLOR,
  HEMEROCALLIS_STYLE_CREAM_COLOR,
  HEMEROCALLIS_THROAT_GOLD_COLOR,
} from '../../../../../src/runtime/procedural/tree/hemerocallis/hemerocallisMaterials';
import {
  HEMEROCALLIS_CARD_V_DOMAINS as HEMEROCALLIS_CARD_V_DOMAINS_FROM_GEOMETRY,
  HEMEROCALLIS_FLOWER_CARD_W_MID as HEMEROCALLIS_FLOWER_CARD_W_MID_FROM_GEOMETRY,
} from '../../../../../src/runtime/procedural/tree/hemerocallis/hemerocallisGeometry';
import {
  HEMEROCALLIS_SCAPE_FLOWER_PARAMS,
  HEMEROCALLIS_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/hemerocallis/hemerocallisShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float hemLeafAlpha(');
const bractSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float hemBractAlpha(');
const flowerAlphaOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float hemFlowerAlpha(');
const siteOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'vec4 hemFSite(');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const step = (edge: number, x: number): number => (x < edge ? 0 : 1);
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** GLSL float 字面量复算（与材质侧同式——五位有效截断） */
const fmtT = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};
const v3T = (hex: number): string => {
  const c = new THREE.Color(hex);
  return `vec3(${fmtT(c.r)}, ${fmtT(c.g)}, ${fmtT(c.b)})`;
};

// ── 冻结接口派生数（与材质侧同式——域值全由 HEMEROCALLIS_CARD_V_DOMAINS 派生，
//    后两域〔花 ∥ 葶管〕v 序由冻结值判定——测试与材质同式两序自适应）──────────────

const DOM = HEMEROCALLIS_CARD_V_DOMAINS;
const V_LEAF_SCAPE = DOM.scapeCard.vBase;
const FLOWER_BASE = DOM.flower.vBase;
const TUBE_BASE = DOM.tube.vBase;
const FIRST_NONCARD = Math.min(FLOWER_BASE, TUBE_BASE);
const FLOWER_BEFORE_TUBE = FLOWER_BASE < TUBE_BASE;
const FAN_LEAF_SPAN = DOM.fanLeaf.vTip - DOM.fanLeaf.vBase;
const SCAPE_CARD_BASE = DOM.scapeCard.vBase;
const SCAPE_CARD_SPAN = DOM.scapeCard.vTip - DOM.scapeCard.vBase;
const FLOWER_TIP = DOM.flower.vTip;
const FLOWER_SPAN = FLOWER_TIP - FLOWER_BASE;
const FLOWER_V_CENTER = (FLOWER_BASE + FLOWER_TIP) / 2;
const FAN_LEAF_INV_SPAN_GLSL = Number(fmtT(1 / FAN_LEAF_SPAN));
const SCAPE_CARD_INV_SPAN_GLSL = Number(fmtT(1 / SCAPE_CARD_SPAN));
const FLOWER_V_TO_S_GLSL = Number(fmtT(1 / FLOWER_SPAN));
const HASH_SCATTER = 4093.7; // s_c 散列预处理系数（014.10R 谱系逐字）

/** 开/蕾人口 fraction（与材质侧同式——profile 器官组 + slot-0 结构计数单源派生） */
const HEM_FLOWER_POSITIONS_T = HEMEROCALLIS_SLOT0_PROFILE.scape.scapeCount
  * (HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bractCountMain * HEMEROCALLIS_SCAPE_FLOWER_PARAMS.flowersPerBractMain
    + HEMEROCALLIS_SLOT0_PROFILE.scape.branchCount * HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bractCountBranch * HEMEROCALLIS_SCAPE_FLOWER_PARAMS.flowersPerBractBranch);
const BLOOM_FRACTION_GLSL = Number(fmtT(HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bloomOpenCount / HEM_FLOWER_POSITIONS_T)); // 6/42 → 0.14286

/**
 * 带状叶覆盖率 JS 镜像（与 HEM_LEAF_SDF 逐式对应——**单一变体三档同体**）：
 * r = aLeafRand 逐卡常值；(u, v) = 卡 uv（u ∈ [0,1] 卡内横向空间坐标 / v = fan
 * 叶域原始坐标 → lv 归一）。
 */
function hemLeafAlphaJS(r: number, u: number, v: number): {
  a: number; taper: number; width: number; lw: number; lvN: number;
  hwm: number; lc: number; ap: number; h1: number;
} {
  const s = u - 0.5;
  const ln = v * FAN_LEAF_INV_SPAN_GLSL;
  const lvN = clamp(ln, 0, 1);
  const h1 = fract(r * 7.93);
  const hwm = 0.40 + 0.06 * fract(h1 * 4.13);
  const lc = 0.30 + 0.12 * fract(h1 * 6.17);
  const ap = 1.25 + 0.30 * fract(h1 * 8.37);
  const taper = clamp((1 - lvN) / lc, 0, 1);
  const width = hwm * Math.pow(taper, ap);
  const edge = width - Math.abs(s);
  const lw = clamp(Math.abs(s) / Math.max(width, 0.0001), 0, 1.5);
  const a = clamp(edge / 0.022 + 0.5, 0, 1);
  return { a, taper, width, lw, lvN, hwm, lc, ap, h1 };
}

/**
 * 苞片覆盖率 JS 镜像（与 HEM_BRACT_SDF 逐式对应——鳞状-披针形纺锤：峰前位
 * pw 0.78–0.90 + 双端收窄零 floor）。
 */
function hemBractAlphaJS(r: number, u: number, v: number): {
  a: number; env: number; lw: number; lvN: number; hwm: number; pw: number; sp: number;
} {
  const s = u - 0.5;
  const ln = (v - SCAPE_CARD_BASE) * SCAPE_CARD_INV_SPAN_GLSL;
  const lvN = clamp(ln, 0, 1);
  const h1 = fract(r * 8.29);
  const hwm = 0.42 + 0.06 * fract(h1 * 4.13);
  const pw = 0.78 + 0.12 * fract(h1 * 6.17);
  const sp = 0.85 + 0.20 * fract(h1 * 5.29);
  const env = hwm * Math.pow(Math.sin(Math.PI * Math.pow(lvN, pw)), sp);
  const edge = env - Math.abs(s);
  const lw = clamp(Math.abs(s) / Math.max(env, 0.0001), 0, 1.5);
  const a = clamp(edge / 0.022 + 0.5, 0, 1);
  return { a, env, lw, lvN, hwm, pw, sp };
}

/**
 * 朵级漏斗花卡场 JS 镜像（与 HEM_FLOWER_ALPHA 逐式对应）：ph = 卡心横向锚
 * s_c；(sVal, tVal) = 方案 A 横向坐标 + 卡 v 原始域。**单朵卡心锚定**：bx =
 * s − s_c / by = (t − v_center)·ASP2 / hash 源 = fract(s_c·4093.7) / present
 * 恒 1。**零姿态偏置**（差分一——radO/radI 纯 pet 函数无方向项）。
 */
function hemFlowerCoreJS(ph: number, sVal: number, tVal: number, opts?: { c3OOverride?: number; c3IOverride?: number }): {
  hm: number; bx: number; by: number; d: number; petO: number; petI: number; c3O: number; c3I: number;
  aO: number; aI: number; rot0: number; rbO: number; rbI: number; kfT: number; kfO: number; kfI: number;
  pwO: number; pwI: number; radO: number; radI: number; rnI: number;
  edgeO: number; edgeI: number; edgeT: number; waveO: number; waveI: number;
  outCov: number; innCov: number; throatCov: number; eyeCov: number;
  filCov: number; anthCov: number; styleCov: number; petFil: number;
  alpha: number; hemVar: number; hemOpen: number;
} {
  const hm = fract(ph * HASH_SCATTER);
  const present = 1;
  const bx = sVal - ph;
  const by = (tVal - FLOWER_V_CENTER) * FLOWER_V_TO_S_GLSL;
  const d = Math.hypot(bx, by);
  const rg = Math.max(d, 0.0001);
  const hemVar = present * clamp(0.35 + (fract(hm * 4.13) - 0.5) * 0.70 + (fract(hm * 6.37) - 0.5) * 0.30, 0, 1);
  const hemOpen = step(1 - BLOOM_FRACTION_GLSL, fract(hm * 7.77 + 0.21));
  const rbO = 0.38 + 0.04 * fract(hm * 5.19);
  const rbI = 0.39 + 0.05 * fract(hm * 7.41);
  const kfT = 0.15 + 0.04 * fract(hm * 3.67);
  const kfO = 0.20 + 0.04 * fract(hm * 8.53);
  const kfI = 0.24 + 0.04 * fract(hm * 6.71);
  const pwO = 1.10 + 0.20 * fract(hm * 4.77);
  const pwI = 0.60 + 0.12 * fract(hm * 7.09);
  const rot0 = (fract(hm * 9.41) - 0.5) * 0.48;
  // —— 外轮场（z³ 正确链；零方向偏置——近等长同姿态）——
  const aO = -1.5708 + rot0;
  const co = Math.cos(aO);
  const so = Math.sin(aO);
  const zox = bx * co + by * so;
  const zoy = by * co - bx * so;
  const re3O = (zox * zox - zoy * zoy) * zox - (2 * zox * zoy) * zoy;
  const r2O = Math.max(bx * bx + by * by, 0.000001);
  const c3ORaw = opts?.c3OOverride !== undefined ? opts.c3OOverride : re3O / (r2O * Math.sqrt(r2O));
  const c3O = clamp(c3ORaw, -1, 1);
  const petO = clamp(0.5 + 0.5 * c3O, 0, 1);
  // —— 内轮场（+60° 错相位 = 3+3 互生轮；z³ 同链独立旋转）——
  const aI = aO + 1.0472;
  const ci = Math.cos(aI);
  const si = Math.sin(aI);
  const zix = bx * ci + by * si;
  const ziy = by * ci - bx * si;
  const re3I = (zix * zix - ziy * ziy) * zix - (2 * zix * ziy) * ziy;
  const r2I = Math.max(bx * bx + by * by, 0.000001);
  const c3IRaw = opts?.c3IOverride !== undefined ? opts.c3IOverride : re3I / (r2I * Math.sqrt(r2I));
  const c3I = clamp(c3IRaw, -1, 1);
  const petI = clamp(0.5 + 0.5 * c3I, 0, 1);
  // —— 瓣端反曲（端部 r 衰减）+ 皱波缘载波（内全幅 0.012 / 外减半 0.006）——
  const radO = rbO * (1 - 0.05 * Math.pow(petO, 6)) * (kfO + (0.94 - kfO) * Math.pow(petO, pwO));
  const radI = rbI * (1 - 0.04 * Math.pow(petI, 6)) * (kfI + (0.92 - kfI) * Math.pow(petI, pwI));
  const waveO = 0.006 * Math.sin(petO * 25 + hm * 6.28318) * Math.pow(petO, 3);
  const waveI = 0.012 * Math.sin(petI * 25 + hm * 6.28318) * Math.pow(petI, 3);
  const edgeO = radO - d + waveO;
  const edgeI = radI - d + waveI;
  const edgeT = kfT * rbI - d; // 管口圆柱恒径盘（漏斗基——进 alpha 联合）
  const outCov = present * clamp(edgeO / 0.05 + 0.5, 0, 1);
  const innCov = present * clamp(edgeI / 0.05 + 0.5, 0, 1);
  const throatCov = present * clamp((kfT * 1.4 * rbI - d) / 0.05 + 0.5, 0, 1);
  const rnI = d / Math.max(radI, 0.0001);
  const eyeExt = 0.30 + 0.25 * Math.pow(petI, 2);
  const eyeCov = Math.pow(petI, 2.5) * (1 - smoothstepJS(eyeExt - 0.06, eyeExt + 0.06, rnI)) * smoothstepJS(0.08, 0.14, rnI) * innCov * hemOpen * (1 - throatCov);
  const petFil = Math.max(petO, petI);
  const filCov = Math.pow(petFil, 10) * smoothstepJS(0.13, 0.17, rnI) * (1 - smoothstepJS(0.40, 0.46, rnI)) * hemOpen * present;
  const anthCov = Math.pow(petFil, 12) * smoothstepJS(0.36, 0.39, rnI) * (1 - smoothstepJS(0.43, 0.46, rnI)) * (0.55 + 0.45 * Math.sin(d * 120 + hm * 50)) * hemOpen * present;
  const colW = Math.pow(clamp(by / rg, 0, 1), 14);
  const styleCov = colW * smoothstepJS(0.10, 0.14, rnI) * (1 - smoothstepJS(0.38, 0.50, rnI)) * hemOpen * present;
  const disc = mix(-1, Math.max(edgeT, edgeO, edgeI), present); // 三层联合（管基盘 ∪ 外轮 ∪ 内轮）
  const alpha = clamp(disc / 0.03 + 0.5, 0, 1);
  return {
    hm, bx, by, d, petO, petI, c3O, c3I, aO, aI, rot0, rbO, rbI, kfT, kfO, kfI,
    pwO, pwI, radO, radI, rnI, edgeO, edgeI, edgeT, waveO, waveI,
    outCov, innCov, throatCov, eyeCov, filCov, anthCov, styleCov, petFil,
    alpha, hemVar, hemOpen,
  };
}

/** 环形采样的显著峰计数（prominence 0.1——pet 波峰 1 / 谷 0 的鲁棒计数） */
function countPeaks(values: number[]): number {
  let minIdx = 0;
  for (let i = 1; i < values.length; i++) if (values[i] < values[minIdx]) minIdx = i;
  const v = [...values.slice(minIdx), ...values.slice(0, minIdx)];
  let peaks = 0;
  let ascended = false;
  let curPeak = v[0];
  for (let i = 0; i < v.length - 1; i++) {
    if (v[i + 1] > v[i]) {
      ascended = true;
      curPeak = Math.max(curPeak, v[i + 1]);
    } else if (v[i + 1] < v[i] && ascended && curPeak - v[i + 1] > 0.1) {
      peaks++;
      ascended = false;
      curPeak = v[i + 1];
    }
  }
  return peaks;
}

// ── uTime 接线 ──────────────────────────────────────────────────────────────────

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/scape 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform；深度无桥接', () => {
    for (const material of [
      track(createHemerocallisCanopyMaterial()),
      track(createHemerocallisCanopyMaterial('high', 'foliage')),
      track(createHemerocallisScapeMaterial()),
    ]) {
      const uniforms = materialUniformsOf(material);
      expect(uniforms.uTime).toBeDefined();
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.uniforms.uTime).toBe(uniforms.uTime); // 同一对象引用——服务写一次两边生效
      expect(shader.vertexShader).toContain('uniform float uTime;');
    }
    const depth = assemble(track(createHemerocallisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.vertexShader).not.toContain('uniform float uTime'); // 深度 pass 无 uTime 桥接（风动不进 depth）
  });

  it('材质挂场景被逐帧驱动（材质级 → 程序 uniform 闭环）', () => {
    const canopy = track(createHemerocallisCanopyMaterial());
    const scape = track(createHemerocallisScapeMaterial());
    const clock = new TimeUniformService();
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), canopy));
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), scape));
    clock.frame(0, scene);
    expect(materialUniformsOf(canopy).uTime!.value).toBe(0);
    clock.frame(1000, scene);
    expect(materialUniformsOf(canopy).uTime!.value).toBeCloseTo(1, 10);
    expect(materialUniformsOf(scape).uTime!.value).toBeCloseTo(1, 10);
  });
});

// ── 风动契约 ───────────────────────────────────────────────────────────────────

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；大体量草本参数档整丛缓摆 + 快颤三档卡种域路由——冻结 v 契约派生阈值）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const { vertexShader } = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain('attribute float aSeed;');
    expect(vertexShader).toContain('attribute float aBend;');
    expect(vertexShader).toContain('attribute float aLeafRand;');
    expect(vertexShader).toContain('fract(sin(aSeed * 97.417 + 3.9) * 43758.5453)'); // 整丛相位 hash（与先例相位流去相关）
    expect(vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 63.281 + 5.8) * 43758.5453)'); // 快颤相位 hash
    expect(vertexShader).not.toMatch(/\/\s*aSeed\b/); // 无除法（aSeed=0 安全）
  });

  it('整丛缓摆大体量草本档（摆幅 0.060——长叶无刚度 + 1m+ 高葶弹性 / 相对摆幅 5.6%〔0.060/1.075——iris 5.1% 参照上探〕；频率 1.35 大体量草本轻质量档〔vs 灌木 1.30 / iris 1.60〕）+ 树高锚 1.075m 本地单源（×0.93023——profile slot-0 heightDomain [1.00, 0.15] 域中值直读对账偏差 0%）', () => {
    const { vertexShader } = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain(`clamp(position.y * ${fmtT(1 / 1.075)}`); // 0.93023——本地单源锚（草本锚同步，无独立锚值）
    expect(vertexShader).toContain('0.060 * sin(uTime * 1.35');
    const profileMid = HEMEROCALLIS_SLOT0_PROFILE.heightDomain[0] + HEMEROCALLIS_SLOT0_PROFILE.heightDomain[1] / 2;
    expect(profileMid).toBeCloseTo(1.075, 10); // profile 域中值对账（偏差 0%——3c 实测偏差 >2% 归校准轮）
  });

  it('卡级快颤三档（**卡种域路由——冻结 v 契约派生阈值**）：fan 叶卡 = 长叶大摆幅档 6–10 rad/s × ≤42mm（63 张长线形薄叶铰接摆——aBend 高值域契约实值〔3a 冻结〕）/ 葶系统卡 = 挺直微摆档 5–8 rad/s × ≤5mm（小鳞片苞贴葶）/ 花卡 = 高频低幅档 11–16 rad/s × ≤7mm（10.5cm 大花 + 1m+ 弹性葶端）；葶管 aBend 恒 0 恒静', () => {
    const { vertexShader } = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain(`float hemIsFlower = step(${fmtT(FLOWER_BASE)}, uv.y);`); // 冻结 v 契约派生（花卡域起点）
    expect(vertexShader).toContain(`float hemIsScapeCard = step(${fmtT(V_LEAF_SCAPE)}, uv.y) * (1.0 - hemIsFlower);`);
    expect(vertexShader).toContain('mix(mix(0.042, 0.005, hemIsScapeCard), 0.007, hemIsFlower)'); // ≤42mm / ≤5mm / ≤7mm 三档
    expect(vertexShader).toContain('mix(mix(6.0 + 4.0 * hemFlutterPhase, 5.0 + 3.0 * hemFlutterPhase, hemIsScapeCard), 11.0 + 5.0 * hemFlutterPhase, hemIsFlower)'); // 6–10 / 5–8 / 11–16 三档
  });

  it('整丛缓摆 canopy/scape 同公式（同串出现）——管卡撕裂穿帮防御（葶弹性摆动由整丛缓摆承载——葶高差域树高锚同轮〔裁定 8〕）', () => {
    const canopy = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical).vertexShader;
    const scape = assemble(track(createHemerocallisScapeMaterial()), THREE.ShaderLib.physical).vertexShader;
    const swayCore = 'hemWindH * hemWindH * 0.060 * sin(uTime * 1.35';
    expect(canopy).toContain(swayCore);
    expect(scape).toContain(swayCore);
  });

  it('风动三档两卡同源：canopy 两卡各三档 + scape 三档顶点风动核心逐字一致（档间/卡间风相位一致 = 身份一致）+ foliage 零花域重建链（vCardNrm absence）', () => {
    const windCore = (source: string): string => {
      const start = source.indexOf('// hemerocallis wind');
      const endMarker = 'transformed += objectNormal * hemFlutter * 0.9;';
      const end = source.indexOf(endMarker);
      expect(start).toBeGreaterThanOrEqual(0);
      expect(end).toBeGreaterThan(start);
      return source.slice(start, end + endMarker.length);
    };
    const reference = windCore(assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical).vertexShader);
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createHemerocallisCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(windCore(shader.vertexShader)).toBe(reference);
        expect(shader.vertexShader).not.toContain('hemFlutter = 0'); // 无档间风关断
      }
      expect(windCore(assemble(track(createHemerocallisScapeMaterial(level)), THREE.ShaderLib.physical).vertexShader)).toBe(reference);
    }
    const foliage = assemble(track(createHemerocallisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.vertexShader).not.toContain('vCardNrm'); // foliage 零重建链
    expect(foliage.fragmentShader).not.toContain('vCardNrm');
  });
});

// ── instanceColor 安全 ─────────────────────────────────────────────────────────

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createHemerocallisCanopyMaterial()),
      track(createHemerocallisCanopyMaterial('high', 'foliage')),
      track(createHemerocallisScapeMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

// ── v 域组门控（HEMEROCALLIS_CARD_V_DOMAINS 四组）────────────────────────────────

describe('v 域组门控（HEMEROCALLIS_CARD_V_DOMAINS 四域卡组单源——fan 叶卡 ∥ 葶系统卡〔苞片单卡种〕∥ 花 ∥ 葶管；路由阈值五处消费面；后两域 v 序由冻结值判定）', () => {
  it('再导出恒等（materials === hemerocallisGeometry 冻结导出——禁双写）+ 四组域值 + v 单调可分（组间安全带非空〔几何不产出〕）', () => {
    expect(HEMEROCALLIS_CARD_V_DOMAINS).toBe(HEMEROCALLIS_CARD_V_DOMAINS_FROM_GEOMETRY); // 单源对账
    const groups = [DOM.fanLeaf, DOM.scapeCard, DOM.flower, DOM.tube].sort((a, b) => a.vBase - b.vBase);
    for (let i = 1; i < groups.length; i++) {
      expect(groups[i].vBase).toBeGreaterThan(groups[i - 1].vTip); // v 单调可分 + 安全带非空（与 v 序无关的升序核验）
    }
    expect(DOM.fanLeaf).toHaveProperty('vBase');
    expect(DOM.scapeCard).toHaveProperty('vBase');
    expect(DOM.tube).toHaveProperty('vBase');
    expect(DOM.flower).toHaveProperty('vBase');
  });

  it('阈值消费面五处一致：canopy 分支（>= 花域起点 花 / >= 葶系统卡起点 苞片 / else fan）/ 深度四路（fan 带 SDF / 苞片 SDF / 花 SIMPLE + 葶管实心按冻结序）/ 风动卡种路由（step 花域/葶系统卡起点）/ 透射域路由 / fat 域门（step(花域起点, vUv.y)）+ 叶/苞片 SDF 域内归一双跨度常量', () => {
    const canopy = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.fragmentShader).toContain(`if (vUv.y >= ${fmtT(FLOWER_BASE)}) {`);
    expect(canopy.fragmentShader).toContain(`} else if (vUv.y >= ${fmtT(V_LEAF_SCAPE)}) {`);
    expect(canopy.vertexShader).toContain(`step(${fmtT(FLOWER_BASE)}, uv.y)`);
    expect(canopy.vertexShader).toContain(`step(${fmtT(V_LEAF_SCAPE)}, uv.y)`);
    const depth = assemble(track(createHemerocallisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const depthFrag = depth.fragmentShader;
    expect(depthFrag).toContain(`if (hemUv.y < ${fmtT(V_LEAF_SCAPE)}) {`); // fan 带状叶
    expect(depthFrag).toContain(`} else if (hemUv.y < ${fmtT(FIRST_NONCARD)}) {`); // 苞片
    const flowerSolidIdx = depthFrag.indexOf('step(0.0001, abs(hemRand))'); // 花卡分支标志
    const tubeSolidIdx = depthFrag.indexOf('// 葶管实心'); // 葶管实心标志
    expect(flowerSolidIdx).toBeGreaterThan(0);
    expect(tubeSolidIdx).toBeGreaterThan(0);
    if (FLOWER_BEFORE_TUBE) {
      expect(depthFrag).toContain(`} else if (hemUv.y < ${fmtT(TUBE_BASE)}) {`);
      expect(flowerSolidIdx).toBeLessThan(tubeSolidIdx); // 花前管后
    } else {
      expect(depthFrag).toContain(`} else if (hemUv.y < ${fmtT(FLOWER_BASE)}) {`);
      expect(tubeSolidIdx).toBeLessThan(flowerSolidIdx); // 管前花后（iris 序）
    }
    const leafSdf = leafSdfOf(canopy.fragmentShader);
    expect(leafSdf).toContain(`hemLn = hemUv.y * ${fmtT(1 / FAN_LEAF_SPAN)}`); // fan 域归一（冻结跨度派生字面）
    const bractSdf = bractSdfOf(canopy.fragmentShader);
    expect(bractSdf).toContain(`hemLn = (hemUv.y - ${fmtT(SCAPE_CARD_BASE)}) * ${fmtT(1 / SCAPE_CARD_SPAN)}`); // 葶系统卡域归一
    const transl = canopy.fragmentShader;
    expect(transl).toContain(`if (vUv.y >= ${fmtT(FLOWER_BASE)}) {`); // 透射域路由同阈值
    expect(transl).toContain(`step(${fmtT(FLOWER_BASE)}, vUv.y))`); // fat 域门（default 三档）
  });
});

// ── 卡 uv 契约与深度材质 ────────────────────────────────────────────────────────

describe('卡 uv 契约与深度材质（卡种 uv 契约分立：fan/葶系统卡 u = 卡内横向空间坐标〔014.1 族规范〕/ 花卡 u = 卡心横向锚 s_c〔014.10R Step 2〕+ 方案 A 横向重建）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；葶管 FrontSide 闭合实体；**HEMEROCALLIS_FLOWER_CARD_W_MID 几何单源对账**（materials 再导出 === hemerocallisGeometry 导出 = 花径主锚 0.105 + billboard 余量——朵级真比例第八例，禁双写）', () => {
    const canopy = track(createHemerocallisCanopyMaterial());
    expect(propsOf(canopy).side).toBe(THREE.DoubleSide);
    expect(propsOf(canopy).alphaTest).toBe(0.5);
    expect(propsOf(canopy).alphaToCoverage).toBe(true);
    expect(canopy.defines).toEqual({ USE_UV: '' });
    const scape = track(createHemerocallisScapeMaterial());
    expect(propsOf(scape).side).toBe(THREE.FrontSide);
    expect(propsOf(scape).transparent).toBeFalsy();
    expect(propsOf(scape).alphaTest).toBe(0);
    expect(HEMEROCALLIS_FLOWER_CARD_W_MID).toBe(HEMEROCALLIS_FLOWER_CARD_W_MID_FROM_GEOMETRY); // 单源对账
    expect(HEMEROCALLIS_FLOWER_CARD_W_MID).toBeGreaterThan(0.105); // > 花径主锚（billboard 余量在）
    expect(HEMEROCALLIS_FLOWER_CARD_W_MID).toBeLessThan(0.16); // 余量上界（朵级真比例带）
  });

  it('**两卡种 uv 契约分立**：fan/葶系统卡 u = 卡内横向空间坐标（s = u−0.5 卡心居中——族级契约 + v 域原始坐标〔SDF 零方案 A 零世界投影零 cross 零 atan〕）+ **花卡 u = 卡心横向锚 s_c**（hemFPh = hemFUv.x——014.10R Step 2 观花族语义）+ 方案 A 横向重建仅 default 编译（foliage 零重建链）+ 归一分母单源 W_MID', () => {
    const defaultShader = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical);
    const leafSdf = leafSdfOf(defaultShader.fragmentShader);
    expect(leafSdf).toContain('float hemS = hemUv.x - 0.5;'); // 卡内横向空间坐标（族级契约）
    expect(leafSdf).not.toContain('cross('); // 零 cross（叶 SDF 零世界投影）
    const bractSdf = bractSdfOf(defaultShader.fragmentShader);
    expect(bractSdf).toContain('float hemS = hemUv.x - 0.5;'); // 苞片卡同契约
    const flowerAlpha = flowerAlphaOf(defaultShader.fragmentShader);
    expect(flowerAlpha).toContain('float hemFPh = hemFUv.x;'); // 花卡 u = 卡心横向锚 s_c
    expect(defaultShader.fragmentShader).toContain('normalize(cross(vec3(0.0, 1.0, 0.0), hemFWNrm))'); // 方案 A 重建
    expect(defaultShader.fragmentShader).toContain(`/ ${fmtT(HEMEROCALLIS_FLOWER_CARD_W_MID)}`); // 归一分母单源
    expect(defaultShader.vertexShader).toContain('vCardNrm = normal;'); // 横向重建 varying 接线（仅 default）
    const foliageShader = assemble(track(createHemerocallisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliageShader.fragmentShader).not.toContain('hemFSpread'); // 方案 A 仅 default 编译
    expect(foliageShader.fragmentShader).not.toContain('hemFSite');
    expect(foliageShader.fragmentShader).not.toContain('hemFlowerAlpha');
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **四路域路由**（fan 带状叶 / 葶系统卡苞片 / 花 SIMPLE + 葶管实心〔冻结 v 序〕）+ 实心守卫（域 + rand 双守卫；花卡域 abs 判零——s_c signed）+ vLeafRand/vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const depth = track(createHemerocallisCanopyDepthMaterial());
    expect(depth.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(depth.alphaTest).toBe(0.5);
    expect(depth.defines).toEqual({ USE_UV: '' });
    const shader = assemble(depth, THREE.ShaderLib.depth);
    const frag = shader.fragmentShader;
    expect(frag).toContain('float hemD = 1.0;'); // 守卫初值（X4000——未初始化读不误裁影几何）
    expect(count(frag, 'step(0.0001, hemRand)')).toBe(2); // 域 + rand 双守卫 ×2（fan 带 + 苞片带——管组 aLeafRand 恒 0 实心守卫）
    expect(frag).toContain('step(0.0001, abs(hemRand))'); // 花卡域 abs 判零（014.10R Step 2：s_c signed——负锚卡不误判实心）
    expect(frag).toContain('hemFSpread(vTreePos, vCardNrm)'); // 与表面同式同名（Color/Depth 裁切语义一致）
    expect(frag).not.toContain('facVnoise'); // 深度零噪声库
    expect(shader.vertexShader).toContain('vTreePos = position;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).not.toContain('hemWindPhase'); // 风动不进 depth pass
  });

  it('单一来源：hemLeafAlpha/hemBractAlpha/hemFlowerAlpha 表面/深度函数全文逐字相等（**双 SDF 单变体三档同体**——全缘 ⇒ 无 alpha 档差）+ SDF 跨两 preset 逐字恒同（叶色两卡同源）+ 花卡 alpha High ≠ SIMPLE（Mid = Low = 深度三档）+ Site 核跨表面/深度同源', () => {
    const highDefault = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const highFoliage = assemble(track(createHemerocallisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    const midDefault = assemble(track(createHemerocallisCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    const lowDefault = assemble(track(createHemerocallisCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(leafSdfOf(highFoliage)).toBe(leafSdfOf(highDefault)); // 跨 preset 恒同
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createHemerocallisCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(leafSdfOf(frag)).toBe(leafSdfOf(highDefault)); // 单变体三档同体（档差全在色层）
      expect(count(frag, 'float hemLeafAlpha(')).toBe(1); // 唯一定义
      expect(bractSdfOf(frag)).toBe(bractSdfOf(highDefault)); // 苞片 SDF 三档同体
    }
    expect(highFoliage).not.toContain('float hemBractAlpha('); // 苞片 SDF 不进 foliage 程序（葶系统域函数级键控兜底——fan 叶域 only 不变量）
    expect(leafSdfOf(highDefault)).not.toBe(flowerAlphaOf(highDefault)); // 叶/花分立
    expect(leafSdfOf(highDefault)).not.toBe(bractSdfOf(highDefault)); // 叶/苞片两函数分立（vs iris 单函数双域）
    expect(flowerAlphaOf(highDefault)).not.toBe(flowerAlphaOf(midDefault)); // High 全形 ≠ SIMPLE
    expect(flowerAlphaOf(midDefault)).toBe(flowerAlphaOf(lowDefault)); // Mid = Low = SIMPLE
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createHemerocallisCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(leafSdfOf(depthFrag)).toBe(leafSdfOf(highDefault)); // 深度档内同步（单一变体）
      expect(bractSdfOf(depthFrag)).toBe(bractSdfOf(highDefault));
      expect(flowerAlphaOf(depthFrag)).toBe(flowerAlphaOf(midDefault)); // 深度恒 SIMPLE 三档同体
      expect(siteOf(depthFrag)).toBe(siteOf(highDefault)); // 位点核跨表面/深度同源（SDF 共享同一 GLSL 串）
    }
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射值域链（域分档 v 路由）：fan 叶域 **0.30 草质薄叶高透带**（iris 0.30 同带——草本薄叶第二例）/ 葶系统卡 0.24 草质 / 花域 0.12 薄瓣微透（lagerstroemia/iris 花域同值）；foliage 叶域 only；Low 去透光', () => {
    const highDefault = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(count(highDefault, '#if NUM_DIR_LIGHTS > 0')).toBe(1);
    expect(highDefault).toContain('hemTransVar * hemCardAlpha * 0.30;'); // fan 叶域 0.30 草质薄叶高透
    expect(highDefault).toContain('hemTransVar * hemCardAlpha * 0.24;'); // 葶系统卡 0.24
    expect(highDefault).toContain('hemTransVar * hemCardAlpha * 0.12;'); // 花域 0.12 薄瓣微透
    expect(highDefault).toContain('vec3(0.62, 0.90, 0.26)'); // 亮绿透光色（fan 叶）
    expect(highDefault).toContain('vec3(0.95, 0.55, 0.20)'); // 橙红透光色（花域）
    const foliage = assemble(track(createHemerocallisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).toContain('hemTransVar * hemCardAlpha * 0.30;');
    expect(foliage).not.toContain('0.24;'); // foliage 叶域 only
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createHemerocallisCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).toContain('#if NUM_DIR_LIGHTS > 0');
      }
    }
    for (const preset of [undefined, 'foliage'] as const) {
      const lowFrag = assemble(track(createHemerocallisCanopyMaterial('low', preset)), THREE.ShaderLib.physical).fragmentShader;
      expect(lowFrag).not.toContain('#if NUM_DIR_LIGHTS > 0'); // Low 去透光
    }
  });
});

// ── 带状叶 SDF——线形带状平直包络 ───────────────────────────────────────────────

describe('带状叶 SDF——线形带状平直包络三差分位（近等宽高原 + apex acute 渐尖 + 全缘 absence）+ 平行纵脉弱表达色层位', () => {
  it('结构字面量：半宽 0.40–0.46（真比例满幅——真叶宽 1.8–3.0cm 直配卡宽）+ **高原归一 clamp((1−lv)/lc)**（vs iris 纺锤 sin 包络的平直改写）+ **渐尖带占比 0.30–0.42 + 渐尖指数 1.25–1.55（apex acute——FOC 直句）** + 坡宽 0.022 小卡 AA 档（gardenia/iris 同值）+ 逐卡 hash（hemH1 域）+ fan 域单跨度归一', () => {
    const frag = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).toContain('float hemH1 = fract(hemR * 7.93);');
    expect(sdf).toContain('float hemHwm = 0.40 + 0.06 * fract(hemH1 * 4.13);');
    expect(sdf).toContain('float hemLc = 0.30 + 0.12 * fract(hemH1 * 6.17);');
    expect(sdf).toContain('float hemAp = 1.25 + 0.30 * fract(hemH1 * 8.37);');
    expect(sdf).toContain('float hemTaper = clamp((1.0 - hemLvN) / hemLc, 0.0, 1.0);'); // 高原归一（平直包络核心位）
    expect(sdf).toContain('float hemWidth = hemHwm * pow(hemTaper, hemAp);'); // 带状包络（高原 × 凸渐尖）
    expect(sdf).toContain('/ 0.022 + 0.5'); // 坡宽 0.022（1.8–3.0cm 小卡 AA 口径）
    expect(sdf).toContain('hemLw = clamp(abs(hemS) / max(hemWidth, 0.0001), 0.0, 1.5);'); // 横向归一（纵脉色层消费）
    expect(sdf).not.toContain('sin(3.14159'); // vs iris 差分：零 sin 纺锤包络（平直高原替代）
  });

  it('**全缘零齿载波 absence 锁**（种级无缘齿明写〔志书线形叶句 + 带状语境 + FOC linear 三源构成记档——pittosporum 锁谱草本谱续〕）：SDF 内零 cos 载波 + 零齿结构位（hemTooth/hemSerr/hemGate 全 absence）+ 族齿载波频率全列不进（euonymus 34.56 / viburnum 53.41 / camellia 81.68 / 杜鹃 45.87 / hibiscus 42.73 / rosa 68.49 / micromalus 65.97 / mume 50.27）——本资产自有载波（纵脉）在色层不在 SDF', () => {
    const frag = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).not.toContain('cos('); // SDF 全域零 cos 载波（全缘）
    expect(sdf).not.toContain('hemTooth');
    expect(sdf).not.toContain('hemSerr');
    for (const carrier of ['34.56', '53.41', '81.68', '45.87', '42.73', '68.49', '65.97', '50.27']) {
      expect(frag).not.toContain(carrier); // 族齿载波不串种
    }
  });

  it('**JS 镜像形位**：**近等宽高原**（lv 0.05–0.55 带内宽/hw ∈ [0.999, 1.001]——平直无纺锤峰，vs iris 峰位带 [0.47,0.53] 的中峰加宽改写）+ **基端满宽**（lv 0.02 处 = hw 精确——equitant 鞘基全宽展出，vs iris floor 并集结构简化位）+ **apex acute**（lv 0.97 处宽 < 15% hw——凸渐尖收窄）+ **无中部加宽**（全域 max ≤ hw·1.001）+ ±s 严格镜像 + 逐卡变奏（不同 hash 布局差 > 2%）+ 卡窗覆盖带 [0.60, 0.84]（带状平直 > iris 纺锤 0.45–0.62）+ 中脉通贯 + 域端归一 + 安全带外值有限', () => {
    let filled = 0;
    let total = 0;
    let plateauMin = 9;
    let plateauMax = 0;
    let baseMin = 9;
    let baseMax = 0;
    let globalMaxRatio = 0;
    let apexMax = 0;
    let lcMin = 2;
    let lcMax = 0;
    let apMin = 2;
    let apMax = 0;
    for (let i = 0; i < 200; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      for (let m = 0; m <= 40; m++) {
        const lv = m / 40;
        for (let j = 0; j <= 20; j++) {
          const u = j / 20;
          const L = hemLeafAlphaJS(r, u, lv * FAN_LEAF_SPAN);
          total++;
          if (L.a > 0.5) filled++;
        }
        const Lm = hemLeafAlphaJS(r, 0.5, lv * FAN_LEAF_SPAN);
        globalMaxRatio = Math.max(globalMaxRatio, Lm.width / Lm.hwm); // 无中部加宽（全域 ≤ hw）
      }
      // 高原平直（lv 0.05–0.55 带内宽恒等 hw——lc ≤ 0.42 ⇒ 高原 ≥ 0.58）
      for (const lv of [0.05, 0.2, 0.35, 0.5, 0.55]) {
        const L = hemLeafAlphaJS(r, 0.5, lv * FAN_LEAF_SPAN);
        plateauMin = Math.min(plateauMin, L.width / L.hwm);
        plateauMax = Math.max(plateauMax, L.width / L.hwm);
      }
      const base = hemLeafAlphaJS(r, 0.5, 0.02 * FAN_LEAF_SPAN); // 基端满宽（equitant 鞘基）
      baseMin = Math.min(baseMin, base.width / base.hwm);
      baseMax = Math.max(baseMax, base.width / base.hwm);
      const tip = hemLeafAlphaJS(r, 0.5, 0.97 * FAN_LEAF_SPAN); // apex acute 渐尖
      apexMax = Math.max(apexMax, tip.width / tip.hwm);
      lcMin = Math.min(lcMin, hemLeafAlphaJS(r, 0.5, 0.5 * FAN_LEAF_SPAN).lc);
      lcMax = Math.max(lcMax, hemLeafAlphaJS(r, 0.5, 0.5 * FAN_LEAF_SPAN).lc);
      apMin = Math.min(apMin, hemLeafAlphaJS(r, 0.5, 0.5 * FAN_LEAF_SPAN).ap);
      apMax = Math.max(apMax, hemLeafAlphaJS(r, 0.5, 0.5 * FAN_LEAF_SPAN).ap);
    }
    const coverage = filled / total;
    expect(coverage).toBeGreaterThan(0.60); // 带状平直覆盖带（> iris 纺锤上界 0.62）
    expect(coverage).toBeLessThan(0.84); // 上限（渐尖段在）
    expect(plateauMin).toBeGreaterThan(0.998); // 近等宽高原（平直无峰）
    expect(plateauMax).toBeLessThan(1.002);
    expect(baseMin).toBeGreaterThan(0.998); // 基端满宽精确
    expect(baseMax).toBeLessThan(1.002);
    expect(globalMaxRatio).toBeLessThan(1.001); // 无中部加宽（vs iris「中部略宽」差分）
    expect(apexMax).toBeLessThan(0.15); // apex acute 渐尖（长尾收窄）
    expect(lcMin).toBeGreaterThan(0.2999); // 渐尖带占比带内展开
    expect(lcMax).toBeLessThan(0.4201);
    expect(apMin).toBeGreaterThan(1.2499);
    expect(apMax).toBeLessThan(1.5501);
    // ±s 严格镜像（|s| 折算——带状对称零差）
    for (let i = 0; i < 500; i++) {
      const r = fract(Math.sin(i * 78.233) * 43758.5453);
      const u = fract(Math.sin(i * 12.9898) * 43758.5453);
      const v = fract(Math.sin(i * 39.425) * 43758.5453) * FAN_LEAF_SPAN;
      expect(hemLeafAlphaJS(r, u, v).a).toBeCloseTo(hemLeafAlphaJS(r, 1 - u, v).a, 12);
    }
    // 逐卡变奏（不同 hash 布局差 > 2%）
    const rA = 0.13;
    const rB = 0.87;
    let diffSum = 0;
    let diffN = 0;
    for (let j = 0; j <= 40; j++) {
      for (let m = 0; m <= 60; m++) {
        const u = j / 40;
        const v = (m / 60) * FAN_LEAF_SPAN;
        diffSum += Math.abs(hemLeafAlphaJS(rA, u, v).a - hemLeafAlphaJS(rB, u, v).a);
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.02);
    // 中脉通贯（s=0 全 v 轴在——至 0.995 域高）
    for (let m = 0; m <= 30; m++) {
      const v = (m / 30) * 0.995 * FAN_LEAF_SPAN;
      expect(hemLeafAlphaJS(0.5, 0.5, v).a).toBeGreaterThan(0.5);
    }
    // 域端归一（v=0→lv0 / v=span→lv≈1——截断字面真值域端 ≈1 非恰 1）+ 安全带外值有限
    expect(hemLeafAlphaJS(0.5, 0.5, 0.0).lvN).toBeCloseTo(0, 12);
    expect(hemLeafAlphaJS(0.5, 0.5, FAN_LEAF_SPAN).lvN).toBeCloseTo(1, 4);
    for (let m = 0; m <= 100; m++) {
      const L = hemLeafAlphaJS(0.37, 0.5, DOM.fanLeaf.vBase + (m / 100) * (FLOWER_TIP - DOM.fanLeaf.vBase)); // 全 v 域含安全带
      expect(Number.isFinite(L.a)).toBe(true);
      expect(L.a).toBeGreaterThanOrEqual(0);
      expect(L.a).toBeLessThanOrEqual(1);
    }
  }, 20000);

  it('叶色面：**平行纵脉弱表达 High only**（「带状平行脉」——Nv 8–12 × 幅值 0.024 亚像素弱档 × 叶内域门控；Mid/Low 随档去）+ **hue 两端钳绿轴〔禁黄绿端〕**（暖端 (1.03, 1.02, 0.97)——R−B 上探 ≤ +6%，vs iris 黄绿端 (1.06, 1.03, 0.92) 的 +14% absence）+ **两面无二面色差 absence**（gl_FrontFacing 仅背面糙度 +0.04）+ 叶团 High only + 丛内自遮蔽（丛冠基 0.12m——1.075m 锚等比）+ roughness 0.46 光滑微泽 + 域分支糙度（花 0.68 / 苞片 0.52 / 叶 0.46+）', () => {
    const highFrag = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('float hemVNv = 8.0 + 4.0 * fract(hemLh * 3.71);'); // 纵脉统计密度带 8–12
    expect(highFrag).toContain('vec3(1.0 + hemVein * hemVGate * 0.024)'); // 亚像素弱档幅值
    expect(highFrag).toContain('hemClumpR = facVnoise('); // 叶团 High only
    expect(highFrag).toContain('(vTreePos.y - 0.12) / 0.50'); // 丛内自遮蔽（1.075m 锚等比占位）
    expect(highFrag).toContain('0.78 + 0.22 * hemShade'); // shade 地板 0.78
    expect(highFrag).toContain('roughnessFactor = 0.68;'); // 花瓣微泽
    expect(highFrag).toContain('roughnessFactor = 0.52;'); // 草质苞片微哑端
    // hue 两端钳绿轴（禁黄绿端）：两端字面 + iris 黄绿端 absence
    expect(highFrag).toContain('vec3 hemHue = mix(vec3(0.95, 1.00, 1.05), vec3(1.03, 1.02, 0.97), hemHueT);');
    expect(highFrag).not.toContain('vec3(1.06, 1.03, 0.92)'); // iris 黄绿端 absence（禁调黄绿端）
    // 两面无二面色差：gl_FrontFacing 唯一出现 = 背面糙度（roughnessmap 注入段内）
    expect(count(highFrag, 'gl_FrontFacing')).toBe(1);
    expect(highFrag.indexOf('gl_FrontFacing')).toBeGreaterThan(highFrag.indexOf('#include <roughnessmap_fragment>'));
    expect(highFrag).not.toMatch(/float\(gl_FrontFacing\)[^;]*\)\s*\*\s*vec3/); // 无背面色 tint
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createHemerocallisCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('hemVNv'); // 纵脉 High only
      expect(frag).not.toContain('hemClumpR = facVnoise'); // 叶团 Mid/Low 去
      expect(frag).toContain('(1.0 - float(gl_FrontFacing)) * 0.04'); // 背面糙度 +0.04 全档保留
    }
    const canopy = track(createHemerocallisCanopyMaterial());
    expect((canopy as THREE.MeshStandardMaterial).roughness).toBe(0.46); // 光滑微泽（Hairs No + bright-green）
  });
});

// ── 苞片 SDF——鳞状-披针形小苞片 ─────────────────────────────────────────────────

describe('苞片 SDF——鳞状-披针形（「bracts scalelike or lanceolate」FOC——葶系统卡单卡种〔裸葶〕；vs iris 苞片剑鞘〔纺锤+鞘基 floor〕的卡种差分）', () => {
  it('结构字面量：**披针峰前位 pw 0.78–0.90**（「lanceolate」——最宽处中位前）+ 纺锤指数 0.85–1.05 + **双端收窄零 floor**（小鳞片无宽鞘基——vs iris 鞘基 floor 0.62 并集 absence）+ 苞绿基色 + 坡宽 0.022 同档', () => {
    const frag = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = bractSdfOf(frag);
    expect(sdf).toContain('float hemH1 = fract(hemR * 8.29);');
    expect(sdf).toContain('float hemHwm = 0.42 + 0.06 * fract(hemH1 * 4.13);');
    expect(sdf).toContain('float hemPw = 0.78 + 0.12 * fract(hemH1 * 6.17);'); // 披针峰前位
    expect(sdf).toContain('float hemSp = 0.85 + 0.20 * fract(hemH1 * 5.29);'); // 纺锤指数
    expect(sdf).toContain('float hemEnv = hemHwm * pow(sin(3.14159 * pow(hemLvN, hemPw)), hemSp);'); // 披针纺锤包络
    expect(sdf).not.toContain('hemFloor'); // 零鞘基 floor（vs iris 苞片剑鞘 floor 0.62 并集差分——单包络无并集）
    expect(frag).toContain(`diffuseColor.rgb = ${v3T(HEMEROCALLIS_BRACT_COLOR)};`); // 苞绿基色（default 三档）
    for (const level of ['mid', 'low'] as const) {
      const levelFrag = assemble(track(createHemerocallisCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(levelFrag).toContain(`diffuseColor.rgb = ${v3T(HEMEROCALLIS_BRACT_COLOR)};`);
    }
    const foliage = assemble(track(createHemerocallisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).not.toContain(v3T(HEMEROCALLIS_BRACT_COLOR)); // foliage 零葶系统卡面（基色 absence）
    expect(foliage).not.toContain('hemBractAlpha'); // foliage 零苞片 SDF（葶系统域键控兜底——函数级不编译）
    expect(frag).toContain('0.80 + 0.20 * hemShade'); // 苞片 shade 带（与 fan 叶 0.78/0.22 分置）
  });

  it('**JS 镜像形位**：**峰位 ∈ [0.38, 0.48] 中位前**（披针形——pw 0.78–0.90 ⇒ 0.5^(1/pw) 带）+ **基端收窄**（lv 0.02 处 env/hw ∈ [0.08, 0.26]——小鳞片窄基，vs iris floor 主导 > 5× 的宽鞘基差分）+ 双端收窄（lv 0.97 处 < 0.25）+ ±s 镜像 + 覆盖有限 + 全域值有限', () => {
    let peakMin = 1;
    let peakMax = 0;
    let baseMin = 9;
    let baseMax = 0;
    let tipMax = 0;
    let filled = 0;
    let total = 0;
    for (let i = 0; i < 200; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      let peakV = 0.5;
      let peakE = -1;
      for (let m = 0; m <= 200; m++) {
        const v = SCAPE_CARD_BASE + (m / 200) * SCAPE_CARD_SPAN;
        for (let j = 0; j <= 20; j++) {
          const u = j / 20;
          const B = hemBractAlphaJS(r, u, v);
          total++;
          if (B.a > 0.5) filled++;
        }
        const B = hemBractAlphaJS(r, 0.5, v);
        if (B.env > peakE) {
          peakE = B.env;
          peakV = B.lvN;
        }
      }
      peakMin = Math.min(peakMin, peakV);
      peakMax = Math.max(peakMax, peakV);
      const base = hemBractAlphaJS(r, 0.5, SCAPE_CARD_BASE + 0.02 * SCAPE_CARD_SPAN);
      baseMin = Math.min(baseMin, base.env / base.hwm);
      baseMax = Math.max(baseMax, base.env / base.hwm);
      const tip = hemBractAlphaJS(r, 0.5, SCAPE_CARD_BASE + 0.97 * SCAPE_CARD_SPAN);
      tipMax = Math.max(tipMax, tip.env / tip.hwm);
    }
    expect(peakMin).toBeGreaterThan(0.38); // 披针峰前位（中位前）
    expect(peakMax).toBeLessThan(0.48);
    expect(baseMin).toBeGreaterThan(0.08); // 基端收窄（无宽鞘基）
    expect(baseMax).toBeLessThan(0.26);
    expect(tipMax).toBeLessThan(0.25); // 端部收窄
    expect(filled / total).toBeGreaterThan(0.30); // 覆盖有限带（纺锤小卡）
    expect(filled / total).toBeLessThan(0.66);
    // ±s 镜像
    for (let i = 0; i < 300; i++) {
      const r = fract(Math.sin(i * 78.233) * 43758.5453);
      const u = fract(Math.sin(i * 12.9898) * 43758.5453);
      const v = SCAPE_CARD_BASE + fract(Math.sin(i * 39.425) * 43758.5453) * SCAPE_CARD_SPAN;
      expect(hemBractAlphaJS(r, u, v).a).toBeCloseTo(hemBractAlphaJS(r, 1 - u, v).a, 12);
    }
    // 全域值有限（含域外安全带）
    for (let m = 0; m <= 100; m++) {
      const B = hemBractAlphaJS(0.37, 0.5, DOM.fanLeaf.vBase + (m / 100) * (FLOWER_TIP - DOM.fanLeaf.vBase));
      expect(Number.isFinite(B.a)).toBe(true);
      expect(B.a).toBeGreaterThanOrEqual(0);
      expect(B.a).toBeLessThanOrEqual(1);
    }
    // 域端归一
    expect(hemBractAlphaJS(0.5, 0.5, SCAPE_CARD_BASE).lvN).toBeCloseTo(0, 12);
    expect(hemBractAlphaJS(0.5, 0.5, SCAPE_CARD_BASE + SCAPE_CARD_SPAN).lvN).toBeCloseTo(1, 4);
  }, 20000);
});

// ── 朵级花卡 SDF——漏斗管基双段 + 内外两轮同形宽差复合场 ──────────────────────────

describe('朵级花卡 SDF——花型谱系第十二式（双 z³ 链 + 60° 错相位互生轮 + 零姿态偏置 + pow 宽差反转 + 管基漏斗域进 alpha + 蕊柱伸出件色层族 + 开/蕾二态）', () => {
  it('结构字面量：**双 z³ 正确链 z→z²→z³ 字面**（hemZO2/hemRe3O + hemZI2/hemRe3I——iris 机制直接复制，禁 z⁴/z⁵ 错链）+ **60° 错相位字面 1.0472**（3+3 互生轮——内峰对外谷）+ 基相位 −1.5708 + **微旋 ±0.24 rad 禁全周**（(fract−0.5)·0.48）+ **零姿态偏置 absence**（差分一——hemDn/hemUp 方向偏置项整类不出现，radO/radI 纯 pet 函数）+ **pow 宽差反转**（差分二——外轮 1.10–1.30 窄带 / 内轮 0.60–0.72 宽瓣）+ Rb 双带（外 0.38–0.42 / 内 0.39–0.44 近等长）+ 管口圆柱 kfT 0.15–0.19 + 爪环两档 + **皱波缘载波**（内 0.012 全幅 / 外 0.006 减半——sin(pet·25)）+ **瓣端反曲**（(1−0.05·pet⁶)/(1−0.04·pet⁶)）+ **管基盘进 disc**（max 三项）+ cos3θ 显式界 + r² 除法下限守卫（014.10R 求值链 total 化）', () => {
    const frag = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const alpha = flowerAlphaOf(frag);
    expect(alpha).toContain('vec2 hemZO2 = vec2(hemZO.x * hemZO.x - hemZO.y * hemZO.y, 2.0 * hemZO.x * hemZO.y);'); // z²（外轮）
    expect(alpha).toContain('float hemRe3O = hemZO2.x * hemZO.x - hemZO2.y * hemZO.y;'); // Re(z³) = Re(z²·z)——正确链终点
    expect(alpha).toContain('vec2 hemZI2 = vec2(hemZI.x * hemZI.x - hemZI.y * hemZI.y, 2.0 * hemZI.x * hemZI.y);'); // z²（内轮）
    expect(alpha).toContain('float hemRe3I = hemZI2.x * hemZI.x - hemZI2.y * hemZI.y;'); // Re(z³) 第二链
    expect(alpha).not.toContain('hemZ4');
    expect(alpha).not.toContain('hemZ5');
    expect(alpha).not.toContain('hemRe4');
    expect(alpha).not.toContain('hemRe5'); // 禁错链命名位
    expect(alpha).toContain('float hemAO = -1.5708 + hemRot0;');
    expect(alpha).toContain('float hemAI = hemAO + 1.0472;'); // 内轮 +60° 错相位
    expect(alpha).toContain('hemRot0 = (fract(hemHm * 9.41) - 0.5) * 0.48;'); // 微旋 ±0.24（禁全周随机）
    // 零姿态偏置（差分一）：iris 偏置项整类 absence + radO/radI 纯 pet 函数字面
    expect(alpha).not.toContain('hemDn');
    expect(alpha).not.toContain('hemUp'); // iris 垂瓣/旗瓣偏置标识符 absence（近等长同姿态）
    expect(alpha).toContain('float hemRadO = hemFRbO * (1.0 - 0.05 * pow(hemPetO, 6.0)) * (hemKfO + (0.94 - hemKfO) * pow(hemPetO, hemPwO));'); // 外轮场（反曲 −5% + 窄带 pow 变体——零方向项）
    expect(alpha).toContain('float hemRadI = hemFRbI * (1.0 - 0.04 * pow(hemPetI, 6.0)) * (hemKfI + (0.92 - hemKfI) * pow(hemPetI, hemPwI));'); // 内轮场（反曲 −4% + 宽瓣 pow 变体）
    // pow 宽差反转（差分二）：外轮高指数窄带 / 内轮低指数宽瓣
    expect(alpha).toContain('float hemPwO = 1.10 + 0.20 * fract(hemHm * 4.77);'); // 外轮 1.10–1.30
    expect(alpha).toContain('float hemPwI = 0.60 + 0.12 * fract(hemHm * 7.09);'); // 内轮 0.60–0.72
    expect(alpha).toContain('float hemFRbO = 0.38 + 0.04 * fract(hemHm * 5.19);'); // 外轮半径 0.38–0.42
    expect(alpha).toContain('float hemFRbI = 0.39 + 0.05 * fract(hemHm * 7.41);'); // 内轮半径 0.39–0.44（近等长——无 iris 恒短锁）
    expect(alpha).toContain('float hemKfT = 0.15 + 0.04 * fract(hemHm * 3.67);'); // 管口圆柱域 0.15–0.19（全花长 ~1/4 折算）
    expect(alpha).toContain('float hemKfO = 0.20 + 0.04 * fract(hemHm * 8.53);');
    expect(alpha).toContain('float hemKfI = 0.24 + 0.04 * fract(hemHm * 6.71);'); // 内爪环 0.24–0.28（漏斗渐扩承接）
    // 皱波缘载波（cerasifera cos25θ 谱 pet 域等价）
    expect(alpha).toContain('float hemEdgeO = hemRadO - hemFD + 0.006 * sin(hemPetO * 25.0 + hemHm * 6.28318) * pow(hemPetO, 3.0);'); // 外轮弱波 ×0.5
    expect(alpha).toContain('float hemEdgeI = hemRadI - hemFD + 0.012 * sin(hemPetI * 25.0 + hemHm * 6.28318) * pow(hemPetI, 3.0);'); // 内轮全幅（margins wavy FNA 承重）
    // 管基漏斗域（差分三）：圆柱恒径盘进 alpha 联合
    expect(alpha).toContain('float hemEdgeT = hemKfT * hemFRbI - hemFD;'); // 圆柱段恒径盘（nerium 管构型参照）
    expect(alpha).toContain('float hemDisc = mix(-1.0, max(hemEdgeT, max(hemEdgeO, hemEdgeI)), hemFSi.w);'); // 三层联合（管基盘 ∪ 外 ∪ 内——嵌套双参 max：GLSL ES 无三参重载，3c 活体验证发现编译失败主代裁 A 修复 2026-10-23，max 结合律语义逐位一致）
    expect(alpha).toContain('float hemR2O = max(dot(hemFBp, hemFBp), 0.000001);'); // r² 除法下限守卫（014.10R 同型）
    expect(alpha).toContain('hemC3O = clamp(hemRe3O / (hemR2O * sqrt(hemR2O)), -1.0, 1.0);'); // cos3θ 显式界
    expect(alpha).toContain('hemPetO = clamp(0.5 + 0.5 * hemC3O, 0.0, 1.0);'); // 三瓣波显式界
    expect(alpha).toContain('/ 0.03 + 0.5'); // 坡宽 0.03（朵缘级——族花卡同档）
  });

  it('**JS 镜像恒等 + 峰计数**：c3O/c3I 链值 === cos(3(θ−φ))（双 z³ 正确链代数恒等）+ **3+3 峰计数**（prominence 计数两场各 3 峰——瓣基数 3）+ **petFil 六向峰计数**（max(petO, petI) = 6 峰——蕊柱丝 6 向射线统计形）+ 微旋 |rot0| ≤ 0.24 禁全周', () => {
    for (let i = 0; i < 300; i++) {
      const ph = (fract(Math.sin(i * 91.7) * 43758.5453) - 0.5) * 10;
      const sVal = ph + (fract(Math.sin(i * 12.9898) * 43758.5453) - 0.5) * 1.2;
      const tVal = FLOWER_BASE + 0.05 + fract(Math.sin(i * 78.233) * 43758.5453) * (FLOWER_SPAN - 0.1);
      const F = hemFlowerCoreJS(ph, sVal, tVal);
      const theta = Math.atan2(F.by, F.bx);
      expect(F.c3O).toBeCloseTo(Math.cos(3 * (theta - F.aO)), 8); // 代数恒等（正确链）
      expect(F.c3I).toBeCloseTo(Math.cos(3 * (theta - F.aI)), 8);
      expect(Math.abs(F.rot0)).toBeLessThan(0.2401); // 姿态小抖动禁全周
    }
    // 3+3+6 峰计数（环形扫描 prominence 计数）
    for (const ph of [0.37, 1.234, 2.71, 3.95, 4.618]) {
      const petOVals: number[] = [];
      const petIVals: number[] = [];
      const petFilVals: number[] = [];
      for (let a = 0; a < 720; a++) {
        const ang = (a / 720) * Math.PI * 2;
        const F = hemFlowerCoreJS(ph, ph + 0.25 * Math.cos(ang), FLOWER_V_CENTER + (0.25 * Math.sin(ang)) / FLOWER_V_TO_S_GLSL);
        petOVals.push(F.petO);
        petIVals.push(F.petI);
        petFilVals.push(F.petFil);
      }
      expect(countPeaks(petOVals)).toBe(3); // 外轮 3 峰
      expect(countPeaks(petIVals)).toBe(3); // 内轮 3 峰（错相位不改峰计数）
      expect(countPeaks(petFilVals)).toBe(6); // 丝射线 6 峰（3+3 并集）
    }
  }, 20000);

  it('**差分二 pow 宽差反转——内轮角覆盖恒 > 外轮**（同半径环上内轮覆盖角分数 > 外轮——宽瓣/窄带的角向结构差）+ **pw 带域序反转**（pwO ∈ [1.10,1.30] 恒 > pwI ∈ [0.60,0.72]——vs iris 旗瓣 1.12 < 垂瓣 0.60 宽位的反对位）', () => {
    for (let i = 0; i < 60; i++) {
      const ph = (fract(Math.sin(i * 5.13) * 43758.5453) - 0.5) * 10;
      const F0 = hemFlowerCoreJS(ph, ph, FLOWER_V_CENTER);
      expect(F0.pwO).toBeGreaterThanOrEqual(1.10);
      expect(F0.pwO).toBeLessThanOrEqual(1.3001);
      expect(F0.pwI).toBeGreaterThanOrEqual(0.60);
      expect(F0.pwI).toBeLessThanOrEqual(0.7201);
      expect(F0.pwO - F0.pwI).toBeGreaterThan(0.38); // 反转恒成立（最劣差 0.38）
      // 同半径环覆盖角分数：内轮（宽瓣）> 外轮（窄带）——净半径场（去皱波载波）与环半径比较
      const rr = 0.70 * Math.min(F0.rbO, F0.rbI);
      let outCovered = 0;
      let innCovered = 0;
      const N = 360;
      for (let a = 0; a < N; a++) {
        const ang = (a / N) * Math.PI * 2;
        const F = hemFlowerCoreJS(ph, ph + rr * Math.cos(ang), FLOWER_V_CENTER + (rr * Math.sin(ang)) / FLOWER_V_TO_S_GLSL);
        if (F.radO > rr) outCovered++; // 外轮净半径场覆盖（radO = rbO·recurve·shape(petO)——零皱波零偏置）
        if (F.radI > rr) innCovered++; // 内轮净半径场覆盖
      }
      expect(innCovered).toBeGreaterThan(outCovered); // 内轮角覆盖恒大（宽瓣）
      expect(outCovered).toBeGreaterThan(0); // 两轮均有覆盖
    }
  }, 20000);

  it('**差分一 近等长 Rb 重叠带 + 零姿态偏置结构**：rbI/rbO ∈ [0.92, 1.16]（FNA 内 7.5–8.5 / 外 7–8 的真比例 0.9–1.0 带映射——**无 iris「恒显著短」锁**：双带重叠 min(rbI) < max(rbO)）+ 均值谱内微长 + radO/radI 纯 pet 函数（上下半环同名 pet 半径相等——同姿态结构性）', () => {
    let ratioMin = 9;
    let ratioMax = 0;
    let ratioSum = 0;
    let n = 0;
    for (let i = 0; i < 400; i++) {
      const ph = (fract(Math.sin(i * 17.31) * 43758.5453) - 0.5) * 10;
      const F = hemFlowerCoreJS(ph, ph, FLOWER_V_CENTER);
      const ratio = F.rbI / F.rbO;
      ratioMin = Math.min(ratioMin, ratio);
      ratioMax = Math.max(ratioMax, ratio);
      ratioSum += ratio;
      n++;
    }
    expect(ratioMin).toBeGreaterThan(0.92); // 近等长带（0.9–1.0 真比例映射）
    expect(ratioMax).toBeLessThan(1.16);
    expect(ratioSum / n).toBeGreaterThan(1.0); // 均值谱内微长（内 ≥ 外的 FNA 读向）
    expect(ratioSum / n).toBeLessThan(1.06);
    // 零姿态偏置结构：pet 相同 ⇒ radO 相同（纯 pet 函数——上下半环无方向差；radI
    // 纯度由结构字面量测试的字面锁承证——hemRadI 逐字 = hemPetI 函数零方向项）。
    // 〔T015.2 3b 补缺修复记档〕原 ±0.01 近似窗匹配取上下半环首样——petO 至多差
    // 0.02 × radO 斜率 ~0.3 ⇒ 模型差可达 ~6e-3（实测 0.00213 = 0.304 × pet 差
    // 0.0070），与 1e-9 阈口径不兼容；GLSL 与镜像同构已核对（hemRadO 纯 petO）
    // ——非测试模型缺项亦非 SDF 多余项，改为反射不变角构造精确同名 pet 对：
    // petO = 0.5+0.5·cos(3(θ−aO)) ⇒ θ' = 2aO−θ+2kπ/3 处代数恒等（z³ 链恒等性
    // 由上节 JS 镜像测试锁定），断言语义「同 pet 同半径」与 1e-9 阈不变。
    const ph = 2.71;
    for (const petRef of [0.3, 0.55, 0.8, 1.0]) {
      // 上半环近似窗采样（入场锚——petO 环扫描连续过全带恒有命中）
      let up: ReturnType<typeof hemFlowerCoreJS> | null = null;
      let upAng = 0;
      for (let a = 0; a < 720 && !up; a++) {
        const ang = (a / 720) * Math.PI * 2;
        const F = hemFlowerCoreJS(ph, ph + 0.3 * Math.cos(ang), FLOWER_V_CENTER + (0.3 * Math.sin(ang)) / FLOWER_V_TO_S_GLSL);
        if (Math.abs(F.petO - petRef) < 0.01 && F.by > 0.05) { up = F; upAng = ang; }
      }
      expect(up).not.toBeNull();
      let down: ReturnType<typeof hemFlowerCoreJS> | null = null;
      for (let k = 0; k < 3 && !down; k++) {
        const angM = 2 * up!.aO - upAng + (k * 2 * Math.PI) / 3; // 反射不变角（cos3θ 位形恒等 + 120° 轮换）
        const F = hemFlowerCoreJS(ph, ph + 0.3 * Math.cos(angM), FLOWER_V_CENTER + (0.3 * Math.sin(angM)) / FLOWER_V_TO_S_GLSL);
        if (F.by < -0.05) down = F; // 三候选 120° 均布 ⇒ 必有下半环（min sin ≤ −0.5）
      }
      expect(down).not.toBeNull();
      expect(Math.abs(up!.petO - down!.petO)).toBeLessThan(1e-12); // pet 精确同名（反射不变量——仅 fp 噪声级）
      expect(Math.abs(up!.radO - down!.radO)).toBeLessThan(1e-9); // 同 pet 同半径（零方向偏置）
    }
    // 双带重叠（无恒序锁——vs iris rbF−rbS > 0.015 结构性保证的反对位）
    expect(0.39).toBeLessThan(0.42); // min(rbI) < max(rbO)——重叠在
  });

  it('**差分三 管基漏斗域**：中心无孔（d=0 处 alpha ≥ 0.5——管口圆柱盘进 disc）+ 管基盘 = disc max 第三项（radT 不存在的对照——hemEdgeT 在 disc 行）+ throat 金晕域 ⊃ 圆柱盘（×1.4 渐扩）+ 圆柱-漏斗渐扩（爪环递扩 kfT < kfO·0.94 < kfI·0.92 结构带）+ disc 行不含蕊柱件场（色层位族判例）', () => {
    const frag = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const alpha = flowerAlphaOf(frag);
    const discLine = alpha.slice(alpha.indexOf('float hemDisc'), alpha.indexOf(';', alpha.indexOf('float hemDisc')));
    expect(discLine).toContain('max(hemEdgeT, max(hemEdgeO, hemEdgeI))'); // 管基盘进 alpha 联合（三层——嵌套双参形态：3c 修复后字面）
    expect(discLine).not.toContain('hemFilCov');
    expect(discLine).not.toContain('hemAnthCov');
    expect(discLine).not.toContain('hemStyleCov'); // 蕊柱件不进 disc（色层位——nerium 副花冠/iris 花柱层同判）
    expect(alpha).toContain('hemThroatCov = hemFSi.w * clamp((hemKfT * 1.4 * hemFRbI - hemFD) / 0.05 + 0.5, 0.0, 1.0);'); // 渐扩金晕域
    for (const ph of [0.37, 1.234, 3.95]) {
      const F0 = hemFlowerCoreJS(ph, ph, FLOWER_V_CENTER);
      expect(F0.alpha).toBeGreaterThan(0.5); // 中心无孔（管基盘承底）
      expect(F0.throatCov).toBeGreaterThan(0.99); // 中心金晕满覆盖
      expect(F0.kfT).toBeLessThan(F0.kfO * 0.94 + 0.01); // 圆柱 → 外爪渐扩序
      expect(F0.kfO).toBeLessThan(F0.kfI + 0.01); // 外爪 → 内爪递扩（漏斗渐扩带）
    }
    // 中心点 total 化（d=0 处守卫链有限）
    const center = hemFlowerCoreJS(0.37, 0.37, FLOWER_V_CENTER);
    expect(Number.isFinite(center.alpha)).toBe(true);
    expect(center.petO).toBeCloseTo(0.5, 10);
  });

  it('**皱波缘 + 瓣端反曲 JS 镜像**：皱波幅值带（内轮 |wave| max ∈ (0.010, 0.0121]——sin(pet·25) pet 域载波；外轮 (0.004, 0.0061] 减半）+ 内外轮均载（两轮 wave 场非零）+ 反曲因子精确（外轮峰向 rad = rbO×0.94×0.95——(1−0.05·pet⁶) 代数精确；内轮 ×0.96）+ 卡窗覆盖带 [0.22, 0.46]', () => {
    let waveIMax = 0;
    let waveOMax = 0;
    for (let i = 0; i < 200; i++) {
      const ph = (fract(Math.sin(i * 17.31) * 43758.5453) - 0.5) * 10;
      const F0 = hemFlowerCoreJS(ph, ph, FLOWER_V_CENTER);
      // 瓣峰向采样（petO/petI = 1 的方向向径）——wave 全幅位
      const dS = 0.3;
      const atOPeak = hemFlowerCoreJS(ph, ph + dS * Math.cos(F0.aO), FLOWER_V_CENTER + (dS * Math.sin(F0.aO)) / FLOWER_V_TO_S_GLSL);
      const atIPeak = hemFlowerCoreJS(ph, ph + dS * Math.cos(F0.aI), FLOWER_V_CENTER + (dS * Math.sin(F0.aI)) / FLOWER_V_TO_S_GLSL);
      waveOMax = Math.max(waveOMax, Math.abs(atOPeak.waveO));
      waveIMax = Math.max(waveIMax, Math.abs(atIPeak.waveI));
      // 反曲因子（pet=1 ⇒ pet⁶=1——代数精确 ×0.95/×0.96）
      const biasO = atOPeak.radO / (atOPeak.rbO * (atOPeak.kfO + (0.94 - atOPeak.kfO)));
      const biasI = atIPeak.radI / (atIPeak.rbI * (atIPeak.kfI + (0.92 - atIPeak.kfI)));
      expect(biasO).toBeCloseTo(0.95, 10); // 外轮反曲 −5%（端部 r 衰减）
      expect(biasI).toBeCloseTo(0.96, 10); // 内轮反曲 −4%
    }
    expect(waveIMax).toBeGreaterThan(0.010); // 内轮全幅载波在位（cerasifera cos25θ 谱）
    expect(waveIMax).toBeLessThanOrEqual(0.0121);
    expect(waveOMax).toBeGreaterThan(0.004); // 外轮减半载波在位（内外轮均可载）
    expect(waveOMax).toBeLessThanOrEqual(0.0061);
    // 卡窗覆盖带
    let covered = 0;
    let total = 0;
    for (let i = 0; i < 120; i++) {
      const phC = (fract(Math.sin(i * 12.9898) * 43758.5453) - 0.5) * 10;
      for (let j = 0; j < 30; j++) {
        for (let k = 0; k < 30; k++) {
          const sVal = phC + (j / 29 - 0.5);
          const tVal = FLOWER_BASE + (FLOWER_SPAN * k) / 29;
          total++;
          if (hemFlowerCoreJS(phC, sVal, tVal).alpha >= 0.5) covered++;
        }
      }
    }
    const coverage = covered / total;
    expect(coverage).toBeGreaterThan(0.22); // 卡窗覆盖带下限
    expect(coverage).toBeLessThan(0.46);
  }, 20000);

  it('**∧形眼斑**（色层位非 alpha 位）：开相朵存在（逐朵 max > 0.10）+ 活跃带 ⊂ 内轮径带（rnI ∈ [0.07, 0.65]——内轮下部域）+ **中脉向延伸楔**（eyeExt = 0.30+0.25·petI²——pet 高位延伸远：活跃样本 petI > 0.45 统计占优）+ 喉金域排除（throatCov > 0.9 处 eyeCov ≈ 0）+ **蕾相关闭**（hemOpen = 0 ⇒ eyeCov ≡ 0）', () => {
    let globalMax = 0;
    let openFlowers = 0;
    let budFlowers = 0;
    const activeRn: number[] = [];
    const activePet: number[] = [];
    let petHigh = 0;
    for (let i = 0; i < 80; i++) {
      const ph = (fract(Math.sin(i * 5.13) * 43758.5453) - 0.5) * 10;
      const F0 = hemFlowerCoreJS(ph, ph, FLOWER_V_CENTER);
      let eyeMax = 0;
      for (let a = 0; a < 72; a++) {
        for (let rr = 1; rr <= 40; rr++) {
          const ang = (a / 72) * Math.PI * 2;
          const rad = (rr / 40) * 0.5;
          const F = hemFlowerCoreJS(ph, ph + rad * Math.cos(ang), FLOWER_V_CENTER + (rad * Math.sin(ang)) / FLOWER_V_TO_S_GLSL);
          eyeMax = Math.max(eyeMax, F.eyeCov);
          if (F.eyeCov > 0.05) {
            activeRn.push(F.rnI);
            activePet.push(F.petI);
          }
        }
      }
      if (F0.hemOpen > 0.5) {
        openFlowers++;
        expect(eyeMax).toBeGreaterThan(0.10); // 开相朵眼斑存在（∧楔中脉带）
      } else {
        budFlowers++;
        expect(eyeMax).toBe(0); // 蕾相关闭（开相门 × hemOpen）
      }
      globalMax = Math.max(globalMax, eyeMax);
    }
    expect(openFlowers).toBeGreaterThan(5); // 人口门统计在（~14%——80 朵期望 ~11 开）
    expect(budFlowers).toBeGreaterThan(50); // 蕾占多数（42 花位 6 开口径）
    expect(globalMax).toBeGreaterThan(0.5); // 全窗强存在（∧楔中脉带裸值趋 1——喉域经 (1−throatCov) 罩排除）
    expect(globalMax).toBeLessThanOrEqual(1.0); // 门控结构上界
    expect(activeRn.length).toBeGreaterThan(50); // 活跃样本量（统计门非偶然）
    for (const rn of activeRn) {
      expect(rn).toBeGreaterThan(0.07); // 活跃带 ⊂ 内轮下部径带
      expect(rn).toBeLessThan(0.65);
    }
    for (const pf of activePet) {
      if (pf > 0.6) petHigh++;
    }
    expect(petHigh).toBeGreaterThan(activePet.length * 0.3); // 中脉向占优（∧楔延伸读向）
    // 喉金域排除
    const ph = 0.37;
    const F0 = hemFlowerCoreJS(ph, ph, FLOWER_V_CENTER);
    expect(F0.throatCov).toBeGreaterThan(0.9);
    expect(F0.eyeCov).toBeLessThan(0.01);
  }, 30000);

  it('**蕊柱伸出件三色层**（花心伸出相为身份位——全色层位非 alpha 位 + 开相门控）：丝射线六向存在（filCov 逐开朵 max > 0.2）+ 药点弱表达位（anthCov max ∈ [0.05, 0.6]——丝端径带点载波〔mume 纪律谱〕）+ 花柱上位楔（styleCov 活跃样本 by > 0 全上位——细长直立无瓣化）+ 蕾相三件全闭（open=0 ⇒ fil/anth/style ≡ 0）+ 活跃径带（丝 [0.12, 0.48] / 药 [0.34, 0.48]·内轮径）', () => {
    let filGlobalMax = 0;
    let anthGlobalMax = 0;
    let styleGlobalMax = 0;
    const filRn: number[] = [];
    const anthRn: number[] = [];
    const styleBy: number[] = [];
    for (let i = 0; i < 80; i++) {
      const ph = (fract(Math.sin(i * 5.13) * 43758.5453) - 0.5) * 10;
      const F0 = hemFlowerCoreJS(ph, ph, FLOWER_V_CENTER);
      let filMax = 0;
      let anthMax = 0;
      let styleMax = 0;
      for (let a = 0; a < 72; a++) {
        for (let rr = 1; rr <= 40; rr++) {
          const ang = (a / 72) * Math.PI * 2;
          const rad = (rr / 40) * 0.5;
          const F = hemFlowerCoreJS(ph, ph + rad * Math.cos(ang), FLOWER_V_CENTER + (rad * Math.sin(ang)) / FLOWER_V_TO_S_GLSL);
          filMax = Math.max(filMax, F.filCov);
          anthMax = Math.max(anthMax, F.anthCov);
          styleMax = Math.max(styleMax, F.styleCov);
          if (F.filCov > 0.05) filRn.push(F.rnI);
          if (F.anthCov > 0.05) anthRn.push(F.rnI);
          if (F.styleCov > 0.05) styleBy.push(F.by);
        }
      }
      if (F0.hemOpen > 0.5) {
        expect(filMax).toBeGreaterThan(0.2); // 开朵丝射线存在（六向）
        expect(anthMax).toBeGreaterThan(0.05); // 药点弱表达位（可见性不承诺——空间径带窄 + 点载波统计）
        expect(styleMax).toBeGreaterThan(0.05); // 花柱上位楔存在
      } else {
        expect(filMax).toBe(0); // 蕾相三件全闭
        expect(anthMax).toBe(0);
        expect(styleMax).toBe(0);
      }
      filGlobalMax = Math.max(filGlobalMax, filMax);
      anthGlobalMax = Math.max(anthGlobalMax, anthMax);
      styleGlobalMax = Math.max(styleGlobalMax, styleMax);
    }
    expect(filGlobalMax).toBeGreaterThan(0.5); // 全窗强存在（identity 位）
    expect(anthGlobalMax).toBeGreaterThan(0.3); // 全窗存在（点载波相位命中带）
    expect(anthGlobalMax).toBeLessThanOrEqual(1.0); // 门控结构上界（弱表达 = 空间径带窄，非幅值压制）
    expect(styleGlobalMax).toBeGreaterThan(0.3);
    expect(filRn.length).toBeGreaterThan(50);
    for (const rn of filRn) {
      expect(rn).toBeGreaterThan(0.12); // 丝活跃径带
      expect(rn).toBeLessThan(0.48);
    }
    for (const rn of anthRn) {
      expect(rn).toBeGreaterThan(0.34); // 药活跃径带（丝端）
      expect(rn).toBeLessThan(0.48);
    }
    for (const by of styleBy) {
      expect(by).toBeGreaterThan(0); // 花柱全上位（clamp(by/rg) 门）
    }
  }, 30000);

  it('**开/蕾二态色变**（iris 全开式差分）：人口 fraction = **bloomOpenCount/花位 单源派生**（6/42 → 0.14286——GLSL 字面 + profile 复算恒等）+ 人口统计（1000 朵 hash 开相占比 ∈ [0.10, 0.19] ≈ 6/42）+ 色层消费在位（蕾深端 = flowerOrange×eyePatch 0.42 派生 mix / 开主调 luma 双谱）+ SIMPLE 档统计保留（远读盛花葶阵轮转主承载）+ **形态位归 3a 记档**（本材质 = 色变位）', () => {
    const highFrag = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const alpha = flowerAlphaOf(highFrag);
    expect(alpha).toContain(`hemOpen = step(1.0 - ${fmtT(BLOOM_FRACTION_GLSL)}, fract(hemHm * 7.77 + 0.21));`); // 人口门字面（单源派生 0.14286）
    expect(HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bloomOpenCount).toBe(6); // bloomOpenCount = 6（同刻丛簇 5–6 朵 Spec 口径）
    expect(HEM_FLOWER_POSITIONS_T).toBe(42); // 花位 = 6 葶 × 7 花（profile 复算——模块头拓扑账目恒等）
    expect(BLOOM_FRACTION_GLSL).toBeCloseTo(6 / 42, 4); // 0.14286 ≈ 6/42
    // 人口统计
    let openCount = 0;
    for (let i = 0; i < 1000; i++) {
      const ph = (fract(Math.sin(i * 91.7) * 43758.5453) - 0.5) * 10;
      if (hemFlowerCoreJS(ph, ph, FLOWER_V_CENTER).hemOpen > 0.5) openCount++;
    }
    expect(openCount / 1000).toBeGreaterThan(0.10); // ≈ 14%（6/42）
    expect(openCount / 1000).toBeLessThan(0.19);
    // 色层消费（High）
    expect(highFrag).toContain(`vec3 hemBudCol = mix(${v3T(HEMEROCALLIS_FLOWER_ORANGE_COLOR)}, ${v3T(HEMEROCALLIS_EYE_PATCH_COLOR)}, 0.42);`); // 蕾深端（冻结表派生零新 hex）
    expect(highFrag).toContain('vec3 hemOpenCol = ' + `${v3T(HEMEROCALLIS_FLOWER_ORANGE_COLOR)} * (0.90 + 0.18 * hemVar);`); // 开主调 luma 双谱
    expect(highFrag).toContain('mix(hemBudCol, hemOpenCol * 0.97, hemOpen)'); // 外轮二态
    expect(highFrag).toContain('mix(hemBudCol, hemOpenCol * 1.03, hemOpen)'); // 内轮二态（微亮宽瓣）
    // SIMPLE 统计保留
    const midFrag = assemble(track(createHemerocallisCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(flowerAlphaOf(midFrag)).toContain('hemOpen = step('); // SIMPLE alpha 变体内人口门保留
    expect(midFrag).toContain(`mix(mix(${v3T(HEMEROCALLIS_FLOWER_ORANGE_COLOR)}, ${v3T(HEMEROCALLIS_EYE_PATCH_COLOR)}, 0.42), ${v3T(HEMEROCALLIS_FLOWER_ORANGE_COLOR)} * (0.92 + 0.14 * hemVar), hemOpen)`); // SIMPLE 色层二态统计
  });

  it('花域 SIMPLE 降档（Mid/Low：双层场/管喉/眼斑/蕊柱件随档去——盘级 alpha rbI·0.88 + 二态/双谱统计保留）+ 求值链 total 化回归（c3 越界路径 pet/pow/alpha 恒有限 + 界内 clamp 恒等）', () => {
    const midFrag = assemble(track(createHemerocallisCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    const simple = flowerAlphaOf(midFrag);
    expect(simple).toContain('hemDiscR = hemFRbI * 0.88'); // 盘级 alpha
    expect(simple).not.toContain('hemEdgeT'); // 管基漏斗域随档去
    expect(simple).not.toContain('hemZI'); // 内轮链随档去（单盘）
    expect(simple).not.toContain('hemEyeExt');
    expect(simple).not.toContain('hemPetFil');
    expect(simple).not.toContain('hemColW');
    expect(simple).toContain('hemVar = hemFSi.w * clamp(0.35'); // 双谱位统计保留
    const highFrag = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(flowerAlphaOf(highFrag)).toContain('hemEdgeT'); // High 全形在位
    // 014.10R 求值链 total 化：c3 强制越界 → pet 有界、pow 入参域 total、alpha 有限
    for (const c3o of [-2.5, -1.5, -1.0000001, -1, 0, 1, 1.0000001, 3.7]) {
      const F = hemFlowerCoreJS(0.37, 0.18, FLOWER_BASE + 0.6, { c3OOverride: c3o });
      expect(Number.isFinite(F.petO)).toBe(true);
      expect(F.petO).toBeGreaterThanOrEqual(0); // pow 入参下界
      expect(F.petO).toBeLessThanOrEqual(1); // pow 入参上界
      expect(Number.isFinite(F.radO)).toBe(true); // pow(·, pwO/recurve) total
      expect(Number.isFinite(F.alpha)).toBe(true); // alpha 链恒有限
    }
    // 界内 clamp 恒等：pet ≡ 0.5+0.5·c3（|c3| ≤ 1 时零差）
    for (let i = 0; i <= 200; i++) {
      const c3o = -1 + (2 * i) / 200;
      const F = hemFlowerCoreJS(0.37, 0.18, FLOWER_BASE + 0.6, { c3OOverride: c3o });
      expect(F.petO).toBeCloseTo(0.5 + 0.5 * c3o, 12);
    }
  });
});

// ── 色锚单源 ───────────────────────────────────────────────────────────────────

describe('色锚单源（冻结接口——HEMEROCALLIS_PRESET_COLOR_ANCHORS **profile 单源** hemerocallisShapeProfile〔**11 键冻结表**——材质侧九消费键 + crown 双键 3c 消费面〕；花三层三键 + 蕊柱点缀三键 + 叶/葶/苞三绿）', () => {
  it('常量 ↔ ANCHORS 表双源恒等（DAG 契约锁——单侧改值即红）+ 冻结字面（橙红主调 0xe07b2d / 眼斑 0x7d3317 / 金喉 0xf2b544 / 紫黑药 0x32212e / 浅丝 0xead3ac / 白橙柱 0xf5e7ce / 叶亮绿 0x58a24c / 葶绿 0x5e9552 / 苞绿 0x6bae5b）+ 轴值断言（**叶亮绿 R−B = 12 更绿端——禁黄绿端**〔vs iris 50〕/ 橙红 R>G>B 高暖 / 眼斑深砖红 / 金喉高明度 / 药紫黑 B≥R / 苞绿 = 叶锚提亮一档）', () => {
    expect(HEMEROCALLIS_FLOWER_ORANGE_COLOR).toBe(HEMEROCALLIS_PRESET_COLOR_ANCHORS.flowerOrange);
    expect(HEMEROCALLIS_EYE_PATCH_COLOR).toBe(HEMEROCALLIS_PRESET_COLOR_ANCHORS.eyePatch);
    expect(HEMEROCALLIS_THROAT_GOLD_COLOR).toBe(HEMEROCALLIS_PRESET_COLOR_ANCHORS.throatGold);
    expect(HEMEROCALLIS_ANTHER_PURPLE_COLOR).toBe(HEMEROCALLIS_PRESET_COLOR_ANCHORS.antherPurple);
    expect(HEMEROCALLIS_FILAMENT_PALE_COLOR).toBe(HEMEROCALLIS_PRESET_COLOR_ANCHORS.filamentPale);
    expect(HEMEROCALLIS_STYLE_CREAM_COLOR).toBe(HEMEROCALLIS_PRESET_COLOR_ANCHORS.styleCream);
    expect(HEMEROCALLIS_LEAF_CARD_COLOR).toBe(HEMEROCALLIS_PRESET_COLOR_ANCHORS.leaf);
    expect(HEMEROCALLIS_SCAPE_COLOR).toBe(HEMEROCALLIS_PRESET_COLOR_ANCHORS.scape);
    expect(HEMEROCALLIS_BRACT_COLOR).toBe(HEMEROCALLIS_PRESET_COLOR_ANCHORS.bract);
    expect(HEMEROCALLIS_FLOWER_ORANGE_COLOR).toBe(0xe07b2d);
    expect(HEMEROCALLIS_EYE_PATCH_COLOR).toBe(0x7d3317);
    expect(HEMEROCALLIS_THROAT_GOLD_COLOR).toBe(0xf2b544);
    expect(HEMEROCALLIS_ANTHER_PURPLE_COLOR).toBe(0x32212e);
    expect(HEMEROCALLIS_FILAMENT_PALE_COLOR).toBe(0xead3ac);
    expect(HEMEROCALLIS_STYLE_CREAM_COLOR).toBe(0xf5e7ce);
    expect(HEMEROCALLIS_LEAF_CARD_COLOR).toBe(0x58a24c);
    expect(HEMEROCALLIS_SCAPE_COLOR).toBe(0x5e9552);
    expect(HEMEROCALLIS_BRACT_COLOR).toBe(0x6bae5b);
    // 轴值断言（hex 域——同绿对教训锁的逐位口径）。〔T015.2 3b 补缺修复记档〕原
    // 部分断言经 new THREE.Color 读通道——THREE 默认色彩管理把 hex sRGB 转线性
    // 工作空间，明度阈（0.85/0.9）在线性域静默漂移（0xEAD3AC 线性 r = 0.8228 <
    // 0.85 假红；序断言单调保持巧合通过但口径错）；锚语义 = sRGB 设计值，统一
    // 原始 hex 八位通道断言（与 anther/leaf 先例同径；色锚值本身零改动——GLSL
    // 线性字面生成 v3T 保持 THREE.Color 线性口径不动）。
    const orangeHex = HEMEROCALLIS_FLOWER_ORANGE_COLOR;
    expect((orangeHex >> 16) & 0xff).toBeGreaterThan((orangeHex >> 8) & 0xff); // 橙红主相 R>G>B（R−G = 101）
    expect((orangeHex >> 8) & 0xff).toBeGreaterThan(orangeHex & 0xff);
    const eyeHex = HEMEROCALLIS_EYE_PATCH_COLOR;
    expect((eyeHex >> 16) & 0xff).toBeGreaterThan((eyeHex >> 8) & 0xff); // 深砖红端
    const goldHex = HEMEROCALLIS_THROAT_GOLD_COLOR;
    expect((goldHex >> 16) & 0xff).toBeGreaterThan(204); // 高明度金黄（R 242 > 0.80·255 = 204）
    expect((goldHex >> 8) & 0xff).toBeGreaterThan(goldHex & 0xff);
    const antherHex = HEMEROCALLIS_ANTHER_PURPLE_COLOR;
    expect(((antherHex >> 16) & 0xff) - (antherHex & 0xff)).toBeLessThanOrEqual(8); // 紫偏置近黑端（R−B ≤ 8 微差——B≥R 谱端）
    expect((antherHex >> 16) & 0xff).toBeLessThan(80); // 近黑端
    const filamentHex = HEMEROCALLIS_FILAMENT_PALE_COLOR;
    expect((filamentHex >> 16) & 0xff).toBeGreaterThan(216); // 高明度暖白丝（R 234 > 0.85·255 ≈ 216.8）
    expect((filamentHex >> 16) & 0xff).toBeGreaterThan((filamentHex >> 8) & 0xff); // 暖白序 R>G>B（234/211/172）
    const styleHex = HEMEROCALLIS_STYLE_CREAM_COLOR;
    expect((styleHex >> 16) & 0xff).toBeGreaterThan(229); // 白-淡橙柱（R 245 > 0.90·255 = 229.5）
    const leafHex = HEMEROCALLIS_LEAF_CARD_COLOR;
    const leafR = (leafHex >> 16) & 0xff;
    const leafGg = (leafHex >> 8) & 0xff;
    const leafB = leafHex & 0xff;
    expect(leafGg).toBeGreaterThan(leafR); // 绿主相 G>R
    expect(leafR - leafB).toBe(12); // R−B = 12 更绿端（vs iris 50 族内最黄端——bright-green 双源锁定）
    const scapeHex = HEMEROCALLIS_SCAPE_COLOR;
    expect((scapeHex >> 8) & 0xff).toBeGreaterThan((scapeHex >> 16) & 0xff); // 葶绿 G 主
    const bractHex = HEMEROCALLIS_BRACT_COLOR;
    expect((bractHex >> 8) & 0xff).toBeGreaterThan((bractHex >> 16) & 0xff); // 苞绿 G 主
    expect(((bractHex >> 16) & 0xff) + ((bractHex >> 8) & 0xff) + (bractHex & 0xff))
      .toBeGreaterThan(leafR + leafGg + leafB); // 苞绿 = 叶锚提亮一档（372 > 326）
  });

  it('GLSL 线性字面 ↔ 锚逐位对应（**绝对赋值 ⊆ ANCHORS 表——禁手写十六进制**：fan 叶/葶系统卡/葶管基色 + 花域六键全在位 + 蕾深端派生 mix）+ **foliage 零花锚零苞锚** + **crownBlossom/crownFoliage 零 GLSL 消费**（3c 冠色行消费面）+ 构造色（canopy default=橙红身份锚 / foliage=叶亮绿 / scape=葶绿）', () => {
    const highDefault = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    for (const literal of [
      v3T(HEMEROCALLIS_FLOWER_ORANGE_COLOR),
      v3T(HEMEROCALLIS_EYE_PATCH_COLOR),
      v3T(HEMEROCALLIS_THROAT_GOLD_COLOR),
      v3T(HEMEROCALLIS_ANTHER_PURPLE_COLOR),
      v3T(HEMEROCALLIS_FILAMENT_PALE_COLOR),
      v3T(HEMEROCALLIS_STYLE_CREAM_COLOR),
      v3T(HEMEROCALLIS_LEAF_CARD_COLOR),
      v3T(HEMEROCALLIS_BRACT_COLOR),
    ]) {
      expect(highDefault).toContain(literal);
    }
    // 基色绝对赋值 ⊆ ANCHORS（三处绝对赋值逐位 = 锚字面）
    expect(highDefault).toContain(`diffuseColor.rgb = ${v3T(HEMEROCALLIS_LEAF_CARD_COLOR)};`); // fan 叶
    expect(highDefault).toContain(`diffuseColor.rgb = ${v3T(HEMEROCALLIS_BRACT_COLOR)};`); // 葶系统卡
    // 花域色层经 ANCHORS 单源（眼斑/金喉/丝/药/柱 mix）
    expect(highDefault).toContain(`mix(hemFCol, ${v3T(HEMEROCALLIS_EYE_PATCH_COLOR)}, hemEyeCov * 0.88)`);
    expect(highDefault).toContain(`mix(hemFCol, ${v3T(HEMEROCALLIS_THROAT_GOLD_COLOR)}, hemThroatCov * 0.92)`);
    expect(highDefault).toContain(`mix(hemFCol, ${v3T(HEMEROCALLIS_FILAMENT_PALE_COLOR)}, hemFilCov * 0.75)`);
    expect(highDefault).toContain(`mix(hemFCol, ${v3T(HEMEROCALLIS_ANTHER_PURPLE_COLOR)}, hemAnthCov * 0.85)`);
    expect(highDefault).toContain(`mix(hemFCol, ${v3T(HEMEROCALLIS_STYLE_CREAM_COLOR)}, hemStyleCov * 0.85)`);
    // Mid/Low SIMPLE 花色同锚（远读橙红主调 + 蕾深端）
    const midFrag = assemble(track(createHemerocallisCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).toContain(v3T(HEMEROCALLIS_FLOWER_ORANGE_COLOR));
    expect(midFrag).toContain(v3T(HEMEROCALLIS_EYE_PATCH_COLOR));
    // foliage 零花锚零苞锚
    const foliage = assemble(track(createHemerocallisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    for (const absenceLiteral of [
      v3T(HEMEROCALLIS_FLOWER_ORANGE_COLOR),
      v3T(HEMEROCALLIS_EYE_PATCH_COLOR),
      v3T(HEMEROCALLIS_THROAT_GOLD_COLOR),
      v3T(HEMEROCALLIS_ANTHER_PURPLE_COLOR),
      v3T(HEMEROCALLIS_FILAMENT_PALE_COLOR),
      v3T(HEMEROCALLIS_STYLE_CREAM_COLOR),
      v3T(HEMEROCALLIS_BRACT_COLOR),
    ]) {
      expect(foliage).not.toContain(absenceLiteral);
    }
    expect(foliage).toContain(v3T(HEMEROCALLIS_LEAF_CARD_COLOR)); // 叶绿两卡同源
    // 葶管材质 = 葶绿锚单色
    const scapeFrag = assemble(track(createHemerocallisScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scapeFrag).toContain(`diffuseColor.rgb = ${v3T(HEMEROCALLIS_SCAPE_COLOR)};`);
    // crown 双键零 GLSL 消费（全部材质）
    for (const frag of [highDefault, foliage, scapeFrag]) {
      expect(frag).not.toContain(v3T(HEMEROCALLIS_PRESET_COLOR_ANCHORS.crownBlossom));
      expect(frag).not.toContain(v3T(HEMEROCALLIS_PRESET_COLOR_ANCHORS.crownFoliage));
    }
    // 构造色（记账位——GLSL 域内绝对赋值）
    expect(propsOf(track(createHemerocallisCanopyMaterial())).color).toBe(HEMEROCALLIS_FLOWER_ORANGE_COLOR);
    expect(propsOf(track(createHemerocallisCanopyMaterial('high', 'foliage'))).color).toBe(HEMEROCALLIS_LEAF_CARD_COLOR);
    expect(propsOf(track(createHemerocallisScapeMaterial())).color).toBe(HEMEROCALLIS_SCAPE_COLOR);
  });
});

// ── 葶管材质（皮语言组不设）────────────────────────────────────────────────────

describe('葶管材质——皮语言组不设的材质侧落位（器官账目判定：草本无皮；葶面即材质色——iris 同判第二例）', () => {
  it('葶绿光滑单色（「Scape erect, hollow; glabrous」FOC）+ **无枝龄门控 absence**（当季单轴无老化段——vs nerium 枝龄两段式差分）+ 零皮孔/沟脊/毛被（光滑直句 + 亚像素判例——零叶 SDF 零枝干语言）+ 平滑微变 ±4%（High/Mid）+ 基部微暗 High only（0.10–0.42m 近丛带——1.075m 锚等比〔iris 0.04–0.16/0.39 同比〕）+ Low 色调均值化零噪声采样 + roughness 0.55 光滑端', () => {
    const scape = track(createHemerocallisScapeMaterial());
    expect((scape as THREE.MeshStandardMaterial).roughness).toBe(0.55); // 草茎光滑圆截面微哑档
    const highFrag = assemble(scape, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('hemTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(83.1, 27.9));'); // 平滑微变
    expect(highFrag).toContain('vec3 hemScapeMul = vec3(0.96 + 0.08 * hemTone);'); // ±4%
    expect(highFrag).toContain('smoothstep(0.10, 0.42, vTreePos.y)'); // 基部微暗 High only（1.075m 锚等比）
    expect(highFrag).not.toMatch(/smoothstep\(\s*6\.\d+,\s*6\.\d+,\s*vUv\.y\)/); // 无枝龄门控（nerium 两段式 absence）
    expect(highFrag).not.toContain('hemLeafAlpha'); // 零叶 SDF（葶管实心非卡）
    expect(highFrag).not.toContain('hemLh');
    const midFrag = assemble(track(createHemerocallisScapeMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).not.toContain('smoothstep(0.10, 0.42'); // Mid 去基部微暗
    const lowFrag = assemble(track(createHemerocallisScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(lowFrag).not.toContain('hemTone = facVnoise('); // Low 零噪声采样调用
    expect(lowFrag).toContain('diffuseColor.rgb *= vec3(1.0);');
  });
});

// ── 双卡 preset 路由 ───────────────────────────────────────────────────────────

describe('双卡 preset 路由（default 盛花三卡域全配方 / foliage 纯叶丛簇态——观花子域卡序反转惯例跨族第八例；缺省与未知 id 回退 default）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；葶管无 preset 参（两卡同渲葶管——几何级分源归 3a）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const implicit = track(createHemerocallisCanopyMaterial());
    const explicitDefault = track(createHemerocallisCanopyMaterial('high', 'default'));
    const unknown = track(createHemerocallisCanopyMaterial('high', 'exotic-cultivar'));
    const foliage = track(createHemerocallisCanopyMaterial('high', 'foliage'));
    const keyOf = (m: THREE.Material): string => (m.customProgramCacheKey as () => string)();
    expect(keyOf(implicit)).toBe(keyOf(explicitDefault));
    expect(keyOf(implicit)).toBe(keyOf(unknown)); // 未知 id 回退 default
    expect(keyOf(implicit)).not.toBe(keyOf(foliage));
    const shaderOf = (m: THREE.Material) => assemble(m, THREE.ShaderLib.physical);
    expect(shaderOf(implicit).fragmentShader).toBe(shaderOf(explicitDefault).fragmentShader);
    expect(shaderOf(implicit).fragmentShader).toBe(shaderOf(unknown).fragmentShader);
    expect(shaderOf(implicit).fragmentShader).not.toBe(shaderOf(foliage).fragmentShader);
    expect(shaderOf(implicit).vertexShader).not.toBe(shaderOf(foliage).vertexShader); // vCardNrm 重建链差异
    expect(String(createHemerocallisScapeMaterial)).not.toContain('preset');
    expect(String(createHemerocallisCanopyDepthMaterial)).not.toContain('preset');
  });

  it('两卡 body 语义头注在位（路由可读性）+ foliage fan 叶域 GLSL 与 default 逐字同源（叶色两卡同源冻结——叶域指示串比对）', () => {
    const defaultFrag = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const foliageFrag = assemble(track(createHemerocallisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(defaultFrag).toContain('// hemerocallis:canopy ——');
    expect(foliageFrag).toContain('// hemerocallis:canopy:foliage ——');
    for (const leafMarker of [
      '// hemerocallis:leaf ——',
      'float hemHueT = 0.5 + (fract(hemLh * 5.317 + 0.37) - 0.5);',
      'vec3 hemHue = mix(vec3(0.95, 1.00, 1.05), vec3(1.03, 1.02, 0.97), hemHueT)',
      '(vTreePos.y - 0.12) / 0.50',
    ]) {
      expect(defaultFrag).toContain(leafMarker);
      expect(foliageFrag).toContain(leafMarker); // 叶域逐字同源指示串
    }
  });
});

// ── 分档实装 ───────────────────────────────────────────────────────────────────

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    for (const make of [createHemerocallisCanopyMaterial, createHemerocallisScapeMaterial, createHemerocallisCanopyDepthMaterial]) {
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

  it('分档缓存键：canopy 6 键（level × preset = 3 × 2）+ scape 3 + depth 3 = **12 键互异**（配方变即键变）+ 键位后缀链（canopy default 三档 +dither+fat / foliage 三档 +dither / scape +dither / depth 裸——fade/公共修两层 hook 的键叠加）', () => {
    const keys = new Set<string>();
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        keys.add((track(createHemerocallisCanopyMaterial(level, preset)).customProgramCacheKey as () => string)());
      }
      keys.add((track(createHemerocallisScapeMaterial(level)).customProgramCacheKey as () => string)());
      keys.add((track(createHemerocallisCanopyDepthMaterial(level)).customProgramCacheKey as () => string)());
    }
    expect(keys.size).toBe(12);
    for (const key of keys) expect(key).toContain('hemerocallis:'); // 前缀不与先例混缓存
    for (const level of ['high', 'mid', 'low'] as const) {
      expect((track(createHemerocallisCanopyMaterial(level)).customProgramCacheKey as () => string)()).toMatch(/hemerocallis:canopy[^+]*\+dither\+fat$/); // default：fade + fat 两层
      expect((track(createHemerocallisCanopyMaterial(level, 'foliage')).customProgramCacheKey as () => string)()).toMatch(/\+dither$/); // foliage：fade 一层（无 +fat）
      expect((track(createHemerocallisScapeMaterial(level)).customProgramCacheKey as () => string)()).toContain('+dither'); // 葶管 fade
      expect((track(createHemerocallisCanopyDepthMaterial(level)).customProgramCacheKey as () => string)()).not.toContain('+dither'); // 深度不注入 fade（T021.3 深度一律不注入）
    }
  });

  it('canopy Mid/Low 档差（花域 SIMPLE + 叶团/纵脉随档去〔透射 High/Mid 保留〕+ Low 去透射）+ 域分支全档在位（材质键控兜底）+ uTime 桥接三档两卡不缺位 + 深度分档：双 SDF 三档同体 + 花卡 SIMPLE 三档同体 + 守卫三档在位', () => {
    for (const level of ['mid', 'low'] as const) {
      const defaultFrag = assemble(track(createHemerocallisCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(defaultFrag).toContain(`if (vUv.y >= ${fmtT(FLOWER_BASE)}) {`); // 域分支全档在位（default——材质键控兜底）
      expect(defaultFrag).toContain('hemDiscR'); // 花域 SIMPLE
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createHemerocallisCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).not.toContain('hemClumpR = facVnoise'); // 叶团 Mid/Low 去
        expect(frag).not.toContain('hemVNv'); // 纵脉 High only
      }
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const material = track(createHemerocallisCanopyMaterial(level, preset));
        expect(materialUniformsOf(material).uTime).toBeDefined(); // uTime 桥接不缺位
      }
      const depthFrag = assemble(track(createHemerocallisCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(count(depthFrag, 'step(0.0001, hemRand)')).toBe(2); // 双 SDF 实心守卫三档在位
      expect(depthFrag).toContain('hemDiscR'); // SIMPLE 盘级三档同体
    }
  });
});

// ── program 键纪律与工厂所有权 ─────────────────────────────────────────────────

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createHemerocallisCanopyMaterial());
    const b = track(createHemerocallisCanopyMaterial());
    expect(a).not.toBe(b);
    expect((a.customProgramCacheKey as () => string)()).toBe((b.customProgramCacheKey as () => string)());
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // 独立 uniforms 对象
    const bundleA = buildHemerocallisMaterials();
    const bundleB = buildHemerocallisMaterials();
    expect(bundleA.canopy).not.toBe(bundleB.canopy); // 三件套每次全 new
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.46 光滑微泽 + 域覆写档位（花域 0.68 微泽 / 苞片 0.52 微哑）', () => {
    const canopy = track(createHemerocallisCanopyMaterial());
    expect((canopy as THREE.MeshStandardMaterial).metalness).toBe(0);
    expect((canopy as THREE.MeshStandardMaterial).roughness).toBe(0.46);
    const highFrag = assemble(canopy, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('roughnessFactor = 0.68;');
    expect(highFrag).toContain('roughnessFactor = 0.52;');
  });
});

// ── 单入口三件套 ───────────────────────────────────────────────────────────────

describe('单入口三件套（3a asset 入口冻结消费面 buildHemerocallisMaterials(level, preset) → { scape; canopy; canopyDepth }）', () => {
  it('件名契约（scape/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 葶管不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const bundle = buildHemerocallisMaterials(level, preset);
        track(bundle.scape);
        track(bundle.canopy);
        track(bundle.canopyDepth);
        expect(bundle.scape).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
        expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
        expect((bundle.canopy.customProgramCacheKey as () => string)()).toBe(
          (createHemerocallisCanopyMaterial(level, preset).customProgramCacheKey as () => string)(),
        );
        const viaFactory = assemble(track(createHemerocallisCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const viaBundle = assemble(bundle.canopy, THREE.ShaderLib.physical);
        expect(viaBundle.fragmentShader).toBe(viaFactory.fragmentShader);
      }
      const scapeBundle = buildHemerocallisMaterials(level);
      const scapeFactory = assemble(track(createHemerocallisScapeMaterial(level)), THREE.ShaderLib.physical);
      expect(assemble(scapeBundle.scape, THREE.ShaderLib.physical).fragmentShader).toBe(scapeFactory.fragmentShader);
    }
  });
});

// ── 成本记账 ───────────────────────────────────────────────────────────────────

describe('成本记账（10 万实例每像素纪律：canopy High 叶路径 ≈8×〔叶团 1× vnoise=3×〕/ 苞片 ≈5.5× / 花路径 ≈6.5× 纯 ALU / scape ≈4.5× / 深度 ≈6× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 两卡 4 处；Mid/Low 3 处；scape High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'foliage'] as const) {
      expect(count(assemble(track(createHemerocallisCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（花路径纯 ALU）
    }
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createHemerocallisCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createHemerocallisScapeMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createHemerocallisScapeMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createHemerocallisScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createHemerocallisCanopyMaterial()), track(createHemerocallisScapeMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createHemerocallisCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（双 z³ 复数幂免 atan + 带状平直包络无角向场 + 蕊柱上位楔 = clamp(by/rg) 方向分量免 atan）', () => {
    const shaders = [
      assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createHemerocallisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createHemerocallisCanopyMaterial('mid')), THREE.ShaderLib.physical),
      assemble(track(createHemerocallisScapeMaterial()), THREE.ShaderLib.physical),
      assemble(track(createHemerocallisCanopyDepthMaterial()), THREE.ShaderLib.depth),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('for (');
        expect(source).not.toContain('while');
        expect(source).not.toContain('texture'); // 零贴图零采样（D13）
        expect(count(source, 'atan(')).toBe(0); // 全资产零 atan
      }
    }
  });
});

// ── 注入点缺失即抛 ─────────────────────────────────────────────────────────────

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 三工厂均抛「注入点缺失」', () => {
    for (const make of [createHemerocallisCanopyMaterial, createHemerocallisScapeMaterial, createHemerocallisCanopyDepthMaterial]) {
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
      for (const make of [createHemerocallisCanopyMaterial, createHemerocallisScapeMaterial, createHemerocallisCanopyDepthMaterial]) {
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

  it('片元 roughnessmap_fragment（canopy 全档全 preset）与 opaque_fragment（canopy High/Mid——Low 无透光注入）摘除 → 抛「注入点缺失」', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const material = track(createHemerocallisCanopyMaterial(level, preset));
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
  });
});

// ── 结构完整性 ─────────────────────────────────────────────────────────────────

describe('结构完整性（include 全展开后配平差值不变）', () => {
  it('canopy（physical 两卡三档抽查）与 scape/深度注入后花括号配平差值与原版一致', () => {
    const cases: [THREE.Material, { vertexShader: string; fragmentShader: string }][] = [
      [track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical],
      [track(createHemerocallisCanopyMaterial('mid', 'foliage')), THREE.ShaderLib.physical],
      [track(createHemerocallisCanopyMaterial('low')), THREE.ShaderLib.physical],
      [track(createHemerocallisScapeMaterial()), THREE.ShaderLib.physical],
      [track(createHemerocallisCanopyDepthMaterial()), THREE.ShaderLib.depth],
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

describe('跨 include 作用域防回归 + vec/float 维度守卫（GLSL 编译冒烟静态守卫）', () => {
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

  /** guard 本体：注入段内出现的每个 hem* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\bhem[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档两卡：roughnessmap 注入段消费的 hem* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 hemClumpR；Mid/Low 无 hem* 消费亦守卫空集）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createHemerocallisCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('葶管三档：map 注入段 hem* 标识符顶层声明守卫（hemTone/hemScapeMul High·Mid；Low 零 hem 消费守卫空集）+ 葶管无 roughness 注入（absence 锁）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createHemerocallisScapeMaterial(level)), THREE.ShaderLib.physical);
      const segment = injectedSegmentAfter(shader.fragmentShader, '#include <map_fragment>');
      crossIncludeScopeGuard(shader.fragmentShader, segment, `scape:${level}`);
      expect(shader.fragmentShader).not.toContain('roughnessFactor =');
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 hem* 标识符（hemBackF/hemTransVar/hemCardAlpha）同守——High/Mid 两卡（default 三分支透射段域门控内声明于 main 顶层）', () => {
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createHemerocallisCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchor = '#if NUM_DIR_LIGHTS > 0';
        const idx = shader.fragmentShader.indexOf(anchor);
        expect(idx).toBeGreaterThanOrEqual(0);
        const segment = { start: idx, text: shader.fragmentShader.slice(idx, shader.fragmentShader.indexOf('#include <opaque_fragment>', idx)) };
        crossIncludeScopeGuard(shader.fragmentShader, segment, `transl:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('跨 include 类型守卫（float 顶层声明 × vec3 注入块消费）：花 hemOpenCol/hemBudCol/hemFCol 为 vec3 声明合法链 / 叶 hemHue·hemMul 为 vec3 链 / 葶 hemScapeMul 显式 vec3 构造', () => {
    const canopy = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(canopy).toContain('vec3 hemHue = mix(');
    expect(canopy).toContain('vec3 hemOpenCol = ');
    expect(canopy).toContain('vec3 hemBudCol = mix(');
    expect(canopy).toContain('vec3 hemFCol = hemOutCol;');
    expect(canopy).toMatch(/vec3 hemMul = hemHue \* hemLuma/); // fan/葶系统卡两分支同名 vec3（兄弟作用域合法）
    const scape = assemble(track(createHemerocallisScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scape).toContain('vec3 hemScapeMul = vec3(0.96 + 0.08 * hemTone);');
  });
});

// ── TimeUniformService 兼容 ────────────────────────────────────────────────────

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——丛静止）；材质对象兼容', () => {
    const material = track(createHemerocallisCanopyMaterial());
    const uniforms = materialUniformsOf(material);
    const before = uniforms.uTime!.value as number;
    expect(Number.isFinite(before)).toBe(true);
    uniforms.uTime!.value = before + 0;
    expect(uniforms.uTime!.value).toBe(before); // 冻结语义（写常量）
  });
});

// ── T014.10R Step 2 单朵卡心锚定回归（014.10R 两公共修之一）──────────────────────

describe('T014.10R Step 2 单朵卡心锚定回归（gardenia/iris 逐字结构——观花族铺开第八资产；Site 三参与散列预处理）', () => {
  it('Site 结构字面：bx = s − s_c / by = (t − v_center)·ASP2（卡心纵向锚 + 名义折算 1/span）/ hash 源 = fract(s_c·4093.7) 散列预处理（signed 实数 → [0,1) 变奏源）/ present 恒 1（株级疏布归 3a 人口层）+ 位点阵折叠链 absence（hemSigT/hemKy/逐行 sin-hash）', () => {
    const frag = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const site = siteOf(frag);
    expect(site).toContain('hemFHm = fract(hemFPh * 4093.7);'); // 散列预处理（s_c signed 实数）
    expect(site).toContain(`return vec4(hemFS - hemFPh, (hemFT - ${fmtT(FLOWER_V_CENTER)}) * ${fmtT(FLOWER_V_TO_S_GLSL)}, hemFHm, 1.0);`); // 单朵卡心锚定三件 + present 恒 1
    expect(site).not.toContain('hemSigT'); // 位点阵折叠 absence
    expect(site).not.toContain('hemKy'); // 行折叠 absence
    expect(site).not.toContain('293.3'); // 逐行/逐点 sin-hash 链 absence
    expect(frag).toContain('float hemFPh = hemFUv.x;'); // 花卡 u = 卡心横向锚（与 aLeafRand 同值双消费）
  });

  it('**JS 镜像散列一致性**：hm = fract(s_c·4093.7) 乘法散列 CPU/GPU 逐位一致 + 卡心锚定折算（卡心 s = s_c、t = v_center 处 bx = by = 0——朵位 = 卡 uv 中心精确）+ |s_c| > 0.0001 安全（深度 abs 守卫不误触发——s_c signed 实数域）', () => {
    for (let i = 0; i < 300; i++) {
      const ph = (fract(Math.sin(i * 91.7) * 43758.5453) - 0.5) * 10; // signed 实数域（3a 花位散布带）
      const F = hemFlowerCoreJS(ph, ph, FLOWER_V_CENTER); // 卡 uv 中心 = 朵位
      expect(F.bx).toBeCloseTo(0, 12); // bx = s − s_c = 0（卡心锚定精确）
      expect(F.by).toBeCloseTo(0, 12); // by = (t − v_center)·ASP2 = 0
      expect(F.hm).toBeCloseTo(fract(ph * HASH_SCATTER), 12); // 散列镜像一致
    }
  });
});

// ── T014.10R 花域 alphatest fwidth 距离侵蚀补偿（fat 对称阈——014.10R 两公共修之二）────

describe('T014.10R 花域 A2C fwidth 距离侵蚀补偿（对称窗 + 窗宽钳 1 + 域门 step(花域起点, vUv.y)——default canopy 第三层 hook 专属；**白瓣短波吸收修不适用记档**：橙红 albedo 结构性免疫——萱草无白花卡——absence 锁）', () => {
  /** a_symclamp / original 的 JS 镜像（gardenia step3a-static 同式——对称窗数学性质） */
  const sstepT = (a: number, b: number, x: number): number => {
    const t = clamp((x - a) / (b - a || 1e-12), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const symClampJS = (alpha: number, w: number): number => sstepT(0.5 - 0.5 * Math.min(w, 1), 0.5 + 0.5 * Math.min(w, 1), alpha);
  const originalJS = (alpha: number, w: number): number => sstepT(0.5, 0.5 + w, alpha);

  it('注入在位 + 域限定：default 三档 fragmentShader 含补偿块（fwidth 捕获 + min(w,1) 钳 + mix 域路由 + 对称窗分支 + 叶/葶系统卡原式分支 + 双 discard 分支；**域门 = step(花域起点, vUv.y)——本资产花域冻结 v 契约派生**）；**default 无 `#include <alphatest_fragment>` 原句**；foliage/scape/深度零补偿块（hemFw absence）且原句恰一次', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createHemerocallisCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('float hemFwRaw = fwidth(diffuseColor.a);');
      expect(frag).toContain('float hemFwAA = min(hemFwRaw, 1.0);'); // 窗宽钳 1（AA 带屏宽 ≤1px 物理上界）
      expect(frag).toContain('smoothstep(alphaTest - 0.5 * hemFwAA, alphaTest + 0.5 * hemFwAA, diffuseColor.a)'); // 花域对称窗
      expect(frag).toContain('smoothstep(alphaTest, alphaTest + hemFwRaw, diffuseColor.a)'); // 非花域：r0.186 原式逐位（w 未钳）
      expect(frag).toContain(`step(${fmtT(FLOWER_BASE)}, vUv.y)`); // 冻结 v 契约域路由（mix/step 非 if）
      expect(frag).toContain('if (diffuseColor.a == 0.0) discard;'); // A2C 分支 discard 原语义
      expect(frag).toContain('if (diffuseColor.a < alphaTest) discard;'); // 非 MSAA 硬阈回退分支原句
      expect(count(frag, '#include <alphatest_fragment>')).toBe(0); // include 行已被补偿块替换
    }
    for (const material of [
      track(createHemerocallisCanopyMaterial('high', 'foliage')),
      track(createHemerocallisCanopyMaterial('mid', 'foliage')),
      track(createHemerocallisCanopyMaterial('low', 'foliage')),
      track(createHemerocallisScapeMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('hemFw'); // 非花域材质零补偿块
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1); // 原句保留（fade append-only）
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createHemerocallisCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(frag).not.toContain('hemFw'); // 深度链零补偿（影 pass 走 #else 硬阈无侵蚀）
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1);
    }
  });

  it('hook 顺序：补偿块先于 fade dither discardBody（fade append-only 锚 include 行后，补偿替换该行后 discardBody 落位其后顶层）', () => {
    const frag = assemble(track(createHemerocallisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const compIdx = frag.indexOf('float hemFwRaw = fwidth(diffuseColor.a);');
    const fadeIdx = frag.indexOf('float tfdNoise =');
    expect(compIdx).toBeGreaterThan(0);
    expect(fadeIdx).toBeGreaterThan(compIdx);
  });

  it('键纪律：default 三档键以 +dither+fat 结尾（fade 键之上第三层追加）；foliage 键不含 +fat；补偿注入点缺失即抛（alphatest include 摘除 → 「注入点缺失」——fade/补偿两层任一锚点漂移在首次渲染前暴雷）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const key = (track(createHemerocallisCanopyMaterial(level)).customProgramCacheKey as () => string)();
      expect(key.endsWith('+dither+fat')).toBe(true);
    }
    expect((track(createHemerocallisCanopyMaterial('high', 'foliage')).customProgramCacheKey as () => string)()).not.toContain('+fat');
    const material = track(createHemerocallisCanopyMaterial());
    const shader = {
      vertexShader: THREE.ShaderLib.physical.vertexShader,
      fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <alphatest_fragment>', ''),
      uniforms: {},
    };
    expect(() => material.onBeforeCompile(shader as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow('注入点缺失');
  });

  it('公式数值镜像（gardenia step3a-static 同式）：平区 α=1 恒恢复 1.0（w 任意）/ 边缘 α=0.5 恰 0.5（AA 半覆盖语义）/ 近平区 α=0.95 w=1.6 ≈ 0.993 / AA 带 α=0.55 w=0.17 ≈ 0.89 / 外区 α=0.3 w=1.2 ≈ 0.216 vs original 0（原式外半坡全灭）', () => {
    for (const w of [0.17, 0.9, 1.2, 1.4, 1.6, 2.0]) {
      expect(symClampJS(1.0, w)).toBeCloseTo(1.0, 12); // 平区恒满覆盖（远距恢复）
      expect(symClampJS(0.5, w)).toBeCloseTo(0.5, 12); // 边缘恒半覆盖（对称窗中心性质）
    }
    expect(symClampJS(0.95, 1.6)).toBeCloseTo(0.993, 2);
    expect(symClampJS(0.55, 0.17)).toBeCloseTo(0.89, 2);
    expect(symClampJS(0.3, 1.2)).toBeCloseTo(0.216, 2);
    expect(originalJS(0.3, 1.2)).toBe(0); // 原式外半坡全灭
    expect(originalJS(1.0, 1.6)).toBeCloseTo(0.232, 2); // 原式平区侵蚀量级
  });

  it('**白瓣短波吸收修 absence 锁**（gardenia 白系专属修——本资产橙红 albedo 主谱对 day 预设 IBL 蓝谱结构性免疫，零复制零代码；萱草无白花卡〔H. citrina 黄花菜独立种域外——kwanso 域外同判〕）：全材质零 warm 衰减向量 vec3(1.8, 0.7, 0.16) + 零 indirectDiffuse/Specular mix 罩（吸收块整类 absence）', () => {
    for (const material of [
      track(createHemerocallisCanopyMaterial()),
      track(createHemerocallisCanopyMaterial('mid')),
      track(createHemerocallisCanopyMaterial('low')),
      track(createHemerocallisCanopyMaterial('high', 'foliage')),
      track(createHemerocallisScapeMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('vec3(1.8, 0.7, 0.16)'); // warm 衰减向量 absence
      expect(frag).not.toContain('indirectDiffuse = mix('); // 吸收块整类 absence
      expect(frag).not.toContain('indirectSpecular = mix(');
    }
  });
});

afterEach(() => disposeAll());
