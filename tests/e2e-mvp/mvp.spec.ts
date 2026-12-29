import { expect, test } from '@playwright/test';
import { brand } from '../../src/content/brand';
import { flavors } from '../../src/content/flavors';
import { expectNoAxeViolations, expectNoHorizontalOverflow } from '../e2e/helpers';

test('só Hero, Sabores e Footer, sem link para seção ausente', async ({ page }) => {
  await page.goto('./');
  const ids = await page.locator('main > section').evaluateAll((nodes) => nodes.map((n) => n.id));
  expect(ids).toEqual(['inicio', 'sabores']);
  await expect(page.getByText('em construção')).toHaveCount(0);
  const broken = await page.locator('a').evaluateAll((links) =>
    links
      .map((link) => link.getAttribute('href') ?? '')
      .filter((href) => !href.startsWith('#') || !document.getElementById(href.slice(1))),
  );
  expect(broken).toEqual([]);
  await expect(page.getByRole('contentinfo')).toContainText(brand.signature);
  await expect(page.getByRole('contentinfo')).toContainText(brand.fictionNotice);
});

test('a chamada leva aos sabores e os três são selecionáveis', async ({ page, isMobile }) => {
  await page.goto('./');
  const call = page.getByRole('link', { name: 'Ver os sabores' });
  if (isMobile) await call.tap();
  else await call.click();
  await expect(page.locator('#sabores')).toBeInViewport();
  for (const flavor of [flavors[1], flavors[2], flavors[0]]) {
    const radio = page.getByRole('radio', { name: flavor.name });
    if (isMobile) await radio.tap();
    else await radio.click();
    await expect(radio).toBeChecked();
    await expect(page.getByRole('heading', { level: 3 })).toHaveText(flavor.name);
    await expectNoAxeViolations(page);
  }
  await expectNoHorizontalOverflow(page);
});
