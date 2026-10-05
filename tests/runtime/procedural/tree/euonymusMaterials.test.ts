/**
 * tests/runtime/procedural/tree/euonymusMaterials.test.ts —— 冬青卫矛叶簇卡（对生
 * 叶对列）/ 枝干 / 叶簇卡影深度材质测试（T014.1 Step 3b，对称 osmanthusMaterials
 * .test.ts 范式：真实 THREE.ShaderLib 源组装，静态字符串断言 + SDF 数值锚 JS 镜像，
 * 零 WebGL；build()/资产入口归并行几何 agent 的资产测试，此处不覆盖）。
 *
 * **与 osmanthus 测试的结构差异记档**：①**灌木族首材质实例**（单卡型四卡路由——
 * 无花簇卡，[0,6) 域 = 叶簇卡本域 / [6,7) = 皮组枝龄编码域，**深度域路由反向**
 * v<6.0 叶卡）；②叶 SDF = **对生叶对列簇卡**（**横向域 = 卡内 s = u−0.5 +
 * 逐卡 hash 源 aLeafRand——2026-10-05 中断恢复轮改版〔原 euoSpread 绝对世界
 * 投影 + uv.x 相位通道删除：非周期对生图案 + 无折叠绝对消费 = 裸枝灾难根因，
 * 主代理像素 + CDP 定位〕**；|s| 折算镜像折叠 = 两叶严格对生
 * 〔fraxinus 对生严格变体纪律〕——JS 镜像锁零差）+ **倒卵-椭圆钝圆先端 apex 0.62
 * 库内首例**（v 0.92 满宽 42–51% vs 渐尖谱 16%——JS 差分断言）+ 阔楔-圆基过渡带
 * 基指数 0.86–0.66 + **crenulate 弱载波 34.56 ≈ 2π·5.5 比例幅**（族齿载波不串种
 * 断言含 tree3a 裂对 31.42）；③**卡内径向缘带双变体卡首例**（aurea broad
 * 0.58–0.70+0.24 / albo 很狭 0.74–0.80+0.14——JS 带面积比断言）；④**clipped 修剪
 * 态材质首例**（同 SDF + 表面处理差异：变奏中心阻尼 ×0.5 + 叶团对比减半 + 逐卡
 * facet 光泽差——非色差断言）；⑤皮 = **枝龄 v 域门控首例**（6.42/6.58 阈值——
 * 不立皮语言号记档 + 微四棱 u 域载波 High）；⑥风动 = 灌木缩档（摆幅 0.020 <
 * 乔木 0.035 档断言）+ 树高锚 1.10m **profile slot-0 heightDomain 同源直读**断言
 * + 快颤两档经 aLeafRand 分档（恢复轮 hash 源迁移——uv.u 回归卡内横向坐标）；⑦色锚六值单源（枝干两值 profile stemMaterial DAG
 * 恒等 + 深绿独立取值 vs osmanthus #38683a 同绿对教训断言）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 + 花括号
 * 配平 + 免 atan/零循环/零纹理）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：灌木缩档整丛摆 + 快颤两档（aLeafRand 分档 17–25 / 12–17
 *   rad/s × ≤3.2/≤4.6mm——恢复轮 hash 源迁移）+ 树高锚 1.10m ↔ profile slot-0
 *   域中值同步；
 * - 叶簇卡 SDF 与深度：v 域路由（叶卡 [0,6) 原始坐标 / 皮 [6,7) 枝龄域——**深度
 *   反向分支 v<6.0**）+ **横向域 = 卡内 s = u−0.5（osmanthus/yedoensis 叶卡族
 *   契约）+ euoSpread 绝对投影删除断言** + 深度双守卫 + 单一来源逐字相等 + SDF
 *   跨四 preset 恒同 + 透射 NUM_DIR_LIGHTS 守卫；
 * - 叶 SDF：对生镜像零差 + 钝圆先端差分 + crenulate 上半部差分（同叶对照）+
 *   齿载波不串种 + 侧脉弱表达 + 卡窗统计锚（对数恒 3 / 填充带 / 包络外裁穿）；
 * - 变体卡：径向缘带径向分布（aurea > albo 面积比）+ 缘带色锚 GLSL 字面量 +
 *   clipped 表面处理差异断言；
 * - 色锚六值单源（冻结字面 + materials↔profile 枝干两键双源恒等 + 轴值断言）；
 * - 皮：不立号 absence（皮孔/剥落/苔藓/沟脊语不进）+ 枝龄门控 + 微四棱档位；
 * - 四卡 preset 路由（未知 id 回退 default）+ 18 键互异（canopy 12 = level×preset
 *   + bark 3 + depth 3）+ 分档实装（SDF 两变体 / 深度档内同步）；
 * - program 键纪律与工厂所有权（D17）；单入口三件套等价；成本记账；注入点缺失
 *   即抛；结构完整性；跨 include 作用域 + vec/float 维度守卫。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../src/runtime/services/TimeUniformService';
import {
  buildEuonymusMaterials,
  createEuonymusBarkMaterial,
  createEuonymusCanopyDepthMaterial,
  createEuonymusCanopyMaterial,
  EUONYMUS_ALBO_MARGIN_COLOR,
  EUONYMUS_AUREA_MARGIN_COLOR,
  EUONYMUS_CARD_WIDTH_LENGTH_RATIO,
  EUONYMUS_CLIPPED_LEAF_COLOR,
  EUONYMUS_LEAF_CARD_COLOR,
  EUONYMUS_OLD_STEM_COLOR,
  EUONYMUS_PRESET_COLOR_ANCHORS,
  EUONYMUS_TWIG_COLOR,
} from '../../../../src/runtime/procedural/tree/euonymus/euonymusMaterials';
// 冻结接口对账镜像（卡宽域/枝干色/树高锚从 profile 单源 import：测试与材质同式
// 派生 + materials↔profile 逐位恒等断言，单侧改值即红——micromalus/osmanthus 同法）
import { EUONYMUS_SLOT0_PROFILE } from '../../../../src/runtime/procedural/tree/euonymus/euonymusShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 euoLeafAlpha 函数全文（叶 SDF 单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float euoLeafAlpha(vec2 euoUv, float euoR');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应——含对生镜像折叠）──────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式：ASP = 1/0.85；恢复轮删 CARD_W_MID——横向域回归卡内坐标无世界归一分母） */
const CARD_ASP = 1 / EUONYMUS_CARD_WIDTH_LENGTH_RATIO;

/** GLSL float 字面量复算（与材质侧同式——五位有效截断） */
const fmtT = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};
const v3T = (hex: number): string => {
  const c = new THREE.Color(hex);
  return `vec3(${fmtT(c.r)}, ${fmtT(c.g)}, ${fmtT(c.b)})`;
};

/** 对生叶对列 SDF JS 镜像（与 EUO_LEAF_SDF 逐式对应——**恢复轮改版**：r = aLeafRand
 *  逐卡常值 [0,1)（hash 源迁移——原 uv.x 相位通道删除）；s = 卡内横向坐标 uv.x−0.5
 *  〔域 [−0.5,+0.5]——osmanthus/yedoensis 叶卡族契约〕；withTooth = 同叶去齿对照开关） */
function euoLeafAlphaJS(r: number, t: number, s: number, withTooth = true): { a: number; lw: number; h: number; present: boolean } {
  const sig = 0.28 + 0.06 * fract(r * 9.1 + 0.27); // 对距（对生节间——逐卡常数，hash 源 = aLeafRand）
  const t0 = fract(r * 5.13) * sig;
  const k = Math.floor((t - t0) / sig + 0.5);
  const tk = k * sig + t0;
  const h = fract(Math.sin(k * 297.3 + 23.1 + r * 9.1) * 43758.5453); // 逐节 hash（aLeafRand 通道）
  const present = fract(h * 7.1) >= 0.04; // 96% 节位有对
  const axW = 0.024 + 0.008 * fract(r * 7.17);
  const axE = axW - Math.abs(s);
  const lean = 0.45 + 0.40 * fract(h * 3.17);
  const LL = 0.34 + 0.08 * fract(h * 5.31);
  const asp = 1.50 + 0.55 * fract(h * 4.71);
  const hw = LL / (2 * asp);
  const pw = mix(1.00, 1.40, fract(h * 6.13));
  const eb = mix(0.86, 0.66, fract(h * 8.31));
  const dx = Math.abs(s); // |s| 对生镜像折叠（进 +叶帧——−叶为其镜像）
  const dy = (t - tk) * CARD_ASP;
  const ca = Math.cos(lean);
  const sa = Math.sin(lean);
  const xp = dx * ca + dy * sa; // 沿叶轴
  const yp = Math.abs(-dx * sa + dy * ca); // 横叶轴
  const v = clamp(xp / LL, 0.001, 0.999);
  const env = hw * Math.pow(Math.sin(Math.PI * Math.pow(v, pw)), mix(eb, 0.62, smoothstepJS(0.30, 0.94, v)));
  const tooth = Math.pow(0.5 + 0.5 * Math.cos(v * 34.56 - fract(h * 2.13) * 6.28), 1.6);
  const gate = smoothstepJS(0.50, 0.60, v) * (1 - smoothstepJS(0.90, 0.97, v));
  const serr = withTooth ? (tooth - 0.5) * hw * 0.36 * gate : 0;
  const edge = present ? env + serr - yp : -1;
  const lw = present ? clamp(yp / Math.max(hw, 0.0001), 0, 1.5) : 0;
  return { a: clamp(Math.max(axE, edge) / 0.016 + 0.5, 0, 1), lw, h, present };
}

