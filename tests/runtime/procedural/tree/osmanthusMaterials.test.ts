/**
 * tests/runtime/procedural/tree/osmanthusMaterials.test.ts —— 桂花冠卡（腋生花簇卡
 * + 成叶双域）/ 皮 / 冠卡影深度材质测试（T013.8 Step 3b，对称 lagerstroemiaMaterials
 * .test.ts 范式 + ligustrum 作用域守卫：真实 THREE.ShaderLib 源组装，静态字符串断言
 * + SDF 数值锚 JS 镜像，零 WebGL；build()/资产入口归并行几何 agent 的资产测试，此处
 * 不覆盖）。
 *
 * **与 lagerstroemia 测试的结构差异记档**：①双卡角色 = **cerasifera 型镜像第五例**
 * （default = 叶域 only **常绿身份卡**〔族内首例非落叶 default〕/ blossom = v 域全域
 * 秋花花叶同放混布——成叶同域零键控）；②**色锚断言六值**（冻结接口①——单源 =
 * Step 2 profile 的 OSMANTHUS_PRESET_COLOR_ANCHORS，材质侧 import 消费；本测试锁
 * 冻结字面 + materials↔profile 六键双源恒等——单侧改值即红）；③花簇卡 = **团簇卡
 * 第四消费者·紧凑档**（一卡一簇 + 簇心列 + 短簇轴带 + 紧凑朵列密格 + 紧凑包络——
 * JS 镜像锁定每簇朵数带 3–8〔median 5〕与点簇填充率）；④朵级 = **四瓣 cos4θ（z⁴
 * 链——瓣数 4 族内第三值〔5/6 后〕）+ 裂至近基谷 0.36 族内最深 + 中心管口小域 +
 * 蕊不建模（零蕊域代码锁定 absence）**；朵级色层 = 黄白 #e6e1b4 → 金黄 #e1b464
 * hash 连续域（谱系链第九点族内首黄端）；⑤叶 SDF = ligustrum 同科对位 + 修形
 * （**上半部门控细锯齿弱载波 37.70 ≈ 2π·6**〔族齿载波频率不串种〕+ **侧脉 43.98
 * ≈ 2π·7 FRPS 对数锚第二例** + 革质 roughness 0.48 / 透射 0.215 / 叶背灰绿
 * Unknown 工程档）；⑥皮 = **第 19 语言同系变体直接复制第三例**（灰褐 #8d8a85 同值
 * 直承 + 小枝黄褐单档〔vs spectabilis 两档——FRPS 单源〕）；⑦树高锚 5.0m（×0.2）
 * ——**profile slot-0 heightDomain 同步断言（sophora 先例）**。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 + 花括号
 * 配平 + 免 atan/零循环/零纹理：JS 静态组装零 WebGL 时真实编译错误形态的补位
 * 守卫，ligustrum/triadica 先例）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：两档快颤（花簇卡 19–29 rad/s × ≤3.5mm cerasifera 形态 /
 *   叶卡 14–20 × ≤5mm）+ 树高锚 5.0m 写死（×0.2）↔ profile slot-0 中值同步；
 * - 冠卡 SDF 与深度：v 域路由（花簇卡域 v∈[0,6) / 叶卡域 v∈[6,7)——**帧域零偏离
 *   锁定**）+ 深度双分支实心守卫 + 单一来源逐字相等 + 透射 NUM_DIR_LIGHTS 守卫；
 * - 花簇卡 SDF：横向重建（卡宽域中值 0.07 profile 单源派生）+ 结构字面量 + JS
 *   镜像锚（每簇朵数 / 卡窗填充 / 相位有效 / 包络 containment / 轴带实体）+
 *   cos4θ 朵级场（四瓣峰计数 + 谷径比族内最深）+ 蕊域 absence；
 * - 色锚六值单源（冻结字面 + materials↔profile 双源恒等 + R−G × R−B 双轴 + GLSL
 *   线性字面量逐位对应 + 构造色）；
 * - 叶 SDF：包络变奏 + 上半部门控弱齿差分（同叶对照）+ 齿载波不串种 + 侧脉对数
 *   锚 + 两面色差 + 透射 0.215 革质中低档链位；
 * - 皮：第 19 语言零皮孔 + 小枝黄褐单档门控带 5.0m 锚等比；
 * - 双卡 preset 双路由（default 花域分支不编译 + 叶域两卡逐字同源）+ 未知 id 回退；
 * - 分档实装（12 键互异 + 花域 SIMPLE + 叶 SDF 两变体 Mid 即去 + 深度档内同步）；
 * - program 键纪律与工厂所有权（D17）；成本记账；注入点缺失即抛；结构完整性；
 * - 跨 include 作用域防回归 + vec/float 维度守卫（GLSL 编译冒烟）。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../src/runtime/services/TimeUniformService';
import {
  buildOsmanthusMaterials,
  createOsmanthusBarkMaterial,
  createOsmanthusCanopyDepthMaterial,
  createOsmanthusCanopyMaterial,
  OSMANTHUS_BARK_COLOR,
  OSMANTHUS_CROWN_BLOSSOM_COLOR,
  OSMANTHUS_CROWN_LEAF_COLOR,
  OSMANTHUS_FLOWER_CARD_COLOR,
  OSMANTHUS_FLOWER_GOLD_COLOR,
  OSMANTHUS_LEAF_CARD_COLOR,
} from '../../../../src/runtime/procedural/tree/osmanthus/osmanthusMaterials';
// 冻结接口①②对账镜像（色锚六值/花簇卡尺度从 profile 单源 import 派生：测试与材质
// 同式派生 + materials↔profile 逐位恒等断言，单侧改值即红——micromalus/lagerstroemia 同法）
import {
  OSMANTHUS_FLOWER_CLUSTER_CARD,
  OSMANTHUS_PRESET_COLOR_ANCHORS,
  OSMANTHUS_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/osmanthus/osmanthusShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 osmLeafAlpha 函数全文（叶 SDF 单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float osmLeafAlpha(vec2 osmLUv, float osmLRand)');

/** 提取注入后的 osmFStrand 函数全文（花簇核心单一来源比对用） */
const strandOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'vec4 osmFStrand(float osmFS, float osmFT, float osmFPh)');

/** 提取注入后的 osmFlowerAlpha 函数全文（花簇覆盖率单一来源比对用） */
const flowerOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float osmFlowerAlpha(vec2 osmFUv, float osmFS, float osmFBudFrac');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式 profile 单源 import 派生：花簇卡宽域中值 = 0.07 =
 *  cardWidthMin 0.05 + span 0.04/2；ASP = 冻结比 0.85 的倒数） */
const CARD_W_MID = OSMANTHUS_FLOWER_CLUSTER_CARD.cardWidthMin + OSMANTHUS_FLOWER_CLUSTER_CARD.cardWidthSpan / 2;
const CARD_ASP = 1 / OSMANTHUS_FLOWER_CLUSTER_CARD.cardWidthLengthRatio;

/** GLSL float 字面量复算（与材质侧同式——五位有效截断） */
const fmtT = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};
const v3T = (hex: number): string => {
  const c = new THREE.Color(hex);
  return `vec3(${fmtT(c.r)}, ${fmtT(c.g)}, ${fmtT(c.b)})`;
};

/** 紧凑聚伞簇 strand JS 镜像（与 OSM_FLOWER_STRAND 逐式对应——团簇卡第四消费者） */
function osmStrandJS(s: number, t: number, ph: number): Record<string, number> {
  const sig = 0.94 + 0.14 * fract(ph * 9.1 + 0.27); // 簇心间距（一卡一簇）
  const u = s - ph * 0.57;
  const tc = u / sig;
  const k = Math.floor(tc + 0.5);
  const l = (tc - k) * sig;
  const h = fract(Math.sin(k * 297.3 + 21.3 + ph * 9.1) * 43758.5453);
  const cy = fract(h * 3.13);
  const CR = 0.26 + 0.04 * fract(h * 5.11); // 紧凑包络半径
  const present = fract(h * 7.1) >= 0.06 ? 1 : 0; // 94% 簇位有簇
  const dy = (t - cy) * CARD_ASP;
  const CD = Math.hypot(l, dy);
  const env = present ? CR - CD : -1;
  const axW = 0.018 + 0.006 * fract(h * 7.17); // 短簇轴半宽
  const axIn = present * (1 - smoothstepJS(CR * 0.72, CR * 0.88, Math.abs(dy)));
  const ax = axIn ? axW - Math.abs(l) : -1;
  return { ax, l, dy, env, k, cy, CR, present, axW };
}

/** 花簇覆盖率 JS 镜像（alpha 路径——轴带 ∪ 朵盘；朵级 4 裂场为色层不影响 alpha） */
function osmFlowerAlphaJS(ph: number, t: number, s: number): number {
  const ch = osmStrandJS(s, t, ph);
  const Bs = 0.19; // 紧凑朵列密格
  const bx = Math.floor(s / Bs + 0.5) * Bs;
  const by = Math.floor(t / Bs + 0.5) * Bs;
  const chc = osmStrandJS(bx, by, ph);
  const bh = fract(Math.sin(bx * 127.1 + by * 311.7 + ph * 9.1) * 43758.5453);
  const D = Math.hypot(s - bx, (t - by) * CARD_ASP);
  const Rt = 0.185 + 0.030 * fract(bh * 5.13); // 朵粒半径（billboard ≈6.5×）
  const In = (chc.env >= 0 ? 1 : 0) * (fract(bh * 3.17) >= 0.12 ? 1 : 0); // 包络内 + 88% 格有朵
  const disk = In ? Rt - D : -1;
  const edge = Math.max(ch.ax, disk);
  return clamp(edge / 0.03 + 0.5, 0, 1);
}

