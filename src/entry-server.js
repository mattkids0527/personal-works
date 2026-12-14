import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import App from './App.vue';

// 預先輸出首頁內容，讓靜態主機可直接提供可讀的 HTML。
export function render() {
  return renderToString(createSSRApp(App));
}
