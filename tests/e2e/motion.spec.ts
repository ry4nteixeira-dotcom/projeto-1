import { expect, test, type Page } from '@playwright/test';

/** Animações em laço ainda rodando (as "de ambiente"). */
const loops = (page: Page) =>
  page.evaluate(
    () =>
      document
        .getAnimations()
        .filter((a) => a.playState === 'running' && a.effect?.getTiming().iterations === Infinity).length,
  );

test('o nome entra letra por letra e continua sendo lido como uma palavra', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('VOLT');
  await expect(page.locator('h1 [data-letter]')).toHaveCount(4);
});

test('o movimento de ambiente para quando o visitante pausa', async ({ page }) => {
  await page.goto('/');
  await expect.poll(() => loops(page)).toBeGreaterThan(0);
  await page.getByRole('button', { name: 'Pausar movimento' }).click();
  await expect.poll(() => loops(page)).toBe(0);
});

test('com movimento reduzido não há nada em laço', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect.poll(() => loops(page)).toBe(0);
});

test('as palavras do manifesto sobem com a rolagem e assentam', async ({ page }) => {
  await page.goto('/');
  const word = page.locator('#manifesto [data-word]').last();
  const offset = () => word.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).f);
  await expect.poll(offset).toBeGreaterThan(1);
  await word.evaluate((el) => el.closest('article')!.scrollIntoView({ behavior: 'instant' }));
  await expect.poll(offset).toBeCloseTo(0, 0);
});

test('as janelas da cidade acendem conforme o manifesto chega', async ({ page }) => {
  await page.goto('/');
  const city = page.locator('#manifesto [data-art="cidade"]');
  const light = () => city.evaluate((el) => Number(el.getAttribute('data-lit')));
  await expect.poll(light).toBeLessThan(0.1);
  await city.evaluate((el) => el.closest('article')!.scrollIntoView({ behavior: 'instant' }));
  // A última janela acende em 0,82 da chegada (cityScene.ts).
  await expect.poll(light).toBeGreaterThan(0.85);
});
