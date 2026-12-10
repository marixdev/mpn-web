// Shared login for Mini-panel V1/V2. Never log credentials or response bodies.
export async function loginPanel(page, user, password) {
  const form = 'form[action="/login"]';
  await page.waitForSelector(form + ' #user');
  for (const [selector, value] of [['#user', user], ['#password', password]]) {
    await page.$eval(form + ' ' + selector, el => { el.value = ''; });
    await page.type(form + ' ' + selector, value);
  }
  const origin = new URL(page.url()).origin;
  const [response] = await Promise.all([
    page.waitForResponse(r => new URL(r.url()).origin === origin && new URL(r.url()).pathname === '/login' && r.request().method() === 'POST', {timeout: 30000}),
    page.click(form + ' button[type=submit]'),
  ]);
  const status = response.status();
  console.log('Panel login POST status:', status);
  if (status === 401) throw new Error('AUTH_REJECTED');
  if (status === 429) throw new Error('AUTH_RATE_LIMITED');
  if (status === 200) {
    const html = await response.text();
    if (/action=["']\/login\/2fa["']/.test(html)) throw new Error('AUTH_2FA_REQUIRED');
    throw new Error('AUTH_UNEXPECTED_200');
  }
  if (status !== 303 && status !== 302) throw new Error('AUTH_UNEXPECTED_STATUS');
  await page.waitForFunction(() => location.pathname !== '/login' && document.readyState === 'complete', {timeout: 30000});
  if (new URL(page.url()).origin !== origin) throw new Error('AUTH_UNEXPECTED_ORIGIN');
  console.log('Panel login redirect successful');
}
