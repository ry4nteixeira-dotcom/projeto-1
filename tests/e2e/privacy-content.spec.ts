import { expect, test } from '@playwright/test';
import { brand } from '../../src/content/brand';

test('nenhum host externo, cookie, armazenamento ou formulário', async ({ page, context, baseURL }) => {
  const external: string[] = [];
  const origin = new URL(baseURL ?? '').origin;
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.protocol.startsWith('http') && url.origin !== origin) external.push(url.href);
  });
  const missing: string[] = [];
  page.on('response', (response) => {
    if (response.status() >= 400) missing.push(`${response.status()} ${response.url()}`);
  });
  const errors: string[] = [];
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('./');
  for (let y = 0; y < (await page.evaluate(() => document.body.scrollHeight)); y += 600) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
    await page.waitForTimeout(60);
  }
  await page.waitForLoadState('networkidle');

  expect(external).toEqual([]);
  expect(missing, 'arquivos que faltam').toEqual([]);
  expect(errors, 'erros no console').toEqual([]);
  expect(await context.cookies()).toEqual([]);
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0, 0]);
  await expect(page.locator('form, input:not([type="radio"]), textarea, select')).toHaveCount(0);
  await expect(page.getByText(brand.slogan).first()).toBeAttached();
  await expect(page.locator('a[href^="#"]')).not.toHaveCount(0);
  const broken = await page.evaluate(() =>
    [...document.querySelectorAll('a[href^="#"]')]
      .map((a) => a.getAttribute('href') ?? '')
      .filter((href) => !document.getElementById(href.slice(1))),
  );
  expect(broken, 'âncoras sem destino').toEqual([]);
});
