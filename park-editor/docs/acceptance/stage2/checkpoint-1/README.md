# 过目①材料：UI 基线（计划 Task 2 后）

> 归档供独立过目 agent 判读与用户事后复核（2026-11-20 无人值守裁定：
> PASS 自动继续；材料清单＝三区布局/导航/gizmo/卡片截图集＋dev server 指引）。
> 产出：阶段 2 Task 2（T2a 场景导航＋Q/W/E/R 变换 gizmo；T2b 资产库卡片＋
> 按需缩略图＋状态栏遗留＋顶点手柄定档）。

## Dev server 指引（人工复核入口）

```bash
npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run dev -- --host 127.0.0.1 --port 4173
# 浏览器打开 http://127.0.0.1:4173（Chromium/Edge/Chrome 均可，需 WebGL2）
```

复核路径：打开后即见三区布局（01）；滚动底部资产库看卡片缩略图按需填充与卡上
预设选择（02）；绘制区域→选中→按 W/E/R 看 gizmo 三模式（03–05）；中键拖拽环绕、
Shift＋中键平移、滚轮缩放看导航（06）；选中区域看琥珀色顶点手柄（03 中四个
亮色方块）。测试自起服务（Playwright webServer）不复用本指引端口；复核完
Ctrl+C 关闭即可。

## 截图集（Playwright 真实 Chromium 1440×900 采集，2026-11-21）

| 截图 | 内容 | 判读要点 |
| --- | --- | --- |
| `01-layout-three-zone.png` | 三区默认全开 | 顶栏＋左工具栏＋视口＋右栏（上场景树/下上下文）＋底部资产库（卡片已填充首批缩略图）＋状态栏（单位/坐标/已选数） |
| `02-asset-cards.png` | 资产库卡片特写 | 卡片＝缩略图预览（透明底离屏渲染、按需填充）＋名称＋卡上预设选择（多卡资产才有）；分组标题按类别 |
| `03-gizmo-translate.png` | 选中花坛按 W | 三轴平移 gizmo；顶点手柄（定档后琥珀色 0.62×0.14、overlay 不被生成内容遮挡）；右侧已放置香樟 |
| `04-gizmo-rotate.png` | 选中花坛按 E | 三环旋转 gizmo（绕包围盒底面中心世界 Y） |
| `05-gizmo-scale.png` | 选中花坛按 R | 统一等比缩放 gizmo（非等比不可达） |
| `06-navigation-orbit-pan.png` | 中键环绕＋Shift 中键平移后 | 机位与注视点变化（左键不旋转相机；无中键时 Ctrl＋左键平移兜底） |

## 边界声明（N027 首版）

- 资产库不做筛选/搜索/收藏/右键/拖拽；缩略图内存缓存、无服务/数据库/持久缓存。
- 截图为功能取证（Playwright 自起 WebServer/浏览器并清理），非性能实测；
  性能冒烟归 Task 3（真实 GPU 口径）。
