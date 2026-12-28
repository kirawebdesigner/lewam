const { chromium } = require(process.env.PW_PATH || 'playwright-core');
const assert = require('node:assert/strict');
(async () => {
  const { createServer } = await import('vite');
  const server = await createServer({
    server: { port: 5198, host: '127.0.0.1', open: false },
  });
  await server.listen();
  let browser;
  try {
    browser = await chromium.launch();
    for (const width of [1280, 390]) {
      const page = await browser.newPage({ viewport: { width, height: 850 } });
      page.setDefaultTimeout(12000);
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      let status = 200;
      const records = {
        '/session': {
          merchants: [
            { id: 'm1', business_name: 'Abeba Studio', role: 'owner' },
          ],
        },
        '/merchants/m1/api-keys': { data: [] },
        '/merchants/m1/onboarding': { submission: null },
        '/merchants/m1/overview': {
          collected_minor: '15025',
          customers: 1,
          active: 1,
          past_due: 0,
          daily: [{ day: '2026-12-15', amount: '15025' }],
          invoices: [
            {
              id: 'inv1',
              number: 'INV-01',
              amount_due: 15025,
              status: 'paid',
              created_at: '2026-12-15T23:00:00Z',
            },
          ],
        },
      };
      await page.route('**/v1/**', (route) => {
        const path = new URL(route.request().url()).pathname.slice(
          '/v1/portal'.length,
        );
        if (!records[path]) errors.push(path);
        return route.fulfill({
          status: path.endsWith('overview') ? status : 200,
          json: records[path] || {},
        });
      });
      const url = 'http://127.0.0.1:5198/portal-react/?api=local';
      await page.goto(url + '#overview');
      await page.getByRole('heading', { name: 'ETB 150.25' }).waitFor();
      await page.getByText('16 Dec 2026').waitFor();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      await page.getByText('View invoices', { exact: false }).first().click();
      await page.getByText('INV-01').waitFor();
      await page
        .getByText('Up to 25 newest invoices', { exact: false })
        .waitFor();
      status = 503;
      await page.getByText('Refresh', { exact: true }).click();
      await page.getByRole('alert').waitFor();
      assert.equal(await page.getByText('INV-01').count(), 0);
      status = 200;
      await page.getByText('Retry', { exact: true }).click();
      await page.getByText('INV-01').waitFor();
      status = 401;
      await page.getByText('Refresh', { exact: true }).click();
      await page.waitForURL('**#login');
      assert.deepEqual(errors, []);
      await page.close();
      console.log('Local API fixture passed', width);
    }
  } finally {
    await browser?.close();
    await server.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
