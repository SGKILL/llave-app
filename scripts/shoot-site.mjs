import { chromium } from 'playwright';
import fs from 'node:fs';

const URL = process.env.URL ?? 'http://localhost:4173/';
const dir = '/tmp/opencode/site';
fs.mkdirSync(dir, { recursive: true });

const browser = await chromium.launch();
const sizes = [
  { name: 'desktop', width: 1440, height: 960 },
  { name: 'laptop', width: 1024, height: 800 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 },
  { name: 'small', width: 360, height: 780 },
];

for (const size of sizes) {
  const context = await browser.newContext({
    viewport: { width: size.width, height: size.height },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2200);
  await page.screenshot({ path: `${dir}/${size.name}-hero.png` });
  // Recorrer la página para disparar los reveals whileInView antes de la captura completa.
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  const step = size.height;
  for (let y = 0; y < total; y += step) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(220);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${dir}/${size.name}-full.png`, fullPage: true });
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  console.log(size.name, JSON.stringify(overflow), 'errors:', errors.length ? errors.slice(0, 5) : 'none');
  await context.close();
}

await browser.close();
console.log('done →', dir);
