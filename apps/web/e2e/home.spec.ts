import { test, expect, ready } from './fixtures';

test('TC-001 ordered editorial homepage', async ({ page, lang, copy }) => {
  await page.goto('/' + lang);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText(copy.hero);
  await expect(page.locator('header strong')).toHaveText('resortescape');
  const sections = await page
    .locator('header,rb-home > *,footer')
    .evaluateAll((els) => els.map((el) => el.id || el.classList[0] || el.localName));
  expect(sections).toEqual([
    'bg-white/95',
    'hero',
    'rb-search-bar',
    'rb-category-rail',
    'destinations',
    'featured',
    'promise',
    'page',
    'bg-forest-900',
  ]);
});

test('TC-002 desktop and drawer links reach localized targets', async ({ page, lang, copy }) => {
  await page.goto('/' + lang);
  await page.locator('header nav a').nth(1).click();
  await expect(page).toHaveURL('/' + lang + '#destinations');
  await page.locator('.place').first().click();
  await expect(page).toHaveURL(new RegExp('/' + lang + '/resorts\\?destination=koh-rong'));
  await expect(page.locator('.criteria select').first()).toHaveValue('koh-rong');
  await expect(page.locator('.listing-grid article')).toHaveCount(2);
  await page.locator('header rb-brand a').click();
  await page.locator('header a.pill').click();
  await expect(page.locator('h1')).toHaveText(copy.list);
  await page.locator('footer a[href$="/privacy"]').click();
  await expect(page.locator('h1')).toHaveText(copy.privacy);
  await page.setViewportSize({ width: 375, height: 812 });
  await page.locator('header .round').click();
  await page.locator('dialog nav a').nth(2).click();
  await expect(page).toHaveURL('/' + lang + '#promise');
  await expect(page.locator('#promise')).toBeInViewport();
  await page.locator('header .round').click();
  await page.locator('dialog nav a').nth(3).click();
  await expect(page.locator('h1')).toHaveText(copy.login);
  await page.locator('main a').click();
  await expect(page).toHaveURL('/' + lang);
});

test('TC-004 sample prices, ratings and disclosure', async ({ page, lang, copy }) => {
  await page.goto('/' + lang);
  await expect(page.locator('#featured')).toContainText(copy.sample);
  await expect(page.locator('.tabular-price')).toHaveText(['$285', '$145', '$195', '$165', '$240', '$178']);
  await expect(page.locator('article rb-badge')).toHaveCount(0);
  await expect(page.locator('#featured .notice')).toBeVisible();
  await expect(page.locator('#featured .notice')).toHaveText(copy.sample + ' · ' + copy.pay);
  await expect(page.locator('article .sr-only')).toHaveText(Array(6).fill(copy.rating));
  await expect(page.locator('body')).not.toContainText(
    /only \d left|verified reviews|បន្ទប់នៅសល់|credit card|khqr/i,
  );
  await expect(page.locator('input[autocomplete^=cc],iframe')).toHaveCount(0);
});

test('TC-005 fallback preserves photo dimensions', async ({ page, lang }) => {
  await page.goto('/' + lang);
  await ready(page);
  const boxes = () =>
    page.locator('rb-photo').evaluateAll((els) => els.map((e) => [e.clientWidth, e.clientHeight]));
  const before = await boxes();
  await page.route('**/*.jpg', (r) => r.abort());
  await page.reload();
  await page.evaluate(() => document.querySelectorAll('img').forEach((i) => (i.loading = 'eager')));
  await expect(page.locator('rb-photo [role=img]')).toHaveCount(15);
  await page.evaluate(() => document.fonts.ready);
  expect(await boxes()).toEqual(before);
});

test('TC-014 category link', async ({ page, lang, copy }) => {
  await page.goto('/' + lang);
  await page.locator('rb-category-rail button').nth(1).click();
  await expect(page.locator('article')).toHaveCount(3);
  await page.locator('#featured a').click();
  await expect(page).toHaveURL(new RegExp('/' + lang + '/resorts\\?category=island'));
  await expect(page.locator('.listing-grid article')).toHaveCount(5);
  await expect(page.locator('.notice')).toContainText(copy.listingDisclosure);
});

test('TC-016 favorite lifetime', async ({ page, lang }) => {
  await page.goto('/' + lang);
  const heart = page.locator('article button').first();
  await heart.click();
  const rail = page.locator('rb-category-rail button');
  await rail.nth(2).click();
  await expect(heart).toHaveAttribute('aria-pressed', 'false');
  await rail.first().click();
  await page.locator('header rb-language button').click();
  await expect(heart).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(heart).toHaveAttribute('aria-pressed', 'false');
});
