#!/usr/bin/env node
/**
 * 计划 Task 13 Step 4：临时排除旧区的独立实测（阶段 1 收口）。
 *
 * 1. `fs.mkdtemp` 创建两个临时目录；把 `park-editor/` 复制进第一目录——排除
 *    node_modules、dist、test-results、playwright-report；docs/acceptance 只镜像
 *    目录骨架不复制截图/证据产物（e2e 运行时要往里写）。只读复制：绝不移动、
 *    修改或删除源工程（旧区）。
 * 2. 第一目录（隔离编辑器）顺序执行：npm ci → typecheck → test:unit →
 *    build → check:isolation → test:e2e（Playwright 自起 4173 WebServer）。
 * 3. 在隔离编辑器上用真实 Chromium 复刻薄链路场景并导出查看器 ZIP，
 *    同时固化导出机位并截编辑器同机位帧。
 * 4. ZIP 解压到第二空目录（隔离查看器）：npm ci → typecheck → build →
 *    启动 → 同机位浏览器验收（data-viewer-ready、canvas、无错误、截图）。
 * 5. 每一步记录绝对命令、exit code 与完整日志到
 *    docs/acceptance/stage1/isolation/；finally 只清理本脚本启动的服务
 *    （编辑器/查看器 vite 与浏览器）与两个 mkdtemp 临时目录，不触碰其他进程。
 */

import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import http from 'node:http';
import net from 'node:net';
import { mkdtemp, mkdir, rm, writeFile, readFile, readdir, copyFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { unzipSync } from 'fflate';

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const logDir = path.join(projectDir, 'docs', 'acceptance', 'stage1', 'isolation');

/** 复制排除集：构建产物、依赖安装与测试产物（Task 13 Step 4）；acceptance 另行只镜像目录骨架。 */
const COPY_EXCLUDE = new Set(['node_modules', 'dist', 'test-results', 'playwright-report']);

const npmCommand = process.platform === 'win32' ? 'cmd' : 'npm';
const npmPrefix = process.platform === 'win32' ? ['/c', 'npm'] : [];
const summary = { startedAt: new Date().toISOString(), steps: [], editorFrame: null, viewerFrame: null };

function log(message) {
  console.log(`[verify-isolation] ${message}`);
}

function assertPortFree(port, purpose) {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once('error', (error) => reject(new Error(
      `端口 127.0.0.1:${port} 已被占用（${purpose}）。不停止任何已有服务——请先完成正在运行的 e2e 再重试。${error.message}`,
    )));
    server.listen(port, '127.0.0.1', () => server.close(() => resolve()));
  });
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      const port = typeof address === 'object' && address !== null ? address.port : -1;
      server.close(() => resolve(port));
    });
  });
}

function waitForHttp(url, timeoutMs = 120_000) {
  const startedAt = Date.now();
  return new Promise((resolve, reject) => {
    const attempt = () => {
      const request = http.get(url, (response) => {
        response.resume();
        if (response.statusCode !== undefined && response.statusCode < 500) resolve();
        else retry();
      });
      request.on('error', retry);
    };
    const retry = () => {
      if (Date.now() - startedAt > timeoutMs) reject(new Error(`waitForHttp 超时：${url}`));
      else setTimeout(attempt, 250);
    };
    attempt();
  });
}

/** 执行一条命令：记录绝对命令、exit code 与日志；非零退出抛错终止实测。 */
function runStep(step, command, args, cwd, timeoutMs) {
  const display = `${command} ${args.join(' ')}`;
  log(`STEP ${step}: ${display} (cwd=${cwd})`);
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true });
    let stdout = '';
    let stderr = '';
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`STEP ${step} 超时（${timeoutMs}ms）：${display}`));
    }, timeoutMs);
    child.stdout.on('data', (chunk) => { stdout += chunk.toString(); });
    child.stderr.on('data', (chunk) => { stderr += chunk.toString(); });
    child.on('error', (error) => {
      clearTimeout(timer);
      reject(new Error(`STEP ${step} 无法执行：${error.message}`));
    });
    child.on('close', (exitCode) => {
      clearTimeout(timer);
      const text = [`$ ${display}\ncwd: ${cwd}\n`, stdout, stderr, `\n[exit ${exitCode ?? 'signal'}]\n`].join('');
      const logFile = path.join(logDir, `${String(step).padStart(2, '0')}-${stepSlug(step)}.log`);
      void writeFile(logFile, text).catch(() => {});
      summary.steps.push({ step, command: display, cwd, exitCode: exitCode ?? -1, log: path.relative(projectDir, logFile) });
      if (exitCode === 0) resolve();
      else reject(new Error(`STEP ${step} 失败（exit ${exitCode}）：${display}，日志 ${logFile}`));
    });
  });
}

