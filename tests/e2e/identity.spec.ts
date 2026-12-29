import { expect, test } from '@playwright/test';

test('usa a paleta aprovada (direção A)', async ({ page }) => {
  await page.goto('./');
  const values = await page.evaluate(() => {
    const style = getComputedStyle(document.documentElement);
    return ['--color-bg', '--color-text', '--color-accent', '--color-ultraviolet'].map((name) =>
      style.getPropertyValue(name).trim().toLowerCase(),
    );
  });
  expect(values).toEqual(['#0b0b12', '#f2efe6', '#ff5a1f', '#6b3bff']);
});

test('fontes auto-hospedadas, latinas, até 120 KB, com a de títulos pré-carregada', async ({ page, baseURL }) => {
  const fonts: number[] = [];
  const external: string[] = [];
  page.on('request', (request) => {
    if (!request.url().startsWith(baseURL ?? '')) external.push(request.url());
  });
  page.on('response', async (response) => {
    if (response.url().endsWith('.woff2')) fonts.push((await response.body()).length);
  });
  await page.goto('./', { waitUntil: 'networkidle' });
  const loaded = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter((font) => font.status === 'loaded').map((font) => font.family);
  });
  expect(loaded.join()).toContain('Anybody');
  expect(loaded.join()).toContain('Instrument Sans');
  expect(external).toEqual([]);
  expect(fonts).toHaveLength(2);
  expect(fonts.reduce((sum, size) => sum + size, 0)).toBeLessThanOrEqual(120 * 1024);
  await expect(page.locator('link[rel="preload"][as="font"]')).toHaveAttribute('href', /anybody.*\.woff2$/);
});
