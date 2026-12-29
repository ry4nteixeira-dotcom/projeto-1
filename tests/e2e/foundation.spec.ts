import { expect, test } from '@playwright/test';
import { brand } from '../../src/content/brand';
import { sections } from '../../src/content/sections';

test('lista as seis seções na ordem canônica', () => {
  expect(sections.map((section) => section.id)).toEqual([
    'inicio',
    'manifesto',
    'sabores',
    'lata',
    'universo',
    'final',
  ]);
});

test('título e descrição vêm do conteúdo da marca', async ({ page }) => {
  await page.goto('./');
  await expect(page).toHaveTitle(`${brand.name} | ${brand.slogan}`);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    `${brand.descriptor}. ${brand.fictionNotice}`,
  );
});

test('sem JavaScript aparecem nome e slogan', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('./');
  await expect(page.getByText(brand.name, { exact: true })).toBeVisible();
  await expect(page.getByText(brand.slogan, { exact: true })).toBeVisible();
  await context.close();
});

test('tokens de movimento viram variáveis CSS', async ({ page }) => {
  await page.goto('./');
  const values = await page.evaluate(() => {
    const style = getComputedStyle(document.documentElement);
    return ['--dur-press', '--dur-entrance', '--ease-out'].map((name) =>
      style.getPropertyValue(name).trim(),
    );
  });
  expect(values).toEqual(['140ms', '800ms', 'cubic-bezier(0.23, 1, 0.32, 1)']);
});

test('rolagem suave só sem reduced motion', async ({ page }) => {
  const behavior = () =>
    page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('./');
  expect(await behavior()).toBe('smooth');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(await behavior()).toBe('auto');
});

test('controles têm foco visível e alvo mínimo de 44 px', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => {
    document.querySelector('main')?.insertAdjacentHTML('beforeend', '<button>a</button>');
  });
  // Uma tecla antes: o foco seguinte conta como foco de teclado.
  await page.keyboard.press('Tab');
  const button = page.getByRole('button', { name: 'a', exact: true });
  await button.focus();
  await expect(button).toHaveCSS('outline-style', 'solid');
  const box = await button.boundingBox();
  expect(box?.width).toBeGreaterThanOrEqual(44);
  expect(box?.height).toBeGreaterThanOrEqual(44);
});

test('os sete blocos existem, na ordem, e o atalho leva ao conteúdo', async ({ page }) => {
  await page.goto('./');
  const ids = await page.locator('main > section').evaluateAll((nodes) => nodes.map((n) => n.id));
  expect(ids).toEqual(sections.map((section) => section.id));
  await expect(page.getByRole('contentinfo')).toBeAttached();
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Pular para o conteúdo' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});

test('registra a seção atual durante a rolagem', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('html')).toHaveAttribute('data-active-section', 'inicio');
  await page.locator('#universo').evaluate((node) => node.scrollIntoView({ behavior: 'instant' }));
  await expect(page.locator('html')).toHaveAttribute('data-active-section', 'universo');
});

test('as seis âncoras abrem a página na seção', async ({ page }) => {
  for (const { id } of sections) {
    await page.goto('about:blank');
    await page.goto(`./#${id}`);
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
});
