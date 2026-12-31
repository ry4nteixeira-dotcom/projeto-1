import { expect, test } from '@playwright/test';
import { emulateReducedMotion, expectNoHorizontalOverflow } from './helpers';

const stage = '#lata [data-reveal]';

test('a apresentação da lata avança com a rolagem', async ({ page }) => {
  await page.goto('./#lata');
  const canvas = page.locator(`${stage} canvas`);
  const scrollTo = (progress: number) =>
    page.locator(stage).evaluate((element, p) => {
      const top = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + (element.clientHeight - window.innerHeight) * p, behavior: 'instant' });
    }, progress);
  await scrollTo(0);
  await expect(canvas).toHaveAttribute('data-progress', '0', { timeout: 15_000 });
  await scrollTo(1);
  await expect(canvas).toHaveAttribute('data-progress', '100');
  await expectNoHorizontalOverflow(page);
});

test('no fim do giro a página segura por um instante e depois libera', async ({ page, isMobile }) => {
  test.skip(isMobile, 'a roda é do mouse; o toque usa o mesmo caminho');
  await page.goto('./#lata');
  await expect(page.locator(`${stage} canvas`)).toHaveAttribute('data-progress', /\d+/, { timeout: 15_000 });
  const end = await page.locator(stage).evaluate((element) => {
    const bottom = element.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
    window.scrollTo({ top: bottom - 150, behavior: 'instant' });
    return bottom;
  });
  const y = () => page.evaluate(() => window.scrollY);
  await page.mouse.move(640, 400);
  await page.mouse.wheel(0, 600);
  await expect.poll(y).toBeCloseTo(end, -1);
  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(400);
  expect(await y()).toBeLessThanOrEqual(end + 2);
  await expect(page.locator(`${stage} canvas`)).toHaveAttribute('data-progress', '100');
  await page.waitForTimeout(1500);
  await page.mouse.wheel(0, 600);
  await expect.poll(y).toBeGreaterThan(end + 100);
});

test('com movimento reduzido a lata é estática e o GSAP nem é baixado', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await emulateReducedMotion(page);
  await page.goto('./#lata');
  await expect(page.locator(`${stage} canvas`)).toHaveCount(0);
  await expect(page.locator(`${stage} img`)).toBeVisible();
  await page.waitForLoadState('networkidle');
  expect(requests.filter((url) => /gsap|ScrollTrigger|renderer|label-/i.test(url))).toEqual([]);
});
