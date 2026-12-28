import mark from '../brand/logo/mark-green.svg';
import { LandingDetails } from './landing-details';
import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code01,
  Receipt,
} from '@untitledui/icons';
import { Button } from './components/ui/button';

export function Brand() {
  return (
    <a href="#home" className="wordmark" aria-label="LEWAM home">
      <img src={mark} alt="" width="32" height="32" />
      lewam
    </a>
  );
}
export function Header({ account, page }) {
  return (
    <header className="wrap top" data-landing={page === 'home'}>
      <Brand />
      <nav>
        <a href="#demo" aria-current={page === 'demo' ? 'page' : undefined}>
          Interactive demo
        </a>
        <a href="#docs" aria-current={page === 'docs' ? 'page' : undefined}>
          Documentation
        </a>
      </nav>
      {account ? (
        <a className="btn" href="#setup">
          Workspace <ArrowRight />
        </a>
      ) : (
        <>
          <a href="#login">Sign in</a>
          <a className="btn" href="#signup">
            Get started <ArrowRight />
          </a>
        </>
      )}
    </header>
  );
}

function RenewalPhone() {
  return (
    <div className="device-stage">
      <div className="glass-drop near" />
      <div className="glass-drop far" />
      <div className="device">
        <div className="screen">
          <div className="phone-bar">
            <b>9:41</b>
            <i />
            <span>▴ ▰</span>
          </div>
          <div className="phone-brand">ልዋም &nbsp; lewam</div>
          <div className="receipt-face">
            <span className="seal">
              <Check />
            </span>
            <b>Renewal paid</b>
            <strong>
              500.00 <span>ETB</span>
            </strong>
            <small>Abeba Studio · Monthly plan</small>
            <dl>
              <div>
                <dt>Payment method</dt>
                <dd>Telebirr</dd>
              </div>
              <div>
                <dt>Invoice</dt>
                <dd>inv_0500</dd>
              </div>
              <div>
                <dt>Billing cycle</dt>
                <dd>Monthly</dd>
              </div>
            </dl>
            <a href="#docs" className="event-link">
              <Code01 /> invoice.paid <ArrowUpRight />
            </a>
            <small>Sandbox preview</small>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Home({ account, showcase = false }) {
  return (
    <main className="landing">
      <section className="summit">
        <div className="wrap hero">
          <div className="pitch">
            <div className="origin">
              <span className="flag" /> ልዋም &nbsp; / &nbsp; Made for Ethiopia
            </div>
            <h1 tabIndex="-1">
              Recurring
              <br />
              payments for
              <br />
              <em>Telebirr.</em>
            </h1>
            <p>
              One customer approval. Monthly renewals in birr. See how
              subscriptions and missed payments work in the sandbox.
            </p>
            <div className="row actions">
              <a href="#demo" className="btn">
                Try the demo <ArrowRight />
              </a>
              <a href="#docs" className="btn secondary">
                <Code01 /> Read API docs
              </a>
            </div>
          </div>
          <RenewalPhone />
        </div>
      </section>
      <section className="wrap story">
        <div>
          <div className="eyebrow">THE BILLING CYCLE</div>
          <h2>
            How billing
            <br />
            <em>works.</em>
          </h2>
        </div>
        <div>
          {[
            'Get customer consent',
            'Renew the subscription',
            'Handle a missed payment',
          ].map((t, i) => (
            <article key={t}>
              <span>0{i + 1}</span>
              <div>
                <h3>{t}</h3>
                <p>
                  {
                    [
                      'The customer approves a recurring mandate in Telebirr. Their PIN stays in the app.',
                      'See the invoice in your dashboard and the matching event in your integration.',
                      'Follow the retry schedule or simulate a wallet top-up in the demo.',
                    ][i]
                  }
                </p>
              </div>
            </article>
          ))}
          <a
            className="link"
            href={account ? '#setup' : showcase ? '#merchant' : '#signup'}
          >
            {account
              ? 'Return to setup'
              : showcase
                ? 'View sample merchant'
                : 'Create a sandbox workspace'}{' '}
            <ArrowRight />
          </a>
        </div>
      </section>
      <LandingDetails account={account} showcase={showcase} />
    </main>
  );
}

const initial = { stage: 0, attempt: 0 };
export function Demo({ demo, update, account, showcase = false }) {
  const { stage, attempt } = demo;
  const paid = stage === 3,
    canceled = attempt === 4;
  const status = [
    'Awaiting consent',
    'Mandate active',
    canceled ? 'Canceled' : 'Past due',
    demo.refunded ? 'Refunded' : 'Paid',
  ][stage];
  const next = (stage, attempt = 0) => update({ stage, attempt });
  return (
    <main className="wrap inner">
      <div className="eyebrow">INTERACTIVE DEMO · SIMULATED DATA</div>
      <h1 tabIndex="-1">
        A month in <em>seconds.</em>
      </h1>
      <p>
        No SMS, bank connection or real payments. Choose how the renewal plays
        out.
      </p>
      <div className="pair">
        <section className="box stack">
          <div className="split">
            <Receipt />
            <b>{status}</b>
          </div>
          <h2>ETB 500.00</h2>
          <p>Abeba Studio · Monthly membership</p>
          {stage >= 2 && (
            <div className="split">
              <span>inv_0500</span>
              <b>{demo.refunded ? 'Refunded' : paid ? 'Paid' : 'Unpaid'}</b>
            </div>
          )}
          {attempt > 0 && (
            <p>
              {attempt} failed {attempt === 1 ? 'attempt' : 'attempts'}.{' '}
              {demo.refunded
                ? 'The recovered payment was refunded.'
                : paid
                  ? 'Wallet topped up. The original invoice is paid.'
                  : canceled
                    ? 'Subscription canceled after four attempts.'
                    : 'Next retry in ' + [0, 1, 3, 7][attempt] + ' days.'}
            </p>
          )}
          {stage === 0 && (
            <Button onClick={() => next(1)}>Simulate mandate approval</Button>
          )}
          {stage === 1 && (
            <>
              <Button onClick={() => next(3)}>
                Day 30 · Renew successfully
              </Button>
              <Button variant="secondary" onClick={() => next(2, 1)}>
                Simulate empty wallet
              </Button>
            </>
          )}
          {stage === 2 && !canceled && (
            <>
              <Button onClick={() => next(3, attempt)}>
                Top up and retry when due
              </Button>
              <Button variant="secondary" onClick={() => next(2, attempt + 1)}>
                Retry with empty wallet
              </Button>
            </>
          )}
          {(paid || canceled) && (
            <Button onClick={() => update(initial)}>
              Run another simulation
            </Button>
          )}
        </section>
        <section className="box dark stack" aria-live="polite">
          <h3>Event history</h3>
          <code>01 &nbsp; Subscription prepared</code>
          {stage > 0 && <code>02 &nbsp; Mandate approved</code>}
          {Array.from({ length: attempt }, (_, i) => (
            <code key={i}>
              0{i + 3} &nbsp; Wallet empty · Day {[30, 31, 34, 41][i]}
            </code>
          ))}
          {paid && <code>✓ &nbsp; invoice.paid · inv_0500 · ETB 500</code>}
          {demo.refunded && (
            <code>↩ payment.refunded · inv_0500 · ETB 500</code>
          )}
          {canceled && <code>× &nbsp; max_retries_exceeded</code>}
          <a href="#docs">
            Inspect the paid event <ArrowRight />
          </a>
        </section>
      </div>
      <div className="row">
        {account ? (
          <a className="link" href="#setup">
            Return to setup
          </a>
        ) : (
          <a className="link" href={showcase ? '#merchant' : '#signup'}>
            {showcase ? 'View merchant results' : 'Get started'}
          </a>
        )}
        {stage > 0 && !paid && !canceled && (
          <Button variant="secondary" onClick={() => update(initial)}>
            Reset demo
          </Button>
        )}
      </div>
    </main>
  );
}
const snippets = [
  [
    'Read an invoice',
    'Use a sandbox key from your server. Replace the sample ID with an invoice from your own workspace. The local merchant API requires billing:read.',
    'curl "$BASE_URL/v1/merchant/invoices/inv_0500" ' +
      String.fromCharCode(92) +
      '\n  -H "Authorization: Bearer $LEWAM_KEY"',
  ],
  [
    'Paid webhook',
    'The example below shows the relevant fields from the demo. Amounts use minor units. 50,000 santim equals 500 ETB.',
    JSON.stringify(
      {
        type: 'invoice.paid',
        data: {
          object: {
            invoice_id: 'inv_0500',
            amount: 50000,
            currency: 'ETB',
            status: 'succeeded',
          },
        },
      },
      null,
      2,
    ),
  ],
  [
    'Handle delivery',
    'Register an HTTPS endpoint with POST /v1/merchant/webhook-endpoints. Check the signature on the raw body before processing. Deduplicate by event ID.',
    'X-LEWAM-Timestamp: <unix seconds>\nX-LEWAM-Signature: v1=<hex digest>\n\nHMAC-SHA256(secret, timestamp + "." + rawBody)',
  ],
];
function Snippet({ item: [name, description, code] }) {
  const [status, set] = useState('Copy');
  return (
    <article>
      <h2>{name}</h2>
      <p>{description}</p>
      <div className="box dark">
        <Button
          variant="secondary"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              set('Copied');
            } catch {
              set('Select text to copy');
            }
          }}
        >
          {status}
        </Button>
        <pre>{code}</pre>
      </div>
    </article>
  );
}
export function Guide({ showcase = false }) {
  return (
    <main className="wrap inner guide">
      <div className="eyebrow">DEVELOPERS / SANDBOX</div>
      <h1 tabIndex="-1">
        Your first <em>renewal.</em>
      </h1>
      <p>
        Follow the same 500 ETB invoice from the{' '}
        <a className="link" href="#demo">
          interactive demo
        </a>
        . The examples describe the local merchant API. Keep keys on your
        server.
      </p>
      {snippets.map((s) => (
        <Snippet key={s[0]} item={s} />
      ))}
      <a className="btn" href={showcase ? '#demo' : '#api-keys'}>
        {showcase ? 'Return to demo' : 'Open API keys'} <ArrowRight />
      </a>
    </main>
  );
}
