import { expect, test } from '@playwright/test';
import { brand } from '../../src/content/brand';
import { sections } from '../../src/content/sections';
import { expectNoHorizontalOverflow, setWidth, WIDTHS } from './helpers';

// Uma vez basta: o teste define as próprias larguras.
test.beforeEach(({ isMobile }) => test.skip(isMobile, 'larguras definidas no teste'));

/** Percorre a página para carregar o que é preguiçoso. */
const walk = () =>
  new Promise<void>((done) => {
    let y = 0;
    const step = () => {
      window.scrollTo({ top: y, behavior: 'instant' });
      y += window.innerHeight;
      if (y < document.body.scrollHeight) setTimeout(step, 30);
      else done();
    };
    step();
  });

for (const width of WIDTHS) {
  test(`sem rolagem horizontal e com os sete blocos em ${width} px`, async ({ page }) => {
    await setWidth(page, width);
    await page.goto('./');
    await page.evaluate(walk);
    await expectNoHorizontalOverflow(page);
    for (const { id } of sections) await expect(page.locator(`#${id}`)).toHaveCount(1);
    await expect(page.getByRole('contentinfo')).toHaveCount(1);
  });
}

test('celular deitado não tem rolagem horizontal', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto('./');
  await page.evaluate(walk);
  await expectNoHorizontalOverflow(page);
});

test('imagens bloqueadas: conteúdo e layout continuam', async ({ page }) => {
  await page.route(/\.(avif|webp|png|jpe?g|svg)(\?.*)?$/, (route) => route.abort());
  await setWidth(page, 320);
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByText(brand.slogan).first()).toBeVisible();
  await page.evaluate(walk);
  await expectNoHorizontalOverflow(page);
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('mostra marca e slogan sem rolagem horizontal', async ({ page }) => {
    await setWidth(page, 320);
    await page.goto('./');
    await expect(page.getByText(brand.slogan, { exact: true })).toBeVisible();
    await expectNoHorizontalOverflow(page);
  });
});
