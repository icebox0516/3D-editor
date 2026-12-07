import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  testMatch: '**/*.spec.ts',
  fullyParallel: false,
  // 性能审计（2026-11-19）：未设 workers 时默认并行 8 个无头浏览器，无头下 WebGL2
  // 走 SwiftShader 纯 CPU 光栅化，8 路相乘占满整机并使性能断言自干扰
  // （feedbackMs p50=229ms > 100ms 预算，违背 N024「冻结测试条件」）——限 2 并发。
  workers: 2,
  // Task 13：高负载（全套长跑/隔离副本）下页面加载与交互可超 Playwright 默认
  // 30s/5s——显式给足时间预算，断言语义不变。
  timeout: 120_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL: 'http://127.0.0.1:4173',
    viewport: { width: 1440, height: 900 },
    screenshot: 'only-on-failure',
    // 截屏与 DOM 快照在软件渲染下是逐次 CPU 合成 + PNG 编码的持续开销；
    // 失败 trace 仍保留 actions/network/console 可排障，仅关闭重附件。
    // （本仓 Playwright 1.65 的 screenshots/snapshots 只接受 boolean，无 'off' 字面量。）
    trace: { mode: 'retain-on-failure', screenshots: false, snapshots: false },
  },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 4173',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: false,
    // 让测试用的开发服务器关掉文件监听（vite.config.ts 读这个变量）：同一个工作区里别的会话改源码时，
    // 热更新会重载正在跑的用例页面。测试期间的源码按服务器启动时的快照算。
    env: { PARK_EDITOR_E2E: '1' },
  },
  // 错峰（2026-11-19 裁决）：viewer-export（临时目录 npm ci + 查看器独立构建流水线）与
  // local-regeneration（性能测量，N024 冻结测试条件）是两个最重 spec——拆入独立
  // heavy project：workers:1 串行，且依赖 default 先跑完，避免与其余 spec 并发
  // 互相拖慢或使性能断言自干扰。过滤单跑某 spec 时，另一 project 无匹配即空转。
  //
  // e2e 降载开关（Task 3 Step 5，阶段 1 遗留④）：default project 全部导航注入
  // ?parkTestMode=1——编辑器视口挂起连续渲染（仅交互/变更时渲染一帧），截图等待
  // 改页内采样；perf project（性能基准）与 heavy project（冻结测试条件的既有
  // 性能/导出测量）不带该参数，保持连续渲染语义。
  projects: [
    {
      name: 'default',
      // stage2-golden-path（Task 14 Step 3）：导出查看器段含临时目录 npm ci＋查看器
      // 运行时，与 viewer-export 同类重载——路由进 heavy 串行（见下）。
      testIgnore: /(?:local-regeneration|viewer-export|perf-benchmark|stage2-golden-path)\.spec\.ts$/,
      use: {
        // e2e 降载开关注入（本版 Playwright 无 extraHTTPParams，经 storageState
        // 预置 localStorage）：应用启动读取 parkTestMode=1 → 视口 on-demand 渲染。
        storageState: {
          cookies: [],
          origins: [
            {
              origin: 'http://127.0.0.1:4173',
              localStorage: [{ name: 'parkTestMode', value: '1' }],
            },
          ],
        },
      },
    },
    {
      name: 'heavy',
      // startup-progress.spec.ts 在这里只跑它那条连续渲染（不带 parkTestMode）的用例，其余几条在
      // default 项目里跑（文件内按项目名跳过）。
      testMatch: /(?:local-regeneration|viewer-export|stage2-golden-path|startup-progress)\.spec\.ts$/,
      workers: 1,
      dependencies: ['default'],
    },
    {
      // 性能冒烟（Task 3 Step 5–6）：真实浏览器窗口（headed）＋1920×1080＋真实
      // GPU（页内断言渲染器串非软件渲染）；workers:1 且依赖 default＋heavy 收口
      // 后串行——无依赖关系的 project 并行调度（本仓 probe 实测：无序 project
      // 同拍启动、dependencies 完成后才启动依赖方），只排 default 会让 perf 与
      // heavy（临时目录 npm ci/独立构建/浏览器负载）在全量门并发污染帧率采样。
      // 单跑 perf 仍可 --project=perf --no-deps（既有 T3c 用法不受影响）。
      name: 'perf',
      testMatch: /perf-benchmark\.spec\.ts$/,
      workers: 1,
      dependencies: ['default', 'heavy'],
      use: {
        headless: false,
        viewport: { width: 1920, height: 1080 },
        screenshot: 'only-on-failure',
        launchOptions: {
          args: [
            '--window-size=1936,1096',
            '--disable-background-timer-throttling',
            '--disable-backgrounding-occluded-windows',
            '--disable-renderer-backgrounding',
          ],
        },
      },
    },
  ],
});
