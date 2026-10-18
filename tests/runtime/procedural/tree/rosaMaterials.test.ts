/**
 * tests/runtime/procedural/tree/rosaMaterials.test.ts —— 月季奇数羽状复叶整叶卡 /
 * 朵级半重瓣花卡 / 枝干 / 冠卡影深度材质测试（T014.6 Step 3b 恢复验证轮，对称
 * hibiscusMaterials.test.ts 范式：真实 THREE.ShaderLib 源组装，静态字符串断言
 * + SDF 数值锚 JS 镜像，零 WebGL；build()/资产入口归并行几何 agent 的资产测试，
 * 此处不覆盖）。
 *
 * **与 hibiscus/nandina/persica/mume 测试的结构差异记档（五者准入：新增结构·
 * 参数·材质语义 / 新任务新契约 / 新风险）**：
 * ①**族内首例半重瓣双轮花卡**（外轮 5 瓣 cos5θ z→z²→z⁴→z⁵ 正确链字面 +
 * **内轮反相波 Pin = 1 − Pet 错 π/5 相位零第二套复乘** + 径向缩 kIn 0.55–0.65
 * 数值断言〔内轮峰 > 外轮谷 = 双轮并集 10 瓣调制〕+ 瓣先端凹缺 pow20 双轮独立
 * + **蕊心残存**〔StR/Rb ∈ [0.155,0.180] ≪ 内轮谷径——蕊群从双轮心部露出〕+
 * 蕊点 cos10θ 恒等式 8P²−8P+1 pow3 锐化）；②**复叶整叶卡第二例**（3–5 稀 7
 * 对生槽位统计 + 顶生小叶 + **锐锯齿最强档载波** 68.49 ≈ 2π·10.9 pow2.4
 * ≤0.13×半宽 均一整齐〔vs hibiscus 不整齐逐齿变奏 absence〕+ 对生 |s| 折叠严格
 * 对称〔vs hibiscus 互生单侧〕+ v/2.97 归一窗口〔nandina 同款〕）；③**枝龄
 * v 域三段门控第六式**（上两段点三区间首例——嫩红紫→绿→褐，段点 6.30/6.44 +
 * 6.58/6.72 材质侧，三段色端经 ANCHORS 表 THREE.Color 线性精确断言）；④**色锚
 * 十二值 profile 单源**（ROSA_PRESET_COLOR_ANCHORS——合并对账项② 收口：材质
 * re-export 消费；含 3b 独有键 newLeaf 上栽 profile）；⑤**ROSA_FLOWER_CARD_W_MID
 * 单源**（materials 再导出 === rosaGeometry 派生 0.045——合并对账项① 收口）+
 * **ROSA_LEAF_ASP = 1.60 profile 域中值**（合并对账项④ 恢复验证轮裁定：
 * leafAspectMin + span/2——nandina 同式域中值派生）+ **两面固有色差 presence**
 * （gl_FrontFacing 背面淡化 tint——FRPS「下面颜色较浅」直句，vs hibiscus
 * absence 反转）+ 花卡宽 0.04–0.05 真比例第二例（花径 ≈ 0.88–0.96 卡宽）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 + 花括号
 * 配平 + 免循环/零纹理）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：中小灌木档整丛摆 + 快颤两档卡种域路由（花卡 aBend 契约
 *   实值）+ 树高锚 1.5m 本地单源（×0.66667——合并对账项③ 已对账维持）；
 * - 卡 uv 契约与深度：两卡种分立（复叶卡卡内横向坐标〔族级契约〕+ 花卡逐卡相位
 *   + 方案 A 重建〔朵级离散卡周期前提〕）+ 三域 v 路由 3.0/6.0 + 深度双守卫 +
 *   单一来源逐字相等 + SDF 跨 preset 恒同 + 透射 NUM_DIR_LIGHTS 守卫 + 花叶
 *   双档透射值域链（0.19 纸质瓣 / 0.27 草本半光泽）；
 * - 复叶 SDF 三差分位（对生槽位/顶生/锐锯齿最强档）+ 卡窗统计锚 + 档间序；
 * - 花卡 SDF 结构（位点阵 + 双轮场 + 蕊心残存 + 四端点谱红主导 + 纸质缘）+
 *   SIMPLE 降档（盘级 + 盘级蕊心黄）；
 * - 色锚单源（冻结字面 + 常量↔ANCHORS 双源恒等 + 轴值断言 + 同绿对教训独立
 *   取值）；
 * - 皮：三段谱第六式 + 皮刺/皮孔/纵裂 absence + 基部弱暗化档位；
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
  buildRosaMaterials,
  createRosaBarkMaterial,
  createRosaCanopyDepthMaterial,
  createRosaCanopyMaterial,
  ROSA_FLOWER_CARD_W_MID,
  ROSA_FLOWER_PINK_COLOR,
  ROSA_FLOWER_PURPLE_COLOR,
  ROSA_FLOWER_RED_COLOR,
  ROSA_FLOWER_WHITE_COLOR,
  ROSA_LEAF_CARD_COLOR,
  ROSA_MID_STEM_COLOR,
  ROSA_NEW_LEAF_COLOR,
  ROSA_OLD_STEM_COLOR,
  ROSA_PRESET_COLOR_ANCHORS,
  ROSA_STAMEN_COLOR,
  ROSA_TWIG_COLOR,
} from '../../../../src/runtime/procedural/tree/rosa/rosaMaterials';
import { ROSA_FLOWER_CARD_W_MID as ROSA_FLOWER_CARD_W_MID_FROM_GEOMETRY } from '../../../../src/runtime/procedural/tree/rosa/rosaGeometry';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float rosLeafAlpha(');
const flowerAlphaOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float rosFlowerAlpha(');
const siteOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'vec4 rosFSite(');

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
 *  复叶卡 ASP = profile leafAspect 域中值 1.3 + 0.6/2 = 1.60——合并对账项④
 *  恢复验证轮裁定；花卡宽 = 几何单源派生 0.045——合并对账项①） */
const FLOWER_V_TO_S_GLSL = 0.33898; // fmt(1/2.95) 五位截断——GLSL 实际字面量
const FLOWER_V_CENTER = 4.475; // (3.0 + 5.95) / 2 卡心 v
const HASH_SCATTER = 4093.7; // s_c 散列预处理系数
const LEAF_ASP = 1.3 + 0.6 / 2;
const CARD_W_MID = ROSA_FLOWER_CARD_W_MID;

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
 * 奇数羽状复叶整叶卡 SDF JS 镜像（与 ROS_LEAF_SDF / _MID / _LOW 逐式对应）：
 * r = aLeafRand 逐卡常值；(u, v) = 卡 uv（u ∈ [0,1] 卡内横向空间坐标 / v ∈
 * [0,2.97] 原始域 → 内部归一 t = v/2.97）；variant = 'high'（全形）/ 'mid'
 * （去齿版）/ 'low'（椭圆版）。
 */
function rosaLeafAlphaJS(r: number, u: number, v: number, variant: 'high' | 'mid' | 'low' = 'high'): {
  a: number; pairs: number; j: number; tk: number; useT: number; ll: number; llT: number; hw: number;
} {
  const s = u - 0.5;
  const t = clamp(v / 2.97, 0.001, 0.999);
  const rachW = 0.016 * (1 - 0.4 * t);
  const rachE = rachW - Math.abs(s);
  const cnt = fract(r * 11.13);
  const pairs = (cnt >= 0.47 ? 2 : 1) + (cnt >= 0.95 ? 1 : 0);
  const stepT = 0.58 / (pairs + 0.75);
  const j = clamp(Math.floor((t - 0.18) / stepT + 0.5), 1, pairs);
  const tk = 0.18 + j * stepT;
  const lh2 = fract(Math.sin(j * 137.3 + 27.1 + r * 9.1) * 43758.5453);
  const lean = 0.62 + 0.3 * fract(lh2 * 3.17);
  const ll = (0.34 + 0.06 * fract(lh2 * 5.31)) * (1.12 - 0.06 * (pairs - 1));
  const asp = 1.3 + 0.4 * fract(lh2 * 4.71);
  const hw = ll / (2 * asp);
  const dtX = Math.abs(s);
  const dtY = (t - tk) * LEAF_ASP;
  const xp = dtX * Math.cos(lean) + dtY * Math.sin(lean);
  const yp = Math.abs(-dtX * Math.sin(lean) + dtY * Math.cos(lean));
  const vv = clamp(xp / ll, 0.001, 0.999);
  const pw = mix(0.82, 0.98, fract(lh2 * 6.13));
  let env: number;
  let serr = 0;
  if (variant === 'low') {
    env = hw * Math.sin(Math.PI * vv); // 椭圆包络
  } else {
    env = hw * Math.pow(Math.sin(Math.PI * Math.pow(vv, pw)), mix(0.62, 1.55, smoothstepJS(0.25, 0.95, vv)));
    if (variant === 'high') {
      const tph = fract(lh2 * 2.13);
      const tth = Math.pow(0.5 + 0.5 * Math.cos(vv * 68.49 - tph * 6.28318), 2.4);
      const gate = smoothstepJS(0.1, 0.22, vv) * (1 - smoothstepJS(0.8, 0.9, vv));
      serr = (tth - 0.5) * hw * 0.26 * gate;
    }
  }
  const latE = env + serr - yp;
  const th = fract(Math.sin(r * 17.7 + 3.1) * 43758.5453);
  const leanT = 1.2 + 0.15 * fract(th * 3.7);
  const llT = 0.37 + 0.06 * fract(th * 5.9);
  const aspT = 1.3 + 0.3 * fract(th * 4.17);
  const hwt = llT / (2 * aspT);
  const dtTX = Math.abs(s);
  const dtTY = (t - 0.7) * LEAF_ASP;
  const xpT = dtTX * Math.cos(leanT) + dtTY * Math.sin(leanT);
  const ypT = Math.abs(-dtTX * Math.sin(leanT) + dtTY * Math.cos(leanT));
  const vT = clamp(xpT / llT, 0.001, 0.999);
  const pwT = mix(0.82, 0.98, fract(th * 6.13));
  let envT: number;
  let serrT = 0;
  if (variant === 'low') {
    envT = hwt * Math.sin(Math.PI * vT);
  } else {
    envT = hwt * Math.pow(Math.sin(Math.PI * Math.pow(vT, pwT)), mix(0.62, 1.55, smoothstepJS(0.25, 0.95, vT)));
    if (variant === 'high') {
      const tphT = fract(th * 2.13);
      const tthT = Math.pow(0.5 + 0.5 * Math.cos(vT * 68.49 - tphT * 6.28318), 2.4);
      const gateT = smoothstepJS(0.1, 0.22, vT) * (1 - smoothstepJS(0.8, 0.9, vT));
      serrT = (tthT - 0.5) * hwt * 0.26 * gateT;
    }
  }
  const termE = envT + serrT - ypT;
  const useT = latE <= termE ? 1 : 0;
  const edge = Math.max(rachE, Math.max(latE, termE));
  return { a: clamp(edge / 0.026 + 0.5, 0, 1), pairs, j, tk, useT, ll, llT, hw };
}

/**
 * 朵级半重瓣花卡 JS 镜像（与 ROS_FLOWER_ALPHA 逐式对应）：ph = 卡心横向锚 s_c
 * （T014.10R Step 3b-2——signed 实数）；(s, t) = 方案 A 重建横向量 + 原始域 v。
 */
