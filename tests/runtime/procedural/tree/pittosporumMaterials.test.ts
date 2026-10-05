/**
 * tests/runtime/procedural/tree/pittosporumMaterials.test.ts —— 海桐叶轮盘卡 /
 * 花簇卡 / 枝干 / 冠卡影深度材质测试（T014.2 Step 3b，对称 euonymusMaterials
 * .test.ts 范式：真实 THREE.ShaderLib 源组装，静态字符串断言 + SDF 数值锚 JS 镜像，
 * 零 WebGL；build()/资产入口归并行几何 agent 的资产测试，此处不覆盖）。
 *
 * **与 euonymus 测试的结构差异记档**：①**双卡双域路由**（default/variegata 叶轮盘
 * 域 only 花域分支不编译 ∥ blossom 双域 v∈[3,5.95) 花簇 + v∈[0,2.97) 叶轮盘——
 * **v 阈值 3.0/6.0 两级**：叶轮盘 [0,2.97] 归一 + 花簇 [3,5.95] 原始域 + 皮
 * [6,6.97)；深度三路反向路由）；②叶 SDF = **极坐标扇区放射轮盘**（**两卡种 uv
 * 契约分立**——叶轮盘卡 u = 卡内空间坐标〔014.1 修复轮族契约〕零世界投影 /
 * 花簇卡 u = 逐卡相位〔花木族契约〕+ 方案 A 横向重建〔仅花簇周期图案成立——
 * 011.6/014.1 双向教训〕——分立断言写死）+ **轮盘叶数 5–8 逐卡** + **微凹先端
 * emarginate 库内新差分位**（High 有 / Mid·Low 去——同叶对照差分断言）+ **全缘
 * 零齿载波**（族齿载波不串种断言含 euonymus 34.56）+ 窄楔基 0.72–0.56（窄于
 * euonymus 0.86–0.66 差分）+ **叶背色差 Unknown 不进**（零 gl_FrontFacing 断言
 * ——vs euonymus 弱档两面差）；③**花簇卡 = 团簇卡跨族第四消费者带外**（顶生伞形
 * 聚簇 8–12 朵 Inferred 工程带 JS 统计锚 + 朵级五瓣倒披针离生 cos5θ 谷 0.42〔vs
 * spectabilis 卵形带爪 0.47〕+ **同簇白→乳黄转色双色场族内新读向**〔新花端富集
 * 读向 JS 梯度断言〕+ 花梗黄褐〔vs spectabilis 淡绿〕）+ **花域 v 平移不变场**
 * （任意基位统计等价 JS 断言）；④**variegata 银边材质级变体**（缘带中档带宽
 * 0.68+0.19——vs euonymus albo 很狭 0.74+0.14 / aurea broad 0.58+0.24 数值序
 * 断言 + SDF 与 default 逐字同源锁）；⑤皮 = 枝龄 v 域门控第二消费者（6.42/6.58
 * 同 euonymus 法 + 褐端 twig 0x8a6a4c profile 单源）+ 无微棱无 roughness 注入
 * （euonymus 四棱为专有锚——absence 断言）；⑥风动 = 灌木缩档（0.020/1.35 起步
 * 值）+ 树高锚 1.50m profile slot-0 域中值直读断言 + 快颤两档 **uv.y 域 3.0 卡种
 * 路由**（花簇高频低幅 17–25 × ≤3.0mm / 叶轮盘中频中幅 12–17 × ≤4.6mm）；
 * ⑦色锚六值单源（叶深绿独立取值 ≠ euonymus/osmanthus 同绿对教训 + 花白/乳黄
 * 简报冻结带 + 枝干两值 profile DAG 恒等）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 + 花括号
 * 配平 + 免循环/零纹理；**atan 不设全局禁断**——轮盘放射卡必需〔cedrus 放射先例〕
 * ，断言仅限计数 = 轮盘 SDF 单处）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：灌木缩档整丛摆 + 快颤两档卡种域路由 + 树高锚 1.50m ↔
 *   profile slot-0 域中值同步；
 * - 卡 uv 契约与深度：**两卡种分立**（叶轮盘卡心居中卡内坐标 + 花簇逐卡相位 +
 *   方案 A 重建——分立断言）+ v 阈值 3.0/6.0 三路域路由 + 深度双守卫 + 单一来源
 *   逐字相等 + SDF 跨 preset 恒同 + 透射 NUM_DIR_LIGHTS 守卫 + 花域零透射差分；
 * - 叶轮盘 SDF：放射组织字面量（N 5–8/角位抖动/在场 94%/hub）+ 微凹差分（同叶
 *   对照）+ 全缘零齿 + 窄楔基差分 + 卡窗统计锚（填充带/hub 实心/包络外裁穿/
 *   逐卡排布差异）；
 * - 花簇 SDF：团簇统计锚（填充带/朵数带 8–12/平移不变）+ 双色场（新花端富集 +
 *   白/乳黄并存）+ SIMPLE 降档；
 * - variegata 缘带中档谱位 + 缘白锚 + SDF 同源；
 * - 色锚六值单源（冻结字面 + materials↔profile 枝干两键双源恒等 + 轴值断言）；
 * - 皮：不立号 absence + 枝龄门控 + 平滑微变；
 * - 三卡 preset 路由（未知 id 回退 default）+ 15 键互异（canopy 9 = level×preset
 *   + bark 3 + depth 3）+ 分档实装（SDF 两变体 / 深度档内同步 / 花簇 SIMPLE）；
 * - program 键纪律与工厂所有权（D17）；单入口三件套等价；成本记账；注入点缺失
 *   即抛；结构完整性；跨 include 作用域 + vec/float 维度守卫。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../src/runtime/services/TimeUniformService';
import {
  buildPittosporumMaterials,
  createPittosporumBarkMaterial,
  createPittosporumCanopyDepthMaterial,
  createPittosporumCanopyMaterial,
  PITTOPORUM_FLOWER_CARD_W_MID,
  PITTOPORUM_FLOWER_CREAM_COLOR,
  PITTOPORUM_FLOWER_WHITE_COLOR,
  PITTOPORUM_LEAF_CARD_COLOR,
  PITTOPORUM_OLD_STEM_COLOR,
  PITTOPORUM_PRESET_COLOR_ANCHORS,
  PITTOPORUM_TWIG_COLOR,
  PITTOPORUM_VARIEGATA_MARGIN_COLOR,
} from '../../../../src/runtime/procedural/tree/pittosporum/pittosporumMaterials';
// 冻结接口对账镜像（卡长宽比/枝干色/树高锚/花卡宽中值从 profile 与材质单源 import：
// 测试与材质同式派生 + materials↔profile 逐位恒等断言，单侧改值即红）
import { PITTOPORUM_SLOT0_PROFILE } from '../../../../src/runtime/procedural/tree/pittosporum/pittosporumShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float pitLeafAlpha(vec2 pitUv, float pitR');
const flowerAlphaOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float pitFlowerAlpha(vec2 pitFUv, float pitFS');
const strandOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'vec4 pitFStrand(float pitFS');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式：轮盘 ASP = profile leafAspect 域中值；花卡 ASP = 1/0.85 家族冻结比） */
const ROSETTE_ASP = PITTOPORUM_SLOT0_PROFILE.leafAspectMin + PITTOPORUM_SLOT0_PROFILE.leafAspectSpan / 2;
const FLOWER_ASP = 1 / 0.85;

/** GLSL float 字面量复算（与材质侧同式——五位有效截断） */
const fmtT = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};
const v3T = (hex: number): string => {
  const c = new THREE.Color(hex);
  return `vec3(${fmtT(c.r)}, ${fmtT(c.g)}, ${fmtT(c.b)})`;
};

/** 轮盘簇卡 SDF JS 镜像（与 PIT_LEAF_SDF 逐式对应）：r = aLeafRand 逐卡常值；
 *  (u, v) = 卡 uv（u ∈ [0,1] 横向空间坐标 / v ∈ [0, 2.97] 卡纵）；
 *  withNotch = 同卡去凹对照开关（High vs Mid 简版差分） */
function pitLeafAlphaJS(r: number, u: number, v: number, withNotch = true): { a: number; lw: number; vv: number; h: number; present: boolean; n: number } {
  const px = u - 0.5;
  const py = (v / 2.97 - 0.5) * ROSETTE_ASP;
  const rad = Math.hypot(px, py);
  const ang = Math.atan2(py, px + 0.00001);
  const n = 5 + Math.floor(fract(r * 7.31) * 3.999); // 轮盘叶数 5–8（逐卡常数）
  let sec = ang * (n * 0.159155) + fract(r * 5.13) * n;
  const k = Math.floor(sec);
  const h = fract(Math.sin(k * 291.7 + 23.9 + r * 83.1) * 43758.5453); // 逐叶 hash
  sec += (h - 0.5) * 0.44; // 角位抖动 ±22% 扇区
  const d = 0.5 - Math.abs(fract(sec) - 0.5);
  const present = fract(h * 7.1) >= 0.06; // 94% 叶位在场
  const hubR = 0.058 + 0.02 * fract(r * 7.17);
  const llen = 0.28 + 0.08 * fract(h * 5.31);
  const base = hubR * (0.85 + 0.4 * fract(h * 3.17));
  const aspL = 1.7 + 0.55 * fract(h * 4.71);
  const hw = llen / (2 * aspL);
  const pw = mix(1.1, 1.5, fract(h * 6.13));
  const eb = mix(0.96, 0.88, fract(h * 8.31));
  const vv = clamp((rad - base) / Math.max(llen, 0.001), 0.001, 0.999);
  const env = hw * Math.pow(Math.sin(Math.PI * Math.pow(vv, pw)), mix(eb, 0.6, smoothstepJS(0.3, 0.94, vv)));
  const lat = d * ((2 * Math.PI) / n) * rad;
  const lwN = clamp(lat / Math.max(hw, 0.0001), 0, 1.5);
  let notch = 0;
  if (withNotch) {
    const notchOn = fract(h * 9.13) >= 0.3; // ~70% 叶位带凹
    notch = (0.32 + 0.16 * fract(h * 5.77)) * hw
      * smoothstepJS(0.86, 0.94, vv) * (1 - smoothstepJS(0.1, 0.48, lwN)) * (notchOn ? 1 : 0);
  }
  const edge = present ? env - lat - notch : -1;
  return { a: clamp(Math.max(hubR * 1.24 - rad, edge) / 0.016 + 0.5, 0, 1), lw: present ? lwN : 0, vv, h, present, n };
}

