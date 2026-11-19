import { mountViewer } from './viewer';

const root = document.getElementById('viewer-root');
if (!root) {
  throw new Error('查看器挂载失败：页面缺少 #viewer-root 元素');
}
mountViewer(root);
