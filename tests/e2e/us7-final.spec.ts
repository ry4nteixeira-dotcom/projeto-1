import { expect, test } from '@playwright/test';
import { brand } from '../../src/content/brand';
import { expectNoHorizontalOverflow } from './helpers';

test('slogan em foco e caminhos para início e sabores', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); // sem rolagem suave em trânsito
  await page.goto('./#final');
  const section = page.locator('#final');
  await expect(section.getByText(brand.slogan, { exact: true })).toBeAttached();
  await section.getByRole('link', { name: 'Rever sabores' }).click();
  await expect(page.locator('#sabores')).toBeInViewport();
  await section.getByRole('link', { name: 'Voltar ao início' }).press('Enter');
  await expect(page.locator('#inicio')).toBeInViewport();
});

test('nenhum link sem destino, aviso de ficção e sem overflow', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('contentinfo')).toContainText(brand.fictionNotice);
  const broken = await page.locator('a').evaluateAll((links) =>
    links
      .map((link) => link.getAttribute('href') ?? '')
      .filter((href) => !href.startsWith('#') || !document.getElementById(href.slice(1))),
  );
  expect(broken).toEqual([]);
  await page.setViewportSize({ width: 320, height: 700 });
  await expectNoHorizontalOverflow(page);
});
