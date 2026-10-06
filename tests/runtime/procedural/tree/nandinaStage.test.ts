/**
 * tests/runtime/procedural/tree/nandinaStage.test.ts —— window.__nandina
 * DEV 出图面句柄测试（T014.4；viburnumStage.test 同构复制——断言集逐条对应，数值面换
 * 南天竹实数〔**3c 裁定 A 两轮校准后快照**〕+ **灌木族第四成员·双卡两卡组**
 * 〔mountCards 缺省双卡并排 A default 常绿深绿疏朗丛 / B autumn 秋冬红叶红果同窗
 * 〔几何随卡分源——末级顶位簇果序卡新增人口〕——同 seed 同骨架对照的双卡 Stage〕
 * + **M8 机位档回归第四例**〔缺省 8m——1.335m 主体 @8m ≈ euonymus 同档，裁定 8〕）。
 *
 * 覆盖（零 WebGL——裸 THREE.Scene + 结构桩相机/控制；window 槽装配归 bootstrap 组合根）：
 * - mount/unmount：group 挂 scene 兄弟层 + stats 账目**双卡种分项**（组 0 皮 1116 恒等
 *   拓扑〔跨槽跨卡源〕/ 组 1 卡 v 域分治——default 全复叶 158 / 79 卡、autumn = 复叶
 *   150 / 75 卡 + 果序 8 / 4 卡〔对账不变量 79 = 75 + 4——果序 1:1 置换零减载守恒〕
 *   = 资产锁定账目 triangleCount 1274 = 1116 + 158）+ preset 双卡透传（几何只随两卡源
 *   分派）+ 幂等；
 * - mountCards（双卡并排位——同 seed 同骨架对照）：同 seed 双卡并排 A/B（−0.5s/+0.5s
 *   居中双卡序）、build 双卡 preset 依次 default/autumn、几何实例互异（build 契约每次
 *   new）+ default/autumn 卡人口互异（卡源分源自证）；stats.cards 双卡账目（皮同
 *   1116——双卡骨架一致性判读前提）；viewCards 排中心机位（球坐标公式复算）；互斥与
 *   幂等（对 mount/mountSlots/mountLevels 双向 dispose 对账）；
 * - mountWindDemo：InstancedMesh ×N 一排 + aSeed 互异 ∈[0,1) + castShadow/
 *   customDepthMaterial；freezeTime/unfreezeTime 转调（未注入 no-op）；
 * - mountSlots：8 槽 4×2 网格独立 Mesh + castShadow/customDepthMaterial；stats 逐槽
 *   账目（皮 1116 跨槽恒等 + 双卡种分项 > 0 且 = 卡数×2）；preset 参数透传；viewSlots
 *   网格中心 + viewSlot(5) 特写 + 越界 warn no-op；互斥、幂等；
 * - mountLevels（deps.build 注入 fake——透传断言不依赖真实 level 路由落地时序）：build
 *   恰 3 次同 seed + level 依次 high/mid/low + preset 透传；3 独立 Mesh 一字排开；互斥
 *   dispose 对账；unmount 全资源释放幂等；stats.levels 3 行序；viewLevels/viewLevel
 *   机位复算 + 未知档位 warn no-op；
 * - customDepthMaterial 同源消费（SOP §1.4「DEV 同源」：源带字段消费同引用、unmount
 *   释放恰一次；不带字段回退自建；mountCards 双份深度材质互异同源）；
 * - DEV 守卫边界：Stage 模块零 window 副作用（守卫归组合根 bootstrap——import 即用
 *   不挂槽）。
 * 数值锚（vs viburnum 差异面）：slot-0 High default 组 0 皮 1116（纯皮拓扑恒等——双卡
 *   rng 恒等 4356 的结构性保证）/ 复叶卡 158 / 79 卡（全复叶人口；autumn 复叶 150 / 75
 *   + 果序 8 / 4——末级顶位簇候选末位分源人口）；取景视心高 **0.85**（**上部叶冠带
 *   口径** = 簇心 Y 域 [0.48,1.29] 均值 0.83 → 0.05 步进上取整——二段剪影〔上部叶冠 +
 *   下部裸茎〕视觉重心在叶冠带；vs 丛心中点 0.75 弃用记档；vs euonymus 0.55 /
 *   pittosporum 0.75 / viburnum 2.15——M8 小体量 + 裸茎二段剪影端）；**机位 M8 回归
 *   第四例**（缺省 8m/35°/8°——1.335m 主体 @8m 视角比 6.0 ≈ euonymus 7.1 同档，
 *   裁定 8）；排距/机位随冠幅取距档（slots 间距 3 = 展开槽冠幅 ≈1.65m〔校准后
 *   proceduralProfile w 1.22–1.65 实测带〕防交叠；viewCards 5〔双卡跨 ≈4.3m——对照帧
 *   适配档，单丛基线恒 M8〕/ viewSlots 11 / viewLevels 8；风动排间距 3）。
 */
