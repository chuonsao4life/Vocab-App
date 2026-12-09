const { chromium } = require('playwright');

async function testDom() {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const page = await browser.newPage();
  await page.goto('http://localhost:3000/grammar?book=destination-b2&unit=des-b2-unit-1', { waitUntil: 'networkidle' });

  // Click practice tab
  const practiceTab = page.locator('button:has-text("Bài tập thực hành")');
  if (await practiceTab.count() > 0) {
    await practiceTab.click();
  }

  // Wait for section blocks
  await page.waitForSelector('[data-testid="section-block"]', { timeout: 10000 });

  const sectionBlocks = page.locator('[data-testid="section-block"]');
  const count = await sectionBlocks.count();
  console.log(`Found ${count} section blocks!`);

  for (let i = 0; i < count; i++) {
    const block = sectionBlocks.nth(i);
    const sec = await block.getAttribute('data-section');
    const questions = block.locator('[data-testid="question-item"]');
    const qCount = await questions.count();
    console.log(`  Section ${sec}: ${qCount} questions`);
  }

  await browser.close();
}

testDom().catch(err => {
  console.error('Test error:', err);
  process.exit(1);
});
