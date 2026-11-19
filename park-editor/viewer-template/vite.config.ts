import { defineConfig } from 'vite';

/** 相对 base：构建产物可从任意子目录直接打开（独立查看器不假设部署根路径）。 */
export default defineConfig({
  base: './',
});
