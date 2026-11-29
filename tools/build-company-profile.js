// Regenerates Envisor-Company-Profile.pdf from company-profile.html.
// Usage: node tools/build-company-profile.js   (requires Playwright + Chromium)
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const root = path.resolve(__dirname, '..');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('file://' + path.join(root, 'company-profile.html'), { waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 30000 });
  await page.waitForTimeout(500);
  const sheets = await page.evaluate(() => document.querySelectorAll('.sheet').length);
  await page.pdf({ path: path.join(root, 'Envisor-Company-Profile.pdf'), preferCSSPageSize: true, printBackground: true });
  await browser.close();
  if (errors.length) { console.error('Page errors:', errors); process.exit(1); }
  console.log('Wrote Envisor-Company-Profile.pdf with', sheets, 'pages');
})();