/** 对生对数 JS 镜像（t∈[0,1) 窗内存在对数——hash 源 aLeafRand） */
function pairCountJS(r: number): number {
  const sig = 0.28 + 0.06 * fract(r * 9.1 + 0.27);
  const t0 = fract(r * 5.13) * sig;
  let n = 0;
  for (let k = -1; k <= 5; k++) {
    const tk = k * sig + t0;
    if (tk < 0 || tk >= 1) continue;
    const h = fract(Math.sin(k * 297.3 + 23.1 + r * 9.1) * 43758.5453);
    if (fract(h * 7.1) >= 0.04) n += 1;
  }
  return n;
}

/** 缘带面积比 JS 镜像（aurea/albo 带内叶材占比——径向分布差分） */
function bandAreaRatioJS(thrBase: number, thrSpan: number, width: number): number {
  let band = 0;
  let tot = 0;
  for (let i = 0; i < 160; i++) {
    for (let j = 0; j < 160; j++) {
      const s = -0.5 + (i + 0.5) / 160;
      const t = 0.005 + j / 160;
      const r = euoLeafAlphaJS(0.37, t, s);
      if (r.a >= 0.5) {
        tot++;
        const thr = thrBase + thrSpan * fract(r.h * 7.71);
        if (smoothstepJS(thr, thr + width, r.lw) > 0.5) band++;
      }
    }
  }
  return band / tot;
}

