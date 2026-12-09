const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:3000/grammar?book=destination-b2&unit=des-b2-unit-1', { waitUntil: 'networkidle' });
  await page.click('button:has-text("Bài tập thực hành")');
  await page.waitForTimeout(1000);

  const sections = await page.$$eval('[data-testid="section-block"]', blocks => 
    blocks.map(b => ({
      section: b.getAttribute('data-section'),
      header: b.querySelector('h3')?.innerText,
      rubric: b.querySelector('span.font-bold.text-primary')?.nextElementSibling?.innerText || b.querySelector('.bg-surface-card')?.innerText,
      firstQuestionBadge: b.querySelector('[data-testid="question-label"]')?.innerText,
      questionCount: b.querySelectorAll('[data-testid="question-item"]').length
    }))
  );
  console.log(JSON.stringify(sections, null, 2));
  await browser.close();
})();
