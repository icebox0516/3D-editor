import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  CAMERA_FOV_DEGREES, computeSiteCameraPose, DEFAULT_GROUND_PRESET, DEFAULT_SITE, defaultGridSize,
  type CameraPose,
} from '../domain/project';
import type { ToolId } from '../state/editorStore';
import { materialClock } from '../assets/materialClock';
import { createProjectBase, type ProjectBase, type ProjectBaseSettings } from './projectBase';
import {
  createProjectAtmosphere, detectSoftwareRenderer, type AtmosphereSnapshot, type AtmosphereState,
  type ProjectAtmosphereOptions,
} from './projectAtmosphere';
import { chooseAtmosphereProfile, type AtmosphereProfile } from './atmosphereProfile';
import { disposeObject3D } from './threeResources';
import { OVERLAY_LAYER, markViewportOverlay, overlayColor } from './viewportOverlay';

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
  /** 透传给大气实例的就绪流程挂点（加载界面用；见 ProjectAtmosphereOptions.onStage）。 */
  onAtmosphereStage?: ProjectAtmosphereOptions['onStage'];
  /**
   * 首帧挂点（加载界面用）：大气就绪、世界画面刚画完之后，出整帧（深度预通道＋叠加物）之前调用一次；返回
   * Promise 时等它结束再出整帧——加载层要在首帧发布之前撤掉、或要等下一条文案画出来时用。等它期间循环里的
   * 出帧请求一律不出。大气以 error 结束或加载中被销毁时不调用。
   */
  beforeFirstFrame?: () => void | Promise<void>;
  /**
   * 首帧之后暂不出帧，直到 releaseFrames()（加载界面用）：加载层退场的那几百毫秒里把主线程和显卡让给
   * 淡出动画——不停帧的话，软件渲染下一帧要一秒多，退场的定时器和动画完成都会被排在重帧后面；首帧
   * 那张画面垫在加载层下面，启动时场景本来不动，看不出差别。缺省不停。到点兜底放行（见 releaseFrames）。
   */
  holdFramesAfterFirst?: boolean;
}

/** 停帧兜底时长：退场本身约 0.6 秒（STARTUP_HOLD_MS＋STARTUP_LEAVE_MS），到点自动放行，画面不至于一直冻着。 */
const FRAME_HOLD_MAX_MS = 3_000;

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
  /**
   * 大气就绪闸门：首帧（世界画面＋深度预通道＋叠加物）已经出过才以 'ready' 结束；查找表不可用
   * 以 'error' 结束（原因见 getAtmosphereSnapshot().failure）；加载期间被销毁以 'loading' 结束。永不 reject。
   */
  whenAtmosphereReady(): Promise<AtmosphereState>;
  /** 大气实例的状态（就绪与否、形态与档位、纹理来源、帧数）。 */
  getAtmosphereSnapshot(): AtmosphereSnapshot;
  /** 切换大气形态（生产 / 确定性）。 */
  setAtmosphereProfile(profile: AtmosphereProfile): void;
  /** 同步连画 count 帧（大气就绪前无效；取证用）。 */
  renderFrames(count: number): void;
  /**
   * 结束首帧之后的停帧（见 ViewportRuntimeOptions.holdFramesAfterFirst；没在停帧时是空操作）。按需模式下
   * 停帧期间被挡下的出帧请求补一帧，连续模式下一帧本来就来。首帧之后 FRAME_HOLD_MAX_MS 没等到它也会自动放行。
   */
  releaseFrames(): void;
  getRegionLayer(): THREE.Group;
  getLayerGroup(id: string): THREE.Group | null;
  /**
   * 每帧钩子（渲染前调用，Task 3 分块接线）：InstancedPool 块级裁剪与 LOD
   * 切档等。返回取消订阅函数。
   */
  onFrame(listener: (camera: THREE.PerspectiveCamera) => void): () => void;
  dispose(): void;
}

/**
 * 场地参考网格配色：中心十字与格线。写的是对照旧管线（渲染器直渲屏幕、ACES × 0.62）编写的
 * 场景色，屏上是 #5a7053 / #1b251d；网格是界面叠加物、不进色调映射，写进顶点色时换算成显示色。
 */
const GRID_CENTER_COLOR = '#71866a';
const GRID_LINE_COLOR = '#39443b';