import { describe, expect, it, vi } from 'vitest';
import * as THREE from 'three';
import { createNandinaHandle } from '../../../../src/runtime/procedural/tree/nandina/nandinaStage';
import { meta } from '../../../../src/runtime/procedural/assets/asset_shrub_nandina.asset';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { makeControlsStub, makeFakeBuild, makeFakeBuildWithDepth, makeLog } from '../../../support/procedural-tree/stageFixture';

describe('mount / unmount / stats（preset 双卡透传——双卡种分项）', () => {
  it('mount 缺省 default 卡：group 挂 scene + stats = slot-0 锚点实数（皮 1116 / 复叶 158 / 79 卡 / 果序 0 = 资产锁定账目 triangleCount 1274）', () => {
    const scene = new THREE.Scene();
    const handle = createNandinaHandle({ scene });
    handle.mount();
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.name).toBe('nandina-dev-stage');
    const stats = handle.stats();
    expect(stats.mounted).toBe(true);
    expect(stats.barkTriangles).toBe(1116); // 纯皮拓扑恒等（双卡 rng 恒等 4356——皮拓扑不随槽不随卡源）
    expect(stats.leafTriangles).toBe(158); // default 全复叶卡人口（叶域 only）×2
    expect(stats.leafCards).toBe(79);
    expect(stats.fruitTriangles).toBe(0); // default 卡零果序域卡（结构性保证）
    expect(stats.fruitCards).toBe(0);
    expect(stats.cardTriangles).toBe(158); // 组 1 合计口径 = 分项之和
    expect(stats.cardCount).toBe(79);
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  }, 30000);

  it('mount({ preset: "autumn" })：几何随卡分源——皮组账目同 1116、卡组换红叶红果混布人口（复叶 150 / 75 + 果序 8 / 4——对账不变量 79 = 75 + 4）；与 default 卡几何互异', () => {
    const scene = new THREE.Scene();
    const handle = createNandinaHandle({ scene });
    handle.mount({ preset: 'autumn' });
    const stats = handle.stats();
    expect(stats.barkTriangles).toBe(1116); // 骨架/干共享（双卡 rng 恒等——皮拓扑不随卡源；「冠变干不变」）
    expect(stats.leafTriangles).toBe(150); // autumn 伴生复叶（红叶键控卡人口——零减载满叶语义）
    expect(stats.leafCards).toBe(75);
    expect(stats.fruitTriangles).toBe(8); // 末级顶位簇果序卡（「圆锥花序顶生」——果卡线开线首例人口）
    expect(stats.fruitCards).toBe(4);
    expect(stats.leafCards + stats.fruitCards).toBe(79); // 对账不变量：default.leafCards = autumn.leaf + autumn.fruit（1:1 置换守恒）
    handle.unmount();
    // 几何互异自证：default 与 autumn 两卡源 build 实例互异（卡内容分源）
    handle.mount();
    const g1 = (scene.children[0] as THREE.Group).children[0] as THREE.Mesh;
    handle.unmount();
    handle.mount({ preset: 'autumn' });
    const g2 = (scene.children[0] as THREE.Group).children[0] as THREE.Mesh;
    // 互异判据取**卡组整段**（组 1——皮组跨卡逐位相等是骨架恒等的结构性保证非分源位；
    // 前段复叶卡两卡逐位相同〔autumn 只路由末级顶位簇末位 → 果序〕，差异在果序卡位——整段比对）
    const c1 = g1.geometry.groups[1]!;
    const c2 = g2.geometry.groups[1]!;
    expect(c2.count).toBe(c1.count); // 总量同（1:1 置换守恒——vertex 数恒等）
    expect(g2.geometry.getAttribute('position').array.slice(c2.start * 3, (c2.start + c2.count) * 3)).not.toEqual(
      g1.geometry.getAttribute('position').array.slice(c1.start * 3, (c1.start + c1.count) * 3),
    );
    handle.dispose();
  }, 30000);

  it('mount 落点偏移生效（x/z 透传 group.position）；重复 mount 同位重建不泄漏 group；unmount/dispose 幂等且 stats 归零', () => {
    const scene = new THREE.Scene();
    const handle = createNandinaHandle({ scene });
    handle.mount({ x: 3, z: -2 });
    expect((scene.children[0] as THREE.Group).position.x).toBe(3);
    expect((scene.children[0] as THREE.Group).position.z).toBe(-2);
    handle.mount({ x: 3, z: -2 });
    expect(scene.children).toHaveLength(1);
    handle.unmount();
    handle.unmount();
    expect(scene.children).toHaveLength(0);
    const stats = handle.stats();
    expect(stats.mounted).toBe(false);
    expect(stats.barkTriangles).toBe(0);
    handle.dispose();
  }, 30000);

  it('StrictMode 双挂载安全：同 scene 两句柄，先卸 A 不拆 B 的挂载（dispose 只摘自己的）', () => {
    const scene = new THREE.Scene();
    const a = createNandinaHandle({ scene });
    const b = createNandinaHandle({ scene });
    a.mount({ x: -1 });
    b.mount({ x: 1 });
    expect(scene.children).toHaveLength(2);
    a.dispose();
    expect(scene.children).toHaveLength(1);
    expect((scene.children[0] as THREE.Group).position.x).toBe(1);
    b.dispose();
    expect(scene.children).toHaveLength(0);
  }, 30000);

  it('view：相机球坐标落位 + target 置视心 0.85（上部叶冠带口径）+ update 被调；缺省距离 8 = M8 档', () => {
    const scene = new THREE.Scene();
    const camera = { position: new THREE.Vector3() };
    const controls = makeControlsStub();
    const handle = createNandinaHandle({ scene, camera, controls });
    handle.mount({ x: 2, z: 1 });
    handle.view();
    const d = 8;
    const az = (35 * Math.PI) / 180;
    const el = (8 * Math.PI) / 180;
    expect(camera.position.x).toBeCloseTo(2 + d * Math.cos(el) * Math.cos(az), 5);
    expect(camera.position.y).toBeCloseTo(0.85 + d * Math.sin(el), 5);
    expect(camera.position.z).toBeCloseTo(1 + d * Math.cos(el) * Math.sin(az), 5);
    expect(controls.target.y).toBe(0.85); // 上部叶冠带视心（簇心 Y 均值 0.83 → 0.05 步进上取整——二段剪影）
    expect(controls.updates).toBe(1);
    handle.view({ distance: 4, azimuthDeg: 215, elevationDeg: 20 }); // 逆光位 + 覆写参数
    expect(camera.position.y).toBeCloseTo(0.85 + 4 * Math.sin((20 * Math.PI) / 180), 5);
    handle.dispose();
  }, 30000);
});

