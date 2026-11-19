import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { CameraPose } from '../domain/project';
import type { ToolId } from '../state/editorStore';
import { materialClock } from '../assets/materialClock';
import { createProjectBase, type ProjectBase, type ProjectBaseSettings } from './projectBase';
import { disposeObject3D } from './threeResources';

export type CameraGestureListener = (before: CameraPose, after: CameraPose) => void;

export interface ViewportRuntime {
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
  /** renderer.info.memory 快照（Task 13 资源释放诊断，经 DEV 桥暴露）。 */
  getRendererInfo(): { geometries: number; textures: number };
  getRegionLayer(): THREE.Group;
  getLayerGroup(id: string): THREE.Group | null;
  dispose(): void;
}

const defaultBaseSettings: ProjectBaseSettings = {
  site: { width: 120, depth: 90 },
  environment: { preset: 'sunny-morning', sunAzimuth: 135, sunElevation: 42 },
  ground: { preset: 'maintained-lawn', seed: 1001 },
};

export function createViewportRuntime(container: HTMLElement): ViewportRuntime {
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
  const render = () => {
    if (disposed) return;
    controls.update();
    materialClock.update((performance.now() - startedAt) / 1000);
    renderer.render(scene, camera);
    frame = requestAnimationFrame(render);
  };
  render();

  function getCameraPose(): CameraPose {
    return { position: camera.position.toArray(), target: controls.target.toArray() };
  }

  return {
    setGridVisible: (visible) => {
      gridVisible = visible;
      grid.visible = visible;
    },
    setGridSize: (size) => {
      if (!Number.isFinite(size) || size <= 0) return;
      gridSize = size;
      rebuildGrid();
    },
    setTool: (tool) => {
      // 放置/变换手势期间左键归手势专用，不旋转相机（与绘制工具同款约束）。
      const gestureTools = tool === 'draw-region' || tool === 'draw-path'
        || tool === 'place-asset' || tool === 'move' || tool === 'rotate' || tool === 'scale';
      controls.mouseButtons.LEFT = tool === 'pan' ? THREE.MOUSE.PAN
        : gestureTools ? null as unknown as THREE.MOUSE
          : THREE.MOUSE.ROTATE;
    },
    getCameraPose,
    setCameraPose: (pose) => {
      camera.position.fromArray(pose.position);
      controls.target.fromArray(pose.target);
      controls.update();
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
    },
    setLayerVisible: (id, visible) => {
      for (const object of layerObjects.get(id) ?? []) object.visible = visible;
    },
    isLayerVisible: (id) => layerObjects.get(id)?.[0]?.visible ?? false,
    updateProjectBase: (settings) => {
      projectBase.update(settings);
      const nextExtent = Math.max(settings.site.width, settings.site.depth);
      if (nextExtent !== gridExtent) {
        gridExtent = nextExtent;
        rebuildGrid();
      }
    },
    getCamera: () => camera,
    getCanvas: () => renderer.domElement,
    getRendererInfo: () => ({ geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures }),
    getRegionLayer: () => regionLayer,
    getLayerGroup: (id) => {
      const group = layerObjects.get(id)?.find((entry) => entry instanceof THREE.Group);
      return group ?? null;
    },
    dispose: () => {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      controls.dispose();
      projectBase.dispose();
      disposeObject3D(scene);
      scene.clear();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
