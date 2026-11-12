import puppeteer from 'puppeteer-core';

const b = await puppeteer.launch({ executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', args: ['--no-sandbox'] });
const p = await b.newPage();
const errors = [];
p.on('pageerror', (e) => errors.push(e.message));
p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await p.setViewport({ width: 1366, height: 900 });
for (const theme of ['dark', 'light']) {
	await p.goto('http://localhost:4321/', { waitUntil: 'networkidle0' });
	await p.evaluate((t) => { document.documentElement.dataset.theme = t; localStorage.setItem('starlight-theme', t); }, theme);
	await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } scrollTo(0, 0); });
	await new Promise((r) => setTimeout(r, 400));
	await p.screenshot({ path: `prev-${theme}.png`, fullPage: true });
}
await p.setViewport({ width: 390, height: 800 });
await p.goto('http://localhost:4321/', { waitUntil: 'networkidle0' });
console.log('mobile overflow:', await p.evaluate(() => document.documentElement.scrollWidth > innerWidth));
console.log('errors:', errors);
await b.close();
