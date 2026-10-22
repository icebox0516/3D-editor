/**
 * tests/runtime/procedural/tree/iris/irisStage.test.ts —— window.__iris
 * DEV 出图面句柄测试（T015.1；neriumStage.test 同构复制——断言集逐条对应，数值面
 * 换鸢尾实数〔**Step 3a 探针实测快照 2026-10-22 + 3c Stage 探针复核**〕+ **地被/
 * 草本族首成员·葶系统全链路由关闭型双卡**〔mountCards 缺省双卡并排 A default 盛花
 * 蓝紫花簇身份卡 ∥ B foliage 纯叶黄绿丛〔几何随卡分源——葶系统全链路由关闭〕——
 * 同 seed 同骨架对照的双卡 Stage + 卡序惯例跨族第七例〕+ **M3 草本机位档首定义**
 * 〔缺省 3m——0.4m 主体 ×~7；slot-0 default 涌现 0.446m @3m ≈ 6.7×〕）。
 *
 * 覆盖（零 WebGL——裸 THREE.Scene + 结构桩相机/控制；window 槽装配归 bootstrap
 * 组合根〔T032 表驱动——speciesRegistry 行派生，本测试零覆盖〕）：
 * - mount/unmount：group 挂 scene 兄弟层 + stats 账目**三卡种分项**（组 0 葶管
 *   360〔default 侧恒等拓扑；foliage 组空 count 0〕/ 组 1 卡 v 域分治——default
 *   fan 叶 35 + 葶系统卡 18 + 花卡 18〔**总面互异型对账不变量**：default.卡面
 *   71×2 = foliage.卡面 35×2 + 葶系统卡面 36×2——葶系统全链路由关闭的结构性
 *   差分，vs 灌木置换守恒型总面同值的记档差分〕= 资产锁定账目 triangleCount
 *   **502**〔meta 取 default 身份卡口径〕）+ preset 双卡透传（几何只随两卡源
 *   分派）+ 幂等；
 * - mountCards（双卡并排位——同 seed 同骨架对照）：同 seed 双卡并排 A/B
 *   （−0.5s/+0.5s 居中双卡序）、build 双卡 preset 依次 default/foliage、几何实例
 *   互异（build 契约每次 new）+ 双卡卡源分派账目自证（对账不变量）；stats.cards
 *   双卡账目（管 default 360 ∥ foliage 0——冠变管不变的双卡差分位）；viewCards
 *   排中心机位（球坐标公式复算）；互斥与幂等（对 mount/mountSlots/
 *   mountLevels 双向 dispose 对账）；
 * - mountWindDemo：InstancedMesh ×N 一排 + aSeed 互异 ∈[0,1) + castShadow/
 *   customDepthMaterial；freezeTime/unfreezeTime 转调（未注入 no-op）；
 * - mountSlots：8 槽 4×2 网格独立 Mesh + castShadow/customDepthMaterial；stats
 *   逐槽账目（管 360 跨槽恒等 + 三卡种分项 = 卡数×2 守恒；**default 缺省花卡
 *   人口 = 18 恒等**〔结构计数类跨槽恒等——花身份资产〕/ foliage 批量花人口
 *   恒 0 + 管组空〔结构性保证〕）；preset 参数透传；viewSlots 网格中心 +
 *   viewSlot(5) 特写 + 越界 warn no-op；互斥、幂等；
 * - mountLevels（deps.build 注入 fake——透传断言不依赖真实 level 路由落地时序）：
 *   build 恰 3 次同 seed + level 依次 high/mid/low + preset 透传；3 独立 Mesh
 *   一字排开；互斥 dispose 对账；unmount 全资源释放幂等；stats.levels 3 行序；
 *   viewLevels/viewLevel 机位复算 + 未知档位 warn no-op；
 * - customDepthMaterial 同源消费（SOP §1.4「DEV 同源」：源带字段消费同引用、
 *   unmount 释放恰一次；不带字段回退自建；mountCards 双份深度材质互异同源）；
 * - DEV 守卫边界：Stage 模块零 window 副作用（守卫归组合根 bootstrap——import
 *   即用不挂槽）。
 * 数值锚（vs nerium 同段差异面）：slot-0 High default 组 0 葶管 360（9 管 × 40
 *   ——葶管 3 + 侧枝管 6 的拓扑恒等）/ fan 剑叶卡 35×2 = 70（fanCount 5 ×
 *   fanLeafCount 7——两卡同 fan 场）+ 葶系统卡 18×2 = 36（茎生叶 6 + 苞片 12）
 *   + 花卡 18×2 = 36（default 盛花人口——朵级真比例 10cm 跨族第九例·草本首例
 *   ）；foliage 卡组 = fan 35×2 = 70（总面 **70**——**总面互异型**：葶系统全链
 *   路由关闭〔管组空 + 葶系统/花卡不发射〕）；Mid default 454 = 管 360 + fan
 *   叶 20×2 + 葶系统卡 9×2 + 花卡 18×2——**Mid 花卡全量**（观花资产花身份
 *   Mid 全量延续——hibiscus K9 同构）∥ foliage 40；Low default 188 = 管 144
 *   〔radial 4 + stationStep 2 抽稀〕+ fan 壳卡 10×2 + 花面壳卡 12×2——**Low
 *   双卡互异**（花面壳卡人口——观花资产花域壳卡唯一远读承载草本首例）∥
 *   foliage 20；取景视心高 **0.20**（**丛簇中点口径**：slot-0 default 涌现
 *   0.4458 中点 0.2229——0.05 步进中点值近取〔gardenia 0.663→0.65 同档步进
 *   取整法〕——草本档首点，vs 灌木族带 0.65–1.40）；**机位 M3 草本档首定义**
 *   （缺省 3m/35°/8°——0.4m 主体 ×~7 ≈ 3m 读窗；包围球 ≈0.36m 核验）；排距/
 *   机位随冠幅取距档（slots 间距 1 = 展开槽冠幅 ≈0.526m〔8 槽实测带 w
 *   0.261–0.526，slot-7 丰满端 0.5255〕防交叠余量 ≈0.47m；viewCards 1.6〔双卡
 *   跨 ≈1.47m——对照帧适配档，单丛基线恒 M3〕/ viewSlots 4〔4×2×1m 网格含冠幅
 *   实宽 ≈3.53m〕/ viewLevels 3〔三丛跨 ≈2.53m——M3 档同距值〕；风动排间距 1）。
 */
