import { readFile, writeFile } from 'node:fs/promises';
import { render } from '../.prerender/entry-server.js';

const page = new URL('../dist/index.html', import.meta.url);
const template = await readFile(page, 'utf8');
const marker = '<!--app-html-->';
if (!template.includes(marker)) throw new Error('找不到首頁預渲染的位置。');

const html = await render();
await writeFile(page, template.replace(marker, () => html));
