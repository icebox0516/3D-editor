# 新版园区快速编辑器三维引擎选型研究

- 研究日期：2026-11-17
- 范围：Three.js 与 Babylon.js 主候选；PlayCanvas 仅作是否进入最终候选的筛选
- 证据口径：官方文档、官方 GitHub 源码与许可证、官方 npm registry；未采用二手 benchmark 或营销性能结论
- 版本快照：`three@0.187.0`（r187）、`@babylonjs/core@9.37.0`、`playcanvas@2.24.1`
- 研究边界：本文是选型建议，不是产品规格批准、架构定稿或性能验收；未执行 spike，未安装依赖，未运行旧产品代码
- 最终裁定：2026-11-17 用户已选择 **Three.js＋WebGL2 首版基线**，见根目录 `DECISIONS.md` 的 N005。下文“Babylon.js 第一顺位验证候选”是调研初稿建议，保留用于记录反方证据与改选条件，不是现行架构决策。

## 0. 结论先行

### 推荐

1. **将 Babylon.js 作为第一顺位验证候选，将 Three.js 作为必须同场景对照的强备选；这不是直接批准 Babylon.js 进入生产。** Babylon 的 `GizmoManager`、`PickingInfo.thinInstanceIndex`、thin instance 自定义属性、场景检查工具和序列化设施，可能减少编辑器交互与调试胶水代码。优势是集成度，代价是更大的 API/模块体系、side-effect import 管理、双后端 shader 复杂度，以及 thin instance 的静态适用域和变换限制。
2. **Three.js 不是“降级方案”。** 其 `BufferGeometry`、GLSL `ShaderMaterial`、`InstancedMesh`/`InstancedBufferAttribute`、`Raycaster` 和 addon `TransformControls` 提供了直接、可组合的底层路径。若 Babylon 在快照保真、包体、启动、shader 维护或逐实例编辑上未通过同场景验证，应改选 Three.js；不能用“功能数量”替代验证。
3. **PlayCanvas 保留为可信储备候选，本轮不扩展成第三个完整主选。** 这是研究范围与证据深度决定，不是能力排除：官方资料已确认引擎级 transform gizmo、WebGL2 硬件实例化、自定义实例格式及 GLSL/WGSL 路径。若两个主候选均未过门槛，或其同场景验证显示明显更低的交互/实例数据成本，应升级为第三个完整 spike。
4. **首版建议以 WebGL2 为兼容基线，WebGPU 为可选验证路径。** 这是基于三者共同能力和自定义 shader 成本的工程推断，不是已经批准的技术决策，也不是浏览器覆盖率或性能实测结论。
5. **产品项目格式、渲染快照和独立 viewer 源码项目必须始终分开。** 任一引擎的场景序列化都不能替代可继续编辑的设计源，也不能替代可二次开发的 viewer 源码交付。viewer 打开快照时不得运行生成器；新版与旧区严格隔离是不可降级的验收门槛。

### 置信度

- **API、发布形态和许可证事实：高。** 关键结论有官方一手来源。
- **“Babylon 可能减少编辑器胶水代码”的适配判断：中。** 这是从产品需求与 API 组合得出的推断，尚无本产品实现成本数据。
- **性能、包体、冷启动、完整快照 round-trip、逐实例交互和隔离 viewer 导出：未验证。** 本文不提供达成性结论。

### 必须先过门的反方意见

- Babylon thin instances 官方更适合大量、静态、不常变化的对象，而本产品又要求逐对象编辑；**不能据此直接认定它适合高频增删的编辑场景**。合理候选是分区域/类别的静态实例块加编辑时代理节点，但收益与成本必须实测。
- Three.js 的 `TransformControls` 和 Babylon 的 `GizmoManager` 都附着在对象/节点上，**不等于原生完成逐实例 gizmo**。两者都需要命中索引、稳定业务 ID、代理变换、矩阵回写、撤销和设计源同步。
- 如果首版必须同时维护 WebGL2 与 WebGPU，自定义 shader 可能显著抬高三者成本；尤其不能把现有 GLSL 当成自动、零成本跨后端资产。

---

## 1. 产品约束与评价标准

### 1.1 不可降级约束

| 约束 | 对选型的含义 |
|---|---|
| 从空白绘制轮廓、路径 | 引擎只是几何与交互承载层；轮廓、拓扑和业务约束必须进入产品设计源 |
| 草地、花坛、水面、广场、停车场、道路、围墙、绿篱，按类别与预设生成 | 需要可编程 buffer geometry、实例属性、材质和稳定的类别/预设 ID |
| 大量程序化几何、自定义 shader、实例化 | 需同时验证主画面、阴影/depth、picking、bounds、资源释放，而不只是“能画出来” |
| 道路与交叉口整体重算 | 属于编辑器生成域；生成器应输出引擎无关中间表示，不应散落在引擎场景对象回调中 |
| 移动、旋转、缩放 gizmo | 需覆盖普通对象和逐实例代理、local/world、snap、撤销、业务 ID 回写 |
| 保存后继续编辑 | 必须保存设计语义和版本迁移，不能只保存最终 mesh/scene |
| 导出独立三维查看器源码项目 | 交付源码、资产、锁文件、构建配置、许可与验证；不是下载一个引擎场景 JSON |
| viewer 打开快照不得重跑生成器 | viewer 只消费冻结几何、实例 buffer、材质和资源；生成器不应进入其运行路径 |
| 新旧区严格隔离 | 最终须在临时排除旧区的环境中独立完成开发、运行、测试、构建和导出 |

**明确排除的选型理由：**旧区曾使用 Three.js 不构成新版选择 Three.js 的依据，也不构成排除它的依据。

### 1.2 评价标准

采用“硬门槛 + 同场景比较”，不在数据缺失时制造总分。

1. **硬门槛**：设计源可继续编辑；快照保真；viewer 不执行生成器；旧区隔离；自定义渲染正确；实例 picking/gizmo 正确；许可交付可接受。
2. **渲染表达力**：程序化网格、顶点/实例属性、自定义 shader、阴影与透明材质的一致性及维护成本。
3. **编辑集成成本**：选择、实例索引、代理 gizmo、道路重算后的局部更新、撤销和资源生命周期。
4. **viewer 二次开发成本**：公开 API 的稳定性、按需引入、调试工具、类型体验、源码项目独立性。
5. **交付成本**：同功能 production bundle、资产量、冷启动、shader 编译、依赖和许可证/NOTICE。
6. **运行目标**：固定设备上的帧时间、稳定性、内存与交互延迟；实例数本身不是性能结论。

### 1.3 性能目标仅为待实测目标

- 冻结混合场景、固定软硬件、固定浏览器、实际绘图缓冲 1920×1080、预热后连续测量 60 秒。
- 2 万实例、核显、目标 30fps。
- 10 万实例、独显、目标 30fps。

