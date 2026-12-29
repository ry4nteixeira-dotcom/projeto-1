import { expect, test, type Page } from '@playwright/test';
import { flavors } from '../../src/content/flavors';
import vercel from '../../vercel.json' with { type: 'json' };
import { productDetails } from '../../src/content/product';
import { universes } from '../../src/sections/Lifestyle/universe';
import { emulateReducedMotion, expectNoAxeViolations } from './helpers';

const jump = (page: Page, id: string) =>
  page.locator(`#${id}`).evaluate((element) => element.scrollIntoView({ behavior: 'instant' }));

const checked = (page: Page) => page.locator('input[name="sabor"]:checked');

test.describe('sabores cabem na tela', () => {
  test.beforeEach(({ isMobile }) => test.skip(isMobile, 'o teste define os próprios tamanhos'));

  for (const [width, height] of [[1440, 900], [1280, 720], [1024, 768], [768, 1024], [390, 844], [360, 640], [320, 640]] as const) {
    test(`título, lata, nome e seletor juntos em ${width}x${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await emulateReducedMotion(page);
      await page.goto('./');
      await jump(page, 'sabores');
      const section = page.locator('#sabores');
      for (const item of [
        section.getByRole('heading', { level: 2 }),
        section.getByRole('heading', { level: 3 }),
        section.getByRole('img'),
        section.locator('fieldset'),
      ]) {
        await expect(item).toBeInViewport({ ratio: 0.99 });
      }
      // A lata continua grande o bastante para ser o assunto.
      const can = await section.getByRole('img').boundingBox();
      expect(can?.height).toBeGreaterThanOrEqual(180);
    });
  }
});

test.describe('apresentação da lata', () => {
  const stage = '#lata [data-reveal]';

  test('mostra a lata parada enquanto os quadros não chegam', async ({ page }) => {
    await page.route(/images\/reveal\//, () => {
      /* nunca responde */
    });
    await page.goto('./');
    await jump(page, 'lata');
    await expect(page.locator(`${stage} img`)).toBeVisible();
  });

  test('se um quadro falhar, fica a lata parada, sem erro solto', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(String(error)));
    await page.route(/images\/reveal\/030/, (route) => route.abort());
    await page.goto('./');
    await jump(page, 'lata');
    await expect(page.locator(`${stage} canvas`)).toHaveCount(0);
    await expect(page.locator(`${stage} img`)).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('pausar o movimento não muda a altura da página', async ({ page }) => {
    await page.goto('./');
    await jump(page, 'universo');
    const height = () => page.evaluate(() => document.documentElement.scrollHeight);
    const before = await height();
    await page.getByRole('button', { name: 'Pausar movimento' }).click();
    await expect(page.locator(`${stage} canvas`)).toHaveCount(0);
    expect(await height()).toBe(before);
  });
});

test('a ficha da lata e os pontos abrem o mesmo detalhe', async ({ page }) => {
  await page.goto('./#lata');
  const section = page.locator('#lata');
  const detail = productDetails[1]!;
  const fromList = section.getByRole('button', { name: detail.title, exact: true });
  const point = section.getByRole('button', { name: `2. ${detail.title}` });

  await fromList.click();
  await expect(fromList).toHaveAttribute('aria-pressed', 'true');
  await expect(point).toHaveAttribute('aria-expanded', 'true');
  await expect(section.locator('[data-spotlight]')).toBeAttached();
  await expect(point).toBeInViewport();

  await point.click();
  await expect(fromList).toHaveAttribute('aria-pressed', 'false');
  await expect(section.locator('[data-spotlight]')).toHaveCount(0);
});

test('cada cena do universo leva ao sabor que ela mostra', async ({ page }) => {
  await emulateReducedMotion(page);
  await page.goto('./#universo');
  for (const universe of [...universes].reverse()) {
    const flavor = flavors.find((item) => item.id === universe.flavorId)!;
    await page.locator('#universo').getByRole('link', { name: `Ver o sabor ${flavor.name}` }).click();
    await expect(checked(page)).toHaveValue(flavor.id);
    await expect(page.locator('#sabores')).toBeInViewport();
  }
});

test('o encerramento mostra as três latas e cada uma abre o seu sabor, também pelo teclado', async ({ page }) => {
  await emulateReducedMotion(page);
  await page.goto('./#final');
  const section = page.locator('#final');
  for (const flavor of [...flavors].reverse()) {
    const link = section.getByRole('link', { name: `Ver o sabor ${flavor.name}` });
    await link.press('Enter');
    await expect(checked(page)).toHaveValue(flavor.id);
    await expect(page.locator('#sabores')).toBeFocused();
  }
  await jump(page, 'final');
  await expectNoAxeViolations(page);
});

test('o cabeçalho mostra o quanto da página já passou', async ({ page }) => {
  await page.goto('./');
  const scale = () =>
    page.locator('[data-progress]').evaluate((element) => new DOMMatrix(getComputedStyle(element).transform).a);
  await expect.poll(scale).toBeLessThan(0.01);
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await expect.poll(scale).toBeGreaterThan(0.99);
});

test('cada quadro do manifesto tem a sua própria arte', async ({ page }) => {
  await page.goto('./#manifesto');
  await expect(page.locator('#manifesto article [data-art]')).toHaveCount(4);
});

test('a página funciona com a política de segurança publicada', async ({ page }) => {
  const policy = vercel.headers.flatMap((rule) => rule.headers).find((h) => h.key === 'Content-Security-Policy')?.value;
  expect(policy, 'vercel.json sem Content-Security-Policy').toBeTruthy();

  const problems: string[] = [];
  page.on('console', (message) => message.type() === 'error' && problems.push(message.text()));
  page.on('pageerror', (error) => problems.push(String(error)));
  await page.route(/127\.0\.0\.1:\d+\/(#.*)?$/, async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, headers: { ...response.headers(), 'content-security-policy': policy! } });
  });
  await page.goto('./');
  for (const id of ['sabores', 'lata', 'universo', 'final']) await jump(page, id);
  await page.waitForLoadState('networkidle');
  expect(problems).toEqual([]);
});
