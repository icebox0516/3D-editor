/**
 * tests/runtime/procedural/assets/asset_people.test.ts —— 行人/工作人员资产
 * 测试（T026.2，人物域首例组）。
 *
 * 覆盖（D40 五者准入 = 新任务新契约：人物域首例 = PeopleShapeProfile 契约草案
 * 首消费者组 + 双轴变体首证〔姿态/身份 = 三资产 id ∥ 服装色 = preset 卡〕+
 * taxonomy people family 首例 + 尺度锚承重〔人 = 园区全场景尺度锚〕）：
 * - 尺寸域落带【比例身份承重锁】：bbox 身高落设计锚 ±带（男 1.678 / 女 1.570
 *   ——行走帧步态降高 ~4.8% 记档带内）；bbox 宽 = 最大肩宽锚精确带（男
 *   0.4311 / 女 0.3971——剪影肩宽锚 Spec §2.3 承重）；minY = 0 严格（支撑足
 *   贴地不悬浮不切入地——人物域硬边界）；
 * - 比例锚逐项（config 面）：头身比 ∈ 7–8 身份带；肩宽比男 0.2569/女 0.2529、
 *   髋宽比男 0.1824/女 0.2019（男女 config 差异承载）；会阴高 0.4709 / 膝高
 *   0.2646 共享链；上臂:前臂 = 1.32、大腿:小腿 = 1.26（派生链 + 冗余守护）；
 * - 几何级锚（求解器消费）：站立肘高 ≈ 0.610H（立姿肘高 Spec §2.3 锚——
 *   姿态近零位时几何命中）；双足同高贴地（站立）；行走帧步长 ∈ 0.30–0.45H
 *   带 + 前支撑足 = 全身最低点 + 后蹬离足离地（走姿静止帧可信度判据成测试）；
 * - 走姿关节角落带（Spec §3.2/§3.3）：前腿髋 25–35 / 支撑膝 ≤20 / 摆动膝
 *   30–60 / 前摆臂 25–40 / 后摆臂 10–20 / 肘屈 ≥25 / 躯干 ≤5 / 对侧臂腿协调；
 * - 契约字段存在性：两 Profile 全叶子字段有限正数（含嵌套头/手/足组）；
 * - 分层对齐：material 数组形态与 groups 逐一对齐（casual 5 / worker 6 层）；
 * - 衣变体不变（D44 #1 人物移植）：build 消费 params.preset——缺省路径逐位
 *   一致、跨卡 geometry 逐位同构、唯一差异 = 0 组上装底色、其余层（含 worker
 *   反光条）跨卡逐位相同；
 * - 卡色锚：便装六卡 / 制服四卡 hex 落 Spec §4.1/§4.2 证据带（测试侧独立
 *   硬编码锚值，与资产卡表同源对账）；
 * - worker 反光条：银灰高光 = 底材 metalness/roughness 参数承载（≥0.7/≤0.2）
 *   且跨卡恒定；
 * - 未知卡 id 防御归默认卡；swatch 与卡值同源；size:1 闸门声明 + scaleJitter
 *   0 变体纪律（比例身份承重）；taxonomy = character/people。
 * 边界：本文件只锁本资产组消费面；sourceKey 分桶/缓存共享归 Step 3 主代理
 *      （ginkgoPresetPipeline 通用能力已覆盖，不复制）；两次调用 new 实例沿
 *      facilityAssets 同口径在本地锁。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { build as buildStanding, meta as standingMeta } from '../../../../src/runtime/procedural/assets/asset_people_standing.asset';
import { build as buildWalking, meta as walkingMeta } from '../../../../src/runtime/procedural/assets/asset_people_walking.asset';
import { build as buildWorker, meta as workerMeta } from '../../../../src/runtime/procedural/assets/asset_people_worker.asset';
import { DEFAULT_COLOR_PRESET_ID } from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import type { ProceduralAssetMeta } from '../../../../src/domain/assets';
import { FEMALE_PROFILE, MALE_PROFILE, STANDING_POSE, WALKING_POSE } from '../../../../src/runtime/procedural/people/peopleConfigs';
import { solvePeopleSkeleton } from '../../../../src/runtime/procedural/people/peopleSkeleton';

/** 便装六卡锚（Spec §4.2 建议带；与 CASUAL_UPPER_PRESETS 对账——漂移即红） */
const CASUAL_ANCHORS: Record<string, string> = {
  [DEFAULT_COLOR_PRESET_ID]: '2a3548', // 深藏青（街景快筛主导簇）
  black: '1c1f24',
  white: 'e8eaec',
  gray: '8c939b',
  khaki: 'b5a48a',
  blue: '4a5e78',
};

