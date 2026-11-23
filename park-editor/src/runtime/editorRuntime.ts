import type { GenerateSuccess } from '../domain/generation';
import type { GenerationController } from '../generation/generationController';
import { downloadProject, parkFileName, parseProject } from '../persistence/projectFile';
import { recoveryService } from '../persistence/recoveryService';
import type { RecoveryRecord } from '../persistence/recoveryDb';
import { useEditorStore } from '../state/editorStore';
import type { ViewportRuntime } from './viewportRuntime';

/**
 * 编辑器运行时桥（计划 Task 9）：Viewport 挂载时注册 viewport runtime 与
 * 生成控制器，TopBar / 键盘快捷键经此访问，避免把 three 实例塞进 zustand。
 * Task 12 增加缓存只读视图：导出查看器 ZIP 从这里拿 ArtifactCache。
 */
export interface SnapshotCacheSource {
  get(owner: { kind: 'region' | 'path-network' | 'asset'; id: string }): GenerateSuccess | undefined;
  entries(): readonly GenerateSuccess[];
}

export interface EditorRuntimeHandle {
  viewport: Pick<ViewportRuntime, 'getCameraPose'>;
  generation: GenerationController;
  cache: SnapshotCacheSource;
}

let runtime: EditorRuntimeHandle | null = null;

export function setEditorRuntime(next: EditorRuntimeHandle | null): void {
  runtime = next;
}

/** 只读访问当前运行时桥（未挂载视口时为 null）。 */
export function getEditorRuntime(): EditorRuntimeHandle | null {
  return runtime;
}

/** 显式保存前的异步挂点：Task 10 接入 `recoveryService.flush()`；当前默认立即完成。 */
let beforeProjectSave: () => Promise<void> = async () => {};

export function setBeforeProjectSave(hook: () => Promise<void>): void {
  beforeProjectSave = hook;
}

/**
 * 显式保存前把当前真实相机位姿固化进设计源（计划 Task 9 Step 3）：
 * 只在位姿与 `project.camera` 不同的时候提交一条 `set-camera` 命令
 * （兜住 F 聚焦等不经手势监听器的相机变化）。
 */
export function captureInitialCamera(): void {
  if (!runtime) return;
  const { project, recordCameraGesture } = useEditorStore.getState();
  const pose = runtime.viewport.getCameraPose();
  const same = pose.position.every((value, axis) => value === project.camera.position[axis])
    && pose.target.every((value, axis) => value === project.camera.target[axis]);
  if (!same) recordCameraGesture(project.camera, pose);
}

/**
 * 显式保存（计划 Task 9 Step 3）：先固化相机，再重新读取 store 中最新的
 * project 下载 `.park.json`（不使用捕获前的旧引用）；保存进行中不并发下载。
 */
export async function saveProject(fileName?: string): Promise<void> {
  if (useEditorStore.getState().saveBusy) return;
  useEditorStore.setState({ saveBusy: true });
  try {
    captureInitialCamera();
    await beforeProjectSave();
    const project = useEditorStore.getState().project;
    const downloadName = parkFileName(fileName ?? project.name);
    downloadProject(project, fileName);
    // 显式保存成功：按项目 ID 持久记录最近显式保存时间（Task 10 恢复对话框比较用）。
    recoveryService.noteExplicitSave(project.id);
    useEditorStore.setState({ fileStatus: { kind: 'info', text: `已保存 ${downloadName}` } });
  } catch (cause) {
    useEditorStore.setState({
      fileStatus: { kind: 'error', text: `保存失败：${messageOf(cause)}` },
    });
  } finally {
    useEditorStore.setState({ saveBusy: false });
  }
}

/**
 * 打开项目文件（计划 Task 9 Step 3）：先 parse；成功后全量重建
 * （作废在途任务、清空 ArtifactCache 与已渲染内容，按当前生成器重算全部
 * 区域/道路/资产）并替换 store；失败保持当前项目不变，状态栏显示错误。
 */
export async function openProjectFile(file: File): Promise<void> {
  try {
    const project = parseProject(await file.text());
    await dropReplacedProjectRecord(project.id);
    runtime?.generation.rebuildAll(project);
    useEditorStore.getState().reset(project);
    // 外部文件用 File.lastModified 作为「最近显式保存」比较时间（计划 Task 10 Step 3）。
    recoveryService.noteExplicitSave(project.id, file.lastModified);
    useEditorStore.setState({ fileStatus: { kind: 'info', text: `已打开项目 ${project.name}` } });
  } catch (cause) {
    useEditorStore.setState({
      fileStatus: { kind: 'error', text: `打开失败：${messageOf(cause)}` },
    });
  }
}

/**
 * 项目替换时消费被替换项目的恢复点（计划 Task 13 项 2，多项目隔离）：
 * 新建/打开/恢复都会替换当前项目，被替换项目的库内记录与 pending 防抖
 * 一并按项目 ID 消费——不残留他项目恢复点，也不让 pending 迟到落盘复活。
 * 同 ID 重开（重新打开同一项目文件）不消费：该记录与显式打开时间仍可比较，
 * 由启动恢复对话框语义处理。删除失败不阻塞替换：残留记录下次启动仍会提示，
 * 由用户再选。
 */
async function dropReplacedProjectRecord(nextProjectId: string): Promise<void> {
  const replacedId = useEditorStore.getState().project.id;
  if (replacedId === nextProjectId) return;
  try {
    await recoveryService.dropProject(replacedId);
  } catch {
    // 保留记录，下次启动提示该项目的恢复点，由用户再选。
  }
}

/**
 * 恢复启动发现的恢复点（计划 Task 10 Step 3）：恢复记录经 `parseProject`
 * 重新校验后全量重建（作废在途任务、清空缓存按当前生成器重算）并替换
 * store——使用记录自己的项目 ID；恢复成功即消费该记录（删除），失败时
 * 保持当前项目并显示错误。不写任何文件。
 */
export async function restoreRecoveryRecord(record: RecoveryRecord): Promise<void> {
  try {
    const project = parseProject(JSON.stringify(record.project));
    // 恢复替换当前项目：被替换项目的恢复点一并消费（Task 13 项 2 多项目隔离）。
    await dropReplacedProjectRecord(project.id);
    runtime?.generation.rebuildAll(project);
    useEditorStore.getState().reset(project);
    useEditorStore.setState({
      fileStatus: { kind: 'info', text: `已恢复自动保存的项目 ${project.name}` },
      recoveryPrompt: null,
    });
  } catch (cause) {
    useEditorStore.setState({
      fileStatus: { kind: 'error', text: `恢复失败：${messageOf(cause)}` },
    });
    return;
  }
  // 记录已消费；删除失败只影响下次启动重复提示，不影响已完成的恢复。
  try {
    await recoveryService.discard(record.project.id);
  } catch {
    // 保留记录，用户下次启动可再忽略。
  }
}

function messageOf(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}
