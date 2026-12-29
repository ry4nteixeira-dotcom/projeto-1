import { expect, test, type Page } from '@playwright/test';
import { emulateReducedMotion, expectNoHorizontalOverflow } from './helpers';

const scene = (page: Page, id: string) => page.locator(`#universo [data-scene="${id}"]`);

/** Para a rolagem no ponto em que a cena `index` está; 1.5 fica no meio entre a segunda e a terceira. */
const goToScene = (page: Page, index: number) =>
  page.evaluate((at) => {
    const track = document.querySelector<HTMLElement>('#universo [data-track]')!;
    const first = track.querySelector<HTMLElement>('[data-scene]')!;
    const top = track.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(first).top || '0');
    window.scrollTo({ top: top + at * first.offsetHeight, behavior: 'instant' });
  }, index);

const clip = (page: Page, id: string) => scene(page, id).evaluate((el) => getComputedStyle(el).clipPath);

/** Um retângulo cheio ou nenhum recorte: a cena está inteira. */
const WHOLE = /^(none|polygon\((0% 0px,? ?.*)\))$/;

test('cada cena ocupa a tela abaixo do cabeçalho e fica presa enquanto a próxima chega', async ({ page }) => {
  await page.goto('./');
  await goToScene(page, 1);
  const box = (await scene(page, 'noite').boundingBox())!;
  const viewport = page.viewportSize()!;
  expect(Math.round(box.y)).toBe(64);
  expect(Math.round(box.height)).toBe(viewport.height - 64);
  await expect(scene(page, 'noite')).toHaveCSS('position', 'sticky');
});

test('a próxima cena chega com o recorte do raio e assenta inteira', async ({ page }) => {
  await page.goto('./');
  await goToScene(page, 0.5);
  await expect.poll(() => clip(page, 'noite')).toMatch(/^polygon/);
  await expect.poll(() => clip(page, 'noite')).not.toMatch(WHOLE);
  await goToScene(page, 1);
  await expect.poll(() => clip(page, 'noite')).toMatch(WHOLE);
});

test('o cronômetro do treino corre na cena e para quando o visitante pausa', async ({ page }) => {
  await page.goto('./');
  await goToScene(page, 2);
  const watch = page.locator('#universo [data-stopwatch]');
  await expect(watch).not.toHaveText('00:00,00');
  await page.getByRole('button', { name: 'Pausar movimento' }).click();
  const stopped = await watch.textContent();
  await page.waitForTimeout(300);
  await expect(watch).toHaveText(stopped!);
});

test('o foco do teclado nunca fica escondido atrás da cena seguinte', async ({ page }) => {
  await page.goto('./');
  await goToScene(page, 2);
  const link = scene(page, 'rua').getByRole('link');
  // Foco vindo do teclado: parte do link seguinte e volta com Shift+Tab.
  await scene(page, 'noite').getByRole('button').focus();
  await page.keyboard.press('Shift+Tab');
  await expect(link).toBeFocused();
  await expect
    .poll(() =>
      link.evaluate((el) => {
        const { x, y, width, height } = el.getBoundingClientRect();
        return el.contains(document.elementFromPoint(x + width / 2, y + height / 2));
      }),
    )
    .toBe(true);
});

test('com movimento reduzido as cenas são uma sequência comum, sem recorte nem cronômetro', async ({ page }) => {
  await emulateReducedMotion(page);
  await page.goto('./#universo');
  for (const id of ['rua', 'noite', 'treino']) {
    await expect(scene(page, id)).toHaveCSS('position', 'relative');
    await expect(scene(page, id)).toHaveCSS('clip-path', 'none');
  }
  await expect(page.locator('#universo [data-stopwatch]')).toHaveText('00:00,00');
  await page.setViewportSize({ width: 320, height: 700 });
  await expectNoHorizontalOverflow(page);
});

test('texto de cada cena cabe inteiro na tela estreita', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('./');
  for (const [index, id] of ['rua', 'noite', 'treino'].entries()) {
    await goToScene(page, index);
    await expect(scene(page, id).getByRole('link')).toBeInViewport({ ratio: 1 });
  }
  await expectNoHorizontalOverflow(page);
});

test('o nome no topo cabe inteiro no celular', async ({ page }) => {
  await emulateReducedMotion(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const right = await page
    .locator('h1 [data-letter]')
    .last()
    .evaluate((el) => el.getBoundingClientRect().right);
  expect(right).toBeLessThanOrEqual(390);
});
