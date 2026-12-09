const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  
  await page.goto('http://localhost:3000/grammar?book=destination-b2&unit=des-b2-unit-1', { waitUntil: 'networkidle' });
  
  // Click tab exercises
  const exTab = page.locator('button', { hasText: 'Bài tập thực hành' });
  await exTab.click();
  await page.waitForTimeout(1000);
  
  await page.screenshot({ path: 'unit1_screenshot.png', fullPage: false });
  console.log('Screenshot saved to unit1_screenshot.png');
  
  const secBlocks = await page.locator('[data-testid="section-block"]').count();
  console.log('data-testid="section-block" count:', secBlocks);
  
  const secHeaders = await page.locator('h3:has-text("Section"), [data-testid="section-block"] h3').allInnerTexts();
  console.log('Section headers:', secHeaders);

  const labels = await page.locator('[data-testid="question-label"]').allInnerTexts();
  console.log('First 5 question labels:', labels.slice(0, 5));
  console.log('Total question labels:', labels.length);
  
  await browser.close();
})();