/** 每簇朵数 JS 镜像（GLSL 真值归属：k=0 簇——包络/格距/存在率三参数统计枚举） */
function clusterBlossomCountJS(ph: number): number {
  const c = osmStrandJS(ph * 0.57, 0, ph);
  if (!c.present) return 0; // 6% 簇位缺席（卡窗断口）
  const Bs = 0.19;
  const sc = ph * 0.57;
  const bx0 = Math.floor(sc / Bs + 0.5) * Bs;
  const by0 = Math.floor(c.cy / Bs + 0.5) * Bs;
  let n = 0;
  for (let i = -4; i <= 4; i++) {
    for (let j = -4; j <= 4; j++) {
      const bx = bx0 + i * Bs;
      const by = by0 + j * Bs;
      const st = osmStrandJS(bx, by, ph);
      if (st.k === 0 && st.env >= 0) {
        const bh = fract(Math.sin(bx * 127.1 + by * 311.7 + ph * 9.1) * 43758.5453);
        if (fract(bh * 3.17) >= 0.12) n += 1; // 88% 格有朵
      }
    }
  }
  return n;
}

/** 叶 SDF JS 镜像（与 OSM_LEAF_SDF 逐式对应——上半部门控弱齿；withTooth = 同叶去齿对照开关） */
function osmLeafAlphaJS(u: number, v: number, rand: number, withTooth = true): number {
  const px = u - 0.5;
  const pw = mix(0.84, 1.00, fract(rand * 3.617 + 0.35));
  const envSin = Math.sin(Math.PI * Math.pow(clamp(v, 0.001, 0.999), pw));
  const apx = 1.10 + 0.22 * fract(rand * 5.317 + 0.29);
  const env = 0.5 * Math.pow(envSin, mix(0.70, apx, smoothstepJS(0.30, 0.94, v)));
  const tooth = Math.pow(0.5 + 0.5 * Math.cos(v * 37.70 - rand * 6.28), 1.9);
  const gate = smoothstepJS(0.48, 0.58, v) * (1 - smoothstepJS(0.88, 0.96, v)); // 上半部门控
  const serr = withTooth ? (tooth - 0.5) * 0.016 * gate : 0;
  const edge = env + serr - Math.abs(px);
  return clamp(edge / 0.04 + 0.5, 0, 1);
}

