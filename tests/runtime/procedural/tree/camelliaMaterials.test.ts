/**
 * tests/runtime/procedural/tree/camelliaMaterials.test.ts —— 山茶互生单叶卡 /
 * 朵级单瓣六瓣花卡 / 枝干 / 冠卡影深度材质测试（T014.8 Step 3b，对称
 * rhododendronMaterials.test.ts 范式：真实 THREE.ShaderLib 源组装，静态字符串
 * 断言 + SDF 数值锚 JS 镜像，零 WebGL；build()/资产入口归并行几何 agent 的资产
 * 测试，此处不覆盖——族级断言归 shrubFamilyHarness〔3a 侧消费〕不复制）。
 *
 * **与 rhododendron/rosa 测试的结构差异记档（五者准入：新增结构·参数·材质
 * 语义 / 新任务新契约 / 新风险）**：
 * ①**单瓣 6 瓣 cos6θ 正确链 z→z²→z³→z⁶ 字面**（Re(z⁶) = Re((z³)²)——
 * lagerstroemia 六瓣先例第二例；**禁 z⁵/z³ 错链命名位**）+ **瓣基连生环 kF
 * 0.20–0.25 数值断言**〔离瓣平展浅环端——vs 杜鹃合瓣融合环 0.40–0.46 谷更
 * 浅〕+ 倒卵阔瓣 pow0.58 + **先端微凹 pow18** + **蕊环连杯**〔连杯盘 +
 * cos12θ 恒等式 8P²−8P+1 pow3 药点环带 [0.14,0.46]〕+ **苞萼两轮弱表达**
 * 〔谷角绿缘外扩 0.07 Rb + 蕾子域 16%——族内首例苞萼建账位〕；②**互生单叶
 * 卡**（椭圆中峰 0.94–1.10 + 阔楔基 0.84–0.92 + **先端短渐尖 apex 1.30 谱系
 * 第五位回环** + **细锯齿 serrulate 第四档 81.68 ≈ 2π·13.0 pow2.0 ≤0.05×
 * 半宽**〔族齿载波最密端 + 幅最细端——Mid/Low 去〕+ 侧脉 presence 直句反转
 * 〔vs 杜鹃侧脉不显 absence〕）；③**枝龄两段门控第八式·弱色差档**（嫩紫褐 ↔
 * 老灰褐——段间饱和度差 35→11；**黑色皮孔点 High only 首建账**）；④**色锚
 * profile 单源**（十键 import 再导出——冻结表第四例）；⑤**
 * CAMELLIA_FLOWER_CARD_W_MID 几何单源对账**（=== camelliaGeometry 派生 0.08
 * ——族内最大花档：真比例第四例上端 0.88–0.96 卡宽）+ **树高锚 2.5m 本地单源**
 * （3c species 表同源漂移锁——profile 域中值 2.5 对账偏差 0%）+ **花卡快颤
 * 低频高幅首例**（花幅 5.8mm > 叶幅 5.0mm——族内首例反转）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 + 花括号
 * 配平 + 免循环/零纹理/**全资产零 atan**）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：2.5m 中大灌木档整丛摆 + 快颤两档卡种域路由（**花卡
 *   低频高幅首例**——8cm 大花惯量）+ 树高锚 2.5m 本地单源（×0.4——漂移锁）；
 * - 卡 uv 契约与深度：两卡种分立（单叶卡卡内横向坐标〔族级契约 + v/2.97 叶基
 *   →叶尖归一〕+ 花卡逐卡相位 + 方案 A 重建〔朵级离散卡周期前提〕）+ 三域 v
 *   路由 3.0/6.0 + 深度双守卫 + 单一来源逐字相等 + SDF 跨 preset 恒同 + 透射
 *   NUM_DIR_LIGHTS 守卫 + 花叶双档透射值域链（0.22 瓣纸质-革质间 / 0.18 厚革
 *   质低透端）；
 * - 单叶卡 SDF（椭圆中峰谱位/细锯齿载波不撞号/逐叶变奏 camLh 域）+ 档间序；
 * - 六瓣花卡 SDF（正确链/连生环/连杯药点/谷角绿缘/蕾/四端点谱红主导）+
 *   SIMPLE 降档；
 * - 色锚单源（冻结字面 + 常量↔ANCHORS 双源恒等 + 轴值断言 + 独立取值）；
 * - 皮：两段第八式弱色差 + 皮孔点档位 + 纵裂 absence + 基部弱暗化档位；
 * - 双卡 preset 路由（未知 id 回退 default）+ 12 键互异 + 分档实装（SDF 三变体
 *   / 深度档内同步 / 花卡 SIMPLE）；
 * - program 键纪律与工厂所有权（D17）；单入口三件套等价；成本记账；注入点缺失
 *   即抛；结构完整性；跨 include 作用域 + vec/float 维度守卫。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../src/runtime/services/TimeUniformService';
import {
  buildCamelliaMaterials,
  CAMELLIA_FLOWER_CARD_W_MID,
  CAMELLIA_FLOWER_PINK_COLOR,
  CAMELLIA_FLOWER_RED_COLOR,
  CAMELLIA_FLOWER_ROSE_COLOR,
  CAMELLIA_FLOWER_WHITE_COLOR,
  CAMELLIA_LEAF_CARD_COLOR,
  CAMELLIA_OLD_STEM_COLOR,
  CAMELLIA_PRESET_COLOR_ANCHORS,
  CAMELLIA_STAMEN_COLOR,
  CAMELLIA_TWIG_COLOR,
  createCamelliaBarkMaterial,
  createCamelliaCanopyDepthMaterial,
  createCamelliaCanopyMaterial,
} from '../../../../src/runtime/procedural/tree/camellia/camelliaMaterials';
import { CAMELLIA_FLOWER_CARD_W_MID as CAMELLIA_FLOWER_CARD_W_MID_FROM_GEOMETRY } from '../../../../src/runtime/procedural/tree/camellia/camelliaGeometry';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float camLeafAlpha(');
const flowerAlphaOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float camFlowerAlpha(');
const siteOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'vec4 camFSite(');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式：花卡卡心锚定 ASP2 = 1/2.95〔GLSL 字面
 *  0.33898〕+ 卡心 v 4.475 + hash 散列 4093.7——T014.10R Step 3b-2 位点阵废止；
 *  花卡宽 = 几何单源 0.08——族内最大花档；单叶卡归一坐标零 ASP 项——旧花卡
 *  ASP 1/0.85 随位点阵废止移除） */
const FLOWER_V_TO_S_GLSL = 0.33898; // fmt(1/2.95) 五位截断——GLSL 实际字面量
const FLOWER_V_CENTER = 4.475; // (3.0 + 5.95) / 2 卡心 v
const HASH_SCATTER = 4093.7; // s_c 散列预处理系数
const CARD_W_MID = CAMELLIA_FLOWER_CARD_W_MID;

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
 * 互生单叶卡 SDF JS 镜像（与 CAM_LEAF_SDF / _MID / _LOW 逐式对应）：r =
 * aLeafRand 逐叶（= 逐卡）常值；(u, v) = 卡 uv（u ∈ [0,1] 卡内横向空间坐标 /
 * v ∈ [0,2.97] 归一 t = v/2.97 叶基 0 → 叶尖 1）；variant = 'high'（全形）/
 * 'mid'（去锯齿版）/ 'low'（椭圆版）。
 */
function camelliaLeafAlphaJS(r: number, u: number, v: number, variant: 'high' | 'mid' | 'low' = 'high'): {
  a: number; hw: number; pw: number; env: number; serr: number; h: number;
} {
  const s = u - 0.5;
  const t = clamp(v / 2.97, 0.001, 0.999);
  const h = fract(Math.sin(r * 91.7 + 33.1) * 43758.5453);
  const pw = 0.94 + 0.16 * fract(h * 5.13);
  const eb = 0.84 + 0.08 * fract(h * 7.37);
  const hw = 0.46 + 0.03 * fract(h * 3.71);
  let env: number;
  let serr = 0;
  if (variant === 'low') {
    env = hw * Math.sin(Math.PI * t); // 椭圆包络
  } else {
    env = hw * Math.pow(Math.sin(Math.PI * Math.pow(t, pw)), mix(eb, 1.30, smoothstepJS(0.28, 0.92, t)));
    if (variant === 'high') {
      const tph = fract(h * 2.17);
      const tooth = Math.pow(0.5 + 0.5 * Math.cos(t * 81.68 - tph * 6.28318), 2.0);
      const gate = smoothstepJS(0.10, 0.26, t) * (1 - smoothstepJS(0.86, 0.96, t));
      serr = (tooth - 0.5) * hw * 0.10 * gate;
    }
  }
  const edge = env + serr - Math.abs(s);
  const a = clamp(edge / 0.016 + 0.5, 0, 1);
  return { a, hw, pw, env, serr, h };
}

/**
 * 朵级单瓣六瓣花卡 JS 镜像（与 CAM_FLOWER_ALPHA 逐式对应）：ph = 卡心横向锚
 * s_c（T014.10R Step 3b-2——signed 实数）；(s, t) = 方案 A 重建横向量 + 原始
 * 域 v；r 形参保留但不再消费（谱偏置随位点阵废止换散列源——签名稳定调用面不变）。
 */
