import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import {
  OVERLAY_DISPLAY_EXPOSURE,
  OVERLAY_LAYER,
  enableOverlayPicking,
  markViewportOverlay,
  overlayColor,
} from '../../src/runtime/viewportOverlay';
import { sceneLinearToDisplay } from '../../src/runtime/projectColor';

/**
 * 阻塞项 1（2026-11-26 裁定）：界面叠加物的图层标记与显示色换算。
 * 叠加物按显示色直接画到屏幕（toneMapped=false），原先被渲染器色调映射过的界面色要换算成
 * 屏幕上看起来不变的显示色，误差不超过 1/255。
 */

/** three `colorspace_fragment` 的 LinearTosRGB：显示域线性值 → 画布上的 8 位值。 */
function toSrgbByte(value: number): number {
  const encoded = value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055;
  return Math.round(encoded * 255);
}

/**
 * 旧管线的参照实现：渲染器直渲屏幕时材质内做的 ACES 拟合（three `tonemapping_pars_fragment`
 * 的逐项抄写，独立于被测的 projectColor.sceneLinearToDisplay）。
 */
function legacyAces(color: readonly number[], exposure: number): number[] {
  const input = [
    [0.59719, 0.35458, 0.04823], [0.076, 0.90834, 0.01566], [0.0284, 0.13383, 0.83777],
  ];
  const output = [
    [1.60475, -0.53108, -0.07367], [-0.10208, 1.10813, -0.00605], [-0.00327, -0.07276, 1.07602],
  ];
  const scale = (exposure / 0.6);
  const row = (matrix: number[][], vector: number[]): number[] => matrix.map((entries) =>
    entries.reduce((sum, entry, axis) => sum + entry * vector[axis]!, 0));
  const fitted = row(input, color.map((value) => value * scale)).map((value) =>
    (value * (value + 0.0245786) - 0.000090537) / (value * (0.983729 * value + 0.432951) + 0.238081));
  return row(output, fitted).map((value) => Math.min(1, Math.max(0, value)));
}

type Rgb = [number, number, number];

function linearOf(color: number): Rgb {
  const { r, g, b } = new THREE.Color(color);
  return [r, g, b];
}

describe('viewportOverlay 颜色换算', () => {
  it('换算所对照的显示基线是渲染器直渲时代的曝光 0.62', () => {
    expect(OVERLAY_DISPLAY_EXPOSURE).toBe(0.62);
  });

  it('网格、草稿线、手柄的换算结果落在旧管线实测显示色的 1/255 以内', () => {
    // 复核员探针量到的旧管线显示值（接入方案 plan.md「阻塞项 1」条目）。
    const measured: Array<[number, number[]]> = [
      [0x71866a, [0x5a, 0x70, 0x53]], // 网格中心线
      [0x39443b, [0x1b, 0x25, 0x1d]], // 网格格线
      [0xeef5ef, [0xc8, 0xcb, 0xc9]], // 草稿线
      [0xffb020, [0xd4, 0xa0, 0x25]], // 顶点手柄
    ];
    // GPU 在单精度下做同一段运算，落在取整边界上的通道会差 1（手柄的绿通道：复核员 160，
    // 真实画布 159），所以按 1/255 容差比。
    for (const [hex, expected] of measured) {
      const { r, g, b } = overlayColor(hex);
      const actual = [toSrgbByte(r), toSrgbByte(g), toSrgbByte(b)];
      expect(actual.map((value, axis) => Math.abs(value - expected[axis]!)).every((delta) => delta <= 1)).toBe(true);
    }
  });

  it('任意界面色按显示色直画，与旧管线色调映射后再编码的样子相差不超过 1/255', () => {
    const channel = [0, 17, 64, 128, 185, 239, 255];
    let worst = 0;
    const check = (hex: number) => {
      const legacy = legacyAces(linearOf(hex), OVERLAY_DISPLAY_EXPOSURE).map(toSrgbByte);
      const { r, g, b } = overlayColor(hex);
      const overlay = [toSrgbByte(r), toSrgbByte(g), toSrgbByte(b)];
      for (let axis = 0; axis < 3; axis += 1) worst = Math.max(worst, Math.abs(overlay[axis]! - legacy[axis]!));
    };
    for (const r of channel) for (const g of channel) for (const b of channel) check((r << 16) | (g << 8) | b);
    for (let gray = 0; gray < 256; gray += 1) check((gray << 16) | (gray << 8) | gray);
    expect(worst).toBeLessThanOrEqual(1);
  });

  it('正向换算的曝光是显式参数：曝光 0 全黑，曝光越大越亮', () => {
    const color = linearOf(0xffb020);
    expect(sceneLinearToDisplay(color, 0)).toEqual([0, 0, 0]);
    const dim = sceneLinearToDisplay(color, OVERLAY_DISPLAY_EXPOSURE);
    const bright = sceneLinearToDisplay(color, OVERLAY_DISPLAY_EXPOSURE * 2);
    expect(bright[0]).toBeGreaterThan(dim[0]!);
    expect(bright[1]).toBeGreaterThan(dim[1]!);
  });

  it('overlayColor 写入调用方给定的 Color，不另建对象', () => {
    const out = new THREE.Color(0x000000);
    expect(overlayColor(0xffb020, out)).toBe(out);
    expect(out.r).toBeGreaterThan(0);
  });
});

