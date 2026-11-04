const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const page = await browser.newPage();
  await page.goto('https://luyennguphap.com/ngu-phap/thi-hien-tai-hoan-thanh', { waitUntil: 'networkidle', timeout: 30000 });
  
  const structure = await page.evaluate(() => {
    // Look for blockquotes, tables, strong tags, code tags, or definition boxes
    const tables = Array.from(document.querySelectorAll('table')).map(t => t.innerText.substring(0, 300));
    const blockquotes = Array.from(document.querySelectorAll('blockquote')).map(b => b.innerText.substring(0, 300));
    const examples = Array.from(document.querySelectorAll('ul > li')).slice(0, 10).map(li => li.innerText);
    const summary = document.querySelector('p')?.innerText;
    return { tables, blockquotes, examples, summary };
  });
  console.log('Structure:', JSON.stringify(structure, null, 2));

  await browser.close();
})();
