// Screenshots of every panel page used in the docs, in each language.
// MPN_BASE=https://host:2610 MPN_USER=... MPN_PASS=... [MPN_SITE=a-com] [MPN_SHOW_NAME=admin] [MPN_LANGS=vi,en,zh] node scripts/shoot-all.mjs
// The signed-in user's name is replaced in the page by MPN_SHOW_NAME before each shot, so real account names stay out of
// the docs. A page that does not answer 200 at the address asked for is skipped, so it never overwrites a good image.
import puppeteer from 'puppeteer-core';
import { fileURLToPath } from 'url';
import { mkdirSync } from 'fs';

const CHROME = process.env.CHROME ?? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = process.env.MPN_BASE ?? 'http://127.0.0.1:8790';
const ROOT = process.env.MPN_OUTPUT ? process.env.MPN_OUTPUT.replace(/\/$/, '') + '/' : fileURLToPath(new URL('../src/assets/screenshots/', import.meta.url));
const SITE = process.env.MPN_SITE ?? 'demo-com';
const SHOW = process.env.MPN_SHOW_NAME ?? 'admin';

const pages = [
  ['/dashboard', 'dashboard'],
  ['/sites/new', 'sites-new'],
  ['/', 'websites'],
  ['/services', 'services'],
  ['/monitor', 'monitor'],
  ['/firewall', 'firewall'],
  ['/security', 'security'],
  ['/email', 'email'],
  ['/settings', 'settings'],
  ['/users', 'users'],
  ['/activity', 'activity'],
  ['/notify', 'notify'],
  ['/update', 'update'],
  [`/sites/${SITE}`, 'site-overview'],
  [`/sites/${SITE}/databases`, 'site-databases'],
  [`/sites/${SITE}/email`, 'site-email'],
  [`/sites/${SITE}/ssl`, 'site-ssl'],
  [`/sites/${SITE}/backups`, 'site-backups'],
  [`/sites/${SITE}/cron`, 'site-cron'],
  [`/sites/${SITE}/background`, 'site-background'],
  [`/sites/${SITE}/logs`, 'site-logs'],
  [`/sites/${SITE}/vhost`, 'site-vhost'],
  [`/sites/${SITE}/wordpress`, 'site-wordpress'],
  [`/sites/${SITE}/terminal`, 'site-terminal'],
  [`/sites/${SITE}/files`, 'site-files'],
];

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  acceptInsecureCerts: false, // the panel uses a self-signed certificate
  args: ['--no-sandbox', '--window-size=1440,900'],
  defaultViewport: { width: 1440, height: 900 },
});

