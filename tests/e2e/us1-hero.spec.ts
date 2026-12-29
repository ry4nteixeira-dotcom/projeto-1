import { expect, test, type Page } from '@playwright/test';
import { brand } from '../../src/content/brand';
import { emulateReducedMotion, expectNoAxeViolations, expectNoHorizontalOverflow } from './helpers';

async function expectHeroAboveFold(page: Page) {
  const hero = page.locator('#inicio');
  for (const item of [
    hero.getByRole('heading', { level: 1, name: brand.name }),
    hero.getByText(brand.descriptor, { exact: true }),
    hero.getByRole('img', { name: /lata/i }),
    hero.getByText(brand.slogan, { exact: true }),
    hero.getByRole('link', { name: 'Ver os sabores' }),
  ]) {
    await expect(item).toBeInViewport();
  }
}

for (const [width, height] of [[320, 640], [390, 844], [1280, 800]] as const) {
  test(`marca, produto, slogan e chamada sem rolar em ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('./');
    await expectHeroAboveFold(page);
    await expectNoHorizontalOverflow(page);
  });
}

test('a chamada leva aos sabores por toque ou clique', async ({ page, isMobile }) => {
  await page.goto('./');
  const link = page.getByRole('link', { name: 'Ver os sabores' });
  if (isMobile) await link.tap();
  else await link.click();
  await expect(page).toHaveURL(/#sabores$/);
  await expect(page.locator('#sabores')).toBeInViewport();
});

test('a chamada funciona por teclado, já durante a entrada', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('link', { name: 'Ver os sabores' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#sabores')).toBeInViewport();
});

test('com reduced motion o Hero aparece completo e parado', async ({ page }) => {
  await emulateReducedMotion(page);
  await page.goto('./');
  await expectHeroAboveFold(page);
  const transforms = () =>
    page.locator('#inicio [data-motion]').evaluateAll((nodes) =>
      nodes.map((node) => getComputedStyle(node).transform),
    );
  const before = await transforms();
  expect(before.length).toBeGreaterThan(0);
  expect(before.every((value) => value === 'none')).toBe(true);
  await page.mouse.wheel(0, 300);
  await page.waitForTimeout(200);
  expect(await transforms()).toEqual(before);
  await expectNoAxeViolations(page);
});