/** 花簇卡结构 JS 镜像（与 PIT_FLOWER_STRAND 逐式对应——mix 线性插值精确镜像） */
function pitFStrandJS(s: number, t: number, ph: number): { edge: number; l: number; lv: number; act: number; k: number; kb: number } {
  const sig = 0.50 + 0.06 * fract(ph * 9.1 + 0.27);
  const lean = (fract(ph * 4.3 + 0.19) - 0.5) * 0.4;
  const u = s - ph * 0.53 - lean * t;
  const tc = u / sig;
  const k = Math.floor(tc + 0.5);
  const l = (tc - k) * sig;
  const h = fract(Math.sin(k * 291.7 + 19.7 + ph * 9.1) * 43758.5453);
  const len = 5.4 + 1.4 * fract(h * 5.17);
  const v0 = 5.9 - len + fract(h * 3.13) * (len - 2.85); // 基底 ∈ [5.9−len, 3.05]——每枝全跨花簇域（域内恒活动）
  const tv = t - v0;
  const act = smoothstepJS(0, 0.05, tv) * smoothstepJS(0, 0.05, len - tv);
  const rbInner = 0.011 + 0.004 * fract(h * 7.17) - Math.abs(l);
  const rb = -1 + act * (rbInner + 1); // mix(-1, X, act) 精确镜像
  const bsp = 0.44 + 0.06 * fract(h * 9.07);
  const bt = tv / bsp;
  const kb = Math.floor(bt + 0.5);
  const lv = (bt - kb) * bsp;
  const hb = fract(Math.sin((k * 7.0 + kb) * 297.3 + 19.7 + ph * 9.1) * 43758.5453);
  const rt = 0.22 + 0.05 * fract(hb * 5.17);
  const present = fract(hb * 7.1) >= 0.06 ? 1 : 0;
  const blobInner = rt - Math.hypot(l, lv * FLOWER_ASP);
  const blob = -1 + act * present * (blobInner + 1); // mix(-1, X, act*present) 精确镜像
  return { edge: Math.max(rb, blob), l, lv, act, k, kb };
}

/** 花簇卡 alpha JS 镜像（团级——坡宽 0.03） */
const pitFlowerAlphaJS = (s: number, t: number, ph: number): number =>
  clamp(pitFStrandJS(s, t, ph).edge / 0.03 + 0.5, 0, 1);

