import { test } from '@playwright/test';
import { flavors } from '../../src/content/flavors';
import { productDetails } from '../../src/content/product';
import { emulateReducedMotion, expectNoAxeViolations } from './helpers';

// Movimento reduzido: o axe mede o estado final, sem quadros intermediários de transição.
test.beforeEach(async ({ page }) => {
  await emulateReducedMotion(page);
  await page.goto('./');
});

test('página inteira em cada sabor', async ({ page }) => {
  for (const flavor of flavors) {
    await page.locator('label', { hasText: flavor.name }).click();
    await expectNoAxeViolations(page);
  }
});

test('cada detalhe da lata aberto', async ({ page }) => {
  for (const [index, detail] of productDetails.entries()) {
    await page.getByRole('button', { name: `${index + 1}. ${detail.title}` }).click();
    await expectNoAxeViolations(page);
    await page.keyboard.press('Escape');
  }
});

test('menu móvel aberto', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'o menu é da tela pequena');
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await expectNoAxeViolations(page);
});
