/**
 * tests/runtime/procedural/tree/kaizukaMaterials.test.ts —— 龙柏鳞卡/刺卡/树皮/
 * 深度材质测试（T012.6 Step 3b，对称 juniperusMaterials.test.ts 范式：真实
 * THREE.ShaderLib 源组装，静态字符串断言，零 WebGL；build()/资产入口归并行几何
 * agent 的资产测试，此处不覆盖）。**针叶族第五例材质测试——新增语义四者准入
 * （D40，零族级断言复制）**：绳状鳞卡 SDF **第 3 叶语言同语言第二成员重复消费**
 * （零新语言 + 隆起微调判定 3③）/ 幼态梢刺卡 minority 双帧 / 浆果**霜蓝色相改写**
 * （双熟度 + 白粉霜层）/ 第 16 树皮**种级同型继承 + 单色皮**（#8 皮频率同源派生）。
 *
 * 覆盖：
 * - uTime 接线（TimeUniformService 消费协议）：鳞卡/皮材质挂材质级 uniforms.uTime
 *   （own property）；onBeforeCompile 后 shader.uniforms.uTime 与材质级同对象引用；
 *   GLSL 声明 uniform float uTime；材质挂场景被服务逐帧驱动（frame 写值闭环）；
 * - 风动契约（D19.7 + 判定 8 **两成分**）：aSeed/aBend/aLeafRand 顶点 attribute
 *   声明存在；相位 = fract(sin(...)) 类 hash（aSeed=0 缺省属性路径退化为常数相位，
 *   全源零除 aSeed——无 NaN）；两成分在位（①整冠 0.32Hz×0.02m 主成分——tier 幅
 *   > fringe 的密实质量体排位 + ②末级鳞枝细幅微颤 2.0Hz×0.016m aBend 权重——幅/
 *   频均低于水杉羽状 0.055/2.6Hz）+ **顶梢成分零在位**（slot 谱全柱无独立顶梢
 *   ——族内可选·雪松消费位第四例）；整冠摆鳞卡/皮同公式（同串出现——防撕裂）；
 *   **#8 同源红线（D46 第 8 条首个消费成员）：材质内树高锚值 ===
 *   KAIZUKA_ANCHOR_SCALE.windAnchorHeight（import 派生非另设常数）** + 1/7.5 =
 *   0.13333 注入 + profile slot-0 totalHeight 同源断言；
 * - instanceColor 乘算链安全：注入后 <color_fragment> 原句恰一次、注入代码零 vColor
 *   介入；
 * - 三帧卡 SDF 与透光：alphaTest 0.5 + alphaToCoverage；片元含 kzkCardAlpha 计算
 *   式与 alpha 写入；**三帧路由**（绳卡 v∈[0,1) / 浆果卡 v∈[1,2) / 刺卡 v∈[2,3)
 *   ——阈值 1.0/2.0 族规范，SDF 生成器三工厂注入同串 + 果色层路由在皮材质 + 深度
 *   同 SDF 路由）；**绳卡形态第 3 语言第二成员**（对生行窗列 N = 绳单元数分档
 *   24/14/8 + 四列域 + 邻列半节距错位 + 奇偶行斜切 + 绳单元带 + 细杆包络 + 中轴
 *   渐细 + **隆起微调 kzkDome**〔判定 3③：列内横向圆顶 0.94+0.06·sin——弱承重
 *   单源注记；亚像素域 duty 恒 1.00 逐位保持〕——**密度不随卡尺度稀释 JS 锚**
 *   〔012.2 羽卡亚像素教训：卡幅带 0.24–0.32 ÷ N 节距 > 4mm〕）+ **导数感知亚像素
 *   退化门第四次消费**〔近景可解析度 kzkRead = max(节距门, 卡宽门)——任一向可读
 *   即原值；可解析域带占 0.80·dome/坡宽 0.02/剪影原值逐位不动；亚像素域带占→1.00
 *   + 坡宽→fwidth(d) + 剪影厚度保持 kzkSolidify；表面/深度同串〕；**刺卡帧**
 *   （cedrus sin 单针机制复用 + 指数 0.65 披针-钻形最宽 ≈0.35 JS 锚 + 两条白粉带
 *   色层〔帧门 + 双带位 0.5±0.18〕+ **刺卡独立门 smoothstep(1.2,4.5,1/fwidth)
 *   同构**）；浆果帧轮廓 = v 埧圆端带；深度材质含同一 SDF 生成器输出（单一来源，
 *   档内表面/影同串）+ RGBADepthPacking + 组 0 守卫（aLeafRand=0 实心）+ USE_UV +
 *   alphaTest；透光项存在且 NUM_DIR_LIGHTS 守卫；风动不进 depth pass；
 * - 物种配方锚定（Spec kaizuka-reference **1.1** §5.1/§5.2/§5.3/§风动——profile
 *   导入值交叉锚，笔误防线）：**鲜绿/翠绿域基色 #406d46**（= profile
 *   needleMaterial 严格中点 JS 锚——族内第 5 色相数据点）/ **受光色差构造中点式
 *   ramp**（冠基 1.125 = #8 同源 KAIZUKA_ANCHOR_SCALE.crownBaseHeight JS 锚 + 端点
 *   = needleColorShade/Sun 对构造中点的 sRGB 比值 × 0.65 软化 JS 锚——算术对称）；
 *   **无两面色差**（零 gl_FrontFacing 负面断言）/ 白粉 0.06 弱档（vs 圆柏 0.15——
 *   灰霜调弱差异结论 JS 锚）/ 新梢淡黄绿 12% 卡（0.26 × 0.45）/ 糙度 0.64 同种蜡
 *   质鳞叶（family 链位）/ **透光低幅 0.26**（家族链 圆柏 0.28 > 龙柏——密实连续
 *   柱冠带内取值 + 注记依据）/ 透射色鲜绿向；**浆果域（皮材质）**（双熟度双色——
 *   u ≥ 0.5 翌年霜蓝熟 / u < 0.5 当年绿幼 + coneClassRatio 0.72 profile 锚 + **霜
 *   蓝线性端点 JS 锚〔B 主导纯调——vs 圆柏暗蓝紫底差分断言〕** + **白粉霜层**加性
 *   白蓝覆层〔「微被白粉」FRPS Verified + 中距霜蓝果点身份——三档保留〕+ 蜡质果
 *   霜糙度 0.45/0.58 定值）；**第 16 树皮种级同型**（#595955 深灰基 + 周向 24 ×
 *   纵向 **#8 派生 72 段频率**〔段长 0.113 ⊂ barkUnit 域 JS 锚——KAIZUKA_ANCHOR_
 *   SCALE 推导自证〕+ 沟半宽 0.08+0.09×0.55 JS 锚 + 三调色端点 JS 锚 + R ≥ G ≥ B
 *   灰-灰褐轴 + 长纤维翘边 + 断口沟**固定深** + 逐段深浅 + 纤维细纹 High + 干基暗
 *   化）+ **单色皮负面断言**（零 y-ramp 年龄轴——无枝皮灰高位门/幼枝灰绿梯度）；
 *   皮材质 DoubleSide + alphaTest 0.5；
 * - **冻结接口 bundle**（createKaizukaTreeMaterials(level, preset)）：返回
 *   { needle, bark, depth } 三件套（bungeana 组织）；preset 忽略（常绿单卡占位期
 *   ——传 'default' 与省略逐位一致）；签名至多 (level, preset) 两参；
 * - 分档实装（level 参数，缺省 'high'）：三工厂缺省 ≡ 显式 'high'（属性 + 键 +
 *   GLSL 全文逐位相等）；3 工厂 × 3 档 = 9 键互异；鳞卡 Mid 绳单元 14 + 去簇团/
 *   糙度项（受光/白粉/新梢/刺带/透光保留）、Low 8 + 再去透光、片元零噪声；皮 Mid
 *   去翘边微暗/纤维细纹、Low 再去逐段深浅/干基暗化（条片三色剖面 + 断口剪影保留；
 *   白霜层三档保留）；深度 SDF **随档变体**（24/14/8——档内表面/影一致）；风动
 *   三档顶点 GLSL 同源；分档底参契约不因档破；uTime 桥接三档不缺位；
 * - program 键纪律：鳞卡/皮/深度三键互异；两次工厂调用材质对象不同（无模块级共
 *   享，D17）但键相同；uniforms 不跨实例共享；
 * - 成本记账（10 万实例每像素预算，hash21=1×/vnoise=3×）：鳞卡 High 片元
 *   facVnoise 1 处（簇团）、Mid/Low 0 处；皮 High 2 处（游走 + 纤维细纹）、Mid/
 *   Low 1 处；深度 0 处（零噪声库注入）；顶点零噪声；**全源零循环 + 零纹理采样**；
 * - 注入点缺失即抛（map_fragment/begin_vertex/common/roughnessmap_fragment/
 *   opaque_fragment 摘除各暴雷）；
 * - 结构完整性：include 全展开后花括号配平差值与原版一致（注入不破坏 GLSL 结构）；
 * - TimeUniformService.freeze：冻结期间广播仍写当前值（uTime 常量——树静止）+
 *   材质兼容。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏；圆柏/白皮松/雪松/水杉
 *   语言不串种（jnp/bng/ced/msq 前缀负面断言——第 3 语言同语言两成员的分化锁）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../src/runtime/services/TimeUniformService';
import {
  createKaizukaBarkMaterial,
  createKaizukaNeedleDepthMaterial,
  createKaizukaNeedleMaterial,
  createKaizukaTreeMaterials,
  KAIZUKA_BARK_SEG_FREQ,
  KAIZUKA_WIND_ANCHOR_HEIGHT,
} from '../../../../src/runtime/procedural/tree/kaizuka/kaizukaMaterials';
import {
  KAIZUKA_ANCHOR_SCALE,
  KAIZUKA_SLOT0_PROFILE,
} from '../../../../src/runtime/procedural/tree/kaizuka/kaizukaShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 kzkCardAlpha 函数全文（SDF 单一来源比对用；首个 \n} 即函数闭合） */
const sdfOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float kzkCardAlpha(vec2 kzkUv, float kzkRand)');

