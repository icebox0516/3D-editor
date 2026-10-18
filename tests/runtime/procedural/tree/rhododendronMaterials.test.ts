/**
 * tests/runtime/procedural/tree/rhododendronMaterials.test.ts —— 杜鹃互生单叶卡 /
 * 朵级合瓣漏斗花卡 / 枝干 / 冠卡影深度材质测试（T014.7 Step 3b，对称
 * rosaMaterials.test.ts 范式：真实 THREE.ShaderLib 源组装，静态字符串断言 +
 * SDF 数值锚 JS 镜像，零 WebGL；build()/资产入口归并行几何 agent 的资产测试，
 * 此处不覆盖——族级断言归 shrubFamilyHarness〔3a 侧消费〕不复制）。
 *
 * **与 rosa/pittosporum/lagerstroemia 测试的结构差异记档（五者准入：新增结构·
 * 参数·材质语义 / 新任务新契约 / 新风险）**：
 * ①**族内首例合瓣漏斗花卡**（cos5θ z→z²→z⁴→z⁵ 正确链字面 + **合瓣融合环
 * kF 0.40–0.46 数值断言**〔管部收缩——瓣间谷止于融合带，中心融合盘无切穿〕
 * + 倒卵裂片 pow0.60 端圆 + **蕊环 10 药点**〔cos10θ 恒等式 8P²−8P+1 pow3 +
 * 环带 [0.16,0.64] Rb + 瓣谷富集〕+ **上瓣深红斑域**〔上扇区 pow(bp.y/D,2) +
 * 径向中带 [0.54,0.78] 核 + speckle grid hash〕+ 蕾端 hash 子域 14%）；②**
 * 互生单叶卡**（3a 契约 1 卡 = 1 叶：叶基 v=0 → 叶尖 v=2.97、卡幅即叶幅——
 * SDF 归一坐标零 ASP 项 + 椭圆-倒披针包络 + **先端短渐尖 apex 1.32 谱系第四位**
 * + **睫状细齿最弱载波 45.87 ≈ 2π·7.3 ≤0.07×半宽**〔远读全缘弱表达——Mid/Low
 * 去〕+ 微反卷缘暗带 High only）；③**枝龄两段门控第七式**（老灰黄 ↔ 嫩棕褐
 * ——vs rosa 三段式差分：两色端）；④**色锚 profile 单源**（合并对账②收口——
 * 十二键 import 再导出；四端点谱鲜红主 + 蕊环药色端 + 枝龄两段）；⑤**
 * RHODODENDRON_FLOWER_CARD_W_MID 几何单源**（=== rhododendronGeometry 派生
 * 0.0475——真比例第三例 0.88–0.96 卡宽）+ **树高锚 1.50m profile 域中值直读**
 * （合并对账③收口——slot-0 heightDomain [1.44, 0.12] 中值）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 + 花括号
 * 配平 + 免循环/零纹理/**全资产零 atan**）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：1.5m 灌木档整丛摆 + 快颤两档卡种域路由（花卡 aBend 契约
 *   实值）+ 树高锚 1.50m profile 域中值（×0.66667——合并对账③）；
 * - 卡 uv 契约与深度：两卡种分立（单叶卡卡内横向坐标〔族级契约 + v/2.97 叶基
 *   →叶尖归一〕+ 花卡逐卡相位 + 方案 A 重建〔朵级离散卡周期前提〕）+ 三域 v
 *   路由 3.0/6.0 + 深度双守卫 + 单一来源逐字相等 + SDF 跨 preset 恒同 + 透射
 *   NUM_DIR_LIGHTS 守卫 + 花叶双档透射值域链（0.20 纸质瓣带 / 0.24 革质-纸质
 *   中间值）；
 * - 单叶卡 SDF（包络谱系/睫状载波不撞号/逐叶变奏）+ 档间序；
 * - 漏斗花卡 SDF（正确链/融合环/蕊环/斑域/蕾/四端点谱鲜红主导）+ SIMPLE 降档；
 * - 色锚单源（冻结字面 + 常量↔ANCHORS 双源恒等 + 轴值断言 + 独立取值）；
 * - 皮：两段第七式 + 纵裂 absence + 基部弱暗化档位；
 * - 双卡 preset 路由（未知 id 回退 default）+ 12 键互异 + 分档实装（SDF 三变体 /
 *   深度档内同步 / 花卡 SIMPLE）；
 * - program 键纪律与工厂所有权（D17）；单入口三件套等价；成本记账；注入点缺失
 *   即抛；结构完整性；跨 include 作用域 + vec/float 维度守卫。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../src/runtime/services/TimeUniformService';
import {
  buildRhododendronMaterials,
  createRhododendronBarkMaterial,
  createRhododendronCanopyDepthMaterial,
  createRhododendronCanopyMaterial,
  RHODODENDRON_FLOWER_BLUSH_COLOR,
  RHODODENDRON_FLOWER_CARD_W_MID,
  RHODODENDRON_FLOWER_DARK_COLOR,
  RHODODENDRON_FLOWER_RED_COLOR,
  RHODODENDRON_FLOWER_ROSE_COLOR,
  RHODODENDRON_LEAF_CARD_COLOR,
  RHODODENDRON_OLD_STEM_COLOR,
  RHODODENDRON_PRESET_COLOR_ANCHORS,
  RHODODENDRON_STAMEN_COLOR,
  RHODODENDRON_TWIG_COLOR,
} from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronMaterials';
import { RHODODENDRON_FLOWER_CARD_W_MID as RHODODENDRON_FLOWER_CARD_W_MID_FROM_GEOMETRY } from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronGeometry';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float rhoLeafAlpha(');
const flowerAlphaOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float rhoFlowerAlpha(');
const siteOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'vec4 rhoFSite(');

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
 *  花卡宽 = 几何单源 0.0475〔合并对账①——单叶卡归一坐标零 ASP 项，合并对账④
 *  消解——旧花卡家族 ASP 1/0.85 随位点阵废止移除〕） */
const FLOWER_V_TO_S_GLSL = 0.33898; // fmt(1/2.95) 五位截断——GLSL 实际字面量
const FLOWER_V_CENTER = 4.475; // (3.0 + 5.95) / 2 卡心 v
const HASH_SCATTER = 4093.7; // s_c 散列预处理系数
const CARD_W_MID = RHODODENDRON_FLOWER_CARD_W_MID;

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
 * 互生单叶卡 SDF JS 镜像（与 RHO_LEAF_SDF / _MID / _LOW 逐式对应）：r =
 * aLeafRand 逐叶（= 逐卡）常值；(u, v) = 卡 uv（u ∈ [0,1] 卡内横向空间坐标 /
 * v ∈ [0,2.97] 归一 t = v/2.97 叶基 0 → 叶尖 1）；variant = 'high'（全形）/
 * 'mid'（去睫状版）/ 'low'（椭圆版）。
 */
function rhododendronLeafAlphaJS(r: number, u: number, v: number, variant: 'high' | 'mid' | 'low' = 'high'): {
  a: number; hw: number; pw: number; env: number; serr: number; h: number;
} {
  const s = u - 0.5;
  const t = clamp(v / 2.97, 0.001, 0.999);
  const h = fract(Math.sin(r * 87.3 + 27.7) * 43758.5453);
  const pw = 1.06 + 0.3 * fract(h * 6.17);
  const eb = 0.9 - 0.12 * fract(h * 8.37);
  const hw = 0.46 + 0.03 * fract(h * 4.31);
  let env: number;
  let serr = 0;
  if (variant === 'low') {
    env = hw * Math.sin(Math.PI * t); // 椭圆包络
  } else {
    env = hw * Math.pow(Math.sin(Math.PI * Math.pow(t, pw)), mix(eb, 1.32, smoothstepJS(0.3, 0.94, t)));
    if (variant === 'high') {
      const tph = fract(h * 2.11);
      const tooth = Math.pow(0.5 + 0.5 * Math.cos(t * 45.87 - tph * 6.28318), 1.8);
      const gate = smoothstepJS(0.12, 0.3, t) * (1 - smoothstepJS(0.84, 0.95, t));
      serr = (tooth - 0.5) * hw * 0.14 * gate;
    }
  }
  const edge = env + serr - Math.abs(s);
  const a = clamp(edge / 0.016 + 0.5, 0, 1);
  return { a, hw, pw, env, serr, h };
}

/**
 * 朵级合瓣漏斗花卡 JS 镜像（与 RHO_FLOWER_ALPHA 逐式对应）：ph = 卡心横向锚
 * s_c（T014.10R Step 3b-2——signed 实数）；(s, t) = 方案 A 重建横向量 + 原始
 * 域 v；r 形参保留但不再消费（谱偏置随位点阵废止换散列源——签名稳定调用面不变）。
 */
