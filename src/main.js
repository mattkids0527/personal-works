import { createApp, createSSRApp } from 'vue';
import App from './App.vue';
import './styles/portfolio.css';
import './styles/portrait.css';

// 保留一般文字操作，僅取消圖片選單與拖曳。
function preventImageAction(event) {
  if (event.target instanceof HTMLImageElement) event.preventDefault();
}

const root = document.querySelector('#app');
root.addEventListener('contextmenu', preventImageAction);
root.addEventListener('dragstart', preventImageAction);
const createSite = root.firstElementChild ? createSSRApp : createApp;
createSite(App).mount(root);
