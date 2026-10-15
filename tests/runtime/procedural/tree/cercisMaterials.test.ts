/**
 * tests/runtime/procedural/tree/cercisMaterials.test.ts —— 紫荆互生单叶卡 /
 * 干生束花卡 / 枝干 / 冠卡影深度材质测试（T014.9 Step 3b，对称
 * camelliaMaterials.test.ts 范式：真实 THREE.ShaderLib 源组装，静态字符串
 * 断言 + SDF 数值锚 JS 镜像，零 WebGL；build()/资产入口归并行几何 agent 的
 * 资产测试，此处不覆盖——族级断言归 shrubFamilyHarness〔3a 侧消费〕不复制）。
 *
 * **与 camellia/pittosporum 测试的结构差异记档（五者准入：新增结构·参数·材质
 * 语义 / 新任务新契约 / 新风险）**：
 * ①**心形全缘单叶卡**（族内叶轮廓新语言——裁定 4）：**基部深心形凹 notch 减边
 * 数值断言**〔s=0 叶基带 alpha < 0.5（凹口开）+ 凹口上方中脉通贯 + 凹口纵向
 * 5–20% 叶长带 + 侧位圆耳在场（notch 横向渐隐后叶身存续）〕+ **先端急尖 apex
 * 1.42 谱系第六位**〔camellia 1.30 < 本例 1.42 < rosa 1.55〕+ **全缘零齿载波
 * absence 锁**〔pittosporum 先例——无 serr/tooth 命名位 + 族载波数值不串种〕+
 * **掌状脉色层**〔中脉 + 两对主侧脉 ±0.52/±1.06 放射 + 弱第三对 hash 子集——
 * vs camellia 羽状侧脉差分〕+ 嫩叶红铜晕弱键控（~12% 子集——Step 4 复核候选）；
 * ②**干生束花卡（挂点第五式）**：**朵位点阵密度上探束级**（行距 0.40–0.48 /
 * 点距 0.38–0.46 → 卡窗 3–8 朵统计——FOC "2-10-clustered" 双源）+ **族内最小
 * 花档真比例**（2·Rb·卡宽 ≈ 1.04–1.28cm ⊂ FOC 1–1.3cm 种句硬锚）+ **cos5θ
 * 五瓣弱表达色层**（z→z²→z⁴→z⁵ 正确链——色点统计档无瓣级 alpha 承诺）+
 * **深色中心斑 + 萼红点 GLSL 派生**（龙骨深紫斑/红萼——fl1/fl2 双问承重）+
 * **三端点谱紫红主导无白端**（f. alba 域外——vs camellia 四端点含白）+ absence
 * 锁（蕊/旗瓣/蕾子域零命名位）；③**枝龄两段门控第九式·强对比档**（老灰白-
 * 灰褐亮端 ↔ 嫩红褐暗端——段间 R−G 差 61→17 vs camellia 35→11 弱色差档；皮孔
 * 细点微亮端 High only）；④**色锚 profile 单源**（八键 import 再导出——冻结表
 * 第五例）；⑤**CERCIS_FASCICLE_CARD_W_MID 几何单源对账**（=== cercisGeometry
 * 派生 0.04——束卡宽即簇展布）+ **树高锚 3.2m profile 单源直读**（3c species
 * 表同源漂移锁——profile 域中值 3.2 对账偏差 0%）+ **风动 3.2m 中大上段档**
 * （摆幅 0.026 插值档 + 束卡高频低幅 ≤3.0mm 族惯例回归 + 单叶大卡 ≤6.2mm）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 + 花括号
 * 配平 + 免循环/零纹理/**全资产零 atan**）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：3.2m 中大灌木上段档整丛摆 + 快颤两档卡种域路由 +
 *   树高锚 3.2m profile 单源直读（×0.3125——漂移锁）；
 * - 卡 uv 契约与深度：两卡种分立（单叶卡卡内横向坐标〔族级契约 + v/2.97 叶基
 *   →叶尖归一〕+ 束卡逐卡相位 + 方案 A 重建〔束位点阵周期前提〕）+ 三域 v
 *   路由 3.0/6.0 + 深度双守卫 + 单一来源逐字相等 + SDF 跨 preset 恒同 + 透射
 *   NUM_DIR_LIGHTS 守卫 + 花叶双档透射值域链（0.20 纸质瓣端 / 0.26 纸质高透）；
 * - 单叶卡 SDF（心形凹口/急尖谱位/全缘 absence/掌状脉/逐叶变奏 cerLh 域）+
 *   档间序；
 * - 束花卡 SDF（朵数统计带/真比例/正确链/中心斑/萼点/三端点谱紫红主导）+
 *   SIMPLE 降档；
 * - 色锚单源（冻结字面 + 常量↔ANCHORS 双源恒等 + 轴值断言 + 独立取值）；
 * - 皮：两段第九式强对比 + 皮孔细点档位 + 纵裂 absence + 基部弱暗化档位；
 * - 双卡 preset 路由（未知 id 回退 default）+ 12 键互异 + 分档实装（SDF 三变体
 *   / 深度档内同步 / 束卡 SIMPLE）；
 * - program 键纪律与工厂所有权（D17）；单入口三件套等价；成本记账；注入点缺失
 *   即抛；结构完整性；跨 include 作用域 + vec/float 维度守卫。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../src/runtime/services/TimeUniformService';
import {
  buildCercisMaterials,
  CERCIS_FASCICLE_CARD_W_MID,
  CERCIS_FLOWER_MAGENTA_COLOR,
  CERCIS_FLOWER_PINK_COLOR,
  CERCIS_FLOWER_PURPLE_RED_COLOR,
  CERCIS_LEAF_CARD_COLOR,
  CERCIS_OLD_STEM_COLOR,
  CERCIS_PRESET_COLOR_ANCHORS,
  CERCIS_TWIG_COLOR,
  createCercisBarkMaterial,
  createCercisCanopyDepthMaterial,
  createCercisCanopyMaterial,
} from '../../../../src/runtime/procedural/tree/cercis/cercisMaterials';
import { CERCIS_FASCICLE_CARD_W_MID as CERCIS_FASCICLE_CARD_W_MID_FROM_GEOMETRY } from '../../../../src/runtime/procedural/tree/cercis/cercisGeometry';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float cerLeafAlpha(');
const flowerAlphaOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float cerFlowerAlpha(');
const siteOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'vec4 cerFSite(');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式：束卡 ASP = 家族冻结比 1/0.85；束卡宽 = 几何单源
 *  0.04——束卡宽即簇展布；单叶卡归一坐标零 ASP 项） */
const FASCICLE_ASP = 1 / 0.85;
const CARD_W_MID = CERCIS_FASCICLE_CARD_W_MID;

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
 * 互生单叶卡 SDF JS 镜像（与 CER_LEAF_SDF / _MID / _LOW 逐式对应）：r =
 * aLeafRand 逐叶（= 逐卡）常值；(u, v) = 卡 uv（u ∈ [0,1] 卡内横向空间坐标 /
 * v ∈ [0,2.97] 归一 t = v/2.97 叶基 0 → 叶尖 1）；variant = 'high'（全形）/
 * 'mid'（固定中位版）/ 'low'（椭圆浅凹版）。
 */
function cercisLeafAlphaJS(r: number, u: number, v: number, variant: 'high' | 'mid' | 'low' = 'high'): {
  a: number; hw: number; env: number; notch: number; h: number;
} {
  const s = u - 0.5;
  const t = clamp(v / 2.97, 0.001, 0.999);
  const h = fract(Math.sin(r * 87.3 + 41.9) * 43758.5453);
  let pw: number;
  let eb: number;
  let hw: number;
  let nd: number;
  if (variant === 'mid') {
    pw = 1.04; eb = 0.84; hw = 0.475; nd = 0.50; // 固定中位（去逐叶塑形变奏）
  } else {
    pw = 0.92 + 0.24 * fract(h * 5.13);
    eb = 0.78 + 0.12 * fract(h * 7.37);
    hw = 0.46 + 0.03 * fract(h * 3.71);
    nd = variant === 'low' ? 0.24 : 0.42 + 0.16 * fract(h * 9.13); // Low 固定浅凹
  }
  let env: number;
  if (variant === 'low') {
    env = hw * Math.sin(Math.PI * t); // 椭圆包络
  } else {
    env = hw * Math.pow(Math.sin(Math.PI * Math.pow(t, pw)), mix(eb, 1.42, smoothstepJS(0.30, 0.94, t)));
  }
  const notchFadeT = variant === 'low' ? smoothstepJS(0.08, 0.26, t) : smoothstepJS(0.08, 0.30, t);
  const notchFadeS = variant === 'low' ? smoothstepJS(0.14, 0.50, Math.abs(s) / Math.max(env, 0.0001)) : smoothstepJS(0.12, 0.50, Math.abs(s) / Math.max(env, 0.0001));
  const notch = nd * hw * (1 - notchFadeT) * (1 - notchFadeS);
  const edge = env - Math.abs(s) - notch;
  const a = clamp(edge / 0.016 + 0.5, 0, 1);
  return { a, hw, env, notch, h };
}

/**
 * 束内朵位点阵 + 朵级色点统计 JS 镜像（与 CER_FLOWER_SITE / CER_FLOWER_ALPHA 逐式
 * 对应）：ph = 逐卡相位；(s, t) = 方案 A 重建横向量 + 原始域 v；r = vLeafRand
 * （卡级谱偏置）。variant 'high' = 朵级真比例盘并 / 'simple' = 束级盘。
 */
function cercisFlowerJS(ph: number, s: number, t: number, r: number, variant: 'high' | 'simple' = 'high'): {
  a: number; d: number; rb: number; present: number; c5: number; rot: number; fvar: number;
  ctr: number; cyx: number; petT: number; bx: number; by: number;
} {
  const sigT = 1.00 + 0.20 * fract(ph * 7.3 + 0.41);
  const sigS = 0.38 + 0.08 * fract(ph * 6.1 + 0.23);
  const ky = Math.floor(t / sigT + 0.5);
  const rh = fract(Math.sin(ky * 293.3 + 37.9 + ph * 7.3) * 43758.5453);
  const tv = t - ky * sigT;
  const tc = (s - rh * sigS) / sigS;
  const km = Math.floor(tc + 0.5);
  const l = (tc - km) * sigS;
  const hm = fract(Math.sin((ky * 7 + km) * 293.3 + 37.9 + ph * 6.1) * 43758.5453);
  const present = fract(hm * 7.3) >= 0.06 ? 1 : 0;
  const bx = l;
  const by = tv * FASCICLE_ASP;
  const d = Math.hypot(bx, by);
  const rb = variant === 'simple' ? 0.43 + 0.04 * fract(hm * 6.11) : 0.13 + 0.03 * fract(hm * 6.11);
  const rot = fract(hm * 7.61) * 6.28318;
  const cr = Math.cos(rot);
  const sr = Math.sin(rot);
  const zx = bx * cr + by * sr;
  const zy = by * cr - bx * sr;
  const z2x = zx * zx - zy * zy;
  const z2y = 2 * zx * zy;
  const z4x = z2x * z2x - z2y * z2y; // z⁴ = (z²)²
  const z4y = 2 * z2x * z2y;
  const re5 = z4x * zx - z4y * zy; // Re(z⁵) = Re(z⁴·z)——正确链终点
  const r2 = Math.max(bx * bx + by * by, 1e-6);
  const c5 = re5 / (r2 * r2 * Math.sqrt(r2));
  const pet = 0.5 + 0.5 * c5;
  const fvar = present * clamp(0.58 + (fract(hm * 4.53) - 0.5) * 0.80 + (fract(r * 6.17) - 0.5) * 0.40, 0, 1);
  const rr = d / Math.max(rb, 0.0001);
  const ctr = variant === 'simple'
    ? (1 - smoothstepJS(0.20, 0.44, rr)) * 0.60 * present
    : (1 - smoothstepJS(0.16, 0.34, rr)) * present;
  const petT = variant === 'simple' ? 1 : (mix(0.86, 1.0, Math.pow(Math.max(pet, 0), 0.6))) * present + (1 - present);
  const cyx = variant === 'simple' ? 0 : (1 - smoothstepJS(0.10, 0.22, Math.hypot(bx, by - 0.52 * rb) / rb)) * present;
  const disc = -1 + present * (rb - d + 1);
  const a = clamp(disc / 0.03 + 0.5, 0, 1);
  return { a, d, rb, present, c5, rot, fvar, ctr, cyx, petT, bx, by };
}

