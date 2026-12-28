import { expect, test, type Page } from '@playwright/test';
import { flavors } from '../../src/content/flavors';
import { emulateReducedMotion, expectNoAxeViolations, expectNoHorizontalOverflow } from './helpers';

const [first, second, third] = flavors;
const section = (page: Page) => page.locator('#sabores');
const radio = (page: Page, name: string) => section(page).getByRole('radio', { name });

async function expectFlavor(page: Page, flavor: (typeof flavors)[number]) {
  await expect(radio(page, flavor.name)).toBeChecked();
  await expect(section(page).getByRole('heading', { level: 3 })).toHaveText(flavor.name);
  await expect(section(page).getByText(flavor.sensory)).toBeVisible();
  await expect(section(page).getByRole('status')).toContainText(flavor.name);
  await expect(section(page).getByRole('img', { name: flavor.canImage.alt })).toHaveCount(1);
  await expect(section(page).locator('[data-flavor]').first()).toHaveAttribute('data-flavor', flavor.id);
}

test.beforeEach(async ({ page }) => {
  await page.goto('./#sabores');
  await section(page).scrollIntoViewIfNeeded();
});

test('começa com um sabor selecionado e três opções', async ({ page }) => {
  await expect(section(page).getByRole('radio')).toHaveCount(3);
  await expectFlavor(page, first);
});

test('troca por toque ou clique muda tudo junto', async ({ page, isMobile }) => {
  const option = radio(page, second.name);
  if (isMobile) await option.tap();
  else await option.click();
  await expectFlavor(page, second);
});

test('setas do teclado trocam com foco visível', async ({ page }) => {
  await radio(page, first.name).focus();
  await page.keyboard.press('ArrowRight');
  await expect(radio(page, second.name)).toBeFocused();
  await expectFlavor(page, second);
});

test('trocas rápidas: a última escolha vence, sem estados misturados', async ({ page }) => {
  for (const flavor of [second, third, first, third]) await radio(page, flavor.name).check({ force: true });
  await expectFlavor(page, third);
  await expect(section(page).getByRole('img')).toHaveCount(1);
});

test('redimensionar mantém a escolha e não cria rolagem lateral', async ({ page }) => {
  await radio(page, third.name).check({ force: true });
  for (const width of [320, 768, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    await expectFlavor(page, third);
    await expectNoHorizontalOverflow(page);
  }
});

test('axe nos três sabores, com e sem reduced motion', async ({ page }) => {
  for (const flavor of flavors) {
    await radio(page, flavor.name).check({ force: true });
    await expectFlavor(page, flavor);
    await expectNoAxeViolations(page);
  }
  await emulateReducedMotion(page);
  await radio(page, first.name).check({ force: true });
  await expectFlavor(page, first);
});

test('sabores aprovados, cada um com o próprio ambiente carregado', async ({ page }) => {
  expect(flavors.map((flavor) => flavor.name)).toEqual(['Sódio', 'Ultravioleta', 'Giz']);
  for (const flavor of flavors) {
    await radio(page, flavor.name).check({ force: true });
    const image = section(page).locator(`[data-ambience="${flavor.id}"] img`);
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
});
