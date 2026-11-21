import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { CameraPose } from '../domain/project';
import type { ToolId } from '../state/editorStore';
import { materialClock } from '../assets/materialClock';
import { createProjectBase, type ProjectBase, type ProjectBaseSettings } from './projectBase';
import { disposeObject3D } from './threeResources';

export type CameraGestureListener = (before: CameraPose, after: CameraPose) => void;

/**
 * 渲染模式（Task 3 Step 5 e2e 降载开关，阶段 1 遗留④）：
 * - `continuous`：生产缺省——rAF 连续渲染（风动/交互全程动画）；
 * - `on-demand`：测试模式——挂起连续渲染，仅交互/变更时渲染一帧（pointer/
 *   wheel/键盘事件、store 变更、runtime 变更方法与 `invalidate()` 触发），
 *   截图等待经 `waitForFrame()` 页内采样（替换固定时长轮询）。
 */
export type RenderMode = 'continuous' | 'on-demand';

export interface ViewportRuntimeOptions {
  renderMode?: RenderMode;
}

export interface ViewportRuntime {
  /** 请求渲染一帧（on-demand 模式；continuous 模式为空操作）。 */
  invalidate(): void;
  /**
   * 页内采样等待（阶段 1 遗留④）：在途帧等其落帧，空闲且已有画面立即返回
   * 当前帧号——截图/断言据此替代固定时长轮询。
   */
  waitForFrame(): Promise<number>;
  setGridVisible(visible: boolean): void;
  setGridSize(size: number): void;
  setTool(tool: ToolId): void;
  getCameraPose(): CameraPose;
  setCameraPose(pose: CameraPose): void;
  setCameraGestureListener(listener: CameraGestureListener | null): void;
  focusBounds(box: THREE.Box3): void;
  setLayerVisible(id: string, visible: boolean): void;
  isLayerVisible(id: string): boolean;
  updateProjectBase(settings: ProjectBaseSettings): void;
  getCamera(): THREE.PerspectiveCamera;
  getCanvas(): HTMLCanvasElement;
  getScene(): THREE.Scene;
  /** gizmo 拖拽期间禁用相机导航（中键/滚轮），松手恢复（计划 Task 2 Step 4）。 */
  setNavigationEnabled(enabled: boolean): void;
  /** 诊断：当前生效的鼠标手势映射（e2e 断言导航手势用）。 */
  getMouseMapping(): { left: string | null; middle: string | null; right: string | null };
  /** renderer.info.memory 快照（Task 13 资源释放诊断，经 DEV 桥暴露）。 */
  getRendererInfo(): { geometries: number; textures: number };
  getRegionLayer(): THREE.Group;
  getLayerGroup(id: string): THREE.Group | null;
  /**
   * 每帧钩子（渲染前调用，Task 3 分块接线）：InstancedPool 块级裁剪与 LOD
   * 切档等。返回取消订阅函数。
   */
  onFrame(listener: (camera: THREE.PerspectiveCamera) => void): () => void;
  dispose(): void;
}

const defaultBaseSettings: ProjectBaseSettings = {
  site: { width: 120, depth: 90 },
  environment: { preset: 'sunny-morning', sunAzimuth: 135, sunElevation: 42 },
  ground: { preset: 'maintained-lawn', seed: 1001 },
};

