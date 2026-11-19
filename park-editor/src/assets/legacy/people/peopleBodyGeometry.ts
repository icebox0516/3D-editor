/**
 * runtime/procedural/people/peopleBodyGeometry —— 人物分件几何生成器（T026.2
 * Step 1 创建 2026-10-30；people Workflow §Step 1 几何纪律的承载模块）。
 *
 * 职责：Profile + 姿态表 → 分件网格（头/发/颈/躯干/上肢×2〔上臂+前臂+掌〕/
 *      下肢×2〔大腿+小腿〕/足×2 + worker 反光条环带）→ 材质分层合并（groups
 *      对齐 materialIndex）。**三入口共享的人物生成器**（people/ 家族共享实现
 *      模块——people 前缀 = 家族公共可复用面，与单资产私有实现相区分，
 *      organization.md §2.2 命名意图同源；family 前缀契约层专属性以
 *      peopleShapeProfile〔纯类型〕与本模块〔共享实现〕的职责注释双记档）。
 *
 * 分层表（materialIndex → 部件 → 材质；配方 = 纯参数化底材，peopleMaterials）：
 *      casual（standing / walking，5 层）：
 *        0 上装（躯干 loft + 上臂×2 + 前臂×2）—— **preset 消费面（唯一随卡变层）**
 *        1 下装（大腿×2 + 小腿×2）—— 中性深固定不随卡变
 *        2 肤（头 + 颈 + 掌×2）—— 中性黄调肤带（Spec §4.3）
 *        3 发（发盖）—— 深黑-深棕主导（Spec §4.3）
 *        4 鞋（足×2）—— 深色主导（Spec §4.3）
 *      worker（+1 层 = 6 层）：
 *        5 反光条（躯干胸部环带，外扩 5% proud）—— 银灰高光窄条（Spec §4.1，
 *            底材 metalness/roughness 参数承载，零新配方）
 *
 * 接地语义（人物域硬边界）：支撑足贴地——合并后全局平移使 minY = 0 严格
 *      （不悬浮不切入地）；行走帧摆动/蹬离足可离地（支撑腿链定义基准）。
 * 档位语义（lod-spec §2.2 最小化——缺省单档，不声明 levels/representations）：
 *      中距人群消费为主——近景细节预算低档为设计真值非缺陷（面部留白 / 衣褶
 *      简单 / 手足并入剪影，people Workflow §3 档位语义条）。
 * 面部留白：无五官细节建模（写实低模风格档真值——头 = 素色头块 + 发盖块；
 *      不做个体人像/人脸识别语义，Spec §5 伦理边界）。
 * 派生工程定档（契约无字段、模块内记档）：躯干深/宽比 0.58–0.75（矢状/冠状
 *      人体测量常识带）；躯干站键控（骨盆底/髋最宽/腰/胸/肩线/肩顶 6 站）；
 *      发盖 = 头块 × hairScale 下移后移（发顶 = 身高顶不越界——头顶基准由
 *      求解器 headTopY 承载）。
 * 边界：每次调用 new 全部 geometry（所有权随调用移交调用方）；确定性纯函数
 *      （无 rng——静态姿态直构）；不建材质（peopleMaterials 职责）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { PeoplePoseProfile, PeopleShapeProfile } from './peopleShapeProfile';
import { solvePeopleSkeleton, type PeopleSegments } from './peopleSkeleton';

/** 入口变体：casual = 便装 5 层 / worker = 制服 6 层（+反光条环带） */
export type PeopleFigureVariant = 'casual' | 'worker';

/** 分层计数（material 数组长度契约——入口与测试消费） */
export const PEOPLE_LAYER_COUNTS: Record<PeopleFigureVariant, number> = { casual: 5, worker: 6 };

const DEG = Math.PI / 180;

/** 直管：单位圆柱缩放至 from→to（parasol 先例同构；半步相位旋转使多边形
 *  顶点朝 ±X——bbox 横径 = 名义直径〔内接多边形边中点 0.951r 缩径规避，轿车
 *  18 边内接补偿同型问题〕） */