const STEP_NAMES = {
    1: 'editor npm ci',
    2: 'editor typecheck',
    3: 'editor test-unit',
    4: 'editor build',
    5: 'editor check-isolation',
    6: 'editor test-e2e',
    7: 'editor export zip',
    8: 'viewer npm ci',
    9: 'viewer typecheck',
    10: 'viewer build',
    11: 'viewer run and verify',
};
const stepSlug = (step) => (STEP_NAMES[step] ?? `step-${step}`).replace(/[^a-z0-9-]+/gi, '-');

function spawnVite(cwd, port) {
  const child = spawn(process.execPath, [
    path.join(cwd, 'node_modules', 'vite', 'bin', 'vite.js'),
    '--host', '127.0.0.1', '--port', String(port), '--strictPort',
  ], { cwd, stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true });
  const chunks = [];
  child.stdout.on('data', (chunk) => chunks.push(chunk.toString()));
  child.stderr.on('data', (chunk) => chunks.push(chunk.toString()));
  child.viteLog = () => chunks.join('');
  return child;
}

const killProcess = async (child) => {
  if (!child || child.exitCode !== null) return;
  child.kill();
  await new Promise((resolve) => {
    const timer = setTimeout(resolve, 5000);
    child.once('exit', () => { clearTimeout(timer); resolve(); });
  });
};

function httpGetOk(url, timeoutMs = 60_000) {
  const startedAt = Date.now();
  return new Promise((resolve, reject) => {
    const attempt = () => {
      const request = http.get(url, (response) => {
        response.resume();
        if (response.statusCode !== undefined && response.statusCode < 400) resolve();
        else retry(new Error(`HTTP ${response.statusCode}：${url}`));
      });
      request.on('error', (error) => retry(error));
    };
    const retry = (error) => {
      if (Date.now() - startedAt > timeoutMs) reject(new Error(`httpGetOk 超时/${error.message}：${url}`));
      else setTimeout(attempt, 500);
    };
    attempt();
  });
}