export function createViewportRuntime(
  container: HTMLElement,
  options: ViewportRuntimeOptions = {},
): ViewportRuntime {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#171d19');
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 2_000_000);
  camera.position.set(32, 28, 32);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.62;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  container.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 0, 0);
  controls.update();

  // 导航手势（计划 Task 2 Step 3）：左键只留给选择与工具/gizmo 交互；
  // 中键拖拽环绕、Shift＋中键平移、滚轮缩放；无中键以 Ctrl＋左键平移兜底。
  // OrbitControls 在 pointerdown 时内建修饰键反转（ROTATE＋Shift/Ctrl/Meta→PAN），
  // 因此 MIDDLE 恒 ROTATE（Shift 按下即平移）；Ctrl 按下时把 LEFT 短暂设为
  // ROTATE，让同一路径内建反转成平移（选择工具下兜底）。
  let currentTool: ToolId = 'select';
  let ctrlHeld = false;
  let navigationEnabled = true;
  const buttonName = (value: THREE.MOUSE | null): string | null =>
    value === THREE.MOUSE.ROTATE ? 'rotate'
      : value === THREE.MOUSE.PAN ? 'pan'
        : value === THREE.MOUSE.DOLLY ? 'dolly' : null;
  const applyMouseButtons = () => {
    controls.mouseButtons.LEFT = ctrlHeld && currentTool === 'select' && navigationEnabled
      ? THREE.MOUSE.ROTATE : null;
    controls.mouseButtons.MIDDLE = THREE.MOUSE.ROTATE;
    controls.mouseButtons.RIGHT = null;
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Control' && !ctrlHeld) {
      ctrlHeld = true;
      applyMouseButtons();
    }
  };
  const onKeyUp = (event: KeyboardEvent) => {
    if (event.key === 'Control') {
      ctrlHeld = false;
      applyMouseButtons();
    }
  };
  const onWindowBlur = () => {
    ctrlHeld = false;
    applyMouseButtons();
  };
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onWindowBlur);
  applyMouseButtons();

  const projectBase: ProjectBase = createProjectBase(defaultBaseSettings);
  scene.add(projectBase.group);

  const layerObjects = new Map<string, THREE.Object3D[]>();
  projectBase.group.traverse((object) => {
    const layerId = object.userData.layerId;
    if (typeof layerId !== 'string') return;
    layerObjects.set(layerId, [...(layerObjects.get(layerId) ?? []), object]);
  });
  for (const id of ['layer-regions', 'layer-paths', 'layer-assets', 'layer-reference']) {
    const group = new THREE.Group();
    group.name = id;
    group.userData.layerId = id;
    scene.add(group);
    layerObjects.set(id, [...(layerObjects.get(id) ?? []), group]);
  }
  const regionLayer = layerObjects.get('layer-regions')![0] as THREE.Group;

  let gridExtent = Math.max(defaultBaseSettings.site.width, defaultBaseSettings.site.depth);
  let gridSize = 5;
  let gridVisible = true;
  let grid = new THREE.GridHelper(gridExtent, Math.round(gridExtent / gridSize), '#71866a', '#39443b');
  grid.position.y = 0.02;
  scene.add(grid);
  const rebuildGrid = () => {
    scene.remove(grid);
    disposeObject3D(grid);
    grid = new THREE.GridHelper(
      gridExtent,
      Math.max(1, Math.round(gridExtent / gridSize)),
      '#71866a',
      '#39443b',
    );
    grid.position.y = 0.02;
    grid.visible = gridVisible;
    scene.add(grid);
  };

  const resize = () => {
    const bounds = container.getBoundingClientRect();
    const width = Math.max(1, bounds.width);
    const height = Math.max(1, bounds.height);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(container);
  resize();

  let gestureListener: CameraGestureListener | null = null;
  let gestureBefore: CameraPose | null = null;
  controls.addEventListener('start', () => {
    gestureBefore = getCameraPose();
  });
  controls.addEventListener('end', () => {
    if (!gestureListener || !gestureBefore) {
      gestureBefore = null;
      return;
    }
    const before = gestureBefore;
    gestureBefore = null;
    gestureListener(before, getCameraPose());
  });

  let frame = 0;
  let disposed = false;
  const startedAt = performance.now();
  const frameListeners = new Set<(camera: THREE.PerspectiveCamera) => void>();
  const renderMode: RenderMode = options.renderMode ?? 'continuous';
  let frameSerial = 0;
  let frameScheduled = false;
  const frameWaiters: Array<(serial: number) => void> = [];

  const renderFrame = () => {
    controls.update();
    materialClock.update((performance.now() - startedAt) / 1000);
    // 每帧钩子先于渲染（Task 3 分块实例池的块级裁剪与 LOD 切档）。
    for (const listener of frameListeners) listener(camera);
    renderer.render(scene, camera);
    frameSerial += 1;
    if (frameWaiters.length > 0) {
      const waiters = frameWaiters.splice(0, frameWaiters.length);
      for (const waiter of waiters) waiter(frameSerial);
    }
  };

  const render = () => {
    if (disposed) return;
    renderFrame();
    frame = requestAnimationFrame(render);
  };

  /** on-demand：请求一帧（合并短时间内的多次失效；continuous 模式为空操作）。 */
  const invalidate = () => {
    if (disposed || renderMode === 'continuous' || frameScheduled) return;
    frameScheduled = true;
    requestAnimationFrame(() => {
      frameScheduled = false;
      if (disposed) return;
      renderFrame();
    });
  };

  const waitForFrame = () => new Promise<number>((resolve) => {
    if (renderMode === 'continuous') {
      resolve(frameSerial);
      return;
    }
    // 空闲（无在途帧）且已有画面：画面即最新，立即以当前帧号返回。
    if (!frameScheduled && frameSerial > 0) {
      resolve(frameSerial);
      return;
    }
    frameWaiters.push(resolve);
  });

  let removeTestModeListeners: (() => void) | null = null;
  if (renderMode === 'continuous') {
    render();
  } else {
    // 测试模式挂起连续渲染：渲染首帧建立画面，此后仅交互/变更时渲染一帧。
    // 交互信号＝canvas 指针/滚轮事件＋窗口键盘事件（绘图/导航/gizmo 拖拽）；
    // 变更信号＝store 订阅与 runtime 变更方法内调用 invalidate()。
    for (const type of ['pointerdown', 'pointermove', 'pointerup', 'wheel'] as const) {
      renderer.domElement.addEventListener(type, invalidate);
    }
    window.addEventListener('keydown', invalidate);
    removeTestModeListeners = () => {
      for (const type of ['pointerdown', 'pointermove', 'pointerup', 'wheel'] as const) {
        renderer.domElement.removeEventListener(type, invalidate);
      }
      window.removeEventListener('keydown', invalidate);
    };
    invalidate();
  }

  function getCameraPose(): CameraPose {
    return { position: camera.position.toArray(), target: controls.target.toArray() };
  }

  return {
    invalidate,
    waitForFrame,
    setGridVisible: (visible) => {
      gridVisible = visible;
      grid.visible = visible;
      invalidate();
    },
    setGridSize: (size) => {
      if (!Number.isFinite(size) || size <= 0) return;
      gridSize = size;
      rebuildGrid();
      invalidate();
    },
    setTool: (tool) => {
      currentTool = tool;
      applyMouseButtons();
    },
    getCameraPose,
    setCameraPose: (pose) => {
      camera.position.fromArray(pose.position);
      controls.target.fromArray(pose.target);
      controls.update();
      invalidate();
    },
    setCameraGestureListener: (listener) => {
      gestureListener = listener;
    },
    focusBounds: (box) => {
      const center = box.getCenter(new THREE.Vector3());
      const radius = Math.max(box.getSize(new THREE.Vector3()).length() / 2, 1);
      const direction = camera.position.clone().sub(controls.target).normalize();
      const distance = radius / Math.sin(THREE.MathUtils.degToRad(camera.fov) / 2);
      controls.target.copy(center);
      camera.position.copy(center).addScaledVector(direction, distance);
      controls.update();
      invalidate();
    },
    setLayerVisible: (id, visible) => {
      for (const object of layerObjects.get(id) ?? []) object.visible = visible;
      invalidate();
    },
    isLayerVisible: (id) => layerObjects.get(id)?.[0]?.visible ?? false,
    updateProjectBase: (settings) => {
      projectBase.update(settings);
      const nextExtent = Math.max(settings.site.width, settings.site.depth);
      if (nextExtent !== gridExtent) {
        gridExtent = nextExtent;
        rebuildGrid();
      }
      invalidate();
    },
    getCamera: () => camera,
    getCanvas: () => renderer.domElement,
    getScene: () => scene,
    setNavigationEnabled: (enabled) => {
      navigationEnabled = enabled;
      controls.enabled = enabled;
      applyMouseButtons();
    },
    getMouseMapping: () => ({
      left: buttonName(controls.mouseButtons.LEFT ?? null),
      middle: buttonName(controls.mouseButtons.MIDDLE ?? null),
      right: buttonName(controls.mouseButtons.RIGHT ?? null),
    }),
    getRendererInfo: () => ({ geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures }),
    getRegionLayer: () => regionLayer,
    getLayerGroup: (id) => {
      const group = layerObjects.get(id)?.find((entry) => entry instanceof THREE.Group);
      return group ?? null;
    },
    onFrame: (listener) => {
      frameListeners.add(listener);
      return () => frameListeners.delete(listener);
    },
    dispose: () => {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(frame);
      frameListeners.clear();
      for (const waiter of frameWaiters.splice(0)) waiter(frameSerial);
      removeTestModeListeners?.();
      observer.disconnect();
      // 导航手势监听器随视口销毁移除（重门评审条1：StrictMode/重挂载下不泄漏）。
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onWindowBlur);
      controls.dispose();
      projectBase.dispose();
      disposeObject3D(scene);
      scene.clear();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
