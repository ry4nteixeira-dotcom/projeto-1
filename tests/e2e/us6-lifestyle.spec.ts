import { expect, test } from '@playwright/test';
import { universes } from '../../src/sections/Lifestyle/universe';
import { expectNoAxeViolations, expectNoHorizontalOverflow } from './helpers';

test('três universos visíveis sem depender de interação', async ({ page }) => {
  await page.goto('./#universo');
  const section = page.locator('#universo');
  expect(universes).toHaveLength(3);
  for (const universe of universes) {
    await expect(section.getByRole('heading', { name: universe.title })).toBeAttached();
    await expect(section.getByText(universe.text)).toBeAttached();
    await expect(section.getByRole('img', { name: universe.alt })).toBeAttached();
  }
  await page.setViewportSize({ width: 320, height: 700 });
  await expectNoHorizontalOverflow(page);
});

test('cada quadro responde a toque, clique e teclado', async ({ page, isMobile }) => {
  await page.goto('./#universo');
  const tiles = page.locator('#universo button[aria-pressed]');
  await expect(tiles).toHaveCount(3);
  await tiles.first().scrollIntoViewIfNeeded();
  if (isMobile) await tiles.first().tap();
  else await tiles.first().click();
  await expect(tiles.first()).toHaveAttribute('aria-pressed', 'true');
  await tiles.first().press('Space');
  await expect(tiles.first()).toHaveAttribute('aria-pressed', 'false');
  await expectNoAxeViolations(page);
});
