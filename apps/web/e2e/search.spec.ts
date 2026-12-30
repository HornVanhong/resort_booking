import { test, expect, openSearch, invalidRange, choose, changeCounts, screenshots } from './fixtures';

test('TC-006 select and clear destination', async ({ page, lang, copy }) => {
  await openSearch(page, lang);
  await expect(page.locator('option')).toHaveCount(7);
  await expect(page.locator('label.destination span[aria-hidden=true]:not(rb-icon)')).toHaveText(lang === 'km' ? 'កំពត' : 'Kampot');
  await page.locator('rb-search-bar select').selectOption('');
  await page.locator('.submit').click();
  await expect(page.locator('.criteria select').first()).toHaveValue('');
  await expect(page.locator('.listing-grid article')).toHaveCount(6);
  expect(new URL(page.url()).searchParams.has('destination')).toBe(false);
});

test('TC-009 invalid dates stay editable and localized', async ({ page, lang, copy }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openSearch(page, lang);
  await invalidRange(page);
  await expect(page).toHaveURL('/' + lang + '?source=demo');
  await expect(page.getByRole('alert')).toHaveText(copy.rangeError);
  await expect(page.locator('#checkOut')).toHaveAttribute('aria-describedby', 'date-error');
  await page.evaluate(() => window.scrollTo(0, 350));
  await page.screenshot({ path: screenshots + lang + '-invalid-date.png' });
  await choose(page, 'checkOut', '2028-02-15');
  await expect(page.getByRole('alert')).toHaveCount(0);
  await page.locator('.submit').click();
  await expect(page).toHaveURL(new RegExp('/'+lang+'/resorts'));
  await expect(page.locator('.listing-grid article')).toHaveCount(2);
});

test('TC-010 occupancy bounds and totals', async ({ page, lang, copy }) => {
  await openSearch(page, lang);
  await page.locator('#guests').click();
  const steps = page.locator('.step');
  await expect(page.locator('output')).toHaveText(['2', '0', '1']);
  await steps.first().click();
  for (const n of [0, 2, 4]) await expect(steps.nth(n)).toBeDisabled();
  for (const n of [1, 3, 5]) await steps.nth(n).click();
  await page.getByText(copy.done, { exact: true }).click();
  await expect(page.locator('#guests')).toContainText('3 ' + copy.people + ' · 2 ' + copy.roomPlural);
});

test('TC-011 homepage search criteria reach the listing', async ({ page, lang, copy }) => {
  await openSearch(page, lang);
  await changeCounts(page);
  await page.locator('.submit').click();
  await expect(page).toHaveURL(new RegExp('/' + lang + '/resorts\\?'));
  const query = new URL(page.url()).searchParams;
  expect(query.get('destination')).toBe('kampot');
  expect(query.get('checkIn')).toBe('2028-02-11');
  expect(query.get('checkOut')).toBe('2028-02-14');
  expect(query.get('rooms')).toBe('2');
  expect(query.get('guests')).toBe('3');
  await expect(page.locator('.criteria select').first()).toHaveValue('kampot');
  await expect(page.locator('.criteria input[type=date]').nth(0)).toHaveValue('2028-02-11');
  await expect(page.locator('.criteria input[type=date]').nth(1)).toHaveValue('2028-02-14');
  await expect(page.locator('.criteria input[type=number]').nth(0)).toHaveValue('3');
  await expect(page.locator('.criteria input[type=number]').nth(2)).toHaveValue('2');
  await expect(page.locator('.notice')).toContainText(copy.listingDisclosure);
});

test('TC-012 safely normalize invalid listing query data', async ({ page, lang, copy }) => {
  await page.clock.setFixedTime(new Date('2028-02-10T09:00Z'));
  await page.goto('/'+lang+'/resorts?destination=%3Cscript%3E&checkIn=2028-02-31&checkOut=2028-02-30&guests=0&rooms=2&bad=%3Cscript%3E');
  await expect(page.getByRole('status')).toHaveText(copy.listingRecovery);
  await expect(page).not.toHaveURL(/bad=|destination=%3Cscript/);
  await expect(page.locator('body')).not.toContainText('<script>');
  await expect(page.locator('.criteria select').first()).toHaveValue('');
  await expect(page.locator('.listing-grid article')).toHaveCount(6);
});
