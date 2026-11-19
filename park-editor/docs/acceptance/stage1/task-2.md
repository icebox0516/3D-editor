# Stage 1 Task 2 验收记录

记录日期：2026-11-18。范围：默认项目底座、程序化天空、光照、图层可见性、受限数值命令与相机手势命令。真实浏览器为 Playwright 启动的 Chromium `159.0.8154.6`，视口 1440×900。本任务不做任何性能提速声明。

## TDD 与修复轨迹

1. **有效 RED**：新建 `tests/e2e/project-base.spec.ts` 后，focused 运行 3 failed / 0 passed，全部停在 `base-ready` 不存在，符合计划预期。
2. **首 GREEN 与浮点断言修正**：最小实现后仅剩默认相机与 runtime pose 的逐位相等断言失败（OrbitControls 首次 update 得到 31.999999999999993 / 28.000000000000007）。按既有 viewport 测试口径改为逐轴 `toBeCloseTo(..., 10)`，focused 3/3 通过。
3. **首轮全量回归三项**：
   - 新增底座字段使旧 13px 测试的宽选择器进入 strict mode；把底座字段移出 `.property-content` 作用域，保留原断言原样通过。
   - GridHelper 与新地面同处 y=0 出现深度争用，网格像素断言不稳定；网格抬升至 y=0.02（初始与重建均设置）。
   - 相机手势现在按计划写入设计源，旧重挂载测试假设每次重置默认相机；断言改为“重挂载先精确恢复上一 pose，再继续拖动产生新帧”，资源清理断言未放宽。
4. **4-worker 并行波动**：完整 E2E 在 4 个软件 WebGL 进程下仅网格像素测试偶发超时；单测与同上下文 4 页面探针均证明开关帧差异显著（839,205 vs 774,605 bytes、SHA256 不同）。探针为临时文件，取证后删除。最终验收沿用 Stage 0 稳定口径 `--workers=3`。
5. **typecheck 修正**：浏览器动态 import 字面量触发 `TS2307`，改为与 interactions 测试相同的运行时路径参数 + 相对类型导入。
6. **lint 修正**：effect 内同步 `setState` 触发 React 规则告警；ready 状态改为运行时创建成功后下一帧标记，并在清理中取消 RAF。
7. **输入复核两轮 TDD**：
   - RED 1：受控 number 输入逐键输入 `15` 时中间值 `1` 被回跳，最终仍为 100。
   - 过渡实现后 RED 2：`key+defaultValue` 在中间值 `15` 合法提交时重建输入并丢焦点，无法继续输入 `150`。
   - GREEN：本地 `NumberField` 草稿态；输入期间保留焦点与草稿文本，仅合法值立即经语义命令提交，blur 后回到设计源显示。非法 `501 / 4 / 0.5` 不提交。

## 最终命令

| 命令 | 退出码 | 实际结果 |
| --- | ---: | --- |
| `npm run test:e2e -- --workers=3` | 0 | 4 个 spec、29/29 通过：layout 14、viewport 5、interactions 7、project-base 3；约 2.5 分钟。 |
| `npm run test:unit` | 0 | 7 个文件、57/57 通过。 |
| `npm run typecheck` | 0 | `tsc -b --pretty false` 无错误。 |
| `npm run check:isolation` | 0 | `Isolation scan passed`。 |
| `npm run build` | 0 | Vite 8.3.8，37 modules transformed，205ms；JS 808.13 kB（gzip 216.86 kB）、CSS 6.52 kB（gzip 2.14 kB），保留 >500 kB chunk 提示。 |
| `npm run lint` | 0 | oxlint 35 files / 116 rules，0 warning / 0 error。 |

4-worker 默认并行在本机软件 WebGL 环境下会对帧取样测试产生偶发争用；`--workers=3` 是 Stage 0 已使用的稳定负载口径，不是断言放宽。

## 行为覆盖

- `createProjectBase`：Sky、HemisphereLight、DirectionalLight、seed 草地 DataTexture 地面；起伏只进 bump，支撑面保持 y=0；site/太阳/seed 更新；阴影与资源释放。
- runtime：ACES tone mapping、sRGB 输出、PCFSoft 阴影；`setCameraGestureListener`、`focusBounds`、`setLayerVisible`、网格尺寸/底座更新与图层组投影。
- store：场地宽深、太阳方位/高度、网格尺寸均走语义命令并按连续输入 coalesce；`toggle-layer` 可撤销/重做；一次 Orbit 拖动产生一条 `set-camera` 命令，undo/redo 恢复 before/after。
- UI：五个受限数值控件；非法输入不提交且不破坏逐键输入；场景抽屉五个图层开关；参考底图初始隐藏；DEV 诊断面在生产构建剔除。
- 既有 WebGL2、resize、OrbitControls、StrictMode 两次重挂载、RAF/observer/canvas 清理测试全部通过。

## 截图与像素检查

`docs/acceptance/stage1/base-default.png` 为最终真实页面流程生成，1440×900。截取视口顶部与地面区域量化：

- 顶部：均值 `(233.05, 236.05, 236.05)`，标准差 `(35.45, 32.20, 37.19)`，极值跨 34–247，非黑且有天空/远景渐变。
- 地面：均值 `(37.87, 64.57, 27.00)`，标准差 `(4.79, 5.53, 3.05)`，极值跨 19–136，绿色主导且非纯色。

生产 `dist/assets/*.js` 中 grep `base-ready|__PARK_EDITOR_DEV__|camera-pose` 零命中，DEV 诊断未进入生产包。project-base 三条测试均断言 console error 为空；本任务不声明硬件性能。
