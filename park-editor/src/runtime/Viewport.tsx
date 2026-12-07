import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import * as THREE from 'three';
import { useEditorStore } from '../state/editorStore';
import { materialClock } from '../assets/materialClock';
import { ArtifactCache } from '../generation/artifactCache';
import { GenerationController } from '../generation/generationController';
import { getWorkerClient } from '../generation/workerClient';
import { isRegionBuildable } from '../generation/regionCatalog';
import { unionWaterOutlines } from '../generation/waterRegion';
import { setEditorRuntime } from './editorRuntime';
import { DrawingController } from './drawingController';
import { createReferenceImagePlane, type ReferenceImagePlane } from './referenceImagePlane';
import { SceneReconciler } from './sceneReconciler';
import { StartupLoader } from '../ui/StartupLoader';
import { TransformGizmo } from './transformGizmo';
import { createStartupProgress, resolveStartupPacing } from './startupProgress';
import { createViewportRuntime, type ViewportRuntime } from './viewportRuntime';
import type { AtmosphereProfile } from './atmosphereProfile';
import type { ParkProject } from '../domain/project';
import { siteCullDistance } from '../instancing/instancedPool';

/**
 * 地面开洞轮廓（Task 4）：水面盆体下沉地面之下，这些轮廓处地面开洞才可见。
 * 只取「已具备生成能力」的水面区域（注册表判定＋预设齐全）——未注册/未设
 * 预设的水面区域不生成盆体，也不能把地面挖穿；重叠轮廓先并集（projectBase
 * 不携带 Clipper 依赖——查看器 ZIP 闭包纪律）。
 */
const waterOutlinesOf = (project: ParkProject) => unionWaterOutlines(project.regions
  .filter((region) => region.category === 'water' && region.preset !== null && isRegionBuildable('water'))
  .map((region) => region.outline));

export type DevRuntime = {
  isLayerVisible(id: string): boolean;
  getCameraPose(): ReturnType<ViewportRuntime['getCameraPose']>;
  setMaterialTime(seconds: number | null): void;
  focusBounds(min: [number, number, number], max: [number, number, number]): void;
  groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
  worldToScreen(x: number, y: number, z: number): { clientX: number; clientY: number } | null;
  screenToGround(clientX: number, clientY: number): { x: number; y: number } | null;
  getReferencePlaneState(): ReturnType<ReferenceImagePlane['getPlaneState']>;
  getGizmoState(): ReturnType<TransformGizmo['describeForTests']>;
  getMouseMapping(): ReturnType<ViewportRuntime['getMouseMapping']>;
  /** 请求渲染一帧（测试模式挂起连续渲染后，程序化变更后的取证渲染）。 */
  requestFrame(): void;
  /**
   * 页内采样等待（阶段 1 遗留④替换轮询）：在途帧等其落帧，空闲立即返回
   * 当前帧号——e2e 截图/画面断言据此替代固定时长 waitForTimeout。
   */
  waitForFrame(): Promise<number>;
  /** 大气就绪闸门与诊断（同 ViewportRuntime 的同名方法；形态切换与连画供取证用）。 */
  whenAtmosphereReady(): ReturnType<ViewportRuntime['whenAtmosphereReady']>;
  getAtmosphereSnapshot(): ReturnType<ViewportRuntime['getAtmosphereSnapshot']>;
  setAtmosphereProfile(profile: AtmosphereProfile): void;
  renderFrames(count: number): void;
};

declare global {
  interface Window {
    __PARK_EDITOR_DEV__?: DevRuntime;
  }
}

const sameJson = (left: unknown, right: unknown) => JSON.stringify(left) === JSON.stringify(right);

/**
 * e2e 降载开关（Task 3 Step 5，阶段 1 遗留④）：playwright default project 经
 * storageState 预置 `localStorage.parkTestMode=1`（或手工 `?parkTestMode=1`）
 * 时视口挂起连续渲染，仅交互/变更时渲染一帧；性能 spec 不注入（基准页独立
 * 入口，不受影响）。
 */
