const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:3000/grammar?book=destination-b2&unit=des-b2-unit-1', { waitUntil: 'networkidle' });
  
  await page.click('button:has-text("Bài tập thực hành")');
  await page.waitForTimeout(500);

  // Click Section B filter pill
  await page.click('[data-testid="section-filter-B"]');
  await page.waitForTimeout(500);

  const secBlocks = await page.locator('[data-testid="section-block"]').count();
  console.log('Filtered Section B block count (expected 1):', secBlocks);

  const questionsCount = await page.locator('[data-testid="question-item"]').count();
  console.log('Filtered Section B questions count (expected 8):', questionsCount);

  const firstBadge = await page.locator('[data-testid="question-label"]').first().innerText();
  console.log('First badge in Section B:', firstBadge);

  await page.screenshot({ path: 'section_b_filtered.png' });
  console.log('Saved section_b_filtered.png');

  await browser.close();
})();
