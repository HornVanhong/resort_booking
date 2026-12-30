import { test, expect, ready, sizes, screenshots, openSearch, invalidRange } from './fixtures';

for (const [width,height] of sizes) {
  test(`Phase 2A visual evidence ${width}x${height}`, async ({ page, lang }) => {
    await page.setViewportSize({width,height});
    await page.goto(`/${lang}/resorts`); await ready(page);
    await expect(page.locator('.listing-grid article')).toHaveCount(6);
    await page.screenshot({path:`${screenshots}listing-${lang}-${width}x${height}.png`,fullPage:true,animations:'disabled'});
  });
}

test('Phase 2A representative English and Khmer listing states', async ({ page, lang, copy }) => {
  await page.setViewportSize({width:1280,height:800});
  await page.goto(`/${lang}/resorts`); await ready(page);
  await page.screenshot({path:`${screenshots}listing-${lang}-desktop-filters.png`,fullPage:true,animations:'disabled'});

  await page.setViewportSize({width:390,height:844});
  await page.goto(`/${lang}/resorts`); await ready(page);
  await page.locator('#open-filters').click();
  const drawer=page.locator('[data-filter-dialog]');
  await expect(drawer).toBeVisible();
  await page.screenshot({path:`${screenshots}listing-${lang}-mobile-filter-drawer.png`,animations:'disabled'});
  await drawer.locator('input[type=checkbox]').first().check();
  await page.screenshot({path:`${screenshots}listing-${lang}-mobile-draft-filters.png`,animations:'disabled'});
  await drawer.getByRole('button',{name:/Show|បង្ហាញ/}).click();
  await expect(page).toHaveURL(/destination=/);
  await page.screenshot({path:`${screenshots}listing-${lang}-applied-filter-chips.png`,fullPage:true,animations:'disabled'});

  await page.goto(`/${lang}/resorts`); await ready(page);
  await page.locator('.sort-select').selectOption('price-asc');
  const skeleton=page.locator(`[aria-label="${copy.loading}"]`);
  await expect(skeleton).toBeVisible();
  await page.screenshot({path:`${screenshots}listing-${lang}-loading-skeletons.png`,fullPage:true,animations:'disabled'});
  await expect(page.locator('.listing-grid article')).toHaveCount(6);
  await page.screenshot({path:`${screenshots}listing-${lang}-sorted-price-ascending.png`,fullPage:true,animations:'disabled'});

  await page.goto(`/${lang}/resorts?page=2`); await ready(page);
  await page.screenshot({path:`${screenshots}listing-${lang}-pagination-page-2.png`,fullPage:true,animations:'disabled'});
  await page.goto(`/${lang}/resorts?minUsd=9999`); await ready(page);
  await page.screenshot({path:`${screenshots}listing-${lang}-empty-results.png`,fullPage:true,animations:'disabled'});
  await page.goto(`/${lang}/resorts?destination=unknown&checkIn=bad&checkOut=bad&bad=x`); await ready(page);
  await expect(page.getByRole('status')).toBeVisible();
  await page.screenshot({path:`${screenshots}listing-${lang}-invalid-query-recovery.png`,fullPage:true,animations:'disabled'});

  await page.goto(`/${lang}/resorts`); await ready(page);
  await page.locator('#open-filters').focus();
  await page.screenshot({path:`${screenshots}listing-${lang}-keyboard-focus.png`,fullPage:true,animations:'disabled'});
  await page.setViewportSize({width:390,height:844});
  await openSearch(page,lang); await invalidRange(page);
  await page.screenshot({path:`${screenshots}listing-${lang}-invalid-date-validation.png`,fullPage:true,animations:'disabled'});
  await openSearch(page,lang); await page.locator('#guests').click();
  await page.screenshot({path:`${screenshots}listing-${lang}-search-criteria-editing.png`,fullPage:true,animations:'disabled'});
});
