/**
 * runtime/procedural/people/peopleSkeleton —— 人物关节链求解器（T026.2 Step 1
 * 创建 2026-10-30）。
 *
 * 职责：PeopleShapeProfile 比例位 + PeoplePoseProfile 姿态位 → 关节世界坐标的
 *      纯函数求解（正向运动学）——**契约草案全部字段的 第一消费点**（比例位
 *      逐字段进关节高标定链，分件尺寸位进段长/尺寸派生；peopleBodyGeometry
 *      与 asset_people.test.ts 双下游消费——测试以本求解器锁步长/肘高锚等
 *      几何级判据）。
 *
 * 求解约定：人物面朝 +Z、矢状面 = YZ、X = 左侧（右手系）；关节角以度存
 *      （契约语义：屈曲/前摆为正）——生成器内换算弧度，且「前摆 = 绕 +X 标准
 *      旋转取负号」（(0,-1,0) 绕 +X 正转摆向 −Z 后方）。
 * 标定链（standing 位零姿态自洽，数值依据 peopleConfigs 模块头推导链）：
 *      踝高 0.0447H + 小腿（膝高−踝高）0.2199H + 大腿（坐高−膝高）0.2765H
 *      = 髋关节高 = 坐高比 0.5411H；上臂 = 肩线高−肘高 0.2042H，前臂 = 上臂 /
 *      上臂前臂比。大腿:小腿比为冗余守护位（构建期 throw，轿车悬置冗余同型）。
 * 骨盆高解算：髋高 = 左右腿链高（大腿·cos 髋摆 + 小腿·cos（髋摆−膝屈）+ 踝高）
 *      取最小——支撑腿链定义髋高，另一足或同高（站立微差 < 1mm）或离地（行走
 *      摆动/蹬离腿）；足底贴地 minY = 0 的严格接地由几何层全局平移收口。
 * 派生径（契约无字段、生成器工程定档——消费语义记档）：
 *      上臂径 armRadius = 0.12 × 最大肩宽（男 0.031H/女 0.030H——上臂围剪影）；
 *      大腿径 legRadius = 0.20 × 髋最大宽（男 0.036H/女 0.040H——女髋宽腿径
 *      随之增大，剪影性别差自肩/髋锚自然承载）；躯干深 = 各站半宽 × 0.58–0.75
 *      （矢状深/冠状宽比，人体测量常识带）。
 *
 * 边界：纯函数零 THREE 场景对象（仅 Vector3 数学）；确定性（同入同出，无 rng）；
 *      本模块不建网格、不分层（peopleBodyGeometry 职责）。
 */
import * as THREE from 'three';
import type { PeopleLimbJointAngles, PeoplePoseProfile, PeopleShapeProfile } from './peopleShapeProfile';

const DEG = Math.PI / 180;
/** 铅垂向下单位矢（肢链中性方向） */
const DOWN = new THREE.Vector3(0, -1, 0);

/** 绕 +X 标准旋转（度）——正角把 (0,-1,0) 摆向 −Z（后），故屈曲/前摆以负号调用 */
function rotX(v: THREE.Vector3, deg: number): THREE.Vector3 {
  const a = deg * DEG;
  const c = Math.cos(a);
  const s = Math.sin(a);
  return new THREE.Vector3(v.x, v.y * c - v.z * s, v.y * s + v.z * c);
}

/** 绕 +Y 旋转（度）——正角把 +Z 转向 +X（左足外开向左侧） */
function rotY(v: THREE.Vector3, deg: number): THREE.Vector3 {
  const a = deg * DEG;
  const c = Math.cos(a);
  const s = Math.sin(a);
  return new THREE.Vector3(v.x * c + v.z * s, v.y, -v.x * s + v.z * c);
}

/** 段长与派生尺寸（自 Profile 纯函数派生 + 构建期冗余守护） */
export interface PeopleSegments {
  /** 大腿长（髋→膝，坐高−膝高） */
  thigh: number;
  /** 小腿长（膝→踝，膝高−踝高） */
  shank: number;
  /** 上臂长（肩→肘，肩线高−肘高） */
  upperArm: number;
  /** 前臂长（肘→腕，上臂/上臂前臂比） */
  forearm: number;
  /** 足长 / 足宽 / 足块高（踝高 × 0.9 鞋帮） */
  footLength: number;
  footWidth: number;
  footHeight: number;
  /** 踝关节高 */
  ankleHeight: number;
  /** 头全高 / 头宽 / 头深 */
  headHeight: number;
  headWidth: number;
  headDepth: number;
  /** 手长 / 手宽 */
  handLength: number;
  handWidth: number;
  /** 上臂径 / 大腿径（派生工程定档——0.12×肩宽 / 0.20×髋宽，模块头记档） */
  armRadius: number;
  legRadius: number;
  /** 躯干长（髋→肩线垂直距） */
  torsoLength: number;
  /** 骨盆底相对髋关节垂距（会阴分界） */
  crotchDrop: number;
  /** 上装肩半宽 = 最大肩宽/2 − 上臂径（臂外缘 = 剪影肩宽锚） */
  shoulderHalfWidth: number;
  /** 髋最大半宽（骨盆块宽锚） */
  hipHalfWidth: number;
  /** 腿根 X 偏移（髋半宽 − 1.4×大腿径——大腿外缘内收于骨盆侧缘） */
  legOffsetX: number;
}

