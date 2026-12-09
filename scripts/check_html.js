const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:3000/grammar?book=destination-b2&unit=des-b2-unit-1', { waitUntil: 'networkidle' });
  await page.click('button:has-text("Bài tập thực hành")');
  await page.waitForTimeout(1000);

  const html = await page.evaluate(() => {
    const el = document.querySelector('[data-testid="section-block"]');
    return el ? el.outerHTML : 'NOT_FOUND';
  });
  console.log('FIRST SECTION BLOCK HTML:');
  console.log(html.substring(0, 800));
  await browser.close();
})();