async function waitForFile(file, timeoutMs = 120_000) {
  const startedAt = Date.now();
  for (;;) {
    if (await stat(file).then(() => true, () => false)) return;
    if (Date.now() - startedAt > timeoutMs) throw new Error(`waitForFile 超时：${file}`);
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
}

/**
 * 预热隔离副本的 Vite 依赖预打包：npm ci 后的全新 node_modules 没有
 * node_modules/.vite 缓存，e2e 首个页面会触发 on-demand optimize（30s 级），
 * 把首个用例拖超时并放大时序竞态。先起 dev、请求入口模块并等待
 * deps/_metadata.json 落盘，Playwright WebServer 起服务时直接复用缓存。
 */
async function warmupEditorDevServer(editorDir) {
  const port = await getFreePort();
  const vite = spawnVite(editorDir, port);
  try {
    await waitForHttp(`http://127.0.0.1:${port}/`, 180_000);
    await httpGetOk(`http://127.0.0.1:${port}/src/main.tsx`);
    await waitForFile(path.join(editorDir, 'node_modules', '.vite', 'deps', '_metadata.json'), 180_000);
    log('已预热隔离编辑器 dev 依赖预打包（node_modules/.vite/deps 就绪）');
  } finally {
    await killProcess(vite);
  }
}

/** 只镜像目录结构（不复制文件）——e2e 会写 docs/acceptance 下产物，目录骨架必须存在。 */
async function mirrorDirs(from, to) {
  await mkdir(to, { recursive: true });
  for (const entry of await readdir(from, { withFileTypes: true })) {
    if (entry.isDirectory()) await mirrorDirs(path.join(from, entry.name), path.join(to, entry.name));
  }
}

/** 复制工程到目标目录（排除 COPY_EXCLUDE 集合；只读源，绝不移动或删除任何文件）。 */
async function copyProject(target) {
  const excluded = new Set();
  const visit = async (from, to) => {
    await mkdir(to, { recursive: true });
    for (const entry of await readdir(from, { withFileTypes: true })) {
      if (COPY_EXCLUDE.has(entry.name)) {
        excluded.add(entry.name);
        continue;
      }
      const src = path.join(from, entry.name);
      const dst = path.join(to, entry.name);
      // docs/acceptance：只镜像目录骨架，不复制截图/证据产物（计划「排除 acceptance 截图」）。
      if (entry.name === 'acceptance') {
        await mirrorDirs(src, dst);
        continue;
      }
      if (entry.isDirectory()) await visit(src, dst);
      else if (entry.isFile()) await copyFile(src, dst);
    }
  };
  await visit(projectDir, target);
  log(`已复制工程（排除：${[...excluded].join(', ')}；acceptance 仅镜像目录骨架）到 ${target}`);
}

/** 在隔离编辑器上复刻薄链路场景并导出查看器 ZIP；chromium 来自隔离编辑器副本。 */
async function exportViewerZipFromIsolatedEditor(editorDir, chromium) {
  const port = await getFreePort();
  const vite = spawnVite(editorDir, port);
  let browser;
  try {
    await waitForHttp(`http://127.0.0.1:${port}/`);
    browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const consoleErrors = [];
    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });
    page.on('pageerror', (error) => consoleErrors.push(error.message));

    const groundToScreen = async (x, y) => page.evaluate(([gx, gy]) => {
      return window.__PARK_EDITOR_DEV__?.groundToScreen(gx, gy) ?? null;
    }, [x, y]);
    const clickDesign = async (x, y) => {
      const screen = await groundToScreen(x, y);
      if (!screen) throw new Error(`设计点 (${x},${y}) 未投影进视口`);
      await page.mouse.click(screen.clientX, screen.clientY);
    };
    const drawRegion = async (points) => {
      for (const point of points.slice(0, -1)) await clickDesign(point[0], point[1]);
      const last = points[points.length - 1];
      const screen = await groundToScreen(last[0], last[1]);
      await page.mouse.dblclick(screen.clientX, screen.clientY);
    };
    const drawPath = async (points) => {
      await page.getByRole('button', { name: '绘制道路', exact: true }).click();
      for (const [x, y] of points) await clickDesign(x, y);
      await page.keyboard.press('Enter');
    };

    await page.goto(`http://127.0.0.1:${port}/`);
    await page.getByTestId('base-ready').textContent({ timeout: 60_000 });
    await page.waitForFunction(() => !!window.__PARK_EDITOR_DEV__ && !!window.__parkDev, null, { timeout: 60_000 });

    await page.getByRole('button', { name: '绘制区域', exact: true }).click();
    await drawRegion([[-6, -4], [6, -4], [6, 4], [-6, 4]]);
    await page.getByRole('combobox', { name: '区域类别' }).selectOption('flowerbed');
    await drawPath([[-10, 0], [0, 0], [10, 0]]);
    await drawPath([[0, -10], [0, 10]]);
    await page.getByRole('button', { name: '资产库', exact: true }).click();
    await page.getByTestId('asset-drawer').getByRole('button', { name: '香樟', exact: true }).click();
    await clickDesign(-12, -8);
    await page.getByRole('textbox', { name: '项目名称' }).fill('隔离验收园区');

    // 等生成链稳定：全部 owner ready 且日志停止增长。
    await page.waitForFunction(async () => {
      const { useEditorStore } = await import('/src/state/editorStore.ts');
      const generation = useEditorStore.getState().generation;
      const owners = Object.keys(generation);
      return owners.length >= 3 && owners.every((owner) => generation[owner]?.status === 'ready');
    }, null, { timeout: 120_000 });
    await page.waitForTimeout(500);

    // 导出前固化机位：冻结 uTime=0 截编辑器同机位帧，再读设计源相机。
    await page.evaluate(() => window.__PARK_EDITOR_DEV__?.setMaterialTime(0));
    await page.waitForTimeout(300);
    summary.editorFrame = path.relative(projectDir, path.join(logDir, 'editor-frame.png'));
    await page.locator('canvas').first().screenshot({ path: path.join(logDir, 'editor-frame.png') });
    const cameraPose = await page.evaluate(() => window.__PARK_EDITOR_DEV__?.getCameraPose());

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: '文件', exact: true }).click();
    await page.getByTestId('export-viewer').click();
    const download = await downloadPromise;
    if (download.suggestedFilename() !== '隔离验收园区-viewer.zip') {
      throw new Error(`导出文件名不符：${download.suggestedFilename()}`);
    }
    const downloadPath = await download.path();
    const zipBytes = new Uint8Array(await readFile(downloadPath));
    const manifestEntry = unzipSync(zipBytes)['public/snapshot/manifest.json'];
    if (!manifestEntry) throw new Error('ZIP 内缺少 public/snapshot/manifest.json');
    const manifestText = new TextDecoder().decode(manifestEntry);
    const manifest = JSON.parse(manifestText);
    const manifestCamera = JSON.stringify(manifest.camera);
    const editorCamera = JSON.stringify({ position: cameraPose.position, target: cameraPose.target });
    if (manifestCamera !== editorCamera) {
      throw new Error(`manifest 相机与编辑器机位不一致：\nmanifest=${manifestCamera}\neditor=${editorCamera}`);
    }
    if (manifestText.includes('data:image') || manifestText.includes('referenceImage')) {
      throw new Error('底图泄漏进查看器 manifest');
    }
    if (consoleErrors.length) throw new Error(`隔离编辑器控制台错误：${consoleErrors.join(' | ')}`);
    log(`隔离编辑器导出成功：${zipBytes.length} bytes，manifest 相机与编辑器机位一致`);
    return zipBytes;
  } finally {
    if (browser) await browser.close().catch(() => {});
    await killProcess(vite);
  }
}