/** 比例位标定链派生（构建期守护：段长非正 / 大腿小腿比冗余失配即 throw） */
export function peopleSegmentsOf(profile: PeopleShapeProfile): PeopleSegments {
  const H = profile.height;
  const hipY = profile.sittingHeightRatio * H;
  const kneeY = profile.kneeHeightRatio * H;
  const ankleY = profile.foot.ankleHeightRatio * H;
  const shoulderY = profile.shoulderHeightRatio * H;
  const elbowY = profile.elbowHeightRatio * H;
  const thigh = hipY - kneeY;
  const shank = kneeY - ankleY;
  const upperArm = shoulderY - elbowY;
  const forearm = upperArm / profile.upperArmForearmRatio;
  // 定档冗余一致性守护（thighShankRatio 消费点——错档即比例身份失真，构建期
  // 暴露不留静默失配；轿车「悬置冗余」同型先例）
  if (thigh <= 0 || shank <= 0 || upperArm <= 0 || forearm <= 0) {
    throw new Error('peopleSkeleton: 比例标定链派生出非正段长（比例位配置失配）');
  }
  const ratioDerived = thigh / shank;
  if (Math.abs(ratioDerived - profile.thighShankRatio) > 0.01) {
    throw new Error(
      `peopleSkeleton: 大腿/小腿派生比 ${ratioDerived.toFixed(4)} 与守护位 ${profile.thighShankRatio} 失配（坐高/膝高/踝高链 vs 大腿小腿比冗余）`,
    );
  }
  const shoulderWidth = profile.maxShoulderWidthRatio * H;
  const hipWidth = profile.hipWidthRatio * H;
  const armRadius = 0.12 * shoulderWidth;
  const legRadius = 0.2 * hipWidth;
  return {
    thigh,
    shank,
    upperArm,
    forearm,
    footLength: profile.footLengthRatio * H,
    footWidth: profile.foot.widthRatio * H,
    footHeight: profile.foot.ankleHeightRatio * H * 0.9,
    ankleHeight: profile.foot.ankleHeightRatio * H,
    headHeight: H / profile.headToHeightRatio,
    headWidth: profile.head.widthRatio * H,
    headDepth: profile.head.depthRatio * H,
    handLength: profile.hand.lengthRatio * H,
    handWidth: profile.hand.widthRatio * H,
    armRadius,
    legRadius,
    torsoLength: shoulderY - hipY,
    crotchDrop: hipY - profile.crotchHeightRatio * H,
    shoulderHalfWidth: shoulderWidth / 2 - armRadius,
    hipHalfWidth: hipWidth / 2,
    legOffsetX: hipWidth / 2 - 1.4 * legRadius,
  };
}

/** 单侧腿链（世界坐标；groundSole = 足心底点，pitch 后全足掌最低参考点） */
export interface PeopleLegChain {
  /** 髋关节 */
  hip: THREE.Vector3;
  /** 膝关节 */
  knee: THREE.Vector3;
  /** 踝关节 */
  ankle: THREE.Vector3;
  /** 足心底点（踝下踝高处、足长前 0.32 位——足心；pitch 旋转后） */
  soleCenter: THREE.Vector3;
  /** 髋→足底链高（大腿·cos 髋摆 + 小腿·cos(髋摆−膝屈) + 踝高——支撑解算基） */
  chainHeight: number;
  /** 足绝对俯仰（度，契约原值透传） */
  footPitchDeg: number;
  /** 足外开（度，契约原值透传） */
  footYawDeg: number;
}

/** 单侧臂链（世界坐标，躯干前倾已复合） */
export interface PeopleArmChain {
  /** 肩关节 */
  shoulder: THREE.Vector3;
  /** 肘关节 */
  elbow: THREE.Vector3;
  /** 腕关节 */
  wrist: THREE.Vector3;
  /** 前臂方向单位矢（掌块延伸方向） */
  forearmDir: THREE.Vector3;
}

