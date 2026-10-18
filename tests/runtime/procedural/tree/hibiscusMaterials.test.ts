/**
 * tests/runtime/procedural/tree/hibiscusMaterials.test.ts —— 木槿互生单叶列卡 /
 * 朵级腋生花卡 / 枝干 / 冠卡影深度材质测试（T014.5 Step 3b，对称
 * nandinaMaterials.test.ts 范式：真实 THREE.ShaderLib 源组装，静态字符串断言
 * + SDF 数值锚 JS 镜像，零 WebGL；build()/资产入口归并行几何 agent 的资产测试，
 * 此处不覆盖）。
 *
 * **与 nandina/pittosporum/micromalus/mume/viburnum 测试的结构差异记档**：
 * ①**族内观花子域首例·朵级大花 5–8cm**（朵位点阵 + 钟形五瓣场直接驱动 alpha +
 * **cos5θ z→z²→z⁴→z⁵ 正确链字面断言**〔禁 pittosporum Re(z³) 缺陷式——viburnum
 * 修正链〕+ 蕊柱显著数值断言〔colR/Rb < 瓣谷径 0.48——「短于花瓣」〕+ **真比例
 * 直绘断言**〔2·Rb ≈ 0.85–0.90 卡宽 → 物理花径 ⊂ 5–8cm 带——vs mume billboard
 * 放大差分〕）；②**瓣内面基部洋红径向双色**（f. amplissimus 锚——心深缘浅方向
 * + 洋红眼跨色谱恒在；rdl 单层真径向〔朵级卡无聚簇层——aPetalRadial 退化〕）；
 * ③**花色谱四端点**（白/淡粉红/淡紫/紫红三段 mix 链 + 卡级/朵级混合变奏 JS
 * 镜像）；④**菱形 3 裂新叶形差分位**（互生单侧选边断言——奇偶交替单侧 vs
 * viburnum 对生 ±s 镜像；菱形包络峰中上部带 + 两缺刻裂深带 0.05–0.34〔中档
 * 非深裂〕）；⑤**不整齐齿缺第三档齿语**（载波 42.73 pow2.0 ≤0.10×半宽 + 逐齿
 * hash 幅值变奏——弱于 euonymus 0.18×半宽密列、异于 viburnum 53.41 浅波——
 * 齿载波不串种 absence 清单）；⑥皮 = 枝龄 v 域门控第五消费者（**灰黄绿 ↔ 灰褐
 * 第五式谱系**——嫩枝黄色星状毛读向端）+ 皮孔/纵裂/剥落 absence；⑦**全资产零
 * atan** + HIBISCUS_FLOWER_CARD_W_MID 冻结对账（几何单源派生导出 0.065——合并
 * 对账项① 已收口）+ 色锚十值 profile 单源（hibiscusShapeProfile——合并对账项②
 * 已收口：材质 re-export 消费）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 + 花括号
 * 配平 + 免循环/零纹理）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：中大灌木档整丛摆 + 快颤两档卡种域路由（花卡快颤档——
 *   aBend 契约实值）+ 树高锚 2.6m 本地单源对账；
 * - 卡 uv 契约与深度：两卡种分立（叶卡卡内横向坐标〔族级契约〕+ 花卡逐卡相位
 *   + 方案 A 重建〔朵级离散卡周期前提〕）+ 三域 v 路由 3.0/6.0 + 深度双守卫 +
 *   单一来源逐字相等 + **SDF 跨 preset 恒同**（叶色两卡同源）+ 透射
 *   NUM_DIR_LIGHTS 守卫 + 花叶双档透射值域链；
 * - 叶卡 SDF 三差分位（互生选边/菱形 3 裂/齿语第三档）+ 卡窗统计锚（填充带/节
 *   列数/轴带连续/逐卡差异 + 档间序）+ 掌状脉色层 + 纸质薄叶谱位（roughness
 *   0.66 / 透射 0.33）+ 两面色差 absence；
 * - 花卡 SDF 结构（位点阵 + 五瓣场 + 蕊柱 + 径向双色 + 四端点谱 + 纸质缘）+
 *   SIMPLE 降档（盘级 + 盘级径向双色）；
 * - 色锚单源（冻结字面 + 常量↔ANCHORS 双源恒等 + 轴值断言 + 同绿对教训独立
 *   取值）；
 * - 皮：不立号 absence + 枝龄两段门控 + 平滑微变；
 * - 双卡 preset 路由（未知 id 回退 default）+ 12 键互异（canopy 6 = level×preset
 *   + bark 3 + depth 3）+ 分档实装（SDF 三变体 / 深度档内同步 / 花卡 SIMPLE）；
 * - program 键纪律与工厂所有权（D17）；单入口三件套等价；成本记账；注入点缺失
 *   即抛；结构完整性；跨 include 作用域 + vec/float 维度守卫。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../src/runtime/services/TimeUniformService';
import {
  buildHibiscusMaterials,
  createHibiscusBarkMaterial,
  createHibiscusCanopyDepthMaterial,
  createHibiscusCanopyMaterial,
  HIBISCUS_COLUMN_COLOR,
  HIBISCUS_FLOWER_CARD_W_MID,
  HIBISCUS_FLOWER_LILAC_COLOR,
  HIBISCUS_FLOWER_PINK_COLOR,
  HIBISCUS_FLOWER_ROSE_COLOR,
  HIBISCUS_FLOWER_WHITE_COLOR,
  HIBISCUS_LEAF_CARD_COLOR,
  HIBISCUS_OLD_STEM_COLOR,
  HIBISCUS_PETAL_BASE_COLOR,
  HIBISCUS_PRESET_COLOR_ANCHORS,
  HIBISCUS_TWIG_COLOR,
} from '../../../../src/runtime/procedural/tree/hibiscus/hibiscusMaterials';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float hibLeafAlpha(');
const flowerAlphaOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float hibFlowerAlpha(');
const siteOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'vec4 hibFSite(');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式：叶卡 ASP = 家族冻结比 1/0.85；**花卡卡心锚定
 *  ASP2 = 1/2.95〔GLSL 字面 0.33898〕+ 卡心 v 4.475 + hash 散列 4093.7——
 *  T014.10R Step 3b-2 位点阵废止**；卡宽 = 本地单源 0.065） */
const CARD_ASP = 1 / 0.85;
const FLOWER_V_TO_S_GLSL = 0.33898; // fmt(1/2.95) 五位截断——GLSL 实际字面量
const FLOWER_V_CENTER = 4.475; // (3.0 + 5.95) / 2 卡心 v
const HASH_SCATTER = 4093.7; // s_c 散列预处理系数
const CARD_W_MID = HIBISCUS_FLOWER_CARD_W_MID;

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
 * 互生单叶列卡 SDF JS 镜像（与 HIB_LEAF_SDF / _MID / _LOW 逐式对应）：r =
 * aLeafRand 逐卡常值；(u, v) = 卡 uv（u ∈ [0,1] 卡内横向空间坐标 / v ∈ [0,2.97]
 * 原始域平移不变）；variant = 'high'（全形）/ 'mid'（去齿版）/ 'low'（包络版）。
 */
function hibLeafAlphaJS(r: number, u: number, v: number, variant: 'high' | 'mid' | 'low' = 'high'): {
  a: number; h: number; k: number; side: number; leafIn: number; present: number; tk: number; lean: number; ll: number; lobD: number;
} {
  const s = u - 0.5;
  const t = v;
  const sig = 0.30 + 0.08 * fract(r * 9.1 + 0.27);
  const t0 = fract(r * 5.13) * sig;
  const k = Math.floor((t - t0) / sig + 0.5);
  const tk = k * sig + t0;
  const h = fract(Math.sin(k * 297.3 + 23.1 + r * 9.1) * 43758.5453);
  const present = fract(h * 7.1) >= 0.04 ? 1 : 0;
  const side = fract(k * 0.5 + 0.25) >= 0.5 ? 1 : -1; // 互生选边（奇偶交替）
  const match = s * side >= 0 ? 1 : 0;
  const leafIn = present * match;
  const axW = 0.018 + 0.007 * fract(r * 7.17);
  const axE = axW - Math.abs(s);
  const lean = 0.45 + 0.38 * fract(h * 3.17);
  const LL = 0.40 + 0.10 * fract(h * 5.31);
  const asp = 1.45 + 0.55 * fract(h * 4.71);
  const hw = LL / (2 * asp);
  const dtX = Math.abs(s);
  const dtY = (t - tk) * CARD_ASP;
  const xp = dtX * Math.cos(lean) + dtY * Math.sin(lean);
  const yp = Math.abs(-dtX * Math.sin(lean) + dtY * Math.cos(lean));
  const vv = clamp(xp / LL, 0.001, 0.999);
  const pw = mix(1.24, 1.42, fract(h * 6.13));
  const envSin = Math.sin(Math.PI * Math.pow(vv, pw));
  const eb = mix(0.74, 0.62, fract(h * 8.31));
  const apex = mix(0.60, 0.70, fract(h * 7.39));
  const env = hw * Math.pow(envSin, mix(eb, apex, smoothstepJS(0.30, 0.94, vv)));
  const lobD = mix(0.05, 0.34, fract(h * 9.13));
  let edge: number;
  if (variant === 'low') {
    edge = -1 + leafIn * (env - yp + 1); // 包络版（去缺刻/齿）
  } else {
    const lobBand = Math.pow(0.5 + 0.5 * Math.cos((vv - 0.63) * 20.94), 1.6);
    const env2 = env * (1 - lobD * lobBand);
    if (variant === 'mid') {
      edge = -1 + leafIn * (env2 - yp + 1); // 去齿版（缺刻保留）
    } else {
      const tph = fract(h * 2.13);
      const tth = Math.pow(0.5 + 0.5 * Math.cos(vv * 42.73 - tph * 6.28318), 2.0);
      const gate = smoothstepJS(0.12, 0.24, vv) * (1 - smoothstepJS(0.86, 0.94, vv));
      const tj = Math.floor(vv * 6.8 - tph);
      const th = fract(Math.sin((k * 7.0 + tj) * 127.3 + h * 9.1) * 43758.5453); // 逐齿 hash（不整齐变奏）
      const serr = (tth - 0.5) * hw * 0.20 * gate * (0.35 + 0.65 * th);
      edge = -1 + leafIn * (env2 + serr - yp + 1);
    }
  }
  return { a: clamp(Math.max(axE, edge) / 0.026 + 0.5, 0, 1), h, k, side, leafIn, present, tk, lean, ll: LL, lobD };
}

/**
 * 朵级腋生花卡 JS 镜像（与 HIB_FLOWER_ALPHA 逐式对应）：ph = 卡心横向锚 s_c
 * （T014.10R Step 3b-2——signed 实数）；(s, t) = 方案 A 重建横向量 + 原始域 v；
 * r 形参保留但不再消费（谱偏置随位点阵废止换散列源——签名稳定调用面不变）。
 */