function tubeBetween(rFrom: number, rTo: number, from: THREE.Vector3, to: THREE.Vector3, segments = 10): THREE.CylinderGeometry {
  const direction = new THREE.Vector3().subVectors(to, from);
  const length = direction.length();
  const tube = new THREE.CylinderGeometry(rTo, rFrom, length, segments); // local +Y 顶 = to 端
  tube.rotateY(Math.PI / segments); // 顶点相位 +X（首顶点默认 +Z → 边中点朝 X 的缩径规避）
  tube.translate(0, length / 2, 0);
  tube.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize()));
  tube.translate(from.x, from.y, from.z);
  return tube;
}

/**
 * 纵向环带 loft（环序底→顶；两端平盖扇形；自建 uv：u 环向 / v 纵向）。
 * sedan loftGeometry 的纵向简化版（环点数一致、无端点独立复制需求）。
 */
function verticalLoft(rings: THREE.Vector3[][], capBottom: boolean, capTop: boolean): THREE.BufferGeometry {
  const n = rings.length;
  const k = rings[0].length;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (let s = 0; s < n; s++) {
    for (let i = 0; i < k; i++) {
      positions.push(rings[s][i].x, rings[s][i].y, rings[s][i].z);
      uvs.push(i / k, s / (n - 1));
    }
  }
  for (let s = 0; s < n - 1; s++) {
    for (let i = 0; i < k; i++) {
      const j = (i + 1) % k;
      const a = s * k + i;
      const b = s * k + j;
      const c = (s + 1) * k + j;
      const d = (s + 1) * k + i;
      indices.push(a, b, c, a, c, d);
    }
  }
  for (const [s, flip] of [[0, true], [n - 1, false]] as const) {
    if ((s === 0 && !capBottom) || (s === n - 1 && !capTop)) continue;
    const centerIndex = positions.length / 3;
    const cx = rings[s].reduce((sum, p) => sum + p.x, 0) / k;
    const cy = rings[s].reduce((sum, p) => sum + p.y, 0) / k;
    const cz = rings[s].reduce((sum, p) => sum + p.z, 0) / k;
    positions.push(cx, cy, cz);
    uvs.push(0.5, 0.5);
    const ringBase = positions.length / 3;
    for (let i = 0; i < k; i++) {
      positions.push(rings[s][i].x, rings[s][i].y, rings[s][i].z);
      uvs.push(i / k, 0.75);
    }
    for (let i = 0; i < k; i++) {
      const j = (i + 1) % k;
      const a = ringBase + i;
      const b = ringBase + j;
      if (flip) indices.push(centerIndex, b, a); // 底盖绕序反转保外法线
      else indices.push(centerIndex, a, b);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/** 躯干站键控（yRel 为髋局部直立坐标，H 相对量；d = 矢状深/冠状宽比） */
function torsoStations(S: PeopleSegments, H: number): { y: number; hw: number; d: number }[] {
  return [
    { y: -S.crotchDrop, hw: S.hipHalfWidth * 0.97, d: 0.7 }, // 骨盆底（会阴分界）
    { y: -0.03 * H, hw: S.hipHalfWidth, d: 0.72 }, // 髋最宽（剪形臀宽锚）
    { y: 0.045 * H, hw: S.hipHalfWidth * 0.9, d: 0.64 }, // 腰
    { y: 0.15 * H, hw: S.shoulderHalfWidth * 0.93, d: 0.66 }, // 胸
    { y: S.torsoLength, hw: S.shoulderHalfWidth, d: 0.64 }, // 肩线（臂切面同宽）
    { y: S.torsoLength + 0.012 * H, hw: S.shoulderHalfWidth * 0.86, d: 0.58 }, // 肩顶（斜方肌收窄）
  ];
}

/** 躯干横断面插值（站间线性；越界取端值）——loft 与反光条环带共消费 */
function torsoSectionAt(S: PeopleSegments, H: number, yRel: number): { hw: number; hd: number } {
  const stations = torsoStations(S, H);
  let prev = stations[0];
  for (const st of stations) {
    if (yRel <= st.y) {
      const span = st.y - prev.y;
      const t = span > 1e-9 ? (yRel - prev.y) / span : 0;
      const hw = prev.hw + (st.hw - prev.hw) * t;
      return { hw, hd: hw * (prev.d + (st.d - prev.d) * t) };
    }
    prev = st;
  }
  return { hw: prev.hw, hd: prev.hw * prev.d };
}

/** 超椭圆环点（n = 3 圆角矩形——躯干横断面形态） */
function superellipseRing(y: number, hw: number, hd: number, samples: number): THREE.Vector3[] {
  const e = 2 / 3; // n = 3
  const ring: THREE.Vector3[] = [];
  for (let i = 0; i < samples; i++) {
    const a = (i / samples) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const x = hw * Math.sign(c) * Math.abs(c) ** e;
    const z = hd * Math.sign(s) * Math.abs(s) ** e;
    ring.push(new THREE.Vector3(x, y, z));
  }
  return ring;
}

/**
 * 人物分件几何：Profile + 姿态 → 分层合并 BufferGeometry（groups 对齐
 * materialIndex；minY = 0 严格贴地）。确定性纯函数——每次调用全部 new。
 */
export function buildPeopleFigureGeometry(
  profile: PeopleShapeProfile,
  pose: PeoplePoseProfile,
  variant: PeopleFigureVariant = 'casual',
): THREE.BufferGeometry {
  const skeleton = solvePeopleSkeleton(profile, pose);
  const S = skeleton.segments;
  const H = profile.height;
  const lean = pose.torsoLeanDeg;

  /** 躯干前倾旋转（髋局部矢量，前倾为正——绕 +X 标准旋转取负号） */
  const leanRotate = (v: THREE.Vector3): THREE.Vector3 => {
    const c = Math.cos(lean * DEG);
    const s = Math.sin(lean * DEG);
    return new THREE.Vector3(v.x, v.y * c + v.z * s, -v.y * s + v.z * c);
  };
  /** 髋局部直立坐标 → 世界（躯干前倾复合 + 髋高平移）——上半身件统一变换 */
  const toWorld = (p: THREE.Vector3): THREE.Vector3 => leanRotate(p).add(new THREE.Vector3(0, skeleton.hipY, 0));

  const upperParts: THREE.BufferGeometry[] = [];
  const pantsParts: THREE.BufferGeometry[] = [];
  const skinParts: THREE.BufferGeometry[] = [];
  const hairParts: THREE.BufferGeometry[] = [];
  const shoeParts: THREE.BufferGeometry[] = [];
  const stripParts: THREE.BufferGeometry[] = [];

  // ── 躯干 loft（0 上装：骨盆底→肩顶 6 站超椭圆环）──────────────────
  const torsoRings = torsoStations(S, H).map((st) => superellipseRing(st.y, st.hw, st.hw * st.d, 16).map(toWorld));
  upperParts.push(verticalLoft(torsoRings, true, true));

  // ── 上肢（0 上装：上臂 + 前臂；2 肤：掌）──────────────────────────
  for (const side of ['left', 'right'] as const) {
    const arm = skeleton.arms[side];
    const upperDir = new THREE.Vector3().subVectors(arm.elbow, arm.shoulder).normalize();
    upperParts.push(
      tubeBetween(S.armRadius, S.armRadius * 0.92, arm.shoulder.clone().addScaledVector(upperDir, -0.02 * H), arm.elbow),
    ); // 上臂肩端全径 = 臂外缘落剪影肩宽锚（bbox 宽 = 最大肩宽 × 身高，Spec §2.3）
    upperParts.push(tubeBetween(S.armRadius * 0.84, S.armRadius * 0.6, arm.elbow.clone().addScaledVector(arm.forearmDir, -0.012 * H), arm.wrist));
    // 掌（并入剪影：无指细节单一掌块，沿前臂方向）
    const hand = new THREE.BoxGeometry(S.handWidth, S.handLength, S.handWidth * 0.45);
    hand.translate(0, S.handLength / 2, 0);
    hand.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), arm.forearmDir));
    hand.translate(arm.wrist.x, arm.wrist.y, arm.wrist.z);
    skinParts.push(hand);
  }

  // ── 下肢（1 下装：大腿 + 小腿；4 鞋：足）──────────────────────────
  for (const side of ['left', 'right'] as const) {
    const leg = skeleton.legs[side];
    const thighDir = new THREE.Vector3().subVectors(leg.knee, leg.hip).normalize();
    const shankDir = new THREE.Vector3().subVectors(leg.ankle, leg.knee).normalize();
    pantsParts.push(tubeBetween(S.legRadius * 0.98, S.legRadius * 0.9, leg.hip.clone().addScaledVector(thighDir, -0.018 * H), leg.knee));
    pantsParts.push(tubeBetween(S.legRadius * 0.88, S.legRadius * 0.52, leg.knee.clone().addScaledVector(shankDir, -0.012 * H), leg.ankle));
    // 足：踝上原点 → 足心（踝下踝高 × 前移 0.32 足长），先俯仰后外开
    const sideSign = side === 'left' ? 1 : -1;
    const foot = new THREE.BoxGeometry(S.footWidth, S.footHeight, S.footLength);
    foot.translate(0, -(S.ankleHeight - S.footHeight / 2), 0.32 * S.footLength);
    foot.rotateX(-leg.footPitchDeg * DEG);
    foot.rotateY(sideSign * leg.footYawDeg * DEG);
    foot.translate(leg.ankle.x, leg.ankle.y, leg.ankle.z);
    shoeParts.push(foot);
  }

  // ── 头部（2 肤：头 + 颈；3 发：发盖）——面部留白（风格档真值）─────
  const headTopRel = (1 - profile.sittingHeightRatio) * H;
  const headCenterRel = new THREE.Vector3(0, headTopRel - S.headHeight / 2, 0.004 * H);
  const headCenter = toWorld(headCenterRel);
  const head = new THREE.SphereGeometry(1, 12, 9);
  head.scale(S.headWidth / 2, S.headHeight / 2, S.headDepth / 2);
  head.computeVertexNormals();
  head.translate(headCenter.x, headCenter.y, headCenter.z);
  skinParts.push(head);
  // 颈：肩顶 → 头底
  const neckBase = toWorld(new THREE.Vector3(0, S.torsoLength + 0.008 * H, 0.002 * H));
  const neckTop = toWorld(new THREE.Vector3(0, headTopRel - S.headHeight * 0.92, 0.004 * H));
  skinParts.push(tubeBetween(S.armRadius * 0.82, S.armRadius * 0.78, neckBase, neckTop, 8));
  // 发盖：头块 × hairScale，下移后移（发顶 = 身高顶不越界；额部露肤）
  const sh = profile.head.hairScale;
  const hairCenter = headCenter.clone().add(leanRotate(new THREE.Vector3(0, -0.025 * S.headHeight, -0.015 * S.headHeight)));
  const hair = new THREE.SphereGeometry(1, 12, 9);
  hair.scale((S.headWidth / 2) * sh, (S.headHeight / 2) * sh, (S.headDepth / 2) * sh);
  hair.computeVertexNormals();
  hair.translate(hairCenter.x, hairCenter.y, hairCenter.z);
  hairParts.push(hair);

  // ── worker 反光条环带（5 层：胸部两站环带，外扩 5% proud）──────────
  if (variant === 'worker') {
    const stripRings = [0.145 * H, 0.18 * H].map((yRel) => {
      const section = torsoSectionAt(S, H, yRel);
      return superellipseRing(yRel, section.hw * 1.05, section.hd * 1.05, 16).map(toWorld);
    });
    stripParts.push(verticalLoft(stripRings, true, true));
  }

  // ── 分层合并（组内同材质先合 → groups 对齐 materialIndex）──────────
  const layers = [upperParts, pantsParts, skinParts, hairParts, shoeParts, ...(variant === 'worker' ? [stripParts] : [])];
  const layerGeometries = layers.map((parts) => mergeGeometries(parts, false));
  for (const part of layers.flat()) part.dispose();
  const badLayer = layerGeometries.find((g) => g === null);
  if (badLayer !== undefined) throw new Error('peopleBodyGeometry: 组内合并不兼容（loft/Cylinder/Sphere/Box 属性集应一致）');
  const merged = mergeGeometries(layerGeometries as THREE.BufferGeometry[], true);
  for (const g of layerGeometries) g!.dispose();
  if (!merged) throw new Error('peopleBodyGeometry: 分层合并不兼容（分组几何属性集应一致）');

  // ── 支撑足贴地收口：minY = 0 严格（人物域硬边界）──────────────────
  merged.computeBoundingBox();
  merged.translate(0, -merged.boundingBox!.min.y, 0);
  return merged;
}
