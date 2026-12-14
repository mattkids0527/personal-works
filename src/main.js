import { createApp, createSSRApp } from 'vue';
import App from './App.vue';
import './styles/portfolio.css';
import './styles/portrait.css';

const root = document.querySelector('#app');
const createSite = root.firstElementChild ? createSSRApp : createApp;
createSite(App).mount(root);
