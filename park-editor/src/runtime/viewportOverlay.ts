import * as THREE from 'three';
import { sceneLinearToDisplay } from './projectColor';

/**
 * 界面叠加物（2026-11-26 裁定「阻塞项 1」）：参考网格、草稿线、手柄、选区预览与参考底图
 * 不进色调映射与后处理，按显示色在世界画面出完之后直接画到屏幕（出帧顺序见
 * viewportRuntime.renderFrame）。
 *
 * - 图层：叠加物放到 three 的 1 号图层，主相机默认只看 0 号图层，世界那一次绘制自然
 *   不带它们；画叠加物时相机临时切到 1 号图层。
 * - 颜色：叠加物的材质不做色调映射（toneMapped=false）。原先被渲染器色调映射过的界面色
 *   （网格、草稿线、手柄、选区预览）在创建处经 {@link overlayColor} 换算成屏幕上看起来
 *   不变的显示色；参考底图与变换 gizmo 的材质本来就不做色调映射，原样画。
 * - 拾取：three 的 Raycaster 默认只测 0 号图层，可能拾取到叠加物的 Raycaster 须经
 *   {@link enableOverlayPicking} 放开 1 号图层，否则手柄点不到。
 *
 * 本模块只在编辑器里使用，不进查看器 ZIP 闭包。
 */

/** 叠加物所在的 three 图层号（0 号图层留给世界）。 */
export const OVERLAY_LAYER = 1;

/**
 * 叠加色换算所对照的显示基线曝光：界面色是对照「渲染器直渲屏幕、ACES × 0.62」这一版显示
 * 编写的。它不跟 PROJECT_TONE_MAPPING_EXPOSURE 走——那个常量在大气接入后改指后处理合成器
 * 的曝光，而叠加物不进合成器。
 */
export const OVERLAY_DISPLAY_EXPOSURE = 0.62;

/**
 * 把对象标成叠加物：自身与全部子节点放到 1 号图层，材质不再做色调映射。
 * 子节点是后加的就在加完后对父节点再调一次；可重复调用。
 */
export function markViewportOverlay(root: THREE.Object3D): void {
  root.traverse((object) => {
    object.layers.set(OVERLAY_LAYER);
    const material = (object as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
    if (!material) return;
    for (const item of Array.isArray(material) ? material : [material]) item.toneMapped = false;
  });
}

/** 让 Raycaster 也测 1 号图层（叠加物）。世界物体照旧可测，候选集合不变。 */
export function enableOverlayPicking(raycaster: THREE.Raycaster): void {
  raycaster.layers.enable(OVERLAY_LAYER);
}

/**
 * 被渲染器色调映射过的界面色 → 屏幕上看起来不变的显示色（工作色空间线性值，经 setRGB
 * 直接写入；供 toneMapped=false 的材质使用）。入参是 sRGB 十六进制或 CSS 颜色串。
 */
export function overlayColor(color: number | string, out: THREE.Color = new THREE.Color()): THREE.Color {
  const linear = new THREE.Color(color);
  const display = sceneLinearToDisplay([linear.r, linear.g, linear.b], OVERLAY_DISPLAY_EXPOSURE);
  return out.setRGB(display[0], display[1], display[2], THREE.LinearSRGBColorSpace);
}
