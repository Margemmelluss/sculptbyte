import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { studio } from '../content/studio.mjs';

const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href);
const browser = await chromium.launch({headless:true});
try {
  await mkdir('previews',{recursive:true});
  for (const width of [360,768,1440]) {
    const page = await browser.newPage({viewport:{width,height:900}});
    const errors=[];
    page.on('pageerror',e=>errors.push(String(e)));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
    page.on('response',r=>{if(r.status()>=400 && r.url().startsWith('http://127.0.0.1'))errors.push(r.status()+' '+r.url());});
    for (const p of studio.pages) {
      await page.goto('http://127.0.0.1:5173/'+p.path);
      await page.evaluate(()=>document.fonts.ready);
      assert.equal(await page.locator('h1').count(),1);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),width+'px '+p.path);
      if (p.id==='home') {
        await page.screenshot({path:'previews/home-'+width+'.png'});
        assert.equal(await page.locator('.hero-photo img').evaluate(img=>img.complete && img.naturalWidth>0),true);
        if (width<=960) {
          await page.locator('#nav-menu summary').click();
          assert.equal(await page.locator('#nav-menu nav').isVisible(),true);
          await page.keyboard.press('Escape');
          assert.equal(await page.locator('#nav-menu').evaluate(n=>n.open),false);
        }
      }
      if (p.id==='work') {
        await page.getByRole('button',{name:'Student Portfolios'}).click();
        assert.equal(await page.locator('#work-empty').isVisible(),true);
        await page.getByRole('button',{name:'Product Catalogues'}).click();
        assert.equal(await page.locator('.work-card').isVisible(),true);
      }
      if (p.id==='faq') {
        await page.locator('.faq-list summary').first().click();
        assert.equal(await page.locator('.faq-list details[open]').count(),1);
      }
      if (p.id==='pricing') {
        await page.getByRole('link',{name:'Choose Portfolio Pro',exact:true}).click();
        assert.equal(await page.locator('#plan').inputValue(),'portfolio-pro');
        await page.locator('button[type=submit]').click();
        assert.equal(await page.locator('#name').getAttribute('aria-invalid'),'true');
      }
    }
    assert.deepEqual(errors,[]);
    await page.close();
  }
} finally { await browser.close(); }
