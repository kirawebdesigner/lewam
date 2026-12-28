import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)(
  process.env.PW_PATH || 'playwright',
);
const browser = await chromium.launch({ channel: 'chrome' });
try {
  for (const width of [1366, 375]) {
    const page = await browser.newPage({
      viewport: { width, height: 820 },
      offline: !process.env.LEWAM_HOSTED_TEST,
    });
    page.setDefaultTimeout(12000);
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('request', (r) => {
      if (!process.env.LEWAM_HOSTED_TEST && r.url().startsWith('http'))
        errors.push(r.url());
    });
    const click = async (text) => {
      await page.getByText(text, { exact: true }).first().click();
      await page.waitForTimeout(80);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        text,
      );
    };
    const check = (text) =>
      page.getByText(text, { exact: true }).first().waitFor();
    await page.goto(
      process.env.LEWAM_HOSTED_TEST
        ? 'https://lewam-sandbox-okbj01.v2.appdeploy.ai/'
        : pathToFileURL('../../LEWAM-Investor.html').href,
      { waitUntil: 'domcontentloaded', timeout: 60000 },
    );
    await click('Merchant view');
    await page.locator('.recharts-bar-rectangle').first().waitFor();
    const total = () =>
      page
        .locator('.numbers strong')
        .first()
        .innerText()
        .then((s) => Number(s.replace(/[^0-9.]/g, '')));
    const before = await total();
    await click('Guided setup');
    await click('Simulate verification');
    await click('Confirm profile');
    await click('Finish setup');
    await click('Open payment links');
    await click('Create sample link');
    await click('Preview checkout');
    assert(
      await page.getByText('Simulate approval', { exact: true }).isDisabled(),
    );
    await click('Select monthly renewal');
    await click('Simulate approval');
    await click('Simulate empty wallet');
    await click('View merchant results');
    await check('0.00 ETB');
    await click('Continue simulation');
    await click('Top up and retry when due');
    await click('View merchant results');
    await check('500.00 ETB');
    await check('Day 31 · invoice.paid');
    assert.equal(await total(), before + 500);
    await click('View all →');
    await page.getByRole('tab', { name: 'Recovered' }).click();
    await click('inv_0500');
    await check('One successful charge');
    if (!process.env.LEWAM_HOSTED_TEST) {
      await click('Simulate refund');
      await click('Keep payment');
      await click('Simulate refund');
      await click('Confirm simulated refund');
      await check(
        'Full refund simulated · Net 0.00 ETB. Membership remains active.',
      );
      await click('Overview');
      assert.equal(await total(), before);
      await check('Refunded · 500.00 ETB');
      await click('Transactions');
      await page.getByRole('tab', { name: 'Refunded' }).click();
      await click('inv_0500');
      assert.equal(
        await page.getByText('Simulate refund', { exact: true }).count(),
        0,
      );
      await click('Developers');
      await check('inv_0500 · payment.refunded');
    }
    await click('Customers');
    await check('cus_0500');
    await click('Subscriptions');
    await click('Developers');
    await check('inv_0500 · invoice.paid');
    await click('Overview');
    await click('See API examples →');
    await click('Return to demo');
    await click('Run another simulation');
    await click('Simulate mandate approval');
    await click('Simulate empty wallet');
    for (let i = 0; i < 3; i++) await click('Retry with empty wallet');
    await check('Canceled');
    await click('View merchant results');
    assert.equal(await total(), before);
    await click('View demo');
    await click('Run another simulation');
    await click('Simulate mandate approval');
    await click('Day 30 · Renew successfully');
    await click('View merchant results');
    await check('Day 30 · invoice.paid');
    await page.reload();
    await check('0.00 ETB');
    assert.deepEqual(errors, []);
    console.log(
      width,
      'PASS onboarding, checkout, dashboard, recovery, cancellation, guide and reset',
    );
  }
} finally {
  await browser.close();
}