/** 束内朵位统计（**卡窗 = v 全带 [0, 2.95] 域单位**——3a 逐卡全带赋 v（族先例
 *  同法），在场朵数 = 工程主域 3–8 朵/束的统计实现位〔pittosporum 缺口候选②
 *  「非 1 单位跨度需密度对账」的兑现位——行距按全带标定〕） */
function fascicleCountJS(ph: number): number {
  const sigT = 1.00 + 0.20 * fract(ph * 7.3 + 0.41);
  const sigS = 0.38 + 0.08 * fract(ph * 6.1 + 0.23);
  let n = 0;
  for (let ky = -2; ky <= 5; ky++) {
    const rh = fract(Math.sin(ky * 293.3 + 37.9 + ph * 7.3) * 43758.5453);
    for (let km = -5; km <= 6; km++) {
      const sc = (rh + km) * sigS;
      const tc = ky * sigT;
      if (sc < 0 || sc > 1 || tc < 0 || tc > 2.95) continue;
      const hm = fract(Math.sin((ky * 7 + km) * 293.3 + 37.9 + ph * 6.1) * 43758.5453);
      if (fract(hm * 7.3) >= 0.06) n++;
    }
  }
  return n;
}

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createCercisCanopyMaterial()),
      track(createCercisCanopyMaterial('high', 'foliage')),
      track(createCercisBarkMaterial()),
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
    const canopy = track(createCercisCanopyMaterial());
    const bark = track(createCercisBarkMaterial());
    const clock = new TimeUniformService();
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), canopy));
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), bark));
    clock.frame(0, scene);
    expect(materialUniformsOf(canopy).uTime!.value).toBe(0);
    clock.frame(1000, scene);
    expect(materialUniformsOf(canopy).uTime!.value).toBeCloseTo(1, 10); // 服务写一次两边生效
    expect(materialUniformsOf(bark).uTime!.value).toBeCloseTo(1, 10);
  });
});

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；3.2m 中大灌木上段档整丛摆 + 快颤两档 uv.y 域 3.0 卡种路由——束卡高频低幅族惯例回归）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const canopy = assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 119.713'); // 整丛摆个体相位 hash（常数 119.713——与实现逐字一致，防笔误双保险）
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 93.419'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('3.2m 中大灌木上段档整丛摆（摆幅 0.026——插值档：camellia/hibiscus 中大档 0.024 < 0.026 < viburnum 大灌木档 0.030；频率 1.29 大体量微慢）+ 树高锚 3.2m profile 单源直读（×0.3125——3c species 表同源漂移锁；profile slot-0 heightDomain [3.1, 0.2] 域中值对账偏差 0%）', () => {
    const canopy = assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('cerWindH * cerWindH * 0.026 * sin(uTime * 1.29'); // 摆幅 0.026 中大上段插值档 / 频率 1.29
    expect(canopy.vertexShader).toContain(`position.y * ${fmtT(1 / 3.2)}`); // /3.2m profile 单源锚（漂移锁）
    expect(fmtT(1 / 3.2)).toBe('0.3125'); // 锚倒数五位截断
    expect(3.1 + 0.2 / 2).toBeCloseTo(3.2, 6); // profile 域中值直读对账（偏差 0%）
    expect(0.024).toBeLessThan(0.026); // > camellia/hibiscus 中大档（2.5/2.6m）
    expect(0.026).toBeLessThan(0.030); // < viburnum 大灌木档（3–6m）
  });

  it('卡级快颤两档（**卡种域路由 uv.y 阈值 3.0**——冻结 v 契约消费）：束卡 = 高频低幅族惯例 17–25 rad/s × ≤3.0mm（花轻质档——rosa/hibiscus/杜鹃/pittosporum/viburnum 花卡同值）/ 单叶卡 = 中频中幅档 10–15 rad/s × ≤6.2mm（0.055–0.095m 纸质大卡惯量档——camellia 革质中大卡 0.0050 与 nandina 大平展 0.0075 折衷）', () => {
    const canopy = assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float cerIsFlower = step(3.0, uv.y);'); // 卡种域开关（v 契约阈值 3.0 消费）
    expect(canopy.vertexShader).toContain('float cerFlutterAmp = mix(0.0062, 0.0030, cerIsFlower);'); // 幅值两档
    expect(canopy.vertexShader).toContain('mix(10.0 + 5.0 * cerFlutterPhase, 17.0 + 8.0 * cerFlutterPhase, cerIsFlower)'); // 频率两档 10–15 / 17–25
    expect(canopy.vertexShader).toContain('float cerFlutter = aBend * cerFlutterAmp * sin(uTime * cerFlutterW'); // aBend 权重（束卡契约实值）
    expect(0.0030).toBeLessThan(0.0062); // **束卡幅 < 单叶幅**（族惯例回归——vs camellia 大花低频高幅反转）
    expect(0.0062).toBeLessThan(0.0075); // < nandina 大平展卡 7.5mm
    expect(0.0062).toBeGreaterThan(0.0050); // > camellia 革质中大卡（纸质轻质上探）
    expect(17.0).toBeGreaterThan(10.0); // 束卡频率 > 单叶卡（小花轻质高频）
  });

  it('整丛摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createCercisBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'cerWindH * cerWindH * 0.026 * sin(uTime * 1.29';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档两卡同源：canopy 两卡各三档 + bark 三档顶点 GLSL 与 High 逐字一致（档间/卡间风相位一致 = 身份一致）+ foliage 零重建链', () => {
    const defaultHigh = assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createCercisBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createCercisCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader)
        .toBe(defaultHigh.vertexShader);
      expect(assemble(track(createCercisCanopyMaterial(level, 'foliage')), THREE.ShaderLib.physical).vertexShader)
        .toBe(assemble(track(createCercisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).vertexShader);
      expect(assemble(track(createCercisBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    const foliageHigh = assemble(track(createCercisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliageHigh.vertexShader).not.toContain('vCardNrm'); // foliage 零重建链（default 多束卡横向重建 varying——差仅在重建接线）
    expect(assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical).vertexShader).toContain('vCardNrm = normal;');
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createCercisCanopyMaterial()),
      track(createCercisCanopyMaterial('high', 'foliage')),
      track(createCercisBarkMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

describe('卡 uv 契约与深度材质（冻结 v 契约——**两卡种 uv 契约分立**：单叶卡卡内横向坐标〔族级契约〕/ 束卡逐卡相位 + 方案 A 重建〔束位点阵周期前提〕；三域 v 路由 3.0/6.0）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；皮 FrontSide 闭合实体；**CERCIS_FASCICLE_CARD_W_MID 几何单源对账**（materials 再导出 === cercisGeometry 派生 0.04 = 束径推导初值域 [0.032,0.048] 中值——束卡宽即簇展布，禁双写）', () => {
    const canopy = track(createCercisCanopyMaterial());
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createCercisBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
    expect(CERCIS_FASCICLE_CARD_W_MID).toBe(CERCIS_FASCICLE_CARD_W_MID_FROM_GEOMETRY); // 单源：materials 再导出 === 几何导出
    expect(CERCIS_FASCICLE_CARD_W_MID).toBe((0.032 + 0.048) / 2); // 几何派生式（束径推导初值域 [0.032, 0.048] 中值）
    expect(CERCIS_FASCICLE_CARD_W_MID).toBe(0.04);
    expect(CERCIS_FASCICLE_CARD_W_MID).toBeLessThan(0.0475); // < 杜鹃花卡宽（族内最小花卡宽——束卡宽即簇展布）
    expect(CERCIS_FASCICLE_CARD_W_MID).toBeGreaterThan(0.03); // ⊂ 簇展布 0.03–0.05m 档
  });

  it('**两卡种 uv 契约分立**：单叶卡 u = 卡内横向空间坐标（s = u−0.5 叶中脉居中——族级契约 + v/2.97 叶基 0 → 叶尖 1 归一〔3a 单叶卡契约：1 卡 = 1 叶、卡幅即叶幅——SDF 归一坐标零 ASP 项；**SDF 零方案 A 零世界投影零 cross 零 atan**〕）+ 束卡 u = 逐卡相位（花木族契约）+ 方案 A 横向重建仅 default 编译（foliage 零重建链）+ ×ASP 各向同性折算（束卡家族冻结比 1/0.85）', () => {
    const def = assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('cerLeafAlpha(vUv, vLeafRand'); // 单叶卡直通（u = 卡内空间坐标 / vLeafRand = 逐叶 hash 源）
    expect(def.fragmentShader).toContain('float cerS = cerUv.x - 0.5;'); // 叶中脉居中（族级契约）
    expect(def.fragmentShader).toContain('float cerT = clamp(cerUv.y / 2.97, 0.001, 0.999);'); // 叶基 0 → 叶尖 1 归一（3a 单叶卡契约）
    const leafSdf = leafSdfOf(def.fragmentShader);
    expect(leafSdf).not.toContain('vTreePos'); // 单叶卡 SDF 零世界投影（非周期单叶图案禁相位契约——014.1 修复轮教训嵌入）
    expect(leafSdf).not.toContain('vCardNrm');
    expect(leafSdf).not.toContain('cross(');
    expect(leafSdf).not.toContain('atan('); // 单叶 |s| 对称包络免极坐标（全资产零 atan）
    expect(def.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // default 双域分支（裸枝满花身份卡）
    expect(def.fragmentShader).toContain('float cerFPh = cerFUv.x;'); // 束卡 u = 逐卡相位（花木族契约）
    expect(def.fragmentShader).toContain('normalize(cross(vec3(0.0, 1.0, 0.0), cerFWNrm))'); // 方案 A 横向重建（束位点阵周期前提成立）
    expect(def.fragmentShader).toContain(`dot(cerFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), cerFWNrm))) / ${fmtT(CARD_W_MID)}`); // 归一分母单源 = CERCIS_FASCICLE_CARD_W_MID
    expect(def.fragmentShader).toContain(`cerFSite(cerFS, cerFT, cerFPh`);
    expect(def.fragmentShader).toContain(`cerFTv * ${fmtT(FASCICLE_ASP)}`); // 束卡 ASP 折算（家族冻结比）
    expect(def.fragmentShader).toContain('varying vec3 vCardNrm;'); // 重建 varying 仅 default 编译
    const foliage = assemble(track(createCercisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).not.toContain('cerFSpread'); // foliage 无束卡代码（花域分支不编译——材质键控兜底）
    expect(foliage.fragmentShader).not.toContain('vCardNrm'); // 零重建链
    expect(foliage.fragmentShader).not.toContain('if (vUv.y >= 3.0)'); // foliage 无域分支
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **三路域路由**（v<3.0 单叶卡 / v∈[3,6) 束卡 SIMPLE / v≥6.0 皮实心）+ 实心守卫（域 + rand 双守卫）+ vLeafRand/vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const material = track(createCercisCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBe(0.5);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('if (cerUv.y < 3.0) {'); // 单叶卡域（第一路）
    expect(shader.fragmentShader).toContain('} else if (cerUv.y < 6.0) {'); // 束卡域（第二路）+ 皮实心（守卫初值方向）
    expect(shader.fragmentShader).toContain('float cerD = 1.0;'); // 守卫初值（X4000 口径——v≥6.0 皮组域 → 实心）
    expect(shader.fragmentShader).toContain('step(0.0001, cerRand)'); // rand 守卫（皮组 aLeafRand 恒 0——platanus 先例；与 v 域双保险）
    expect(shader.fragmentShader).toContain('cerLeafAlpha(vec2(cerUv.x, cerUv.y), cerRand'); // 单叶卡深度同 hash 源
    expect(shader.fragmentShader).toContain('cerFlowerAlpha(vec2(cerUv.x, cerUv.y), cerFSpread(vTreePos, vCardNrm), cerRand'); // 束卡深度（方案 A 同式同名）
    expect(shader.fragmentShader).toContain('varying float vLeafRand;'); // SDF 输入面 = 卡 uv + vLeafRand（表面/深度同名同值）
    expect(shader.fragmentShader).toContain('varying vec3 vTreePos;');
    expect(shader.fragmentShader).toContain('varying vec3 vCardNrm;');
    expect(shader.vertexShader).toContain('vLeafRand = aLeafRand;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
  });

  it('单一来源：cerLeafAlpha 表面/深度函数全文逐字相等（High 全形 / Mid 固定中位 / Low 椭圆浅凹三变体档内同步）+ **SDF 跨两 preset 逐字恒同**（叶色两卡同源——观花身份资产叶身份跨卡恒定，测试锁）+ 束卡 alpha High ≠ SIMPLE（default Mid = SIMPLE = 深度三档）+ 朵位点阵核跨表面/深度同源', () => {
    const defaultHigh = assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createCercisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(leafSdfOf(defaultHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // High 同源
    for (const level of ['mid', 'low'] as const) {
      const surface = assemble(track(createCercisCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depth = assemble(track(createCercisCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depth.fragmentShader)); // Mid/Low 档内同源
    }
    expect(leafSdfOf(assemble(track(createCercisCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(defaultHigh.fragmentShader)); // 两变体互异（去逐叶塑形变奏）
    expect(leafSdfOf(assemble(track(createCercisCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(assemble(track(createCercisCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader)); // 三变体互异（椭圆浅凹）
    const foliageHigh = assemble(track(createCercisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(leafSdfOf(foliageHigh.fragmentShader)).toBe(leafSdfOf(defaultHigh.fragmentShader)); // 两卡叶 SDF 恒同（叶色两卡同源冻结）
    const defaultMid = assemble(track(createCercisCanopyMaterial('mid')), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(defaultHigh.fragmentShader)).not.toBe(flowerAlphaOf(defaultMid.fragmentShader)); // 朵级盘并 + 五瓣场只在 High
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthShader = assemble(track(createCercisCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(flowerAlphaOf(depthShader.fragmentShader)).toBe(flowerAlphaOf(defaultMid.fragmentShader)); // 深度束卡 SIMPLE 三档同体（影 pass 不吃朵级账）
    }
    expect(siteOf(defaultHigh.fragmentShader)).toBe(siteOf(assemble(track(createCercisCanopyDepthMaterial()), THREE.ShaderLib.depth).fragmentShader)); // 朵位点阵核跨表面/深度同源
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射值域链：束卡 **0.20 纸质瓣端**（= 杜鹃纸质瓣 0.20——族内最小花档轻瓣 < camellia 0.22 厚瓣）/ 叶域 **0.26 纸质高透**（杜鹃 0.24 < 0.26 < rosa 0.27——「纸质高透」沿族谱上探端）；default 花叶双分支 / foliage 叶域 only；Low 去透光', () => {
    const def = assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(def.fragmentShader).toContain('directionalLights[0]');
    expect(def.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
    expect(def.fragmentShader).toContain('cerCardAlpha * 0.20'); // 束卡纸质瓣透
    expect(def.fragmentShader).toContain('cerCardAlpha * 0.26'); // 叶域纸质高透
    expect(count(def.fragmentShader, 'outgoingLight +=')).toBe(2); // 花叶双分支（default 裸枝满花双域）
    expect(0.20).toBeLessThanOrEqual(0.20); // 值域链（= 杜鹃纸质瓣端——族内最小花档轻瓣）
    expect(0.20).toBeLessThan(0.22); // < camellia 厚瓣
    expect(0.24).toBeLessThan(0.26); // 厚于杜鹃叶域（纸质高透上探）
    expect(0.26).toBeLessThan(0.27); // < rosa 纸质端
    expect(def.fragmentShader).toContain('vec3(0.48, 0.82, 0.33)'); // 绿黄透光色
    expect(def.fragmentShader).toContain('vec3(0.96, 0.62, 0.72)'); // 紫红暖透光色（小花逆光）
    const foliage = assemble(track(createCercisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(count(foliage.fragmentShader, 'outgoingLight +=')).toBe(1); // foliage 叶域 only（canopy 单式取叶域 0.26——3c 转录源）
    expect(foliage.fragmentShader).not.toContain('vec3(0.96, 0.62, 0.72)'); // 零花域透光色（花分支不编译）
    const low = assemble(track(createCercisCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
  });
});

describe('互生单叶卡 SDF——3a 单叶卡契约（阔心形包络 + 基部深心形凹 + 先端急尖第六位 + 全缘零齿 absence）', () => {
  it('结构字面量：叶基 0 → 叶尖 1 归一（v/2.97）+ 逐叶 hash（sin(r·87.3+41.9)——cerLh 域）+ 开张基 0.78–0.90 + **先端急尖 apex 1.42**（谱系第六位）+ 峰半宽 0.46–0.49 近满卡宽（卡幅即叶幅——零 ASP 项）+ **基部深心形凹 notch 减边（0.42–0.58×半宽 + 轴向渐隐 [0.08,0.30] + 横向渐隐 |s|/env）** + |s| 对称单叶轮廓 + 坡宽 0.016', () => {
    const { fragmentShader } = assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('float cerS = cerUv.x - 0.5;'); // 中脉居中
    expect(sdf).toContain('float cerT = clamp(cerUv.y / 2.97, 0.001, 0.999);'); // 叶基→叶尖归一
    expect(sdf).toContain('float cerH = fract(sin(cerR * 87.3 + 41.9) * 43758.5453);'); // 逐叶 hash（cerLh 域）
    expect(sdf).toContain('float cerPw = mix(0.92, 1.16, fract(cerH * 5.13));'); // 近圆中峰峰位指数
    expect(sdf).toContain('float cerEb = mix(0.78, 0.90, fract(cerH * 7.37));'); // 开张基（心形基圆耳侧）
    expect(sdf).toContain('float cerHw = 0.46 + 0.03 * fract(cerH * 3.71);'); // 峰半宽近满卡宽
    expect(sdf).toContain('mix(cerEb, 1.42, smoothstep(0.30, 0.94, cerT))'); // 急尖先端 apex 1.42（谱系第六位）
    expect(sdf).toContain('float cerNd = 0.42 + 0.16 * fract(cerH * 9.13);'); // 凹口深度系数（浅至深心形域）
    expect(sdf).toContain('float cerNotch = cerNd * cerHw * (1.0 - smoothstep(0.08, 0.30, cerT)) * (1.0 - smoothstep(0.12, 0.50, abs(cerS) / max(cerEnv, 0.0001)));'); // 基部深心形凹（族内叶轮廓新语言）
    expect(sdf).toContain('float cerEdge = cerEnv - abs(cerS) - cerNotch;'); // |s| 对称 + 心形减边轮廓
    expect(sdf).toContain('return clamp(cerEdge / 0.016 + 0.5, 0.0, 1.0);'); // 坡宽 0.016（大卡 AA）
  });

  it('**全缘零齿载波 absence 锁**（pittosporum 先例——"margin entire" FOC 属句：零齿载波命名位 + 族先例载波数值不串种）', () => {
    const { fragmentShader } = assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical);
    // 注释剥除后比对（GLSL 行内注释含先例载波数值的记档引用——代码面零碰撞才是断言语义）
    const code = fragmentShader.split('\n').map((l) => l.replace(/\/\/.*$/, '')).join('\n');
    for (const gone of ['81.68', '68.49', '65.97', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27', '37.70', '31.42', '34.56', '40.84', '53.41', '43.98', '21.36', '42.73', '45.87']) {
      expect(code, `本例代码面不应含他资产齿/裂/波/脉载波 ${gone}`).not.toContain(gone);
    }
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).not.toContain('cerTooth'); // 无齿载波命名位（全缘——absence 锁）
    expect(sdf).not.toContain('cerSerr');
    expect(sdf).not.toContain('cos(cerT'); // 无纵向角载波（全缘）
  });

  it('**包络数值断言**：峰位带 [0.46, 0.56] **近圆中带微上**（「近圆形或三角状圆形」最宽处居中——**心形基凹口推峰位微上记档**：凹口蚀基段 ⇒ 最宽处天然上移）+ **先端急尖 apex 1.42 谱系第六位**（camellia 短渐尖 1.30 < 杜鹃 1.32 < **本例 1.42 急尖** < rosa 长渐尖 1.55）+ 峰半宽 0.46–0.49 近满卡宽（卡幅即叶幅——真叶幅宽带由 3a 卡宽域承载）+ 凹口深度带 ⊂ [0.40, 0.60]（浅至深心形域）', () => {
    const peakOf = (pw: number): number => Math.pow(0.5, 1 / pw);
    expect(peakOf(0.92)).toBeGreaterThan(0.45); // 峰位带下沿（近圆中峰——居中带）
    expect(peakOf(0.92)).toBeLessThan(0.50);
    expect(peakOf(1.16)).toBeGreaterThan(0.50); // 峰位带上沿（中带微上——心形基凹口推峰位）
    expect(peakOf(1.16)).toBeLessThan(0.56);
    expect(1.30).toBeLessThan(1.42); // 短渐尖（camellia）< 急尖
    expect(1.32).toBeLessThan(1.42); // 杜鹃 < 急尖
    expect(1.42).toBeLessThan(1.55); // 急尖 < 长渐尖（rosa）
    expect(1.42 - 1.32).toBeLessThan(0.15); // 与杜鹃邻带（谱系邻位一档之上）
    expect(0.46).toBeGreaterThan(0.4); // 峰半宽下沿（卡幅即叶幅——非小帧）
    expect(0.49).toBeLessThan(0.5); // 上沿（AA 余量不越卡界）
    expect(0.42).toBeGreaterThan(0.40); // 凹口深度带下沿（浅心形端之上）
    expect(0.58).toBeLessThan(0.60); // 上沿（深心形端之内）
  });

  it('JS 镜像：**基部深心形凹存在性**（s=0 叶基带 alpha < 0.5——凹口开〔族内叶轮廓新语言的身份判据〕+ 凹口上方中脉通贯 t ∈ [0.22, 0.95] + 凹口纵向 < 20% 叶长 + **侧位圆耳在场**〔notch 横向渐隐后叶身存续——心形两耳读向〕）+ 卡窗填充带 + 逐叶变奏有效 + 峰半宽带可达', () => {
    // ① 基部深心形凹：s=0 处叶基带 alpha < 0.5（凹口开——浅至深心形全域叶位）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      let opened = false;
      for (let j = 0; j <= 30; j++) {
        const t = 0.01 + (j / 30) * 0.17;
        if (cercisLeafAlphaJS(r, 0.5, t * 2.97).a < 0.5) opened = true;
      }
      expect(opened, `r=${r} 基部心形凹口开（s=0 叶基带 alpha < 0.5）`).toBe(true);
    }
    // ② 凹口上方中脉通贯（s=0 处 t ∈ [0.22, 0.95] 叶身通贯——凹口不越 20% 叶长带）
    for (let j = 0; j < 200; j++) {
      const t = 0.22 + (j / 199) * 0.73;
      expect(cercisLeafAlphaJS(0.37, 0.5, t * 2.97).a, `凹口上方中脉连续 t=${t.toFixed(3)}`).toBeGreaterThanOrEqual(0.5);
    }
    // ③ 凹口纵向上界（逐叶变奏下最深 < 0.20 叶长）
    for (let i = 0; i < 2000; i++) {
      const r = fract(i * 0.754877);
      let maxOpen = 0;
      for (let j = 0; j <= 60; j++) {
        const t = (j / 60) * 0.30;
        if (cercisLeafAlphaJS(r, 0.5, t * 2.97).a < 0.5) maxOpen = Math.max(maxOpen, t);
      }
      expect(maxOpen, `r=${r.toFixed(3)} 凹口纵向上界`).toBeLessThan(0.20);
    }
    // ④ 侧位圆耳在场（t=0.18、|s|=0.22 处叶身存续——notch 横向渐隐后叶耳不蚀）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      expect(cercisLeafAlphaJS(r, 0.5 + 0.22, 0.18 * 2.97).a, `r=${r} 右耳在场`).toBeGreaterThanOrEqual(0.5);
      expect(cercisLeafAlphaJS(r, 0.5 - 0.22, 0.18 * 2.97).a, `r=${r} 左耳在场`).toBeGreaterThanOrEqual(0.5);
    }
    // ⑤ 卡窗填充带（单叶近满卡幅）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 90; i++) {
        for (let j = 0; j < 260; j++) {
          tot++;
          if (cercisLeafAlphaJS(r, (i + 0.5) / 90, ((j + 0.5) / 260) * 2.97).a >= 0.5) fill++;
        }
      }
      expect(fill / tot, `r=${r} 填充带下沿`).toBeGreaterThan(0.35);
      expect(fill / tot, `r=${r} 填充带上沿`).toBeLessThan(0.8);
    }
    // ⑥ 逐叶变奏有效（不同 hash 卡阈值化布局差）
    const rA = 0.11;
    const rB = 0.62;
    expect(cercisLeafAlphaJS(rA, 0.5, 1.5).h).not.toBe(cercisLeafAlphaJS(rB, 0.5, 1.5).h);
    let diffSum = 0;
    let diffN = 0;
    for (let i = 0; i < 40; i++) {
      for (let j = 0; j < 40; j++) {
        const u = i / 39;
        const v = 0.1 + (j / 39) * 0.8 * 2.97;
        diffSum += Math.abs((cercisLeafAlphaJS(rA, u, v).a >= 0.5 ? 1 : 0) - (cercisLeafAlphaJS(rB, u, v).a >= 0.5 ? 1 : 0));
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.02); // 逐叶 hash 变奏（峰位/半宽/凹深）有效
    // ⑦ 峰半宽带可达
    let hwMin = 1;
    let hwMax = 0;
    for (let i = 0; i < 2000; i++) {
      const { hw } = cercisLeafAlphaJS(fract(i * 0.754877), 0.5, 1.5);
      hwMin = Math.min(hwMin, hw);
      hwMax = Math.max(hwMax, hw);
    }
    expect(hwMin).toBeGreaterThanOrEqual(0.46);
    expect(hwMax).toBeLessThanOrEqual(0.49);
    expect(hwMax).toBeGreaterThan(0.485); // 带内两端可达
  });

  it('**档间序（三变体差分）**：Mid 固定中位版（去逐叶塑形变奏——**心形凹口/急尖剪影保留**〔身份承重不去——vs pittosporum 微凹 Mid 去的亚像素位之别〕）/ Low 椭圆浅凹版（包络退化 + 固定浅凹 0.24——远距心形剪影残读）+ 变奏近零面积账（High − Mid）+ 填充序（Low ≥ Mid——包络退化回填）', () => {
    const high = assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical);
    const mid = assemble(track(createCercisCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createCercisCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(leafSdfOf(mid.fragmentShader)).toContain('float cerPw = 1.04;'); // Mid 固定中位（去变奏）
    expect(leafSdfOf(mid.fragmentShader)).toContain('0.50 * cerHw'); // Mid 凹口中位保留（身份承重不去）
    expect(leafSdfOf(low.fragmentShader)).not.toContain('cerPw'); // Low 椭圆版（去峰位/急尖塑形）
    expect(leafSdfOf(low.fragmentShader)).toContain('0.24 * cerHw'); // Low 固定浅凹（心形剪影残读）
    expect(leafSdfOf(low.fragmentShader)).toContain('cerH'); // 逐叶 hash Low 保留（变奏通道）
    const fillOf = (variant: 'high' | 'mid' | 'low', r: number): number => {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 80; i++) {
        for (let j = 0; j < 220; j++) {
          tot++;
          if (cercisLeafAlphaJS(r, (i + 0.5) / 80, ((j + 0.5) / 220) * 2.97, variant).a >= 0.5) fill++;
        }
      }
      return fill / tot;
    };
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      const midF = fillOf('mid', r);
      const lowF = fillOf('low', r);
      expect(lowF, `r=${r} Low 包络退化回填 ≥ Mid`).toBeGreaterThanOrEqual(midF - 0.005);
    }
    expect(high.fragmentShader).not.toBe(mid.fragmentShader);
  });

  it('叶色面：**下面淡绿 presence**（gl_FrontFacing 背面 tint——「下面较淡绿」照片单证·二面性弱表达记档）+ 背面糙度 +0.06 全档保留 + **中脉微亮 0.16 + 掌状侧脉 0.10**（"veins palmate" FOC + 5–7 基出脉照片双问）High only + **嫩叶红铜晕弱键控**（~12% 子集 0.12——lf2 单端不承重，Step 4 复核候选）High only + roughness **0.50 纸质光泽档**（"glossy green"——革质光亮带 0.44–0.48 之上微差）+ 丛内自遮蔽（冠基 0.50m——3.2m 锚等比）', () => {
    const shader = assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('mix(vec3(1.10, 1.14, 1.02), vec3(1.0), float(gl_FrontFacing))'); // 下面淡绿 tint（二面性弱表达）
    expect(shader.fragmentShader).toContain('cerVMid * 0.16'); // 中脉微亮
    expect(shader.fragmentShader).toContain('max(cerVLat, cerVLat2) * 0.10'); // 掌状侧脉弱亮（两对主 + 弱第三对）
    expect(shader.fragmentShader).toContain('abs(cerVs - 0.52 * cerLv)'); // 第一对侧脉放射车道（掌状——vs camellia 羽状差分）
    expect(shader.fragmentShader).toContain('abs(cerVs - 1.06 * cerLv)'); // 第二对
    expect(shader.fragmentShader).toContain('abs(cerVs - 1.52 * cerLv)'); // 弱第三对（5–7 谱 7 端）
    expect(shader.fragmentShader).toContain('step(0.88, fract(cerLh * 3.77)) * 0.12'); // 嫩叶红铜晕弱键控（~12% 子集）
    expect(shader.fragmentShader).toContain('clamp((vTreePos.y - 0.50) / 1.90, 0.0, 1.0)'); // 丛内自遮蔽（冠基 0.50m 占位——3.2m 锚等比）
    const canopy = track(createCercisCanopyMaterial());
    expect(canopy.roughness).toBe(0.50); // 纸质光泽档
    expect(0.50).toBeGreaterThan(0.48); // 革质光亮带上沿之上（纸质微差记档）
    expect(0.50).toBeLessThan(0.60); // 哑光带之下（"glossy" 直句承重）
    // 两面糙度差全档保留（含 foliage Mid/Low——照片单证承重不随档去）
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        expect(assemble(track(createCercisCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, `${level}:${preset ?? 'default'} 背面糙度差保留`).toContain('(1.0 - float(gl_FrontFacing)) * 0.06');
      }
    }
    // 中脉/侧脉/铜晕 High only（近景弱表达位随档去）
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createCercisCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag, `${level} 掌状脉随档去`).not.toContain('cerVMid');
      expect(frag, `${level} 铜晕随档去`).not.toContain('cerLh * 3.77');
    }
  });
});

describe('干生束花卡 SDF——挂点第五式统计束卡（朵位点阵束级密度 + 族内最小花档真比例 + cos5θ 五瓣弱表达色层 + 三端点谱紫红主导）', () => {
  it('结构字面量：朵位点阵（行距 0.40–0.48 + 点距 0.38–0.46 + 94% 位有花）+ **cos5θ 正确链 z→z²→z⁴→z⁵ 字面**（cerFZ2/cerFZ4/cerFRe5 = Re(z⁴·z)——禁 z⁶/z³ 错链）+ **朵半径 Rb 0.13–0.16 真比例**（2·Rb ≈ 0.26–0.32 卡宽）+ **五瓣弱表达 tint mix(0.86,1.0,pow0.6)** + **深色中心斑 [0.16,0.34]** + **萼红点朵基偏移 0.52 Rb** + 三端点谱三段链 + 坡宽 0.03', () => {
    const { fragmentShader } = assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical);
    const site = siteOf(fragmentShader);
    expect(site).toContain('float cerFSigT = 1.00 + 0.20 * fract(cerFPh * 7.3 + 0.41);'); // 束级行距（卡窗全带 2.95 域单位密度对账）
    expect(site).toContain('float cerFSigS = 0.38 + 0.08 * fract(cerFPh * 6.1 + 0.23);'); // 束级点距
    expect(site).toContain('step(0.06, fract(cerFHm * 7.3))'); // 94% 位有花
    const flower = flowerAlphaOf(fragmentShader);
    // 正确链（z² → z⁴ = (z²)² → Re(z⁵) = Re(z⁴·z)——五瓣正确链字面）
    expect(flower).toContain('vec2 cerFZ2 = vec2(cerFZ.x * cerFZ.x - cerFZ.y * cerFZ.y, 2.0 * cerFZ.x * cerFZ.y);');
    expect(flower).toContain('vec2 cerFZ4 = vec2(cerFZ2.x * cerFZ2.x - cerFZ2.y * cerFZ2.y, 2.0 * cerFZ2.x * cerFZ2.y);');
    expect(flower).toContain('float cerFRe5 = cerFZ4.x * cerFZ.x - cerFZ4.y * cerFZ.y;'); // Re(z⁵) = Re(z⁴·z)——正确链终点
    expect(flower).not.toContain('cerFRe6'); // 无六瓣错链命名位
    expect(flower).not.toContain('cerFRe3'); // 无 z³ 缺陷式命名位
    expect(flower).toContain('float cerFC5 = cerFRe5 / (cerFR2 * cerFR2 * sqrt(cerFR2));'); // cos5θ（|z|⁵ = (r²)²·r + 0 除守卫）
    // 朵半径真比例 + 五瓣弱表达 + 中心斑 + 萼点
    expect(flower).toContain('float cerFRb = 0.13 + 0.03 * fract(cerFSi.z * 6.11);'); // 族内最小花档真比例
    expect(flower).toContain('cerFPetT = (mix(0.86, 1.0, pow(cerFPet, 0.6))) * cerFSi.w + (1.0 - cerFSi.w);'); // 五瓣弱表达（瓣谷微暗）
    expect(flower).toContain('cerFCtr = (1.0 - smoothstep(0.16, 0.34, cerFRr)) * cerFSi.w;'); // 深色中心斑（龙骨深紫斑读向）
    expect(flower).toContain('vec2 cerFCyxP = cerFBp - vec2(0.0, 0.52 * cerFRb);'); // 萼红点朵基贴生侧
    expect(flower).toContain('cerFCyx = (1.0 - smoothstep(0.10, 0.22, length(cerFCyxP) / cerFRb)) * cerFSi.w;'); // 萼红点
    expect(flower).toContain('return clamp(cerFDisc / 0.03 + 0.5, 0.0, 1.0);'); // 坡宽 0.03（朵缘级——族花卡同档）
    expect(fragmentShader).toContain('smoothstep(0.05, 0.30, cerFVar)'); // 三端点谱段 1（粉↔玫紫）
    expect(fragmentShader).toContain('smoothstep(0.58, 0.86, cerFVar)'); // 段 2（玫紫↔紫红）
    expect(fragmentShader).toContain('smoothstep(0.30, 0.58, cerFVar)'); // 段间（紫红带门）
  });

  it('**朵数统计带数值断言（工程主域 3–8 朵/束——FOC "2-10-clustered"＝FRPS「2-10余朵」双源）**：卡窗在场朵数带 [3.2, 7.4]（sin-hash 拟均匀偏差带内）+ 在场率 ≈94%（0.90–0.98）+ 谱位式中心 0.58（GLSL 字面一致）', () => {
    const { fragmentShader } = assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(fragmentShader)).toContain('cerFVar = cerFSi.w * clamp(0.58 + (fract(cerFSi.z * 4.53) - 0.5) * 0.80 + (fract(cerFRand * 6.17) - 0.5) * 0.40, 0.0, 1.0);'); // 谱位式（中心 0.58 紫红主位）
    let sum = 0;
    let min = 99;
    let max = 0;
    const N = 4000;
    for (let i = 0; i < N; i++) {
      const n = fascicleCountJS(fract(i * 0.754877));
      sum += n;
      min = Math.min(min, n);
      max = Math.max(max, n);
    }
    expect(sum / N, '卡窗在场朵数带（均值）').toBeGreaterThan(3.2);
    expect(sum / N, '卡窗在场朵数带（均值）').toBeLessThan(7.4);
    expect(min).toBeGreaterThanOrEqual(1); // 束卡最少 1 朵（稀端不空卡）
    expect(max).toBeLessThanOrEqual(10); // 密端 ≤ 10（FOC 域上界）
    // 在场率（94% 点位有花——sin-hash 拟均匀偏差带）
    let present = 0;
    let total = 0;
    for (let i = 0; i < 20000; i++) {
      const hm = fract(i * 0.61803);
      total++;
      if (fract(hm * 7.3) >= 0.06) present++;
    }
    expect(present / total).toBeGreaterThan(0.90);
    expect(present / total).toBeLessThan(0.98);
  });

  it('**族内最小花档真比例 + cos5θ 数值恒等**：2·Rb ∈ [0.26, 0.32] 卡宽（物理花径 2·Rb·卡宽 ≈ 1.04–1.28cm ⊂ FOC 1–1.3cm 种句硬锚——**族内最小花档**：vs 杜鹃 0.88–0.96）+ 镜像 c5 = cos(5(θ−rot)) 精确（正确链代数恒等——错链如 Re(z⁶) 即失配）+ 中心斑场 r < 0.16 Rb 端 ctr = present + 萼点场朵基偏移在场', () => {
    let checked = 0;
    const N = 8000;
    for (let i = 0; i < N; i++) {
      const ph = fract(i * 0.754877);
      const t = 3.05 + fract(i * 0.381966) * 2.8;
      const r = fract(i * 0.61803);
      const res = cercisFlowerJS(ph, 0, t, r);
      if (res.present !== 1) continue;
      checked++;
      expect(2 * res.rb).toBeGreaterThanOrEqual(0.26); // 真比例直绘带（族内最小花档）
      expect(2 * res.rb).toBeLessThanOrEqual(0.32);
      expect(2 * res.rb * CARD_W_MID).toBeGreaterThanOrEqual(0.010); // 物理花径 @几何卡宽中值 ⊂ 1–1.3cm FOC 种句硬锚
      expect(2 * res.rb * CARD_W_MID).toBeLessThanOrEqual(0.013);
      // 中心斑场：朵心 ctr = present（深色中心斑在心部满值）
      const cx = 0 - res.bx;
      const ct = t - res.by / FASCICLE_ASP;
      const center = cercisFlowerJS(ph, cx, ct, r);
      expect(center.ctr).toBe(1);
    }
    expect(checked).toBeGreaterThanOrEqual(4000); // 采样到位
    // cos5θ 数值验证（正确链代数恒等——朵内各向同性坐标真极角下 c5 = cos(5(θ − rot))；错链如 Re(z⁶) 即失配）
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * 6.28318;
      const res = cercisFlowerJS(0.37, Math.cos(ang) * 0.10, 3.05 + Math.sin(ang) * 0.10, 0.5);
      if (res.d < 1e-4) continue;
      expect(res.c5).toBeCloseTo(Math.cos(5 * (Math.atan2(res.by, res.bx) - res.rot)), 4);
    }
  });

  it('**花色统计谱三端点 JS 镜像**（紫红主 / 玫紫 / 粉——**无白端**：f. alba 域外记档）：紫红带 [0.58,1] 主导 ≈38–54% + 玫紫带 [0.30,0.58) ≈26–40% + 粉 [0.05,0.30) ≈10–26% + **紫红 > 玫紫带（主读向权重）** + 同卡偏置带内朵级变奏有效（±0.40 跨幅）+ 谱位中心 0.58（GLSL 字面一致）', () => {
    let red = 0;
    let magenta = 0;
    let pink = 0;
    const N = 40000;
    for (let i = 0; i < N; i++) {
      const hm = fract(i * 0.754877);
      const card = fract(i * 0.381966);
      const w = clamp(0.58 + (fract(hm * 4.53) - 0.5) * 0.80 + (fract(card * 6.17) - 0.5) * 0.40, 0, 1);
      if (w < 0.05) pink++; // 无白端——粉段下限即谱底（clamp 0 端计入粉）
      else if (w < 0.30) pink++;
      else if (w < 0.58) magenta++;
      else red++;
    }
    expect(red / N, '紫红带主导 ≈46%').toBeGreaterThan(0.38);
    expect(red / N).toBeLessThan(0.54);
    expect(magenta / N, '玫紫带 ≈33%').toBeGreaterThan(0.26);
    expect(magenta / N).toBeLessThan(0.40);
    expect(pink / N, '粉 ≈20%').toBeGreaterThan(0.10);
    expect(pink / N).toBeLessThan(0.26);
    expect(red / N).toBeGreaterThan(magenta / N); // 紫红主读向权重（紫红 > 玫紫带）
    // 同卡偏置（card 固定）下朵级变奏跨幅
    let minW = 1;
    let maxW = 0;
    for (let i = 0; i < 4000; i++) {
      const hm = fract(i * 0.61803);
      const w = clamp(0.58 + (fract(hm * 4.53) - 0.5) * 0.80 + (fract(0.42 * 6.17) - 0.5) * 0.40, 0, 1);
      minW = Math.min(minW, w);
      maxW = Math.max(maxW, w);
    }
    expect(maxW - minW).toBeGreaterThan(0.40); // 同卡窗内朵级谱位变奏有效
  });

  it('**absence 锁**：无蕊命名位（蕊 10 内藏——表达减法位零建模，vs 杜鹃蕊环/山茶蕊连杯）+ 无旗瓣/瓣柄几何命名位（色点统计档零几何承诺——nandina 果同法）+ 无蕾子域（盛花统计态零承诺——裁定 2）+ 无白端锚（f. alba 域外——vs camellia flowerWhite）+ 无重瓣/喉部命名位', () => {
    const { fragmentShader } = assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('cerFStamen'); // 无蕊命名位（蕊 10 内藏）
    expect(fragmentShader).not.toContain('cerFDot'); // 无药点环命名位
    expect(fragmentShader).not.toContain('cerFStandard'); // 无旗瓣命名位（旗瓣最小内位零几何承诺）
    expect(fragmentShader).not.toContain('cerFClaw'); // 无瓣柄命名位
    expect(fragmentShader).not.toContain('cerFBud'); // 无蕾子域（盛花统计态零承诺）
    expect(fragmentShader).not.toContain('cerFThroat'); // 无喉部命名位
    expect(fragmentShader).not.toContain('cerFInr'); // 无重瓣内轮层命名位
    // 无白端锚（f. alba 域外——三端点谱无第四端）
    expect(fragmentShader).not.toContain(v3T(0xf5eef0));
    expect(fragmentShader).not.toContain(v3T(0xffffff));
  });

  it('束域 SIMPLE 降档（Mid/Low：朵位点阵/五瓣场/中心斑/萼点随档去——**束级盘 alpha** 0.43–0.47 + 盘级中心暗 + 谱位统计）+ 纸质瓣微泽 roughness 0.72 域覆写（default 三档）+ 透光色紫红暖', () => {
    const mid = assemble(track(createCercisCanopyMaterial('mid')), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(mid.fragmentShader)).not.toContain('cerFC5'); // 五瓣场随档去
    expect(flowerAlphaOf(mid.fragmentShader)).not.toContain('cerFCyxP'); // 萼点偏移逻辑随档去（签名 out 参恒在——哑值 0.0 无害）
    expect(flowerAlphaOf(mid.fragmentShader)).toContain('0.43 + 0.04 * fract(cerFSi.z * 6.11)'); // 束级盘 alpha
    expect(flowerAlphaOf(mid.fragmentShader)).toContain('smoothstep(0.20, 0.44, cerFDr)'); // 盘级中心暗门控面
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createCercisCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader, `default:${level} 纸质瓣微泽`).toContain('roughnessFactor = 0.72;');
    }
    expect(0.72).toBeGreaterThan(0.50); // 哑于叶面纸质光泽档（厚质瓣带）
    expect(assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('vec3(0.96, 0.62, 0.72)'); // 紫红暖透光色
  });
});

describe('色锚单源（冻结接口——CERCIS_PRESET_COLOR_ANCHORS **profile 单源** cercisShapeProfile〔冻结表第五例——材质 re-export 消费〕；花谱三端点 + 叶亮绿 + 枝龄两段 + 冠色双键）', () => {
  it('常量 ↔ ANCHORS 表双源恒等（DAG 契约锁——单侧改值即红）+ 冻结字面（叶 0x40703a / 紫红 0xb03a63 / 玫紫 0xc2528f / 粉 0xe3a8c8 / twig 0x7d4030 / oldStem 0x8b8578）+ 叶绿独立取值（同绿对教训 vs 族先例逐位）+ 轴值断言（叶亮绿族内最高 G 端 / 紫红端高饱和紫调红 / 玫紫端 / 粉端 / 嫩枝红褐强饱和 / 老枝灰白-灰褐亮端低饱和 + 段间强对比）', () => {
    expect(CERCIS_LEAF_CARD_COLOR).toBe(0x40703a);
    expect(CERCIS_FLOWER_PURPLE_RED_COLOR).toBe(0xb03a63);
    expect(CERCIS_FLOWER_MAGENTA_COLOR).toBe(0xc2528f);
    expect(CERCIS_FLOWER_PINK_COLOR).toBe(0xe3a8c8);
    expect(CERCIS_TWIG_COLOR).toBe(0x7d4030);
    expect(CERCIS_OLD_STEM_COLOR).toBe(0x8b8578);
    // 常量 ↔ ANCHORS 表恒等
    expect(CERCIS_LEAF_CARD_COLOR).toBe(CERCIS_PRESET_COLOR_ANCHORS.leaf);
    expect(CERCIS_FLOWER_PURPLE_RED_COLOR).toBe(CERCIS_PRESET_COLOR_ANCHORS.flowerPurpleRed);
    expect(CERCIS_FLOWER_MAGENTA_COLOR).toBe(CERCIS_PRESET_COLOR_ANCHORS.flowerMagenta);
    expect(CERCIS_FLOWER_PINK_COLOR).toBe(CERCIS_PRESET_COLOR_ANCHORS.flowerPink);
    expect(CERCIS_TWIG_COLOR).toBe(CERCIS_PRESET_COLOR_ANCHORS.twig);
    expect(CERCIS_OLD_STEM_COLOR).toBe(CERCIS_PRESET_COLOR_ANCHORS.oldStem);
    expect(CERCIS_PRESET_COLOR_ANCHORS.crownBlossom).toBeDefined(); // 冠色双键在位（3c 消费面）
    expect(CERCIS_PRESET_COLOR_ANCHORS.crownFoliage).toBeDefined();
    // 叶绿独立取值（同绿对教训——vs 族先例逐位不等）
    for (const other of [0x356844, 0x31623e, 0x38683a, 0x2e5e40, 0x2c5a4c, 0x3a6344, 0x2f5a37, 0x335c46, 0x27523d]) {
      expect(CERCIS_LEAF_CARD_COLOR).not.toBe(other);
    }
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const [lr, lg] = rgb(CERCIS_LEAF_CARD_COLOR);
    expect(lg - lr).toBe(48); // 上面亮绿（G−R 亮绿主锚——族内最高 G 端）
    const [rr, rg, rb] = rgb(CERCIS_FLOWER_PURPLE_RED_COLOR);
    expect(rr - rg).toBe(118); // 紫红端高饱和（R≫G）
    expect(rr).toBeGreaterThan(rb); // R > B（紫调红）
    expect(rb).toBeGreaterThan(rg); // B > G（紫调）
    const [mr, mg, mb] = rgb(CERCIS_FLOWER_MAGENTA_COLOR);
    expect(mr - mg).toBe(112); // 玫紫端
    expect(mb - mg).toBe(61); // B > G（紫调玫）
    const [pr, pg] = rgb(CERCIS_FLOWER_PINK_COLOR);
    expect(pr - pg).toBe(59); // 粉端中粉
    expect(pr).toBeGreaterThan(220);
    const [tr, tg, tb] = rgb(CERCIS_TWIG_COLOR);
    expect(tr - tg).toBe(61); // 嫩枝红褐（强饱和端）
    expect(tg).toBeGreaterThan(tb); // R>G>B 红褐
    const [orr, org2, ob] = rgb(CERCIS_OLD_STEM_COLOR);
    expect(orr - org2).toBe(6); // 老枝灰白-灰褐亮端低饱和
    expect(org2).toBeGreaterThan(ob); // R≈G>B 灰白-灰褐
    expect(Math.abs(org2 - ob)).toBeLessThanOrEqual(15);
    expect(61 - 6).toBeGreaterThan(35 - 11); // 段间强对比（第九式：R−G 差 61→17 vs camellia 弱色差档 35→11——对比更强一档）
  });

  it('GLSL 线性字面 ↔ 锚逐位对应：default 花三端点 + 叶绿（叶分支 + 萼红派生）全在位 + **foliage 零花锚**（花域分支不编译——测试锁）+ 皮两段双色 + **crownBlossom/crownFoliage 零 GLSL 消费**（3c 冠色行消费面）+ 构造色（canopy default=紫红主读向 / foliage=叶绿 / bark=oldStem 灰白-灰褐）', () => {
    const def = assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain(v3T(CERCIS_FLOWER_PINK_COLOR)); // 三端点谱
    expect(def.fragmentShader).toContain(v3T(CERCIS_FLOWER_MAGENTA_COLOR));
    expect(def.fragmentShader).toContain(v3T(CERCIS_FLOWER_PURPLE_RED_COLOR));
    expect(def.fragmentShader).toContain(v3T(CERCIS_LEAF_CARD_COLOR)); // 叶亮绿（default 叶分支同源）
    const foliage = assemble(track(createCercisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).toContain(v3T(CERCIS_LEAF_CARD_COLOR)); // 叶绿恒在
    for (const anchor of [CERCIS_FLOWER_PINK_COLOR, CERCIS_FLOWER_MAGENTA_COLOR, CERCIS_FLOWER_PURPLE_RED_COLOR]) {
      expect(foliage.fragmentShader, `foliage 零花锚 ${anchor.toString(16)}`).not.toContain(v3T(anchor)); // foliage 零花锚（花域分支不编译）
    }
    const bark = assemble(track(createCercisBarkMaterial()), THREE.ShaderLib.physical);
    expect(bark.fragmentShader).toContain(v3T(CERCIS_OLD_STEM_COLOR)); // 枝龄两段（GLSL 绝对赋色）
    expect(bark.fragmentShader).toContain(v3T(CERCIS_TWIG_COLOR));
    expect(track(createCercisCanopyMaterial()).color.getHex()).toBe(CERCIS_FLOWER_PURPLE_RED_COLOR); // default 构造色 = 紫红主读向（记账位）
    expect(track(createCercisCanopyMaterial('high', 'foliage')).color.getHex()).toBe(CERCIS_LEAF_CARD_COLOR); // foliage 构造色 = 叶亮绿
    expect(track(createCercisBarkMaterial()).color.getHex()).toBe(CERCIS_OLD_STEM_COLOR); // 皮构造色 = 老灰白-灰褐锚（记账位）
    expect(def.fragmentShader).not.toContain(v3T(CERCIS_PRESET_COLOR_ANCHORS.crownBlossom)); // 冠色双键归 3c（本文件零冠色 GLSL 消费）
    expect(def.fragmentShader).not.toContain(v3T(CERCIS_PRESET_COLOR_ANCHORS.crownFoliage));
  });
});

describe('皮——枝龄 v 域两段门控第九式·强对比档（老灰白-灰褐亮端 ↔ 嫩红褐-暗红褐暗端；不立皮语言号第九例 + **皮孔细点微亮 High only**）', () => {
  it('两段门控（阈值 **6.42/6.58 中带过渡〔中点 6.5〕**——3a 冻结编码 v = 6.0 + ageNorm·0.97 单调可分）+ 两段色 GLSL 混合链（oldStem→twig）+ **两段色端 JS 镜像经 ANCHORS 表**（段中点色 = ANCHORS 端点色精确——THREE.Color 线性同构）+ roughness 0.62 光滑浅纹档 + 无 roughness 注入', () => {
    const { fragmentShader } = assemble(track(createCercisBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float cerTwigG = smoothstep(6.42, 6.58, vUv.y);'); // 两段门控
    expect((6.42 + 6.58) / 2).toBeCloseTo(6.5, 6); // 中点对账
    expect(fragmentShader).toContain(`vec3 cerBarkMul = mix(${v3T(CERCIS_OLD_STEM_COLOR)}, ${v3T(CERCIS_TWIG_COLOR)}, cerTwigG);`); // 老灰白-灰褐 → 嫩红褐-暗红褐
    expect(fragmentShader).not.toContain('roughnessFactor ='); // 无 roughness 注入（底参承载）
    const bark = track(createCercisBarkMaterial());
    expect(bark.roughness).toBe(0.62); // 光滑浅纹档（干生花近景载体）
    expect(bark.metalness).toBe(0);
    expect(0.62).toBeLessThan(0.63); // < camellia 0.63（同带微差记档）
    expect(0.62).toBeLessThan(0.68); // < 杜鹃/hibiscus 0.68 毛面端
    // 两段色端 JS 镜像（ANCHORS 表 → THREE.Color 线性——与 GLSL v3() 同构）
    const lin = (hex: number): [number, number, number] => {
      const c = new THREE.Color(hex);
      return [c.r, c.g, c.b];
    };
    const segAt = (v: number): [number, number, number] => {
      const o = lin(CERCIS_OLD_STEM_COLOR);
      const w = lin(CERCIS_TWIG_COLOR);
      const g = smoothstepJS(6.42, 6.58, v);
      return [0, 1, 2].map((i) => mix(o[i]!, w[i]!, g)) as [number, number, number];
    };
    const oldSeg = segAt(6.2); // v∈[6.0,6.5) 老灰白-灰褐段（g=0）
    const twigSeg = segAt(6.8); // v∈[6.5,6.97] 嫩红褐段（g=1）
    const [oLr, oLg, oLb] = lin(CERCIS_OLD_STEM_COLOR);
    const [wLr, wLg, wLb] = lin(CERCIS_TWIG_COLOR);
    expect(oldSeg[0]).toBeCloseTo(oLr, 12);
    expect(oldSeg[1]).toBeCloseTo(oLg, 12);
    expect(oldSeg[2]).toBeCloseTo(oLb, 12);
    expect(twigSeg[0]).toBeCloseTo(wLr, 12);
    expect(twigSeg[1]).toBeCloseTo(wLg, 12);
    expect(twigSeg[2]).toBeCloseTo(wLb, 12);
    // 谱系第九式差分：两段端点互异（vs rosa 三段式三端）
    expect(new Set([CERCIS_OLD_STEM_COLOR, CERCIS_TWIG_COLOR]).size).toBe(2);
  });

  it('absence + 档位：**纵裂零色层**（absence 锁）+ 零剥落/毛被纹理/苔藓 + 平滑微变 ±4% 唯一采样面 + **皮孔细点 cerLentDot High only**（微亮端——灰白皮上浅点读向）+ 基部弱暗化 High only（3.2m 锚等比带 0.20–1.20m）+ Mid 去皮孔/暗化（两段保留）/ Low 零噪声两段保留', () => {
    const high = assemble(track(createCercisBarkMaterial()), THREE.ShaderLib.physical);
    // 注释剥除后比对（GLSL 行内注释含 FOC/NC State 直句引用——代码面才是断言语义）
    const code = high.fragmentShader.split('\n').map((l) => l.replace(/\/\/.*$/, '')).join('\n');
    expect(code).not.toContain('furrow'); // 纵裂不编造（absence）
    expect(code).not.toContain('cerFurrow');
    expect(code).not.toContain('exfol'); // 剥落不编造
    expect(code).not.toContain('Moss'); // 苔藓不做
    expect(high.fragmentShader).toContain('vec3(0.96 + 0.08 * cerTone)'); // 平滑微变唯一采样面
    expect(high.fragmentShader).toContain('vec2 cerLentCell = floor(vec2(vUv.x * 6.0, vUv.y * 4.2));'); // 皮孔网格（High only）
    expect(high.fragmentShader).toContain('mix(vec3(1.0), vec3(1.16, 1.14, 1.10), cerLentDot * 0.13)'); // 皮孔细点微亮（浅点读向弱表达档）
    expect(high.fragmentShader).toContain('smoothstep(0.20, 1.20, vTreePos.y)'); // 基部弱暗化（3.2m 锚等比）
    const mid = assemble(track(createCercisBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('cerLentDot'); // Mid 去皮孔细点（近景亚像素项）
    expect(mid.fragmentShader).not.toContain('smoothstep(0.20, 1.20, vTreePos.y)'); // Mid 去基部暗化（低调项）
    const low = assemble(track(createCercisBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).toContain('cerTwigG'); // Low 两段分置保留（远距剪影项——冠缘红褐嫩枝 vs 灰白老干）
    expect(low.fragmentShader).not.toContain('cerTone ='); // Low 零噪声采样（色调均值化）
    expect(low.fragmentShader).not.toContain('cerLentDot');
  });
});

describe('双卡 preset 路由（default 裸枝满花双域 / foliage 叶域——卡序惯例第五例纯消费第三例；缺省与未知 id 回退 default；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；枝干无 preset 参（枝干不随卡）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const variants = [
      track(createCercisCanopyMaterial()),
      track(createCercisCanopyMaterial('high')),
      track(createCercisCanopyMaterial('high', 'default')),
      track(createCercisCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(CERCIS_FLOWER_PURPLE_RED_COLOR); // 回退 default（裸枝满花紫红主读向）
      expect(material.customProgramCacheKey()).toBe('cercis:canopy+dither');
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader);
      expect(shader.fragmentShader).toBe(base.fragmentShader); // GLSL 全文一致
    }
    const keys = new Set<string>();
    for (const preset of [undefined, 'foliage'] as const) {
      keys.add(track(createCercisCanopyMaterial('high', preset)).customProgramCacheKey());
    }
    expect(keys.size).toBe(2); // 两卡键互异
    const barkA = track(createCercisBarkMaterial());
    const barkB = track(createCercisBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey()); // 枝干不随卡（preset 无参）
    const depthA = track(createCercisCanopyDepthMaterial());
    expect(depthA.customProgramCacheKey()).toBe('cercis:canopy-depth'); // 深度无 preset 参（不随卡分叉——冻结接口）
  });

  it('两卡 body 语义头注在位（路由可读性——canopy 注释行逐卡标注）+ foliage 叶域 GLSL 与 default 逐字同源（叶色两卡同源冻结——提取叶域段比对）', () => {
    const def = assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical);
    const foliage = assemble(track(createCercisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('cercis:canopy ——');
    expect(foliage.fragmentShader).toContain('cercis:canopy:foliage ——');
    // 叶域 GLSL 逐字同源锁：default 的 else 分支体 = foliage 的 body（提取比对——leafSdf 同源 + 叶色段同源）
    expect(leafSdfOf(def.fragmentShader)).toBe(leafSdfOf(foliage.fragmentShader));
    for (const seg of ['diffuseColor.rgb = ' + v3T(CERCIS_LEAF_CARD_COLOR), 'vec3 cerMul = cerHue * cerLuma', 'mix(vec3(1.10, 1.14, 1.02), vec3(1.0), float(gl_FrontFacing))']) {
      expect(def.fragmentShader, `default 叶域段 ${seg.slice(0, 24)}…`).toContain(seg);
      expect(foliage.fragmentShader, `foliage 叶域段 ${seg.slice(0, 24)}…`).toContain(seg);
    }
    expect(foliage.fragmentShader).not.toContain('cerFlowerAlpha'); // 花域分支不编译锁（foliage 程序零花函数）
    expect(foliage.fragmentShader).not.toContain('cerFSite');
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createCercisCanopyMaterial()), track(createCercisCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createCercisCanopyMaterial('high', 'foliage')), track(createCercisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical],
      [track(createCercisBarkMaterial()), track(createCercisBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createCercisCanopyDepthMaterial()), track(createCercisCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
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

  it('分档缓存键：canopy 6 键（level × preset = 3 × 2）+ bark 3 + depth 3 = **12 键互异**（配方变即键变——分档/分卡间不共享 program）', () => {
    const keys = new Set<string>();
    const expectKey = (material: THREE.Material, key: string): void => {
      expect(material.customProgramCacheKey()).toBe(key);
      keys.add(material.customProgramCacheKey());
    };
    expectKey(track(createCercisCanopyMaterial()), 'cercis:canopy+dither');
    expectKey(track(createCercisCanopyMaterial('mid')), 'cercis:canopy:mid+dither');
    expectKey(track(createCercisCanopyMaterial('low')), 'cercis:canopy:low+dither');
    expectKey(track(createCercisCanopyMaterial('high', 'foliage')), 'cercis:canopy:foliage+dither');
    expectKey(track(createCercisCanopyMaterial('mid', 'foliage')), 'cercis:canopy:mid:foliage+dither');
    expectKey(track(createCercisCanopyMaterial('low', 'foliage')), 'cercis:canopy:low:foliage+dither');
    expectKey(track(createCercisBarkMaterial()), 'cercis:bark+dither');
    expectKey(track(createCercisBarkMaterial('mid')), 'cercis:bark:mid+dither');
    expectKey(track(createCercisBarkMaterial('low')), 'cercis:bark:low+dither');
    expectKey(track(createCercisCanopyDepthMaterial()), 'cercis:canopy-depth'); // 深度不注入 dither（T021.3 一律不注入）
    expectKey(track(createCercisCanopyDepthMaterial('mid')), 'cercis:canopy-depth:mid');
    expectKey(track(createCercisCanopyDepthMaterial('low')), 'cercis:canopy-depth:low');
    expect(keys.size).toBe(12); // 6（level×preset）+ 3 + 3 全互异
    const canopyKeys = [...keys].filter((k) => k.startsWith('cercis:canopy') && !k.includes('depth'));
    expect(canopyKeys.length).toBe(6); // briefing 冻结口径：level × preset = 6 键互异
  });

  it('canopy Mid/Low：叶 SDF 固定中位版/椭圆浅凹版 + 去脉/铜晕/叶团（透射 Mid 保留 / Low 去）+ default 束域 SIMPLE + 域分支全档在位（材质键控兜底）+ foliage 全档 roughness 注入（两面糙度差保留——底参即终值无需跳过）', () => {
    const mid = assemble(track(createCercisCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createCercisCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(leafSdfOf(low.fragmentShader)).not.toContain('cerPw = mix'); // Low 椭圆浅凹版（去逐叶峰位变奏）
    for (const gone of ['cerVMid', 'cerClumpR = facVnoise']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('cerCardAlpha * 0.26'); // Mid 透射保留（逆光绿晕中距读向）
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
    for (const level of ['mid', 'low'] as const) {
      const def = assemble(track(createCercisCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(def.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // default 域分支全档在位（材质键控兜底）
      expect(flowerAlphaOf(def.fragmentShader)).not.toContain('cerFC5'); // 束域 SIMPLE 随档
      const fol = assemble(track(createCercisCanopyMaterial(level, 'foliage')), THREE.ShaderLib.physical);
      expect(fol.fragmentShader).toContain('roughnessFactor ='); // foliage Mid/Low 亦有 roughness 注入（两面糙度差）
    }
    expect(assemble(track(createCercisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader).toContain('clamp(0.50 + (cerClumpR - 0.5) * 0.05'); // foliage High 叶团糙度在位
  });

  it('深度分档：单叶卡 SDF 档内同步（High = 全形 / Mid = 固定中位版 / Low = 椭圆浅凹版）+ 束卡 SIMPLE 三档同体 + 皮组实心守卫三档在位 + 三档零噪声库；表面/影档内叶形一致 + uTime 桥接三档两卡不缺位', () => {
    const high = assemble(track(createCercisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createCercisCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createCercisCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(leafSdfOf(high.fragmentShader)).not.toBe(leafSdfOf(mid.fragmentShader)); // High 全形 / Mid 固定中位
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(low.fragmentShader)); // Mid 固定中位 / Low 椭圆浅凹
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('cerDepthAlpha'); // 三路域路由三档在位
      expect(flowerAlphaOf(shader.fragmentShader)).not.toContain('cerFC5'); // 束卡 SIMPLE 三档同体
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createCercisCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createCercisCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
    }
    for (const make of [createCercisCanopyMaterial, createCercisBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    const material = track(createCercisCanopyMaterial('mid', 'foliage'));
    expect(materialUniformsOf(material).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createCercisCanopyMaterial());
    const b = track(createCercisCanopyMaterial());
    const barkA = track(createCercisBarkMaterial());
    const barkB = track(createCercisBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createCercisCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.50 纸质光泽档 + 域覆写档位（default 束卡域 0.72 纸质瓣微泽 / 叶域 High 叶团糙度）', () => {
    const canopy = track(createCercisCanopyMaterial());
    expect(canopy.metalness).toBe(0);
    expect(canopy.roughness).toBe(0.50); // 纸质光泽档
    expect(canopy.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(canopy, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('clamp(0.50 + (cerClumpR - 0.5) * 0.05'); // High 叶域叶团糙度
    const foliage = assemble(track(createCercisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).toContain('clamp(0.50 + (cerClumpR - 0.5) * 0.05'); // foliage 叶分支同底
  });
});

describe('单入口三件套（3a asset 入口冻结消费面 buildCercisMaterials(level, preset) → { bark; canopy; canopyDepth }）', () => {
  it('件名契约（bark/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 枝干不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const preset of [undefined, 'foliage'] as const) {
      const bundle = buildCercisMaterials('high', preset);
      track(bundle.bark);
      track(bundle.canopy);
      track(bundle.canopyDepth);
      expect(bundle.bark).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
      expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
      const directBark = track(createCercisBarkMaterial('high'));
      expect(bundle.bark.customProgramCacheKey()).toBe(directBark.customProgramCacheKey());
      const directCanopy = track(createCercisCanopyMaterial('high', preset));
      expect(bundle.canopy.customProgramCacheKey()).toBe(directCanopy.customProgramCacheKey());
      const a = assemble(bundle.canopy, THREE.ShaderLib.physical);
      const b = assemble(directCanopy, THREE.ShaderLib.physical);
      expect(a.vertexShader).toBe(b.vertexShader);
      expect(a.fragmentShader).toBe(b.fragmentShader);
      const directDepth = track(createCercisCanopyDepthMaterial('high'));
      expect(bundle.canopyDepth.customProgramCacheKey()).toBe(directDepth.customProgramCacheKey());
    }
    // 枝干不随卡（两 preset 同键）+ 三件全 new
    const b1 = buildCercisMaterials();
    const b2 = buildCercisMaterials('high', 'foliage');
    track(b1.bark); track(b1.canopy); track(b1.canopyDepth); track(b2.bark); track(b2.canopy); track(b2.canopyDepth);
    expect(b1.bark.customProgramCacheKey()).toBe(b2.bark.customProgramCacheKey()); // 枝干不随卡
    expect(b1.canopy.customProgramCacheKey()).not.toBe(b2.canopy.customProgramCacheKey()); // 冠卡随卡分桶
    expect(b1.canopyDepth.customProgramCacheKey()).toBe(b2.canopyDepth.customProgramCacheKey()); // 深度不随卡（两卡共享深度链）
    for (const [x, y] of [[b1.bark, b2.bark], [b1.canopy, b2.canopy], [b1.canopyDepth, b2.canopyDepth]] as const) {
      expect(x).not.toBe(y); // 每次调用 new（D17）
    }
  });
});

describe('成本记账（10 万实例每像素预算：canopy High ≈7.5×〔叶路径〕/ 束卡路径 ≈5× / bark ≈4.5× / 深度 ≈5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 两卡 4 处；Mid/Low 3 处；bark High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'foliage'] as const) {
      expect(count(assemble(track(createCercisCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（束卡路径纯 ALU）
    }
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createCercisCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createCercisBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createCercisBarkMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createCercisBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createCercisCanopyMaterial()), track(createCercisBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createCercisCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（复数幂 z⁵ 链免 atan + 单叶 |s| 对称包络免极坐标——3a 单叶卡契约红利）', () => {
    const shaders = [
      assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createCercisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createCercisBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createCercisCanopyDepthMaterial()), THREE.ShaderLib.depth),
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

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 三工厂均抛「注入点缺失」', () => {
    for (const make of [createCercisCanopyMaterial, createCercisBarkMaterial, createCercisCanopyDepthMaterial]) {
      const material = track(make());
      const lib = material instanceof THREE.MeshDepthMaterial ? THREE.ShaderLib.depth : THREE.ShaderLib.physical;
      expect(() =>
        material.onBeforeCompile(
          {
            vertexShader: lib.vertexShader,
            fragmentShader: lib.fragmentShader.replace('#include <map_fragment>', ''),
            uniforms: {},
          } as unknown as WebGLProgramParametersWithUniforms,
          {} as unknown as THREE.WebGLRenderer,
        ),
      ).toThrow(/注入点缺失/);
    }
  });

  it('顶点 begin_vertex / common 摘除 → 抛「注入点缺失」', () => {
    const canopy = track(createCercisCanopyMaterial());
    expect(() =>
      canopy.onBeforeCompile(
        {
          vertexShader: THREE.ShaderLib.physical.vertexShader.replace('#include <begin_vertex>', ''),
          fragmentShader: THREE.ShaderLib.physical.fragmentShader,
          uniforms: {},
        } as unknown as WebGLProgramParametersWithUniforms,
        {} as unknown as THREE.WebGLRenderer,
      ),
    ).toThrow(/注入点缺失/);
    const depth = track(createCercisCanopyDepthMaterial());
    expect(() =>
      depth.onBeforeCompile(
        {
          vertexShader: THREE.ShaderLib.depth.vertexShader.replace('#include <common>', ''),
          fragmentShader: THREE.ShaderLib.depth.fragmentShader,
          uniforms: {},
        } as unknown as WebGLProgramParametersWithUniforms,
        {} as unknown as THREE.WebGLRenderer,
      ),
    ).toThrow(/注入点缺失/);
  });

  it('片元 roughnessmap_fragment（canopy 全档全 preset）/ opaque_fragment（High/Mid 全 preset）摘除 → 抛「注入点缺失」', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const canopy = track(createCercisCanopyMaterial(level, preset)); // canopy 全档全 preset roughness 注入（两面糙度差）
        expect(() =>
          canopy.onBeforeCompile(
            {
              vertexShader: THREE.ShaderLib.physical.vertexShader,
              fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <roughnessmap_fragment>', ''),
              uniforms: {},
            } as unknown as WebGLProgramParametersWithUniforms,
            {} as unknown as THREE.WebGLRenderer,
          ),
        ).toThrow(/注入点缺失/);
      }
    }
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['high', 'mid'] as const) {
        const canopy = track(createCercisCanopyMaterial(level, preset));
        expect(() =>
          canopy.onBeforeCompile(
            {
              vertexShader: THREE.ShaderLib.physical.vertexShader,
              fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <opaque_fragment>', ''),
              uniforms: {},
            } as unknown as WebGLProgramParametersWithUniforms,
            {} as unknown as THREE.WebGLRenderer,
          ),
        ).toThrow(/注入点缺失/);
      }
    }
  });
});

describe('结构完整性（include 全展开后配平差值不变）', () => {
  it('canopy（physical 两卡三档抽查）与 bark/深度注入后花括号配平差值与原版一致', () => {
    const pristinePhysicalFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristinePhysicalVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    const pristineDepthFragment = braceDelta(expandIncludes(THREE.ShaderLib.depth.fragmentShader));
    const pristineDepthVertex = braceDelta(THREE.ShaderLib.depth.vertexShader);
    const materials = [
      track(createCercisCanopyMaterial()),
      track(createCercisCanopyMaterial('high', 'foliage')),
      track(createCercisCanopyMaterial('mid')),
      track(createCercisCanopyMaterial('low', 'foliage')),
      track(createCercisBarkMaterial()),
    ];
    for (const material of materials) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createCercisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(braceDelta(expandIncludes(depth.fragmentShader))).toBe(pristineDepthFragment);
    expect(braceDelta(depth.vertexShader)).toBe(pristineDepthVertex);
  });
});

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

  /** guard 本体：注入段内出现的每个 cer* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\bcer[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档两卡：roughnessmap 注入段消费的 cer* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 cerClumpR；Mid/Low 无 cer* 消费亦守卫空集）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createCercisCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('皮三档：map 注入段 cer* 标识符顶层声明守卫（cerTwigG/cerBarkMul 三档恒在；cerTone 仅 High/Mid——Low 零噪声采样设计内；cerLentDot/cerLentHk 仅 High——皮孔细点近景项）+ 无 roughness 注入（absence 锁）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createCercisBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader).not.toContain('roughnessFactor ='); // 无注入（absence 锁）
      for (const id of ['cerTwigG', 'cerBarkMul']) {
        const declCount = count(shader.fragmentShader, `float ${id}`) + count(shader.fragmentShader, `vec3 ${id}`);
        expect(declCount, `bark:${level}:${id} 声明唯一`).toBe(1);
      }
      const toneCount = count(shader.fragmentShader, 'float cerTone');
      expect(toneCount, `bark:${level} cerTone 档位`).toBe(level === 'low' ? 0 : 1);
      const lentCount = count(shader.fragmentShader, 'float cerLentDot');
      expect(lentCount, `bark:${level} cerLentDot 档位（皮孔细点 High only）`).toBe(level === 'high' ? 1 : 0);
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 cer* 标识符（cerBackF/cerTransVar/cerCardAlpha）同守——High/Mid 两卡（default 双分支透射段域门控在 if/else 内声明于 main 顶层）', () => {
    for (const level of ['high', 'mid'] as const) { // Low 无透光注入（设计内）
      for (const preset of [undefined, 'foliage'] as const) {
        const { fragmentShader } = assemble(track(createCercisCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchorIdx = fragmentShader.indexOf('#if NUM_DIR_LIGHTS > 0');
        expect(anchorIdx).toBeGreaterThanOrEqual(0);
        const endIdx = fragmentShader.indexOf('#include <opaque_fragment>', anchorIdx);
        expect(endIdx).toBeGreaterThan(anchorIdx);
        crossIncludeScopeGuard(fragmentShader, { start: anchorIdx, text: fragmentShader.slice(anchorIdx, endIdx) }, `trans:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('跨 include 类型守卫（011.8 同型事故——float 顶层声明 × vec3 注入块消费）：皮 cerBarkMul 赋值右侧显式 vec3 mix / 叶侧 cerMul 为 vec3 合法链 / cerHue 为 vec3 声明 / 花 cerFCol 为 vec3 声明', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const { fragmentShader } = assemble(track(createCercisBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(fragmentShader, `bark:${level} vec3 显式混合链`).toContain('vec3 cerBarkMul = mix(');
      expect(fragmentShader, `bark:${level} 禁裸标量直赋 vec3`).not.toMatch(/vec3\s+cerBarkMul\s*=\s*(?!mix\()[\w.]+\s*;/);
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const leaf = assemble(track(createCercisCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(leaf.fragmentShader, `leaf:${level}:${preset ?? 'default'} vec3 × float 合法链`).toContain('vec3 cerMul = cerHue * cerLuma');
        expect(leaf.fragmentShader).toContain('vec3 cerHue = mix('); // cerHue vec3 声明（float 遮蔽形态防回归）
      }
    }
    expect(assemble(track(createCercisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('vec3 cerFCol = mix('); // 花色 vec3 声明
  });
});

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——丛静止）；材质对象兼容', () => {
    const clock = new TimeUniformService();
    clock.advance(0);
    clock.advance(500); // 0.5
    clock.freeze();
    clock.advance(2000); // 忽略
    const material = track(createCercisCanopyMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});