/**
 * 场地参考网格：裁到场地矩形的线框。原先是方形的 GridHelper——边长取场地长边，短边方向
 * 伸出场地（120×90 的场地两侧各多出 15 m），悬在场地外的格线读成一片「白色瓷砖」。
 * 格线自中心起按网格尺寸等距排布；场地边长不是网格尺寸的整数倍时，靠边的最后一格略窄，
 * 四条场地边线恒在。
 */
function createSiteGrid(width: number, depth: number, size: number): THREE.LineSegments {
  const center = overlayColor(GRID_CENTER_COLOR);
  const line = overlayColor(GRID_LINE_COLOR);
  const positions: number[] = [];
  const colors: number[] = [];
  const across: number[] = [];
  // 跨线方向（世界 xz 的单位向量）：沿 x 的线跨 z、沿 z 的线跨 x。片元里沿它挪一格去量屏幕上的格距。
  const addLine = (
    x0: number, z0: number, x1: number, z1: number, acrossXZ: [number, number], color: THREE.Color,
  ) => {
    positions.push(x0, 0, z0, x1, 0, z1);
    colors.push(color.r, color.g, color.b, color.r, color.g, color.b);
    across.push(acrossXZ[0], acrossXZ[1], acrossXZ[0], acrossXZ[1]);
  };
  // 半边长内的格线位置（含 0，不含边线）；边线另行补上。
  const offsets = (half: number): number[] => {
    const result: number[] = [];
    for (let distance = 0; distance < half - 1e-6; distance += size) {
      result.push(distance);
      if (distance > 0) result.push(-distance);
    }
    result.push(half, -half);
    return result;
  };
  for (const z of offsets(depth / 2)) {
    addLine(-width / 2, z, width / 2, z, [0, 1], z === 0 ? center : line);
  }
  for (const x of offsets(width / 2)) {
    addLine(x, -depth / 2, x, depth / 2, [1, 0], x === 0 ? center : line);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setAttribute('gridAcross', new THREE.Float32BufferAttribute(across, 2));
  // 按相机距离淡出：格线是界面叠加物，越远越淡——近处清楚可读，远处不再压住画面。淡出跨度＝相机离地高度的 12 倍，夹在
  // 500–800 m；全亮到跨度的 0.35 倍起淡、到跨度淡尽。500×500 的默认机位离地 127 m，跨度取上限 800 m：近角离相机
  // 281 m（全亮），近半边由 1 匀着落到约 0.3（场地中心 613 m），远半边从约 0.2 淡尽；120×90 的默认机位整块场地在
  // 200 m 内（跨度下限 500 m 时 175 m 起淡，远角 203 m 处仍有 0.98），等于全亮。两公里外的高空视角里格线挤成一片
  // 暗色压住场地，这里已淡尽。
  // 第 2 轮审图：淡出原到 1100 m，远半边仍是与近半边一样浓的黑网（线是 1 像素宽、不随距离变细，越远越密，墨量
  // 反而比近处多）；按深度十分位量压暗的最大值，近 70% 几乎不降。淡尽点收到 800 m，远半边的格线基本退场。低机位
  // （fixed-low 离地 42 m）整块场地在 780 m 内，800 m 才淡尽时远半边照样是清楚的线——跨度跟着离地高度缩，这个机位
  // 是 509 m。
  // 再按屏幕疏密淡出：相邻格线在屏幕上密于 14 像素起淡、4 像素淡尽——贴地机位的地平线一带一格只有几个像素，
  // 1 像素宽的线会糊成一道暗带压住铺装。
  // 半透明只为让 alpha 参与混合——叠加物在世界画面与深度预通道之后才画，深度测试照旧、不再写深度。
  const material = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false });
  // 像素焦距（drawing buffer 的高÷2 × projectionMatrix[1][1]）：把屏幕坐标从 tan 单位换成像素。
  // 对象建在 onBeforeCompile 外面，每次出帧在 onBeforeRender 里只改 value——预编译（renderer.compile）
  // 不经 onBeforeRender，挂进着色器的得是同一个对象。
  const gridFocal = { value: 1 };
  const bufferSize = new THREE.Vector2();
  material.onBeforeRender = (renderer, _scene, camera) => {
    renderer.getDrawingBufferSize(bufferSize);
    gridFocal.value = (bufferSize.y / 2) * camera.projectionMatrix.elements[5];
  };
  material.onBeforeCompile = (shader) => {
    // 网格尺寸只在重建网格时换（setGridSize 每次都新建材质），随材质写进 uniform。
    shader.uniforms.uGridSize = { value: size };
    shader.uniforms.uGridFocal = gridFocal;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        '#include <common>\nattribute vec2 gridAcross;\nvarying vec3 vGridWorld;\nvarying vec2 vGridAcross;',
      )
      .replace(
        '#include <worldpos_vertex>',
        '#include <worldpos_vertex>\nvGridWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvGridAcross = gridAcross;',
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        [
          '#include <common>',
          'uniform float uGridSize;',
          'uniform float uGridFocal;',
          'varying vec3 vGridWorld;',
          'varying vec2 vGridAcross;',
          '// 「相机到点的向量」与「再走 worldStep 的点」投到屏幕（tan 单位）之差；视线基取 viewMatrix 的三行（右、上、前）。',
          'vec2 gridShift(vec3 rel, vec3 worldStep) {',
          '  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);',
          '  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);',
          '  vec3 forward = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);',
          '  vec3 next = rel + worldStep;',
          // 挪过去的点落到相机侧面或后面时深度压到很小：格距算得很大，等于不淡。
          '  return vec2(dot(next, right), dot(next, up)) / max(dot(next, forward), 1e-3)',
          '       - vec2(dot(rel, right), dot(rel, up)) / max(dot(rel, forward), 1e-3);',
          '}',
        ].join('\n'),
      )
      .replace(
        '#include <color_fragment>',
        [
          '#include <color_fragment>',
          'float gridFadeSpan = clamp(12.0 * cameraPosition.y, 500.0, 800.0);',
          'diffuseColor.a *= 1.0 - smoothstep(0.35 * gridFadeSpan, gridFadeSpan, distance(cameraPosition, vGridWorld));',
          // 屏幕疏密：世界点沿线、跨线各挪一格再投到屏幕，叉积除以沿线长度＝垂直于格线的间距 s（像素），
          // d 是每像素跨过多少格（格距 14 像素时 1/14、4 像素时 1/4）。GL 线是零宽图元，fwidth 只量得到
          // 沿线方向的变化，量不到它。必须逐片元算：格线是贯穿场地的长线段，间距沿线不是线性变化。
          'vec3 gridRel = vGridWorld - cameraPosition;',
          'vec2 gridAlong = gridShift(gridRel, vec3(vGridAcross.y, 0.0, vGridAcross.x) * uGridSize);',
          'vec2 gridStep = gridShift(gridRel, vec3(vGridAcross.x, 0.0, vGridAcross.y) * uGridSize);',
          'float gridSpacing = abs(gridAlong.x * gridStep.y - gridAlong.y * gridStep.x) / max(length(gridAlong), 1e-9) * uGridFocal;',
          'float gridDensity = 1.0 / max(gridSpacing, 1e-4);',
          'diffuseColor.a *= 1.0 - smoothstep(1.0 / 14.0, 0.25, gridDensity);',
        ].join('\n'),
      );
  };
  material.customProgramCacheKey = () => 'park-site-grid:fade:density';
  const grid = new THREE.LineSegments(geometry, material);
  grid.name = 'site-grid';
  grid.position.y = 0.02;
  markViewportOverlay(grid);
  return grid;
}

