import { Page } from '@playwright/test';
import { test, expect, openSearch, invalidRange, screenshots } from './fixtures';

test('TC-023 keyboard operation and focus', async ({ page, lang }) => {
  await page.goto('/' + lang);
  const press = (key: string) => page.keyboard.press(key);
  await press('Tab');
  await expect(page.locator('a').first()).toBeFocused();
  await expect(page.locator('a').first()).toHaveCSS('outline-style', 'solid');
  await press('Enter');
  await press('Tab');
  await expect(page.locator('.hero a')).toBeFocused();
  await press('Tab');
  await expect(page.locator('select')).toBeFocused();
  await press('Tab');
  await press('Enter');
  await expect(page.locator('button[data-day]:focus')).toHaveCount(1);
  await press('ArrowRight');
  await expect(page.locator('button[data-day]:focus')).toHaveAttribute('aria-pressed', 'false');
  await press('Enter');
  await expect(page.locator('#checkIn')).toBeFocused();
  await press('Tab');
  await expect(page.locator('#checkOut')).toBeFocused();
  await press('Tab');
  await expect(page.locator('#guests')).toBeFocused();
  await press('Space');
  await expect(page.locator('.step').first()).toBeFocused();
  await press('Escape');
  await expect(page.locator('#guests')).toBeFocused();
  const category = page.locator('rb-category-rail button').nth(1);
  await category.focus();
  await press('Space');
  await expect(category).toHaveAttribute('aria-pressed', 'true');
  const heart = page.locator('article button').first();
  await heart.focus();
  await press('Enter');
  await expect(heart).toHaveAttribute('aria-pressed', 'true');
  await page.locator('footer rb-language button').focus();
  await press('Enter');
  await expect(page.locator('html')).not.toHaveAttribute('lang', lang);
});

test('TC-024 mobile drawer traps and restores focus', async ({ page, lang }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/' + lang);
  const open = page.locator('header .round');
  await open.click();
  await expect(page.locator('dialog button[autofocus]')).toBeFocused();
  await page.screenshot({ path: screenshots + lang + '-drawer.png', animations: 'disabled' });
  for (const key of ['Tab', 'Shift+Tab']) {
    for (let n = 0; n < 9; n++) {
      await page.keyboard.press(key);
      await expect(page.locator('dialog :focus')).toHaveCount(1);
    }
  }
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog')).toBeHidden();
  await expect(open).toBeFocused();
});

async function scan(page: Page) {
  await expect(page.locator('main')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('svg:not([aria-hidden=true]):not([aria-hidden] svg)')).toHaveCount(0);
  await expect(page.locator('img:not([alt]), img[alt=""]')).toHaveCount(0);
  const source = process.env['AXE_PATH'];
  if (!source) return;
  await page.addScriptTag({ path: source });
  const findings = await page.evaluate(async () => {
    const report = await (window as any).axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    });
    return report.violations.map((v: any) => [
      v.id,
      v.nodes.slice(0, 3).map((n: any) => [n.target, n.failureSummary]),
    ]);
  });
  expect.soft(findings).toEqual([]);
}

test('TC-025 landmarks, names, motion and optional axe scan', async ({ page, lang }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openSearch(page, lang);
  await expect(page.locator('header')).toBeVisible();
  await expect(page.locator('footer')).toBeVisible();
  expect(
    await page.locator('.hero a').evaluate((el) => parseFloat(getComputedStyle(el).transitionDuration)),
  ).toBeLessThan(0.001);
  await scan(page);
  await invalidRange(page);
  await expect(page.locator('#checkOut')).toHaveAttribute('aria-describedby', 'date-error');
  await scan(page);
  await page.setViewportSize({ width: 375, height: 812 });
  await page.locator('header .round').click();
  await scan(page);
  await page.keyboard.press('Escape');
  await page.locator('.hero a').click();
  await expect(page.locator('form')).toHaveCount(0);
  await scan(page);
});

test('TC-043 listing and mobile filter drawer axe scans', async ({ page, lang }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/' + lang + '/resorts');
  await page.locator('h1').waitFor();
  await page.evaluate(() => document.fonts.ready);
  await scan(page);
  await page.locator('#open-filters').click();
  await scan(page);
  await page.keyboard.press('Escape');
});
