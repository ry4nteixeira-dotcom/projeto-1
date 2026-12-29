import { expect, test, type Page } from '@playwright/test';
import { frames } from '../../src/sections/Manifesto/frames';
import { emulateReducedMotion, expectNoHorizontalOverflow } from './helpers';

const manifesto = (page: Page) => page.locator('#manifesto');
const frame = (page: Page, text: string) => manifesto(page).getByText(text, { exact: true });

/** Opacidade efetiva: a do elemento multiplicada pela dos ancestrais. */
const opacity = (page: Page, text: string) =>
  frame(page, text).evaluate((element) => {
    let value = 1;
    for (let node: Element | null = element; node; node = node.parentElement) {
      value *= Number(getComputedStyle(node).opacity);
    }
    return value;
  });

async function show(page: Page, text: string) {
  await frame(page, text).evaluate((element) => {
    element.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
}

test('quadros aparecem em sequência e terminam opacos', async ({ page }) => {
  await page.goto('./#manifesto');
  await expect(manifesto(page).locator('[data-frame]')).toHaveText([...frames]);
  for (const text of frames) {
    await show(page, text);
    await expect(frame(page, text)).toBeInViewport();
    await expect.poll(() => opacity(page, text)).toBe(1);
  }
});

test('rolar rápido ou voltar não deixa trecho invisível', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight);
  });
  for (const text of [...frames].reverse()) {
    await show(page, text);
    await expect.poll(() => opacity(page, text)).toBe(1);
  }
});

test('com movimento reduzido o texto é estático e sequencial', async ({ page }) => {
  await emulateReducedMotion(page);
  await page.goto('./#manifesto');
  for (const text of frames) {
    await expect.poll(() => opacity(page, text)).toBe(1);
  }
  await expect(manifesto(page).locator('[data-stage="sticky"]')).toHaveCount(0);
  await page.setViewportSize({ width: 320, height: 700 });
  await expectNoHorizontalOverflow(page);
});