以上**均未达成、均未测量**。还需记录 p50/p95/p99 帧时间、超过 33.3ms 的帧、draw calls、三角形、透明 overdraw、阴影、CPU 更新、picking 和可用内存指标；不能只报告平均 FPS。

---

## 2. 候选总览

> “已验证”仅指官方资料证明 API/声明存在，不代表本产品场景已通过。

| 维度 | Three.js | Babylon.js | PlayCanvas（筛选） |
|---|---|---|---|
| 当前核实版本 | `three@0.187.0`，npm 时间 2026-10-30 | `@babylonjs/core@9.37.0`，npm 时间 2026-11-16 | `playcanvas@2.24.1`，npm 时间 2026-11-12 |
| 维护状态可证范围 | 近期有正式发布；长期维护质量未知 | 近期有正式发布；长期维护质量未知 | 近期有正式发布；长期维护质量未知 |
| 许可证 | MIT | Apache-2.0；另有 NOTICE | MIT |
| TypeScript | 当前声明由外部 `@types/three` 提供 | core 包含 `index.d.ts` | 包包含 `build/playcanvas.d.ts` |
| WebGL2 | `WebGLRenderer` 使用 WebGL2 | 支持 | 支持；硬件实例化文档以 WebGL2 为最低要求 |
| WebGPU | `WebGPURenderer`，可回退 WebGL2 | `WebGPUEngine`，异步初始化，可回退 | 官方产品页声明支持及 WebGL2 fallback |
| 程序化网格 | `BufferGeometry` | `Mesh` + `VertexData` | 本轮未展开到同等深度 |
| 自定义 shader | WebGL GLSL；跨后端重点为 TSL | GLSL/WGSL `ShaderMaterial`；WebGPU 下 GLSL 有转换成本 | 官方实例化示例给出 GLSL/WGSL 两条路径 |
| 大量实例 | `InstancedMesh`、实例 attributes | 普通实例与 thin instances；后者无逐实例对象 | 实例 `VertexBuffer`，支持自定义紧凑格式 |
| 实例 picking | `Intersection.instanceId` | `PickingInfo.thinInstanceIndex` | **未闭合确切实例索引路径** |
| gizmo | addon `TransformControls` | `GizmoManager` | 引擎 `Translate/Rotate/ScaleGizmo` |
| 引擎对象序列化 | `Object3D.toJSON` / `ObjectLoader` | `SceneSerializer` 等 | Editor Templates 不能证明任意运行时快照能力 |
| 按需引入 | ESM 与 addons exports；最终效果待构建实测 | 细路径导入；需显式管理 side effects | 官方声明 tree-shakable；最终效果待构建实测 |
| 当前适配定位 | 强备选，底层路径直接、控制面清晰 | 第一顺位验证候选，编辑器设施集成度较高 | 储备候选，不因“缺 gizmo/实例化”而排除 |

近期发布日期只证明有近期发布，**不能单独证明长期维护质量、升级稳定性或社区支持质量**。

---

## 3. 九组关键问题与证据

## 3.1 维护、许可证、TypeScript 与发布形态

### Three.js

**已验证事实**

