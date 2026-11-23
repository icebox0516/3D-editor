import { useEffect, useRef, useState } from 'react';
import { createDefaultProject } from '../domain/project';
import { useEditorStore } from '../state/editorStore';
import { openProjectFile, restoreRecoveryRecord, saveProject, setBeforeProjectSave } from '../runtime/editorRuntime';
import { importReferenceImage } from '../runtime/referenceImagePlane';
import { recoveryService } from '../persistence/recoveryService';
import { RecoveryDialog } from './RecoveryDialog';
import { ExportButton } from './ExportButton';

interface TopBarProps {
  onHelp: () => void;
}

type MenuId = 'file' | 'edit' | 'view' | 'help';
interface MenuCommand {
  label: string;
  action: () => void;
  pressed?: boolean;
  /** 特殊命令：打开底图文件选择器（点击时才访问 input ref）。 */
  referencePicker?: boolean;
  /** 特殊命令：打开项目文件选择器（点击时才访问 input ref）。 */
  projectPicker?: boolean;
  /** 特殊命令：渲染查看器导出按钮（自带健康检查与异步下载，Task 12）。 */
  exportViewer?: boolean;
}
interface MenuDefinition {
  id: MenuId;
  label: string;
  commands: MenuCommand[];
}

export function TopBar({ onHelp }: TopBarProps) {
  const gridVisible = useEditorStore((state) => state.project.grid.visible);
  const contextCollapsed = useEditorStore((state) => state.ui.layout.contextCollapsed);
  const pure3d = useEditorStore((state) => state.ui.pure3d);
  const reset = useEditorStore((state) => state.reset);
  const toggleGrid = useEditorStore((state) => state.toggleGrid);
  const togglePanel = useEditorStore((state) => state.togglePanel);
  const toggleLayoutPanel = useEditorStore((state) => state.toggleLayoutPanel);
  const undo = useEditorStore((state) => state.undo);
  const redo = useEditorStore((state) => state.redo);
  const importReference = useEditorStore((state) => state.importReferenceImage);
  const recoveryPrompt = useEditorStore((state) => state.recoveryPrompt);
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [referenceError, setReferenceError] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const projectInput = useRef<HTMLInputElement>(null);

  // 恢复服务接线（计划 Task 10 Step 3）：
  // - 显式保存走 Task 9 预留挂点，保存前 await flush（pending 立即落盘）；
  // - 命令修订（revision 递增）→ 400ms 防抖 schedule；reset 类动作 revision 归 0，
  //   不写恢复点（新建/打开/恢复的内容已由各自来源承载）；
  // - 启动用无参 readLatest：只读 cursor 遍历全库按 savedAt 取最新完整记录，
  //   刷新后即使新默认项目 ID 不同也能发现上一份恢复点；
  // - 刻意不注册 beforeunload/pagehide flush：延迟窗口内刷新自然保留上一完整事务。
  useEffect(() => {
    setBeforeProjectSave(() => recoveryService.flush());
    recoveryService.configure({
      onError: (cause) => useEditorStore.setState({
        fileStatus: {
          kind: 'error',
          text: `自动保存失败：${cause instanceof Error ? cause.message : String(cause)}`,
        },
      }),
    });
    const unsubscribe = useEditorStore.subscribe((state, previous) => {
      if (state.revision > previous.revision && state.revision > 0) {
        recoveryService.schedule(state.project, state.revision);
      }
    });
    void recoveryService.readLatest()
      .then((record) => {
        if (record) useEditorStore.getState().setRecoveryPrompt(record);
      })
      .catch(() => {
        // 启动读取失败（如 IndexedDB 被占用）不打断编辑；本次会话无恢复提示。
      });
    return () => unsubscribe();
  }, []);

  const ignoreRecovery = () => {
    const record = useEditorStore.getState().recoveryPrompt;
    if (!record) return;
    useEditorStore.getState().setRecoveryPrompt(null);
    void recoveryService.discard(record.project.id).catch(() => {
      // 删除失败：记录仍在，下次启动会再次提示，由用户再选。
    });
  };

  useEffect(() => {
    if (!openMenu) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      setOpenMenu(null);
      document.getElementById(`menu-trigger-${openMenu}`)?.focus();
    };
    const handlePointerDown = (event: PointerEvent) => {
      const trigger = document.getElementById(`menu-trigger-${openMenu}`);
      if (event.target instanceof Node && !trigger?.parentElement?.contains(event.target)) {
        setOpenMenu(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [openMenu]);

  const createNewProject = () => {
    if (!window.confirm('新建项目将替换当前项目，是否继续？')) return;
    // 新建＝删除当前项目并新建（Task 13 项 2 多项目隔离）：被替换项目的恢复点
    // 与 pending 防抖一并按项目 ID 消费，不残留他项目恢复点；dropProject 的
    // pending 取消是同步的，reset 前捕获被替换 ID 即可。删除失败不阻塞新建。
    const replacedId = useEditorStore.getState().project.id;
    const next = createDefaultProject();
    if (next.id !== replacedId) {
      void recoveryService.dropProject(replacedId).catch(() => {
        // 残留记录下次启动仍会提示该项目的恢复点，由用户再选。
      });
    }
    reset(next);
  };

  const handleReferenceFile = (file: File | undefined) => {
    if (!file) return;
    importReferenceImage(file)
      .then((reference) => {
        importReference(reference);
        setReferenceError(null);
      })
      .catch((cause: unknown) => {
        // 导入失败只报错，不修改项目（计划 Task 8 Step 2）。
        setReferenceError(cause instanceof Error ? cause.message : String(cause));
      });
  };

  /** 另存为（计划 Task 9）：取消不写文件也不修改项目，确认只影响本次下载文件名。 */
  const saveProjectAs = () => {
    const name = window.prompt('另存为文件名', useEditorStore.getState().project.name);
    if (name === null) return;
    void saveProject(name);
  };

  const menus: MenuDefinition[] = [
    {
      id: 'file', label: '文件', commands: [
        { label: '新建', action: createNewProject },
        { label: '打开项目', action: () => {}, projectPicker: true },
        { label: '保存项目', action: () => { void saveProject(); } },
        { label: '另存为', action: saveProjectAs },
        { label: '导出查看器 ZIP', action: () => {}, exportViewer: true },
        { label: '导入参考底图', action: () => {}, referencePicker: true },
      ],
    },
    { id: 'edit', label: '编辑', commands: [{ label: '撤销', action: undo }, { label: '重做', action: redo }] },
    {
      id: 'view', label: '视图', commands: [
        { label: '网格', action: toggleGrid, pressed: gridVisible },
        { label: '属性面板', action: () => toggleLayoutPanel('contextCollapsed'), pressed: !contextCollapsed },
        { label: '纯三维', action: () => togglePanel('pure3d'), pressed: pure3d },
      ],
    },
    { id: 'help', label: '帮助', commands: [{ label: '快捷键', action: onHelp }, { label: '关于', action: onHelp }] },
  ];

  const runCommand = (menuId: MenuId, action: () => void) => {
    action();
    setOpenMenu(null);
    document.getElementById(`menu-trigger-${menuId}`)?.focus();
  };

  return (
    <header className="topbar">
      <h1>园区快速编辑器</h1>
      <input
        ref={fileInput}
        type="file"
        accept="image/png,image/jpeg"
        className="visually-hidden"
        aria-label="选择底图文件"
        onChange={(event) => {
          handleReferenceFile(event.target.files?.[0]);
          // 允许连续导入同一文件：处理完清空 input 值。
          event.target.value = '';
        }}
      />
      <input
        ref={projectInput}
        type="file"
        accept=".park.json,application/json"
        className="visually-hidden"
        aria-label="选择项目文件"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void openProjectFile(file);
          // 允许连续打开同一文件：处理完清空 input 值。
          event.target.value = '';
        }}
      />
      {referenceError && (
        <p className="menu-error" role="alert" data-testid="reference-error">{referenceError}</p>
      )}
      {recoveryPrompt && (
        <RecoveryDialog
          record={recoveryPrompt}
          lastSavedAt={recoveryService.lastExplicitSaveAt(recoveryPrompt.project.id)}
          onRestore={() => { void restoreRecoveryRecord(recoveryPrompt); }}
          onIgnore={ignoreRecovery}
        />
      )}
      {menus.map((menu) => (
        <div className="menu-group" key={menu.id}>
          <button
            id={`menu-trigger-${menu.id}`}
            type="button"
            className="menu-trigger"
            aria-haspopup="menu"
            aria-expanded={openMenu === menu.id}
            aria-controls={`menu-popup-${menu.id}`}
            onClick={() => setOpenMenu((current) => current === menu.id ? null : menu.id)}
          >
            {menu.label}
          </button>
          {openMenu === menu.id && (
            <div id={`menu-popup-${menu.id}`} className="menu-popup" role="menu" aria-label={`${menu.label}菜单`}>
              {menu.commands.map((command) => (
                command.exportViewer ? (
                  <ExportButton
                    key={command.label}
                    onActivated={() => setOpenMenu(null)}
                  />
                ) : (
                <button
                  key={command.label}
                  type="button"
                  className="menu-command"
                  aria-pressed={command.pressed}
                  onClick={() => {
                    if (command.projectPicker) {
                      setOpenMenu(null);
                      projectInput.current?.click();
                      document.getElementById(`menu-trigger-${menu.id}`)?.focus();
                      return;
                    }
                    if (command.referencePicker) {
                      setOpenMenu(null);
                      setReferenceError(null);
                      fileInput.current?.click();
                      document.getElementById(`menu-trigger-${menu.id}`)?.focus();
                      return;
                    }
                    runCommand(menu.id, command.action);
                  }}
                >
                  {command.label}
                </button>
                )
              ))}
            </div>
          )}
        </div>
      ))}
    </header>
  );
}