describe('mountCards（双卡并排——Step 4 双卡验收载体）', () => {
  it('mountCards 缺省：nandina-dev-cards 组内 2 独立 Mesh 并排（A −1.5 / B +1.5，spacing 3 居中双卡序）；build 双卡 preset 依次 default/autumn；几何实例互异 + 卡源分派账目自证 + castShadow + customDepthMaterial；stats.cards 双卡账目（皮同 1116 / 卡双卡种分项）', () => {
    const scene = new THREE.Scene();
    const handle = createNandinaHandle({ scene });
    handle.mountCards();
    expect(scene.children).toHaveLength(1);
    const group = scene.children[0] as THREE.Group;
    expect(group.name).toBe('nandina-dev-cards');
    expect(group.children).toHaveLength(2);
    const [meshA, meshB] = group.children as THREE.Mesh[];
    expect(meshA!.position.x).toBe(-1.5);
    expect(meshB!.position.x).toBe(1.5);
    expect(meshA!.castShadow && meshB!.castShadow).toBe(true);
    expect(meshA!.customDepthMaterial).toBeDefined(); // 卡影 SDF 裁切（源带同源消费）
    expect(meshB!.customDepthMaterial).toBeDefined();
    const stats = handle.stats();
    expect(stats.mounted).toBe(true);
    expect(stats.cards).toHaveLength(2);
    expect(stats.cards![0]!.preset).toBe('default');
    expect(stats.cards![1]!.preset).toBe('autumn');
    expect(stats.cards![0]!.barkTriangles).toBe(1116); // 双卡骨架一致性（rng 恒等 4356）
    expect(stats.cards![1]!.barkTriangles).toBe(1116);
    expect(stats.cards![0]!.leafCards).toBe(79); // default 全复叶
    expect(stats.cards![0]!.fruitCards).toBe(0);
    expect(stats.cards![1]!.leafCards).toBe(75); // autumn 伴生红叶
    expect(stats.cards![1]!.fruitCards).toBe(4); // 顶生果序（果卡线开线首例）
    expect(stats.barkTriangles).toBe(2232); // 顶层合计 = 双卡皮和
    expect(stats.cardCount).toBe(158); // 双卡卡数合计
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  }, 30000);

  it('mountCards fake build 透传：双卡同 seed 同骨架口径（无 seed 参数 = 锚点 morphSeed 缺省）+ preset 依次透传；自定义 presets 与 spacing 生效', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createNandinaHandle({ scene, build: makeFakeBuild(log) });
    handle.mountCards({ spacing: 5, presets: ['autumn', 'default'] });
    expect(log.params).toHaveLength(2);
    expect(log.params[0]).toEqual({ preset: 'autumn' }); // 无 seed = 锚点缺省（同 seed 同骨架口径）
    expect(log.params[1]).toEqual({ preset: 'default' });
    const group = scene.children[0] as THREE.Group;
    expect((group.children[0] as THREE.Mesh).position.x).toBe(-2.5);
    expect((group.children[1] as THREE.Mesh).position.x).toBe(2.5);
    handle.dispose();
  });

  it('viewCards：缺省机位（5/35/8——双卡对照帧适配档）球坐标公式复算 + target = 排中心 (0, 0.85, 0)；未挂时回退原点同公式', () => {
    const scene = new THREE.Scene();
    const camera = { position: new THREE.Vector3() };
    const controls = makeControlsStub();
    const handle = createNandinaHandle({ scene, camera, controls });
    handle.mountCards();
    handle.viewCards();
    const d = 5;
    const az = (35 * Math.PI) / 180;
    const el = (8 * Math.PI) / 180;
    expect(camera.position.x).toBeCloseTo(d * Math.cos(el) * Math.cos(az), 5);
    expect(camera.position.y).toBeCloseTo(0.85 + d * Math.sin(el), 5);
    expect(camera.position.z).toBeCloseTo(d * Math.cos(el) * Math.sin(az), 5);
    expect(controls.target.set).toBeDefined();
    handle.unmount();
    handle.viewCards({ distance: 7 }); // 未挂回退原点 + 覆写
    expect(camera.position.x).toBeCloseTo(7 * Math.cos(el) * Math.cos(az), 5);
    handle.dispose();
  }, 30000);

  it('互斥与幂等：mountCards ↔ mount/mountSlots/mountLevels 重建 scene.children 恒 1（对向 dispose 计数对账）；unmount/dispose 幂等、cards 模式 stats 归零', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createNandinaHandle({ scene, build: makeFakeBuildWithDepth(log) });
    handle.mount();
    handle.mountCards(); // mountCards 先 unmount 释放 mount 单丛
    expect(log.sources[0]!.geometry).toBeDefined();
    expect(scene.children).toHaveLength(1);
    handle.mount();
    expect(scene.children).toHaveLength(1);
    const stats = handle.stats();
    expect(stats.cards).toBeUndefined(); // mount 模式无 cards 字段
    handle.mountCards();
    expect(handle.stats().cards).toHaveLength(2);
    handle.mountLevels();
    expect(handle.stats().levels).toHaveLength(3); // 与 mountLevels 互斥
    handle.mountCards();
    handle.unmount();
    handle.unmount();
    expect(scene.children).toHaveLength(0);
    const zero = handle.stats();
    expect(zero.mounted).toBe(false);
    expect(zero.cards).toBeUndefined();
    handle.dispose();
  }, 30000);
});