/** GLSL mix 的 JS 同构（导数门/隆起端点 JS 锚用——可解析/亚像素两域行为自证） */
const mixJs = (a: number, b: number, t: number): number => a * (1 - t) + b * t;

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('鳞卡/皮材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    for (const material of [track(createKaizukaNeedleMaterial()), track(createKaizukaBarkMaterial())]) {
      expect(Object.prototype.hasOwnProperty.call(material, 'uniforms'), '材质级 uniforms（服务扫描面）').toBe(true);
      const materialUTime = materialUniformsOf(material).uTime;
      expect(materialUTime).toBeDefined();
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime); // 同对象引用
      expect(shader.vertexShader).toContain('uniform float uTime;');
    }
  });

  it('材质挂场景被逐帧驱动（材质级 → 程序 uniform 闭环）', () => {
    const needle = track(createKaizukaNeedleMaterial());
    const bark = track(createKaizukaBarkMaterial());
    const clock = new TimeUniformService();
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), needle));
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), bark));
    clock.frame(0, scene);
    expect(materialUniformsOf(needle).uTime!.value).toBe(0);
    clock.frame(1000, scene);
    expect(materialUniformsOf(needle).uTime!.value).toBeCloseTo(1, 10); // 服务写一次两边生效
    expect(materialUniformsOf(bark).uTime!.value).toBeCloseTo(1, 10);
  });
});

describe('风动契约（D19.7 + 判定 8：两成分——整冠主成分，顶梢成分不消费）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）', () => {
    const needle = assemble(track(createKaizukaNeedleMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(needle.vertexShader).toContain(decl);
    }
    expect(needle.vertexShader).toContain('fract(sin(aSeed * 113.219 + 5.8)'); // 整树相位 = hash(aSeed)——常数与先例相位流（juniperus 111.413/88.523 + sway 77.669–107.317）去相关
    expect(needle.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 85.729 + 7.6)'); // 颤动相位 = hash(aSeed+卡身份)——个体 + 逐卡双相位差
    // 零除 aSeed（缺省属性 0 路径无 NaN 风险）
    expect(needle.vertexShader + needle.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('两成分在位：整冠 0.32Hz×0.02（主成分）/ 末级鳞枝微颤 2.0Hz×0.016（aBend）；顶梢成分零在位；频率 = profile Hz × 2π JS 锚', () => {
    const needle = assemble(track(createKaizukaNeedleMaterial()), THREE.ShaderLib.physical);
    // 成分①：整冠低频小幅摆（主成分——密实柱冠质量体；Spec §5.4 承接推导 Inferred）
    expect(needle.vertexShader).toContain('kzkWindH * kzkWindH * 0.02 * sin(uTime * 2.0106');
    // 成分②：末级鳞枝细幅微颤（幅/频均低于水杉羽状 0.055/2.6Hz——硬质密质读向；aBend 权重，组 0 恒 0 免颤）
    expect(needle.vertexShader).toContain('aBend * 0.016 * sin(uTime * 12.5664');
    // 顶梢成分零在位（slot 谱全柱无独立顶梢——族内可选·雪松消费位；判定 8 第四例）
    expect(needle.vertexShader).not.toContain('kzkLead');
    expect(count(needle.vertexShader, 'sin(uTime')).toBe(2); // 恰两成分
    // 频率 JS 锚：windTier/FringeFrequency (Hz) × 2π → rad/s 字面量（4 位小数一致）
    expect((0.32 * Math.PI * 2).toFixed(4)).toBe('2.0106');
    expect((2.0 * Math.PI * 2).toFixed(4)).toBe('12.5664');
    // profile 同源锚（材质字面量 = profile wind 组冻结值）
    expect(KAIZUKA_SLOT0_PROFILE.wind.windTierAmplitude).toBe(0.02);
    expect(KAIZUKA_SLOT0_PROFILE.wind.windTierFrequency).toBe(0.32);
    expect(KAIZUKA_SLOT0_PROFILE.wind.windFringeAmplitude).toBe(0.016);
    expect(KAIZUKA_SLOT0_PROFILE.wind.windFringeFrequency).toBe(2.0);
    expect(KAIZUKA_SLOT0_PROFILE.wind.windLeaderAmplitude).toBe(0); // 顶梢零值消费占位（不消费第四例）
    // 主成分排位（tier 幅 > fringe——密实质量体主成分）+ family 快颤链 9–23 rad/s 内带（12.57）
    expect(0.02).toBeGreaterThan(0.016);
    expect(2.0 * Math.PI * 2).toBeGreaterThan(9);
    expect(2.0 * Math.PI * 2).toBeLessThan(23);
    expect(2.0).toBeLessThan(2.6); // 频率低于水杉羽状高频细颤（密质读向）
    expect(0.016).toBeLessThan(0.055); // 幅度小于水杉羽状软单元
  });

  it('整冠摆鳞卡/皮同公式（同串出现——皮不动叶动会撕裂穿帮）；#8 同源红线：树高锚 === KAIZUKA_ANCHOR_SCALE.windAnchorHeight（×0.13333 锚同步轮）', () => {
    const needle = assemble(track(createKaizukaNeedleMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createKaizukaBarkMaterial()), THREE.ShaderLib.physical);
    const tierCore = 'kzkWindH * kzkWindH * 0.02 * sin(uTime * 2.0106';
    expect(needle.vertexShader).toContain(tierCore);
    expect(bark.vertexShader).toContain(tierCore); // 同公式同相位
    // #8 红线（D46 第 8 条首个消费成员——硬性）：材质内树高锚值 = import 派生 KAIZUKA_ANCHOR_SCALE.windAnchorHeight，禁另设锚常数
    expect(KAIZUKA_WIND_ANCHOR_HEIGHT).toBe(KAIZUKA_ANCHOR_SCALE.windAnchorHeight); // import 同源（非独立常数）
    expect(KAIZUKA_WIND_ANCHOR_HEIGHT).toBe(KAIZUKA_SLOT0_PROFILE.totalHeight); // 锚同步轮断言（profile slot-0 本源 7.5——6–9m 级）
    expect((1 / KAIZUKA_WIND_ANCHOR_HEIGHT).toFixed(5)).toBe('0.13333');
    expect(needle.vertexShader).toContain('position.y * 0.13333');
    expect(bark.vertexShader).toContain('position.y * 0.13333');
    expect(needle.vertexShader).not.toContain('position.y * 0.12500'); // 圆柏锚不串种（8 ≠ 7.5）
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    for (const material of [track(createKaizukaNeedleMaterial()), track(createKaizukaBarkMaterial())]) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1); // 注入锚点原句保留
    }
  });
});