const defaultBaseSettings: ProjectBaseSettings = {
  site: DEFAULT_SITE,
  environment: { preset: 'sunny-morning', sunAzimuth: 135, sunElevation: 42 },
  ground: { preset: DEFAULT_GROUND_PRESET, seed: 1001 },
};

/** 相机最低离地高度（世界 y）：拖动、设机位、聚焦后相机低于它就抬回这个高度（见 keepAboveGround）。 */
const MIN_CAMERA_HEIGHT = 0.5;

export function createViewportRuntime(
  container: HTMLElement,
  options: ViewportRuntimeOptions = {},
): ViewportRuntime {
  const renderMode: RenderMode = options.renderMode ?? 'continuous';
  const scene = new THREE.Scene();
  /** 视口的 CSS 尺寸（至少 1×1）。 */
  const measureViewport = () => {
    const bounds = container.getBoundingClientRect();
    return { width: Math.max(1, bounds.width), height: Math.max(1, bounds.height) };
  };
  /** 当前生效的视口尺寸。 */
  let viewSize = measureViewport();
  // 相机初值与新项目的默认机位同源（computeSiteCameraPose），store 接管后以 project.camera 为准。
  const initialPose = computeSiteCameraPose(defaultBaseSettings.site);
  const camera = new THREE.PerspectiveCamera(
    CAMERA_FOV_DEGREES, viewSize.width / viewSize.height, 0.1, 2_000_000,
  );
  camera.position.fromArray(initialPose.position);

  // 抗锯齿与深度缓冲保持默认开启、stencil 关（2026-11-26 裁定「阻塞项 1」）：叠加物直接画到屏幕，
  // 靠屏幕帧缓冲的深度做遮挡测试，线条边缘靠画布自己的抗锯齿。色调映射不在这里设——世界画面
  // 渲进大气实例的合成器缓冲，由它末尾的色调映射效果统一做。
  const renderer = new THREE.WebGLRenderer({ antialias: true, stencil: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  container.appendChild(renderer.domElement);
  // 尺寸要在建大气实例之前设好：它按 drawing buffer 的大小建合成器缓冲。
  renderer.setSize(viewSize.width, viewSize.height, false);
  const applySize = (size: { width: number; height: number }) => {
    viewSize = size;
    renderer.setSize(size.width, size.height, false);
    camera.aspect = size.width / size.height;
    camera.updateProjectionMatrix();
  };

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.fromArray(initialPose.target);
  controls.update();
  /**
   * 相机最低离地：位置低于 MIN_CAMERA_HEIGHT 就抬回该高度，朝向仍对着 target。接在 controls 的
   * change 事件上——每帧与拖动里的 controls.update() 改了相机都会触发；update() 每次由相机
   * 当前位置重算球坐标，抬回后的位置下一帧照样成立。不用 maxPolarAngle 限极角：目标可以
   * 高于相机（人眼高度朝上看的机位），限了会把这类机位顶走。
   * 抬回时保持到 target 的距离：OrbitControls 下一步从抬回后的位置重算球坐标接着转，只抬 y
   * 的话每转一步半径缩一次 cos(Δ)——贴地后继续上拖，相机会一点点靠近 target。所以 y 抬到
   * 最低高度后，水平距离取 sqrt(r² − 最低高度²)，x、z 沿原方位缩放。到 target 的距离不大于
   * 最低高度、或相机在 target 的正上／正下方（没有水平方位可沿）时只抬 y。
   */
  const keepAboveGround = () => {
    if (camera.position.y >= MIN_CAMERA_HEIGHT) return;
    const radius = camera.position.distanceTo(controls.target);
    const offsetX = camera.position.x - controls.target.x;
    const offsetZ = camera.position.z - controls.target.z;
    camera.position.y = MIN_CAMERA_HEIGHT;
    const flat = Math.hypot(offsetX, offsetZ);
    if (flat > 1e-9 && radius > MIN_CAMERA_HEIGHT) {
      const kept = Math.sqrt(Math.max(radius * radius - MIN_CAMERA_HEIGHT * MIN_CAMERA_HEIGHT, 0));
      const scale = kept / flat;
      camera.position.x = controls.target.x + offsetX * scale;
      camera.position.z = controls.target.z + offsetZ * scale;
    }
    camera.lookAt(controls.target);
  };
  controls.addEventListener('change', keepAboveGround);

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

  // 大气实例（天空板、云、空气透视、远场收敛、色调映射）：形态只按环境选——按需渲染或软件
  // 渲染用确定性形态，否则生产形态（2026-11-26 裁定）。就绪前它不出帧，画布保持透明。
  const software = detectSoftwareRenderer(renderer).software;
  const atmosphere = createProjectAtmosphere({
    renderer,
    scene,
    camera,
    base: projectBase,
    profile: chooseAtmosphereProfile({ renderMode, frozen: false, software }),
    renderMode,
    onStage: options.onAtmosphereStage,
  });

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

  let gridWidth = defaultBaseSettings.site.width;
  let gridDepth = defaultBaseSettings.site.depth;
  let gridSize = defaultGridSize(defaultBaseSettings.site);
  let gridVisible = true;
  let grid = createSiteGrid(gridWidth, gridDepth, gridSize);
  scene.add(grid);
  const rebuildGrid = () => {
    scene.remove(grid);
    disposeObject3D(grid);
    grid = createSiteGrid(gridWidth, gridDepth, gridSize);
    grid.visible = gridVisible;
    scene.add(grid);
  };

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
  let frameSerial = 0;
  let frameScheduled = false;
  const frameWaiters: Array<(serial: number) => void> = [];

  // ── 界面叠加物与深度预通道（2026-11-26 裁定「阻塞项 1」）──
  // 出帧顺序：世界（相机只看 0 号图层，经大气实例的合成器输出到屏幕）→ 深度预通道 → 相机切到
  // 1 号图层画叠加物 → 切回。叠加物直接画到屏幕，靠屏幕帧缓冲里的深度做遮挡测试。合成器出帧
  // 不带深度，所以预通道关掉颜色写入把世界再画一遍，屏幕帧缓冲里才有世界画面的深度。

  /**
   * 预通道里替换半透明世界物体的「整片遮挡」深度材质。半透明物体（水面、玻璃）在主通道
   * 不写深度，这里让它们写——写的是最近深度而不是自身深度：网格悬在水面上方 7 cm、底图
   * 6 cm，按自身深度挡不住它们，网格线会不带水色地浮在水面上，正是裁定不许出现的。
   * 顶点压到近裁剪面（深度 0）。transparent 只为排到不透明物体之后：遮挡面要先被挡在它
   * 前面的不透明几何深度测试掉。颜色写入关着，对画面没有影响。
   */
  const transparentOccluder = new THREE.MeshBasicMaterial({
    colorWrite: false, depthWrite: true, transparent: true, side: THREE.DoubleSide, forceSinglePass: true,
  });
  transparentOccluder.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      '#include <project_vertex>',
      '#include <project_vertex>\n\t\t\tgl_Position.z = - gl_Position.w;',
    );
  };

  /**
   * 不清屏地渲染一次：autoClear 与清屏的三个分项一起关。场景若带颜色背景，three 会无视 autoClear
   * 强制清屏，只关 autoClear 挡不住。
   */
  const renderWithoutClear = (draw: () => void) => {
    const autoClear = renderer.autoClear;
    const autoClearColor = renderer.autoClearColor;
    const autoClearDepth = renderer.autoClearDepth;
    const autoClearStencil = renderer.autoClearStencil;
    renderer.autoClear = false;
    renderer.autoClearColor = false;
    renderer.autoClearDepth = false;
    renderer.autoClearStencil = false;
    try {
      draw();
    } finally {
      renderer.autoClear = autoClear;
      renderer.autoClearColor = autoClearColor;
      renderer.autoClearDepth = autoClearDepth;
      renderer.autoClearStencil = autoClearStencil;
    }
  };

  /**
   * 深度预通道：把世界（0 号图层）的深度写进屏幕帧缓冲，颜色写入一律关掉。
   * - 不透明与裁切材质用原材质原样重画，只关颜色写入。不用统一的只含深度的材质：植被的
   *   裁切与风动位移写在各自的片元/顶点着色器里，而它们的深度材质是静态的（不带风动，
   *   也没有覆盖率抗锯），拿它重画会在叶缘处多挡住叠加物，做不到与改动前逐像素相同。
   * - 半透明材质换成整片遮挡深度材质（见 transparentOccluder）。
   * - 既不透明又不写深度的物体（天空板）在这一趟什么都不留，整趟隐藏。
   */
  const renderDepthPrepass = () => {
    const swappedObjects: THREE.Object3D[] = [];
    const swappedMaterials: Array<THREE.Material | THREE.Material[]> = [];
    const hiddenObjects: THREE.Object3D[] = [];
    const maskedMaterials: THREE.Material[] = [];
    const maskedFlags: boolean[] = [];
    const seen = new Set<THREE.Material>();
    const mask = (material: THREE.Material) => {
      if (seen.has(material)) return;
      seen.add(material);
      maskedMaterials.push(material);
      maskedFlags.push(material.colorWrite);
      material.colorWrite = false;
    };
    scene.traverseVisible((object) => {
      if (!object.layers.test(camera.layers)) return;
      const material = (object as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
      if (!material) return;
      const items = Array.isArray(material) ? material : [material];
      if (items.every((item) => !item.visible)) return;
      if (items.every((item) => !item.transparent && !item.depthWrite)) {
        hiddenObjects.push(object);
        object.visible = false;
        return;
      }
      let replacement: THREE.Material[] | null = null;
      for (const [index, item] of items.entries()) {
        if (!item.visible) continue;
        if (item.transparent) {
          replacement ??= [...items];
          replacement[index] = transparentOccluder;
        } else {
          mask(item);
        }
      }
      if (replacement) {
        swappedObjects.push(object);
        swappedMaterials.push(material);
        (object as THREE.Mesh).material = Array.isArray(material) ? replacement : transparentOccluder;
      }
    });
    // 阴影贴图世界通道刚更新过，这一趟不再重画。
    const shadowAutoUpdate = renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate = false;
    try {
      // 屏幕深度缓冲里留着上一帧预通道与叠加物写下的深度（合成器出帧不碰它，浏览器两帧之间
      // 清不清也不保证）。先清掉，否则换机位后更远的物体会被旧深度挡住、写不进去。
      renderer.clearDepth();
      renderWithoutClear(() => renderer.render(scene, camera));
    } finally {
      renderer.shadowMap.autoUpdate = shadowAutoUpdate;
      for (let index = swappedObjects.length - 1; index >= 0; index -= 1) {
        (swappedObjects[index] as THREE.Mesh).material = swappedMaterials[index]!;
      }
      for (const object of hiddenObjects) object.visible = true;
      maskedMaterials.forEach((material, index) => {
        material.colorWrite = maskedFlags[index]!;
      });
    }
  };

  /** 相机切到叠加物图层画叠加物（不清屏、深度缓冲原样），画完切回原来的图层。 */
  const renderOverlay = () => {
    const previousMask = camera.layers.mask;
    renderWithoutClear(() => {
      camera.layers.set(OVERLAY_LAYER);
      try {
        renderer.render(scene, camera);
      } finally {
        camera.layers.mask = previousMask;
      }
    });
  };

  let lastFrameAt: number | null = null;
  /**
   * 出帧闸门：closed 等首帧——首帧只由大气就绪的那一次放行（见下），等首帧挂点（加载层）期间循环与按需
   * 出帧的请求一律不出，免得加载层还在、画面却先发布出去；held 首帧已出、加载层在退场，这期间不出帧
   * （见 holdFramesAfterFirst）；open 照常。
   */
  let frameGate: 'closed' | 'held' | 'open' = 'closed';
  /** 停帧期间来过出帧请求：放行时补一帧（按需模式用）。 */
  let frameMissedWhileHeld = false;
  let holdTimer: ReturnType<typeof setTimeout> | undefined;
  const renderFrame = () => {
    const now = performance.now();
    // 帧间隔取相邻两次出帧请求之间的真实时间（大气实例内部封顶 1/20 s；确定性形态不用它）。
    const deltaSeconds = lastFrameAt == null ? 0 : (now - lastFrameAt) / 1000;
    lastFrameAt = now;
    controls.update();
    materialClock.update((now - startedAt) / 1000);
    // 每帧钩子先于渲染（Task 3 分块实例池的块级裁剪与 LOD 切档）。
    for (const listener of frameListeners) listener(camera);
    // 世界画面经大气实例出帧：相机只看 0 号图层，叠加物（1 号图层）不进这一次绘制。
    // 未就绪时它不出帧——帧号不加、等待者继续等，画布保持透明。闸门没开同样不出。
    if (frameGate !== 'open') {
      if (frameGate === 'held') frameMissedWhileHeld = true;
      return;
    }
    if (!atmosphere.render(deltaSeconds)) return;
    renderDepthPrepass();
    renderOverlay();
    frameSerial += 1;
    if (frameWaiters.length > 0) {
      const waiters = frameWaiters.splice(0, frameWaiters.length);
      for (const waiter of waiters) waiter(frameSerial);
    }
  };

  // 大气就绪：不等下一个 rAF，立刻出首帧（连同预通道与叠加物），出过才放行 whenAtmosphereReady
  // 的等待者。error 时不出帧；loading 只在加载期间被销毁时出现。出整帧之前先过首帧挂点（加载层：
  // 首帧发布之前撤层，或等下一条文案画出来）。
  let resolveAtmosphereReady!: (state: AtmosphereState) => void;
  const atmosphereReady = new Promise<AtmosphereState>((resolve) => {
    resolveAtmosphereReady = resolve;
  });
  void atmosphere.ready.then(async (state) => {
    if (disposed || state !== 'ready') {
      resolveAtmosphereReady(state);
      return;
    }
    if (options.beforeFirstFrame) {
      try {
        await options.beforeFirstFrame();
      } catch (cause) {
        // 挂点只是加载层的事：它出错也不拦着出帧。
        console.warn(`[视口] 首帧挂点出错，照常出帧：${cause instanceof Error ? cause.message : String(cause)}`);
      }
      // 等挂点期间被销毁：不出帧，以 loading 放行等待者（与加载中被销毁同一结局）。
      if (disposed) {
        resolveAtmosphereReady('loading');
        return;
      }
    }
    frameGate = 'open';
    renderFrame();
    if (options.holdFramesAfterFirst) {
      // 首帧已上屏：加载层退场期间停帧（见 holdFramesAfterFirst），到点兜底放行。
      frameGate = 'held';
      holdTimer = setTimeout(releaseFrames, FRAME_HOLD_MAX_MS);
    }
    resolveAtmosphereReady(state);
  });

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

  /** 加载层退场结束（或停帧到点）：恢复出帧。没在停帧时是空操作。 */
  const releaseFrames = () => {
    if (frameGate !== 'held' || disposed) return;
    frameGate = 'open';
    clearTimeout(holdTimer);
    holdTimer = undefined;
    if (!frameMissedWhileHeld) return;
    frameMissedWhileHeld = false;
    invalidate();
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

  // 尺寸变化：渲染器与合成器缓冲一起换，按需模式下补一帧。尺寸没变就什么都不做——重建合成器
  // 缓冲会清空云的时域历史。
  const resize = () => {
    const next = measureViewport();
    if (next.width === viewSize.width && next.height === viewSize.height) return;
    applySize(next);
    atmosphere.setSize(next.width, next.height);
    invalidate();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(container);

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
      keepAboveGround();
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
      keepAboveGround();
      invalidate();
    },
    setLayerVisible: (id, visible) => {
      for (const object of layerObjects.get(id) ?? []) object.visible = visible;
      // 地面图层：场地矩形下的下垫面与草坪互斥可见，经底座统一切换——只改草坪网格的
      // visible，隐藏地面后洞里会透出天空。
      if (id === 'layer-ground') projectBase.setGroundVisible(visible);
      invalidate();
    },
    isLayerVisible: (id) => layerObjects.get(id)?.[0]?.visible ?? false,
    updateProjectBase: (settings) => {
      projectBase.update(settings);
      // 太阳方向可能变了：天空板、云、空气透视跟着抄一遍（两盏灯由底座自己更新）。
      atmosphere.syncEnvironment();
      if (settings.site.width !== gridWidth || settings.site.depth !== gridDepth) {
      gridWidth = settings.site.width;
      gridDepth = settings.site.depth;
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
    whenAtmosphereReady: () => atmosphereReady,
    getAtmosphereSnapshot: () => atmosphere.getSnapshot(),
    setAtmosphereProfile: (profile) => {
      atmosphere.setProfile(profile);
      invalidate();
    },
    renderFrames: (count) => {
      if (disposed) return;
      for (let index = 0; index < count; index += 1) renderFrame();
    },
    releaseFrames,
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
      clearTimeout(holdTimer);
      holdTimer = undefined;
      frameListeners.clear();
      for (const waiter of frameWaiters.splice(0)) waiter(frameSerial);
      removeTestModeListeners?.();
      observer.disconnect();
      // 导航手势监听器随视口销毁移除（重门评审条1：StrictMode/重挂载下不泄漏）。
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onWindowBlur);
      controls.dispose();
      // 大气实例先释放：它自己摘掉天空板并释放合成器缓冲，场景里剩下的交给下面两行。
      atmosphere.dispose();
      projectBase.dispose();
      disposeObject3D(scene);
      scene.clear();
      transparentOccluder.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      // 主动丢上下文，这份 WebGL 资源不必等 GC 就归还（重挂载下不会攒下一串上下文）。
      renderer.forceContextLoss();
    },
  };
}
