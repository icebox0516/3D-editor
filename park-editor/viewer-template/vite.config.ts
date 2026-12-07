import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

// 用 Node 的包解析拿到包目录（不把依赖目录的层级写死）；包的 exports 没有暴露 ./assets/*，所以走文件路径。
// 两个别名与编辑器根目录的 vite.config.ts 相同：大气与云库自带的数据文件不进 ZIP，查看器工程 npm ci 之后
// 由自己的 Vite 从包里取，构建产物里是带哈希的数据文件。
const packageRoot = (specifier: string) => dirname(dirname(fileURLToPath(import.meta.resolve(specifier))));

/** 相对 base：构建产物可从任意子目录直接打开（独立查看器不假设部署根路径）。 */
export default defineConfig({
  base: './',
  resolve: {
    alias: {
      '@atmosphere-assets': resolve(packageRoot('@takram/three-atmosphere'), 'assets'),
      '@clouds-assets': resolve(packageRoot('@takram/three-clouds'), 'assets'),
    },
  },
});