/** 全姿态求解结果（几何层与测试共消费） */
export interface PeopleSkeleton {
  /** 身高锚（Profile 透传） */
  height: number;
  /** 解算髋关节中心高（支撑腿链高——站立 ≈ 坐高位，行走随步态降） */
  hipY: number;
  /** 髋中心（0, hipY, 0） */
  hipCenter: THREE.Vector3;
  legs: { left: PeopleLegChain; right: PeopleLegChain };
  arms: { left: PeopleArmChain; right: PeopleArmChain };
  /** 躯干顶高（肩线上方颈基座沿，前倾复合后） */
  torsoTopY: number;
  /** 头顶高（发顶 = 身高顶基准，前倾复合后——bbox 顶参考） */
  headTopY: number;
  /** 段长派生集（peopleSegmentsOf 透传） */
  segments: PeopleSegments;
}

/**
 * 关节链正向求解（确定性纯函数）。
 * 腿：髋摆角 → 膝屈角 → 踝/足（绝对俯仰 + 外开）——左右独立，支撑 = 链高小者；
 * 臂：肩摆角 → 肘屈角，随躯干前倾复合（肩位与臂向同乘 lean 旋转）；
 * 躯干：骨盆中心为支点整体前倾（腿不随倾）。
 */
export function solvePeopleSkeleton(profile: PeopleShapeProfile, pose: PeoplePoseProfile): PeopleSkeleton {
  const S = peopleSegmentsOf(profile);
  const H = profile.height;
  const lean = pose.torsoLeanDeg;

  // ── 腿链高（支撑解算：取小者定髋高）──────────────────────────────
  const chainHeightOf = (a: PeopleLimbJointAngles): number => {
    const shankAngle = a.hipSwingDeg - a.kneeFlexDeg; // 小腿对铅垂角（膝屈使小腿后折）
    return (
      S.thigh * Math.cos(a.hipSwingDeg * DEG) +
      S.shank * Math.cos(shankAngle * DEG) +
      S.ankleHeight
    );
  };
  const hipY = Math.min(chainHeightOf(pose.left), chainHeightOf(pose.right));

  const solveLeg = (a: PeopleLimbJointAngles, side: 1 | -1): PeopleLegChain => {
    const hip = new THREE.Vector3(side * S.legOffsetX, hipY, 0);
    const thighDir = rotX(DOWN, -a.hipSwingDeg);
    const knee = hip.clone().addScaledVector(thighDir, S.thigh);
    const shankDir = rotX(DOWN, -(a.hipSwingDeg - a.kneeFlexDeg));
    const ankle = knee.clone().addScaledVector(shankDir, S.shank);
    // 足心：踝下踝高 × 足长前 0.32 位，先绝对俯仰（趾上为正 → rotX 负号）后外开
    const soleOffset = rotY(rotX(new THREE.Vector3(0, -S.ankleHeight, 0.32 * S.footLength), -a.footPitchDeg), side * a.footYawDeg);
    return {
      hip,
      knee,
      ankle,
      soleCenter: ankle.clone().add(soleOffset),
      chainHeight: chainHeightOf(a),
      footPitchDeg: a.footPitchDeg,
      footYawDeg: a.footYawDeg,
    };
  };

  const solveArm = (a: PeopleLimbJointAngles, side: 1 | -1): PeopleArmChain => {
    // 肩位（髋局部直立）→ 前倾复合 → 世界
    const shoulderRel = rotX(new THREE.Vector3(side * S.shoulderHalfWidth, S.torsoLength, 0), -lean);
    const shoulder = shoulderRel.add(new THREE.Vector3(0, hipY, 0));
    const upperDir = rotX(rotX(DOWN, -a.shoulderSwingDeg), -lean);
    const elbow = shoulder.clone().addScaledVector(upperDir, S.upperArm);
    const forearmDir = rotX(rotX(DOWN, -(a.shoulderSwingDeg + a.elbowFlexDeg)), -lean);
    const wrist = elbow.clone().addScaledVector(forearmDir, S.forearm);
    return { shoulder, elbow, wrist, forearmDir };
  };

  const headTopLocal = (1 - profile.sittingHeightRatio) * H;
  return {
    height: H,
    hipY,
    hipCenter: new THREE.Vector3(0, hipY, 0),
    legs: { left: solveLeg(pose.left, 1), right: solveLeg(pose.right, -1) },
    arms: { left: solveArm(pose.left, 1), right: solveArm(pose.right, -1) },
    torsoTopY: hipY + (S.torsoLength + 0.012 * H) * Math.cos(lean * DEG),
    headTopY: hipY + headTopLocal * Math.cos(lean * DEG),
    segments: S,
  };
}
