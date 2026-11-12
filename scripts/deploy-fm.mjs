// Publishes dist/ to the mpanel.biz site through the panel's own file manager (no root or SSH needed):
// uploads a zip of dist/ into htdocs, extracts it over the current files, then deletes the zip.
// Files that were removed from the build stay on the server.
// Usage: npm run build; tar -a -cf dist.zip -C dist <entries>; MPN_BASE=... MPN_USER=... MPN_PASS=... node scripts/deploy-fm.mjs dist.zip
import puppeteer from 'puppeteer-core';
import { readFileSync } from 'fs';
import { basename } from 'path';

const CHROME = process.env.CHROME ?? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = process.env.MPN_BASE;
const SITE = process.env.MPN_SITE ?? 'mpanel';
const DIR = process.env.MPN_DIR ?? 'htdocs';
const zipPath = process.argv[2];
const zipName = basename(zipPath);

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, acceptInsecureCerts: true, args: ['--ignore-certificate-errors'] });
try {
  const page = await browser.newPage();
  await page.setCookie({ name: 'mpn_language', value: 'en', url: BASE });
  await page.goto(BASE + '/login', { waitUntil: 'networkidle2' });
  await page.type('#user', process.env.MPN_USER);
  await page.type('#password', process.env.MPN_PASS);
  await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }), page.click('button[type=submit]')]);
  if (page.url().includes('/login')) throw new Error('login failed');
  await page.goto(`${BASE}/sites/${SITE}/files?path=${encodeURIComponent(DIR)}`, { waitUntil: 'networkidle2' });

  const data = readFileSync(zipPath).toString('base64');
  const out = await page.evaluate(async ({ site, dir, zipName, data }) => {
    const csrf = document.getElementById('fm').getAttribute('data-csrf');
    const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
    const flash = (html) => {
      const d = new DOMParser().parseFromString(html, 'text/html');
      const el = d.querySelector('[role=alert], [role=status], .alert');
      return el ? el.textContent.replace(/\s+/g, ' ').trim() : '(no message)';
    };
    const form = (o) => { const f = new URLSearchParams({ csrf, dir }); for (const [k, v] of Object.entries(o)) f.append(k, v); return f; };

    const up = new FormData();
    up.append('overwrite', '1');
    up.append('files', new Blob([bytes]), zipName);
    const r1 = await fetch(`/sites/${site}/files/upload?dir=${encodeURIComponent(dir)}&csrf=${encodeURIComponent(csrf)}`, { method: 'POST', body: up, headers: { Accept: 'application/json' } });
    const upload = await r1.json();
    if (!upload.ok) return { upload };
    const r2 = await fetch(`/sites/${site}/files/unzip`, { method: 'POST', body: form({ zip: zipName, overwrite: '1' }) });
    const unzip = flash(await r2.text());
    const r3 = await fetch(`/sites/${site}/files/delete`, { method: 'POST', body: form({ items: zipName }) });
    const del = flash(await r3.text());
    return { upload, unzip, del };
  }, { site: SITE, dir: DIR, zipName, data });
  // The unzip and delete replies are redirects to the list, so check the list itself: the zip must be gone.
  await page.reload({ waitUntil: 'networkidle2' });
  const zipLeft = await page.$(`#fm-body tr[data-name="${zipName}"]`);
  console.log(JSON.stringify({ upload: out.upload, zipRemoved: !zipLeft }, null, 2));
  if (!out.upload?.ok || zipLeft) process.exitCode = 1;
} catch (e) {
  console.error('ERROR', e.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