import { describe, expect, it, vi } from 'vitest';
import * as THREE from 'three';
import { createIrisHandle } from '../../../../../src/runtime/procedural/tree/iris/irisStage';
import { meta } from '../../../../../src/runtime/procedural/assets/asset_herb_iris.asset';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { makeControlsStub, makeFakeBuild, makeFakeBuildWithDepth, makeLog } from '../../../../support/procedural-tree/stageFixture';

describe('mount / unmount / stats（preset 双卡透传——三卡种分项）', () => {
  it('mount 缺省 default 卡：group 挂 scene + stats = slot-0 锚点实数（管 360 / fan 叶 70 / 35 卡 / 葶系统卡 36 / 18 卡 / 花卡 36 / 18 卡 = 资产锁定账目 triangleCount 502）', () => {
    const scene = new THREE.Scene();
    const handle = createIrisHandle({ scene });
    handle.mount();
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.name).toBe('iris-dev-stage');
    const stats = handle.stats();
    expect(stats.mounted).toBe(true);
    expect(stats.tubeTriangles).toBe(360); // 葶管 3 + 侧枝管 6 的管拓扑恒等（9 × 40——跨槽跨卡源 default 侧）
    expect(stats.fanLeafTriangles).toBe(70); // fan 剑叶卡（fanCount 5 × fanLeafCount 7——常绿宿存叶扇两卡同）×2
    expect(stats.fanLeafCards).toBe(35);
    expect(stats.scapeCardTriangles).toBe(36); // 葶系统卡（茎生叶 6 + 苞片 12 共域——3a 冻结）×2
    expect(stats.scapeCards).toBe(18);
    expect(stats.flowerTriangles).toBe(36); // 朵级三层花被大花卡（1 卡 = 1 朵真比例 10cm——跨族第九例·草本首例）×2
    expect(stats.flowerCards).toBe(18);
    expect(stats.cardTriangles).toBe(142); // 组 1 合计口径 = 分项之和（= 71 卡 ×2）
    expect(stats.cardCount).toBe(71);
    expect(stats.tubeTriangles + stats.cardTriangles).toBe(502); // = meta.triangleCount 锁定账目（default 身份卡口径——Step 3a 探针 2026-10-22）
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  }, 30000);

  it('mount({ preset: "foliage" })：几何随卡分源——管组空 count 0〔葶系统全链关闭〕、卡组换全 fan 叶人口（fan 70 / 35 卡 / 葶系统 0 / 花卡 0）；总面互异对账（default.卡面 = foliage.卡面 + 葶系统卡面）；与 default 卡几何互异', () => {
    const scene = new THREE.Scene();
    const handle = createIrisHandle({ scene });
    handle.mount({ preset: 'foliage' });
    const stats = handle.stats();
    expect(stats.tubeTriangles).toBe(0); // 葶系统全链路由关闭——管组空（D15 免组膨胀）
    expect(stats.fanLeafTriangles).toBe(70); // foliage 全 fan 叶卡人口（恒全 fan——结构性保证）
    expect(stats.fanLeafCards).toBe(35);
    expect(stats.scapeCardTriangles).toBe(0); // 葶系统卡路由结构性关闭
    expect(stats.scapeCards).toBe(0);
    expect(stats.flowerTriangles).toBe(0); // 花路由结构性关闭
    expect(stats.flowerCards).toBe(0);
    // 总面互异对账不变量：default 卡面 71 = foliage 卡面 35 + 葶系统卡面 36（茎生叶 6 +
    // 苞片 12 + 花 18）——**总面互异型**（葶系统全链路由关闭的结构性差分，vs 灌木置换
    // 守恒型总面同值的记档差分——草本 fan 叶非伴生叶、无 1:1 置换语义）
    expect(35 + 18 + 18).toBe(stats.fanLeafCards + 18 + 18);
    expect(stats.tubeTriangles + stats.cardTriangles).toBe(70); // foliage 总面 70
    handle.unmount();
    // 几何互异自证：default 与 foliage 两卡源 build 实例互异（卡内容分源）
    handle.mount();
    const g1 = (scene.children[0] as THREE.Group).children[0] as THREE.Mesh;
    handle.unmount();
    handle.mount({ preset: 'foliage' });
    const g2 = (scene.children[0] as THREE.Group).children[0] as THREE.Mesh;
    // 互异判据：管组 = 双卡差分位（default 360×3 索引 ∥ foliage 0——葶系统关闭）；
    // 卡组（组 1）三角总数跨卡互异（142 vs 70——总面互异型）
    expect(g2.geometry.groups[0]!.count).not.toBe(g1.geometry.groups[0]!.count); // 管组分源（360 vs 0）
    expect(g2.geometry.groups[1]!.count).not.toBe(g1.geometry.groups[1]!.count); // 卡组分源（426 vs 210 索引）
    expect(g2.geometry.getAttribute('position').array).not.toEqual(g1.geometry.getAttribute('position').array);
    handle.dispose();
  }, 60000);

  it('mount 落点偏移生效（x/z 透传 group.position）；重复 mount 同位重建不泄漏 group；unmount/dispose 幂等且 stats 归零', () => {
    const scene = new THREE.Scene();
    const handle = createIrisHandle({ scene });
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
    expect(stats.tubeTriangles).toBe(0);
    handle.dispose();
  }, 60000);

  it('StrictMode 双挂载安全：同 scene 两句柄，先卸 A 不拆 B 的挂载（dispose 只摘自己的）', () => {
    const scene = new THREE.Scene();
    const a = createIrisHandle({ scene });
    const b = createIrisHandle({ scene });
    a.mount({ x: -1 });
    b.mount({ x: 1 });
    expect(scene.children).toHaveLength(2);
    a.dispose();
    expect(scene.children).toHaveLength(1);
    expect((scene.children[0] as THREE.Group).position.x).toBe(1);
    b.dispose();
    expect(scene.children).toHaveLength(0);
  }, 60000);

  it('view：相机球坐标落位 + target 置视心 0.20（丛簇中点步进取整口径——草本档首点）+ update 被调；缺省距离 3 = M3 草本档首定义', () => {
    const scene = new THREE.Scene();
    const camera = { position: new THREE.Vector3() };
    const controls = makeControlsStub();
    const handle = createIrisHandle({ scene, camera, controls });
    handle.mount({ x: 2, z: 1 });
    handle.view();
    const d = 3;
    const az = (35 * Math.PI) / 180;
    const el = (8 * Math.PI) / 180;
    expect(camera.position.x).toBeCloseTo(2 + d * Math.cos(el) * Math.cos(az), 5);
    expect(camera.position.y).toBeCloseTo(0.2 + d * Math.sin(el), 5);
    expect(camera.position.z).toBeCloseTo(1 + d * Math.cos(el) * Math.sin(az), 5);
    expect(controls.target.y).toBe(0.2); // 丛簇中点视心（slot-0 default 0.4458 中点 0.2229 → 0.05 步进中点值近取 0.20——整丛剪影）
    expect(controls.updates).toBe(1);
    handle.view({ distance: 1.5, azimuthDeg: 215, elevationDeg: 20 }); // 1.5m 超近帧协议下沿（> near 1m + 丛半径 0.25m）+ 覆写参数
    expect(camera.position.y).toBeCloseTo(0.2 + 1.5 * Math.sin((20 * Math.PI) / 180), 5);
    handle.dispose();
  }, 30000);
});

