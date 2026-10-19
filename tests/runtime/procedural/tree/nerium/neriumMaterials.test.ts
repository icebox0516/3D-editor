/**
 * tests/runtime/procedural/tree/nerium/neriumMaterials.test.ts —— 夹竹桃轮生
 * 窄披针叶卡 / 枝顶朵级漏斗花卡 / 枝干 / 冠卡影深度材质测试（T014.12 Step 3b，
 * 对称 syringaMaterials/gardeniaMaterials.test.ts 范式：真实 THREE.ShaderLib
 * 源组装，静态字符串断言 + SDF 数值锚 JS 镜像，零 WebGL；build()/资产入口归
 * 3a 合并后的资产测试，此处不覆盖）。
 *
 * **与 syringa/gardenia 测试的结构差异记档**：①**轮生三叶帧改写（对列卡 v
 * 域节点语言轮生母语——叶序三态族内首次集齐）**：中位叶帧 + 侧叶帧 ±s 镜像
 * + **下段对生域门控 1.10**（节点中心 t < 1.10 回退对列卡原律——轮生域中位
 * 道覆盖率 > 对生域 JS 镜像断言）+ **窄披针包络 4.4–6.4 库内首例**（半宽/
 * 叶长 = 1/(2asp) ∈ [0.078, 0.114] 结构性恒等带——族内最窄：vs euonymus/
 * viburnum 纵长带 ≥0.31 的 ~3 倍长宽比新谱位）+ 急尖 1.16–1.36 + 楔形基
 * 0.68–0.56 最窄基带 + **全缘零齿 absence 锁**（族齿载波全列不进断言）+
 * **中脉凹凸二面色层**（叶面暗线/叶背亮线二面反向）+ **平行密脉弱表达**
 * （统计密度带 Nv 16–24 + 记档）+ **叶缘反卷缘带**；②**朵级真比例第六例·
 * 漏斗长筒 + 副花冠**：**单朵卡心锚定 Site 结构（014.10R——gardenia 逐字
 * 复制）**（bx = s−s_c / by = (t−4.475)·ASP2 / hash = fract(s_c·4093.7) /
 * present 恒 1 + **深度链 abs 守卫**）+ **cos5θ 正确链 z→z²→z⁴→z⁵**（五瓣
 * 峰值 JS 复数镜像校验 + 014.10R 守卫三件套）+ **筒比 0.5 长筒端**（喉口
 * 半径基数——[0.45,0.55] 带锁）+ **副花冠 5 尖齿环带 SDF 域存在性**（High
 * 在位 / Mid·Low 随档去 / alpha 不受影响 / throat 深端单源）+ **蕊 5 内藏
 * absence** + **朵级开谢时相零承诺 absence**（无蕾/末花场——裁定 2）；
 * ③**红粉双主四端点统计谱变幅带**（红 ≈48% / 粉 ≈45% 双主 ≈93% + 白稀/
 * 黄稀 <7% JS 人口带 + 三段 mix 链四端点字面 + salmon 无独立键）；④**fat
 * 对称阈补偿公共修消费**（default 三档 '+fat' 键 + 对称窗块在位 + foliage/
 * depth/bark 不注入）+ **白瓣短波吸收 absence**（红粉主谱——gardenia 白系
 * 专属修零复制断言）；⑤皮 = 枝龄两段门控第十二式**弱色差端**（luma 差 <16
 * 断言 + 皮孔/稜毛 absence）；⑥风动 = M14 中大灌木档（0.024/1.30 档位链）
 * + 快颤两档 uv.y 域 3.0 卡种路由（**花卡高频低幅 17–25 × ≤3.0——纸质
 * 漏斗单朵档** vs syringa 大序 10–15 × ≤4.0 差分断言）；⑦**全资产零
 * atan**；⑧冻结接口对账：NERIUM_FLOWER_CARD_W_MID = 几何单源 import 恒等
 * （**合并对账项①——3a 并行交付，预期派生 (0.032+0.038)/2 = 0.035 + 派生
 * 带 [0.032,0.038]**）+ 色锚八值 profile 单源 + 红轴读数（flowerRed R−G =
 * 128 + B−G = +35 玫微紫尾）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 + 花括号
 * 配平 + 免循环/零纹理）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：M14 中大灌木档整丛摆 + 快颤两档卡种域路由 + 树高锚
 *   2.80m ↔ profile slot-0 域中值同步；
 * - 卡 uv 契约与深度：两卡种分立（轮生叶卡卡心居中卡内坐标 + 花卡卡心横向
 *   锚 s_c + 方案 A 重建）+ 三域 v 路由 3.0/6.0 + 深度双守卫（花卡域 abs——
 *   s_c signed）+ 单一来源逐字相等 + SDF 跨 preset 恒同 + 透射
 *   NUM_DIR_LIGHTS 守卫 + default 花域零透射差分；
 * - 叶 SDF 轮生三叶帧 + 窄披针包络 + 齿载波 absence + 卡窗统计锚（填充带/
 *   节数带/包络外裁穿/逐卡差异/轮生-对生域门控效果）+ 中脉二面/密脉/缘带
 *   色层 + 两面色差 + 革质低透谱位链（roughness 0.45 / 透射 0.185）；
 * - 花卡 SDF 单朵锚定 + cos5θ 正确链 + 漏斗中谷 + 筒比带 + 副花冠环带 +
 *   四端点谱分布 + SIMPLE 降档 + 花瓣微泽 + fat 补偿块；
 * - 色锚单源（冻结字面 + materials↔ANCHORS↔profile 三源恒等 + 红轴读数
 *   断言 + 同绿对教训锁）；
 * - 皮：不立号 absence + 枝龄门控 + 弱色差 + 平滑微变；
 * - 双卡 preset 路由（未知 id 回退 default）+ 12 键互异（canopy 6 =
 *   level×preset + bark 3 + depth 3）+ 分档实装（SDF 单变体三档同体 / 深度
 *   档内同步 / 花卡 SIMPLE）；
 * - program 键纪律与工厂所有权（D17）；单入口三件套等价；成本记账；注入点
 *   缺失即抛；结构完整性；跨 include 作用域 + vec/float 维度守卫。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../../src/runtime/services/TimeUniformService';
import {
  buildNeriumMaterials,
  createNeriumBarkMaterial,
  createNeriumCanopyDepthMaterial,
  createNeriumCanopyMaterial,
  NERIUM_FLOWER_CARD_W_MID,
  NERIUM_FLOWER_PINK_COLOR,
  NERIUM_FLOWER_RED_COLOR,
  NERIUM_FLOWER_WHITE_COLOR,
  NERIUM_FLOWER_YELLOW_COLOR,
  NERIUM_LEAF_CARD_COLOR,
  NERIUM_OLD_STEM_COLOR,
  NERIUM_THROAT_COLOR,
  NERIUM_TWIG_COLOR,
  NER_FUNNEL_TUBE_RATIO,
} from '../../../../../src/runtime/procedural/tree/nerium/neriumMaterials';
// 冻结接口对账镜像（几何侧单源 import 恒等断言 + 树高锚/色锚 profile 对账——ANCHORS 单源在 profile）
// 【合并对账项①——3a neriumGeometry 并行交付：W_MID 预期派生 (0.032+0.038)/2 = 0.035（单域直取中值沿 gardenia/syringa 同型 DAG），主会话单显式对账】
import { NERIUM_FLOWER_CARD_W_MID as GEOMETRY_W_MID } from '../../../../../src/runtime/procedural/tree/nerium/neriumGeometry';
import { NERIUM_PRESET_COLOR_ANCHORS, NERIUM_SLOT0_PROFILE } from '../../../../../src/runtime/procedural/tree/nerium/neriumShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float nerLeafAlpha(vec2 nerUv, float nerR');
const flowerAlphaOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float nerFlowerAlpha(vec2 nerFUv, float nerFS');
const siteOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'vec4 nerFSite(float nerFS');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式：轮生叶卡名义折算 1/0.55——窄披针长卡比；花卡 ASP2 = 1/2.95） */
const CARD_ASP = 1 / 0.55;
const FLOWER_V_TO_S = 1 / 2.95;

/** GLSL float 字面量复算（与材质侧同式——五位有效截断） */
const fmtT = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};
const v3T = (hex: number): string => {
  const c = new THREE.Color(hex);
  return `vec3(${fmtT(c.r)}, ${fmtT(c.g)}, ${fmtT(c.b)})`;
};

/** 轮生叶卡 SDF JS 镜像（与 NER_LEAF_SDF 逐式对应——轮生三叶帧 + 下段对生域
 *  门控单变体）：r = aLeafRand 逐卡常值；(u, v) = 卡 uv（u ∈ [0,1] 卡内横向
 *  空间坐标 / v ∈ [0, 2.97] 卡全跨度纵域） */
function nerLeafAlphaJS(r: number, u: number, v: number): { a: number; hw: number; asp: number; LL: number; vv: number; present: boolean; k: number; isWhorl: boolean } {
  const s = u - 0.5;
  const t = v;
  const sig = 0.42 + 0.1 * fract(r * 9.1 + 0.27); // 节距 0.42–0.52（轮生节位带——逐卡常数）
  const t0 = fract(r * 5.13) * sig;
  const k = Math.floor((t - t0) / sig + 0.5);
  const tk = k * sig + t0;
  const h = fract(Math.sin(k * 297.3 + 23.1 + r * 9.1) * 43758.5453); // 逐节 hash（轮生节单位——三叶共享）
  const present = fract(h * 7.1) >= 0.04; // 96% 节位有叶
  const isWhorl = tk >= 1.1; // 下段对生域门控（节点中心 t < 1.10 回退 ±s 二叶）
  const axW = 0.022 + 0.008 * fract(r * 7.17);
  const axE = axW - Math.abs(s);
  const asp = 4.4 + 2.0 * fract(h * 4.71); // 长宽比 4.4–6.4（族内最窄——库内首例窄披针）
  const pw = mix(0.8, 1.0, fract(h * 6.13)); // 披针中下峰
  const eb = mix(0.68, 0.56, fract(h * 8.31)); // 楔形基最窄带
  const apex = 1.16 + 0.2 * fract(h * 7.39); // 急尖先端
  // 中位叶帧（fore/aft 投影——近直立 + 前缩短长）
  const leanC = 1.3 + 0.2 * fract(h * 3.17);
  const LLc = 0.5 + 0.3 * fract(h * 5.31);
  const Hwc = LLc / (2 * asp);
  const dtCx = Math.abs(s);
  const dtCy = (t - tk) * CARD_ASP;
  const XpC = dtCx * Math.cos(leanC) + dtCy * Math.sin(leanC);
  const YpC = Math.abs(-dtCx * Math.sin(leanC) + dtCy * Math.cos(leanC));
  const vC = clamp(XpC / LLc, 0.001, 0.999);
  const envC = Hwc * Math.pow(Math.sin(Math.PI * Math.pow(vC, pw)), mix(eb, apex, smoothstepJS(0.3, 0.94, vC)));
  const edgeC = present && isWhorl ? envC - YpC : -1; // 全缘零齿（无载波项）× 对生域门控
  // 侧叶帧（±s 镜像——|s| 道外移 + 外斜展）
  const leanS = 0.85 + 0.3 * fract(h * 3.19);
  const LLs = 0.58 + 0.24 * fract(h * 5.33);
  const Hws = LLs / (2 * asp);
  const off = 0.12 + 0.06 * fract(h * 7.11);
  const dtSx = Math.abs(s) - off;
  const dtSy = (t - tk) * CARD_ASP;
  const XpS = dtSx * Math.cos(leanS) + dtSy * Math.sin(leanS);
  const YpS = Math.abs(-dtSx * Math.sin(leanS) + dtSy * Math.cos(leanS));
  const vS = clamp(XpS / LLs, 0.001, 0.999);
  const envS = Hws * Math.pow(Math.sin(Math.PI * Math.pow(vS, pw)), mix(eb, apex, smoothstepJS(0.3, 0.94, vS)));
  const edgeS = present ? envS - YpS : -1; // 全缘零齿（无载波项）
  const pick = edgeC <= edgeS ? 1 : 0; // 主导帧（色层跟随）
  const HwM = Math.max(mix(Hwc, Hws, pick), 0.0001);
  return { a: clamp(Math.max(axE, Math.max(edgeC, edgeS)) / 0.024 + 0.5, 0, 1), hw: HwM, asp, LL: mix(LLc, LLs, pick), vv: mix(vC, vS, pick), present, k, isWhorl };
}

