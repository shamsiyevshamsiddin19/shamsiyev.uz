import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN || chromium.executablePath(),args:['--enable-unsafe-swiftshader']});
const url=process.argv[2]||'http://127.0.0.1:4912/';
try {
  const errors=[];
  const page=await browser.newPage({viewport:{width:1440,height:900}, reducedMotion:'reduce'});
  page.setDefaultTimeout(8000);
  page.on('pageerror',error=>errors.push(error.message));
  page.on('response',response=>{if(response.status()>=400) errors.push(response.url())});
  await page.goto(url,{waitUntil:'networkidle'});
  await page.waitForSelector('.room.ready canvas');
  if(process.env.PREVIEW_DIR) await page.screenshot({path:process.env.PREVIEW_DIR+'/desktop.png'});
  const room=page.locator('.room');
  await page.click('.hint');
  await page.waitForFunction(()=>getComputedStyle(document.querySelector('.spot span')).opacity==='1');
  await page.click('#lamp');
  assert.equal(await page.getAttribute('#lamp','aria-pressed'),'false');
  await page.waitForTimeout(250);
  await page.click('#expand');
  await page.waitForSelector('.studio.expanded');
  assert.equal(await page.locator('header').isVisible(),false);
  assert.equal(await page.locator('.room canvas').isVisible(),true);
  assert.equal(await page.locator('.room img').isVisible(),false);
  if(process.env.PREVIEW_DIR) await page.screenshot({path:process.env.PREVIEW_DIR+'/expanded.png'});
  await page.keyboard.press('Escape');
  assert.equal(await page.getAttribute('#expand','aria-expanded'),'false');
  for (const width of [1920,1366,1024,820,768,390,360,320]){
    await page.setViewportSize({width,height:844});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
    if(width===390){
      await page.click('#lamp');
      await page.click('.hint');
      await page.waitForTimeout(270);
      if(process.env.PREVIEW_DIR) await page.screenshot({path:process.env.PREVIEW_DIR+'/phone.png'});
      await page.click('#menu');
      await page.click('nav a:nth-child(2)');
      assert.equal(await page.getAttribute('#menu','aria-expanded'),'false');
    }
    if(width===320 || width===1366){
      for(const spot of await room.locator('a').all()){
        await page.click('#expand');
        await spot.click();
        assert.equal(new URL(page.url()).hash,await spot.getAttribute('href'));
        assert.equal(await page.getAttribute('#expand','aria-expanded'),'false');
      }
      await page.locator('footer a').click();
      await page.waitForTimeout(250);
    }
    console.log(width,'OK');
  }
  assert.deepEqual(errors,[]);
  const fallback=await browser.newPage();
  await fallback.addInitScript(()=>{window.WebGL2RenderingContext=undefined});
  await fallback.goto(url);
  fallback.setDefaultTimeout(8000);
  await fallback.waitForSelector('.room img');
  await fallback.click('#lamp');
  assert(await fallback.locator('.room.dim img').isVisible());
  await fallback.locator('.spot').first().click();
  assert.equal(new URL(fallback.url()).hash,'#loyihalar');
  console.log('WebGL, reduced motion, fallback OK');
} finally {
  await browser.close();
}
