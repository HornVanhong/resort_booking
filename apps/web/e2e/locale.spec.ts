import { test, expect, openSearch, changeCounts, invalidRange } from './fixtures';

test('TC-018 localized content, labels and date text', async ({ page, lang, copy }) => {
  await openSearch(page, lang);
  await expect(page.locator('html')).toHaveAttribute('lang', lang);
  await expect(page.locator('header strong')).toHaveText('resortescape');
  await expect(page.locator('rb-search-bar select').first()).toHaveAccessibleName(copy.destination);
  await expect(page.locator('footer')).toContainText(copy.legal);
  await expect(page.locator('.hero img')).toHaveAttribute('alt', copy.heroAlt);
  await expect(page.locator('#checkIn')).toContainText(lang === 'en' ? 'Feb' : 'កុម្ភៈ');
  await expect(page.locator('#checkIn')).toContainText('11');
  await expect(page.locator('article button').first()).toHaveAccessibleName(new RegExp(copy.save));
  await invalidRange(page);
  await expect(page.getByRole('alert')).toHaveText(copy.rangeError);
  await expect(page.locator('rb-search-bar select')).toHaveAccessibleName(copy.destination);
});

test('TC-019 fallback and URL preservation', async ({ page, lang }) => {
  for (const path of ['/', '/fr']) {
    await page.goto(path);
    await expect(page).toHaveURL('/en');
  }
  const suffix = '/resorts?category=jungle&tag=x&tag=y#main';
  await page.goto('/' + lang + suffix);
  await page.locator('header rb-language button').click();
  await expect(page).toHaveURL(new RegExp('/'+(lang==='en'?'km':'en')+'/resorts\\?category=jungle'));
  await expect(page).not.toHaveURL(/tag=/);
  await page.locator('footer rb-language button').click();
  await expect(page).toHaveURL(new RegExp('/'+lang+'/resorts\\?category=jungle'));
});

test('TC-020 preserve unsent inputs and invalid state', async ({ page, lang, copy }) => {
  await openSearch(page, lang);
  await changeCounts(page);
  const change = () => page.locator('header rb-language button').click();
  await change();
  await change();
  await expect(page).toHaveURL('/' + lang + '?source=demo');
  await expect(page.locator('select')).toHaveValue('kampot');
  await expect(page.locator('#checkIn')).toContainText('11');
  await expect(page.locator('#checkOut')).toContainText('14');
  await page.locator('#guests').click();
  await expect(page.locator('output')).toHaveText(['2', '1', '2']);
  await page.keyboard.press('Escape');
  await invalidRange(page);
  await change();
  await expect(page.getByRole('alert')).not.toHaveText(copy.rangeError);
  await expect(page.locator('#checkIn')).toContainText('14');
  await change();
  await expect(page.getByRole('alert')).toHaveText(copy.rangeError);
});