describe('三帧卡 SDF 与透光', () => {
  it('alphaTest 0.5 + alphaToCoverage；片元含 SDF 计算式并写入 alpha（三帧统一写入）', () => {
    const material = track(createKaizukaNeedleMaterial());
    expect(material.alphaTest).toBe(0.5);
    expect(material.alphaToCoverage).toBe(true); // MSAA 抗锯边（不 transparent——实例化灾难）
    const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float kzkCardAlpha('); // 三帧 SDF 函数（单一来源生成器）
    expect(fragmentShader).toContain('kzkCardAlpha(vUv, vLeafRand)');
    expect(fragmentShader).toContain('diffuseColor.a = kzkAlpha;'); // alphatest_fragment 上游写入
    expect(count(fragmentShader, 'diffuseColor.a = kzkAlpha;')).toBe(1);
  });

  it('三帧路由：绳卡 v∈[0,1) / 浆果卡 v∈[1,2) / 刺卡 v∈[2,3)——阈值 1.0/2.0（SDF 三工厂同串 + 果色层路由在皮材质 + 深度同 SDF）', () => {
    const leaf = assemble(track(createKaizukaNeedleMaterial()), THREE.ShaderLib.physical);
    expect(leaf.fragmentShader).toContain('if (kzkUv.y < 1.0)'); // SDF 帧判据（绳卡）
    expect(leaf.fragmentShader).toContain('} else if (kzkUv.y < 2.0)'); // SDF 帧判据（浆果 → 刺卡）
    const bark = assemble(track(createKaizukaBarkMaterial()), THREE.ShaderLib.physical);
    expect(bark.fragmentShader).toContain('if (kzkUv.y < 1.0)'); // 皮材质注入同一 SDF 生成器（单一来源——皮/叶/深度三工厂同串）
    expect(bark.fragmentShader).toContain('if (vUv.y >= 1.0)'); // 色层浆果域（沿 metasequoia/juniperus：器官卡入组 0——色层路由在皮材质）
    expect(bark.fragmentShader).toContain('diffuseColor.a = kzkAlpha;'); // 皮域恒 1 实心 / 浆果域圆端带
    expect(leaf.fragmentShader).not.toContain('if (vUv.y >= 1.0)'); // 叶材质零果色层（组 1 纯双叶帧）
    expect(leaf.fragmentShader).not.toContain('kzkConeM');
    const depth = assemble(track(createKaizukaNeedleDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('kzkUv.y < 1.0'); // 深度同路由（表面/影一致）
    expect(depth.fragmentShader).toContain('kzkUv.y < 2.0');
  });

  it('绳卡形态第 3 语言第二成员（零新语言）：对生行窗列（24 绳单元 High）+ 四列域 + 邻列半节距错位 + 奇偶行斜切 + 细杆包络 + 中轴渐细（JS 数值锚）+ 隆起微调 kzkDome（判定 3③）', () => {
    const { fragmentShader } = assemble(track(createKaizukaNeedleMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('kzkP.y * 24.0 + kzkRand * 24.0'); // N = 24 绳单元（profile rosetteNeedles 24 High 基准 → 冻结单 24/14/8——同语言第二成员零新分档）
    expect(KAIZUKA_SLOT0_PROFILE.rosetteNeedles).toBe(24); // profile 直采源锚
    expect(fragmentShader).toContain('float kzkRk = floor(clamp(kzkUv.x, 0.001, 0.999) * 4.0);'); // 四列域（鳞叶交互对生四列贴枝——种级机制承接）
    expect(fragmentShader).toContain('kzkS += mod(kzkRk, 2.0) * 0.5 + kzkP.x * kzkDir * 0.30;'); // 邻列半节距错位（decussate stagger——绳股编织主载体）+ 单元界斜切
    expect(fragmentShader).toContain('float kzkDir = 1.0 - 2.0 * mod(kzkK, 2.0);'); // 奇偶行斜向交替
    // 导数感知亚像素退化门（第四次消费——同型直承）：近景可解析度 = max(节距门, 卡宽门)
    expect(fragmentShader).toContain('float kzkPitchPx = 1.0 / max(fwidth(kzkP.y) * 24.0, 1e-4);'); // 节距 px = 卡长px/N = 1/(N·|∇v|)（High 24——含姿态透视缩并）
    expect(fragmentShader).toContain('float kzkRead = max(smoothstep(0.9, 1.3, kzkPitchPx), smoothstep(3.0, 12.0, 1.0 / max(fwidth(kzkP.x), 1e-4)));'); // 双门 max（阈值带压近景主体之下——近景保护）
    // 隆起微调（判定 3③——唯一 SDF 改写点，弱承重单源注记）：列内横向圆顶
    expect(fragmentShader).toContain('float kzkColU = fract(clamp(kzkUv.x, 0.001, 0.999) * 4.0);'); // 列内横向坐标
    expect(fragmentShader).toContain('float kzkDome = 0.94 + 0.06 * sin(3.14159 * kzkColU);'); // 圆顶系数（0.94 缘 ↔ 1.00 心——「圆柏鳞形叶与龙柏鳞状叶相比更为扁平」[4] 对比句弱承重）
    expect(fragmentShader).toContain('float kzkDuty = mix(1.00, 0.80 * kzkDome, kzkRead);'); // 带占（H1 + 隆起门控——亚像素恒 1.00 / 可解析 0.80×dome）
    expect(fragmentShader).toContain('float kzkBand = min(kzkF, kzkDuty - kzkF);'); // 绳单元带（带占经门）
    // 隆起 JS 锚：列心 dome = 1.00 → duty 0.80 = 圆柏原值（列心逐位不动）；列缘 0.752 肩部收窄（隆起读向）
    const domeCenter = 0.94 + 0.06 * Math.sin(Math.PI * 0.5);
    const domeEdge = 0.94 + 0.06 * Math.sin(Math.PI * 0.02);
    expect(domeCenter).toBeCloseTo(1.0, 10); // 列心 = 1（带占 0.80 同圆柏）
    expect(0.94 + 0.06 * Math.sin(0)).toBeCloseTo(0.94, 10); // 列界（colU→0）= 0.94 下限（6% 收窄幅）
    expect(domeEdge).toBeGreaterThan(0.94); // 全域 > 0.94 下限
    expect(domeEdge).toBeLessThan(0.944); // 近缘 < 0.944（肩部收窄带）
    expect(domeEdge).toBeLessThan(domeCenter); // 列缘 < 列心（隆起圆顶单调性）
    expect(mixJs(1.0, 0.8 * domeCenter, 1)).toBeCloseTo(0.8, 10); // 可解析列心 → 0.80 原值（圆柏同型）
    expect(mixJs(1.0, 0.8 * domeEdge, 1)).toBeGreaterThan(0.75); // 可解析列缘 → 0.752 肩部收窄（隆起）
    expect(mixJs(1.0, 0.8 * domeCenter, 0)).toBe(1.0); // 亚像素域 → 1.00（绳隙→带色收敛——H1 逐位保持，隆起不稀释中距覆盖）
    expect(fragmentShader).toContain('float kzkAa = max(0.02, fwidth(kzkD) * (1.0 - kzkRead));'); // H3 AA 坡宽导数化（亚像素 ≈1px 覆盖 AA / 可解析恒 0.02 原值）
    expect(fragmentShader).toContain('float kzkSolidify(float kzkA0, float kzkRead0)'); // H3b 剪影厚度保持重映射（绳卡/刺卡共用——kzkRead 门控）
    expect(fragmentShader).toContain('kzkA = kzkSolidify(clamp(kzkD / kzkAa + 0.5, 0.0, 1.0), kzkRead);'); // 绳卡剪影重映射（同一 kzkRead 门）
    // H3b 剪影厚度保持 JS 锚：可解析域 → 原值；亚像素域低尾裁除/高段饱和
    const remapJs = (alpha: number, read: number): number => Math.min(1, Math.max(0, (alpha + (1 - read) * 0.19 - 0.25) / 0.24));
    expect(mixJs(remapJs(0.6, 0), 0.6, 1)).toBe(0.6); // kzkRead=1 → 原值（重映射不消费）
    expect(remapJs(0.60, 0)).toBe(1); // 高段 → 1.0（A2C 4/4 全绿饱和）
    expect(remapJs(0.17, 0)).toBeLessThan(0.5); // 亚像素低尾 → alphaTest 0.5 裁除（淡染尾清除）
    expect(Math.max(0.02, 0.5 * (1 - 1))).toBe(0.02); // 可解析域坡宽 → 0.02 原值（近景逐位不动）
    expect(Math.max(0.02, 0.5 * (1 - 0))).toBeCloseTo(0.5, 10); // 亚像素域坡宽 = fwidth(d)（≈1px 覆盖 AA）
    expect(fragmentShader).toContain('0.5 * sqrt(sin(3.14159 * clamp(kzkP.y, 0.005, 0.995))) * (0.82 + 0.18 * kzkP.y)'); // 细杆轮廓包络（半椭圆端帽 + 基部微收——结构直承零改动）
    expect(fragmentShader).toContain('float kzkRachis = mix(0.014, 0.007, kzkP.y) - abs(kzkP.x);'); // 中轴渐细条（近连续不断裂）
    expect(fragmentShader).toContain('float kzkD = max(min(kzkSil, kzkBand), kzkRachis);'); // (杆 ∩ 带) ∪ 中轴（合成距离）
    // 密度不随卡尺度稀释 JS 锚（012.2 羽卡亚像素教训——判定 4 同判）：卡幅带
    // 0.24–0.32（profile rosetteCardMin/Span 族终值带直采）÷ N=24 → 绳节距 10–13.3mm
    const { rosetteCardMin, rosetteCardSpan, rosetteNeedles } = KAIZUKA_SLOT0_PROFILE;
    expect(rosetteCardMin / rosetteNeedles).toBeGreaterThan(0.004); // 最小节距 > 4mm（近景可辨——非亚像素）
    expect((rosetteCardMin + rosetteCardSpan) / rosetteNeedles).toBeLessThan(0.02); // 最大节距 < 2cm（细密绳状——非粗条读向）
    expect(rosetteCardMin).toBeGreaterThanOrEqual(0.18); // 族密度先验带下界（0.18–0.32 终值带内）
  });

  it('刺卡帧（幼态梢 minority——cedrus sin 单针机制复用、juniperus 同位做法）：指数 0.65 披针-钻形最宽 ≈0.35（JS 锚）+ 两条白粉带色层（帧门 + 双带位）+ 刺卡独立门同构', () => {
    const needle = assemble(track(createKaizukaNeedleMaterial()), THREE.ShaderLib.physical);
    const { fragmentShader } = needle;
    expect(fragmentShader).toContain('float kzkEnv = sin(3.14159 * pow(kzkNd, 0.65));'); // sin 单针包络（cedrus 机制复用；种级刺叶同形零改写——同种 J. chinensis）
    expect(Math.pow(0.5, 1 / 0.65)).toBeGreaterThan(0.3); // 最宽中下段 ≈0.344（种级「披针形，先端渐尖」+ "awl" 折中——vs 雪松 1.55 最宽 0.60 上部较宽）
    expect(Math.pow(0.5, 1 / 0.65)).toBeLessThan(0.4);
    // 两条白粉带（刺叶上面气孔带 FRPS 种级 Verified 承接——近景两调来源；帧门防绳卡误染）
    expect(fragmentShader).toContain('float kzkSpine = step(2.0, vUv.y);'); // v ≥ 2 刺卡帧门（双叶帧色层分化）
    expect(fragmentShader).toContain('abs(abs(vUv.x - 0.5) - 0.18)'); // 双带位 0.5±0.18（横贯刺叶上面的两条气孔带）
    expect(fragmentShader).toContain('kzkLight = mix(kzkLight, kzkLight * vec3(1.17, 1.19, 1.15), kzkSpine * kzkStoma * 0.55);'); // 白粉带提亮（帧门相乘——绳卡帧 kzkSpine=0 不作用）
    expect(fragmentShader).toContain('0.5 * kzkEnv - abs(kzkUv.x - 0.5)'); // 单针对称包络（cedrus 同式）
    expect(fragmentShader).toContain('float kzkSpineRead = smoothstep(1.2, 4.5, 1.0 / max(fwidth(kzkUv.x - 0.5), 1e-4));'); // 刺卡独立门（同构直承——1.2–4.5px 带宽门）
    expect(fragmentShader).toContain('kzkA = kzkSolidify(clamp((0.5 * kzkEnv - abs(kzkUv.x - 0.5)) / 0.02 + 0.5, 0.0, 1.0), kzkSpineRead);'); // 刺卡剪影厚度保持（H3b 共用重映射）
  });

  it('浆果帧轮廓：v 埧圆端带（u = 逐果熟度色档常量——双熟度分类走 u 域；交叉双卡承载体积读向）；横向结构负面断言锁弱化记档', () => {
    const bark = assemble(track(createKaizukaBarkMaterial()), THREE.ShaderLib.physical);
    expect(bark.fragmentShader).toContain('kzkAlpha = kzkCardAlpha(vUv, 0.0);'); // 器官轮廓 = 三帧生成器圆端带（单一来源；aLeafRand 恒 0 传常数）
    expect(bark.fragmentShader).toContain('clamp((0.5 - abs(kzkCb - 0.5)) / 0.08 + 0.5, 0.0, 1.0)'); // 圆端带（器官 AA 肩 0.08——mm 级器官口径）
    // 横向盘形裁切不可表达（u = 色档常量）：弱化记档（缺口候选②）——负面断言防回归
    expect(bark.fragmentShader).not.toContain('kzkCw');
    expect(bark.fragmentShader).not.toContain('kzkDisc');
    const depth = assemble(track(createKaizukaNeedleDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('0.5 - abs(kzkCb - 0.5)'); // 深度同串圆端带（单一来源——浆果卡 aLeafRand=0 走实心守卫）
  });

  it('深度材质（针影裁切）：同一 SDF + RGBADepthPacking + 组 0 守卫实心 + USE_UV + alphaTest；风动不进 depth；零噪声库注入', () => {
    const material = track(createKaizukaNeedleDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBeGreaterThan(0);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('kzkCardAlpha(vUv, vLeafRand)');
    expect(shader.fragmentShader).toContain('step(0.0001, vLeafRand)'); // 组 0 aLeafRand=0 → 实心（皮圆柱/浆果卡 uv 域不误裁）；叶卡非零 → 三帧裁切
    expect(shader.vertexShader).toContain('attribute float aLeafRand;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入——SDF 零噪声引用（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21'); // 噪声库整体未挂（SDF 引入噪声即编译暴雷——保护性约束）
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫（组 1 双叶帧均透光——绳卡主导定档无域门）', () => {
    const { fragmentShader } = assemble(track(createKaizukaNeedleMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(fragmentShader).toContain('directionalLights[0]');
    expect(fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
  });
});

describe('物种配方锚定（Spec kaizuka-reference 1.1 §5.1/§5.2/§5.3/§风动——profile 导入值交叉锚）', () => {
  it('鲜绿/翠绿域基色（族内第 5 色相数据点）：构造中点 #406d46 = profile 严格中点 JS 锚；受光色差端点 = shade/sun 对构造中点 sRGB 比值 × 0.65 软化（JS 锚——算术对称）；冠基 1.125 = #8 同源 crownBaseHeight', () => {
    const { fragmentShader } = assemble(track(createKaizukaNeedleMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain(`float kzkExp = clamp((vTreePos.y - ${KAIZUKA_ANCHOR_SCALE.crownBaseHeight.toFixed(3)}) / 3.5, 0.0, 1.0);`); // 冠基 1.125 = #8 同源 KAIZUKA_ANCHOR_SCALE.crownBaseHeight（7.5 × 0.15）
    expect(KAIZUKA_ANCHOR_SCALE.crownBaseHeight).toBeCloseTo(KAIZUKA_SLOT0_PROFILE.trunkHeightRatio * KAIZUKA_SLOT0_PROFILE.totalHeight, 10); // 同源推导自证
    expect(fragmentShader).toContain('vec3 kzkLight = mix(vec3(0.790, 0.827, 0.833), vec3(1.210, 1.173, 1.167), kzkExp);'); // 荫深绿 ↔ 阳鲜绿亮（Spec §5.1 四源同向 Verified——vs 圆柏深绿蓝灰霜调：偏鲜亮灰霜调弱）
    // 端点 JS 锚（cedrus 构造中点式）：mid = sun/shade 严格中点（未取整）；端点 = 1 ∓ 0.65 × (1 − shade/mid) / 1 + 0.65 × (sun/mid − 1)
    const sun = KAIZUKA_SLOT0_PROFILE.needleMaterial.needleColorSun;
    const shade = KAIZUKA_SLOT0_PROFILE.needleMaterial.needleColorShade;
    const ch = (hex: number, shift: number): number => (hex >> shift) & 0xff;
    for (const shift of [16, 8, 0]) {
      const mid = (ch(sun, shift) + ch(shade, shift)) / 2;
      expect(1 - 0.65 * (1 - ch(shade, shift) / mid)).toBeGreaterThan(0.75);
      expect(1 - 0.65 * (1 - ch(shade, shift) / mid)).toBeLessThan(0.9);
      expect(1 + 0.65 * (ch(sun, shift) / mid - 1)).toBeGreaterThan(1.1);
      expect(1 + 0.65 * (ch(sun, shift) / mid - 1)).toBeLessThan(1.3);
    }
    // 算术对称自证（荫端 + 阳端 = 2.000 —— 暴露度 0.5 处 = 中点色 ×1.000）
    expect(0.790 + 1.210).toBeCloseTo(2.0, 3);
    expect(0.827 + 1.173).toBeCloseTo(2.0, 3);
    expect(0.833 + 1.167).toBeCloseTo(2.0, 3);
    // vs 圆柏端点差分：龙柏荫端更高（鲜绿域灰霜调弱——深绿暗端不压灰蓝）
    expect(0.833).toBeGreaterThan(0.789);
  });

  it('无两面色差（鳞叶四列贴枝——同圆柏口径）：零 gl_FrontFacing + 零两面端点（负面断言）；深度 pass 同零', () => {
    const needle = assemble(track(createKaizukaNeedleMaterial()), THREE.ShaderLib.physical);
    expect(needle.fragmentShader).not.toContain('gl_FrontFacing'); // 无两面色差（needleFaceContrast 省略即语义）
    expect(needle.fragmentShader).not.toContain('kzkFace');
    const depth = assemble(track(createKaizukaNeedleDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).not.toContain('gl_FrontFacing'); // 深度 pass 只裁 alpha，无面色语义
    expect('needleFaceContrast' in KAIZUKA_SLOT0_PROFILE.needleMaterial).toBe(false); // profile 省略即「无两面差」语义（契约零缺口消费）
  });

  it('白粉 0.06 弱档（灰霜调弱差异结论——vs 圆柏 0.15 档 JS 锚）+ 新梢淡黄绿 12% 卡（0.26 × 0.45）', () => {
    const { fragmentShader } = assemble(track(createKaizukaNeedleMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('mix(vec3(1.0), vec3(1.017, 1.012, 1.024), kzkExp * 0.06)'); // 白粉弱档（B > R > G 去饱和冷灰——灰霜调弱：鲜绿主导）
    expect(KAIZUKA_SLOT0_PROFILE.needleMaterial.needleGlaucousBloom).toBe(0.06); // profile 直采源锚
    expect(1 + (0.06 / 0.35) * (1.10 - 1)).toBeCloseTo(1.017, 2); // cedrus 0.35 → (1.10,1.07,1.14) 的等比弱化自证
    expect(1 + (0.06 / 0.35) * (1.14 - 1)).toBeCloseTo(1.024, 2);
    expect(0.06).toBeLessThan(0.15); // vs 圆柏 0.15 档——灰霜调弱（Spec §5.1 差分结论）
    expect(fragmentShader).toContain('step(fract(vLeafRand * 7.717 + 0.41), 0.12)'); // 新梢份额（needleJuvenility 0.26 × 新梢少数相 0.45 ≈ 0.117 → 0.12）
    expect(KAIZUKA_SLOT0_PROFILE.needleMaterial.needleJuvenility * 0.45).toBeCloseTo(0.12, 2);
    expect(fragmentShader).toContain('vec3(1.14, 1.15, 0.88)'); // 新梢淡黄绿（FRPS「幼嫩时淡黄绿色」原句直证——黄端较圆柏 (1.12,1.15,0.95) 更亮黄）
  });

  it('鲜绿基色 #406d46（= profile needleMaterial 严格中点 JS 锚）；糙度 0.64 同种蜡质鳞叶（family 链位）；糙度两面同值', () => {
    const needle = track(createKaizukaNeedleMaterial());
    const hex = needle.color.getHex();
    expect(hex).toBe(0x406d46); // 构造中点（暴露度 0.5 处即此色——cedrus 常绿单卡先例）
    const sun = KAIZUKA_SLOT0_PROFILE.needleMaterial.needleColorSun;
    const shade = KAIZUKA_SLOT0_PROFILE.needleMaterial.needleColorShade;
    expect(hex).toBe(((Math.round((((sun >> 16) & 0xff) + ((shade >> 16) & 0xff)) / 2) << 16)
      | (Math.round((((sun >> 8) & 0xff) + ((shade >> 8) & 0xff)) / 2) << 8)
      | Math.round((((sun >> 0) & 0xff) + ((shade >> 0) & 0xff)) / 2)) & 0xffffff); // = sun/shade 严格中点（profile 直采源锚）
    expect(sun).toBe(0x548a58); // profile 冻结值（鲜绿亮端——四源 Verified）
    expect(shade).toBe(0x2b5034); // profile 冻结值（深绿暗端——绿主导暗端无圆柏灰蓝底）
    expect(needle.roughness).toBe(0.64); // 同种鳞叶硬质蜡质贴生（种级同型直采——工程设定 family 链：樟 0.50 < 圆柏/龙柏 0.64 < 雪松 0.66）
    expect(needle.metalness).toBe(0);
  });

  it('背光透射（密实柱冠·低幅 0.26——判定 9 圆柏密质低幅同判带内取值）：家族链 圆柏 0.28 > 龙柏；透射色鲜绿向', () => {
    const { fragmentShader } = assemble(track(createKaizukaNeedleMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('* pow(kzkBack, 3.0) * kzkTransVar * kzkAlpha * 0.26;');
    expect(fragmentShader).toContain('vec3(0.48, 0.74, 0.44)'); // 鲜绿（鲜绿/翠绿域冠透光读向——vs 圆柏深青绿 (0.42,0.70,0.48)）
    expect(0.26).toBeLessThan(0.28); // < 圆柏 0.28（密实连续柱冠——≥90% 鳞叶密覆 + 无层隙，带内微收）
    expect(0.26).toBeGreaterThan(0.22); // > 樟 0.22（族内链非尾底）
    expect(fragmentShader).not.toContain('* 0.28;'); // 圆柏幅值不串种
    expect(fragmentShader).not.toContain('* 0.38;'); // 雪松幅值不串种
    expect(fragmentShader).not.toContain('* 0.46;'); // 水杉幅值不串种
  });

  it('浆果域双熟度双色（皮材质分支，冻结域 v∈[1,2)）：u ≥ 0.5 翌年霜蓝熟 / u < 0.5 当年绿幼 + 霜蓝线性端点 JS 锚（B 主导纯调差分断言）+ coneClassRatio profile 锚', () => {
    const { fragmentShader } = assemble(track(createKaizukaBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float kzkMatC = step(0.5, vUv.x);'); // 熟度分类门（u 域阈值 0.5——冻结接口 3 先例名路线，零新增 attribute）
    expect(fragmentShader).toContain('vec3 kzkConeM = vec3(0.078, 0.144, 0.342) * (0.85 + 0.30 * kzkMg);'); // 霜蓝果体（coneColorMature 0x4f6a9e——FRPS「球果蓝色，微被白粉」原句直证 Verified）
    expect(fragmentShader).toContain('vec3 kzkConeY = vec3(0.093, 0.165, 0.056) * (0.88 + 0.24 * kzkYg);'); // 绿幼果（coneColorYoung 0x567143——异年并存机制承接绿端）
    expect(fragmentShader).toContain('vec3 kzkCone = mix(kzkConeY, kzkConeM, kzkMatC);'); // 双熟度并存（判定 6）
    // 线性端点 JS 锚（sRGB→线性换算自证）
    const s2l = (c: number): number => Math.pow((c / 255 + 0.055) / 1.055, 2.4);
    const mature = KAIZUKA_SLOT0_PROFILE.coneColorMature;
    const young = KAIZUKA_SLOT0_PROFILE.coneColorYoung;
    expect(mature).toBe(0x4f6a9e); // profile 冻结值（霜蓝——判定 6 唯一改写点）
    expect(young).toBe(0x567143);
    expect(s2l((mature >> 16) & 0xff)).toBeCloseTo(0.078, 2);
    expect(s2l((mature >> 8) & 0xff)).toBeCloseTo(0.144, 2);
    expect(s2l(mature & 0xff)).toBeCloseTo(0.342, 2);
    expect(s2l((young >> 16) & 0xff)).toBeCloseTo(0.093, 2);
    expect(s2l((young >> 8) & 0xff)).toBeCloseTo(0.165, 2);
    expect(s2l(young & 0xff)).toBeCloseTo(0.056, 2);
    // 霜蓝纯调差分断言（vs 圆柏暗蓝紫底暗褐调 (0.042,0.044,0.084)）：B 主导亮蓝（B > 2R 且 B > 2G——蓝调显强；R≈G 无紫褐底）
    expect(s2l(mature & 0xff)).toBeGreaterThan(s2l((mature >> 16) & 0xff) * 2);
    expect(s2l(mature & 0xff)).toBeGreaterThan(s2l((mature >> 8) & 0xff) * 2);
    expect(Math.abs(s2l((mature >> 16) & 0xff) - s2l((mature >> 8) & 0xff))).toBeLessThan(0.07); // R≈G（无紫红偏）
    expect(s2l(mature & 0xff)).toBeGreaterThan(s2l(0x52)); // B 端亮于圆柏整果最亮通道（亮蓝非暗蓝紫）
    expect(KAIZUKA_SLOT0_PROFILE.coneClassRatio).toBe(0.72); // 霜熟果主导 0.72（几何 posHash 编码——账目归 3a，分类比例 profile 锚）
    expect(fragmentShader).toContain('1.0 - smoothstep(0.32, 0.50, abs(kzkCs - 0.5)) * 0.18'); // 两端收边暗（近球明暗读向）
  });

  it('果白粉霜层（「微被白粉」FRPS Verified——三档保留）：加性白蓝覆层 + 霜量逐果浮动（微被 = 较圆柏 0.22–0.46 收）+ 蜡质果霜糙度定值 0.58/0.45', () => {
    const high = assemble(track(createKaizukaBarkMaterial()), THREE.ShaderLib.physical);
    expect(high.fragmentShader).toContain('kzkConeM = mix(kzkConeM, vec3(0.235, 0.265, 0.320), 0.14 + 0.14 * kzkMg);'); // 白粉霜覆层（霜量 0.14–0.28 随 u 档浮动——白蓝亮端覆层）
    expect(0.14).toBeLessThan(0.22); // 微被 = 圆柏霜量下界之下
    expect(high.fragmentShader).toContain('roughnessFactor = mix(0.58, 0.45, step(0.5, vUv.x));'); // 浆果帧糙度定值（绿幼果 0.58 / 霜蓝熟果 0.45 蜡质果霜微泽——种级同型直采）
    // 白霜层三档保留（中距霜蓝果点布冠 = Spec §7 中距身份信号——juniperus 同判分化 vs cedrus Mid 去白粉）
    for (const level of ['mid', 'low'] as const) {
      const shader = assemble(track(createKaizukaBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader, `${level} 白霜层保留`).toContain('vec3(0.235, 0.265, 0.320)');
      expect(shader.fragmentShader, `${level} 双色并存保留`).toContain('vec3 kzkCone = mix(kzkConeY, kzkConeM, kzkMatC);');
      expect(shader.fragmentShader, `${level} 糙度定值保留`).toContain('mix(0.58, 0.45, step(0.5, vUv.x))');
    }
  });

  it('第 16 树皮种级同型（灰-灰褐纵长条片剥落）：深灰基 + 周向 24 × 纵向 #8 派生 72 段频率（段长 ⊂ barkUnit 域 JS 锚——KAIZUKA_ANCHOR_SCALE 推导自证）+ 沟半宽 0.08+0.09×0.55（JS 锚）+ 三调色端点（JS 锚）+ R ≥ G ≥ B 灰-灰褐轴', () => {
    const bark = track(createKaizukaBarkMaterial());
    expect(bark.color.getHex()).toBe(0x595955); // barkBaseColor（种级「树皮深灰色，纵裂，成条片开裂」Verified 承接）
    expect(KAIZUKA_SLOT0_PROFILE.bark.barkBaseColor).toBe(0x595955); // profile 直采源锚
    const { fragmentShader } = assemble(track(createKaizukaBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('vUv.x * 24.0 + kzkBarkWarp * 1.5'); // 周向 24 条片列（trunk.radial 12 × 2 奈奎斯特——周向归 trunk.radial 分工记档）
    expect(fragmentShader).toContain('vUv.y * 72.0 + kzkBarkWarp * 0.6'); // 纵向 72 段频率/管程（#8 同源派生 KAIZUKA_BARK_SEG_FREQ）
    // #8 皮频率推导自证：段长 = 锚高 / (0.92 × F) ⊂ barkUnitMin + barkUnitSpan 推导域
    expect(KAIZUKA_BARK_SEG_FREQ).toBe(72);
    expect(KAIZUKA_BARK_SEG_FREQ).toBe(Math.round(KAIZUKA_ANCHOR_SCALE.windAnchorHeight / (0.92 * (KAIZUKA_ANCHOR_SCALE.barkUnitMin + KAIZUKA_ANCHOR_SCALE.barkUnitSpan * 0.5)))); // import 派生（非独立常数）
    const segLen = KAIZUKA_ANCHOR_SCALE.windAnchorHeight / (0.92 * KAIZUKA_BARK_SEG_FREQ);
    expect(segLen).toBeGreaterThan(KAIZUKA_ANCHOR_SCALE.barkUnitMin); // ≈0.113m ⊂ 0.0825–0.1425（#8 推导域）
    expect(segLen).toBeLessThan(KAIZUKA_ANCHOR_SCALE.barkUnitMin + KAIZUKA_ANCHOR_SCALE.barkUnitSpan);
    expect(KAIZUKA_SLOT0_PROFILE.bark.barkPlateMin).toBe(KAIZUKA_ANCHOR_SCALE.barkUnitMin); // profile bark 组 = #8 推导源同值（slot-0 消费锚点推导值）
    expect(fragmentShader).toContain('float kzkGh = 0.08 + 0.09 * 0.55;'); // 沟半宽（barkGrooveDepth 0.55 种级同型直采）
    expect(KAIZUKA_SLOT0_PROFILE.bark.barkGrooveDepth).toBe(0.55);
    const gh = 0.08 + 0.09 * 0.55;
    expect((1 - 2 * gh) / (2 * gh)).toBeGreaterThan(2.8); // 脊:沟 ≈ 2.86:1（中深端）
    expect((1 - 2 * gh) / (2 * gh)).toBeLessThan(3.0);
    expect(fragmentShader).toContain('1.0 - smoothstep(kzkGh - 0.035, kzkGh + 0.035, kzkDe)'); // 陡壁剖面（±0.035 急变）
    expect(fragmentShader).toContain('vec3(0.616, 0.585, 0.555), kzkRidge, kzkPlateau'); // 沟 ↔ 脊
    expect(fragmentShader).toContain('vec3(1.0), vec3(1.244, 1.173, 1.091), smoothstep(0.26, 0.40, kzkDe)'); // 脊侧（基色）→ 脊顶风化灰褐
    // 色端 JS 锚：barkGrooveColor/barkPlateColor 对基色 sRGB 比值 × 0.90/0.70 观感软化
    const base = 0x595955, plate = KAIZUKA_SLOT0_PROFILE.bark.barkPlateColor, groove = KAIZUKA_SLOT0_PROFILE.bark.barkGrooveColor;
    expect(plate).toBe(0x786f60);
    expect(groove).toBe(0x33302b);
    expect(1 - 0.9 * (1 - ((groove >> 16) & 0xff) / ((base >> 16) & 0xff))).toBeCloseTo(0.616, 2);
    expect(1 - 0.9 * (1 - ((groove >> 8) & 0xff) / ((base >> 8) & 0xff))).toBeCloseTo(0.585, 2);
    expect(1 - 0.9 * (1 - ((groove >> 0) & 0xff) / ((base >> 0) & 0xff))).toBeCloseTo(0.555, 2);
    expect(1 + 0.7 * (((plate >> 16) & 0xff) / ((base >> 16) & 0xff) - 1)).toBeCloseTo(1.244, 2);
    expect(1 + 0.7 * (((plate >> 8) & 0xff) / ((base >> 8) & 0xff) - 1)).toBeCloseTo(1.173, 2);
    expect(1 + 0.7 * (((plate >> 0) & 0xff) / ((base >> 0) & 0xff) - 1)).toBeCloseTo(1.091, 2);
    // 第 16 语言色相区分锁：脊顶乘子 R ≥ G ≥ B（灰-灰褐轴）
    expect(1.244).toBeGreaterThan(1.173);
    expect(1.173).toBeGreaterThan(1.091);
  });

  it('单色皮（判定 7——无 y-ramp 年龄轴）：零枝皮灰高位门/零幼枝灰绿梯度（负面断言）+ 断口沟固定深（无高位衰减）+ 干基暗化保留（家族惯例接地暗化）', () => {
    const { fragmentShader } = assemble(track(createKaizukaBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('kzkHi'); // 枝皮灰长纤维高位门不消费（圆柏 s04/s02 Observed 读向——kaizuka 无记述不编造）
    expect(fragmentShader).not.toContain('kzkTwig'); // 幼枝灰绿株内梯度不消费（单色皮——#26 不触发维持预判）
    expect(fragmentShader).not.toContain('jnpHi'); // 圆柏门变量不串种
    expect(fragmentShader).toContain('1.0 - kzkCross * 0.18'); // 横向断口沟固定深（无高位衰减轴——vs 圆柏 ×0.18→0.10 衰减的分化）
    expect(fragmentShader).not.toContain('0.18 - kzkHi'); // 高位衰减式不存在
    expect(fragmentShader).toContain('(1.0 - smoothstep(0.5, 2.0, vTreePos.y)) * 0.35'); // 干基暗化弱档保留（家族惯例接地暗化——非年龄轴）
    expect(fragmentShader).not.toContain('vec3(0.99, 1.04, 1.05)'); // 圆柏枝皮灰化乘子不串种
    expect(fragmentShader).not.toContain('vec3(0.95, 1.07, 0.92)'); // 圆柏幼枝灰绿乘子不串种
    // 皮域糙度无高位微泽项（vs 圆柏 -jnpHi×0.05 的分化）
    expect(fragmentShader).toContain('clamp(0.92 + (1.0 - kzkPlateau) * 0.04, 0.05, 1.0)');
  });

  it('皮域其余：长纤维翘边 + 断口沟 + 逐段深浅 + 纤维细纹（High）+ 段相位逐列错开', () => {
    const { fragmentShader } = assemble(track(createKaizukaBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('sin(kzkBg.y * 47.0 + kzkStripH * 6.28318) * 0.05'); // 长纤维条翘边（缘区高频细须——第 16 机制直承）
    expect(fragmentShader).toContain('1.0 - kzkEdgeZone * 0.12'); // 翘边缘区微暗（High）
    expect(fragmentShader).toContain('kzkStripH * 7.31'); // 纵向段相位逐列错开（断口交错——「不规则」剥落）
    expect(fragmentShader).toContain('0.92 + 0.16 * kzkSegH'); // 逐段深浅（剥落代际明暗）
    expect(fragmentShader).toContain('kzkGrain = facVnoise(vec2(vUv.x * 36.0, vUv.y * 2.5)'); // 纤维细纹（周向高频 × 纵向拉伸——条片表面长纤维拉丝，High）
    expect(fragmentShader).toContain('kzkBarkMul *= 0.97 + 0.06 * kzkGrain;'); // 细纹合成（High）
  });

  it('浆果帧糙度定值与皮域公式分流（皮材质二分支）；叶材质零器官定值', () => {
    const bark = assemble(track(createKaizukaBarkMaterial()), THREE.ShaderLib.physical);
    expect(bark.fragmentShader).toContain('clamp(0.92 + (1.0 - kzkPlateau) * 0.04, 0.05, 1.0)'); // 皮域糙度公式（else 分支）
    const needle = assemble(track(createKaizukaNeedleMaterial()), THREE.ShaderLib.physical);
    expect(needle.fragmentShader).not.toContain('mix(0.58, 0.45'); // 叶材质零器官定值（组 1 纯双叶帧）
    expect(needle.fragmentShader).not.toContain('kzkPlateau'); // 皮域变量不进叶材质（域隔离）
  });
});

describe('冻结接口 bundle（createKaizukaTreeMaterials(level, preset)——3a 入口调用面）', () => {
  it('返回 { needle, bark, depth } 三件套（bungeana 组织）；每次调用全 new；preset 忽略（常绿单卡占位期——传 default 与省略逐位一致）', () => {
    const set = createKaizukaTreeMaterials();
    track(set.needle); track(set.bark); track(set.depth);
    expect(set.needle).toBeInstanceOf(THREE.MeshStandardMaterial);
    expect(set.bark).toBeInstanceOf(THREE.MeshStandardMaterial);
    expect(set.depth).toBeInstanceOf(THREE.MeshDepthMaterial);
    // preset 忽略（D44 占位期——常绿单卡无第二卡路径；键与 GLSL 逐位一致）
    const setDefault = createKaizukaTreeMaterials('high', 'default');
    track(setDefault.needle); track(setDefault.bark); track(setDefault.depth);
    expect(setDefault.needle.customProgramCacheKey()).toBe(set.needle.customProgramCacheKey());
    expect(setDefault.bark.customProgramCacheKey()).toBe(set.bark.customProgramCacheKey());
    expect(setDefault.depth.customProgramCacheKey()).toBe(set.depth.customProgramCacheKey());
    const a = assemble(set.needle, THREE.ShaderLib.physical);
    const b = assemble(setDefault.needle, THREE.ShaderLib.physical);
    expect(a.vertexShader).toBe(b.vertexShader);
    expect(a.fragmentShader).toBe(b.fragmentShader);
    // 每次调用 new（D17）；签名至多 (level, preset) 两参
    const set2 = createKaizukaTreeMaterials();
    track(set2.needle); track(set2.bark); track(set2.depth);
    expect(set2.needle).not.toBe(set.needle);
    expect(set2.bark).not.toBe(set.bark);
    expect(set2.depth).not.toBe(set.depth);
    expect(createKaizukaTreeMaterials.length).toBeLessThanOrEqual(2); // (level, preset) 至多两参——无第三参
    // 与分立工厂同配方（bundle = 聚合非独立配方）
    const lone = track(createKaizukaNeedleMaterial('mid'));
    expect(set2.needle.customProgramCacheKey()).toBe(`kaizuka:needle+dither`);
    expect(lone.customProgramCacheKey()).toBe(`kaizuka:needle:mid+dither`);
  });

  it('bundle 档位透传：mid 档三件 = 分立 mid 工厂同键', () => {
    const set = createKaizukaTreeMaterials('mid');
    track(set.needle); track(set.bark); track(set.depth);
    expect(set.needle.customProgramCacheKey()).toBe(track(createKaizukaNeedleMaterial('mid')).customProgramCacheKey());
    expect(set.bark.customProgramCacheKey()).toBe(track(createKaizukaBarkMaterial('mid')).customProgramCacheKey());
    expect(set.depth.customProgramCacheKey()).toBe(track(createKaizukaNeedleDepthMaterial('mid')).customProgramCacheKey());
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {

  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createKaizukaNeedleMaterial()), track(createKaizukaNeedleMaterial('high')), THREE.ShaderLib.physical],
      [track(createKaizukaBarkMaterial()), track(createKaizukaBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createKaizukaNeedleDepthMaterial()), track(createKaizukaNeedleDepthMaterial('high')), THREE.ShaderLib.depth],
    ];
    for (const [defaultMaterial, highMaterial, lib] of pairs) {
      expect(defaultMaterial).not.toBe(highMaterial); // 每次调用 new（D17）
      expect(defaultMaterial.customProgramCacheKey()).toBe(highMaterial.customProgramCacheKey());
      expect(propsOf(defaultMaterial)).toEqual(propsOf(highMaterial)); // 材质关键属性逐位一致
      const a = assemble(defaultMaterial, lib);
      const b = assemble(highMaterial, lib);
      expect(a.vertexShader).toBe(b.vertexShader); // GLSL 全文逐位一致
      expect(a.fragmentShader).toBe(b.fragmentShader);
    }
  });

  it('分档缓存键 3×3 = 9 键互不相同（配方变即键变——分档间不共享 program）', () => {
    const keys = new Set<string>();
    const expectKey = (material: THREE.Material, key: string): void => {
      expect(material.customProgramCacheKey()).toBe(key);
      keys.add(material.customProgramCacheKey());
    };
    expectKey(track(createKaizukaNeedleMaterial()), 'kaizuka:needle+dither');
    expectKey(track(createKaizukaNeedleMaterial('mid')), 'kaizuka:needle:mid+dither');
    expectKey(track(createKaizukaNeedleMaterial('low')), 'kaizuka:needle:low+dither');
    expectKey(track(createKaizukaBarkMaterial()), 'kaizuka:bark+dither');
    expectKey(track(createKaizukaBarkMaterial('mid')), 'kaizuka:bark:mid+dither');
    expectKey(track(createKaizukaBarkMaterial('low')), 'kaizuka:bark:low+dither');
    expectKey(track(createKaizukaNeedleDepthMaterial()), 'kaizuka:needle-depth');
    expectKey(track(createKaizukaNeedleDepthMaterial('mid')), 'kaizuka:needle-depth:mid');
    expectKey(track(createKaizukaNeedleDepthMaterial('low')), 'kaizuka:needle-depth:low');
    expect(keys.size).toBe(9); // 9 键全异（kaizuka 前缀不与族先例混缓存）
  });

  it('鳞卡 Mid：绳单元 14 + 去簇团噪声/糙度项（受光色差/白粉/新梢/刺带/透光/hue·luma 保留）', () => {
    const { fragmentShader } = assemble(track(createKaizukaNeedleMaterial('mid')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('kzkP.y * 14.0'); // 绳单元 24→14（rosetteNeedles 分档递减）
    expect(fragmentShader).not.toContain('0.94 + 0.12 * kzkClump'); // 簇团乘子随段去
    expect(fragmentShader).not.toContain('(kzkClump - 0.5) * 0.05'); // 糙度注入随段去（High 才注入）
    expect(fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0'); // 透光保留
    expect(fragmentShader).toContain('kzkTransVar');
    expect(fragmentShader).toContain('vec3 kzkLight'); // 受光色差保留
    expect(fragmentShader).toContain('float kzkSpine = step(2.0, vUv.y);'); // 刺卡帧门保留（双叶型档间连续）
    expect(fragmentShader).toContain('step(fract(vLeafRand * 7.717 + 0.41), 0.12)'); // 新梢保留
    expect(fragmentShader).toContain('vec3 kzkHue'); // hue·luma 逐卡变奏保留
    expect(fragmentShader).toContain('kzkDome'); // 隆起微调分档同在（SDF 变体内保留）
    expect(count(fragmentShader, 'facVnoise(')).toBe(3); // 库 3 + 0 调用（簇团去采样——Mid 片元零噪声）
  });

  it('鳞卡 Low：绳单元 8 + 去透光/簇团；受光色差/白粉/刺带/hue·luma 保留；片元零噪声', () => {
    const { fragmentShader } = assemble(track(createKaizukaNeedleMaterial('low')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('kzkP.y * 8.0'); // 绳单元 8（冻结单）
    for (const gone of ['kzkTransVar', 'vec3(0.48, 0.74, 0.44)', '0.94 + 0.12 * kzkClump']) {
      expect(fragmentShader, `Low 不应含 ${gone}`).not.toContain(gone);
    }
    expect(count(fragmentShader, '#include <opaque_fragment>')).toBe(1); // 透光不注入但锚点原句不动
    expect(fragmentShader).toContain('vec3 kzkLight'); // 受光色差保留（颜色层次档间连续保留面）
    expect(fragmentShader).toContain('vec3(1.017, 1.012, 1.024)'); // 白粉弱档保留
    expect(fragmentShader).toContain('vec3 kzkHue'); // hue·luma 保留
    expect(count(fragmentShader, 'facVnoise(')).toBe(3); // 片元零噪声采样（库内 3 为死码，运行时零执行）
  });

  it('皮 Mid：去翘边微暗/纤维细纹（近景细节）；条片网格/三色剖面/断口/段深浅/干基暗化保留；白霜层保留', () => {
    const { fragmentShader } = assemble(track(createKaizukaBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('1.0 - kzkEdgeZone * 0.12'); // 翘边微暗随段去
    expect(fragmentShader).not.toContain('kzkGrain = facVnoise'); // 纤维细纹去采样（近景细节）
    expect(fragmentShader).toContain('vUv.x * 24.0'); // 条片网格保留
    expect(fragmentShader).toContain('1.0 - smoothstep(kzkGh - 0.035, kzkGh + 0.035, kzkDe)'); // 陡壁剖面保留
    expect(fragmentShader).toContain('0.92 + 0.16 * kzkSegH'); // 逐段深浅保留
    expect(fragmentShader).toContain('1.0 - kzkCross * 0.18'); // 断口沟保留（固定深）
    expect(fragmentShader).toContain('vec3(0.235, 0.265, 0.320)'); // 白霜层保留（中距霜蓝果点身份——三档）
    expect(count(fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 游走 1 = 1× vnoise
  });

  it('皮 Low：再去逐段深浅/干基暗化（低调项）；条片三色剖面 + 断口剪影保留；白霜层保留', () => {
    const { fragmentShader } = assemble(track(createKaizukaBarkMaterial('low')), THREE.ShaderLib.physical);
    for (const gone of [
      '0.92 + 0.16 * kzkSegH',
      '(1.0 - smoothstep(0.5, 2.0, vTreePos.y)) * 0.35',
      '1.0 - kzkEdgeZone * 0.12',
      'kzkGrain = facVnoise',
    ]) {
      expect(fragmentShader, `Low 不应含 ${gone}`).not.toContain(gone);
    }
    expect(fragmentShader).toContain('mix(vec3(0.616, 0.585, 0.555), kzkRidge, kzkPlateau)'); // 条片三色剖面剪影（远距「灰-灰褐纵长条片」保留面——第 16 语言剪影位）
    expect(fragmentShader).toContain('1.0 - kzkCross * 0.18'); // 断口沟保留（剥落段读向）
    expect(fragmentShader).toContain('vec3(0.235, 0.265, 0.320)'); // 白霜层保留（三档）
    expect(count(fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 游走 1 = 1× vnoise
  });

  it('深度 SDF 随档变体（24/14/8——绳单元数即 LOD 内容）：三档互异 + 档内表面/影同串（单一来源生成器）', () => {
    const high = assemble(track(createKaizukaNeedleDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createKaizukaNeedleDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createKaizukaNeedleDepthMaterial('low')), THREE.ShaderLib.depth);
    const highSdf = sdfOf(high.fragmentShader);
    const midSdf = sdfOf(mid.fragmentShader);
    const lowSdf = sdfOf(low.fragmentShader);
    expect(highSdf).toContain('24.0');
    expect(midSdf).toContain('14.0');
    expect(lowSdf).toContain('8.0');
    expect(new Set([highSdf, midSdf, lowSdf]).size).toBe(3); // 三档 SDF 互异（绳单元递减即 LOD 内容）
    expect(highSdf).not.toContain('facVnoise'); // SDF 零噪声引用（深度不挂噪声库的前提）
    // 导数门 + 隆起进深度 SDF（影裁切同步收敛——亚像素域表面绿增益与影一致）
    for (const sdf of [highSdf, midSdf, lowSdf]) {
      expect(sdf).toContain('fwidth(kzkP.y)');
      expect(sdf).toContain('kzkDuty');
      expect(sdf).toContain('kzkDome');
    }
    // 档内表面/影一致：叶表面各档 SDF === 深度各档 SDF（同一生成器输出）
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createKaizukaNeedleMaterial(level)), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createKaizukaNeedleDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(sdfOf(surface.fragmentShader)).toBe(sdfOf(depthShader.fragmentShader)); // 同一 GLSL 字符串（单一来源纪律——shadow-visual-sop §1.4）
      expect(count(depthShader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
  });

  it('风动三档同源：鳞卡/皮三档顶点 GLSL 全文一致（同一常量——档间相位一致 = 身份一致）', () => {
    const needleHigh = assemble(track(createKaizukaNeedleMaterial()), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createKaizukaBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      const needle = assemble(track(createKaizukaNeedleMaterial(level)), THREE.ShaderLib.physical);
      const bark = assemble(track(createKaizukaBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(needle.vertexShader).toBe(needleHigh.vertexShader);
      expect(bark.vertexShader).toBe(barkHigh.vertexShader);
    }
  });

  it('分档底参契约不因档破：鳞卡三档 alphaTest/alphaToCoverage/DoubleSide/USE_UV/零贴图；皮三档 DoubleSide/器官裁切 alphaTest；深度 alphaTest', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const needle = track(createKaizukaNeedleMaterial(level));
      const bark = track(createKaizukaBarkMaterial(level));
      const depth = track(createKaizukaNeedleDepthMaterial(level));
      expect(needle.alphaTest).toBe(0.5);
      expect(needle.alphaToCoverage).toBe(true);
      expect(needle.side).toBe(THREE.DoubleSide);
      expect(needle.defines?.USE_UV).toBe('');
      expect(needle.map).toBeNull(); // 零贴图（D13）三档同守
      expect(bark.side).toBe(THREE.DoubleSide); // 浆果单面卡双面读向（皮域实心闭合不受影响）
      expect(bark.alphaTest).toBe(0.5); // 浆果卡圆端带裁切（皮域 alpha 恒 1 实心不裁）
      expect(bark.alphaToCoverage).toBe(true);
      expect(bark.defines?.USE_UV).toBe('');
      expect(depth.alphaTest).toBe(0.5);
      expect(depth.defines?.USE_UV).toBe('');
    }
  });

  it('uTime 桥接三档不缺位：材质级 uniforms.uTime 与编译后 shader.uniforms 同引用（Mid/Low）', () => {
    for (const make of [createKaizukaNeedleMaterial, createKaizukaBarkMaterial]) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime); // 同对象引用
      }
    }
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('鳞卡/皮/深度三键互异；两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const needleA = track(createKaizukaNeedleMaterial());
    const needleB = track(createKaizukaNeedleMaterial());
    const barkA = track(createKaizukaBarkMaterial());
    const barkB = track(createKaizukaBarkMaterial());
    const depth = track(createKaizukaNeedleDepthMaterial());
    expect(needleA).not.toBe(needleB); // 每次调用 new（缓存会 dispose，禁止模块级共享）
    expect(barkA).not.toBe(barkB);
    expect(needleA.customProgramCacheKey()).toBe(needleB.customProgramCacheKey()); // 同配方共享 program
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([needleA.customProgramCacheKey(), barkA.customProgramCacheKey(), depth.customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(needleA).uTime).not.toBe(materialUniformsOf(needleB).uTime); // uTime 桥接对象实例独立（dispose 安全）
    expect(materialUniformsOf(barkA).uTime).not.toBe(materialUniformsOf(barkB).uTime);
  });

  it('底参与侧向：鳞卡 DoubleSide/蜡质糙度/USE_UV；皮 DoubleSide（浆果卡双面读向）/高糙哑光/USE_UV；均零贴图；常绿单卡（无 preset 通道语义——bundle 忽略占位参）', () => {
    const needle = track(createKaizukaNeedleMaterial());
    const bark = track(createKaizukaBarkMaterial());
    expect(needle.side).toBe(THREE.DoubleSide);
    expect(needle.metalness).toBe(0);
    expect(needle.roughness).toBeGreaterThan(0.6); // 蜡质鳞叶（0.64）
    expect(needle.roughness).toBeLessThan(0.7);
    expect(needle.map).toBeNull(); // 零贴图（D13）
    expect(bark.side).toBe(THREE.DoubleSide); // 浆果单面卡交叉双卡双面读向
    expect(bark.metalness).toBe(0);
    expect(bark.roughness).toBeGreaterThanOrEqual(0.9); // 纤维条片高糙哑光
    expect(bark.map).toBeNull();
    expect(needle.defines?.USE_UV).toBe('');
    expect(bark.defines?.USE_UV).toBe('');
    // 常绿单卡（待裁决位 7：无季相证据不建卡——分立工厂至多 level 一参；bundle (level, preset) preset 忽略）
    expect(createKaizukaNeedleMaterial.length).toBeLessThanOrEqual(1);
    expect(track(createKaizukaNeedleMaterial('high')).color.getHex()).toBe(0x406d46); // 无卡路径唯一 = 默认卡（材质行为单卡）
  });
});

describe('成本记账（10 万实例每像素预算：鳞卡 High ≤9× / 皮 High ≤8×，hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：鳞卡 High 1 处（3×）/ Mid·Low 0 处、皮 High 2 处（6×）/ Mid·Low 1 处、深度 0 处（零噪声库注入）；顶点零噪声', () => {
    const needle = assemble(track(createKaizukaNeedleMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createKaizukaBarkMaterial()), THREE.ShaderLib.physical);
    const depth = assemble(track(createKaizukaNeedleDepthMaterial()), THREE.ShaderLib.depth);
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    expect(count(needle.fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 调用 1（簇团斑块——绳列窗列 ALU 化免噪声）
    expect(count(bark.fragmentShader, 'facVnoise(')).toBe(5); // 库 3 + 调用 2（条片游走 + 纤维细纹）
    expect(count(depth.fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库注入（SDF 零噪声——影 pass 不吃噪声）
    expect(count(needle.vertexShader, 'facVnoise(')).toBe(0); // 顶点风动纯 sin（两成分）
    expect(count(bark.vertexShader, 'facVnoise(')).toBe(0);
  });

  it('全源零循环/零纹理采样（绳列窗列直接求值——同语言两成员同判：单次求值即覆盖）', () => {
    const shaders = [
      assemble(track(createKaizukaNeedleMaterial()), THREE.ShaderLib.physical),
      assemble(track(createKaizukaBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createKaizukaNeedleDepthMaterial()), THREE.ShaderLib.depth),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('for ('); // 零循环
        expect(source).not.toContain('while');
        expect(source).not.toContain('texture'); // 零贴图零采样（D13）
      }
    }
  });
});

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 鳞卡/皮/深度均抛「注入点缺失」', () => {
    for (const make of [createKaizukaNeedleMaterial, createKaizukaBarkMaterial, createKaizukaNeedleDepthMaterial]) {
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
    const needle = track(createKaizukaNeedleMaterial());
    expect(() =>
      needle.onBeforeCompile(
        {
          vertexShader: THREE.ShaderLib.physical.vertexShader.replace('#include <begin_vertex>', ''),
          fragmentShader: THREE.ShaderLib.physical.fragmentShader,
          uniforms: {},
        } as unknown as WebGLProgramParametersWithUniforms,
        {} as unknown as THREE.WebGLRenderer,
      ),
    ).toThrow(/注入点缺失/);

    const depth = track(createKaizukaNeedleDepthMaterial());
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

  it('片元 roughnessmap_fragment / opaque_fragment 摘除 → 抛「注入点缺失」', () => {
    const bark = track(createKaizukaBarkMaterial());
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

    const needle = track(createKaizukaNeedleMaterial()); // High 档含透光 + 糙度注入（两锚点均消费）
    expect(() =>
      needle.onBeforeCompile(
        {
          vertexShader: THREE.ShaderLib.physical.vertexShader,
          fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <opaque_fragment>', ''),
          uniforms: {},
        } as unknown as WebGLProgramParametersWithUniforms,
        {} as unknown as THREE.WebGLRenderer,
      ),
    ).toThrow(/注入点缺失/);
  });
});

describe('结构完整性（include 全展开后配平差值不变）', () => {
  it('鳞卡/皮（physical）与深度（depth）注入后花括号配平差值与原版一致', () => {
    const pristinePhysicalFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristinePhysicalVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    const pristineDepthFragment = braceDelta(expandIncludes(THREE.ShaderLib.depth.fragmentShader));
    const pristineDepthVertex = braceDelta(THREE.ShaderLib.depth.vertexShader);

    const needle = assemble(track(createKaizukaNeedleMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createKaizukaBarkMaterial()), THREE.ShaderLib.physical);
    const depth = assemble(track(createKaizukaNeedleDepthMaterial()), THREE.ShaderLib.depth);
    for (const shader of [needle, bark]) {
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    expect(braceDelta(expandIncludes(depth.fragmentShader))).toBe(pristineDepthFragment);
    expect(braceDelta(depth.vertexShader)).toBe(pristineDepthVertex);
  });
});

describe('语言分化锁（第 3 语言同语言两成员 + 第 16 语言种级同型——跨资产前缀负面断言）', () => {
  it('龙柏全源零 jnp/bng/ced/msq 标识符（资产私有复制改造——先例变量不泄漏进本资产 program）', () => {
    for (const material of [
      track(createKaizukaNeedleMaterial()),
      track(createKaizukaBarkMaterial()),
      track(createKaizukaNeedleDepthMaterial()),
    ]) {
      const lib = material instanceof THREE.MeshDepthMaterial ? THREE.ShaderLib.depth : THREE.ShaderLib.physical;
      const shader = assemble(material, lib);
      expect(shader.vertexShader + shader.fragmentShader).not.toContain('jnpCardAlpha');
      expect(shader.vertexShader + shader.fragmentShader).not.toContain('jnpSolidify');
      expect(shader.vertexShader + shader.fragmentShader).not.toContain('jnpWind');
      expect(shader.vertexShader + shader.fragmentShader).not.toContain('bngBarkMul');
      expect(shader.vertexShader + shader.fragmentShader).not.toContain('bungeana');
      expect(shader.vertexShader + shader.fragmentShader).not.toContain('cedN');
      expect(shader.vertexShader + shader.fragmentShader).not.toContain('msq');
      expect(shader.vertexShader + shader.fragmentShader).not.toContain('cedPlateau');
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
    const material = track(createKaizukaNeedleMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});
