import { expect, test, type Page } from '@playwright/test';
import { flavors } from '../../src/content/flavors';
import { productDetails } from '../../src/content/product';

const checked = (page: Page) => page.locator('input[name="sabor"]:checked');

test('preferência de movimento muda com a página aberta', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('#lata canvas')).toHaveCount(1);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('#lata canvas')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Pausar movimento' })).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('#lata canvas')).toHaveCount(1);
});

test('só com teclado: pausa, sabores e detalhes da lata', async ({ page, isMobile }) => {
  test.skip(isMobile, 'teclado físico: projeto desktop');
  await page.goto('./');
  const pause = page.getByRole('button', { name: 'Pausar movimento' });
  await pause.focus();
  await page.keyboard.press('Space');
  await expect(pause).toHaveAttribute('aria-pressed', 'true');

  await page.locator(`input[value="${flavors[0].id}"]`).focus();
  await page.keyboard.press('ArrowRight');
  await expect(checked(page)).toHaveValue(flavors[1].id);

  for (const [index, detail] of productDetails.entries()) {
    const point = page.getByRole('button', { name: `${index + 1}. ${detail.title}` });
    await point.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('detail-panel').last()).toContainText(detail.title);
    await page.keyboard.press('Escape');
    await expect(point).toHaveAttribute('aria-expanded', 'false');
  }
});

test('só com toque: pausa, sabores e detalhes da lata', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'toque: projeto mobile');
  await page.goto('./');
  const pause = page.getByRole('button', { name: 'Pausar movimento' });
  await pause.tap();
  await expect(pause).toHaveAttribute('aria-pressed', 'true');

  for (const flavor of [...flavors].reverse()) {
    await page.locator('label', { hasText: flavor.name }).tap();
    await expect(checked(page)).toHaveValue(flavor.id);
  }
  for (const [index, detail] of productDetails.entries()) {
    const point = page.getByRole('button', { name: `${index + 1}. ${detail.title}` });
    await point.tap();
    await expect(point).toHaveAttribute('aria-expanded', 'true');
    await point.tap();
    await expect(point).toHaveAttribute('aria-expanded', 'false');
  }
});