/** 解压 ZIP 到查看器目录并独立验收：npm ci/typecheck/build + 启动 + 同机位浏览器断言。 */
async function verifyIsolatedViewer(viewerDir, zipBytes, chromium) {
  const entries = unzipSync(zipBytes);
  for (const [name, data] of Object.entries(entries)) {
    const target = path.join(viewerDir, ...name.split('/'));
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, data);
  }
  await runStep(8, npmCommand, [...npmPrefix, 'ci'], viewerDir, 10 * 60_000);
  await runStep(9, npmCommand, [...npmPrefix, 'run', 'typecheck'], viewerDir, 5 * 60_000);
  await runStep(10, npmCommand, [...npmPrefix, 'run', 'build'], viewerDir, 5 * 60_000);
  const port = await getFreePort();
  const vite = spawnVite(viewerDir, port);
  let browser;
  try {
    await waitForHttp(`http://127.0.0.1:${port}/`);
    browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const consoleErrors = [];
    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });
    page.on('pageerror', (error) => consoleErrors.push(error.message));
    await page.goto(`http://127.0.0.1:${port}/?freezeTime=0`);
    await page.waitForSelector('[data-viewer-ready="true"]', { timeout: 60_000 });
    await page.waitForSelector('canvas', { timeout: 30_000 });
    const errorVisible = await page.locator('#viewer-error').isVisible().catch(() => false);
    if (errorVisible) throw new Error('查看器显示了错误（#viewer-error 可见）');
    summary.viewerFrame = path.relative(projectDir, path.join(logDir, 'viewer-frame.png'));
    await page.locator('canvas').first().screenshot({ path: path.join(logDir, 'viewer-frame.png') });
    if (consoleErrors.length) throw new Error(`隔离查看器控制台错误：${consoleErrors.join(' | ')}`);
    log('隔离查看器验收通过：viewer-ready + canvas + 零错误 + 同机位帧已存档');
  } finally {
    if (browser) await browser.close().catch(() => {});
    await killProcess(vite);
  }
}