/** 制服四卡锚（Spec §4.1 pixel 带/色名锚；与 WORKER_UNIFORM_PRESETS 对账） */
const WORKER_ANCHORS: Record<string, string> = {
  [DEFAULT_COLOR_PRESET_ID]: 'a8d848', // 荧光黄绿（GB 20653 高可视 + pixel 主簇）
  sanitation: 'f04800', // 环卫橘红（pixel 带下缘）
  security: '181830', // 保安深蓝（pixel 深带）
  cleaner: '8c939b', // 保洁灰
};

const ENTRY_SET: readonly { meta: ProceduralAssetMeta; build: (p?: { preset?: string }) => InstanceSource; anchors: Record<string, string> }[] = [
  { meta: standingMeta, build: buildStanding, anchors: CASUAL_ANCHORS },
  { meta: walkingMeta, build: buildWalking, anchors: CASUAL_ANCHORS },
  { meta: workerMeta, build: buildWorker, anchors: WORKER_ANCHORS },
];

const built: InstanceSource[] = [];

/** 跟踪式构建：产物登记进 built，afterEach 统一 dispose 兜底 */
function buildTracked(builder: (p?: { preset?: string }) => InstanceSource, preset?: string): InstanceSource {
  const source = builder(preset === undefined ? undefined : { preset });
  built.push(source);
  return source;
}

/** 材质统一为数组形态 */
function materialsOf(source: InstanceSource): THREE.MeshStandardMaterial[] {
  return (Array.isArray(source.material) ? source.material : [source.material]) as THREE.MeshStandardMaterial[];
}

afterEach(() => {
  for (const source of built.splice(0)) {
    source.geometry.dispose();
    for (const material of new Set(materialsOf(source))) material.dispose();
  }
});