const isTestModeRequested = () => {
  try {
    return new URLSearchParams(window.location.search).get('parkTestMode') === '1'
      || window.localStorage.getItem('parkTestMode') === '1';
  } catch {
    return false;
  }
};

const referenceLayerVisibleOf = (project: { layers: Array<{ id: string; visible: boolean }> }) =>
  project.layers.find((layer) => layer.id === 'layer-reference')?.visible ?? false;

function formatPose(pose: { position: readonly number[]; target: readonly number[] }): string {
  const format = (values: readonly number[]) => values.map((value) => value.toFixed(3)).join(',');
  return `p:${format(pose.position)};t:${format(pose.target)}`;
}

export function Viewport() {
  const host = useRef<HTMLDivElement>(null);
  const error = useRef<HTMLParagraphElement>(null);
  const runtime = useRef<ViewportRuntime | null>(null);
  const drawing = useRef<DrawingController | null>(null);
  const referencePlaneRef = useRef<ReferenceImagePlane | null>(null);
  const generationControllerRef = useRef<GenerationController | null>(null);
  const gizmoRef = useRef<TransformGizmo | null>(null);
  /** 场地尺寸变化时要改实例池的裁剪半径（store 订阅在挂载 effect 之外，经 ref 找到它）。 */
  const sceneReconcilerRef = useRef<SceneReconciler | null>(null);
  const camera = useEditorStore((state) => state.project.camera);
  /**
   * 首帧已出（大气就绪闸门以 ready 结束）。base-ready 标记＝首帧已出且加载层已撤出 DOM，两个条件在同一帧
   * 界面里合成：加载层撤出的那次提交里标记同时变 ready，不必再等下一次渲染（软件渲染下一帧要一秒多）。
   */
  const [firstFrameShown, setFirstFrameShown] = useState(false);
  /**
   * 启动进度（加载层的数据源）：首次渲染就要有，加载层才能随外壳一起画出来。测试模式不排队、不停留。
   */
  const [startup] = useState(() => {
    const testMode = isTestModeRequested();
    return { testMode, progress: createStartupProgress(resolveStartupPacing(testMode)) };
  });
  /** 加载层画出来之后才置真：下面的同步段到那时才开始。 */
  const [started, setStarted] = useState(false);
  // 加载层结束后把它从树上摘掉（组件真的卸载，才会通知启动流程「已离开 DOM」）；只在结束时重渲染一次。
  const loaderDone = useSyncExternalStore(startup.progress.subscribe, startup.progress.isDone, startup.progress.isDone);

  // 重活挪到第一次绘制之后再开始：加载层先画出来（rAF 之后再排一个宏任务，样式提交、绘制之后才轮到它），
  // 同步段才来卡主线程。绘制之前挂载就被撤销（StrictMode 双挂载）时取消——被撤销的那次挂载什么都不建。
  useEffect(() => {
    const { progress } = startup;
    let cancelled = false;
    void progress.enter('scene').then(() => {
      if (cancelled) return;
      performance.mark('park:startup:start');
      try {
        performance.measure('park:startup:yield', 'park:startup:enter:scene', 'park:startup:start');
      } catch {
        // 起点打点不在就不量。
      }
      setStarted(true);
    });
    return () => {
      cancelled = true;
      // 撤销还没开始的启动：清掉加载层的让出请求与定时器（同一份数据第二次挂载接着用）。
      progress.cancelPending();
    };
  }, [startup]);

  useEffect(() => {
    if (!host.current || !started) return;
    const { progress, testMode } = startup;
    let generationController: GenerationController | null = null;
    let sceneReconciler: SceneReconciler | null = null;
    let referencePlane: ReferenceImagePlane | null = null;
    let removeFocusShortcut: (() => void) | null = null;
    let removeFrameListener: (() => void) | null = null;
    let effectDisposed = false;
    /** role=alert 提示：同步初始化失败与大气就绪失败共用这一处。 */
    const showViewportError = (message: string) => {
      if (!error.current) return;
      error.current.textContent = `三维视口初始化失败：${message}`;
      error.current.hidden = false;
    };
    if (error.current) {
      error.current.hidden = true;
      error.current.textContent = '';
    }
    try {
      const created = createViewportRuntime(host.current, {
        renderMode: testMode ? 'on-demand' : 'continuous',
        // 大气就绪流程的阶段（推进加载层）：光照挂好之后让出一次，把「计算云层」的文案画出来再去跑
        // 同步的预热帧；预热画完再让出一次，把「合成画面」的文案画出来再出首帧的世界画面。
        onAtmosphereStage: (stage) => {
          if (effectDisposed) return;
          if (stage === 'data-loaded') {
            progress.milestone('data');
            return;
          }
          if (stage === 'lighting-ready') {
            progress.milestone('lighting');
            return progress.enter('clouds');
          }
          progress.milestone('clouds');
          return progress.enter('compose');
        },
        // 首帧挂点（世界画面刚画完、整帧还没出）：确定性形态没有预热帧，云在首帧里步进，到这里才算完。
        // 等到「合成画面」的文案画出来再出整帧；测试模式不做退场过渡，整帧发布之前就把加载层撤干净。
        beforeFirstFrame: async () => {
          if (effectDisposed) return;
          performance.mark('park:startup:first-frame');
          progress.milestone('clouds');
          await progress.enter('compose');
          if (effectDisposed) return;
          if (testMode) await progress.finishNow();
        },
        // 首帧之后停帧到加载层退场结束：那几百毫秒里主线程和显卡让给淡出动画，画面就垫着首帧（启动时场景
        // 本来不动）。软件渲染下一帧一秒多，不停帧的话停留与淡出都会被拖成好几秒。
        holdFramesAfterFirst: true,
      });
      runtime.current = created;
      const pathLayer = created.getLayerGroup('layer-paths') ?? created.getRegionLayer();
      const assetLayer = created.getLayerGroup('layer-assets') ?? created.getRegionLayer();
      // 生成链：共享 WorkerClient + ArtifactCache + SceneReconciler + GenerationController。
      const client = getWorkerClient();
      const cache = new ArtifactCache(client.ledger);
      // 生成内容按 owner 挂所属图层：region→layer-regions、path-network→layer-paths。
      sceneReconciler = new SceneReconciler((owner) => {
        if (owner.kind === 'path-network') return pathLayer;
        if (owner.kind === 'asset') return assetLayer;
        return created.getRegionLayer();
      });
      sceneReconcilerRef.current = sceneReconciler;
      const controller = new DrawingController({
        camera: created.getCamera(),
        element: created.getCanvas(),
        layerGroup: created.getRegionLayer(),
        pathLayer,
        assetLayer,
        assets: sceneReconciler,
        store: useEditorStore,
      });
      drawing.current = controller;
      // Q/W/E/R 变换 gizmo（计划 Task 2 Step 4）：gizmo 作用于代理 Object3D，
      // 资产拖拽实时预览直接改写实例矩阵（绝对矩阵设计，渲染 Group 在原点），
      // mouseUp 提交整体变换命令。
      const reconciler = sceneReconciler;
      // Task 3 分块接线：每帧驱动 InstancedPool 块级裁剪与 LOD 距离切档（渲染前）。
      removeFrameListener = created.onFrame((camera) => reconciler.frameUpdate(camera));
      const gizmo = new TransformGizmo({
        camera: created.getCamera(),
        element: created.getCanvas(),
        scene: created.getScene(),
        store: useEditorStore,
        setNavigationEnabled: (enabled) => created.setNavigationEnabled(enabled),
        preview: controller,
        previewAssetInstances: (id, instances) =>
          reconciler.updateInstances({ kind: 'asset', id }, instances),
        resolveSupportHeight: (x, z) => controller.supportHeightAt(x, z),
      });
      gizmoRef.current = gizmo;
      // 参考底图平面：编辑器专用，挂在 layer-reference 图层组内，
      // 最终可见性取 reference.visible && 参考图层.visible（Task 8）。
      referencePlane = createReferenceImagePlane();
      referencePlaneRef.current = referencePlane;
      created.getLayerGroup('layer-reference')?.add(referencePlane.group);
      const state = useEditorStore.getState();
      created.setCameraPose(state.project.camera);
      created.setGridSize(state.project.grid.size);
      created.setGridVisible(state.project.grid.visible);
      created.setTool(state.tool);
      controller.syncTool(state.tool);
      created.updateProjectBase({ ...state.project, waterOutlines: waterOutlinesOf(state.project) });
      // 块级距离裁剪半径按场地尺寸联动（与快照 lodStrategy.cullDistance 同一函数）：先于首轮
      // 生成结果入池设好，首帧不按 400 m 的缺省值把大场地的植物裁掉。
      sceneReconciler.setCullDistance(siteCullDistance(state.project.site));
      for (const layer of state.project.layers) created.setLayerVisible(layer.id, layer.visible);
      controller.updateRegions(state.project.regions);
      controller.updatePaths(state.project.paths);
      controller.setSelection(state.selection);
      controller.syncDraft(state.draft);
      controller.syncEdgeReuse(state.edgeReuse, state.project.regions);
      referencePlane.update(state.project.referenceImage, referenceLayerVisibleOf(state.project));
      created.setCameraGestureListener((before, after) => {
        useEditorStore.getState().recordCameraGesture(before, after);
      });
      gizmo.sync();
      let transport = client.generate.bind(client);
      let armFailure: () => void = () => {};
      generationController = new GenerationController({
        ledger: client.ledger,
        cache,
        reconciler: sceneReconciler,
        transport: (request) => transport(request),
        setState: (owner, state) => useEditorStore.getState().setGenerationState(owner, state),
        clearState: (owner) => useEditorStore.getState().clearGenerationState(owner),
      });
      const activeController = generationController;
      if (import.meta.env.DEV) {
        void import('../dev/diagnostics').then(({ wrapFailureInjection, installGenerationDiagnostics }) => {
          // StrictMode 双挂载下，慢速 import 可能晚于本 effect cleanup 才 resolve；
          // 此时不得安装，否则会用已 dispose 的旧实例覆盖新挂载的诊断入口。
          if (effectDisposed) return;
          const injection = wrapFailureInjection(client);
          transport = injection.transport;
          armFailure = injection.armFailure;
          installGenerationDiagnostics({
            controller: activeController,
            cache,
            reconciler: sceneReconciler!,
            armFailure,
            rendererInfo: () => created.getRendererInfo(),
            pendingTaskCount: () => Object.values(useEditorStore.getState().generation)
              .filter((entry) => entry.status === 'pending').length,
          });
        });
      }
      generationControllerRef.current = generationController;
      // 注册运行时桥：TopBar / 键盘快捷键经此访问相机位姿与全量重建（Task 9）；
      // 缓存只读视图供查看器 ZIP 导出（Task 12）。
      setEditorRuntime({ viewport: created, generation: generationController, cache });
      generationController.reconcileProject(state.project);
      // F 聚焦选中对象（Task 7）：用包围盒设置相机与 controls target。
      const onFocusShortcut = (event: KeyboardEvent) => {
        if (event.defaultPrevented || event.key.toLowerCase() !== 'f') return;
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        const target = event.target;
        if (target instanceof HTMLElement
          && (target.matches('input, textarea, select') || target.isContentEditable)) return;
        const bounds = drawing.current?.getSelectionBounds(useEditorStore.getState().selection);
        if (!bounds || bounds.isEmpty()) return;
        event.preventDefault();
        created.focusBounds(bounds);
      };
      window.addEventListener('keydown', onFocusShortcut);
      removeFocusShortcut = () => window.removeEventListener('keydown', onFocusShortcut);
      if (import.meta.env.DEV) {
        const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
        const raycaster = new THREE.Raycaster();
        const cameraObject = created.getCamera();
        const canvas = created.getCanvas();
        window.__PARK_EDITOR_DEV__ = {
          isLayerVisible: (id) => created.isLayerVisible(id),
          getCameraPose: () => created.getCameraPose(),
          setMaterialTime: (seconds) => {
            materialClock.freeze(seconds);
            created.invalidate();
          },
          requestFrame: () => created.invalidate(),
          waitForFrame: () => created.waitForFrame(),
          focusBounds: (min, max) => created.focusBounds(new THREE.Box3(
            new THREE.Vector3(...min),
            new THREE.Vector3(...max),
          )),
          getReferencePlaneState: () => referencePlane?.getPlaneState() ?? null,
          getGizmoState: () => gizmo.describeForTests(),
          getMouseMapping: () => created.getMouseMapping(),
          whenAtmosphereReady: () => created.whenAtmosphereReady(),
          getAtmosphereSnapshot: () => created.getAtmosphereSnapshot(),
          setAtmosphereProfile: (profile) => created.setAtmosphereProfile(profile),
          renderFrames: (count) => created.renderFrames(count),
          groundToScreen: (x, y) => {
            const projected = new THREE.Vector3(x, 0, -y).project(cameraObject);
            if (projected.z < -1 || projected.z > 1) return null;
            const bounds = canvas.getBoundingClientRect();
            return {
              clientX: bounds.left + (projected.x * 0.5 + 0.5) * bounds.width,
              clientY: bounds.top + (-projected.y * 0.5 + 0.5) * bounds.height,
            };
          },
          worldToScreen: (x, y, z) => {
            const projected = new THREE.Vector3(x, y, z).project(cameraObject);
            if (projected.z < -1 || projected.z > 1) return null;
            const bounds = canvas.getBoundingClientRect();
            return {
              clientX: bounds.left + (projected.x * 0.5 + 0.5) * bounds.width,
              clientY: bounds.top + (-projected.y * 0.5 + 0.5) * bounds.height,
            };
          },
          screenToGround: (clientX, clientY) => {
            const bounds = canvas.getBoundingClientRect();
            raycaster.setFromCamera(new THREE.Vector2(
              ((clientX - bounds.left) / bounds.width) * 2 - 1,
              -((clientY - bounds.top) / bounds.height) * 2 + 1,
            ), cameraObject);
            const hit = new THREE.Vector3();
            if (!raycaster.ray.intersectPlane(groundPlane, hit)) return null;
            return { x: hit.x, y: -hit.z };
          },
        };
      }
      // 场景建完（同步段结束）：第一个里程碑。
      progress.milestone('scene');
      // 就绪闸门：大气就绪、首帧已出、加载层已撤出 DOM，base-ready 才是 ready。就绪前不出帧（2026-11-26 裁定：
      // 不显示残缺场景），期间画布上盖着加载层；查找表不可用时撤掉加载层、走 role=alert。加载可能晚于
      // 本 effect 的 cleanup 才结束（重挂载、启动中途卸载），那时不再碰状态与提示。
      void created.whenAtmosphereReady().then(async (state) => {
        if (effectDisposed) return;
        if (state === 'ready') {
          // 首帧上屏：最后一个里程碑。真实模式下加载层还要走完（进度到 100%、停留、淡出）才撤出 DOM——
          // 标记的另一半（加载层已撤）由它在同一次提交里落定。撤出之后才恢复出帧。
          progress.milestone('compose');
          setFirstFrameShown(true);
          await progress.whenRemoved;
          if (effectDisposed) return;
          created.releaseFrames();
        } else if (state === 'error') {
          progress.dismiss();
          showViewportError(created.getAtmosphereSnapshot().failure ?? '原因未知');
        }
      });
    } catch (cause) {
      progress.dismiss();
      showViewportError(cause instanceof Error ? cause.message : String(cause));
    }
    return () => {
      effectDisposed = true;
      removeFocusShortcut?.();
      removeFrameListener?.();
      if (import.meta.env.DEV) {
        delete window.__PARK_EDITOR_DEV__;
        delete window.__parkDev;
      }
      generationController?.dispose();
      generationControllerRef.current = null;
      setEditorRuntime(null);
      gizmoRef.current?.dispose();
      gizmoRef.current = null;
      sceneReconcilerRef.current = null;
      sceneReconciler?.dispose();
      if (referencePlane) {
        referencePlane.group.parent?.remove(referencePlane.group);
        referencePlane.dispose();
        referencePlane = null;
        referencePlaneRef.current = null;
      }
      drawing.current?.dispose();
      drawing.current = null;
      runtime.current?.setCameraGestureListener(null);
      runtime.current?.dispose();
      runtime.current = null;
    };
  }, [startup, started]);

  useEffect(() => useEditorStore.subscribe((state, previous) => {
    const current = runtime.current;
    const controller = drawing.current;
    if (!current) return;
    // 任何 store 变更（项目/选择/草稿/生成态…）都请求渲染一帧——测试模式
    // 挂起连续渲染后，这是「变更时渲染一帧」的主通道（Task 3 Step 5）。
    current.invalidate();
    if (state.tool !== previous.tool) current.setTool(state.tool);
    if (state.project.grid.visible !== previous.project.grid.visible) {
      current.setGridVisible(state.project.grid.visible);
    }
    if (state.project.grid.size !== previous.project.grid.size) current.setGridSize(state.project.grid.size);
    // 块级距离裁剪半径按场地尺寸联动（与快照 lodStrategy.cullDistance 同一函数）；下一帧的
    // 池更新按新半径裁剪，上面的 invalidate 已请求出帧。
    if (!sameJson(state.project.site, previous.project.site)) {
      sceneReconcilerRef.current?.setCullDistance(siteCullDistance(state.project.site));
    }
    if (
      !sameJson(state.project.site, previous.project.site) ||
      !sameJson(state.project.environment, previous.project.environment) ||
      !sameJson(state.project.ground, previous.project.ground) ||
      !sameJson(waterOutlinesOf(state.project), waterOutlinesOf(previous.project))
    ) {
      current.updateProjectBase({ ...state.project, waterOutlines: waterOutlinesOf(state.project) });
    }
    for (const [index, layer] of state.project.layers.entries()) {
      if (layer.visible !== previous.project.layers[index]?.visible) current.setLayerVisible(layer.id, layer.visible);
    }
    if (!sameJson(state.project.camera, previous.project.camera)) current.setCameraPose(state.project.camera);
    if (state.project !== previous.project) {
      generationControllerRef.current?.reconcileProject(state.project);
      referencePlaneRef.current?.update(
        state.project.referenceImage,
        referenceLayerVisibleOf(state.project),
      );
    }
    if (controller) {
      if (state.tool !== previous.tool) controller.syncTool(state.tool);
      if (state.project.regions !== previous.project.regions) controller.updateRegions(state.project.regions);
      if (state.project.paths !== previous.project.paths) controller.updatePaths(state.project.paths);
      if (state.selection !== previous.selection) controller.setSelection(state.selection);
      if (state.draft !== previous.draft) controller.syncDraft(state.draft);
      // 边线转路径预览（计划 Task 10）：预览参数或源区域轮廓变化即重建预览线。
      if (state.edgeReuse !== previous.edgeReuse
        || (state.edgeReuse !== null && state.project.regions !== previous.project.regions)) {
        controller.syncEdgeReuse(state.edgeReuse, state.project.regions);
      }
    }
    // gizmo 挂接随工具/选择/项目/生成就绪态变化（资产 Group 迟到）重同步。
    if (state.tool !== previous.tool || state.selection !== previous.selection
      || state.project !== previous.project || state.generation !== previous.generation) {
      gizmoRef.current?.sync();
    }
  }), []);

  return (
    <>
      <div ref={host} className="viewport-runtime" />
      {/* 加载层：盖在视口上，首帧上屏、进度走完才淡出撤掉（顶栏等外壳不归它管）。 */}
      {!loaderDone && <StartupLoader startup={startup.progress} />}
      {import.meta.env.DEV && (
        <div className="viewport-diagnostics" aria-hidden="true">
          <span data-testid="base-ready">{firstFrameShown && loaderDone ? 'ready' : 'loading'}</span>
          <span data-testid="camera-pose">{formatPose(camera)}</span>
        </div>
      )}
      <p ref={error} className="viewport-error" role="alert" hidden />
    </>
  );
}