async function main() {
  await mkdir(logDir, { recursive: true });
  // 4173 是 Playwright WebServer 固定端口：被占用时如实失败，不停止任何已有服务。
  await assertPortFree(4173, 'Playwright WebServer（隔离副本 test:e2e）');

  // 临时目录放在工程同盘的 worktree 根下（工程外、非旧区、finally 整体删除）。
  // 不能用 %TEMP%（C: 系统盘实测把 e2e 页面加载拖到超时）；也不能放工程内
  // node_modules（Node 拒绝加载 node_modules 路径下 TS 文件，playwright.config.ts
  // 直接报 ERR_UNSUPPORTED_NODE_MODULES_TYPE_STRIPPING）。
  const tmpBase = path.join(path.dirname(projectDir), '.verify-isolation-');
  const editorDir = await mkdtemp(`${tmpBase}editor-`);
  const viewerDir = await mkdtemp(`${tmpBase}viewer-`);
  log(`临时目录：\n  编辑器 ${editorDir}\n  查看器 ${viewerDir}`);
  try {
    await copyProject(editorDir);

    await runStep(1, npmCommand, [...npmPrefix, 'ci'], editorDir, 15 * 60_000);
    await runStep(2, npmCommand, [...npmPrefix, 'run', 'typecheck'], editorDir, 10 * 60_000);
    await runStep(3, npmCommand, [...npmPrefix, 'run', 'test:unit'], editorDir, 10 * 60_000);
    await runStep(4, npmCommand, [...npmPrefix, 'run', 'build'], editorDir, 10 * 60_000);
    await runStep(5, npmCommand, [...npmPrefix, 'run', 'check:isolation'], editorDir, 10 * 60_000);
    // 全新 node_modules 无 .vite 缓存：先预热依赖预打包，再跑全套 e2e（冷启动会把首个用例拖超时）。
    await warmupEditorDevServer(editorDir);
    await runStep(6, npmCommand, [...npmPrefix, 'run', 'test:e2e'], editorDir, 40 * 60_000);

    // 浏览器库来自隔离编辑器副本（查看器工程只依赖 three/vite/typescript）。
    const requireFromEditor = createRequire(path.join(editorDir, 'package.json'));
    const { chromium } = requireFromEditor('@playwright/test');

    const zipBytes = await exportViewerZipFromIsolatedEditor(editorDir, chromium);
    await verifyIsolatedViewer(viewerDir, zipBytes, chromium);

    summary.finishedAt = new Date().toISOString();
    summary.passed = true;
    await writeFile(path.join(logDir, 'summary.json'), `${JSON.stringify(summary, null, 2)}\n`);
    log('隔离实测全部通过 ✔（summary.json 已写入 docs/acceptance/stage1/isolation/）');
  } catch (cause) {
    summary.finishedAt = new Date().toISOString();
    summary.passed = false;
    summary.error = cause instanceof Error ? cause.message : String(cause);
    await writeFile(path.join(logDir, 'summary.json'), `${JSON.stringify(summary, null, 2)}\n`).catch(() => {});
    throw cause;
  } finally {
    // 只清理本脚本创建的两个临时目录（mkdtemp 返回值）；服务已在各阶段 finally 关闭。
    await rm(editorDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 }).catch(() => {});
    await rm(viewerDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 }).catch(() => {});
  }
}

const sourceExists = await stat(projectDir).then(() => true, () => false);
if (!sourceExists) throw new Error(`工程目录不存在：${projectDir}`);
try {
  await main();
} catch (cause) {
  console.error(`[verify-isolation] 失败：${cause instanceof Error ? cause.message : String(cause)}`);
  process.exitCode = 1;
}
