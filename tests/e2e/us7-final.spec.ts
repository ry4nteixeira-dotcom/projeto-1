import { expect, test } from '@playwright/test';
import { brand } from '../../src/content/brand';
import { sections } from '../../src/content/sections';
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

test('footer com logo, assinatura e navegação para todas as seções', async ({ page }) => {
  await page.goto('./');
  const footer = page.getByRole('contentinfo');
  await expect(footer.getByRole('img', { name: 'VOLT' })).toBeAttached();
  await expect(footer).toContainText(brand.signature);
  const links = footer.getByRole('navigation', { name: 'Rodapé' }).getByRole('link');
  await expect(links).toHaveText(sections.map((section) => section.navLabel));
});

test('a linha se rompe ao chegar ao final, e já vem rompida sem movimento', async ({ page }) => {
  const line = page.locator('#final [data-line="rompida"]');
  await page.goto('./');
  await expect(line).toHaveCSS('opacity', '0');
  await page.locator('#final').evaluate((element) => {
    element.scrollIntoView({ behavior: 'instant' });
  });
  await expect(line).toHaveCSS('opacity', '1');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await expect(line).toHaveCSS('opacity', '1');
});