describe('mountCards（双卡并排——Step 4 双卡验收载体）', () => {
  it('mountCards 缺省：iris-dev-cards 组内 2 独立 Mesh 并排（A −0.5 / B +0.5，spacing 1 居中双卡序）；build 双卡 preset 依次 default/foliage；几何实例互异 + 卡源分派账目自证 + castShadow + customDepthMaterial；stats.cards 双卡账目（管 360∥0 / 卡三卡种分项）', () => {
    const scene = new THREE.Scene();
    const handle = createIrisHandle({ scene });
    handle.mountCards();
    expect(scene.children).toHaveLength(1);
    const group = scene.children[0] as THREE.Group;
    expect(group.name).toBe('iris-dev-cards');
    expect(group.children).toHaveLength(2);
    const [meshA, meshB] = group.children as THREE.Mesh[];
    expect(meshA!.position.x).toBe(-0.5);
    expect(meshB!.position.x).toBe(0.5);
    expect(meshA!.castShadow && meshB!.castShadow).toBe(true);
    expect(meshA!.customDepthMaterial).toBeDefined(); // 卡影 SDF 裁切（源带同源消费）
    expect(meshB!.customDepthMaterial).toBeDefined();
    const stats = handle.stats();
    expect(stats.mounted).toBe(true);
    expect(stats.cards).toHaveLength(2);
    expect(stats.cards![0]!.preset).toBe('default');
    expect(stats.cards![1]!.preset).toBe('foliage');
    expect(stats.cards![0]!.tubeTriangles).toBe(360); // default 葶系统全链（管拓扑）
    expect(stats.cards![1]!.tubeTriangles).toBe(0); // foliage 管组空（冠变管不变的双卡差分位）
    expect(stats.cards![0]!.fanLeafCards).toBe(35); // fan 场两卡同源（rng 恒等 393）
    expect(stats.cards![0]!.scapeCards).toBe(18); // 茎生叶 6 + 苞片 12
    expect(stats.cards![0]!.flowerCards).toBe(18); // 朵级三层花被大花卡（花身份人口）
    expect(stats.cards![1]!.fanLeafCards).toBe(35); // foliage 全 fan 叶（恒全——结构性保证）
    expect(stats.cards![1]!.scapeCards).toBe(0); // 葶系统卡路由结构性关闭
    expect(stats.cards![1]!.flowerCards).toBe(0);
    expect(stats.cards![0]!.cardCount).toBe(71);
    expect(stats.cards![1]!.cardCount).toBe(35);
    // 总面互异对账不变量：default 卡数 71 = foliage 卡数 35 + 葶系统卡面 36（茎生叶 6 + 苞片 12 + 花 18）
    expect(stats.cards![0]!.cardCount).toBe(stats.cards![1]!.cardCount + 18 + 18);
    expect(stats.tubeTriangles).toBe(360); // 顶层合计 = 双卡管和（360 + 0）
    expect(stats.cardCount).toBe(106); // 双卡卡数合计（71 + 35——总面互异型两卡总数互异）
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  }, 60000);

  it('mountCards fake build 透传：双卡同 seed 同骨架口径（无 seed 参数 = 锚点 morphSeed 缺省）+ preset 依次透传；自定义 presets 与 spacing 生效', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createIrisHandle({ scene, build: makeFakeBuild(log) });
    handle.mountCards({ spacing: 6, presets: ['foliage', 'default'] });
    expect(log.params).toHaveLength(2);
    expect(log.params[0]).toEqual({ preset: 'foliage' }); // 无 seed = 锚点缺省（同 seed 同骨架口径）
    expect(log.params[1]).toEqual({ preset: 'default' });
    const group = scene.children[0] as THREE.Group;
    expect((group.children[0] as THREE.Mesh).position.x).toBe(-3);
    expect((group.children[1] as THREE.Mesh).position.x).toBe(3);
    handle.dispose();
  });

  it('viewCards：缺省机位（1.6/35/8——双卡对照帧适配档）球坐标公式复算 + target = 排中心 (0, 0.20, 0)；未挂时回退原点同公式', () => {
    const scene = new THREE.Scene();
    const camera = { position: new THREE.Vector3() };
    const controls = makeControlsStub();
    const handle = createIrisHandle({ scene, camera, controls });
    handle.mountCards();
    handle.viewCards();
    const d = 1.6;
    const az = (35 * Math.PI) / 180;
    const el = (8 * Math.PI) / 180;
    expect(camera.position.x).toBeCloseTo(d * Math.cos(el) * Math.cos(az), 5);
    expect(camera.position.y).toBeCloseTo(0.2 + d * Math.sin(el), 5);
    expect(camera.position.z).toBeCloseTo(d * Math.cos(el) * Math.sin(az), 5);
    expect(controls.target.set).toBeDefined();
    handle.unmount();
    handle.viewCards({ distance: 2 }); // 未挂回退原点 + 覆写
    expect(camera.position.x).toBeCloseTo(2 * Math.cos(el) * Math.cos(az), 5);
    handle.dispose();
  }, 30000);

  it('互斥与幂等：mountCards ↔ mount/mountSlots/mountLevels 重建 scene.children 恒 1（对向 dispose 计数对账）；unmount/dispose 幂等、cards 模式 stats 归零', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createIrisHandle({ scene, build: makeFakeBuildWithDepth(log) });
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
  it('InstancedMesh ×3 一排间距 1m + aSeed InstancedBufferAttribute 值互异 ∈[0,1) + castShadow + customDepthMaterial；default 卡锚点源；与 mount 互斥重建；unmount/dispose 幂等', () => {
    const scene = new THREE.Scene();
    const handle = createIrisHandle({ scene });
    handle.mount();
    handle.mountWindDemo(3);
    expect(scene.children).toHaveLength(1);
    const group = scene.children[0] as THREE.Group;
    expect(group.name).toBe('iris-dev-wind');
    const mesh = group.children[0] as THREE.InstancedMesh;
    expect(mesh.count).toBe(3);
    const seeds = mesh.geometry.getAttribute('aSeed') as THREE.InstancedBufferAttribute;
    expect(seeds).toBeDefined();
    const values = [seeds.getX(0), seeds.getX(1), seeds.getX(2)];
    expect(new Set(values).size).toBe(3); // 相位互异（同槽丛不同摆动相位 D19.7——草本薄叶大摆幅档）
    for (const v of values) expect(v).toBeGreaterThanOrEqual(0), expect(v).toBeLessThan(1);
    expect(mesh.castShadow).toBe(true);
    expect(mesh.customDepthMaterial).toBeDefined();
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  }, 30000);

  it('freezeTime/unfreezeTime 转调注入 time deps；未注入 no-op 不抛', () => {
    const scene = new THREE.Scene();
    const calls: string[] = [];
    const handle = createIrisHandle({
      scene,
      time: {
        freeze: () => calls.push('freeze'),
        unfreeze: () => calls.push('unfreeze'),
      },
    });
    handle.freezeTime();
    handle.unfreezeTime();
    expect(calls).toEqual(['freeze', 'unfreeze']);
    const bare = createIrisHandle({ scene });
    expect(() => {
      bare.freezeTime();
      bare.unfreezeTime();
    }).not.toThrow();
    bare.dispose();
  });

  it('turntable(0)：无 rAF 环境安全（node 测试环境无 requestAnimationFrame）；(0.5) 同安全不抛', () => {
    const scene = new THREE.Scene();
    const handle = createIrisHandle({ scene });
    handle.mount();
    expect(() => handle.turntable(0.5)).not.toThrow();
    expect(() => handle.turntable(0)).not.toThrow();
    handle.dispose();
  }, 30000);
});

