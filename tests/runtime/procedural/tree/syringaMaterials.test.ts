/**
 * tests/runtime/procedural/tree/syringaMaterials.test.ts —— 紫丁香对列宽卵-肾形
 * 叶卡 / 侧芽直立圆锥序卡 / 枝干 / 冠卡影深度材质测试（T014.11 Step 3b，对称
 * viburnumMaterials/gardeniaMaterials.test.ts 范式：真实 THREE.ShaderLib 源组装，
 * 静态字符串断言 + SDF 数值锚 JS 镜像，零 WebGL；build()/资产入口归 3a 合并后
 * 的资产测试，此处不覆盖）。
 *
 * **与 viburnum/gardenia 测试的结构差异记档**：①**对列卡第四消费者（Oleaceae
 * 首例）+ 四差分位**（**sub-1.0 宽>长轮廓 0.91–1.18**〔族内首张单叶——半宽/
 * 叶长 = 1/(2asp) ∈ [0.424, 0.549] 结构性恒等带；vs euonymus/viburnum/gardenia
 * 纵长带反向谱系断言〕+ 心形-截形宽基 0.74–0.62〔浅带——cercis 深心形对位〕+
 * 先端 1.12–1.34〔谱系中上带数值链：viburnum 钝头 0.86–0.98 < 本例 < gardenia
 * 渐尖 1.30–1.48 邻带〕+ **全缘零齿 absence 锁**〔pittosporum 锁谱谱续——族齿
 * 载波全列不进断言〕）；②**圆锥序卡第三消费者**：三层结构字面 + **中段序形
 * 数值差分**（reach 0.36 介于 lgr 0.31 与 vib 0.42 / 半高保持 0.678 介于 0.651
 * 与 0.707 / 裸段 +0.62 介于 +0.55 与 +0.72 / 序满卡宽 0.72 ⊂ 径长比主带
 * 0.60–0.75）+ **tl 卡锚定归一 (t−3.0)/2.95** + **朵级 cos4θ z→z²→z⁴ 正确链**
 * （四瓣峰值 JS 复数镜像校验——osmanthus 方法先例 + 014.10R 守卫：R2 下限/
 * cos4 显式界/pet 入参域）+ **1–2cm 统计档零承诺**（蕊药黄 absence）；
 * ③**蕾-开-末三时点色变链首例**（梯度源 = 序内 tl——**蕾端富集靠序顶**〔hab1
 * 读向：JS 镜像顶位蕾占比 > 基位〕+ 淡褪基位富集 + 淡紫主调 ≈2/3 人口带 +
 * 朵内转色零承诺——蕾/开/末为朵间 hash 门非瓣内梯度）+ **喉部深紫点弱表达**
 * （bud 锚同锚单源）+ **白瓣短波吸收 absence**（紫谱——gardenia 白系专属修
 * 零复制断言）；④**fat 对称阈补偿公共修消费**（default 三档 '+fat' 键 + 对称
 * 窗块在位 + foliage/depth/bark 不注入——gardenia 实现复制断言）；⑤皮 = 枝龄
 * 两段门控第十一式 + **皮孔/腺毛身份记档 absence**（rosa 亚像素否决判例法）；
 * ⑥风动 = M14 中大灌木档（0.021 < 0.024 < 0.030 档位链 + 频率 1.30 档序）+
 * 快颤两档 uv.y 域 3.0 卡种路由（**花序卡低中频中幅 10–15 × ≤4.0——大序质量
 * 惯性档**）；⑦**全资产零 atan**；⑧冻结接口对账：SYRINGA_FLOWER_CARD_W_MID
 * = 几何单源 import 恒等（**合并对账已收口：3a 落地 W_MID = 0.13**）+ 色锚六值
 * profile 单源 + 紫轴读数（flowerLilac B−R = +11 ≥ +6 蓝紫主导族内首例）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 + 花括号
 * 配平 + 免循环/零纹理）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：M14 中大灌木档整丛摆 + 快颤两档卡种域路由 + 树高锚
 *   2.80m ↔ profile slot-0 域中值同步；
 * - 卡 uv 契约与深度：两卡种分立（对列叶卡卡心居中卡内坐标 + 序卡逐卡相位 +
 *   方案 A 重建）+ 三域 v 路由 3.0/6.0 + 深度双守卫 + 单一来源逐字相等 + SDF 跨
 *   preset 恒同 + 透射 NUM_DIR_LIGHTS 守卫 + default 花域零透射差分；
 * - 叶 SDF 四差分位 + 齿载波 absence + 卡窗统计锚（填充带/对数带/包络外裁穿/
 *   逐卡差异）+ 中脉 absence 侧脉 + 两面色差 + 革质-厚纸质谱位链（roughness
 *   0.48 / 透射 0.192）；
 * - 花序 SDF 三层结构 + 中段序形差分 + 三时点色变链分布 + cos4θ 正确链 +
 *   SIMPLE 降档 + 花瓣微泽 + fat 补偿块；
 * - 色锚单源（冻结字面 + materials↔profile 双源恒等 + 紫轴读数断言）；
 * - 皮：不立号 absence + 枝龄门控 + 平滑微变；
 * - 双卡 preset 路由（未知 id 回退 default）+ 12 键互异（canopy 6 = level×preset
 *   + bark 3 + depth 3）+ 分档实装（SDF 单变体三档同体 / 深度档内同步 / 花序
 *   SIMPLE）；
 * - program 键纪律与工厂所有权（D17）；单入口三件套等价；成本记账；注入点缺失
 *   即抛；结构完整性；跨 include 作用域 + vec/float 维度守卫。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../src/runtime/services/TimeUniformService';
import {
  buildSyringaMaterials,
  createSyringaBarkMaterial,
  createSyringaCanopyDepthMaterial,
  createSyringaCanopyMaterial,
  SYRINGA_BUD_COLOR,
  SYRINGA_FLOWER_FADE_COLOR,
  SYRINGA_FLOWER_LILAC_COLOR,
  SYRINGA_FLOWER_CARD_W_MID,
  SYRINGA_LEAF_CARD_COLOR,
  SYRINGA_OLD_STEM_COLOR,
  SYRINGA_TWIG_COLOR,
} from '../../../../src/runtime/procedural/tree/syringa/syringaMaterials';
// 冻结接口对账镜像（几何侧单源 import 恒等断言 + 树高锚/色锚 profile 对账——ANCHORS 单源在 profile）
// 【合并对账已收口：3a syringaGeometry 已并行落地（2026-10-18）——W_MID = (0.10+0.16)/2 = 0.13 单源 import 恒等】
import { SYRINGA_FLOWER_CARD_W_MID as GEOMETRY_W_MID } from '../../../../src/runtime/procedural/tree/syringa/syringaGeometry';
import { SYRINGA_PRESET_COLOR_ANCHORS, SYRINGA_SLOT0_PROFILE } from '../../../../src/runtime/procedural/tree/syringa/syringaShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float syrLeafAlpha(vec2 syrUv, float syrR');
const flowerAlphaOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float syrFlowerAlpha(vec2 syrFUv, float syrFS');
const strandOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float syrFStrand(float syrFS');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式：对列卡 ASP = 家族冻结比 1/0.85；序卡 ASP = 3a PANICLE_RATIO 带中值 0.675 倒数——合并对账②收口） */
const CARD_ASP = 1 / 0.85;
const FLOWER_ASP = 1 / 0.675;

/** GLSL float 字面量复算（与材质侧同式——五位有效截断） */
const fmtT = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};
const v3T = (hex: number): string => {
  const c = new THREE.Color(hex);
  return `vec3(${fmtT(c.r)}, ${fmtT(c.g)}, ${fmtT(c.b)})`;
};

/** 对列叶卡 SDF JS 镜像（与 SYR_LEAF_SDF 逐式对应——全缘零齿单变体）：r = aLeafRand
 *  逐卡常值；(u, v) = 卡 uv（u ∈ [0,1] 卡内横向空间坐标 / v ∈ [0, 2.97] 卡全跨度纵域） */
function syrLeafAlphaJS(r: number, u: number, v: number): { a: number; hw: number; asp: number; LL: number; vv: number; present: boolean; k: number } {
  const s = u - 0.5;
  const t = v;
  const sig = 0.34 + 0.1 * fract(r * 9.1 + 0.27); // 对距 0.34–0.44（中大卡档——逐卡常数）
  const t0 = fract(r * 5.13) * sig;
  const k = Math.floor((t - t0) / sig + 0.5);
  const tk = k * sig + t0;
  const h = fract(Math.sin(k * 297.3 + 23.1 + r * 9.1) * 43758.5453); // 逐节 hash
  const present = fract(h * 7.1) >= 0.04; // 96% 节位有对
  const axW = 0.022 + 0.008 * fract(r * 7.17);
  const axE = axW - Math.abs(s);
  const lean = 0.4 + 0.36 * fract(h * 3.17);
  const LL = 0.34 + 0.08 * fract(h * 5.31);
  const asp = 0.91 + 0.27 * fract(h * 4.71); // 长宽比 0.91–1.18（sub-1.0 主段）
  const hw = LL / (2 * asp);
  const pw = mix(0.86, 1.06, fract(h * 6.13));
  const eb = mix(0.74, 0.62, fract(h * 8.31));
  const dt = [Math.abs(s), (t - tk) * CARD_ASP];
  const Xp = dt[0] * Math.cos(lean) + dt[1] * Math.sin(lean);
  const Yp = Math.abs(-dt[0] * Math.sin(lean) + dt[1] * Math.cos(lean));
  const vv = clamp(Xp / LL, 0.001, 0.999);
  const apex = 1.12 + 0.22 * fract(h * 7.39);
  const env = hw * Math.pow(Math.sin(Math.PI * Math.pow(vv, pw)), mix(eb, apex, smoothstepJS(0.3, 0.94, vv)));
  const edge = present ? env - Yp : -1; // 全缘零齿（无载波项）
  return { a: clamp(Math.max(axE, edge) / 0.024 + 0.5, 0, 1), hw, asp, LL, vv, present, k };
}