/** 包络半宽比（v 处半宽/极值——钝圆先端差分） */
const envFullnessJS = (v: number, pw: number, eb: number): number =>
  Math.pow(Math.sin(Math.PI * Math.pow(v, pw)), mix(eb, 0.62, smoothstepJS(0.30, 0.94, v)));

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（四卡）/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createEuonymusCanopyMaterial()),
      track(createEuonymusCanopyMaterial('high', 'clipped')),
      track(createEuonymusCanopyMaterial('high', 'aurea')),
      track(createEuonymusCanopyMaterial('high', 'albo')),
      track(createEuonymusBarkMaterial()),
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
    const canopy = track(createEuonymusCanopyMaterial());
    const bark = track(createEuonymusBarkMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；灌木缩档整丛摆 + 快颤两档经 aLeafRand 分档——恢复轮 hash 源迁移）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const canopy = assemble(track(createEuonymusCanopyMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 117.419'); // 整丛摆个体相位 hash（常数 117.419——与实现 343 行逐字一致，防笔误双保险）
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 92.317'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('灌木缩档整丛摆（摆幅 0.020 < 乔木 0.035 档——低矮丛生根域短杠杆；频率 1.35 小体量微快）+ 树高锚 1.10m 同源（×0.90909）↔ profile slot-0 heightDomain 域中值同步', () => {
    const canopy = assemble(track(createEuonymusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('euoWindH * euoWindH * 0.020 * sin(uTime * 1.35'); // 摆幅 0.020 缩档 / 频率 1.35
    expect(canopy.vertexShader).toContain(`position.y * ${fmtT(1 / 1.1)}`); // /1.10m 同源锚
    expect(0.02).toBeLessThan(0.035); // < osmanthus/micromalus 乔木档（灌木缩档断言）
    expect(0.02).toBeLessThan(0.042); // < yedoensis 档
    expect(fmtT(1 / 1.1)).toBe('0.90909'); // 锚倒数五位截断
    expect(1 / 1.1).toBeCloseTo(0.90909, 4);
    // profile slot-0 域中值对账（锚同步轮直读涌现值——域中值 = 照片双读 1–1.2m 中位）
    const domainMid = EUONYMUS_SLOT0_PROFILE.heightDomain[0] + EUONYMUS_SLOT0_PROFILE.heightDomain[1] / 2;
    expect(domainMid).toBeCloseTo(1.1, 6); // 锚 1.10m 漂移检测锁（单侧改域即红）
  });

  it('卡级快颤两档（**逐卡 hash 分档**——单卡型无花/叶卡域开关位，两档经 aLeafRand 承载〔恢复轮迁移——uv.u 回归卡内空间坐标〕）：高频低幅 17–25 rad/s × ≤3.2mm / 中频中幅 12–17 rad/s × ≤4.6mm；aBend 权重（卡根≈0 尖大——3a 卡组契约实值）', () => {
    const canopy = assemble(track(createEuonymusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float euoTier = step(0.46, fract(aLeafRand * 7.31 + 0.17));'); // aLeafRand 源两档选择（恢复轮迁移）
    expect(canopy.vertexShader).not.toContain('fract(uv.x * 7.31'); // uv.x 相位通道零残留（uv.u = 空间坐标不承载逐卡常数）
    expect(canopy.vertexShader).toContain('float euoFlutterAmp = mix(0.0032, 0.0046, euoTier);'); // 幅值两档
    expect(canopy.vertexShader).toContain('mix(17.0 + 8.0 * euoFlutterPhase, 12.0 + 5.0 * euoFlutterPhase, euoTier)'); // 频率两档 17–25 / 12–17
    expect(canopy.vertexShader).toContain('float euoFlutter = aBend * euoFlutterAmp * sin(uTime * euoFlutterW'); // aBend 权重
    expect(0.0032).toBeLessThan(0.0046); // 高频低幅 < 中频中幅
    expect(17.0).toBeGreaterThan(12.0); // 档序（高频档下限 > 中频档下限）
    expect(25.0).toBeGreaterThan(17.0); // 高频档上限
  });

  it('整丛摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createEuonymusCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createEuonymusBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'euoWindH * euoWindH * 0.020 * sin(uTime * 1.35';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档四卡同源：canopy 四卡 + bark 各自三档顶点 GLSL 与 High 逐字一致；四卡共享风核（档间/卡间风相位一致 = 身份一致）', () => {
    const defaultHigh = assemble(track(createEuonymusCanopyMaterial()), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createEuonymusBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      for (const preset of ['clipped', 'aurea', 'albo'] as const) {
        expect(assemble(track(createEuonymusCanopyMaterial(level, preset)), THREE.ShaderLib.physical).vertexShader)
          .toBe(assemble(track(createEuonymusCanopyMaterial('high', preset)), THREE.ShaderLib.physical).vertexShader);
      }
      expect(assemble(track(createEuonymusCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(defaultHigh.vertexShader);
      expect(assemble(track(createEuonymusBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    // 四卡风核逐字同源（四卡顶点 GLSL 全文一致——恢复轮后 vCardNrm 重建链已删、四卡恒同构）
    const clippedHigh = assemble(track(createEuonymusCanopyMaterial('high', 'clipped')), THREE.ShaderLib.physical);
    const aureaHigh = assemble(track(createEuonymusCanopyMaterial('high', 'aurea')), THREE.ShaderLib.physical);
    const alboHigh = assemble(track(createEuonymusCanopyMaterial('high', 'albo')), THREE.ShaderLib.physical);
    expect(clippedHigh.vertexShader).toBe(defaultHigh.vertexShader);
    expect(aureaHigh.vertexShader).toBe(defaultHigh.vertexShader);
    expect(alboHigh.vertexShader).toBe(defaultHigh.vertexShader);
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createEuonymusCanopyMaterial()),
      track(createEuonymusCanopyMaterial('high', 'clipped')),
      track(createEuonymusCanopyMaterial('high', 'aurea')),
      track(createEuonymusCanopyMaterial('high', 'albo')),
      track(createEuonymusBarkMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

describe('叶簇卡 SDF 与深度材质（冻结 v 契约 + 深度同源——**域路由反向首例**：叶卡 [0,6) / 皮 [6,7)）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；皮 FrontSide 闭合实体；卡冻结比 0.85 导出', () => {
    const canopy = track(createEuonymusCanopyMaterial());
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createEuonymusBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
    expect(EUONYMUS_CARD_WIDTH_LENGTH_RATIO).toBe(0.85); // 冻结比（3a 对账位）
  });

  it('v 契约（叶簇卡原始坐标 + 皮组枝龄域）：SDF 直通 vUv.y（[0,6) 原始域——无 (v−6) 归一）+ 深度分支 **v < 6.0 = 叶卡**（vs osmanthus ≥6.0 叶域反向）+ **横向域 = 卡内坐标 s = u−0.5（osmanthus/yedoensis 叶卡族契约）+ 逐卡 hash 源 = vLeafRand（euoSpread 绝对投影删除——恢复轮）** + t×ASP 各向同性折算', () => {
    const canopy = assemble(track(createEuonymusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.fragmentShader).toContain('euoLeafAlpha(vUv, vLeafRand'); // 叶卡直通（u = 卡内横向坐标 / vLeafRand = 逐卡 hash 源）
    expect(canopy.fragmentShader).toContain('float euoS = euoUv.x - 0.5;'); // 卡内横向域（u−0.5 卡心居中——族契约同式）
    expect(canopy.fragmentShader).not.toContain('euoSpread'); // 绝对世界投影删除（非周期对生图案 + 无折叠绝对消费 = 灾难根因——恢复轮）
    expect(canopy.fragmentShader).not.toContain('euoPh'); // uv.x 相位通道迁移 aLeafRand（叶卡 uv.u 不承载逐卡常数）
    expect(canopy.fragmentShader).not.toContain('cross('); // 方案 A 横向重建残留为零
    expect(canopy.fragmentShader).not.toContain('(vUv.y - 6.0)'); // 无叶域归一（单卡型——v 即原始域）
    expect(canopy.fragmentShader).not.toContain('if (vUv.y >= 6.0)'); // 表面无域分支（canopy 材质只挂叶卡三角）
    const depth = assemble(track(createEuonymusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (euoUv.y < 6.0) {'); // 深度反向分支（叶卡域）
    expect(depth.fragmentShader).toContain('euoLeafAlpha(vec2(euoUv.x, euoUv.y), euoRand'); // 深度同 hash 源（rand 兼守卫——与表面 vLeafRand 同源）
    expect(canopy.fragmentShader).toContain(`(euoT - euoTk) * ${fmtT(CARD_ASP)}`); // t×ASP 各向同性折算（卡内横向域下的单位换算）
    expect(CARD_ASP).toBeCloseTo(1 / 0.85, 6); // 各向同性比（冻结比倒数）
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + 实心守卫（域 + rand 双守卫）+ vLeafRand 同名同值接线（SDF 逐卡 hash 源兼守卫）+ 重建链移除（恢复轮——vTreePos/vCardNrm 零残留）+ 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const material = track(createEuonymusCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBe(0.5);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('euoDepthAlpha(vUv, vLeafRand)'); // 域路由
    expect(shader.fragmentShader).toContain('float euoD = 1.0;'); // 守卫初值（X4000 口径——v≥6.0 皮组域 → 实心）
    expect(shader.fragmentShader).toContain('step(0.0001, euoRand)'); // rand 守卫（皮组 aLeafRand 恒 0——platanus 先例；与 v 域双保险）
    expect(shader.fragmentShader).toContain('varying float vLeafRand;'); // SDF 输入面 = 卡 uv + vLeafRand（表面/深度同名同值）
    expect(shader.fragmentShader).not.toContain('vTreePos'); // 重建链移除（恢复轮——横向域回归卡内坐标）
    expect(shader.fragmentShader).not.toContain('vCardNrm');
    expect(shader.vertexShader).toContain('vLeafRand = aLeafRand;');
    expect(shader.vertexShader).toContain('attribute float aLeafRand;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
  });

  it('单一来源：euoLeafAlpha 表面/深度函数全文逐字相等（High 钝齿版 / Mid·Low 简版）；**SDF 跨四 preset 逐字恒同**（变体卡结构同源的结构性锁）；Mid 表面 === 深度', () => {
    const defaultHigh = assemble(track(createEuonymusCanopyMaterial()), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createEuonymusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(leafSdfOf(defaultHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // High 同源
    const mid = assemble(track(createEuonymusCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const depthMid = assemble(track(createEuonymusCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdfOf(depthMid.fragmentShader)); // Mid 同源（简版）
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(defaultHigh.fragmentShader)); // 两变体互异（去齿载波）
    for (const preset of ['clipped', 'aurea', 'albo'] as const) {
      const shader = assemble(track(createEuonymusCanopyMaterial('high', preset)), THREE.ShaderLib.physical);
      expect(leafSdfOf(shader.fragmentShader)).toBe(leafSdfOf(defaultHigh.fragmentShader)); // 四卡 SDF 恒同（冻结接口——变体差异全在色层）
    }
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射 0.205 革质蜡亮弱端（值域链新低：euonymus < ligustrum 0.21 < osmanthus 0.215 < camphor 0.22）；Low 去透光', () => {
    for (const preset of [undefined, 'clipped', 'aurea', 'albo'] as const) {
      const shader = assemble(track(createEuonymusCanopyMaterial('high', preset)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
      expect(shader.fragmentShader).toContain('directionalLights[0]');
      expect(shader.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
      expect(shader.fragmentShader).toContain('euoCardAlpha * 0.205'); // 透射峰值
    }
    expect(0.205).toBeLessThan(0.21); // 值域链新低（革质带最弱透光端）
    expect(0.205).toBeGreaterThan(0.18); // 非零弱透（逆光绿丛读向保留）
    const low = assemble(track(createEuonymusCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
  });
});

describe('叶 SDF——对生叶对列（对生科征卡内表达 + 倒卵-椭圆钝圆先端 + crenulate 上半部弱载波）', () => {
  it('结构字面量：横向域 s = u−0.5（卡内坐标——恢复轮）+ 对距 0.28–0.34 + 基位相位平移 + 96% 节位有对 + 对列轴带半宽 0.024–0.032（hash 源 = aLeafRand）+ **|s| 对生镜像折叠** + 钝圆 apex 0.62 + 阔楔-圆基 0.86–0.66 + 椭圆↔倒卵 1.00–1.40 + crenulate 34.56 pow1.6 比例幅 0.36·hw + 上半部门控 + 坡宽 0.016', () => {
    const { fragmentShader } = assemble(track(createEuonymusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float euoS = euoUv.x - 0.5;'); // 卡内横向域（叶卡族契约 u−0.5 卡心居中——恢复轮）
    expect(fragmentShader).toContain('float euoSig = 0.28 + 0.06 * fract(euoR * 9.1 + 0.27);'); // 对距（逐卡常数——hash 源 aLeafRand）
    expect(fragmentShader).toContain('float euoT0 = fract(euoR * 5.13) * euoSig;'); // 基位平移（任意卡窗统计等价）
    expect(fragmentShader).toContain('float euoPresent = step(0.04, fract(euoH * 7.1));'); // 96% 节位有对
    expect(fragmentShader).toContain('float euoAxW = 0.024 + 0.008 * fract(euoR * 7.17);'); // 对列轴带半宽
    expect(fragmentShader).toContain('vec2 euoDt = vec2(abs(euoS)'); // |s| 镜像折叠（对生严格的结构位）
    expect(fragmentShader).toContain('float euoLean = 0.45 + 0.40 * fract(euoH * 3.17);'); // 叶仰角 0.45–0.85 rad
    expect(fragmentShader).toContain('float euoLL = 0.34 + 0.08 * fract(euoH * 5.31);'); // 叶长 0.34–0.42
    expect(fragmentShader).toContain('float euoAsp = 1.50 + 0.55 * fract(euoH * 4.71);'); // 长宽比 1.50–2.05（真叶 1.5–2.2 配对带）
    expect(fragmentShader).toContain('float euoPw = mix(1.00, 1.40, fract(euoH * 6.13));'); // 椭圆↔倒卵
    expect(fragmentShader).toContain('float euoEb = mix(0.86, 0.66, fract(euoH * 8.31));'); // 阔楔↔圆基过渡带
    expect(fragmentShader).toContain('mix(euoEb, 0.62, smoothstep(0.30, 0.94, euoV))'); // 钝圆先端 apex 0.62（库内首例）
    expect(fragmentShader).toContain('cos(euoV * 34.56 - fract(euoH * 2.13) * 6.28), 1.6'); // crenulate 载波 pow1.6
    expect(fragmentShader).toContain('float euoGate = smoothstep(0.50, 0.60, euoV) * (1.0 - smoothstep(0.90, 0.97, euoV));'); // 上半部门控
    expect(fragmentShader).toContain('(euoTooth - 0.5) * euoHw * 0.36 * euoGate'); // 峰幅 0.18×半宽（比例幅）
    expect(fragmentShader).toContain('clamp(max(euoAxE, euoEdge) / 0.016 + 0.5'); // 坡宽 0.016（叶级小卡 AA 口径）
    expect(fragmentShader).not.toContain('atan('); // 免反三角（成本纪律）
  });

  it('**族齿载波频率不串种**（34.56 ≈ 2π·5.5——族内空闲位）', () => {
    const { fragmentShader } = assemble(track(createEuonymusCanopyMaterial()), THREE.ShaderLib.physical);
    for (const gone of ['65.97', '69.12', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27', '37.70', '31.42']) {
      expect(fragmentShader, `本叶不应含他资产齿/裂载波 ${gone}`).not.toContain(gone);
    }
    expect(34.56 / (2 * Math.PI)).toBeCloseTo(5.5, 3); // 5.5 钝齿/侧（疏于锯齿档取中）
  });

  it('JS 镜像：**对生镜像零差**（alpha(s) ≡ alpha(−s)——严格对生〔fraxinus 对生严格变体纪律〕）+ 卡窗对数恒 3（对距 × 96% 存在）+ 填充率带 0.22–0.36（密生叶量抽象——vs osmanthus 花簇点簇 0.21 高一档）+ 包络外裁穿 ≥95% + 相位通道有效', () => {
    // ① 对生镜像零差（3000 点采样逐位相等）
    let mismatches = 0;
    for (let i = 0; i < 3000; i++) {
      const ph = (i * 0.371) % 1;
      const t = (i * 0.517) % 1;
      const s = ((i * 0.311) % 1) - 0.5;
      if (euoLeafAlphaJS(ph, t, s).a !== euoLeafAlphaJS(ph, t, -s).a) mismatches++;
    }
    expect(mismatches).toBe(0); // 严格对生（镜像折叠的结构性锁）
    // ② 卡窗对数恒 3
    for (const ph of [0.11, 0.37, 0.62, 0.88]) {
      expect(pairCountJS(ph)).toBe(3); // 对距 0.28–0.34 × 96% 存在
    }
    // ③ 填充率带（密生叶量抽象）
    for (const ph of [0.11, 0.37, 0.62, 0.88]) {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 100; i++) {
        for (let j = 0; j < 100; j++) {
          tot++;
          if (euoLeafAlphaJS(ph, 0.005 + j / 100, -0.5 + (i + 0.5) / 100).a >= 0.5) fill++;
        }
      }
      expect(fill / tot, `ph=${ph} 填充带下沿`).toBeGreaterThan(0.22);
      expect(fill / tot, `ph=${ph} 填充带上沿`).toBeLessThan(0.36);
    }
    // ④ 包络外探针裁穿（|s| ≥ 0.55 带几乎全裁——卡窗 containment）
    let outside = 0;
    let outsideTot = 0;
    for (const ph of [0.11, 0.37, 0.62, 0.88]) {
      for (let j = 0; j < 100; j++) {
        for (const sgn of [1, -1]) {
          const s = sgn * (0.55 + (j % 10) * 0.02);
          outsideTot++;
          if (euoLeafAlphaJS(ph, 0.005 + j / 100, s).a < 0.5) outside++;
        }
      }
    }
    expect(outside / outsideTot).toBeGreaterThanOrEqual(0.95); // ≥95% 包络外裁穿
    // ⑤ 相位通道有效（逐卡排布差异）
    let diffSum = 0;
    let diffN = 0;
    for (let i = 0; i < 40; i++) {
      for (let j = 0; j < 40; j++) {
        const s = -0.5 + i / 39;
        const t = 0.05 + j / 39 * 0.9;
        diffSum += Math.abs((euoLeafAlphaJS(0.11, t, s).a >= 0.5 ? 1 : 0) - (euoLeafAlphaJS(0.37, t, s).a >= 0.5 ? 1 : 0));
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.10); // 相位变奏有效
    // ⑥ 对列轴带实体满（轴心点 alpha 恒满）
    let axisSolid = 0;
    for (let i = 0; i < 200; i++) {
      const ph = i / 200;
      if (euoLeafAlphaJS(ph, 0.5, 0).a >= 0.999) axisSolid++;
    }
    expect(axisSolid / 200).toBe(1); // 轴带通贯（s=0 恒满）
  });

  it('**钝圆先端差分**（库内首例 apex 0.62）：v 0.92 满宽 42–51% × v 0.95 ≥ 30%（vs 乔木渐尖谱同位 ~16%——osmanthus 混合指数 0.70→1.32 同式复算）+ apex 指数 < 全部乔木先端档（osmanthus 1.10–1.32 / yedoensis 1.30 / mcm 1.14）', () => {
    for (const pw of [1.0, 1.4]) {
      const full92 = envFullnessJS(0.92, pw, 0.86);
      const full95 = envFullnessJS(0.95, pw, 0.86);
      expect(full92).toBeGreaterThan(0.40); // 钝圆满宽（最窄组合 pw=1.0 下仍 >40%）
      expect(full95).toBeGreaterThan(0.30); // 近端仍满（钝圆读向）
    }
    // osmanthus 渐尖谱同位对照（混指数 0.70→1.32 同式——acuminate）
    const osmFull92 = Math.pow(Math.sin(Math.PI * 0.92), mix(0.7, 1.32, smoothstepJS(0.3, 0.94, 0.92)));
    expect(envFullnessJS(0.92, 1.0, 0.86)).toBeGreaterThan(osmFull92 * 2); // 钝圆 vs 渐尖差分（>2× 满宽）
    expect(0.62).toBeLessThan(1.10); // apex 指数低于乔木渐尖谱全域（osmanthus 下界）
    // 阔楔-圆基过渡带：基指数 0.86–0.66 → 基部 v 0.10 满宽带 [0.15, 0.35]
    expect(envFullnessJS(0.1, 1.2, 0.86)).toBeGreaterThan(0.15); // 阔楔端（较收）
    expect(envFullnessJS(0.1, 1.2, 0.66)).toBeGreaterThan(0.2); // 圆基端（较满）
    expect(envFullnessJS(0.1, 1.2, 0.66)).toBeGreaterThan(envFullnessJS(0.1, 1.2, 0.86)); // 过渡带单调（圆基 > 阔楔）
  });

  it('**crenulate 上半部差分（同叶对照）**：上半部 serr ≠ 0 / 下半部 serr ≡ 0 逐位零差（FOC "crenulate distally, nearly entire proximally" 位段句）+ 峰幅 ≤ 0.18×半宽（弱于锯齿档）+ 齿幅穿越 alphaTest 0.5（边缘等值线可读）', () => {
    let upperMax = 0;
    let lowerMax = 0;
    for (const ph of [0.11, 0.37, 0.62]) {
      for (let k = -1; k <= 4; k++) {
        const h = fract(Math.sin(k * 297.3 + 23.1 + ph * 9.1) * 43758.5453);
        const hw = (0.34 + 0.08 * fract(h * 5.31)) / (2 * (1.5 + 0.55 * fract(h * 4.71)));
        for (const [v, isUpper] of [[0.85, true], [0.2, false]] as const) {
          const tooth = Math.pow(0.5 + 0.5 * Math.cos(v * 34.56 - fract(h * 2.13) * 6.28), 1.6);
          const gate = smoothstepJS(0.5, 0.6, v) * (1 - smoothstepJS(0.9, 0.97, v));
          const serr = Math.abs((tooth - 0.5) * hw * 0.36 * gate);
          if (isUpper) upperMax = Math.max(upperMax, serr);
          else lowerMax = Math.max(lowerMax, serr);
        }
      }
    }
    expect(upperMax).toBeGreaterThan(0.002); // 上半部齿效应非零（弱齿在档）
    expect(lowerMax).toBe(0); // 下半部逐位零差（近全缘——位段表达）
    expect(upperMax).toBeLessThanOrEqual(0.18 * 0.14); // 峰幅上界 0.18×最大半宽（比例幅——弱于锯齿绝对幅档）
    // 齿幅穿越 alphaTest（同叶对照：无齿 < 0.5 < 有齿）
    let crossings = 0;
    for (let i = 0; i < 20000 && crossings < 3; i++) {
      const ph = (i * 0.317) % 1;
      const t = (i * 0.613) % 1;
      const s = ((i * 0.271) % 1) * 0.45;
      const without = euoLeafAlphaJS(ph, t, s, false).a;
      const withTooth = euoLeafAlphaJS(ph, t, s, true).a;
      if (without < 0.5 && withTooth >= 0.5) crossings++;
    }
    expect(crossings).toBeGreaterThanOrEqual(3); // 齿外扩可读（边缘等值线穿越）
  });

  it('侧脉 6–8 对不显（FOC 单源——弱表达档 0.22/0.12 低于 osmanthus 0.34/0.20 一档；载波 43.98 ≈ 2π·7 带中值）+ 革质蜡亮 roughness 0.46 + 两面色差弱档 + 深绿透射色', () => {
    const shader = assemble(track(createEuonymusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('euoLv * 43.98'); // 侧脉载波 2π·7
    expect(shader.fragmentShader).toContain('euoVeinMid * 0.22 + euoVeinLat * 0.12'); // 弱表达（低于 osmanthus 0.34/0.20）
    expect(43.98 / (2 * Math.PI)).toBeCloseTo(7, 2); // 6–8 对带中值
    expect(shader.fragmentShader).toContain('mix(vec3(1.05, 1.07, 1.04), vec3(1.0), float(gl_FrontFacing))'); // 叶背较淡弱档（Inferred 单源）
    expect(shader.fragmentShader).toContain('(1.0 - float(gl_FrontFacing)) * 0.08'); // 两面糙度差 +0.08（弱于 osmanthus +0.12）
    expect(shader.fragmentShader).toContain('vec3(0.48, 0.84, 0.33)'); // 深绿透射色
    const canopy = track(createEuonymusCanopyMaterial());
    expect(canopy.roughness).toBe(0.46); // 蜡亮低档（ligustrum 0.44 < euonymus 0.46 < osmanthus 0.48）
    expect(0.44).toBeLessThan(0.46);
    expect(0.46).toBeLessThan(0.48); // 谱位对位独立值（osmanthus 光泽谱位对位）
  });
});

describe('变体卡（clipped 修剪态 / aurea 金边 / albo 银边——同 SDF 色域与表面处理切换）', () => {
  it('aurea 金边：径向缘带 broad（阈值 0.58–0.70 + 带宽 0.24 + 逐对抖动 irregular）+ 缘金锚 GLSL 字面量 + 权重 0.88', () => {
    const { fragmentShader } = assemble(track(createEuonymusCanopyMaterial('high', 'aurea')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float euoBandT = 0.58 + 0.12 * fract(euoLh * 7.71);'); // broad + irregular（Bean's）
    expect(fragmentShader).toContain('smoothstep(euoBandT, euoBandT + 0.24, euoLw)'); // 带宽 0.24（broad）
    expect(fragmentShader).toContain(v3T(EUONYMUS_AUREA_MARGIN_COLOR)); // 缘金锚（GLSL 绝对赋值）
    expect(fragmentShader).toContain('euoBand * 0.88'); // 缘带权重
  });

  it('albo 银边：**窄径向缘带**（阈值 0.74–0.80 + 带宽 0.14——窄于金边 broad 档：Spec「很狭的银白色条带」）+ 缘银白锚 GLSL 字面量', () => {
    const { fragmentShader } = assemble(track(createEuonymusCanopyMaterial('high', 'albo')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float euoBandT = 0.74 + 0.06 * fract(euoLh * 7.71);'); // 阈值上移（窄带）
    expect(fragmentShader).toContain('smoothstep(euoBandT, euoBandT + 0.14, euoLw)'); // 带宽 0.14（窄于 0.24）
    expect(fragmentShader).toContain(v3T(EUONYMUS_ALBO_MARGIN_COLOR)); // 缘银白锚
    // 窄于金边的结构锁：阈值 + 带宽双上移
    expect(0.74).toBeGreaterThan(0.58);
    expect(0.74 + 0.14).toBeLessThan(0.58 + 0.12 + 0.24); // albo 带全域 ⊂ aurea 带全域上方（更靠缘）
  });

  it('JS 镜像：**径向分布差分**——aurea 带面积 > albo 带面积（同叶材上金边 broad 显著宽于银边很狭）', () => {
    const aurea = bandAreaRatioJS(0.58, 0.12, 0.24);
    const albo = bandAreaRatioJS(0.74, 0.06, 0.14);
    expect(aurea).toBeGreaterThan(0.12); // 金边带非空（broad 可读）
    expect(albo).toBeGreaterThan(0.05); // 银边带非空（很狭但可辨）
    expect(aurea / albo).toBeGreaterThan(1.15); // 面积差分（broad vs 很狭）
  });

  it('default 无缘带（零 margin 代码）+ 四卡构造色同深绿（记账位不变——变体换装在 GLSL 层）', () => {
    const def = assemble(track(createEuonymusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).not.toContain('euoBandT');
    expect(def.fragmentShader).not.toContain('euoBand');
    for (const preset of [undefined, 'clipped', 'aurea', 'albo'] as const) {
      const material = track(createEuonymusCanopyMaterial('high', preset));
      expect(material.color.getHex()).toBe(EUONYMUS_LEAF_CARD_COLOR); // 四卡构造色同深绿
    }
  });

  it('clipped 修剪态：**同 SDF**（leafSdfOf 恒等——非色差断言）+ 变奏中心阻尼 ×0.5 + 叶团对比减半（「卡面更均匀平整」）+ 逐卡微剪切面 facet 光泽差（roughness 底 0.44 + aLeafRand 相位 ±0.03——恢复轮迁移）', () => {
    const clipped = assemble(track(createEuonymusCanopyMaterial('high', 'clipped')), THREE.ShaderLib.physical);
    const def = assemble(track(createEuonymusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(leafSdfOf(clipped.fragmentShader)).toBe(leafSdfOf(def.fragmentShader)); // 同叶 SDF（表面处理差异非形差）
    expect(clipped.fragmentShader).toContain('- 0.5) * 0.5'); // 变奏中心阻尼 ×0.5（hue/luma 两处）
    expect(clipped.fragmentShader).toContain('0.97 + 0.05 * euoClumpR'); // 叶团对比减半（vs 0.94+0.12）
    expect(def.fragmentShader).toContain('0.94 + 0.12 * euoClumpR');
    expect(clipped.fragmentShader).toContain('roughnessFactor = clamp(0.44 + (fract(vLeafRand * 3.7) - 0.5) * 0.06'); // 微剪切面 facet（逐卡光泽差——aLeafRand 源〔恢复轮迁移〕）
    const clippedMat = track(createEuonymusCanopyMaterial('high', 'clipped'));
    expect(clippedMat.color.getHex()).toBe(EUONYMUS_CLIPPED_LEAF_COLOR); // 剪切注记锚（值 = leaf 同深绿）
    expect(EUONYMUS_CLIPPED_LEAF_COLOR).toBe(EUONYMUS_LEAF_CARD_COLOR); // 非色差（值恒等——表面处理差异）
  });
});

describe('色锚六值单源（冻结接口——EUONYMUS_PRESET_COLOR_ANCHORS；深绿独立取值〔同绿对教训〕+ 枝干两值 profile DAG 恒等）', () => {
  it('六值逐位 = 冻结字面（leaf 0x356844 / clippedLeaf 同值 / aureaMargin 0xe6c235 / alboMargin 0xe9eef0 / twig 0x6e8c5a / oldStem 0x8a8478）+ **枝干两键 ↔ profile stemMaterial 双源恒等（DAG 契约锁）** + 深绿独立取值（≠ osmanthus 0x38683a 同绿对教训）+ 轴值断言', () => {
    expect(EUONYMUS_LEAF_CARD_COLOR).toBe(0x356844);
    expect(EUONYMUS_CLIPPED_LEAF_COLOR).toBe(0x356844);
    expect(EUONYMUS_AUREA_MARGIN_COLOR).toBe(0xe6c235);
    expect(EUONYMUS_ALBO_MARGIN_COLOR).toBe(0xe9eef0);
    expect(EUONYMUS_TWIG_COLOR).toBe(0x6e8c5a);
    expect(EUONYMUS_OLD_STEM_COLOR).toBe(0x8a8478);
    // materials 六常量 ↔ ANCHORS 表恒等
    expect(EUONYMUS_LEAF_CARD_COLOR).toBe(EUONYMUS_PRESET_COLOR_ANCHORS.leaf);
    expect(EUONYMUS_CLIPPED_LEAF_COLOR).toBe(EUONYMUS_PRESET_COLOR_ANCHORS.clippedLeaf);
    expect(EUONYMUS_AUREA_MARGIN_COLOR).toBe(EUONYMUS_PRESET_COLOR_ANCHORS.aureaMargin);
    expect(EUONYMUS_ALBO_MARGIN_COLOR).toBe(EUONYMUS_PRESET_COLOR_ANCHORS.alboMargin);
    expect(EUONYMUS_TWIG_COLOR).toBe(EUONYMUS_PRESET_COLOR_ANCHORS.twig);
    expect(EUONYMUS_OLD_STEM_COLOR).toBe(EUONYMUS_PRESET_COLOR_ANCHORS.oldStem);
    // 枝干两键 ↔ profile 双源恒等（DAG 上游 = profile——单侧改值即红）
    expect(EUONYMUS_PRESET_COLOR_ANCHORS.twig).toBe(EUONYMUS_SLOT0_PROFILE.stemMaterial.twigColor);
    expect(EUONYMUS_PRESET_COLOR_ANCHORS.oldStem).toBe(EUONYMUS_SLOT0_PROFILE.stemMaterial.oldStemColor);
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    // 深绿独立取值（同绿对教训——vs osmanthus 0x38683a 逐位不等）
    expect(EUONYMUS_LEAF_CARD_COLOR).not.toBe(0x38683a);
    const [lr, lg, lb] = rgb(EUONYMUS_LEAF_CARD_COLOR);
    expect(lg - lr).toBe(51); // G−R = 51 深绿（osmanthus 48 邻位独立值）
    expect(lb).toBeGreaterThan(58); // B 通道抬升（蜡质冷蓝绿差分——osmanthus B=58）
    expect(luma(EUONYMUS_LEAF_CARD_COLOR)).toBeLessThan(110); // 深绿暗端（常绿密丛视觉基底）
    expect(luma(EUONYMUS_LEAF_CARD_COLOR)).toBeGreaterThan(80); // 非墨黑（远距可读）
    // 金缘 / 银缘轴
    const [ar, ag, ab] = rgb(EUONYMUS_AUREA_MARGIN_COLOR);
    expect(ar - ag).toBe(36); // R−G = 36 金黄
    expect(ar - ab).toBe(177); // R−B = 177 rich yellow 饱和
    const [wr, wg] = rgb(EUONYMUS_ALBO_MARGIN_COLOR);
    expect(wr - wg).toBeLessThanOrEqual(0); // 银白冷端（R−G = −5）
    expect(luma(EUONYMUS_ALBO_MARGIN_COLOR)).toBeGreaterThan(230); // 亮银白
    // 枝干两色（profile 消费面）
    const [tr, tg] = rgb(EUONYMUS_TWIG_COLOR);
    expect(tg - tr).toBeGreaterThan(0); // 小枝绿（G 主导）
    const [or_, og] = rgb(EUONYMUS_OLD_STEM_COLOR);
    expect(Math.abs(or_ - og)).toBeLessThanOrEqual(8); // 老枝灰绿褐低饱和
  });

  it('GLSL 线性字面量 ↔ 锚逐位对应：叶基色四卡在位 + 缘带锚按卡 + 皮枝龄双色 + 构造色（canopy=leaf / bark=oldStem）', () => {
    const def = assemble(track(createEuonymusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain(v3T(EUONYMUS_LEAF_CARD_COLOR)); // 叶基色
    expect(def.fragmentShader).not.toContain(v3T(EUONYMUS_AUREA_MARGIN_COLOR)); // default 无缘带
    const aurea = assemble(track(createEuonymusCanopyMaterial('high', 'aurea')), THREE.ShaderLib.physical);
    expect(aurea.fragmentShader).toContain(v3T(EUONYMUS_LEAF_CARD_COLOR)); // 绿底恒在（缘金 on 深绿底）
    const bark = assemble(track(createEuonymusBarkMaterial()), THREE.ShaderLib.physical);
    expect(bark.fragmentShader).toContain(v3T(EUONYMUS_OLD_STEM_COLOR)); // 枝龄分置双色（GLSL 绝对赋色）
    expect(bark.fragmentShader).toContain(v3T(EUONYMUS_TWIG_COLOR));
    const canopyCard = track(createEuonymusCanopyMaterial());
    expect(canopyCard.color.getHex()).toBe(EUONYMUS_LEAF_CARD_COLOR);
    const barkCard = track(createEuonymusBarkMaterial());
    expect(barkCard.color.getHex()).toBe(EUONYMUS_OLD_STEM_COLOR); // 皮构造色 = 老枝锚（记账位）
  });
});

describe('皮——枝龄 v 域门控首例（不立皮语言号：平滑低纹理 + 色分置工程处理记档）', () => {
  it('枝龄门控（v 域：v∈[6.0,6.5) 老枝 ↔ v∈[6.5,7.0) 小枝——smoothstep(6.42, 6.58) 中带过渡）+ 枝龄双色 GLSL 混合 + roughness 0.66 平滑基底（小枝微泽 −0.04）', () => {
    const { fragmentShader } = assemble(track(createEuonymusBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float euoTwigG = smoothstep(6.42, 6.58, vUv.y);'); // 枝龄 v 域门控（3a ageNorm 编码契约）
    expect(fragmentShader).toContain(`mix(${v3T(EUONYMUS_OLD_STEM_COLOR)}, ${v3T(EUONYMUS_TWIG_COLOR)}, euoTwigG)`); // 枝龄色分置
    expect(fragmentShader).toContain('roughnessFactor = clamp(0.66 - euoTwigG * 0.04'); // 小枝微泽
    const bark = track(createEuonymusBarkMaterial());
    expect(bark.roughness).toBe(0.66);
    expect(bark.metalness).toBe(0);
    // 阈值 6.5 = [6,7) 域中点（3a 编码对账）
    expect((6.42 + 6.58) / 2).toBeCloseTo(6.5, 6);
  });

  it('小枝微四棱（FRPS「小枝四棱」——4 纵棱 u 域载波 ±2.5%）：High 在位 / Mid·Low 随档去（近距弱表达位）', () => {
    const high = assemble(track(createEuonymusBarkMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('fract(vUv.x * 4.0 + euoTone * 0.30)'); // 4 纵棱（四棱直读）
    expect(high.fragmentShader).toContain('vec3(0.955, 0.985, 0.945)'); // 棱谷微暗线（±2.5%）
    expect(high.fragmentShader).toContain('euoRidge'); // 棱线随游走微扭 + 小枝域门控
    for (const level of ['mid', 'low'] as const) {
      const shader = assemble(track(createEuonymusBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader, `bark:${level} 微棱随档去`).not.toContain('euoRidge');
    }
  });

  it('不立号 absence（皮语言谱系 Unknown——第 18/19 语言机制不进）：零皮孔横纹剥落语 / 零苔藓 / 零沟脊 + 平滑微变 ±4% 唯一采样面 + 基部弱暗化 High only', () => {
    const { fragmentShader } = assemble(track(createEuonymusBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('lenticel'); // 零皮孔（谱系 Unknown 不编造）
    expect(fragmentShader).not.toContain('Moss'); // 苔藓不做
    expect(fragmentShader).not.toContain('furrow'); // 沟脊不编造
    expect(fragmentShader).not.toContain('euoFlake'); // 剥落斑不进
    expect(fragmentShader).not.toContain('vec2(vUv.x * 18.0, vUv.y * 64.0)'); // yedoensis 纹带格不串种
    expect(fragmentShader).not.toContain('vec2(vUv.x * 16.0, vUv.y * 58.0)'); // cerasifera 纹带格不串种
    expect(fragmentShader).toContain('vec3(0.96 + 0.08 * euoTone)'); // 平滑微变唯一采样面
    expect(fragmentShader).toContain('smoothstep(0.08, 0.55, vTreePos.y)'); // 基部弱暗化（多干近地带——High）
    const mid = assemble(track(createEuonymusBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('smoothstep(0.08, 0.55, vTreePos.y)'); // Mid 去基部暗化（低调项）
  });
});

describe('四卡 preset 路由（default/clipped/aurea/albo——缺省与未知 id 回退 default；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；四卡键互异；枝干无 preset 参（枝干不随卡）；深度不随 preset 分叉（四卡共享深度链）", () => {
    const variants = [
      track(createEuonymusCanopyMaterial()),
      track(createEuonymusCanopyMaterial('high')),
      track(createEuonymusCanopyMaterial('high', 'default')),
      track(createEuonymusCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(EUONYMUS_LEAF_CARD_COLOR); // 回退 default
      expect(material.customProgramCacheKey()).toBe('euonymus:canopy+dither');
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader);
      expect(shader.fragmentShader).toBe(base.fragmentShader); // GLSL 全文一致
    }
    const keys = new Set<string>();
    for (const preset of [undefined, 'clipped', 'aurea', 'albo'] as const) {
      keys.add(track(createEuonymusCanopyMaterial('high', preset)).customProgramCacheKey());
    }
    expect(keys.size).toBe(4); // 四卡键互异
    const barkA = track(createEuonymusBarkMaterial());
    const barkB = track(createEuonymusBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey()); // 枝干不随卡（preset 无参）
    const depthA = track(createEuonymusCanopyDepthMaterial());
    expect(depthA.customProgramCacheKey()).toBe('euonymus:canopy-depth'); // 深度无 preset 参（不随卡分叉——冻结接口）
  });

  it('四卡 body 语义头注在位（路由可读性——canopy 注释行逐卡标注）', () => {
    expect(assemble(track(createEuonymusCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('euonymus:canopy:default ——');
    expect(assemble(track(createEuonymusCanopyMaterial('high', 'clipped')), THREE.ShaderLib.physical).fragmentShader).toContain('euonymus:canopy:clipped ——');
    expect(assemble(track(createEuonymusCanopyMaterial('high', 'aurea')), THREE.ShaderLib.physical).fragmentShader).toContain('euonymus:canopy:aurea ——');
    expect(assemble(track(createEuonymusCanopyMaterial('high', 'albo')), THREE.ShaderLib.physical).fragmentShader).toContain('euonymus:canopy:albo ——');
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createEuonymusCanopyMaterial()), track(createEuonymusCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createEuonymusCanopyMaterial('high', 'aurea')), track(createEuonymusCanopyMaterial('high', 'aurea')), THREE.ShaderLib.physical],
      [track(createEuonymusBarkMaterial()), track(createEuonymusBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createEuonymusCanopyDepthMaterial()), track(createEuonymusCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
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

  it('分档缓存键：canopy 12 键（level × preset = 3 × 4）+ bark 3 + depth 3 = **18 键互异**（配方变即键变——分档/分卡间不共享 program）', () => {
    const keys = new Set<string>();
    const expectKey = (material: THREE.Material, key: string): void => {
      expect(material.customProgramCacheKey()).toBe(key);
      keys.add(material.customProgramCacheKey());
    };
    expectKey(track(createEuonymusCanopyMaterial()), 'euonymus:canopy+dither');
    expectKey(track(createEuonymusCanopyMaterial('mid')), 'euonymus:canopy:mid+dither');
    expectKey(track(createEuonymusCanopyMaterial('low')), 'euonymus:canopy:low+dither');
    expectKey(track(createEuonymusCanopyMaterial('high', 'clipped')), 'euonymus:canopy:clipped+dither');
    expectKey(track(createEuonymusCanopyMaterial('mid', 'clipped')), 'euonymus:canopy:mid:clipped+dither');
    expectKey(track(createEuonymusCanopyMaterial('low', 'clipped')), 'euonymus:canopy:low:clipped+dither');
    expectKey(track(createEuonymusCanopyMaterial('high', 'aurea')), 'euonymus:canopy:aurea+dither');
    expectKey(track(createEuonymusCanopyMaterial('mid', 'aurea')), 'euonymus:canopy:mid:aurea+dither');
    expectKey(track(createEuonymusCanopyMaterial('low', 'aurea')), 'euonymus:canopy:low:aurea+dither');
    expectKey(track(createEuonymusCanopyMaterial('high', 'albo')), 'euonymus:canopy:albo+dither');
    expectKey(track(createEuonymusCanopyMaterial('mid', 'albo')), 'euonymus:canopy:mid:albo+dither');
    expectKey(track(createEuonymusCanopyMaterial('low', 'albo')), 'euonymus:canopy:low:albo+dither');
    expectKey(track(createEuonymusBarkMaterial()), 'euonymus:bark+dither');
    expectKey(track(createEuonymusBarkMaterial('mid')), 'euonymus:bark:mid+dither');
    expectKey(track(createEuonymusBarkMaterial('low')), 'euonymus:bark:low+dither');
    expectKey(track(createEuonymusCanopyDepthMaterial()), 'euonymus:canopy-depth'); // 深度不注入 dither（T021.3 一律不注入）
    expectKey(track(createEuonymusCanopyDepthMaterial('mid')), 'euonymus:canopy-depth:mid');
    expectKey(track(createEuonymusCanopyDepthMaterial('low')), 'euonymus:canopy-depth:low');
    expect(keys.size).toBe(18); // 12（level×preset）+ 3 + 3 全互异
    const canopyKeys = [...keys].filter((k) => k.startsWith('euonymus:canopy') && !k.includes('depth'));
    expect(canopyKeys.length).toBe(12); // briefing 冻结口径：level × preset = 12 键互异
  });

  it('canopy Mid/Low：SDF 简版（去 crenulate 载波——亚像素非身份承重）+ 去叶脉/叶团（透射 Mid 保留 / Low 去）；**缘带全档保留**（远距斑叶读向——变体卡 Mid/Low 不退化为纯绿）', () => {
    const high = assemble(track(createEuonymusCanopyMaterial()), THREE.ShaderLib.physical);
    const mid = assemble(track(createEuonymusCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createEuonymusCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('34.56'); // Mid 去钝齿载波
    for (const gone of ['euoVeinMid', 'euoVeinLat', 'euoClumpR = facVnoise']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('euoCardAlpha * 0.205'); // Mid 透射保留（逆光绿丛中距读向）
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // SDF 两变体
    expect(leafSdfOf(low.fragmentShader)).toBe(leafSdfOf(mid.fragmentShader)); // Low 同简版
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
    for (const level of ['mid', 'low'] as const) {
      const aurea = assemble(track(createEuonymusCanopyMaterial(level, 'aurea')), THREE.ShaderLib.physical);
      expect(aurea.fragmentShader).toContain('euoBandT'); // 缘带全档保留
      const albo = assemble(track(createEuonymusCanopyMaterial(level, 'albo')), THREE.ShaderLib.physical);
      expect(albo.fragmentShader).toContain('euoBandT');
    }
  });

  it('clipped 差异面三档一致在位（facet 光泽差 + 均化——档间不漂移）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createEuonymusCanopyMaterial(level, 'clipped')), THREE.ShaderLib.physical);
      expect(shader.fragmentShader, `clipped:${level} facet 光泽差在位`).toContain('0.44 + (fract(vLeafRand * 3.7) - 0.5) * 0.06');
      expect(shader.fragmentShader, `clipped:${level} 变奏阻尼在位`).toContain('- 0.5) * 0.5');
    }
  });

  it('深度分档：SDF 档内同步（High = 钝齿版 / Mid·Low = 简版）+ 皮组实心守卫三档在位 + 三档零噪声库；表面/影档内叶形一致', () => {
    const high = assemble(track(createEuonymusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createEuonymusCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createEuonymusCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(leafSdfOf(high.fragmentShader)).not.toBe(leafSdfOf(mid.fragmentShader)); // High 钝齿 / Mid 简版
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdfOf(low.fragmentShader));
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('euoDepthAlpha'); // 域路由三档在位
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createEuonymusCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createEuonymusCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
    }
  });

  it('uTime 桥接三档四卡不缺位', () => {
    for (const make of [createEuonymusCanopyMaterial, createEuonymusBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    for (const preset of ['clipped', 'aurea', 'albo'] as const) {
      const material = track(createEuonymusCanopyMaterial('mid', preset));
      expect(materialUniformsOf(material).uTime).toBeDefined();
    }
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createEuonymusCanopyMaterial());
    const b = track(createEuonymusCanopyMaterial());
    const barkA = track(createEuonymusBarkMaterial());
    const barkB = track(createEuonymusBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createEuonymusCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 域覆写档位（default 0.46 蜡亮 / clipped 0.44 facet）', () => {
    const canopy = track(createEuonymusCanopyMaterial());
    expect(canopy.metalness).toBe(0);
    expect(canopy.roughness).toBe(0.46); // 蜡亮低档
    expect(canopy.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(canopy, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('clamp(0.46 + (euoClumpR - 0.5) * 0.05'); // High 叶团糙度 + 背面哑光
  });
});

describe('单入口三件套（3a asset 入口冻结消费面 buildEuonymusMaterials(level, preset) → { bark; canopy; canopyDepth }）', () => {
  it('件名契约（bark/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 四路由透传 + 枝干不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const preset of [undefined, 'clipped', 'aurea', 'albo'] as const) {
      const bundle = buildEuonymusMaterials('high', preset);
      track(bundle.bark);
      track(bundle.canopy);
      track(bundle.canopyDepth);
      expect(bundle.bark).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
      expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
      const directBark = track(createEuonymusBarkMaterial('high'));
      expect(bundle.bark.customProgramCacheKey()).toBe(directBark.customProgramCacheKey());
      const directCanopy = track(createEuonymusCanopyMaterial('high', preset));
      expect(bundle.canopy.customProgramCacheKey()).toBe(directCanopy.customProgramCacheKey());
      const a = assemble(bundle.canopy, THREE.ShaderLib.physical);
      const b = assemble(directCanopy, THREE.ShaderLib.physical);
      expect(a.vertexShader).toBe(b.vertexShader);
      expect(a.fragmentShader).toBe(b.fragmentShader);
      const directDepth = track(createEuonymusCanopyDepthMaterial('high'));
      expect(bundle.canopyDepth.customProgramCacheKey()).toBe(directDepth.customProgramCacheKey());
    }
    // 枝干不随卡（四 preset 同键）+ 三件全 new
    const b1 = buildEuonymusMaterials();
    const b2 = buildEuonymusMaterials('high', 'aurea');
    track(b1.bark); track(b1.canopy); track(b1.canopyDepth); track(b2.bark); track(b2.canopy); track(b2.canopyDepth);
    expect(b1.bark.customProgramCacheKey()).toBe(b2.bark.customProgramCacheKey()); // 枝干不随卡
    expect(b1.canopy.customProgramCacheKey()).not.toBe(b2.canopy.customProgramCacheKey()); // 冠卡随卡分桶
    expect(b1.canopyDepth.customProgramCacheKey()).toBe(b2.canopyDepth.customProgramCacheKey()); // 深度不随卡（四卡共享深度链）
    for (const [x, y] of [[b1.bark, b2.bark], [b1.canopy, b2.canopy], [b1.canopyDepth, b2.canopyDepth]] as const) {
      expect(x).not.toBe(y); // 每次调用 new（D17）
    }
  });
});

describe('成本记账（10 万实例每像素预算：canopy High ≈9× / bark High ≈4× / 深度 ≈5.5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 四卡 4 处；Mid/Low 3 处；bark High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'clipped', 'aurea', 'albo'] as const) {
      expect(count(assemble(track(createEuonymusCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1
    }
    expect(count(assemble(track(createEuonymusCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    expect(count(assemble(track(createEuonymusCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    expect(count(assemble(track(createEuonymusBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createEuonymusBarkMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createEuonymusBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createEuonymusCanopyMaterial()), track(createEuonymusBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    expect(count(assemble(track(createEuonymusCanopyDepthMaterial()), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
  });

  it('全源零循环/零纹理采样/零三角函数反函数调用（对生叶对列/缘带全 ALU——成本纪律）', () => {
    const shaders = [
      assemble(track(createEuonymusCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createEuonymusCanopyMaterial('high', 'aurea')), THREE.ShaderLib.physical),
      assemble(track(createEuonymusBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createEuonymusCanopyDepthMaterial()), THREE.ShaderLib.depth),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('for (');
        expect(source).not.toContain('while');
        expect(source).not.toContain('texture'); // 零贴图零采样（D13）
        expect(source).not.toContain('atan('); // 免反三角
      }
    }
  });
});

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 三工厂均抛「注入点缺失」', () => {
    for (const make of [createEuonymusCanopyMaterial, createEuonymusBarkMaterial, createEuonymusCanopyDepthMaterial]) {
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
    const canopy = track(createEuonymusCanopyMaterial());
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
    const depth = track(createEuonymusCanopyDepthMaterial());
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
    const canopy = track(createEuonymusCanopyMaterial());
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
    const bark = track(createEuonymusBarkMaterial());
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
  it('canopy（physical 四卡）与 bark/深度注入后花括号配平差值与原版一致', () => {
    const pristinePhysicalFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristinePhysicalVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    const pristineDepthFragment = braceDelta(expandIncludes(THREE.ShaderLib.depth.fragmentShader));
    const pristineDepthVertex = braceDelta(THREE.ShaderLib.depth.vertexShader);
    const materials = [
      track(createEuonymusCanopyMaterial()),
      track(createEuonymusCanopyMaterial('high', 'clipped')),
      track(createEuonymusCanopyMaterial('high', 'aurea')),
      track(createEuonymusCanopyMaterial('high', 'albo')),
      track(createEuonymusBarkMaterial()),
    ];
    for (const material of materials) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createEuonymusCanopyDepthMaterial()), THREE.ShaderLib.depth);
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

  /** guard 本体：注入段内出现的每个 euo* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\beuo[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档四卡：roughnessmap 注入段消费的 euo* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 euoClumpR；clipped 段零 euoClumpR 引用走 facet 常量）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'clipped', 'aurea', 'albo'] as const) {
        const { fragmentShader } = assemble(track(createEuonymusCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('皮三档：roughnessmap 注入段消费的 euo* 标识符均在 main 顶层唯一声明（EUO_BARK_AGE 段顶层声明——High/Mid 消费 euoTwigG/euoRidge，Low 段零 euoRidge 引用）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const { fragmentShader } = assemble(track(createEuonymusBarkMaterial(level)), THREE.ShaderLib.physical);
      const segment = injectedSegmentAfter(fragmentShader, '#include <roughnessmap_fragment>');
      crossIncludeScopeGuard(fragmentShader, segment, `bark:${level}`);
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 euo* 标识符（euoBackF/euoTransVar/euoCardAlpha）同守——High/Mid 四卡', () => {
    for (const level of ['high', 'mid'] as const) { // Low 无透光注入（设计内）
      for (const preset of [undefined, 'clipped', 'aurea', 'albo'] as const) {
        const { fragmentShader } = assemble(track(createEuonymusCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchorIdx = fragmentShader.indexOf('#if NUM_DIR_LIGHTS > 0');
        expect(anchorIdx).toBeGreaterThanOrEqual(0);
        const endIdx = fragmentShader.indexOf('#include <opaque_fragment>', anchorIdx);
        expect(endIdx).toBeGreaterThan(anchorIdx);
        crossIncludeScopeGuard(fragmentShader, { start: anchorIdx, text: fragmentShader.slice(anchorIdx, endIdx) }, `trans:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('跨 include 类型守卫（011.8 同型事故——float 顶层声明 × vec3 注入块消费）：皮 euoBarkMul 赋值右侧显式 vec3 mix / 叶侧 euoMul 为 vec3 合法链 / euoHue 为 vec3 声明', () => {
    for (const level of ['high', 'mid'] as const) {
      const { fragmentShader } = assemble(track(createEuonymusBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(fragmentShader, `bark:${level} vec3 显式混合链`).toContain('vec3 euoBarkMul = mix(');
      expect(fragmentShader, `bark:${level} 禁裸标量直赋 vec3`).not.toMatch(/vec3\s+euoBarkMul\s*=\s*(?!mix\()[\w.]+\s*;/);
    }
    const lowBark = assemble(track(createEuonymusBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(lowBark.fragmentShader).toContain('vec3 euoBarkMul = mix('); // Low 同为显式 vec3 mix（枝龄分置链）
    for (const level of ['high', 'mid', 'low'] as const) {
      const leaf = assemble(track(createEuonymusCanopyMaterial(level)), THREE.ShaderLib.physical);
      expect(leaf.fragmentShader, `leaf:${level} vec3 × float 合法链`).toContain('vec3 euoMul = euoHue * euoLuma');
      expect(leaf.fragmentShader).toContain('vec3 euoHue = mix('); // euoHue vec3 声明（float 遮蔽形态防回归）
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
    const material = track(createEuonymusCanopyMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});
