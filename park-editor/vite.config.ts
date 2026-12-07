import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// 用 Node 的包解析拿到包目录（不把依赖目录的层级写死）；包的 exports 没有暴露 ./assets/*，所以走文件路径。
// 两个别名把大气与云库自带的数据文件交给 Vite 按文件取用；用法只出现在 src/runtime/atmosphereAssets.ts。
const packageRoot = (specifier: string) => dirname(dirname(fileURLToPath(import.meta.resolve(specifier))));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@atmosphere-assets': resolve(packageRoot('@takram/three-atmosphere'), 'assets'),
      '@clouds-assets': resolve(packageRoot('@takram/three-clouds'), 'assets'),
    },
  },
  server: {
    // 端到端测试由 Playwright 另起一个开发服务器（playwright.config.ts 的 webServer.env 设这个变量）。测试期间关掉
    // 文件监听：同一个工作区里别的会话改源码时，热更新会重载正在跑的用例页面、让模块图失效，用例会因外部改动
    // 而失败；关掉之后测试期间的源码按服务器启动时的快照算。本地开发不设这个变量，热更新照常。
    watch: process.env.PARK_EDITOR_E2E ? null : undefined,
  },
  test: { environment: 'node', include: ['tests/unit/**/*.test.ts'] },
});
