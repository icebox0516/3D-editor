# Stage 1 Task 3 资产迁移记录

记录日期：2026-11-18。本记录只覆盖按计划复制到新区的旧区源码；未复制 Stage、InstancedAssetPool、旧注册表、旧 LOD 或旧资产聚合类型。

## 来源与许可证

- 来源：同一仓库 worktree 内旧区 `src/`（base commit `b6cd01350d76b04bcd6485cfc8ecbb64db970596`）。
- 许可证：仓库根目录未声明开源许可证；这些文件是本项目自有旧实现，按用户已批准的新版计划复制迁移，仅在 `park-editor/` 内使用，不作为第三方开源代码再分发。
- 依赖版本差异：旧区 `three` 为 0.186，新区为 0.187。已实测并适配 `PCFSoftShadowMap` 移除警告，新区 shadow map 使用 `PCFShadowMap`。

## 复制清单与改造

| 旧区来源 | 新区位置 | 改造 |
| --- | --- | --- |
| `src/core/random.ts` | `src/assets/legacy/core/random.ts` | 原样复制。 |
| `src/domain/assets/shapeFamily.ts` | `src/assets/legacy/shapeFamily.ts` | random import 改为 `./core/random`。 |
| `src/runtime/procedural/tree/herb/herbShapeProfile.ts` | `src/assets/legacy/tree/herb/herbShapeProfile.ts` | 相对依赖保持，仅随目录迁移。 |
| `src/runtime/procedural/tree/broadleaf/broadleafShapeProfile.ts` | `src/assets/legacy/tree/broadleaf/broadleafShapeProfile.ts` | 相对依赖保持，仅随目录迁移。 |
| `src/runtime/procedural/tree/shared/treeGeometryMath.ts` | `src/assets/legacy/tree/shared/treeGeometryMath.ts` | 相对依赖保持，仅随目录迁移。 |
| `src/runtime/procedural/tree/shared/barkEmit.ts` | `src/assets/legacy/tree/shared/barkEmit.ts` | 相对依赖保持，仅随目录迁移。 |
| `src/runtime/procedural/tree/shared/barkRelief.ts` | `src/assets/legacy/tree/shared/barkRelief.ts` | 相对依赖保持，仅随目录迁移。 |
| `src/runtime/procedural/tree/shared/cardEmit.ts` | `src/assets/legacy/tree/shared/cardEmit.ts` | 相对依赖保持，仅随目录迁移。 |
| `src/runtime/procedural/tree/treeFadeDither.ts` | `src/assets/legacy/tree/treeFadeDither.ts` | 相对依赖保持，仅随目录迁移。 |
| `src/runtime/procedural/materials/facilityGlsl.ts` | `src/assets/legacy/materials/facilityGlsl.ts` | 相对依赖保持，仅随目录迁移。 |
| `src/runtime/procedural/tree/miscanthus/miscanthusGeometry.ts` | `src/assets/legacy/tree/miscanthus/miscanthusGeometry.ts` | `ProceduralLevel` 改 `../../../types`；卡域常量改从 `./materialDomains` 导入。 |
| `src/runtime/procedural/tree/miscanthus/miscanthusShapeProfile.ts` | `src/assets/legacy/tree/miscanthus/miscanthusShapeProfile.ts` | 相对依赖保持，仅随目录迁移。 |
| `src/runtime/procedural/tree/miscanthus/miscanthusMaterials.ts` | `src/assets/legacy/tree/miscanthus/miscanthusMaterials.ts` | `ProceduralLevel` 改 `../../../types`；卡域常量改从 `./materialDomains` 导入。 |
| `src/runtime/procedural/tree/zephyranthes/zephyranthesGeometry.ts` | `src/assets/legacy/tree/zephyranthes/zephyranthesGeometry.ts` | `ProceduralLevel` 改 `../../../types`；花卡宽与卡域常量改从 `./materialDomains` 导入。 |
| `src/runtime/procedural/tree/zephyranthes/zephyranthesShapeProfile.ts` | `src/assets/legacy/tree/zephyranthes/zephyranthesShapeProfile.ts` | 相对依赖保持，仅随目录迁移。 |
| `src/runtime/procedural/tree/zephyranthes/zephyranthesMaterials.ts` | `src/assets/legacy/tree/zephyranthes/zephyranthesMaterials.ts` | `ProceduralLevel` 改 `../../../types`；花卡宽与卡域常量改从 `./materialDomains` 导入。 |

新增单源常量文件：

- `src/assets/legacy/tree/miscanthus/materialDomains.ts`
- `src/assets/legacy/tree/zephyranthes/materialDomains.ts`

主线程材质不再 import 几何模块；几何与材质共同消费 `materialDomains.ts`。

## 新区注册面

- `src/assets/types.ts`：窄化 `ProceduralLevel`、资产 id、草本 preset 与几何请求。
- `src/assets/catalog.ts`：三资产展示目录与 `morphSeedOf` 转发。
- `src/assets/geometryData.ts`：`BufferGeometry ↔ GeometryData` 双向转换，index 统一 `Uint32Array`。
- `src/assets/geometryRegistry.ts`：两草本资产的确定性几何入口，非 slot-0 seed 按 `morphSeedOf` 路由。
- `src/assets/materialRegistry.ts`：植物 descriptor → `[scape, canopy] + canopyDepth` 三件套。
- `src/assets/materialClock.ts`：主线程 `uTime` 注册、注销与统一更新。

## 验证口径

最终命令均在当前代码实测：

| 命令 | 退出码 | 结果 |
| --- | ---: | --- |
| `npm run test:unit` | 0 | 8 个测试文件、65/65；新增 `herbAssets.test.ts` 8 条。 |
| `npm run test:e2e -- --workers=3` | 0 | 5 个 spec、30/30；新增 `herb-shaders.spec.ts` 1 条真实 WebGL2 编译/渲染用例。 |
| `npm run typecheck` | 0 | 无诊断。 |
| `npm run check:isolation` | 0 | `Isolation scan passed`。 |
| `npm run build` | 0 | 37 modules transformed，210ms；新资产库尚未接入应用入口，当前应用包尺寸保持 808.13 kB。 |
| `npm run lint` | 0 | 61 files / 116 rules，0 warning / 0 error。 |

- `tests/unit/herbAssets.test.ts`：8/8，覆盖目录、8 槽确定性/贴地/双组/尺寸域、slot-3 路由、default/foliage 差异、几何双向转换、材质 cache key 与 `uTime`。
- `tests/e2e/herb-shaders.spec.ts`：1/1，真实 Chromium WebGL2 中两物种 × default/foliage × mid 的主材质与阴影深度均渲染；四组 `gl.getError()` 均为 0；console error/pageerror 为 0，仅允许并记录 `gl.getError()` 在软件驱动上的 `GPU stall due to ReadPixels` 性能 warning。
- 本记录不声明生成性能；生成耗时归后续花坛与全链路任务实测。
