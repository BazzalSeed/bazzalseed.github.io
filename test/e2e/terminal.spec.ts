import { test, expect } from '@playwright/test';

test('the wordmark opens the terminal; Escape closes it', async ({ page }) => {
  await page.goto('/');
  const mark = page.locator('[data-term-open]:visible');
  await mark.click();
  await expect(page.locator('[data-out]')).toContainText('Seed');
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-drawer]')).toBeHidden();
  await page.mouse.move(400, 400);
  await expect(mark.locator('.nudge')).toHaveCSS('opacity', '0'); // stays folded once used
  await mark.hover();
  await expect(mark.locator('.nudge')).toHaveCSS('opacity', '1');
});

test('on a phone the prompt stays visible above the keyboard', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await page.goto('/');
  await page.locator('[data-term-open]:visible').tap();
  await page.locator('[data-cmd="neofetch"]').tap();
  await page.setViewportSize({ width: 390, height: 420 }); // keyboard up
  await expect(page.locator('[data-drawer] input')).toBeInViewport({ ratio: 1 });
  await expect(page.locator('[data-shut]')).toBeInViewport({ ratio: 1 });
  await page.locator('[data-shut]').tap();
  await expect(page.locator('[data-drawer]')).toBeHidden();
  await ctx.close();
});

test('backtick opens, commands work, open closes and jumps', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('`');
  const input = page.locator('[data-drawer] input');
  await input.fill('cat me');
  await page.keyboard.press('Tab');
  await expect(input).toHaveValue('cat meta');
  await input.fill('<b>x</b>');
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-out]')).toContainText('command not found: <b>x</b>');
  await input.fill('open podcast');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#podcast$/);
  await expect(page.locator('[data-drawer]')).toBeHidden();
});

test('backtick typed in the contact form stays in the form', async ({ page }) => {
  await page.goto('/');
  const msg = page.locator('[data-contact-form] textarea');
  await msg.focus();
  await page.keyboard.press('`');
  await expect(page.locator('[data-drawer]')).toBeHidden();
  await expect(msg).toHaveValue('`');
});

test('replies stream in; a new command finishes the old reply', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('`');
  const out = page.locator('[data-out]');
  await expect(out.locator('.live')).toHaveCount(1);
  await expect(out).not.toContainText('look around.');
  await page.locator('[data-cmd="help"]').click();
  await expect(out.locator('.line').nth(1)).toContainText('look around.');
  await expect(out).toContainText('Some commands aren’t listed.');
  await expect(out.locator('.live')).toHaveCount(0);
  const input = page.locator('[data-drawer] input');
  await input.fill('cat doordash');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Control+c');
  await expect(out.locator('.line').last()).toHaveText('^C');
  await expect(out.locator('.live')).toHaveCount(0);
});
