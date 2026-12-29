import {test,expect,ready,screenshots,openSearch,invalidRange} from './fixtures';

test('R-01–12 bilingual refinement states',async ({page,lang,copy})=>{
 const capture = (name:string)=>screenshots+lang+'-'+name+'.png';
 await page.setViewportSize({width:390,height:844});
 await openSearch(page,lang);
 await ready(page);
 await expect(page.locator('.hero')).not.toContainText('01 / 04');
 expect(await page.locator('.hero img').evaluate((img:HTMLImageElement)=>img.currentSrc)).toContain('hero-mobile.jpg');
 const rail=page.locator('rb-category-rail [role=group]');
 await expect(rail).toHaveCSS('scroll-snap-type','x mandatory');
 await rail.locator('button').first().focus();
 for(let n=1;n<await rail.locator('button').count();n++) await page.keyboard.press('Tab');
 await expect(rail.locator('button').last()).toBeFocused();
 await expect.poll(()=>rail.evaluate(el=>el.scrollLeft)).toBeGreaterThan(0);
 await rail.screenshot({path:capture('rail')});
 await invalidRange(page);
 for(const id of ['checkIn','checkOut']){
 const field=page.locator('#'+id);
 await expect(field).toHaveAttribute('aria-describedby','date-error');
 await expect(field).not.toHaveCSS('box-shadow','none');
 }
 await page.setViewportSize({width:1024,height:768});
 await page.goto('/'+lang);
 await ready(page);
 const rates=await page.locator('.rate').evaluateAll(els=>els.map(e=>e.getBoundingClientRect().top));
 expect(rates).toEqual([rates[0],rates[0],rates[0],rates[3],rates[3],rates[3]]);
 await page.locator('#featured').screenshot({path:capture('cards')});
 const owner=page.locator('#promise + section');
 await expect(owner).toContainText(copy.ownerText);
 await owner.screenshot({path:capture('owner')});
 await page.locator('form').evaluate(el=>el.scrollIntoView({block:'center'}));
 await page.locator('select').click();
 await expect(page.locator('select:open')).toHaveCount(1);
 await page.screenshot({path:capture('destination')});
 await page.keyboard.press('Escape');
 await page.locator('#guests').click();
 await expect(page.locator('.step')).toHaveCount(6);
 await page.screenshot({path:capture('guests')});
});

test('REG-01 promise image stays inside its grid track with all pillars visible',async ({page,lang})=>{
 for(const width of [768,800,900,1023]){
  await page.setViewportSize({width,height:1024}); await page.goto('/'+lang); await ready(page);
  const image=page.locator('#promise rb-photo'); const heading=page.locator('#promise h2');
  const imageBox=await image.boundingBox(); const textBox=await heading.boundingBox();
  expect(imageBox).not.toBeNull(); expect(textBox).not.toBeNull();
  expect(imageBox!.x+imageBox!.width).toBeLessThanOrEqual(textBox!.x-24);
  await expect(page.locator('#promise h3')).toHaveCount(4);
  const imageRight=imageBox!.x+imageBox!.width;
  for(const pillar of await page.locator('#promise h3').all()) {
   const pb=await pillar.boundingBox(); expect(pb).not.toBeNull();
   expect(pb!.x).toBeGreaterThanOrEqual(imageRight+24);
   expect(pb!.x+pb!.width).toBeLessThanOrEqual(width-16);
  }
 }
});

test('REG-03 resort titles and amenities remain fully rendered at tablet and desktop widths',async ({page,lang})=>{
 for(const width of [1024,1100,1280,1440]){
  await page.setViewportSize({width,height:900}); await page.goto('/'+lang); await ready(page);
  if(lang==='en') for(const name of ['Song Saa Sanctuary Villa','Angkor Courtyard House','Cardamom Canopy Lodge']){
   const title=page.locator('article h3').filter({hasText:name}); await expect(title).toBeVisible();
   const metrics=await title.evaluate(el=>({scroll:el.scrollWidth,client:el.clientWidth,text:el.textContent}));
   expect(metrics.scroll).toBeLessThanOrEqual(metrics.client+1); expect(metrics.text).toContain(name);
  }
  else for(const title of await page.locator('article h3').all()) {
   const m=await title.evaluate(el=>({scroll:el.scrollWidth,client:el.clientWidth,rect:el.getBoundingClientRect().height}));
   expect(m.scroll).toBeLessThanOrEqual(m.client+1); expect(m.rect).toBeGreaterThan(0);
  }
  for(const amenity of await page.locator('article .rate > span').all()){
   const m=await amenity.evaluate(el=>({scroll:el.scrollWidth,client:el.clientWidth})); expect(m.scroll).toBeLessThanOrEqual(m.client+1);
  }
 }
});

test('REG-02 destination labels retain readable contrast across each viewport and locale',async ({page,lang})=>{
 for(const [width,height] of [[375,812],[390,844],[768,1024],[1024,768],[1280,800],[1440,900]] as const){
  await page.setViewportSize({width,height}); await page.goto('/'+lang); await ready(page);
  for(const card of await page.locator('.place').all()){
   const ratio=await card.evaluate(el=>{
    const text=el.querySelector('.eyebrow')!; const fg=getComputedStyle(text).color.match(/\d+/g)!.map(Number);
    const luminance=(v:number[])=>{const c=v.map(n=>n/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]+.05};
    const f=luminance(fg),bg=getComputedStyle(el,'::before').backgroundImage;
    // Sample pixels under the label after the scrim is composited over its photo.
    const r=document.createRange();r.selectNodeContents(text);const box=r.getBoundingClientRect();
    const canvas=document.createElement('canvas');canvas.width=2;canvas.height=2;const ctx=canvas.getContext('2d')!;
    const image=el.querySelector('img')!;ctx.drawImage(image,Math.max(0,box.left-el.getBoundingClientRect().left),Math.max(0,box.top-el.getBoundingClientRect().top),2,2);
    const px=ctx.getImageData(0,0,2,2).data;const vals=[];for(let i=0;i<16;i+=4)vals.push(luminance([px[i],px[i+1],px[i+2]]));
    return Math.min(...vals.map(b=>Math.max(b/f,f/b)));
   }); expect(ratio).toBeGreaterThanOrEqual(4.5);
  }
 }
});

test('REG-04 rail fade follows real overflow and disappears at the end',async ({page,lang})=>{
 await page.setViewportSize({width:375,height:812}); await page.goto('/'+lang); await ready(page);
 const rail=page.locator('rb-category-rail .rail'); const fade=page.locator('rb-category-rail .fade-cue');
 await expect(fade).toHaveCount(1);
 await rail.evaluate(el=>el.scrollTo({left:el.scrollWidth,behavior:'instant'}));
 await expect(fade).toHaveCount(0);
 const last=page.locator('rb-category-rail button').last(); await expect(last).toBeVisible();
 const box=await last.boundingBox(); expect(box!.x+box!.width).toBeLessThanOrEqual(375);
 await page.screenshot({path:screenshots+lang+'-rail-end.png'});
 await page.setViewportSize({width:1440,height:900}); await expect(fade).toHaveCount(0);
});
