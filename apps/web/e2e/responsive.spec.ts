import { test, expect, ready, sizes, screenshots } from './fixtures';

for (const [width, height] of sizes) {
  test('TC-021 responsive layout at ' + width, async ({ page, lang }) => {
    await page.setViewportSize({ width, height });
    const check = async () => {
      await ready(page);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      if (width < 1024) {
        const small = await page
          .locator('a:visible,button:visible,select:visible')
          .evaluateAll((controls) =>
            controls
              .filter((el) => el.getBoundingClientRect().width < 44 || el.getBoundingClientRect().height < 44)
              .map((el) => el.outerHTML.slice(0, 120)),
          );
        expect(small).toEqual([]);
      }
    };
    await page.goto('/' + lang);
    await check();
    const fonts = await page.evaluate(() =>
      Array.from(document.fonts).filter(font => font.status === 'loaded').map(font => font.family)
    );
    const expected = lang === 'km' ? ['Noto Sans Khmer', 'Noto Serif Khmer'] : ['DM Sans', 'Playfair Display'];
    for (const family of expected) expect(fonts.join(' ')).toContain(family);
    const grid = page.locator('#featured .grid');
    expect(await grid.evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(
      width < 640 ? 1 : width < 1024 ? 2 : 3,
    );
    const hero = page.locator('h1 em');
    await expect(hero).toHaveCSS('font-style', lang === 'km' ? 'normal' : 'italic');
    if (lang === 'km') await expect(hero).toHaveCSS('letter-spacing', /normal|0px/);
    await page.screenshot({
      path: screenshots + lang + '-home-' + width + '.png',
      fullPage: true,
      animations: 'disabled',
    });
    await page.locator('#guests').click();
    await check();
    await page.keyboard.press('Escape');
    await page.locator('#checkIn').click();
    await check();
    await page.keyboard.press('Escape');
    await page.locator('button.submit').click();
    await expect(page).toHaveURL(new RegExp('/'+lang+'/resorts'));
    await expect(page.locator('.notice')).toBeVisible();
    await expect(page.locator('.criteria select').first()).toHaveValue('');
    await expect(page.locator('.criteria input[type=date]').first()).toHaveValue(/\d{4}-\d\d-\d\d/);
    await expect(page.locator('.criteria input[type=number]').first()).toHaveValue('2');
    await expect(page.locator('.listing-grid article')).toHaveCount(6);
    await check();
  });
}
