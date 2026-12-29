import { expect, test, type Page } from '@playwright/test';

const hero = '#inicio [data-can]';

/** Os pixels do canvas, para saber se a lata girou. */
const frame = (page: Page, box: string) => page.locator(`${box} canvas`).evaluate((el) => (el as HTMLCanvasElement).toDataURL());

test('a lata da hero gira sozinha e para com "Pausar movimento"', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator(hero)).toHaveAttribute('data-ready', /fade|now/);
  const first = await frame(page, hero);
  await expect.poll(() => frame(page, hero)).not.toBe(first);

  await page.getByRole('button', { name: 'Pausar movimento' }).click();
  // A inércia acaba e o desenho fica igual.
  await expect
    .poll(async () => {
      const before = await frame(page, hero);
      await page.waitForTimeout(250);
      return (await frame(page, hero)) === before;
    }, { timeout: 10_000 })
    .toBe(true);
});

test('pausada, a lata ainda gira com o arrasto', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator(hero)).toHaveAttribute('data-ready', /fade|now/);
  await page.getByRole('button', { name: 'Pausar movimento' }).click();
  await page.waitForTimeout(3000);
  const before = await frame(page, hero);
  const box = (await page.locator(hero).boundingBox())!;
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 3];
  await page.mouse.move(x - 60, y);
  await page.mouse.down();
  await page.mouse.move(x + 60, y, { steps: 6 });
  await page.mouse.up();
  await expect.poll(() => frame(page, hero)).not.toBe(before);
});

test('o sabor escolhido tem a lata dele, girando', async ({ page }) => {
  await page.goto('./#sabores');
  await page.locator('#sabores label').nth(1).click();
  const box = '#sabores [data-can="ultravioleta"]';
  await expect(page.locator(box)).toHaveAttribute('data-ready', /fade|now/);
  const first = await frame(page, box);
  await expect.poll(() => frame(page, box)).not.toBe(first);
});

test.describe('sem 3D', () => {
  test('com movimento reduzido fica o render parado', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('./');
    await expect(page.locator(`${hero} img`)).toBeVisible();
    await expect(page.locator(hero)).not.toHaveAttribute('data-ready');
  });

  test('sem WebGL a foto continua na tela, sem erro solto', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(String(error)));
    await page.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
        return type === 'webgl2' ? null : original.apply(this, [type, ...args] as never);
      } as typeof original;
    });
    await page.goto('./');
    await page.waitForTimeout(1500);
    await expect(page.locator(hero)).not.toHaveAttribute('data-ready');
    await expect(page.locator(`${hero} img`)).toHaveCSS('opacity', '1');
    expect(errors).toEqual([]);
  });
});