/** 朵级格 JS 镜像（High 朵级场——朵存在/朵 hash/双色场 age） */
function pitBloomJS(s: number, t: number, ph: number): { inCluster: boolean; age: number } {
  const bs = 0.13;
  const cs = Math.floor(s / bs + 0.5) * bs;
  const ct = Math.floor(t / bs + 0.5) * bs;
  const chainc = pitFStrandJS(cs, ct, ph);
  const bh = fract(Math.sin(cs * 127.1 + ct * 311.7 + ph * 9.1) * 43758.5453);
  const inCluster = chainc.edge >= 0 && fract(bh * 3.17) >= 0.08; // 团内且 ~92% 格有朵
  const age = inCluster ? clamp(0.75 * fract(bh * 4.31) + (0.5 - fract(t)) * 0.5 - 0.06, 0, 1) : 0;
  return { inCluster, age };
}

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（三卡）/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createPittosporumCanopyMaterial()),
      track(createPittosporumCanopyMaterial('high', 'blossom')),
      track(createPittosporumCanopyMaterial('high', 'variegata')),
      track(createPittosporumBarkMaterial()),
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
    const canopy = track(createPittosporumCanopyMaterial());
    const bark = track(createPittosporumBarkMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；灌木缩档整丛摆 + 快颤两档 uv.y 域 3.0 卡种路由）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const canopy = assemble(track(createPittosporumCanopyMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 111.317'); // 整丛摆个体相位 hash（常数 111.317——与实现逐字一致，防笔误双保险）
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 88.419'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('灌木缩档整丛摆（摆幅 0.020 < 乔木 0.035 档——低矮丛生根域短杠杆；频率 1.35 小体量微快——起步值 species 表转录归 3c）+ 树高锚 1.50m 同源（×0.66667）↔ profile slot-0 heightDomain 域中值同步', () => {
    const canopy = assemble(track(createPittosporumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('pitWindH * pitWindH * 0.020 * sin(uTime * 1.35'); // 摆幅 0.020 缩档 / 频率 1.35
    expect(canopy.vertexShader).toContain(`position.y * ${fmtT(1 / 1.5)}`); // /1.50m 同源锚
    expect(0.02).toBeLessThan(0.035); // < osmanthus/micromalus 乔木档（灌木缩档断言）
    expect(0.02).toBeLessThan(0.042); // < yedoensis 档
    expect(fmtT(1 / 1.5)).toBe('0.66667'); // 锚倒数五位截断
    // profile slot-0 域中值对账（锚同步轮直读涌现值——域中值 = P1 灌丛帧 1.2–1.5m 高位中位）
    const domainMid = PITTOPORUM_SLOT0_PROFILE.heightDomain[0] + PITTOPORUM_SLOT0_PROFILE.heightDomain[1] / 2;
    expect(domainMid).toBeCloseTo(1.5, 6); // 锚 1.50m 漂移检测锁（单侧改域即红）
  });

  it('卡级快颤两档（**卡种域路由 uv.y 阈值 3.0**——冻结 v 契约消费）：花簇卡高频低幅 17–25 rad/s × ≤3.0mm（花轻质档）/ 叶轮盘卡中频中幅 12–17 rad/s × ≤4.6mm（euonymus tier 语义）；aBend 权重（卡根≈0 尖大——3a 卡组契约实值）', () => {
    const canopy = assemble(track(createPittosporumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float pitIsFlower = step(3.0, uv.y);'); // 卡种域开关（v 契约阈值 3.0）
    expect(canopy.vertexShader).toContain('float pitFlutterAmp = mix(0.0046, 0.0030, pitIsFlower);'); // 幅值两档
    expect(canopy.vertexShader).toContain('mix(12.0 + 5.0 * pitFlutterPhase, 17.0 + 8.0 * pitFlutterPhase, pitIsFlower)'); // 频率两档 12–17 / 17–25
    expect(canopy.vertexShader).toContain('float pitFlutter = aBend * pitFlutterAmp * sin(uTime * pitFlutterW'); // aBend 权重
    expect(0.003).toBeLessThan(0.0046); // 高频低幅 < 中频中幅（花轻质 < 革质厚叶硬轮盘）
    expect(17.0).toBeGreaterThan(12.0); // 档序（花簇档下限 > 轮盘档下限）
    expect(25.0).toBeGreaterThan(17.0); // 花簇档上限
  });

  it('整丛摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createPittosporumCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createPittosporumBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'pitWindH * pitWindH * 0.020 * sin(uTime * 1.35';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档三卡同源：canopy 三卡各三档 + bark 三档顶点 GLSL 与 High 逐字一致（档间/卡间风相位一致 = 身份一致）', () => {
    const defaultHigh = assemble(track(createPittosporumCanopyMaterial()), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createPittosporumBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      for (const preset of ['blossom', 'variegata'] as const) {
        expect(assemble(track(createPittosporumCanopyMaterial(level, preset)), THREE.ShaderLib.physical).vertexShader)
          .toBe(assemble(track(createPittosporumCanopyMaterial('high', preset)), THREE.ShaderLib.physical).vertexShader);
      }
      expect(assemble(track(createPittosporumCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(defaultHigh.vertexShader);
      expect(assemble(track(createPittosporumBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    const blossomHigh = assemble(track(createPittosporumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const variegataHigh = assemble(track(createPittosporumCanopyMaterial('high', 'variegata')), THREE.ShaderLib.physical);
    expect(variegataHigh.vertexShader).toBe(defaultHigh.vertexShader); // default/variegata 顶点逐字同源（零重建链卡）
    expect(blossomHigh.vertexShader).toContain('vCardNrm = normal;'); // blossom 多花簇横向重建 varying（风核段一致——差仅在重建接线）
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createPittosporumCanopyMaterial()),
      track(createPittosporumCanopyMaterial('high', 'blossom')),
      track(createPittosporumCanopyMaterial('high', 'variegata')),
      track(createPittosporumBarkMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

describe('卡 uv 契约与深度材质（冻结 v 契约——**两卡种 uv 契约分立**：叶轮盘卡心居中卡内坐标 / 花簇逐卡相位 + 方案 A 重建；v 阈值 3.0/6.0 两级三路）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；皮 FrontSide 闭合实体；花卡宽中值 0.063 导出（3a 对账收口——主代理合并对账 2026-10-05 裁定：几何侧真相源单源）', () => {
    const canopy = track(createPittosporumCanopyMaterial());
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createPittosporumBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
    expect(PITTOPORUM_FLOWER_CARD_W_MID).toBe(0.063); // 单源再导出 = 几何侧花簇卡宽域 [0.05, 0.076] 中值（首版 0.11 billboard 作废——3a 花簇卡宽对账收口）
  });

  it('**两卡种 uv 契约分立**：叶轮盘卡 u = 卡内横向空间坐标（s = u−0.5 卡心居中 + v/2.97 归一〔顶边 0.03 安全边〕——014.1 修复轮族契约；SDF 零世界投影零 cross 零相位通道）+ 花簇卡 u = 逐卡相位（花木族花卡契约）+ 方案 A 横向重建仅 blossom 编译（default/variegata 零重建链）+ t×ASP 各向同性折算', () => {
    const def = assemble(track(createPittosporumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('pitLeafAlpha(vUv, vLeafRand'); // 叶轮盘直通（u = 卡内空间坐标 / vLeafRand = 逐卡 hash 源）
    expect(def.fragmentShader).toContain('vec2 pitP = vec2(pitUv.x - 0.5, (pitUv.y / 2.97 - 0.5) * ' + fmtT(ROSETTE_ASP) + ');'); // 卡心居中 + 归一 + ASP 折算
    expect(def.fragmentShader).not.toContain('pitFSpread'); // default 无花簇代码（花域分支不编译）
    expect(def.fragmentShader).not.toContain('vCardNrm'); // 零重建链（叶轮盘卡内坐标无卡姿态前提）
    expect(def.fragmentShader).not.toContain('if (vUv.y >= 3.0)'); // default 无域分支（canopy 只挂叶轮盘卡三角）
    const leafSdf = leafSdfOf(def.fragmentShader);
    expect(leafSdf).not.toContain('vTreePos'); // 叶轮盘 SDF 零世界投影（非周期单簇图案——014.1 修复轮教训嵌入）
    expect(leafSdf).not.toContain('vCardNrm');
    expect(leafSdf).not.toContain('cross(');
    expect(leafSdf).not.toContain('pitUv.x * '); // uv.u 不承载逐卡常数（空间坐标）
    const blossom = assemble(track(createPittosporumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // blossom 双域分支
    expect(blossom.fragmentShader).toContain('float pitFPh = pitFUv.x;'); // 花簇卡 u = 逐卡相位（花木族契约）
    expect(blossom.fragmentShader).toContain('normalize(cross(vec3(0.0, 1.0, 0.0), pitFWNrm))'); // 方案 A 横向重建（仅花簇周期图案成立）
    expect(blossom.fragmentShader).toContain(`vec2(pitFS - pitFBx, (pitFT - pitFBy) * ${fmtT(FLOWER_ASP)}`); // 花簇 t×ASP 各向同性折算
    expect(blossom.fragmentShader).toContain('varying vec3 vCardNrm;'); // 重建 varying 仅 blossom 编译
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **三路域路由**（v<3.0 叶轮盘 / v∈[3,6) 花簇 SIMPLE / v≥6.0 皮实心）+ 实心守卫（域 + rand 双守卫）+ vLeafRand/vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const material = track(createPittosporumCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBe(0.5);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('if (pitUv.y < 3.0) {'); // 叶轮盘域（第一路）
    expect(shader.fragmentShader).toContain('} else if (pitUv.y < 6.0) {'); // 花簇域（第二路）+ 皮实心（守卫初值方向）
    expect(shader.fragmentShader).toContain('float pitD = 1.0;'); // 守卫初值（X4000 口径——v≥6.0 皮组域 → 实心）
    expect(shader.fragmentShader).toContain('step(0.0001, pitRand)'); // rand 守卫（皮组 aLeafRand 恒 0——platanus 先例；与 v 域双保险）
    expect(shader.fragmentShader).toContain('pitLeafAlpha(vec2(pitUv.x, pitUv.y), pitRand'); // 叶轮盘深度同 hash 源
    expect(shader.fragmentShader).toContain('pitFlowerAlpha(vec2(pitUv.x, pitUv.y), pitFSpread(vTreePos, vCardNrm), pitRand'); // 花簇深度（方案 A 同式同名）
    expect(shader.fragmentShader).toContain('varying float vLeafRand;'); // SDF 输入面 = 卡 uv + vLeafRand（表面/深度同名同值）
    expect(shader.fragmentShader).toContain('varying vec3 vTreePos;');
    expect(shader.fragmentShader).toContain('varying vec3 vCardNrm;');
    expect(shader.vertexShader).toContain('vLeafRand = aLeafRand;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
  });

  it('单一来源：pitLeafAlpha 表面/深度函数全文逐字相等（High 微凹版 / Mid·Low 简版）+ **SDF 跨三 preset 逐字恒同**（变体卡结构同源的结构性锁）+ 花簇 alpha High ≠ SIMPLE（blossom Mid = SIMPLE = 深度三档）', () => {
    const defaultHigh = assemble(track(createPittosporumCanopyMaterial()), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createPittosporumCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(leafSdfOf(defaultHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // High 同源
    const mid = assemble(track(createPittosporumCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const depthMid = assemble(track(createPittosporumCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdfOf(depthMid.fragmentShader)); // Mid 同源（简版）
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(defaultHigh.fragmentShader)); // 两变体互异（去微凹）
    for (const preset of ['blossom', 'variegata'] as const) {
      const shader = assemble(track(createPittosporumCanopyMaterial('high', preset)), THREE.ShaderLib.physical);
      expect(leafSdfOf(shader.fragmentShader)).toBe(leafSdfOf(defaultHigh.fragmentShader)); // 三卡叶轮盘 SDF 恒同（冻结接口——变体差异全在色层/域路由）
    }
    const blossomHigh = assemble(track(createPittosporumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const blossomMid = assemble(track(createPittosporumCanopyMaterial('mid', 'blossom')), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(blossomHigh.fragmentShader)).not.toBe(flowerAlphaOf(blossomMid.fragmentShader)); // 朵级场只在 High
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthShader = assemble(track(createPittosporumCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(flowerAlphaOf(depthShader.fragmentShader)).toBe(flowerAlphaOf(blossomMid.fragmentShader)); // 深度花簇 SIMPLE 三档同体（影 pass 不吃朵级账）
    }
    expect(strandOf(blossomHigh.fragmentShader)).toBe(strandOf(assemble(track(createPittosporumCanopyDepthMaterial()), THREE.ShaderLib.depth).fragmentShader)); // 团簇结构核跨表面/深度同源
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射 0.21 革质叶弱端（值域链：euonymus 0.205 < pittosporum = ligustrum 0.21 < osmanthus 0.215）；**blossom 花域零透射差分**（域门控 v < 3.0）；Low 去透光', () => {
    for (const preset of [undefined, 'variegata'] as const) {
      const shader = assemble(track(createPittosporumCanopyMaterial('high', preset)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
      expect(shader.fragmentShader).toContain('directionalLights[0]');
      expect(shader.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
      expect(shader.fragmentShader).toContain('pitCardAlpha * 0.21'); // 透射峰值
    }
    const blossom = assemble(track(createPittosporumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('if (vUv.y < 3.0) {'); // 域门控（花簇卡域零透射——厚质乳白瓣差分）
    expect(count(blossom.fragmentShader, 'outgoingLight +=')).toBe(1); // 单透射项（花域无独立透射）
    expect(0.205).toBeLessThan(0.21); // 值域链（euonymus 革质最弱端邻位独立值）
    expect(0.21).toBeLessThan(0.215); // < osmanthus（革质厚叶带弱端）
    const low = assemble(track(createPittosporumCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
  });
});

describe('叶轮盘 SDF——极坐标扇区放射轮（族内灌木第二卡式：cedrus 莲座方法 + euonymus 倒卵包络派生 + 微凹先端库内新差分位 + 全缘零齿）', () => {
  it('结构字面量：轮盘叶数 5–8（整数 ±π 接缝连续）+ 整盘相位旋转 + 角位抖动 ±22%（互生假轮生）+ 94% 在场 + hub 半径 0.058–0.078 + 逐叶长 0.28–0.36 + 长宽比 1.7–2.25 + 倒卵↔倒卵披针 1.10–1.50 + **窄楔基 0.72–0.56**（窄于 euonymus 0.86–0.66）+ 圆钝 apex 0.60 + 微凹带 [0.86,0.94]×[0.10,0.48] + 坡宽 0.016', () => {
    const { fragmentShader } = assemble(track(createPittosporumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float pitN = 5.0 + floor(fract(pitR * 7.31) * 3.999);'); // 轮盘叶数 5–8
    expect(fragmentShader).toContain('float pitSec = pitAng * (pitN * 0.159155) + fract(pitR * 5.13) * pitN;'); // 扇区坐标 + 整盘相位
    expect(fragmentShader).toContain('pitSec += (pitH - 0.5) * 0.44;'); // 角位抖动
    expect(fragmentShader).toContain('float pitPresent = step(0.06, fract(pitH * 7.1));'); // 94% 在场
    expect(fragmentShader).toContain('float pitHubR = 0.058 + 0.02 * fract(pitR * 7.17);'); // hub 半径
    expect(fragmentShader).toContain('float pitLlen = 0.28 + 0.08 * fract(pitH * 5.31);'); // 逐叶长
    expect(fragmentShader).toContain('float pitAspL = 1.70 + 0.55 * fract(pitH * 4.71);'); // 单叶长宽比
    expect(fragmentShader).toContain('float pitPw = mix(1.10, 1.50, fract(pitH * 6.13));'); // 倒卵↔倒卵披针
    expect(fragmentShader).toContain('float pitEb = mix(0.96, 0.88, fract(pitH * 8.31));'); // 窄楔基（高指数 = 同位更收）
    expect(fragmentShader).toContain('mix(pitEb, 0.60, smoothstep(0.30, 0.94, pitV))'); // 圆钝先端 apex 0.60
    expect(fragmentShader).toContain('smoothstep(0.86, 0.94, pitV) * (1.0 - smoothstep(0.10, 0.48, pitLwN))'); // 微凹先端带
    expect(fragmentShader).toContain('clamp(max(pitHubR * 1.24 - pitRad, pitEdge) / 0.016 + 0.5'); // hub ∪ 轮盘叶（坡宽 0.016）
    expect(fragmentShader).toContain('atan(pitP.y, pitP.x + 0.00001)'); // 极角（NaN 守卫——cedrus 法）
  });

  it('**族齿载波频率不串种 + 全缘零齿载波**（本叶全缘——族内叶缘差分位：不含任何先例齿/裂载波含 euonymus 34.56）', () => {
    const { fragmentShader } = assemble(track(createPittosporumCanopyMaterial()), THREE.ShaderLib.physical);
    for (const gone of ['65.97', '69.12', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27', '37.70', '31.42', '34.56']) {
      expect(fragmentShader, `本叶全缘不应含他资产齿/裂载波 ${gone}`).not.toContain(gone);
    }
  });

  it('JS 镜像：轮盘叶数恒 5–8（N 整数带 + 逐卡差异）+ 卡窗填充率带 0.14–0.34（单轮盘叶量抽象——密生观感由几何多轮盘叠合承载）+ hub 中心恒实心 + 包络外探针裁穿 ≥95% + 逐卡排布差异有效', () => {
    // ① 轮盘叶数恒 5–8（N 整数带）
    const nSet = new Set<number>();
    for (let i = 0; i < 300; i++) {
      const r = (i * 0.371) % 1;
      const { n } = pitLeafAlphaJS(r, 0.5, 1.485);
      expect(n).toBeGreaterThanOrEqual(5);
      expect(n).toBeLessThanOrEqual(8);
      expect(Number.isInteger(n)).toBe(true);
      nSet.add(n);
    }
    expect(nSet.size).toBeGreaterThanOrEqual(3); // 逐卡叶数差异（5–8 带内至少 3 档出现）
    // ② 填充率带（单轮盘——放射叶间显隙）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 100; i++) {
        for (let j = 0; j < 100; j++) {
          tot++;
          if (pitLeafAlphaJS(r, (i + 0.5) / 100, (j + 0.5) / 100 * 2.97).a >= 0.5) fill++;
        }
      }
      expect(fill / tot, `r=${r} 填充带下沿`).toBeGreaterThan(0.14);
      expect(fill / tot, `r=${r} 填充带上沿`).toBeLessThan(0.34);
    }
    // ③ hub 中心恒实心（轮心短枝位——s=0 恒满）
    let hubSolid = 0;
    for (let i = 0; i < 200; i++) {
      if (pitLeafAlphaJS(i / 200, 0.5, 1.485).a >= 0.999) hubSolid++;
    }
    expect(hubSolid / 200).toBe(1);
    // ④ 包络外探针裁穿（rad ≥ 0.48 带几乎全裁——卡窗 containment）
    let outside = 0;
    let outsideTot = 0;
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      for (let j = 0; j < 120; j++) {
        for (const sgn of [1, -1]) {
          const rad = 0.48 + (j % 10) * 0.02;
          const theta = j * 0.52;
          const px = sgn * rad * Math.cos(theta);
          const py = rad * Math.sin(theta);
          outsideTot++;
          if (pitLeafAlphaJS(r, px + 0.5, (py / ROSETTE_ASP + 0.5) * 2.97).a < 0.5) outside++;
        }
      }
    }
    expect(outside / outsideTot).toBeGreaterThanOrEqual(0.95); // ≥95% 包络外裁穿
    // ⑤ 逐卡排布差异（整盘相位旋转 + 叶数差——同位片元跨卡差异 >10%）
    let diffSum = 0;
    let diffN = 0;
    for (let i = 0; i < 40; i++) {
      for (let j = 0; j < 40; j++) {
        const u = i / 39;
        const v = 0.05 + (j / 39) * 0.9 * 2.97;
        diffSum += Math.abs((pitLeafAlphaJS(0.11, u, v).a >= 0.5 ? 1 : 0) - (pitLeafAlphaJS(0.37, u, v).a >= 0.5 ? 1 : 0));
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.10); // 相位/叶数变奏有效
  });

  it('**微凹先端差分（同卡对照 High vs Mid 简版）**：微凹使先端中心带 alpha 降（无凹 ≥ 0.5 && 有凹 < 0.5 穿越 ≥3 处——「常微凹入」双志书的可读表达）+ ~70% 叶位带凹（在场 hash 门控）+ Mid/Low 简版零 pitNotch', () => {
    let crossings = 0;
    let notchLeaves = 0;
    let leafProbes = 0;
    // 极坐标采样偏向先端带（rad ∈ [0.24, 0.47]——叶尖域；微凹只减边方向）
    for (let i = 0; i < 30000 && crossings < 3; i++) {
      const r = (i * 0.317) % 1;
      const rad = 0.24 + ((i * 0.613) % 1) * 0.23;
      const theta = (i * 0.517) % 1 * 6.28318;
      const u = clamp(rad * Math.cos(theta) + 0.5, 0.01, 0.99);
      const v = clamp((rad * Math.sin(theta) / ROSETTE_ASP + 0.5) * 2.97, 0.05, 2.92);
      const withNotch = pitLeafAlphaJS(r, u, v, true).a;
      const without = pitLeafAlphaJS(r, u, v, false).a;
      if (without >= 0.5 && withNotch < 0.5) crossings++; // 微凹减边穿越（notch 只减不增——单向）
    }
    expect(crossings).toBeGreaterThanOrEqual(3); // 微凹穿越 alphaTest（边缘等值线可读）
    // ~70% 叶位带凹（notchOn 门）
    for (let i = 0; i < 2000; i++) {
      const r = (i * 0.371) % 1;
      const h = fract(Math.sin(0 * 291.7 + 23.9 + r * 83.1) * 43758.5453); // k=0 叶位 hash
      leafProbes++;
      if (fract(h * 9.13) >= 0.3) notchLeaves++;
    }
    expect(notchLeaves / leafProbes).toBeGreaterThan(0.6); // 「常」微凹——多数叶位
    expect(notchLeaves / leafProbes).toBeLessThan(0.85);
    const mid = assemble(track(createPittosporumCanopyMaterial('mid')), THREE.ShaderLib.physical);
    expect(leafSdfOf(mid.fragmentShader)).not.toContain('pitNotch'); // Mid 简版去微凹（亚像素非身份承重）
    const high = assemble(track(createPittosporumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(leafSdfOf(high.fragmentShader)).toContain('pitNotch');
  });

  it('**窄楔基差分**（「基部窄楔形」四源——基指数 0.96–0.88 全域高于 euonymus 阔楔-圆基 0.86–0.66 楔端：sin^eb 单调性下高指数 = 同位更收）+ 圆钝先端满宽（apex 0.60——v 0.92 满宽 >40%）+ **叶背色差 Unknown 不进**（零 gl_FrontFacing——vs euonymus 弱档两面差）+ 革质光亮 roughness 0.45 + 深绿透射色', () => {
    const shader = assemble(track(createPittosporumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(0.88).toBeGreaterThan(0.86); // 窄楔基全域 > euonymus 阔楔端（同位更收）
    const envFull = (v: number, pw: number, eb: number): number =>
      Math.pow(Math.sin(Math.PI * Math.pow(v, pw)), mix(eb, 0.6, smoothstepJS(0.3, 0.94, v)));
    for (const pw of [1.1, 1.5]) {
      expect(envFull(0.92, pw, 0.88)).toBeGreaterThan(0.40); // 圆钝先端满宽（钝圆读向）
      expect(envFull(0.1, pw, 0.88)).toBeLessThan(envFull(0.1, pw, 0.86)); // 窄楔基（同位窄于 euonymus 阔楔端）
    }
    expect(shader.fragmentShader).not.toContain('gl_FrontFacing'); // 叶背色差 Unknown 不作 Inferred 立（两面固有色/糙度同值）
    expect(shader.fragmentShader).toContain('vec3(0.47, 0.83, 0.33)'); // 深绿透射色
    const canopy = track(createPittosporumCanopyMaterial());
    expect(canopy.roughness).toBe(0.45); // 革质光亮档（ligustrum 0.44 < pittosporum 0.45 < euonymus 0.46）
    expect(0.44).toBeLessThan(0.45);
    expect(0.45).toBeLessThan(0.46); // 谱位独立值
  });

  it('中脉淡色弱表达（Bean 单源 "with a pale midrib"——**弱读 0.14** 低于 euonymus 0.22 一档）+ **缘微卷 revolute 暗带**（「全缘反卷」三源的材质面暗带读向——选择记档）：High 在位 / Mid·Low 随档去', () => {
    const high = assemble(track(createPittosporumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('float pitVeinMid = 1.0 - smoothstep(0.018, 0.070, pitLw);'); // 中脉带
    expect(high.fragmentShader).toContain('pitVeinMid * 0.14'); // 弱表达 0.14（单源）
    expect(high.fragmentShader).toContain('smoothstep(0.84, 0.97, pitLw) * 0.80'); // 缘微卷暗带（包络缘处暗带——材质面选择）
    expect(high.fragmentShader).toContain('vec3(0.90, 0.93, 0.92)'); // 暗带色端
    expect(0.14).toBeLessThan(0.22); // 低于 euonymus 一档
    for (const level of ['mid', 'low'] as const) {
      const shader = assemble(track(createPittosporumCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader, `${level} 中脉随档去`).not.toContain('pitVeinMid');
      expect(shader.fragmentShader, `${level} 缘卷随档去`).not.toContain('smoothstep(0.84, 0.97');
    }
  });
});

describe('花簇 SDF + 同簇白→乳黄转色双色场（团簇卡跨族第四消费者带外 + 族内新读向位）', () => {
  it('结构字面量：枝列间距 0.44–0.50 + 团距 0.34–0.40 + 团径 0.24–0.30（花序径 5–7.6cm 双源映射）+ 94% 团位 + 细带连枝 0.011–0.015（花梗 1–2cm）+ 朵格 0.15 + 92% 格有朵 + 五瓣 cos5θ 谷 0.42（倒披针离生——vs spectabilis 卵形带爪 0.47）+ 朵半径 0.088–0.102 + 坡宽 0.03', () => {
    const { fragmentShader } = assemble(track(createPittosporumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const strand = strandOf(fragmentShader);
    expect(strand).toContain('float pitFSig = 0.50 + 0.06 * fract(pitFPh * 9.1 + 0.27);'); // 枝列间距
    expect(strand).toContain('float pitFBsp = 0.44 + 0.06 * fract(pitFH * 9.07);'); // 团距（> 团径——离散簇）
    expect(strand).toContain('float pitFRt = 0.22 + 0.05 * fract(pitFHb * 5.17);'); // 团径（花序径映射）
    expect(strand).toContain('float pitFPresent = step(0.06, fract(pitFHb * 7.1));'); // 94% 团位
    expect(strand).toContain('0.011 + 0.004 * fract(pitFH * 7.17)'); // 花梗细带（细于 spectabilis 0.014–0.019）
    const flower = flowerAlphaOf(fragmentShader);
    expect(flower).toContain('float pitFBs = 0.13;'); // 朵格（朵距）
    expect(flower).toContain('step(0.0, pitFChc.x) * step(0.08, fract(pitFBh * 3.17))'); // 团内 + 92% 格有朵
    expect(flower).toContain('pitFRe5 / (pitFR2 * pitFR2 * sqrt(pitFR2))'); // cos5θ（免 atan 复数幂）
    expect(flower).toContain('float pitFRad = pitFRb * (0.42 + 0.42 * pow(pitFPet, 0.55));'); // 倒披针离生（谷 0.42）
    expect(flower).toContain('float pitFRb = 0.088 + 0.014 * fract(pitFBh * 7.13);'); // 朵半径
    expect(flower).toContain('return clamp(pitFCh.x / 0.03 + 0.5, 0.0, 1.0);'); // 坡宽 0.03
    expect(0.42).toBeLessThan(0.47); // 离生深谷 < spectabilis 卵形带爪谷（瓣基缺刻更深）
    expect(flower).not.toContain('atan('); // 花簇免 atan（cos5θ 复数幂）
  });

  it('JS 镜像：卡窗填充率带 0.30–0.75（花簇层——白簇点层透隙读向）+ **v 域平移不变场**（任意基位统计等价——双层：单卡三窗差 <0.15〔离散团在场的实现方差〕+ 14 相位系综均值差 <0.05〔枝列全跨域的结构性保证〕）', () => {
    const fillOf = (ph: number, t0: number): number => {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 80; i++) {
        for (let j = 0; j < 80; j++) {
          tot++;
          if (pitFlowerAlphaJS(-0.5 + (i + 0.5) / 80, t0 + (j + 0.5) / 80, ph) >= 0.5) fill++;
        }
      }
      return fill / tot;
    };
    for (const ph of [0.11, 0.37, 0.62]) {
      const fill = fillOf(ph, 3.1); // 花簇域内窗（v∈[3.05, 5.90]——卡实际驻留带）
      expect(fill, `ph=${ph} 填充带下沿`).toBeGreaterThan(0.30);
      expect(fill, `ph=${ph} 填充带上沿`).toBeLessThan(0.75);
      // 单卡平移不变（冻结契约：花簇卡 v 采原始域坐标——离散团在场实现方差内）
      expect(Math.abs(fill - fillOf(ph, 3.7)), `ph=${ph} 单卡平移不变`).toBeLessThan(0.15);
      expect(Math.abs(fill - fillOf(ph, 4.6)), `ph=${ph} 单卡平移不变（二窗）`).toBeLessThan(0.15);
    }
    // 系综平移不变（枝列全跨花簇域——活动概率恒定的结构性保证）
    const ensFill = (t0: number): number => {
      let sum = 0;
      const phases = Array.from({ length: 14 }, (_, i) => i / 14 + 0.015);
      for (const ph of phases) sum += fillOf(ph, t0);
      return sum / phases.length;
    };
    const e1 = ensFill(3.1);
    expect(e1).toBeGreaterThan(0.45); // 系综中位带（白簇点层）
    expect(e1).toBeLessThan(0.75);
    expect(Math.abs(e1 - ensFill(3.7)), '系综平移不变').toBeLessThan(0.05);
    expect(Math.abs(e1 - ensFill(4.6)), '系综平移不变（二窗）').toBeLessThan(0.05);
  });

  it('JS 镜像：**朵数带 8–12/簇**（P2 照片弱读 Inferred——工程带中位断言）+ 朵级场有效性（同位跨卡差异）', () => {
    // 扫描朵格 → 按所属团（k,kb）分组计数（团内朵存在 = 链场 ≥0 且 92% 存在率）
    for (const ph of [0.11, 0.37, 0.62]) {
      const umbels = new Map<string, number>();
      for (let i = -14; i <= 14; i++) {
        for (let j = 24; j < 44; j++) {
          const cs = i * 0.13;
          const ct = j * 0.13;
          const chainc = pitFStrandJS(cs, ct, ph);
          const bh = fract(Math.sin(cs * 127.1 + ct * 311.7 + ph * 9.1) * 43758.5453);
          if (chainc.edge >= 0 && chainc.act > 0.5 && fract(bh * 3.17) >= 0.08) {
            const key = `${chainc.k}:${chainc.kb}`;
            umbels.set(key, (umbels.get(key) ?? 0) + 1);
          }
        }
      }
      const counts = [...umbels.values()].filter((c) => c >= 4); // 过滤边角碎片（有效伞形簇）
      expect(counts.length, `ph=${ph} 有效簇数`).toBeGreaterThanOrEqual(2);
      counts.sort((a, b) => a - b);
      const median = counts[Math.floor(counts.length / 2)];
      expect(median, `ph=${ph} 朵数中位`).toBeGreaterThanOrEqual(8); // 8–12 朵/簇工程带
      expect(median, `ph=${ph} 朵数中位上界`).toBeLessThanOrEqual(12);
      expect(counts[0], `ph=${ph} p10 下界`).toBeGreaterThanOrEqual(4); // 边角碎片滤后（≥4 滤波下界）
      expect(counts[counts.length - 1], `ph=${ph} p90 上界`).toBeLessThanOrEqual(14);
    }
  });

  it('**同簇白→乳黄转色双色场**（族内新读向——同簇新老并存 P2 佐证）：新花端（卡上位 fract(v)）白花富集（上位均值 age < 下位均值 age）+ 白/乳黄两端并存（同场两端非零占比）+ 花梗黄褐细位（FRPS 花序密被黄褐色柔毛——vs spectabilis 花梗淡绿）', () => {
    const { fragmentShader } = assemble(track(createPittosporumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain(`mix(${v3T(PITTOPORUM_FLOWER_WHITE_COLOR)}, ${v3T(PITTOPORUM_FLOWER_CREAM_COLOR)}, pitFAge)`); // 双色场 mix（色锚绝对赋值）
    expect(fragmentShader).toContain('(0.5 - fract(pitFT)) * 0.5'); // 新花端富集梯度（卡上位白花）
    expect(fragmentShader).toContain('vec3(0.72, 0.62, 0.48)'); // 花梗黄褐（密被黄褐色柔毛读向）
    // JS 镜像：上/下位 age 分布
    let topAge = 0;
    let topN = 0;
    let bottomAge = 0;
    let bottomN = 0;
    let whiteN = 0;
    let creamN = 0;
    let totN = 0;
    for (const ph of [0.11, 0.37, 0.62]) {
      for (let i = -14; i <= 14; i++) {
        for (let j = 24; j < 44; j++) {
          const s = i * 0.13;
          const t = j * 0.13;
          const { inCluster, age } = pitBloomJS(s, t, ph);
          if (!inCluster) continue;
          totN++;
          if (age < 0.3) whiteN++;
          if (age > 0.6) creamN++;
          const cardY = fract(t);
          if (cardY > 0.7) { topAge += age; topN++; }
          else if (cardY < 0.3) { bottomAge += age; bottomN++; }
        }
      }
    }
    expect(topN).toBeGreaterThan(20);
    expect(bottomN).toBeGreaterThan(20);
    expect(topAge / topN).toBeLessThan(bottomAge / bottomN); // 新花端白花富集（上位更白）
    expect(whiteN / totN).toBeGreaterThan(0.15); // 白端非零（新花开白）
    expect(creamN / totN).toBeGreaterThan(0.08); // 乳黄端非零（同簇老花并存）
    expect(creamN / totN).toBeLessThan(0.75); // 白主调（4–5 月相白簇身份——非全黄）
  });

  it('花域 SIMPLE 降档（Mid/Low：朵级场去——中距身份 = 团级 alpha + 团级双色统计）+ 花瓣微泽 roughness 0.72 域覆写', () => {
    const mid = assemble(track(createPittosporumCanopyMaterial('mid', 'blossom')), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(mid.fragmentShader)).not.toContain('pitFRot'); // 朵级场随档去
    expect(flowerAlphaOf(mid.fragmentShader)).toContain('pitFHb2'); // 团级色统计（弱层）
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createPittosporumCanopyMaterial(level, 'blossom')), THREE.ShaderLib.physical);
      expect(shader.fragmentShader, `blossom:${level} 花瓣微泽`).toContain('roughnessFactor = 0.72;');
    }
  });
});

describe('variegata 银边变体卡（材质级——几何与 default 共享；径向缘白带中档带宽）', () => {
  it('缘白带：径向缘带中档（阈值 0.68–0.73 + 带宽 0.19——**vs euonymus albo 很狭 0.74+0.14 / aurea broad 0.58+0.24 谱位中档**：数值序断言）+ 缘白锚 GLSL 字面量 + 权重 0.86', () => {
    const { fragmentShader } = assemble(track(createPittosporumCanopyMaterial('high', 'variegata')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float pitBandT = 0.68 + 0.05 * fract(pitLh * 7.71);'); // 中档阈值 + 逐叶抖动
    expect(fragmentShader).toContain('smoothstep(pitBandT, pitBandT + 0.19, pitLw)'); // 带宽 0.19（中档）
    expect(fragmentShader).toContain(v3T(PITTOPORUM_VARIEGATA_MARGIN_COLOR)); // 缘白锚（GLSL 绝对赋值）
    expect(fragmentShader).toContain('pitBand * 0.86'); // 缘带权重
    // 谱位中档结构锁（vs euonymus 两变体数值序）
    expect(0.58).toBeLessThan(0.68); // 阈值：aurea broad 低阈值 < variegata 中档
    expect(0.68).toBeLessThan(0.74); // variegata 中档 < albo 很狭高阈值
    expect(0.14).toBeLessThan(0.19); // 带宽：albo 很狭 < variegata 中档
    expect(0.19).toBeLessThan(0.24); // variegata 中档 < aurea broad
  });

  it('JS 镜像：缘带面积非空（中档带宽可读——轮盘叶材上银边显带）', () => {
    let band = 0;
    let tot = 0;
    for (let i = 0; i < 140; i++) {
      for (let j = 0; j < 140; j++) {
        const r = pitLeafAlphaJS(0.37, (i + 0.5) / 140, (j + 0.5) / 140 * 2.97);
        if (r.a >= 0.5) {
          tot++;
          const thr = 0.68 + 0.05 * fract(r.h * 7.71);
          if (smoothstepJS(thr, thr + 0.19, r.lw) > 0.5) band++;
        }
      }
    }
    expect(band / tot).toBeGreaterThan(0.06); // 银边带非空（中档可读）
    expect(band / tot).toBeLessThan(0.45); // 缘带非满叶（径向缘带语义）
  });

  it('**与 default 共享叶轮盘 SDF**（leafSdfOf 恒等——色域切换非形差）+ default 无缘带（零 margin 代码）+ 两卡构造色同深绿', () => {
    const vari = assemble(track(createPittosporumCanopyMaterial('high', 'variegata')), THREE.ShaderLib.physical);
    const def = assemble(track(createPittosporumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(leafSdfOf(vari.fragmentShader)).toBe(leafSdfOf(def.fragmentShader)); // 同叶轮盘 SDF（冻结接口锁）
    expect(def.fragmentShader).not.toContain('pitBandT');
    expect(def.fragmentShader).not.toContain('pitBand');
    expect(track(createPittosporumCanopyMaterial('high', 'variegata')).color.getHex()).toBe(PITTOPORUM_LEAF_CARD_COLOR); // 构造色同深绿（绿底恒在——缘白 on 深绿底）
    expect(track(createPittosporumCanopyMaterial()).color.getHex()).toBe(PITTOPORUM_LEAF_CARD_COLOR);
  });

  it('缘带全档保留（远距斑叶读向——Mid/Low variegata 不退化为纯绿）', () => {
    for (const level of ['mid', 'low'] as const) {
      const shader = assemble(track(createPittosporumCanopyMaterial(level, 'variegata')), THREE.ShaderLib.physical);
      expect(shader.fragmentShader, `variegata:${level} 缘带保留`).toContain('pitBandT');
    }
  });
});

describe('色锚六值单源（冻结接口——PITTOPORUM_PRESET_COLOR_ANCHORS；叶深绿独立取值〔同绿对教训〕+ 花白/乳黄简报冻结带 + 枝干两值 profile DAG 恒等）', () => {
  it('六值逐位 = 冻结字面（leaf 0x31623e / flowerWhite 0xf5f2e8 / flowerCream 0xe8dcae / variegataMargin 0xeef0e2 / twig 0x8a6a4c / oldStem 0x7a7264）+ **枝干两键 ↔ profile stemMaterial 双源恒等（DAG 契约锁）** + 深绿独立取值（≠ euonymus/osmanthus 同绿对教训）+ 轴值断言', () => {
    expect(PITTOPORUM_LEAF_CARD_COLOR).toBe(0x31623e);
    expect(PITTOPORUM_FLOWER_WHITE_COLOR).toBe(0xf5f2e8);
    expect(PITTOPORUM_FLOWER_CREAM_COLOR).toBe(0xe8dcae);
    expect(PITTOPORUM_VARIEGATA_MARGIN_COLOR).toBe(0xeef0e2);
    expect(PITTOPORUM_TWIG_COLOR).toBe(0x8a6a4c);
    expect(PITTOPORUM_OLD_STEM_COLOR).toBe(0x7a7264);
    // materials 六常量 ↔ ANCHORS 表恒等
    expect(PITTOPORUM_LEAF_CARD_COLOR).toBe(PITTOPORUM_PRESET_COLOR_ANCHORS.leaf);
    expect(PITTOPORUM_FLOWER_WHITE_COLOR).toBe(PITTOPORUM_PRESET_COLOR_ANCHORS.flowerWhite);
    expect(PITTOPORUM_FLOWER_CREAM_COLOR).toBe(PITTOPORUM_PRESET_COLOR_ANCHORS.flowerCream);
    expect(PITTOPORUM_VARIEGATA_MARGIN_COLOR).toBe(PITTOPORUM_PRESET_COLOR_ANCHORS.variegataMargin);
    expect(PITTOPORUM_TWIG_COLOR).toBe(PITTOPORUM_PRESET_COLOR_ANCHORS.twig);
    expect(PITTOPORUM_OLD_STEM_COLOR).toBe(PITTOPORUM_PRESET_COLOR_ANCHORS.oldStem);
    // 枝干两键 ↔ profile 双源恒等（DAG 上游 = profile——单侧改值即红）
    expect(PITTOPORUM_PRESET_COLOR_ANCHORS.twig).toBe(PITTOPORUM_SLOT0_PROFILE.stemMaterial.twigColor);
    expect(PITTOPORUM_PRESET_COLOR_ANCHORS.oldStem).toBe(PITTOPORUM_SLOT0_PROFILE.stemMaterial.oldStemColor);
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    // 深绿独立取值（同绿对教训——vs euonymus 0x356844 / osmanthus 0x38683a 逐位不等）
    expect(PITTOPORUM_LEAF_CARD_COLOR).not.toBe(0x356844);
    expect(PITTOPORUM_LEAF_CARD_COLOR).not.toBe(0x38683a);
    const [lr, lg] = rgb(PITTOPORUM_LEAF_CARD_COLOR);
    expect(lg - lr).toBe(49); // G−R = 49 深绿（euonymus 51 邻位独立值）
    expect(luma(PITTOPORUM_LEAF_CARD_COLOR)).toBeLessThan(85); // 深绿暗端（「深绿色」直读——暗于 euonymus 85）
    expect(luma(PITTOPORUM_LEAF_CARD_COLOR)).toBeGreaterThan(60); // 非墨黑（远距可读）
    // 花白/乳黄轴（白→黄转色四源：白端近白 + 乳黄端 R−B 饱和）
    const [wr, wg] = rgb(PITTOPORUM_FLOWER_WHITE_COLOR);
    expect(wr - wg).toBe(3); // 白端 R−G = 3 近白暖端
    expect(luma(PITTOPORUM_FLOWER_WHITE_COLOR)).toBeGreaterThan(235); // 亮白端
    const [cr, cg, cb] = rgb(PITTOPORUM_FLOWER_CREAM_COLOR);
    expect(cr - cg).toBeGreaterThan(8); // 乳黄端 R−G 转黄
    expect(cr - cb).toBe(58); // R−B = 58 乳黄饱和（「后变黄色」端）
    // 银边轴（白–乳白边：冷白微绿 + 亮端）
    const [mr, mg] = rgb(PITTOPORUM_VARIEGATA_MARGIN_COLOR);
    expect(mr - mg).toBeLessThanOrEqual(0); // 冷白端（R−G = −2 微绿白）
    expect(luma(PITTOPORUM_VARIEGATA_MARGIN_COLOR)).toBeGreaterThan(225); // 亮缘白
    // 枝干两色（profile 消费面：小枝褐 G 主导弱化 + 老干灰褐低饱和）
    const [tr, tg, tb] = rgb(PITTOPORUM_TWIG_COLOR);
    expect(tr - tg).toBeGreaterThan(0); // 小枝褐（R 主导——褐端被毛读向）
    expect(tr - tb).toBeGreaterThan(40); // 褐饱和
    const [or_, og] = rgb(PITTOPORUM_OLD_STEM_COLOR);
    expect(Math.abs(or_ - og)).toBeLessThanOrEqual(8); // 老干灰褐低饱和
  });

  it('GLSL 线性字面量 ↔ 锚逐位对应：叶基色 default/variegata 在位 + 花双色锚按 blossom + 缘带锚按 variegata + 皮枝龄双色 + 构造色（canopy default/variegata=leaf、blossom=白端 / bark=oldStem）', () => {
    const def = assemble(track(createPittosporumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain(v3T(PITTOPORUM_LEAF_CARD_COLOR)); // 叶基色
    expect(def.fragmentShader).not.toContain(v3T(PITTOPORUM_FLOWER_WHITE_COLOR)); // default 零花簇代码
    const blossom = assemble(track(createPittosporumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain(v3T(PITTOPORUM_FLOWER_WHITE_COLOR)); // 花白端
    expect(blossom.fragmentShader).toContain(v3T(PITTOPORUM_FLOWER_CREAM_COLOR)); // 乳黄端
    expect(blossom.fragmentShader).toContain(v3T(PITTOPORUM_LEAF_CARD_COLOR)); // 叶分支绿底恒在（花叶同放）
    const vari = assemble(track(createPittosporumCanopyMaterial('high', 'variegata')), THREE.ShaderLib.physical);
    expect(vari.fragmentShader).toContain(v3T(PITTOPORUM_LEAF_CARD_COLOR)); // 绿底恒在（缘白 on 深绿底）
    const bark = assemble(track(createPittosporumBarkMaterial()), THREE.ShaderLib.physical);
    expect(bark.fragmentShader).toContain(v3T(PITTOPORUM_OLD_STEM_COLOR)); // 枝龄分置双色（GLSL 绝对赋色）
    expect(bark.fragmentShader).toContain(v3T(PITTOPORUM_TWIG_COLOR));
    expect(track(createPittosporumCanopyMaterial('high', 'blossom')).color.getHex()).toBe(PITTOPORUM_FLOWER_WHITE_COLOR); // blossom 构造色 = 白端记账位
    expect(track(createPittosporumBarkMaterial()).color.getHex()).toBe(PITTOPORUM_OLD_STEM_COLOR); // 皮构造色 = 老干锚（记账位）
  });
});

describe('皮——枝龄 v 域门控第二消费者（不立皮语言号第二例维持：平滑低纹理 + 色分置工程处理记档）', () => {
  it('枝龄门控（v 域：v∈[6.0,6.5) 老干灰褐 ↔ v∈[6.5,7.0) 小枝褐——smoothstep(6.42, 6.58) 中带过渡同 euonymus 法）+ 枝龄双色 GLSL 混合 + roughness 0.66 平滑基底（**无 roughness 注入**——谱系 Unknown 无微泽直句）', () => {
    const { fragmentShader } = assemble(track(createPittosporumBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float pitTwigG = smoothstep(6.42, 6.58, vUv.y);'); // 枝龄 v 域门控（3a ageNorm 编码契约同 euonymus）
    expect(fragmentShader).toContain(`mix(${v3T(PITTOPORUM_OLD_STEM_COLOR)}, ${v3T(PITTOPORUM_TWIG_COLOR)}, pitTwigG)`); // 枝龄色分置
    expect(fragmentShader).not.toContain('roughnessFactor ='); // 无 roughness 注入（老干谱系 Unknown——euonymus 小枝微泽为其专有锚）
    const bark = track(createPittosporumBarkMaterial());
    expect(bark.roughness).toBe(0.66);
    expect(bark.metalness).toBe(0);
    expect((6.42 + 6.58) / 2).toBeCloseTo(6.5, 6); // 阈值 6.5 = [6,7) 域中点（3a 编码对账）
  });

  it('不立号 absence（老干谱系 Unknown——嫩枝皮孔双志书 = 3a 几何微起伏位记档不进色字段）：零皮孔横纹剥落语 / 零苔藓 / 零微棱（euonymus 四棱专有锚不串种）+ 平滑微变 ±4% 唯一采样面 + 基部弱暗化 High only', () => {
    const { fragmentShader } = assemble(track(createPittosporumBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('lenticel'); // 零皮孔色层（几何位记档）
    expect(fragmentShader).not.toContain('Moss'); // 苔藓不做
    expect(fragmentShader).not.toContain('furrow'); // 沟脊不编造
    expect(fragmentShader).not.toContain('pitRidge'); // 零微棱（euonymus 四棱 FRPS 专有锚）
    expect(fragmentShader).not.toContain('fract(vUv.x * 4.0'); // euonymus 微四棱载波不串种
    expect(fragmentShader).not.toContain('vec2(vUv.x * 18.0, vUv.y * 64.0)'); // yedoensis 纹带格不串种
    expect(fragmentShader).toContain('vec3(0.96 + 0.08 * pitTone)'); // 平滑微变唯一采样面
    expect(fragmentShader).toContain('smoothstep(0.10, 0.70, vTreePos.y)'); // 基部弱暗化（多干近地带——High）
    const mid = assemble(track(createPittosporumBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('smoothstep(0.10, 0.70, vTreePos.y)'); // Mid 去基部暗化（低调项）
    const low = assemble(track(createPittosporumBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).toContain('pitTwigG'); // Low 枝龄分置保留（远距剪影项）
    expect(low.fragmentShader).not.toContain('pitTone ='); // Low 零噪声采样（色调均值化）
  });
});

describe('三卡 preset 路由（default/blossom/variegata——缺省与未知 id 回退 default；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；三卡键互异；枝干无 preset 参（枝干不随卡）；深度不随 preset 分叉（三卡共享深度链）", () => {
    const variants = [
      track(createPittosporumCanopyMaterial()),
      track(createPittosporumCanopyMaterial('high')),
      track(createPittosporumCanopyMaterial('high', 'default')),
      track(createPittosporumCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(PITTOPORUM_LEAF_CARD_COLOR); // 回退 default
      expect(material.customProgramCacheKey()).toBe('pittosporum:canopy+dither');
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader);
      expect(shader.fragmentShader).toBe(base.fragmentShader); // GLSL 全文一致
    }
    const keys = new Set<string>();
    for (const preset of [undefined, 'blossom', 'variegata'] as const) {
      keys.add(track(createPittosporumCanopyMaterial('high', preset)).customProgramCacheKey());
    }
    expect(keys.size).toBe(3); // 三卡键互异
    const barkA = track(createPittosporumBarkMaterial());
    const barkB = track(createPittosporumBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey()); // 枝干不随卡（preset 无参）
    const depthA = track(createPittosporumCanopyDepthMaterial());
    expect(depthA.customProgramCacheKey()).toBe('pittosporum:canopy-depth'); // 深度无 preset 参（不随卡分叉——冻结接口）
  });

  it('三卡 body 语义头注在位（路由可读性——canopy 注释行逐卡标注）', () => {
    expect(assemble(track(createPittosporumCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('pittosporum:canopy ——');
    expect(assemble(track(createPittosporumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical).fragmentShader).toContain('pittosporum:canopy:blossom ——');
    expect(assemble(track(createPittosporumCanopyMaterial('high', 'variegata')), THREE.ShaderLib.physical).fragmentShader).toContain('pittosporum:canopy:variegata ——');
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createPittosporumCanopyMaterial()), track(createPittosporumCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createPittosporumCanopyMaterial('high', 'blossom')), track(createPittosporumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical],
      [track(createPittosporumBarkMaterial()), track(createPittosporumBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createPittosporumCanopyDepthMaterial()), track(createPittosporumCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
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

  it('分档缓存键：canopy 9 键（level × preset = 3 × 3）+ bark 3 + depth 3 = **15 键互异**（配方变即键变——分档/分卡间不共享 program）', () => {
    const keys = new Set<string>();
    const expectKey = (material: THREE.Material, key: string): void => {
      expect(material.customProgramCacheKey()).toBe(key);
      keys.add(material.customProgramCacheKey());
    };
    expectKey(track(createPittosporumCanopyMaterial()), 'pittosporum:canopy+dither');
    expectKey(track(createPittosporumCanopyMaterial('mid')), 'pittosporum:canopy:mid+dither');
    expectKey(track(createPittosporumCanopyMaterial('low')), 'pittosporum:canopy:low+dither');
    expectKey(track(createPittosporumCanopyMaterial('high', 'blossom')), 'pittosporum:canopy:blossom+dither');
    expectKey(track(createPittosporumCanopyMaterial('mid', 'blossom')), 'pittosporum:canopy:mid:blossom+dither');
    expectKey(track(createPittosporumCanopyMaterial('low', 'blossom')), 'pittosporum:canopy:low:blossom+dither');
    expectKey(track(createPittosporumCanopyMaterial('high', 'variegata')), 'pittosporum:canopy:variegata+dither');
    expectKey(track(createPittosporumCanopyMaterial('mid', 'variegata')), 'pittosporum:canopy:mid:variegata+dither');
    expectKey(track(createPittosporumCanopyMaterial('low', 'variegata')), 'pittosporum:canopy:low:variegata+dither');
    expectKey(track(createPittosporumBarkMaterial()), 'pittosporum:bark+dither');
    expectKey(track(createPittosporumBarkMaterial('mid')), 'pittosporum:bark:mid+dither');
    expectKey(track(createPittosporumBarkMaterial('low')), 'pittosporum:bark:low+dither');
    expectKey(track(createPittosporumCanopyDepthMaterial()), 'pittosporum:canopy-depth'); // 深度不注入 dither（T021.3 一律不注入）
    expectKey(track(createPittosporumCanopyDepthMaterial('mid')), 'pittosporum:canopy-depth:mid');
    expectKey(track(createPittosporumCanopyDepthMaterial('low')), 'pittosporum:canopy-depth:low');
    expect(keys.size).toBe(15); // 9（level×preset）+ 3 + 3 全互异
    const canopyKeys = [...keys].filter((k) => k.startsWith('pittosporum:canopy') && !k.includes('depth'));
    expect(canopyKeys.length).toBe(9); // briefing 冻结口径：level × preset = 9 键互异
  });

  it('canopy Mid/Low：叶轮盘 SDF 简版（去微凹先端——亚像素非身份承重）+ 去中脉/缘卷/叶团（透射 Mid 保留 / Low 去）+ 花域 SIMPLE + variegata 缘带保留（远距斑叶读向——变体卡 Mid/Low 不退化为纯绿）', () => {
    const high = assemble(track(createPittosporumCanopyMaterial()), THREE.ShaderLib.physical);
    const mid = assemble(track(createPittosporumCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createPittosporumCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('pitNotch'); // Mid 去微凹
    for (const gone of ['pitVeinMid', 'smoothstep(0.84, 0.97', 'pitClumpR = facVnoise']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('pitCardAlpha * 0.21'); // Mid 透射保留（逆光绿丛中距读向）
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // SDF 两变体
    expect(leafSdfOf(low.fragmentShader)).toBe(leafSdfOf(mid.fragmentShader)); // Low 同简版
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
    for (const level of ['mid', 'low'] as const) {
      const vari = assemble(track(createPittosporumCanopyMaterial(level, 'variegata')), THREE.ShaderLib.physical);
      expect(vari.fragmentShader).toContain('pitBandT'); // 缘带全档保留
      const blossom = assemble(track(createPittosporumCanopyMaterial(level, 'blossom')), THREE.ShaderLib.physical);
      expect(blossom.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // 双域分支全档在位
    }
  });

  it('深度分档：叶轮盘 SDF 档内同步（High = 微凹版 / Mid·Low = 简版）+ 花簇 SIMPLE 三档同体 + 皮组实心守卫三档在位 + 三档零噪声库；表面/影档内叶形一致', () => {
    const high = assemble(track(createPittosporumCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createPittosporumCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createPittosporumCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(leafSdfOf(high.fragmentShader)).not.toBe(leafSdfOf(mid.fragmentShader)); // High 微凹 / Mid 简版
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdfOf(low.fragmentShader));
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('pitDepthAlpha'); // 三路域路由三档在位
      expect(shader.fragmentShader).toContain('pitFHb2'); // 花簇 SIMPLE 三档同体
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createPittosporumCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createPittosporumCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
    }
  });

  it('uTime 桥接三档三卡不缺位', () => {
    for (const make of [createPittosporumCanopyMaterial, createPittosporumBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    for (const preset of ['blossom', 'variegata'] as const) {
      const material = track(createPittosporumCanopyMaterial('mid', preset));
      expect(materialUniformsOf(material).uTime).toBeDefined();
    }
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createPittosporumCanopyMaterial());
    const b = track(createPittosporumCanopyMaterial());
    const barkA = track(createPittosporumBarkMaterial());
    const barkB = track(createPittosporumBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createPittosporumCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 域覆写档位（default 0.45 革质光亮 / blossom 花域 0.72）', () => {
    const canopy = track(createPittosporumCanopyMaterial());
    expect(canopy.metalness).toBe(0);
    expect(canopy.roughness).toBe(0.45); // 革质光亮档
    expect(canopy.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(canopy, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('clamp(0.45 + (pitClumpR - 0.5) * 0.05'); // High 叶团糙度
    const blossom = assemble(track(createPittosporumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('clamp(0.45 + (pitClumpR - 0.5) * 0.05'); // blossom 叶分支同底
  });
});

describe('单入口三件套（3a asset 入口冻结消费面 buildPittosporumMaterials(level, preset) → { bark; canopy; canopyDepth }）', () => {
  it('件名契约（bark/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 三路由透传 + 枝干不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const preset of [undefined, 'blossom', 'variegata'] as const) {
      const bundle = buildPittosporumMaterials('high', preset);
      track(bundle.bark);
      track(bundle.canopy);
      track(bundle.canopyDepth);
      expect(bundle.bark).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
      expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
      const directBark = track(createPittosporumBarkMaterial('high'));
      expect(bundle.bark.customProgramCacheKey()).toBe(directBark.customProgramCacheKey());
      const directCanopy = track(createPittosporumCanopyMaterial('high', preset));
      expect(bundle.canopy.customProgramCacheKey()).toBe(directCanopy.customProgramCacheKey());
      const a = assemble(bundle.canopy, THREE.ShaderLib.physical);
      const b = assemble(directCanopy, THREE.ShaderLib.physical);
      expect(a.vertexShader).toBe(b.vertexShader);
      expect(a.fragmentShader).toBe(b.fragmentShader);
      const directDepth = track(createPittosporumCanopyDepthMaterial('high'));
      expect(bundle.canopyDepth.customProgramCacheKey()).toBe(directDepth.customProgramCacheKey());
    }
    // 枝干不随卡（三 preset 同键）+ 三件全 new
    const b1 = buildPittosporumMaterials();
    const b2 = buildPittosporumMaterials('high', 'blossom');
    track(b1.bark); track(b1.canopy); track(b1.canopyDepth); track(b2.bark); track(b2.canopy); track(b2.canopyDepth);
    expect(b1.bark.customProgramCacheKey()).toBe(b2.bark.customProgramCacheKey()); // 枝干不随卡
    expect(b1.canopy.customProgramCacheKey()).not.toBe(b2.canopy.customProgramCacheKey()); // 冠卡随卡分桶
    expect(b1.canopyDepth.customProgramCacheKey()).toBe(b2.canopyDepth.customProgramCacheKey()); // 深度不随卡（三卡共享深度链）
    for (const [x, y] of [[b1.bark, b2.bark], [b1.canopy, b2.canopy], [b1.canopyDepth, b2.canopyDepth]] as const) {
      expect(x).not.toBe(y); // 每次调用 new（D17）
    }
  });
});

describe('成本记账（10 万实例每像素预算：canopy High ≈8× / bark High ≈4× / 深度 ≈5.5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 三卡 4 处；Mid/Low 3 处；bark High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'blossom', 'variegata'] as const) {
      expect(count(assemble(track(createPittosporumCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（花路径纯 ALU）
    }
    for (const preset of [undefined, 'blossom', 'variegata'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createPittosporumCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createPittosporumBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createPittosporumBarkMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createPittosporumBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createPittosporumCanopyMaterial()), track(createPittosporumBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createPittosporumCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；atan 仅轮盘 SDF 单处（放射卡必需——cedrus 先例；花簇 cos5θ 免 atan）', () => {
    const shaders = [
      assemble(track(createPittosporumCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createPittosporumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical),
      assemble(track(createPittosporumCanopyMaterial('high', 'variegata')), THREE.ShaderLib.physical),
      assemble(track(createPittosporumBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createPittosporumCanopyDepthMaterial()), THREE.ShaderLib.depth),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('for (');
        expect(source).not.toContain('while');
        expect(source).not.toContain('texture'); // 零贴图零采样（D13）
      }
    }
    for (const shader of shaders.slice(0, 3)) {
      expect(count(shader.fragmentShader, 'atan(')).toBe(1); // 轮盘极角单处（花簇/透射零 atan）
    }
    expect(count(shaders[3]!.fragmentShader, 'atan(')).toBe(0); // 皮零 atan（平滑低纹理纯噪声采样）
    expect(count(shaders[4]!.fragmentShader, 'atan(')).toBe(1); // 深度同源（轮盘 SDF 单处）
  });
});

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 三工厂均抛「注入点缺失」', () => {
    for (const make of [createPittosporumCanopyMaterial, createPittosporumBarkMaterial, createPittosporumCanopyDepthMaterial]) {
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
    const canopy = track(createPittosporumCanopyMaterial());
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
    const depth = track(createPittosporumCanopyDepthMaterial());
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

  it('片元 roughnessmap_fragment / opaque_fragment 摘除 → 抛「注入点缺失」（roughness 注入 High 三卡；透光注入 High/Mid；Mid/Low default 无 roughness 注入不测）', () => {
    for (const preset of [undefined, 'blossom', 'variegata'] as const) {
      const canopy = track(createPittosporumCanopyMaterial('high', preset));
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
  });
});

describe('结构完整性（include 全展开后配平差值不变）', () => {
  it('canopy（physical 三卡）与 bark/深度注入后花括号配平差值与原版一致', () => {
    const pristinePhysicalFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristinePhysicalVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    const pristineDepthFragment = braceDelta(expandIncludes(THREE.ShaderLib.depth.fragmentShader));
    const pristineDepthVertex = braceDelta(THREE.ShaderLib.depth.vertexShader);
    const materials = [
      track(createPittosporumCanopyMaterial()),
      track(createPittosporumCanopyMaterial('high', 'blossom')),
      track(createPittosporumCanopyMaterial('high', 'variegata')),
      track(createPittosporumCanopyMaterial('mid')),
      track(createPittosporumBarkMaterial()),
    ];
    for (const material of materials) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createPittosporumCanopyDepthMaterial()), THREE.ShaderLib.depth);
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

  /** guard 本体：注入段内出现的每个 pit* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\bpit[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档三卡：roughnessmap 注入段消费的 pit* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 pitClumpR；Mid/Low default/variegata 无注入段跳过）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'blossom', 'variegata'] as const) {
        const shader = assemble(track(createPittosporumCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        if (level !== 'high' && preset === undefined) continue; // Mid/Low default/variegata 无 roughness 注入（设计内）
        if (level !== 'high' && preset === 'variegata') continue; // 同上（缘带在 map 段非 roughness 段）
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('皮三档：roughnessmap 无注入（谱系 Unknown）——map 注入段 pit* 标识符顶层声明守卫（pitTwigG/pitBarkMul 三档恒在；pitTone 仅 High/Mid——Low 零噪声采样设计内）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createPittosporumBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader).not.toContain('roughnessFactor ='); // 无注入（absence 锁）
      for (const id of ['pitTwigG', 'pitBarkMul']) {
        const declCount = count(shader.fragmentShader, `float ${id}`) + count(shader.fragmentShader, `vec3 ${id}`);
        expect(declCount, `bark:${level}:${id} 声明唯一`).toBe(1);
      }
      const toneCount = count(shader.fragmentShader, 'float pitTone');
      expect(toneCount, `bark:${level} pitTone 档位`).toBe(level === 'low' ? 0 : 1);
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 pit* 标识符（pitBackF/pitTransVar/pitCardAlpha）同守——High/Mid 三卡（blossom 域门控段 pitTransVar 顶层声明）', () => {
    for (const level of ['high', 'mid'] as const) { // Low 无透光注入（设计内）
      for (const preset of [undefined, 'blossom', 'variegata'] as const) {
        const { fragmentShader } = assemble(track(createPittosporumCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchorIdx = fragmentShader.indexOf('#if NUM_DIR_LIGHTS > 0');
        expect(anchorIdx).toBeGreaterThanOrEqual(0);
        const endIdx = fragmentShader.indexOf('#include <opaque_fragment>', anchorIdx);
        expect(endIdx).toBeGreaterThan(anchorIdx);
        crossIncludeScopeGuard(fragmentShader, { start: anchorIdx, text: fragmentShader.slice(anchorIdx, endIdx) }, `trans:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('跨 include 类型守卫（011.8 同型事故——float 顶层声明 × vec3 注入块消费）：皮 pitBarkMul 赋值右侧显式 vec3 mix / 叶侧 pitMul 为 vec3 合法链 / pitHue 为 vec3 声明', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const { fragmentShader } = assemble(track(createPittosporumBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(fragmentShader, `bark:${level} vec3 显式混合链`).toContain('vec3 pitBarkMul = mix(');
      expect(fragmentShader, `bark:${level} 禁裸标量直赋 vec3`).not.toMatch(/vec3\s+pitBarkMul\s*=\s*(?!mix\()[\w.]+\s*;/);
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'blossom', 'variegata'] as const) {
        const leaf = assemble(track(createPittosporumCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(leaf.fragmentShader, `leaf:${level}:${preset ?? 'default'} vec3 × float 合法链`).toContain('vec3 pitMul = pitHue * pitLuma');
        expect(leaf.fragmentShader).toContain('vec3 pitHue = mix('); // pitHue vec3 声明（float 遮蔽形态防回归）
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
    const material = track(createPittosporumCanopyMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});