describe('尺寸域与身份承重（Spec @1.0 §2）', () => {
  it('bbox 身高落设计锚带：站立/工作人员 1.66–1.70（男锚 1.678）、行走 1.47–1.57（女锚 1.570——步态降高 ~4.8% 记档带内）', () => {
    for (const [label, builder, range] of [
      ['standing', buildStanding, [1.66, 1.7]],
      ['worker', buildWorker, [1.66, 1.7]],
      ['walking', buildWalking, [1.47, 1.57]],
    ] as const) {
      const { geometry } = buildTracked(builder);
      geometry.computeBoundingBox();
      const height = geometry.boundingBox!.max.y - geometry.boundingBox!.min.y;
      expect(height, `${label} 实测高 ${height.toFixed(4)}`).toBeGreaterThanOrEqual(range[0]);
      expect(height).toBeLessThanOrEqual(range[1]);
    }
  });

  it('bbox 宽 = 最大肩宽锚带：男 0.428–0.435（0.2569×1.678 = 0.4311）/ 女 0.393–0.401（0.2529×1.570 = 0.3971）——剪影肩宽锚', () => {
    for (const [label, builder, range] of [
      ['standing', buildStanding, [0.428, 0.435]],
      ['worker', buildWorker, [0.428, 0.435]],
      ['walking', buildWalking, [0.393, 0.401]],
    ] as const) {
      const { geometry } = buildTracked(builder);
      geometry.computeBoundingBox();
      const widthX = geometry.boundingBox!.max.x - geometry.boundingBox!.min.x;
      expect(widthX, `${label} 实测 X 宽 ${widthX.toFixed(4)}`).toBeGreaterThanOrEqual(range[0]);
      expect(widthX).toBeLessThanOrEqual(range[1]);
    }
  });

  it('足底贴地语义：minY = 0 严格（支撑足触地不悬浮不切入地——三入口）', () => {
    for (const entry of ENTRY_SET) {
      const { geometry } = buildTracked(entry.build);
      geometry.computeBoundingBox();
      expect(geometry.boundingBox!.min.y, `${entry.meta.id}`).toBeCloseTo(0, 4);
      expect(geometry.boundingBox!.max.y).toBeGreaterThan(0);
    }
  });

  it('面数线 ≤2500 + meta.triangleCount 同源（三入口）', () => {
    for (const entry of ENTRY_SET) {
      const { geometry } = buildTracked(entry.build);
      const triangles = geometry.getIndex()!.count / 3;
      expect(triangles, `${entry.meta.id} 实测 ${triangles} 三角面`).toBeLessThanOrEqual(2500);
      expect(entry.meta.triangleCount, `${entry.meta.id}`).toBe(triangles);
    }
  });

  it('头身比 ∈ 7–8 身份带（男/女 Profile——低于 7 或高于 8 即卡通化/失真）', () => {
    for (const profile of [MALE_PROFILE, FEMALE_PROFILE]) {
      expect(profile.headToHeightRatio).toBeGreaterThanOrEqual(7);
      expect(profile.headToHeightRatio).toBeLessThanOrEqual(8);
    }
  });

  it('比例锚逐项：肩宽/髋宽按男女 config 分化 + 会阴高/膝高共享链（Spec §2.3/§2.4）', () => {
    expect(MALE_PROFILE.maxShoulderWidthRatio).toBeCloseTo(0.2569, 4); // 男 25.69%
    expect(FEMALE_PROFILE.maxShoulderWidthRatio).toBeCloseTo(0.2529, 4); // 女 25.29%
    expect(MALE_PROFILE.hipWidthRatio).toBeCloseTo(0.1824, 4); // 男 18.24%
    expect(FEMALE_PROFILE.hipWidthRatio).toBeCloseTo(0.2019, 4); // 女 20.19%（髋比女>男 = 剪影性别差）
    expect(MALE_PROFILE.crotchHeightRatio).toBeCloseTo(0.4709, 4); // 会阴高 790/1678
    expect(FEMALE_PROFILE.crotchHeightRatio).toBeCloseTo(0.4709, 4); // 共享链（女近似男链 Spec §2.4 记档）
    expect(MALE_PROFILE.kneeHeightRatio).toBeCloseTo(0.2646, 4); // 胫骨点高 444/1678
    expect(FEMALE_PROFILE.kneeHeightRatio).toBeCloseTo(0.2646, 4);
  });

  it('段长比锚：上臂:前臂 = 1.32（派生依据）/ 大腿:小腿 = 1.26（冗余守护——标定链派生值落带）', () => {
    const S = solvePeopleSkeleton(MALE_PROFILE, WALKING_POSE).segments; // 段长与姿态无关
    expect(MALE_PROFILE.upperArmForearmRatio).toBeCloseTo(1.32, 2);
    expect(S.forearm * MALE_PROFILE.upperArmForearmRatio).toBeCloseTo(S.upperArm, 6); // 前臂派生消费
    expect(S.thigh / S.shank, '派生大腿/小腿比').toBeGreaterThanOrEqual(1.25);
    expect(S.thigh / S.shank).toBeLessThanOrEqual(1.27);
    expect(MALE_PROFILE.thighShankRatio).toBeCloseTo(1.26, 2);
  });
});