// Replaces the user name wherever it appears as a whole word in the page's text, titles and form values.
const rename = (page) =>
  page.evaluate((from, to) => {
    const re = new RegExp(`\\b${from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'g');
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) if (re.test(walk.currentNode.nodeValue)) walk.currentNode.nodeValue = walk.currentNode.nodeValue.replace(re, to);
    for (const el of document.querySelectorAll('[title], [aria-label], input[value]')) {
      for (const a of ['title', 'aria-label', 'value']) {
        const v = el.getAttribute(a);
        if (v && re.test(v)) el.setAttribute(a, v.replace(re, to));
      }
    }
    // The avatar shows the first letter of the name.
    for (const el of document.querySelectorAll('header *')) {
      if (el.children.length === 0 && el.textContent.trim() === from[0].toUpperCase()) el.textContent = to[0].toUpperCase();
    }
  }, process.env.MPN_USER, SHOW);

let stage = 'initialization';
try {
  for (const lang of (process.env.MPN_LANGS ?? 'de,en,es,fil,fr,id,ja,ko,pt-BR,ru,th,tr,vi,zh').split(',')) {
    const out = ROOT + (lang === 'pt' ? 'pt-BR' : lang) + '/';
    mkdirSync(out, { recursive: true });
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setCookie({ name: 'mpn_language', value: lang, url: BASE });

    const shoot = async (path, name) => {
      stage = `${lang}: capture ${name}`;
      const res = await page.goto(BASE + path, { waitUntil: 'networkidle2', timeout: 30000 });
      const at = page.url().replace(BASE, '');
      if (res?.status() !== 200 || at.split('?')[0] !== path.split('?')[0]) {
        throw new Error(`${lang} ${name}: HTTP ${res?.status()} at ${at}`);
      }
      await page.evaluate(() => document.fonts.ready);
      await rename(page);
      // The panel footer sticks to the bottom of the viewport, so a full-page shot of a long page would show it in the
      // middle. Make the viewport as tall as the page first so the footer lands at the bottom.
      await page.setViewport({ width: 1440, height: 900 });
      const height = await page.evaluate(() => Math.max(document.documentElement.scrollHeight, document.body.scrollHeight));
      if (height > 900) {
        await page.setViewport({ width: 1440, height });
        await new Promise((r) => setTimeout(r, 300));
      }
      await page.screenshot({ path: out + name + '.png', fullPage: true });
      await page.setViewport({ width: 1440, height: 900 });
      console.log(lang, name, res.status());
    };

    if (process.env.MPN_SETUP_BASE && process.env.MPN_SETUP_KEY) {
      const setup = new URL('/setup', process.env.MPN_SETUP_BASE);
      await page.setCookie({ name: 'mpn_language', value: lang, url: setup.origin });
      setup.searchParams.set('t', process.env.MPN_SETUP_KEY);
      const res = await page.goto(setup.href, { waitUntil: 'networkidle2' });
      if (res?.status() !== 200 || new URL(page.url()).search || !(await page.$('form[action="/setup"]'))) {
        throw new Error(`${lang} setup page was not ready`);
      }
      await page.screenshot({ path: out + 'setup.png', fullPage: true });
    }

    await shoot('/login', 'login');
    stage = `${lang}: login`;
    await page.type('#user', process.env.MPN_USER);
    await page.type('#password', process.env.MPN_PASS);
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle2' }),
      page.click('button[type=submit]'),
    ]);
    if (page.url().includes('/login')) throw new Error('login failed');
    for (const [path, name] of pages) await shoot(path, name);
    stage = `${lang}: file manager interactions`;
    await page.goto(`${BASE}/sites/${SITE}/files?path=htdocs`, { waitUntil: 'networkidle2' });
    await page.evaluate((k) => sessionStorage.removeItem(k), 'mpn-fm-clip:' + SITE);
    await page.reload({ waitUntil: 'networkidle2' });
    await rename(page);
    const shot = async (name) => {
      await rename(page);
      await new Promise((r) => setTimeout(r, 300));
      await page.screenshot({ path: out + name + '.png' });
      console.log(lang, name);
    };
    await shot('site-files');
    await page.evaluate(() => window.scrollTo(0, 0));

    // Right-click on a file: the menu with Cut / Copy (no Paste yet).
    const row = (name) => page.$(`#fm-body tr[data-name="${name}"] td:nth-child(2)`);
    const target = (await row('index.html')) ?? (await page.$('#fm-body tr td:nth-child(2)'));
    await target.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    const box = await target.boundingBox();
    await page.mouse.click(box.x + Math.min(320, box.width * 0.5), box.y + box.height / 2, { button: 'right' });
    await page.waitForSelector('#fm-menu:not([hidden])');
    await page.hover('#fm-menu [data-m=copy]');
    await shot('site-files-menu');

    // Copy two items, then right-click a folder: the clipboard bar and Paste in the menu.
    await page.keyboard.press('Escape');
    await page.evaluate(() => {
      document.querySelectorAll('#fm-body input[name=item]').forEach((c) => { c.checked = false; });
      const files = [...document.querySelectorAll('#fm-body tr[data-dir="0"] input[name=item]')].slice(0, 2);
      files.forEach((c) => { c.checked = true; c.dispatchEvent(new Event('change', { bubbles: true })); });
    });
    await page.click('#fm-sel [data-fm=copy]');
    await page.evaluate(() => {
      document.querySelectorAll('#fm-body input[name=item]').forEach((c) => { c.checked = false; c.dispatchEvent(new Event('change', { bubbles: true })); });
    });
    const dir = await page.$('#fm-body tr[data-dir="1"] td:nth-child(2)');
    await dir.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    const dbox = await dir.boundingBox();
    await page.mouse.click(dbox.x + Math.min(320, box.width * 0.5), dbox.y + dbox.height / 2, { button: 'right' });
    await page.waitForSelector('#fm-menu:not([hidden])');
    await page.hover('#fm-menu [data-m=paste]');
    await shot('site-files-paste');

    await page.keyboard.press('Escape');
    await page.evaluate((k) => sessionStorage.removeItem(k), 'mpn-fm-clip:' + SITE);

    await ctx.close();
  }
} catch (e) {
  const message = String(e?.message ?? '');
  const code = message.match(/net::ERR_[A-Z_]+/)?.[0] ?? (e?.name === 'TimeoutError' ? 'TIMEOUT' : message === 'login failed' ? 'LOGIN_FAILED' : 'CAPTURE_ERROR');
  console.error(`Capture failed at ${stage}: ${code}; no publication performed.`);
  process.exitCode = 1;
} finally {
  await browser.close();
}
