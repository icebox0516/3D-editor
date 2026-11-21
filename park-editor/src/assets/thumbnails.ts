import * as THREE from 'three';
import { ASSET_CATALOG, morphSeedOf } from './catalog';
import { buildAssetGeometry } from './geometryRegistry';
import { geometryDataToBuffer } from './geometryData';
import { createArtifactMaterials, type ArtifactMaterials } from './materialRegistry';
import type { ProceduralAssetId } from './types';
import { MATERIAL_ROLES } from '../domain/generation';

/**
 * 资产库缩略图（计划 Task 2 Step 5，2026-11-20 二轮裁定）：按需生成——卡片
 * 展示时才离屏渲染（固定灯位机位、透明底）生成 dataURL 并内存缓存，同一资产
 * 不重复渲染；空闲分帧（每次 idle 回调至多渲一张）、先占位后填充；禁启动时
 * 全量渲染；不引入缩略图服务、数据库或持久缓存。
 */

const THUMB_WIDTH = 128;
const THUMB_HEIGHT = 96;
/** 固定灯位（与场景无关的独立布光）：主光暖、补光冷、半球环境兜底。 */
const KEY_LIGHT_DIRECTION = new THREE.Vector3(2.6, 4.2, 1.8).normalize();
const FILL_LIGHT_DIRECTION = new THREE.Vector3(-2.4, 1.6, -2.2).normalize();
/** 固定机位方向（方位≈东南 35°、俯角≈22°），按包围球自动取距。 */
const CAMERA_DIRECTION = new THREE.Vector3(1, 0.42, 0.82).normalize();
const CAMERA_FOV_DEGREES = 30;
/** 缩略图风动相位固定值：同一资产渲染结果确定（重复消费走内存缓存不重渲）。 */
const THUMB_TIME_SECONDS = 10;
/** 空闲分帧回调超时（ms）：requestIdleCallback 不可用时退化为定时分帧。 */
const IDLE_FALLBACK_TIMEOUT_MS = 32;

interface ThumbnailJob {
  assetId: ProceduralAssetId;
  resolve(dataUrl: string): void;
  reject(cause: unknown): void;
}

const cache = new Map<ProceduralAssetId, string>();
const inFlight = new Map<ProceduralAssetId, Promise<string>>();
const queue: ThumbnailJob[] = [];
let idleScheduled = false;
/** 实际执行离屏渲染的次数（缓存命中不计）——「同一资产不重复渲染」断言依据。 */
let renderCalls = 0;

interface ThumbnailRenderer {
  render(assetId: ProceduralAssetId): string;
}

/** 离屏渲染器懒建（首个请求才创建 WebGL 上下文；不随资产库折叠销毁）。 */
let rendererHolder: ThumbnailRenderer | null = null;

