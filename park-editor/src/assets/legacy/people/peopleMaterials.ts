/**
 * runtime/procedural/people/peopleMaterials —— 人物分层材质工厂（T026.2 Step 1
 * 创建 2026-10-30；Step 2 串行合并模式——复用评估结论落在案：**零新配方**）。
 *
 * 复用评估记档（简报定档 5——facilityMaterials API 面全读后裁定）：
 *      facility 谱系 = 金属拉丝/木纹/铸铁/橡胶模压/漆面/细颗粒塑料——无一与
 *      布面/肤/发/鞋革语义匹配；强套细颗粒（grain-fine 橘皮塑料感）或模压
 *      （rubber-mold 胶料斑）反失真。故全层走**纯参数化 MeshStandardMaterial**
 *      （轿车车漆先例——素色/金属漆两相纯底材，零 shader 注入、零 program
 *      定制键）；反光条银灰高光 = 底材 metalness 0.85 / roughness 0.15 参数
 *      承载（简报定档原文）。**无 park-shader 缺口，不触发补派遣。**
 *
 * 分层（与 peopleBodyGeometry 分层表逐位对齐；preset 只改 0 组上装基调——
 *      「衣变体不变」D44 #1 人物移植：分层划分与几何不随卡变）：
 *      0 上装（preset 消费面——布面哑光）/ 1 下装（中性深）/ 2 肤 / 3 发 /
 *      4 鞋 / 5 反光条（worker——银灰高光）。
 * 固定色工程定档（Spec §4.3 辅助读向：发深黑-深棕主导、鞋深色主导、肤中性
 *      黄调带——无硬 hex 锚，常识带定档记档于此）。
 * 边界：工厂每次调用 new 全部材质（所有权随调用移交调用方，缓存会 dispose，
 *      禁止模块级共享对象）；零注入 → 材质继承默认 program 缓存键（同参数
 *      底材跨层/跨资产共享 program = 设计内行为）。
 */
import * as THREE from 'three';
import type { PeopleFigureVariant } from './peopleBodyGeometry';

/** 固定层色值（preset 私有域之外的结构面常色——工程定档，Spec §4.3 读向） */
export const PEOPLE_FIXED_LAYER_COLORS = {
  /** 下装：中性深（深灰蓝——不随卡变，便装/制服通用工裤读向） */
  pants: 0x2b2e35,
  /** 肤：中性黄调肤带 */
  skin: 0xd8a678,
  /** 发：深黑-深棕主导带 */
  hair: 0x1f1a17,
  /** 鞋：深色主导 */
  shoes: 0x1a1c20,
  /** 反光条：银灰（GB 20653 反光材料语义——高光由 metalness/roughness 承载） */
  strip: 0xc8ccd2,
} as const;

/** 反光条高光参数（银灰高光窄条——纯底材参数承载，零配方注入） */
export const PEOPLE_STRIP_GLOSS = { metalness: 0.85, roughness: 0.15 } as const;

/**
 * 人物分层材质组（数组序 = materialIndex；variant 决定 5/6 层）。
 * 每次调用 new 全部材质；0 组为唯一 preset 消费面（衣变体不变）。
 */
export function createPeopleMaterials(upperColor: number, variant: PeopleFigureVariant): THREE.MeshStandardMaterial[] {
  const materials = [
    new THREE.MeshStandardMaterial({ color: upperColor, metalness: 0, roughness: 0.87 }), // 0 上装（preset 消费面：布面哑光）
    new THREE.MeshStandardMaterial({ color: PEOPLE_FIXED_LAYER_COLORS.pants, metalness: 0, roughness: 0.85 }), // 1 下装
    new THREE.MeshStandardMaterial({ color: PEOPLE_FIXED_LAYER_COLORS.skin, metalness: 0, roughness: 0.55 }), // 2 肤（微光泽）
    new THREE.MeshStandardMaterial({ color: PEOPLE_FIXED_LAYER_COLORS.hair, metalness: 0, roughness: 0.6 }), // 3 发
    new THREE.MeshStandardMaterial({ color: PEOPLE_FIXED_LAYER_COLORS.shoes, metalness: 0.05, roughness: 0.5 }), // 4 鞋
  ];
  if (variant === 'worker') {
    materials.push(
      new THREE.MeshStandardMaterial({ color: PEOPLE_FIXED_LAYER_COLORS.strip, metalness: PEOPLE_STRIP_GLOSS.metalness, roughness: PEOPLE_STRIP_GLOSS.roughness }), // 5 反光条（银灰高光）
    );
  }
  return materials;
}
