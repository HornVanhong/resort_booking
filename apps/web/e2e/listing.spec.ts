import { test, expect, ready } from './fixtures';

const viewports = [[375,812],[390,844],[768,1024],[1024,768],[1280,800],[1440,900]] as const;

  test(`TC-027 catalog integrity and preserved homepage catalog`, async ({ page, lang }) => {
    await page.goto(`/${lang}`); await ready(page);
    await expect(page.locator('#featured article')).toHaveCount(6);
    await page.goto(`/${lang}/resorts`); await ready(page);
    await expect(page.locator('.listing-grid article')).toHaveCount(6);
    const firstPageNames = await page.locator('.listing-grid h3').allTextContents();
    await expect(page.locator('.listing-grid h3').first()).toContainText(/Song Saa|សង្សារ/);
    await expect(page.locator('.notice')).toBeVisible();
    await page.getByRole('navigation').getByRole('button',{name:'2',exact:true}).click();
    await expect(page.locator('.listing-grid article')).toHaveCount(6);
    const names = await page.locator('.listing-grid h3').allTextContents();
    expect(new Set(names).size).toBe(6);
    expect(names.some((name) => firstPageNames.includes(name))).toBe(false);
  });

  test(`TC-028 allowlisted query normalization and recovery`, async ({ page, copy, lang }) => {
    await page.clock.setFixedTime(new Date('2028-02-10T09:00Z'));
    await page.goto(`/${lang}/resorts?destination=unknown&category=riverside&category=riverside&category=bad&amenities=spa&amenities=spa&amenities=bad&minUsd=oops&sort=bogus&page=999&checkIn=2028-02-31&checkOut=2028-02-30&guests=0&bad=%3Cscript%3E`);
    await ready(page);
    await expect(page.getByRole('status')).toHaveText(copy.listingRecovery);
    await expect(page).not.toHaveURL(/bad=|destination=unknown|sort=bogus/);
    expect(new URL(page.url()).searchParams.getAll('category')).toEqual(['riverside']);
    expect(new URL(page.url()).searchParams.getAll('amenities')).toEqual(['spa']);
    await expect(page.locator('.criteria input[type=date]').nth(0)).toHaveValue('2028-02-11');
    await expect(page.locator('.criteria input[type=date]').nth(1)).toHaveValue('2028-02-14');
    await expect(page.locator('body')).not.toContainText('<script>');
  });

  test(`TC-029 destination, category and inclusive price filters`, async ({ page, lang }) => {
    await page.goto(`/${lang}/resorts?destination=kampot&destination=kep&category=wellness&minUsd=145&maxUsd=165`); await ready(page);
    await expect(page.locator('.listing-grid article')).toHaveCount(3);
    await expect(page.locator('.listing-grid')).toContainText(/Praek Riverside Retreat|ព្រែក/);
    await expect(page.locator('.listing-grid')).toContainText(/Kep Cliffside Pavilion|កែប/);
    await expect(page.locator('.listing-grid')).toContainText(/Bokor Mist Villa|បូកគោ/);
    await expect(page.locator('.listing-grid')).not.toContainText('128');
  });

  test(`TC-030 selected amenities combine with AND`, async ({ page, lang }) => {
    await page.goto(`/${lang}/resorts?amenities=spa&amenities=breakfast`); await ready(page);
    const cards=page.locator('.listing-grid article');
    await expect(cards).toHaveCount(2);
    for (const card of await cards.all()) {
      await expect(card).toContainText(/Spa|ស្ប៉ា/);
      await expect(card).toContainText(/Breakfast|អាហារព្រឹក/);
    }
  });

  test(`TC-031 deterministic sort and stable tie order`, async ({ page, lang }) => {
    await page.goto(`/${lang}/resorts?sort=recommended`); await ready(page);
    await expect(page.locator('.listing-grid h3').first()).toContainText(/Song Saa|សង្សារ/);
    await page.goto(`/${lang}/resorts?sort=price-asc`); await ready(page);
    await expect(page.locator('.listing-grid article').first()).toContainText('$115');
    await page.goto(`/${lang}/resorts?sort=price-desc`); await ready(page);
    await expect(page.locator('.listing-grid article').first()).toContainText('$320');
    await page.goto(`/${lang}/resorts?sort=rating`); await ready(page);
    await expect(page.locator('.listing-grid article').first()).toContainText('4.9');
    await expect(page.locator('.listing-grid h3').first()).toContainText(/Song Saa|សង្សារ/);
  });

  test(`TC-032 six-result pagination, reset and page clamping`, async ({ page, lang }) => {
    await page.goto(`/${lang}/resorts?page=2`); await ready(page);
    await expect(page.locator('.listing-grid article')).toHaveCount(6);
    await expect(page.locator('nav button[aria-current=page]')).toHaveText('2');
    await page.locator('.sort-select').selectOption('price-asc');
    await expect(page).not.toHaveURL(/page=2/);
    await expect(page.locator('nav button[aria-current=page]')).toHaveText('1');
    await page.goto(`/${lang}/resorts?page=999`);
    await expect(page.locator('nav button[aria-current=page]')).toHaveText('2');
  });

  test(`TC-033 filter chips remove one value and reset all`, async ({ page, lang }) => {
    await page.goto(`/${lang}/resorts?category=wellness&amenities=spa&minUsd=140&checkIn=2028-02-11&checkOut=2028-02-14&adults=3&rooms=2`); await ready(page);
    await expect(page.locator('.listing-grid article')).toHaveCount(4);
    const spaChip=page.getByRole('button',{name:/Spa|ស្ប៉ា/}); await spaChip.click();
    await expect(page).not.toHaveURL(/amenities=spa/);
    await expect(page).toHaveURL(/minUsd=140/);
    await page.getByRole('button',{name:/Clear all|សម្អាតទាំងអស់/}).click();
    await expect(page).not.toHaveURL(/category=|amenities=|minUsd=/);
    await expect(page).toHaveURL(/checkIn=2028-02-11/); await expect(page).toHaveURL(/adults=3/); await expect(page).toHaveURL(/rooms=2/);
    await expect(page.locator('.listing-grid article')).toHaveCount(6);
  });

  test(`TC-034 localized empty result and reset`, async ({ page, copy, lang }) => {
    await page.goto(`/${lang}/resorts?minUsd=9999`); await ready(page);
    await expect(page.getByRole('heading',{name:copy.emptyTitle})).toBeVisible();
    await expect(page.locator('.listing-grid article')).toHaveCount(0);
    await page.locator('.empty-reset').click();
    await expect(page.locator('.listing-grid article')).toHaveCount(6);
  });

  test(`TC-035 loading state is transient and respects reduced motion`, async ({ page, copy, lang }) => {
    await page.emulateMedia({reducedMotion:'reduce'}); await page.goto(`/${lang}/resorts`); await ready(page);
    await page.locator('.sort-select').selectOption('price-asc');
    const skeleton=page.locator(`[aria-label="${copy.loading}"]`);
    await expect(skeleton).toBeVisible();
    await expect(skeleton.locator('.rounded-card')).toHaveCount(6);
    await expect(skeleton.locator('.animate-pulse')).toHaveCount(0);
    await expect(skeleton).toBeHidden({timeout:2000});
    await expect(page.locator('.listing-grid article')).toHaveCount(6);
  });

  test(`TC-036 homepage search criteria initialize and edit on listing`, async ({ page, lang }) => {
    await page.clock.setFixedTime(new Date('2028-02-10T09:00Z'));
    await page.goto(`/${lang}/resorts?destination=kampot&checkIn=2028-02-11&checkOut=2028-02-14&guests=3&rooms=2`); await ready(page);
    await expect(page.locator('.criteria select').first()).toHaveValue('kampot');
    await expect(page.locator('.criteria input[type=date]').nth(0)).toHaveValue('2028-02-11');
    await expect(page.locator('.criteria input[type=number]').nth(0)).toHaveValue('3');
    await page.locator('.criteria-apply').click();
    await expect(page).toHaveURL(/destination=kampot/);
    await expect(page.locator('.notice')).toBeVisible();
  });

  test(`TC-037 Cambodia-local default and date rules`, async ({ page, lang }) => {
    await page.clock.setFixedTime(new Date('2028-02-10T16:30:00Z'));
    await page.goto(`/${lang}/resorts`); await ready(page);
    const dates=page.locator('.criteria input[type=date]');
    await expect(dates.nth(0)).toHaveValue('2028-02-11');
    await expect(dates.nth(1)).toHaveValue('2028-02-14');
    await expect(dates.nth(0)).toHaveAttribute('min','2028-02-10');
    await page.goto(`/${lang}/resorts?checkIn=2028-02-10&checkOut=2028-02-11`);
    await expect(dates.nth(0)).toHaveValue('2028-02-10');
    await page.goto(`/${lang}/resorts?checkIn=2028-02-10&checkOut=2028-02-10`);
    await expect(page.getByRole('status')).toBeVisible();
    await expect(page.locator('.criteria input[type=date]').nth(0)).toHaveValue('2028-02-11');
    await page.goto(`/${lang}/resorts?checkIn=2028-02-09&checkOut=2028-02-11`);
    await expect(page.getByRole('status')).toBeVisible();
    await expect(page.locator('.criteria input[type=date]').nth(0)).toHaveValue('2028-02-11');
  });

  test(`TC-038 occupancy boundaries normalize safely`, async ({ page, lang }) => {
    await page.goto(`/${lang}/resorts?adults=99&children=-1&rooms=9`); await ready(page);
    const numbers=page.locator('.criteria input[type=number]');
    await expect(numbers.nth(0)).toHaveValue('2'); await expect(numbers.nth(1)).toHaveValue('0'); await expect(numbers.nth(2)).toHaveValue('1');
    await numbers.nth(0).fill('99'); await page.locator('.criteria-apply').click();
    await expect(numbers.nth(0)).toHaveValue('8');
    await numbers.nth(1).fill('9'); await numbers.nth(2).fill('9');
    await expect(numbers.nth(1)).toHaveValue('6'); await expect(numbers.nth(2)).toHaveValue('4');
  });

  test(`TC-039 mobile filter draft preview and apply`, async ({ page, lang }) => {
    await page.setViewportSize({width:390,height:844}); await page.goto(`/${lang}/resorts`); await ready(page);
    await page.locator('#open-filters').click(); const dialog=page.locator('[data-filter-dialog]');
    await expect(dialog).toBeVisible(); await dialog.locator('input[type=checkbox]').first().check();
    await expect(dialog).toContainText('2'); await expect(page).not.toHaveURL(/destination=/);
    await dialog.getByRole('button',{name:/Show|បង្ហាញ/}).click();
    await expect(dialog).toHaveCount(0); await expect(page).toHaveURL(/destination=koh-rong/);
    await expect(page.locator('.listing-grid article')).toHaveCount(2);
  });

  test(`TC-040 mobile filter dismissal, focus trap and restoration`, async ({ page, lang }) => {
    await page.setViewportSize({width:390,height:844}); await page.goto(`/${lang}/resorts`); await ready(page);
    const trigger=page.locator('#open-filters'); await trigger.click(); const dialog=page.locator('[data-filter-dialog]');
    await expect(page.locator('header')).toHaveAttribute('inert','');
    await dialog.locator('input[type=checkbox]').first().check();
    await page.keyboard.press('Shift+Tab'); await expect(dialog.locator(':focus')).toHaveCount(1);
    await page.keyboard.press('Tab'); await expect(dialog.locator(':focus')).toHaveCount(1);
    await page.keyboard.press('Escape'); await expect(dialog).toHaveCount(0); await expect(trigger).toBeFocused();
    await expect(page).not.toHaveURL(/destination=/);
    await trigger.click(); await dialog.getByRole('button',{name:/Reset filters|សម្អាតតម្រង/}).click();
    await expect(dialog.locator('input[type=checkbox]:checked')).toHaveCount(0);
    await dialog.locator('.round').click();
    await expect(dialog).toHaveCount(0); await expect(trigger).toBeFocused();
    await trigger.click();
    await page.setViewportSize({width:768,height:1024});
    await page.locator('.drawer-backdrop').click({position:{x:5,y:5}});
    await expect(dialog).toHaveCount(0); await expect(trigger).toBeFocused();
  });

  test(`TC-041 result cards open the localized sample detail route`, async ({ page, lang }) => {
    await page.goto(`/${lang}/resorts`); await ready(page);
    const card=page.locator('.listing-grid article').first();
    await expect(card.locator('button').first()).toHaveAttribute('aria-label',/Save|រក្សាទុក/);
    await expect(card.locator('a').first()).toHaveAttribute('href',new RegExp(`/${lang}/resorts/[^/]+`));
    await card.locator('a').first().click();
    await expect(page).toHaveURL(new RegExp(`/${lang}/resorts/[^/]+$`));
    await expect(page.locator('.prototype-note')).toContainText(lang==='en'?'illustrative':'គំរូ');
  });

  for (const [width,height] of viewports) {
    test(`TC-042 listing responsive at ${width}x${height}`, async ({ page, lang }) => {
      await page.setViewportSize({width,height}); await page.goto(`/${lang}/resorts`); await ready(page);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
      const cardIssues=await page.locator('.listing-grid article').evaluateAll(cards=>cards.flatMap(card=>{
        const title=card.querySelector('h3')!.getBoundingClientRect();
        const rating=card.querySelector('.sr-only')!.parentElement!.getBoundingClientRect();
        const amenity=card.querySelector('.rate > span:first-child')!.getBoundingClientRect();
        const price=card.querySelector('.rate > span:last-child')!.getBoundingClientRect();
        const titleRatingOverlap=title.right>rating.left&&title.bottom>rating.top&&rating.bottom>title.top;
        const amenityPriceOverlap=amenity.right>price.left&&amenity.bottom>price.top&&price.bottom>amenity.top;
        const clipped=[...card.querySelectorAll('h3,.rate > span')].some(el=>el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+1);
        return titleRatingOverlap||amenityPriceOverlap||clipped?[{title:title.toJSON(),rating:rating.toJSON(),amenity:amenity.toJSON(),price:price.toJSON(),clipped}]:[];
      }));
      expect(cardIssues).toEqual([]);
      if(width<1024) await expect(page.locator('#open-filters')).toBeVisible();
      else await expect(page.locator('.filter-sidebar')).toBeVisible();
      if(width<1024){
        const undersized=await page.locator('button:visible,select:visible,input:visible').evaluateAll(controls=>controls.filter(el=>{const r=el.getBoundingClientRect();return r.width<44||r.height<44}).map(el=>el.outerHTML));
        expect(undersized).toEqual([]);
      }
      if(lang==='km') {
        const families=await page.evaluate(()=>Array.from(document.fonts).filter(f=>f.status==='loaded').map(f=>f.family).join(' '));
        expect(families).toContain('Noto Sans Khmer');
      }
    });
  }

  test(`TC-043 accessible names, keyboard drawer and focus`, async ({ page, lang }) => {
    await page.setViewportSize({width:390,height:844}); await page.goto(`/${lang}/resorts`); await ready(page);
    await expect(page.locator('main')).toHaveCount(1); await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('.sort-select')).toHaveAccessibleName(/.+/);
    const axePath=process.env['AXE_PATH'];
    if(axePath){
      await page.addScriptTag({path:axePath});
      const violations=()=>page.evaluate(async()=>{const report=await (window as any).axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});return report.violations.map((violation:any)=>({id:violation.id,targets:violation.nodes.map((node:any)=>node.target)}));});
      expect(await violations()).toEqual([]);
    }
    const trigger=page.locator('#open-filters'); await trigger.focus(); await page.keyboard.press('Enter');
    await expect(page.locator('[role=dialog]')).toHaveAttribute('aria-modal','true');
    if(axePath){const violations=await page.evaluate(async()=>{const report=await (window as any).axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});return report.violations.map((violation:any)=>({id:violation.id,targets:violation.nodes.map((node:any)=>node.target)}));});expect(violations).toEqual([]);}
    await page.keyboard.press('Escape'); await expect(trigger).toBeFocused();
  });

  test(`TC-044 language switching preserves filters, criteria and page`, async ({ page, lang }) => {
    await page.goto(`/${lang}/resorts?minUsd=100&sort=price-asc&page=2&checkIn=2028-02-11&checkOut=2028-02-14&adults=3&children=1&rooms=2`); await ready(page);
    await page.locator('header rb-language button').click();
    await expect(page).toHaveURL(new RegExp(`/${lang==='en'?'km':'en'}/resorts`));
    for(const key of ['minUsd=100','sort=price-asc','page=2','checkIn=2028-02-11','adults=3','children=1','rooms=2']) await expect(page).toHaveURL(new RegExp(key));
    await expect(page.locator('.criteria input[type=number]').nth(0)).toHaveValue('3');
  });

  test(`TC-045 Phase 1.2 homepage remains unchanged`, async ({ page, lang }) => {
    await page.goto(`/${lang}`); await ready(page);
    await expect(page.locator('#promise')).toBeVisible();
    await expect(page.locator('#featured article')).toHaveCount(6);
    await expect(page.locator('#featured .notice')).toBeVisible();
    await page.locator('#featured a').click(); await expect(page).toHaveURL(new RegExp(`/${lang}/resorts`));
  });
