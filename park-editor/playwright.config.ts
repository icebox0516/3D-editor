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
  },
  // 错峰（2026-11-19 裁决）：viewer-export（临时目录 npm ci + 查看器独立构建流水线）与
  // local-regeneration（性能测量，N024 冻结测试条件）是两个最重 spec——拆入独立
  // heavy project：workers:1 串行，且依赖 default 先跑完，避免与其余 spec 并发
  // 互相拖慢或使性能断言自干扰。过滤单跑某 spec 时，另一 project 无匹配即空转。
  projects: [
    {
      name: 'default',
      testIgnore: /(?:local-regeneration|viewer-export)\.spec\.ts$/,
    },
    {
      name: 'heavy',
      testMatch: /(?:local-regeneration|viewer-export)\.spec\.ts$/,
      workers: 1,
      dependencies: ['default'],
    },
  ],
});