function rhododendronFlowerJS(ph: number, s: number, t: number, _r: number): {
  a: number; d: number; rb: number; kf: number; budR: number; budOn: number; rad: number; ring: number;
  pet: number; rip: number; flk: number; cen: number; dot: number; present: number; c5: number; rot: number;
  fvar: number; bx: number; by: number;
} {
  // 卡心锚定展开（与 RHO_FLOWER_SITE 镜像同式——T014.10R Step 3b-2：位点阵废止）
  const hm = fract(ph * HASH_SCATTER); // 散列预处理（s_c signed → [0,1) 变奏源）
  const present = 1; // 株级花人口归 3a 挂点路由——卡级缺席语义废止（Step 3b-2）
  const bx = s - ph;
  const by = (t - FLOWER_V_CENTER) * FLOWER_V_TO_S_GLSL;
  const d = Math.hypot(bx, by);
  const rb = 0.44 + 0.04 * fract(hm * 6.37);
  const budOn = fract(hm * 5.17) < 0.14 ? 1 : 0;
  const budR = rb * (0.34 + 0.06 * fract(hm * 9.17));
  const rot = fract(hm * 7.93) * 6.28318;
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
  const kf = 0.4 + 0.06 * fract(hm * 8.19);
  const rad = rb * (kf + (0.94 - kf) * Math.pow(Math.max(pet, 0), 0.6));
  const rip = 8 * pet * pet - 8 * pet + 1; // cos10θ
  const rr = d / rb;
  const ring = smoothstepJS(0.16, 0.26, rr) * (1 - smoothstepJS(0.5, 0.64, rr));
  const cen = ring * (0.35 + 0.65 * (1 - pet)) * present * (1 - budOn);
  const dot = Math.pow(Math.max(rip, 0), 3) * cen;
  const flk = Math.pow(clamp(by / Math.max(d, 0.0001), 0, 1), 2) * Math.pow(Math.max(pet, 0), 0.5)
    * smoothstepJS(0.44, 0.54, rr) * (1 - smoothstepJS(0.78, 0.9, rr)) * present * (1 - budOn);
  const fvar = present * clamp(0.58 + (fract(hm * 4.71) - 0.5) * 0.72 + (fract(hm * 6.31) - 0.5) * 0.36, 0, 1); // 谱位（朵 hash 双通道——与 GLSL 逐式；Step 3b-2 卡偏置通道换散列源）
  const discO = -1 + present * (1 - budOn) * (rad - d + 1);
  const discB = -1 + present * budOn * (budR - d + 1);
  const a = clamp(Math.max(discO, discB) / 0.03 + 0.5, 0, 1);
  return { a, d, rb, kf, budR, budOn, rad, ring, pet, rip, flk, cen, dot, present, c5, rot, fvar, bx, by };
}

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createRhododendronCanopyMaterial()),
      track(createRhododendronCanopyMaterial('high', 'foliage')),
      track(createRhododendronBarkMaterial()),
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
    const canopy = track(createRhododendronCanopyMaterial());
    const bark = track(createRhododendronBarkMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；1.5m 灌木档整丛摆 + 快颤两档 uv.y 域 3.0 卡种路由）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const canopy = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 117.373'); // 整丛摆个体相位 hash（常数 117.373——与实现逐字一致，防笔误双保险）
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 91.119'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('1.5m 灌木档整丛摆（摆幅 0.021——rosa 同档同值：小体量 0.020 < 0.021 < 中大 0.024，「分枝多而纤细」不开新值记档；频率 1.33）+ 树高锚 1.50m profile 域中值同源（×0.66667——合并对账③：slot-0 heightDomain [1.44, 0.12] 中值直读）', () => {
    const canopy = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('rhoWindH * rhoWindH * 0.021 * sin(uTime * 1.33'); // 摆幅 0.021 灌木 1.5m 档 / 频率 1.33
    expect(canopy.vertexShader).toContain(`position.y * ${fmtT(1 / 1.5)}`); // /1.50m profile 域中值锚
    expect(fmtT(1 / 1.5)).toBe('0.66667'); // 锚倒数五位截断
    expect(1.44 + 0.12 / 2).toBeCloseTo(1.5, 6); // profile 域中值直读对账
    expect(0.021).toBeGreaterThan(0.02); // > 小体量灌木档（nandina/euonymus 1.4m）
    expect(0.021).toBeLessThan(0.024); // < 中大灌木档（hibiscus 2.6m）
  });

  it('卡级快颤两档（**卡种域路由 uv.y 阈值 3.0**——冻结 v 契约消费）：花卡 = 高频低幅快颤档 17–25 rad/s × ≤3.0mm（纸质漏斗瓣——hibiscus/rosa 花卡先例 + **aBend 契约实值**）/ 单叶卡 = 中频中幅档 12–17 rad/s × ≤4.6mm（0.03–0.05m 互生单叶小卡惯量档——euonymus 小叶卡同档同值）', () => {
    const canopy = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float rhoIsFlower = step(3.0, uv.y);'); // 卡种域开关（v 契约阈值 3.0 消费）
    expect(canopy.vertexShader).toContain('float rhoFlutterAmp = mix(0.0046, 0.0030, rhoIsFlower);'); // 幅值两档
    expect(canopy.vertexShader).toContain('mix(12.0 + 5.0 * rhoFlutterPhase, 17.0 + 8.0 * rhoFlutterPhase, rhoIsFlower)'); // 频率两档 12–17 / 17–25
    expect(canopy.vertexShader).toContain('float rhoFlutter = aBend * rhoFlutterAmp * sin(uTime * rhoFlutterW'); // aBend 权重（花卡契约实值）
    expect(0.0046).toBeGreaterThan(0.003); // 单叶卡摆幅 > 花卡（轻质纸瓣收幅）
    expect(17.0).toBeGreaterThan(12.0); // 花卡频率下限 > 单叶卡（轻质快颤）
    expect(0.0046).toBeLessThan(0.0075); // < nandina 大平展卡
  });

  it('整丛摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createRhododendronBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'rhoWindH * rhoWindH * 0.021 * sin(uTime * 1.33';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档两卡同源：canopy 两卡各三档 + bark 三档顶点 GLSL 与 High 逐字一致（档间/卡间风相位一致 = 身份一致）+ foliage 零重建链', () => {
    const defaultHigh = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createRhododendronBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createRhododendronCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader)
        .toBe(defaultHigh.vertexShader);
      expect(assemble(track(createRhododendronCanopyMaterial(level, 'foliage')), THREE.ShaderLib.physical).vertexShader)
        .toBe(assemble(track(createRhododendronCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).vertexShader);
      expect(assemble(track(createRhododendronBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    const foliageHigh = assemble(track(createRhododendronCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliageHigh.vertexShader).not.toContain('vCardNrm'); // foliage 零重建链（default 多花卡横向重建 varying——差仅在重建接线）
    expect(assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical).vertexShader).toContain('vCardNrm = normal;');
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createRhododendronCanopyMaterial()),
      track(createRhododendronCanopyMaterial('high', 'foliage')),
      track(createRhododendronBarkMaterial()),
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
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；皮 FrontSide 闭合实体；**RHODODENDRON_FLOWER_CARD_W_MID 几何单源对账**（materials 再导出 === rhododendronGeometry 派生 0.0475 = 花径域 [3.5,6]cm 中值——合并对账①收口，禁双写）', () => {
    const canopy = track(createRhododendronCanopyMaterial());
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createRhododendronBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
    expect(RHODODENDRON_FLOWER_CARD_W_MID).toBe(RHODODENDRON_FLOWER_CARD_W_MID_FROM_GEOMETRY); // 单源：materials 再导出 === 几何导出
    expect(RHODODENDRON_FLOWER_CARD_W_MID).toBe((0.035 + 0.06) / 2); // 几何派生式（FLOWER_CARD_W_MIN 0.035 + SPAN 0.025 上界 0.06 的中值）
    expect(RHODODENDRON_FLOWER_CARD_W_MID).toBe(0.0475);
    expect(RHODODENDRON_FLOWER_CARD_W_MID).toBeGreaterThan(0.035); // 花卡宽域带内锁
    expect(RHODODENDRON_FLOWER_CARD_W_MID).toBeLessThan(0.06);
  });

  it('**两卡种 uv 契约分立**：单叶卡 u = 卡内横向空间坐标（s = u−0.5 叶中脉居中——族级契约 + v/2.97 叶基 0 → 叶尖 1 归一〔3a 单叶卡契约：1 卡 = 1 叶、卡幅即叶幅——SDF 归一坐标零 ASP 项，合并对账④消解〕；**SDF 零方案 A 零世界投影零 cross 零 atan**）+ **花卡 u = 卡心横向锚 s_c（T014.10R Step 3b-2 语义升级——rhoFPh = vUv.x，单朵卡心锚定位点阵废止）**+ 方案 A 横向重建仅 default 编译（foliage 零重建链）+ ×ASP2 各向同性折算（花卡名义折算 1/2.95——位点阵家族冻结比 1/0.85 废止）', () => {
    const def = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('rhoLeafAlpha(vUv, vLeafRand'); // 单叶卡直通（u = 卡内空间坐标 / vLeafRand = 逐叶 hash 源）
    expect(def.fragmentShader).toContain('float rhoS = rhoUv.x - 0.5;'); // 叶中脉居中（族级契约）
    expect(def.fragmentShader).toContain('float rhoT = clamp(rhoUv.y / 2.97, 0.001, 0.999);'); // 叶基 0 → 叶尖 1 归一（3a 单叶卡契约）
    const leafSdf = leafSdfOf(def.fragmentShader);
    expect(leafSdf).not.toContain('vTreePos'); // 单叶卡 SDF 零世界投影（非周期单叶图案禁相位契约——014.1 修复轮教训嵌入）
    expect(leafSdf).not.toContain('vCardNrm');
    expect(leafSdf).not.toContain('cross(');
    expect(leafSdf).not.toContain('atan('); // 单叶 |s| 对称包络免极坐标（全资产零 atan）
    expect(def.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // default 双域分支（盛花身份卡）
    expect(def.fragmentShader).toContain('float rhoFPh = rhoFUv.x;'); // 花卡 u = 卡心横向锚（Step 3b-2 语义升级——signed 实数）
    expect(def.fragmentShader).toContain('normalize(cross(vec3(0.0, 1.0, 0.0), rhoFWNrm))'); // 方案 A 横向重建（保留——卡心处 s = s_c 精确的重建前提）
    expect(def.fragmentShader).toContain(`dot(rhoFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), rhoFWNrm))) / ${fmtT(CARD_W_MID)}`); // 归一分母单源 = RHODODENDRON_FLOWER_CARD_W_MID
    expect(def.fragmentShader).toContain(`rhoFSite(rhoFS, rhoFT, rhoFPh`);
    const site = siteOf(def.fragmentShader);
    expect(site).toContain('return vec4(rhoFS - rhoFPh, (rhoFT - 4.475) * 0.33898, rhoFHm, 1.0);'); // 单朵卡心锚定：bx = s − s_c / by = (t − 卡心 v)·ASP2 / present 恒 1
    expect(site).toContain('rhoFHm = fract(rhoFPh * 4093.7);'); // 散列预处理 hash 源（s_c signed 实数）
    expect(site).not.toContain('rhoFSigT'); // 位点阵折叠废止（T014.10R Step 3b-2）
    expect(site).not.toContain('rhoFKy'); // 行折叠废止
    expect(site).not.toContain('287.9'); // 逐行/逐点 sin-hash 链废止
    expect(def.fragmentShader).toContain('varying vec3 vCardNrm;'); // 重建 varying 仅 default 编译
    const foliage = assemble(track(createRhododendronCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).not.toContain('rhoFSpread'); // foliage 无花卡代码（花域分支不编译——材质键控兜底）
    expect(foliage.fragmentShader).not.toContain('vCardNrm'); // 零重建链
    expect(foliage.fragmentShader).not.toContain('if (vUv.y >= 3.0)'); // foliage 无域分支
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **三路域路由**（v<3.0 单叶卡 / v∈[3,6) 花卡 SIMPLE / v≥6.0 皮实心）+ 实心守卫（域 + rand 双守卫）+ vLeafRand/vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const material = track(createRhododendronCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBe(0.5);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('if (rhoUv.y < 3.0) {'); // 单叶卡域（第一路）
    expect(shader.fragmentShader).toContain('} else if (rhoUv.y < 6.0) {'); // 花卡域（第二路）+ 皮实心（守卫初值方向）
    expect(shader.fragmentShader).toContain('float rhoD = 1.0;'); // 守卫初值（X4000 口径——v≥6.0 皮组域 → 实心）
    expect(shader.fragmentShader).toContain('step(0.0001, rhoRand)'); // rand 守卫（叶卡域原式——叶卡 rand ∈ [0,1)；皮组 aLeafRand 恒 0 与 v 域双保险）
    expect(shader.fragmentShader).toContain('step(0.0001, abs(rhoRand))'); // 花卡域 abs 判零（T014.10R Step 3b-2：花卡 rand = 卡心横向锚 s_c signed 实数——皮组 ≡0 双守卫语义保持，负锚卡不误判实心）
    expect(shader.fragmentShader).toContain('rhoLeafAlpha(vec2(rhoUv.x, rhoUv.y), rhoRand'); // 单叶卡深度同 hash 源
    expect(shader.fragmentShader).toContain('rhoFlowerAlpha(vec2(rhoUv.x, rhoUv.y), rhoFSpread(vTreePos, vCardNrm), rhoRand'); // 花卡深度（方案 A 同式同名）
    expect(shader.fragmentShader).toContain('varying float vLeafRand;'); // SDF 输入面 = 卡 uv + vLeafRand（表面/深度同名同值）
    expect(shader.fragmentShader).toContain('varying vec3 vTreePos;');
    expect(shader.fragmentShader).toContain('varying vec3 vCardNrm;');
    expect(shader.vertexShader).toContain('vLeafRand = aLeafRand;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
  });

  it('单一来源：rhoLeafAlpha 表面/深度函数全文逐字相等（High 全形 / Mid 去睫状 / Low 椭圆三变体档内同步）+ **SDF 跨两 preset 逐字恒同**（叶色两卡同源——观花身份资产叶身份跨卡恒定，测试锁）+ 花卡 alpha High ≠ SIMPLE（default Mid = SIMPLE = 深度三档）+ 朵位点阵核跨表面/深度同源', () => {
    const defaultHigh = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createRhododendronCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(leafSdfOf(defaultHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // High 同源
    for (const level of ['mid', 'low'] as const) {
      const surface = assemble(track(createRhododendronCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depth = assemble(track(createRhododendronCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depth.fragmentShader)); // Mid/Low 档内同源
    }
    expect(leafSdfOf(assemble(track(createRhododendronCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(defaultHigh.fragmentShader)); // 两变体互异（去睫状）
    expect(leafSdfOf(assemble(track(createRhododendronCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(assemble(track(createRhododendronCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader)); // 三变体互异（椭圆）
    const foliageHigh = assemble(track(createRhododendronCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(leafSdfOf(foliageHigh.fragmentShader)).toBe(leafSdfOf(defaultHigh.fragmentShader)); // 两卡叶 SDF 恒同（叶色两卡同源冻结）
    const defaultMid = assemble(track(createRhododendronCanopyMaterial('mid')), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(defaultHigh.fragmentShader)).not.toBe(flowerAlphaOf(defaultMid.fragmentShader)); // 漏斗五裂场只在 High
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthShader = assemble(track(createRhododendronCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(flowerAlphaOf(depthShader.fragmentShader)).toBe(flowerAlphaOf(defaultMid.fragmentShader)); // 深度花卡 SIMPLE 三档同体（影 pass 不吃裂片账）
    }
    expect(siteOf(defaultHigh.fragmentShader)).toBe(siteOf(assemble(track(createRhododendronCanopyDepthMaterial()), THREE.ShaderLib.depth).fragmentShader)); // 朵位点阵核跨表面/深度同源
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射值域链：花域 **0.20 纸质瓣带独立值**（rosa 0.19 纸质瓣 < 0.20 < 薄革质 0.24——漏斗薄瓣微厚于月季）/ 叶域 **0.24 革质-纸质中间值**（camphor 0.22 革质带 < 0.24 < rosa 0.27 草本半光泽——「革质-纸质中间档 + 糙伏毛」）；default 花叶双分支 / foliage 叶域 only；Low 去透光', () => {
    const def = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(def.fragmentShader).toContain('directionalLights[0]');
    expect(def.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
    expect(def.fragmentShader).toContain('rhoCardAlpha * 0.20'); // 花域纸质瓣透
    expect(def.fragmentShader).toContain('rhoCardAlpha * 0.24'); // 叶域革质-纸质中间
    expect(count(def.fragmentShader, 'outgoingLight +=')).toBe(2); // 花叶双分支（default 盛花双域）
    expect(0.19).toBeLessThan(0.2); // 值域链（rosa 纸质瓣 < 本例漏斗薄瓣）
    expect(0.2).toBeLessThan(0.24); // < 薄革质带
    expect(0.22).toBeLessThan(0.24); // 革质带（camphor）< 叶域革质-纸质中间值
    expect(0.24).toBeLessThan(0.27); // < rosa 草本半光泽
    expect(def.fragmentShader).toContain('vec3(0.50, 0.85, 0.35)'); // 绿黄透光色
    expect(def.fragmentShader).toContain('vec3(1.00, 0.85, 0.82)'); // 暖红白透光色（漏斗薄瓣逆光）
    const foliage = assemble(track(createRhododendronCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(count(foliage.fragmentShader, 'outgoingLight +=')).toBe(1); // foliage 叶域 only
    expect(foliage.fragmentShader).not.toContain('vec3(1.00, 0.85, 0.82)'); // 零花域透光色（暖红白——花分支不编译；0.20 字面与叶 shade 地板系数共用不作判据）
    const low = assemble(track(createRhododendronCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
  });
});

describe('互生单叶卡 SDF——3a 单叶卡契约（1 卡 = 1 叶；椭圆-倒披针 + 短渐尖第四位 + 睫状最弱载波）', () => {
  it('结构字面量：叶基 0 → 叶尖 1 归一（v/2.97）+ 逐叶 hash（sin(r·87.3+27.7)——单叶卡逐叶 = 逐卡）+ 楔形基 0.90–0.78 + **先端短渐尖 apex 1.32**（谱系第四位）+ 峰半宽 0.46–0.49 近满卡宽（卡幅即叶幅——零 ASP 项）+ **睫状细齿载波（45.87 ≈ 2π·7.3 pow1.8 + 0.14×半宽系数 + 两端渐隐门控）** + |s| 对称单叶轮廓 + 坡宽 0.016', () => {
    const { fragmentShader } = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('float rhoS = rhoUv.x - 0.5;'); // 中脉居中
    expect(sdf).toContain('float rhoT = clamp(rhoUv.y / 2.97, 0.001, 0.999);'); // 叶基→叶尖归一
    expect(sdf).toContain('float rhoH = fract(sin(rhoR * 87.3 + 27.7) * 43758.5453);'); // 逐叶 hash
    expect(sdf).toContain('float rhoPw = mix(1.06, 1.36, fract(rhoH * 6.17));'); // 椭圆↔倒披针峰位指数
    expect(sdf).toContain('float rhoEb = mix(0.90, 0.78, fract(rhoH * 8.37));'); // 楔形基
    expect(sdf).toContain('float rhoHw = 0.46 + 0.03 * fract(rhoH * 4.31);'); // 峰半宽近满卡宽
    expect(sdf).toContain('mix(rhoEb, 1.32, smoothstep(0.30, 0.94, rhoT))'); // 短渐尖先端 apex 1.32
    expect(sdf).toContain('pow(0.5 + 0.5 * cos(rhoT * 45.87 - rhoTph * 6.28318), 1.8)'); // 睫状载波（7.3 齿/侧 pow1.8）
    expect(sdf).toContain('float rhoSerr = (rhoTooth - 0.5) * rhoHw * 0.14 * rhoGate;'); // 峰幅 ≤0.07×半宽（0.14 系数半幅）
    expect(sdf).toContain('float rhoGate = smoothstep(0.12, 0.30, rhoT) * (1.0 - smoothstep(0.84, 0.95, rhoT));'); // 齿布两端渐隐
    expect(sdf).toContain('float rhoEdge = rhoEnv + rhoSerr - abs(rhoS);'); // |s| 对称单叶轮廓
    expect(sdf).toContain('return clamp(rhoEdge / 0.016 + 0.5, 0.0, 1.0);'); // 坡宽 0.016（小卡 AA）
  });

  it('**齿载波不串种 + 睫状最弱档位序**（本例 45.87 ≈ 2π·7.3 不与族先例撞号——代码面全列 absence）+ 峰幅 0.07×半宽（弱于 rosa 0.13 一档、弱于 euonymus 0.18 两档——「微反卷具细齿」远读全缘弱表达）+ pow1.8 钝细齿', () => {
    const { fragmentShader } = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical);
    // 注释剥除后比对（GLSL 行内注释含先例载波数值的记档引用——代码面零碰撞才是断言语义）
    const code = fragmentShader.split('\n').map((l) => l.replace(/\/\/.*$/, '')).join('\n');
    for (const gone of ['65.97', '69.12', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27', '37.70', '31.42', '34.56', '40.84', '53.41', '43.98', '21.36', '42.73', '68.49']) {
      expect(code, `本例代码面不应含他资产齿/裂/波/脉载波 ${gone}`).not.toContain(gone);
    }
    expect(45.87 / 6.28318).toBeCloseTo(7.3, 2); // 7.3 齿/侧
    expect(0.5 * 0.14).toBeCloseTo(0.07, 6); // 峰幅 ≤0.07×半宽（族内最弱睫状档）
    expect(0.5 * 0.14).toBeLessThan(0.13); // < rosa 锐齿 0.13×半宽 一档
    expect(0.5 * 0.14).toBeLessThan(0.18); // < euonymus 钝齿 0.18×半宽
    expect(1.8).toBeGreaterThan(1.6); // pow 差分（钝细睫状——弱于 euonymus pow1.6 的锐度）
  });

  it('**包络数值断言**：峰位带 [0.52, 0.60] 中位偏上（椭圆-倒披针——「卵形、卵状椭圆形至倒披针形」最宽处高于中点）+ **先端短渐尖 apex 1.32 谱系第四位**（euonymus 钝圆 0.62 < pittosporum 微凹带 < 本例 1.32 < rosa 长渐尖 1.55）+ 峰半宽 0.46–0.49 近满卡宽（卡幅即叶幅——真叶幅宽带由 3a 卡宽域承载）', () => {
    const peakOf = (pw: number): number => Math.pow(0.5, 1 / pw);
    expect(peakOf(1.06)).toBeGreaterThan(0.5); // 峰位带下沿（> 0.5 中点——椭圆最宽处中位）
    expect(peakOf(1.06)).toBeLessThan(0.53);
    expect(peakOf(1.36)).toBeGreaterThan(0.55); // 峰位带上沿（倒披针最宽处明显偏上）
    expect(peakOf(1.36)).toBeLessThan(0.62);
    expect(0.62).toBeLessThan(1.32); // 钝圆（euonymus）< 短渐尖
    expect(1.32).toBeLessThan(1.55); // 短渐尖 < 长渐尖（rosa）
    expect(0.46).toBeGreaterThan(0.4); // 峰半宽下沿（卡幅即叶幅——非小帧）
    expect(0.49).toBeLessThan(0.5); // 上沿（AA 余量不越卡界）
  });

  it('JS 镜像：**中脉连续**（s=0 处 alpha ≥ 0.5 全 t ∈ [0.05, 0.95]——单叶通贯）+ 卡窗填充带 + 逐叶变奏有效（不同 hash 卡布局差 > 2%）+ 睫状载波近零面积账（High − Mid < 0.06）+ 峰半宽带 [0.46, 0.49] 可达', () => {
    // ① 中脉连续（s=0 处叶身通贯——两端 0.05/0.95 内）
    for (let j = 0; j < 200; j++) {
      expect(rhododendronLeafAlphaJS(0.37, 0.5, (0.05 + (j / 199) * 0.9) * 2.97).a, `中脉连续 t=${(0.05 + (j / 199) * 0.9).toFixed(3)}`).toBeGreaterThanOrEqual(0.5);
    }
    // ② 卡窗填充带（单叶近满卡幅）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 90; i++) {
        for (let j = 0; j < 260; j++) {
          tot++;
          if (rhododendronLeafAlphaJS(r, (i + 0.5) / 90, ((j + 0.5) / 260) * 2.97).a >= 0.5) fill++;
        }
      }
      expect(fill / tot, `r=${r} 填充带下沿`).toBeGreaterThan(0.4);
      expect(fill / tot, `r=${r} 填充带上沿`).toBeLessThan(0.8);
    }
    // ③ 逐叶变奏有效（不同 hash 卡阈值化布局差）
    const rA = 0.11;
    const rB = 0.62;
    expect(rhododendronLeafAlphaJS(rA, 0.5, 1.5).h).not.toBe(rhododendronLeafAlphaJS(rB, 0.5, 1.5).h);
    let diffSum = 0;
    let diffN = 0;
    for (let i = 0; i < 40; i++) {
      for (let j = 0; j < 40; j++) {
        const u = i / 39;
        const v = 0.1 + (j / 39) * 0.8 * 2.97;
        diffSum += Math.abs((rhododendronLeafAlphaJS(rA, u, v).a >= 0.5 ? 1 : 0) - (rhododendronLeafAlphaJS(rB, u, v).a >= 0.5 ? 1 : 0));
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.02); // 逐叶 hash 变奏（峰位/半宽/睫相位）有效
    // ④ 睫状载波近零面积账（High − Mid——亚像素弱表达）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      let d = 0;
      let tot = 0;
      for (let i = 0; i < 60; i++) {
        for (let j = 0; j < 160; j++) {
          tot++;
          d += Math.abs((rhododendronLeafAlphaJS(r, (i + 0.5) / 60, ((j + 0.5) / 160) * 2.97, 'high').a >= 0.5 ? 1 : 0)
            - (rhododendronLeafAlphaJS(r, (i + 0.5) / 60, ((j + 0.5) / 160) * 2.97, 'mid').a >= 0.5 ? 1 : 0));
        }
      }
      expect(d / tot, `r=${r} 睫状近零面积账`).toBeLessThan(0.06);
    }
    // ⑤ 峰半宽带可达
    let hwMin = 1;
    let hwMax = 0;
    for (let i = 0; i < 2000; i++) {
      const { hw } = rhododendronLeafAlphaJS(fract(i * 0.754877), 0.5, 1.5);
      hwMin = Math.min(hwMin, hw);
      hwMax = Math.max(hwMax, hw);
    }
    expect(hwMin).toBeGreaterThanOrEqual(0.46);
    expect(hwMax).toBeLessThanOrEqual(0.49);
    expect(hwMax).toBeGreaterThan(0.485); // 带内两端可达
  });

  it('**档间序（三变体差分）**：Mid 去睫状版（细齿亚像素非身份承重——包络剪影保留）/ Low 椭圆版（去峰位/短渐尖塑形——远距单叶剪影）+ 填充序（Low ≥ Mid——包络退化回填）', () => {
    const high = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical);
    const mid = assemble(track(createRhododendronCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createRhododendronCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('rhoTooth'); // Mid 去睫状载波
    expect(leafSdfOf(mid.fragmentShader)).toContain('rhoPw'); // Mid 包络塑形保留（倒披针剪影）
    expect(leafSdfOf(low.fragmentShader)).not.toContain('rhoPw'); // Low 去峰位塑形（椭圆版）
    expect(leafSdfOf(low.fragmentShader)).not.toContain('rhoTooth');
    expect(leafSdfOf(low.fragmentShader)).toContain('rhoH'); // 逐叶 hash Low 保留（变奏通道）
    const fillOf = (variant: 'high' | 'mid' | 'low', r: number): number => {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 80; i++) {
        for (let j = 0; j < 220; j++) {
          tot++;
          if (rhododendronLeafAlphaJS(r, (i + 0.5) / 80, ((j + 0.5) / 220) * 2.97, variant).a >= 0.5) fill++;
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

  it('叶色面：**下面淡灰绿 presence**（gl_FrontFacing 背面 tint——「两面被平伏刚毛、下面较密」直句）+ 背面糙度 +0.08 全档保留 + **中脉弱亮 0.16**（侧脉不显 absence——弱于 rosa 羽状脉一档）+ **微反卷缘暗带 High only**（lw [0.82,0.97]）+ roughness **0.58 糙伏毛哑光端**（革质光亮带 0.44–0.48 < 0.58）+ 丛内自遮蔽（冠基 0.24m——1.5m 锚等比）', () => {
    const shader = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('mix(vec3(1.09, 1.11, 1.05), vec3(1.0), float(gl_FrontFacing))'); // 下面淡灰绿 tint（两面糙伏毛 presence）
    expect(shader.fragmentShader).toContain('rhoVMid * 0.16'); // 中脉弱亮（0.16——弱一档）
    expect(shader.fragmentShader).toContain('float rhoRim = smoothstep(0.82, 0.97, rhoLw);'); // 微反卷缘带
    expect(shader.fragmentShader).toContain('clamp((vTreePos.y - 0.24) / 0.90, 0.0, 1.0)'); // 丛内自遮蔽（冠基 0.24m 占位——1.5m 锚等比）
    const canopy = track(createRhododendronCanopyMaterial());
    expect(canopy.roughness).toBe(0.58); // 糙伏毛哑光端
    expect(0.48).toBeLessThan(0.58); // 革质光亮带上沿 < 糙伏毛哑光端（「革质-纸质中间 + 两面糙伏毛」上抬）
    // 两面糙度差全档保留（含 foliage Mid/Low——直句承重不随档去）
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        expect(assemble(track(createRhododendronCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, `${level}:${preset ?? 'default'} 背面糙度差保留`).toContain('(1.0 - float(gl_FrontFacing)) * 0.08');
      }
    }
    // 中脉/反卷缘带 High only（近景弱表达位随档去）
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createRhododendronCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader, `${level} 中脉随档去`).not.toContain('rhoVMid');
      expect(assemble(track(createRhododendronCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader, `${level} 反卷缘带随档去`).not.toContain('rhoRim');
    }
  });
});

describe('朵级合瓣漏斗花卡 SDF——族内首例合瓣构型（融合环 + 蕊环 10 药点 + 上瓣深红斑 + 四端点谱鲜红主导）', () => {
  it('结构字面量：**朵位卡心锚定（T014.10R Step 3b-2——位点阵废止）**（bx = s − s_c + by = (t − 4.475)·ASP2 名义折算 1/2.95 + hash 源 = fract(s_c·4093.7) 散列 + present 恒 1〔株级花人口归 3a 挂点路由〕）+ **cos5θ 正确链 z→z²→z⁴→z⁵ 字面**（rhoFZ2/rhoFZ4/rhoFRe5——禁 Re(z³) 缺陷式）+ **合瓣融合环 rhoFKf 0.40–0.46**（管部收缩）+ 倒卵裂片 pow0.60 峰 0.94 + **蕊环带 [0.16,0.64] + cos10θ 恒等式 8P²−8P+1 pow3 + 瓣谷富集** + **上瓣斑域（上扇区 pow2 + 径向中带 [0.54,0.78] + 裂片域 pow0.5）** + 蕾子域 14% + 四端点谱三段链 + 喉部深化折入 tint + 坡宽 0.03', () => {
    const { fragmentShader } = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical);
    const site = siteOf(fragmentShader);
    expect(site).toContain('rhoFHm = fract(rhoFPh * 4093.7);'); // 散列预处理（s_c signed → [0,1) 变奏源）
    expect(site).toContain('return vec4(rhoFS - rhoFPh, (rhoFT - 4.475) * 0.33898, rhoFHm, 1.0);'); // 卡心锚定三件 + present 恒 1
    expect(site).not.toContain('rhoFSigT'); // 位点阵废止（行距键控 absence）
    expect(site).not.toContain('sin(rhoFKy'); // 逐行 sin-hash 链废止
    const flower = flowerAlphaOf(fragmentShader);
    // 正确链（z² → z⁴ → Re(z⁵)——viburnum/micromalus 修正链字面）
    expect(flower).toContain('vec2 rhoFZ2 = vec2(rhoFZ.x * rhoFZ.x - rhoFZ.y * rhoFZ.y, 2.0 * rhoFZ.x * rhoFZ.y);');
    expect(flower).toContain('vec2 rhoFZ4 = vec2(rhoFZ2.x * rhoFZ2.x - rhoFZ2.y * rhoFZ2.y, 2.0 * rhoFZ2.x * rhoFZ2.y);');
    expect(flower).toContain('float rhoFRe5 = rhoFZ4.x * rhoFZ.x - rhoFZ4.y * rhoFZ.y;'); // Re(z⁵)——正确链终点
    expect(flower).not.toContain('rhoFRe3'); // 无 z³ 缺陷式命名位
    expect(flower).toContain('float rhoFC5 = rhoFRe5 / (rhoFR2 * rhoFR2 * sqrt(rhoFR2));'); // cos5θ（0 除守卫）
    // 合瓣管部收缩 + 端部 5 裂展开
    expect(flower).toContain('float rhoFKf = 0.40 + 0.06 * fract(rhoFSi.z * 8.19);'); // 融合环 0.40–0.46
    expect(flower).toContain('float rhoFRad = rhoFRb * (rhoFKf + (0.94 - rhoFKf) * pow(rhoFPet, 0.60));'); // 倒卵裂片场（峰 0.94 Rb 端圆）
    // 蕊环 10 药点
    expect(flower).toContain('float rhoFRip = 8.0 * rhoFPet * rhoFPet - 8.0 * rhoFPet + 1.0;'); // cos10θ 恒等式
    expect(flower).toContain('float rhoFRing = smoothstep(0.16, 0.26, rhoFRr) * (1.0 - smoothstep(0.50, 0.64, rhoFRr));'); // 蕊环带
    expect(flower).toContain('rhoFCen = rhoFRing * (0.35 + 0.65 * (1.0 - rhoFPet))'); // 瓣谷富集（外伸弯曲读向）
    expect(flower).toContain('rhoFDot = pow(max(rhoFRip, 0.0), 3.0) * rhoFCen;'); // 药点 pow3 锐化（10 点环）
    // 上瓣深红斑域
    expect(flower).toContain('float rhoFUp = pow(clamp(rhoFBp.y / max(rhoFD, 0.0001), 0.0, 1.0), 2.0);'); // 角向上一扇区（卡上向半域）
    expect(flower).toContain('smoothstep(0.44, 0.54, rhoFRr) * (1.0 - smoothstep(0.78, 0.90, rhoFRr))'); // 径向中带门控
    // 蕾子域
    expect(flower).toContain('float rhoFBudOn = step(fract(rhoFSi.z * 5.17), 0.14);'); // 蕾→开 hash 子域
    expect(flower).toContain('float rhoFRb = 0.44 + 0.04 * fract(rhoFSi.z * 6.37);'); // 朵半径（真比例直绘带）
    // 喉部深化折入 tint
    expect(flower).toContain('rhoFTint *= 1.0 - rhoFThroat * 0.45;');
    expect(fragmentShader).toContain('smoothstep(0.08, 0.34, rhoFVar)'); // 四端点谱段 1（粉白↔玫红）
    expect(fragmentShader).toContain('smoothstep(0.80, 0.96, rhoFVar)'); // 段 2（鲜红↔深红）
    expect(fragmentShader).toContain('smoothstep(0.36, 0.68, rhoFVar)'); // 段间（红带门）
    expect(fragmentShader).toContain('vec2 rhoFCell = floor(vUv * vec2(24.0, 9.5));'); // speckle grid hash（~2mm 网格）
    expect(fragmentShader).toContain('float rhoFSpeck = step(0.62, rhoFHk) * (1.0 - smoothstep(0.22, 0.50, length(rhoFFr)));'); // speckle 锐点
    expect(flower).toContain('return clamp(max(rhoFDiscO, rhoFDiscB) / 0.03 + 0.5, 0.0, 1.0);'); // 坡宽 0.03（朵缘级）
  });

  it('**合瓣融合环数值断言（管部收缩）**：sinus 半径 = kF·Rb ∈ [0.40, 0.46] Rb（**中心融合盘无切穿**——任意采样 alpha ≥ 0.5 @ d ≤ 0.39 Rb）+ kF < hibiscus 离瓣谷 0.48（合瓣谷更浅端）+ 5 弧调制（0.70 Rb 圈 rad 场跨越 = 5——端部 5 裂展开）+ 峰 0.94 Rb 端圆（pow0.60 平展）', () => {
    let checked = 0;
    for (let i = 0; i < 1500 && checked < 90; i++) {
      const ph = fract(i * 0.754877);
      const t = 3.05 + fract(i * 0.381966) * 2.8;
      const r = fract(i * 0.61803);
      const res = rhododendronFlowerJS(ph, 0, t, r);
      if (res.present !== 1 || res.budOn === 1) continue;
      checked++;
      expect(res.kf).toBeGreaterThanOrEqual(0.4); // 融合环带
      expect(res.kf).toBeLessThanOrEqual(0.46);
      expect(res.kf).toBeLessThan(0.48); // < hibiscus 离瓣谷（合瓣融合——谷更浅）
      expect(res.rad / res.rb).toBeLessThanOrEqual(0.9401); // 峰 0.94 Rb
      expect(res.rad / res.rb).toBeGreaterThanOrEqual(res.kf - 0.001); // 谷 = 融合环
      // 中心融合盘无切穿：朵心精确位（同格心）alpha ≥ 0.5 + rad/rb 全角下限 ≥ 0.39（> kF 下限 0.40 的谷底——瓣间谷不切穿融合盘）
      const cx = 0 - res.bx; // 朵心 s 坐标（同格采样点回推）
      const ct = t - res.by / FLOWER_V_TO_S_GLSL; // 朵心 t 坐标
      expect(rhododendronFlowerJS(ph, cx, ct, r).a, `flower#${i} 朵心`).toBeGreaterThanOrEqual(0.5);
      let minRel = 2;
      let trans = 0;
      let prevAbove: boolean | null = null;
      for (let k = 0; k < 1440; k++) {
        const ang = (k / 1440) * 6.28318;
        const rad = 0.2; // 采样圈半径（s 单位——0.70 Rb 圈 ≈ 0.32；取朵内安全圈 0.2 < Rb 下界 0.44）
        const at = rhododendronFlowerJS(ph, cx + Math.cos(ang) * rad, ct + Math.sin(ang) * rad / FLOWER_V_TO_S_GLSL, r);
        minRel = Math.min(minRel, at.rad / at.rb);
        const above = at.rad > 0.7 * at.rb;
        if (prevAbove !== null && above !== prevAbove) trans++;
        prevAbove = above;
      }
      expect(minRel, `flower#${i} 融合盘无切穿（rad/rb 全角下限）`).toBeGreaterThanOrEqual(0.39);
      expect(trans / 2, `flower#${i} 5 裂弧`).toBe(5);
    }
    expect(checked).toBeGreaterThanOrEqual(90); // 采样到位
  });

  it('**蕊环 10 药点数值断言**：dot 场角向 10 弧（rr = 0.34 环带圈）+ 环带 [0.16, 0.64] 内 dot > 0 / 环外 dot = 0', () => {
    let checked = 0;
    for (let i = 0; i < 1200 && checked < 60; i++) {
      const ph = fract(i * 0.754877);
      const t = 3.05 + fract(i * 0.381966) * 2.8;
      const r = fract(i * 0.61803);
      const res = rhododendronFlowerJS(ph, 0, t, r);
      if (res.present !== 1 || res.budOn === 1) continue;
      checked++;
      // 10 弧计数（rr = 0.34 环带圈上 dot 场跨越——朵心相对采样：cx/ct 朵心回推，朵内偏移 < Rb 下界 0.44）
      const cx = 0 - res.bx;
      const ct = t - res.by / FLOWER_V_TO_S_GLSL;
      let trans = 0;
      let prevAbove: boolean | null = null;
      let firstAbove: boolean | null = null;
      for (let k = 0; k < 1440; k++) {
        const ang = (k / 1440) * 6.28318;
        const rr = 0.34;
        const at = rhododendronFlowerJS(ph, cx + Math.cos(ang) * rr * res.rb, ct + Math.sin(ang) * rr * res.rb / FLOWER_V_TO_S_GLSL, r);
        const above = at.dot > 0.02;
        if (prevAbove !== null && above !== prevAbove) trans++;
        if (k === 0) firstAbove = above;
        prevAbove = above;
      }
      if (firstAbove !== null && prevAbove !== firstAbove) trans++; // 闭环回绕跨越（θ=2π→0 边）
      expect(trans / 2, `flower#${i} 蕊环 10 药点`).toBe(10);
      // 环带内 dot > 0（rr = 0.34 圈角向扫 max——单点可落药点谷）/ 环外（rr = 0.75）dot 恒 0（ring 掩码零）
      let innerMax = 0;
      for (let k = 0; k < 24; k++) {
        const ang = (k / 24) * 6.28318;
        const at = rhododendronFlowerJS(ph, cx + Math.cos(ang) * 0.34 * res.rb, ct + Math.sin(ang) * 0.34 * res.rb / FLOWER_V_TO_S_GLSL, r);
        innerMax = Math.max(innerMax, at.dot);
      }
      expect(innerMax, `flower#${i} 环带内药点在场`).toBeGreaterThan(0);
      const outer = rhododendronFlowerJS(ph, cx + 0.75 * res.rb, ct, r);
      expect(outer.dot).toBe(0);
    }
    expect(checked).toBeGreaterThanOrEqual(60);
  });

  it('**上瓣深红斑域数值断言**：下半域 flk = 0（角向上一扇区——卡上向）+ 上半中带 flk > 0 采样存在 + 斑域不越缘（rr ≥ 0.90 → flk = 0）', () => {
    let upperHit = 0;
    for (let i = 0; i < 2000 && upperHit < 200; i++) {
      const ph = fract(i * 0.754877);
      const t = 3.05 + fract(i * 0.381966) * 2.8;
      const r = fract(i * 0.61803);
      const res = rhododendronFlowerJS(ph, 0, t, r);
      if (res.present !== 1 || res.budOn === 1) continue;
      // 朵心相对采样（Step 3b-2 ASP2 折算——纵向偏移以等效卡宽单位换算：旧 v 单位偏移 × 1/0.85 的几何位置逐位保持）
      const cx = 0 - res.bx;
      const ct = t - res.by / FLOWER_V_TO_S_GLSL;
      // 下半点（朵心下偏 0.47 卡宽单位——rr ≈ 0.87 径向带外 + 下半域）：flk = 0
      const below = rhododendronFlowerJS(ph, cx + 0.05, ct - 0.47 / FLOWER_V_TO_S_GLSL, r);
      if (below.present === 1 && below.budOn === 0 && below.d > 0.6 * below.rb) {
        expect(below.flk, `flower#${i} 下半无斑`).toBe(0);
        expect(below.by, `flower#${i} 下半点局部 y < 0`).toBeLessThan(0);
      }
      // 上半中带点（朵心上偏 0.41 卡宽单位——rr ≈ 0.76 径向中带核内）：flk > 0 采样存在
      const above = rhododendronFlowerJS(ph, cx, ct + 0.41 / FLOWER_V_TO_S_GLSL, r);
      if (above.present === 1 && above.budOn === 0 && above.flk > 0) upperHit++;
      // 缘外无斑（朵心横偏 0.42——rr ≈ 0.91 带外）
      const rim = rhododendronFlowerJS(ph, cx + 0.42, ct, r);
      if (rim.present === 1 && rim.budOn === 0 && rim.d > 0.85 * rim.rb) expect(rim.flk, `flower#${i} 斑域不越缘`).toBe(0);
    }
    expect(upperHit).toBeGreaterThanOrEqual(50); // 上半中带斑域采样到位
  });

  it('**真比例直绘 + cos5θ 数值恒等 + 蕾子域**：2·Rb ∈ [0.88, 0.96] 卡宽（真比例第三例——物理花径 ≈ 4.2–4.6cm @几何卡宽中值 ⊂ 3.5–6cm 带）+ 镜像 c5 = cos(5(θ−rot)) 精确（正确链代数恒等）+ 蕾比例 ≈14%（13–16%）+ 蕾盘 < 开朵（budR < rad）+ 蕊色 GLSL 值锚 = **ANCHORS.stamen 单源**（暖褐药色端——丝亮/药深双端 GLSL 派生）', () => {
    const { fragmentShader } = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain(`rhoFCol = mix(rhoFCol, ${v3T(RHODODENDRON_STAMEN_COLOR)} * mix(vec3(1.26, 1.22, 1.20), vec3(0.78, 0.72, 0.70), rhoFDot), rhoFCen * 0.80);`); // 蕊环（丝亮端 → 药深端——ANCHORS.stamen 暖褐药色）
    let checked = 0;
    let buds = 0;
    const N = 8000;
    for (let i = 0; i < N; i++) {
      const ph = fract(i * 0.754877);
      const t = 3.05 + fract(i * 0.381966) * 2.8;
      const r = fract(i * 0.61803);
      const res = rhododendronFlowerJS(ph, 0, t, r);
      if (res.present !== 1) continue;
      checked++;
      if (res.budOn === 1) {
        buds++;
        expect(res.budR).toBeLessThan(res.rad); // 蕾盘小于开朵
      } else {
        expect(2 * res.rb).toBeGreaterThanOrEqual(0.88); // 真比例直绘带
        expect(2 * res.rb).toBeLessThanOrEqual(0.96);
        expect(2 * res.rb * CARD_W_MID).toBeGreaterThanOrEqual(0.035); // 物理花径 @几何卡宽中值 ⊂ 3.5–6cm 带
        expect(2 * res.rb * CARD_W_MID).toBeLessThanOrEqual(0.06);
      }
    }
    expect(checked).toBeGreaterThanOrEqual(4000); // 采样到位
    expect(buds / checked).toBeGreaterThan(0.115); // 蕾比例 ≈14%（名义 0.14 + sin-hash 拟均匀偏差带）
    expect(buds / checked).toBeLessThan(0.185);
    // cos5θ 数值验证（正确链代数恒等——朵内各向同性坐标真极角下 c5 = cos(5(θ − rot))；错链如 Re(z³) 即失配）
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * 6.28318;
      const res = rhododendronFlowerJS(0.37, Math.cos(ang) * 0.18, 3.05 + Math.sin(ang) * 0.18, 0.5);
      if (res.d < 1e-4) continue;
      expect(res.c5).toBeCloseTo(Math.cos(5 * (Math.atan2(res.by, res.bx) - res.rot)), 4);
    }
  });

  it('**花色统计谱四端点 JS 镜像**（鲜红主「映山红」/ 深红 / 玫红 / 粉白稀）：红带 [0.36,0.80) 主导 ≈60–70% + 深红端 ≈12–22% + 玫红 ≈10–20% + 粉白稀端 < 4%（Step 3b-2 卡偏置通道换散列源后带内维持——实测红 ≈61% / 深红 ≈17% / 玫 ≈21% / 粉白 ≈1.3%）+ 朵 hash 双通道变奏有效（±0.36 跨幅）+ 谱位中心 0.58（GLSL 字面一致）', () => {
    const { fragmentShader } = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(fragmentShader)).toContain('rhoFVar = rhoFSi.w * clamp(0.58 + (fract(rhoFSi.z * 4.71) - 0.5) * 0.72 + (fract(rhoFSi.z * 6.31) - 0.5) * 0.36, 0.0, 1.0);'); // 谱位式（中心 0.58 红带主位；双通道均散列 hash 源——s_c 直入小系数链分布质量不足）
    let red = 0;
    let dark = 0;
    let rose = 0;
    let pink = 0;
    const N = 40000;
    for (let i = 0; i < N; i++) {
      const hm = fract(i * 0.754877);
      const w = clamp(0.58 + (fract(hm * 4.71) - 0.5) * 0.72 + (fract(hm * 6.31) - 0.5) * 0.36, 0, 1);
      if (w < 0.08) pink++;
      else if (w < 0.36) rose++;
      else if (w < 0.8) red++;
      else dark++;
    }
    expect(red / N, '红带主导 ≈61%').toBeGreaterThan(0.6);
    expect(red / N).toBeLessThan(0.7);
    expect(dark / N, '深红端 ≈17%').toBeGreaterThan(0.12);
    expect(dark / N).toBeLessThan(0.22);
    expect(rose / N, '玫红 ≈21%').toBeGreaterThan(0.1);
    expect(rose / N).toBeLessThan(0.24); // 名义 ≈20.7% + 拟随机采样相关偏差带
    expect(pink / N, '粉白稀端 ≈1.3%').toBeLessThan(0.04);
    // 朵 hash 双通道（同源不同系数）下谱位变奏跨幅
    let minW = 1;
    let maxW = 0;
    for (let i = 0; i < 4000; i++) {
      const hm = fract(i * 0.61803);
      const w = clamp(0.58 + (fract(hm * 4.71) - 0.5) * 0.72 + (fract(hm * 6.31) - 0.5) * 0.36, 0, 1);
      minW = Math.min(minW, w);
      maxW = Math.max(maxW, w);
    }
    expect(maxW - minW).toBeGreaterThan(0.36); // 朵级谱位变奏有效
  });

  it('**absence 锁**：瓣基无眼（vs hibiscus f. amplissimus——本种无直句）+ 花萼绿筒/花梗带不建 + 无重瓣内轮层命名位 + 蕊环为环带型非蕊柱（vs hibiscus 合生柱）', () => {
    const { fragmentShader } = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('rhoFEye'); // 无瓣基眼命名位
    expect(fragmentShader).not.toContain('magenta');
    for (const gone of ['rhoFCalyx', 'rhoFPedicel', 'rhoFSepal', 'rhoFColumn', 'rhoFInr']) {
      expect(fragmentShader, `absence：不应含 ${gone}`).not.toContain(gone);
    }
    expect(fragmentShader).not.toContain('cos(25.0'); // 无 cerasifera 波缘重瓣载波
  });

  it('花域 SIMPLE 降档（Mid/Low：五裂场随档去——盘级 alpha Rb·0.88 + **盘级深喉**〔红盘深喉中距色征〕+ **盘级上域深化**〔上瓣斑残读〕+ 谱位统计）+ 纸质微哑 roughness 0.66 域覆写（default 三档）+ 透光色暖红白', () => {
    const mid = assemble(track(createRhododendronCanopyMaterial('mid')), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(mid.fragmentShader)).not.toContain('rhoFC5'); // 五裂场随档去
    expect(flowerAlphaOf(mid.fragmentShader)).toContain('rhoFDiscR'); // 盘级 alpha
    expect(flowerAlphaOf(mid.fragmentShader)).toContain('smoothstep(0.10, 0.20, rhoFDr)'); // 盘级深喉门控面
    expect(flowerAlphaOf(mid.fragmentShader)).toContain('rhoFUp'); // 盘级上域深化（上瓣斑残读）
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createRhododendronCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader, `default:${level} 纸质微哑`).toContain('roughnessFactor = 0.66;');
    }
    expect(0.66).toBeGreaterThan(0.58); // 微哑于叶面糙伏毛端之上（薄瓣漫射）
    expect(assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('vec3(1.00, 0.85, 0.82)'); // 暖红白透光色
  });
});

describe('色锚单源（冻结接口——RHODODENDRON_PRESET_COLOR_ANCHORS **profile 单源** rhododendronShapeProfile〔合并对账② 收口——材质 re-export 消费〕；谱四端点 + 蕊环药色端 + 叶绿 + 枝龄两段 + 冠色双键）', () => {
  it('常量 ↔ ANCHORS 表双源恒等（DAG 契约锁——单侧改值即红）+ 冻结字面（叶 0x335c46 / 鲜红 0xd0342a / 深红 0x9c1f2e / 玫红 0xc75b78 / 粉白 0xf2dee3 / 蕊药色 0xa06a4e / twig 0x7a5138 / oldStem 0x857a58）+ 叶绿独立取值（同绿对教训 vs 族先例逐位）+ 轴值断言（鲜红端 R−G 高饱和暖红 / 深红端暗端 / 玫红端 / 粉白端近白 / 蕊药色暖褐 / 嫩枝棕褐 R>G>B / 老枝灰黄低饱和）', () => {
    expect(RHODODENDRON_LEAF_CARD_COLOR).toBe(0x335c46);
    expect(RHODODENDRON_FLOWER_RED_COLOR).toBe(0xd0342a);
    expect(RHODODENDRON_FLOWER_DARK_COLOR).toBe(0x9c1f2e);
    expect(RHODODENDRON_FLOWER_ROSE_COLOR).toBe(0xc75b78);
    expect(RHODODENDRON_FLOWER_BLUSH_COLOR).toBe(0xf2dee3);
    expect(RHODODENDRON_STAMEN_COLOR).toBe(0xa06a4e);
    expect(RHODODENDRON_TWIG_COLOR).toBe(0x7a5138);
    expect(RHODODENDRON_OLD_STEM_COLOR).toBe(0x857a58);
    // 常量 ↔ ANCHORS 表恒等
    expect(RHODODENDRON_LEAF_CARD_COLOR).toBe(RHODODENDRON_PRESET_COLOR_ANCHORS.leaf);
    expect(RHODODENDRON_FLOWER_RED_COLOR).toBe(RHODODENDRON_PRESET_COLOR_ANCHORS.flowerRed);
    expect(RHODODENDRON_FLOWER_DARK_COLOR).toBe(RHODODENDRON_PRESET_COLOR_ANCHORS.flowerDark);
    expect(RHODODENDRON_FLOWER_ROSE_COLOR).toBe(RHODODENDRON_PRESET_COLOR_ANCHORS.flowerRose);
    expect(RHODODENDRON_FLOWER_BLUSH_COLOR).toBe(RHODODENDRON_PRESET_COLOR_ANCHORS.flowerBlush);
    expect(RHODODENDRON_STAMEN_COLOR).toBe(RHODODENDRON_PRESET_COLOR_ANCHORS.stamen);
    expect(RHODODENDRON_TWIG_COLOR).toBe(RHODODENDRON_PRESET_COLOR_ANCHORS.twig);
    expect(RHODODENDRON_OLD_STEM_COLOR).toBe(RHODODENDRON_PRESET_COLOR_ANCHORS.oldStem);
    expect(RHODODENDRON_PRESET_COLOR_ANCHORS.crownBlossom).toBeDefined(); // 冠色双键在位（3c 消费面）
    expect(RHODODENDRON_PRESET_COLOR_ANCHORS.crownFoliage).toBeDefined();
    // 叶绿独立取值（同绿对教训——vs 族先例逐位不等）
    for (const other of [0x356844, 0x31623e, 0x38683a, 0x2e5e40, 0x2c5a4c, 0x3a6344, 0x2f5a37]) {
      expect(RHODODENDRON_LEAF_CARD_COLOR).not.toBe(other);
    }
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const [lr, lg] = rgb(RHODODENDRON_LEAF_CARD_COLOR);
    expect(lg - lr).toBe(41); // 上面暗绿（G−R 暗绿主锚）
    const [rr, rg] = rgb(RHODODENDRON_FLOWER_RED_COLOR);
    expect(rr - rg).toBe(156); // 鲜红端高饱和暖红（「映山红」主读向）
    expect(rr).toBeGreaterThan(200);
    const [dr, dg] = rgb(RHODODENDRON_FLOWER_DARK_COLOR);
    expect(dr).toBeLessThanOrEqual(160); // 深红端暗端
    expect(dr - dg).toBeGreaterThan(80);
    const [vr, vg] = rgb(RHODODENDRON_FLOWER_ROSE_COLOR);
    expect(vr - vg).toBeGreaterThan(100); // 玫红端
    const [pr2, pg2] = rgb(RHODODENDRON_FLOWER_BLUSH_COLOR);
    expect(pr2).toBeGreaterThan(235); // 粉白端近白
    expect(Math.abs(pr2 - pg2)).toBeLessThanOrEqual(20);
    const [sr, sg, sb] = rgb(RHODODENDRON_STAMEN_COLOR);
    expect(sr).toBeGreaterThan(sg); // 蕊药色暖褐（R>G>B）
    expect(sg).toBeGreaterThan(sb);
    expect(sr - sg).toBe(54);
    const [tr, tg, tb] = rgb(RHODODENDRON_TWIG_COLOR);
    expect(tr).toBeGreaterThan(tg); // 嫩枝棕褐 R>G>B（亮棕褐毛端）
    expect(tg).toBeGreaterThan(tb);
    expect(tr - tg).toBe(41);
    const [orr, org2, ob] = rgb(RHODODENDRON_OLD_STEM_COLOR);
    expect(orr - org2).toBe(11); // 老枝灰黄低饱和（R>G>B 微暖灰黄）
    expect(org2).toBeGreaterThan(ob);
  });

  it('GLSL 线性字面 ↔ 锚逐位对应：default 花四端点 + 蕊药色 + 叶绿全在位 + **foliage 零花锚**（花域分支不编译——测试锁）+ 皮两段双色 + **crownBlossom/crownFoliage 零 GLSL 消费**（3c 冠色行消费面）+ 构造色（canopy default=鲜红主读向 / foliage=叶绿 / bark=oldStem 灰黄）', () => {
    const def = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain(v3T(RHODODENDRON_FLOWER_BLUSH_COLOR)); // 四端点谱
    expect(def.fragmentShader).toContain(v3T(RHODODENDRON_FLOWER_ROSE_COLOR));
    expect(def.fragmentShader).toContain(v3T(RHODODENDRON_FLOWER_RED_COLOR));
    expect(def.fragmentShader).toContain(v3T(RHODODENDRON_FLOWER_DARK_COLOR));
    expect(def.fragmentShader).toContain(v3T(RHODODENDRON_STAMEN_COLOR)); // 蕊环药色
    expect(def.fragmentShader).toContain(v3T(RHODODENDRON_LEAF_CARD_COLOR)); // 叶暗绿（default 叶分支同源）
    const foliage = assemble(track(createRhododendronCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).toContain(v3T(RHODODENDRON_LEAF_CARD_COLOR)); // 叶绿恒在
    for (const anchor of [RHODODENDRON_FLOWER_BLUSH_COLOR, RHODODENDRON_FLOWER_ROSE_COLOR, RHODODENDRON_FLOWER_RED_COLOR, RHODODENDRON_FLOWER_DARK_COLOR, RHODODENDRON_STAMEN_COLOR]) {
      expect(foliage.fragmentShader, `foliage 零花锚 ${anchor.toString(16)}`).not.toContain(v3T(anchor)); // foliage 零花锚（花域分支不编译）
    }
    const bark = assemble(track(createRhododendronBarkMaterial()), THREE.ShaderLib.physical);
    expect(bark.fragmentShader).toContain(v3T(RHODODENDRON_OLD_STEM_COLOR)); // 枝龄两段（GLSL 绝对赋色）
    expect(bark.fragmentShader).toContain(v3T(RHODODENDRON_TWIG_COLOR));
    expect(track(createRhododendronCanopyMaterial()).color.getHex()).toBe(RHODODENDRON_FLOWER_RED_COLOR); // default 构造色 = 鲜红主读向（记账位）
    expect(track(createRhododendronCanopyMaterial('high', 'foliage')).color.getHex()).toBe(RHODODENDRON_LEAF_CARD_COLOR); // foliage 构造色 = 叶暗绿
    expect(track(createRhododendronBarkMaterial()).color.getHex()).toBe(RHODODENDRON_OLD_STEM_COLOR); // 皮构造色 = 老灰黄锚（记账位）
    expect(def.fragmentShader).not.toContain(v3T(RHODODENDRON_PRESET_COLOR_ANCHORS.crownBlossom)); // 冠色双键归 3c（本文件零花色 GLSL 消费）
    expect(def.fragmentShader).not.toContain(v3T(RHODODENDRON_PRESET_COLOR_ANCHORS.crownFoliage));
  });
});

describe('皮——枝龄 v 域两段门控第七式（老灰黄 ↔ 嫩棕褐——vs rosa 三段式少一段；不立皮语言号第八例 + 老枝纵裂 Single-source 不进核心面）', () => {
  it('两段门控（阈值 **6.42/6.58 中带过渡〔中点 6.5〕**——3a 冻结编码 v = 6.0 + ageNorm·0.97 单调可分）+ 两段色 GLSL 混合链（oldStem→twig）+ **两段色端 JS 镜像经 ANCHORS 表**（段中点色 = ANCHORS 端点色精确——THREE.Color 线性同构）+ roughness 0.68 毛面哑光端 + 无 roughness 注入', () => {
    const { fragmentShader } = assemble(track(createRhododendronBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float rhoTwigG = smoothstep(6.42, 6.58, vUv.y);'); // 两段门控
    expect((6.42 + 6.58) / 2).toBeCloseTo(6.5, 6); // 中点对账
    expect(fragmentShader).toContain(`vec3 rhoBarkMul = mix(${v3T(RHODODENDRON_OLD_STEM_COLOR)}, ${v3T(RHODODENDRON_TWIG_COLOR)}, rhoTwigG);`); // 老灰黄 → 嫩棕褐
    expect(fragmentShader).not.toContain('roughnessFactor ='); // 无 roughness 注入（底参承载）
    const bark = track(createRhododendronBarkMaterial());
    expect(bark.roughness).toBe(0.68); // 毛面哑光端（幼枝密被糙伏毛承载）
    expect(bark.metalness).toBe(0);
    expect(0.68).toBeGreaterThan(0.66); // > rosa/euonymus 0.66 平滑/Unknown 端（毛面哑光差分记档）
    // 两段色端 JS 镜像（ANCHORS 表 → THREE.Color 线性——与 GLSL v3() 同构）
    const lin = (hex: number): [number, number, number] => {
      const c = new THREE.Color(hex);
      return [c.r, c.g, c.b];
    };
    const segAt = (v: number): [number, number, number] => {
      const o = lin(RHODODENDRON_OLD_STEM_COLOR);
      const w = lin(RHODODENDRON_TWIG_COLOR);
      const g = smoothstepJS(6.42, 6.58, v);
      return [0, 1, 2].map((i) => mix(o[i]!, w[i]!, g)) as [number, number, number];
    };
    const oldSeg = segAt(6.2); // v∈[6.0,6.5) 老灰黄段（g=0）
    const twigSeg = segAt(6.8); // v∈[6.5,6.97] 嫩棕褐段（g=1）
    const [oLr, oLg, oLb] = lin(RHODODENDRON_OLD_STEM_COLOR);
    const [wLr, wLg, wLb] = lin(RHODODENDRON_TWIG_COLOR);
    expect(oldSeg[0]).toBeCloseTo(oLr, 12);
    expect(oldSeg[1]).toBeCloseTo(oLg, 12);
    expect(oldSeg[2]).toBeCloseTo(oLb, 12);
    expect(twigSeg[0]).toBeCloseTo(wLr, 12);
    expect(twigSeg[1]).toBeCloseTo(wLg, 12);
    expect(twigSeg[2]).toBeCloseTo(wLb, 12);
    // 谱系第七式差分：两段端点互异（vs rosa 三段式三端）
    expect(new Set([RHODODENDRON_OLD_STEM_COLOR, RHODODENDRON_TWIG_COLOR]).size).toBe(2);
  });

  it('absence：**老枝纵裂零色层**（Single-source [5] 不进核心面——裁定 6）+ 零皮孔/剥落/毛刺纹理/苔藓 + 平滑微变 ±4% 唯一采样面 + 基部弱暗化 High only（1.5m 锚等比带 0.10–0.60m）+ Mid 去暗化（两段保留）/ Low 零噪声两段保留', () => {
    const { fragmentShader } = assemble(track(createRhododendronBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('furrow'); // 纵裂不编造（Single-source）
    expect(fragmentShader).not.toContain('rhoFurrow');
    expect(fragmentShader).not.toContain('lenticel'); // 零皮孔
    expect(fragmentShader).not.toContain('rhoLent');
    expect(fragmentShader).not.toContain('setose'); // 毛被细纹理不建（亚像素）
    expect(fragmentShader).not.toContain('exfol'); // 剥落不编造
    expect(fragmentShader).not.toContain('Moss'); // 苔藓不做
    expect(fragmentShader).toContain('vec3(0.96 + 0.08 * rhoTone)'); // 平滑微变唯一采样面
    expect(fragmentShader).toContain('smoothstep(0.10, 0.60, vTreePos.y)'); // 基部弱暗化（多干近地带——1.5m 锚等比）
    const mid = assemble(track(createRhododendronBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('smoothstep(0.10, 0.60, vTreePos.y)'); // Mid 去基部暗化（低调项）
    const low = assemble(track(createRhododendronBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).toContain('rhoTwigG'); // Low 两段分置保留（远距剪影项——冠缘棕褐嫩枝 vs 灰黄老干）
    expect(low.fragmentShader).not.toContain('rhoTone ='); // Low 零噪声采样（色调均值化）
  });
});

describe('双卡 preset 路由（default 盛花双域 / foliage 叶域——卡序反转惯例第三例纯消费；缺省与未知 id 回退 default；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；枝干无 preset 参（枝干不随卡）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const variants = [
      track(createRhododendronCanopyMaterial()),
      track(createRhododendronCanopyMaterial('high')),
      track(createRhododendronCanopyMaterial('high', 'default')),
      track(createRhododendronCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(RHODODENDRON_FLOWER_RED_COLOR); // 回退 default（盛花鲜红主读向）
      expect(material.customProgramCacheKey()).toBe('rhododendron:canopy+dither+fat'); // Step 3b-2 花域 A2C 补偿追加
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader);
      expect(shader.fragmentShader).toBe(base.fragmentShader); // GLSL 全文一致
    }
    const keys = new Set<string>();
    for (const preset of [undefined, 'foliage'] as const) {
      keys.add(track(createRhododendronCanopyMaterial('high', preset)).customProgramCacheKey());
    }
    expect(keys.size).toBe(2); // 两卡键互异
    const barkA = track(createRhododendronBarkMaterial());
    const barkB = track(createRhododendronBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey()); // 枝干不随卡（preset 无参）
    const depthA = track(createRhododendronCanopyDepthMaterial());
    expect(depthA.customProgramCacheKey()).toBe('rhododendron:canopy-depth'); // 深度无 preset 参（不随卡分叉——冻结接口）
  });

  it('两卡 body 语义头注在位（路由可读性——canopy 注释行逐卡标注）+ foliage 叶域 GLSL 与 default 逐字同源（叶色两卡同源冻结——提取叶域段比对）', () => {
    const def = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical);
    const foliage = assemble(track(createRhododendronCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('rhododendron:canopy ——');
    expect(foliage.fragmentShader).toContain('rhododendron:canopy:foliage ——');
    // 叶域 GLSL 逐字同源锁：default 的 else 分支体 = foliage 的 body（提取比对——leafSdf 同源 + 叶色段同源）
    expect(leafSdfOf(def.fragmentShader)).toBe(leafSdfOf(foliage.fragmentShader));
    for (const seg of ['diffuseColor.rgb = ' + v3T(RHODODENDRON_LEAF_CARD_COLOR), 'vec3 rhoMul = rhoHue * rhoLuma', 'mix(vec3(1.09, 1.11, 1.05), vec3(1.0), float(gl_FrontFacing))']) {
      expect(def.fragmentShader, `default 叶域段 ${seg.slice(0, 24)}…`).toContain(seg);
      expect(foliage.fragmentShader, `foliage 叶域段 ${seg.slice(0, 24)}…`).toContain(seg);
    }
    expect(foliage.fragmentShader).not.toContain('rhoFlowerAlpha'); // 花域分支不编译锁（foliage 程序零花函数）
    expect(foliage.fragmentShader).not.toContain('rhoFSite');
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createRhododendronCanopyMaterial()), track(createRhododendronCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createRhododendronCanopyMaterial('high', 'foliage')), track(createRhododendronCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical],
      [track(createRhododendronBarkMaterial()), track(createRhododendronBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createRhododendronCanopyDepthMaterial()), track(createRhododendronCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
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
    expectKey(track(createRhododendronCanopyMaterial()), 'rhododendron:canopy+dither+fat'); // Step 3b-2 花域 A2C 补偿追加（default 三档）
    expectKey(track(createRhododendronCanopyMaterial('mid')), 'rhododendron:canopy:mid+dither+fat');
    expectKey(track(createRhododendronCanopyMaterial('low')), 'rhododendron:canopy:low+dither+fat');
    expectKey(track(createRhododendronCanopyMaterial('high', 'foliage')), 'rhododendron:canopy:foliage+dither');
    expectKey(track(createRhododendronCanopyMaterial('mid', 'foliage')), 'rhododendron:canopy:mid:foliage+dither');
    expectKey(track(createRhododendronCanopyMaterial('low', 'foliage')), 'rhododendron:canopy:low:foliage+dither');
    expectKey(track(createRhododendronBarkMaterial()), 'rhododendron:bark+dither');
    expectKey(track(createRhododendronBarkMaterial('mid')), 'rhododendron:bark:mid+dither');
    expectKey(track(createRhododendronBarkMaterial('low')), 'rhododendron:bark:low+dither');
    expectKey(track(createRhododendronCanopyDepthMaterial()), 'rhododendron:canopy-depth'); // 深度不注入 dither（T021.3 一律不注入）
    expectKey(track(createRhododendronCanopyDepthMaterial('mid')), 'rhododendron:canopy-depth:mid');
    expectKey(track(createRhododendronCanopyDepthMaterial('low')), 'rhododendron:canopy-depth:low');
    expect(keys.size).toBe(12); // 6（level×preset）+ 3 + 3 全互异
    const canopyKeys = [...keys].filter((k) => k.startsWith('rhododendron:canopy') && !k.includes('depth'));
    expect(canopyKeys.length).toBe(6); // briefing 冻结口径：level × preset = 6 键互异
  });

  it('canopy Mid/Low：叶 SDF 去睫状版/椭圆版 + 去脉/缘带/叶团（透射 Mid 保留 / Low 去）+ default 花域 SIMPLE + 域分支全档在位（材质键控兜底）+ foliage 全档 roughness 注入（两面糙度差保留——底参即终值无需跳过）', () => {
    const mid = assemble(track(createRhododendronCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createRhododendronCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('rhoTooth'); // Mid 去睫状载波
    expect(low.fragmentShader).not.toContain('rhoTooth');
    expect(leafSdfOf(low.fragmentShader)).not.toContain('rhoPw'); // Low 椭圆版
    for (const gone of ['rhoVMid', 'rhoClumpR = facVnoise']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('rhoCardAlpha * 0.24'); // Mid 透射保留（逆光绿晕中距读向）
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
    for (const level of ['mid', 'low'] as const) {
      const def = assemble(track(createRhododendronCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(def.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // default 域分支全档在位（材质键控兜底）
      expect(flowerAlphaOf(def.fragmentShader)).not.toContain('rhoFC5'); // 花域 SIMPLE 随档
      const fol = assemble(track(createRhododendronCanopyMaterial(level, 'foliage')), THREE.ShaderLib.physical);
      expect(fol.fragmentShader).toContain('roughnessFactor ='); // foliage Mid/Low 亦有 roughness 注入（两面糙度差）
    }
    expect(assemble(track(createRhododendronCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader).toContain('clamp(0.58 + (rhoClumpR - 0.5) * 0.05'); // foliage High 叶团糙度在位
  });

  it('深度分档：单叶卡 SDF 档内同步（High = 全形 / Mid = 去睫状版 / Low = 椭圆版）+ 花卡 SIMPLE 三档同体 + 皮组实心守卫三档在位 + 三档零噪声库；表面/影档内叶形一致 + uTime 桥接三档两卡不缺位', () => {
    const high = assemble(track(createRhododendronCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createRhododendronCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createRhododendronCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(leafSdfOf(high.fragmentShader)).not.toBe(leafSdfOf(mid.fragmentShader)); // High 全形 / Mid 去睫状
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(low.fragmentShader)); // Mid 去睫状 / Low 椭圆
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('rhoDepthAlpha'); // 三路域路由三档在位
      expect(flowerAlphaOf(shader.fragmentShader)).not.toContain('rhoFC5'); // 花卡 SIMPLE 三档同体
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createRhododendronCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createRhododendronCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
    }
    for (const make of [createRhododendronCanopyMaterial, createRhododendronBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    const material = track(createRhododendronCanopyMaterial('mid', 'foliage'));
    expect(materialUniformsOf(material).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createRhododendronCanopyMaterial());
    const b = track(createRhododendronCanopyMaterial());
    const barkA = track(createRhododendronBarkMaterial());
    const barkB = track(createRhododendronBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createRhododendronCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.58 糙伏毛哑光端 + 域覆写档位（default 花域 0.66 / 叶域 High 叶团糙度）', () => {
    const canopy = track(createRhododendronCanopyMaterial());
    expect(canopy.metalness).toBe(0);
    expect(canopy.roughness).toBe(0.58); // 糙伏毛哑光端
    expect(canopy.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(canopy, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('clamp(0.58 + (rhoClumpR - 0.5) * 0.05'); // High 叶域叶团糙度
    const blossom = assemble(track(createRhododendronCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('clamp(0.58 + (rhoClumpR - 0.5) * 0.05'); // foliage 叶分支同底
  });
});

describe('单入口三件套（3a asset 入口冻结消费面 buildRhododendronMaterials(level, preset) → { bark; canopy; canopyDepth }）', () => {
  it('件名契约（bark/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 枝干不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const preset of [undefined, 'foliage'] as const) {
      const bundle = buildRhododendronMaterials('high', preset);
      track(bundle.bark);
      track(bundle.canopy);
      track(bundle.canopyDepth);
      expect(bundle.bark).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
      expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
      const directBark = track(createRhododendronBarkMaterial('high'));
      expect(bundle.bark.customProgramCacheKey()).toBe(directBark.customProgramCacheKey());
      const directCanopy = track(createRhododendronCanopyMaterial('high', preset));
      expect(bundle.canopy.customProgramCacheKey()).toBe(directCanopy.customProgramCacheKey());
      const a = assemble(bundle.canopy, THREE.ShaderLib.physical);
      const b = assemble(directCanopy, THREE.ShaderLib.physical);
      expect(a.vertexShader).toBe(b.vertexShader);
      expect(a.fragmentShader).toBe(b.fragmentShader);
      const directDepth = track(createRhododendronCanopyDepthMaterial('high'));
      expect(bundle.canopyDepth.customProgramCacheKey()).toBe(directDepth.customProgramCacheKey());
    }
    // 枝干不随卡（两 preset 同键）+ 三件全 new
    const b1 = buildRhododendronMaterials();
    const b2 = buildRhododendronMaterials('high', 'foliage');
    track(b1.bark); track(b1.canopy); track(b1.canopyDepth); track(b2.bark); track(b2.canopy); track(b2.canopyDepth);
    expect(b1.bark.customProgramCacheKey()).toBe(b2.bark.customProgramCacheKey()); // 枝干不随卡
    expect(b1.canopy.customProgramCacheKey()).not.toBe(b2.canopy.customProgramCacheKey()); // 冠卡随卡分桶
    expect(b1.canopyDepth.customProgramCacheKey()).toBe(b2.canopyDepth.customProgramCacheKey()); // 深度不随卡（两卡共享深度链）
    for (const [x, y] of [[b1.bark, b2.bark], [b1.canopy, b2.canopy], [b1.canopyDepth, b2.canopyDepth]] as const) {
      expect(x).not.toBe(y); // 每次调用 new（D17）
    }
  });
});

describe('成本记账（10 万实例每像素预算：canopy High ≈8×〔叶路径——单叶包络〕/ 花路径 ≈6× / bark ≈4× / 深度 ≈5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 两卡 4 处；Mid/Low 3 处；bark High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'foliage'] as const) {
      expect(count(assemble(track(createRhododendronCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（花路径纯 ALU）
    }
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createRhododendronCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createRhododendronBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createRhododendronBarkMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createRhododendronBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createRhododendronCanopyMaterial()), track(createRhododendronBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createRhododendronCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（复数幂五裂场免 atan + 单叶 |s| 对称包络免极坐标——3a 单叶卡契约红利）', () => {
    const shaders = [
      assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createRhododendronCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createRhododendronBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createRhododendronCanopyDepthMaterial()), THREE.ShaderLib.depth),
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
    for (const make of [createRhododendronCanopyMaterial, createRhododendronBarkMaterial, createRhododendronCanopyDepthMaterial]) {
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
    const canopy = track(createRhododendronCanopyMaterial());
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
    const depth = track(createRhododendronCanopyDepthMaterial());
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
        const canopy = track(createRhododendronCanopyMaterial(level, preset)); // canopy 全档全 preset roughness 注入（两面糙度差）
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
        const canopy = track(createRhododendronCanopyMaterial(level, preset));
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
      track(createRhododendronCanopyMaterial()),
      track(createRhododendronCanopyMaterial('high', 'foliage')),
      track(createRhododendronCanopyMaterial('mid')),
      track(createRhododendronCanopyMaterial('low', 'foliage')),
      track(createRhododendronBarkMaterial()),
    ];
    for (const material of materials) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createRhododendronCanopyDepthMaterial()), THREE.ShaderLib.depth);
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

  /** guard 本体：注入段内出现的每个 rho* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\brho[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档两卡：roughnessmap 注入段消费的 rho* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 rhoClumpR；Mid/Low 无 rho* 消费亦守卫空集）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createRhododendronCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('皮三档：map 注入段 rho* 标识符顶层声明守卫（rhoTwigG/rhoBarkMul 三档恒在；rhoTone 仅 High/Mid——Low 零噪声采样设计内）+ 无 roughness 注入（absence 锁）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createRhododendronBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader).not.toContain('roughnessFactor ='); // 无注入（absence 锁）
      for (const id of ['rhoTwigG', 'rhoBarkMul']) {
        const declCount = count(shader.fragmentShader, `float ${id}`) + count(shader.fragmentShader, `vec3 ${id}`);
        expect(declCount, `bark:${level}:${id} 声明唯一`).toBe(1);
      }
      const toneCount = count(shader.fragmentShader, 'float rhoTone');
      expect(toneCount, `bark:${level} rhoTone 档位`).toBe(level === 'low' ? 0 : 1);
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 rho* 标识符（rhoBackF/rhoTransVar/rhoCardAlpha）同守——High/Mid 两卡（default 双分支透射段域门控在 if/else 内声明于 main 顶层）', () => {
    for (const level of ['high', 'mid'] as const) { // Low 无透光注入（设计内）
      for (const preset of [undefined, 'foliage'] as const) {
        const { fragmentShader } = assemble(track(createRhododendronCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchorIdx = fragmentShader.indexOf('#if NUM_DIR_LIGHTS > 0');
        expect(anchorIdx).toBeGreaterThanOrEqual(0);
        const endIdx = fragmentShader.indexOf('#include <opaque_fragment>', anchorIdx);
        expect(endIdx).toBeGreaterThan(anchorIdx);
        crossIncludeScopeGuard(fragmentShader, { start: anchorIdx, text: fragmentShader.slice(anchorIdx, endIdx) }, `trans:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('跨 include 类型守卫（011.8 同型事故——float 顶层声明 × vec3 注入块消费）：皮 rhoBarkMul 赋值右侧显式 vec3 mix / 叶侧 rhoMul 为 vec3 合法链 / rhoHue 为 vec3 声明 / 花 rhoFCol 为 vec3 声明', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const { fragmentShader } = assemble(track(createRhododendronBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(fragmentShader, `bark:${level} vec3 显式混合链`).toContain('vec3 rhoBarkMul = mix(');
      expect(fragmentShader, `bark:${level} 禁裸标量直赋 vec3`).not.toMatch(/vec3\s+rhoBarkMul\s*=\s*(?!mix\()[\w.]+\s*;/);
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const leaf = assemble(track(createRhododendronCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(leaf.fragmentShader, `leaf:${level}:${preset ?? 'default'} vec3 × float 合法链`).toContain('vec3 rhoMul = rhoHue * rhoLuma');
        expect(leaf.fragmentShader).toContain('vec3 rhoHue = mix('); // rhoHue vec3 声明（float 遮蔽形态防回归）
      }
    }
    expect(assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('vec3 rhoFCol = mix('); // 花色 vec3 声明
  });
});

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——丛静止）；材质对象兼容', () => {
    const clock = new TimeUniformService();
    clock.advance(0);
    clock.advance(500); // 0.5
    clock.freeze();
    clock.advance(2000); // 忽略
    const material = track(createRhododendronCanopyMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});

describe('T014.10R Step 3a→3b-2 花域 A2C fwidth 距离侵蚀补偿（a_symclamp 对称窗 + 窗宽钳 1——default canopy 第三层 hook 专属；gardenia Step 3a 首例的观花族铺开实施锁。红主导 albedo 对天空蓝谱结构性免疫——本资产无 warm 层）', () => {
  /** a_symclamp / original 的 JS 镜像（与 gardenia 同式——static 推演锚） */
  const sstepT = (a: number, b: number, x: number): number => {
    const t = clamp((x - a) / (b - a || 1e-12), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const symClampJS = (alpha: number, w: number): number => sstepT(0.5 - 0.5 * Math.min(w, 1), 0.5 + 0.5 * Math.min(w, 1), alpha);
  const originalJS = (alpha: number, w: number): number => sstepT(0.5, 0.5 + w, alpha);

  it('注入在位 + 域限定：default 三档 fragmentShader 含补偿块（fwidth 捕获 + min(w,1) 钳 + mix 域路由 + 对称窗分支 + 叶域原式分支 + 双 discard 分支）；default 无 alphatest_fragment 原句（include 行已被补偿块替换）；foliage/bark/深度零补偿块（rhoFw absence）且原句恰一次', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createRhododendronCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('float rhoFwRaw = fwidth(diffuseColor.a);');
      expect(frag).toContain('float rhoFwAA = min(rhoFwRaw, 1.0);'); // 窗宽钳 1（AA 带屏宽 ≤1px 物理上界）
      expect(frag).toContain('smoothstep(alphaTest - 0.5 * rhoFwAA, alphaTest + 0.5 * rhoFwAA, diffuseColor.a)'); // 花域对称窗
      expect(frag).toContain('smoothstep(alphaTest, alphaTest + rhoFwRaw, diffuseColor.a)'); // 叶域：r0.186 原式逐位（w 未钳）
      expect(frag).toContain('step(3.0, vUv.y)'); // 冻结 v 契约域路由（mix/step 非 if——quad 导数均匀控制流）
      expect(frag).toContain('if (diffuseColor.a == 0.0) discard;'); // A2C 分支 discard 原语义
      expect(frag).toContain('if (diffuseColor.a < alphaTest) discard;'); // 非 MSAA 硬阈回退分支原句
      expect(count(frag, '#include <alphatest_fragment>')).toBe(0); // include 行已被补偿块替换
    }
    for (const material of [
      track(createRhododendronCanopyMaterial('high', 'foliage')),
      track(createRhododendronCanopyMaterial('mid', 'foliage')),
      track(createRhododendronCanopyMaterial('low', 'foliage')),
      track(createRhododendronBarkMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('rhoFw'); // 非花域材质零补偿块（叶卡 AA 零影响的结构性保证）
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1); // 原句保留
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createRhododendronCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(frag).not.toContain('rhoFw'); // 深度链零补偿
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1);
    }
  });

  it('hook 顺序：补偿块先于 fade dither discardBody（两门 AND——fade append-only 锚 include 行后，补偿替换该行后 discardBody 落位其后顶层）', () => {
    const frag = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const compIdx = frag.indexOf('float rhoFwRaw = fwidth(diffuseColor.a);');
    const fadeIdx = frag.indexOf('float tfdNoise =');
    expect(compIdx).toBeGreaterThan(0);
    expect(fadeIdx).toBeGreaterThan(compIdx);
  });

  it('键纪律：default 三档键以 +dither+fat 结尾（fade 键之上 3b-2 补偿追加——配方变即键变）；foliage 键不含 +fat；补偿注入点缺失即抛（alphatest include 摘除 → 「注入点缺失」）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const key = (track(createRhododendronCanopyMaterial(level)).customProgramCacheKey as () => string)();
      expect(key.endsWith('+dither+fat')).toBe(true);
    }
    expect((track(createRhododendronCanopyMaterial('high', 'foliage')).customProgramCacheKey as () => string)()).not.toContain('+fat');
    const material = track(createRhododendronCanopyMaterial());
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

  it('深度链同步核验（零改动面记录）：深度材质零 rhoFw（影 pass 走 #else 硬阈无 fwidth 平滑无侵蚀）+ 补偿后花域颜色链 AA 中心 = alphaTest 与影链硬阈中心 0.5 一致', () => {
    const depth = track(createRhododendronCanopyDepthMaterial());
    expect(depth.alphaTest).toBe(0.5);
    const depthFrag = assemble(depth, THREE.ShaderLib.depth).fragmentShader;
    expect(depthFrag).not.toContain('rhoFw');
    expect(count(depthFrag, '#include <alphatest_fragment>')).toBe(1);
    const frag = assemble(track(createRhododendronCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(frag).toContain('smoothstep(alphaTest - 0.5 * rhoFwAA, alphaTest + 0.5 * rhoFwAA, diffuseColor.a)');
  });
});
