import {test, expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
const catalogue = JSON.parse(readFileSync('data/lostnfound.json','utf8'));

test('catalogue preserves all supplied releases, distinct tracks and documented totals', () => {
  expect(catalogue.releases).toHaveLength(17);
  expect(Object.keys(catalogue.tracks)).toHaveLength(26);
  expect(Object.values(catalogue.tracks).reduce((n,t)=>n+(t.streams||0),0)).toBe(1759613);
  for(const [division,count,streams] of [['original',4,33927],['lofi',6,118403],['back',16,1607283]]) {
    const ids = new Set(catalogue.releases.filter(r=>r.division===division).flatMap(r=>r.tracks.map(t=>t.trackId)));
    expect(ids.size).toBe(count);
    expect([...ids].reduce((n,id)=>n+(catalogue.tracks[id].streams||0),0)).toBe(streams);
  }
  expect(catalogue.releases.filter(r=>r.catalogueNumber).map(r=>r.catalogueNumber)).toEqual(['LNF001','LNF002','LNF003']);
  expect(catalogue.releases.filter(r=>r.tracks.some(t=>t.trackId==='eternal-sunshine'))).toHaveLength(2);
  for(const r of catalogue.releases) {
    expect(readFileSync('.'+r.artwork).byteLength).toBeGreaterThan(10000);
    if(r.available) {
      expect(r.spotifyUrl).toMatch(/^https:\/\/open\.spotify\.com\/album\/[a-zA-Z0-9]{22}$/);
      for(const t of r.tracks) expect(t.spotifyUrl).toMatch(/^https:\/\/open\.spotify\.com\/track\/[a-zA-Z0-9]{22}$/);
    } else expect(r.spotifyUrl).toBeNull();
  }
});

test('record shop uses original artwork, independent shelves and direct release links', async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await page.setViewportSize({width:1672,height:1000});
  await page.goto('/lostnfound');
  await expect(page.locator('.shelf')).toHaveCount(3);
  await expect(page.locator('.record')).toHaveCount(17);
  await expect(page.locator('.shelf-original .record')).toHaveCount(3);
  await expect(page.locator('.shelf-lofi .record')).toHaveCount(3);
  await expect(page.locator('.shelf-back .record')).toHaveCount(11);
  for(const release of catalogue.releases) {
    const record=page.locator('#release-'+release.id);
    const cover=record.locator('.cover');
    await cover.scrollIntoViewIfNeeded();
    const image=cover.locator('img');
    await expect(image).toHaveAttribute('src',release.artwork);
    await expect.poll(()=>image.evaluate(e=>e.complete && e.naturalWidth===600 || e.complete && e.naturalWidth>0)).toBe(true);
    if(release.available)await expect(cover).toHaveAttribute('href',release.spotifyUrl);
    else await expect(cover).toHaveRole('button');
  }
  const first=page.locator('.shelf-original .shelf-scroll');
  const back=page.locator('.shelf-back .shelf-scroll');
  await first.evaluate(e=>e.scrollLeft=0);
  const start=await first.evaluate(e=>e.scrollLeft);
  await back.evaluate(e=>e.scrollLeft=600);
  expect(await first.evaluate(e=>e.scrollLeft)).toBe(start);
  expect(await back.evaluate(e=>e.scrollLeft)).toBeGreaterThan(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test('hover panel, EP track links, keyboard, dismissal and label navigation work',async({page})=>{
  await page.goto('/lostnfound');
  const colors=page.locator('#release-colors-of-life');
  await colors.locator('.cover').hover();
  const panel=page.locator('#release-panel');
  await expect(panel).toBeVisible();
  await expect(panel.getByRole('heading')).toHaveText('colors of life');
  await panel.locator('summary').click();
  await expect(panel.locator('.track-list li')).toHaveCount(4);
  const release=catalogue.releases.find(r=>r.id==='colors-of-life');
  for(const [i,t] of release.tracks.entries())await expect(panel.locator('.track-list a').nth(i)).toHaveAttribute('href',t.spotifyUrl);
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  const toggle=page.locator('#release-lies .info-toggle');
  await toggle.focus();await page.keyboard.press('Enter');
  await expect(panel).toBeVisible();
  await expect(panel.getByRole('button',{name:'Close release details'})).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();await expect(toggle).toBeFocused();
  await page.getByRole('button',{name:'ARTISTS',exact:true}).click();
  await expect(page.locator('#artists-dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#artists-dialog')).toBeHidden();
  await page.getByRole('button',{name:'ABOUT',exact:true}).click();
  await expect(page.locator('#about-dialog')).toBeVisible();
  await page.getByRole('button',{name:'Close about',exact:true}).click();
  await expect(page.locator('#about-dialog')).toBeHidden();
});

test('mobile shelves swipe independently, taps reveal details and unavailable releases have no streaming link',async({browser})=>{
  const context=await browser.newContext({hasTouch:true,viewport:{width:390,height:844},baseURL:process.env.TEST_URL||'http://127.0.0.1:4173'});
  const page=await context.newPage();await page.goto('/lostnfound');
  const scroll=page.locator('.shelf-original .shelf-scroll');
  const otherScroll=page.locator('.shelf-lofi .shelf-scroll');
  const bounds=await scroll.boundingBox();
  const cdp=await context.newCDPSession(page);
  const y=Math.round(bounds.y+bounds.height*.55);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:340,y}]});
  for(const x of [310,260,210,160,100])await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await expect.poll(()=>scroll.evaluate(e=>e.scrollLeft)).toBeGreaterThan(0);
  expect(await otherScroll.evaluate(e=>e.scrollLeft)).toBe(0);
  const record=page.locator('#release-seize-the-day');
  await record.locator('.cover').scrollIntoViewIfNeeded();
  await record.locator('.cover').tap();
  await expect(page.locator('#release-panel')).toBeVisible();
  await expect(page).toHaveURL(/\/lostnfound\/?$/);
  await expect(page.locator('#release-panel .listen')).toHaveAttribute('href',catalogue.releases[0].spotifyUrl);
  const box=await page.locator('#release-panel').boundingBox();expect(box.x).toBeGreaterThanOrEqual(0);expect(box.x+box.width).toBeLessThanOrEqual(390);
  await page.getByRole('button',{name:'Close release details'}).tap();await expect(page.locator('#release-panel')).toBeHidden();
  const sailor=page.locator('#release-sailor-song');await sailor.locator('.cover').scrollIntoViewIfNeeded();await sailor.locator('.cover').tap();
  await expect(page.locator('#release-panel .availability')).toContainText('Currently unavailable');
  await expect(page.locator('#release-panel a')).toHaveCount(0);
  await page.locator('.shop-header').tap();await expect(page.locator('#release-panel')).toBeHidden();
  for(const width of [360,390,768]){
    await page.setViewportSize({width,height:844});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  }
  await context.close();
});