function hibFlowerJS(ph: number, s: number, t: number, _r: number): {
  a: number; d: number; rad: number; rb: number; colR: number; cen: number; stg: number; rdl: number; fvar: number; pet: number; present: number; c5: number; bx: number; by: number; rot: number; siteX: number; siteT: number;
} {
  // 卡心锚定展开（与 HIB_FLOWER_SITE 镜像同式——T014.10R Step 3b-2：位点阵废止）
  const hm = fract(ph * HASH_SCATTER); // 散列预处理（s_c signed → [0,1) 变奏源）
  const present = 1; // 株级花人口归 3a 挂点路由——卡级缺席语义废止（Step 3b-2）
  const bx = s - ph;
  const by = (t - FLOWER_V_CENTER) * FLOWER_V_TO_S_GLSL;
  const d = Math.hypot(bx, by);
  const rb = 0.40 + 0.05 * fract(hm * 6.31);
  const rot = fract(hm * 7.91) * 6.28318;
  const cr = Math.cos(rot);
  const sr = Math.sin(rot);
  const zx = bx * cr + by * sr;
  const zy = by * cr - bx * sr;
  const z2x = zx * zx - zy * zy;
  const z2y = 2 * zx * zy;
  const z4x = z2x * z2x - z2y * z2y;
  const z4y = 2 * z2x * z2y;
  const re5 = z4x * zx - z4y * zy; // Re(z⁵)——正确链终点
  const r2 = Math.max(bx * bx + by * by, 1e-6);
  const c5 = re5 / (r2 * r2 * Math.sqrt(r2));
  const pet = 0.5 + 0.5 * c5;
  const rad = rb * (0.48 + 0.52 * Math.pow(Math.max(pet, 0), 0.60));
  const colR = rb * (0.24 + 0.03 * fract(hm * 9.13));
  const cen = (1 - smoothstepJS(colR * 0.8, colR, d)) * present;
  const stg = (1 - smoothstepJS(colR * 0.24, colR * 0.4, d)) * present;
  const rdl = present ? clamp(d / Math.max(rad, 1e-4), 0, 1) : 0.5;
  const fvar = present * clamp(0.5 + (fract(hm * 4.71) - 0.5) * 0.85 + (fract(hm * 6.31) - 0.5) * 0.5, 0, 1); // 谱位（朵 hash 双通道——与 GLSL 逐式；Step 3b-2 卡偏置通道换散列源）
  const disc = -1 + present * (rad - d + 1);
  return { a: clamp(disc / 0.03 + 0.5, 0, 1), d, rad, rb, colR, cen, stg, rdl, fvar, pet, present, c5, bx, by, rot, siteX: ph, siteT: FLOWER_V_CENTER };
}