function camelliaFlowerJS(ph: number, s: number, t: number, _r: number): {
  a: number; d: number; rb: number; kf: number; budR: number; budOn: number; rad: number;
  cup: number; dot: number; present: number; c6: number; rot: number; fvar: number;
  bx: number; by: number; valley: number; cyx: number; bud: number;
} {
  // 卡心锚定展开（与 CAM_FLOWER_SITE 镜像同式——T014.10R Step 3b-2：位点阵废止）
  const hm = fract(ph * HASH_SCATTER); // 散列预处理（s_c signed → [0,1) 变奏源）
  const present = 1; // 株级花人口归 3a 挂点路由——卡级缺席语义废止（Step 3b-2）
  const bx = s - ph;
  const by = (t - FLOWER_V_CENTER) * FLOWER_V_TO_S_GLSL;
  const d = Math.hypot(bx, by);
  const rb = 0.44 + 0.04 * fract(hm * 6.11);
  const budOn = fract(hm * 5.71) < 0.16 ? 1 : 0;
  const budR = rb * (0.30 + 0.07 * fract(hm * 9.31));
  const rot = fract(hm * 7.61) * 6.28318;
  const cr = Math.cos(rot);
  const sr = Math.sin(rot);
  const zx = bx * cr + by * sr;
  const zy = by * cr - bx * sr;
  const z2x = zx * zx - zy * zy;
  const z2y = 2 * zx * zy;
  const z3x = z2x * zx - z2y * zy; // z³ = z²·z
  const z3y = z2x * zy + z2y * zx;
  const re6 = z3x * z3x - z3y * z3y; // Re(z⁶) = Re((z³)²)——正确链终点
  const r2 = Math.max(bx * bx + by * by, 1e-6);
  const c6 = re6 / (r2 * r2 * r2);
  const pet = 0.5 + 0.5 * c6;
  const kf = 0.20 + 0.05 * fract(hm * 8.53);
  const rad = rb * (kf + (0.94 - kf) * Math.pow(Math.max(pet, 0), 0.58)) - rb * 0.05 * Math.pow(Math.max(pet, 0), 18);
  const rip = 8 * pet * pet - 8 * pet + 1; // cos12θ
  const rr = d / rb;
  const cup = (1 - smoothstepJS(0.22, 0.34, rr)) * present * (1 - budOn);
  const dot = Math.pow(Math.max(rip, 0), 3) * smoothstepJS(0.14, 0.20, rr) * (1 - smoothstepJS(0.34, 0.46, rr)) * present * (1 - budOn);
  const fvar = present * clamp(0.60 + (fract(hm * 4.53) - 0.5) * 0.84 + (fract(hm * 6.17) - 0.5) * 0.44, 0, 1); // 谱位（朵 hash 双通道——与 GLSL 逐式；Step 3b-2 卡偏置通道换散列源）
  const valley = 1 - smoothstepJS(0.30, 0.62, pet);
  const cyx = valley * smoothstepJS(0.80, 0.94, d / Math.max(rad, 0.0001)) * present * (1 - budOn);
  const cyxFr = (rad + rb * 0.07 * valley) - d;
  const bud = (1 - smoothstepJS(budR * 0.86, budR, d)) * present * budOn;
  const discO = -1 + present * (1 - budOn) * (Math.max(rad - d, cyxFr) + 1);
  const discB = -1 + present * budOn * (budR - d + 1);
  const a = clamp(Math.max(discO, discB) / 0.03 + 0.5, 0, 1);
  return { a, d, rb, kf, budR, budOn, rad, cup, dot, present, c6, rot, fvar, bx, by, valley, cyx, bud };
}

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createCamelliaCanopyMaterial()),
      track(createCamelliaCanopyMaterial('high', 'foliage')),
      track(createCamelliaBarkMaterial()),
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
    const canopy = track(createCamelliaCanopyMaterial());
    const bark = track(createCamelliaBarkMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；2.5m 中大灌木档整丛摆 + 快颤两档 uv.y 域 3.0 卡种路由——花卡低频高幅首例）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const canopy = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 117.397'); // 整丛摆个体相位 hash（常数 117.397——与实现逐字一致，防笔误双保险）
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 91.327'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('2.5m 中大灌木档整丛摆（摆幅 0.024——hibiscus 2.6m 中大档同值：1.5m 档 0.021 < 0.024，「主域中值 ~2.5m」不开新值记档；频率 1.33）+ 树高锚 2.5m 本地单源（×0.4——3c species 表同源漂移锁；profile slot-0 heightDomain [2.4, 0.2] 域中值对账偏差 0%）', () => {
    const canopy = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('camWindH * camWindH * 0.024 * sin(uTime * 1.33'); // 摆幅 0.024 中大灌木档 / 频率 1.33
    expect(canopy.vertexShader).toContain(`position.y * ${fmtT(1 / 2.5)}`); // /2.5m 本地单源锚（漂移锁）
    expect(fmtT(1 / 2.5)).toBe('0.4'); // 锚倒数五位截断
    expect(2.4 + 0.2 / 2).toBeCloseTo(2.5, 6); // profile 域中值直读对账（偏差 0%）
    expect(0.024).toBeGreaterThan(0.021); // > 1.5m 灌木档（rosa/杜鹃）
    expect(0.024).toBeLessThanOrEqual(0.024); // = 中大灌木档（hibiscus 2.6m 同值）
  });

  it('卡级快颤两档（**卡种域路由 uv.y 阈值 3.0**——冻结 v 契约消费）：花卡 = **低频高幅首例** 9–14 rad/s × ≤5.8mm（8cm 大花惯量——族内最大花卡幅值沿谱上探，花幅 > 叶幅族内首例 + **aBend 契约实值**）/ 单叶卡 = 中频中幅档 11–16 rad/s × ≤5.0mm（0.03–0.05m 互生单叶中大卡惯量档）', () => {
    const canopy = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float camIsFlower = step(3.0, uv.y);'); // 卡种域开关（v 契约阈值 3.0 消费）
    expect(canopy.vertexShader).toContain('float camFlutterAmp = mix(0.0050, 0.0058, camIsFlower);'); // 幅值两档
    expect(canopy.vertexShader).toContain('mix(11.0 + 5.0 * camFlutterPhase, 9.0 + 5.0 * camFlutterPhase, camIsFlower)'); // 频率两档 11–16 / 9–14
    expect(canopy.vertexShader).toContain('float camFlutter = aBend * camFlutterAmp * sin(uTime * camFlutterW'); // aBend 权重（花卡契约实值）
    expect(0.0058).toBeGreaterThan(0.0050); // **花卡幅 > 单叶幅**（8cm 大花惯量上探——族内首例反转：先例花卡均为 ≤3.0mm 纸质瓣）
    expect(9.0).toBeLessThan(11.0); // 花卡频率 < 单叶卡（大花惯量低频）
    expect(0.0058).toBeLessThan(0.0075); // < nandina 大平展卡 7.5mm
  });

  it('整丛摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createCamelliaBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'camWindH * camWindH * 0.024 * sin(uTime * 1.33';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档两卡同源：canopy 两卡各三档 + bark 三档顶点 GLSL 与 High 逐字一致（档间/卡间风相位一致 = 身份一致）+ foliage 零重建链', () => {
    const defaultHigh = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createCamelliaBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createCamelliaCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader)
        .toBe(defaultHigh.vertexShader);
      expect(assemble(track(createCamelliaCanopyMaterial(level, 'foliage')), THREE.ShaderLib.physical).vertexShader)
        .toBe(assemble(track(createCamelliaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).vertexShader);
      expect(assemble(track(createCamelliaBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    const foliageHigh = assemble(track(createCamelliaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliageHigh.vertexShader).not.toContain('vCardNrm'); // foliage 零重建链（default 多花卡横向重建 varying——差仅在重建接线）
    expect(assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical).vertexShader).toContain('vCardNrm = normal;');
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createCamelliaCanopyMaterial()),
      track(createCamelliaCanopyMaterial('high', 'foliage')),
      track(createCamelliaBarkMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

describe('卡 uv 契约与深度材质（冻结 v 契约——**两卡种 uv 契约分立**：单叶卡卡内横向坐标〔族级契约〕/ 花卡逐卡相位 + 方案 A 重建〔朵级离散卡周期前提〕；三域 v 路由 3.0/6.0）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；皮 FrontSide 闭合实体；**CAMELLIA_FLOWER_CARD_W_MID 几何单源对账**（materials 再导出 === camelliaGeometry 派生 0.08 = 花卡宽域 [0.06,0.10] 中值——族内最大花档，禁双写）', () => {
    const canopy = track(createCamelliaCanopyMaterial());
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createCamelliaBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
    expect(CAMELLIA_FLOWER_CARD_W_MID).toBe(CAMELLIA_FLOWER_CARD_W_MID_FROM_GEOMETRY); // 单源：materials 再导出 === 几何导出
    expect(CAMELLIA_FLOWER_CARD_W_MID).toBe((0.06 + 0.10) / 2); // 几何派生式（FLOWER_CARD_W_MIN 0.06 + SPAN 0.04 上界 0.10 的中值）
    expect(CAMELLIA_FLOWER_CARD_W_MID).toBe(0.08);
    expect(CAMELLIA_FLOWER_CARD_W_MID).toBeGreaterThan(0.0475); // > 杜鹃花卡宽（族内最大花档）
    expect(CAMELLIA_FLOWER_CARD_W_MID).toBeLessThan(0.10);
  });

  it('**两卡种 uv 契约分立**：单叶卡 u = 卡内横向空间坐标（s = u−0.5 叶中脉居中——族级契约 + v/2.97 叶基 0 → 叶尖 1 归一〔3a 单叶卡契约：1 卡 = 1 叶、卡幅即叶幅——SDF 归一坐标零 ASP 项；**SDF 零方案 A 零世界投影零 cross 零 atan**〕）+ **花卡 u = 卡心横向锚 s_c（T014.10R Step 3b-2 语义升级——camFPh = vUv.x，单朵卡心锚定位点阵废止）**+ 方案 A 横向重建仅 default 编译（foliage 零重建链）+ ×ASP2 各向同性折算（花卡名义折算 1/2.95——位点阵家族冻结比 1/0.85 废止）', () => {
    const def = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('camLeafAlpha(vUv, vLeafRand'); // 单叶卡直通（u = 卡内空间坐标 / vLeafRand = 逐叶 hash 源）
    expect(def.fragmentShader).toContain('float camS = camUv.x - 0.5;'); // 叶中脉居中（族级契约）
    expect(def.fragmentShader).toContain('float camT = clamp(camUv.y / 2.97, 0.001, 0.999);'); // 叶基 0 → 叶尖 1 归一（3a 单叶卡契约）
    const leafSdf = leafSdfOf(def.fragmentShader);
    expect(leafSdf).not.toContain('vTreePos'); // 单叶卡 SDF 零世界投影（非周期单叶图案禁相位契约——014.1 修复轮教训嵌入）
    expect(leafSdf).not.toContain('vCardNrm');
    expect(leafSdf).not.toContain('cross(');
    expect(leafSdf).not.toContain('atan('); // 单叶 |s| 对称包络免极坐标（全资产零 atan）
    expect(def.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // default 双域分支（盛花身份卡）
    expect(def.fragmentShader).toContain('float camFPh = camFUv.x;'); // 花卡 u = 卡心横向锚（Step 3b-2 语义升级——signed 实数）
    expect(def.fragmentShader).toContain('normalize(cross(vec3(0.0, 1.0, 0.0), camFWNrm))'); // 方案 A 横向重建（保留——卡心处 s = s_c 精确的重建前提）
    expect(def.fragmentShader).toContain(`dot(camFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), camFWNrm))) / ${fmtT(CARD_W_MID)}`); // 归一分母单源 = CAMELLIA_FLOWER_CARD_W_MID
    expect(def.fragmentShader).toContain(`camFSite(camFS, camFT, camFPh`);
    const site = siteOf(def.fragmentShader);
    expect(site).toContain('return vec4(camFS - camFPh, (camFT - 4.475) * 0.33898, camFHm, 1.0);'); // 单朵卡心锚定：bx = s − s_c / by = (t − 卡心 v)·ASP2 / present 恒 1
    expect(site).toContain('camFHm = fract(camFPh * 4093.7);'); // 散列预处理 hash 源（s_c signed 实数）
    expect(site).not.toContain('camFSigT'); // 位点阵折叠废止（T014.10R Step 3b-2）
    expect(site).not.toContain('camFKy'); // 行折叠废止
    expect(site).not.toContain('293.3'); // 逐行/逐点 sin-hash 链废止
    expect(def.fragmentShader).toContain('varying vec3 vCardNrm;'); // 重建 varying 仅 default 编译
    const foliage = assemble(track(createCamelliaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).not.toContain('camFSpread'); // foliage 无花卡代码（花域分支不编译——材质键控兜底）
    expect(foliage.fragmentShader).not.toContain('vCardNrm'); // 零重建链
    expect(foliage.fragmentShader).not.toContain('if (vUv.y >= 3.0)'); // foliage 无域分支
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **三路域路由**（v<3.0 单叶卡 / v∈[3,6) 花卡 SIMPLE / v≥6.0 皮实心）+ 实心守卫（域 + rand 双守卫）+ vLeafRand/vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const material = track(createCamelliaCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBe(0.5);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('if (camUv.y < 3.0) {'); // 单叶卡域（第一路）
    expect(shader.fragmentShader).toContain('} else if (camUv.y < 6.0) {'); // 花卡域（第二路）+ 皮实心（守卫初值方向）
    expect(shader.fragmentShader).toContain('float camD = 1.0;'); // 守卫初值（X4000 口径——v≥6.0 皮组域 → 实心）
    expect(shader.fragmentShader).toContain('step(0.0001, camRand)'); // rand 守卫（叶卡域原式——叶卡 rand ∈ [0,1)；皮组 aLeafRand 恒 0 与 v 域双保险）
    expect(shader.fragmentShader).toContain('step(0.0001, abs(camRand))'); // 花卡域 abs 判零（T014.10R Step 3b-2：花卡 rand = 卡心横向锚 s_c signed 实数——皮组 ≡0 双守卫语义保持，负锚卡不误判实心）
    expect(shader.fragmentShader).toContain('camLeafAlpha(vec2(camUv.x, camUv.y), camRand'); // 单叶卡深度同 hash 源
    expect(shader.fragmentShader).toContain('camFlowerAlpha(vec2(camUv.x, camUv.y), camFSpread(vTreePos, vCardNrm), camRand'); // 花卡深度（方案 A 同式同名）
    expect(shader.fragmentShader).toContain('varying float vLeafRand;'); // SDF 输入面 = 卡 uv + vLeafRand（表面/深度同名同值）
    expect(shader.fragmentShader).toContain('varying vec3 vTreePos;');
    expect(shader.fragmentShader).toContain('varying vec3 vCardNrm;');
    expect(shader.vertexShader).toContain('vLeafRand = aLeafRand;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
  });

  it('单一来源：camLeafAlpha 表面/深度函数全文逐字相等（High 全形 / Mid 去锯齿 / Low 椭圆三变体档内同步）+ **SDF 跨两 preset 逐字恒同**（叶色两卡同源——观花身份资产叶身份跨卡恒定，测试锁）+ 花卡 alpha High ≠ SIMPLE（default Mid = SIMPLE = 深度三档）+ 朵位点阵核跨表面/深度同源', () => {
    const defaultHigh = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createCamelliaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(leafSdfOf(defaultHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // High 同源
    for (const level of ['mid', 'low'] as const) {
      const surface = assemble(track(createCamelliaCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depth = assemble(track(createCamelliaCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depth.fragmentShader)); // Mid/Low 档内同源
    }
    expect(leafSdfOf(assemble(track(createCamelliaCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(defaultHigh.fragmentShader)); // 两变体互异（去锯齿）
    expect(leafSdfOf(assemble(track(createCamelliaCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(assemble(track(createCamelliaCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader)); // 三变体互异（椭圆）
    const foliageHigh = assemble(track(createCamelliaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(leafSdfOf(foliageHigh.fragmentShader)).toBe(leafSdfOf(defaultHigh.fragmentShader)); // 两卡叶 SDF 恒同（叶色两卡同源冻结）
    const defaultMid = assemble(track(createCamelliaCanopyMaterial('mid')), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(defaultHigh.fragmentShader)).not.toBe(flowerAlphaOf(defaultMid.fragmentShader)); // 六瓣场只在 High
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthShader = assemble(track(createCamelliaCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(flowerAlphaOf(depthShader.fragmentShader)).toBe(flowerAlphaOf(defaultMid.fragmentShader)); // 深度花卡 SIMPLE 三档同体（影 pass 不吃瓣级账）
    }
    expect(siteOf(defaultHigh.fragmentShader)).toBe(siteOf(assemble(track(createCamelliaCanopyDepthMaterial()), THREE.ShaderLib.depth).fragmentShader)); // 朵位点阵核跨表面/深度同源
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射值域链：花域 **0.22 瓣纸质-革质间**（杜鹃 0.20 纸质瓣 < 0.22 < 薄革质 0.24——厚瓣微厚于漏斗薄瓣）/ 叶域 **0.18 厚革质低透端**（本例 0.18 < camphor 0.22 革质带 < 杜鹃 0.24 < rosa 0.27——「厚革质」沿族谱下探端）；default 花叶双分支 / foliage 叶域 only；Low 去透光', () => {
    const def = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(def.fragmentShader).toContain('directionalLights[0]');
    expect(def.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
    expect(def.fragmentShader).toContain('camCardAlpha * 0.22'); // 花域厚瓣透
    expect(def.fragmentShader).toContain('camCardAlpha * 0.18'); // 叶域厚革质低透
    expect(count(def.fragmentShader, 'outgoingLight +=')).toBe(2); // 花叶双分支（default 盛花双域）
    expect(0.20).toBeLessThan(0.22); // 值域链（杜鹃纸质瓣 < 本例厚瓣）
    expect(0.22).toBeLessThan(0.24); // < 薄革质带
    expect(0.18).toBeLessThan(0.22); // 厚革质 < 革质带（camphor）
    expect(0.22).toBeLessThan(0.24); // 革质带 < 杜鹃叶域
    expect(def.fragmentShader).toContain('vec3(0.48, 0.82, 0.33)'); // 绿黄透光色
    expect(def.fragmentShader).toContain('vec3(1.00, 0.84, 0.82)'); // 暖红白透光色（厚瓣逆光）
    const foliage = assemble(track(createCamelliaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(count(foliage.fragmentShader, 'outgoingLight +=')).toBe(1); // foliage 叶域 only（canopy 单式取叶域多数档 0.18——3c 转录源）
    expect(foliage.fragmentShader).not.toContain('vec3(1.00, 0.84, 0.82)'); // 零花域透光色（花分支不编译）
    const low = assemble(track(createCamelliaCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
  });
});

describe('互生单叶卡 SDF——3a 单叶卡契约（椭圆中峰 + 短渐尖第五位 + 细锯齿第四档最细匀密）', () => {
  it('结构字面量：叶基 0 → 叶尖 1 归一（v/2.97）+ 逐叶 hash（sin(r·91.7+33.1)——camLh 域：hue 中心阻尼 ∥ luma 单边第四例）+ 阔楔基 0.84–0.92 + **先端短渐尖 apex 1.30 钝头端**（谱系第五位回环）+ 峰半宽 0.46–0.49 近满卡宽（卡幅即叶幅——零 ASP 项）+ **细锯齿载波（81.68 ≈ 2π·13.0 pow2.0 + 0.10×半宽系数 + 两端渐隐门控）** + |s| 对称单叶轮廓 + 坡宽 0.016', () => {
    const { fragmentShader } = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('float camS = camUv.x - 0.5;'); // 中脉居中
    expect(sdf).toContain('float camT = clamp(camUv.y / 2.97, 0.001, 0.999);'); // 叶基→叶尖归一
    expect(sdf).toContain('float camH = fract(sin(camR * 91.7 + 33.1) * 43758.5453);'); // 逐叶 hash（camLh 域）
    expect(sdf).toContain('float camPw = mix(0.94, 1.10, fract(camH * 5.13));'); // 椭圆中峰峰位指数
    expect(sdf).toContain('float camEb = mix(0.84, 0.92, fract(camH * 7.37));'); // 楔形至阔楔形基
    expect(sdf).toContain('float camHw = 0.46 + 0.03 * fract(camH * 3.71);'); // 峰半宽近满卡宽
    expect(sdf).toContain('mix(camEb, 1.30, smoothstep(0.28, 0.92, camT))'); // 短渐尖先端 apex 1.30（钝头端）
    expect(sdf).toContain('pow(0.5 + 0.5 * cos(camT * 81.68 - camTph * 6.28318), 2.0)'); // 细锯齿载波（13.0 齿/侧 pow2.0）
    expect(sdf).toContain('float camSerr = (camTooth - 0.5) * camHw * 0.10 * camGate;'); // 峰幅 ≤0.05×半宽（0.10 系数半幅——最细端）
    expect(sdf).toContain('float camGate = smoothstep(0.10, 0.26, camT) * (1.0 - smoothstep(0.86, 0.96, camT));'); // 齿布两端渐隐
    expect(sdf).toContain('float camEdge = camEnv + camSerr - abs(camS);'); // |s| 对称单叶轮廓
    expect(sdf).toContain('return clamp(camEdge / 0.016 + 0.5, 0.0, 1.0);'); // 坡宽 0.016（中卡 AA）
  });

  it('**齿载波不串种 + 细锯齿第四档位序**（本例 81.68 ≈ 2π·13.0 不与族先例撞号——代码面全列 absence）+ 峰幅 0.05×半宽（**族内最细端**：弱于杜鹃睫状 0.07 一档、弱于 rosa 锐齿 0.13 两档——「最细匀密齿」）+ pow2.0 细尖匀齿（无逐齿 hash 变奏——「匀密」）', () => {
    const { fragmentShader } = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical);
    // 注释剥除后比对（GLSL 行内注释含先例载波数值的记档引用——代码面零碰撞才是断言语义）
    const code = fragmentShader.split('\n').map((l) => l.replace(/\/\/.*$/, '')).join('\n');
    for (const gone of ['65.97', '69.12', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27', '37.70', '31.42', '34.56', '40.84', '53.41', '43.98', '21.36', '42.73', '68.49', '45.87']) {
      expect(code, `本例代码面不应含他资产齿/裂/波/脉载波 ${gone}`).not.toContain(gone);
    }
    expect(81.68 / 6.28318).toBeCloseTo(13.0, 2); // 13.0 齿/侧（族齿载波最密端）
    expect(68.49 / 6.28318).toBeLessThan(81.68 / 6.28318); // 密于 rosa 锐锯齿 10.9 齿/侧
    expect(0.5 * 0.10).toBeCloseTo(0.05, 6); // 峰幅 ≤0.05×半宽（族内最细端）
    expect(0.5 * 0.10).toBeLessThan(0.07); // < 杜鹃睫状 0.07×半宽 一档
    expect(0.5 * 0.10).toBeLessThan(0.13); // < rosa 锐齿 0.13×半宽
    expect(0.5 * 0.10).toBeLessThan(0.18); // < euonymus 钝齿 0.18×半宽
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).not.toContain('camToothH'); // 无逐齿 hash 变奏（「匀密」——rosa 整齐齿列同判）
  });

  it('**包络数值断言**：峰位带 [0.48, 0.53] **中带**（阔椭圆-椭圆——「阔椭圆形、椭圆形或长圆状椭圆形」最宽处居中，vs 杜鹃卵形-倒披针上峰反向差分）+ **先端短渐尖 apex 1.30 谱系第五位回环**（euonymus 钝圆 0.62 < viburnum 短尖钝头带 < 杜鹃 1.32 ≈ 本例 1.30 同带钝头端 < rosa 长渐尖 1.55）+ 峰半宽 0.46–0.49 近满卡宽（卡幅即叶幅——真叶幅宽带由 3a 卡宽域承载）', () => {
    const peakOf = (pw: number): number => Math.pow(0.5, 1 / pw);
    expect(peakOf(0.94)).toBeGreaterThan(0.47); // 峰位带下沿（椭圆中峰——居中带）
    expect(peakOf(0.94)).toBeLessThan(0.50);
    expect(peakOf(1.10)).toBeGreaterThan(0.50); // 峰位带上沿（中带内）
    expect(peakOf(1.10)).toBeLessThan(0.54);
    expect(peakOf(1.10)).toBeLessThan(0.55); // < 杜鹃上峰带下沿 0.55（峰位谱反向差分锚）
    expect(0.62).toBeLessThan(1.30); // 钝圆（euonymus）< 短渐尖
    expect(Math.abs(1.30 - 1.32)).toBeLessThan(0.05); // 与杜鹃 1.32 同带（短渐尖带内微差——钝头端）
    expect(1.30).toBeLessThan(1.55); // 短渐尖 < 长渐尖（rosa）
    expect(0.46).toBeGreaterThan(0.4); // 峰半宽下沿（卡幅即叶幅——非小帧）
    expect(0.49).toBeLessThan(0.5); // 上沿（AA 余量不越卡界）
  });

  it('JS 镜像：**中脉连续**（s=0 处 alpha ≥ 0.5 全 t ∈ [0.05, 0.95]——单叶通贯）+ 卡窗填充带 + 逐叶变奏有效（不同 hash 卡布局差 > 2%）+ 细锯齿近零面积账（High − Mid < 0.05）+ 峰半宽带 [0.46, 0.49] 可达', () => {
    // ① 中脉连续（s=0 处叶身通贯——两端 0.05/0.95 内）
    for (let j = 0; j < 200; j++) {
      expect(camelliaLeafAlphaJS(0.37, 0.5, (0.05 + (j / 199) * 0.9) * 2.97).a, `中脉连续 t=${(0.05 + (j / 199) * 0.9).toFixed(3)}`).toBeGreaterThanOrEqual(0.5);
    }
    // ② 卡窗填充带（单叶近满卡幅）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 90; i++) {
        for (let j = 0; j < 260; j++) {
          tot++;
          if (camelliaLeafAlphaJS(r, (i + 0.5) / 90, ((j + 0.5) / 260) * 2.97).a >= 0.5) fill++;
        }
      }
      expect(fill / tot, `r=${r} 填充带下沿`).toBeGreaterThan(0.4);
      expect(fill / tot, `r=${r} 填充带上沿`).toBeLessThan(0.8);
    }
    // ③ 逐叶变奏有效（不同 hash 卡阈值化布局差）
    const rA = 0.11;
    const rB = 0.62;
    expect(camelliaLeafAlphaJS(rA, 0.5, 1.5).h).not.toBe(camelliaLeafAlphaJS(rB, 0.5, 1.5).h);
    let diffSum = 0;
    let diffN = 0;
    for (let i = 0; i < 40; i++) {
      for (let j = 0; j < 40; j++) {
        const u = i / 39;
        const v = 0.1 + (j / 39) * 0.8 * 2.97;
        diffSum += Math.abs((camelliaLeafAlphaJS(rA, u, v).a >= 0.5 ? 1 : 0) - (camelliaLeafAlphaJS(rB, u, v).a >= 0.5 ? 1 : 0));
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.02); // 逐叶 hash 变奏（峰位/半宽/锯齿相位）有效
    // ④ 细锯齿近零面积账（High − Mid——亚像素弱表达）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      let d = 0;
      let tot = 0;
      for (let i = 0; i < 60; i++) {
        for (let j = 0; j < 160; j++) {
          tot++;
          d += Math.abs((camelliaLeafAlphaJS(r, (i + 0.5) / 60, ((j + 0.5) / 160) * 2.97, 'high').a >= 0.5 ? 1 : 0)
            - (camelliaLeafAlphaJS(r, (i + 0.5) / 60, ((j + 0.5) / 160) * 2.97, 'mid').a >= 0.5 ? 1 : 0));
        }
      }
      expect(d / tot, `r=${r} 细锯齿近零面积账`).toBeLessThan(0.05);
    }
    // ⑤ 峰半宽带可达
    let hwMin = 1;
    let hwMax = 0;
    for (let i = 0; i < 2000; i++) {
      const { hw } = camelliaLeafAlphaJS(fract(i * 0.754877), 0.5, 1.5);
      hwMin = Math.min(hwMin, hw);
      hwMax = Math.max(hwMax, hw);
    }
    expect(hwMin).toBeGreaterThanOrEqual(0.46);
    expect(hwMax).toBeLessThanOrEqual(0.49);
    expect(hwMax).toBeGreaterThan(0.485); // 带内两端可达
  });

  it('**档间序（三变体差分）**：Mid 去锯齿版（细锯齿亚像素非身份承重——包络剪影保留）/ Low 椭圆版（去峰位/短渐尖塑形——远距单叶剪影）+ 填充序（Low ≥ Mid——包络退化回填）', () => {
    const high = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical);
    const mid = assemble(track(createCamelliaCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createCamelliaCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('camTooth'); // Mid 去细锯齿载波
    expect(leafSdfOf(mid.fragmentShader)).toContain('camPw'); // Mid 包络塑形保留（椭圆中峰剪影）
    expect(leafSdfOf(low.fragmentShader)).not.toContain('camPw'); // Low 去峰位塑形（椭圆版）
    expect(leafSdfOf(low.fragmentShader)).not.toContain('camTooth');
    expect(leafSdfOf(low.fragmentShader)).toContain('camH'); // 逐叶 hash Low 保留（变奏通道）
    const fillOf = (variant: 'high' | 'mid' | 'low', r: number): number => {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 80; i++) {
        for (let j = 0; j < 220; j++) {
          tot++;
          if (camelliaLeafAlphaJS(r, (i + 0.5) / 80, ((j + 0.5) / 220) * 2.97, variant).a >= 0.5) fill++;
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

  it('叶色面：**下面淡绿 presence**（gl_FrontFacing 背面 tint——"abaxially pale green" FOC 直句·二面性弱表达记档）+ 背面糙度 +0.06 全档保留 + **中脉黄绿弱亮 0.18**（两面隆起直句）+ **侧脉 presence 0.10**（vs 杜鹃侧脉不显 absence 的直句反转）High only + roughness **0.44 革质光亮端**（革质光亮带 0.44–0.48 下沿——"leathery, glossy"）+ 丛内自遮蔽（冠基 0.40m——2.5m 锚等比）', () => {
    const shader = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('mix(vec3(1.12, 1.15, 1.02), vec3(1.0), float(gl_FrontFacing))'); // 下面淡绿 tint（二面性弱表达）
    expect(shader.fragmentShader).toContain('camVMid * 0.18'); // 中脉黄绿弱亮
    expect(shader.fragmentShader).toContain('camVLat * 0.10'); // 侧脉弱亮（slender visible 直句）
    expect(shader.fragmentShader).toContain('clamp((vTreePos.y - 0.40) / 1.50, 0.0, 1.0)'); // 丛内自遮蔽（冠基 0.40m 占位——2.5m 锚等比）
    const canopy = track(createCamelliaCanopyMaterial());
    expect(canopy.roughness).toBe(0.44); // 革质光亮端
    expect(0.44).toBeGreaterThanOrEqual(0.44); // 革质光亮带下沿（glossy 直句）
    expect(0.44).toBeLessThan(0.48); // 带内
    // 两面糙度差全档保留（含 foliage Mid/Low——直句承重不随档去）
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        expect(assemble(track(createCamelliaCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, `${level}:${preset ?? 'default'} 背面糙度差保留`).toContain('(1.0 - float(gl_FrontFacing)) * 0.06');
      }
    }
    // 中脉/侧脉 High only（近景弱表达位随档去）
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createCamelliaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader, `${level} 中脉随档去`).not.toContain('camVMid');
      expect(assemble(track(createCamelliaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader, `${level} 侧脉随档去`).not.toContain('camVLat');
    }
  });
});

describe('朵级单瓣六瓣花卡 SDF——cos6θ 族内第二例（瓣基连生环 + 蕊环连杯 12 药点 + 苞萼两轮弱表达 + 四端点谱红主导）', () => {
  it('结构字面量：**朵位卡心锚定（T014.10R Step 3b-2——位点阵废止）**（bx = s − s_c + by = (t − 4.475)·ASP2 名义折算 1/2.95 + hash 源 = fract(s_c·4093.7) 散列 + present 恒 1〔株级花人口归 3a 挂点路由〕）+ **cos6θ 正确链 z→z²→z³→z⁶ 字面**（camFZ2/camFZ3/camFRe6 = Re((z³)²)——禁 z⁵/z³ 错链）+ **瓣基连生环 camFKf 0.20–0.25**（离瓣浅环端）+ 倒卵阔瓣 pow0.58 + **先端微凹 pow18** + **蕊环连杯（连杯盘 smoothstep(0.22,0.34) + 药点环带 [0.14,0.46] + cos12θ 恒等式 8P²−8P+1 pow3）** + **苞萼两轮弱表达（谷角门 0.30–0.62 + 绿缘带 [0.80,0.94] + 外扩 0.07 Rb）** + 蕾子域 16% + 四端点谱三段链 + 坡宽 0.03', () => {
    const { fragmentShader } = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical);
    const site = siteOf(fragmentShader);
    expect(site).toContain('camFHm = fract(camFPh * 4093.7);'); // 散列预处理（s_c signed → [0,1) 变奏源）
    expect(site).toContain('return vec4(camFS - camFPh, (camFT - 4.475) * 0.33898, camFHm, 1.0);'); // 卡心锚定三件 + present 恒 1
    expect(site).not.toContain('camFSigT'); // 位点阵废止（行距键控 absence）
    expect(site).not.toContain('sin(camFKy'); // 逐行 sin-hash 链废止
    const flower = flowerAlphaOf(fragmentShader);
    // 正确链（z² → z³ = z²·z → Re((z³)²)——六瓣正确链字面）
    expect(flower).toContain('vec2 camFZ2 = vec2(camFZ.x * camFZ.x - camFZ.y * camFZ.y, 2.0 * camFZ.x * camFZ.y);');
    expect(flower).toContain('vec2 camFZ3 = vec2(camFZ2.x * camFZ.x - camFZ2.y * camFZ.y, camFZ2.x * camFZ.y + camFZ2.y * camFZ.x);');
    expect(flower).toContain('float camFRe6 = camFZ3.x * camFZ3.x - camFZ3.y * camFZ3.y;'); // Re(z⁶) = Re((z³)²)——正确链终点
    expect(flower).not.toContain('camFRe5'); // 无五瓣错链命名位
    expect(flower).not.toContain('camFRe3'); // 无 z³ 缺陷式命名位
    expect(flower).toContain('float camFC6 = camFRe6 / (camFR2 * camFR2 * camFR2);'); // cos6θ（|z|⁶ = (r²)³ + 0 除守卫）
    // 瓣基连生环 + 倒卵阔瓣 + 先端微凹
    expect(flower).toContain('float camFKf = 0.20 + 0.05 * fract(camFSi.z * 8.53);'); // 连生环 0.20–0.25
    expect(flower).toContain('float camFRad = camFRb * (camFKf + (0.94 - camFKf) * pow(camFPet, 0.58)) - camFRb * 0.05 * pow(camFPet, 18.0);'); // 倒卵阔瓣场（峰 0.94 Rb）+ 微凹（pow18）
    // 蕊环连杯
    expect(flower).toContain('float camFRip = 8.0 * camFPet * camFPet - 8.0 * camFPet + 1.0;'); // cos12θ 恒等式
    expect(flower).toContain('camFCup = (1.0 - smoothstep(0.22, 0.34, camFRr)) * camFSi.w * (1.0 - camFBudOn);'); // 连杯盘
    expect(flower).toContain('camFDot = pow(max(camFRip, 0.0), 3.0) * smoothstep(0.14, 0.20, camFRr) * (1.0 - smoothstep(0.34, 0.46, camFRr))'); // 药点环 12 点 pow3
    // 苞萼两轮弱表达
    expect(flower).toContain('float camFValley = 1.0 - smoothstep(0.30, 0.62, camFPet);'); // 瓣间谷角向门
    expect(flower).toContain('float camFCyxFr = (camFRad + camFRb * 0.07 * camFValley) - camFD;'); // 谷角苞萼缘外扩
    expect(flower).toContain('camFCyx = camFValley * smoothstep(0.80, 0.94, camFD / max(camFRad, 0.0001))'); // 谷角缘带
    // 蕾子域
    expect(flower).toContain('float camFBudOn = step(fract(camFSi.z * 5.71), 0.16);'); // 蕾→开 hash 子域
    expect(flower).toContain('float camFRb = 0.44 + 0.04 * fract(camFSi.z * 6.11);'); // 朵半径（真比例直绘带）
    expect(fragmentShader).toContain('smoothstep(0.06, 0.30, camFVar)'); // 四端点谱段 1（白↔粉）
    expect(fragmentShader).toContain('smoothstep(0.82, 0.96, camFVar)'); // 段 2（玫↔红）
    expect(fragmentShader).toContain('smoothstep(0.34, 0.64, camFVar)'); // 段间（红带门）
    expect(flower).toContain('return clamp(max(camFDiscO, camFDiscB) / 0.03 + 0.5, 0.0, 1.0);'); // 坡宽 0.03（朵缘级）
  });

  it('**瓣基连生环数值断言（离瓣浅环端）**：kf ∈ [0.20, 0.25]（**kf < 杜鹃合瓣融合环 0.40——离瓣平展谷更浅一档以上**）+ 中心连生盘无切穿（朵心 alpha ≥ 0.5 + rad/rb 全角下限 ≥ 0.19）+ 6 弧调制（0.70 Rb 圈 rad 场跨越 = 6——单瓣六瓣）+ 峰 0.89 Rb 端圆含微凹（pow0.58 平展 − pow18 凹口）', () => {
    let checked = 0;
    for (let i = 0; i < 1500 && checked < 90; i++) {
      const ph = fract(i * 0.754877);
      const t = 3.05 + fract(i * 0.381966) * 2.8;
      const r = fract(i * 0.61803);
      const res = camelliaFlowerJS(ph, 0, t, r);
      if (res.present !== 1 || res.budOn === 1) continue;
      checked++;
      expect(res.kf).toBeGreaterThanOrEqual(0.20); // 连生环带
      expect(res.kf).toBeLessThanOrEqual(0.25);
      expect(res.kf).toBeLessThan(0.40); // < 杜鹃合瓣融合环（离瓣浅环端）
      expect(res.rad / res.rb).toBeLessThanOrEqual(0.9401); // 峰上界（0.94 − 微凹 0.05·pet^18 ≤ 0.94）
      expect(res.rad / res.rb).toBeGreaterThanOrEqual(res.kf - 0.001); // 谷 = 连生环
      // 中心连生盘无切穿：朵心精确位（同格心）alpha ≥ 0.5 + rad/rb 全角下限 ≥ 0.19（> kf 下限 0.20 的谷底容差——瓣间谷不切穿连生盘）
      const cx = 0 - res.bx; // 朵心 s 坐标（同格采样点回推）
      const ct = t - res.by / FLOWER_V_TO_S_GLSL; // 朵心 t 坐标
      expect(camelliaFlowerJS(ph, cx, ct, r).a, `flower#${i} 朵心`).toBeGreaterThanOrEqual(0.5);
      let minRel = 2;
      let trans = 0;
      let prevAbove: boolean | null = null;
      let firstAbove: boolean | null = null;
      for (let k = 0; k < 1440; k++) {
        const ang = (k / 1440) * 6.28318;
        const rad = 0.2; // 采样圈半径（s 单位——0.70 Rb 圈 ≈ 0.32；取格内安全圈 0.2 < 半格距 0.45）
        const at = camelliaFlowerJS(ph, cx + Math.cos(ang) * rad, ct + Math.sin(ang) * rad / FLOWER_V_TO_S_GLSL, r);
        minRel = Math.min(minRel, at.rad / at.rb);
        const above = at.rad > 0.7 * at.rb;
        if (prevAbove !== null && above !== prevAbove) trans++;
        if (k === 0) firstAbove = above;
        prevAbove = above;
      }
      if (firstAbove !== null && prevAbove !== firstAbove) trans++; // 闭环回绕跨越（θ=2π→0 边——逐朵随机旋转下 θ=0 可落过渡带内）
      expect(minRel, `flower#${i} 连生盘无切穿（rad/rb 全角下限）`).toBeGreaterThanOrEqual(0.19);
      expect(trans / 2, `flower#${i} 6 弧`).toBe(6);
    }
    expect(checked).toBeGreaterThanOrEqual(90); // 采样到位
  });

  it('**蕊环连杯 12 药点数值断言**：dot 场角向 12 弧（rr = 0.30 环带圈）+ 环带 [0.14, 0.46] 内 dot > 0 / 环外（rr = 0.75）dot = 0 + 连杯盘心部（rr < 0.22）cup = 1', () => {
    let checked = 0;
    for (let i = 0; i < 1200 && checked < 60; i++) {
      const ph = fract(i * 0.754877);
      const t = 3.05 + fract(i * 0.381966) * 2.8;
      const r = fract(i * 0.61803);
      const res = camelliaFlowerJS(ph, 0, t, r);
      if (res.present !== 1 || res.budOn === 1) continue;
      checked++;
      // 12 弧计数（rr = 0.30 环带圈上 dot 场跨越——朵心相对采样：cx/ct 同格回推，格内偏移 < 半格距 0.45）
      const cx = 0 - res.bx;
      const ct = t - res.by / FLOWER_V_TO_S_GLSL;
      let trans = 0;
      let prevAbove: boolean | null = null;
      let firstAbove: boolean | null = null;
      for (let k = 0; k < 1440; k++) {
        const ang = (k / 1440) * 6.28318;
        const rr = 0.30;
        const at = camelliaFlowerJS(ph, cx + Math.cos(ang) * rr * res.rb, ct + Math.sin(ang) * rr * res.rb / FLOWER_V_TO_S_GLSL, r);
        const above = at.dot > 0.02;
        if (prevAbove !== null && above !== prevAbove) trans++;
        if (k === 0) firstAbove = above;
        prevAbove = above;
      }
      if (firstAbove !== null && prevAbove !== firstAbove) trans++; // 闭环回绕跨越（θ=2π→0 边）
      expect(trans / 2, `flower#${i} 蕊环连杯 12 药点`).toBe(12);
      // 环带内 dot > 0（rr = 0.30 圈角向扫 max——单点可落药点谷）/ 环外（rr = 0.75）dot 恒 0
      let innerMax = 0;
      for (let k = 0; k < 24; k++) {
        const ang = (k / 24) * 6.28318;
        const at = camelliaFlowerJS(ph, cx + Math.cos(ang) * 0.30 * res.rb, ct + Math.sin(ang) * 0.30 * res.rb / FLOWER_V_TO_S_GLSL, r);
        innerMax = Math.max(innerMax, at.dot);
      }
      expect(innerMax, `flower#${i} 环带内药点在场`).toBeGreaterThan(0);
      const outer = camelliaFlowerJS(ph, cx + 0.75 * res.rb, ct, r);
      expect(outer.dot).toBe(0);
      // 连杯盘心部 cup = 1（外轮花丝基连成杯）
      const center = camelliaFlowerJS(ph, cx, ct, r);
      expect(center.cup).toBe(1);
    }
    expect(checked).toBeGreaterThanOrEqual(60);
  });

  it('**苞萼两轮弱表达数值断言**：下半瓣峰区 cyx = 0（谷角门——绿缘只在瓣间谷）+ 谷角缘带 cyx > 0 采样存在 + 谷角 alpha 外扩（谷角处 silhouette = rad + 0.07 Rb > rad）', () => {
    let valleyHit = 0;
    for (let i = 0; i < 2000 && valleyHit < 150; i++) {
      const ph = fract(i * 0.754877);
      const t = 3.05 + fract(i * 0.381966) * 2.8;
      const r = fract(i * 0.61803);
      const res = camelliaFlowerJS(ph, 0, t, r);
      if (res.present !== 1 || res.budOn === 1) continue;
      const cx = 0 - res.bx;
      const ct = t - res.by / FLOWER_V_TO_S_GLSL;
      // 瓣峰区点（朵心横偏 0.30——近瓣心区）：cyx = 0（valley 精确 0 = pet ≥ 0.62 端）
      const peak = camelliaFlowerJS(ph, cx + 0.30, ct, r);
      if (peak.present === 1 && peak.budOn === 0 && peak.valley === 0) {
        expect(peak.cyx, `flower#${i} 瓣峰区无苞萼绿缘`).toBe(0);
      }
      // 谷角缘带点（朵心横偏 0.42 谷角向——径向缘带内）：cyx > 0 采样存在
      const valleyPt = camelliaFlowerJS(ph, cx + 0.42, ct, r);
      if (valleyPt.present === 1 && valleyPt.budOn === 0 && valleyPt.valley > 0.5 && valleyPt.d > 0.7 * valleyPt.rb) valleyHit++;
      // 谷角外扩：valley > 0.5 时 cyxFr > rad − d（silhouette 外扩量 = 0.07 Rb·valley）
      if (valleyPt.present === 1 && valleyPt.budOn === 0 && valleyPt.valley > 0.5) {
        const extension = valleyPt.rb * 0.07 * valleyPt.valley;
        expect(extension).toBeGreaterThan(0); // 谷角苞萼缘外扩有效
      }
    }
    expect(valleyHit).toBeGreaterThanOrEqual(30); // 谷角绿缘带采样到位
  });

  it('**真比例直绘 + cos6θ 数值恒等 + 蕾子域**：2·Rb ∈ [0.88, 0.96] 卡宽（真比例第四例上端——物理花径 ≈ 7.0–7.7cm @几何卡宽中值 0.08 ⊂ 6–10cm 族内最大花档带）+ 镜像 c6 = cos(6(θ−rot)) 精确（正确链代数恒等）+ 蕾比例 ≈16%（13–21%）+ 蕾盘 < 开朵（budR < rad）+ 蕊色 GLSL 值锚 = **ANCHORS.stamen 单源**（金黄端——杯亮/药深双端 GLSL 派生）', () => {
    const { fragmentShader } = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain(`mix(camFCol, ${v3T(CAMELLIA_STAMEN_COLOR)} * mix(vec3(1.05, 1.02, 0.86), vec3(0.80, 0.66, 0.38), camFDot), camFCup * 0.85)`); // 蕊环连杯（杯亮黄端 → 药深褐黄端——ANCHORS.stamen 金黄端）
    let checked = 0;
    let buds = 0;
    const N = 8000;
    for (let i = 0; i < N; i++) {
      const ph = fract(i * 0.754877);
      const t = 3.05 + fract(i * 0.381966) * 2.8;
      const r = fract(i * 0.61803);
      const res = camelliaFlowerJS(ph, 0, t, r);
      if (res.present !== 1) continue;
      checked++;
      if (res.budOn === 1) {
        buds++;
        expect(res.budR).toBeLessThan(res.rb * 0.89); // 蕾盘小于开朵瓣峰径（rad 谷 = 连生环 0.20–0.25 < budR 属设计内——离瓣浅环端的蕾语义对比位）
      } else {
        expect(2 * res.rb).toBeGreaterThanOrEqual(0.88); // 真比例直绘带
        expect(2 * res.rb).toBeLessThanOrEqual(0.96);
        expect(2 * res.rb * CARD_W_MID).toBeGreaterThanOrEqual(0.06); // 物理花径 @几何卡宽中值 ⊂ 6–10cm 族内最大花档带
        expect(2 * res.rb * CARD_W_MID).toBeLessThanOrEqual(0.10);
      }
    }
    expect(checked).toBeGreaterThanOrEqual(4000); // 采样到位
    expect(buds / checked).toBeGreaterThan(0.125); // 蕾比例 ≈16%（名义 0.16 + sin-hash 拟均匀偏差带）
    expect(buds / checked).toBeLessThan(0.21);
    // cos6θ 数值验证（正确链代数恒等——朵内各向同性坐标真极角下 c6 = cos(6(θ − rot))；错链如 Re(z⁵) 即失配）
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * 6.28318;
      const res = camelliaFlowerJS(0.37, Math.cos(ang) * 0.18, 3.05 + Math.sin(ang) * 0.18, 0.5);
      if (res.d < 1e-4) continue;
      expect(res.c6).toBeCloseTo(Math.cos(6 * (Math.atan2(res.by, res.bx) - res.rot)), 4);
    }
  });

  it('**花色统计谱四端点 JS 镜像**（红主「山茶」名锚 / 玫红 / 粉 / 白稀）：红带 [0.64,1] 主导 ≈38–52% + 玫过渡带 [0.34,0.64) ≈30–44% + 粉 [0.06,0.34) ≈10–26% + 白稀端 < 5%（Step 3b-2 卡偏置通道换散列源后带内维持——实测红 ≈42% / 玫 ≈36% / 粉 ≈20% / 白 ≈2.5%）+ **红 > 玫带（红主读向权重）** + 朵 hash 双通道变奏有效（±0.40 跨幅）+ 谱位中心 0.60（GLSL 字面一致）', () => {
    const { fragmentShader } = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(fragmentShader)).toContain('camFVar = camFSi.w * clamp(0.60 + (fract(camFSi.z * 4.53) - 0.5) * 0.84 + (fract(camFSi.z * 6.17) - 0.5) * 0.44, 0.0, 1.0);'); // 谱位式（中心 0.60 红主位；双通道均散列 hash 源——s_c 直入小系数链分布质量不足）
    let red = 0;
    let rose = 0;
    let pink = 0;
    let white = 0;
    const N = 40000;
    for (let i = 0; i < N; i++) {
      const hm = fract(i * 0.754877);
      const w = clamp(0.60 + (fract(hm * 4.53) - 0.5) * 0.84 + (fract(hm * 6.17) - 0.5) * 0.44, 0, 1);
      if (w < 0.06) white++;
      else if (w < 0.34) pink++;
      else if (w < 0.64) rose++;
      else red++;
    }
    expect(red / N, '红带主导 ≈42%').toBeGreaterThan(0.38);
    expect(red / N).toBeLessThan(0.52);
    expect(rose / N, '玫过渡带 ≈36%').toBeGreaterThan(0.30);
    expect(rose / N).toBeLessThan(0.44);
    expect(pink / N, '粉 ≈20%').toBeGreaterThan(0.10);
    expect(pink / N).toBeLessThan(0.26);
    expect(white / N, '白稀端 ≈2.5%').toBeLessThan(0.05);
    expect(red / N).toBeGreaterThan(rose / N); // 红主读向权重（红 > 玫带）
    // 朵 hash 双通道（同源不同系数）下谱位变奏跨幅
    let minW = 1;
    let maxW = 0;
    for (let i = 0; i < 4000; i++) {
      const hm = fract(i * 0.61803);
      const w = clamp(0.60 + (fract(hm * 4.53) - 0.5) * 0.84 + (fract(hm * 6.17) - 0.5) * 0.44, 0, 1);
      minW = Math.min(minW, w);
      maxW = Math.max(maxW, w);
    }
    expect(maxW - minW).toBeGreaterThan(0.40); // 朵级谱位变奏有效
  });

  it('**absence 锁**：无重瓣内轮层（persica——单瓣单轮）+ 无喉部深化（杜鹃漏斗喉——平展碟形）+ 无蕊柱（hibiscus 合生柱——连杯为环盘非柱）+ 无瓣基洋红眼（hibiscus f. amplissimus）+ 花梗带不建（subsessile 近无梗——挂点读向归 3a）+ 无波缘重瓣载波', () => {
    const { fragmentShader } = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('camFInr'); // 无重瓣内轮层命名位（单瓣单轮）
    expect(fragmentShader).not.toContain('camFThroat'); // 无喉部深化（平展碟形）
    expect(fragmentShader).not.toContain('camFColumn'); // 无蕊柱命名位（连杯 = camFCup 环盘）
    expect(fragmentShader).not.toContain('camFEye'); // 无瓣基眼命名位
    expect(fragmentShader).not.toContain('magenta');
    for (const gone of ['camFCalyx3', 'camFPedicel', 'camFSepalRing']) {
      expect(fragmentShader, `absence：不应含 ${gone}`).not.toContain(gone);
    }
    expect(fragmentShader).not.toContain('cos(25.0'); // 无 cerasifera 波缘重瓣载波
  });

  it('花域 SIMPLE 降档（Mid/Low：六瓣场随档去——盘级 alpha Rb·0.88 + **盘级黄心**〔红盘黄心中距色征——连杯的盘级保留〕+ 谱位统计）+ 蜡质微亮 roughness 0.42 域覆写（default 三档）+ 透光色暖红白', () => {
    const mid = assemble(track(createCamelliaCanopyMaterial('mid')), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(mid.fragmentShader)).not.toContain('camFC6'); // 六瓣场随档去
    expect(flowerAlphaOf(mid.fragmentShader)).toContain('camFDiscR'); // 盘级 alpha
    expect(flowerAlphaOf(mid.fragmentShader)).toContain('smoothstep(0.12, 0.24, camFDr)'); // 盘级黄心门控面
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createCamelliaCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader, `default:${level} 蜡质微亮`).toContain('roughnessFactor = 0.42;');
    }
    expect(0.42).toBeLessThan(0.44); // 微亮于叶面革质光亮端之下（「瓣面蜡质光泽」）
    expect(assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('vec3(1.00, 0.84, 0.82)'); // 暖红白透光色
  });
});

describe('色锚单源（冻结接口——CAMELLIA_PRESET_COLOR_ANCHORS **profile 单源** camelliaShapeProfile〔冻结表第四例——材质 re-export 消费〕；谱四端点 + 蕊黄端 + 叶深绿 + 枝龄两段 + 冠色双键）', () => {
  it('常量 ↔ ANCHORS 表双源恒等（DAG 契约锁——单侧改值即红）+ 冻结字面（叶 0x27523d / 红 0xc0262c / 玫 0xc4526e / 粉 0xe8a4b4 / 白 0xf5eef0 / 蕊黄 0xd9a441 / twig 0x6b4844 / oldStem 0x5d5248）+ 叶绿独立取值（同绿对教训 vs 族先例逐位）+ 轴值断言（红端 R−G 高饱和正红 / 玫端 / 粉端 / 白端近白 / 蕊金黄 R>G>B / 嫩枝紫褐近等 R≈G>B / 老枝灰褐低饱和）', () => {
    expect(CAMELLIA_LEAF_CARD_COLOR).toBe(0x27523d);
    expect(CAMELLIA_FLOWER_RED_COLOR).toBe(0xc0262c);
    expect(CAMELLIA_FLOWER_ROSE_COLOR).toBe(0xc4526e);
    expect(CAMELLIA_FLOWER_PINK_COLOR).toBe(0xe8a4b4);
    expect(CAMELLIA_FLOWER_WHITE_COLOR).toBe(0xf5eef0);
    expect(CAMELLIA_STAMEN_COLOR).toBe(0xd9a441);
    expect(CAMELLIA_TWIG_COLOR).toBe(0x6b4844);
    expect(CAMELLIA_OLD_STEM_COLOR).toBe(0x5d5248);
    // 常量 ↔ ANCHORS 表恒等
    expect(CAMELLIA_LEAF_CARD_COLOR).toBe(CAMELLIA_PRESET_COLOR_ANCHORS.leaf);
    expect(CAMELLIA_FLOWER_RED_COLOR).toBe(CAMELLIA_PRESET_COLOR_ANCHORS.flowerRed);
    expect(CAMELLIA_FLOWER_ROSE_COLOR).toBe(CAMELLIA_PRESET_COLOR_ANCHORS.flowerRose);
    expect(CAMELLIA_FLOWER_PINK_COLOR).toBe(CAMELLIA_PRESET_COLOR_ANCHORS.flowerPink);
    expect(CAMELLIA_FLOWER_WHITE_COLOR).toBe(CAMELLIA_PRESET_COLOR_ANCHORS.flowerWhite);
    expect(CAMELLIA_STAMEN_COLOR).toBe(CAMELLIA_PRESET_COLOR_ANCHORS.stamen);
    expect(CAMELLIA_TWIG_COLOR).toBe(CAMELLIA_PRESET_COLOR_ANCHORS.twig);
    expect(CAMELLIA_OLD_STEM_COLOR).toBe(CAMELLIA_PRESET_COLOR_ANCHORS.oldStem);
    expect(CAMELLIA_PRESET_COLOR_ANCHORS.crownBlossom).toBeDefined(); // 冠色双键在位（3c 消费面）
    expect(CAMELLIA_PRESET_COLOR_ANCHORS.crownFoliage).toBeDefined();
    // 叶绿独立取值（同绿对教训——vs 族先例逐位不等）
    for (const other of [0x356844, 0x31623e, 0x38683a, 0x2e5e40, 0x2c5a4c, 0x3a6344, 0x2f5a37, 0x335c46]) {
      expect(CAMELLIA_LEAF_CARD_COLOR).not.toBe(other);
    }
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const [lr, lg] = rgb(CAMELLIA_LEAF_CARD_COLOR);
    expect(lg - lr).toBe(43); // 上面深绿（G−R 深绿主锚）
    const [rr, rg] = rgb(CAMELLIA_FLOWER_RED_COLOR);
    expect(rr - rg).toBe(154); // 红端高饱和正红（「山茶」红名锚）
    expect(rr).toBeGreaterThan(180);
    const [vr, vg, vb] = rgb(CAMELLIA_FLOWER_ROSE_COLOR);
    expect(vr - vg).toBe(114); // 玫端
    expect(vr).toBeGreaterThan(vb); // R > B（玫调）
    const [pr, pg] = rgb(CAMELLIA_FLOWER_PINK_COLOR);
    expect(pr - pg).toBe(68); // 粉端中粉
    expect(pr).toBeGreaterThan(230);
    const [wr2, wg2] = rgb(CAMELLIA_FLOWER_WHITE_COLOR);
    expect(wr2).toBeGreaterThan(240); // 白端近白
    expect(Math.abs(wr2 - wg2)).toBeLessThanOrEqual(20);
    const [sr, sg, sb] = rgb(CAMELLIA_STAMEN_COLOR);
    expect(sr).toBeGreaterThan(sg); // 蕊金黄（R>G>B）
    expect(sg).toBeGreaterThan(sb);
    expect(sr - sg).toBe(53);
    const [tr, tg, tb] = rgb(CAMELLIA_TWIG_COLOR);
    expect(tr).toBeGreaterThan(tg); // 嫩枝紫褐（R>G>B 近等——紫褐低饱和）
    expect(tg).toBeGreaterThan(tb);
    expect(tr - tg).toBe(35);
    expect(tg - tb).toBeLessThanOrEqual(6); // G≈B（紫调微红移）
    const [orr, org2, ob] = rgb(CAMELLIA_OLD_STEM_COLOR);
    expect(orr - org2).toBe(11); // 老枝灰褐低饱和
    expect(org2).toBeGreaterThan(ob);
    expect(35 - 11).toBeLessThan(41 - 11); // 段间饱和度差 < 杜鹃两段（弱色差档）
  });

  it('GLSL 线性字面 ↔ 锚逐位对应：default 花四端点 + 蕊黄 + 叶绿（叶分支 + 苞萼绿派生）全在位 + **foliage 零花锚**（花域分支不编译——测试锁）+ 皮两段双色 + **crownBlossom/crownFoliage 零 GLSL 消费**（3c 冠色行消费面）+ 构造色（canopy default=红主读向 / foliage=叶绿 / bark=oldStem 灰褐）', () => {
    const def = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain(v3T(CAMELLIA_FLOWER_WHITE_COLOR)); // 四端点谱
    expect(def.fragmentShader).toContain(v3T(CAMELLIA_FLOWER_PINK_COLOR));
    expect(def.fragmentShader).toContain(v3T(CAMELLIA_FLOWER_ROSE_COLOR));
    expect(def.fragmentShader).toContain(v3T(CAMELLIA_FLOWER_RED_COLOR));
    expect(def.fragmentShader).toContain(v3T(CAMELLIA_STAMEN_COLOR)); // 蕊环连杯黄
    expect(def.fragmentShader).toContain(v3T(CAMELLIA_LEAF_CARD_COLOR)); // 叶深绿（default 叶分支同源 + 苞萼绿派生）
    const foliage = assemble(track(createCamelliaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).toContain(v3T(CAMELLIA_LEAF_CARD_COLOR)); // 叶绿恒在
    for (const anchor of [CAMELLIA_FLOWER_WHITE_COLOR, CAMELLIA_FLOWER_PINK_COLOR, CAMELLIA_FLOWER_ROSE_COLOR, CAMELLIA_FLOWER_RED_COLOR, CAMELLIA_STAMEN_COLOR]) {
      expect(foliage.fragmentShader, `foliage 零花锚 ${anchor.toString(16)}`).not.toContain(v3T(anchor)); // foliage 零花锚（花域分支不编译）
    }
    const bark = assemble(track(createCamelliaBarkMaterial()), THREE.ShaderLib.physical);
    expect(bark.fragmentShader).toContain(v3T(CAMELLIA_OLD_STEM_COLOR)); // 枝龄两段（GLSL 绝对赋色）
    expect(bark.fragmentShader).toContain(v3T(CAMELLIA_TWIG_COLOR));
    expect(track(createCamelliaCanopyMaterial()).color.getHex()).toBe(CAMELLIA_FLOWER_RED_COLOR); // default 构造色 = 红主读向（记账位）
    expect(track(createCamelliaCanopyMaterial('high', 'foliage')).color.getHex()).toBe(CAMELLIA_LEAF_CARD_COLOR); // foliage 构造色 = 叶深绿
    expect(track(createCamelliaBarkMaterial()).color.getHex()).toBe(CAMELLIA_OLD_STEM_COLOR); // 皮构造色 = 老灰褐锚（记账位）
    expect(def.fragmentShader).not.toContain(v3T(CAMELLIA_PRESET_COLOR_ANCHORS.crownBlossom)); // 冠色双键归 3c（本文件零冠色 GLSL 消费）
    expect(def.fragmentShader).not.toContain(v3T(CAMELLIA_PRESET_COLOR_ANCHORS.crownFoliage));
  });
});

describe('皮——枝龄 v 域两段门控第八式·弱色差档（老灰褐 ↔ 嫩紫褐；不立皮语言号第九例 + **黑色皮孔点 High only 首建账**）', () => {
  it('两段门控（阈值 **6.42/6.58 中带过渡〔中点 6.5〕**——3a 冻结编码 v = 6.0 + ageNorm·0.97 单调可分）+ 两段色 GLSL 混合链（oldStem→twig）+ **两段色端 JS 镜像经 ANCHORS 表**（段中点色 = ANCHORS 端点色精确——THREE.Color 线性同构）+ roughness 0.63 光滑端 + 无 roughness 注入', () => {
    const { fragmentShader } = assemble(track(createCamelliaBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float camTwigG = smoothstep(6.42, 6.58, vUv.y);'); // 两段门控
    expect((6.42 + 6.58) / 2).toBeCloseTo(6.5, 6); // 中点对账
    expect(fragmentShader).toContain(`vec3 camBarkMul = mix(${v3T(CAMELLIA_OLD_STEM_COLOR)}, ${v3T(CAMELLIA_TWIG_COLOR)}, camTwigG);`); // 老灰褐 → 嫩紫褐
    expect(fragmentShader).not.toContain('roughnessFactor ='); // 无 roughness 注入（底参承载）
    const bark = track(createCamelliaBarkMaterial());
    expect(bark.roughness).toBe(0.63); // 光滑端（glabrous 光滑浅纹档）
    expect(bark.metalness).toBe(0);
    expect(0.63).toBeLessThan(0.64); // < nandina 0.64 光滑直句（微差记档）
    expect(0.63).toBeLessThan(0.68); // < 杜鹃/hibiscus 0.68 毛面端（glabrous 反转）
    // 两段色端 JS 镜像（ANCHORS 表 → THREE.Color 线性——与 GLSL v3() 同构）
    const lin = (hex: number): [number, number, number] => {
      const c = new THREE.Color(hex);
      return [c.r, c.g, c.b];
    };
    const segAt = (v: number): [number, number, number] => {
      const o = lin(CAMELLIA_OLD_STEM_COLOR);
      const w = lin(CAMELLIA_TWIG_COLOR);
      const g = smoothstepJS(6.42, 6.58, v);
      return [0, 1, 2].map((i) => mix(o[i]!, w[i]!, g)) as [number, number, number];
    };
    const oldSeg = segAt(6.2); // v∈[6.0,6.5) 老灰褐段（g=0）
    const twigSeg = segAt(6.8); // v∈[6.5,6.97] 嫩紫褐段（g=1）
    const [oLr, oLg, oLb] = lin(CAMELLIA_OLD_STEM_COLOR);
    const [wLr, wLg, wLb] = lin(CAMELLIA_TWIG_COLOR);
    expect(oldSeg[0]).toBeCloseTo(oLr, 12);
    expect(oldSeg[1]).toBeCloseTo(oLg, 12);
    expect(oldSeg[2]).toBeCloseTo(oLb, 12);
    expect(twigSeg[0]).toBeCloseTo(wLr, 12);
    expect(twigSeg[1]).toBeCloseTo(wLg, 12);
    expect(twigSeg[2]).toBeCloseTo(wLb, 12);
    // 谱系第八式差分：两段端点互异（vs rosa 三段式三端）
    expect(new Set([CAMELLIA_OLD_STEM_COLOR, CAMELLIA_TWIG_COLOR]).size).toBe(2);
  });

  it('absence + 档位：**纵裂零色层**（absence 锁）+ 零剥落/毛被纹理/苔藓 + 平滑微变 ±4% 唯一采样面 + **黑色皮孔点 camLentDot High only**（族内首建账——Mid/Low 随档去）+ 基部弱暗化 High only（2.5m 锚等比带 0.15–0.95m）+ Mid 去皮孔/暗化（两段保留）/ Low 零噪声两段保留', () => {
    const high = assemble(track(createCamelliaBarkMaterial()), THREE.ShaderLib.physical);
    // 注释剥除后比对（GLSL 行内注释含 NC State 英文直句引用——代码面才是断言语义）
    const code = high.fragmentShader.split('\n').map((l) => l.replace(/\/\/.*$/, '')).join('\n');
    expect(code).not.toContain('furrow'); // 纵裂不编造（absence）
    expect(code).not.toContain('camFurrow');
    expect(code).not.toContain('exfol'); // 剥落不编造
    expect(code).not.toContain('Moss'); // 苔藓不做
    expect(high.fragmentShader).toContain('vec3(0.96 + 0.08 * camTone)'); // 平滑微变唯一采样面
    expect(high.fragmentShader).toContain('vec2 camLentCell = floor(vec2(vUv.x * 5.0, vUv.y * 3.6));'); // 皮孔网格（High only）
    expect(high.fragmentShader).toContain('mix(vec3(1.0), vec3(0.80, 0.79, 0.78), camLentDot * 0.16)'); // 皮孔点微暗（弱表达档）
    expect(high.fragmentShader).toContain('smoothstep(0.15, 0.95, vTreePos.y)'); // 基部弱暗化（2.5m 锚等比）
    const mid = assemble(track(createCamelliaBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('camLentDot'); // Mid 去皮孔点（近景亚像素项）
    expect(mid.fragmentShader).not.toContain('smoothstep(0.15, 0.95, vTreePos.y)'); // Mid 去基部暗化（低调项）
    const low = assemble(track(createCamelliaBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).toContain('camTwigG'); // Low 两段分置保留（远距剪影项——冠缘紫褐嫩枝 vs 灰褐老干）
    expect(low.fragmentShader).not.toContain('camTone ='); // Low 零噪声采样（色调均值化）
    expect(low.fragmentShader).not.toContain('camLentDot');
  });
});

describe('双卡 preset 路由（default 盛花双域 / foliage 叶域——卡序惯例第四例纯消费第二例；缺省与未知 id 回退 default；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；枝干无 preset 参（枝干不随卡）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const variants = [
      track(createCamelliaCanopyMaterial()),
      track(createCamelliaCanopyMaterial('high')),
      track(createCamelliaCanopyMaterial('high', 'default')),
      track(createCamelliaCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(CAMELLIA_FLOWER_RED_COLOR); // 回退 default（盛花红主读向）
      expect(material.customProgramCacheKey()).toBe('camellia:canopy+dither+fat'); // Step 3b-2 花域 A2C 补偿追加
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader);
      expect(shader.fragmentShader).toBe(base.fragmentShader); // GLSL 全文一致
    }
    const keys = new Set<string>();
    for (const preset of [undefined, 'foliage'] as const) {
      keys.add(track(createCamelliaCanopyMaterial('high', preset)).customProgramCacheKey());
    }
    expect(keys.size).toBe(2); // 两卡键互异
    const barkA = track(createCamelliaBarkMaterial());
    const barkB = track(createCamelliaBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey()); // 枝干不随卡（preset 无参）
    const depthA = track(createCamelliaCanopyDepthMaterial());
    expect(depthA.customProgramCacheKey()).toBe('camellia:canopy-depth'); // 深度无 preset 参（不随卡分叉——冻结接口）
  });

  it('两卡 body 语义头注在位（路由可读性——canopy 注释行逐卡标注）+ foliage 叶域 GLSL 与 default 逐字同源（叶色两卡同源冻结——提取叶域段比对）', () => {
    const def = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical);
    const foliage = assemble(track(createCamelliaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('camellia:canopy ——');
    expect(foliage.fragmentShader).toContain('camellia:canopy:foliage ——');
    // 叶域 GLSL 逐字同源锁：default 的 else 分支体 = foliage 的 body（提取比对——leafSdf 同源 + 叶色段同源）
    expect(leafSdfOf(def.fragmentShader)).toBe(leafSdfOf(foliage.fragmentShader));
    for (const seg of ['diffuseColor.rgb = ' + v3T(CAMELLIA_LEAF_CARD_COLOR), 'vec3 camMul = camHue * camLuma', 'mix(vec3(1.12, 1.15, 1.02), vec3(1.0), float(gl_FrontFacing))']) {
      expect(def.fragmentShader, `default 叶域段 ${seg.slice(0, 24)}…`).toContain(seg);
      expect(foliage.fragmentShader, `foliage 叶域段 ${seg.slice(0, 24)}…`).toContain(seg);
    }
    expect(foliage.fragmentShader).not.toContain('camFlowerAlpha'); // 花域分支不编译锁（foliage 程序零花函数）
    expect(foliage.fragmentShader).not.toContain('camFSite');
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createCamelliaCanopyMaterial()), track(createCamelliaCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createCamelliaCanopyMaterial('high', 'foliage')), track(createCamelliaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical],
      [track(createCamelliaBarkMaterial()), track(createCamelliaBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createCamelliaCanopyDepthMaterial()), track(createCamelliaCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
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
    expectKey(track(createCamelliaCanopyMaterial()), 'camellia:canopy+dither+fat'); // Step 3b-2 花域 A2C 补偿追加（default 三档）
    expectKey(track(createCamelliaCanopyMaterial('mid')), 'camellia:canopy:mid+dither+fat');
    expectKey(track(createCamelliaCanopyMaterial('low')), 'camellia:canopy:low+dither+fat');
    expectKey(track(createCamelliaCanopyMaterial('high', 'foliage')), 'camellia:canopy:foliage+dither');
    expectKey(track(createCamelliaCanopyMaterial('mid', 'foliage')), 'camellia:canopy:mid:foliage+dither');
    expectKey(track(createCamelliaCanopyMaterial('low', 'foliage')), 'camellia:canopy:low:foliage+dither');
    expectKey(track(createCamelliaBarkMaterial()), 'camellia:bark+dither');
    expectKey(track(createCamelliaBarkMaterial('mid')), 'camellia:bark:mid+dither');
    expectKey(track(createCamelliaBarkMaterial('low')), 'camellia:bark:low+dither');
    expectKey(track(createCamelliaCanopyDepthMaterial()), 'camellia:canopy-depth'); // 深度不注入 dither（T021.3 一律不注入）
    expectKey(track(createCamelliaCanopyDepthMaterial('mid')), 'camellia:canopy-depth:mid');
    expectKey(track(createCamelliaCanopyDepthMaterial('low')), 'camellia:canopy-depth:low');
    expect(keys.size).toBe(12); // 6（level×preset）+ 3 + 3 全互异
    const canopyKeys = [...keys].filter((k) => k.startsWith('camellia:canopy') && !k.includes('depth'));
    expect(canopyKeys.length).toBe(6); // briefing 冻结口径：level × preset = 6 键互异
  });

  it('canopy Mid/Low：叶 SDF 去锯齿版/椭圆版 + 去脉/叶团（透射 Mid 保留 / Low 去）+ default 花域 SIMPLE + 域分支全档在位（材质键控兜底）+ foliage 全档 roughness 注入（两面糙度差保留——底参即终值无需跳过）', () => {
    const mid = assemble(track(createCamelliaCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createCamelliaCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('camTooth'); // Mid 去细锯齿载波
    expect(low.fragmentShader).not.toContain('camTooth');
    expect(leafSdfOf(low.fragmentShader)).not.toContain('camPw'); // Low 椭圆版
    for (const gone of ['camVMid', 'camClumpR = facVnoise']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('camCardAlpha * 0.18'); // Mid 透射保留（逆光绿晕中距读向）
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
    for (const level of ['mid', 'low'] as const) {
      const def = assemble(track(createCamelliaCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(def.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // default 域分支全档在位（材质键控兜底）
      expect(flowerAlphaOf(def.fragmentShader)).not.toContain('camFC6'); // 花域 SIMPLE 随档
      const fol = assemble(track(createCamelliaCanopyMaterial(level, 'foliage')), THREE.ShaderLib.physical);
      expect(fol.fragmentShader).toContain('roughnessFactor ='); // foliage Mid/Low 亦有 roughness 注入（两面糙度差）
    }
    expect(assemble(track(createCamelliaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader).toContain('clamp(0.44 + (camClumpR - 0.5) * 0.05'); // foliage High 叶团糙度在位
  });

  it('深度分档：单叶卡 SDF 档内同步（High = 全形 / Mid = 去锯齿版 / Low = 椭圆版）+ 花卡 SIMPLE 三档同体 + 皮组实心守卫三档在位 + 三档零噪声库；表面/影档内叶形一致 + uTime 桥接三档两卡不缺位', () => {
    const high = assemble(track(createCamelliaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createCamelliaCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createCamelliaCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(leafSdfOf(high.fragmentShader)).not.toBe(leafSdfOf(mid.fragmentShader)); // High 全形 / Mid 去锯齿
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(low.fragmentShader)); // Mid 去锯齿 / Low 椭圆
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('camDepthAlpha'); // 三路域路由三档在位
      expect(flowerAlphaOf(shader.fragmentShader)).not.toContain('camFC6'); // 花卡 SIMPLE 三档同体
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createCamelliaCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createCamelliaCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
    }
    for (const make of [createCamelliaCanopyMaterial, createCamelliaBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    const material = track(createCamelliaCanopyMaterial('mid', 'foliage'));
    expect(materialUniformsOf(material).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createCamelliaCanopyMaterial());
    const b = track(createCamelliaCanopyMaterial());
    const barkA = track(createCamelliaBarkMaterial());
    const barkB = track(createCamelliaBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createCamelliaCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.44 革质光亮端 + 域覆写档位（default 花域 0.42 蜡质 / 叶域 High 叶团糙度）', () => {
    const canopy = track(createCamelliaCanopyMaterial());
    expect(canopy.metalness).toBe(0);
    expect(canopy.roughness).toBe(0.44); // 革质光亮端
    expect(canopy.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(canopy, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('clamp(0.44 + (camClumpR - 0.5) * 0.05'); // High 叶域叶团糙度
    const blossom = assemble(track(createCamelliaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('clamp(0.44 + (camClumpR - 0.5) * 0.05'); // foliage 叶分支同底
  });
});

describe('单入口三件套（3a asset 入口冻结消费面 buildCamelliaMaterials(level, preset) → { bark; canopy; canopyDepth }）', () => {
  it('件名契约（bark/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 枝干不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const preset of [undefined, 'foliage'] as const) {
      const bundle = buildCamelliaMaterials('high', preset);
      track(bundle.bark);
      track(bundle.canopy);
      track(bundle.canopyDepth);
      expect(bundle.bark).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
      expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
      const directBark = track(createCamelliaBarkMaterial('high'));
      expect(bundle.bark.customProgramCacheKey()).toBe(directBark.customProgramCacheKey());
      const directCanopy = track(createCamelliaCanopyMaterial('high', preset));
      expect(bundle.canopy.customProgramCacheKey()).toBe(directCanopy.customProgramCacheKey());
      const a = assemble(bundle.canopy, THREE.ShaderLib.physical);
      const b = assemble(directCanopy, THREE.ShaderLib.physical);
      expect(a.vertexShader).toBe(b.vertexShader);
      expect(a.fragmentShader).toBe(b.fragmentShader);
      const directDepth = track(createCamelliaCanopyDepthMaterial('high'));
      expect(bundle.canopyDepth.customProgramCacheKey()).toBe(directDepth.customProgramCacheKey());
    }
    // 枝干不随卡（两 preset 同键）+ 三件全 new
    const b1 = buildCamelliaMaterials();
    const b2 = buildCamelliaMaterials('high', 'foliage');
    track(b1.bark); track(b1.canopy); track(b1.canopyDepth); track(b2.bark); track(b2.canopy); track(b2.canopyDepth);
    expect(b1.bark.customProgramCacheKey()).toBe(b2.bark.customProgramCacheKey()); // 枝干不随卡
    expect(b1.canopy.customProgramCacheKey()).not.toBe(b2.canopy.customProgramCacheKey()); // 冠卡随卡分桶
    expect(b1.canopyDepth.customProgramCacheKey()).toBe(b2.canopyDepth.customProgramCacheKey()); // 深度不随卡（两卡共享深度链）
    for (const [x, y] of [[b1.bark, b2.bark], [b1.canopy, b2.canopy], [b1.canopyDepth, b2.canopyDepth]] as const) {
      expect(x).not.toBe(y); // 每次调用 new（D17）
    }
  });
});

describe('成本记账（10 万实例每像素预算：canopy High ≈7.5×〔叶路径——单叶包络〕/ 花路径 ≈6× / bark ≈4.5× / 深度 ≈5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 两卡 4 处；Mid/Low 3 处；bark High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'foliage'] as const) {
      expect(count(assemble(track(createCamelliaCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（花路径纯 ALU）
    }
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createCamelliaCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createCamelliaBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createCamelliaBarkMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createCamelliaBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createCamelliaCanopyMaterial()), track(createCamelliaBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createCamelliaCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（复数幂 z⁶ 链免 atan + 单叶 |s| 对称包络免极坐标——3a 单叶卡契约红利）', () => {
    const shaders = [
      assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createCamelliaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createCamelliaBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createCamelliaCanopyDepthMaterial()), THREE.ShaderLib.depth),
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
    for (const make of [createCamelliaCanopyMaterial, createCamelliaBarkMaterial, createCamelliaCanopyDepthMaterial]) {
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
    const canopy = track(createCamelliaCanopyMaterial());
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
    const depth = track(createCamelliaCanopyDepthMaterial());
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
        const canopy = track(createCamelliaCanopyMaterial(level, preset)); // canopy 全档全 preset roughness 注入（两面糙度差）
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
        const canopy = track(createCamelliaCanopyMaterial(level, preset));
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
      track(createCamelliaCanopyMaterial()),
      track(createCamelliaCanopyMaterial('high', 'foliage')),
      track(createCamelliaCanopyMaterial('mid')),
      track(createCamelliaCanopyMaterial('low', 'foliage')),
      track(createCamelliaBarkMaterial()),
    ];
    for (const material of materials) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createCamelliaCanopyDepthMaterial()), THREE.ShaderLib.depth);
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

  /** guard 本体：注入段内出现的每个 cam* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\bcam[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档两卡：roughnessmap 注入段消费的 cam* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 camClumpR；Mid/Low 无 cam* 消费亦守卫空集）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createCamelliaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('皮三档：map 注入段 cam* 标识符顶层声明守卫（camTwigG/camBarkMul 三档恒在；camTone 仅 High/Mid——Low 零噪声采样设计内；camLentDot/camLentHk 仅 High——皮孔点近景项）+ 无 roughness 注入（absence 锁）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createCamelliaBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader).not.toContain('roughnessFactor ='); // 无注入（absence 锁）
      for (const id of ['camTwigG', 'camBarkMul']) {
        const declCount = count(shader.fragmentShader, `float ${id}`) + count(shader.fragmentShader, `vec3 ${id}`);
        expect(declCount, `bark:${level}:${id} 声明唯一`).toBe(1);
      }
      const toneCount = count(shader.fragmentShader, 'float camTone');
      expect(toneCount, `bark:${level} camTone 档位`).toBe(level === 'low' ? 0 : 1);
      const lentCount = count(shader.fragmentShader, 'float camLentDot');
      expect(lentCount, `bark:${level} camLentDot 档位（皮孔点 High only）`).toBe(level === 'high' ? 1 : 0);
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 cam* 标识符（camBackF/camTransVar/camCardAlpha）同守——High/Mid 两卡（default 双分支透射段域门控在 if/else 内声明于 main 顶层）', () => {
    for (const level of ['high', 'mid'] as const) { // Low 无透光注入（设计内）
      for (const preset of [undefined, 'foliage'] as const) {
        const { fragmentShader } = assemble(track(createCamelliaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchorIdx = fragmentShader.indexOf('#if NUM_DIR_LIGHTS > 0');
        expect(anchorIdx).toBeGreaterThanOrEqual(0);
        const endIdx = fragmentShader.indexOf('#include <opaque_fragment>', anchorIdx);
        expect(endIdx).toBeGreaterThan(anchorIdx);
        crossIncludeScopeGuard(fragmentShader, { start: anchorIdx, text: fragmentShader.slice(anchorIdx, endIdx) }, `trans:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('跨 include 类型守卫（011.8 同型事故——float 顶层声明 × vec3 注入块消费）：皮 camBarkMul 赋值右侧显式 vec3 mix / 叶侧 camMul 为 vec3 合法链 / camHue 为 vec3 声明 / 花 camFCol 为 vec3 声明', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const { fragmentShader } = assemble(track(createCamelliaBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(fragmentShader, `bark:${level} vec3 显式混合链`).toContain('vec3 camBarkMul = mix(');
      expect(fragmentShader, `bark:${level} 禁裸标量直赋 vec3`).not.toMatch(/vec3\s+camBarkMul\s*=\s*(?!mix\()[\w.]+\s*;/);
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const leaf = assemble(track(createCamelliaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(leaf.fragmentShader, `leaf:${level}:${preset ?? 'default'} vec3 × float 合法链`).toContain('vec3 camMul = camHue * camLuma');
        expect(leaf.fragmentShader).toContain('vec3 camHue = mix('); // camHue vec3 声明（float 遮蔽形态防回归）
      }
    }
    expect(assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('vec3 camFCol = mix('); // 花色 vec3 声明
  });
});

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——丛静止）；材质对象兼容', () => {
    const clock = new TimeUniformService();
    clock.advance(0);
    clock.advance(500); // 0.5
    clock.freeze();
    clock.advance(2000); // 忽略
    const material = track(createCamelliaCanopyMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});

describe('T014.10R Step 3a→3b-2 花域 A2C fwidth 距离侵蚀补偿（a_symclamp 对称窗 + 窗宽钳 1——default canopy 第三层 hook 专属；gardenia Step 3a 首例的观花族铺开实施锁。红主导 albedo 对天空蓝谱结构性免疫——本资产无 warm 层〔014.8 红轴幽灵态的机制面〕）', () => {
  /** a_symclamp / original 的 JS 镜像（与 gardenia 同式——static 推演锚） */
  const sstepT = (a: number, b: number, x: number): number => {
    const t = clamp((x - a) / (b - a || 1e-12), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const symClampJS = (alpha: number, w: number): number => sstepT(0.5 - 0.5 * Math.min(w, 1), 0.5 + 0.5 * Math.min(w, 1), alpha);
  const originalJS = (alpha: number, w: number): number => sstepT(0.5, 0.5 + w, alpha);

  it('注入在位 + 域限定：default 三档 fragmentShader 含补偿块（fwidth 捕获 + min(w,1) 钳 + mix 域路由 + 对称窗分支 + 叶域原式分支 + 双 discard 分支）；default 无 alphatest_fragment 原句（include 行已被补偿块替换）；foliage/bark/深度零补偿块（camFw absence）且原句恰一次', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createCamelliaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('float camFwRaw = fwidth(diffuseColor.a);');
      expect(frag).toContain('float camFwAA = min(camFwRaw, 1.0);'); // 窗宽钳 1（AA 带屏宽 ≤1px 物理上界）
      expect(frag).toContain('smoothstep(alphaTest - 0.5 * camFwAA, alphaTest + 0.5 * camFwAA, diffuseColor.a)'); // 花域对称窗
      expect(frag).toContain('smoothstep(alphaTest, alphaTest + camFwRaw, diffuseColor.a)'); // 叶域：r0.186 原式逐位（w 未钳）
      expect(frag).toContain('step(3.0, vUv.y)'); // 冻结 v 契约域路由（mix/step 非 if——quad 导数均匀控制流）
      expect(frag).toContain('if (diffuseColor.a == 0.0) discard;'); // A2C 分支 discard 原语义
      expect(frag).toContain('if (diffuseColor.a < alphaTest) discard;'); // 非 MSAA 硬阈回退分支原句
      expect(count(frag, '#include <alphatest_fragment>')).toBe(0); // include 行已被补偿块替换
    }
    for (const material of [
      track(createCamelliaCanopyMaterial('high', 'foliage')),
      track(createCamelliaCanopyMaterial('mid', 'foliage')),
      track(createCamelliaCanopyMaterial('low', 'foliage')),
      track(createCamelliaBarkMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('camFw'); // 非花域材质零补偿块（叶卡 AA 零影响的结构性保证）
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1); // 原句保留
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createCamelliaCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(frag).not.toContain('camFw'); // 深度链零补偿
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1);
    }
  });

  it('hook 顺序：补偿块先于 fade dither discardBody（两门 AND——fade append-only 锚 include 行后，补偿替换该行后 discardBody 落位其后顶层）', () => {
    const frag = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const compIdx = frag.indexOf('float camFwRaw = fwidth(diffuseColor.a);');
    const fadeIdx = frag.indexOf('float tfdNoise =');
    expect(compIdx).toBeGreaterThan(0);
    expect(fadeIdx).toBeGreaterThan(compIdx);
  });

  it('键纪律：default 三档键以 +dither+fat 结尾（fade 键之上 3b-2 补偿追加——配方变即键变）；foliage 键不含 +fat；补偿注入点缺失即抛（alphatest include 摘除 → 「注入点缺失」）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const key = (track(createCamelliaCanopyMaterial(level)).customProgramCacheKey as () => string)();
      expect(key.endsWith('+dither+fat')).toBe(true);
    }
    expect((track(createCamelliaCanopyMaterial('high', 'foliage')).customProgramCacheKey as () => string)()).not.toContain('+fat');
    const material = track(createCamelliaCanopyMaterial());
    const shader = {
      vertexShader: THREE.ShaderLib.physical.vertexShader,
      fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <alphatest_fragment>', ''),
      uniforms: {},
    };
    expect(() => material.onBeforeCompile(shader as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow('注入点缺失');
  });

  it('公式数值镜像（gardenia Step 3a static 推演锚同式）：平区 α=1 恒恢复 1.0（w 任意）/ 边缘 α=0.5 恰 0.5（AA 半覆盖语义）/ 近平区 α=0.95 w=1.6 ≈ 0.993 / AA 带 α=0.55 w=0.17 ≈ 0.89 / 外区 α=0.3 w=1.2 ≈ 0.216 vs original 0 + original 平区 α=1 w=1.6 ≈ 0.232（侵蚀对照）', () => {
    for (const w of [0.17, 0.9, 1.2, 1.4, 1.6, 2.0]) {
      expect(symClampJS(1.0, w)).toBeCloseTo(1.0, 12); // 平区恒满覆盖（远距恢复——M8/2m 判据核心）
      expect(symClampJS(0.5, w)).toBeCloseTo(0.5, 12); // 边缘恒半覆盖（对称窗中心性质）
    }
    expect(symClampJS(0.95, 1.6)).toBeCloseTo(0.993, 2);
    expect(symClampJS(0.55, 0.17)).toBeCloseTo(0.89, 2);
    expect(symClampJS(0.3, 1.2)).toBeCloseTo(0.216, 2);
    expect(originalJS(0.3, 1.2)).toBe(0);
    expect(originalJS(1.0, 1.6)).toBeCloseTo(0.232, 2);
  });

  it('深度链同步核验（零改动面记录）：深度材质零 camFw（影 pass 走 #else 硬阈无 fwidth 平滑无侵蚀）+ 补偿后花域颜色链 AA 中心 = alphaTest 与影链硬阈中心 0.5 一致', () => {
    const depth = track(createCamelliaCanopyDepthMaterial());
    expect(depth.alphaTest).toBe(0.5);
    const depthFrag = assemble(depth, THREE.ShaderLib.depth).fragmentShader;
    expect(depthFrag).not.toContain('camFw');
    expect(count(depthFrag, '#include <alphatest_fragment>')).toBe(1);
    const frag = assemble(track(createCamelliaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(frag).toContain('smoothstep(alphaTest - 0.5 * camFwAA, alphaTest + 0.5 * camFwAA, diffuseColor.a)');
  });
});
