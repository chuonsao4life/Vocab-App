const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setExtraHTTPHeaders({ 'ngrok-skip-browser-warning': 'true' });
  await page.goto('https://onlooker-sporty-lent.ngrok-free.dev/grammar?book=destination-b2&unit=des-b2-unit-1', { waitUntil: 'networkidle' });

  // If ngrok warning page is shown
  const warningBtn = page.locator('button', { hasText: 'Visit Site' });
  if (await warningBtn.isVisible().catch(() => false)) {
    await warningBtn.click();
    await page.waitForLoadState('networkidle');
  }

  const exTab = page.locator('button', { hasText: 'Bài tập thực hành' });
  await exTab.click();
  await page.waitForTimeout(1000);

  const secBlocks = await page.locator('[data-testid="section-block"]').count();
  console.log('NGROK section blocks count:', secBlocks);
  const labels = await page.locator('[data-testid="question-label"]').allInnerTexts();
  console.log('NGROK labels first 5:', labels.slice(0, 5));
  console.log('NGROK total labels:', labels.length);
  await browser.close();
})();