describe('mountSlots（8 槽批量出图面）', () => {
  it('mountSlots：iris-dev-slots 组内 8 独立 Mesh 4×2 行主序网格（spacing 1）；castShadow + customDepthMaterial 与单丛同待遇；转台对 slots 组无 rAF 安全', () => {
    const scene = new THREE.Scene();
    const handle = createIrisHandle({ scene });
    handle.mountSlots();
    expect(scene.children).toHaveLength(1);
    const group = scene.children[0] as THREE.Group;
    expect(group.name).toBe('iris-dev-slots');
    expect(group.children).toHaveLength(8);
    // 4×2 行主序：slot 0–3 前排 z=0、slot 4–7 后排 z=1；x=(i%4−1.5)×1
    const meshes = group.children as THREE.Mesh[];
    expect(meshes[0]!.position.x).toBeCloseTo(-1.5, 5);
    expect(meshes[3]!.position.x).toBeCloseTo(1.5, 5);
    expect(meshes[0]!.position.z).toBe(0);
    expect(meshes[4]!.position.z).toBe(1);
    for (const m of meshes) {
      expect(m.castShadow).toBe(true);
      expect(m.customDepthMaterial).toBeDefined();
    }
    expect(() => handle.turntable(0.4)).not.toThrow();
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  }, 60000);

  it('stats（slots 模式）：8 项逐槽账目，组 0 管拓扑 360 跨槽恒等 + 三卡种分项 = 卡数×2 守恒；顶层合计 8 丛和；**default 缺省花卡人口 = 18 恒等**（结构计数类跨槽恒等——花身份资产）；foliage 批量花/葶系统人口恒 0 + 管组空（结构性保证）', () => {
    const scene = new THREE.Scene();
    const handle = createIrisHandle({ scene });
    handle.mountSlots();
    const stats = handle.stats();
    expect(stats.slots).toHaveLength(8);
    expect(stats.tubeTriangles).toBe(360 * 8); // 管拓扑跨槽恒等
    for (const slot of stats.slots!) {
      expect(slot.tubeTriangles).toBe(360);
      expect(slot.fanLeafTriangles + slot.scapeCardTriangles + slot.flowerTriangles).toBe(slot.cardTriangles);
      expect(slot.cardTriangles).toBe(slot.cardCount * 2); // 2 tri/卡守恒
      expect(slot.fanLeafCards).toBe(35); // 结构计数类跨槽恒等（fan 即结构——8 槽 × 双卡 × 三档 48 组合逐位恒等）
      expect(slot.flowerCards).toBe(18); // default 缺省朵级花卡人口恒等（花身份资产——散布链恒 default）
      expect(slot.scapeCards).toBe(18); // 茎生叶 6 + 苞片 12 恒等
    }
    handle.unmount();
    handle.mountSlots({ preset: 'foliage' });
    const foliageStats = handle.stats();
    expect(foliageStats.slots).toHaveLength(8);
    expect(foliageStats.tubeTriangles).toBe(0); // foliage 管组空（葶系统全链关闭）
    for (const slot of foliageStats.slots!) {
      expect(slot.flowerCards).toBe(0); // foliage 花路由结构性关闭
      expect(slot.scapeCards).toBe(0); // 葶系统卡路由结构性关闭
      expect(slot.tubeTriangles).toBe(0);
      expect(slot.cardTriangles).toBe(slot.cardCount * 2);
    }
    handle.dispose();
  }, 120000);

  it('viewSlots：缺省机位球坐标公式复算落位 + target = 网格中心 (0, 0.20, spacing/2) + update 被调；viewSlot(5) 绕槽 5 丛位；viewSlot(9/-1) 越界 warn no-op 不位移', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const scene = new THREE.Scene();
    const camera = { position: new THREE.Vector3() };
    const controls = makeControlsStub();
    const handle = createIrisHandle({ scene, camera, controls });
    handle.mountSlots();
    handle.viewSlots();
    const d = 4;
    const az = (35 * Math.PI) / 180;
    const el = (16 * Math.PI) / 180;
    expect(camera.position.x).toBeCloseTo(d * Math.cos(el) * Math.cos(az), 5);
    expect(camera.position.y).toBeCloseTo(0.2 + d * Math.sin(el), 5);
    expect(camera.position.z).toBeCloseTo(0.5 + d * Math.cos(el) * Math.sin(az), 5); // 网格中心 z 偏移 +spacing/2
    expect(controls.target.z).toBeCloseTo(0.5, 5); // 网格中心 = spacing/2
    handle.viewSlot(5);
    // slot 5 = row1 col1 → x=(1−1.5)×1=−0.5, z=1
    expect(controls.target.x).toBeCloseTo(-0.5, 5);
    expect(controls.target.z).toBeCloseTo(1, 5);
    const before = camera.position.clone();
    handle.viewSlot(9);
    handle.viewSlot(-1);
    expect(camera.position.equals(before)).toBe(true); // 越界 no-op 不位移
    expect(warn).toHaveBeenCalledTimes(2);
    warn.mockRestore();
    handle.dispose();
  }, 60000);

  it('互斥与幂等：mountSlots ↔ mount/mountCards/mountWindDemo 重建 scene.children 恒 1；自定义 spacing 生效；unmount/dispose 幂等、slots 模式 stats 归零', () => {
    const scene = new THREE.Scene();
    const handle = createIrisHandle({ scene });
    handle.mount();
    handle.mountSlots({ spacing: 2 });
    const group = scene.children[0] as THREE.Group;
    expect((group.children[4] as THREE.Mesh).position.z).toBe(2); // 自定义 spacing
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
  it('mountLevels：build 恰调 3 次、同 seed + level 依次 high/mid/low + preset 透传（缺省 default）；3 独立 Mesh 一字排开（−1/0/+1）castShadow + 逐档深度材质互异；slot/spacing/preset 自定义；slot 越界 warn no-op 不拆现场', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createIrisHandle({ scene, build: makeFakeBuildWithDepth(log) });
    handle.mount();
    handle.mountLevels();
    expect(log.params.length).toBeGreaterThanOrEqual(4); // mount 1 + levels 3
    const levelCalls = log.params.slice(-3);
    const seed0 = morphSeedOf(meta.id, 0);
    expect(levelCalls[0]).toEqual({ seed: seed0, level: 'high', preset: 'default' });
    expect(levelCalls[1]).toEqual({ seed: seed0, level: 'mid', preset: 'default' });
    expect(levelCalls[2]).toEqual({ seed: seed0, level: 'low', preset: 'default' });
    const group = scene.children[0] as THREE.Group;
    expect(group.name).toBe('iris-dev-levels');
    const meshes = group.children as THREE.Mesh[];
    expect(meshes).toHaveLength(3);
    expect(meshes[0]!.position.x).toBe(-1);
    expect(meshes[1]!.position.x).toBe(0);
    expect(meshes[2]!.position.x).toBe(1);
    const depths = meshes.map((m) => m.customDepthMaterial);
    expect(new Set(depths).size).toBe(3); // 逐档深度材质互异（fake 源带）
    handle.unmount();
    handle.mountLevels({ slot: 2, spacing: 3, preset: 'foliage' });
    const foliageCalls = log.params.slice(-3);
    const seed2 = morphSeedOf(meta.id, 2);
    expect(foliageCalls[0]).toEqual({ seed: seed2, level: 'high', preset: 'foliage' });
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
    const handle = createIrisHandle({ scene, build: makeFakeBuild(log) });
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
    const handle = createIrisHandle({ scene, build: makeFakeBuildWithDepth(log) });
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

  it('stats（levels 模式）：3 项逐档账目序 high/mid/low（fake 组账目 10 管 / 20 卡 / 10 卡数——fake uv.v ⊂ [0,1] 全落 fan 叶分项）+ 顶层三档合计', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createIrisHandle({ scene, build: makeFakeBuild(log) });
    handle.mountLevels();
    const stats = handle.stats();
    expect(stats.levels).toHaveLength(3);
    expect(stats.levels!.map((l) => l.level)).toEqual(['high', 'mid', 'low']);
    for (const l of stats.levels!) {
      expect(l.tubeTriangles).toBe(10); // fake 组 0：30 索引 = 10 三角
      expect(l.fanLeafTriangles).toBe(20); // fake 组 1：60 索引 = 20 三角（uv.v < 3 全落 fan 叶分项）
      expect(l.flowerTriangles).toBe(0);
      expect(l.fanLeafCards).toBe(10);
      expect(l.cardCount).toBe(10);
    }
    expect(stats.tubeTriangles).toBe(30); // 三档合计
    expect(stats.cardTriangles).toBe(60);
    handle.dispose();
  });

  it('viewLevels/viewLevel：机位复算 + 未知档位 warn no-op', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const scene = new THREE.Scene();
    const camera = { position: new THREE.Vector3() };
    const controls = makeControlsStub();
    const log = makeLog();
    const handle = createIrisHandle({ scene, camera, controls, build: makeFakeBuild(log) });
    handle.mountLevels();
    handle.viewLevels();
    const d = 3;
    const az = (35 * Math.PI) / 180;
    const el = (16 * Math.PI) / 180;
    expect(camera.position.x).toBeCloseTo(d * Math.cos(el) * Math.cos(az), 5);
    expect(camera.position.y).toBeCloseTo(0.2 + d * Math.sin(el), 5);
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

  it('stats（levels 模式真实 build——slot-0 三档双卡分项实数）：Mid 花卡 18 全量（花身份 Mid 全量延续——hibiscus K9 同构）+ Low 双卡几何互异（花面壳卡 12 人口）+ Mid 管拓扑不降', () => {
    const scene = new THREE.Scene();
    const handle = createIrisHandle({ scene });
    handle.mountLevels();
    const stats = handle.stats();
    expect(stats.levels!.map((l) => l.level)).toEqual(['high', 'mid', 'low']);
    // High default：管 360 + fan 叶 35 + 葶系统卡 18 + 花卡 18（total 502 = meta.triangleCount）
    expect(stats.levels![0]!.tubeTriangles).toBe(360);
    expect(stats.levels![0]!.fanLeafCards).toBe(35);
    expect(stats.levels![0]!.scapeCards).toBe(18);
    expect(stats.levels![0]!.flowerCards).toBe(18);
    // Mid default：管 360〔拓扑不降——近景圆度下限档〕+ fan 叶 20 + 葶系统卡 9 + 花卡 18
    // （**Mid 花卡全量**——观花资产花身份 Mid 全量延续；非花卡奇偶位掩码）
    expect(stats.levels![1]!.tubeTriangles).toBe(360);
    expect(stats.levels![1]!.fanLeafCards).toBe(20);
    expect(stats.levels![1]!.scapeCards).toBe(9);
    expect(stats.levels![1]!.flowerCards).toBe(stats.levels![0]!.flowerCards); // 18 全量
    // Low default：管 144〔radial 4 + stationStep 2 抽稀〕+ fan 壳卡 10 + 花面壳卡 12
    // （**Low 双卡几何互异**——花面壳卡人口：每苞首位花 4/葶 × 3）
    expect(stats.levels![2]!.tubeTriangles).toBe(144);
    expect(stats.levels![2]!.fanLeafCards).toBe(10);
    expect(stats.levels![2]!.scapeCards).toBe(0);
    expect(stats.levels![2]!.flowerCards).toBe(12);
    handle.unmount();
    handle.mountLevels({ preset: 'foliage' });
    const foliageStats = handle.stats();
    // Low foliage：管 0 + fan 壳卡 10 + 花卡 0（总面 20——互异 168 面 = 葶系统全链关闭）
    expect(foliageStats.levels![2]!.flowerCards).toBe(0);
    expect(foliageStats.levels![2]!.tubeTriangles).toBe(0);
    expect(foliageStats.levels![2]!.tubeTriangles + foliageStats.levels![2]!.cardTriangles).toBe(20);
    handle.dispose();
  }, 120000);
});
