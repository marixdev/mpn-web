// Screenshots of every panel page used in the docs, in each language.
// MPN_BASE=https://host:2610 MPN_USER=... MPN_PASS=... [MPN_SITE=a-com] [MPN_SHOW_NAME=admin] [MPN_LANGS=vi,en,zh] node scripts/shoot-all.mjs
// The signed-in user's name is replaced in the page by MPN_SHOW_NAME before each shot, so real account names stay out of
// the docs. A page that does not answer 200 at the address asked for is skipped, so it never overwrites a good image.
import puppeteer from 'puppeteer-core';
import { fileURLToPath } from 'url';
import { mkdirSync } from 'fs';

const CHROME = process.env.CHROME ?? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = process.env.MPN_BASE ?? 'http://127.0.0.1:8790';
const ROOT = fileURLToPath(new URL('../src/assets/screenshots/', import.meta.url));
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
  acceptInsecureCerts: true, // the panel uses a self-signed certificate
  args: ['--no-sandbox', '--window-size=1440,900', '--ignore-certificate-errors'],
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

try {
  for (const lang of (process.env.MPN_LANGS ?? 'vi,en,zh').split(',')) {
    const out = ROOT + (lang === 'pt' ? 'pt-BR' : lang) + '/';
    mkdirSync(out, { recursive: true });
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setCookie({ name: 'mpn_language', value: lang, url: BASE });

    const shoot = async (path, name) => {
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
      console.log(lang, name, res.status(), at);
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
    await page.type('#user', process.env.MPN_USER);
    await page.type('#password', process.env.MPN_PASS);
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle2' }),
      page.click('button[type=submit]'),
    ]);
    if (page.url().includes('/login')) throw new Error('login failed');
    for (const [path, name] of pages) await shoot(path, name);
    await ctx.close();
  }
} catch (e) {
  console.error('ERROR', e.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
