const { chromium } = require(process.env.PW_PATH || 'playwright-core');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch();
  try {
    for (const width of [1440, 390, 320]) {
      const p = await browser.newPage({ viewport: { width, height: 900 } });
      const errors = [];
      p.on('pageerror', (e) => console.error(e) || errors.push(e.message));
      p.on('request', (r) => {
        if (r.url().includes('/v1/')) errors.push('Unexpected API call');
      });
      p.setDefaultTimeout(3000);
      const click = async (text) =>
        p.getByText(text, { exact: true }).first().click();
      const go = async (name) => {
        if (width < 961) await click('Menu');
        await p.locator('aside a[href="#' + name + '"]').click();

        await p.waitForURL('**/#' + name);
        await p.locator('main[data-page=' + name + ']').waitFor();
      };
      const fill = (name, value) =>
        p.locator('[name="' + name + '"]').fill(value);
      const check = async (name) => {
        await p.waitForTimeout(100);
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          name + ' overflow ' + width,
        );
        if (process.env.SHOTS)
          await p.screenshot({
            path: process.env.SHOTS + '/' + name + width + '.png',
          });
        assert.deepEqual(errors, []);
      };
      await p.goto(process.env.UI_URL || 'http://127.0.0.1:4176/');
      await p.waitForSelector('h1');
      await p.evaluate(() => document.fonts.ready);
      await check('home');
      if (width === 1440) {
        const tilt = () =>
          p.locator('.device').evaluate((el) => getComputedStyle(el).transform);
        const start = await tilt();
        await p.mouse.wheel(0, 440);
        await p.waitForFunction(
          (initial) =>
            getComputedStyle(document.querySelector('.device')).transform !==
            initial,
          start,
        );
        await p.emulateMedia({ reducedMotion: 'reduce' });
        assert.equal(await tilt(), start);
        await p.evaluate(() => window.scrollTo(0, 0));
      }
      for (const [outcome, event] of [
        ['Past due', 'invoice.payment_failed'],
        ['Recovered', 'invoice.paid'],
        ['Paid', 'invoice.paid'],
      ]) {
        await p.getByRole('tab', { name: outcome, exact: true }).click();
        await p
          .getByRole('tabpanel', { name: outcome, exact: true })
          .getByText(event, { exact: true })
          .waitFor();
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
      }
      const questions = p.locator('.answers button');
      assert.equal(await questions.count(), 4);
      for (const q of await questions.all()) {
        await q.click();
        assert.equal(await q.getAttribute('aria-expanded'), 'true');
        await q.click();
      }
      if (process.env.SHOTS)
        await p.screenshot({
          path: process.env.SHOTS + '/full-lewam' + width + '.png',
          fullPage: true,
        });
      await click('Read API docs');
      await p.getByText('Read an invoice').waitFor();
      await click('lewam');
      await click('Try the demo');
      await click('Simulate mandate approval');
      await click('Simulate empty wallet');
      for (let i = 0; i < 3; i++) await click('Retry with empty wallet');
      await click('Run another simulation');
      await click('Simulate mandate approval');
      await click('Day 30 · Renew successfully');
      await p.getByText(/invoice.paid · inv_0500 · ETB 500/).waitFor();
      await click('Inspect the paid event');
      assert.match(await p.locator('main').innerText(), /inv_0500/);
      await check('docs');
      await click('Get started');
      await click('Continue');
      await p.getByLabel('Verification code').fill('222222');
      await click('Verify and continue');
      await p.getByRole('alert').waitFor();
      await p.getByLabel('Verification code').clear();
      await p.getByLabel('Verification code').fill('123456');
      await click('Verify and continue');
      await go('settings');
      await fill('business_type', 'Studio');
      await click('Submit for review');
      await click('Return to setup');
      await click('Explore demo');
      await click('Return to setup');
      await p.getByText('1 of 6').waitFor();
      await check('setup');
      for (const [page, name, value, btn] of [
        ['plans', 'Monthly', '500', 'Create plan'],
        ['customers', 'Abeba', '+251900000000', 'Add customer'],
        ['team', 'Test', '+251900000000', 'Preview invitation'],
      ]) {
        await go(page);
        await fill('name', name);
        await fill('value', value);
        await click(btn);
      }
      await click('Withdraw');
      await go('subscriptions');
      await click('Simulate consent and subscribe');
      await go('payments');
      await click('Simulate empty wallet');
      await go('recovery');
      await click('Top up and retry');
      await go('invoices');
      await click('View invoice');
      await check('invoice');
      await go('events');
      await fill('url', 'https://example.org/events');
      await click('Save preview endpoint');
      await go('api-keys');
      await fill('keyName', 'Demo');
      await click('Create key');
      await click('Hide key');
      await click('Revoke');
      await click('Confirm revoke');
      await go('overview');
      await p.getByRole('heading', { name: 'ETB 500.00' }).waitFor();
      await go('setup');
      await click('Explore demo');
      await click('Run another simulation');
      await click('Simulate mandate approval');
      await click('Day 30 · Renew successfully');
      await click('Return to setup');
      await go('overview');
      await p.getByRole('heading', { name: 'ETB 500.00' }).waitFor();
      await check('dashboard');
      await click('Sign out');
      await click('Review preview');
      await click('Request missing details');
      await click('Escalate');
      await check('review');
      console.log('Passed', width);
      await p.close();
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});