describe('契约草案消费（PeopleShapeProfile 草案第一实例组）', () => {
  /** 收集对象全部叶子数值 */
  function leafNumbers(value: unknown, path = ''): [string, number][] {
    if (typeof value === 'number') return [[path, value]];
    if (typeof value === 'object' && value !== null) {
      return Object.entries(value).flatMap(([k, v]) => leafNumbers(v, path ? `${path}.${k}` : k));
    }
    throw new Error(`契约叶子非数值: ${path}`);
  }

  it('契约字段存在性：两 Profile 全叶子字段有限正数（比例位 7 + 分件尺寸位 12，零缺位）', () => {
    for (const [name, profile] of [
      ['MALE', MALE_PROFILE],
      ['FEMALE', FEMALE_PROFILE],
    ] as const) {
      const leaves = leafNumbers(profile);
      expect(leaves.length, `${name} 叶子数`).toBe(19); // 7 比例 + 5 主 + 头 3 + 手 2 + 足 2
      for (const [path, value] of leaves) {
        expect(Number.isFinite(value) && value > 0, `${name}.${path} 应为有限正数`).toBe(true);
      }
    }
  });

  it('女/男身高比 ∈ 0.93–0.94 承重带（1.570/1.678 = 0.936——入口间覆盖）', () => {
    const ratio = FEMALE_PROFILE.height / MALE_PROFILE.height;
    expect(ratio).toBeGreaterThanOrEqual(0.93);
    expect(ratio).toBeLessThanOrEqual(0.94);
  });
});

describe('走姿静止帧可信度（Spec §3.2/§3.3——判据成测试）', () => {
  it('关节角落带：前腿髋 25–35 / 支撑膝 ≤20 / 摆动膝 30–60 / 前摆臂 25–40 / 后摆臂 10–20 / 肘屈 ≥25 / 躯干 0–5', () => {
    const { left, right, torsoLeanDeg } = WALKING_POSE;
    expect(left.hipSwingDeg).toBeGreaterThanOrEqual(25); // 髋摆动相屈曲峰 ~30°
    expect(left.hipSwingDeg).toBeLessThanOrEqual(35);
    expect(left.kneeFlexDeg).toBeLessThanOrEqual(20); // 支撑腿近伸直
    expect(right.kneeFlexDeg).toBeGreaterThanOrEqual(30); // 摆动腿膝屈带
    expect(right.kneeFlexDeg).toBeLessThanOrEqual(60);
    expect(Math.abs(right.hipSwingDeg)).toBeGreaterThanOrEqual(8); // 支撑相末期后伸带邻
    expect(Math.abs(right.hipSwingDeg)).toBeLessThanOrEqual(20);
    expect(right.shoulderSwingDeg).toBeGreaterThanOrEqual(25); // 臂前摆 30–35°
    expect(right.shoulderSwingDeg).toBeLessThanOrEqual(40);
    expect(Math.abs(left.shoulderSwingDeg)).toBeGreaterThanOrEqual(10); // 后摆 ~15° 带邻
    expect(Math.abs(left.shoulderSwingDeg)).toBeLessThanOrEqual(20);
    expect(left.elbowFlexDeg).toBeGreaterThanOrEqual(25); // 肘自然带 ~30°+
    expect(right.elbowFlexDeg).toBeGreaterThanOrEqual(25);
    expect(torsoLeanDeg).toBeGreaterThanOrEqual(0); // 直立至微前倾 ≤5°
    expect(torsoLeanDeg).toBeLessThanOrEqual(5);
  });

  it('对侧臂腿协调：前迈腿侧 ≠ 前摆臂侧（左腿前迈 ∥ 右臂前摆）', () => {
    const { left, right } = WALKING_POSE;
    expect(left.hipSwingDeg).toBeGreaterThan(right.hipSwingDeg); // 左腿前
    expect(right.shoulderSwingDeg).toBeGreaterThan(left.shoulderSwingDeg); // 右臂前
  });

  it('步长落带 0.30–0.45H：求解器足心前后距实测（双足一前一后）', () => {
    const skeleton = solvePeopleSkeleton(FEMALE_PROFILE, WALKING_POSE);
    const step = (skeleton.legs.left.soleCenter.z - skeleton.legs.right.soleCenter.z) / skeleton.height;
    expect(step, `实测步长 ${step.toFixed(4)}H`).toBeGreaterThanOrEqual(0.3);
    expect(step).toBeLessThanOrEqual(0.45);
    expect(skeleton.legs.left.soleCenter.z).toBeGreaterThan(0); // 左足在前（+Z 行进向）
    expect(skeleton.legs.right.soleCenter.z).toBeLessThan(0); // 右足在后
  });

  it('支撑/离地语义：行走前足 = 全身最低（支撑平足）、后蹬离足足心离地 >2cm；站立双足同高贴地', () => {
    const walking = solvePeopleSkeleton(FEMALE_PROFILE, WALKING_POSE);
    expect(walking.legs.left.soleCenter.y, '前支撑足应为链低者').toBeLessThan(walking.legs.right.soleCenter.y);
    const rearLift = walking.legs.right.soleCenter.y - walking.legs.left.soleCenter.y;
    expect(rearLift, `后足足心离前足 ${rearLift.toFixed(4)}m`).toBeGreaterThan(0.02);
    const standing = solvePeopleSkeleton(MALE_PROFILE, STANDING_POSE);
    const both = Math.max(standing.legs.left.soleCenter.y, standing.legs.right.soleCenter.y) - Math.min(standing.legs.left.soleCenter.y, standing.legs.right.soleCenter.y);
    expect(both, '站立双足同高（微差 <5mm）').toBeLessThan(0.005);
  });

  it('几何级肘高锚：站立帧肘关节高 ≈ 0.610H（立姿肘高 Spec §2.3 锚——姿态近零位几何命中）', () => {
    const skeleton = solvePeopleSkeleton(MALE_PROFILE, STANDING_POSE);
    const elbowRatio = (skeleton.arms.left.elbow.y + skeleton.arms.right.elbow.y) / 2 / skeleton.height;
    expect(elbowRatio, `实测肘高比 ${elbowRatio.toFixed(4)}`).toBeGreaterThanOrEqual(0.6);
    expect(elbowRatio).toBeLessThanOrEqual(0.62);
  });
});

