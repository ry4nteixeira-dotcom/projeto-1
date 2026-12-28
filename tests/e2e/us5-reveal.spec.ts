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
  await expect(canvas).toHaveAttribute('data-frame', '0', { timeout: 15_000 });
  await scrollTo(1);
  await expect(canvas).toHaveAttribute('data-frame', '59');
  await expectNoHorizontalOverflow(page);
});

test('com movimento reduzido a lata é estática e o GSAP nem é baixado', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await emulateReducedMotion(page);
  await page.goto('./#lata');
  await expect(page.locator(`${stage} canvas`)).toHaveCount(0);
  await expect(page.locator(`${stage} img`)).toBeVisible();
  await page.waitForLoadState('networkidle');
  expect(requests.filter((url) => /gsap|ScrollTrigger|reveal\/\d/i.test(url))).toEqual([]);
});
