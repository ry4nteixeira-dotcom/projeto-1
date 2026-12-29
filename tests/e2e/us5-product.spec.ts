import { expect, test } from '@playwright/test';
import { productDetails } from '../../src/content/product';
import { expectNoAxeViolations, expectNoHorizontalOverflow } from './helpers';

test('três detalhes por toque, clique e teclado, um aberto por vez', async ({ page, isMobile }) => {
  await page.goto('./#lata');
  const section = page.locator('#lata');
  await section.scrollIntoViewIfNeeded();
  const points = section.locator('button[aria-expanded]');
  expect(productDetails.length).toBeGreaterThanOrEqual(3);
  await expect(points).toHaveCount(productDetails.length);
  const expanded = section.locator('button[aria-expanded="true"]');
  await expect(expanded).toHaveCount(0);

  if (isMobile) await points.nth(0).tap();
  else await points.nth(0).click();
  await expect(points.nth(0)).toHaveAttribute('aria-expanded', 'true');
  await expect(section.locator('[data-testid="detail-panel"]:not([inert])')).toContainText(productDetails[0]!.description);

  await points.nth(1).focus();
  await page.keyboard.press('Enter');
  await expect(expanded).toHaveCount(1);
  await expect(section.locator('[data-testid="detail-panel"]:not([inert])')).toContainText(productDetails[1]!.description);
  await expectNoAxeViolations(page);

  await page.keyboard.press('Escape');
  await expect(expanded).toHaveCount(0);
});

test('os detalhes existem em texto, com aviso de produto conceitual', async ({ page }) => {
  await page.goto('./#lata');
  const list = page.locator('#lata').getByRole('list', { name: 'Detalhes da lata' });
  for (const detail of productDetails) await expect(list).toContainText(detail.description);
  await expect(page.locator('#lata')).toContainText('Produto conceitual');
  await page.setViewportSize({ width: 320, height: 700 });
  await expectNoHorizontalOverflow(page);
});
