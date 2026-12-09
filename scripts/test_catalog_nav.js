const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:3000/grammar', { waitUntil: 'networkidle' });
  
  // Find Destination B2 card button "Xem danh sách Unit"
  const desB2Card = page.locator('.curriculum-card', { hasText: 'Destination B2' });
  await desB2Card.locator('button', { hasText: 'Xem danh sách Unit' }).click();
  await page.waitForTimeout(500);

  const unitCards = await page.locator('.grid > div').allInnerTexts();
  console.log('Units shown in Destination B2:');
  unitCards.slice(0, 5).forEach((t, i) => console.log(`Card ${i + 1}:\n`, t));
  await browser.close();
})();