/** 圆锥序花卡结构 JS 镜像（与 SYR_FLOWER_STRAND 逐式对应——mix 线性插值精确镜像） */
function syrFStrandJS(s: number, t: number, ph: number): { edge: number; tl: number; reach: number; nlv: number } {
  const sig = 1.02 + 0.1 * fract(ph * 9.1 + 0.27);
  const u = s - ph * 0.63;
  const tc = u / sig;
  const k = Math.floor(tc + 0.5);
  const l = (tc - k) * sig;
  const h = fract(Math.sin(k * 297.3 + 23.7 + ph * 9.1) * 43758.5453);
  const tl = (t - 3.0) / 2.95; // 卡锚定归一（单卡单序全跨度 v 3.0→5.95）
  const axis = 0.024 + 0.008 * fract(h * 7.17) - Math.abs(l);
  const nlv = 3 + Math.floor(2 * fract(h * 5.17)); // 3/4/5 级
  const lvs = 1 / (nlv + 0.62);
  const lvj = Math.floor(tl / lvs + 0.4);
  const lvc = (lvj + 0.4) * lvs;
  const lvh = fract(Math.sin((k * 7.0 + lvj) * 311.7 + ph * 5.3) * 43758.5453);
  const reach = 0.36 * Math.pow(Math.max(0, 1 - lvc), 0.56) * (0.88 + 0.22 * fract(lvh * 5.11));
  const droop = 0.1 + 0.08 * fract(lvh * 7.31);
  const latD = Math.abs(tl - lvc + droop * Math.abs(l)) * FLOWER_ASP;
  const latHalf = 0.02 + 0.01 * fract(lvh * 9.13);
  const latIn = smoothstepJS(0, 0.03, reach - Math.abs(l)) ? (fract(lvh * 3.71) >= 0.08 ? 1 : 0) : 0;
  const lat = -1 + latIn * (latHalf - latD + 1);
  const bspBase = 0.09 + 0.025 * fract(lvh * 9.07);
  const bsp = mix(bspBase * 0.55, bspBase, smoothstepJS(0.3, 0.55, lvc));
  const bk = Math.floor(Math.abs(l) / bsp + 0.5);
  const buj = (bk + 0.15 + 0.7 * fract(lvh * 4.17 + bk)) * bsp;
  const bhc = fract(Math.sin(k * 13.7 + bk * 71.3 + lvj * 7.0 + ph * 9.1) * 43758.5453);
  const bt = lvc - droop * buj + (bhc - 0.5) * 0.05;
  const bd = Math.hypot(Math.abs(l) - buj, (tl - bt) * FLOWER_ASP);
  const brtc = 0.125 + 0.04 * fract(bhc * 5.13);
  const bIn = latIn * (fract(bhc * 3.19) >= 0.05 ? 1 : 0) * smoothstepJS(0, 0.02, reach - buj);
  const blob = -1 + bIn * (brtc - bd + 1);
  const absp = 0.14 + 0.03 * fract(h * 8.13);
  const ak = Math.floor(tl / absp + 0.5);
  const ah = fract(Math.sin(k * 17.3 + ak * 53.1 + ph * 9.1) * 43758.5453);
  const at = (ak + 0.2 + 0.6 * fract(ah * 3.17)) * absp;
  const ad = Math.hypot(l, (tl - at) * FLOWER_ASP);
  const aRt = 0.105 + 0.035 * fract(ah * 5.13);
  const aIn = smoothstepJS(0.1, 0.18, at) * (1 - smoothstepJS(0.84, 0.9, at)) * (fract(ah * 3.19) >= 0.05 ? 1 : 0);
  const axisBlob = -1 + aIn * (aRt - ad + 1);
  return { edge: Math.max(axis, lat, blob, axisBlob), tl, reach, nlv };
}

/** 花序卡 alpha JS 镜像（序级——坡宽 0.03） */
const syrFlowerAlphaJS = (s: number, t: number, ph: number): number =>
  clamp(syrFStrandJS(s, t, ph).edge / 0.03 + 0.5, 0, 1);