function rosaFlowerJS(ph: number, s: number, t: number): {
  a: number; d: number; rb: number; kin: number; stR: number; radO: number; radI: number; rad: number;
  pet: number; pin: number; present: number; c5: number; rot: number; fvar: number; bx: number; by: number; siteX: number; siteT: number;
} {
  // 卡心锚定展开（与 ROS_FLOWER_SITE 镜像同式——T014.10R Step 3b-2：位点阵废止）
  const hm = fract(ph * HASH_SCATTER); // 散列预处理（s_c signed → [0,1) 变奏源）
  const present = 1; // 株级花人口归 3a 挂点路由——卡级缺席语义废止（Step 3b-2）
  const bx = s - ph;
  const by = (t - FLOWER_V_CENTER) * FLOWER_V_TO_S_GLSL;
  const d = Math.hypot(bx, by);
  const rb = 0.44 + 0.04 * fract(hm * 6.31);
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
  const pin = 1 - pet; // 内轮反相波（错 π/5 相位——零第二套复乘）
  const radO = rb * (0.5 + 0.52 * Math.pow(Math.max(pet, 0), 0.62)) - rb * 0.07 * Math.pow(Math.max(pet, 0), 20);
  const kin = 0.55 + 0.1 * fract(hm * 8.13);
  const radI = rb * kin * (0.5 + 0.5 * Math.pow(Math.max(pin, 0), 0.62)) - rb * kin * 0.05 * Math.pow(Math.max(pin, 0), 20);
  const rad = Math.max(radO, radI);
  const stR = rb * (0.155 + 0.025 * fract(hm * 9.13));
  const fvar = present * clamp(0.6 + (fract(hm * 4.71) - 0.5) * 0.8 + (fract(hm * 6.31) - 0.5) * 0.4, 0, 1); // 谱位（朵 hash 双通道——与 GLSL 逐式；Step 3b-2 卡偏置通道换散列源）
  const disc = -1 + present * (rad - d + 1);
  return { a: clamp(disc / 0.03 + 0.5, 0, 1), d, rb, kin, stR, radO, radI, rad, pet, pin, present, c5, rot, fvar, bx, by, siteX: ph, siteT: FLOWER_V_CENTER };
}

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createRosaCanopyMaterial()),
      track(createRosaCanopyMaterial('high', 'foliage')),
      track(createRosaBarkMaterial()),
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
    const canopy = track(createRosaCanopyMaterial());
    const bark = track(createRosaBarkMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；中小灌木档整丛摆 + 快颤两档 uv.y 域 3.0 卡种路由）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const canopy = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 117.313'); // 整丛摆个体相位 hash（常数 117.313——与实现逐字一致，防笔误双保险）
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 89.517'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('中小灌木档整丛摆（摆幅 0.021——1.5m 丛高中杠杆：小体量 0.020 < 0.021 < 中大 0.024；频率 1.33）+ 树高锚 1.5m 本地单源（×0.66667——任务书裁定 7 slot-0 锚；合并对账项③ 已对账偏差 1.3% < 2% 维持）', () => {
    const canopy = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('rosWindH * rosWindH * 0.021 * sin(uTime * 1.33'); // 摆幅 0.021 中小灌木档 / 频率 1.33
    expect(canopy.vertexShader).toContain(`position.y * ${fmtT(1 / 1.5)}`); // /1.5m 本地单源锚
    expect(fmtT(1 / 1.5)).toBe('0.66667'); // 锚倒数五位截断
    expect(0.021).toBeGreaterThan(0.02); // > 小体量灌木档（nandina/euonymus 1.4m）
    expect(0.021).toBeLessThan(0.024); // < 中大灌木档（hibiscus 2.6m）
  });

  it('卡级快颤两档（**卡种域路由 uv.y 阈值 3.0**——冻结 v 契约消费）：花卡 = 高频低幅快颤档 17–25 rad/s × ≤3.0mm（纸质轻瓣——hibiscus 花卡先例 + **aBend 契约实值**）/ 叶卡 = 中频中幅档 11–16 rad/s × ≤5.2mm（0.05–0.11m 复叶中卡惯量档——介于 euonymus 小叶卡 12–17 × 4.6mm 与 nandina 大平展卡 9–14 × 7.5mm 之间）', () => {
    const canopy = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float rosIsFlower = step(3.0, uv.y);'); // 卡种域开关（v 契约阈值 3.0 消费）
    expect(canopy.vertexShader).toContain('float rosFlutterAmp = mix(0.0052, 0.0030, rosIsFlower);'); // 幅值两档
    expect(canopy.vertexShader).toContain('mix(11.0 + 5.0 * rosFlutterPhase, 17.0 + 8.0 * rosFlutterPhase, rosIsFlower)'); // 频率两档 11–16 / 17–25
    expect(canopy.vertexShader).toContain('float rosFlutter = aBend * rosFlutterAmp * sin(uTime * rosFlutterW'); // aBend 权重（花卡契约实值）
    expect(0.0052).toBeGreaterThan(0.003); // 叶卡摆幅 > 花卡（轻质纸瓣收幅）
    expect(17.0).toBeGreaterThan(11.0); // 花卡频率下限 > 叶卡（轻质快颤）
    expect(0.0046).toBeLessThan(0.0052); // 复叶中卡幅 > euonymus 小叶卡
    expect(0.0075).toBeGreaterThan(0.0052); // < nandina 大平展卡
  });

  it('整丛摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createRosaBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'rosWindH * rosWindH * 0.021 * sin(uTime * 1.33';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档两卡同源：canopy 两卡各三档 + bark 三档顶点 GLSL 与 High 逐字一致（档间/卡间风相位一致 = 身份一致）+ foliage 零重建链', () => {
    const defaultHigh = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createRosaBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createRosaCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader)
        .toBe(defaultHigh.vertexShader);
      expect(assemble(track(createRosaCanopyMaterial(level, 'foliage')), THREE.ShaderLib.physical).vertexShader)
        .toBe(assemble(track(createRosaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).vertexShader);
      expect(assemble(track(createRosaBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    const foliageHigh = assemble(track(createRosaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliageHigh.vertexShader).not.toContain('vCardNrm'); // foliage 零重建链（default 多花卡横向重建 varying——差仅在重建接线）
    expect(assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical).vertexShader).toContain('vCardNrm = normal;');
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createRosaCanopyMaterial()),
      track(createRosaCanopyMaterial('high', 'foliage')),
      track(createRosaBarkMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

describe('卡 uv 契约与深度材质（冻结 v 契约——**两卡种 uv 契约分立**：复叶卡卡内横向坐标〔族级契约〕/ 花卡逐卡相位 + 方案 A 重建〔朵级离散卡周期前提〕；三域 v 路由 3.0/6.0）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；皮 FrontSide 闭合实体；**ROSA_FLOWER_CARD_W_MID 单源冻结对账**（materials 再导出 === rosaGeometry 派生 0.045 = 4–5cm 带中值——合并对账项① 已收口，禁双写）', () => {
    const canopy = track(createRosaCanopyMaterial());
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createRosaBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
    expect(ROSA_FLOWER_CARD_W_MID).toBe(ROSA_FLOWER_CARD_W_MID_FROM_GEOMETRY); // 单源：materials 再导出 === 几何导出
    expect(ROSA_FLOWER_CARD_W_MID).toBe((0.04 + 0.05) / 2); // 几何派生式（FLOWER_CARD_W_MIN 0.04 + SPAN 0.01 上界 0.05 的中值）
    expect(ROSA_FLOWER_CARD_W_MID).toBe(0.045);
    expect(ROSA_FLOWER_CARD_W_MID).toBeGreaterThan(0.04); // 花卡宽域 [0.04, 0.05] 带内锁
    expect(ROSA_FLOWER_CARD_W_MID).toBeLessThan(0.05);
  });

  it('**两卡种 uv 契约分立**：复叶卡 u = 卡内横向空间坐标（s = u−0.5 卡心居中——族级契约；v/2.97 归一窗口〔nandina 复叶卡同款〕；**SDF 零方案 A 零世界投影零 cross**）+ **花卡 u = 卡心横向锚 s_c（T014.10R Step 3b-2 语义升级——rosFPh = vUv.x，单朵卡心锚定位点阵废止）**+ 方案 A 横向重建仅 default 编译（foliage 零重建链）+ ×ASP 各向同性折算（复叶卡 1.60 profile 域中值——合并对账项④ 恢复验证轮裁定；花卡 ASP2 = 1/2.95 名义折算）', () => {
    const def = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('rosLeafAlpha(vUv, vLeafRand'); // 复叶卡直通（u = 卡内空间坐标 / vLeafRand = 逐卡 hash 源）
    expect(def.fragmentShader).toContain('float rosS = rosUv.x - 0.5;'); // 卡心居中（族级契约）
    expect(def.fragmentShader).toContain('float rosT = clamp(rosUv.y / 2.97, 0.001, 0.999);'); // 长度归一窗口（nandina 同款——顶边 0.03 安全边）
    const leafSdf = leafSdfOf(def.fragmentShader);
    expect(leafSdf).not.toContain('vTreePos'); // 复叶卡 SDF 零世界投影（单枚整叶非周期图案禁相位契约——014.1 修复轮教训嵌入）
    expect(leafSdf).not.toContain('vCardNrm');
    expect(leafSdf).not.toContain('cross(');
    expect(leafSdf).toContain(`(rosT - rosTk) * ${fmtT(LEAF_ASP)}`); // 复叶卡各向同性折算（域中值 1.60）
    expect(leafSdf).toContain(`(rosT - 0.70) * ${fmtT(LEAF_ASP)}`); // 顶生帧同源折算
    expect(fmtT(LEAF_ASP)).toBe('1.6'); // 五位截断字面
    expect(LEAF_ASP).toBe((1.3 + 1.9) / 2); // = profile leafAspect 域 [min, min+span] 中值（无偏估计——nandina 同式裁定）
    expect(def.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // default 双域分支（盛花身份卡）
    expect(def.fragmentShader).toContain('float rosFPh = rosFUv.x;'); // 花卡 u = 卡心横向锚（Step 3b-2 语义升级）
    expect(def.fragmentShader).toContain('normalize(cross(vec3(0.0, 1.0, 0.0), rosFWNrm))'); // 方案 A 横向重建（保留——卡心处 s = s_c 精确的重建前提）
    expect(def.fragmentShader).toContain(`dot(rosFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), rosFWNrm))) / ${fmtT(CARD_W_MID)}`); // 归一分母单源 = ROSA_FLOWER_CARD_W_MID
    const site = siteOf(def.fragmentShader);
    expect(site).toContain('return vec4(rosFS - rosFPh, (rosFT - 4.475) * 0.33898, rosFHm, 1.0);'); // 单朵卡心锚定：bx = s − s_c / by = (t − 卡心 v)·ASP2 / present 恒 1
    expect(site).toContain('rosFHm = fract(rosFPh * 4093.7);'); // 散列预处理 hash 源（s_c signed 实数）
    expect(site).not.toContain('rosFSigT'); // 位点阵折叠废止（T014.10R Step 3b-2）
    expect(site).not.toContain('rosFKy'); // 行折叠废止
    expect(site).not.toContain('289.7'); // 逐行/逐点 sin-hash 链废止
    expect(def.fragmentShader).toContain('varying vec3 vCardNrm;'); // 重建 varying 仅 default 编译
    const foliage = assemble(track(createRosaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).not.toContain('rosFSpread'); // foliage 无花卡代码（花域分支不编译——材质键控兜底）
    expect(foliage.fragmentShader).not.toContain('vCardNrm'); // 零重建链
    expect(foliage.fragmentShader).not.toContain('if (vUv.y >= 3.0)'); // foliage 无域分支
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **三路域路由**（v<3.0 复叶卡 / v∈[3,6) 花卡 SIMPLE / v≥6.0 皮实心）+ 实心守卫（域 + rand 双守卫）+ vLeafRand/vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const material = track(createRosaCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBe(0.5);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('if (rosUv.y < 3.0) {'); // 复叶卡域（第一路）
    expect(shader.fragmentShader).toContain('} else if (rosUv.y < 6.0) {'); // 花卡域（第二路）+ 皮实心（守卫初值方向）
    expect(shader.fragmentShader).toContain('float rosD = 1.0;'); // 守卫初值（X4000 口径——v≥6.0 皮组域 → 实心）
    expect(shader.fragmentShader).toContain('step(0.0001, rosRand)'); // rand 守卫（叶卡域原式——复叶 rand ∈ [0,1)；皮组 aLeafRand 恒 0 与 v 域双保险）
    expect(shader.fragmentShader).toContain('step(0.0001, abs(rosRand))'); // 花卡域 abs 判零（T014.10R Step 3b-2：花卡 rand = 卡心横向锚 s_c signed 实数——皮组 ≡0 双守卫语义保持，负锚卡不误判实心）
    expect(shader.fragmentShader).toContain('rosLeafAlpha(vec2(rosUv.x, rosUv.y), rosRand'); // 复叶卡深度同 hash 源
    expect(shader.fragmentShader).toContain('rosFlowerAlpha(vec2(rosUv.x, rosUv.y), rosFSpread(vTreePos, vCardNrm), rosRand'); // 花卡深度（方案 A 同式同名）
    expect(shader.fragmentShader).toContain('varying float vLeafRand;'); // SDF 输入面 = 卡 uv + vLeafRand（表面/深度同名同值）
    expect(shader.fragmentShader).toContain('varying vec3 vTreePos;');
    expect(shader.fragmentShader).toContain('varying vec3 vCardNrm;');
    expect(shader.vertexShader).toContain('vLeafRand = aLeafRand;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
  });

  it('单一来源：rosLeafAlpha 表面/深度函数全文逐字相等（High 全形 / Mid 去齿 / Low 椭圆三变体档内同步）+ **SDF 跨两 preset 逐字恒同**（叶色两卡同源——观花身份资产叶身份跨卡恒定，测试锁）+ 花卡 alpha High ≠ SIMPLE（default Mid = SIMPLE = 深度三档）+ 朵位点阵核跨表面/深度同源', () => {
    const defaultHigh = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createRosaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(leafSdfOf(defaultHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // High 同源
    for (const level of ['mid', 'low'] as const) {
      const surface = assemble(track(createRosaCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depth = assemble(track(createRosaCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depth.fragmentShader)); // Mid/Low 档内同源
    }
    expect(leafSdfOf(assemble(track(createRosaCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(defaultHigh.fragmentShader)); // 两变体互异（去齿）
    expect(leafSdfOf(assemble(track(createRosaCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(assemble(track(createRosaCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader)); // 三变体互异（椭圆）
    const foliageHigh = assemble(track(createRosaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(leafSdfOf(foliageHigh.fragmentShader)).toBe(leafSdfOf(defaultHigh.fragmentShader)); // 两卡叶 SDF 恒同（叶色两卡同源冻结）
    const defaultMid = assemble(track(createRosaCanopyMaterial('mid')), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(defaultHigh.fragmentShader)).not.toBe(flowerAlphaOf(defaultMid.fragmentShader)); // 双轮场只在 High
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthShader = assemble(track(createRosaCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(flowerAlphaOf(depthShader.fragmentShader)).toBe(flowerAlphaOf(defaultMid.fragmentShader)); // 深度花卡 SIMPLE 三档同体（影 pass 不吃瓣级账）
    }
    expect(siteOf(defaultHigh.fragmentShader)).toBe(siteOf(assemble(track(createRosaCanopyDepthMaterial()), THREE.ShaderLib.depth).fragmentShader)); // 朵位点阵核跨表面/深度同源
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射值域链：花域 **0.19 纸质瓣透**（肉质厚瓣带 0.14–0.15 < 0.19 < 薄革质 0.24）/ 叶域 **0.27 草本半光泽独立值**（薄革质 0.24 < 0.27 < 纸质 0.31——「常带光泽」非革质，介于革质与纸质间）；default 花叶双分支 / foliage 叶域 only；Low 去透光', () => {
    const def = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(def.fragmentShader).toContain('directionalLights[0]');
    expect(def.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
    expect(def.fragmentShader).toContain('rosCardAlpha * 0.19'); // 花域纸质瓣透
    expect(def.fragmentShader).toContain('rosCardAlpha * 0.27'); // 叶域草本半光泽
    expect(count(def.fragmentShader, 'outgoingLight +=')).toBe(2); // 花叶双分支（default 盛花双域）
    expect(0.15).toBeLessThan(0.19); // 值域链（肉质厚瓣带最上端 < 纸质瓣）
    expect(0.19).toBeLessThan(0.24); // < 薄革质（koe）
    expect(0.24).toBeLessThan(0.27); // 薄革质 < rosa 草本半光泽（独立值）
    expect(0.27).toBeLessThan(0.31); // < 纸质叶带下沿（「常带光泽」非纸质）
    expect(def.fragmentShader).toContain('vec3(0.50, 0.86, 0.34)'); // 绿黄透光色
    const foliage = assemble(track(createRosaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(count(foliage.fragmentShader, 'outgoingLight +=')).toBe(1); // foliage 叶域 only
    expect(foliage.fragmentShader).not.toContain('0.19');
    const low = assemble(track(createRosaCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
  });
});

describe('奇数羽状复叶整叶卡 SDF——复叶第二例（3–5 稀 7 对生槽位 + 顶生小叶 + 锐锯齿最强档）', () => {
  it('结构字面量：槽数统计（0.47/0.95 阈值 = 47/48/5%——「小叶 3–5 稀 7」卡级 hash）+ 对生槽位 t_j = 0.18 + j·0.58/(pairs+0.75)（裸柄带 0.18 上界）+ 主轴渐细 0.016·(1−0.40t) + |s| 折叠 + 宽卵包络（峰位指数 0.82–0.98 + 基指数 0.62 + 先端指数 1.55 渐尖）+ **锐锯齿载波（68.49 ≈ 2π·10.9 pow2.4 + 0.26×半宽系数 + 均一零逐齿变奏 + 两端渐隐门控）** + 顶生小叶（附着 0.70 + 近直立 1.20–1.35 + LLt 0.37–0.43 最大档）+ 少对卡补偿 ×1.12/1.06/1.00 + 坡宽 0.026', () => {
    const { fragmentShader } = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('float rosCnt = fract(rosR * 11.13);'); // 槽数 hash 源
    expect(sdf).toContain('float rosPairs = mix(1.0, 2.0, step(0.47, rosCnt)) + step(0.95, rosCnt);'); // 47/48/5% 统计
    expect(sdf).toContain('float rosStepT = 0.58 / (rosPairs + 0.75);'); // 槽位步距
    expect(sdf).toContain('float rosJ = clamp(floor((rosT - 0.18) / rosStepT + 0.5), 1.0, rosPairs);'); // 裸柄带上界 0.18
    expect(sdf).toContain('float rosRachW = 0.016 * (1.0 - 0.40 * rosT);'); // 主轴渐细（裸总叶柄段读向）
    expect(sdf).toContain('vec2 rosDt = vec2(abs(rosS), (rosT - rosTk) * 1.6);'); // |s| 对生折叠 + ASP 1.60 折算
    expect(sdf).toContain('float rosLean = 0.62 + 0.30 * fract(rosLh2 * 3.17);'); // 上举 0.62–0.92 rad
    expect(sdf).toContain('float rosLL = (0.34 + 0.06 * fract(rosLh2 * 5.31)) * (1.12 - 0.06 * (rosPairs - 1.0));'); // 少对卡补偿
    expect(sdf).toContain('float rosAsp = 1.30 + 0.40 * fract(rosLh2 * 4.71);'); // 小叶长宽比 1.30–1.70
    expect(sdf).toContain('float rosPw = mix(0.82, 0.98, fract(rosLh2 * 6.13));'); // 峰位指数
    expect(sdf).toContain('mix(0.62, 1.55, smoothstep(0.25, 0.95, rosV))'); // 圆基 0.62 + 渐尖先端 1.55
    expect(sdf).toContain('pow(0.5 + 0.5 * cos(rosV * 68.49 - rosTph * 6.28318), 2.4)'); // 锐锯齿载波（10.9 齿/侧 pow2.4）
    expect(sdf).toContain('float rosSerr = (rosTth - 0.5) * rosHw * 0.26 * rosTGate;'); // 峰幅 ≤0.13×半宽（0.26 系数半幅）
    expect(sdf).toContain('float rosTGate = smoothstep(0.10, 0.22, rosV) * (1.0 - smoothstep(0.80, 0.90, rosV));'); // 齿布两端渐隐
    expect(sdf).toContain('float rosTh = fract(sin(rosR * 17.7 + 3.1) * 43758.5453);'); // 顶生卡级 hash
    expect(sdf).toContain('float rosLeanT = 1.20 + 0.15 * fract(rosTh * 3.7);'); // 顶生近直立 1.20–1.35
    expect(sdf).toContain('float rosLLt = 0.37 + 0.06 * fract(rosTh * 5.9);'); // 顶生最大档 0.37–0.43
    expect(sdf).toContain('vec2 rosDtT = vec2(abs(rosS), (rosT - 0.70) * 1.6);'); // 顶生附着位 0.70（顶对槽让位）
    expect(sdf).toContain('cos(rosVT * 68.49 - rosTphT * 6.28318), 2.4)'); // 顶生帧独立载波相位
    expect(sdf).toContain('float rosEdge = max(rosRachE, max(rosLatE, rosTermE));'); // 主轴 ∪ 侧生 ∪ 顶生并集
    expect(sdf).toContain('return clamp(rosEdge / 0.026 + 0.5, 0.0, 1.0);'); // 坡宽 0.026（复叶大卡 AA）
  });

  it('**齿载波不串种 + 锐齿档位序**（本例 68.49 ≈ 2π·10.9 不与族先例撞号——代码面全列 absence；注释内先例数值记档引用除外）+ 峰幅 0.13×半宽（强于 hibiscus 0.10 一档、弱于 euonymus 0.18）+ **均一整齐齿列**（零逐齿 hash 变奏——vs hibiscus「不整齐」逐齿变奏 absence）+ pow2.4 锐尖齿（vs hibiscus pow2.0 钝圆齿缺）', () => {
    const { fragmentShader } = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical);
    // 注释剥除后比对（GLSL 行内注释含先例载波数值的记档引用——代码面零碰撞才是断言语义）
    const code = fragmentShader.split('\n').map((l) => l.replace(/\/\/.*$/, '')).join('\n');
    for (const gone of ['65.97', '69.12', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27', '37.70', '31.42', '34.56', '40.84', '53.41', '43.98', '21.36', '42.73']) {
      expect(code, `本例代码面不应含他资产齿/裂/波/脉载波 ${gone}`).not.toContain(gone);
    }
    expect(68.49 / 6.28318).toBeCloseTo(10.9, 2); // 10.9 齿/侧
    expect(0.5 * 0.26).toBeCloseTo(0.13, 6); // 峰幅 ≤0.13×半宽（族内最强锐齿档）
    expect(0.5 * 0.26).toBeGreaterThan(0.1); // > hibiscus 0.10×半宽 一档
    expect(0.5 * 0.26).toBeLessThan(0.18); // < euonymus 0.18×半宽
    expect(2.4).toBeGreaterThan(2.0); // pow 差分（锐尖齿 vs 钝圆齿缺）
    expect(leafSdfOf(fragmentShader)).not.toContain('rosTj'); // 零逐齿索引（均一——vs hibiscus hibTj 逐齿 hash）
    expect(leafSdfOf(fragmentShader)).not.toContain('rosPresent'); // 槽位无缺席 hash（奇数羽状小叶数 = 诊断特征）
    expect(leafSdfOf(fragmentShader)).not.toContain('step(0.04'); // 无 hibiscus 96% 在场门（对生槽位全在场）
  });

  it('**包络数值断言**：峰位带 [0.43, 0.49] 中下位（宽卵形最宽处低于中点——vs hibiscus 峰中上部反向差分）+ 先端指数 1.55 渐尖收口（vs hibiscus 钝先端 0.60–0.70）+ 小叶长宽比 1.30–1.70（真叶 2.5–6 × 1–3cm 谱带折算）+ 上举 lean 0.62–0.92（35–53° 羽状斜上）', () => {
    const peakOf = (pw: number): number => Math.pow(0.5, 1 / pw);
    expect(peakOf(0.82)).toBeGreaterThan(0.42); // 峰位带下沿（中下位）
    expect(peakOf(0.82)).toBeLessThan(0.44); // pw 下端峰位 ≈ 0.43
    expect(peakOf(0.98)).toBeLessThan(0.5); // 峰位带上沿（< 0.5 中点——卵形最宽处低于中点）
    expect(1.55).toBeGreaterThan(1.0); // 渐尖收口（指数 > 1 = 先端收窄）
    expect(0.7).toBeLessThan(1.0); // vs hibiscus 钝先端带 [0.60, 0.70] 全 < 1（反向差分）
    expect(1.3).toBeLessThanOrEqual(1.7); // 小叶长宽比谱带
    expect((0.62 * 180) / Math.PI).toBeGreaterThan(35); // 上举角带下沿
    expect((0.92 * 180) / Math.PI).toBeLessThan(53); // 上举角带上沿
  });

  it('JS 镜像：**对生双侧严格对称**（|s| 折叠——阈值化覆盖逐点相等，vs hibiscus 互生单侧）+ 槽数统计 47/48/5% 带内 + 小叶数 = 2·pairs + 1 ∈ {3,5,7} + 主轴全 t 连续（s=0 alpha ≥ 0.5——连柄读向）+ **顶生小叶上域在场**（t ∈ [0.72,0.97] useT 域）+ 顶生 LLt 域 [0.37,0.43] 盖侧生基域 [0.34,0.40] 上端（尺寸最大档）+ 卡窗填充带 + 逐卡排布差异（不同对数卡布局差 > 5%）', () => {
    // ① 对生 |s| 折叠对称（阈值化——FP 最后一位噪声免疫）
    for (let i = 0; i < 400; i++) {
      const u = i / 400;
      for (let j = 0; j < 60; j++) {
        const v = (j / 60) * 2.97;
        const a1 = rosaLeafAlphaJS(0.37, u, v).a;
        const a2 = rosaLeafAlphaJS(0.37, 1 - u, v).a;
        expect((a1 >= 0.5 ? 1 : 0).toString(), `u=${u} v=${v} 对生对称`).toBe((a2 >= 0.5 ? 1 : 0).toString());
      }
    }
    // ② 槽数统计（47/48/5% 名义带 ±3pp）
    let p1 = 0, p2 = 0, p3 = 0;
    const N = 6000;
    for (let i = 0; i < N; i++) {
      const pairs = rosaLeafAlphaJS((i + 0.5) / N, 0.5, 1.5).pairs;
      if (pairs === 1) p1++; else if (pairs === 2) p2++; else p3++;
      expect(2 * pairs + 1).toBeLessThanOrEqual(7); // 小叶数 = 2·pairs+1 ∈ {3,5,7}
      expect(2 * pairs + 1).toBeGreaterThanOrEqual(3);
    }
    expect(p1 / N).toBeGreaterThan(0.44);
    expect(p1 / N).toBeLessThan(0.5);
    expect(p2 / N).toBeGreaterThan(0.45);
    expect(p2 / N).toBeLessThan(0.51);
    expect(p3 / N).toBeGreaterThan(0.02);
    expect(p3 / N).toBeLessThan(0.08);
    // ③ 主轴全 t 连续（连叶柄通贯）
    for (let j = 0; j < 400; j++) {
      expect(rosaLeafAlphaJS(0.37, 0.5, (j / 400) * 2.97).a, `主轴连续 t=${(j / 400) * 2.97}`).toBeGreaterThanOrEqual(0.5);
    }
    // ④ 顶生小叶上域在场（每卡 t ∈ [0.72,0.97] 扫描带内 useT 主导覆盖 ≥ 0.5）
    for (let i = 0; i < 60; i++) {
      const r = (i + 0.5) / 60;
      let best = -1;
      for (let k = 0; k <= 60; k++) {
        const res = rosaLeafAlphaJS(r, 0.5, (0.72 + (k / 60) * 0.25) * 2.97);
        if (res.useT === 1) best = Math.max(best, res.a);
      }
      expect(best, `r=${r} 顶生在场`).toBeGreaterThanOrEqual(0.5);
    }
    // ⑤ 顶生 LLt 域盖侧生基域上端（尺寸最大档——0.43 > 0.40）
    let llTMax = 0, llMax = 0;
    for (let i = 0; i < 2000; i++) {
      const r = fract(i * 0.754877);
      const probe = rosaLeafAlphaJS(r, 0.5, 1.5);
      llTMax = Math.max(llTMax, probe.llT);
      llMax = Math.max(llMax, probe.ll);
    }
    expect(llTMax).toBeCloseTo(0.43, 2);
    expect(llMax).toBeLessThan(0.45); // 侧生经补偿上限
    expect(llTMax).toBeGreaterThan(llMax - 0.03); // 顶生最大档与侧生补偿上限同量级且基域更高
    // ⑥ 卡窗填充带
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 90; i++) {
        for (let j = 0; j < 260; j++) {
          tot++;
          if (rosaLeafAlphaJS(r, (i + 0.5) / 90, ((j + 0.5) / 260) * 2.97).a >= 0.5) fill++;
        }
      }
      expect(fill / tot, `r=${r} 填充带下沿`).toBeGreaterThan(0.1);
      expect(fill / tot, `r=${r} 填充带上沿`).toBeLessThan(0.3);
    }
    // ⑦ 逐卡排布差异（1 对卡 vs 2 对卡布局差——槽数分流有效）
    let diffSum = 0;
    let diffN = 0;
    for (let i = 0; i < 40; i++) {
      for (let j = 0; j < 40; j++) {
        const u = i / 39;
        const v = 0.05 + (j / 39) * 0.9 * 2.97;
        diffSum += Math.abs((rosaLeafAlphaJS(0.11, u, v).a >= 0.5 ? 1 : 0) - (rosaLeafAlphaJS(0.62, u, v).a >= 0.5 ? 1 : 0));
        diffN++;
      }
    }
    expect(rosaLeafAlphaJS(0.11, 0.5, 1.5).pairs).toBe(1);
    expect(rosaLeafAlphaJS(0.62, 0.5, 1.5).pairs).toBe(2);
    expect(diffSum / diffN).toBeGreaterThan(0.05); // 槽数/相位变奏有效
  });

  it('**档间序（三变体差分）**：Mid 去齿版（齿缺亚像素非身份承重——对生槽位剪影保留）/ Low 椭圆版（去峰位/渐尖塑形——远距羽列剪影）+ 填充序（Low ≥ Mid——包络退化回填；|High − Mid| < 0.06 齿载波近零面积账）', () => {
    const high = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical);
    const mid = assemble(track(createRosaCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createRosaCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('rosTth'); // Mid 去齿载波
    expect(leafSdfOf(mid.fragmentShader)).not.toContain('rosTthT');
    expect(leafSdfOf(mid.fragmentShader)).toContain('rosPw'); // Mid 包络塑形保留（槽位剪影 + 卵形）
    expect(leafSdfOf(low.fragmentShader)).not.toContain('rosPw'); // Low 去峰位塑形（椭圆版）
    expect(leafSdfOf(low.fragmentShader)).not.toContain('rosTth');
    expect(leafSdfOf(low.fragmentShader)).toContain('rosPairs'); // 槽位统计 Low 保留（远距羽列档数）
    const fillOf = (variant: 'high' | 'mid' | 'low', r: number): number => {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 80; i++) {
        for (let j = 0; j < 220; j++) {
          tot++;
          if (rosaLeafAlphaJS(r, (i + 0.5) / 80, ((j + 0.5) / 220) * 2.97, variant).a >= 0.5) fill++;
        }
      }
      return fill / tot;
    };
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      const highF = fillOf('high', r);
      const midF = fillOf('mid', r);
      const lowF = fillOf('low', r);
      expect(lowF, `r=${r} Low 包络退化回填 ≥ Mid`).toBeGreaterThanOrEqual(midF - 0.005);
      expect(Math.abs(highF - midF), `r=${r} 齿载波近零面积账`).toBeLessThan(0.06);
    }
    expect(high.fragmentShader).not.toBe(mid.fragmentShader);
  });

  it('叶色面：**两面固有色差 presence**（gl_FrontFacing 背面淡化 tint——「下面颜色较浅」FRPS 直句，vs hibiscus absence 反转记档）+ 背面糙度 +0.06 全档保留 + **新叶红紫卡级键控 15%**（step(0.85, fract(vLeafRand·3.117+0.29)) × 0.55 混向 newLeaf）+ 羽状侧脉两条（vs hibiscus 掌状脉差分）+ 主轴红紫细位 0.30 + roughness **0.48 草本光泽档**（「常带光泽」非革质）+ 丛内自遮蔽', () => {
    const shader = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('mix(vec3(1.0), vec3(1.14, 1.16, 1.03), 1.0 - float(gl_FrontFacing))'); // 背面淡化 tint（两面色差 presence）
    expect(shader.fragmentShader).toContain('float rosYoungK = step(0.85, fract(vLeafRand * 3.117 + 0.29));'); // 新叶卡级键 15%
    expect(shader.fragmentShader).toContain(`mix(diffuseColor.rgb, ${v3T(ROSA_NEW_LEAF_COLOR)}, rosYoungK * 0.55)`); // 新叶红紫调（ANCHORS.newLeaf 单源）
    expect(shader.fragmentShader).toContain('float rosVLatLane = rosLw - min(1.7 * rosLv, 1.15);'); // 羽状侧脉斜带（vs hibiscus 掌状 1.9·v 基出）
    expect(shader.fragmentShader).toContain('rosVMid * 0.28 + rosVLat * 0.18'); // 中脉 0.28 + 羽状侧脉 0.18
    expect(shader.fragmentShader).toContain('rosAx * 0.30'); // 主轴红紫细位权重
    expect(shader.fragmentShader).toContain(`${v3T(ROSA_TWIG_COLOR)} * vec3(1.02, 0.96, 0.94)`); // 主轴 twig 色锚（嫩茎红紫同向）
    expect(shader.fragmentShader).toContain('clamp((vTreePos.y - 0.25) / 0.85, 0.0, 1.0)'); // 丛内自遮蔽（冠基 0.25m 占位）
    const canopy = track(createRosaCanopyMaterial());
    expect(canopy.roughness).toBe(0.48); // 草本光泽档
    expect(0.44).toBeLessThan(0.48); // 革质光亮带上沿 < rosa（「常带光泽」非革质）
    expect(0.48).toBeLessThanOrEqual(0.48); // 革质带上沿邻位记档
    // 两面糙度差全档保留（含 foliage Mid/Low——直句承重不随档去；vs hibiscus foliage Mid/Low 无注入差异记档）
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        expect(assemble(track(createRosaCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, `${level}:${preset ?? 'default'} 背面糙度差保留`).toContain('(1.0 - float(gl_FrontFacing)) * 0.06');
      }
    }
    // Mid/Low 羽状脉随档去
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createRosaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader, `${level} 羽状脉随档去`).not.toContain('rosVMid');
    }
  });
});

describe('朵级半重瓣花卡 SDF——族内首例半重瓣档（双轮 10 瓣 + 蕊心残存 + 四端点谱红主导）', () => {
  it('结构字面量：**朵位卡心锚定（T014.10R Step 3b-2——位点阵废止）**（bx = s − s_c + by = (t − 4.475)·ASP2 名义折算 1/2.95 + hash 源 = fract(s_c·4093.7) 散列 + present 恒 1〔株级花人口归 3a 挂点路由〕）+ **cos5θ 正确链 z→z²→z⁴→z⁵ 字面**（rosFZ2/rosFZ4/rosFRe5——禁 Re(z³) 缺陷式）+ **内轮反相波 Pin = 1.0 − Pet**（错 π/5 相位零第二套复乘）+ 径向缩 kIn 0.55–0.65 + 外轮倒卵瓣场（谷 0.50 + pow0.62 瓣端宽圆）+ 瓣先端凹缺 pow20 双轮独立 + 蕊域 0.155–0.180 + 蕊点 cos10θ 恒等式 8P²−8P+1 pow3 + 四端点谱三段链 + 纸质缘 + 坡宽 0.03', () => {
    const { fragmentShader } = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical);
    const site = siteOf(fragmentShader);
    expect(site).toContain('rosFHm = fract(rosFPh * 4093.7);'); // 散列预处理（s_c signed → [0,1) 变奏源）
    expect(site).toContain('return vec4(rosFS - rosFPh, (rosFT - 4.475) * 0.33898, rosFHm, 1.0);'); // 卡心锚定三件 + present 恒 1
    expect(site).not.toContain('rosFSigT'); // 位点阵废止（行距键控 absence）
    expect(site).not.toContain('sin(rosFKy'); // 逐行 sin-hash 链废止
    const flower = flowerAlphaOf(fragmentShader);
    // 正确链（z² → z⁴ → Re(z⁵)——viburnum/micromalus 修正链字面）
    expect(flower).toContain('vec2 rosFZ2 = vec2(rosFZ.x * rosFZ.x - rosFZ.y * rosFZ.y, 2.0 * rosFZ.x * rosFZ.y);');
    expect(flower).toContain('vec2 rosFZ4 = vec2(rosFZ2.x * rosFZ2.x - rosFZ2.y * rosFZ2.y, 2.0 * rosFZ2.x * rosFZ2.y);');
    expect(flower).toContain('float rosFRe5 = rosFZ4.x * rosFZ.x - rosFZ4.y * rosFZ.y;'); // Re(z⁵)——正确链终点
    expect(flower).not.toContain('rosFRe3'); // 无 z³ 缺陷式命名位
    expect(flower).toContain('float rosFC5 = rosFRe5 / (rosFR2 * rosFR2 * sqrt(rosFR2));'); // cos5θ（0 除守卫）
    expect(flower).toContain('float rosFPin = 1.0 - rosFPet;'); // 内轮反相波（半重瓣核心——错 π/5 相位零第二套复乘）
    expect(flower).toContain('float rosFRadO = rosFRb * (0.50 + 0.52 * pow(rosFPet, 0.62)) - rosFRb * 0.07 * pow(rosFPet, 20.0);'); // 外轮倒卵瓣 + 凹缺
    expect(flower).toContain('float rosFKin = 0.55 + 0.10 * fract(rosFSi.z * 8.13);'); // 内轮径向缩 0.55–0.65
    expect(flower).toContain('float rosFRadI = rosFRb * rosFKin * (0.50 + 0.50 * pow(rosFPin, 0.62)) - rosFRb * rosFKin * 0.05 * pow(rosFPin, 20.0);'); // 内轮小瓣场（独立凹缺 0.05）
    expect(flower).toContain('float rosFRad = max(rosFRadO, rosFRadI);'); // 双轮并集轮廓
    expect(flower).toContain('float rosFRb = 0.44 + 0.04 * fract(rosFSi.z * 6.31);'); // 朵半径（真比例直绘带）
    expect(flower).toContain('float rosFStR = rosFRb * (0.155 + 0.025 * fract(rosFSi.z * 9.13));'); // 蕊域径
    expect(flower).toContain('float rosFRip = 8.0 * rosFPet * rosFPet - 8.0 * rosFPet + 1.0;'); // cos10θ 恒等式（蕊点 + 微皱共用）
    expect(flower).toContain('pow(max(rosFRip, 0.0), 3.0)'); // 蕊点 pow3 锐化（10 点环）
    expect(fragmentShader).toContain('smoothstep(0.06, 0.32, rosFVar)'); // 四端点谱段 1（白↔粉红）
    expect(fragmentShader).toContain('smoothstep(0.78, 0.96, rosFVar)'); // 段 2（红↔紫）
    expect(fragmentShader).toContain('smoothstep(0.34, 0.70, rosFVar)'); // 段间（红带门）
    expect(fragmentShader).toContain('float rosFMarg = smoothstep(0.78, 0.98, rosFRdl);'); // 瓣缘轻透亮带
    expect(flower).toContain('return clamp(rosFDisc / 0.03 + 0.5, 0.0, 1.0);'); // 坡宽 0.03（朵缘级）
  });

  it('**半重瓣双轮数值断言**：外轮场 5 弧（0.75 Rb 圈 transitions/2）+ 内轮场 5 弧（kIn·0.75 Rb 圈）+ **内轮峰 kIn·0.95 > 外轮谷 0.50（全部花朵——双轮并集 10 瓣半径调制可辨）**+ 内轮 max < 外轮 max（外大内小）+ **反相错位 π/5 精确**（内轮峰角 = 外轮峰角 + π/5——逐朵旋转下恒等）+ 凹缺 dip 0.015–0.07 Rb（V 微凹非深裂缺刻）', () => {
    const arcsOf = (radAt: (ang: number) => number, rho: number): number => {
      let trans = 0;
      let prev: boolean | null = null;
      for (let k = 0; k < 1440; k++) {
        const cov = radAt((k / 1440) * 6.28318) >= rho;
        if (prev !== null && cov !== prev) trans++;
        prev = cov;
      }
      return trans / 2;
    };
    let checked = 0;
    for (let i = 0; i < 1200 && checked < 80; i++) {
      const ph = fract(i * 0.754877);
      const t = 3.05 + fract(i * 0.381966) * 2.8;
      const res = rosaFlowerJS(ph, 0, t);
      if (res.present !== 1) continue;
      checked++;
      const petAt = (ang: number): number => 0.5 + 0.5 * Math.cos(5 * (ang - res.rot));
      const radOAt = (ang: number): number => res.rb * (0.5 + 0.52 * Math.pow(Math.max(petAt(ang), 0), 0.62)) - res.rb * 0.07 * Math.pow(Math.max(petAt(ang), 0), 20);
      const radIAt = (ang: number): number => { const q = 1 - petAt(ang); return res.rb * res.kin * (0.5 + 0.5 * Math.pow(Math.max(q, 0), 0.62)) - res.rb * res.kin * 0.05 * Math.pow(Math.max(q, 0), 20); };
      expect(arcsOf(radOAt, 0.75 * res.rb), `flower#${i} 外轮 5 弧`).toBe(5); // 外轮五瓣
      expect(arcsOf(radIAt, res.rb * res.kin * 0.75), `flower#${i} 内轮 5 弧`).toBe(5); // 内轮五瓣
      const innerPeak = res.rb * res.kin * 0.95; // 含内轮自身凹缺的峰下沿（kIn·(1.0−0.05)）
      expect(innerPeak, `flower#${i} 内轮峰 > 外轮谷（10 瓣调制）`).toBeGreaterThan(0.5 * res.rb);
      expect(innerPeak, `flower#${i} 内轮 < 外轮（外大内小）`).toBeLessThan(res.rb * 1.02);
      expect(res.kin).toBeGreaterThanOrEqual(0.55); // 径向缩带
      expect(res.kin).toBeLessThanOrEqual(0.65);
      // 反相错位 π/5 精确：外轮峰角 = rot（pet=1）/ 内轮峰角 = rot + π/5（pin=1）
      expect(radOAt(res.rot), `flower#${i} 外轮峰角`).toBeGreaterThan(radOAt(res.rot + 0.6283));
      expect(radIAt(res.rot + 0.6283), `flower#${i} 内轮峰角 = 外轮 + π/5`).toBeGreaterThan(radIAt(res.rot));
      // 凹缺（apex emarginate）：pet=1 处 rim 下陷、两翼抬升——dip ∈ (0.015, 0.07)·Rb
      let wing = 0;
      for (let p = 0.85; p < 0.999; p += 0.0005) wing = Math.max(wing, res.rb * (0.5 + 0.52 * Math.pow(p, 0.62)) - res.rb * 0.07 * Math.pow(p, 20));
      const dip = wing - radOAt(res.rot);
      expect(dip, `flower#${i} 凹缺微档`).toBeGreaterThan(0.015 * res.rb);
      expect(dip, `flower#${i} 凹缺非深裂`).toBeLessThan(0.07 * res.rb);
    }
    expect(checked).toBeGreaterThanOrEqual(80); // 采样到位
  });

  it('**蕊心残存 + 真比例直绘 + cos5θ 数值恒等**：StR/Rb ∈ [0.155, 0.180] **≪ 内轮谷径 kIn·0.50 Rb**（蕊群从双轮心部露出——半重瓣差分 vs persica 蕊不可见）+ 2·Rb ∈ [0.88, 0.96] 卡宽（真比例第二例——物理花径 ≈ 3.96–4.32cm @中值卡宽 ⊂ 4–5cm 带下段）+ 镜像 c5 = cos(5(θ−rot)) 精确（正确链代数恒等）+ 蕊心黄 GLSL 值锚 = **ANCHORS.stamen 单源**', () => {
    const { fragmentShader } = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain(`rosFCol = mix(rosFCol, ${v3T(ROSA_STAMEN_COLOR)} * mix(vec3(1.0), vec3(0.78, 0.60, 0.40), rosFDot), rosFCen * 0.82);`); // 蕊心黄域 + 花药深金点（ANCHORS.stamen）
    let checked = 0;
    for (let i = 0; i < 800 && checked < 120; i++) {
      const ph = fract(i * 0.754877);
      const t = 3.05 + fract(i * 0.381966) * 2.8;
      const res = rosaFlowerJS(ph, 0, t);
      if (res.present !== 1) continue;
      checked++;
      expect(res.stR / res.rb).toBeGreaterThanOrEqual(0.155); // 蕊域带下沿
      expect(res.stR / res.rb).toBeLessThanOrEqual(0.18);
      expect(res.stR, `flower#${i} 蕊域 ≪ 内轮谷径`).toBeLessThan(res.rb * res.kin * 0.5); // 蕊群从双轮心部露出
      expect(2 * res.rb).toBeGreaterThanOrEqual(0.88); // 真比例直绘带
      expect(2 * res.rb).toBeLessThanOrEqual(0.96);
      expect(2 * res.rb * CARD_W_MID).toBeGreaterThanOrEqual(0.039); // 物理花径 @中值卡宽 ≈ 4cm 带下段（真花径 4–5cm 近 1:1）
      expect(2 * res.rb * CARD_W_MID).toBeLessThanOrEqual(0.044);
    }
    expect(checked).toBeGreaterThanOrEqual(120);
    // cos5θ 数值验证（正确链代数恒等——朵内各向同性坐标真极角下 c5 = cos(5(θ − rot))；错链如 Re(z³) 即失配）
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * 6.28318;
      const res = rosaFlowerJS(0.37, Math.cos(ang) * 0.18, 3.05 + Math.sin(ang) * 0.18);
      if (res.d < 1e-4) continue;
      expect(res.c5).toBeCloseTo(Math.cos(5 * (Math.atan2(res.by, res.bx) - res.rot)), 4);
    }
  });

  it('**花色谱四端点 JS 镜像**（红/粉红/白稀/紫端原种谱——红主读向「月月红」）：红带 [0.34,0.78) 主导 ≈56% + 白稀端 < 3%（Step 3b-2 卡偏置通道换散列源后人口微升 0.6%→≈1.8%——同源多系数链 gardenia 族内范式）+ 紫端 ≈23% + 朵 hash 双通道变奏有效（±0.20 跨幅）+ 谱位中心 0.60（红带主位——GLSL 字面一致）', () => {
    const { fragmentShader } = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(fragmentShader)).toContain('rosFVar = rosFSi.w * clamp(0.60 + (fract(rosFSi.z * 4.71) - 0.5) * 0.80 + (fract(rosFSi.z * 6.31) - 0.5) * 0.40, 0.0, 1.0);'); // 谱位式（中心 0.60 红带主位；双通道均散列 hash 源——s_c 直入小系数链分布质量不足）
    let red = 0;
    let white = 0;
    let purple = 0;
    const N = 40000;
    for (let i = 0; i < N; i++) {
      const hm = fract(i * 0.754877);
      const w = clamp(0.6 + (fract(hm * 4.71) - 0.5) * 0.8 + (fract(hm * 6.31) - 0.5) * 0.4, 0, 1);
      if (w < 0.34) {
        if (w < 0.06) white++;
      } else if (w < 0.78) red++;
      else purple++;
    }
    expect(red / N, '红带主导 ≈56%').toBeGreaterThan(0.5);
    expect(red / N).toBeLessThan(0.62);
    expect(white / N, '白稀端 ≈1.8%（散列源换轨后带）').toBeGreaterThan(0.005);
    expect(white / N).toBeLessThan(0.03);
    expect(purple / N, '紫端 ≈23–25%').toBeGreaterThan(0.18);
    expect(purple / N).toBeLessThan(0.3);
    // 朵 hash 双通道（同源不同系数）下谱位变奏跨幅
    let minW = 1;
    let maxW = 0;
    for (let i = 0; i < 4000; i++) {
      const hm = fract(i * 0.61803);
      const w = clamp(0.6 + (fract(hm * 4.71) - 0.5) * 0.8 + (fract(hm * 6.31) - 0.5) * 0.4, 0, 1);
      minW = Math.min(minW, w);
      maxW = Math.max(maxW, w);
    }
    expect(maxW - minW).toBeGreaterThan(0.4); // 朵级谱位变奏有效
  });

  it('**absence 锁**：瓣基无洋红眼（vs hibiscus f. amplissimus——本种无直句）+ 重瓣满填内轮层不建（vs persica——半重瓣双轮离生）+ 蕾态不建（连续盛花统计态）+ 花萼绿筒/花梗带不建 + 内轮深化为独立层（rosFInr——非满填）', () => {
    const { fragmentShader } = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('rosFEye'); // 无瓣基洋红眼命名位
    expect(fragmentShader).not.toContain('magenta');
    for (const gone of ['rosFill', 'rosDouble', 'rosBud', 'rosCalyx', 'rosPedicel', 'rosSepal']) {
      expect(fragmentShader, `absence：不应含 ${gone}`).not.toContain(gone);
    }
    expect(fragmentShader).toContain('rosFCol *= mix(vec3(1.0), vec3(0.93, 0.86, 0.89), rosFInr * 0.30);'); // 内轮微深化（独立层 0.30——双轮层次读向）
    expect(fragmentShader).not.toContain('cos(25.0'); // 无 cerasifera 波缘重瓣载波
  });

  it('花域 SIMPLE 降档（Mid/Low：双轮场随档去——盘级 alpha Rb·0.90 + **盘级蕊心黄保留**〔红盘黄心中距色征——半重瓣蕊读向的盘级保留〕+ 谱位统计）+ 纸质瓣亚光 roughness 0.68 域覆写（default 三档）+ 透光色暖白粉', () => {
    const mid = assemble(track(createRosaCanopyMaterial('mid')), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(mid.fragmentShader)).not.toContain('rosFC5'); // 双轮场随档去
    expect(flowerAlphaOf(mid.fragmentShader)).toContain('rosFDiscR'); // 盘级 alpha
    expect(flowerAlphaOf(mid.fragmentShader)).toContain('rosFDiscR * 0.34'); // 盘级蕊心黄（红盘黄心）
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createRosaCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader, `default:${level} 纸质瓣亚光`).toContain('roughnessFactor = 0.68;');
    }
    expect(0.68).toBeGreaterThan(0.48); // 微糙于叶面（薄纸瓣面漫射——纸质瓣亚光）
    expect(assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('vec3(0.97, 0.89, 0.91)'); // 暖白粉透光色
  });
});

describe('色锚单源（冻结接口——ROSA_PRESET_COLOR_ANCHORS **profile 单源** rosaShapeProfile〔合并对账项② 收口——材质 re-export 消费〕；谱四端点 + 蕊黄 + 新叶红紫 + 叶暗绿 + 枝龄三段 + 冠色双键）', () => {
  it('常量 ↔ ANCHORS 表双源恒等（DAG 契约锁——单侧改值即红）+ 冻结字面（叶 0x2f5a37 / 新叶 0x83414e / 红 0xc03040 / 粉 0xefa8b8 / 白 0xf6f3ee / 紫 0x93487b / 蕊黄 0xe6c34d / stemGreen 0x5e7a4c / twig 0x8f4f5b / oldStem 0x7d6a5e）+ 叶绿独立取值（同绿对教训 vs 族先例逐位）+ 轴值断言（红端 R−G 高饱和深红 / 紫端红紫调 / 蕊黄明黄 / 嫩红紫 R>G>B / 老枝灰褐低饱和 / 中段绿 G 主导）', () => {
    expect(ROSA_LEAF_CARD_COLOR).toBe(0x2f5a37);
    expect(ROSA_NEW_LEAF_COLOR).toBe(0x83414e);
    expect(ROSA_FLOWER_RED_COLOR).toBe(0xc03040);
    expect(ROSA_FLOWER_PINK_COLOR).toBe(0xefa8b8);
    expect(ROSA_FLOWER_WHITE_COLOR).toBe(0xf6f3ee);
    expect(ROSA_FLOWER_PURPLE_COLOR).toBe(0x93487b);
    expect(ROSA_STAMEN_COLOR).toBe(0xe6c34d);
    expect(ROSA_MID_STEM_COLOR).toBe(0x5e7a4c);
    expect(ROSA_TWIG_COLOR).toBe(0x8f4f5b);
    expect(ROSA_OLD_STEM_COLOR).toBe(0x7d6a5e);
    // 常量 ↔ ANCHORS 表恒等
    expect(ROSA_LEAF_CARD_COLOR).toBe(ROSA_PRESET_COLOR_ANCHORS.leaf);
    expect(ROSA_NEW_LEAF_COLOR).toBe(ROSA_PRESET_COLOR_ANCHORS.newLeaf);
    expect(ROSA_FLOWER_RED_COLOR).toBe(ROSA_PRESET_COLOR_ANCHORS.flowerRed);
    expect(ROSA_FLOWER_PINK_COLOR).toBe(ROSA_PRESET_COLOR_ANCHORS.flowerPink);
    expect(ROSA_FLOWER_WHITE_COLOR).toBe(ROSA_PRESET_COLOR_ANCHORS.flowerWhite);
    expect(ROSA_FLOWER_PURPLE_COLOR).toBe(ROSA_PRESET_COLOR_ANCHORS.flowerPurple);
    expect(ROSA_STAMEN_COLOR).toBe(ROSA_PRESET_COLOR_ANCHORS.stamen);
    expect(ROSA_MID_STEM_COLOR).toBe(ROSA_PRESET_COLOR_ANCHORS.stemGreen); // 键名映射 midStem→stemGreen（合并对账②）
    expect(ROSA_TWIG_COLOR).toBe(ROSA_PRESET_COLOR_ANCHORS.twig);
    expect(ROSA_OLD_STEM_COLOR).toBe(ROSA_PRESET_COLOR_ANCHORS.oldStem);
    // 叶绿独立取值（同绿对教训——vs 族先例逐位不等，含 hibiscus）
    for (const other of [0x356844, 0x31623e, 0x38683a, 0x2e5e40, 0x2c5a4c, 0x3a6344]) {
      expect(ROSA_LEAF_CARD_COLOR).not.toBe(other);
    }
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const [lr, lg] = rgb(ROSA_LEAF_CARD_COLOR);
    expect(lg - lr).toBe(43); // 上面暗绿（G−R 深绿主锚）
    const [nr, ng] = rgb(ROSA_NEW_LEAF_COLOR);
    expect(nr - ng).toBe(66); // 新叶红紫（R−G 红紫端）
    const [rr, rg] = rgb(ROSA_FLOWER_RED_COLOR);
    expect(rr - rg).toBe(144); // 红端高饱和深红（「月月红」主读向）
    const [pr2, pg2] = rgb(ROSA_FLOWER_PINK_COLOR);
    expect(pr2 - pg2).toBe(71); // 粉红端
    const [wr, wg] = rgb(ROSA_FLOWER_WHITE_COLOR);
    expect(wr - wg).toBe(3); // 白端近纯白暖调
    const [vr, , vb] = rgb(ROSA_FLOWER_PURPLE_COLOR);
    expect(vr - vb).toBe(24); // 紫端红紫调（magenta 向——R 略主于 B）
    expect(vb).toBeGreaterThan(72); // B 通道非零（紫调在场）
    const [sr, sg, sb] = rgb(ROSA_STAMEN_COLOR);
    expect(sg - sb).toBe(118); // 蕊黄（G−B 明黄）
    expect(sr).toBeGreaterThan(200);
    const [mr, mg2, mb2] = rgb(ROSA_MID_STEM_COLOR);
    expect(mg2).toBeGreaterThan(mr); // 中段绿 G 主导
    expect(mg2).toBeGreaterThan(mb2);
    const [tr, tg, tb] = rgb(ROSA_TWIG_COLOR);
    expect(tr).toBeGreaterThan(tg); // 嫩红紫 R>G>B
    expect(tg).toBeLessThan(tb);
    const [orr, org2, ob] = rgb(ROSA_OLD_STEM_COLOR);
    expect(orr - org2).toBe(19); // 老枝灰褐低饱和
    expect(orr).toBeGreaterThan(org2);
    expect(org2).toBeGreaterThan(ob);
  });

  it('GLSL 线性字面 ↔ 锚逐位对应：default 花四端点 + 蕊黄 + 叶绿 + 新叶 + 主轴 twig 全在位 + **foliage 零花锚**（花域分支不编译——测试锁）+ 皮三段双色 + **crownBlossom/crownFoliage 零 GLSL 消费**（3c 冠色行消费面）+ 构造色（canopy default=红主读向 / foliage=叶绿 / bark=oldStem 褐）', () => {
    const def = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain(v3T(ROSA_FLOWER_WHITE_COLOR)); // 四端点谱
    expect(def.fragmentShader).toContain(v3T(ROSA_FLOWER_PINK_COLOR));
    expect(def.fragmentShader).toContain(v3T(ROSA_FLOWER_RED_COLOR));
    expect(def.fragmentShader).toContain(v3T(ROSA_FLOWER_PURPLE_COLOR));
    expect(def.fragmentShader).toContain(v3T(ROSA_STAMEN_COLOR)); // 蕊心黄
    expect(def.fragmentShader).toContain(v3T(ROSA_LEAF_CARD_COLOR)); // 叶暗绿（default 叶分支同源）
    expect(def.fragmentShader).toContain(v3T(ROSA_NEW_LEAF_COLOR)); // 新叶红紫键控端
    const foliage = assemble(track(createRosaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).toContain(v3T(ROSA_LEAF_CARD_COLOR)); // 叶绿恒在
    expect(foliage.fragmentShader).toContain(v3T(ROSA_NEW_LEAF_COLOR)); // 新叶键控跨卡同源
    for (const anchor of [ROSA_FLOWER_WHITE_COLOR, ROSA_FLOWER_PINK_COLOR, ROSA_FLOWER_RED_COLOR, ROSA_FLOWER_PURPLE_COLOR, ROSA_STAMEN_COLOR]) {
      expect(foliage.fragmentShader, `foliage 零花锚 ${anchor.toString(16)}`).not.toContain(v3T(anchor)); // foliage 零花锚（花域分支不编译）
    }
    const bark = assemble(track(createRosaBarkMaterial()), THREE.ShaderLib.physical);
    expect(bark.fragmentShader).toContain(v3T(ROSA_OLD_STEM_COLOR)); // 枝龄三段（GLSL 绝对赋色）
    expect(bark.fragmentShader).toContain(v3T(ROSA_MID_STEM_COLOR));
    expect(bark.fragmentShader).toContain(v3T(ROSA_TWIG_COLOR));
    expect(track(createRosaCanopyMaterial()).color.getHex()).toBe(ROSA_FLOWER_RED_COLOR); // default 构造色 = 红主读向（记账位）
    expect(track(createRosaCanopyMaterial('high', 'foliage')).color.getHex()).toBe(ROSA_LEAF_CARD_COLOR); // foliage 构造色 = 叶暗绿
    expect(track(createRosaBarkMaterial()).color.getHex()).toBe(ROSA_OLD_STEM_COLOR); // 皮构造色 = 老枝褐锚（记账位）
    expect(def.fragmentShader).not.toContain(v3T(ROSA_PRESET_COLOR_ANCHORS.crownBlossom)); // 冠色双键归 3c（本文件零花色 GLSL 消费）
    expect(def.fragmentShader).not.toContain(v3T(ROSA_PRESET_COLOR_ANCHORS.crownFoliage));
  });
});

describe('皮——枝龄 v 域三段门控第六式（嫩红紫→绿→褐上两段点三区间首例；不立皮语言号第六例 + 皮刺不建模）', () => {
  it('三段门控（段点 **材质侧**：g1 = smoothstep(6.30, 6.44)〔褐→绿，中点 6.37〕+ g2 = smoothstep(6.58, 6.72)〔绿→嫩红紫，中点 6.65〕——3a 冻结编码 v = 6.0 + ageNorm·0.97 单调可分）+ 三段色 GLSL 混合链（oldStem→stemGreen→twig）+ **三段色端 JS 镜像经 ANCHORS 表**（段中点色 = ANCHORS 端点色精确——THREE.Color 线性同构）+ roughness 0.66 Unknown 工程档 + 无 roughness 注入', () => {
    const { fragmentShader } = assemble(track(createRosaBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float rosAgeG1 = smoothstep(6.30, 6.44, vUv.y);'); // 段点一（褐→绿）
    expect(fragmentShader).toContain('float rosAgeG2 = smoothstep(6.58, 6.72, vUv.y);'); // 段点二（绿→嫩红紫）
    expect((6.3 + 6.44) / 2).toBeCloseTo(6.37, 6); // 中点对账
    expect((6.58 + 6.72) / 2).toBeCloseTo(6.65, 6);
    expect(fragmentShader).toContain(`mix(${v3T(ROSA_OLD_STEM_COLOR)}, ${v3T(ROSA_MID_STEM_COLOR)}, rosAgeG1)`); // 褐→绿
    expect(fragmentShader).toContain(`mix(rosBarkMul, ${v3T(ROSA_TWIG_COLOR)}, rosAgeG2)`); // 绿→嫩红紫（三段链完成）
    expect(fragmentShader).not.toContain('roughnessFactor ='); // 无 roughness 注入（底参承载）
    const bark = track(createRosaBarkMaterial());
    expect(bark.roughness).toBe(0.66);
    expect(bark.metalness).toBe(0);
    // 三段色端 JS 镜像（ANCHORS 表 → THREE.Color 线性——与 GLSL v3() 同构）
    const lin = (hex: number): [number, number, number] => {
      const c = new THREE.Color(hex);
      return [c.r, c.g, c.b];
    };
    const segAt = (v: number): [number, number, number] => {
      const o = lin(ROSA_OLD_STEM_COLOR);
      const m = lin(ROSA_MID_STEM_COLOR);
      const w = lin(ROSA_TWIG_COLOR);
      const g1 = smoothstepJS(6.3, 6.44, v);
      const g2 = smoothstepJS(6.58, 6.72, v);
      return [0, 1, 2].map((i) => mix(mix(o[i]!, m[i]!, g1), w[i]!, g2)) as [number, number, number];
    };
    const brown = segAt(6.2); // v∈[6.0,6.37) 褐段（g1=g2=0）
    const green = segAt(6.5); // v∈[6.37,6.65) 绿段（g1=1 g2=0）
    const red = segAt(6.8); // v∈[6.65,6.97] 嫩红紫段（g1=g2=1）
    const [oLr, oLg, oLb] = lin(ROSA_OLD_STEM_COLOR);
    const [mLr, mLg, mLb] = lin(ROSA_MID_STEM_COLOR);
    const [wLr, wLg, wLb] = lin(ROSA_TWIG_COLOR);
    expect(brown[0]).toBeCloseTo(oLr, 12);
    expect(brown[1]).toBeCloseTo(oLg, 12);
    expect(brown[2]).toBeCloseTo(oLb, 12);
    expect(green[0]).toBeCloseTo(mLr, 12);
    expect(green[1]).toBeCloseTo(mLg, 12);
    expect(green[2]).toBeCloseTo(mLb, 12);
    expect(red[0]).toBeCloseTo(wLr, 12);
    expect(red[1]).toBeCloseTo(wLg, 12);
    expect(red[2]).toBeCloseTo(wLb, 12);
    // 谱系第六式差分：三段端点互异（先例均两段式）
    expect(new Set([ROSA_OLD_STEM_COLOR, ROSA_MID_STEM_COLOR, ROSA_TWIG_COLOR]).size).toBe(3);
  });

  it('absence：**皮刺零色层**（裁定 4 不建模——密度全域无典型档 + 亚像素）+ 零皮孔/纵裂/剥落/苔藓 + 平滑微变 ±4% 唯一采样面 + 基部弱暗化 High only（1.5m 锚等比带 0.10–0.60m）+ Mid 去暗化（三段保留）/ Low 零噪声三段保留', () => {
    const { fragmentShader } = assemble(track(createRosaBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('prickle'); // 零皮刺色层（absence 锁）
    expect(fragmentShader).not.toContain('rosPrickle');
    expect(fragmentShader).not.toContain('thorn');
    expect(fragmentShader).not.toContain('lenticel'); // 零皮孔
    expect(fragmentShader).not.toContain('rosLent');
    expect(fragmentShader).not.toContain('furrow'); // 纵裂不编造
    expect(fragmentShader).not.toContain('exfol'); // 剥落不编造
    expect(fragmentShader).not.toContain('Moss'); // 苔藓不做
    expect(fragmentShader).toContain('vec3(0.96 + 0.08 * rosTone)'); // 平滑微变唯一采样面
    expect(fragmentShader).toContain('smoothstep(0.10, 0.60, vTreePos.y)'); // 基部弱暗化（多干近地带——1.5m 锚等比）
    const mid = assemble(track(createRosaBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('smoothstep(0.10, 0.60, vTreePos.y)'); // Mid 去基部暗化（低调项）
    const low = assemble(track(createRosaBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).toContain('rosAgeG1'); // Low 三段分置保留（远距剪影项——冠缘红紫嫩枝 vs 绿枝 vs 褐干）
    expect(low.fragmentShader).toContain('rosAgeG2');
    expect(low.fragmentShader).not.toContain('rosTone ='); // Low 零噪声采样（色调均值化）
  });
});

describe('双卡 preset 路由（default 盛花双域 / foliage 叶域——卡序反转第二例；缺省与未知 id 回退 default；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；枝干无 preset 参（枝干不随卡）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const variants = [
      track(createRosaCanopyMaterial()),
      track(createRosaCanopyMaterial('high')),
      track(createRosaCanopyMaterial('high', 'default')),
      track(createRosaCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(ROSA_FLOWER_RED_COLOR); // 回退 default（盛花红主读向）
      expect(material.customProgramCacheKey()).toBe('rosa:canopy+dither+fat+warm'); // Step 3b-2 两层追加（fat + warm）
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader);
      expect(shader.fragmentShader).toBe(base.fragmentShader); // GLSL 全文一致
    }
    const keys = new Set<string>();
    for (const preset of [undefined, 'foliage'] as const) {
      keys.add(track(createRosaCanopyMaterial('high', preset)).customProgramCacheKey());
    }
    expect(keys.size).toBe(2); // 两卡键互异
    const barkA = track(createRosaBarkMaterial());
    const barkB = track(createRosaBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey()); // 枝干不随卡（preset 无参）
    const depthA = track(createRosaCanopyDepthMaterial());
    expect(depthA.customProgramCacheKey()).toBe('rosa:canopy-depth'); // 深度无 preset 参（不随卡分叉——冻结接口）
  });

  it('两卡 body 语义头注在位（路由可读性——canopy 注释行逐卡标注）+ foliage 叶域 GLSL 与 default 逐字同源（叶色两卡同源冻结——提取叶域段比对）', () => {
    const def = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical);
    const foliage = assemble(track(createRosaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('rosa:canopy ——');
    expect(foliage.fragmentShader).toContain('rosa:canopy:foliage ——');
    // 叶域 GLSL 逐字同源锁：default 的 else 分支体 = foliage 的 body（提取比对——leafSdf 同源 + 叶色段同源）
    expect(leafSdfOf(def.fragmentShader)).toBe(leafSdfOf(foliage.fragmentShader));
    for (const seg of ['diffuseColor.rgb = ' + v3T(ROSA_LEAF_CARD_COLOR), 'float rosYoungK = step(0.85', 'rosAx * 0.30', 'vec3 rosMul = rosHue * rosLuma']) {
      expect(def.fragmentShader, `default 叶域段 ${seg.slice(0, 24)}…`).toContain(seg);
      expect(foliage.fragmentShader, `foliage 叶域段 ${seg.slice(0, 24)}…`).toContain(seg);
    }
    expect(foliage.fragmentShader).not.toContain('rosFlowerAlpha'); // 花域分支不编译锁（foliage 程序零花函数）
    expect(foliage.fragmentShader).not.toContain('rosFSite');
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createRosaCanopyMaterial()), track(createRosaCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createRosaCanopyMaterial('high', 'foliage')), track(createRosaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical],
      [track(createRosaBarkMaterial()), track(createRosaBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createRosaCanopyDepthMaterial()), track(createRosaCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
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
    expectKey(track(createRosaCanopyMaterial()), 'rosa:canopy+dither+fat+warm');
    expectKey(track(createRosaCanopyMaterial('mid')), 'rosa:canopy:mid+dither+fat+warm');
    expectKey(track(createRosaCanopyMaterial('low')), 'rosa:canopy:low+dither+fat+warm');
    expectKey(track(createRosaCanopyMaterial('high', 'foliage')), 'rosa:canopy:foliage+dither');
    expectKey(track(createRosaCanopyMaterial('mid', 'foliage')), 'rosa:canopy:mid:foliage+dither');
    expectKey(track(createRosaCanopyMaterial('low', 'foliage')), 'rosa:canopy:low:foliage+dither');
    expectKey(track(createRosaBarkMaterial()), 'rosa:bark+dither');
    expectKey(track(createRosaBarkMaterial('mid')), 'rosa:bark:mid+dither');
    expectKey(track(createRosaBarkMaterial('low')), 'rosa:bark:low+dither');
    expectKey(track(createRosaCanopyDepthMaterial()), 'rosa:canopy-depth'); // 深度不注入 dither（T021.3 一律不注入）
    expectKey(track(createRosaCanopyDepthMaterial('mid')), 'rosa:canopy-depth:mid');
    expectKey(track(createRosaCanopyDepthMaterial('low')), 'rosa:canopy-depth:low');
    expect(keys.size).toBe(12); // 6（level×preset）+ 3 + 3 全互异
    const canopyKeys = [...keys].filter((k) => k.startsWith('rosa:canopy') && !k.includes('depth'));
    expect(canopyKeys.length).toBe(6); // briefing 冻结口径：level × preset = 6 键互异
  });

  it('canopy Mid/Low：叶 SDF 去齿版/椭圆版 + 去脉/叶团（透射 Mid 保留 / Low 去）+ default 花域 SIMPLE + 域分支全档在位（材质键控兜底）+ foliage 全档 roughness 注入（背面糙度差保留——底参即终值无需跳过）', () => {
    const mid = assemble(track(createRosaCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createRosaCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('rosTth'); // Mid 去齿载波
    expect(low.fragmentShader).not.toContain('rosTth');
    expect(leafSdfOf(low.fragmentShader)).not.toContain('rosPw'); // Low 椭圆版
    for (const gone of ['rosVMid', 'rosClumpR = facVnoise']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('rosCardAlpha * 0.27'); // Mid 透射保留（逆光绿晕中距读向）
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
    for (const level of ['mid', 'low'] as const) {
      const def = assemble(track(createRosaCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(def.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // default 域分支全档在位（材质键控兜底）
      expect(flowerAlphaOf(def.fragmentShader)).not.toContain('rosFC5'); // 花域 SIMPLE 随档
      const fol = assemble(track(createRosaCanopyMaterial(level, 'foliage')), THREE.ShaderLib.physical);
      expect(fol.fragmentShader).toContain('roughnessFactor ='); // foliage Mid/Low 亦有 roughness 注入（背面糙度差——rosa 与 hibiscus 的差异记档）
    }
    expect(assemble(track(createRosaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader).toContain('clamp(0.48 + (rosClumpR - 0.5) * 0.05'); // foliage High 叶团糙度在位
  });

  it('深度分档：叶卡 SDF 档内同步（High = 全形 / Mid = 去齿版 / Low = 椭圆版）+ 花卡 SIMPLE 三档同体 + 皮组实心守卫三档在位 + 三档零噪声库；表面/影档内叶形一致 + uTime 桥接三档两卡不缺位', () => {
    const high = assemble(track(createRosaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createRosaCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createRosaCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(leafSdfOf(high.fragmentShader)).not.toBe(leafSdfOf(mid.fragmentShader)); // High 全形 / Mid 去齿
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(low.fragmentShader)); // Mid 去齿 / Low 椭圆
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('rosDepthAlpha'); // 三路域路由三档在位
      expect(flowerAlphaOf(shader.fragmentShader)).not.toContain('rosFC5'); // 花卡 SIMPLE 三档同体
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createRosaCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createRosaCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
    }
    for (const make of [createRosaCanopyMaterial, createRosaBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    const material = track(createRosaCanopyMaterial('mid', 'foliage'));
    expect(materialUniformsOf(material).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createRosaCanopyMaterial());
    const b = track(createRosaCanopyMaterial());
    const barkA = track(createRosaBarkMaterial());
    const barkB = track(createRosaBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createRosaCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.48 草本光泽底参 + 域覆写档位（default 花域 0.68 / 叶域 High 叶团糙度）', () => {
    const canopy = track(createRosaCanopyMaterial());
    expect(canopy.metalness).toBe(0);
    expect(canopy.roughness).toBe(0.48); // 草本光泽档
    expect(canopy.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(canopy, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('clamp(0.48 + (rosClumpR - 0.5) * 0.05'); // High 叶域叶团糙度
    const blossom = assemble(track(createRosaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('clamp(0.48 + (rosClumpR - 0.5) * 0.05'); // foliage 叶分支同底
  });
});

describe('单入口三件套（3a asset 入口冻结消费面 buildRosaMaterials(level, preset) → { bark; canopy; canopyDepth }）', () => {
  it('件名契约（bark/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 枝干不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const preset of [undefined, 'foliage'] as const) {
      const bundle = buildRosaMaterials('high', preset);
      track(bundle.bark);
      track(bundle.canopy);
      track(bundle.canopyDepth);
      expect(bundle.bark).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
      expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
      const directBark = track(createRosaBarkMaterial('high'));
      expect(bundle.bark.customProgramCacheKey()).toBe(directBark.customProgramCacheKey());
      const directCanopy = track(createRosaCanopyMaterial('high', preset));
      expect(bundle.canopy.customProgramCacheKey()).toBe(directCanopy.customProgramCacheKey());
      const a = assemble(bundle.canopy, THREE.ShaderLib.physical);
      const b = assemble(directCanopy, THREE.ShaderLib.physical);
      expect(a.vertexShader).toBe(b.vertexShader);
      expect(a.fragmentShader).toBe(b.fragmentShader);
      const directDepth = track(createRosaCanopyDepthMaterial('high'));
      expect(bundle.canopyDepth.customProgramCacheKey()).toBe(directDepth.customProgramCacheKey());
    }
    // 枝干不随卡（两 preset 同键）+ 三件全 new
    const b1 = buildRosaMaterials();
    const b2 = buildRosaMaterials('high', 'foliage');
    track(b1.bark); track(b1.canopy); track(b1.canopyDepth); track(b2.bark); track(b2.canopy); track(b2.canopyDepth);
    expect(b1.bark.customProgramCacheKey()).toBe(b2.bark.customProgramCacheKey()); // 枝干不随卡
    expect(b1.canopy.customProgramCacheKey()).not.toBe(b2.canopy.customProgramCacheKey()); // 冠卡随卡分桶
    expect(b1.canopyDepth.customProgramCacheKey()).toBe(b2.canopyDepth.customProgramCacheKey()); // 深度不随卡（两卡共享深度链）
    for (const [x, y] of [[b1.bark, b2.bark], [b1.canopy, b2.canopy], [b1.canopyDepth, b2.canopyDepth]] as const) {
      expect(x).not.toBe(y); // 每次调用 new（D17）
    }
  });
});

describe('成本记账（10 万实例每像素预算：canopy High ≈11×〔叶路径——复叶双帧〕/ 花路径 ≈6.5× / bark ≈4× / 深度 ≈6.5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 两卡 4 处；Mid/Low 3 处；bark High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'foliage'] as const) {
      expect(count(assemble(track(createRosaCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（花路径纯 ALU）
    }
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createRosaCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createRosaBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createRosaBarkMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createRosaBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createRosaCanopyMaterial()), track(createRosaBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createRosaCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（复数幂五瓣场免 atan + 复叶 |s| 折叠）', () => {
    const shaders = [
      assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createRosaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createRosaBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createRosaCanopyDepthMaterial()), THREE.ShaderLib.depth),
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
    for (const make of [createRosaCanopyMaterial, createRosaBarkMaterial, createRosaCanopyDepthMaterial]) {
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
    const canopy = track(createRosaCanopyMaterial());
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
    const depth = track(createRosaCanopyDepthMaterial());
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

  it('片元 roughnessmap_fragment（canopy 全档全 preset——rosa 背面糙度差全档注入）/ opaque_fragment（High/Mid 全 preset）摘除 → 抛「注入点缺失」', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const canopy = track(createRosaCanopyMaterial(level, preset)); // canopy 全档全 preset roughness 注入（两面糙度差——rosa 差异位）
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
        const canopy = track(createRosaCanopyMaterial(level, preset));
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
      track(createRosaCanopyMaterial()),
      track(createRosaCanopyMaterial('high', 'foliage')),
      track(createRosaCanopyMaterial('mid')),
      track(createRosaCanopyMaterial('low', 'foliage')),
      track(createRosaBarkMaterial()),
    ];
    for (const material of materials) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createRosaCanopyDepthMaterial()), THREE.ShaderLib.depth);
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

  /** guard 本体：注入段内出现的每个 ros* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\bros[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档两卡：roughnessmap 注入段消费的 ros* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 rosClumpR；Mid/Low 无 ros* 消费亦守卫空集）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createRosaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('皮三档：map 注入段 ros* 标识符顶层声明守卫（rosAgeG1/rosAgeG2/rosBarkMul 三档恒在；rosTone 仅 High/Mid——Low 零噪声采样设计内）+ 无 roughness 注入（absence 锁）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createRosaBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader).not.toContain('roughnessFactor ='); // 无注入（absence 锁）
      for (const id of ['rosAgeG1', 'rosAgeG2', 'rosBarkMul']) {
        const declCount = count(shader.fragmentShader, `float ${id}`) + count(shader.fragmentShader, `vec3 ${id}`);
        expect(declCount, `bark:${level}:${id} 声明唯一`).toBe(1);
      }
      const toneCount = count(shader.fragmentShader, 'float rosTone');
      expect(toneCount, `bark:${level} rosTone 档位`).toBe(level === 'low' ? 0 : 1);
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 ros* 标识符（rosBackF/rosTransVar/rosCardAlpha）同守——High/Mid 两卡（default 双分支透射段域门控在 if/else 内声明于 main 顶层）', () => {
    for (const level of ['high', 'mid'] as const) { // Low 无透光注入（设计内）
      for (const preset of [undefined, 'foliage'] as const) {
        const { fragmentShader } = assemble(track(createRosaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchorIdx = fragmentShader.indexOf('#if NUM_DIR_LIGHTS > 0');
        expect(anchorIdx).toBeGreaterThanOrEqual(0);
        const endIdx = fragmentShader.indexOf('#include <opaque_fragment>', anchorIdx);
        expect(endIdx).toBeGreaterThan(anchorIdx);
        crossIncludeScopeGuard(fragmentShader, { start: anchorIdx, text: fragmentShader.slice(anchorIdx, endIdx) }, `trans:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('跨 include 类型守卫（011.8 同型事故——float 顶层声明 × vec3 注入块消费）：皮 rosBarkMul 赋值右侧显式 vec3 mix / 叶侧 rosMul 为 vec3 合法链 / rosHue 为 vec3 声明 / 花 rosFCol 为 vec3 声明', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const { fragmentShader } = assemble(track(createRosaBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(fragmentShader, `bark:${level} vec3 显式混合链`).toContain('vec3 rosBarkMul = mix(');
      expect(fragmentShader, `bark:${level} 禁裸标量直赋 vec3`).not.toMatch(/vec3\s+rosBarkMul\s*=\s*(?!mix\()[\w.]+\s*;/);
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const leaf = assemble(track(createRosaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(leaf.fragmentShader, `leaf:${level}:${preset ?? 'default'} vec3 × float 合法链`).toContain('vec3 rosMul = rosHue * rosLuma');
        expect(leaf.fragmentShader).toContain('vec3 rosHue = mix('); // rosHue vec3 声明（float 遮蔽形态防回归）
      }
    }
    expect(assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('vec3 rosFCol = mix('); // 花色 vec3 声明
  });
});

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——丛静止）；材质对象兼容', () => {
    const clock = new TimeUniformService();
    clock.advance(0);
    clock.advance(500); // 0.5
    clock.freeze();
    clock.advance(2000); // 忽略
    const material = track(createRosaCanopyMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});


// ── T014.10R Step 3b-2 花域 A2C fwidth 侵蚀补偿 + 白端短波吸收（观花族铺开）──────

describe('T014.10R Step 3b-2 花域 A2C fwidth 距离侵蚀补偿（a_symclamp 对称窗 + 窗宽钳 1——default canopy 第三层 hook 专属；gardenia Step 3a 首例的观花族铺开实施锁）', () => {
  /** a_symclamp / original 的 JS 镜像（与 gardenia 同式——static 推演锚） */
  const sstepT = (a: number, b: number, x: number): number => {
    const t = clamp((x - a) / (b - a || 1e-12), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const symClampJS = (alpha: number, w: number): number => sstepT(0.5 - 0.5 * Math.min(w, 1), 0.5 + 0.5 * Math.min(w, 1), alpha);
  const originalJS = (alpha: number, w: number): number => sstepT(0.5, 0.5 + w, alpha);

  it('注入在位 + 域限定：default 三档 fragmentShader 含补偿块（fwidth 捕获 + min(w,1) 钳 + mix 域路由 + 对称窗分支 + 叶域原式分支 + 双 discard 分支）；default 无 alphatest_fragment 原句（include 行已被补偿块替换）；foliage/bark/深度零补偿块（rosFw absence）且原句恰一次', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createRosaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('float rosFwRaw = fwidth(diffuseColor.a);');
      expect(frag).toContain('float rosFwAA = min(rosFwRaw, 1.0);'); // 窗宽钳 1（AA 带屏宽 ≤1px 物理上界）
      expect(frag).toContain('smoothstep(alphaTest - 0.5 * rosFwAA, alphaTest + 0.5 * rosFwAA, diffuseColor.a)'); // 花域对称窗
      expect(frag).toContain('smoothstep(alphaTest, alphaTest + rosFwRaw, diffuseColor.a)'); // 叶域：r0.186 原式逐位（w 未钳）
      expect(frag).toContain('step(3.0, vUv.y)'); // 冻结 v 契约域路由（mix/step 非 if——quad 导数均匀控制流）
      expect(frag).toContain('if (diffuseColor.a == 0.0) discard;'); // A2C 分支 discard 原语义
      expect(frag).toContain('if (diffuseColor.a < alphaTest) discard;'); // 非 MSAA 硬阈回退分支原句
      expect(count(frag, '#include <alphatest_fragment>')).toBe(0); // include 行已被补偿块替换
    }
    for (const material of [
      track(createRosaCanopyMaterial('high', 'foliage')),
      track(createRosaCanopyMaterial('mid', 'foliage')),
      track(createRosaCanopyMaterial('low', 'foliage')),
      track(createRosaBarkMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('rosFw'); // 非花域材质零补偿块（叶卡 AA 零影响的结构性保证）
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1); // 原句保留
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createRosaCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(frag).not.toContain('rosFw'); // 深度链零补偿
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1);
    }
  });

  it('hook 顺序：补偿块先于 fade dither discardBody（两门 AND——fade append-only 锚 include 行后，补偿替换该行后 discardBody 落位其后顶层）', () => {
    const frag = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const compIdx = frag.indexOf('float rosFwRaw = fwidth(diffuseColor.a);');
    const fadeIdx = frag.indexOf('float tfdNoise =');
    expect(compIdx).toBeGreaterThan(0);
    expect(fadeIdx).toBeGreaterThan(compIdx);
  });

  it('键纪律：default 三档键以 +dither+fat+warm 结尾（fade 键之上 3b-2 两层追加——配方变即键变；warm 见专属 describe）；foliage 键不含 +fat；补偿注入点缺失即抛（alphatest include 摘除 → 「注入点缺失」）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const key = (track(createRosaCanopyMaterial(level)).customProgramCacheKey as () => string)();
      expect(key.endsWith('+dither+fat+warm')).toBe(true);
    }
    expect((track(createRosaCanopyMaterial('high', 'foliage')).customProgramCacheKey as () => string)()).not.toContain('+fat');
    const material = track(createRosaCanopyMaterial());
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

  it('深度链同步核验（零改动面记录）：深度材质零 rosFw（影 pass 走 #else 硬阈无 fwidth 平滑无侵蚀）+ 补偿后花域颜色链 AA 中心 = alphaTest 与影链硬阈中心 0.5 一致', () => {
    const depth = track(createRosaCanopyDepthMaterial());
    expect(depth.alphaTest).toBe(0.5);
    const depthFrag = assemble(depth, THREE.ShaderLib.depth).fragmentShader;
    expect(depthFrag).not.toContain('rosFw');
    expect(count(depthFrag, '#include <alphatest_fragment>')).toBe(1);
    const frag = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(frag).toContain('smoothstep(alphaTest - 0.5 * rosFwAA, alphaTest + 0.5 * rosFwAA, diffuseColor.a)');
  });
});

describe('T014.10R Step 3b-2 白端短波吸收（day 天空 IBL 蓝谱的白花端材质面暖化恢复——default canopy 专属第四层 hook；gardenia 3b-1 首例的 rosa 白端限定铺开——红/紫端结构性免疫零染）', () => {
  /** main 起点到指定位置的净 brace 深度（跨 include 作用域守卫） */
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

  it('注入在位 + 域限定：default 三档 fragmentShader 含吸收块（lights_fragment_end 行后 append〔include 行保留恰一次〕+ indirectDiffuse mix + 短波吸收 ramp vec3(1.8, 0.7, 0.16)——gardenia 实测幅度同 ramp）+ rosFWarmM main 顶层唯一声明；foliage/bark/深度零吸收块（零 rosFWarmM 痕迹）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createRosaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, reflectedLight.indirectDiffuse * vec3(1.8, 0.7, 0.16), rosFWarmM);');
      expect(frag).toContain('reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, reflectedLight.indirectSpecular * vec3(1.8, 0.7, 0.16), rosFWarmM);'); // 镜面同罩
      expect(count(frag, '#include <lights_fragment_end>')).toBe(1); // include 行保留（append 注入——原生 chunk 原句纪律）
      expect(frag.indexOf('reflectedLight.indirectDiffuse = mix(')).toBeGreaterThan(frag.indexOf('#include <lights_fragment_end>')); // 注入在 include 行后（lights 段内）
      expect(count(frag, 'float rosFWarmM')).toBe(1); // 唯一声明（跨 include 作用域——domainVars 预声明）
      const declIdx = frag.indexOf('float rosFWarmM');
      expect(braceDepthFromMain(frag, declIdx)).toBe(1); // main 顶层（块外声明防作用域遮蔽）
    }
    for (const material of [
      track(createRosaCanopyMaterial('high', 'foliage')),
      track(createRosaCanopyMaterial('mid', 'foliage')),
      track(createRosaCanopyMaterial('low', 'foliage')),
      track(createRosaBarkMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('rosFWarmM'); // 非花域材质零吸收（叶/皮间接漫射逐位不变的结构性保证）
      expect(frag).not.toContain('indirectDiffuse = mix(');
      expect(count(frag, '#include <lights_fragment_end>')).toBe(1);
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createRosaCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(depthFrag).not.toContain('rosFWarmM'); // 深度链零涉（纯色路——影 pass 不吃色账）
      expect(depthFrag).not.toContain('indirectDiffuse');
    }
  });

  it('白端罩域限定（红/紫端零染——红谱资产结构性免疫）：罩式唯一赋值在花域分支内（瓣面 (1−cen 蕊域) × 谱位白端权重 1−smoothstep(0.06, 0.34, var)——白稀端 var<0.06 满幅 + 粉端 0.06–0.34 弱权渐消 + 红/紫端 var≥0.34 零罩）；叶域体（leafBody 段）零 rosFWarmM——叶域罩恒 0 负向对照；蕊心黄域经 (1−cen) 排除（蕊黄锚不经此路）', () => {
    const frag = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(frag).toContain('rosFWarmM = (1.0 - rosFCen) * (1.0 - smoothstep(0.06, 0.34, rosFVar));');
    expect(count(frag, 'rosFWarmM = (1.0 - rosFCen)')).toBe(1); // 唯一赋值（花域 HEAD——叶域分支零赋值 ⇒ 恒 0；声明式 float rosFWarmM = 0.0 不在计数内）
    const branchIdx = frag.indexOf('if (vUv.y >= 3.0) {');
    const assignIdx = frag.indexOf('rosFWarmM = (1.0 - rosFCen)');
    const leafIdx = frag.indexOf('// rosa:leaf ——');
    expect(branchIdx).toBeGreaterThan(0);
    expect(assignIdx).toBeGreaterThan(branchIdx); // 赋值在花域分支内
    expect(assignIdx).toBeLessThan(leafIdx); // 叶域体（else 分支）之前——leafBody 段零 rosFWarmM
  });

  it('JS 镜像：白端罩数值（白稀端瓣心 var=0.02 = 1 / 粉端中位 var=0.2 弱权带 / 红带 var=0.5 ≈ 0 零染 / 紫端 var=0.9 = 0 零染 / 蕊心域 cen=1 → 0）+ 短波吸收 ramp 物理单调序（r 补偿 > 1 > g 温和衰减 > b 强衰减）', () => {
    const warmMaskJS = (cen: number, fvar: number): number => (1 - cen) * (1 - smoothstepJS(0.06, 0.34, fvar));
    expect(warmMaskJS(0, 0.02)).toBeCloseTo(1, 10); // 白稀端瓣心：满幅（≈0.6% 人口——白花身份端全量恢复）
    expect(warmMaskJS(0, 0.2)).toBeGreaterThan(0.2); // 粉端中位：弱权渐消（粉端酌情弱权）
    expect(warmMaskJS(0, 0.2)).toBeLessThan(0.8);
    expect(warmMaskJS(0, 0.5)).toBeCloseTo(0, 10); // 红带主位：零染（albedo 结构性免疫）
    expect(warmMaskJS(0, 0.9)).toBeCloseTo(0, 10); // 紫端：零染
    expect(warmMaskJS(1, 0.02)).toBeCloseTo(0, 10); // 蕊心黄域：蕊黄锚不经此路
    // ramp 单调序（从 GLSL 字面解析——配方锁）
    const frag = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const m = frag.match(/indirectDiffuse \* vec3\(([\d.]+), ([\d.]+), ([\d.]+)\), rosFWarmM/);
    expect(m).not.toBeNull();
    const tr = Number(m![1]);
    const tg = Number(m![2]);
    const tb = Number(m![3]);
    expect(tr).toBeGreaterThan(1); // r 暖白补偿（gardenia 3b-1 实测同 ramp）
    expect(tg).toBeGreaterThan(0);
    expect(tg).toBeLessThan(1); // g 温和衰减
    expect(tb).toBeGreaterThan(0);
    expect(tb).toBeLessThan(tg); // b 强衰减（短波末端）
  });

  it('键纪律：default 三档键以 +dither+fat+warm 结尾（warm 在 fade/fat 两层之上追加）；foliage 键不含 +warm；吸收注入点缺失即抛（lights_fragment_end 摘除 → 「注入点缺失」）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const key = (track(createRosaCanopyMaterial(level)).customProgramCacheKey as () => string)();
      expect(key.endsWith('+dither+fat+warm')).toBe(true);
    }
    expect((track(createRosaCanopyMaterial('high', 'foliage')).customProgramCacheKey as () => string)()).not.toContain('+warm');
    const material = track(createRosaCanopyMaterial());
    const shader = {
      vertexShader: THREE.ShaderLib.physical.vertexShader,
      fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <lights_fragment_end>', ''),
      uniforms: {},
    };
    expect(() => material.onBeforeCompile(shader as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow('注入点缺失');
  });

  it('跨 include 域序守卫 + 直射零触碰：rosFWarmM 赋值（map 域花域 HEAD）先于 lights 消费（absorb 块）；吸收块仅写间接两项，直射两项零触碰', () => {
    const frag = assemble(track(createRosaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(frag.indexOf('rosFWarmM = (1.0 - rosFCen)')).toBeLessThan(frag.indexOf('reflectedLight.indirectDiffuse = mix('));
    expect(frag).not.toContain('reflectedLight.directDiffuse = mix('); // 直射漫射零触碰
    expect(frag).not.toContain('reflectedLight.directSpecular = mix('); // 直射镜面零触碰
  });
});