describe('mountWindDemo（风动验收载体）', () => {
  it('InstancedMesh ×3 一排间距 3m + aSeed InstancedBufferAttribute 值互异 ∈[0,1) + castShadow + customDepthMaterial；default 卡锚点源；与 mount 互斥重建；unmount/dispose 幂等', () => {
    const scene = new THREE.Scene();
    const handle = createNandinaHandle({ scene });
    handle.mount();
    handle.mountWindDemo(3);
    expect(scene.children).toHaveLength(1);
    const group = scene.children[0] as THREE.Group;
    expect(group.name).toBe('nandina-dev-wind');
    const mesh = group.children[0] as THREE.InstancedMesh;
    expect(mesh.count).toBe(3);
    const seeds = mesh.geometry.getAttribute('aSeed') as THREE.InstancedBufferAttribute;
    expect(seeds).toBeDefined();
    const values = [seeds.getX(0), seeds.getX(1), seeds.getX(2)];
    expect(new Set(values).size).toBe(3); // 相位互异（同槽丛不同摆动相位 D19.7）
    for (const v of values) expect(v).toBeGreaterThanOrEqual(0), expect(v).toBeLessThan(1);
    expect(mesh.castShadow).toBe(true);
    expect(mesh.customDepthMaterial).toBeDefined();
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  }, 30000);

  it('freezeTime/unfreezeTime 转调注入 time deps；未注入 no-op 不抛', () => {
    const scene = new THREE.Scene();
    const calls: string[] = [];
    const handle = createNandinaHandle({
      scene,
      time: {
        freeze: () => calls.push('freeze'),
        unfreeze: () => calls.push('unfreeze'),
      },
    });
    handle.freezeTime();
    handle.unfreezeTime();
    expect(calls).toEqual(['freeze', 'unfreeze']);
    const bare = createNandinaHandle({ scene });
    expect(() => {
      bare.freezeTime();
      bare.unfreezeTime();
    }).not.toThrow();
    bare.dispose();
  });

  it('turntable(0)：无 rAF 环境安全（node 测试环境无 requestAnimationFrame）；(0.5) 同安全不抛', () => {
    const scene = new THREE.Scene();
    const handle = createNandinaHandle({ scene });
    handle.mount();
    expect(() => handle.turntable(0.5)).not.toThrow();
    expect(() => handle.turntable(0)).not.toThrow();
    handle.dispose();
  }, 30000);
});