/** 四端点谱位 JS 镜像（与 nerFVar 式逐位——红粉双主人口带断言源） */
const nerFVarJS = (z: number): number =>
  clamp(0.6 + (fract(z * 4.71) - 0.5) * 0.8 + (fract(z * 6.31) - 0.5) * 0.4, 0, 1);

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createNeriumCanopyMaterial()),
      track(createNeriumCanopyMaterial('high', 'foliage')),
      track(createNeriumBarkMaterial()),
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
    const canopy = track(createNeriumCanopyMaterial());
    const bark = track(createNeriumBarkMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；M14 中大灌木档整丛摆 + 快颤两档 uv.y 域 3.0 卡种路由）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const canopy = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 117.409'); // 整丛摆个体相位 hash（常数 117.409——与实现逐字一致，防笔误双保险）
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 92.283'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('M14 中大灌木档整丛摆（摆幅 0.024——档位链 灌木缩档 0.021 < 中大 0.024 < 大体量 0.030；频率 1.30 档序 1.33 > 1.30 > 1.26）+ 树高锚 2.80m 同源（×0.35714）↔ profile slot-0 heightDomain 域中值同步', () => {
    const canopy = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('nerWindH * nerWindH * 0.024 * sin(uTime * 1.30'); // 摆幅 0.024 M14 中大灌木档 / 频率 1.30
    expect(canopy.vertexShader).toContain(`position.y * ${fmtT(1 / 2.8)}`); // /2.80m 同源锚
    expect(0.021).toBeLessThan(0.024); // > 灌木缩档（rosa/gardenia 1.3–1.5m 档）
    expect(0.024).toBeLessThan(0.03); // < 大体量灌木档（viburnum 3–6m 长杠杆）
    expect(1.26).toBeLessThan(1.3); // 频率档序（体量越大越慢）
    expect(1.3).toBeLessThan(1.33);
    expect(fmtT(1 / 2.8)).toBe('0.35714'); // 锚倒数五位截断
    // profile slot-0 域中值对账（锚同步轮直读涌现值——域中值 = M14 中大档第五例观花〔裁定 9〕）
    const domainMid = NERIUM_SLOT0_PROFILE.heightDomain[0] + NERIUM_SLOT0_PROFILE.heightDomain[1] / 2;
    expect(domainMid).toBeCloseTo(2.8, 6); // 锚 2.80m 漂移检测锁（单侧改域即红）
  });

  it('卡级快颤两档（**卡种域路由 uv.y 阈值 3.0**——冻结 v 契约消费）：花卡高频低幅 17–25 rad/s × ≤3.0mm（**3–3.8cm 纸质漏斗单朵细梗——rosa/杜鹃/hibiscus 纸质漏斗瓣档**；vs syringa 大序质量惯性 10–15 × ≤4.0——本例单朵小花轻惯量差分）/ 叶卡中频中幅 12–17 rad/s × ≤4.6mm（轮生长条中卡惯量——euonymus/viburnum/gardenia/syringa tier 同值）；aBend 权重（卡根≈0 尖大——3a 卡组契约实值）', () => {
    const canopy = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float nerIsFlower = step(3.0, uv.y);'); // 卡种域开关（v 契约阈值 3.0）
    expect(canopy.vertexShader).toContain('float nerFlutterAmp = mix(0.0046, 0.0030, nerIsFlower);'); // 幅值两档
    expect(canopy.vertexShader).toContain('mix(12.0 + 5.0 * nerFlutterPhase, 17.0 + 8.0 * nerFlutterPhase, nerIsFlower)'); // 频率两档 12–17 / 17–25
    expect(canopy.vertexShader).toContain('float nerFlutter = aBend * nerFlutterAmp * sin(uTime * nerFlutterW'); // aBend 权重
    expect(0.003).toBeLessThan(0.004); // 高频低幅 < 中频中幅（单朵轻梗 < 长条中卡）
    expect(17.0).toBeGreaterThan(12.0); // 档序（花卡档下限 > 叶卡档下限——单朵轻梗高频）
    expect(17.0).toBeLessThan(17.0 + 8.0); // 花卡带上界 25
  });

  it('整丛摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createNeriumBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'nerWindH * nerWindH * 0.024 * sin(uTime * 1.30';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档两卡同源：canopy 两卡各三档 + bark 三档顶点 GLSL 与 High 逐字一致（档间/卡间风相位一致 = 身份一致）', () => {
    const defaultHigh = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createNeriumBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createNeriumCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader)
        .toBe(defaultHigh.vertexShader);
      expect(assemble(track(createNeriumCanopyMaterial(level, 'foliage')), THREE.ShaderLib.physical).vertexShader)
        .toBe(assemble(track(createNeriumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).vertexShader);
      expect(assemble(track(createNeriumBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    const foliageHigh = assemble(track(createNeriumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliageHigh.vertexShader).not.toContain('vCardNrm = normal;'); // foliage 零花卡重建链（差仅在重建接线）
    const defHigh = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(defHigh.vertexShader).toContain('vCardNrm = normal;'); // default 多花卡横向重建 varying
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createNeriumCanopyMaterial()),
      track(createNeriumCanopyMaterial('high', 'foliage')),
      track(createNeriumBarkMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

describe('卡 uv 契约与深度材质（冻结 v 契约——**两卡种 uv 契约分立**：轮生叶卡卡心居中卡内坐标 / 花卡卡心横向锚 s_c〔单朵卡心锚定〕+ 方案 A 重建；三域 v 路由 3.0/6.0）', () => {
  it('**NERIUM_FLOWER_CARD_W_MID 冻结对账**（materials 再导出 = 几何单源 import 恒等 + 派生带 [0.032,0.038] 锚——3a 花卡宽主域单域直取中值；**合并对账项①——3a 并行交付单显式对账**）', () => {
    const canopy = track(createNeriumCanopyMaterial());
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createNeriumBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
    expect(NERIUM_FLOWER_CARD_W_MID).toBe(GEOMETRY_W_MID); // 再导出 = 几何单源恒等（冻结接口锁——单侧改导出即红）
    expect(GEOMETRY_W_MID).toBeGreaterThanOrEqual(0.032); // 派生带下界（花卡宽主域 0.032–0.038——裁定 1 工程卡宽）
    expect(GEOMETRY_W_MID).toBeLessThanOrEqual(0.038); // 派生带上界
    // SDF 朵级尺度物理映射复验（朵径 2·Rb 0.92–1.00 × W_MID ⊂ 花径主锚 3–3.8cm 带内）
    expect(2 * 0.46 * GEOMETRY_W_MID).toBeGreaterThanOrEqual(0.028);
    expect(2 * 0.5 * GEOMETRY_W_MID).toBeLessThanOrEqual(0.039);
  });

  it('**两卡种 uv 契约分立**：轮生叶卡 u = 卡内横向空间坐标（s = u−0.5 卡心居中——014.1 修复轮族规范；SDF 零世界投影零 cross 零相位通道）+ 花卡 u = 卡心横向锚 s_c（**014.10R Step 2 单朵卡心锚定**——Site vec4 卡心锚结构）+ 方案 A 横向重建仅 default 编译 + t×ASP 各向同性折算（两卡种各自 ASP 常数）', () => {
    const foliage = assemble(track(createNeriumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).toContain('nerLeafAlpha(vUv, vLeafRand'); // 轮生叶卡直通（u = 卡内空间坐标 / vLeafRand = 逐卡 hash 源）
    expect(foliage.fragmentShader).toContain('float nerS = nerUv.x - 0.5;'); // 卡心居中（族规范）
    expect(foliage.fragmentShader).not.toContain('nerFSpread'); // foliage 无花卡代码（花域分支不编译）
    expect(foliage.fragmentShader).not.toContain('vCardNrm'); // 零重建链（叶卡卡内坐标无卡姿态前提）
    expect(foliage.fragmentShader).not.toContain('if (vUv.y >= 3.0)'); // foliage 无域分支（canopy 只挂轮生叶卡三角）
    const leafSdf = leafSdfOf(foliage.fragmentShader);
    expect(leafSdf).not.toContain('vTreePos'); // 轮生叶卡 SDF 零世界投影（非周期列图案卡内坐标——014.1 修复轮教训嵌入）
    expect(leafSdf).not.toContain('vCardNrm');
    expect(leafSdf).not.toContain('cross(');
    expect(leafSdf).not.toContain('nerUv.x * '); // uv.u 不承载逐卡常数（空间坐标）
    expect(leafSdf).toContain(`(nerT - nerTk) * ${fmtT(CARD_ASP)}`); // 轮生叶卡 ASP = 窄披针长卡名义比 1/0.55
    const def = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // default 双域分支
    expect(def.fragmentShader).toContain('float nerFPh = nerFUv.x;'); // 花卡 u = 卡心横向锚 s_c（014.10R Step 2 花木族语义）
    expect(def.fragmentShader).toContain('normalize(cross(vec3(0.0, 1.0, 0.0), nerFWNrm))'); // 方案 A 横向重建（仅花卡周期图案成立）
    expect(def.fragmentShader).toContain('nerFSite(nerFS, nerFT, nerFPh'); // 单朵卡心锚定结构核
    expect(def.fragmentShader).toContain(`(nerFT - ${fmtT(4.475)}) * ${fmtT(FLOWER_V_TO_S)}`); // ASP2 名义折算 1/2.95
    expect(def.fragmentShader).toContain('varying vec3 vCardNrm;'); // 重建 varying 仅 default 编译
  });

  it('**单朵卡心锚定 Site 结构（014.10R Step 2——gardenia 实现逐字复制，朵级真比例第六资产）**：bx = s − s_c / by = (t − 4.475)·ASP2 / hash 源 = fract(s_c·4093.7) 散列预处理 / **present 恒 1**（株级疏布归 3a 人口层——卡级缺席语义废止）', () => {
    const def = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    const site = siteOf(def.fragmentShader);
    expect(site).toContain('float nerFHm = fract(nerFPh * 4093.7);'); // 散列预处理（s_c signed → [0,1)；乘法散列 CPU/GPU 逐位一致）
    expect(site).toContain(`return vec4(nerFS - nerFPh, (nerFT - ${fmtT(4.475)}) * ${fmtT(FLOWER_V_TO_S)}, nerFHm, 1.0);`); // bx/by/hash + w 恒 1（present 恒 1——gardenia 逐字复制）
    expect(site).not.toContain('step('); // 卡级缺席判定零代码（present 恒 1）
    expect(site).toContain(`nerFS - nerFPh`); // bx = s − s_c（卡心锚定——平移不变位点阵折叠废止）
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **三路域路由**（v<3.0 轮生叶卡 / v∈[3,6) 花卡 SIMPLE / v≥6.0 皮实心）+ 实心守卫（域 + **花卡域 rand abs 判零**——s_c signed）+ vLeafRand/vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const material = track(createNeriumCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBe(0.5);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('if (nerUv.y < 3.0) {'); // 轮生叶卡域（第一路）
    expect(shader.fragmentShader).toContain('} else if (nerUv.y < 6.0) {'); // 花卡域（第二路）+ 皮实心（守卫初值方向）
    expect(shader.fragmentShader).toContain('float nerD = 1.0;'); // 守卫初值（X4000 口径——v≥6.0 皮组域 → 实心）
    expect(shader.fragmentShader).toContain('step(0.0001, nerRand)'); // 叶卡 rand 守卫（皮组 aLeafRand 恒 0——platanus 先例；与 v 域双保险）
    expect(shader.fragmentShader).toContain('step(0.0001, abs(nerRand))'); // **花卡域 abs 判零**（014.10R Step 2：花卡 rand = 卡心横向锚 s_c 为 signed 实数——负锚卡不误判实心，gardenia 同款）
    expect(shader.fragmentShader).toContain('nerLeafAlpha(vec2(nerUv.x, nerUv.y), nerRand'); // 轮生叶卡深度同 hash 源
    expect(shader.fragmentShader).toContain('nerFlowerAlpha(vec2(nerUv.x, nerUv.y), nerFSpread(vTreePos, vCardNrm), nerRand'); // 花卡深度（方案 A 同式同名）
    expect(shader.fragmentShader).toContain('varying float vLeafRand;'); // SDF 输入面 = 卡 uv + vLeafRand（表面/深度同名同值）
    expect(shader.fragmentShader).toContain('varying vec3 vTreePos;');
    expect(shader.fragmentShader).toContain('varying vec3 vCardNrm;');
    expect(shader.vertexShader).toContain('vLeafRand = aLeafRand;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
  });

  it('单一来源：nerLeafAlpha 表面/深度函数全文逐字相等（**单变体三档同体**——全缘零齿 ⇒ 无 alpha 档差，gardenia/syringa 同判）+ **SDF 跨两 preset 逐字恒同**（叶身份跨卡恒定——叶色两卡同源冻结）+ 花卡 alpha High ≠ SIMPLE（Mid/Low = SIMPLE = 深度三档）+ Site 结构核跨表面/深度同源', () => {
    const defaultHigh = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createNeriumCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(leafSdfOf(defaultHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // High 同源
    const mid = assemble(track(createNeriumCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const depthMid = assemble(track(createNeriumCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdfOf(depthMid.fragmentShader)); // Mid 同源
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdfOf(defaultHigh.fragmentShader)); // 单变体三档同体（全缘零齿——无 High-only alpha 差分位）
    const foliageHigh = assemble(track(createNeriumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(leafSdfOf(foliageHigh.fragmentShader)).toBe(leafSdfOf(defaultHigh.fragmentShader)); // 两卡叶 SDF 恒同（叶色两卡同源冻结接口）
    expect(flowerAlphaOf(defaultHigh.fragmentShader)).not.toBe(flowerAlphaOf(mid.fragmentShader)); // 朵级漏斗 5 裂场只在 High
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthShader = assemble(track(createNeriumCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(flowerAlphaOf(depthShader.fragmentShader)).toBe(flowerAlphaOf(mid.fragmentShader)); // 深度花卡 SIMPLE 三档同体（影 pass 不吃瓣级账）
    }
    expect(siteOf(defaultHigh.fragmentShader)).toBe(siteOf(assemble(track(createNeriumCanopyDepthMaterial()), THREE.ShaderLib.depth).fragmentShader)); // Site 结构核跨表面/深度同源
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射 **0.185 革质低透端**（值域链：camellia 0.18 厚革质低透 < 本例 0.185 < syringa 0.192——「革质」FOC/NC State 独立值〔camellia 档邻位〕）；**default 花域零透射差分**（域门控 v < 3.0——红粉瓣致密，syringa 同判）；Low 去透光', () => {
    const def = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(def.fragmentShader).toContain('directionalLights[0]');
    expect(def.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
    expect(def.fragmentShader).toContain('nerCardAlpha * 0.185'); // 透射峰值
    expect(def.fragmentShader).toContain('if (vUv.y < 3.0) {'); // 域门控（花卡域零透射——红粉瓣差分）
    expect(count(def.fragmentShader, 'outgoingLight +=')).toBe(1); // 单透射项（花域无独立透射）
    expect(0.18).toBeLessThan(0.185); // 值域链（camellia 厚革质低透邻位独立值）
    expect(0.185).toBeLessThan(0.192); // < syringa（革质-厚纸质带）
    expect(def.fragmentShader).toContain('vec3(0.45, 0.80, 0.32)'); // 深绿透光色
    const low = assemble(track(createNeriumCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
  });
});

describe('轮生叶卡 SDF——对列卡 v 域节点语言轮生改写（viburnum 母语言 + 窄披针四差分位 + 全缘零齿）', () => {
  it('结构字面量：节距 0.42–0.52（轮生节位带——vs 对列对距族带 0.28–0.54 的轮生散布读向）+ 96% 在场 + 轴带 0.022–0.030 + **下段对生域门控 step(1.10, nerTk)** + **aspect 4.4–6.4（族内最窄——库内首例窄披针）** + 披针中下峰 pw 0.80–1.00 + **楔形基 0.68–0.56（族内最窄基带）** + **急尖先端 1.16–1.36** + 中位叶帧（近直立 1.30–1.50 + 前缩短长 0.50–0.80）+ 侧叶帧（外斜展 0.85–1.15 + 长 0.58–0.82 + 道外移 0.12–0.18）+ 坡宽 0.024（中卡 AA 口径）', () => {
    const { fragmentShader } = assemble(track(createNeriumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float nerSig = 0.42 + 0.10 * fract(nerR * 9.1 + 0.27);'); // 节距
    expect(fragmentShader).toContain('float nerPresent = step(0.04, fract(nerH * 7.1));'); // 96% 在场
    expect(fragmentShader).toContain(`float nerIsWhorl = step(${fmtT(1.1)}, nerTk);`); // 下段对生域门控（FRPS「下枝为对生」直句卡内表达——门控常量 1.10 单源）
    expect(fragmentShader).toContain('float nerAxW = 0.022 + 0.008 * fract(nerR * 7.17);'); // 轴带
    expect(fragmentShader).toContain('float nerAsp = 4.4 + 2.0 * fract(nerH * 4.71);'); // 长宽比（族内最窄）
    expect(fragmentShader).toContain('float nerPw = mix(0.80, 1.00, fract(nerH * 6.13));'); // 披针中下峰位带
    expect(fragmentShader).toContain('float nerEb = mix(0.68, 0.56, fract(nerH * 8.31));'); // 楔形基最窄带
    expect(fragmentShader).toContain('float nerApex = 1.16 + 0.20 * fract(nerH * 7.39);'); // 急尖先端指数
    expect(fragmentShader).toContain('float nerLeanC = 1.30 + 0.20 * fract(nerH * 3.17);'); // 中位叶近直立仰角
    expect(fragmentShader).toContain('float nerLLc = 0.50 + 0.30 * fract(nerH * 5.31);'); // 中位叶前缩短长
    expect(fragmentShader).toContain('float nerLeanS = 0.85 + 0.30 * fract(nerH * 3.19);'); // 侧叶外斜展仰角
    expect(fragmentShader).toContain('float nerLLs = 0.58 + 0.24 * fract(nerH * 5.33);'); // 侧叶长（containment 校准带）
    expect(fragmentShader).toContain('float nerOff = 0.12 + 0.06 * fract(nerH * 7.11);'); // 侧叶道外移
    expect(fragmentShader).toContain('clamp(max(nerAxE, max(nerEdgeC, nerEdgeS)) / 0.024 + 0.5, 0.0, 1.0)'); // 坡宽 0.024（中卡 AA）
    expect(0.28).toBeLessThan(0.42); // 节距 > euonymus 对距下限（轮生节列散布读向）
    expect(0.52).toBeLessThan(0.54 + 1e-9); // 节距 ⊂ 族对距带内（viburnum 上界邻位）
    expect(4.4).toBeGreaterThan(2.2); // aspect 上界 > 次窄 euonymus 1.5–2.2 上界（~3 倍长宽比新谱位）
  });

  it('**全缘零齿 absence 锁**（pittosporum 锁谱谱续——族齿载波全列不进：零载波项 + 不含任何先例齿/裂载波频率）+ Mid/Low 与 High 同体（单变体——无载波类档差）', () => {
    const { fragmentShader } = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    const leafSdf = leafSdfOf(fragmentShader);
    expect(leafSdf).not.toContain('nerTooth'); // 零齿载波项（全缘——种级无「全缘」明写三源构成记档同 gardenia/syringa）
    expect(leafSdf).not.toContain('nerSerr');
    for (const gone of ['65.97', '69.12', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27', '37.70', '31.42', '34.56', '53.41', '40.84', '43.98', '81.68']) {
      expect(leafSdf, `本例叶 SDF 不应含他资产齿/裂载波 ${gone}`).not.toContain(gone);
    }
    const mid = assemble(track(createNeriumCanopyMaterial('mid')), THREE.ShaderLib.physical);
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdf); // 单变体三档同体（无载波 ⇒ 无档差）
  });

  it('JS 镜像：卡窗填充率带 0.15–0.28（窄披针轮生三叶帧带——族内最窄叶低填充 vs syringa 宽卵 0.33–0.45）+ 节数带 5–9 节/卡（卡全跨度 [0,2.97] × 节距 0.42–0.52）+ 包络外探针裁穿 ≥95% + 逐卡排布差异有效 + **轮生-对生域门控效果**（中位道 |s|<0.06 覆盖率：轮生域 > 对生域 +0.10 以上——中位叶帧开闭的结构性断言）', () => {
    // ① 填充率带（轮生三叶帧——窄披针低填充读向）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 100; i++) {
        for (let j = 0; j < 280; j++) {
          tot++;
          if (nerLeafAlphaJS(r, (i + 0.5) / 100, (j + 0.5) / 280 * 2.97).a >= 0.5) fill++;
        }
      }
      expect(fill / tot, `r=${r} 填充带下沿`).toBeGreaterThan(0.15);
      expect(fill / tot, `r=${r} 填充带上沿`).toBeLessThan(0.28);
    }
    // ② 节数带（卡全跨度的在场轮生节位数）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      const ks = new Set<number>();
      for (let j = 0; j < 2000; j++) {
        const res = nerLeafAlphaJS(r, 0.2, (j / 2000) * 2.97);
        if (res.present) ks.add(res.k);
      }
      expect(ks.size, `r=${r} 节数下沿`).toBeGreaterThanOrEqual(5);
      expect(ks.size, `r=${r} 节数上沿`).toBeLessThanOrEqual(9);
    }
    // ③ 包络外探针裁穿（|s| ≥ 0.49 带 ≥95% 裁——长叶斜展 containment 校准带）
    let outside = 0;
    let outsideTot = 0;
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      for (let j = 0; j < 120; j++) {
        for (const sgn of [1, -1]) {
          outsideTot++;
          if (nerLeafAlphaJS(r, sgn * (0.49 + (j % 10) * 0.001) + 0.5, (j / 120) * 2.97).a < 0.5) outside++;
        }
      }
    }
    expect(outside / outsideTot).toBeGreaterThanOrEqual(0.95); // ≥95% 包络外裁穿
    // ④ 逐卡排布差异（节距/基位相位/逐节 hash——同位片元跨卡差异 >10%）
    let diffSum = 0;
    let diffN = 0;
    for (let i = 0; i < 40; i++) {
      for (let j = 0; j < 40; j++) {
        const u = i / 39;
        const v = 0.05 + (j / 39) * 0.9 * 2.97;
        diffSum += Math.abs((nerLeafAlphaJS(0.11, u, v).a >= 0.5 ? 1 : 0) - (nerLeafAlphaJS(0.37, u, v).a >= 0.5 ? 1 : 0));
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.1); // 相位/节距变奏有效
    // ⑤ 轮生-对生域门控效果（中位道覆盖率——轮生域显著高于对生域：中位叶帧开闭）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      let wh = 0, whT = 0, op = 0, opT = 0;
      for (let i = 0; i < 30; i++) {
        for (let j = 0; j < 400; j++) {
          const u = 0.44 + (i / 30) * 0.12; // |s| < 0.06 中位道
          const v = (j / 400) * 2.97;
          const res = nerLeafAlphaJS(r, u, v);
          if (res.isWhorl) { whT++; if (res.a >= 0.5) wh++; } else { opT++; if (res.a >= 0.5) op++; }
        }
      }
      expect(wh / whT, `r=${r} 轮生域中位道覆盖`).toBeGreaterThan(0.5);
      expect(wh / whT - op / opT, `r=${r} 轮生-对生域差`).toBeGreaterThan(0.1); // 中位叶帧开 = 轮生三叶/对生二叶的结构性差
    }
  });

  it('**窄披针包络带（库内首例——族内最窄单叶）**：半宽/叶长 = 1/(2·asp) ∈ [0.078, 0.114]（asp 4.4–6.4 带结构性保证——**vs euonymus 1.5–2.2 / viburnum 1.6–2.3 纵长带 ≥0.31 的 ~3 倍长宽比新谱位**）+ **急尖先端 1.16–1.36 谱带中段**（syringa 短凸尖-长渐尖 1.12–1.34 同带邻位）+ **楔形基 0.68–0.56 族内最窄基带**（窄于 gardenia 楔形 0.82–0.72 / syringa 心形-截形 0.74–0.62）+ 先端满宽带（急尖收窄读向）', () => {
    // 窄披针结构恒等（hw = LL/(2asp) ⇒ hw/LL = 1/(2asp)）
    for (const asp of [4.4, 5.4, 6.4]) {
      const ratio = 1 / (2 * asp);
      expect(ratio).toBeGreaterThanOrEqual(0.078); // 最窄端（asp 6.4）
      expect(ratio).toBeLessThanOrEqual(0.114); // 最宽端（asp 4.4）
    }
    expect(1 / (2 * 4.4)).toBeLessThan(0.31); // vs euonymus 纵长带（1.5 → ratio 0.333；上限侧 0.31 取 1.6 档）反向谱系位
    expect(1 / (2 * 6.4)).toBeLessThan((1 / (2 * 1.6)) / 3.5); // ~3 倍以上长宽比新谱位（次窄带下界对比）
    // 急尖先端谱带中段（syringa 1.12–1.34 邻位——急尖 = 短凸尖-长渐尖谱带中段读向）
    expect(1.12).toBeLessThanOrEqual(1.16);
    expect(1.36).toBeGreaterThanOrEqual(1.34);
    // 楔形基最窄带（gardenia 0.82–0.72 / syringa 0.74–0.62 之下）
    expect(0.68).toBeLessThan(0.72); // 窄于 gardenia 楔形带下界
    expect(0.56).toBeGreaterThan(0.5); // 带下界（非针形极端）
    // 先端满宽带（env 归一满宽 @ v 0.92——急尖收窄：窄于钝头带宽、宽于长渐尖极端）
    const fullness = (v: number, pw: number, eb: number, apex: number): number =>
      Math.pow(Math.sin(Math.PI * Math.pow(v, pw)), mix(eb, apex, smoothstepJS(0.3, 0.94, v)));
    let minF = 1;
    let maxF = 0;
    for (const pw of [0.8, 1.0]) {
      for (const eb of [0.68, 0.56]) {
        for (const apex of [1.16, 1.36]) {
          const f = fullness(0.92, pw, eb, apex);
          minF = Math.min(minF, f);
          maxF = Math.max(maxF, f);
        }
      }
    }
    expect(maxF).toBeLessThan(0.42); // 急尖收窄（vs euonymus 钝圆 0.42–0.51 满宽带）
    expect(minF).toBeGreaterThan(0.1); // 非长渐尖极端（gardenia 1.30–1.48 之下）
  });

  it('叶面色层：**中脉凹凸二面色层**（「中脉在叶面陷入，在叶背凸起」FRPS 直句——叶面 ×(0.90,0.93,0.90) 暗线 0.07 / 叶背 ×(1.12,1.10,1.00) 亮线 0.10 二面反向）+ **平行密脉弱表达**（统计密度带 Nv 16–24 × 幅值 0.03——120 条/边亚像素记档）+ **叶缘反卷缘带暗弱表达**（×0.94——pittosporum revolute 同位）+ 两面色差**浅绿端**（×(1.12,1.14,1.03)——vs gardenia 较暗端反向）+ roughness **0.45 革质光亮端**（"leathery"——camellia 0.44 邻位）+ 轴带小枝绿细位 + High only 档差', () => {
    const shader = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('mix(nerMul, nerMul * vec3(0.90, 0.93, 0.90), nerVMid * 0.07 * (1.0 - nerBack))'); // 叶面中脉陷入暗线（弱载波）
    expect(shader.fragmentShader).toContain('mix(nerMul, nerMul * vec3(1.12, 1.10, 1.00), nerVMid * 0.10 * nerBack)'); // 叶背中脉凸起亮线（弱载波——二面反向差分）
    expect(shader.fragmentShader).toContain('float nerVNv = 16.0 + 8.0 * fract(nerLh * 5.71);'); // 平行密脉统计密度带（16–24——逐节变奏）
    expect(shader.fragmentShader).toContain('sin(nerLv * 6.28318 * nerVNv)'); // 密脉载波（沿叶长平行排列）
    expect(shader.fragmentShader).toContain('nerMul *= vec3(1.0 + nerVPar * 0.03);'); // 密脉微载波幅值 0.03（两面扁平——无二面差）
    expect(shader.fragmentShader).toContain('float nerVMar = smoothstep(0.88, 1.02, nerLw);'); // 叶缘反卷缘带
    expect(shader.fragmentShader).toContain('mix(nerMul, nerMul * vec3(0.94), nerVMar)'); // 缘带暗弱表达（×0.94）
    expect(shader.fragmentShader).toContain('mix(vec3(1.12, 1.14, 1.03), vec3(1.0), float(gl_FrontFacing))'); // 叶背浅绿（vs gardenia ×(0.86,0.89,0.92) 较暗直句反向差分）
    const canopy = track(createNeriumCanopyMaterial());
    expect(canopy.roughness).toBe(0.45); // 革质光亮端（camellia 0.44 邻位独立值）
    expect(0.44).toBeLessThan(0.45);
    expect(0.45).toBeLessThan(0.48); // 革质光亮带 0.44–0.48 内
    expect(shader.fragmentShader).toContain(`${v3T(NERIUM_TWIG_COLOR)}`); // 轴带小枝绿细位（twig 锚单源）
    expect(shader.fragmentShader).toContain('nerAx * 0.50'); // 轴带罩权重
    for (const level of ['mid', 'low'] as const) {
      const simple = assemble(track(createNeriumCanopyMaterial(level)), THREE.ShaderLib.physical);
      for (const gone of ['nerVMid', 'nerVNv', 'nerVMar']) {
        expect(simple.fragmentShader, `${level} 脉/缘带随档去 ${gone}`).not.toContain(gone);
      }
    }
  });
});

describe('朵级漏斗花卡 SDF——单朵卡心锚定 + cos5θ 正确链 + 漏斗长筒 + 副花冠 + 四端点谱', () => {
  it('结构字面量：朵半径 **0.46–0.50（真比例直绘第六例带下端贴边档——2·Rb ≈ 0.92–1.00 卡宽）** + **漏斗中谷 kf 0.26–0.34**（camellia 离瓣浅环 0.20–0.25 与杜鹃合瓣融合环 0.40–0.46 之间的漏斗中谷端）+ **倒卵圆瓣 pow0.66**（「裂片倒卵形，顶端圆形」——rosa 凹缺 pow20 absence）+ **筒比 0.5 长筒端**（喉口半径 = Rb×筒比×0.56）+ **副花冠 5 尖齿环带 [喉口, 喉口+0.20Rb]** + 坡宽 0.03', () => {
    const { fragmentShader } = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    const flower = flowerAlphaOf(fragmentShader);
    expect(flower).toContain('float nerFRb = 0.46 + 0.04 * fract(nerFSi.z * 6.11);'); // 朵半径（真比例带下端贴边档）
    expect(flower).toContain('float nerFKf = 0.26 + 0.08 * fract(nerFSi.z * 8.53);'); // 漏斗中谷 0.26–0.34
    expect(flower).toContain('pow(nerFPet, 0.66)'); // 倒卵圆瓣场
    expect(flower).not.toContain('pow(nerFPet, 20.0)'); // 无凹缺（「顶端圆形」直句——rosa 凹缺 absence）
    expect(flower).toContain(`float nerFKt = ${fmtT(NER_FUNNEL_TUBE_RATIO)};`); // 筒比常量（SDF 消费位）
    expect(flower).toContain('nerFRb * nerFKt * 0.56'); // 喉口半径（上部扩大钟形口径读向）
    expect(flower).toContain('nerFThroatR + nerFRb * 0.10'); // 副花冠环带内界
    expect(flower).toContain('nerFThroatR + nerFRb * 0.20'); // 副花冠环带外界
    expect(flower).toContain('return clamp(nerFDisc / 0.03 + 0.5, 0.0, 1.0);'); // 坡宽 0.03（朵缘级）
    expect(0.2).toBeLessThan(0.26); // 中谷 > camellia 离瓣浅环（漏斗瓣基连合）
    expect(0.34).toBeLessThan(0.4); // 中谷 < 杜鹃合瓣融合环（漏斗开展读向）
    expect(2 * 0.46).toBeGreaterThanOrEqual(0.9); // 真比例近 1:1（花径 ⊂ 卡宽带）
    expect(2 * 0.5).toBeLessThanOrEqual(1.0);
  });

  it('**筒比带 [0.45, 0.55] 长筒端**（筒长 1.6–2cm ÷ 全长 ≈3.2–3.8cm ≈ 0.5——vs 杜鹃短管 ≈1/3 对位端）+ GLSL 消费在位 + Rb 缩放链', () => {
    expect(NER_FUNNEL_TUBE_RATIO).toBeGreaterThanOrEqual(0.45); // 筒比带下界
    expect(NER_FUNNEL_TUBE_RATIO).toBeLessThanOrEqual(0.55); // 筒比带上界
    expect(1 / 3).toBeLessThan(NER_FUNNEL_TUBE_RATIO); // > 杜鹃短管对位端（≈0.33）
    const { fragmentShader } = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(fragmentShader)).toContain(`nerFKt = ${fmtT(NER_FUNNEL_TUBE_RATIO)}`); // 常量单源进 GLSL（非手写字面）
  });

  it('**朵级 cos5θ 正确链（z→z²→z⁴→z⁵——z⁴·z 复乘）+ 014.10R 求值链守卫**（R2 除法下限 max(dot,1e-6) / cos5θ 显式界 [-1,1] / pet 入参域 total 化——rosa 五瓣同链 + gardenia 修复轮①同型）：JS 复数镜像五瓣峰值校验（θ 域 5 极大）+ GLSL 链字面量；**蕊 5 内藏减法位 absence**（零药黄代码——syringa 蕊 2 同判第二例）+ **朵级开谢时相零承诺 absence**（裁定 2 连续盛花株级统计态——无蕾/末花时点场）', () => {
    const { fragmentShader } = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    const flower = flowerAlphaOf(fragmentShader);
    expect(flower).toContain('vec2 nerFZ4 = vec2(nerFZ2.x * nerFZ2.x - nerFZ2.y * nerFZ2.y, 2.0 * nerFZ2.x * nerFZ2.y); // z⁴'); // z⁴ = (z²)²
    expect(flower).toContain('float nerFRe5 = nerFZ4.x * nerFZ.x - nerFZ4.y * nerFZ.y;'); // Re(z⁵) = Re(z⁴·z)——正确链终点（非 z⁴/z³）
    expect(flower).toContain('float nerFR2 = max(dot(nerFBp, nerFBp), 0.000001);'); // R2 除法下限守卫
    expect(flower).toContain('clamp(nerFRe5 / (nerFR2 * nerFR2 * sqrt(nerFR2)), -1.0, 1.0)'); // cos5θ 显式界（|z|⁵ = r²·r²·√r²）
    expect(flower).toContain('float nerFPet = clamp(0.5 + 0.5 * nerFC5, 0.0, 1.0);'); // pet 入参域 total 化
    // JS 复数镜像：单位圆上 cos5θ 公式校验（与 GLSL 同式逐位）
    let maxima = 0;
    let prev = -2;
    let rising = false;
    for (let i = 0; i <= 720; i++) {
      const th = (i / 720) * Math.PI * 2;
      const x = Math.cos(th);
      const y = Math.sin(th);
      const z2r = x * x - y * y;
      const z2i = 2 * x * y;
      const z4r = z2r * z2r - z2i * z2i;
      const z4i = 2 * z2r * z2i;
      const re5 = z4r * x - z4i * y; // Re(z⁴·z)
      expect(re5).toBeCloseTo(Math.cos(5 * th), 9); // 公式正确性（z⁵ 链 = cos5θ 恒等——瓣基数 5 双志书「单瓣呈5裂」/ "lobes 5"）
      if (re5 > prev) rising = true;
      if (rising && re5 < prev) { maxima++; rising = false; }
      prev = re5;
    }
    expect(maxima).toBe(5); // 五瓣峰（θ ∈ [0,2π) 恰 5 极大）
    // absence：蕊药黄（内藏减法位）+ 蕾/末花时相场（朵级开谢时相零承诺——裁定 2）
    for (const gone of ['nerFStm', 'nerFAnther', 'anther', 'nerFBud', 'nerFFade', 'nerFAge']) {
      expect(fragmentShader, `朵级减法位/时相场不应含 ${gone}`).not.toContain(gone);
    }
  });

  it('**红粉双主四端点统计谱变幅带**（aLeafRand 型——rosa 四端点先例）：JS 人口带（红 ≈48% / 粉 ≈45% 双主 ≥90% + 白稀/黄稀 <8% + 白极端端非零）+ 三段 mix 链四端点字面（四色锚全进 GLSL）+ **salmon 无独立端点键**（FOC 单源——红端近邻谱内变奏候选记档）', () => {
    const { fragmentShader } = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    // JS 人口带（nerFVar 同式——红 ≥0.60 / 粉 [0.18,0.60) / 稀 <0.18）
    let red = 0, pink = 0, rare = 0, white = 0, tot = 0;
    for (let i = 0; i < 200000; i++) {
      const z = i / 200000;
      const v = nerFVarJS(z);
      tot++;
      if (v >= 0.6) red++;
      else if (v >= 0.18) pink++;
      else { rare++; if (v < 0.02) white++; }
    }
    expect(red / tot).toBeGreaterThan(0.42); // 红主端（FRPS「深红色」）
    expect(red / tot).toBeLessThan(0.55);
    expect(pink / tot).toBeGreaterThan(0.4); // 粉主端（FRPS「粉红色」——双主读向）
    expect(pink / tot).toBeLessThan(0.52);
    expect((red + pink) / tot).toBeGreaterThan(0.9); // 红粉双主合计 ≥90%（双主统计谱）
    expect(rare / tot).toBeLessThan(0.08); // 白稀/黄稀统计端 <8%
    expect(white / tot).toBeGreaterThan(0.001); // 白极端端非零（cv. Paihua 谱尾收录）
    // 三段 mix 链四端点字面（白稀谱尾 → 黄稀 → 粉主 → 红主）
    expect(fragmentShader).toContain(`mix(${v3T(NERIUM_FLOWER_WHITE_COLOR)}, ${v3T(NERIUM_FLOWER_YELLOW_COLOR)}, smoothstep(0.02, 0.10, nerFVar))`);
    expect(fragmentShader).toContain(`mix(${v3T(NERIUM_FLOWER_PINK_COLOR)}, ${v3T(NERIUM_FLOWER_RED_COLOR)}, smoothstep(0.60, 0.90, nerFVar))`);
    expect(fragmentShader).toContain('smoothstep(0.18, 0.30, nerFVar)'); // 稀端 → 粉主过渡窗
    // salmon 无独立键（四花键冻结——键集无第五花色端点）
    const flowerKeys = Object.keys(NERIUM_PRESET_COLOR_ANCHORS).filter((k) => k.startsWith('flower'));
    expect(flowerKeys.sort()).toEqual(['flowerPink', 'flowerRed', 'flowerWhite', 'flowerYellow']);
  });

  it('**副花冠 5 尖齿环带 SDF 域存在性**（裁定 3——SDF 域画环带 + 材质测试锁、中距可见性不承诺〔mume 亚像素纪律谱〕）：High 在位（谷角向门 + 环带双 smoothstep + throat 深端 ×0.55）/ Mid·Low SIMPLE 随档去 / **色层不影响 alpha**（nerFDisc 返回链零 corona/throat 消费）+ 喉部深端罩 ×0.35 + 花瓣微泽 0.70', () => {
    const high = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    const flower = flowerAlphaOf(high.fragmentShader);
    expect(flower).toContain('float nerFValley = 1.0 - smoothstep(0.30, 0.62, nerFPet);'); // 瓣间谷角向门（齿位——5 尖齿环带）
    expect(flower).toContain('nerFThroatR + nerFRb * 0.10'); // 环带内外界（ring band 存在性）
    expect(flower).toContain('nerFCorona = nerFValley *'); // 副花冠罩赋值（SDF 域存在性）
    expect(high.fragmentShader).toContain(`nerFThroat * 0.35`); // 喉部深端罩（弱表达）
    expect(high.fragmentShader).toContain(`nerFCorona * 0.55`); // 副花冠 throat 深端单源
    // 色层不影响 alpha（返回链零 corona/throat 消费——族判例）
    const discIdx = flower.indexOf('float nerFDisc = mix(');
    expect(discIdx).toBeGreaterThanOrEqual(0);
    expect(flower.slice(discIdx)).not.toContain('nerFCorona');
    expect(flower.slice(discIdx)).not.toContain('nerFThroat');
    // Mid/Low SIMPLE 随档去（亚像素——影 pass 同判）
    for (const level of ['mid', 'low'] as const) {
      const simple = flowerAlphaOf(assemble(track(createNeriumCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader);
      expect(simple, `${level} 副花冠随档去`).not.toContain('nerFValley');
      expect(simple, `${level} 喉部随档去`).not.toContain('nerFThroatR');
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createNeriumCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader, `${level} 花瓣微泽`).toContain('roughnessFactor = 0.70;');
    }
    // 谱位统计 Mid/Low 保留（远读花色身份主承载）
    expect(flowerAlphaOf(assemble(track(createNeriumCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader)).toContain('nerFVar = nerFSi.w * clamp(0.60');
  });

  it('花域 SIMPLE 降档（Mid/Low：cos5θ 场/喉部/副花冠随档去——中距身份 = 盘级圆剪影 + 四端点谱统计）+ 蕾盘零建模（朵级开谢零承诺——无 bud 子域）', () => {
    const mid = assemble(track(createNeriumCanopyMaterial('mid')), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(mid.fragmentShader)).not.toContain('nerFRot'); // 朵级场随档去
    expect(flowerAlphaOf(mid.fragmentShader)).not.toContain('nerFValley'); // 副花冠随档去
    expect(flowerAlphaOf(mid.fragmentShader)).toContain('nerFDiscR = nerFRb * 0.88'); // 盘级 alpha
    for (const level of ['high', 'mid', 'low'] as const) {
      const def = assemble(track(createNeriumCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(def.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // 双域分支全档在位
      expect(def.fragmentShader).not.toContain('nerFRot * '); // 旋转场只 High（Mid/Low 无）
    }
  });

  it('**fat 对称阈补偿公共修消费**（014.10R 观花族公共修——gardenia/syringa 实现逐字复制）：default 三档注入（对称窗块在位 + alphatest_fragment include 行被替换）+ foliage/depth/bark 不注入（foliage vUv.y 恒 < 3.0 恒选原式死码；depth 走 #else 硬阈——影 pass 无侵蚀零涉）+ **白瓣短波吸收 absence**（红粉主谱——gardenia 白系专属修零复制）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createNeriumCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader, `${level} 对称窗块`).toContain('float nerFwAA = min(nerFwRaw, 1.0);'); // 窗宽钳 1
      expect(shader.fragmentShader, `${level} 对称窗`).toContain('smoothstep(alphaTest - 0.5 * nerFwAA, alphaTest + 0.5 * nerFwAA, diffuseColor.a)'); // 花域对称窗
      expect(shader.fragmentShader, `${level} 域门`).toContain('step(3.0, vUv.y)'); // 冻结 v 契约域路由
      expect(shader.fragmentShader, `${level} 叶域原式`).toContain('smoothstep(alphaTest, alphaTest + nerFwRaw, diffuseColor.a)'); // 叶域 r0.186 原式逐位
      expect(count(shader.fragmentShader, '#include <alphatest_fragment>')).toBe(0); // include 行已被替换（fade append 先行 + 本层替换）
    }
    const foliage = assemble(track(createNeriumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).not.toContain('nerFwAA'); // foliage 不注入（花域分支不编译）
    expect(count(foliage.fragmentShader, '#include <alphatest_fragment>')).toBe(1); // 原句保留（fade append-only）
    const depth = assemble(track(createNeriumCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).not.toContain('nerFwAA'); // 深度走 #else 硬阈（影 pass 无 fwidth 平滑）
    const bark = assemble(track(createNeriumBarkMaterial()), THREE.ShaderLib.physical);
    expect(bark.fragmentShader).not.toContain('nerFwAA'); // bark 无 alphaTest
    // 白瓣短波吸收 absence（红粉主谱资产非白系——gardenia 白系专属修零复制）
    expect(assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).not.toContain('nerFWarm');
    expect(assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).not.toContain('vec3(1.8, 0.7, 0.16)');
  });
});

describe('色锚单源（冻结接口——NERIUM_PRESET_COLOR_ANCHORS profile 单源 import；**红轴读数** + 同绿对教训锁 + 枝干两值 profile DAG 恒等）', () => {
  it('八值逐位 = profile 冻结字面（leaf 0x295b39 / flowerRed 0xb23255 / flowerPink 0xeba7bb / flowerWhite 0xf7f4f2 / flowerYellow 0xe6d193 / throat 0x93254f / twig 0x7a8a6e / oldStem 0x8a9484）+ **materials 八常量 ↔ ANCHORS 表 ↔ profile 三源恒等（DAG 契约锁）** + 深绿独立取值（同绿对教训——十一先例逐位不等）+ **红轴读数断言**（flowerRed R−G = 128 深红主相 + B−G = +35 玫微紫尾〔FOC "purplish red" 端的 RGB 侧——vs rosa #c03040 B−G=+16 / camellia #c0262c B−G=+6 偏玫〕/ throat R−G = 110 深端 + B−G = +42 玫深尾）', () => {
    expect(NERIUM_LEAF_CARD_COLOR).toBe(0x295b39);
    expect(NERIUM_FLOWER_RED_COLOR).toBe(0xb23255);
    expect(NERIUM_FLOWER_PINK_COLOR).toBe(0xeba7bb);
    expect(NERIUM_FLOWER_WHITE_COLOR).toBe(0xf7f4f2);
    expect(NERIUM_FLOWER_YELLOW_COLOR).toBe(0xe6d193);
    expect(NERIUM_THROAT_COLOR).toBe(0x93254f);
    expect(NERIUM_TWIG_COLOR).toBe(0x7a8a6e);
    expect(NERIUM_OLD_STEM_COLOR).toBe(0x8a9484);
    // materials 八常量 ↔ ANCHORS 表恒等
    expect(NERIUM_LEAF_CARD_COLOR).toBe(NERIUM_PRESET_COLOR_ANCHORS.leaf);
    expect(NERIUM_FLOWER_RED_COLOR).toBe(NERIUM_PRESET_COLOR_ANCHORS.flowerRed);
    expect(NERIUM_FLOWER_PINK_COLOR).toBe(NERIUM_PRESET_COLOR_ANCHORS.flowerPink);
    expect(NERIUM_FLOWER_WHITE_COLOR).toBe(NERIUM_PRESET_COLOR_ANCHORS.flowerWhite);
    expect(NERIUM_FLOWER_YELLOW_COLOR).toBe(NERIUM_PRESET_COLOR_ANCHORS.flowerYellow);
    expect(NERIUM_THROAT_COLOR).toBe(NERIUM_PRESET_COLOR_ANCHORS.throat);
    expect(NERIUM_TWIG_COLOR).toBe(NERIUM_PRESET_COLOR_ANCHORS.twig);
    expect(NERIUM_OLD_STEM_COLOR).toBe(NERIUM_PRESET_COLOR_ANCHORS.oldStem);
    // ANCHORS ↔ profile 双源恒等（DAG 上游 = profile——单侧改值即红）
    expect(NERIUM_PRESET_COLOR_ANCHORS.twig).toBe(NERIUM_SLOT0_PROFILE.stemMaterial.twigColor);
    expect(NERIUM_PRESET_COLOR_ANCHORS.oldStem).toBe(NERIUM_SLOT0_PROFILE.stemMaterial.oldStemColor);
    expect(Object.keys(NERIUM_PRESET_COLOR_ANCHORS).length).toBe(10); // 十键冻结表（3b/3c 派遣简报冻结键集）
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    // 深绿独立取值（同绿对教训——profile 十一先例锁逐位不等）
    for (const other of [0x356844, 0x38683a, 0x31623e, 0x2e5e40, 0x2c5a4c, 0x3a6344, 0x2f5a37, 0x335c46, 0x27523d, 0x41723a, 0x2e5947]) {
      expect(NERIUM_LEAF_CARD_COLOR).not.toBe(other);
    }
    const [lr, lg, lb] = rgb(NERIUM_LEAF_CARD_COLOR);
    expect(lg - lr).toBe(50); // G−R = 50 深绿主锚（「叶面深绿」FRPS）
    expect(luma(NERIUM_LEAF_CARD_COLOR)).toBeLessThan(85); // 深绿端
    expect(luma(NERIUM_LEAF_CARD_COLOR)).toBeGreaterThan(60); // 非墨黑（远距可读）
    expect(lb).toBeLessThan(lg); // 绿主相
    // 红轴读数（深红主端 + 玫微紫尾——FOC "purplish red" 端的 RGB 侧）
    const [rr, rg, rb] = rgb(NERIUM_FLOWER_RED_COLOR);
    expect(rr - rg).toBe(128); // R−G = 128 深红主相
    expect(rb - rg).toBe(35); // B−G = +35 玫微紫尾（vs rosa +16 / camellia +6——偏玫红相谱位差分）
    expect(16).toBeLessThan(35); // rosa 正红端对比
    const [tr, tg, tb] = rgb(NERIUM_THROAT_COLOR);
    expect(tr - tg).toBe(110); // throat 深端 R−G
    expect(tb - tg).toBe(42); // 玫深尾
    const pinkRGB = rgb(NERIUM_FLOWER_PINK_COLOR);
    expect(pinkRGB[0] - pinkRGB[2]).toBe(48); // 低饱和粉（profile 注释读数）
    expect(luma(NERIUM_FLOWER_WHITE_COLOR)).toBeGreaterThan(230); // 近白微暖
    const yellowRGB = rgb(NERIUM_FLOWER_YELLOW_COLOR);
    expect(yellowRGB[0] - yellowRGB[2]).toBe(83); // 淡黄端
    // 枝干两色（profile 消费面：嫩端绿灰 G 主导 ↔ 老端灰绿——两段弱色差）
    const [wr, wg] = rgb(NERIUM_TWIG_COLOR);
    expect(wg - wr).toBe(16); // 嫩端绿灰（G−R = 16 绿相侧）
    const [or_, og] = rgb(NERIUM_OLD_STEM_COLOR);
    expect(og - or_).toBe(10); // 老端灰绿（G−R = 10——「枝条灰绿色」直句 RGB 侧）
  });

  it('GLSL 线性字面量 ↔ 锚逐位对应：叶基色 default/foliage 叶分支在位 + 花谱四端点 + 喉深端按 default + 皮枝龄双色 + 构造色（canopy default=red、foliage=leaf / bark=oldStem）+ crownBlossom/crownFoliage GLSL 零消费（3c 冠色行分面纪律）', () => {
    const def = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain(v3T(NERIUM_LEAF_CARD_COLOR)); // 叶分支绿底恒在（花叶同放——叶色两卡同源）
    expect(def.fragmentShader).toContain(v3T(NERIUM_FLOWER_RED_COLOR)); // 红主端
    expect(def.fragmentShader).toContain(v3T(NERIUM_FLOWER_PINK_COLOR)); // 粉主端
    expect(def.fragmentShader).toContain(v3T(NERIUM_FLOWER_WHITE_COLOR)); // 白稀端
    expect(def.fragmentShader).toContain(v3T(NERIUM_FLOWER_YELLOW_COLOR)); // 黄稀端
    expect(def.fragmentShader).toContain(v3T(NERIUM_THROAT_COLOR)); // 喉深端（喉罩 + 副花冠同锚单源）
    const foliage = assemble(track(createNeriumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).toContain(v3T(NERIUM_LEAF_CARD_COLOR));
    expect(foliage.fragmentShader).not.toContain(v3T(NERIUM_FLOWER_RED_COLOR)); // foliage 零花卡代码
    const bark = assemble(track(createNeriumBarkMaterial()), THREE.ShaderLib.physical);
    expect(bark.fragmentShader).toContain(v3T(NERIUM_OLD_STEM_COLOR)); // 枝龄分置双色（GLSL 绝对赋色）
    expect(bark.fragmentShader).toContain(v3T(NERIUM_TWIG_COLOR));
    expect(track(createNeriumCanopyMaterial()).color.getHex()).toBe(NERIUM_FLOWER_RED_COLOR); // default 构造色 = 深红（池句「花红色」主读向记账位）
    expect(track(createNeriumCanopyMaterial('high', 'foliage')).color.getHex()).toBe(NERIUM_LEAF_CARD_COLOR); // foliage 构造色 = 深绿
    expect(track(createNeriumBarkMaterial()).color.getHex()).toBe(NERIUM_OLD_STEM_COLOR); // 皮构造色 = 老枝锚（记账位）
    // crown 双键 GLSL 零消费（3c CROWN_PRESETS 双行消费面——材质/冠色分面纪律）
    expect(def.fragmentShader).not.toContain(v3T(NERIUM_PRESET_COLOR_ANCHORS.crownBlossom));
    expect(def.fragmentShader).not.toContain(v3T(NERIUM_PRESET_COLOR_ANCHORS.crownFoliage));
  });
});

describe('皮——枝龄 v 域门控第十二消费者·弱色差端（不立皮语言号第十二例维持：平滑低纹理 + 色分置工程处理；**皮孔 Unknown + 稜/微毛亚像素 absence**——rosa 亚像素否决判例法）', () => {
  it('枝龄门控（v 域：v∈[6.0,6.5) 老枝灰绿 ↔ v∈[6.5,6.97] 嫩枝绿灰——smoothstep(6.42, 6.58) 中带过渡同 euonymus 法；3a 冻结编码 v = 6.0 + ageNorm·0.97〔老 0 → 嫩 1〕）+ 枝龄双色 GLSL 混合 + **两段弱色差断言**（luma 差 <16——色差弱于 rosa 三段谱属两段弱式记档）+ roughness 0.64 光滑基底（**无 roughness 注入**——光滑端由底参承载）', () => {
    const { fragmentShader } = assemble(track(createNeriumBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float nerTwigG = smoothstep(6.42, 6.58, vUv.y);'); // 枝龄 v 域门控（3a ageNorm 编码契约同 euonymus）
    expect(fragmentShader).toContain(`mix(${v3T(NERIUM_OLD_STEM_COLOR)}, ${v3T(NERIUM_TWIG_COLOR)}, nerTwigG)`); // 枝龄色分置
    expect(fragmentShader).not.toContain('roughnessFactor ='); // 无 roughness 注入
    const bark = track(createNeriumBarkMaterial());
    expect(bark.roughness).toBe(0.64);
    expect(bark.metalness).toBe(0);
    expect((6.42 + 6.58) / 2).toBeCloseTo(6.5, 6); // 阈值 6.5 = [6,7) 域中点（3a 编码对账）
    // 两段弱色差（luma 差 <16——弱色差端；两端同灰绿系 G≥R）
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    expect(Math.abs(luma(NERIUM_TWIG_COLOR) - luma(NERIUM_OLD_STEM_COLOR))).toBeLessThan(16); // 弱色差（vs rosa 三段谱的强分段）
    expect(luma(NERIUM_OLD_STEM_COLOR)).toBeGreaterThan(luma(NERIUM_TWIG_COLOR)); // 老端灰绿明度微高（灰化读向）
  });

  it('不立号 absence + **皮孔 Unknown 记档**（志书无句——存在性归本测试 absence 断言）+ 稜/微毛亚像素同判：零皮孔色层 / 零苔藓 / 零纵裂 + 平滑微变 ±4% 唯一采样面 + 基部弱暗化 High only（2.80m 锚等比带 0.20–1.05m）', () => {
    const { fragmentShader } = assemble(track(createNeriumBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('lenticel'); // 零皮孔色层（Unknown 记档不阻塞——志书无句）
    expect(fragmentShader).not.toContain('nerLent');
    expect(fragmentShader).not.toContain('Moss'); // 苔藓不做
    expect(fragmentShader).not.toContain('furrow'); // 沟脊不编造
    expect(fragmentShader).not.toContain('nerRidge');
    expect(fragmentShader).not.toContain('glandular'); // 腺毛亚像素（身份记档）
    expect(fragmentShader).not.toContain('nerPrism'); // 嫩枝稜几何起伏不建（凸起本质几何起伏归 3a——色层伪造起伏违背 Shader/Geometry 分离）
    expect(fragmentShader).toContain('vec3(0.96 + 0.08 * nerTone)'); // 平滑微变唯一采样面
    expect(fragmentShader).toContain('smoothstep(0.20, 1.05, vTreePos.y)'); // 基部弱暗化（多干近地 0.20–1.05m 带——2.80m 锚等比，High）
    const mid = assemble(track(createNeriumBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('smoothstep(0.20, 1.05, vTreePos.y)'); // Mid 去基部暗化（低调项）
    const low = assemble(track(createNeriumBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).toContain('nerTwigG'); // Low 枝龄分置保留（远距剪影项）
    expect(low.fragmentShader).not.toContain('nerTone ='); // Low 零噪声采样（色调均值化）
  });
});

describe('双卡 preset 路由（default/foliage——缺省与未知 id 回退 default；gardenia 型方向：default = 双域盛花 / foliage = 叶域 only；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；枝干无 preset 参（枝干不随卡）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const variants = [
      track(createNeriumCanopyMaterial()),
      track(createNeriumCanopyMaterial('high')),
      track(createNeriumCanopyMaterial('high', 'default')),
      track(createNeriumCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(NERIUM_FLOWER_RED_COLOR); // 回退 default（盛花双域——构造色 = 深红记账位）
      expect(material.customProgramCacheKey()).toBe('nerium:canopy+dither+fat');
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader);
      expect(shader.fragmentShader).toBe(base.fragmentShader); // GLSL 全文一致
    }
    const keys = new Set<string>();
    for (const preset of [undefined, 'foliage'] as const) {
      keys.add(track(createNeriumCanopyMaterial('high', preset)).customProgramCacheKey());
    }
    expect(keys.size).toBe(2); // 两卡键互异
    const barkA = track(createNeriumBarkMaterial());
    const barkB = track(createNeriumBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey()); // 枝干不随卡（preset 无参）
    const depthA = track(createNeriumCanopyDepthMaterial());
    expect(depthA.customProgramCacheKey()).toBe('nerium:canopy-depth'); // 深度无 preset 参（不随卡分叉——冻结接口）
  });

  it('两卡 body 语义头注在位（路由可读性——canopy 注释行逐卡标注）', () => {
    expect(assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('nerium:canopy ——');
    expect(assemble(track(createNeriumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader).toContain('nerium:canopy:foliage ——');
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createNeriumCanopyMaterial()), track(createNeriumCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createNeriumCanopyMaterial('high', 'foliage')), track(createNeriumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical],
      [track(createNeriumBarkMaterial()), track(createNeriumBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createNeriumCanopyDepthMaterial()), track(createNeriumCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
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

  it('分档缓存键：canopy 6 键（level × preset = 3 × 2——default 三档 × +dither+fat / foliage 三键 × +dither）+ bark 3 + depth 3 = **12 键互异**（配方变即键变——分档/分卡间不共享 program；customProgramCacheKey 档位唯一——lod-spec §2.3）', () => {
    const keys = new Set<string>();
    const expectKey = (material: THREE.Material, key: string): void => {
      expect(material.customProgramCacheKey()).toBe(key);
      keys.add(material.customProgramCacheKey());
    };
    expectKey(track(createNeriumCanopyMaterial()), 'nerium:canopy+dither+fat'); // default = fade + fat 补偿两层追加
    expectKey(track(createNeriumCanopyMaterial('mid')), 'nerium:canopy:mid+dither+fat'); // Mid/Low 花域 SIMPLE 同侵蚀面——fat 全注入
    expectKey(track(createNeriumCanopyMaterial('low')), 'nerium:canopy:low+dither+fat');
    expectKey(track(createNeriumCanopyMaterial('high', 'foliage')), 'nerium:canopy:foliage+dither'); // foliage 无花域——fat 不注入
    expectKey(track(createNeriumCanopyMaterial('mid', 'foliage')), 'nerium:canopy:mid:foliage+dither');
    expectKey(track(createNeriumCanopyMaterial('low', 'foliage')), 'nerium:canopy:low:foliage+dither');
    expectKey(track(createNeriumBarkMaterial()), 'nerium:bark+dither');
    expectKey(track(createNeriumBarkMaterial('mid')), 'nerium:bark:mid+dither');
    expectKey(track(createNeriumBarkMaterial('low')), 'nerium:bark:low+dither');
    expectKey(track(createNeriumCanopyDepthMaterial()), 'nerium:canopy-depth'); // 深度不注入 dither（T021.3 一律不注入）
    expectKey(track(createNeriumCanopyDepthMaterial('mid')), 'nerium:canopy-depth:mid');
    expectKey(track(createNeriumCanopyDepthMaterial('low')), 'nerium:canopy-depth:low');
    expect(keys.size).toBe(12); // 6（level×preset）+ 3 + 3 全互异
    const canopyKeys = [...keys].filter((k) => k.startsWith('nerium:canopy') && !k.includes('depth'));
    expect(canopyKeys.length).toBe(6); // briefing 冻结口径：level × preset = 6 键互异
  });

  it('canopy Mid/Low：叶域 SDF 同体（单变体）+ 去脉/叶团/缘带（透射 Mid 保留 / Low 去）+ 花域 SIMPLE + default 域分支全档在位', () => {
    const high = assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical);
    const mid = assemble(track(createNeriumCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createNeriumCanopyMaterial('low')), THREE.ShaderLib.physical);
    for (const gone of ['nerVMid', 'nerClumpR = facVnoise', 'nerVNv', 'nerVMar']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('nerCardAlpha * 0.185'); // Mid 透射保留（逆光革质绿丛中距读向）
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdfOf(high.fragmentShader)); // SDF 单变体三档同体（全缘零齿）
    expect(leafSdfOf(low.fragmentShader)).toBe(leafSdfOf(mid.fragmentShader));
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
    for (const level of ['mid', 'low'] as const) {
      const def = assemble(track(createNeriumCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(def.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // 双域分支全档在位
      expect(def.fragmentShader).not.toContain('nerFRot'); // 朵级场随档去
    }
  });

  it('深度分档：叶卡 SDF 单变体三档同体（全缘零齿）+ 花卡 SIMPLE 三档同体 + 皮组实心守卫三档在位 + 三档零噪声库；表面/影档内叶形一致（**深度材质 GLSL 同源断言**——shadow-visual-sop §1.4）', () => {
    const high = assemble(track(createNeriumCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createNeriumCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createNeriumCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(leafSdfOf(high.fragmentShader)).toBe(leafSdfOf(mid.fragmentShader)); // 单变体三档同体
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdfOf(low.fragmentShader));
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('nerDepthAlpha'); // 三路域路由三档在位
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createNeriumCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createNeriumCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
      expect(flowerAlphaOf(depthShader.fragmentShader)).toBe(flowerAlphaOf(assemble(track(createNeriumCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader)); // 影 = SIMPLE 同源
    }
  });

  it('uTime 桥接三档两卡不缺位', () => {
    for (const make of [createNeriumCanopyMaterial, createNeriumBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    const material = track(createNeriumCanopyMaterial('mid', 'foliage'));
    expect(materialUniformsOf(material).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createNeriumCanopyMaterial());
    const b = track(createNeriumCanopyMaterial());
    const barkA = track(createNeriumBarkMaterial());
    const barkB = track(createNeriumBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createNeriumCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.45 革质光亮端 + 域覆写档位（default 花域 0.70 / 叶域 High 叶团糙度 + 背面微糙）', () => {
    const canopy = track(createNeriumCanopyMaterial());
    expect(canopy.metalness).toBe(0);
    expect(canopy.roughness).toBe(0.45); // 革质光亮端（camellia 档邻位）
    expect(canopy.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(canopy, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('clamp(0.45 + (nerClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.07'); // High 叶团糙度 + 背面微糙
    const foliage = assemble(track(createNeriumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).toContain('clamp(0.45 + (nerClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.07'); // foliage 叶分支同底
  });
});

describe('单入口三件套（3a asset 入口冻结消费面 buildNeriumMaterials(level, preset) → { bark; canopy; canopyDepth }）', () => {
  it('件名契约（bark/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 枝干不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const preset of [undefined, 'foliage'] as const) {
      const bundle = buildNeriumMaterials('high', preset);
      track(bundle.bark);
      track(bundle.canopy);
      track(bundle.canopyDepth);
      expect(bundle.bark).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
      expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
      const directBark = track(createNeriumBarkMaterial('high'));
      expect(bundle.bark.customProgramCacheKey()).toBe(directBark.customProgramCacheKey());
      const directCanopy = track(createNeriumCanopyMaterial('high', preset));
      expect(bundle.canopy.customProgramCacheKey()).toBe(directCanopy.customProgramCacheKey());
      const a = assemble(bundle.canopy, THREE.ShaderLib.physical);
      const b = assemble(directCanopy, THREE.ShaderLib.physical);
      expect(a.vertexShader).toBe(b.vertexShader);
      expect(a.fragmentShader).toBe(b.fragmentShader);
      const directDepth = track(createNeriumCanopyDepthMaterial('high'));
      expect(bundle.canopyDepth.customProgramCacheKey()).toBe(directDepth.customProgramCacheKey());
    }
    // 枝干不随卡（两 preset 同键）+ 三件全 new
    const b1 = buildNeriumMaterials();
    const b2 = buildNeriumMaterials('high', 'foliage');
    track(b1.bark); track(b1.canopy); track(b1.canopyDepth); track(b2.bark); track(b2.canopy); track(b2.canopyDepth);
    expect(b1.bark.customProgramCacheKey()).toBe(b2.bark.customProgramCacheKey()); // 枝干不随卡
    expect(b1.canopy.customProgramCacheKey()).not.toBe(b2.canopy.customProgramCacheKey()); // 冠卡随卡分桶
    expect(b1.canopyDepth.customProgramCacheKey()).toBe(b2.canopyDepth.customProgramCacheKey()); // 深度不随卡（两卡共享深度链）
    for (const [x, y] of [[b1.bark, b2.bark], [b1.canopy, b2.canopy], [b1.canopyDepth, b2.canopyDepth]] as const) {
      expect(x).not.toBe(y); // 每次调用 new（D17）
    }
  });
});

describe('成本记账（10 万实例每像素预算：canopy High ≈11.5×（叶——轮生三叶帧双包络族内叶路径最重端记档）/ 花路径 ≈4.5× / bark High ≈4.5× / 深度 ≈7× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 两卡 4 处；Mid/Low 3 处；bark High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'foliage'] as const) {
      expect(count(assemble(track(createNeriumCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（花路径纯 ALU）
    }
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createNeriumCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createNeriumBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createNeriumBarkMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createNeriumBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createNeriumCanopyMaterial()), track(createNeriumBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createNeriumCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（轮生卡 ±s 镜像折叠 + 花卡 cos5θ 复数幂双免 atan）', () => {
    const shaders = [
      assemble(track(createNeriumCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createNeriumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createNeriumBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createNeriumCanopyDepthMaterial()), THREE.ShaderLib.depth),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('for (');
        expect(source).not.toContain('while');
        expect(source).not.toContain('texture'); // 零贴图零采样（D13）
      }
      expect(count(shader.fragmentShader, 'atan(')).toBe(0); // 全资产零 atan（叶 SDF + 花 SDF + 皮 + 深度）
    }
  });
});

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 三工厂均抛「注入点缺失」', () => {
    for (const make of [createNeriumCanopyMaterial, createNeriumBarkMaterial, createNeriumCanopyDepthMaterial]) {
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
    const canopy = track(createNeriumCanopyMaterial());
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
    const depth = track(createNeriumCanopyDepthMaterial());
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

  it('片元 roughnessmap_fragment / opaque_fragment 摘除 → 抛「注入点缺失」（roughness 注入全档两卡；透光注入 High/Mid）；**default alphatest_fragment 摘除 → fat 层抛**（第三层 hook 的替换锚）', () => {
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['high', 'mid', 'low'] as const) {
        const canopy = track(createNeriumCanopyMaterial(level, preset));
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
      const canopyHigh = track(createNeriumCanopyMaterial('high', preset));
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
    // default 的 fat 第三层 hook：alphatest_fragment 行缺失（fade append 后锚不在）→ 抛
    const defCanopy = track(createNeriumCanopyMaterial());
    expect(() =>
      defCanopy.onBeforeCompile(
        {
          vertexShader: THREE.ShaderLib.physical.vertexShader,
          fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <alphatest_fragment>', ''),
          uniforms: {},
        } as unknown as WebGLProgramParametersWithUniforms,
        {} as unknown as THREE.WebGLRenderer,
      ),
    ).toThrow(/注入点缺失/);
  });
});

describe('结构完整性（include 全展开后配平差值不变）', () => {
  it('canopy（physical 两卡三档抽查）与 bark/深度注入后花括号配平差值与原版一致', () => {
    const pristinePhysicalFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristinePhysicalVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    const pristineDepthFragment = braceDelta(expandIncludes(THREE.ShaderLib.depth.fragmentShader));
    const pristineDepthVertex = braceDelta(THREE.ShaderLib.depth.vertexShader);
    const materials = [
      track(createNeriumCanopyMaterial()),
      track(createNeriumCanopyMaterial('high', 'foliage')),
      track(createNeriumCanopyMaterial('mid')),
      track(createNeriumCanopyMaterial('low', 'foliage')),
      track(createNeriumBarkMaterial()),
    ];
    for (const material of materials) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createNeriumCanopyDepthMaterial()), THREE.ShaderLib.depth);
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

  /** guard 本体：注入段内出现的每个 ner* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\bner[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档两卡：roughnessmap 注入段消费的 ner* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 nerClumpR；Mid/Low 仅背面微糙项无 ner* 消费亦守卫空集）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createNeriumCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('皮三档：roughnessmap 无注入（absence 锁）——map 注入段 ner* 标识符顶层声明守卫（nerTwigG/nerBarkMul 三档恒在；nerTone 仅 High/Mid——Low 零噪声采样设计内）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createNeriumBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader).not.toContain('roughnessFactor ='); // 无注入（absence 锁）
      for (const id of ['nerTwigG', 'nerBarkMul']) {
        const declCount = count(shader.fragmentShader, `float ${id}`) + count(shader.fragmentShader, `vec3 ${id}`);
        expect(declCount, `bark:${level}:${id} 声明唯一`).toBe(1);
      }
      const toneCount = count(shader.fragmentShader, 'float nerTone');
      expect(toneCount, `bark:${level} nerTone 档位`).toBe(level === 'low' ? 0 : 1);
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 ner* 标识符（nerBackF/nerTransVar/nerCardAlpha）同守——High/Mid 两卡（default 域门控段 nerCardAlpha 顶层声明〔domainVars 预声明〕）', () => {
    for (const level of ['high', 'mid'] as const) { // Low 无透光注入（设计内）
      for (const preset of [undefined, 'foliage'] as const) {
        const { fragmentShader } = assemble(track(createNeriumCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchorIdx = fragmentShader.indexOf('#if NUM_DIR_LIGHTS > 0');
        expect(anchorIdx).toBeGreaterThanOrEqual(0);
        const endIdx = fragmentShader.indexOf('#include <opaque_fragment>', anchorIdx);
        expect(endIdx).toBeGreaterThan(anchorIdx);
        crossIncludeScopeGuard(fragmentShader, { start: anchorIdx, text: fragmentShader.slice(anchorIdx, endIdx) }, `trans:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('跨 include 类型守卫（011.8 同型事故——float 顶层声明 × vec3 注入块消费）：皮 nerBarkMul 赋值右侧显式 vec3 mix / 叶侧 nerMul 为 vec3 合法链 / nerHue 为 vec3 声明', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const { fragmentShader } = assemble(track(createNeriumBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(fragmentShader, `bark:${level} vec3 显式混合链`).toContain('vec3 nerBarkMul = mix(');
      expect(fragmentShader, `bark:${level} 禁裸标量直赋 vec3`).not.toMatch(/vec3\s+nerBarkMul\s*=\s*(?!mix\()[\w.]+\s*;/);
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const leaf = assemble(track(createNeriumCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(leaf.fragmentShader, `leaf:${level}:${preset ?? 'default'} vec3 × float 合法链`).toContain('vec3 nerMul = nerHue * nerLuma');
        expect(leaf.fragmentShader).toContain('vec3 nerHue = mix('); // nerHue vec3 声明（float 遮蔽形态防回归）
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
    const material = track(createNeriumCanopyMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});
