import { expect, test } from '@playwright/test';
import {
  WIDTHS,
  emulateReducedMotion,
  expectNoAxeViolations,
  expectNoHorizontalOverflow,
  setWidth,
} from './helpers';

test('carrega sem erros, com um único h1', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });

  await page.goto('./');

  await expect(page).toHaveTitle(/VOLT/);
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('não tem rolagem horizontal nas larguras de referência', async ({ page }) => {
  await page.goto('./');
  for (const width of WIDTHS) {
    await setWidth(page, width);
    await expectNoHorizontalOverflow(page);
  }
});

test('passa no axe, também com reduced motion', async ({ page }) => {
  await page.goto('./');
  await expectNoAxeViolations(page);
  await emulateReducedMotion(page);
  await expectNoAxeViolations(page);
});