describe('build 语义与分层对齐', () => {
  it('两次调用 geometry 与 material 均为新实例（无模块级共享）', () => {
    const a = buildTracked(buildStanding);
    const b = buildTracked(buildStanding);
    expect(b.geometry).not.toBe(a.geometry);
    const matsA = new Set(materialsOf(a));
    for (const material of materialsOf(b)) expect(matsA.has(material)).toBe(false);
  });

  it('material 数组形态与 groups 逐一对齐：便装 5 层（上装/下装/肤/发/鞋）、worker 6 层（+反光条）', () => {
    for (const [builder, layers] of [
      [buildStanding, 5],
      [buildWalking, 5],
      [buildWorker, 6],
    ] as const) {
      const source = buildTracked(builder);
      const uniqueIndices = new Set(source.geometry.groups.map((g) => g.materialIndex));
      expect(Array.isArray(source.material)).toBe(true);
      expect(materialsOf(source).length).toBe(uniqueIndices.size);
      expect(materialsOf(source).length).toBe(layers);
    }
  });

  it('taxonomy = character/people（人物族首例值——三入口）', () => {
    for (const entry of ENTRY_SET) {
      expect(entry.meta.taxonomy).toEqual({ category: 'character', family: 'people' });
    }
  });
});

describe('服装色卡消费（双轴变体：衣变体不变 D44 #1 人物移植）', () => {
  it('缺省路径逐位一致：build() 与显式 default 卡的上装同色（三入口）', () => {
    for (const entry of ENTRY_SET) {
      expect(materialsOf(buildTracked(entry.build))[0].color.getHexString(), entry.meta.id).toBe(entry.anchors[DEFAULT_COLOR_PRESET_ID]);
      expect(materialsOf(buildTracked(entry.build, DEFAULT_COLOR_PRESET_ID))[0].color.getHexString()).toBe(entry.anchors[DEFAULT_COLOR_PRESET_ID]);
    }
  });

  it('卡色锚逐卡对账（便装六卡 Spec §4.2 / 制服四卡 §4.1 证据带内取值）', () => {
    for (const entry of ENTRY_SET) {
      for (const [card, hex] of Object.entries(entry.anchors)) {
        expect(materialsOf(buildTracked(entry.build, card))[0].color.getHexString(), `${entry.meta.id} 卡 ${card}`).toBe(hex);
      }
    }
  });

  it('衣变体不变·几何面：跨卡 geometry 逐位同构（position 逐元素相等 / 同面数 / 同分组结构——三入口）', () => {
    for (const entry of ENTRY_SET) {
      const cards = Object.keys(entry.anchors);
      const def = buildTracked(entry.build);
      const alt = buildTracked(entry.build, cards[cards.length - 1]);
      expect(alt.geometry.getIndex()!.count, entry.meta.id).toBe(def.geometry.getIndex()!.count);
      expect(alt.geometry.groups.length).toBe(def.geometry.groups.length);
      const pa = def.geometry.getAttribute('position');
      const pb = alt.geometry.getAttribute('position');
      expect(pb.count).toBe(pa.count);
      let mismatches = 0;
      for (let i = 0; i < pa.count * 3; i++) {
        if (pa.array[i] !== pb.array[i]) mismatches++;
      }
      expect(mismatches, `${entry.meta.id} preset 不得改几何`).toBe(0);
    }
  });

  it('衣变体不变·材质面：唯一差异 = 0 组上装；下装/肤/发/鞋（含 worker 反光条）跨卡逐位相同', () => {
    for (const entry of ENTRY_SET) {
      const cards = Object.keys(entry.anchors);
      const a = materialsOf(buildTracked(entry.build));
      const b = materialsOf(buildTracked(entry.build, cards[1]));
      expect(a[0]!.color.getHexString(), entry.meta.id).not.toBe(b[0]!.color.getHexString()); // 上装随卡变
      for (let i = 1; i < a.length; i++) {
        expect(b[i]!.color.getHexString(), `${entry.meta.id} 第 ${i} 层跨卡应恒定`).toBe(a[i]!.color.getHexString());
        expect(b[i]!.roughness).toBe(a[i]!.roughness);
        expect(b[i]!.metalness).toBe(a[i]!.metalness);
      }
    }
  });

  it('worker 反光条 = 银灰高光底材参数承载：metalness ≥0.7 / roughness ≤0.2（零配方注入）', () => {
    const strip = materialsOf(buildTracked(buildWorker))[5];
    expect(strip.color.getHexString()).toBe('c8ccd2'); // 银灰（Spec §4.1 反光条）
    expect(strip.metalness).toBeGreaterThanOrEqual(0.7);
    expect(strip.roughness).toBeLessThanOrEqual(0.2);
  });

  it('未知卡 id 防御归默认卡（读侧归一在 resolveDeclaredPreset；build 防御面只认本资产卡组）', () => {
    for (const entry of ENTRY_SET) {
      expect(materialsOf(buildTracked(entry.build, 'nonexistent-card'))[0].color.getHexString(), entry.meta.id).toBe(entry.anchors[DEFAULT_COLOR_PRESET_ID]);
    }
  });

  it('meta 声明与消费同源：presets id 序与卡锚表一致、swatch hex 与上装卡色值相等（三入口）', () => {
    for (const entry of ENTRY_SET) {
      expect(entry.meta.presets.map((p) => p.id), entry.meta.id).toEqual(Object.keys(entry.anchors));
      for (const preset of entry.meta.presets) {
        const source = buildTracked(entry.build, preset.id);
        expect(preset.swatch, `${entry.meta.id} 卡 ${preset.id}`).toBe(`#${materialsOf(source)[0].color.getHexString()}`);
      }
    }
  });

  it('size:1 闸门声明 + scaleJitter 0 变体纪律（比例身份承重——身高/头身比/肩髋比锚，同轿车逻辑）', () => {
    for (const entry of ENTRY_SET) {
      expect(entry.meta.shapeFamily, entry.meta.id).toBeDefined(); // 无声明 → 池键无卡段 + build 收不到 preset，色卡静默失效
      expect(entry.meta.shapeFamily!.size).toBe(1); // 单槽（变体 = 服装色卡而非形态槽）
      expect(entry.meta.variants?.scaleJitter, entry.meta.id).toBe(0); // 比例是身份承重面
      expect(entry.meta.variants?.rotationJitter).toBe(180); // 朝向全向
    }
  });
});
