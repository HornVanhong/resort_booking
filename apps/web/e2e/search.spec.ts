import { test, expect, openSearch, invalidRange, choose, changeCounts, screenshots } from './fixtures';

test('TC-006 select and clear destination', async ({ page, lang, copy }) => {
  await openSearch(page, lang);
  await expect(page.locator('option')).toHaveCount(7);
  await expect(page.locator('label.destination span[aria-hidden=true]:not(rb-icon)')).toHaveText(lang === 'km' ? 'កំពត' : 'Kampot');
  await page.locator('select').selectOption('');
  await page.locator('.submit').click();
  await expect(page.locator('dd').first()).toHaveText(copy.any);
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
  await expect(page.locator('h1')).toHaveText(copy.preview);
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

test('TC-011 preview fields and query', async ({ page, lang, copy }) => {
  await openSearch(page, lang);
  await changeCounts(page);
  await page.locator('.submit').click();
  await expect(page).toHaveURL(
    '/' + lang + '/resorts?destination=kampot&checkIn=2028-02-11&checkOut=2028-02-14&guests=3&rooms=2',
  );
  await expect(page.locator('dd')).toHaveText([
    lang === 'km' ? 'កំពត' : 'Kampot',
    /^11 .+ 2028$/,
    /^14 .+ 2028$/,
    '3',
    '2',
  ]);
  await expect(page.locator('main')).toContainText(copy.notice);
});

test('TC-012 reject invalid preview data', async ({ page, lang, copy }) => {
  const valid = 'checkIn=2028-02-11&checkOut=2028-02-14&guests=2&rooms=1';
  await page.clock.setFixedTime(new Date('2028-02-10T09:00Z'));
  for (const query of [
    'destination=unknown',
    valid.replace('guests=2', 'guests=0'),
    valid.replace('02-14', '02-31'),
    'destination=%3Cscript%3E',
    valid + '&rooms=2',
  ]) {
    await page.goto('/' + lang + '/resorts?' + query);
    await expect(page.getByRole('alert')).toHaveText(copy.invalid);
    await expect(page.locator('dd')).toHaveCount(0);
    await expect(page.locator('main a')).toHaveAttribute('href', '/' + lang);
  }
});