- npm registry 的 latest 为 `0.187.0`，发布时间为 `2026-10-30T08:09:24.504Z`；包声明 MIT。包字段包括 `main=./build/three.cjs`、`module=./build/three.module.js`，exports 覆盖 `.`、`./tsl`、`./webgpu`、`./addons`、`./addons/*`。[npm package metadata](https://registry.npmjs.org/three/latest)
- r187 官方许可证为 MIT。[three r187 LICENSE](https://raw.githubusercontent.com/mrdoob/three.js/r187/LICENSE)
- r187 README 给出 ESM 基本用法，并提供 Examples、Docs、Manual、Wiki、Migration、Forum、Discord 等入口。[three r187 README](https://raw.githubusercontent.com/mrdoob/three.js/r187/README.md)
- three 包本身未声明 `types`/`typings`，但这不等于“不支持 TypeScript”。当前 `@types/three@0.187.0` 声明 `types=index.d.ts`，来源为 DefinitelyTyped，metadata 声明 `typeScriptVersion=5.6`；latest endpoint 未返回可用于本文的发布日期，故不补写。[@types/three registry](https://registry.npmjs.org/@types%2fthree/latest)

**合理推断与代价**

- 外部类型包是额外的版本对齐面；应在 spike 中锁定 three、addons 与 `@types/three` 组合并运行严格类型检查。不能预先断言一定出现类型滞后。
- MIT 便于源码 viewer 再分发，但仍需保留版权和许可证文本，并审查全部传递依赖。

### Babylon.js

**已验证事实**

- npm latest 为 `9.37.0`，发布时间为 `2026-11-16T14:26:17.540Z`；`main/module=index.js`，`types=index.d.ts`。[@babylonjs/core registry](https://registry.npmjs.org/@babylonjs%2fcore/latest)
- 官方支持 `@babylonjs` ES6 npm packages，包包含 JavaScript 与 TypeScript declaration。[Babylon ES6/tree-shaking 文档](https://doc.babylonjs.com/setup/frameworkPackages/es6Support/)
- 许可证为 Apache License 2.0。再分发需关注许可证副本、修改标注、相关通知保留，以及 NOTICE、专利和商标条款。[Babylon license.md](https://github.com/BabylonJS/Babylon.js/blob/master/license.md)
- 官方 `NOTICE.md` 当前正文为 `Babylon.js` 与 `Copyright 2023 The Babylon.js team`。[Babylon NOTICE.md](https://github.com/BabylonJS/Babylon.js/blob/master/NOTICE.md)

**合理推断与代价**

- 内建声明减少了 Three 式外部类型包对齐面，但 Babylon 的模块增强和 side-effect-only imports 会影响 IDE 可见性与运行时行为，类型“能显示”不等于功能已被打包。
- Apache-2.0 与 NOTICE 不是否决项，但独立 viewer 的源码和依赖再分发清单必须包含许可证/NOTICE 审核。本文不是法律意见。

### PlayCanvas

**已验证事实**

- npm latest 为 `2.24.1`，发布时间为 `2026-11-12T12:03:46.851Z`；包声明 MIT，`main=build/playcanvas.js`、`module=build/playcanvas/src/index.js`、`types=build/playcanvas.d.ts`，exports 含 default、development、production、profiler、debug 等条件。[playcanvas registry](https://registry.npmjs.org/playcanvas/latest)
- 官方仓库许可证为 MIT。[PlayCanvas LICENSE](https://raw.githubusercontent.com/playcanvas/engine/main/LICENSE)
- 官方产品页明确列出 TypeScript definitions、npm+ESM、tree-shakable、WebGL2/WebGPU 和 shader 定制能力；“world’s most advanced”“lightweight/fast”等营销词不作为本报告证据。[PlayCanvas Engine 产品页](https://playcanvas.com/products/engine)
- 本轮读取的引擎 API 页面标注 v2.24.0，与 npm 2.24.1 不同；引用 API 时保留这个版本差异。[PlayCanvas Gizmo API](https://api.playcanvas.com/engine/classes/Gizmo.html)

## 3.2 WebGL2、WebGPU、兼容边界与首版基线

### Three.js

- `WebGLRenderer` 使用 WebGL2，自 r163 起不再支持 WebGL1。[WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html)
- `WebGPURenderer` 默认优先 WebGPU，不可用时回退 WebGL2；`forceWebGL` 可强制 WebGL2。[WebGPURenderer](https://threejs.org/docs/pages/WebGPURenderer.html)
- 回退 renderer 不等于材质自动等价：`ShaderMaterial` 官方限定与 `WebGLRenderer` 一起使用，不能假定 GLSL 直接进入 WebGPU 路径。[ShaderMaterial](https://threejs.org/docs/pages/ShaderMaterial.html)
- TSL 是 JavaScript 的 node-based shader abstraction，目标是 renderer-agnostic、可组合、可维护；官方说明可分别生成面向 WebGPU 的 WGSL 与面向 WebGL2 的 GLSL。Wiki 当前页编辑于 2026-06-24，不是 r187 标签文档，故版本对齐仍需 spike。[Three.js Shading Language Wiki](https://github.com/mrdoob/three.js/wiki/Three.js-Shading-Language)

### Babylon.js

- `WebGPUEngine` 需要 `await engine.initAsync()`；官方同时给出支持检测与 WebGL 回退方式，并称 WebGL 与 WebGPU 会在可预见未来并行维护。[WebGPU 支持](https://doc.babylonjs.com/setup/support/webGPU/) / [WebGPU breaking changes](https://doc.babylonjs.com/setup/support/webGPU/webGPUBreakingChanges/)
- 核心 shader 已主要使用 WGSL，同时继续维护 GLSL 兼容性。WebGPU 下写 GLSL 时，Babylon 会检测并通过内部工具转换到 WGSL；这需要转换时间和 WASM 转换库下载，官方建议直接用 WGSL 降低启动和下载成本。[WebGPU 支持](https://doc.babylonjs.com/setup/support/webGPU/)
- WGSL `ShaderMaterial` 需要显式 shader language、WGSL store 和 Babylon include/输入输出约定；instancing、morph、bones 等也需相应 includes。WGSL 与 GLSL 的 NDC z 范围不同。[Babylon WGSL](https://doc.babylonjs.com/setup/support/webGPU/webGPUWGSL/)
- 官方状态页仍列出点大小、WebGPU-XR、triangle fan/line loop 等缺口，并记录部分 GPU timing 的浏览器限制；这些不等于本产品受阻，但说明“WebGPU 完成”不能理解为所有能力无差别。[WebGPU status](https://doc.babylonjs.com/setup/support/webGPU/webGPUStatus/)
- WebGPU 纹理读取为异步；这会影响序列化、截图和测试工具链。[WebGPU breaking changes](https://doc.babylonjs.com/setup/support/webGPU/webGPUBreakingChanges/)

### PlayCanvas

- 官方产品页声明 WebGL2、WebGPU 和自动 WebGL2 fallback；硬件实例化文档把 WebGL2 列为最低要求。[Engine 产品页](https://playcanvas.com/products/engine) / [Hardware Instancing](https://developer.playcanvas.com/user-manual/graphics/advanced-rendering/hardware-instancing/)
- 自定义实例格式的官方示例分别给出 GLSL 与 WGSL shader chunk，说明自定义渲染跨后端需要显式处理，不能把引擎回退理解为 shader 自动复用。[Hardware Instancing](https://developer.playcanvas.com/user-manual/graphics/advanced-rendering/hardware-instancing/)

### 基线判断

**合理推断：**首版以 WebGL2 为主基线，可用一套冻结场景先闭合所有功能；WebGPU 作为同一快照的可选后端另行验收。理由是三者都有 WebGL2 路径，且可避免把双后端 shader 迁移与产品架构验证混为第一阶段的单一风险。

**反例与改选条件：**若目标设备矩阵已明确只支持/优先 WebGPU，或实测 WebGPU 在目标场景有决定性优势，则可调整基线；在此之前没有设备覆盖数据支持该决定。

## 3.3 程序化网格、顶点属性、自定义 shader 与维护成本

### Three.js

**已验证事实**

- `BufferGeometry` 支持 position/normal/color/UV/custom attributes、index、groups、bounds 和 dispose；groups 会分别产生 draw calls，因此材质/组拆分属于性能设计而非纯组织问题。[BufferGeometry](https://threejs.org/docs/pages/BufferGeometry.html)
- `ShaderMaterial` 提供 WebGL GLSL 自定义材质路径。[ShaderMaterial](https://threejs.org/docs/pages/ShaderMaterial.html)
- TSL 支持 JS/TS、模块 import/export、attribute、uniform、varying、position/color nodes 以及 buffer 形式；其 node 构建含 setup、analyze、generate，并有 frame/render call/object draw 更新机制。[TSL Wiki](https://github.com/mrdoob/three.js/wiki/Three.js-Shading-Language)
- WebGL 下若在 vertex shader 修改位置，正确阴影需要相应 custom depth material；点光源另有 custom distance material。[Object3D](https://threejs.org/docs/pages/Object3D.html)

**判断**

- 优点：WebGL2 首版中，buffer、GLSL、实例属性和 addon 的边界直接，产品可保留较薄适配层。
- 代价：若选择双后端，需在“迁移到 TSL”与“维护不同后端实现”之间做明确决策；现有 GLSL 不应被记作自动跨后端复用。TSL 本身也是 Three 特定抽象，会增加引擎锁定。

### Babylon.js

**已验证事实**

- `VertexData` 可设置 positions、indices、normals、colors、uvs 并 `applyToMesh`；`VertexData.ComputeNormals` 可计算法线，顶点颜色为 RGBA。[Create Custom Meshes From Scratch](https://doc.babylonjs.com/features/featuresDeepDive/mesh/creation/custom/custom/)
- `ShaderMaterial` 可从 shader store、script、源码字符串或外部 `.vertex.fx/.fragment.fx` 获取 shader；options 可声明 attributes、uniforms、samplers、defines、alpha blending/testing。使用的 attribute、texture sampler 和其余 uniform 必须按类别声明。[ShaderMaterial](https://doc.babylonjs.com/features/featuresDeepDive/materials/shaders/shaderMaterial/)
- WebGPU 对自定义 attribute 声明更严格；WebGL 中省略声明偶然工作不是受支持行为，WebGPU 必须显式声明且不能重复。[WebGPU breaking changes](https://doc.babylonjs.com/setup/support/webGPU/webGPUBreakingChanges/)
- `CustomMaterial`/`PBRCustomMaterial` 的某些注入路径为保持兼容仍要求 GLSL，因此“核心转 WGSL”不表示所有扩展路径只需 WGSL。[WebGPU 支持](https://doc.babylonjs.com/setup/support/webGPU/)
- WebGPU 还存在纹理数组 varying index、sampler 传参、未使用 sampler 绑定等差异，应进入 shader 反例测试。[WebGPU breaking changes](https://doc.babylonjs.com/setup/support/webGPU/webGPUBreakingChanges/)

**未知项**

- 本轮已确认标准 `VertexData` 路径和 shader 自定义属性声明，但未从官方 TypeDoc 完整提取 `Mesh#setVerticesData` 的 arbitrary kind、updatable、stride 全部语义；不得把该细节写成已闭合。spike 应以固定版本源码/声明复核自定义 vertex kind 与动态更新。
- 自定义 ShaderMaterial 的 shadow/depth、序列化和外部资源完整 round-trip 尚未由产品场景证明。

**判断**

- 优点：标准网格创建、实例自定义属性和完整材质/调试设施集中在同一引擎。
- 代价：shader 后端、include、模块 side effects 和对象序列化规则较多；需要在 adapter 内集中管理，避免引擎细节扩散到道路和预设生成器。

### PlayCanvas

- 官方硬件实例化文档证明自定义实例格式需配合自定义 shader/chunk，并提供 GLSL/WGSL 示例。[Hardware Instancing](https://developer.playcanvas.com/user-manual/graphics/advanced-rendering/hardware-instancing/)
- 本轮未对其任意程序化网格、shadow/depth 和序列化做与主候选同等深度的核实，因此不据此作完整优劣排名。

### 跨候选维护原则

**合理推断：**生成器输出引擎无关的几何/实例中间表示（typed arrays、attribute schema、材质语义、资源 URI、稳定 ID），Three/Babylon adapter 各自消费。不要让道路拓扑或预设规则直接依赖 TSL、Babylon includes 或引擎 scene 对象。

## 3.4 实例化、picking/射线与 gizmo

### Three.js

- `InstancedMesh` 面向共享 geometry/material、不同 world transforms 的大量对象；修改矩阵或颜色后需设置相应 attribute 的 `needsUpdate`，修改后还需处理 bounds。[InstancedMesh](https://threejs.org/docs/pages/InstancedMesh.html)
- `InstancedBufferAttribute` 支持逐实例 buffer；`meshPerAttribute=1` 表示每实例一个值，2 表示连续两个实例共享一个值，以此类推。[InstancedBufferAttribute](https://threejs.org/docs/pages/InstancedBufferAttribute.html)
- `Raycaster` 用于 mouse picking，结果按距离排序；Intersection 的 `instanceId`、`batchId` 分别对应 InstancedMesh/BatchedMesh 命中索引。[Raycaster](https://threejs.org/docs/pages/Raycaster.html)
- `TransformControls` 是显式导入的 addon，支持 translate/rotate/scale、world/local、snap、attach/detach 与 objectChange 等事件。[TransformControls](https://threejs.org/docs/pages/TransformControls.html)

**产品缺口：**`TransformControls` 操作 Object3D，不是逐实例编辑器。需要以 `instanceId` 查稳定业务 ID，建立临时代理对象，将代理变换分解/合成为实例矩阵，再更新 attribute、bounds、撤销栈和设计源。

### Babylon.js

- 自 v4.2 起 thin instances 是 mesh 功能。普通 `InstancedMesh` 每实例仍是对象；thin instances 不创建逐实例对象，减少大量实例的 JavaScript 遍历开销。[Thin Instances](https://doc.babylonjs.com/features/featuresDeepDive/mesh/copies/thinInstances/)
- 代价是 mesh 可见时全部 thin instances 一起绘制，否则全部不绘制；添加/删除比常规实例更昂贵。官方建议用于大量、静态、不常变化的实例。按区域/类别分块以恢复剔除粒度是合理架构推断，不是官方性能保证。
- thin instance 由打包矩阵表示，支持索引更新、批量 refresh、显式 bounds 同步；直接设置预构建 matrix/color `Float32Array` 与注册自定义实例属性均有官方路径。计划更新 buffer 时，`thinInstanceSetBuffer` 的 `static` 参数必须设为 `false`，直接修改后需调用 `thinInstanceBufferUpdated`。[Thin Instances](https://doc.babylonjs.com/features/featuresDeepDive/mesh/copies/thinInstances/)
- 官方明确支持 collisions、picking、rendering 和 shadows；碰撞先使用覆盖全部 thin instances 的单一 bounding info，不是逐实例碰撞包围盒。`PickingInfo.thinInstanceIndex: number` 给出命中实例索引。[Thin Instances](https://doc.babylonjs.com/features/featuresDeepDive/mesh/copies/thinInstances/) / [PickingInfo](https://doc.babylonjs.com/typedoc/classes/BABYLON.PickingInfo)
- 混合正、负 determinant 矩阵不能正确渲染；需要正、负缩放时须拆成两个 mesh 并设置正确 sideOrientation。允许负缩放的产品必须处理此反例。[Thin Instances](https://doc.babylonjs.com/features/featuresDeepDive/mesh/copies/thinInstances/)
- cloned mesh 创建 thin instances 前需确保 geometry unique；改变矩阵 buffer 布局/顺序时，motion blur 还可能要求 previousMatrix buffer。[Thin Instances](https://doc.babylonjs.com/features/featuresDeepDive/mesh/copies/thinInstances/)
- `GizmoManager` 可分别启用 position、rotation、scale、bounding box gizmos，附着于 mesh、bone 或 transform node，可限制 attachableMeshes 并观察 drag 事件。[GizmoManager](https://doc.babylonjs.com/typedoc/classes/BABYLON.GizmoManager)
- 默认局部方向；`updateGizmoRotationToMatchAttachedMesh=false` 可改世界方向，但 scale gizmo 不支持该切换。独立 `UtilityLayerRenderer` 有额外开销，应复用。[GizmoManager](https://doc.babylonjs.com/typedoc/classes/BABYLON.GizmoManager)

**产品缺口：**字段存在不等于 2 万/10 万实例下的 picking 正确性、延迟和 ID 稳定性已验证。逐 thin instance gizmo 仍需代理 transform node 和矩阵回写；频繁增删不能默认使用 thin instances 而无需对照普通实例/分块重建。

### PlayCanvas

- 引擎 API 已有 `Gizmo` 基类，作用于传入的 `GraphNode`，支持 attach/detach、独立 Layer、coordSpace、pointer 和 transform events。[Gizmo API](https://api.playcanvas.com/engine/classes/Gizmo.html)
- `TransformGizmo` 是 `TranslateGizmo`、`RotateGizmo`、`ScaleGizmo` 的基类，提供轴/平面/中心 shapes、snap、dragMode、theme 与 transform:start/move/end 等事件。[TransformGizmo API](https://api.playcanvas.com/engine/classes/TransformGizmo.html)
- 默认 Mat4 per-instance 格式通过默认 instancing `VertexFormat`、`VertexBuffer` 和 `meshInst.setInstancing` 使用；动态实例可用 dynamic buffer 和 `setData`。[Hardware Instancing](https://developer.playcanvas.com/user-manual/graphics/advanced-rendering/hardware-instancing/)
- 官方自定义格式示例以 position 3 floats + uniform scale 1 float，将默认 64 bytes/实例降为 16 bytes/实例；这是官方示例的格式内存账，**不是本产品帧率或最终内存实测**。
- 官方说明所有实例都会提交给 GPU，不进行 camera frustum culling；按区域/类别拆分是合理优化方向，实际收益待实测。[Hardware Instancing](https://developer.playcanvas.com/user-manual/graphics/advanced-rendering/hardware-instancing/)

**未知项：**实例 picking 的确切索引 API、逐实例代理交互和大规模动态更新表现未闭合，故本轮不把它提升为主推荐。

## 3.5 场景序列化、项目保存、双路径与 viewer 源码导出

### 引擎能力不等于产品格式

**Three.js 已验证事实**

- `Object3D.toJSON()` 与 `ObjectLoader.parseAsync()` 是引擎对象/场景序列化路径。[Object3D](https://threejs.org/docs/pages/Object3D.html) / [ObjectLoader](https://threejs.org/docs/pages/ObjectLoader.html)
- r187 `Object3D.toJSON` 源码明确为 InstancedMesh 写入 `count`、`instanceMatrix`，有 `instanceColor` 时也写入；这证明这些实例字段有序列化路径，不证明业务 ID、自定义实例属性、自定义 shader 回调和所有外部资源都能无损恢复。[r187 Object3D 源码](https://raw.githubusercontent.com/mrdoob/three.js/r187/src/core/Object3D.js)

**Babylon 已验证事实**

- `SceneSerializer.Serialize(scene)`、`SerializeAsync(scene)`、`SerializeMesh(...)` 返回 JSON-compatible object；几何、mesh、material、camera、light、transform node 走各自序列化路径。[SceneSerializer TypeDoc](https://doc.babylonjs.com/typedoc/classes/BABYLON.SceneSerializer) / [9.37.0 源码](https://raw.githubusercontent.com/BabylonJS/Babylon.js/9.37.0/packages/dev/core/src/Misc/sceneSerializer.ts)
- WebGPU 等不支持同步 texture read 的引擎上，启用 `Texture.ForceSerializeBuffers` 时，同步 `Serialize()` 可能无法取得正确 base64 纹理，应使用 `SerializeAsync()`。[9.37.0 SceneSerializer 源码](https://raw.githubusercontent.com/BabylonJS/Babylon.js/9.37.0/packages/dev/core/src/Misc/sceneSerializer.ts)
- 这些机制不证明所有自定义 ShaderMaterial、thin instance buffer/custom attributes 和外部资源都能无损 round-trip。
- 当前 `SceneLoader` TypeDoc 将 class 标为 deprecated，官方建议优先 module-level functions，以利于 tree shaking、传 plugin options，并承接后续 scene-loading 改进；新版不应把旧 `SceneLoader.LoadAsync` 当作首选架构。[SceneLoader TypeDoc](https://doc.babylonjs.com/typedoc/classes/BABYLON.SceneLoader)

**PlayCanvas 已验证事实与边界**

- Editor Templates 可保存 Entity hierarchy and data 并在运行时 instantiate；这是编辑器资产/实体层级机制，不证明自定义 mesh、instancing buffer、ShaderMaterial 的快照恢复，也不等于本产品项目格式。[PlayCanvas Editor Templates](https://developer.playcanvas.com/user-manual/editor/templates/)

### 产品必须采用的两条显式路径

| 路径 | 内容 | 允许的执行 |
|---|---|---|
| **设计源路径** | 轮廓、路径、类别、预设参数、道路拓扑、对象变换、稳定业务 ID、schema 版本、迁移信息、资源语义引用 | 编辑器读取设计源，可运行生成器；道路/交叉口变更可整体重算；保存后仍可继续编辑 |
| **渲染快照路径** | 冻结几何、实例矩阵/自定义数据、材质与 shader 描述、纹理、灯光、相机、快照版本、资源清单与校验信息 | viewer 只反序列化/上传快照并渲染；不得调用生成器，不得隐式请求生成服务 |

**架构推断：**设计源可以生成快照，快照不应反向充当唯一设计源。若需要“从快照恢复可编辑项目”，必须有另外保真的设计语义，不能从三角化道路反推原始路径并宣称无损。

### 独立 viewer 源码项目

交付物应是独立源码根目录，至少包含：

- viewer 源码、快照 schema/loader、材质实现、静态资产和资源清单；
- 独立 package manifest、依赖锁文件、构建与测试配置；
- 使用说明、支持的后端/浏览器、版本与迁移说明；
- 引擎及传递依赖的 LICENSE、适用的 NOTICE 和第三方资产许可；
- 不依赖旧区源码、配置、测试、脚本、路径别名、URL 或资源引用。

**最终验证假设，当前未实测：**在临时排除旧区的干净副本/目录中，viewer 仍能独立安装、构建、测试、运行、打开快照、完成一次二次开发修改并重新导出。还需检查静态与动态 import、构建 alias、资源 URL、环境配置和导出包；只看仓库 import 文本不足以证明运行时隔离。

## 3.6 包体、tree-shaking、按需引入与 viewer 二次开发

### 已验证事实

- Three 提供 ESM、webgpu/tsl 和 addons exports；本轮没有取得可闭合当前安装、addons tree-shaking 全部细节的官方安装指南，也没有 r187 官方 production bundle 数字。不能由 exports 推导最终包体。[three npm metadata](https://registry.npmjs.org/three/latest) / [r187 README](https://raw.githubusercontent.com/mrdoob/three.js/r187/README.md)
- Babylon 官方明确建议细路径导入以获得 tree-shaking；从 index barrel 导入会跟随副作用依赖，`Legacy/legacy.js` 整体引入会包含整个库。部分 meshBuilder、反序列化和 scene 功能依赖 side-effect-only import。[Babylon ES6/tree-shaking](https://doc.babylonjs.com/setup/frameworkPackages/es6Support/)
- Babylon 文档中的“约 700Kb vs 2.3Mb”是旧示例，缺少本次版本、功能集和压缩口径，**不作为当前包体比较数字**。[Babylon ES6/tree-shaking](https://doc.babylonjs.com/setup/frameworkPackages/es6Support/)
- PlayCanvas 官方产品页声明 tree-shakable；该声明仍不给出本产品 viewer 的同功能包体。[Engine 产品页](https://playcanvas.com/products/engine)

### 测量原则

- npm `unpackedSize` 不是浏览器 bundle；tree-shaking 能力也不是最终包体。
- editor 与 viewer 分开测量；WebGL2 与 WebGPU 分开测量；调试器、Inspector、Playground 等不得混入生产 viewer 基线。
- 同一功能、同一压缩与 sourcemap 设置下记录 JS/CSS/WASM/worker 的 raw、gzip、brotli，纹理/几何等资产单列。
- 同时记录冷启动、快照解析、shader 编译/WASM 转换、首个可交互帧；只比较下载字节会漏掉 Babylon GLSL→WGSL 转换等成本。
- 所有数字当前均为**待实测**，本文不给出“Three 必然更小”或“PlayCanvas 必然更轻”的结论。

### 二次开发判断

- **Three.js 推断优势：**较薄的场景/材质组合和 addon 边界可能便于接收方理解定制 viewer；代价是更多产品自有代码需要文档化与维护。
- **Babylon 推断优势：**完整 API、类型和调试工具可能减少功能拼接；代价是接收方需理解模块导入、side effects、引擎序列化与后端差异。
- **PlayCanvas：**证据深度不足，须在升级候选后用同一“修改材质、增加快照字段、重建导出”的任务比较。

## 3.7 生态、文档、调试、学习维护成本与锁定风险

### 已验证事实

- Three 官方 README 提供 Examples、Docs、Manual、Wiki、Migration、Forum、Discord 入口。[r187 README](https://raw.githubusercontent.com/mrdoob/three.js/r187/README.md)
- Babylon 官方文档推荐 Spector.js 调试 shader，并提供 Playground、Inspector、Node Material Editor 等工具入口。Inspector 可显示场景层级、属性网格并动态修改对象属性；ES6 集成使用 `@babylonjs/inspector`。[ShaderMaterial](https://doc.babylonjs.com/features/featuresDeepDive/materials/shaders/shaderMaterial/) / [Inspector V1（legacy 页面）](https://doc.babylonjs.com/legacy/inspector/) / [ES6 Inspector 集成](https://doc.babylonjs.com/setup/frameworkPackages/es6Support/)
- Babylon 原 Inspector 文档 URL 已重定向到 `/legacy/inspector/`。因此这里只把 V1 的功能存在作为事实，**最新 Inspector 集成路径和版本组合仍需 spike 复核**。
- PlayCanvas 有引擎 API、Editor 和开发者文档；其引擎级 gizmo 已由 API 页面直接证明，而不是只能依赖 Editor。

### 判断与风险

| 风险 | Three.js | Babylon.js | 缓解 |
|---|---|---|---|
| API/模块学习面 | 核心较直接，但 addon、WebGPU/TSL 路线需选择 | 功能广，模块增强与 side-effect imports 增加心智负担 | 只通过新版 adapter 暴露白名单 API |
| 类型维护 | 外部 `@types/three` 版本对齐 | 内建声明，但模块增强导入影响运行时 | 固定版本组合，严格 typecheck + 运行时 smoke |
| shader 锁定 | GLSL 与 TSL 都是需维护的引擎路径 | GLSL/WGSL、includes 和转换路径复杂 | 保存材质语义与 shader 版本，建立视觉基线 |
| 数据锁定 | 引擎 JSON 不含完整产品语义 | SceneSerializer 不含完整产品语义 | 产品自有设计源与快照 schema，引擎只作 adapter |
| 调试成本 | 官方文档/示例入口完整；具体编辑器调试工具需自建或选型 | Inspector 等集成度较高，但生产包需隔离 | 同场景记录定位一个 shader 与一个 picking 故障的成本 |
| 长期维护 | 近期发布可证，长期质量未知 | 近期发布可证，长期质量未知 | 锁版本、看 migration、保持可替换 IR，不把近期发布当保证 |

不依据社区规模、品牌或“更现代”等无法由本轮官方证据闭合的叙述排名。

## 3.8 产品适配、明确推荐、反方风险与改选条件

### 产品适配表

| 产品任务 | Three.js | Babylon.js | 仍需产品自建/验证 |
|---|---|---|---|
| 轮廓、路径生成网格 | `BufferGeometry` 基础直接 | `VertexData` 基础直接 | 轮廓算法、拓扑、法线/UV、schema、局部更新策略 |
| 草地/绿篱等大量实例 | InstancedMesh + 自定义实例 attributes | thin instances + matrix/custom attribute buffers | 分块、稳定 ID、LOD、剔除、更新与 picking 实测 |
| 水面/材质特效 | WebGL GLSL 直接；双后端考虑 TSL | GLSL/WGSL；WebGPU GLSL 有转换成本 | 双后端视觉基线、阴影/depth、透明与性能 |
| 道路与交叉口整体重算 | 不依赖特定引擎 | 不依赖特定引擎 | 引擎无关生成器、确定性种子、设计源与快照重建 |
| 普通对象 gizmo | TransformControls addon | GizmoManager | 命令/撤销、产品约束、设计源回写 |
| 逐实例 gizmo | instanceId + 代理 Object3D | thinInstanceIndex + 代理 transform node | 都不是开箱即用；矩阵、bounds、ID、延迟验证 |
| 保存后继续编辑 | 引擎序列化不足以承担 | 引擎序列化不足以承担 | 产品项目 schema 与迁移 |
| 快照 viewer | ObjectLoader 可作参考，不作为完整方案 | SceneSerializer/loading 可作参考，不作为完整方案 | 自定义快照 loader、资源保真、禁止生成器执行 |
| 独立 viewer 源码 | 可控底层适配层，更多自有胶水 | 集成设施较多，模块治理更复杂 | 隔离构建、许可、二次开发任务实测 |

### 条件性主推荐：Babylon.js

**推荐理由（推断，不是实测结论）**

- gizmo、实例 picking、实例 buffer/custom attributes、Inspector 和序列化集中于一个体系，可能缩短编辑器验证与调试路径。
- thin instance 的 typed-array 消费方式与冻结快照直接上传的架构相容。
- 内建 TypeScript 声明与官方调试工具对独立 viewer 接收方有潜在价值。

**必须接受的成本**

- 模块与 side-effect import 需要白名单和 bundle 监管。
- thin instances 的整 mesh 可见性、增删成本、bounds、负 determinant 等约束会反向影响实例分块和编辑交互。
- WGSL/GLSL 与 WebGPU 转换/异步纹理读取增加维护和工具链成本。
- SceneSerializer 不是项目格式；自定义材质和实例 buffer 的快照保真仍是未知项。

### 强备选：Three.js

**优势**

- WebGL2 下程序化 buffer、GLSL、自定义实例属性和 picking 的组合直接。
- addon 边界清楚，产品可以选择只实现所需交互和快照格式，避免接受不需要的引擎体系。
- r187 已明确序列化 InstancedMesh 的 matrix/color，可作为快照设计参考，但仍需验证自定义数据。

**代价与风险**

- 项目格式、快照 loader、编辑器调试和更多交互胶水由产品自行承担。
- 外部类型包需要对齐；GLSL 与 WebGPU/TSL 的路线选择可能形成长期维护分叉。
- “更轻”“更快”均未实测，不能作为先验优势。

### 改选条件

出现以下任一情况，应把主推荐从 Babylon 改为 Three，而不是继续堆补偿代码：

1. Babylon 无法在同功能快照中无损恢复自定义 shader、实例矩阵/custom attributes、纹理与稳定 ID，或补偿层使双路径失去可控性。
2. 逐实例 picking/gizmo、频繁局部更新或负缩放反例无法达到交互正确性；Three 也必须通过同一反例，不能默认它自动解决。
3. 在同等优化和视觉基线下，Babylon 的 bundle、冷启动、shader 编译或帧时间不满足事先批准的门限，而 Three 通过。
4. side-effect imports、模块增强或双后端 shader 的维护成本在相同二次开发任务中显著高于 Three。
5. 团队明确选择更薄的引擎控制面，并愿意自有维护编辑器和调试胶水；这是权衡变化，不是性能事实。

反过来，若 Three 的外部类型、TSL/GLSL 路线、编辑器胶水或快照工作量失控，而 Babylon 同场景通过所有门槛，则维持 Babylon。

### PlayCanvas 升级触发条件

- 两个主候选都未通过正确性、隔离、性能或维护性门槛；
- 团队更看重其引擎级 gizmo、紧凑实例格式或 Editor 生态，并愿意补齐实例 picking/快照证据；
- 同一生成器 IR 与冻结快照的第三个 spike 显示可复核优势。

## 3.9 最小技术验证 spike（仅建议，不执行）

### A. 固定生成器与场景

- 建立一个**引擎无关生成器 IR**：相同随机种子、单位、坐标系、几何精度、材质语义、资源、稳定业务 ID。
- 覆盖全部类别：草地、花坛、水面、广场、停车场、道路、围墙、绿篱；至少一个道路交叉口整体重算案例。
- 固定相机、灯光、阴影、透明对象、分辨率、实例布局、后处理与资源压缩设置。
- 编辑器候选使用同一生成器 IR；viewer 候选使用事先生成的**同一冻结快照**，不在 viewer 内运行生成器。

### B. 渲染与 shader

- 验证 position/normal/color/UV/custom vertex attributes、index、实例矩阵、实例颜色和自定义实例数据。
- 至少实现草地/绿篱风动、水面、道路标线和一种透明材质；记录 shader 源码与引擎 adapter 行数/维护点。
- 对照主画面、阴影/depth、picking 几何、bounds、dispose；包含顶点置换阴影反例。
- WebGL2 为必测；WebGPU 为独立可选轮，比较视觉差异、shader 改造量、额外 WASM/下载/编译和异步纹理读取影响。

### C. 实例编辑与反例

- 在 2 万与 10 万实例下抽取首、中、尾、重叠、边缘实例，验证 picking 命中和稳定业务 ID 映射。
- 对普通对象和逐实例代理执行 translate/rotate/scale、local/world、snap、撤销/重做、设计源回写、保存重载。
- 修改矩阵/颜色/custom attributes 后验证 `needsUpdate` 或对应 buffer 刷新、bounds、picking 和阴影一致。
- 反例必须包括：负缩放与混合 determinant、非均匀缩放父子层级、透明实例、频繁增删、单块全部可见导致的剔除粒度、跨块移动、buffer 容量与实例数不一致。
- Babylon 另测 static/dynamic buffer、批量 refresh、bounds 同步开关、普通实例与 thin instances 对照；Three 另测 bounds 重算和 attribute 更新成本。

### D. 双路径与保存

- 设计源保存后重新打开，修改轮廓、预设和道路拓扑，确认可继续编辑且交叉口可整体重算。
- 快照保存/加载后比较几何、实例 buffer、材质/shader、纹理、灯光、相机、稳定 ID 和资源 URI；视觉与数据双层 round-trip。
- 给生成器加调用计数/网络监测，viewer 打开快照时断言生成器调用为零；检查其依赖图不包含生成器。
- Three 验证自定义实例 attributes、材质扩展与资源恢复；Babylon 验证 thin instance buffer/custom attributes、ShaderMaterial、纹理以及必要时 `SerializeAsync`；不能只测内置材质。

### E. 独立 viewer 与旧区隔离

- 导出最小源码项目，包含资产、锁文件、构建/测试配置、schema、LICENSE/NOTICE 与二次开发说明。
- 在临时排除旧区源码、资产、配置、测试和脚本的环境中，完成干净安装、构建、测试、运行和快照导出。
- 扫描静态/动态 import、alias、URL、环境变量与资源路径；断网或阻止非资源生成请求后再次打开快照。
- 由非原实现者完成一个二次开发任务：修改一种材质、增加一个快照字段、重新构建并验证迁移；记录耗时、文档缺口和引擎 API 暴露面。

### F. bundle 与启动

- 同功能 production 构建分别产出 editor 与 viewer、WebGL2 与可选 WebGPU 数字。
- 记录 raw/gzip/brotli 的 JS/CSS/WASM/worker，资产另列；固定压缩、sourcemap、构建工具和依赖版本。
- 记录冷启动、快照解析、首个可交互帧、shader 编译和任何 GLSL→WGSL 转换成本。
- 在测量前由产品设定包体和启动门限；当前没有可批准的门限数字。

### G. 性能与稳定性

- 固定 OS、浏览器版本、硬件、驱动、供电模式、窗口状态、DPR；实际 drawing buffer 为 1920×1080。
- 使用同一冻结混合场景，预热后测 60 秒；分别跑 2 万实例核显与 10 万实例独显。
- 记录平均 FPS、p50/p95/p99 帧时间、>33.3ms 帧、draw calls、三角形、纹理/几何内存的可得指标、长任务、GC 和 shader 编译卡顿。
- 分开测静止、相机移动、连续 gizmo 拖动、批量属性更新、picking；实例静态渲染快不代表编辑交互快。
- 检查标签页切换、resize、dispose/rebuild、WebGL context loss/restore、缺失资源和不支持 WebGPU 时的失败路径。

### H. spike 裁决输出

- 固定版本、锁文件、场景种子、快照哈希、构建参数、原始日志和截图；不得只保留平均 FPS。
- 先判正确性、双路径和隔离硬门槛，再比较维护成本、bundle、启动和性能。
- 若候选需要不同视觉质量才能达到目标，必须停止直接排名并重新冻结场景。
- 任何一项未测都写“未知”，不得以官方 API 存在替代 spike 结果。

---

## 4. 未知项与信息缺口汇总

1. 所有当前 production bundle、冷启动、内存、帧时间、picking/拖动延迟及两档实例目标均未知。
2. Three 自定义实例属性、材质扩展和所有资源的实际快照 round-trip 未验证。
3. Babylon 自定义 ShaderMaterial、thin instance buffer/custom attributes、纹理与外部资源的完整快照 round-trip 未验证。
4. Babylon arbitrary custom vertex kind、updatable/stride 的官方细节本轮未完整提取，实施前须对固定版本声明/源码复核。
5. 两者的逐实例代理 gizmo、稳定 ID、负缩放、撤销和道路重算联动均未实现验证。
6. WebGPU 下相同材质、阴影、截图/序列化工具链与浏览器兼容矩阵未验证。
7. 独立 viewer 在临时排除旧区后的开发、安装、构建、测试、运行、导出和二次修改均未验证。
8. Babylon 最新 Inspector 集成指南未闭合；本文只引用仍可读但已归入 legacy 的 Inspector V1 文档及 ES6 集成说明。
9. Three 当前安装/addons/tree-shaking 的完整官方说明未闭合；实际包体必须由同功能构建给出。
10. PlayCanvas 实例 picking 的确切索引路径、自定义快照 round-trip 和隔离 viewer 未验证，因此只列储备。
11. 长期维护质量、升级成本与目标用户浏览器分布未知；近期 npm 发布不构成保证。
12. 许可证与 NOTICE 的最终交付合规需按实际依赖树复核；本文不是法律意见。

---

## 5. 下一步行动

1. 由产品/架构负责人先确认硬门槛、WebGL2 基线假设和可接受的 bundle/启动门限。
2. 仅实施一个共享 IR 与两个最小 adapter：Babylon、Three；不得复制两套生成算法。
3. 按第 3.9 节完成同一冻结场景和全部反例；保留原始证据。
4. 若两者都失败或 PlayCanvas 的储备优势变为决定性，再增加 PlayCanvas 第三个同场景 adapter。
5. 只有在正确性、双路径、隔离 viewer、维护成本与性能数据齐全后，才形成生产选型决定。

---

## 6. 来源索引

以下来源均访问于 **2026-11-17**；在线“当前文档”可能与 npm 版本快照不同，实施时须重新锁定版本。源码型证据尽量使用 r187 或 9.37.0 标签。

### Three.js

- [npm `three` latest metadata](https://registry.npmjs.org/three/latest)
- [npm `@types/three` latest metadata](https://registry.npmjs.org/@types%2fthree/latest)
- [r187 README](https://raw.githubusercontent.com/mrdoob/three.js/r187/README.md)
- [r187 LICENSE](https://raw.githubusercontent.com/mrdoob/three.js/r187/LICENSE)
- [r187 Object3D 源码](https://raw.githubusercontent.com/mrdoob/three.js/r187/src/core/Object3D.js)
- [WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html)
- [WebGPURenderer](https://threejs.org/docs/pages/WebGPURenderer.html)
- [BufferGeometry](https://threejs.org/docs/pages/BufferGeometry.html)
- [ShaderMaterial](https://threejs.org/docs/pages/ShaderMaterial.html)
- [InstancedMesh](https://threejs.org/docs/pages/InstancedMesh.html)
- [InstancedBufferAttribute](https://threejs.org/docs/pages/InstancedBufferAttribute.html)
- [Raycaster](https://threejs.org/docs/pages/Raycaster.html)
- [TransformControls](https://threejs.org/docs/pages/TransformControls.html)
- [Object3D](https://threejs.org/docs/pages/Object3D.html)
- [ObjectLoader](https://threejs.org/docs/pages/ObjectLoader.html)
- [Three.js Shading Language Wiki](https://github.com/mrdoob/three.js/wiki/Three.js-Shading-Language)

### Babylon.js

- [npm `@babylonjs/core` latest metadata](https://registry.npmjs.org/@babylonjs%2fcore/latest)
- [Apache-2.0 license.md](https://github.com/BabylonJS/Babylon.js/blob/master/license.md)
- [NOTICE.md](https://github.com/BabylonJS/Babylon.js/blob/master/NOTICE.md)
- [ES6 support with Tree Shaking](https://doc.babylonjs.com/setup/frameworkPackages/es6Support/)
- [Create Custom Meshes From Scratch](https://doc.babylonjs.com/features/featuresDeepDive/mesh/creation/custom/custom/)
- [ShaderMaterial](https://doc.babylonjs.com/features/featuresDeepDive/materials/shaders/shaderMaterial/)
- [Thin Instances](https://doc.babylonjs.com/features/featuresDeepDive/mesh/copies/thinInstances/)
- [PickingInfo TypeDoc](https://doc.babylonjs.com/typedoc/classes/BABYLON.PickingInfo)
- [GizmoManager TypeDoc](https://doc.babylonjs.com/typedoc/classes/BABYLON.GizmoManager)
- [SceneSerializer TypeDoc](https://doc.babylonjs.com/typedoc/classes/BABYLON.SceneSerializer)
- [SceneSerializer 9.37.0 源码](https://raw.githubusercontent.com/BabylonJS/Babylon.js/9.37.0/packages/dev/core/src/Misc/sceneSerializer.ts)
- [SceneLoader TypeDoc（当前弃用方向）](https://doc.babylonjs.com/typedoc/classes/BABYLON.SceneLoader)
- [WebGPU Support](https://doc.babylonjs.com/setup/support/webGPU/)
- [WebGPU WGSL](https://doc.babylonjs.com/setup/support/webGPU/webGPUWGSL/)
- [WebGPU Breaking Changes](https://doc.babylonjs.com/setup/support/webGPU/webGPUBreakingChanges/)
- [WebGPU Status](https://doc.babylonjs.com/setup/support/webGPU/webGPUStatus/)
- [Inspector V1（legacy）](https://doc.babylonjs.com/legacy/inspector/)

### PlayCanvas

- [npm `playcanvas` latest metadata](https://registry.npmjs.org/playcanvas/latest)
- [Engine LICENSE](https://raw.githubusercontent.com/playcanvas/engine/main/LICENSE)
- [Engine 产品页](https://playcanvas.com/products/engine)
- [Gizmo API v2.24.0](https://api.playcanvas.com/engine/classes/Gizmo.html)
- [TransformGizmo API v2.24.0](https://api.playcanvas.com/engine/classes/TransformGizmo.html)
- [Hardware Instancing](https://developer.playcanvas.com/user-manual/graphics/advanced-rendering/hardware-instancing/)
- [Editor Templates](https://developer.playcanvas.com/user-manual/editor/templates/)
