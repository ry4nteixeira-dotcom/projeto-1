// Rasteriza os rótulos (assets-src/vector/labels/*.svg) no Chromium do Playwright,
// com a fonte aprovada incorporada.
//
//   node scripts/rasterize-labels.mjs
import { mkdir, readdir, readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const dir = 'assets-src/vector/labels';
const out = 'assets-src/masters';
const font = await readFile(
  'node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2',
);
const display = await readFile(
  'node_modules/@fontsource-variable/anybody/files/anybody-latin-wdth-normal.woff2',
);
const face = `@font-face{font-family:'Anybody';font-weight:100 900;font-stretch:50% 150%;src:url(data:font/woff2;base64,${display.toString('base64')})}@font-face{font-family:'Instrument Sans';font-weight:400 700;src:url(data:font/woff2;base64,${font.toString('base64')})}`;

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1800, height: 1200 } });
for (const file of (await readdir(dir)).filter((name) => name.endsWith('.svg'))) {
  const svg = await readFile(`${dir}/${file}`, 'utf8');
  await page.setContent(`<style>${face}body{margin:0}svg{display:block}</style>${svg}`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${out}/label-${file.replace('.svg', '.png')}` });
  console.log(`${out}/label-${file.replace('.svg', '.png')}`);
}
await browser.close();