function createThumbnailRenderer(): ThumbnailRenderer {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  });
  renderer.setPixelRatio(1);
  renderer.setSize(THUMB_WIDTH, THUMB_HEIGHT, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.9;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  // 固定灯位：透明底独立布光，不依赖主视口场景。
  const hemisphere = new THREE.HemisphereLight(0xe8f0f2, 0x3d4536, 0.85);
  const key = new THREE.DirectionalLight(0xfff2dc, 2.2);
  key.position.copy(KEY_LIGHT_DIRECTION).multiplyScalar(10);
  const fill = new THREE.DirectionalLight(0xcfe0ef, 0.7);
  fill.position.copy(FILL_LIGHT_DIRECTION).multiplyScalar(10);
  scene.add(hemisphere, key, fill);

  const camera = new THREE.PerspectiveCamera(
    CAMERA_FOV_DEGREES, THUMB_WIDTH / THUMB_HEIGHT, 0.01, 10_000,
  );

  return {
    render: (assetId) => {
      const entry = ASSET_CATALOG.find((candidate) => candidate.id === assetId);
      if (!entry) throw new Error(`Unknown asset id for thumbnail: ${assetId}`);
      const artifact = buildAssetGeometry({
        assetId,
        preset: entry.presets[0] ?? 'default',
        level: entry.level,
        seed: morphSeedOf(assetId, 0),
      });
      const geometry = geometryDataToBuffer(artifact.geometry);
      geometry.computeBoundingBox();
      const bundle: ArtifactMaterials = createArtifactMaterials({
        id: `thumbnail:${assetId}`,
        role: MATERIAL_ROLES.plant,
        assetId,
        preset: entry.presets[0] ?? 'default',
        level: entry.level,
      });
      const mesh = new THREE.Mesh(geometry, bundle.materials);
      scene.add(mesh);
      try {
        // 固定机位：按几何包围球取距（与主视口相机Pose 无关）——半视角取
        // fov/2，垂直方向是 4:3 画幅的短边，按其取距对水平向保守。
        const box = geometry.boundingBox ?? new THREE.Box3(new THREE.Vector3(), new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const radius = Math.max(box.getSize(new THREE.Vector3()).length() / 2, 1e-3);
        const halfFov = THREE.MathUtils.degToRad(CAMERA_FOV_DEGREES) / 2;
        const distance = (radius / Math.sin(halfFov)) * 1.12;
        camera.position.copy(CAMERA_DIRECTION).multiplyScalar(distance).add(center);
        camera.near = Math.max(distance / 100, 1e-4);
        camera.far = distance * 100;
        camera.lookAt(center);
        camera.updateProjectionMatrix();
        setDeterministicTime(bundle.materials);
        renderer.render(scene, camera);
        return renderer.domElement.toDataURL('image/png');
      } finally {
        scene.remove(mesh);
        geometry.dispose();
        bundle.dispose();
      }
    },
  };
}

/** 风动材质 uTime 固定相位（离屏一次性渲染，不进主视口 materialClock 注册表）。 */
function setDeterministicTime(materials: readonly THREE.Material[]): void {
  for (const material of materials) {
    const uniforms = (material as THREE.Material & {
      uniforms?: Record<string, { value: unknown }>;
    }).uniforms;
    if (uniforms?.uTime) uniforms.uTime.value = THUMB_TIME_SECONDS;
  }
}

function ensureRenderer(): ThumbnailRenderer {
  if (!rendererHolder) rendererHolder = createThumbnailRenderer();
  return rendererHolder;
}

function runNextJob(): void {
  const job = queue.shift();
  if (!job) return;
  try {
    renderCalls += 1;
    const dataUrl = ensureRenderer().render(job.assetId);
    cache.set(job.assetId, dataUrl);
    job.resolve(dataUrl);
  } catch (cause) {
    job.reject(cause);
  }
}

function scheduleIdle(): void {
  if (idleScheduled) return;
  idleScheduled = true;
  const run = () => {
    idleScheduled = false;
    runNextJob();
    if (queue.length > 0) scheduleIdle();
  };
  if (typeof requestIdleCallback === 'function') {
    requestIdleCallback(run, { timeout: 500 });
  } else {
    setTimeout(run, IDLE_FALLBACK_TIMEOUT_MS);
  }
}

/**
 * 获取资产缩略图 dataURL：内存缓存命中直接返回；同一资产并发请求共享同一
 * in-flight Promise（不重复渲染）；未缓存则排入空闲分帧队列，占位由调用方
 * 先行渲染，Promise resolve 后填充。
 */
export function getAssetThumbnail(assetId: ProceduralAssetId): Promise<string> {
  const cached = cache.get(assetId);
  if (cached !== undefined) return Promise.resolve(cached);
  const pending = inFlight.get(assetId);
  if (pending) return pending;
  const promise = new Promise<string>((resolve, reject) => {
    queue.push({ assetId, resolve, reject });
    scheduleIdle();
  });
  inFlight.set(assetId, promise);
  // 成败都清理 in-flight（then 双参形态避免派生 rejection 未处理）。
  promise.then(() => inFlight.delete(assetId), () => inFlight.delete(assetId));
  return promise;
}

/** 诊断（DEV/e2e）：已渲染资产清单、实际渲染次数与队列状态——「禁启动全量渲染／同一资产不重复渲染」断言依据。 */
export function thumbnailDiagnostics(): {
  rendered: ProceduralAssetId[];
  renderCalls: number;
  queued: number;
  inFlight: number;
} {
  return {
    rendered: [...cache.keys()],
    renderCalls,
    queued: queue.length,
    inFlight: inFlight.size,
  };
}

declare global {
  interface Window {
    __PARK_EDITOR_THUMBS__?: {
      diagnostics(): ReturnType<typeof thumbnailDiagnostics>;
    };
  }
}

if (import.meta.env.DEV) {
  window.__PARK_EDITOR_THUMBS__ = { diagnostics: thumbnailDiagnostics };
}
