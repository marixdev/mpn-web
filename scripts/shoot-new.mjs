// Screenshots of the pages added in 1.3.0: the activity log, the Telegram alerts and the Services page with its Remove buttons.
// MPN_BASE=https://host:2610 MPN_USER=... MPN_PASS=... node scripts/shoot-new.mjs
import puppeteer from 'puppeteer-core';
import { fileURLToPath } from 'url';
import { mkdirSync } from 'fs';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = process.env.MPN_BASE;
const ROOT = fileURLToPath(new URL('../src/assets/screenshots/', import.meta.url));

const pages = [
  ['/activity', 'activity'],
  ['/notify', 'notify'],
  ['/services', 'services'],
];

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  acceptInsecureCerts: true, // the test machines have the panel's self-signed certificate
  args: ['--no-sandbox', '--window-size=1440,900', '--ignore-certificate-errors'],
  defaultViewport: { width: 1440, height: 900 },
});

try {
  for (const lang of (process.env.MPN_LANGS ?? 'vi,en,zh').split(',')) {
    const out = ROOT + lang + '/';
    mkdirSync(out, { recursive: true });
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setCookie({ name: 'mpn_language', value: lang, url: BASE });
    await page.goto(BASE + '/login', { waitUntil: 'networkidle2', timeout: 30000 });
    await page.type('#user', process.env.MPN_USER);
    await page.type('#password', process.env.MPN_PASS);
    await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }), page.click('button[type=submit]')]);
    for (const [path, name] of pages) {
      const res = await page.goto(BASE + path, { waitUntil: 'networkidle2', timeout: 30000 });
      await new Promise((r) => setTimeout(r, 500));
      await page.screenshot({ path: out + name + '.png', fullPage: true });
      console.log(lang, name, res?.status(), page.url().replace(BASE, ''));
    }
    await ctx.close();
  }
} catch (e) {
  console.error('ERROR', e.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
