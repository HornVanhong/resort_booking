import { test as base, expect, Page } from '@playwright/test';
import { en } from '../src/app/core/i18n/translations.en';
import { km } from '../src/app/core/i18n/translations.km';
export { expect };

export const test = base.extend<{ lang: string; copy: typeof en }>({
  lang: async ({}, use, info) => use(info.project.name),
  copy: async ({ lang }, use) => use(lang === 'en' ? en : km),
  page: async ({ page, lang }, use) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('request', (r) => {
      if (new URL(r.url()).pathname.startsWith('/api/')) errors.push(r.url());
    });
    await use(page);
    expect(errors).toEqual([]);
  },
});
export const sizes = [
  [375, 812],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1280, 800],
  [1440, 900],
];
export const screenshots = '../../docs/design/screenshots/phase-2a/';
export async function ready(page: Page) {
  await page.locator('h1').waitFor();
  await page.evaluate(async () => {
    document.querySelectorAll('img').forEach((image) => (image.loading = 'eager'));
    await Promise.all(Array.from(document.images, (image) => image.decode()));
    await document.fonts.ready;
  });
}

export async function openSearch(page: Page, lang: string) {
  await page.clock.setFixedTime(new Date('2028-02-10T09:00Z'));
  await page.goto('/' + lang + '?source=demo');
  await page.locator('select').selectOption('kampot');
}

export async function choose(page: Page, field: 'checkIn' | 'checkOut', date: string) {
  await page.locator('#' + field).click();
  await page.locator('[data-day="' + date + '"]').click();
}
export async function changeCounts(page: Page) {
  await page.locator('#guests').click();
  await page.locator('.step').nth(3).click();
  await page.locator('.step').nth(5).click();
  await page.keyboard.press('Escape');
}
export async function invalidRange(page: Page) {
  await choose(page, 'checkIn', '2028-02-14');
  await page.locator('button[type=submit]').click();
  await expect(page.getByRole('alert')).toBeVisible();
}