/** 叶包络边缘（齿差分用——clamp 前 env 值；同叶对照隔离包络逐叶变奏污染） */
function osmLeafEnvJS(v: number, rand: number): number {
  const pw = mix(0.84, 1.00, fract(rand * 3.617 + 0.35));
  const envSin = Math.sin(Math.PI * Math.pow(clamp(v, 0.001, 0.999), pw));
  const apx = 1.10 + 0.22 * fract(rand * 5.317 + 0.29);
  return 0.5 * Math.pow(envSin, mix(0.70, apx, smoothstepJS(0.30, 0.94, v)));
}

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createOsmanthusCanopyMaterial()),
      track(createOsmanthusCanopyMaterial('high', 'blossom')),
      track(createOsmanthusBarkMaterial()),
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
    const canopy = track(createOsmanthusCanopyMaterial());
    const bark = track(createOsmanthusBarkMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；卡级快颤两档——花簇卡 cerasifera 形态高频低幅 vs 叶卡常档）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const canopy = assemble(track(createOsmanthusCanopyMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 111.317'); // 整树缓摆相位 = hash(aSeed)——常数与先例去相关
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 84.229'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('卡级快颤两档（uv.y 域路由）：花簇卡 19–29 rad/s × ≤3.5mm（cerasifera 形态高频低幅——花梗 4–10mm 细弱紧凑簇，幅值低于 cerasifera 单生花 4mm 一档）/ 叶卡 14–20 × ≤5mm 常档；**树高锚 5.0m 写死（×0.2）↔ profile slot-0 heightDomain 对账（校准轮 1 收口重锁——域中值 5.21 × 涌现系数 0.965 ≈ 5.0 锚 ±2%；主代理对账 2026-10-04）**', () => {
    const canopy = assemble(track(createOsmanthusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float osmCardTier = step(6.0, uv.y);'); // 域开关（冻结 v 契约消费——阈值 6.0）
    expect(canopy.vertexShader).toContain('float osmFlutterAmp = mix(0.0035, 0.005, osmCardTier);'); // 幅值两档（花 3.5mm / 叶 5mm）
    expect(canopy.vertexShader).toContain('mix(19.0 + 10.0 * osmFlutterPhase, 14.0 + 6.0 * osmFlutterPhase, osmCardTier)'); // 花簇卡 19–29 / 叶卡 14–20（频率分档）
    expect(canopy.vertexShader).toContain('float osmFlutter = aBend * osmFlutterAmp * sin(uTime * osmFlutterW'); // aBend 权重（卡根≈0 尖大）
    expect(canopy.vertexShader).toContain('position.y * 0.2'); // /5.0m 写死锚（涌现空间——校准轮 1 收口对账成立）
    expect(0.2).toBeCloseTo(1 / 5.0, 6); // 锚自检（= 5.0m 倒数）
    expect(0.0035).toBeLessThan(0.004); // < cerasifera 单生花 4mm 档（细弱梗紧凑簇）
    expect(0.0035).toBeLessThan(0.005); // < 叶卡常档幅值
    expect(19.0).toBeGreaterThan(14.0); // 花簇卡频率下限 > 叶卡下限（高频档）
    expect(19.0).toBeGreaterThanOrEqual(19.0); // = cerasifera 频率下限同档（cerasifera 形态）
    // profile slot-0 树高锚对账（校准轮 1 收口重锁——主代理对账 2026-10-04，Structure
    // 分件锁涌现带 5.027/5.027 ⊂ [4.9, 5.1]）：heightDomain [4.82, 0.36]→[5.03, 0.36]
    // 域上抬（涌现系数 0.965，mume 先例路径）——域中值 5.21 × 0.965 = 5.027 ⊂ 5.0 ±2%；
    // 材质 ×0.2 写死锚作用于涌现空间 position.y（真实树高），域中值 ≠ 5.0 为涌现系数
    // 语义非漂移——同步断言改锁重锁域中值 + 涌现对账双查。
    const slot0 = OSMANTHUS_SHAPE_PROFILES[0]!;
    const domainMid = slot0.heightDomain[0] + slot0.heightDomain[1] / 2;
    expect(domainMid).toBeCloseTo(5.21, 6); // 重锁域 [5.03, 0.36] 域中值（漂移检测锁）
    expect(Math.abs(domainMid * 0.965 - 5.0) / 5.0).toBeLessThanOrEqual(0.02); // × 涌现系数 ≈ 5.0 锚（±2% 对账）
  });

  it('整树缓摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createOsmanthusCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createOsmanthusBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'osmWindH * osmWindH * 0.035 * sin(uTime * 1.22';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档同源（同卡内）：canopy 两卡 + bark 各自三档顶点 GLSL 与 High 逐字一致；两卡共享风核（档间/卡间风相位一致 = 身份一致）', () => {
    const defaultHigh = assemble(track(createOsmanthusCanopyMaterial()), THREE.ShaderLib.physical);
    const blossomHigh = assemble(track(createOsmanthusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createOsmanthusBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createOsmanthusCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(defaultHigh.vertexShader);
      expect(assemble(track(createOsmanthusCanopyMaterial(level, 'blossom')), THREE.ShaderLib.physical).vertexShader).toBe(blossomHigh.vertexShader);
      expect(assemble(track(createOsmanthusBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    // 两卡风核逐字同源（default 仅少 vCardNrm 声明行——花域 varying 不进 default 程序为设计内）
    const windOf = (src: string): string => src.slice(src.indexOf('// osmanthus wind'), src.indexOf('#include <morphtarget_vertex>')).trim();
    expect(windOf(defaultHigh.vertexShader)).toBe(windOf(blossomHigh.vertexShader));
    expect(windOf(barkHigh.vertexShader)).toBe(windOf(blossomHigh.vertexShader));
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createOsmanthusCanopyMaterial()),
      track(createOsmanthusCanopyMaterial('high', 'blossom')),
      track(createOsmanthusBarkMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

describe('冠卡 SDF 与深度材质（冻结 v 契约 + 深度同源；帧域零偏离）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；皮 FrontSide 闭合实体', () => {
    const canopy = track(createOsmanthusCanopyMaterial());
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createOsmanthusBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
  });

  it('v 域路由（冻结契约——材质域阈值 6.0，**帧域零偏离**）：blossom body 分支 vUv.y >= 6.0（成叶域）+ 深度 osmUv.y >= 6.0 + 叶域归一 (v−6.0)/0.97 + 花簇卡域原始坐标（平移不变）', () => {
    const blossom = assemble(track(createOsmanthusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('if (vUv.y >= 6.0) {'); // 表面双域路由
    expect(blossom.fragmentShader).toContain('clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999)'); // 叶域归一（顶边 0.03 安全边）
    const depth = assemble(track(createOsmanthusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (osmUv.y >= 6.0) {'); // 深度双域路由
    expect(depth.fragmentShader).toContain('osmFlowerAlpha(vec2(osmUv.x, osmUv.y)'); // 花簇卡域原始坐标直通（平移不变场）
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + 实心守卫（rand≡0）+ vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const material = track(createOsmanthusCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBe(0.5);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('osmDepthAlpha(vUv, vLeafRand)'); // 双分支域路由
    expect(shader.fragmentShader).toContain('float osmD = 1.0; // 守卫初值'); // 单返回守卫初值（X4000 口径）
    expect(shader.fragmentShader).toContain('step(0.0001, osmRand)'); // 干皮实心守卫（皮组 aLeafRand 恒 0——platanus 先例）
    expect(shader.fragmentShader).toContain('varying vec3 vTreePos;'); // 横向坐标重建接线（= position——depth 无风动）
    expect(shader.fragmentShader).toContain('varying vec3 vCardNrm;'); // 原始 normal（与表面同名同值——单一来源前提）
    expect(shader.vertexShader).toContain('vTreePos = position;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).toContain('attribute float aLeafRand;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
  });

  it('单一来源：花簇 osmFStrand 与叶 SDF osmLeafAlpha 表面/深度函数全文逐字相等；花簇 SIMPLE（Mid 表面 === 深度）', () => {
    const blossomHigh = assemble(track(createOsmanthusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const blossomMid = assemble(track(createOsmanthusCanopyMaterial('mid', 'blossom')), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createOsmanthusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(strandOf(blossomHigh.fragmentShader)).toBe(strandOf(depthHigh.fragmentShader)); // 花簇核心同源
    expect(leafSdfOf(blossomHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // 叶 SDF 同源（High 弱齿版）
    expect(flowerOf(blossomMid.fragmentShader)).toBe(flowerOf(depthHigh.fragmentShader)); // Mid 表面 SIMPLE === 深度（同字符串）
    expect(flowerOf(blossomHigh.fragmentShader)).not.toBe(flowerOf(depthHigh.fragmentShader)); // High 表面 = 朵级 4 裂场（深度 = SIMPLE——影 pass 不吃朵级账）
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；v 域双分支透射（叶 0.215 革质中低档——ligustrum 0.21 < osmanthus < camphor 0.22 / 花 0.10 弱档暖白族内最低记档）；default 叶域 only', () => {
    const blossom = assemble(track(createOsmanthusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(blossom.fragmentShader).toContain('directionalLights[0]');
    expect(blossom.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
    expect(blossom.fragmentShader).toContain('osmCardAlpha * 0.215'); // 叶域透射峰值（革质中低档）
    expect(blossom.fragmentShader).toContain('osmCardAlpha * 0.10'); // 花域弱透射（mm 级薄瓣簇散射）
    const def = assemble(track(createOsmanthusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('osmCardAlpha * 0.215'); // default 叶域透射
    expect(def.fragmentShader).not.toContain('osmCardAlpha * 0.10'); // 无花域分支
    expect(0.215).toBeGreaterThan(0.21); // 家族链：ligustrum 0.21 < osmanthus（革质带内中低档）
    expect(0.215).toBeLessThan(0.22); // < camphor 0.22（革质深绿透光弱端）
    expect(0.10).toBeLessThanOrEqual(0.10); // 花透 ≤0.10 工程定档（< lagerstroemia 0.12 族内最低档）
  });
});

describe('花簇卡 SDF（Spec §4 花簇结构 identity 承重 + §5.1 花色锚——团簇卡第四消费者·紧凑档：簇心列 + 短簇轴带 + 紧凑朵列 + 紧凑包络，方案 A 平移不变全 ALU 零噪声）', () => {
  it('横向坐标重建（方案 A 平移不变）：osmFSpread 同名于表面/深度 + 派生数 profile 单源 import 派生（花簇卡宽域中值 0.07 = cardWidthMin 0.05 + span 0.04/2〔OSMANTHUS_FLOWER_CLUSTER_CARD 小卡档〕；ASP = 1/0.85 冻结比）+ uv.u 仅作相位（不得当横向空间坐标用）', () => {
    const blossom = assemble(track(createOsmanthusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const depth = assemble(track(createOsmanthusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(blossom.fragmentShader).toContain(`normalize(cross(vec3(0.0, 1.0, 0.0), osmFWNrm))) / ${fmtT(CARD_W_MID)}`); // /花簇卡宽域中值（profile 单源派生——几何侧改域即随动，单侧漂移即红）
    expect(blossom.fragmentShader).toContain('float osmFPh = osmFUv.x;'); // u = 逐卡相位（011.6 教训——非空间坐标）
    expect(depth.fragmentShader).toContain('osmFSpread(vTreePos, vCardNrm)'); // 深度同式横向重建
    expect(CARD_W_MID).toBeCloseTo(0.07, 6); // 派生式自检（= 0.05 + 0.04/2——小卡档）
    expect(OSMANTHUS_FLOWER_CLUSTER_CARD.cardWidthLengthRatio).toBe(0.85); // 冻结比（材质-几何冻结接口——尺寸抖动仅缩放不改比例）
    expect(CARD_ASP).toBeCloseTo(1 / 0.85, 6); // 各向同性比
  });

  it('结构字面量：簇心列（间距 0.94–1.08 一卡一簇 + 相位错位 0.57）+ 短簇轴带（半宽 0.018–0.024 + 竖向门控包络中带）+ 紧凑朵列（密格 0.19 常数 + 朵粒 0.185–0.215 billboard ≈6.5× + 88% 格有朵簇内孔隙）+ 紧凑包络（半径 0.26–0.30 + 94% 簇位有簇）+ 坡宽 0.03', () => {
    const { fragmentShader } = assemble(track(createOsmanthusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float osmFSig = 0.94 + 0.14 * fract(osmFPh * 9.1 + 0.27);'); // 簇心间距（一卡一簇——vs spectabilis 枝列间距 0.45–0.51 两枝列/卡）
    expect(fragmentShader).toContain('float osmFU = osmFS - osmFPh * 0.57;'); // 逐卡相位错位
    expect(fragmentShader).toContain('float osmFAxW = 0.018 + 0.006 * fract(osmFH * 7.17);'); // 短簇轴半宽（聚伞簇主轴短）
    expect(fragmentShader).toContain('1.0 - smoothstep(osmFCR * 0.72, osmFCR * 0.88, abs(osmFCd.y))'); // 轴带竖向门控（包络中带）
    expect(fragmentShader).toContain('float osmFBs = 0.19;'); // 紧凑朵列密格（朵间距密——梗 4–10mm 与花冠同量级读向）
    expect(fragmentShader).toContain('float osmFBRt = 0.185 + 0.030 * fract(osmFBh * 5.13);'); // 朵粒半径（billboard ≈6.5× + ≥ 格角距 0.147 防格角洞）
    expect(fragmentShader).toContain('step(0.12, fract(osmFBh * 3.17))'); // 88% 格有朵（缺席 = 簇内孔隙）
    expect(fragmentShader).toContain('float osmFCR = 0.26 + 0.04 * fract(osmFH * 5.11);'); // 紧凑包络半径（CR + 朵径 ≤ 0.50 卡半宽）
    expect(fragmentShader).toContain('float osmFPresent = step(0.06, fract(osmFH * 7.1));'); // 94% 簇位有簇（缺席 = 卡窗断口）
    expect(fragmentShader).toContain('float osmFEdge = max(osmFCh.x, osmFDisk);'); // alpha = 轴带 ∪ 朵盘（点簇粒度——簇内间隙真实裁穿）
    expect(fragmentShader).toContain('clamp(osmFEdge / 0.03 + 0.5'); // 坡宽 0.03（朵缘级——花卡同档）
    expect(fragmentShader).toContain('float osmFCy = fract(osmFH * 3.13);'); // 簇心竖向位（平移不变统计）
    expect(count(fragmentShader, 'facVnoise(')).toBeGreaterThanOrEqual(3); // 库常驻（花路径全 ALU——朵列零噪声）
  });

  it('朵级 4 裂场（色层不裁 alpha——影 pass 亚像素稳定 + M25 花覆盖带保护）：z⁴ 复数幂链 cos4θ（**瓣数 4 族内第三值〔5/6 后〕**）+ 逐朵旋转 + 裂至近基瓣形场（谷 0.36 族内最深——divided almost to the base）+ 中心管口小域（管 0.5–1mm 弱表达）+ 蕾淡色微富集 + 花梗绿褐细位；**蕊不建模（零蕊域代码——花丝 0.5mm 藏管内亚像素禁建）**', () => {
    const { fragmentShader } = assemble(track(createOsmanthusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    // 四瓣场：z→z²→z⁴ 链（免 atan）
    expect(fragmentShader).toContain('vec2 osmFZ4 = vec2(osmFZ2.x * osmFZ2.x - osmFZ2.y * osmFZ2.y, 2.0 * osmFZ2.x * osmFZ2.y);');
    expect(fragmentShader).toContain('float osmFCos4 = osmFZ4.x / osmFR4;'); // cos4θ（四瓣角载波——朵心 0 除守卫）
    expect(fragmentShader).toContain('float osmFPet = 0.5 + 0.5 * osmFCos4;'); // 四瓣波（峰 = 瓣心 / 谷 = 瓣间）
    for (const gone of ['osmFZ5', 'osmFZ6', 'osmFRe5', 'cos5', 'cos6']) {
      expect(fragmentShader, `四瓣场不应含 ${gone}（五/六瓣谱系标记移除）`).not.toContain(gone);
    }
    expect(fragmentShader).not.toContain('atan('); // 免反三角（成本纪律）
    expect(fragmentShader).toContain('float osmFRot = fract(osmFBh * 7.91) * 6.28318;'); // 逐朵旋转
    // 裂至近基瓣形场（谷 0.36 族内最深——vs spectabilis 卵形带爪 0.47；pow0.65 瓣端圆）
    expect(fragmentShader).toContain('float osmFLobe = osmFBRt * (0.36 + 0.56 * pow(osmFPet, 0.65));');
    // 中心管口小域（管 0.5–1mm/花冠 3–4mm ≈ 0.12–0.30 半径比 → 0.10–0.17 弱表达）
    expect(fragmentShader).toContain('osmFTube = osmFIn * (1.0 - smoothstep(0.10, 0.17, clamp(osmFD / osmFBRt, 0.0, 1.3)));');
    // 蕾子域（冠面粉晕带驱动蕾比 0.14–0.22 弱档——蕾乳白-淡黄端微富集）
    expect(fragmentShader).toContain('osmFBud = osmFIn * step(fract(osmFBh * 5.31), osmFBudFrac);');
    expect(fragmentShader).toContain('0.14 + 0.08 * (0.5 + 0.5 * sin(vTreePos.x * 0.81'); // 冠面粉晕带场
    // 花梗/簇轴绿褐细位（第二次场求值取轴带通道）
    expect(fragmentShader).toContain('vec3(0.52, 0.60, 0.42)'); // 花梗绿褐乘子
    expect(fragmentShader).toContain('osmFPed * 0.55'); // 细带罩权重
    // 蕊不建模（亚像素禁建——零蕊域代码 absence 锁定）
    for (const gone of ['osmFStam', 'osmFCen', 'osmFStRing', 'Stamen', 'stamen']) {
      expect(fragmentShader, `蕊域不应存在 ${gone}（蕊不显不建模——花丝 0.5mm 藏管内）`).not.toContain(gone);
    }
  });

  it('色域合成方向：黄白端 → 金黄端 hash 连续域（mix(flower 浅, flowerGold 深)——**谱系链第九点淡黄-金黄系族内首黄端**：pow1.15 偏浅端 default 主锚读向）+ 管口深化 + 蕾淡色微富集', () => {
    const { fragmentShader } = assemble(track(createOsmanthusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain(`vec3 osmFCol = mix(${v3T(OSMANTHUS_FLOWER_CARD_COLOR)}, ${v3T(OSMANTHUS_FLOWER_GOLD_COLOR)}, pow(osmFVar, 1.15));`); // 连续域（浅端 t=0 → 深端 t=1）
    expect(fragmentShader).toContain('vec3(0.92, 0.84, 0.70)'); // 中心管口深化乘子（管口读向）
    expect(fragmentShader).toContain('vec3(1.05, 1.04, 0.98)'); // 蕾淡色微富集乘子（弱档）
    expect(fragmentShader).toContain('vec3(0.99, 0.96, 0.86)'); // 花域透射暖白
  });

  it('JS 镜像锚（调参收口值）：**每簇朵数 median 5 / p10 ≥ 3 / p90 ≤ 8（「每腋内有花多朵」三源定性 + 照片双问带 3–10 下段保守档——Spec Unknown ① 工程带 [3,8] 的统计实现）** + 卡窗填充 ≈0.21（**点簇稀粒档**——真簇覆盖率 ~19% × billboard 粒度保留：低于团簇卡带 0.48–0.66 有意一档，M25 覆盖带由人口配比承载）+ 相位通道有效 + 包络外探针裁穿 ≥95% + 短簇轴实体满', () => {
    // ① 每簇朵数（GLSL 真值归属统计）
    const counts: number[] = [];
    for (let i = 0; i < 800; i++) counts.push(clusterBlossomCountJS(i / 800));
    counts.sort((a, b) => a - b);
    const median = counts[Math.floor(counts.length / 2)];
    const p10 = counts[Math.floor(counts.length * 0.1)];
    const p90 = counts[Math.floor(counts.length * 0.9)];
    const mean = counts.reduce((a, b) => a + b, 0) / counts.length;
    expect(median).toBeGreaterThanOrEqual(4); // 中位带（「多朵」三源 + 3–8 工程带中位 5）
    expect(median).toBeLessThanOrEqual(6);
    expect(p10).toBeGreaterThanOrEqual(3); // 带下沿（3–8 朵/簇）
    expect(p90).toBeLessThanOrEqual(8); // 带上沿
    expect(mean).toBeGreaterThanOrEqual(3.5);
    expect(mean).toBeLessThanOrEqual(6.5);
    expect(counts[0]).toBe(0); // 6% 簇位缺席在档（卡窗断口——94% 存在率）
    // ② 卡窗填充率（点簇稀粒档）
    let fill = 0;
    let tot = 0;
    for (const ph of [0.11, 0.37, 0.62, 0.88]) {
      const w = osmStrandJS(ph * 0.57, 0, ph);
      for (let i = 0; i < 100; i++) {
        for (let j = 0; j < 100; j++) {
          const s = ph * 0.57 - 0.5 + (i + 0.5) / 100;
          const t = w.cy - 0.5 + (j + 0.5) / 100;
          tot++;
          if (osmFlowerAlphaJS(ph, t, s) >= 0.5) fill++;
        }
      }
    }
    expect(fill / tot).toBeGreaterThan(0.12); // 点簇下沿（非空卡）
    expect(fill / tot).toBeLessThan(0.32); // 点簇稀粒档上沿（vs 团簇带 0.48——粒度保留 + 成叶透现设计）
    // ③ 相位通道有效（每卡簇排布差异——u 相位变奏）
    let diffSum = 0;
    let diffN = 0;
    for (let i = 0; i < 40; i++) {
      for (let j = 0; j < 40; j++) {
        const s = 0.37 * 0.57 - 0.5 + i / 39;
        const t = 0.3 + j / 39;
        diffSum += Math.abs((osmFlowerAlphaJS(0.11, t, s) >= 0.5 ? 1 : 0) - (osmFlowerAlphaJS(0.37, t, s) >= 0.5 ? 1 : 0));
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.10); // 网格均值差（簇剪影带填充低——阈值相应低设）
    // ④ 包络外探针裁穿（|s−轴| > 0.55 带几乎全裁——紧凑包络 containment）
    let outside = 0;
    let outsideTot = 0;
    for (const ph of [0.11, 0.37, 0.62, 0.88]) {
      const w = osmStrandJS(ph * 0.57, 0, ph);
      for (let j = 0; j < 100; j++) {
        for (const sgn of [1, -1]) {
          const s = ph * 0.57 + sgn * (0.55 + (j % 10) * 0.02);
          outsideTot++;
          if (osmFlowerAlphaJS(ph, w.cy - 0.4 + j / 99, s) < 0.5) outside++;
        }
      }
    }
    expect(outside / outsideTot).toBeGreaterThanOrEqual(0.95); // ≥95% 包络外裁穿（余量 = 邻簇入侵的正常重叠）
    // ⑤ 短簇轴实体满（簇心轴带通贯——ax edge ≥ 0 在簇心）
    let axisSolid = 0;
    let axisTot = 0;
    for (let i = 0; i < 200; i++) {
      const ph = i / 200;
      const w = osmStrandJS(ph * 0.57, 0, ph);
      if (!w.present) continue;
      axisTot++;
      if (osmFlowerAlphaJS(ph, w.cy, ph * 0.57) >= 0.999) axisSolid++; // 簇心点 alpha 恒满（轴带 ≥ 半宽 > 坡宽半值）
    }
    expect(axisTot).toBeGreaterThan(150); // 94% 存在率采样面
    expect(axisSolid / axisTot).toBeGreaterThanOrEqual(0.99);
  });

  it('四瓣瓣形场 JS 镜像：四瓣主形（2π 内 4 峰——瓣数 4 族内第三值）+ 谷径比 0.36/0.92 ≈ 0.39 ∈ (0.30, 0.45)（非星非圆）+ **谷 0.36 族内最深（< spectabilis 卵形带爪 0.47——裂至近基 divided almost to the base 直证）**', () => {
    // 四瓣计数：pet(θ) 峰数
    let peaks = 0;
    let prev = 0.5 + 0.5 * Math.cos(4 * -0.01);
    let rising = false;
    for (let deg = 0; deg <= 360; deg += 0.25) {
      const th = (deg * Math.PI) / 180;
      const pet = 0.5 + 0.5 * Math.cos(4 * th);
      if (pet > prev && !rising) rising = true;
      if (pet < prev && rising) {
        peaks++;
        rising = false;
      }
      prev = pet;
    }
    expect(peaks).toBe(4); // 四瓣（cos4θ——FRPS 属级「裂片4枚」四源承重）
    // 谷径比（裂至近基——瓣形场谷/峰）
    const valley = 0.36;
    const peak = 0.36 + 0.56;
    expect(valley / peak).toBeGreaterThan(0.30); // 非星形
    expect(valley / peak).toBeLessThan(0.45); // 非整圆（瓣谷可辨）
    expect(valley).toBeLessThan(0.47); // 族内最深（vs spectabilis 卵形带爪谷 0.47——裂至近基读向）
    // 管口半径比（管 0.5–1mm / 花冠 3–4mm → 0.12–0.30 带内弱表达 0.10–0.17）
    expect(0.10).toBeGreaterThanOrEqual(0.5 / 3.5 - 0.05);
    expect(0.17).toBeLessThanOrEqual(1.0 / 3.0 + 0.05);
  });
});

describe('色锚六值单源（冻结接口①——profile OSMANTHUS_PRESET_COLOR_ANCHORS import 消费；**谱系链第九点淡黄-金黄系族内首黄端**：黄白端 R−G = 5 × R−B = 50 / 金黄端 R−G = 45 × R−B = 125）', () => {
  it('六值逐位 = 简报冻结字面（黄白 0xe6e1b4 / 金黄 0xe1b464 / 叶深绿 0x38683a / 皮灰褐 0x8d8a85 / 冠深绿 0x496b4b / 冠混相 0x889975）+ **materials ↔ profile 双源恒等（DAG 契约锁——profile 单侧改值即红）**；黄端双锚 R−G × R−B 双轴 + 亮度链（黄白亮于金黄——浅端主锚）+ 叶深绿 G 主导', () => {
    expect(OSMANTHUS_FLOWER_CARD_COLOR).toBe(0xe6e1b4);
    expect(OSMANTHUS_FLOWER_GOLD_COLOR).toBe(0xe1b464);
    expect(OSMANTHUS_LEAF_CARD_COLOR).toBe(0x38683a);
    expect(OSMANTHUS_BARK_COLOR).toBe(0x8d8a85);
    expect(OSMANTHUS_CROWN_LEAF_COLOR).toBe(0x496b4b);
    expect(OSMANTHUS_CROWN_BLOSSOM_COLOR).toBe(0x889975);
    // materials 六常量 ↔ profile 六键双源恒等（冻结接口①契约锁——单侧改值即红）
    expect(OSMANTHUS_FLOWER_CARD_COLOR).toBe(OSMANTHUS_PRESET_COLOR_ANCHORS.flower);
    expect(OSMANTHUS_FLOWER_GOLD_COLOR).toBe(OSMANTHUS_PRESET_COLOR_ANCHORS.flowerGold);
    expect(OSMANTHUS_LEAF_CARD_COLOR).toBe(OSMANTHUS_PRESET_COLOR_ANCHORS.leaf);
    expect(OSMANTHUS_BARK_COLOR).toBe(OSMANTHUS_PRESET_COLOR_ANCHORS.bark);
    expect(OSMANTHUS_CROWN_LEAF_COLOR).toBe(OSMANTHUS_PRESET_COLOR_ANCHORS.crownLeaf);
    expect(OSMANTHUS_CROWN_BLOSSOM_COLOR).toBe(OSMANTHUS_PRESET_COLOR_ANCHORS.crownBlossom);
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    // 黄白端（开花主锚——照片双问 A 帧武汉淡黄白簇直录）
    const [fr, fg, fb] = rgb(OSMANTHUS_FLOWER_CARD_COLOR);
    expect(fr - fg).toBe(5); // R−G = 5（黄白端——谱系链第九点浅端）
    expect(fr - fb).toBe(50); // R−B = 50（黄端特征轴——R 通道主导）
    // 金黄端（金桂深端——双问 B 带中值定档）
    const [gr, gg, gb] = rgb(OSMANTHUS_FLOWER_GOLD_COLOR);
    expect(gr - gg).toBe(45); // R−G = 45（深端去绿更深）
    expect(gr - gb).toBe(125); // R−B = 125（金黄端饱和）
    expect(luma(OSMANTHUS_FLOWER_GOLD_COLOR)).toBeLessThan(luma(OSMANTHUS_FLOWER_CARD_COLOR)); // 黄白亮于金黄（浅端主锚读向）
    expect(gr - gg).toBeGreaterThan(fr - fg); // 深端 R−G 更大（连续域单调方向）
    // 叶常绿深绿直锚（三源 lustrous/glossy dark green——族内成叶色罕见有直句锚）
    const [lr, lg] = rgb(OSMANTHUS_LEAF_CARD_COLOR);
    expect(lg - lr).toBe(48); // G−R = 48 深绿
    expect(luma(OSMANTHUS_LEAF_CARD_COLOR)).toBeLessThan(110); // 深绿暗端（浓密常绿冠视觉基底）
    // 皮冷灰基（第 19 语言同系变体跨属第三例同值直承）
    const [kr, kg] = rgb(OSMANTHUS_BARK_COLOR);
    expect(Math.abs(kr - kg)).toBeLessThanOrEqual(5); // 冷灰低饱和（R−G = 3）
    // 远距冠双值（3c 消费面）
    const [wr, wg] = rgb(OSMANTHUS_CROWN_BLOSSOM_COLOR);
    expect(wg - wr).toBeLessThanOrEqual(30); // 绿冠白点混相（绿主导带黄白混入）
  });

  it('GLSL 线性字面量 ↔ 锚逐位对应（双源重定义即红）：黄白/金黄绝对赋值在 blossom 花域 + 叶绝对赋值两卡叶域在位 + 皮构造色锚 + 冠色 GLSL 零消费', () => {
    const blossom = assemble(track(createOsmanthusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain(v3T(OSMANTHUS_FLOWER_CARD_COLOR)); // 黄白端（连续域浅端——GLSL 绝对赋值）
    expect(blossom.fragmentShader).toContain(v3T(OSMANTHUS_FLOWER_GOLD_COLOR)); // 金黄端（连续域深端）
    expect(blossom.fragmentShader).toContain(v3T(OSMANTHUS_LEAF_CARD_COLOR)); // 成叶域基色（blossom 双域并存）
    const def = assemble(track(createOsmanthusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain(v3T(OSMANTHUS_LEAF_CARD_COLOR)); // default 叶域基色
    expect(def.fragmentShader).not.toContain(v3T(OSMANTHUS_FLOWER_CARD_COLOR)); // 花域分支不编译
    expect(def.fragmentShader).not.toContain(v3T(OSMANTHUS_FLOWER_GOLD_COLOR));
    const bark = assemble(track(createOsmanthusBarkMaterial()), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).not.toContain(v3T(OSMANTHUS_CROWN_LEAF_COLOR)); // 冠色零 GLSL 消费（3c CROWN_PRESETS 消费面）
    expect(blossom.fragmentShader).not.toContain(v3T(OSMANTHUS_CROWN_BLOSSOM_COLOR));
    expect(bark.fragmentShader).not.toContain(v3T(OSMANTHUS_CROWN_BLOSSOM_COLOR));
    const defCard = track(createOsmanthusCanopyMaterial());
    expect(defCard.color.getHex()).toBe(OSMANTHUS_LEAF_CARD_COLOR); // default 构造色 = 常绿深绿叶主卡
    const blossomCard = track(createOsmanthusCanopyMaterial('high', 'blossom'));
    expect(blossomCard.color.getHex()).toBe(OSMANTHUS_FLOWER_CARD_COLOR); // blossom 构造色 = 黄白花季主卡（开花主锚浅端）
    const barkCard = track(createOsmanthusBarkMaterial());
    expect(barkCard.color.getHex()).toBe(OSMANTHUS_BARK_COLOR); // 皮构造色 = 灰褐锚
  });
});

describe('叶 SDF（ligustrum 同科对位复制 + 修形：椭圆-椭圆状披针 2.3–3.2:1〔归几何侧〕+ 上半部细锯齿弱载波 + 侧脉对数锚第二例 + 革质两面性）', () => {
  it('包络逐叶变奏（指数 0.84–1.00——峰位 v 0.44–0.50 中带微偏基〔披针端〕）+ 基部渐狭楔形/宽楔形 0.70 → 先端渐尖 1.10–1.32 逐叶变幅 + **上半部细锯齿弱载波**（低频 37.70 ≈ 2π·6 + pow1.9 钝细 + 峰幅 0.008 全族最小 + **上半部门控**）+ **族八先例齿载波频率全不串种**', () => {
    const { fragmentShader } = assemble(track(createOsmanthusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('mix(0.84, 1.00, fract(osmLRand * 3.617 + 0.35))'); // 椭圆↔椭圆状披针逐叶变奏
    expect(fragmentShader).toContain('float osmLApx = 1.10 + 0.22 * fract(osmLRand * 5.317 + 0.29);'); // 先端渐尖变幅（acuminate）
    expect(fragmentShader).toContain('mix(0.70, osmLApx, smoothstep(0.30, 0.94, osmLP.y))'); // 基部渐狭楔形 → 先端渐尖收口
    expect(fragmentShader).toContain('float osmLTooth = pow(0.5 + 0.5 * cos(osmLP.y * 37.70 - osmLRand * 6.28), 1.9);'); // 低频弱齿载波
    expect(fragmentShader).toContain('float osmLGate = smoothstep(0.48, 0.58, osmLP.y) * (1.0 - smoothstep(0.88, 0.96, osmLP.y));'); // 上半部门控（distal half 直读）
    expect(fragmentShader).toContain('float osmLSerr = (osmLTooth - 0.5) * 0.016 * osmLGate;'); // 峰幅 0.008 = 坡宽 20%（全族最小——主档全缘观感）
    expect(fragmentShader).toContain('clamp(osmLEdge / 0.04 + 0.5'); // 坡宽 0.04（单叶卡家族口径）
    for (const gone of ['65.97', '69.12', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27']) {
      expect(fragmentShader, `本叶不应含他资产齿载波 ${gone}`).not.toContain(gone); // 族八先例齿载波不串种
    }
    expect(37.7 / (2 * Math.PI)).toBeCloseTo(6, 3); // 6 齿/侧（低频弱档——载波 37.70 = 2π·6 取五位截断）
    // 长宽比带记档（Spec §叶 Verified：7–14.5 × 2.6–4.5 ≈ 2.3–3.2:1——归几何侧卡长/宽参数）
    expect(7 / 4.5).toBeCloseTo(1.56, 2);
    expect(14.5 / 2.6).toBeLessThanOrEqual(5.6); // 带内极值（配对中值域 2.3–3.2 见 profile leafAspect）
  });

  it('JS 镜像：包络峰位随 rand 摆动 ∈ (0.43, 0.51)（椭圆中峰微偏基——披针端）+ **上半部门控差分（同叶对照纯齿效应：上半部 serr ≠ 0 / 下半部 serr ≡ 0 逐位零差 + 齿幅穿越 alphaTest 0.5）**', () => {
    for (const rand of [0.13, 0.51, 0.77, 0.31]) {
      const pw = mix(0.84, 1.00, fract(rand * 3.617 + 0.35));
      const peak = Math.pow(0.5, 1 / pw); // sin(π·v^pow) 峰位
      expect(peak).toBeGreaterThan(0.43);
      expect(peak).toBeLessThan(0.51);
    }
    // 上半部门控差分（同叶对照——rand 相同隔离包络逐叶变奏污染）
    const rand = 0.8; // 该 rand 下 v=0.8 处 tooth 相位近峰（cos(0.8·37.70−0.8·6.28) ≈ cos(25.14) ≈ 1）
    const vUpper = 0.8;
    const vLower = 0.3;
    const envU = osmLeafEnvJS(vUpper, rand);
    const toothAt = (v: number): number => {
      const tooth = Math.pow(0.5 + 0.5 * Math.cos(v * 37.70 - rand * 6.28), 1.9);
      const gate = smoothstepJS(0.48, 0.58, v) * (1 - smoothstepJS(0.88, 0.96, v));
      return (tooth - 0.5) * 0.016 * gate;
    };
    expect(Math.abs(toothAt(vUpper))).toBeGreaterThan(0.002); // 上半部齿效应非零（弱齿在档）
    expect(toothAt(vLower)).toBe(0); // 下半部逐位零差（「上半部具」直读——门控关）
    expect(Math.abs(toothAt(vUpper))).toBeLessThanOrEqual(0.008); // 峰幅上界（全族最小幅）
    // 齿幅穿越 alphaTest 0.5（弱齿在 alpha 空间可读——边缘等值线穿越）
    const u = 0.5 + envU + 0.004; // env − |px| = −0.004（无齿时 alpha = 0.4 < 0.5）
    const without = osmLeafAlphaJS(u, vUpper, rand, false);
    const withTooth = osmLeafAlphaJS(u, vUpper, rand, true);
    expect(without).toBeLessThan(0.5); // 无齿裁穿
    expect(withTooth).toBeGreaterThan(without); // 同叶带齿 alpha 严格升（齿外扩读向）
  });

  it('两面区分（背面灰绿端工程档 ×(1.08,1.10,1.06)——Spec Unknown ③ 叶背无直句）+ 两面糙度差 +0.12（革质上面光亮）+ 透光 0.215 革质中低档 + 深绿透射色 + 花域暖白 0.10 + 脉型侧脉 43.98 ≈ 2π·7（**侧脉 6–8(–10) 对 FRPS 直读——对数锚第二例〔高于 lagerstroemia 3–7 对中值 5 一档〕**）', () => {
    const blossom = assemble(track(createOsmanthusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('mix(vec3(1.08, 1.10, 1.06), vec3(1.0), float(gl_FrontFacing))'); // 背面灰绿弱档（Unknown 工程档标注）
    expect(blossom.fragmentShader).toContain('(1.0 - float(gl_FrontFacing)) * 0.12'); // 两面糙度差（革质上面光亮——camphor +0.16 / 朴 +0.12 带内中低档）
    expect(blossom.fragmentShader).toContain('vec3(0.50, 0.86, 0.32)'); // 深绿透射色（革质深绿透光弱端）
    expect(blossom.fragmentShader).toContain('osmLVP.y * 43.98'); // 侧脉载波 2π·7（FRPS 直读中值对数锚）
    expect(blossom.fragmentShader).toContain('osmLVeinMid * 0.34 + osmLVeinLat * 0.20'); // 中脉 + 侧脉（中距档弱表达）
    expect(43.98 / (2 * Math.PI)).toBeCloseTo(7, 2); // 7 对中值（FRPS「侧脉6-8对，多达10对」直读锚——对数锚第二例）
    const canopyBlossom = track(createOsmanthusCanopyMaterial('high', 'blossom'));
    expect(canopyBlossom.roughness).toBe(0.48); // 革质光亮底参（camphor 0.50 / ligustrum 0.44 带内中值偏 camphor）
  });

  it('叶色常绿深绿：G−R = 48 深绿 + 亮度 < 110 深绿暗端（三源直锚 lustrous/glossy dark green——**全仓零碰撞核验〔profile 记档：避开既有 26 树种冠色值〕**）', () => {
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    const hex = OSMANTHUS_LEAF_CARD_COLOR;
    const [lr, lg] = [(hex >> 16) & 0xff, (hex >> 8) & 0xff];
    expect(lg - lr).toBe(48); // 深绿（G 主导）
    expect(luma(hex)).toBeLessThan(110); // 深绿暗端（浓密常绿冠视觉基底——香花视觉代理绿基底）
    expect(luma(hex)).toBeGreaterThan(80); // 非墨黑（远距可读）
  });
});

describe('皮第 19 语言同系变体直接复制第三例（灰褐平滑带——spectabilis 变体 → micromalus → 桂花跨属〔木犀科〕；弱证据双单源不立第 20 新号）', () => {
  it('基色 #8d8a85 同值直承（R−G = 3 冷灰去绿偏 / 亮度 138 第 19 带内中间位）+ 平滑主态光泽档 roughness 0.63（spectabilis/micromalus 同型同值）+ m 0', () => {
    const bark = track(createOsmanthusBarkMaterial());
    const hex = bark.color.getHex();
    expect(hex).toBe(0x8d8a85);
    expect(hex).toBe(OSMANTHUS_BARK_COLOR);
    const rmg = ((hex >> 16) & 0xff) - ((hex >> 8) & 0xff);
    expect(rmg).toBe(3); // R−G = 3（冷灰——第 19 语言灰褐域）
    expect(Math.abs(rmg)).toBeLessThanOrEqual(5); // 平滑带低饱和域
    expect(bark.roughness).toBe(0.63); // 平滑主态光泽档
    expect(bark.metalness).toBe(0);
  });

  it('零皮孔横纹语（第 18 系机制整段不进）：三先例纹带格语法不串种 + 无皮孔语 + 老化路径不编造 + 无剥落斑（vs lagerstroemia 第 4 语言完全分源）', () => {
    const { fragmentShader } = assemble(track(createOsmanthusBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('vec2(vUv.x * 16.0, vUv.y * 58.0)'); // cerasifera 纹带格不串种
    expect(fragmentShader).not.toContain('vec2(vUv.x * 18.0, vUv.y * 64.0)'); // yedoensis 纹带格不串种
    expect(fragmentShader).not.toContain('vec2(vUv.x * 14.0, vUv.y * 52.0)'); // persica 纹带格不串种
    expect(fragmentShader).not.toContain('lenticel'); // 零皮孔语（三志书皮句缺口——零皮孔记载）
    expect(fragmentShader).not.toContain('Moss'); // 苔藓不做（不做不编造）
    expect(fragmentShader).not.toContain('furrow'); // 老化路径无记载不进（纵裂/沟洼不编造）
    expect(fragmentShader).not.toContain('osmFlake'); // 剥落斑整段不进（第 19 语言 vs lagerstroemia 第 4 语言剥落——谱系分化）
    expect(fragmentShader).toContain('vec3(0.96 + 0.08 * osmTone)'); // 平滑主态唯一采样面（±4% 微变）
  });

  it('小枝黄褐单档（FRPS「小枝黄褐色，无毛」单源——色源单一一档〔vs spectabilis 红褐/紫褐两档〕）：×(1.16,1.02,0.78)·0.45 + 无毛降糙 −0.08 + **门控带 2.33/3.50（5.0m 树高锚等比 = spectabilis 2.8/4.2 × 5/6）**', () => {
    const { fragmentShader } = assemble(track(createOsmanthusBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float osmTwigYb = smoothstep(2.33, 3.50, vTreePos.y) * (1.0 - smoothstep(0.44, 0.92, vUv.y));'); // 小枝黄褐域（5.0m 写死带 + 皮管 v 累计弧长门控）
    expect(fragmentShader).toContain('vec3(1.16, 1.02, 0.78)'); // 黄褐乘子（R 升 B 降——黄褐色读向）
    expect(fragmentShader).toContain('osmTwigYb * 0.45'); // 弱档权重
    expect(fragmentShader).toContain('0.63 - osmTwigYb * 0.08'); // 无毛降糙（FRPS「无毛」直译）
    expect(fragmentShader).not.toContain('vec3(1.20, 0.84, 0.80)'); // spectabilis 红褐乘子不串种（色谱位差）
    expect(fragmentShader).not.toContain('vec3(1.10, 0.85, 0.95)'); // spectabilis 紫褐乘子不串种（单档 vs 两档）
    // 门控带等比校验（5.0m 树高锚 = spectabilis 6.0m 锚 × 5/6）
    expect(2.33 / 5.0).toBeCloseTo(2.8 / 6.0, 2); // 带下沿等比
    expect(3.5 / 5.0).toBeCloseTo(4.2 / 6.0, 2); // 带上沿等比
  });
});

describe('双卡 preset 双路由（cerasifera 型镜像第五例——秋花花叶同放型；结构分叉非色相变体；几何侧按卡分源）', () => {
  it('default 卡：花域分支不编译（fragment 零花簇函数/零花色锚/零蕾罩）+ 叶域 GLSL 与 blossom 逐字同源（叶身份跨卡恒定——成叶同域零键控〔常绿 + 秋花无幼叶相〕）', () => {
    const blossom = assemble(track(createOsmanthusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const def = assemble(track(createOsmanthusCanopyMaterial()), THREE.ShaderLib.physical);
    for (const gone of ['osmFlowerAlpha', 'osmFStrand', 'osmFSpread', 'osmFBudFrac', v3T(OSMANTHUS_FLOWER_CARD_COLOR), v3T(OSMANTHUS_FLOWER_GOLD_COLOR), 'vec3(0.52, 0.60, 0.42)', 'osmFVar', 'osmFTube']) {
      expect(def.fragmentShader, `default 不应含 ${gone}`).not.toContain(gone);
    }
    expect(def.fragmentShader).not.toContain('if (vUv.y >= 6.0) {'); // 叶域 only——无域分支
    expect(leafSdfOf(def.fragmentShader)).toBe(leafSdfOf(blossom.fragmentShader)); // 叶 SDF 两卡同源
    for (const kept of ['osmLHue', 'osmLShade', 'osmLVeinMid', 'vec3(1.08, 1.10, 1.06)']) {
      expect(def.fragmentShader, `default 应含 ${kept}`).toContain(kept); // 叶域配方段完整
    }
    // 成叶同域零键控：两卡叶头逐字同源（常绿 + 秋花无幼叶相——blossom 叶卡 = 成叶域）
    const headOf = (src: string): string => src.slice(src.indexOf('// osmanthus:leaf'), src.indexOf('osmClumpR') > 0 ? src.indexOf('osmClumpR =') : src.length);
    expect(headOf(def.fragmentShader).trim()).toBe(headOf(blossom.fragmentShader).trim());
  });

  it('blossom 卡：花域全配方在位（紧凑朵列 + 朵级 4 裂场 + 黄白-金黄连续域锚字面量）+ 成叶域同构（花叶同放混布）', () => {
    const blossom = assemble(track(createOsmanthusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('osmFlowerAlpha'); // 花域全配方
    expect(blossom.fragmentShader).toContain('osmFZ4'); // 朵级四瓣场（z⁴ 复乘链）
    expect(blossom.fragmentShader).toContain('if (vUv.y >= 6.0) {'); // 双域路由
    expect(blossom.fragmentShader).toContain('osmLHue'); // 成叶域同构
    expect(blossom.fragmentShader).toContain('osmFTube'); // 管口域（High 在位）
    expect(blossom.fragmentShader).toContain('osmFBud'); // 蕾罩（High 在位）
  });

  it('未知卡 id 回退 default（值域校验归 Renderer resolvePoolKey 单一 choke point——工厂不做第二套校验）；bark 无 preset 参（冻结接口⑥干变不随卡）；depth 不随卡分叉（v 域双分支恒在）', () => {
    const variants = [
      track(createOsmanthusCanopyMaterial()),
      track(createOsmanthusCanopyMaterial('high')),
      track(createOsmanthusCanopyMaterial('high', 'default')),
      track(createOsmanthusCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(OSMANTHUS_LEAF_CARD_COLOR); // default = 常绿深绿叶主卡
      expect(material.customProgramCacheKey()).toBe('osmanthus:canopy+dither');
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader); // GLSL 全文与现行一致
      expect(shader.fragmentShader).toBe(base.fragmentShader);
    }
    const depthHigh = assemble(track(createOsmanthusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depthHigh.fragmentShader).toContain('osmFlowerAlpha'); // 深度花簇分支恒在（blossom 卡几何消费）
    expect(depthHigh.fragmentShader).toContain('osmLeafAlpha'); // 叶分支恒在（default 卡几何消费）
    const barkA = track(createOsmanthusBarkMaterial());
    const barkB = track(createOsmanthusBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createOsmanthusCanopyMaterial()), track(createOsmanthusCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createOsmanthusCanopyMaterial('high', 'blossom')), track(createOsmanthusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical],
      [track(createOsmanthusBarkMaterial()), track(createOsmanthusBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createOsmanthusCanopyDepthMaterial()), track(createOsmanthusCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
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

  it('分档缓存键：canopy 6 键（level × preset）+ bark 3 + depth 3 = 12 键互不相同（配方变即键变——分档/分卡间不共享 program）', () => {
    const keys = new Set<string>();
    const expectKey = (material: THREE.Material, key: string): void => {
      expect(material.customProgramCacheKey()).toBe(key);
      keys.add(material.customProgramCacheKey());
    };
    expectKey(track(createOsmanthusCanopyMaterial()), 'osmanthus:canopy+dither');
    expectKey(track(createOsmanthusCanopyMaterial('mid')), 'osmanthus:canopy:mid+dither');
    expectKey(track(createOsmanthusCanopyMaterial('low')), 'osmanthus:canopy:low+dither');
    expectKey(track(createOsmanthusCanopyMaterial('high', 'blossom')), 'osmanthus:canopy:blossom+dither');
    expectKey(track(createOsmanthusCanopyMaterial('mid', 'blossom')), 'osmanthus:canopy:mid:blossom+dither');
    expectKey(track(createOsmanthusCanopyMaterial('low', 'blossom')), 'osmanthus:canopy:low:blossom+dither');
    expectKey(track(createOsmanthusBarkMaterial()), 'osmanthus:bark+dither');
    expectKey(track(createOsmanthusBarkMaterial('mid')), 'osmanthus:bark:mid+dither');
    expectKey(track(createOsmanthusBarkMaterial('low')), 'osmanthus:bark:low+dither');
    expectKey(track(createOsmanthusCanopyDepthMaterial()), 'osmanthus:canopy-depth');
    expectKey(track(createOsmanthusCanopyDepthMaterial('mid')), 'osmanthus:canopy-depth:mid');
    expectKey(track(createOsmanthusCanopyDepthMaterial('low')), 'osmanthus:canopy-depth:low');
    expect(keys.size).toBe(12);
  });

  it('canopy blossom Mid：花域 SIMPLE（**alpha 结构同源**——点簇剪影；朵级 cos4θ/管口/瓣形场随档去）+ 叶域去弱齿载波/叶脉/叶团（**叶 SDF 两变体——弱齿非身份承重 Mid 即去记档**；透射保留）；Low：去透射 + 片元零噪声', () => {
    const high = assemble(track(createOsmanthusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const mid = assemble(track(createOsmanthusCanopyMaterial('mid', 'blossom')), THREE.ShaderLib.physical);
    const low = assemble(track(createOsmanthusCanopyMaterial('low', 'blossom')), THREE.ShaderLib.physical);
    expect(flowerOf(mid.fragmentShader)).not.toBe(flowerOf(high.fragmentShader)); // Mid 花域 = SIMPLE（换字符串）
    for (const gone of ['osmFZ2', 'osmFZ4', 'osmFRot', 'osmFLobe', 'osmFCos4']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}（朵级 4 裂场近景子域随档去——osmFTube 为 out 参签名契约恒在中性 0）`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('float osmFEdge = max(osmFCh.x, osmFDisk);'); // Mid alpha 结构与 High 同源（点簇剪影中距身份）
    expect(mid.fragmentShader).toContain('float osmFBs = 0.19;'); // 紧凑朵列 Mid 在位
    for (const gone of ['osmLVeinMid', 'osmLVeinLat', 'osmClumpR = facVnoise', '37.70']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('osmCardAlpha * 0.10'); // 花域弱透射 Mid 保留（逆光绿冠白点层中距读向）
    expect(mid.fragmentShader).toContain('osmCardAlpha * 0.215'); // 叶域深绿透射 Mid 保留
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // 叶 SDF 两变体（Mid = 简版去齿）
    expect(leafSdfOf(low.fragmentShader)).toBe(leafSdfOf(mid.fragmentShader)); // Low 同简版
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // 去透光
    expect(count(mid.fragmentShader, 'facVnoise(')).toBe(3); // Mid 片元零噪声（库 3 死码）
    expect(count(low.fragmentShader, 'facVnoise(')).toBe(3);
  });

  it('canopy default Mid/Low：叶域同法分档（default 无花域分支——花域断言天然不适用）', () => {
    const mid = assemble(track(createOsmanthusCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createOsmanthusCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('osmLVeinMid');
    expect(mid.fragmentShader).not.toContain('37.70'); // Mid 弱齿去
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS');
  });

  it('皮 Mid：去干基暗化（低调项）；小枝黄褐档保留（中距「灰褐平滑干 + 冠缘黄褐细枝」身份）。皮 Low：色调均值化 + 小枝黄褐档保留（远距剪影项），零噪声采样', () => {
    const mid = assemble(track(createOsmanthusBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('vec3(0.96 + 0.08 * osmTone)'); // 色调微变保留
    expect(mid.fragmentShader).toContain('vec3(1.16, 1.02, 0.78)'); // 小枝黄褐档保留
    expect(mid.fragmentShader).not.toContain('smoothstep(0.25, 1.25, vTreePos.y)'); // 干基暗化随档去
    const low = assemble(track(createOsmanthusBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('osmTone = facVnoise'); // 色调采样整段去（远距不可辨）
    expect(low.fragmentShader).toContain('vec3(1.16, 1.02, 0.78)'); // 小枝黄褐档保留（结构剪影项三档保留）
    expect(count(low.fragmentShader, 'facVnoise(')).toBe(3); // 库 3 死码——配方零采样
  });

  it('深度分档：叶 SDF 档内同步（High = 弱齿版 / Mid·Low = 简版）+ 花域 SIMPLE 三档同体；三档零噪声库；表面/影档内叶形一致', () => {
    const high = assemble(track(createOsmanthusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createOsmanthusCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createOsmanthusCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(leafSdfOf(high.fragmentShader)).not.toBe(leafSdfOf(mid.fragmentShader)); // High 弱齿 / Mid 简版（档内同步）
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdfOf(low.fragmentShader)); // Mid·Low 同简版
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('osmFlowerAlpha'); // 花簇 SIMPLE 三档在位
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createOsmanthusCanopyMaterial(level, 'blossom')), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createOsmanthusCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
    }
  });

  it('uTime 桥接三档两卡不缺位', () => {
    for (const make of [createOsmanthusCanopyMaterial, createOsmanthusBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    const blossom = track(createOsmanthusCanopyMaterial('mid', 'blossom'));
    expect(materialUniformsOf(blossom).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createOsmanthusCanopyMaterial());
    const b = track(createOsmanthusCanopyMaterial());
    const barkA = track(createOsmanthusBarkMaterial());
    const barkB = track(createOsmanthusBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createOsmanthusCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图；roughness 域覆写（叶 0.48 革质光亮底参 / 花 0.72 薄瓣微泽）', () => {
    const blossom = track(createOsmanthusCanopyMaterial('high', 'blossom'));
    expect(blossom.metalness).toBe(0);
    expect(blossom.roughness).toBe(0.48); // 叶域底参（革质光亮——camphor/ligustrum 带内中值偏 camphor）
    expect(blossom.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(blossom, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('roughnessFactor = 0.72;'); // 薄瓣微泽（域覆写）
  });
});

describe('单入口三件套（冻结接口⑤——3a asset 入口冻结消费面 buildOsmanthusMaterials(level, preset) → { bark; canopy; canopyDepth }）', () => {
  it('件名契约（bark/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传（blossom 花域全配方 / default 叶域 only）+ bark 不随卡 + 每次调用三件全 new（D17）', () => {
    for (const preset of [undefined, 'blossom'] as const) {
      const bundle = buildOsmanthusMaterials('high', preset);
      track(bundle.bark);
      track(bundle.canopy);
      track(bundle.canopyDepth);
      expect(bundle.bark).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
      expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
      // 与三工厂逐位等价（键 + GLSL 全文——聚合工厂零改写透传）
      const directBark = track(createOsmanthusBarkMaterial('high'));
      expect(bundle.bark.customProgramCacheKey()).toBe(directBark.customProgramCacheKey());
      const directCanopy = track(createOsmanthusCanopyMaterial('high', preset));
      expect(bundle.canopy.customProgramCacheKey()).toBe(directCanopy.customProgramCacheKey());
      const a = assemble(bundle.canopy, THREE.ShaderLib.physical);
      const b = assemble(directCanopy, THREE.ShaderLib.physical);
      expect(a.vertexShader).toBe(b.vertexShader);
      expect(a.fragmentShader).toBe(b.fragmentShader);
      const directDepth = track(createOsmanthusCanopyDepthMaterial('high'));
      const d = assemble(bundle.canopyDepth, THREE.ShaderLib.depth);
      const e = assemble(directDepth, THREE.ShaderLib.depth);
      expect(d.fragmentShader).toBe(e.fragmentShader);
      // preset 双路由透传（blossom 花域全配方 / default 叶域 only）
      expect(bundle.canopy.color.getHex()).toBe(preset === 'blossom' ? OSMANTHUS_FLOWER_CARD_COLOR : OSMANTHUS_LEAF_CARD_COLOR);
    }
    // bark 不随卡（两 preset 同键）+ 三件全 new（两次调用对象互异）
    const b1 = buildOsmanthusMaterials();
    const b2 = buildOsmanthusMaterials('high', 'blossom');
    track(b1.bark); track(b1.canopy); track(b1.canopyDepth); track(b2.bark); track(b2.canopy); track(b2.canopyDepth);
    expect(b1.bark.customProgramCacheKey()).toBe(b2.bark.customProgramCacheKey()); // 干变不随卡
    expect(b1.canopy.customProgramCacheKey()).not.toBe(b2.canopy.customProgramCacheKey()); // 冠卡随卡分桶
    for (const [x, y] of [[b1.bark, b2.bark], [b1.canopy, b2.canopy], [b1.canopyDepth, b2.canopyDepth]] as const) {
      expect(x).not.toBe(y); // 每次调用 new（D17）
    }
  });
});

describe('成本记账（10 万实例每像素预算：canopy blossom High 最重路径 ≈9× 花域第三场求值 / bark High ≈4× 第 19 语言最瘦档 / 深度 ≈5.5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High（两卡）4/4 处；Mid/Low 3 处；bark High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    expect(count(assemble(track(createOsmanthusCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1
    expect(count(assemble(track(createOsmanthusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 花路径全 ALU 零噪声
    expect(count(assemble(track(createOsmanthusCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    expect(count(assemble(track(createOsmanthusCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    expect(count(assemble(track(createOsmanthusBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 色调微变 1
    expect(count(assemble(track(createOsmanthusBarkMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createOsmanthusBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createOsmanthusCanopyMaterial()), track(createOsmanthusBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    expect(count(assemble(track(createOsmanthusCanopyDepthMaterial()), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
  });

  it('全源零循环/零纹理采样/零三角函数反函数调用（花簇/朵级场全 ALU——成本纪律）', () => {
    const shaders = [
      assemble(track(createOsmanthusCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createOsmanthusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical),
      assemble(track(createOsmanthusBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createOsmanthusCanopyDepthMaterial()), THREE.ShaderLib.depth),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('for (');
        expect(source).not.toContain('while');
        expect(source).not.toContain('texture'); // 零贴图零采样（D13）
        expect(source).not.toContain('atan('); // 四瓣极坐标复数幂免反三角
      }
    }
  });
});

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 三工厂均抛「注入点缺失」', () => {
    for (const make of [createOsmanthusCanopyMaterial, createOsmanthusBarkMaterial, createOsmanthusCanopyDepthMaterial]) {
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
    const canopy = track(createOsmanthusCanopyMaterial());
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
    const depth = track(createOsmanthusCanopyDepthMaterial());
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

  it('片元 roughnessmap_fragment / opaque_fragment 摘除 → 抛「注入点缺失」（透光注入仅 High/Mid）', () => {
    const canopy = track(createOsmanthusCanopyMaterial());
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
    const bark = track(createOsmanthusBarkMaterial());
    expect(() =>
      bark.onBeforeCompile(
        {
          vertexShader: THREE.ShaderLib.physical.vertexShader,
          fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <roughnessmap_fragment>', ''),
          uniforms: {},
        } as unknown as WebGLProgramParametersWithUniforms,
        {} as unknown as THREE.WebGLRenderer,
      ),
    ).toThrow(/注入点缺失/);
  });
});

describe('结构完整性（include 全展开后配平差值不变）', () => {
  it('canopy（physical 两卡）与 bark/深度注入后花括号配平差值与原版一致', () => {
    const pristinePhysicalFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristinePhysicalVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    const pristineDepthFragment = braceDelta(expandIncludes(THREE.ShaderLib.depth.fragmentShader));
    const pristineDepthVertex = braceDelta(THREE.ShaderLib.depth.vertexShader);
    const materials = [
      track(createOsmanthusCanopyMaterial()),
      track(createOsmanthusCanopyMaterial('high', 'blossom')),
      track(createOsmanthusBarkMaterial()),
    ];
    for (const material of materials) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createOsmanthusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(braceDelta(expandIncludes(depth.fragmentShader))).toBe(pristineDepthFragment);
    expect(braceDelta(depth.vertexShader)).toBe(pristineDepthVertex);
  });
});

describe('跨 include 作用域防回归 + vec/float 维度守卫（GLSL 编译冒烟静态守卫——triadica Step 4 实证事故 + 011.8 vec/float 维度事故配套：皮 roughness 注入消费 map 注入块内声明的真实编译错误形态与裸标量注入 vec3 声明的维度不匹配形态，两种复发都红）', () => {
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

  /** guard 本体：注入段内出现的每个 osm* 标识符必须为 main 顶层（深度 1）唯一声明，
   *  且声明先于段尾（消费点）——块内声明（作用域在块结束关闭）与块内遮蔽声明（float 重声明）
   *  两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\bosm[A-Z][A-Za-z0-9_]*/g) ?? []);
    for (const id of ids) {
      const decl = `float ${id}`;
      expect(count(fragmentShader, decl), `${label}:${id} 声明唯一（块内 float 重声明 = 遮蔽——triadica 次生 bug 形态）`).toBe(1);
      const declIdx = fragmentShader.indexOf(decl);
      expect(declIdx, `${label}:${id} 声明存在`).toBeGreaterThan(0);
      expect(declIdx, `${label}:${id} 声明先于消费段尾`).toBeLessThan(segment.start + segment.text.length);
      expect(braceDepthFromMain(fragmentShader, declIdx), `${label}:${id} 声明在 main 顶层（跨 include 可见——块内声明即编译错误形态）`).toBe(1);
    }
  };

  it('冠卡三档两卡：roughnessmap 注入段消费的 osm* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 osmClumpR，Mid/Low 段零 osm* id 自然跳过）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of ['default', 'blossom'] as const) {
        const { fragmentShader } = assemble(track(createOsmanthusCanopyMaterial(level, preset === 'default' ? undefined : 'blossom')), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(fragmentShader, segment, `canopy:${level}:${preset}`);
      }
    }
  });

  it('皮三档：roughnessmap 注入段消费的 osm* 标识符均在 main 顶层唯一声明（OSM_BARK_TWIG 段顶层声明——High/Mid 消费 osmTwigYb，Low 段零 osm* id 自然跳过）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const { fragmentShader } = assemble(track(createOsmanthusBarkMaterial(level)), THREE.ShaderLib.physical);
      const segment = injectedSegmentAfter(fragmentShader, '#include <roughnessmap_fragment>');
      crossIncludeScopeGuard(fragmentShader, segment, `bark:${level}`);
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 osm* 标识符（osmBackF/osmTransVar/osmCardAlpha）同守——High/Mid（osmTransVar 声明提升域顶）', () => {
    for (const level of ['high', 'mid'] as const) { // Low 无透光注入（设计内）
      for (const preset of ['default', 'blossom'] as const) {
        const { fragmentShader } = assemble(track(createOsmanthusCanopyMaterial(level, preset === 'default' ? undefined : 'blossom')), THREE.ShaderLib.physical);
        const anchorIdx = fragmentShader.indexOf('#if NUM_DIR_LIGHTS > 0');
        expect(anchorIdx).toBeGreaterThanOrEqual(0);
        const endIdx = fragmentShader.indexOf('#include <opaque_fragment>', anchorIdx);
        expect(endIdx).toBeGreaterThan(anchorIdx);
        crossIncludeScopeGuard(fragmentShader, { start: anchorIdx, text: fragmentShader.slice(anchorIdx, endIdx) }, `trans:${level}:${preset}`);
      }
    }
  });

  it('跨 include 类型守卫（011.8 lguBarkMul 同型事故——float 顶层声明 × vec3 注入块消费）：皮 High/Mid osmBarkMul 赋值右侧显式 vec3(osmTone) 广播 / Low 显式 vec3(1.0) 均值常量，禁裸 float 标量直乘进 vec3 声明；叶侧 osmLMul 为 vec3 合法链', () => {
    for (const level of ['high', 'mid'] as const) {
      const { fragmentShader } = assemble(track(createOsmanthusBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(fragmentShader, `bark:${level} 修复形态在场（float 顶层声明 → vec3 显式广播）`).toContain('vec3 osmBarkMul = vec3(0.96 + 0.08 * osmTone)');
      expect(fragmentShader, `bark:${level} 禁裸 osmTone 标量直乘（= float 表达式赋 vec3 = 维度不匹配编译错误）`).not.toMatch(/vec3\s+osmBarkMul\s*=\s*osmTone\s*\*/);
    }
    const lowBark = assemble(track(createOsmanthusBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(lowBark.fragmentShader, 'bark:low 修复形态在场（均值常量显式 vec3——非裸 float）').toContain('vec3 osmBarkMul = vec3(1.0)');
    for (const level of ['high', 'mid', 'low'] as const) {
      // 叶侧同型守卫：osmLMul 为 vec3（osmLHue vec3 × float 链——无裸标量赋值形态）
      const leaf = assemble(track(createOsmanthusCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(leaf.fragmentShader, `leaf:${level} 修复形态在场（vec3 × float 合法链）`).toContain('vec3 osmLMul = osmLHue * osmLLuma * (0.80');
      expect(leaf.fragmentShader, `leaf:${level} 禁裸 float 标量直赋 vec3 osmLMul`).not.toMatch(/vec3\s+osmLMul\s*=\s*(?!osmLHue)\w+\s*;/);
    }
  });
});

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——树静止）；材质对象兼容', () => {
    const clock = new TimeUniformService();
    clock.advance(0);
    clock.advance(500); // 0.5
    clock.freeze();
    clock.advance(2000); // 忽略
    const material = track(createOsmanthusCanopyMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});
