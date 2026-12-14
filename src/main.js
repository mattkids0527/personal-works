import { createApp, createSSRApp } from 'vue';
import App from './App.vue';
import '../vibe-coding/ui/features/personal-portfolio/style.css';
import '../vibe-coding/ui/features/personal-portfolio/portrait.css';

const root = document.querySelector('#app');
const createSite = root.firstElementChild ? createSSRApp : createApp;
createSite(App).mount(root);
