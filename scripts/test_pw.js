const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const page = await browser.newPage();
  try {
    console.log('Navigating to http://localhost:3000/grammar?book=destination-b2&unit=des-b2-unit-1...');
    await page.goto('http://localhost:3000/grammar?book=destination-b2&unit=des-b2-unit-1', { waitUntil: 'networkidle', timeout: 30000 });
    
    console.log('Page title:', await page.title());
    await page.screenshot({ path: 'scripts/page_load_debug.png' });
    const bodyText = await page.evaluate(() => document.body.innerText.substring(0, 500));
    console.log('Body text sample:', bodyText);
    const practiceTab = page.locator('button:has-text("Luyện tập")');
    if (await practiceTab.count() > 0) {
      console.log('Clicking practice tab...');
      await practiceTab.click();
    }
    await page.waitForSelector('[data-testid="option-btn"], [data-testid="fill-input"]', { timeout: 10000 });
    const countEl = await page.locator('span:has-text("Câu 1 /")').first();
    const countText = await countEl.textContent();
    console.log('Page loaded successfully! Counter:', countText.trim());
    
    const opts = await page.locator('[data-testid="option-btn"]').allTextContents();
    console.log('Options found:', opts.map(s => s.trim().replace(/\s+/g, ' ')));

    // Click option B (usually goes)
    const optB = page.locator('[data-testid="option-btn"]').nth(1);
    await optB.click();
    console.log('Clicked option B!');
    
    // Check if explanation box appears
    await page.waitForSelector('[data-testid="explanation-box"]', { timeout: 5000 });
    const correctAnsText = await page.locator('[data-testid="correct-answer-text"]').textContent();
    console.log('Answer explanation revealed! Expected answer:', correctAnsText.trim());

    // Test retry button
    const retryBtn = page.locator('[data-testid="retry-question-btn"]');
    console.log('Retry button exists:', await retryBtn.count() > 0);
    await retryBtn.click();
    console.log('Clicked retry button!');

    // Verify option buttons are re-enabled
    const isFirstBtnDisabled = await page.locator('[data-testid="option-btn"]').first().isDisabled();
    console.log('After retry, first button disabled:', isFirstBtnDisabled);
  } catch (err) {
    console.error('Error during test:', err);
  } finally {
    await browser.close();
  }
})();
