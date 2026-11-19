import { useState } from 'react';
import { useEditorStore } from '../state/editorStore';
import { buildViewerZip, viewerZipFileName } from '../snapshot/viewerZip';
import { getEditorRuntime } from '../runtime/editorRuntime';

/**
 * 导出查看器 ZIP（计划 Task 12）：文件菜单命令按钮。
 * - 健康检查：有 pending/failed 生成时按钮暂停（aria-disabled + 原因提示）；
 * - 点击后按固定顺序构建 ZIP（captureInitialCamera → flush → assertExportReady
 *   → buildSnapshot），任一步失败保持现状并只在状态栏报错，不产生下载；
 * - 成功后下载 `${项目名}-viewer.zip`。
 */
export function ExportButton({ onActivated }: { onActivated: () => void }) {
  const generation = useEditorStore((state) => state.generation);
  const [busy, setBusy] = useState(false);

  const blocking = Object.entries(generation).filter(
    ([, state]) => state.status === 'pending' || state.status === 'failed',
  );
  const disabled = busy || blocking.length > 0;
  const reason = busy
    ? '正在导出查看器 ZIP…'
    : blocking.length > 0
      ? `导出暂停：${blocking.map(([key, state]) => `${key} ${state.status === 'pending' ? '生成中' : '生成失败'}`).join('；')}`
      : undefined;

  const run = async () => {
    if (disabled) return;
    const runtime = getEditorRuntime();
    if (!runtime) {
      useEditorStore.setState({ fileStatus: { kind: 'error', text: '导出失败：三维视口未就绪' } });
      return;
    }
    setBusy(true);
    try {
      const project = useEditorStore.getState().project;
      const zip = await buildViewerZip(project, runtime.cache);
      const fileName = viewerZipFileName(project.name);
      // new Uint8Array(zip) 复制到独立 ArrayBuffer，满足 BlobPart 的
      // Uint8Array<ArrayBuffer> 约束（fflate 返回 Uint8Array<ArrayBufferLike>）。
      const url = URL.createObjectURL(new Blob([new Uint8Array(zip)], { type: 'application/zip' }));
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = fileName;
      anchor.click();
      URL.revokeObjectURL(url);
      useEditorStore.setState({ fileStatus: { kind: 'info', text: `已导出 ${fileName}` } });
    } catch (cause) {
      useEditorStore.setState({
        fileStatus: {
          kind: 'error',
          text: `导出失败：${cause instanceof Error ? cause.message : String(cause)}`,
        },
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      className="menu-command"
      data-testid="export-viewer"
      aria-disabled={disabled}
      title={reason}
      onClick={() => {
        void run();
        // 与其他菜单命令一致：点击后收起菜单并让触发按钮重新聚焦。
        onActivated();
        document.getElementById('menu-trigger-file')?.focus();
      }}
    >
      导出查看器 ZIP
    </button>
  );
}