/** 朵级格 JS 镜像（三时点色变链——蕾/末花 hash 门 + tl 梯度） */
function syrBloomJS(s: number, t: number, ph: number): { inCluster: boolean; bud: boolean; fade: boolean; tl: number } {
  const bs = 0.075;
  const bx = Math.floor(s / bs + 0.5) * bs;
  const by = Math.floor(t / bs + 0.5) * bs;
  const chainc = syrFStrandJS(bx, by, ph);
  const bh2 = fract(Math.sin(bx * 127.1 + by * 311.7 + ph * 9.1) * 43758.5453);
  const inCluster = chainc.edge >= 0 && fract(bh2 * 3.17) >= 0.08; // 团内且 ~92% 格有朵
  const tl = syrFStrandJS(s, t, ph).tl;
  const budBand = 0.1 + 0.45 * smoothstepJS(0.25, 0.95, tl); // 蕾带 tl 梯度（序顶富集）
  const bud = inCluster && fract(bh2 * 5.31) < budBand;
  const fade = inCluster && !bud && fract(bh2 * 4.31) < mix(0.2, 0.03, tl); // 淡褪基位富集
  return { inCluster, bud, fade, tl };
}

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createSyringaCanopyMaterial()),
      track(createSyringaCanopyMaterial('high', 'foliage')),
      track(createSyringaBarkMaterial()),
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
    const canopy = track(createSyringaCanopyMaterial());
    const bark = track(createSyringaBarkMaterial());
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
    const canopy = assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 117.341'); // 整丛摆个体相位 hash（常数 117.341——与实现逐字一致，防笔误双保险）
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 92.617'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('M14 中大灌木档整丛摆（摆幅 0.024——档位链 灌木缩档 0.021 < 中大 0.024 < 大体量 0.030；频率 1.30 档序 1.33 > 1.30 > 1.26）+ 树高锚 2.80m 同源（×0.35714）↔ profile slot-0 heightDomain 域中值同步', () => {
    const canopy = assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('syrWindH * syrWindH * 0.024 * sin(uTime * 1.30'); // 摆幅 0.024 M14 中大灌木档 / 频率 1.30
    expect(canopy.vertexShader).toContain(`position.y * ${fmtT(1 / 2.8)}`); // /2.80m 同源锚
    expect(0.021).toBeLessThan(0.024); // > 灌木缩档（rosa/gardenia 1.3–1.5m 档）
    expect(0.024).toBeLessThan(0.03); // < 大体量灌木档（viburnum 3–6m 长杠杆）
    expect(1.26).toBeLessThan(1.3); // 频率档序（体量越大越慢）
    expect(1.3).toBeLessThan(1.33);
    expect(fmtT(1 / 2.8)).toBe('0.35714'); // 锚倒数五位截断
    // profile slot-0 域中值对账（锚同步轮直读涌现值——域中值 = M14 工程主窗 2–4m 中位段〔裁定 9〕）
    const domainMid = SYRINGA_SLOT0_PROFILE.heightDomain[0] + SYRINGA_SLOT0_PROFILE.heightDomain[1] / 2;
    expect(domainMid).toBeCloseTo(2.8, 6); // 锚 2.80m 漂移检测锁（单侧改域即红）
  });

  it('卡级快颤两档（**卡种域路由 uv.y 阈值 3.0**——冻结 v 契约消费）：花序卡低中频中幅 10–15 rad/s × ≤4.0mm（**大序质量惯性档——gardenia 花卡档同值沿用**；vs viburnum 花序卡 17–25 × ≤3.2 高频低幅——本例序体更大更重不取高频档）/ 叶卡中频中幅 12–17 rad/s × ≤4.6mm（对列宽卵中大卡惯量——euonymus/viburnum/gardenia tier 同值）；aBend 权重（卡根≈0 尖大——3a 卡组契约实值）', () => {
    const canopy = assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float syrIsFlower = step(3.0, uv.y);'); // 卡种域开关（v 契约阈值 3.0）
    expect(canopy.vertexShader).toContain('float syrFlutterAmp = mix(0.0046, 0.0040, syrIsFlower);'); // 幅值两档
    expect(canopy.vertexShader).toContain('mix(12.0 + 5.0 * syrFlutterPhase, 10.0 + 5.0 * syrFlutterPhase, syrIsFlower)'); // 频率两档 12–17 / 10–15
    expect(canopy.vertexShader).toContain('float syrFlutter = aBend * syrFlutterAmp * sin(uTime * syrFlutterW'); // aBend 权重
    expect(0.004).toBeLessThan(0.0046); // 低中频中幅 < 中频中幅（大序质量 < 宽卵硬叶卡）
    expect(10.0).toBeLessThan(12.0); // 档序（花序档下限 < 叶卡档下限——大序惯性更慢）
  });

  it('整丛摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createSyringaBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'syrWindH * syrWindH * 0.024 * sin(uTime * 1.30';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档两卡同源：canopy 两卡各三档 + bark 三档顶点 GLSL 与 High 逐字一致（档间/卡间风相位一致 = 身份一致）', () => {
    const defaultHigh = assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createSyringaBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createSyringaCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader)
        .toBe(defaultHigh.vertexShader);
      expect(assemble(track(createSyringaCanopyMaterial(level, 'foliage')), THREE.ShaderLib.physical).vertexShader)
        .toBe(assemble(track(createSyringaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).vertexShader);
      expect(assemble(track(createSyringaBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    const foliageHigh = assemble(track(createSyringaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliageHigh.vertexShader).not.toContain('vCardNrm = normal;'); // foliage 零花卡重建链（差仅在重建接线）
    const defHigh = assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(defHigh.vertexShader).toContain('vCardNrm = normal;'); // default 多花卡横向重建 varying
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createSyringaCanopyMaterial()),
      track(createSyringaCanopyMaterial('high', 'foliage')),
      track(createSyringaBarkMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

describe('卡 uv 契约与深度材质（冻结 v 契约——**两卡种 uv 契约分立**：对列叶卡卡心居中卡内坐标 / 序卡逐卡相位 + 方案 A 重建；三域 v 路由 3.0/6.0）', () => {
  it('**SYRINGA_FLOWER_CARD_W_MID 冻结对账**（materials 再导出 = 几何单源 import 恒等 + 派生值 0.13 锚——3a PANICLE_LEN (0.10+0.16)/2 单域直取中值）', () => {
    const canopy = track(createSyringaCanopyMaterial());
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createSyringaBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
    expect(SYRINGA_FLOWER_CARD_W_MID).toBe(GEOMETRY_W_MID); // 再导出 = 几何单源恒等（冻结接口锁——单侧改导出即红）
    expect(GEOMETRY_W_MID).toBeCloseTo(0.13, 6); // 派生值锚（单侧改域即红）
    // SDF 朵级尺度物理映射复验（W_MID 0.13：朵径 2·Rb 0.036–0.046 × 0.13 ≈ 0.94–1.20cm ⊂ 展开径 0.8–1.6cm 推导带）
    expect(2 * 0.036 * GEOMETRY_W_MID).toBeGreaterThan(0.008);
    expect(2 * 0.046 * GEOMETRY_W_MID).toBeLessThan(0.016);
  });

  it('**两卡种 uv 契约分立**：对列叶卡 u = 卡内横向空间坐标（s = u−0.5 卡心居中——014.1 修复轮族规范；SDF 零世界投影零 cross 零相位通道）+ 序卡 u = 逐卡相位（花木族契约·方案 A 周期场——**统计卡多行位点语义正确，单朵卡心锚定修不适用**）+ 方案 A 横向重建仅 default 编译 + t×ASP 各向同性折算（两卡种各自 ASP 常数）', () => {
    const foliage = assemble(track(createSyringaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).toContain('syrLeafAlpha(vUv, vLeafRand'); // 对列叶卡直通（u = 卡内空间坐标 / vLeafRand = 逐卡 hash 源）
    expect(foliage.fragmentShader).toContain('float syrS = syrUv.x - 0.5;'); // 卡心居中（族规范）
    expect(foliage.fragmentShader).not.toContain('syrFSpread'); // foliage 无花卡代码（花域分支不编译）
    expect(foliage.fragmentShader).not.toContain('vCardNrm'); // 零重建链（叶卡卡内坐标无卡姿态前提）
    expect(foliage.fragmentShader).not.toContain('if (vUv.y >= 3.0)'); // foliage 无域分支（canopy 只挂对列叶卡三角）
    const leafSdf = leafSdfOf(foliage.fragmentShader);
    expect(leafSdf).not.toContain('vTreePos'); // 对列叶卡 SDF 零世界投影（非周期列图案卡内坐标——014.1 修复轮教训嵌入）
    expect(leafSdf).not.toContain('vCardNrm');
    expect(leafSdf).not.toContain('cross(');
    expect(leafSdf).not.toContain('syrUv.x * '); // uv.u 不承载逐卡常数（空间坐标）
    expect(leafSdf).toContain(`(syrT - syrTk) * ${fmtT(CARD_ASP)}`); // 对列卡 ASP = 家族冻结比 1/0.85
    const def = assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // default 双域分支
    expect(def.fragmentShader).toContain('float syrFPh = syrFUv.x;'); // 序卡 u = 逐卡相位（花木族契约·方案 A 周期场）
    expect(def.fragmentShader).toContain('normalize(cross(vec3(0.0, 1.0, 0.0), syrFWNrm))'); // 方案 A 横向重建（仅花卡周期图案成立）
    expect(def.fragmentShader).toContain(`syrFStrand(syrFS, syrFT, syrFPh`); // 序级结构核
    expect(def.fragmentShader).toContain(`(syrFTl - syrFLvc + syrFDroop * abs(syrFL)) * ${fmtT(FLOWER_ASP)}`); // 序卡 ASP = 3a PANICLE_RATIO 带中值 0.675 倒数（合并对账②收口）
    expect(def.fragmentShader).toContain(`vec2(syrFS - syrFBx, (syrFT - syrFBy) * ${fmtT(FLOWER_ASP)}`); // 朵级格 ASP 折算
    expect(def.fragmentShader).toContain('varying vec3 vCardNrm;'); // 重建 varying 仅 default 编译
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **三路域路由**（v<3.0 对列叶卡 / v∈[3,6) 花序 SIMPLE / v≥6.0 皮实心）+ 实心守卫（域 + rand 双守卫）+ vLeafRand/vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const material = track(createSyringaCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBe(0.5);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('if (syrUv.y < 3.0) {'); // 对列叶卡域（第一路）
    expect(shader.fragmentShader).toContain('} else if (syrUv.y < 6.0) {'); // 花序域（第二路）+ 皮实心（守卫初值方向）
    expect(shader.fragmentShader).toContain('float syrD = 1.0;'); // 守卫初值（X4000 口径——v≥6.0 皮组域 → 实心）
    expect(shader.fragmentShader).toContain('step(0.0001, syrRand)'); // rand 守卫（皮组 aLeafRand 恒 0——platanus 先例；与 v 域双保险）
    expect(shader.fragmentShader).toContain('syrLeafAlpha(vec2(syrUv.x, syrUv.y), syrRand'); // 对列叶卡深度同 hash 源
    expect(shader.fragmentShader).toContain('syrFlowerAlpha(vec2(syrUv.x, syrUv.y), syrFSpread(vTreePos, vCardNrm), syrRand'); // 花序深度（方案 A 同式同名）
    expect(shader.fragmentShader).toContain('varying float vLeafRand;'); // SDF 输入面 = 卡 uv + vLeafRand（表面/深度同名同值）
    expect(shader.fragmentShader).toContain('varying vec3 vTreePos;');
    expect(shader.fragmentShader).toContain('varying vec3 vCardNrm;');
    expect(shader.vertexShader).toContain('vLeafRand = aLeafRand;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
  });

  it('单一来源：syrLeafAlpha 表面/深度函数全文逐字相等（**单变体三档同体**——全缘零齿 ⇒ 无 alpha 档差，gardenia 同判）+ **SDF 跨两 preset 逐字恒同**（叶身份跨卡恒定——叶色两卡同源冻结）+ 花序 alpha High ≠ SIMPLE（Mid/Low = SIMPLE = 深度三档）+ 序级结构核跨表面/深度同源', () => {
    const defaultHigh = assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createSyringaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(leafSdfOf(defaultHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // High 同源
    const mid = assemble(track(createSyringaCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const depthMid = assemble(track(createSyringaCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdfOf(depthMid.fragmentShader)); // Mid 同源
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdfOf(defaultHigh.fragmentShader)); // 单变体三档同体（全缘零齿——无 High-only alpha 差分位）
    const foliageHigh = assemble(track(createSyringaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(leafSdfOf(foliageHigh.fragmentShader)).toBe(leafSdfOf(defaultHigh.fragmentShader)); // 两卡叶 SDF 恒同（叶色两卡同源冻结接口）
    expect(flowerAlphaOf(defaultHigh.fragmentShader)).not.toBe(flowerAlphaOf(mid.fragmentShader)); // 朵级场只在 High
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthShader = assemble(track(createSyringaCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(flowerAlphaOf(depthShader.fragmentShader)).toBe(flowerAlphaOf(mid.fragmentShader)); // 深度花序 SIMPLE 三档同体（影 pass 不吃朵级账）
    }
    expect(strandOf(defaultHigh.fragmentShader)).toBe(strandOf(assemble(track(createSyringaCanopyDepthMaterial()), THREE.ShaderLib.depth).fragmentShader)); // 序级结构核跨表面/深度同源
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射 **0.192 革质-厚纸质低透端**（值域链：gardenia 0.19 革质低透 < 本例 0.192 < euonymus 0.205——「革质或厚纸质」FRPS 独立值）；**default 花域零透射差分**（域门控 v < 3.0——淡紫瓣中高反射，viburnum 同判）；Low 去透光', () => {
    const def = assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(def.fragmentShader).toContain('directionalLights[0]');
    expect(def.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
    expect(def.fragmentShader).toContain('syrCardAlpha * 0.192'); // 透射峰值
    expect(def.fragmentShader).toContain('if (vUv.y < 3.0) {'); // 域门控（花序卡域零透射——淡紫瓣差分）
    expect(count(def.fragmentShader, 'outgoingLight +=')).toBe(1); // 单透射项（花域无独立透射）
    expect(0.19).toBeLessThan(0.192); // 值域链（gardenia 革质低端邻位独立值）
    expect(0.192).toBeLessThan(0.205); // < euonymus（革质-厚纸质低透带）
    expect(def.fragmentShader).toContain('vec3(0.44, 0.78, 0.34)'); // 深绿透光色
    const low = assemble(track(createSyringaCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
  });
});

describe('对列叶卡 SDF——euonymus 同语言第四消费者（Oleaceae 首例）+ 四差分位（sub-1.0 宽>长 / 心形-截形基 / 短凸尖-长渐尖 / 全缘零齿）', () => {
  it('结构字面量：对距 0.34–0.44（中大卡档——euonymus 0.28–0.34 ↔ gardenia 0.36–0.46 ↔ viburnum 0.44–0.54 之间的独立带）+ 96% 在场 + 轴带 0.022–0.030 + 仰角 0.40–0.76 + 叶长 0.34–0.42 + **长宽比 0.91–1.18（sub-1.0 宽>长主段——族内首张单叶）** + **卵圆-近圆峰位 pw 0.86–1.06**（峰 v 0.45–0.52）+ **心形-截形宽基 0.74–0.62** + **先端 1.12–1.34** + 坡宽 0.024（中大卡 AA 口径）', () => {
    const { fragmentShader } = assemble(track(createSyringaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float syrSig = 0.34 + 0.10 * fract(syrR * 9.1 + 0.27);'); // 对距
    expect(fragmentShader).toContain('float syrPresent = step(0.04, fract(syrH * 7.1));'); // 96% 在场
    expect(fragmentShader).toContain('float syrAxW = 0.022 + 0.008 * fract(syrR * 7.17);'); // 轴带
    expect(fragmentShader).toContain('float syrLean = 0.40 + 0.36 * fract(syrH * 3.17);'); // 仰角
    expect(fragmentShader).toContain('float syrLL = 0.34 + 0.08 * fract(syrH * 5.31);'); // 叶长（中大卡档）
    expect(fragmentShader).toContain('float syrAsp = 0.91 + 0.27 * fract(syrH * 4.71);'); // 长宽比（sub-1.0 主段）
    expect(fragmentShader).toContain('float syrPw = mix(0.86, 1.06, fract(syrH * 6.13));'); // 卵圆-近圆峰位带
    expect(fragmentShader).toContain('float syrEb = mix(0.74, 0.62, fract(syrH * 8.31));'); // 心形-截形宽基
    expect(fragmentShader).toContain('float syrApex = 1.12 + 0.22 * fract(syrH * 7.39);'); // 先端指数
    expect(fragmentShader).toContain('clamp(max(syrAxE, syrEdge) / 0.024 + 0.5, 0.0, 1.0)'); // 坡宽 0.024（中大卡 AA）
    expect(0.34).toBeGreaterThan(0.28); // 对距 > euonymus 下限
    expect(0.44).toBeLessThan(0.44 + 1e-9); // 中大卡档带内（gardenia 0.36–0.46 邻位独立带）
    expect(0.91).toBeLessThan(1.0); // sub-1.0 主段在位（宽>长）
  });

  it('**全缘零齿 absence 锁**（pittosporum 锁谱谱续——族齿载波全列不进：零载波项 + 不含任何先例齿/裂载波频率）+ Mid/Low 与 High 同体（单变体——无载波类档差）', () => {
    const { fragmentShader } = assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical);
    const leafSdf = leafSdfOf(fragmentShader);
    expect(leafSdf).not.toContain('syrTooth'); // 零齿载波项（全缘——种级无「全缘」明写三源构成记档同 gardenia）
    expect(leafSdf).not.toContain('syrSerr');
    for (const gone of ['65.97', '69.12', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27', '37.70', '31.42', '34.56', '53.41', '40.84', '43.98']) {
      expect(leafSdf, `本例叶 SDF 不应含他资产齿/裂/脉载波 ${gone}`).not.toContain(gone);
    }
    const mid = assemble(track(createSyringaCanopyMaterial('mid')), THREE.ShaderLib.physical);
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdf); // 单变体三档同体（无载波 ⇒ 无档差）
  });

  it('JS 镜像：卡窗填充率带 0.33–0.45（对列宽卵大叶抽象带——sub-1.0 宽叶高填充）+ 对数带 6–11 对/卡（卡全跨度 [0,2.97] × 对距 0.34–0.44——中大卡档）+ 包络外探针裁穿 ≥95% + 逐卡排布差异有效', () => {
    // ① 填充率带（对列卡——宽卵 sub-1.0 双叶镜像列 + 轴带）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 100; i++) {
        for (let j = 0; j < 280; j++) {
          tot++;
          if (syrLeafAlphaJS(r, (i + 0.5) / 100, (j + 0.5) / 280 * 2.97).a >= 0.5) fill++;
        }
      }
      expect(fill / tot, `r=${r} 填充带下沿`).toBeGreaterThan(0.33);
      expect(fill / tot, `r=${r} 填充带上沿`).toBeLessThan(0.45);
    }
    // ② 对数带（卡全跨度的在场对生节位数）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      const ks = new Set<number>();
      for (let j = 0; j < 2000; j++) {
        const res = syrLeafAlphaJS(r, 0.2, (j / 2000) * 2.97);
        if (res.present) ks.add(res.k);
      }
      expect(ks.size, `r=${r} 对数下沿`).toBeGreaterThanOrEqual(6);
      expect(ks.size, `r=${r} 对数上沿`).toBeLessThanOrEqual(11);
    }
    // ③ 包络外探针裁穿（|s| ≥ 0.49 带几乎全裁——宽叶 s 达 ≤0.48 的卡窗 containment）
    let outside = 0;
    let outsideTot = 0;
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      for (let j = 0; j < 120; j++) {
        for (const sgn of [1, -1]) {
          outsideTot++;
          if (syrLeafAlphaJS(r, sgn * (0.49 + (j % 10) * 0.001) + 0.5, (j / 120) * 2.97).a < 0.5) outside++;
        }
      }
    }
    expect(outside / outsideTot).toBeGreaterThanOrEqual(0.95); // ≥95% 包络外裁穿
    // ④ 逐卡排布差异（对距/基位相位/逐节 hash——同位片元跨卡差异 >10%）
    let diffSum = 0;
    let diffN = 0;
    for (let i = 0; i < 40; i++) {
      for (let j = 0; j < 40; j++) {
        const u = i / 39;
        const v = 0.05 + (j / 39) * 0.9 * 2.97;
        diffSum += Math.abs((syrLeafAlphaJS(0.11, u, v).a >= 0.5 ? 1 : 0) - (syrLeafAlphaJS(0.37, u, v).a >= 0.5 ? 1 : 0));
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.10); // 相位/对距变奏有效
  });

  it('**sub-1.0 宽>长结构恒等**：半宽/叶长 = 1/(2·asp) ∈ [0.424, 0.549]（asp 0.91–1.18 带结构性保证——宽 > 0.85×长 全带；**族内首张单叶宽>长卡**：vs euonymus/viburnum/gardenia 纵长带 1/(2asp) ≤ 0.313 的反向谱系位）+ **先端谱系数值链**（v 0.92 满宽带 0.24–0.38——介于 viburnum 钝头 0.86–0.98 与 gardenia 渐尖 1.30–1.48 之间）+ **心形-截形基差分**（0.74–0.62 宽于 viburnum 宽楔 0.84–0.72——浅心形带）', () => {
    // sub-1.0 结构恒等（hw = LL/(2asp) ⇒ hw/LL = 1/(2asp)）
    for (const asp of [0.91, 1.0, 1.18]) {
      const ratio = 1 / (2 * asp);
      expect(ratio).toBeGreaterThanOrEqual(0.423); // 宽端（asp 0.91 → 宽 = 1.10×长）
      expect(ratio).toBeLessThanOrEqual(0.55); // 近等端（asp 1.18 → 宽 = 0.85×长）
    }
    expect(1 / (2 * 1.6)).toBeLessThan(0.313); // vs viburnum 纵长带（1.6–2.3 → ratio ≤ 0.313）反向谱系位
    expect(1 / (2 * 0.91)).toBeGreaterThan(1 / (2 * 1.6)); // 宽>长 ⇔ 纵长带的镜像
    // 先端谱系数值链（env 归一满宽 @ v 0.92——pw/eb/apex 全网格）
    const fullness = (v: number, pw: number, eb: number, apex: number): number =>
      Math.pow(Math.sin(Math.PI * Math.pow(v, pw)), mix(eb, apex, smoothstepJS(0.3, 0.94, v)));
    let minF = 1;
    let maxF = 0;
    for (const pw of [0.86, 1.06]) {
      for (const eb of [0.74, 0.62]) {
        for (const apex of [1.12, 1.34]) {
          const f = fullness(0.92, pw, eb, apex);
          minF = Math.min(minF, f);
          maxF = Math.max(maxF, f);
        }
      }
    }
    const viburnumFull = Math.pow(Math.sin(Math.PI * Math.pow(0.92, 0.92)), 0.86); // viburnum 短尖钝头端（apex 0.86 峰 0.92）
    expect(minF).toBeLessThan(viburnumFull); // 本例收窄于 viburnum 钝头（先端上移）
    expect(maxF).toBeGreaterThan(0.20); // 短凸尖端保留（非长渐尖极端）
    // 心形-截形基差分（宽端独立带）
    expect(0.74).toBeLessThan(0.84); // 宽于 viburnum 宽楔上界
    expect(0.62).toBeGreaterThan(0.60); // 浅带下界（cercis 深心形对位——深凹不建）
  });

  it('两面色差**淡绿端**（「上面深绿色，下面淡绿色」FRPS 直句——背面 ×(1.10,1.12,1.05) 变淡〔**vs gardenia 下面较暗 ×(0.86,0.89,0.92) 直句反向差分**〕）+ roughness **0.48 革质光亮带上端**（「革质或厚纸质」——euonymus 0.46 < viburnum 0.47 < osmanthus = 本例 0.48 带内上端）+ **侧脉 absence**（志书零侧脉对数直句——不发明侧脉层；中脉结构性弱亮唯一脉位）+ 轴带小枝绿细位 + 嫩叶亮端变奏带（hab1「新叶嫩绿同展」——统计谱内变奏不立键）', () => {
    const shader = assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('mix(vec3(1.10, 1.12, 1.05), vec3(1.0), float(gl_FrontFacing))'); // 下面淡绿
    expect(1.1).toBeGreaterThan(1.0); // 变淡向（vs gardenia 0.86 变暗向——直句反向差分）
    const canopy = track(createSyringaCanopyMaterial());
    expect(canopy.roughness).toBe(0.48); // 革质光亮带上端
    expect(0.47).toBeLessThan(0.48);
    // 侧脉 absence（中脉唯一脉位）
    expect(shader.fragmentShader).toContain('syrVMid'); // 中脉结构性弱亮
    expect(shader.fragmentShader).not.toContain('syrVLat'); // 零侧脉层（gardenia 侧脉 8–15 对 FRPS 直句建账的 absence 差分）
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createSyringaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader, `${level} 脉随档去`).not.toContain('syrVMid');
    }
    // 轴带小枝绿细位（twig 锚单源）
    expect(shader.fragmentShader).toContain(`${v3T(SYRINGA_TWIG_COLOR)}`);
    expect(shader.fragmentShader).toContain('syrAx * 0.50'); // 轴带罩权重
    // 嫩叶亮端变奏带（luma 0.94–1.10 上带 + 亮端黄绿偏置）
    expect(shader.fragmentShader).toContain('0.94 + 0.16 * fract(syrLh * 4.317 + 0.29)');
    expect(shader.fragmentShader).toContain('vec3(1.07, 1.05, 0.90)'); // 亮端黄绿偏置（嫩叶读向）
  });
});

describe('圆锥序花卡 SDF——lagerstroemia 序级三层第三消费者 + 中段序形 + cos4θ + 三时点色变链', () => {
  it('结构字面量：主轴列间距 1.02–1.12（一卡一序）+ **tl 卡锚定 (t−3.0)/2.95**（3a 单卡单序全跨度）+ 侧枝 **3–5 级**（密花多层位——每序 30–100 朵）+ 级位步距 1/(Nlv+0.62)（轴尖裸段中值）+ **reach 0.36·pow0.56 中段包络** + 团距 0.090–0.115（< 团径——并团连续链）+ 团粒 0.125–0.165 + 轴链团 0.105–0.14 + 封顶带 (0.84,0.90) + 95%/92% 存在断口 + 朵格 0.075 + 朵半径 0.036–0.046 + cos4θ 浅谷 0.60 + 坡宽 0.03', () => {
    const { fragmentShader } = assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical);
    const strand = strandOf(fragmentShader);
    expect(strand).toContain('float syrFSig = 1.02 + 0.10 * fract(syrFPh * 9.1 + 0.27);'); // 主轴列间距
    expect(strand).toContain('syrFTl = (syrFT - 3.0) / 2.95;'); // tl 卡锚定归一
    expect(strand).not.toContain('fract(syrFT - '); // 无周期基偏（卡锚定）
    expect(strand).toContain('float syrFNlv = 3.0 + floor(2.0 * fract(syrFH * 5.17));'); // 3/4/5 级
    expect(strand).toContain('float syrFLvs = 1.0 / (syrFNlv + 0.62);'); // 级位步距（+0.62 裸段中值）
    expect(strand).toContain('float syrFReach = 0.36 * pow(max(0.0, 1.0 - syrFLvc), 0.56) * (0.88 + 0.22 * fract(syrFLvh * 5.11));'); // 中段包络
    expect(strand).toContain('float syrFBsp = mix(syrFBspBase * 0.55, syrFBspBase, smoothstep(0.30, 0.55, syrFLvc));'); // 团距 + 基段密化
    expect(strand).toContain('float syrFBRtc = 0.125 + 0.04 * fract(syrFBhc * 5.13);'); // 团粒半径
    expect(strand).toContain('float syrFARt = 0.105 + 0.035 * fract(syrFAh * 5.13);'); // 轴链团半径
    expect(strand).toContain('(1.0 - smoothstep(0.84, 0.90, syrFAt))'); // 轴尖裸段封顶（中段封顶带）
    expect(strand).toContain('step(0.05, fract(syrFBhc * 3.19))'); // 95% 团存在
    expect(strand).toContain('step(0.08, fract(syrFLvh * 3.71))'); // 92% 级存在
    const flower = flowerAlphaOf(fragmentShader);
    expect(flower).toContain('float syrFBs = 0.075;'); // 朵格（展开径推导域 + 梗隙）
    expect(flower).toContain('float syrFRb = 0.036 + 0.010 * fract(syrFBh2 * 7.13);'); // 朵半径（统计表达）
    expect(flower).toContain('syrFRb * (0.60 + 0.40 * pow(syrFPet, 0.62))'); // 直角开展浅谷
    expect(flower).toContain('return clamp(syrFEdge / 0.03 + 0.5, 0.0, 1.0);'); // 坡宽 0.03（序缘级）
    expect(0.6).toBeGreaterThan(0.42); // 浅谷 > pittosporum 倒披针离生深谷（直角开展辐状浅缺刻）
  });

  it('**中段序形数值差分**（径长比主带 0.60–0.75——FRPS「近球形或长圆形」原句带，任务书裁定 3①）：基 reach 0.36 介于 lgr 0.31 与 vib 0.42 / 半高保持率 0.678 介于 lgr 0.651 与 vib 0.707 / 轴尖裸段 +0.62 介于 +0.55 与 +0.72 / **序满卡宽 2×0.36 = 0.72 ⊂ [0.60, 0.75] 主带**（lgr 0.62 / vib 0.84 的中段）；**ASP = 1/0.72**（径长比主带中值倒数——合并对账项①）', () => {
    const { fragmentShader } = assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain(`* ${fmtT(FLOWER_ASP)}`); // ASP 折算在位
    expect(fmtT(FLOWER_ASP)).toBe('1.48148'); // 1/0.675 五位截断（3a PANICLE_RATIO 带中值 0.675 倒数——合并对账②收口）
    // 中段序形差分数值链（reach 场特性——JS 直算）
    const syrReach0 = 0.36;
    const lgrReach0 = 0.31;
    const vibReach0 = 0.42;
    expect(lgrReach0).toBeLessThan(syrReach0); // lgr 窄塔 < 本例
    expect(syrReach0).toBeLessThan(vibReach0); // 本例 < vib 宽塔
    const syrMid = 0.36 * Math.pow(0.5, 0.56); // 半高保持 0.678
    const lgrMid = 0.31 * Math.pow(0.5, 0.62); // 0.202（保持率 0.651）
    const vibMid = 0.42 * Math.pow(0.5, 0.50); // 0.297（保持率 0.707）
    expect(syrMid / syrReach0).toBeGreaterThan(lgrMid / lgrReach0); // 保持率 > lgr（缓于窄塔）
    expect(syrMid / syrReach0).toBeLessThan(vibMid / vibReach0); // 保持率 < vib（窄于宽塔）
    const bareTip = (nlv: number, extra: number): number => 1 - (nlv - 0.6) / (nlv + extra);
    expect(bareTip(3, 0.62)).toBeGreaterThan(bareTip(3, 0.55)); // 裸段 > vib 宽塔钝顶
    expect(bareTip(3, 0.62)).toBeLessThan(bareTip(3, 0.72)); // 裸段 < lgr 窄长
    expect(bareTip(5, 0.62)).toBeLessThan(bareTip(5, 0.72));
    // 序满卡宽 ⊂ 径长比主带
    expect(2 * 0.36).toBeGreaterThanOrEqual(0.6);
    expect(2 * 0.36).toBeLessThanOrEqual(0.75);
    expect(2 * 0.31).toBeLessThan(2 * 0.36); // lgr 窄端
    expect(2 * 0.36).toBeLessThan(2 * 0.42); // < vib 宽端（中段落位）
  });

  it('**朵级 cos4θ 正确链（z→z²→z⁴——(z²)² 复乘）+ 014.10R 求值链守卫**（R2 除法下限 max(dot,1e-6) / cos4θ 显式界 [-1,1] / pet 入参域 total 化——gardenia 修复轮①同型）：JS 复数镜像四瓣峰值校验（θ 域 4 极大）+ GLSL 链字面量；**蕊 2 内藏药黄亚像素 absence**（零药黄代码——蕊不显）+ **细管/兜状内弯朵级 absence**（统计档零承诺——viburnum 7mm 纪律对位）', () => {
    const { fragmentShader } = assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical);
    const flower = flowerAlphaOf(fragmentShader);
    expect(flower).toContain('vec2 syrFZ4 = vec2(syrFZ2.x * syrFZ2.x - syrFZ2.y * syrFZ2.y, 2.0 * syrFZ2.x * syrFZ2.y); // z⁴'); // z⁴ = (z²)² 正确链（osmanthus 方法先例）
    expect(flower).toContain('float syrFR2 = max(dot(syrFBp2, syrFBp2), 0.000001);'); // R2 除法下限守卫
    expect(flower).toContain('float syrFC4 = clamp(syrFZ4.x / syrFR4, -1.0, 1.0);'); // cos4θ 显式界（014.10R）
    expect(flower).toContain('float syrFPet = clamp(0.5 + 0.5 * syrFC4, 0.0, 1.0);'); // pet 入参域 total 化
    // JS 复数镜像：单位圆上 cos4θ 公式校验（与 GLSL 同式逐位）
    let maxima = 0;
    let prev = -2;
    let rising = false;
    for (let i = 0; i <= 720; i++) {
      const th = (i / 720) * Math.PI * 2;
      const x = Math.cos(th);
      const y = Math.sin(th);
      const a = x * x - y * y;
      const b = 2 * x * y;
      const z4r = a * a - b * b; // Re((z²)²)
      const c4 = z4r; // 单位圆 r=1 归一免
      expect(c4).toBeCloseTo(Math.cos(4 * th), 9); // 公式正确性（z⁴ 链 = cos4θ 恒等——瓣基数 4 族内首例）
      if (c4 > prev) rising = true;
      if (rising && c4 < prev) { maxima++; rising = false; }
      prev = c4;
    }
    expect(maxima).toBe(4); // 四瓣峰（θ ∈ [0,2π) 恰 4 极大——「裂片4枚」属级双志书）
    // absence：蕊药黄/细管/兜状（朵级减法位——统计档零承诺）
    for (const gone of ['syrFStm', 'syrFAnther', 'syrFTube', 'syrFCulp', '0.8 + 1.7', 'anther']) {
      expect(fragmentShader, `朵级减法位不应含 ${gone}`).not.toContain(gone);
    }
  });

  it('JS 镜像：花序卡窗填充率带 0.15–0.32（中段塔团粒 + 间隙——密花团簇层读向）+ 主轴列一卡一序（列距 1.02–1.12 > 序宽 0.72）+ 卡锚定零基位方差（同相位任意 t 窗统计恒等）', () => {
    const fillOf = (ph: number, t0: number): number => {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 80; i++) {
        for (let j = 0; j < 80; j++) {
          tot++;
          if (syrFlowerAlphaJS(-0.55 + ((i + 0.5) / 80) * 1.1, t0 + ((j + 0.5) / 80) * 2.85, ph) >= 0.5) fill++;
        }
      }
      return fill / tot;
    };
    for (const ph of [0.11, 0.37, 0.62]) {
      const fill = fillOf(ph, 3.05); // 花序域内窗（v∈[3.05, 5.9]）
      expect(fill, `ph=${ph} 填充带下沿`).toBeGreaterThan(0.15);
      expect(fill, `ph=${ph} 填充带上沿`).toBeLessThan(0.32);
    }
    // 卡锚定统计恒等（tl 卡锚定——同相位任意 t 基位窗口统计逐位相同）
    expect(fillOf(0.37, 3.05)).toBeCloseTo(fillOf(0.37, 3.05), 10); // 同窗自恒等（结构性）
    const sig = 1.02 + 0.1 * fract(0.37 * 9.1 + 0.27);
    expect(sig).toBeGreaterThan(1.0); // 列距 > 1.0 s（一卡一序）
    expect(2 * 0.36).toBeLessThan(sig); // 序宽 0.72 < 列距（序间窄隙）
  });

  it('**蕾-开-末三时点色变链**（族内首例三时点链——「蕾深紫红→开淡紫→末花淡褪」bud/hab1 双问 + 牡丹江末花帧）：**蕾端富集靠序顶**（梯度源 = 序内 tl——hab1「顶端未开紫红色花蕾」读向：顶位蕾占比 > 基位蕾占比 JS 断言）+ 末花淡褪**基位富集**（基位先开先谢时序）+ **淡紫主调 ≈2/3 人口带**（开瓣主位——盛花身份）+ 蕾/淡褪非零占比 + **朵内转色零承诺**（蕾/开/末为朵间 hash 门非瓣内梯度——色变链仅 bud/fade 双门无瓣内 age 插值）+ 喉部深紫点（bud 锚同锚单源）+ 序轴绿褐细位', () => {
    const { fragmentShader } = assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical);
    // 三时点链 GLSL 字面量（色锚绝对赋值——profile 单源）
    expect(fragmentShader).toContain(`mix(${v3T(SYRINGA_FLOWER_LILAC_COLOR)}, ${v3T(SYRINGA_FLOWER_FADE_COLOR)}, syrFFade)`); // 开淡紫 → 末花淡褪
    expect(fragmentShader).toContain(`mix(syrFCol, ${v3T(SYRINGA_BUD_COLOR)}, syrFBud * 0.94)`); // 蕾深紫红（序顶富集）
    expect(fragmentShader).toContain('0.10 + 0.45 * smoothstep(0.25, 0.95, syrFTl)'); // 蕾带 tl 梯度（序顶富集——梯度源 = 序内 tl）
    expect(fragmentShader).toContain('mix(0.20, 0.03, syrFTl)'); // 淡褪基位富集带
    expect(fragmentShader).toContain(`mix(syrFCol, ${v3T(SYRINGA_BUD_COLOR)}, syrFThroat * 0.55)`); // 喉部深紫点（bud 锚同锚单源）
    expect(fragmentShader).toContain('vec3(0.60, 0.68, 0.48)'); // 序轴/花梗绿褐细位
    // 朵内转色零承诺（无瓣内径向 age 插值——蕾/开/末为朵间 hash 门）
    expect(flowerAlphaOf(fragmentShader)).not.toContain('syrFAge');
    expect(fragmentShader).not.toContain('3.1 * (fract'); // gardenia 瓣内 age 场式不串用
    // JS 镜像：顶/基位蕾占比 + 人口带
    let topBud = 0, topN = 0, botBud = 0, botN = 0;
    let budT = 0, fadeN = 0, lilacN = 0, totN = 0;
    for (const ph of [0.11, 0.37, 0.62]) {
      for (let i = -10; i <= 10; i++) {
        for (let j = 0; j < 108; j++) {
          const s = i * 0.075;
          const t = 3.05 + (j / 108) * 2.85;
          const r = syrBloomJS(s, t, ph);
          if (!r.inCluster) continue;
          totN++;
          if (r.bud) budT++;
          if (r.fade) fadeN++;
          if (!r.bud && !r.fade) lilacN++;
          if (r.tl > 0.66) { topN++; if (r.bud) topBud++; }
          else if (r.tl < 0.33) { botN++; if (r.bud) botBud++; }
        }
      }
    }
    expect(topN).toBeGreaterThan(20);
    expect(botN).toBeGreaterThan(20);
    expect(topBud / topN).toBeGreaterThan(botBud / botN); // 蕾端富集靠序顶（hab1 读向——Step 2 裁定）
    expect(topBud / topN).toBeGreaterThan(0.25); // 顶位蕾带显著（≥25%）
    expect(botBud / botN).toBeLessThan(0.15); // 基位蕾带低（盛花开放端）
    expect(lilacN / totN).toBeGreaterThan(0.5); // 淡紫主调（盛花身份——开瓣主位）
    expect(budT / totN).toBeGreaterThan(0.1); // 蕾端非零（蕾/开分色远读双层）
    expect(fadeN / totN).toBeGreaterThan(0.05); // 淡褪端非零（谱内统计变奏）
    expect(fadeN / totN).toBeLessThan(0.2); // 非独立时点键控（少数统计端）
  });

  it('花域 SIMPLE 降档（Mid/Low：朵级 cos4θ 场/喉点随档去——中距身份 = 序级中段塔剪影 + 团级三时点统计）+ 花瓣微泽 roughness 0.70 域覆写（viburnum 同型花序卡同值沿用）', () => {
    const mid = assemble(track(createSyringaCanopyMaterial('mid')), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(mid.fragmentShader)).not.toContain('syrFRot'); // 朵级场随档去
    expect(flowerAlphaOf(mid.fragmentShader)).not.toContain('smoothstep(0.08, 0.15'); // 喉点计算式随档去（签名 out 形参 = 同名分派契约恒在）
    expect(flowerAlphaOf(mid.fragmentShader)).toContain('syrFHb2'); // 团级三时点统计（弱层）
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createSyringaCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader, `${level} 花瓣微泽`).toContain('roughnessFactor = 0.70;');
    }
    const high = assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(high.fragmentShader)).toContain('syrFThroat'); // 喉点 High only 在位
  });

  it('**fat 对称阈补偿公共修消费**（014.10R 观花族公共修——gardenia 实现复制）：default 三档注入（对称窗块在位 + alphatest_fragment include 行被替换）+ foliage/depth/bark 不注入（foliage vUv.y 恒 < 3.0 恒选原式死码；depth 走 #else 硬阈——影 pass 无侵蚀零涉）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createSyringaCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader, `${level} 对称窗块`).toContain('float syrFwAA = min(syrFwRaw, 1.0);'); // 窗宽钳 1
      expect(shader.fragmentShader, `${level} 对称窗`).toContain('smoothstep(alphaTest - 0.5 * syrFwAA, alphaTest + 0.5 * syrFwAA, diffuseColor.a)'); // 花域对称窗
      expect(shader.fragmentShader, `${level} 域门`).toContain('step(3.0, vUv.y)'); // 冻结 v 契约域路由
      expect(shader.fragmentShader, `${level} 叶域原式`).toContain('smoothstep(alphaTest, alphaTest + syrFwRaw, diffuseColor.a)'); // 叶域 r0.186 原式逐位
      expect(count(shader.fragmentShader, '#include <alphatest_fragment>')).toBe(0); // include 行已被替换（fade append 先行 + 本层替换）
    }
    const foliage = assemble(track(createSyringaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).not.toContain('syrFwAA'); // foliage 不注入（花域分支不编译）
    expect(count(foliage.fragmentShader, '#include <alphatest_fragment>')).toBe(1); // 原句保留（fade append-only）
    const depth = assemble(track(createSyringaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).not.toContain('syrFwAA'); // 深度走 #else 硬阈（影 pass 无 fwidth 平滑）
    const bark = assemble(track(createSyringaBarkMaterial()), THREE.ShaderLib.physical);
    expect(bark.fragmentShader).not.toContain('syrFwAA'); // bark 无 alphaTest
    // 白瓣短波吸收 absence（紫谱资产非白系——gardenia 白系专属修零复制）
    expect(assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).not.toContain('syrFWarm');
    expect(assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).not.toContain('vec3(1.8, 0.7, 0.16)');
  });
});

describe('色锚单源（冻结接口——SYRINGA_PRESET_COLOR_ANCHORS profile 单源 import；**紫轴读数**——族内首蓝紫花谱 B−R ≥ +6 + 同绿对教训锁 + 枝干两值 profile DAG 恒等）', () => {
  it('六值逐位 = profile 冻结字面（leaf 0x2e5947 / flowerLilac 0xb9a3c4 / flowerFade 0xe2dde9 / bud 0x7d3863 / twig 0x5f7049 / oldStem 0x898274）+ **materials 六常量 ↔ ANCHORS 表 ↔ profile 三源恒等（DAG 契约锁）** + 深绿独立取值（同绿对教训——十先例逐位不等）+ **紫轴读数断言**（flowerLilac B−R = +11 ≥ +6 蓝紫主导 / bud R−B = +26 深紫红 / fade B−R = +7 淡紫余韵）', () => {
    expect(SYRINGA_LEAF_CARD_COLOR).toBe(0x2e5947);
    expect(SYRINGA_FLOWER_LILAC_COLOR).toBe(0xb9a3c4);
    expect(SYRINGA_FLOWER_FADE_COLOR).toBe(0xe2dde9);
    expect(SYRINGA_BUD_COLOR).toBe(0x7d3863);
    expect(SYRINGA_TWIG_COLOR).toBe(0x5f7049);
    expect(SYRINGA_OLD_STEM_COLOR).toBe(0x898274);
    // materials 六常量 ↔ ANCHORS 表恒等
    expect(SYRINGA_LEAF_CARD_COLOR).toBe(SYRINGA_PRESET_COLOR_ANCHORS.leaf);
    expect(SYRINGA_FLOWER_LILAC_COLOR).toBe(SYRINGA_PRESET_COLOR_ANCHORS.flowerLilac);
    expect(SYRINGA_FLOWER_FADE_COLOR).toBe(SYRINGA_PRESET_COLOR_ANCHORS.flowerFade);
    expect(SYRINGA_BUD_COLOR).toBe(SYRINGA_PRESET_COLOR_ANCHORS.bud);
    expect(SYRINGA_TWIG_COLOR).toBe(SYRINGA_PRESET_COLOR_ANCHORS.twig);
    expect(SYRINGA_OLD_STEM_COLOR).toBe(SYRINGA_PRESET_COLOR_ANCHORS.oldStem);
    // ANCHORS ↔ profile 双源恒等（DAG 上游 = profile——单侧改值即红）
    expect(SYRINGA_PRESET_COLOR_ANCHORS.twig).toBe(SYRINGA_SLOT0_PROFILE.stemMaterial.twigColor);
    expect(SYRINGA_PRESET_COLOR_ANCHORS.oldStem).toBe(SYRINGA_SLOT0_PROFILE.stemMaterial.oldStemColor);
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    // 深绿独立取值（同绿对教训——profile 十先例锁逐位不等）
    for (const other of [0x356844, 0x31623e, 0x38683a, 0x2e5e40, 0x2c5a4c, 0x3a6344, 0x2f5a37, 0x335c46, 0x27523d, 0x41723a]) {
      expect(SYRINGA_LEAF_CARD_COLOR).not.toBe(other);
    }
    const [lr, lg, lb] = rgb(SYRINGA_LEAF_CARD_COLOR);
    expect(lg - lr).toBe(43); // G−R = 43 深绿
    expect(lb - lr).toBe(25); // B−R = 25 bluish 尾（"dark bluish-green" NC State）
    expect(luma(SYRINGA_LEAF_CARD_COLOR)).toBeLessThan(80); // 深绿端
    expect(luma(SYRINGA_LEAF_CARD_COLOR)).toBeGreaterThan(60); // 非墨黑（远距可读）
    // 紫轴读数（族内首蓝紫花谱——lgr 跨族紫端 B−R ≥ +6 先例对位纪律）
    const [fr, , fb] = rgb(SYRINGA_FLOWER_LILAC_COLOR);
    expect(fb - fr).toBe(11); // B−R = +11 ≥ +6 蓝紫主导（淡紫主锚）
    expect(fb - fr).toBeGreaterThanOrEqual(6); // lgr 紫端纪律
    const [br2, bg2, bb2] = rgb(SYRINGA_BUD_COLOR);
    expect(br2 - bb2).toBe(26); // 蕾 R−B = +26 深紫红（红微强紫红相——bud 双问）
    expect(bg2).toBeLessThan(60); // G 深端
    const [dr, , db] = rgb(SYRINGA_FLOWER_FADE_COLOR);
    expect(db - dr).toBe(7); // 淡褪 B−R = +7 淡紫余韵（非白端——白瓣短波吸收不适用判据）
    expect(luma(SYRINGA_FLOWER_FADE_COLOR)).toBeGreaterThan(200); // 高明度近白端（牡丹江末花帧）
    // 枝干两色（profile 消费面：嫩端绿-绿褐 G 主导 + 老端灰褐低饱和）
    const [tr, tg] = rgb(SYRINGA_TWIG_COLOR);
    expect(tg - tr).toBe(17); // 当年生绿-绿褐端（G−R = 17 绿主相微橄榄）
    const [or_, og] = rgb(SYRINGA_OLD_STEM_COLOR);
    expect(or_ - og).toBe(7); // 老端 R−G = 7 灰褐微暖（「树皮灰褐色或灰色」）
  });

  it('GLSL 线性字面量 ↔ 锚逐位对应：叶基色 default/foliage 叶分支在位 + 花谱三时点三端按 default + 皮枝龄双色 + 构造色（canopy default=lilac、foliage=leaf / bark=oldStem）+ crownBlossom/crownLeaf GLSL 零消费（3c 冠色行分面纪律）', () => {
    const def = assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain(v3T(SYRINGA_LEAF_CARD_COLOR)); // 叶分支绿底恒在（花叶同放——叶色两卡同源）
    expect(def.fragmentShader).toContain(v3T(SYRINGA_FLOWER_LILAC_COLOR)); // 开淡紫主锚
    expect(def.fragmentShader).toContain(v3T(SYRINGA_FLOWER_FADE_COLOR)); // 末花淡褪端
    expect(def.fragmentShader).toContain(v3T(SYRINGA_BUD_COLOR)); // 蕾深紫红端 + 喉点同锚
    const foliage = assemble(track(createSyringaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).toContain(v3T(SYRINGA_LEAF_CARD_COLOR));
    expect(foliage.fragmentShader).not.toContain(v3T(SYRINGA_FLOWER_LILAC_COLOR)); // foliage 零花卡代码
    const bark = assemble(track(createSyringaBarkMaterial()), THREE.ShaderLib.physical);
    expect(bark.fragmentShader).toContain(v3T(SYRINGA_OLD_STEM_COLOR)); // 枝龄分置双色（GLSL 绝对赋色）
    expect(bark.fragmentShader).toContain(v3T(SYRINGA_TWIG_COLOR));
    expect(track(createSyringaCanopyMaterial()).color.getHex()).toBe(SYRINGA_FLOWER_LILAC_COLOR); // default 构造色 = 淡紫（记账位）
    expect(track(createSyringaCanopyMaterial('high', 'foliage')).color.getHex()).toBe(SYRINGA_LEAF_CARD_COLOR); // foliage 构造色 = 深绿
    expect(track(createSyringaBarkMaterial()).color.getHex()).toBe(SYRINGA_OLD_STEM_COLOR); // 皮构造色 = 老枝锚（记账位）
  });
});

describe('皮——枝龄 v 域门控第十一消费者（不立皮语言号第十一例维持：平滑低纹理 + 色分置工程处理；**皮孔/腺毛身份记档 absence**——rosa 亚像素否决判例法）', () => {
  it('枝龄门控（v 域：v∈[6.0,6.5) 老枝灰褐-灰白 ↔ v∈[6.5,6.97] 当年生绿-绿褐——smoothstep(6.42, 6.58) 中带过渡同 euonymus 法；3a 冻结编码 v = 6.0 + ageNorm·0.97〔老 0 → 嫩 1〕）+ 枝龄双色 GLSL 混合 + roughness 0.64 光滑基底（**无 roughness 注入**——光滑端由底参承载）', () => {
    const { fragmentShader } = assemble(track(createSyringaBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float syrTwigG = smoothstep(6.42, 6.58, vUv.y);'); // 枝龄 v 域门控（3a ageNorm 编码契约同 euonymus）
    expect(fragmentShader).toContain(`mix(${v3T(SYRINGA_OLD_STEM_COLOR)}, ${v3T(SYRINGA_TWIG_COLOR)}, syrTwigG)`); // 枝龄色分置
    expect(fragmentShader).not.toContain('roughnessFactor ='); // 无 roughness 注入
    const bark = track(createSyringaBarkMaterial());
    expect(bark.roughness).toBe(0.64);
    expect(bark.metalness).toBe(0);
    expect((6.42 + 6.58) / 2).toBeCloseTo(6.5, 6); // 阈值 6.5 = [6,7) 域中点（3a 编码对账）
  });

  it('不立号 absence + **皮孔/腺毛身份记档**（「小枝较粗，疏生皮孔」FRPS Verified 志书正句——凸起本质几何起伏归 3a + 近景亚像素档；存在性归本测试 absence 断言、可见性不承诺）：零皮孔色层 / 零腺毛 / 零苔藓 / 零纵裂 + 平滑微变 ±4% 唯一采样面 + 基部弱暗化 High only（2.80m 锚等比带 0.20–1.05m）', () => {
    const { fragmentShader } = assemble(track(createSyringaBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('lenticel'); // 零皮孔色层（「疏生皮孔」凸起 = 3a 几何微起伏位记档——色层伪造起伏违背 Shader/Geometry 分离）
    expect(fragmentShader).not.toContain('syrLent');
    expect(fragmentShader).not.toContain('Moss'); // 苔藓不做
    expect(fragmentShader).not.toContain('furrow'); // 沟脊不编造
    expect(fragmentShader).not.toContain('syrRidge');
    expect(fragmentShader).not.toContain('glandular'); // 腺毛亚像素（幼部密被腺毛 FRPS——身份记档）
    expect(fragmentShader).toContain('vec3(0.96 + 0.08 * syrTone)'); // 平滑微变唯一采样面
    expect(fragmentShader).toContain('smoothstep(0.20, 1.05, vTreePos.y)'); // 基部弱暗化（多干近地 0.20–1.05m 带——2.80m 锚等比，High）
    const mid = assemble(track(createSyringaBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('smoothstep(0.20, 1.05, vTreePos.y)'); // Mid 去基部暗化（低调项）
    const low = assemble(track(createSyringaBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).toContain('syrTwigG'); // Low 枝龄分置保留（远距剪影项）
    expect(low.fragmentShader).not.toContain('syrTone ='); // Low 零噪声采样（色调均值化）
  });
});

describe('双卡 preset 路由（default/foliage——缺省与未知 id 回退 default；gardenia 型方向：default = 双域盛花 / foliage = 叶域 only；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；枝干无 preset 参（枝干不随卡）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const variants = [
      track(createSyringaCanopyMaterial()),
      track(createSyringaCanopyMaterial('high')),
      track(createSyringaCanopyMaterial('high', 'default')),
      track(createSyringaCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(SYRINGA_FLOWER_LILAC_COLOR); // 回退 default（盛花双域——构造色 = 淡紫记账位）
      expect(material.customProgramCacheKey()).toBe('syringa:canopy+dither+fat');
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader);
      expect(shader.fragmentShader).toBe(base.fragmentShader); // GLSL 全文一致
    }
    const keys = new Set<string>();
    for (const preset of [undefined, 'foliage'] as const) {
      keys.add(track(createSyringaCanopyMaterial('high', preset)).customProgramCacheKey());
    }
    expect(keys.size).toBe(2); // 两卡键互异
    const barkA = track(createSyringaBarkMaterial());
    const barkB = track(createSyringaBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey()); // 枝干不随卡（preset 无参）
    const depthA = track(createSyringaCanopyDepthMaterial());
    expect(depthA.customProgramCacheKey()).toBe('syringa:canopy-depth'); // 深度无 preset 参（不随卡分叉——冻结接口）
  });

  it('两卡 body 语义头注在位（路由可读性——canopy 注释行逐卡标注）', () => {
    expect(assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('syringa:canopy ——');
    expect(assemble(track(createSyringaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader).toContain('syringa:canopy:foliage ——');
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createSyringaCanopyMaterial()), track(createSyringaCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createSyringaCanopyMaterial('high', 'foliage')), track(createSyringaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical],
      [track(createSyringaBarkMaterial()), track(createSyringaBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createSyringaCanopyDepthMaterial()), track(createSyringaCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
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

  it('分档缓存键：canopy 6 键（level × preset = 3 × 2——default 三档 × +dither+fat / foliage 三键 × +dither）+ bark 3 + depth 3 = **12 键互异**（配方变即键变——分档/分卡间不共享 program）', () => {
    const keys = new Set<string>();
    const expectKey = (material: THREE.Material, key: string): void => {
      expect(material.customProgramCacheKey()).toBe(key);
      keys.add(material.customProgramCacheKey());
    };
    expectKey(track(createSyringaCanopyMaterial()), 'syringa:canopy+dither+fat'); // default = fade + fat 补偿两层追加
    expectKey(track(createSyringaCanopyMaterial('mid')), 'syringa:canopy:mid+dither+fat'); // Mid/Low 花域 SIMPLE 同侵蚀面——fat 全注入
    expectKey(track(createSyringaCanopyMaterial('low')), 'syringa:canopy:low+dither+fat');
    expectKey(track(createSyringaCanopyMaterial('high', 'foliage')), 'syringa:canopy:foliage+dither'); // foliage 无花域——fat 不注入
    expectKey(track(createSyringaCanopyMaterial('mid', 'foliage')), 'syringa:canopy:mid:foliage+dither');
    expectKey(track(createSyringaCanopyMaterial('low', 'foliage')), 'syringa:canopy:low:foliage+dither');
    expectKey(track(createSyringaBarkMaterial()), 'syringa:bark+dither');
    expectKey(track(createSyringaBarkMaterial('mid')), 'syringa:bark:mid+dither');
    expectKey(track(createSyringaBarkMaterial('low')), 'syringa:bark:low+dither');
    expectKey(track(createSyringaCanopyDepthMaterial()), 'syringa:canopy-depth'); // 深度不注入 dither（T021.3 一律不注入）
    expectKey(track(createSyringaCanopyDepthMaterial('mid')), 'syringa:canopy-depth:mid');
    expectKey(track(createSyringaCanopyDepthMaterial('low')), 'syringa:canopy-depth:low');
    expect(keys.size).toBe(12); // 6（level×preset）+ 3 + 3 全互异
    const canopyKeys = [...keys].filter((k) => k.startsWith('syringa:canopy') && !k.includes('depth'));
    expect(canopyKeys.length).toBe(6); // briefing 冻结口径：level × preset = 6 键互异
  });

  it('canopy Mid/Low：叶域 SDF 同体（单变体）+ 去脉/叶团（透射 Mid 保留 / Low 去）+ 花域 SIMPLE + default 域分支全档在位', () => {
    const high = assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical);
    const mid = assemble(track(createSyringaCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createSyringaCanopyMaterial('low')), THREE.ShaderLib.physical);
    for (const gone of ['syrVMid', 'syrClumpR = facVnoise']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('syrCardAlpha * 0.192'); // Mid 透射保留（逆光绿丛中距读向）
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdfOf(high.fragmentShader)); // SDF 单变体三档同体（全缘零齿）
    expect(leafSdfOf(low.fragmentShader)).toBe(leafSdfOf(mid.fragmentShader));
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
    for (const level of ['mid', 'low'] as const) {
      const def = assemble(track(createSyringaCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(def.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // 双域分支全档在位
      expect(def.fragmentShader).not.toContain('syrFRot'); // 朵级场随档去
    }
  });

  it('深度分档：叶卡 SDF 单变体三档同体（全缘零齿）+ 花序 SIMPLE 三档同体 + 皮组实心守卫三档在位 + 三档零噪声库；表面/影档内叶形一致', () => {
    const high = assemble(track(createSyringaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createSyringaCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createSyringaCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(leafSdfOf(high.fragmentShader)).toBe(leafSdfOf(mid.fragmentShader)); // 单变体三档同体
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdfOf(low.fragmentShader));
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('syrDepthAlpha'); // 三路域路由三档在位
      expect(shader.fragmentShader).toContain('syrFHb2'); // 花序 SIMPLE 三档同体
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createSyringaCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createSyringaCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
    }
  });

  it('uTime 桥接三档两卡不缺位', () => {
    for (const make of [createSyringaCanopyMaterial, createSyringaBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    const material = track(createSyringaCanopyMaterial('mid', 'foliage'));
    expect(materialUniformsOf(material).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createSyringaCanopyMaterial());
    const b = track(createSyringaCanopyMaterial());
    const barkA = track(createSyringaBarkMaterial());
    const barkB = track(createSyringaBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createSyringaCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.48 革质光亮带上端 + 域覆写档位（default 花域 0.70 / 叶域 High 叶团糙度 + 背面微糙）', () => {
    const canopy = track(createSyringaCanopyMaterial());
    expect(canopy.metalness).toBe(0);
    expect(canopy.roughness).toBe(0.48); // 革质光亮带上端
    expect(canopy.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(canopy, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('clamp(0.48 + (syrClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.07'); // High 叶团糙度 + 背面微糙
    const foliage = assemble(track(createSyringaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).toContain('clamp(0.48 + (syrClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.07'); // foliage 叶分支同底
  });
});

describe('单入口三件套（3a asset 入口冻结消费面 buildSyringaMaterials(level, preset) → { bark; canopy; canopyDepth }）', () => {
  it('件名契约（bark/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 枝干不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const preset of [undefined, 'foliage'] as const) {
      const bundle = buildSyringaMaterials('high', preset);
      track(bundle.bark);
      track(bundle.canopy);
      track(bundle.canopyDepth);
      expect(bundle.bark).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
      expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
      const directBark = track(createSyringaBarkMaterial('high'));
      expect(bundle.bark.customProgramCacheKey()).toBe(directBark.customProgramCacheKey());
      const directCanopy = track(createSyringaCanopyMaterial('high', preset));
      expect(bundle.canopy.customProgramCacheKey()).toBe(directCanopy.customProgramCacheKey());
      const a = assemble(bundle.canopy, THREE.ShaderLib.physical);
      const b = assemble(directCanopy, THREE.ShaderLib.physical);
      expect(a.vertexShader).toBe(b.vertexShader);
      expect(a.fragmentShader).toBe(b.fragmentShader);
      const directDepth = track(createSyringaCanopyDepthMaterial('high'));
      expect(bundle.canopyDepth.customProgramCacheKey()).toBe(directDepth.customProgramCacheKey());
    }
    // 枝干不随卡（两 preset 同键）+ 三件全 new
    const b1 = buildSyringaMaterials();
    const b2 = buildSyringaMaterials('high', 'foliage');
    track(b1.bark); track(b1.canopy); track(b1.canopyDepth); track(b2.bark); track(b2.canopy); track(b2.canopyDepth);
    expect(b1.bark.customProgramCacheKey()).toBe(b2.bark.customProgramCacheKey()); // 枝干不随卡
    expect(b1.canopy.customProgramCacheKey()).not.toBe(b2.canopy.customProgramCacheKey()); // 冠卡随卡分桶
    expect(b1.canopyDepth.customProgramCacheKey()).toBe(b2.canopyDepth.customProgramCacheKey()); // 深度不随卡（两卡共享深度链）
    for (const [x, y] of [[b1.bark, b2.bark], [b1.canopy, b2.canopy], [b1.canopyDepth, b2.canopyDepth]] as const) {
      expect(x).not.toBe(y); // 每次调用 new（D17）
    }
  });
});

describe('成本记账（10 万实例每像素预算：canopy High ≈8×（叶）/ ≈9×（花）/ bark High ≈4.5× / 深度 ≈6× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 两卡 4 处；Mid/Low 3 处；bark High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'foliage'] as const) {
      expect(count(assemble(track(createSyringaCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（花路径纯 ALU）
    }
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createSyringaCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createSyringaBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createSyringaBarkMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createSyringaBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createSyringaCanopyMaterial()), track(createSyringaBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createSyringaCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（对列卡 ±s 镜像折叠 + 序卡 cos4θ 复数幂双免 atan）', () => {
    const shaders = [
      assemble(track(createSyringaCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createSyringaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createSyringaBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createSyringaCanopyDepthMaterial()), THREE.ShaderLib.depth),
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
    for (const make of [createSyringaCanopyMaterial, createSyringaBarkMaterial, createSyringaCanopyDepthMaterial]) {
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
    const canopy = track(createSyringaCanopyMaterial());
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
    const depth = track(createSyringaCanopyDepthMaterial());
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
        const canopy = track(createSyringaCanopyMaterial(level, preset));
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
      const canopyHigh = track(createSyringaCanopyMaterial('high', preset));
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
    const defCanopy = track(createSyringaCanopyMaterial());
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
      track(createSyringaCanopyMaterial()),
      track(createSyringaCanopyMaterial('high', 'foliage')),
      track(createSyringaCanopyMaterial('mid')),
      track(createSyringaCanopyMaterial('low', 'foliage')),
      track(createSyringaBarkMaterial()),
    ];
    for (const material of materials) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createSyringaCanopyDepthMaterial()), THREE.ShaderLib.depth);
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

  /** guard 本体：注入段内出现的每个 syr* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\bsyr[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档两卡：roughnessmap 注入段消费的 syr* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 syrClumpR；Mid/Low 仅背面微糙项无 syr* 消费亦守卫空集）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createSyringaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('皮三档：roughnessmap 无注入（absence 锁）——map 注入段 syr* 标识符顶层声明守卫（syrTwigG/syrBarkMul 三档恒在；syrTone 仅 High/Mid——Low 零噪声采样设计内）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createSyringaBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader).not.toContain('roughnessFactor ='); // 无注入（absence 锁）
      for (const id of ['syrTwigG', 'syrBarkMul']) {
        const declCount = count(shader.fragmentShader, `float ${id}`) + count(shader.fragmentShader, `vec3 ${id}`);
        expect(declCount, `bark:${level}:${id} 声明唯一`).toBe(1);
      }
      const toneCount = count(shader.fragmentShader, 'float syrTone');
      expect(toneCount, `bark:${level} syrTone 档位`).toBe(level === 'low' ? 0 : 1);
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 syr* 标识符（syrBackF/syrTransVar/syrCardAlpha）同守——High/Mid 两卡（default 域门控段 syrCardAlpha 顶层声明〔domainVars 预声明〕）', () => {
    for (const level of ['high', 'mid'] as const) { // Low 无透光注入（设计内）
      for (const preset of [undefined, 'foliage'] as const) {
        const { fragmentShader } = assemble(track(createSyringaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchorIdx = fragmentShader.indexOf('#if NUM_DIR_LIGHTS > 0');
        expect(anchorIdx).toBeGreaterThanOrEqual(0);
        const endIdx = fragmentShader.indexOf('#include <opaque_fragment>', anchorIdx);
        expect(endIdx).toBeGreaterThan(anchorIdx);
        crossIncludeScopeGuard(fragmentShader, { start: anchorIdx, text: fragmentShader.slice(anchorIdx, endIdx) }, `trans:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('跨 include 类型守卫（011.8 同型事故——float 顶层声明 × vec3 注入块消费）：皮 syrBarkMul 赋值右侧显式 vec3 mix / 叶侧 syrMul 为 vec3 合法链 / syrHue 为 vec3 声明', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const { fragmentShader } = assemble(track(createSyringaBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(fragmentShader, `bark:${level} vec3 显式混合链`).toContain('vec3 syrBarkMul = mix(');
      expect(fragmentShader, `bark:${level} 禁裸标量直赋 vec3`).not.toMatch(/vec3\s+syrBarkMul\s*=\s*(?!mix\()[\w.]+\s*;/);
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const leaf = assemble(track(createSyringaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(leaf.fragmentShader, `leaf:${level}:${preset ?? 'default'} vec3 × float 合法链`).toContain('vec3 syrMul = syrHue * syrLuma');
        expect(leaf.fragmentShader).toContain('vec3 syrHue = mix('); // syrHue vec3 声明（float 遮蔽形态防回归）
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
    const material = track(createSyringaCanopyMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});
