// L06: cartão de compartilhamento 1200 x 630, composição de A01 + L01 + slogan.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { brand } from '../src/content/brand.ts';

const data = (file, type) => `data:${type};base64,${readFileSync(file).toString('base64')}`;
const font = data(
  'node_modules/@fontsource-variable/anybody/files/anybody-latin-wdth-normal.woff2',
  'font/woff2',
);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<style>
@font-face { font-family: A; src: url(${font}); font-weight: 100 900; font-stretch: 50% 150%; }
body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #0b0b12; color: #f2efe6;
  font-family: A; font-stretch: 115%; }
.glow { position: absolute; right: -60px; top: -80px; width: 760px; height: 760px;
  background: radial-gradient(closest-side, rgb(255 90 31 / .45), transparent); }
.can { position: absolute; right: 110px; top: 10px; height: 610px; transform: rotate(9deg); }
.logo { position: absolute; left: 72px; top: 64px; width: 300px; }
p { position: absolute; left: 72px; bottom: 64px; margin: 0; max-width: 7ch; font-size: 112px;
  font-weight: 900; line-height: .9; letter-spacing: -.03em; }
</style>
<div class="glow"></div>
<img class="can" src="${data('assets-src/masters/can-hero.png', 'image/png')}">
<img class="logo" src="${data('assets-src/vector/l01-logo.svg', 'image/svg+xml')}">
<p>${brand.slogan}</p>`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/images/l06-share.jpg', type: 'jpeg', quality: 86 });
await browser.close();