/** 瓣基洋红径向双色权重 JS 镜像（与 HIB_FLOWER_COLOR 逐式对应） */
const magentaWeightJS = (rdl: number): number => (1 - smoothstepJS(0.10, 0.48, rdl)) * 0.88;

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createHibiscusCanopyMaterial()),
      track(createHibiscusCanopyMaterial('high', 'foliage')),
      track(createHibiscusBarkMaterial()),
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
    const canopy = track(createHibiscusCanopyMaterial());
    const bark = track(createHibiscusBarkMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；中大灌木档整丛摆 + 快颤两档 uv.y 域 3.0 卡种路由）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const canopy = assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 113.917'); // 整丛摆个体相位 hash（常数 113.917——与实现逐字一致，防笔误双保险）
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 91.713'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('中大灌木档整丛摆（摆幅 0.024——2.4–4m 丛高中杠杆：小体量 0.020 < 0.024 < 大体量 0.030；频率 1.31）+ 树高锚 2.6m 本地单源（×0.38462——任务书裁定 7 slot-0 锚；profile 未落地合并对账项③）', () => {
    const canopy = assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('hibWindH * hibWindH * 0.024 * sin(uTime * 1.31'); // 摆幅 0.024 中大灌木档 / 频率 1.31
    expect(canopy.vertexShader).toContain(`position.y * ${fmtT(1 / 2.6)}`); // /2.6m 本地单源锚
    expect(fmtT(1 / 2.6)).toBe('0.38462'); // 锚倒数五位截断
    expect(0.024).toBeGreaterThan(0.020); // > 小体量灌木档（nandina/pittosporum 1.4–1.5m）
    expect(0.024).toBeLessThan(0.030); // < 大体量灌木档（viburnum 4.5m——3–6m 长杠杆）
  });

  it('卡级快颤两档（**卡种域路由 uv.y 阈值 3.0**——冻结 v 契约消费）：花卡 = 高频低幅快颤档 17–25 rad/s × ≤3.0mm（纸质轻瓣——yedoensis 花卡先例 + **aBend 契约实值**）/ 叶卡 = 中频中幅档 12–17 rad/s × ≤4.6mm（菱形薄叶硬枝——euonymus tier 语义）', () => {
    const canopy = assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float hibIsFlower = step(3.0, uv.y);'); // 卡种域开关（v 契约阈值 3.0）
    expect(canopy.vertexShader).toContain('float hibFlutterAmp = mix(0.0046, 0.0030, hibIsFlower);'); // 幅值两档
    expect(canopy.vertexShader).toContain('mix(12.0 + 5.0 * hibFlutterPhase, 17.0 + 8.0 * hibFlutterPhase, hibIsFlower)'); // 频率两档 12–17 / 17–25
    expect(canopy.vertexShader).toContain('float hibFlutter = aBend * hibFlutterAmp * sin(uTime * hibFlutterW'); // aBend 权重（花卡契约实值）
    expect(0.0046).toBeGreaterThan(0.0030); // 叶卡摆幅 > 花卡（轻质纸瓣收幅）
    expect(17.0).toBeGreaterThan(12.0); // 花卡频率下限 > 叶卡（轻质快颤）
  });

  it('整丛摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createHibiscusBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'hibWindH * hibWindH * 0.024 * sin(uTime * 1.31';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档两卡同源：canopy 两卡各三档 + bark 三档顶点 GLSL 与 High 逐字一致（档间/卡间风相位一致 = 身份一致）', () => {
    const defaultHigh = assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createHibiscusBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createHibiscusCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader)
        .toBe(defaultHigh.vertexShader);
      expect(assemble(track(createHibiscusCanopyMaterial(level, 'foliage')), THREE.ShaderLib.physical).vertexShader)
        .toBe(assemble(track(createHibiscusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).vertexShader);
      expect(assemble(track(createHibiscusBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    const blossomHigh = assemble(track(createHibiscusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(blossomHigh.vertexShader).not.toContain('vCardNrm'); // foliage 零重建链（default 多花卡横向重建 varying——差仅在重建接线）
    expect(assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical).vertexShader).toContain('vCardNrm = normal;');
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createHibiscusCanopyMaterial()),
      track(createHibiscusCanopyMaterial('high', 'foliage')),
      track(createHibiscusBarkMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

describe('卡 uv 契约与深度材质（冻结 v 契约——**两卡种 uv 契约分立**：叶卡卡内横向坐标〔族级契约〕/ 花卡逐卡相位 + 方案 A 重建〔朵级离散卡周期前提〕；三域 v 路由 3.0/6.0）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；皮 FrontSide 闭合实体；**HIBISCUS_FLOWER_CARD_W_MID 冻结对账**（几何单源派生导出 0.065 = 5–8cm 带中值——合并对账项① 已收口）', () => {
    const canopy = track(createHibiscusCanopyMaterial());
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createHibiscusBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
    expect(HIBISCUS_FLOWER_CARD_W_MID).toBe(0.065); // 几何单源派生值（消费摘要 5–8cm 带中值——花径 0.05–0.08 卡宽域中值；对账项① 收口）
    expect(HIBISCUS_FLOWER_CARD_W_MID).toBeGreaterThan(0.05); // 带内锁
    expect(HIBISCUS_FLOWER_CARD_W_MID).toBeLessThan(0.08);
  });

  it('**两卡种 uv 契约分立**：叶卡 u = 卡内横向空间坐标（s = u−0.5 卡心居中——族级契约；**零方案 A 重建零世界投影零 cross**）+ v 原始域平移不变（列卡周期场）+ **花卡 u = 卡心横向锚 s_c（T014.10R Step 3b-2 语义升级——hibFPh = vUv.x，单朵卡心锚定位点阵废止）**+ 方案 A 横向重建仅 default 编译（foliage 零重建链）+ ×ASP2 各向同性折算（花卡名义折算 1/2.95——位点阵家族冻结比 1/0.85 废止）', () => {
    const def = assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('hibLeafAlpha(vUv, vLeafRand'); // 叶卡直通（u = 卡内空间坐标 / vLeafRand = 逐卡 hash 源）
    expect(def.fragmentShader).toContain('float hibS = hibUv.x - 0.5;'); // 卡心居中（族级契约）
    const leafSdf = leafSdfOf(def.fragmentShader);
    expect(leafSdf).not.toContain('vTreePos'); // 叶卡 SDF 零世界投影（非周期叶图案禁相位契约——014.1 修复轮教训嵌入）
    expect(leafSdf).not.toContain('vCardNrm');
    expect(leafSdf).not.toContain('cross(');
    expect(leafSdf).toContain(`(hibT - hibTk) * ${fmtT(CARD_ASP)}`); // 列卡各向同性折算（家族冻结比）
    expect(def.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // default 双域分支（盛花身份卡）
    expect(def.fragmentShader).toContain('float hibFPh = hibFUv.x;'); // 花卡 u = 卡心横向锚（Step 3b-2 语义升级——signed 实数）
    expect(def.fragmentShader).toContain('normalize(cross(vec3(0.0, 1.0, 0.0), hibFWNrm))'); // 方案 A 横向重建（保留——卡心处 s = s_c 精确的重建前提）
    expect(def.fragmentShader).toContain(`hibFSite(hibFS, hibFT, hibFPh`); // 朵位锚定核
    const site = siteOf(def.fragmentShader);
    expect(site).toContain('return vec4(hibFS - hibFPh, (hibFT - 4.475) * 0.33898, hibFHm, 1.0);'); // 单朵卡心锚定：bx = s − s_c / by = (t − 卡心 v)·ASP2 / present 恒 1
    expect(site).toContain('hibFHm = fract(hibFPh * 4093.7);'); // 散列预处理 hash 源（s_c signed 实数）
    expect(site).not.toContain('hibFSigT'); // 位点阵折叠废止（T014.10R Step 3b-2）
    expect(site).not.toContain('hibFKy'); // 行折叠废止
    expect(site).not.toContain('293.7'); // 逐行/逐点 sin-hash 链废止
    expect(def.fragmentShader).toContain('varying vec3 vCardNrm;'); // 重建 varying 仅 default 编译
    const foliage = assemble(track(createHibiscusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).not.toContain('hibFSpread'); // foliage 无花卡代码（花域分支不编译）
    expect(foliage.fragmentShader).not.toContain('vCardNrm'); // 零重建链
    expect(foliage.fragmentShader).not.toContain('if (vUv.y >= 3.0)'); // foliage 无域分支
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **三路域路由**（v<3.0 叶卡 / v∈[3,6) 花卡 SIMPLE / v≥6.0 皮实心）+ 实心守卫（域 + rand 双守卫）+ vLeafRand/vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const material = track(createHibiscusCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBe(0.5);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('if (hibUv.y < 3.0) {'); // 叶卡域（第一路）
    expect(shader.fragmentShader).toContain('} else if (hibUv.y < 6.0) {'); // 花卡域（第二路）+ 皮实心（守卫初值方向）
    expect(shader.fragmentShader).toContain('float hibD = 1.0;'); // 守卫初值（X4000 口径——v≥6.0 皮组域 → 实心）
    expect(shader.fragmentShader).toContain('step(0.0001, hibRand)'); // rand 守卫（叶卡域原式——叶卡 rand ∈ [0,1)；皮组 aLeafRand 恒 0 与 v 域双保险）
    expect(shader.fragmentShader).toContain('step(0.0001, abs(hibRand))'); // 花卡域 abs 判零（T014.10R Step 3b-2：花卡 rand = 卡心横向锚 s_c signed 实数——皮组 ≡0 双守卫语义保持，负锚卡不误判实心）
    expect(shader.fragmentShader).toContain('hibLeafAlpha(vec2(hibUv.x, hibUv.y), hibRand'); // 叶卡深度同 hash 源
    expect(shader.fragmentShader).toContain('hibFlowerAlpha(vec2(hibUv.x, hibUv.y), hibFSpread(vTreePos, vCardNrm), hibRand'); // 花卡深度（方案 A 同式同名）
    expect(shader.fragmentShader).toContain('varying float vLeafRand;'); // SDF 输入面 = 卡 uv + vLeafRand（表面/深度同名同值）
    expect(shader.fragmentShader).toContain('varying vec3 vTreePos;');
    expect(shader.fragmentShader).toContain('varying vec3 vCardNrm;');
    expect(shader.vertexShader).toContain('vLeafRand = aLeafRand;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
  });

  it('单一来源：hibLeafAlpha 表面/深度函数全文逐字相等（High 全形 / Mid 去齿 / Low 包络三变体档内同步）+ **SDF 跨两 preset 逐字恒同**（叶色两卡同源——观花身份资产叶身份跨卡恒定）+ 花卡 alpha High ≠ SIMPLE（default Mid = SIMPLE = 深度三档）+ 朵位点阵核跨表面/深度同源', () => {
    const defaultHigh = assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createHibiscusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(leafSdfOf(defaultHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // High 同源
    for (const level of ['mid', 'low'] as const) {
      const surface = assemble(track(createHibiscusCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depth = assemble(track(createHibiscusCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depth.fragmentShader)); // Mid/Low 档内同源
    }
    expect(leafSdfOf(assemble(track(createHibiscusCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(defaultHigh.fragmentShader)); // 两变体互异（去齿）
    expect(leafSdfOf(assemble(track(createHibiscusCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(assemble(track(createHibiscusCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader)); // 三变体互异（去缺刻）
    const foliageHigh = assemble(track(createHibiscusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(leafSdfOf(foliageHigh.fragmentShader)).toBe(leafSdfOf(defaultHigh.fragmentShader)); // 两卡叶 SDF 恒同（叶色两卡同源冻结）
    const defaultMid = assemble(track(createHibiscusCanopyMaterial('mid')), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(defaultHigh.fragmentShader)).not.toBe(flowerAlphaOf(defaultMid.fragmentShader)); // 朵级五瓣场只在 High
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthShader = assemble(track(createHibiscusCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(flowerAlphaOf(depthShader.fragmentShader)).toBe(flowerAlphaOf(defaultMid.fragmentShader)); // 深度花卡 SIMPLE 三档同体（影 pass 不吃瓣级账）
    }
    expect(siteOf(defaultHigh.fragmentShader)).toBe(siteOf(assemble(track(createHibiscusCanopyDepthMaterial()), THREE.ShaderLib.depth).fragmentShader)); // 朵位点阵核跨表面/深度同源
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射值域链：花域 **0.19 纸质瓣透**（肉质厚瓣带 0.14–0.15 < 0.19 < 纸质叶 0.31——paper-like 上探）/ 叶域 **0.33 纸质叶带上沿**（革质厚叶带 0.205–0.22 < 薄革质 0.24 < 纸质 0.31 < 0.33）；default 花叶双分支 / foliage 叶域 only；Low 去透光', () => {
    const def = assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(def.fragmentShader).toContain('directionalLights[0]');
    expect(def.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
    expect(def.fragmentShader).toContain('hibCardAlpha * 0.19'); // 花域纸质瓣透
    expect(def.fragmentShader).toContain('hibCardAlpha * 0.33'); // 叶域纸质叶带上沿
    expect(count(def.fragmentShader, 'outgoingLight +=')).toBe(2); // 花叶双分支（default 盛花双域）
    expect(0.15).toBeLessThan(0.19); // 值域链（肉质厚瓣带最上端 < 纸质瓣）
    expect(0.19).toBeLessThan(0.31); // < 纸质叶带下沿（koe）
    expect(0.31).toBeLessThan(0.33); // 纸质叶带内上沿（「纸质」谱位）
    expect(def.fragmentShader).toContain('vec3(0.52, 0.87, 0.36)'); // 绿黄透光色
    const foliage = assemble(track(createHibiscusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(count(foliage.fragmentShader, 'outgoingLight +=')).toBe(1); // foliage 叶域 only
    expect(foliage.fragmentShader).not.toContain('0.19');
    const low = assemble(track(createHibiscusCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
  });
});

describe('互生单叶列卡 SDF——菱形 3 裂新差分位 + 互生选边 + 齿语第三档（族内互生第二例）', () => {
  it('结构字面量：节距 0.30–0.38 + **互生选边（节位奇偶交替单侧——vs viburnum 对生 ±s 镜像）** + 96% 节位有叶 + 着轴带 0.018–0.025 + 菱形包络（峰位指数 1.24–1.42 + 楔形基 0.74–0.62 + 钝先端 0.60–0.70）+ **两缺刻带（v≈0.63 cos 窗 pow1.6 × 裂深 0.05–0.34 逐叶变奏）** + **不整齐齿缺载波（42.73 ≈ 2π·6.8 pow2.0 + 峰幅 0.20×半宽 + 逐齿 hash 幅值 0.35–1.0 + 近全缘门控）** + 坡宽 0.026', () => {
    const { fragmentShader } = assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('float hibSig = 0.30 + 0.08 * fract(hibR * 9.1 + 0.27);'); // 节距
    expect(sdf).toContain('float hibSide = step(0.5, fract(hibK * 0.5 + 0.25)) * 2.0 - 1.0;'); // 互生选边（奇偶交替——对列卡互生改写）
    expect(sdf).toContain('float hibMatch = step(0.0, hibS * hibSide);'); // 片元侧门控
    expect(sdf).toContain('step(0.04, fract(hibH * 7.1))'); // 96% 节位有叶
    expect(sdf).toContain('float hibAxW = 0.018 + 0.007 * fract(hibR * 7.17);'); // 着轴带
    expect(sdf).toContain('mix(1.24, 1.42, fract(hibH * 6.13))'); // 菱形峰位指数
    expect(sdf).toContain('mix(mix(0.74, 0.62, fract(hibH * 8.31)), mix(0.60, 0.70, fract(hibH * 7.39))'); // 楔形基 + 钝先端
    expect(sdf).toContain('float hibLobD = mix(0.05, 0.34, fract(hibH * 9.13));'); // 裂深变奏（浅不一至不裂）
    expect(sdf).toContain('pow(0.5 + 0.5 * cos((hibV - 0.63) * 20.94), 1.6)'); // 两缺刻带（中上部 v≈0.63）
    expect(sdf).toContain('pow(0.5 + 0.5 * cos(hibV * 42.73 - hibTph * 6.28318), 2.0)'); // 齿缺载波（6.8 齿/侧 pow2.0）
    expect(sdf).toContain('(0.35 + 0.65 * hibTH)'); // 逐齿幅值变奏（「不整齐」缺刻变奏位）
    expect(sdf).toContain('return clamp(max(hibAxE, hibEdge) / 0.026 + 0.5, 0.0, 1.0);'); // 坡宽 0.026（列卡大卡 AA）
  });

  it('**齿载波不串种**（本例载波 42.73 不与族先例撞号——euonymus 47.12 钝齿密列/viburnum 53.41 浅波/micromalus 65.97 锐齿/mume 50.27 小锐齿/yedoensis 56.55 两级等全列 absence）+ 载波档位序（频率 6.8 < euonymus 7.5 密列 / 峰幅 ≤0.10×半宽 < euonymus 0.18×半宽 一档）', () => {
    const { fragmentShader } = assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical);
    for (const gone of ['65.97', '69.12', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27', '37.70', '31.42', '34.56', '40.84', '53.41', '43.98', '21.36']) {
      expect(fragmentShader, `本例不应含他资产齿/裂/波/脉载波 ${gone}`).not.toContain(gone);
    }
    expect(6.8).toBeLessThan(7.5); // 齿频疏于 euonymus 密列
    expect(0.5 * 0.20).toBeLessThan(0.18); // 峰幅 ≤0.10×半宽 弱于 euonymus 0.18×半宽 一档
    expect(0.5 * 0.20).toBeCloseTo(0.10, 6); // 与 viburnum 同幅档（幅值同、波形 pow2.0 钝齿缺 vs pow1.8 浅波差分）
    expect(2.0).toBeGreaterThan(1.8); // pow 差分（齿缺钝圆 vs 浅波圆滑）
  });

  it('**菱形包络数值断言**：峰位带 [0.56, 0.62] 中上部（三角状卵形——中上部最宽 + 侧裂片位）+ 楔形基窄于 viburnum 宽楔端 + 钝先端带含 euonymus 0.62 + **裂深 0.34 中档非深裂**（< 0.5 半宽深裂界）且 > 0.30 可读档', () => {
    const peakOf = (pw: number): number => Math.pow(0.5, 1 / pw);
    expect(peakOf(1.24)).toBeGreaterThan(0.56); // 峰位带下沿
    expect(peakOf(1.42)).toBeLessThan(0.62); // 峰位带上沿
    expect(peakOf(1.42)).toBeGreaterThan(0.5); // 中上位峰（三角状卵形读向）
    expect(0.62).toBeLessThan(0.72); // 楔形基窄端 < viburnum 宽楔域 [0.72, 0.84] 下沿（「基部楔形」收窄）
    expect(0.60).toBeLessThanOrEqual(0.62); // 钝先端带 [0.60, 0.70] 含 euonymus 0.62 钝圆位
    expect(0.62).toBeLessThanOrEqual(0.70);
    expect(0.34).toBeLessThan(0.5); // 中档三裂（非深裂——深裂界 = 半宽 0.5）
    expect(0.34).toBeGreaterThan(0.3); // 深端可读档（缺刻剪影可辨）
    expect(0.05).toBeLessThan(0.1); // 浅端 ≈ 不裂（「裂深浅不一至不裂」）
  });

  it('JS 镜像：卡窗填充率带（互生单侧列卡的疏透带）+ 节列数带 7–10（节距 0.30–0.38 × 96% 在场）+ 着轴带全 t 连续（s=0 alpha ≥ 0.5）+ 逐卡排布差异 > 8%', () => {
    // ① 填充率带
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 90; i++) {
        for (let j = 0; j < 260; j++) {
          tot++;
          if (hibLeafAlphaJS(r, (i + 0.5) / 90, (j + 0.5) / 260 * 2.97).a >= 0.5) fill++;
        }
      }
      expect(fill / tot, `r=${r} 填充带下沿`).toBeGreaterThan(0.14);
      expect(fill / tot, `r=${r} 填充带上沿`).toBeLessThan(0.45);
    }
    // ② 节列数带（计在场互生节——present 原值不筛侧：单侧扫描只及半数节位）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      const ks = new Set<number>();
      for (let j = 0; j < 3000; j++) {
        const res = hibLeafAlphaJS(r, 0.508, (j / 3000) * 2.97);
        if (res.present === 1) ks.add(res.k);
      }
      expect(ks.size, `r=${r} 节列下沿`).toBeGreaterThanOrEqual(7);
      expect(ks.size, `r=${r} 节列上沿`).toBeLessThanOrEqual(11); // σ 下限 0.30 时卡窗 [0,2.97] 含边界节位至 11
    }
    // ③ 着轴带全 t 连续（s=0——通贯卡窗细带）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      for (let j = 0; j < 400; j++) {
        expect(hibLeafAlphaJS(r, 0.5, (j / 400) * 2.97).a, `r=${r} 轴带连续 t=${(j / 400) * 2.97}`).toBeGreaterThanOrEqual(0.5);
      }
    }
    // ④ 逐卡排布差异（节距/选边相位/仰角/包络变奏——同位片元跨卡差异 > 8%）
    let diffSum = 0;
    let diffN = 0;
    for (let i = 0; i < 40; i++) {
      for (let j = 0; j < 40; j++) {
        const u = i / 39;
        const v = 0.05 + (j / 39) * 0.9 * 2.97;
        diffSum += Math.abs((hibLeafAlphaJS(0.11, u, v).a >= 0.5 ? 1 : 0) - (hibLeafAlphaJS(0.37, u, v).a >= 0.5 ? 1 : 0));
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.08); // 相位/节距变奏有效
  });

  it('**互生单侧断言**（族内互生科征卡内表达——vs viburnum 对生 ±s 镜像）：沿叶轴半长采样——叶侧 α ≥ 0.5、镜像对侧 α < 0.5（仅着轴带）；相邻节选边翻转（side 相邻两节互异）', () => {
    const r = 0.37;
    // 找一串在场节位，沿叶轴半长方向采样两侧
    let checked = 0;
    for (let j = 0; j < 260 && checked < 4; j++) {
      const t = 0.2 + (j / 260) * 2.4;
      const res = hibLeafAlphaJS(r, 0.5, t);
      if (res.leafIn !== 1 || res.h === 0) continue;
      const f = 0.5; // 叶轴半长
      const dS = f * res.ll * Math.cos(res.lean); // |s| 偏移（沿叶轴）
      const dT = f * res.ll * Math.sin(res.lean) / CARD_ASP; // t 偏移（ASP 反折算）
      const leafSide = res.side;
      const uLeaf = 0.5 + leafSide * dS;
      const uMirror = 0.5 - leafSide * dS;
      const onSide = hibLeafAlphaJS(r, uLeaf, res.tk + dT).a;
      const offSide = hibLeafAlphaJS(r, uMirror, res.tk + dT).a;
      if (Math.abs(dS) < 0.05) continue; // 着轴带覆盖域内跳过（|s| 偏移须显著大于轴带宽）
      expect(onSide, `t=${t} 叶侧应覆盖`).toBeGreaterThanOrEqual(0.5);
      expect(offSide, `t=${t} 对侧应裁穿（互生单侧）`).toBeLessThan(0.5);
      checked++;
    }
    expect(checked).toBeGreaterThanOrEqual(4); // 采样到位（有叶节位非空）
    // 相邻在场节选边翻转
    const sides: number[] = [];
    for (let j = 0; j < 3000 && sides.length < 6; j++) {
      const res = hibLeafAlphaJS(r, 0.5, (j / 3000) * 2.97);
      if (res.leafIn === 1 && (sides.length === 0 || sides[sides.length - 1] !== res.side)) sides.push(res.side);
    }
    expect(sides.length).toBeGreaterThanOrEqual(4); // 交替翻转至少 4 次
    for (let i = 1; i < sides.length; i++) {
      expect(sides[i]).not.toBe(sides[i - 1]); // 严格互生交替
    }
  });

  it('**档间序（三变体差分）**：Mid 去齿版（齿缺亚像素非身份承重——' + '缺刻保留）+ Low 包络版（去缺刻——远距菱形剪影）+ 档间字符串结构断言 + 填充序（Low ≥ Mid——缺刻去除回填；|High − Mid| < 0.06 齿载波近零面积账）', () => {
    const high = assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical);
    const mid = assemble(track(createHibiscusCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createHibiscusCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('hibTth'); // Mid 去齿载波
    expect(leafSdfOf(mid.fragmentShader)).toContain('hibLobD'); // Mid 缺刻保留（中距身份 = 菱形 3 裂剪影）
    expect(leafSdfOf(low.fragmentShader)).not.toContain('hibLobD'); // Low 去缺刻
    expect(leafSdfOf(low.fragmentShader)).not.toContain('hibTth');
    const fillOf = (variant: 'high' | 'mid' | 'low', r: number): number => {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 80; i++) {
        for (let j = 0; j < 220; j++) {
          tot++;
          if (hibLeafAlphaJS(r, (i + 0.5) / 80, ((j + 0.5) / 220) * 2.97, variant).a >= 0.5) fill++;
        }
      }
      return fill / tot;
    };
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      const highF = fillOf('high', r);
      const midF = fillOf('mid', r);
      const lowF = fillOf('low', r);
      expect(lowF, `r=${r} Low 缺刻去除回填 ≥ Mid`).toBeGreaterThanOrEqual(midF - 0.005);
      expect(Math.abs(highF - midF), `r=${r} 齿载波近零面积账`).toBeLessThan(0.06);
    }
    expect(high.fragmentShader).not.toBe(mid.fragmentShader);
  });

  it('掌状脉色层（锦葵科菱形裂叶差分——中脉带 + 基出侧脉两条斜伸向侧裂片 vs 族先例羽状侧脉）+ roughness **0.66 纸质薄叶档** + 透射 0.33 纸质带上沿 + **两面固有色差 absence**（叶背 Unknown 零直句——零 gl_FrontFacing 色路）+ 着轴带灰黄绿细位', () => {
    const shader = assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('float hibVLatLane = hibLw - min(1.9 * hibLv, 1.2);'); // 基出侧脉斜带
    expect(shader.fragmentShader).toContain('hibVMid * 0.30 + hibVLat * 0.20'); // 中脉 0.30 + 掌状侧脉 0.20 弱表达
    expect(shader.fragmentShader).toContain('hibAx * 0.35'); // 着轴带灰黄绿细位权重
    expect(shader.fragmentShader).toContain(`${v3T(HIBISCUS_TWIG_COLOR)} * vec3(1.01, 1.00, 0.94)`); // 着轴带 twig 色锚
    expect(shader.fragmentShader).not.toContain('gl_FrontFacing'); // 两面固有色差 absence（Unknown 不编造）
    const canopy = track(createHibiscusCanopyMaterial());
    expect(canopy.roughness).toBe(0.66); // 纸质薄叶档
    // Mid/Low 掌状脉随档去
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createHibiscusCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader, `${level} 掌状脉随档去`).not.toContain('hibVMid');
    }
  });
});

describe('朵级腋生花卡 SDF——族内观花子域首例·朵级大花 5–8cm（钟形五瓣场 + 蕊柱 + 瓣基洋红 + 四端点色谱）', () => {
  it('结构字面量：**朵位卡心锚定（T014.10R Step 3b-2——位点阵废止）**（bx = s − s_c + by = (t − 4.475)·ASP2 名义折算 1/2.95 + hash 源 = fract(s_c·4093.7) 散列 + present 恒 1〔株级花人口归 3a 挂点路由〕）+ **cos5θ 正确链 z→z²→z⁴→z⁵ 字面**（hibFZ2/hibFZ4/hibFRe5——禁 Re(z³) 缺陷式）+ 倒卵瓣场（谷 0.48 + pow0.60——钟形喇叭平展读向）+ 朵半径 0.40–0.45 + 蕊柱 0.24–0.27 Rb + 径向双色 smoothstep(0.10, 0.48) + 四端点谱三段链 + 纸质缘（微皱 8P²−8P+1 + 缘亮带）+ 坡宽 0.03', () => {
    const { fragmentShader } = assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical);
    const site = siteOf(fragmentShader);
    expect(site).toContain('hibFHm = fract(hibFPh * 4093.7);'); // 散列预处理（s_c signed → [0,1) 变奏源）
    expect(site).toContain('return vec4(hibFS - hibFPh, (hibFT - 4.475) * 0.33898, hibFHm, 1.0);'); // 卡心锚定三件 + present 恒 1
    expect(site).not.toContain('hibFSigT'); // 位点阵废止（行距键控 absence）
    expect(site).not.toContain('sin(hibFKy'); // 逐行 sin-hash 链废止
    const flower = flowerAlphaOf(fragmentShader);
    // 正确链（z² → z⁴ → Re(z⁵)——viburnum/micromalus 修正链字面）
    expect(flower).toContain('vec2 hibFZ2 = vec2(hibFZ.x * hibFZ.x - hibFZ.y * hibFZ.y, 2.0 * hibFZ.x * hibFZ.y);');
    expect(flower).toContain('vec2 hibFZ4 = vec2(hibFZ2.x * hibFZ2.x - hibFZ2.y * hibFZ2.y, 2.0 * hibFZ2.x * hibFZ2.y);');
    expect(flower).toContain('float hibFRe5 = hibFZ4.x * hibFZ.x - hibFZ4.y * hibFZ.y;'); // Re(z⁵)——正确链终点
    expect(flower).not.toContain('hibFRe3'); // 无 z³ 缺陷式命名位
    expect(flower).toContain('float hibFC5 = hibFRe5 / (hibFR2 * hibFR2 * sqrt(hibFR2));'); // cos5θ（0 除守卫）
    expect(flower).toContain('float hibFRad = hibFRb * (0.48 + 0.52 * pow(hibFPet, 0.60));'); // 倒卵瓣场
    expect(flower).toContain('float hibFRb = 0.40 + 0.05 * fract(hibFSi.z * 6.31);'); // 朵半径（真比例直绘带）
    expect(flower).toContain('float hibFColR = hibFRb * (0.24 + 0.03 * fract(hibFSi.z * 9.13));'); // 蕊柱径
    expect(fragmentShader).toContain('(1.0 - smoothstep(0.10, 0.48, hibFRdl)) * 0.88'); // 瓣基洋红径向双色
    expect(fragmentShader).toContain('smoothstep(0.08, 0.38, hibFVar)'); // 四端点谱段 1（白↔淡粉红）
    expect(fragmentShader).toContain('smoothstep(0.58, 0.92, hibFVar)'); // 段 2（淡紫↔紫红）
    expect(fragmentShader).toContain('smoothstep(0.38, 0.58, hibFVar)'); // 段间
    expect(flower).toContain('float hibFRip = 8.0 * hibFPet * hibFPet - 8.0 * hibFPet + 1.0;'); // 微皱 cos10θ 恒等式
    expect(flower).toContain('float hibFMarg = smoothstep(0.78, 0.98, hibFRdl);'); // 瓣缘轻透亮带
    expect(flower).toContain('return clamp(hibFDisc / 0.03 + 0.5, 0.0, 1.0);'); // 坡宽 0.03（朵缘级）
  });

  it('**蕊柱显著数值断言 + 真比例直绘**：colR/Rb ∈ [0.24, 0.27] ⊂ (0.20, 0.48)——显著但**短于花瓣**（柱域 < 瓣谷径 0.48Rb「雄蕊多数合生成柱，短于花瓣」FRPS）+ 2·Rb ≈ 0.85–0.90 卡宽（**族内首例真比例朵级卡**——物理花径 5.2–5.9cm ⊂ 5–8cm 带；vs mume/cerasifera billboard 放大 0.62–0.73 差分）+ **cos5θ 数值验证**（镜像 c5 = cos(5θ) 精确——正确链代数恒等）+ 五瓣场峰数 = 5', () => {
    const ph = 0.37;
    // colR/Rb 与真比例
    for (let i = 0; i < 200; i++) {
      const res = hibFlowerJS(ph, 0, 3.05 + i * 0.01, 0.5);
      if (res.present === 1) {
        expect(res.colR / res.rb).toBeGreaterThanOrEqual(0.24); // 显著下沿
        expect(res.colR / res.rb).toBeLessThanOrEqual(0.27);
        expect(res.colR / res.rb).toBeLessThan(0.48); // 短于花瓣（< 瓣谷径）
        expect(res.colR / res.rb).toBeGreaterThan(0.20); // 显著档（prominent）
        expect(2 * res.rb).toBeGreaterThanOrEqual(0.80); // 真比例直绘带
        expect(2 * res.rb).toBeLessThanOrEqual(0.90);
        expect(2 * res.rb * CARD_W_MID).toBeGreaterThan(0.05); // 物理花径 ⊂ 5–8cm 带
        expect(2 * res.rb * CARD_W_MID).toBeLessThan(0.066);
      }
    }
    expect(0.85).toBeGreaterThan(0.73); // > mume billboard 上沿 0.73（真比例 vs 放大差分）
    // cos5θ 数值验证（正确链代数恒等——朵内采样 c5 = cos(5·(θ朵内 − 逐朵旋转))：位点阵偏移 + 旋转相位均经镜像折算；错链如 Re(z³) 即失配）
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * 6.28318;
      const res = hibFlowerJS(ph, Math.cos(ang) * 0.18, 3.05 + Math.sin(ang) * 0.18, 0.5);
      if (res.d < 1e-4) continue;
      expect(res.c5).toBeCloseTo(Math.cos(5 * (Math.atan2(res.by, res.bx) - res.rot)), 4); // Re(z⁵)/|z|⁵ = cos5(θ−rot)
    }
    // 五瓣峰数（pet 沿朵心同心圆一周峰值计数 = 5——朵心经位点阵坐标定位）
    const center = hibFlowerJS(ph, 0, 3.05, 0.5);
    let peaks = 0;
    let prev = hibFlowerJS(ph, center.siteX + 0.18, center.siteT, 0.5).pet;
    let rising = false;
    for (let i = 1; i <= 360; i++) {
      const ang = (i / 360) * 6.28318;
      const cur = hibFlowerJS(ph, center.siteX + Math.cos(ang) * 0.18, center.siteT + Math.sin(ang) * 0.18 / FLOWER_V_TO_S_GLSL, 0.5).pet;
      if (cur > prev && !rising) rising = true;
      if (cur < prev && rising) { peaks++; rising = false; }
      prev = cur;
    }
    expect(peaks).toBe(5); // 五瓣场（cos5θ 周期）
  });

  it('**瓣基洋红径向双色 JS 镜像**（f. amplissimus 锚——心深缘浅方向）：心端 rdl ≤ 0.05 权重 > 0.8（近满幅深红紫）/ 缘端 rdl ≥ 0.55 权重 < 0.02（谱色满幅）/ 单调递减 + GLSL 双层字面（谱色 × petalBase mix）', () => {
    const { fragmentShader } = assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain(`mix(hibFCol, ${v3T(HIBISCUS_PETAL_BASE_COLOR)}, (1.0 - smoothstep(0.10, 0.48, hibFRdl)) * 0.88)`);
    expect(magentaWeightJS(0.05)).toBeGreaterThan(0.8); // 心端近满幅（瓣基深红紫主导）
    expect(magentaWeightJS(0.55)).toBeLessThan(0.02); // 缘端消隐（瓣面谱色满幅）
    for (let i = 1; i < 12; i++) {
      const a = magentaWeightJS(i / 13);
      const b = magentaWeightJS((i + 1) / 13);
      expect(b).toBeLessThanOrEqual(a); // 径向单调（心深 → 缘浅）
    }
    // micromalus 反向对位：本种心端深（magenta 心）/ micromalus 缘端深（瓣缘粉）——方向断言
    expect(magentaWeightJS(0.1)).toBeGreaterThan(magentaWeightJS(0.7));
  });

  it('**花色谱四端点 JS 镜像**（白/淡粉红/淡紫/紫红原种谱——卡级/朵级混合变奏）：白端（w < 0.1）与紫红端（w > 0.9）非零并存 + 中带（0.3–0.7）占比 > 0.45（淡紫粉紫主读向）+ 同卡偏置带内朵级变奏有效（±0.42 跨幅）', () => {
    let white = 0;
    let rose = 0;
    let mid = 0;
    const N = 40000;
    for (let i = 0; i < N; i++) {
      const hm = fract(i * 0.754877);
      const card = fract(i * 0.381966);
      const w = clamp(0.5 + (fract(hm * 4.71) - 0.5) * 0.85 + (fract(card * 6.31) - 0.5) * 0.5, 0, 1);
      if (w < 0.1) white++;
      else if (w > 0.9) rose++;
      else if (w >= 0.3 && w <= 0.7) mid++;
    }
    expect(white / N).toBeGreaterThan(0.01); // 白端非零（谱四端点在场）
    expect(rose / N).toBeGreaterThan(0.01); // 紫红端非零
    expect(mid / N).toBeGreaterThan(0.45); // 中带主导（淡紫粉紫主读向——default 原种谱）
    // 同卡偏置（card 固定）下朵级变奏跨幅
    let minW = 1;
    let maxW = 0;
    for (let i = 0; i < 4000; i++) {
      const hm = fract(i * 0.61803);
      const w = clamp(0.5 + (fract(hm * 4.71) - 0.5) * 0.85 + (fract(0.42 * 6.31) - 0.5) * 0.5, 0, 1);
      minW = Math.min(minW, w);
      maxW = Math.max(maxW, w);
    }
    expect(maxW - minW).toBeGreaterThan(0.5); // 同卡窗内朵级谱位变奏有效（±0.42 跨幅）
  });

  it('**纸质瓣缘（paper-like）+ 重瓣/副萼/蕾 absence**：微皱 ±0.03（(hibFRip − 0.5)·0.06）+ 缘亮带 +0.06 + 瓣谷微暗 0.85 + **不建重瓣变体卡**（裁定 5：单瓣原种态即 default——零内轮层/零皱波缘重瓣语 absence）+ 副萼线形不建（亚像素零承诺）+ 蕾态不建（朝开暮落统计态）', () => {
    const { fragmentShader } = assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('(hibFRip - 0.5) * 0.06'); // 微皱幅 ±0.03
    expect(fragmentShader).toContain('+ 0.06 * hibFMarg'); // 缘轻透亮带
    expect(fragmentShader).toContain('mix(0.85, 1.0, pow(hibFPet, 0.55))'); // 瓣谷微暗
    for (const gone of ['hibInner', 'hibFill', 'hibDouble', 'hibEpi', 'hibBract', 'hibCalyx', 'hibBud']) {
      expect(fragmentShader, `absence：不应含 ${gone}`).not.toContain(gone);
    }
    expect(fragmentShader).not.toContain('cos(25.0'); // 无 cerasifera 波缘重瓣载波
  });

  it('花域 SIMPLE 降档（Mid/Low：瓣场/蕊柱随档去——盘级 alpha Rb·0.90 + **盘级径向双色保留**〔洋红眼中距色征〕+ 谱位统计）+ 纸质瓣亚光 roughness 0.68 域覆写（default 三档）', () => {
    const mid = assemble(track(createHibiscusCanopyMaterial('mid')), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(mid.fragmentShader)).not.toContain('hibFC5'); // 朵级五瓣场随档去
    expect(flowerAlphaOf(mid.fragmentShader)).toContain('hibFDiscR'); // 盘级 alpha
    expect(flowerAlphaOf(mid.fragmentShader)).toContain('clamp(hibFD / max(hibFDiscR'); // 盘级径向双色（洋红眼保留）
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createHibiscusCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader, `default:${level} 纸质瓣亚光`).toContain('roughnessFactor = 0.68;');
    }
    expect(0.68).toBeGreaterThan(0.66); // 微糙于叶面（薄纸瓣面漫射）
  });
});

describe('色锚单源（冻结接口——HIBISCUS_PRESET_COLOR_ANCHORS **profile 单源** hibiscusShapeProfile〔合并对账项② 收口——材质 re-export 消费〕；谱四端点 + 瓣基洋红 flowerEye + 蕊柱 + 叶绿独立取值 + 枝龄两端）', () => {
  it('十值逐位 = 冻结字面（白 0xf5f2ec / 淡粉红 0xf0c4cd / 淡紫 0xc9b7dd / 紫红 0xab5f92 / 瓣基洋红 0xb0326a / 蕊柱 0xead9a6 / 叶 0x3a6344 / 冠 0xc9bdd1 / 嫩枝 0x9b9a6c / 老枝 0x83756a）+ **常量 ↔ ANCHORS 表双源恒等（DAG 契约锁）** + 叶绿独立取值（同绿对教训 vs 族先例逐位）+ 轴值断言（淡紫 B−R / 洋红 R−G / 嫩枝 G−B 黄绿偏 / 老枝灰褐）', () => {
    expect(HIBISCUS_FLOWER_WHITE_COLOR).toBe(0xf5f2ec);
    expect(HIBISCUS_FLOWER_PINK_COLOR).toBe(0xf0c4cd);
    expect(HIBISCUS_FLOWER_LILAC_COLOR).toBe(0xc9b7dd);
    expect(HIBISCUS_FLOWER_ROSE_COLOR).toBe(0xab5f92);
    expect(HIBISCUS_PETAL_BASE_COLOR).toBe(0xb0326a);
    expect(HIBISCUS_COLUMN_COLOR).toBe(0xead9a6);
    expect(HIBISCUS_LEAF_CARD_COLOR).toBe(0x3a6344);
    expect(HIBISCUS_TWIG_COLOR).toBe(0x9b9a6c);
    expect(HIBISCUS_OLD_STEM_COLOR).toBe(0x83756a);
    // 常量 ↔ ANCHORS 表恒等（单侧改值即红）
    expect(HIBISCUS_FLOWER_WHITE_COLOR).toBe(HIBISCUS_PRESET_COLOR_ANCHORS.flowerWhite);
    expect(HIBISCUS_FLOWER_PINK_COLOR).toBe(HIBISCUS_PRESET_COLOR_ANCHORS.flowerPink);
    expect(HIBISCUS_FLOWER_LILAC_COLOR).toBe(HIBISCUS_PRESET_COLOR_ANCHORS.flowerLilac);
    expect(HIBISCUS_FLOWER_ROSE_COLOR).toBe(HIBISCUS_PRESET_COLOR_ANCHORS.flowerRose);
    expect(HIBISCUS_PETAL_BASE_COLOR).toBe(HIBISCUS_PRESET_COLOR_ANCHORS.flowerEye);
    expect(HIBISCUS_COLUMN_COLOR).toBe(HIBISCUS_PRESET_COLOR_ANCHORS.column);
    expect(HIBISCUS_LEAF_CARD_COLOR).toBe(HIBISCUS_PRESET_COLOR_ANCHORS.leaf);
    expect(HIBISCUS_TWIG_COLOR).toBe(HIBISCUS_PRESET_COLOR_ANCHORS.twig);
    expect(HIBISCUS_OLD_STEM_COLOR).toBe(HIBISCUS_PRESET_COLOR_ANCHORS.oldStem);
    // 叶绿独立取值（同绿对教训——vs euonymus/pittosporum/osmanthus/viburnum/nandina 逐位不等）
    for (const other of [0x356844, 0x31623e, 0x38683a, 0x2e5e40, 0x2c5a4c]) {
      expect(HIBISCUS_LEAF_CARD_COLOR).not.toBe(other);
    }
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const [wr, wg] = rgb(HIBISCUS_FLOWER_WHITE_COLOR);
    expect(wr - wg).toBe(3); // 白端近纯白暖端
    const [pr, pg] = rgb(HIBISCUS_FLOWER_PINK_COLOR);
    expect(pr - pg).toBe(44); // 淡粉红端粉系中带
    const [lr, , lb] = rgb(HIBISCUS_FLOWER_LILAC_COLOR);
    expect(lb - lr).toBe(20); // 淡紫端 B−R = +20 紫端带（default 主读向——B 通道主导可读性优于过淡端）
    expect(lb).toBeGreaterThan(lr); // 蓝通道主导倾向
    const [br, bg] = rgb(HIBISCUS_FLOWER_ROSE_COLOR);
    expect(br - bg).toBe(76); // 紫红深端
    const [mr, mg2] = rgb(HIBISCUS_PETAL_BASE_COLOR);
    expect(mr - mg2).toBe(126); // 瓣基洋红深红紫高饱和
    const [tr, tg, tb] = rgb(HIBISCUS_TWIG_COLOR);
    expect(tg - tb).toBe(46); // 嫩枝灰黄绿（黄色星状毛读向——G−B 黄绿偏）
    expect(Math.abs(tr - tg)).toBeLessThanOrEqual(2); // R≈G 灰调
    const [orr, org] = rgb(HIBISCUS_OLD_STEM_COLOR);
    expect(orr - org).toBe(14); // 老枝灰褐（Unknown 端工程档）
  });

  it('GLSL 线性字面量 ↔ 锚逐位对应：default 四端点谱 + 洋红 + 蕊柱全在位 + **foliage 零花锚**（花域分支不编译）+ 皮枝龄双色 + 构造色（canopy default=淡紫、foliage=叶绿 / bark=老枝灰褐）+ **crownBlossom 零 GLSL 消费**（3c 冠色行消费面——本文件不进花色 GLSL）', () => {
    const def = assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain(v3T(HIBISCUS_FLOWER_WHITE_COLOR)); // 四端点谱
    expect(def.fragmentShader).toContain(v3T(HIBISCUS_FLOWER_PINK_COLOR));
    expect(def.fragmentShader).toContain(v3T(HIBISCUS_FLOWER_LILAC_COLOR));
    expect(def.fragmentShader).toContain(v3T(HIBISCUS_FLOWER_ROSE_COLOR));
    expect(def.fragmentShader).toContain(v3T(HIBISCUS_PETAL_BASE_COLOR)); // 瓣基洋红
    expect(def.fragmentShader).toContain(v3T(HIBISCUS_COLUMN_COLOR)); // 蕊柱乳黄
    expect(def.fragmentShader).toContain(v3T(HIBISCUS_LEAF_CARD_COLOR)); // 叶绿（default 叶分支同源）
    const foliage = assemble(track(createHibiscusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).toContain(v3T(HIBISCUS_LEAF_CARD_COLOR)); // 叶绿恒在
    for (const anchor of [HIBISCUS_FLOWER_WHITE_COLOR, HIBISCUS_FLOWER_PINK_COLOR, HIBISCUS_FLOWER_LILAC_COLOR, HIBISCUS_FLOWER_ROSE_COLOR, HIBISCUS_PETAL_BASE_COLOR, HIBISCUS_COLUMN_COLOR]) {
      expect(foliage.fragmentShader, `foliage 零花锚 ${anchor.toString(16)}`).not.toContain(v3T(anchor)); // foliage 零花锚（花域分支不编译）
    }
    const bark = assemble(track(createHibiscusBarkMaterial()), THREE.ShaderLib.physical);
    expect(bark.fragmentShader).toContain(v3T(HIBISCUS_OLD_STEM_COLOR)); // 枝龄分置双色（GLSL 绝对赋色）
    expect(bark.fragmentShader).toContain(v3T(HIBISCUS_TWIG_COLOR));
    expect(track(createHibiscusCanopyMaterial()).color.getHex()).toBe(HIBISCUS_FLOWER_LILAC_COLOR); // default 构造色 = 淡紫主读向（记账位）
    expect(track(createHibiscusCanopyMaterial('high', 'foliage')).color.getHex()).toBe(HIBISCUS_LEAF_CARD_COLOR); // foliage 构造色 = 叶绿
    expect(track(createHibiscusBarkMaterial()).color.getHex()).toBe(HIBISCUS_OLD_STEM_COLOR); // 皮构造色 = 老枝灰褐锚（记账位）
    expect(def.fragmentShader).not.toContain(v3T(HIBISCUS_PRESET_COLOR_ANCHORS.crownBlossom)); // crownBlossom 归 3c（本文件零花色 GLSL 消费）
  });
});

describe('皮——枝龄 v 域门控第五消费者（不立皮语言号第五例维持；灰黄绿 ↔ 灰褐第五式谱系）', () => {
  it('枝龄门控（v 域：v∈[6.0,6.5) 老枝灰褐 ↔ v∈[6.5,7.0) 嫩枝灰黄绿——smoothstep(6.42, 6.58) 中带过渡同 euonymus 法；3a 冻结编码 v = 6.0 + ageNorm·0.97）+ 枝龄双色 GLSL 混合 + roughness 0.68 毛面微糙端（嫩枝密被星状毛——微糙于 Unknown 档 0.66）+ 无 roughness 注入', () => {
    const { fragmentShader } = assemble(track(createHibiscusBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float hibTwigG = smoothstep(6.42, 6.58, vUv.y);'); // 枝龄 v 域门控（3a ageNorm 编码契约同 euonymus）
    expect(fragmentShader).toContain(`mix(${v3T(HIBISCUS_OLD_STEM_COLOR)}, ${v3T(HIBISCUS_TWIG_COLOR)}, hibTwigG)`); // 枝龄色分置（灰褐 ↔ 灰黄绿）
    expect(fragmentShader).not.toContain('roughnessFactor ='); // 无 roughness 注入
    const bark = track(createHibiscusBarkMaterial());
    expect(bark.roughness).toBe(0.68);
    expect(bark.metalness).toBe(0);
    expect(0.68).toBeGreaterThan(0.66); // 毛面微糙端（星状毛承载——vs nandina 光滑 0.64 / Unknown 档 0.66）
    expect((6.42 + 6.58) / 2).toBeCloseTo(6.5, 6); // 阈值 6.5 = [6,7) 域中点（3a 编码对账）
  });

  it('不立号 absence（皮孔/纵裂/剥落全源零句 Unknown + **星状毛不建独立纹理层**〔毛被由色端 + roughness 承载记档〕）：零皮孔 / 零纵裂 / 零剥落 / 零苔藓 + 平滑微变 ±4% 唯一采样面 + 基部弱暗化 High only（2.6m 锚等比带 0.15–1.00m）', () => {
    const { fragmentShader } = assemble(track(createHibiscusBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('lenticel'); // 零皮孔色层（Unknown 不编造）
    expect(fragmentShader).not.toContain('hibLent');
    expect(fragmentShader).not.toContain('furrow'); // 纵裂不编造
    expect(fragmentShader).not.toContain('exfol'); // 剥落不编造
    expect(fragmentShader).not.toContain('Moss'); // 苔藓不做
    expect(fragmentShader).not.toContain('hibStar'); // 星状毛不建独立纹理层（absence 锁——色端承载）
    expect(fragmentShader).toContain('vec3(0.96 + 0.08 * hibTone)'); // 平滑微变唯一采样面
    expect(fragmentShader).toContain('smoothstep(0.15, 1.00, vTreePos.y)'); // 基部弱暗化（多干近地 0.15–1.00m 带——2.6m 锚等比，High）
    const mid = assemble(track(createHibiscusBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('smoothstep(0.15, 1.00, vTreePos.y)'); // Mid 去基部暗化（低调项）
    const low = assemble(track(createHibiscusBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).toContain('hibTwigG'); // Low 枝龄分置保留（远距剪影项——冠缘灰黄绿嫩枝 vs 灰褐老干）
    expect(low.fragmentShader).not.toContain('hibTone ='); // Low 零噪声采样（色调均值化）
  });
});

describe('双卡 preset 路由（default 盛花双域/foliage 叶域——缺省与未知 id 回退 default；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；枝干无 preset 参（枝干不随卡）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const variants = [
      track(createHibiscusCanopyMaterial()),
      track(createHibiscusCanopyMaterial('high')),
      track(createHibiscusCanopyMaterial('high', 'default')),
      track(createHibiscusCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(HIBISCUS_FLOWER_LILAC_COLOR); // 回退 default（盛花主读向）
      expect(material.customProgramCacheKey()).toBe('hibiscus:canopy+dither+fat'); // Step 3b-2 花域 A2C 补偿追加
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader);
      expect(shader.fragmentShader).toBe(base.fragmentShader); // GLSL 全文一致
    }
    const keys = new Set<string>();
    for (const preset of [undefined, 'foliage'] as const) {
      keys.add(track(createHibiscusCanopyMaterial('high', preset)).customProgramCacheKey());
    }
    expect(keys.size).toBe(2); // 两卡键互异
    const barkA = track(createHibiscusBarkMaterial());
    const barkB = track(createHibiscusBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey()); // 枝干不随卡（preset 无参）
    const depthA = track(createHibiscusCanopyDepthMaterial());
    expect(depthA.customProgramCacheKey()).toBe('hibiscus:canopy-depth'); // 深度无 preset 参（不随卡分叉——冻结接口）
  });

  it('两卡 body 语义头注在位（路由可读性——canopy 注释行逐卡标注）', () => {
    expect(assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('hibiscus:canopy ——');
    expect(assemble(track(createHibiscusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader).toContain('hibiscus:canopy:foliage ——');
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createHibiscusCanopyMaterial()), track(createHibiscusCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createHibiscusCanopyMaterial('high', 'foliage')), track(createHibiscusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical],
      [track(createHibiscusBarkMaterial()), track(createHibiscusBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createHibiscusCanopyDepthMaterial()), track(createHibiscusCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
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
    expectKey(track(createHibiscusCanopyMaterial()), 'hibiscus:canopy+dither+fat'); // Step 3b-2 花域 A2C 补偿追加（default 三档）
    expectKey(track(createHibiscusCanopyMaterial('mid')), 'hibiscus:canopy:mid+dither+fat');
    expectKey(track(createHibiscusCanopyMaterial('low')), 'hibiscus:canopy:low+dither+fat');
    expectKey(track(createHibiscusCanopyMaterial('high', 'foliage')), 'hibiscus:canopy:foliage+dither');
    expectKey(track(createHibiscusCanopyMaterial('mid', 'foliage')), 'hibiscus:canopy:mid:foliage+dither');
    expectKey(track(createHibiscusCanopyMaterial('low', 'foliage')), 'hibiscus:canopy:low:foliage+dither');
    expectKey(track(createHibiscusBarkMaterial()), 'hibiscus:bark+dither');
    expectKey(track(createHibiscusBarkMaterial('mid')), 'hibiscus:bark:mid+dither');
    expectKey(track(createHibiscusBarkMaterial('low')), 'hibiscus:bark:low+dither');
    expectKey(track(createHibiscusCanopyDepthMaterial()), 'hibiscus:canopy-depth'); // 深度不注入 dither（T021.3 一律不注入）
    expectKey(track(createHibiscusCanopyDepthMaterial('mid')), 'hibiscus:canopy-depth:mid');
    expectKey(track(createHibiscusCanopyDepthMaterial('low')), 'hibiscus:canopy-depth:low');
    expect(keys.size).toBe(12); // 6（level×preset）+ 3 + 3 全互异
    const canopyKeys = [...keys].filter((k) => k.startsWith('hibiscus:canopy') && !k.includes('depth'));
    expect(canopyKeys.length).toBe(6); // briefing 冻结口径：level × preset = 6 键互异
  });

  it('canopy Mid/Low：叶 SDF 去齿版/包络版 + 去脉/叶团（透射 Mid 保留 / Low 去）+ default 花域 SIMPLE + 域分支全档在位 + foliage Mid/Low 无 roughness 注入（底参即终值）', () => {
    const mid = assemble(track(createHibiscusCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createHibiscusCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('hibTth'); // Mid 去齿载波
    expect(low.fragmentShader).not.toContain('hibTth');
    expect(low.fragmentShader).not.toContain('hibLobD'); // Low 去缺刻
    for (const gone of ['hibVMid', 'hibClumpR = facVnoise']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('hibCardAlpha * 0.33'); // Mid 透射保留（逆光绿晕中距读向）
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
    for (const level of ['mid', 'low'] as const) {
      const def = assemble(track(createHibiscusCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(def.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // default 域分支全档在位（材质键控兜底）
      expect(flowerAlphaOf(def.fragmentShader)).not.toContain('hibFC5'); // 花域 SIMPLE 随档
    }
    for (const level of ['mid', 'low'] as const) {
      const fol = assemble(track(createHibiscusCanopyMaterial(level, 'foliage')), THREE.ShaderLib.physical);
      expect(fol.fragmentShader).not.toContain('roughnessFactor ='); // foliage Mid/Low 无 roughness 注入（底参 0.66 即终值）
    }
    expect(assemble(track(createHibiscusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader).toContain('roughnessFactor = clamp(0.66'); // foliage High 叶团糙度在位
  });

  it('深度分档：叶卡 SDF 档内同步（High = 全形 / Mid = 去齿版 / Low = 包络版）+ 花卡 SIMPLE 三档同体 + 皮组实心守卫三档在位 + 三档零噪声库；表面/影档内叶形一致 + uTime 桥接三档两卡不缺位', () => {
    const high = assemble(track(createHibiscusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createHibiscusCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createHibiscusCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(leafSdfOf(high.fragmentShader)).not.toBe(leafSdfOf(mid.fragmentShader)); // High 全形 / Mid 去齿
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(low.fragmentShader)); // Mid 去齿 / Low 包络
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('hibDepthAlpha'); // 三路域路由三档在位
      expect(flowerAlphaOf(shader.fragmentShader)).not.toContain('hibFC5'); // 花卡 SIMPLE 三档同体
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createHibiscusCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createHibiscusCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
    }
    for (const make of [createHibiscusCanopyMaterial, createHibiscusBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    const material = track(createHibiscusCanopyMaterial('mid', 'foliage'));
    expect(materialUniformsOf(material).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createHibiscusCanopyMaterial());
    const b = track(createHibiscusCanopyMaterial());
    const barkA = track(createHibiscusBarkMaterial());
    const barkB = track(createHibiscusBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createHibiscusCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.66 纸质薄叶底参 + 域覆写档位（default 花域 0.68 / 叶域 High 叶团糙度）', () => {
    const canopy = track(createHibiscusCanopyMaterial());
    expect(canopy.metalness).toBe(0);
    expect(canopy.roughness).toBe(0.66); // 纸质薄叶档
    expect(canopy.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(canopy, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('clamp(0.66 + (hibClumpR - 0.5) * 0.05'); // High 叶域叶团糙度
    const blossom = assemble(track(createHibiscusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('clamp(0.66 + (hibClumpR - 0.5) * 0.05'); // foliage 叶分支同底
  });
});

describe('单入口三件套（3a asset 入口冻结消费面 buildHibiscusMaterials(level, preset) → { bark; canopy; canopyDepth }）', () => {
  it('件名契约（bark/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 枝干不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const preset of [undefined, 'foliage'] as const) {
      const bundle = buildHibiscusMaterials('high', preset);
      track(bundle.bark);
      track(bundle.canopy);
      track(bundle.canopyDepth);
      expect(bundle.bark).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
      expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
      const directBark = track(createHibiscusBarkMaterial('high'));
      expect(bundle.bark.customProgramCacheKey()).toBe(directBark.customProgramCacheKey());
      const directCanopy = track(createHibiscusCanopyMaterial('high', preset));
      expect(bundle.canopy.customProgramCacheKey()).toBe(directCanopy.customProgramCacheKey());
      const a = assemble(bundle.canopy, THREE.ShaderLib.physical);
      const b = assemble(directCanopy, THREE.ShaderLib.physical);
      expect(a.vertexShader).toBe(b.vertexShader);
      expect(a.fragmentShader).toBe(b.fragmentShader);
      const directDepth = track(createHibiscusCanopyDepthMaterial('high'));
      expect(bundle.canopyDepth.customProgramCacheKey()).toBe(directDepth.customProgramCacheKey());
    }
    // 枝干不随卡（两 preset 同键）+ 三件全 new
    const b1 = buildHibiscusMaterials();
    const b2 = buildHibiscusMaterials('high', 'foliage');
    track(b1.bark); track(b1.canopy); track(b1.canopyDepth); track(b2.bark); track(b2.canopy); track(b2.canopyDepth);
    expect(b1.bark.customProgramCacheKey()).toBe(b2.bark.customProgramCacheKey()); // 枝干不随卡
    expect(b1.canopy.customProgramCacheKey()).not.toBe(b2.canopy.customProgramCacheKey()); // 冠卡随卡分桶
    expect(b1.canopyDepth.customProgramCacheKey()).toBe(b2.canopyDepth.customProgramCacheKey()); // 深度不随卡（两卡共享深度链）
    for (const [x, y] of [[b1.bark, b2.bark], [b1.canopy, b2.canopy], [b1.canopyDepth, b2.canopyDepth]] as const) {
      expect(x).not.toBe(y); // 每次调用 new（D17）
    }
  });
});

describe('成本记账（10 万实例每像素预算：canopy High ≈9.5×〔叶路径〕/ 花路径 ≈6× / bark High ≈4× / 深度 ≈6.5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 两卡 4 处；Mid/Low 3 处；bark High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'foliage'] as const) {
      expect(count(assemble(track(createHibiscusCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（花路径纯 ALU）
    }
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createHibiscusCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createHibiscusBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createHibiscusBarkMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createHibiscusBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createHibiscusCanopyMaterial()), track(createHibiscusBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createHibiscusCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（复数幂五瓣场免 atan + 列卡 |s| 折叠——vs pittosporum 轮盘放射 1 处差分）', () => {
    const shaders = [
      assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createHibiscusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createHibiscusBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createHibiscusCanopyDepthMaterial()), THREE.ShaderLib.depth),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('for (');
        expect(source).not.toContain('while');
        expect(source).not.toContain('texture'); // 零贴图零采样（D13）
      }
      expect(count(shader.fragmentShader, 'atan(')).toBe(0); // 全资产零 atan
    }
  });
});

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 三工厂均抛「注入点缺失」', () => {
    for (const make of [createHibiscusCanopyMaterial, createHibiscusBarkMaterial, createHibiscusCanopyDepthMaterial]) {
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
    const canopy = track(createHibiscusCanopyMaterial());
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
    const depth = track(createHibiscusCanopyDepthMaterial());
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

  it('片元 roughnessmap_fragment（default 全档 + foliage High）/ opaque_fragment（High/Mid 全 preset）摘除 → 抛「注入点缺失」', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const canopy = track(createHibiscusCanopyMaterial(level)); // default 全档 roughness 注入（花叶双分支覆写）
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
    const foliageHigh = track(createHibiscusCanopyMaterial('high', 'foliage')); // foliage High 叶团糙度注入
    expect(() =>
      foliageHigh.onBeforeCompile(
        {
          vertexShader: THREE.ShaderLib.physical.vertexShader,
          fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <roughnessmap_fragment>', ''),
          uniforms: {},
        } as unknown as WebGLProgramParametersWithUniforms,
        {} as unknown as THREE.WebGLRenderer,
      ),
    ).toThrow(/注入点缺失/);
    for (const preset of [undefined, 'foliage'] as const) {
      const canopyHigh = track(createHibiscusCanopyMaterial('high', preset));
      expect(() =>
        canopyHigh.onBeforeCompile(
          {
            vertexShader: THREE.ShaderLib.physical.vertexShader,
            fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <opaque_fragment>', ''),
            uniforms: {},
          } as unknown as WebGLProgramParametersWithUniforms,
          {} as unknown as THREE.WebGLRenderer,
        ),
      ).toThrow(/注入点缺失/);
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
      track(createHibiscusCanopyMaterial()),
      track(createHibiscusCanopyMaterial('high', 'foliage')),
      track(createHibiscusCanopyMaterial('mid')),
      track(createHibiscusCanopyMaterial('low', 'foliage')),
      track(createHibiscusBarkMaterial()),
    ];
    for (const material of materials) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createHibiscusCanopyDepthMaterial()), THREE.ShaderLib.depth);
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

  /** guard 本体：注入段内出现的每个 hib* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\bhib[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档两卡：roughnessmap 注入段消费的 hib* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 hibClumpR；Mid/Low 无 hib* 消费亦守卫空集）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        if (level !== 'high' && preset === 'foliage') continue; // foliage Mid/Low 无 roughness 注入（设计内）
        const shader = assemble(track(createHibiscusCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('皮三档：roughnessmap 无注入（absence 锁）——map 注入段 hib* 标识符顶层声明守卫（hibTwigG/hibBarkMul 三档恒在；hibTone 仅 High/Mid——Low 零噪声采样设计内）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createHibiscusBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader).not.toContain('roughnessFactor ='); // 无注入（absence 锁）
      for (const id of ['hibTwigG', 'hibBarkMul']) {
        const declCount = count(shader.fragmentShader, `float ${id}`) + count(shader.fragmentShader, `vec3 ${id}`);
        expect(declCount, `bark:${level}:${id} 声明唯一`).toBe(1);
      }
      const toneCount = count(shader.fragmentShader, 'float hibTone');
      expect(toneCount, `bark:${level} hibTone 档位`).toBe(level === 'low' ? 0 : 1);
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 hib* 标识符（hibBackF/hibTransVar/hibCardAlpha）同守——High/Mid 两卡（default 双分支透射段域门控在 if/else 内声明于 main 顶层）', () => {
    for (const level of ['high', 'mid'] as const) { // Low 无透光注入（设计内）
      for (const preset of [undefined, 'foliage'] as const) {
        const { fragmentShader } = assemble(track(createHibiscusCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchorIdx = fragmentShader.indexOf('#if NUM_DIR_LIGHTS > 0');
        expect(anchorIdx).toBeGreaterThanOrEqual(0);
        const endIdx = fragmentShader.indexOf('#include <opaque_fragment>', anchorIdx);
        expect(endIdx).toBeGreaterThan(anchorIdx);
        crossIncludeScopeGuard(fragmentShader, { start: anchorIdx, text: fragmentShader.slice(anchorIdx, endIdx) }, `trans:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('跨 include 类型守卫（011.8 同型事故——float 顶层声明 × vec3 注入块消费）：皮 hibBarkMul 赋值右侧显式 vec3 mix / 叶侧 hibMul 为 vec3 合法链 / hibHue 为 vec3 声明', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const { fragmentShader } = assemble(track(createHibiscusBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(fragmentShader, `bark:${level} vec3 显式混合链`).toContain('vec3 hibBarkMul = mix(');
      expect(fragmentShader, `bark:${level} 禁裸标量直赋 vec3`).not.toMatch(/vec3\s+hibBarkMul\s*=\s*(?!mix\()[\w.]+\s*;/);
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const leaf = assemble(track(createHibiscusCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(leaf.fragmentShader, `leaf:${level}:${preset ?? 'default'} vec3 × float 合法链`).toContain('vec3 hibMul = hibHue * hibLuma');
        expect(leaf.fragmentShader).toContain('vec3 hibHue = mix('); // hibHue vec3 声明（float 遮蔽形态防回归）
      }
    }
  });
});

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——丛静止）；材质对象兼容', () => {
    const clock = new TimeUniformService();
    clock.advance(0);
    clock.advance(500); // 0.5
    clock.freeze();
    clock.advance(2000); // 忽略
    const material = track(createHibiscusCanopyMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});

describe('T014.10R Step 3a→3b-2 花域 A2C fwidth 距离侵蚀补偿（a_symclamp 对称窗 + 窗宽钳 1——default canopy 第三层 hook 专属；gardenia Step 3a 首例的观花族铺开实施锁。紫粉主导 albedo 对天空蓝谱结构性免疫——本资产无 warm 层）', () => {
  /** a_symclamp / original 的 JS 镜像（与 gardenia 同式——static 推演锚） */
  const sstepT = (a: number, b: number, x: number): number => {
    const t = clamp((x - a) / (b - a || 1e-12), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const symClampJS = (alpha: number, w: number): number => sstepT(0.5 - 0.5 * Math.min(w, 1), 0.5 + 0.5 * Math.min(w, 1), alpha);
  const originalJS = (alpha: number, w: number): number => sstepT(0.5, 0.5 + w, alpha);

  it('注入在位 + 域限定：default 三档 fragmentShader 含补偿块（fwidth 捕获 + min(w,1) 钳 + mix 域路由 + 对称窗分支 + 叶域原式分支 + 双 discard 分支）；default 无 alphatest_fragment 原句（include 行已被补偿块替换）；foliage/bark/深度零补偿块（hibFw absence）且原句恰一次', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createHibiscusCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('float hibFwRaw = fwidth(diffuseColor.a);');
      expect(frag).toContain('float hibFwAA = min(hibFwRaw, 1.0);'); // 窗宽钳 1（AA 带屏宽 ≤1px 物理上界）
      expect(frag).toContain('smoothstep(alphaTest - 0.5 * hibFwAA, alphaTest + 0.5 * hibFwAA, diffuseColor.a)'); // 花域对称窗
      expect(frag).toContain('smoothstep(alphaTest, alphaTest + hibFwRaw, diffuseColor.a)'); // 叶域：r0.186 原式逐位（w 未钳）
      expect(frag).toContain('step(3.0, vUv.y)'); // 冻结 v 契约域路由（mix/step 非 if——quad 导数均匀控制流）
      expect(frag).toContain('if (diffuseColor.a == 0.0) discard;'); // A2C 分支 discard 原语义
      expect(frag).toContain('if (diffuseColor.a < alphaTest) discard;'); // 非 MSAA 硬阈回退分支原句
      expect(count(frag, '#include <alphatest_fragment>')).toBe(0); // include 行已被补偿块替换
    }
    for (const material of [
      track(createHibiscusCanopyMaterial('high', 'foliage')),
      track(createHibiscusCanopyMaterial('mid', 'foliage')),
      track(createHibiscusCanopyMaterial('low', 'foliage')),
      track(createHibiscusBarkMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('hibFw'); // 非花域材质零补偿块（叶卡 AA 零影响的结构性保证）
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1); // 原句保留
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createHibiscusCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(frag).not.toContain('hibFw'); // 深度链零补偿
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1);
    }
  });

  it('hook 顺序：补偿块先于 fade dither discardBody（两门 AND——fade append-only 锚 include 行后，补偿替换该行后 discardBody 落位其后顶层）', () => {
    const frag = assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const compIdx = frag.indexOf('float hibFwRaw = fwidth(diffuseColor.a);');
    const fadeIdx = frag.indexOf('float tfdNoise =');
    expect(compIdx).toBeGreaterThan(0);
    expect(fadeIdx).toBeGreaterThan(compIdx);
  });

  it('键纪律：default 三档键以 +dither+fat 结尾（fade 键之上 3b-2 补偿追加——配方变即键变）；foliage 键不含 +fat；补偿注入点缺失即抛（alphatest include 摘除 → 「注入点缺失」）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const key = (track(createHibiscusCanopyMaterial(level)).customProgramCacheKey as () => string)();
      expect(key.endsWith('+dither+fat')).toBe(true);
    }
    expect((track(createHibiscusCanopyMaterial('high', 'foliage')).customProgramCacheKey as () => string)()).not.toContain('+fat');
    const material = track(createHibiscusCanopyMaterial());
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

  it('深度链同步核验（零改动面记录）：深度材质零 hibFw（影 pass 走 #else 硬阈无 fwidth 平滑无侵蚀）+ 补偿后花域颜色链 AA 中心 = alphaTest 与影链硬阈中心 0.5 一致', () => {
    const depth = track(createHibiscusCanopyDepthMaterial());
    expect(depth.alphaTest).toBe(0.5);
    const depthFrag = assemble(depth, THREE.ShaderLib.depth).fragmentShader;
    expect(depthFrag).not.toContain('hibFw');
    expect(count(depthFrag, '#include <alphatest_fragment>')).toBe(1);
    const frag = assemble(track(createHibiscusCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(frag).toContain('smoothstep(alphaTest - 0.5 * hibFwAA, alphaTest + 0.5 * hibFwAA, diffuseColor.a)');
  });
});
