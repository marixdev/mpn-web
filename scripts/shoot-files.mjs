// Screenshots of the file manager (list, right-click menu, clipboard bar) in vi, en and zh, from a real panel.
// Usage: MPN_BASE=https://host:2610 MPN_USER=... MPN_PASS=... MPN_SITE=mpanel node scripts/shoot-files.mjs
// Only the page is touched (choosing rows, Copy, opening the menu); nothing is pasted, so no file on the server changes.
import puppeteer from 'puppeteer-core';
import { fileURLToPath } from 'url';
import { mkdirSync } from 'fs';

const CHROME = process.env.CHROME ?? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = process.env.MPN_BASE;
const SITE = process.env.MPN_SITE ?? 'mpanel';
const SHOWN_USER = process.env.MPN_SHOWN_USER ?? 'admin';
const ROOT = fileURLToPath(new URL('../src/assets/screenshots/', import.meta.url));

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  acceptInsecureCerts: true, // the panel's own certificate is self-signed
  args: ['--no-sandbox', '--window-size=1440,900', '--ignore-certificate-errors'],
  defaultViewport: { width: 1440, height: 900 },
});

// The navbar shows the signed-in account; the docs always show "admin".
const renameUser = (page, from, to) => page.evaluate((from, to) => {
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = walk.nextNode());) if (n.nodeValue.trim() === from) n.nodeValue = n.nodeValue.replace(from, to);
}, from, to);

try {
  for (const lang of (process.env.MPN_LANGS ?? 'vi,en,zh').split(',')) {
    const out = ROOT + (lang === 'pt' ? 'pt-BR' : lang) + '/';
    mkdirSync(out, { recursive: true });
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setCookie({ name: 'mpn_language', value: lang, url: BASE });
    await page.goto(BASE + '/login', { waitUntil: 'networkidle2' });
    await page.type('#user', process.env.MPN_USER);
    await page.type('#password', process.env.MPN_PASS);
    await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }), page.click('button[type=submit]')]);
    if (page.url().includes('/login')) throw new Error('login failed');

    await page.goto(`${BASE}/sites/${SITE}/files?path=htdocs`, { waitUntil: 'networkidle2' });
    await page.evaluate((k) => sessionStorage.removeItem(k), 'mpn-fm-clip:' + SITE);
    await page.reload({ waitUntil: 'networkidle2' });
    await renameUser(page, process.env.MPN_USER, SHOWN_USER);
    const shot = async (name) => {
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
  console.error('ERROR', e.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