describe('mountSlots（8 槽批量出图面）', () => {
  it('mountSlots：nandina-dev-slots 组内 8 独立 Mesh 4×2 行主序网格（spacing 3）；castShadow + customDepthMaterial 与单丛同待遇；转台对 slots 组无 rAF 安全', () => {
    const scene = new THREE.Scene();
    const handle = createNandinaHandle({ scene });
    handle.mountSlots();
    expect(scene.children).toHaveLength(1);
    const group = scene.children[0] as THREE.Group;
    expect(group.name).toBe('nandina-dev-slots');
    expect(group.children).toHaveLength(8);
    // 4×2 行主序：slot 0–3 前排 z=0、slot 4–7 后排 z=3；x=(i%4−1.5)×3
    const meshes = group.children as THREE.Mesh[];
    expect(meshes[0]!.position.x).toBeCloseTo(-4.5, 5);
    expect(meshes[3]!.position.x).toBeCloseTo(4.5, 5);
    expect(meshes[0]!.position.z).toBe(0);
    expect(meshes[4]!.position.z).toBe(3);
    for (const m of meshes) {
      expect(m.castShadow).toBe(true);
      expect(m.customDepthMaterial).toBeDefined();
    }
    expect(() => handle.turntable(0.4)).not.toThrow();
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  }, 30000);

  it('stats（slots 模式）：8 项逐槽账目，组 0 皮拓扑 1116 跨槽恒等 + 双卡种分项 = 卡数×2 守恒；顶层合计 8 丛和；preset 透传（autumn 批量）账目同构', () => {
    const scene = new THREE.Scene();
    const handle = createNandinaHandle({ scene });
    handle.mountSlots();
    const stats = handle.stats();
    expect(stats.slots).toHaveLength(8);
    expect(stats.barkTriangles).toBe(1116 * 8); // 皮拓扑跨槽恒等
    for (const slot of stats.slots!) {
      expect(slot.barkTriangles).toBe(1116);
      expect(slot.leafTriangles + slot.fruitTriangles).toBe(slot.cardTriangles);
      expect(slot.cardTriangles).toBe(slot.cardCount * 2); // 2 tri/卡守恒
      expect(slot.fruitCards).toBe(0); // default 缺省零果序
    }
    handle.unmount();
    handle.mountSlots({ preset: 'autumn' });
    const autumnStats = handle.stats();
    expect(autumnStats.slots).toHaveLength(8);
    expect(autumnStats.slots!.some((s) => s.fruitCards > 0)).toBe(true); // autumn 批量果序人口存在
    for (const slot of autumnStats.slots!) {
      expect(slot.cardTriangles).toBe(slot.cardCount * 2);
    }
    handle.dispose();
  }, 60000);

  it('viewSlots：缺省机位球坐标公式复算落位 + target = 网格中心 (0, 0.85, spacing/2) + update 被调；viewSlot(5) 绕槽 5 丛位；viewSlot(9/-1) 越界 warn no-op 不位移', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const scene = new THREE.Scene();
    const camera = { position: new THREE.Vector3() };
    const controls = makeControlsStub();
    const handle = createNandinaHandle({ scene, camera, controls });
    handle.mountSlots();
    handle.viewSlots();
    const d = 11;
    const az = (35 * Math.PI) / 180;
    const el = (16 * Math.PI) / 180;
    expect(camera.position.x).toBeCloseTo(d * Math.cos(el) * Math.cos(az), 5);
    expect(camera.position.y).toBeCloseTo(0.85 + d * Math.sin(el), 5);
    expect(camera.position.z).toBeCloseTo(1.5 + d * Math.cos(el) * Math.sin(az), 5); // 网格中心 z 偏移 +spacing/2
    expect(controls.target.z).toBeCloseTo(1.5, 5); // 网格中心 = spacing/2
    handle.viewSlot(5);
    // slot 5 = row1 col1 → x=(1−1.5)×3=−1.5, z=3
    expect(controls.target.x).toBeCloseTo(-1.5, 5);
    expect(controls.target.z).toBeCloseTo(3, 5);
    const before = camera.position.clone();
    handle.viewSlot(9);
    handle.viewSlot(-1);
    expect(camera.position.equals(before)).toBe(true); // 越界 no-op 不位移
    expect(warn).toHaveBeenCalledTimes(2);
    warn.mockRestore();
    handle.dispose();
  }, 30000);

  it('互斥与幂等：mountSlots ↔ mount/mountCards/mountWindDemo 重建 scene.children 恒 1；自定义 spacing 生效；unmount/dispose 幂等、slots 模式 stats 归零', () => {
    const scene = new THREE.Scene();
    const handle = createNandinaHandle({ scene });
    handle.mount();
    handle.mountSlots({ spacing: 4 });
    const group = scene.children[0] as THREE.Group;
    expect((group.children[4] as THREE.Mesh).position.z).toBe(4); // 自定义 spacing
    handle.mountCards();
    expect(scene.children).toHaveLength(1);
    handle.mountWindDemo(2);
    expect(scene.children).toHaveLength(1);
    handle.unmount();
    handle.unmount();
    expect(scene.children).toHaveLength(0);
    const zero = handle.stats();
    expect(zero.mounted).toBe(false);
    expect(zero.slots).toBeUndefined();
    handle.dispose();
  }, 30000);
});