describe('viewportOverlay 标记函数', () => {
  function buildTree(): THREE.Group {
    const root = new THREE.Group();
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshBasicMaterial({ color: 0xffffff }),
    );
    const nested = new THREE.Group();
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(1, 0, 0)]),
      new THREE.LineBasicMaterial(),
    );
    const multi = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), [
      new THREE.MeshBasicMaterial(),
      new THREE.MeshBasicMaterial(),
    ]);
    nested.add(line, multi);
    root.add(mesh, nested);
    return root;
  }

  it('自身与全部子节点都放到 1 号图层，离开 0 号图层', () => {
    const root = buildTree();
    const overlayOnly = new THREE.Layers();
    overlayOnly.set(OVERLAY_LAYER);
    const worldOnly = new THREE.Layers();
    worldOnly.set(0);
    expect(root.children[0]!.layers.test(overlayOnly)).toBe(false);
    markViewportOverlay(root);
    let visited = 0;
    root.traverse((object) => {
      visited += 1;
      expect(object.layers.test(overlayOnly)).toBe(true);
      expect(object.layers.test(worldOnly)).toBe(false);
    });
    expect(visited).toBe(5);
  });

  it('子节点的材质（含材质数组）一律不再做色调映射', () => {
    const root = buildTree();
    markViewportOverlay(root);
    const materials: THREE.Material[] = [];
    root.traverse((object) => {
      const material = (object as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
      if (material) materials.push(...Array.isArray(material) ? material : [material]);
    });
    expect(materials).toHaveLength(4);
    for (const material of materials) expect(material.toneMapped).toBe(false);
  });

  it('后加的子节点经再次标记也被带上；重复标记不改变结果', () => {
    const root = buildTree();
    markViewportOverlay(root);
    const late = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial());
    (root.children[1] as THREE.Group).add(late);
    expect(late.layers.mask).toBe(1);
    markViewportOverlay(root);
    expect(late.layers.mask).toBe(1 << OVERLAY_LAYER);
    expect((late.material as THREE.Material).toneMapped).toBe(false);
    const masks: number[] = [];
    root.traverse((object) => masks.push(object.layers.mask));
    markViewportOverlay(root);
    const again: number[] = [];
    root.traverse((object) => again.push(object.layers.mask));
    expect(again).toEqual(masks);
  });
});

describe('viewportOverlay 拾取', () => {
  function scene() {
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 5);
    camera.updateMatrixWorld();
    const world = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial());
    const overlay = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial());
    overlay.position.z = 1;
    markViewportOverlay(overlay);
    return { camera, world, overlay };
  }

  it('默认的 Raycaster 只测 0 号图层；放开后测得到叠加物，世界物体照旧可测', () => {
    const { camera, world, overlay } = scene();
    const raycaster = new THREE.Raycaster();
    // 命中的对象去重（一个平面由两个三角形组成，射线穿过公共边时两个面都报命中）。
    const hitObjects = (target: THREE.Object3D) =>
      [...new Set(raycaster.intersectObject(target, true).map((hit) => hit.object))];
    const aim = () => raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
    aim();
    const worldBefore = hitObjects(world);
    expect(worldBefore).toEqual([world]);
    expect(hitObjects(overlay)).toEqual([]);
    enableOverlayPicking(raycaster);
    aim();
    expect(hitObjects(overlay)).toEqual([overlay]);
    // 世界物体的命中与放开之前逐项相同——放开 1 号图层不让它多出任何命中。
    expect(hitObjects(world)).toEqual(worldBefore);
    // 只放开 1 号图层：别的图层上的对象不因此变得可测。
    const elsewhere = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial());
    elsewhere.layers.set(5);
    expect(hitObjects(elsewhere)).toEqual([]);
  });
});
