import puppeteer from 'puppeteer-core';
import { fileURLToPath } from 'url';
import { mkdirSync } from 'fs';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = process.env.MPN_BASE ?? 'http://127.0.0.1:8790';
const ROOT = fileURLToPath(new URL('../src/assets/screenshots/', import.meta.url));
const SITE = 'demo-com';

const pages = [
  ['/sites/new', 'sites-new'],
  ['/', 'websites'],
  ['/services', 'services'],
  ['/monitor', 'monitor'],
  ['/firewall', 'firewall'],
  ['/security', 'security'],
  ['/email', 'email'],
  ['/email/cf', 'email-cf'],
  ['/settings', 'settings'],
  [`/sites/${SITE}`, 'site-overview'],
  [`/sites/${SITE}/databases`, 'site-databases'],
  [`/sites/${SITE}/email`, 'site-email'],
  [`/sites/${SITE}/ssl`, 'site-ssl'],
  [`/sites/${SITE}/backups`, 'site-backups'],
  [`/sites/${SITE}/cron`, 'site-cron'],
  [`/sites/${SITE}/logs`, 'site-logs'],
  [`/sites/${SITE}/vhost`, 'site-vhost'],
  [`/sites/${SITE}/wordpress`, 'site-wordpress'],
  [`/sites/${SITE}/terminal`, 'site-terminal'],
  [`/sites/${SITE}/files`, 'site-files'],
];

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--window-size=1440,900'],
  defaultViewport: { width: 1440, height: 900 },
});

try {
  for (const lang of (process.env.MPN_LANGS ?? 'vi,en').split(',')) {
    const out = ROOT + lang + '/';
    mkdirSync(out, { recursive: true });
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setCookie({ name: 'mpn_language', value: lang, url: BASE });

    const shoot = async (path, name) => {
      const res = await page.goto(BASE + path, { waitUntil: 'networkidle2', timeout: 30000 });
      await new Promise((r) => setTimeout(r, 500));
      await page.screenshot({ path: out + name + '.png', fullPage: true });
      console.log(lang, name, res?.status(), page.url().replace(BASE, ''));
    };

    await shoot('/login', 'login');
    await page.type('#user', process.env.MPN_USER);
    await page.type('#password', process.env.MPN_PASS);
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle2' }),
      page.click('button[type=submit]'),
    ]);
    for (const [path, name] of pages) await shoot(path, name);
    await ctx.close();
  }
} catch (e) {
  console.error('ERROR', e.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
