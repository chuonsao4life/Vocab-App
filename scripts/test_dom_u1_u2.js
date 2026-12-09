const { chromium } = require('playwright');

async function checkUnit(page, unitId, expectedCount, expectedSections) {
  const url = `http://localhost:3000/grammar?book=destination-b2&unit=${unitId}`;
  console.log(`\nNavigating to ${url}...`);
  await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });

  const practiceTab = page.locator('button:has-text("Bài tập thực hành")');
  if (await practiceTab.count() > 0) {
    await practiceTab.click();
  }

  await page.waitForSelector('[data-testid="section-block"]', { timeout: 10000 });
  const blocks = page.locator('[data-testid="section-block"]');
  const count = await blocks.count();
  console.log(`Found ${count} sections (Expected: ${expectedSections.length})`);

  let totalQuestions = 0;
  for (let i = 0; i < count; i++) {
    const block = blocks.nth(i);
    const sec = await block.getAttribute('data-section');
    const qItems = block.locator('[data-testid="question-item"]');
    const qCount = await qItems.count();
    console.log(`  Section ${sec}: ${qCount} questions`);
    totalQuestions += qCount;
  }
  console.log(`Total questions on DOM: ${totalQuestions} (Expected: ${expectedCount})`);
}

async function main() {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const page = await browser.newPage();

  console.log('=== Checking Unit 1 ===');
  await checkUnit(page, 'des-b2-unit-1', 96, ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']);

  console.log('=== Checking Unit 2 ===');
  await checkUnit(page, 'des-b2-unit-2', 79, ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I']);

  await browser.close();
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
