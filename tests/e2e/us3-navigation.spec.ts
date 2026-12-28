import { expect, test, type Page } from '@playwright/test';
import { sections } from '../../src/content/sections';
import { expectNoAxeViolations } from './helpers';

const nav = (page: Page) => page.getByRole('navigation', { name: 'Principal' });
const menuButton = (page: Page) => page.getByRole('button', { name: 'Menu', exact: true });

/** No celular os destinos ficam no menu; no desktop, no cabeçalho. */
async function openNav(page: Page, isMobile: boolean) {
  if (!isMobile) return nav(page);
  await menuButton(page).tap();
  return page.getByRole('dialog');
}

// SC-005: no celular são duas ações (abrir o menu e escolher); no desktop, uma.
test('leva a qualquer seção a partir de qualquer ponto em até duas ações', async ({
  page,
  isMobile,
}) => {
  await page.goto('./');
  for (const section of [...sections].reverse()) {
    const scope = await openNav(page, isMobile);
    await scope.getByRole('link', { name: section.navLabel, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`#${section.id}$`));
    // Alguns títulos são só para leitor de tela: mede-se a seção, que para sob o cabeçalho.
    await expect
      .poll(() => page.locator(`#${section.id}`).evaluate((el) => Math.round(el.getBoundingClientRect().top)))
      .toBeLessThanOrEqual(66);
    await expect(page.locator(`#${section.id}`)).toBeInViewport();
  }
});

test('indica a seção atual ao rolar', async ({ page, isMobile }) => {
  await page.goto('./');
  for (const section of [sections[2], sections[4]]) {
    await page.locator(`#${section.id}`).evaluate((element) => {
      element.scrollIntoView({ behavior: 'instant' });
    });
    const scope = await openNav(page, isMobile);
    await expect(scope.locator('[aria-current]')).toHaveText(section.navLabel);
    if (isMobile) await page.keyboard.press('Escape');
  }
});

test('abre e recarrega na seção do endereço, sem o cabeçalho cobrir o título', async ({
  page,
}) => {
  await page.goto('./#lata');
  const heading = page.locator('#lata h2').first();
  await expect(heading).toBeInViewport();
  await page.reload();
  await expect(heading).toBeInViewport();
  await expect(nav(page)).toBeVisible();
  const header = await page.getByRole('banner').boundingBox();
  const title = await heading.boundingBox();
  if (!header || !title) throw new Error('cabeçalho ou título sem caixa');
  expect(title.y).toBeGreaterThanOrEqual(header.y + header.height - 1);
});

test('atalho leva o teclado direto ao conteúdo', async ({ page, isMobile }) => {
  test.skip(isMobile, 'teclado físico: coberto no projeto desktop');
  await page.goto('./');
  const skip = page.getByRole('link', { name: 'Pular para o conteúdo' });
  // A aplicação monta depois do `load`: um Tab antes disso cairia na página vazia.
  await expect(skip).toBeAttached();
  await page.keyboard.press('Tab');
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#conteudo')).toBeFocused();
});

test('menu móvel fecha com Esc ou destino e devolve o foco a um lugar previsível', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'o menu modal é da tela pequena');
  await page.goto('./');
  const dialog = page.getByRole('dialog');
  await menuButton(page).tap();
  await expect(dialog).toBeVisible();
  await expectNoAxeViolations(page);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(menuButton(page)).toBeFocused();

  await menuButton(page).tap();
  await dialog.getByRole('link', { name: 'Sabores', exact: true }).tap();
  await expect(dialog).toBeHidden();
  await expect(page.locator('#sabores')).toBeFocused();
});

test('pausar movimento desliga a sequência presa à rolagem e é anunciado', async ({ page }) => {
  await page.goto('./');
  const pause = page.getByRole('button', { name: 'Pausar movimento' });
  await expect(pause).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#lata canvas')).toHaveCount(1);
  await pause.click();
  await expect(pause).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#lata canvas')).toHaveCount(0);
});