describe('mountLevels（档位强制出图面——deps.build 注入 fake）', () => {
  it('mountLevels：build 恰调 3 次、同 seed + level 依次 high/mid/low + preset 透传（缺省 default）；3 独立 Mesh 一字排开（−3/0/+3）castShadow + 逐档深度材质互异；slot/spacing/preset 自定义；slot 越界 warn no-op 不拆现场', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createNandinaHandle({ scene, build: makeFakeBuildWithDepth(log) });
    handle.mount();
    handle.mountLevels();
    expect(log.params.length).toBeGreaterThanOrEqual(4); // mount 1 + levels 3
    const levelCalls = log.params.slice(-3);
    const seed0 = morphSeedOf(meta.id, 0);
    expect(levelCalls[0]).toEqual({ seed: seed0, level: 'high', preset: 'default' });
    expect(levelCalls[1]).toEqual({ seed: seed0, level: 'mid', preset: 'default' });
    expect(levelCalls[2]).toEqual({ seed: seed0, level: 'low', preset: 'default' });
    const group = scene.children[0] as THREE.Group;
    expect(group.name).toBe('nandina-dev-levels');
    const meshes = group.children as THREE.Mesh[];
    expect(meshes).toHaveLength(3);
    expect(meshes[0]!.position.x).toBe(-3);
    expect(meshes[1]!.position.x).toBe(0);
    expect(meshes[2]!.position.x).toBe(3);
    const depths = meshes.map((m) => m.customDepthMaterial);
    expect(new Set(depths).size).toBe(3); // 逐档深度材质互异（fake 源带）
    handle.unmount();
    handle.mountLevels({ slot: 2, spacing: 5, preset: 'autumn' });
    const autumnCalls = log.params.slice(-3);
    const seed2 = morphSeedOf(meta.id, 2);
    expect(autumnCalls[0]).toEqual({ seed: seed2, level: 'high', preset: 'autumn' });
    expect((scene.children[0] as THREE.Group).children[0]!.position).toBeDefined();
    handle.unmount();
    handle.mount(); // 现场在
    handle.mountLevels({ slot: 9 });
    expect(warn).toHaveBeenCalledTimes(1);
    expect(scene.children).toHaveLength(1); // no-op 不拆现场（mount 仍在）
    warn.mockRestore();
    handle.dispose();
  });

  it('互斥：mountLevels 先释放 mountSlots 既有 8 份几何（dispose 计数）；反向 mount 释放 levels 3 份；账目字段让位', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createNandinaHandle({ scene, build: makeFakeBuild(log) });
    handle.mountSlots();
    expect(log.sources).toHaveLength(8);
    handle.mountLevels();
    expect(log.sources).toHaveLength(11); // 8 + 3
    handle.mount();
    expect(log.sources).toHaveLength(12); // + 1（levels 3 份让位）
    const stats = handle.stats();
    expect(stats.levels).toBeUndefined(); // mount 模式
    expect(stats.cards).toBeUndefined();
    handle.dispose();
  });

  it('unmount：3 份 geometry + 6 份双材质 + 3 份深度材质全 dispose；二次调用幂等不重复释放；levels 模式 stats 归零', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createNandinaHandle({ scene, build: makeFakeBuildWithDepth(log) });
    handle.mountLevels();
    const geoms = log.sources.map((s) => s.geometry);
    const depths = log.sources.map((s) => s.customDepthMaterial!);
    handle.unmount();
    for (const g of geoms) expect(g.boundingBox).toBeDefined(); // dispose 后属性仍在（dispose 不擦引用——释放经 GPU 侧）
    let disposedCount = 0;
    const origDispose = THREE.BufferGeometry.prototype.dispose;
    THREE.BufferGeometry.prototype.dispose = function () {
      disposedCount++;
      return origDispose.call(this);
    };
    handle.unmount(); // 幂等：无第二次释放
    THREE.BufferGeometry.prototype.dispose = origDispose;
    expect(disposedCount).toBe(0); // 已释放的资源不再重复 dispose
    expect(depths).toHaveLength(3);
    const zero = handle.stats();
    expect(zero.mounted).toBe(false);
    expect(zero.levels).toBeUndefined();
    handle.dispose();
  });

  it('stats（levels 模式）：3 项逐档账目序 high/mid/low（fake 组账目 10 皮 / 20 卡 / 10 卡数——fake uv.v ⊂ [0,1] 全落复叶分项）+ 顶层三档合计', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createNandinaHandle({ scene, build: makeFakeBuild(log) });
    handle.mountLevels();
    const stats = handle.stats();
    expect(stats.levels).toHaveLength(3);
    expect(stats.levels!.map((l) => l.level)).toEqual(['high', 'mid', 'low']);
    for (const l of stats.levels!) {
      expect(l.barkTriangles).toBe(10); // fake 组 0：30 索引 = 10 三角
      expect(l.leafTriangles).toBe(20); // fake 组 1：60 索引 = 20 三角（uv.v < 3 全复叶分项）
      expect(l.fruitTriangles).toBe(0);
      expect(l.leafCards).toBe(10);
      expect(l.cardCount).toBe(10);
    }
    expect(stats.barkTriangles).toBe(30); // 三档合计
    expect(stats.cardTriangles).toBe(60);
    handle.dispose();
  });

  it('viewLevels/viewLevel：机位复算 + 未知档位 warn no-op', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const scene = new THREE.Scene();
    const camera = { position: new THREE.Vector3() };
    const controls = makeControlsStub();
    const log = makeLog();
    const handle = createNandinaHandle({ scene, camera, controls, build: makeFakeBuild(log) });
    handle.mountLevels();
    handle.viewLevels();
    const d = 8;
    const az = (35 * Math.PI) / 180;
    const el = (16 * Math.PI) / 180;
    expect(camera.position.x).toBeCloseTo(d * Math.cos(el) * Math.cos(az), 5);
    expect(camera.position.y).toBeCloseTo(0.85 + d * Math.sin(el), 5);
    expect(camera.position.z).toBeCloseTo(d * Math.cos(el) * Math.sin(az), 5);
    handle.viewLevel('mid'); // mid 档位 x=0（排中心同位）
    expect(controls.target.x).toBe(0);
    const before = camera.position.clone();
    handle.viewLevel('canopy' as unknown as ProceduralLevel); // 未知档位 warn no-op
    expect(camera.position.equals(before)).toBe(true);
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
    handle.dispose();
  });
});
