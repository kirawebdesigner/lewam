import { useState } from 'react';
import { Tabs } from '@base-ui/react/tabs';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Button } from './components/ui/button';
import './showcase.css';

const money = (n) =>
  n.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + ' ETB';
const plans = ['Studio', 'Plus', 'Private'];
const prices = [500, 750, 1200];
const history = [
  ['Mekdes A.', 10, 1],
  ['Biruk G.', 10, 2],
  ['Selam W.', 11, 0],
  ['Meron D.', 12, 2, 1],
  ['Yared B.', 12, 0],
  ['Liya F.', 12, 1],
  ['Eden K.', 13, 0],
  ['Aman H.', 14, 1],
  ['Rahel T.', 14, 2],
  ['Sami D.', 14, 0, 1],
  ['Dawit B.', 15, 1],
  ['Ruth M.', 15, 2],
  ['Kalkidan T.', 15, 0],
  ['Eyob A.', 15, 1, 2],
  ['Samrawit G.', 16, 2],
  ['Daniel K.', 16, 0, 1, false],
  ['Elias T.', 16, 1],
  ['Sara M.', 16, 0],
]
  .map(([name, date, plan, retries = 0, paid = true], i) => ({
    id: 'inv_0' + (482 + i),
    name,
    date,
    plan,
    retries,
    paid,
  }))
  .reverse();
const pages = {
  merchant: 'Overview',
  transactions: 'Transactions',
  subscriptions: 'Subscriptions',
  customers: 'Customers',
  links: 'Payment links',
  developers: 'Developers',
  setup: 'Setup',
};
export const routes = [...Object.keys(pages), 'pay/studio', 'receipt'];
const link = '#pay/studio';
const go = (to) => {
  location.hash = to;
};
function Setup({ step, setStep }) {
  const steps = [
    [
      'Verify phone',
      'Use the sample owner’s masked number. No code or SMS will be sent.',
      '+251 9•• ••• •42',
      'Simulate verification',
    ],
    [
      'Business profile',
      'Confirm the fictional business that will appear at checkout.',
      'Abeba Studio · Addis Ababa · Fitness',
      'Confirm profile',
    ],
    [
      'Choose a plan',
      'Members approve a recurring monthly subscription.',
      'Studio · 500 ETB per month · Telebirr',
      'Finish setup',
    ],
    [
      'Sandbox ready',
      'Try the checkout as a member. No provider access or live approval is granted.',
      'Abeba Studio · Studio membership',
      'Open payment links',
    ],
  ];
  const [title, desc, value, label] = steps[step];
  return (
    <section className="box stack">
      <small>GUIDED SETUP · {Math.min(step + 1, 3)} / 3</small>
      <h2>{title}</h2>
      <p>{desc}</p>
      <b>{value}</b>
      <div className="row">
        <Button onClick={() => (step === 3 ? go('links') : setStep(step + 1))}>
          {label}
        </Button>
        {step > 0 && (
          <Button variant="secondary" onClick={() => setStep(0)}>
            Restart setup
          </Button>
        )}
      </div>
    </section>
  );
}
function Links({ created, setCreated }) {
  const [copy, setCopy] = useState('Copy sample link');
  const url = location.href.split('#')[0] + link;
  return (
    <section className="box stack">
      <small>MONTHLY MEMBERSHIP</small>
      <h2>Studio · 500 ETB</h2>
      <p>
        One reusable sample checkout. The link opens a fresh simulation in
        another tab. No customer information is shared.
      </p>
      {created ? (
        <>
          <code>{location.protocol === 'file:' ? link : url}</code>
          <div className="row">
            <a className="btn" href={link}>
              Preview checkout
            </a>
            {location.protocol !== 'file:' && (
              <Button
                variant="secondary"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(url);
                    setCopy('Copied');
                  } catch {
                    setCopy('Select the URL above to copy');
                  }
                }}
              >
                {copy}
              </Button>
            )}
          </div>
        </>
      ) : (
        <Button onClick={() => setCreated(true)}>Create sample link</Button>
      )}
    </section>
  );
}
function Checkout({ demo, update }) {
  const [consent, set] = useState(false);
  return (
    <main className="wrap inner desk">
      <section className="box stack checkout">
        <small>CUSTOMER CHECKOUT · SIMULATION</small>
        <h1 tabIndex="-1">Abeba Studio</h1>
        <h2>500 ETB / month</h2>
        <p>Studio membership · Telebirr</p>
        <p>
          No money moves. The first simulated renewal is on day 30. Never enter
          a PIN here.
        </p>
        {demo.stage === 0 ? (
          <>
            <Button
              variant="secondary"
              aria-pressed={consent}
              onClick={() => set(!consent)}
            >
              {consent
                ? '✓ Monthly renewal selected'
                : 'Select monthly renewal'}
            </Button>
            <Button
              disabled={!consent}
              onClick={() => {
                update({ stage: 1, attempt: 0 });
                go('demo');
              }}
            >
              Simulate approval
            </Button>
          </>
        ) : (
          <>
            <p>
              This session already has a simulation. Reset it in the demo to
              start again.
            </p>
            <a className="btn" href="#demo">
              View simulation
            </a>
          </>
        )}
        <a href="#links">Back to payment links</a>
      </section>
    </main>
  );
}
function Ledger({ rows, page, select }) {
  const [filter, set] = useState('All');
  const shown = rows.filter((r) => filter === 'All' || status(r) === filter);
  const type =
    page === 'subscriptions'
      ? 'Plan'
      : page === 'customers'
        ? 'Customer ID'
        : 'Invoice';
  function status(r) {
    if (r.refunded) return 'Refunded';
    return r.paid
      ? r.retries
        ? 'Recovered'
        : 'Paid'
      : r.retries === 4
        ? 'Canceled'
        : 'Past due';
  }
  return (
    <section className="box ledger">
      <div className="split">
        <h3>{page === 'merchant' ? 'Recent transactions' : pages[page]}</h3>
        {page === 'merchant' ? (
          <a href="#transactions">View all →</a>
        ) : (
          <span>{shown.length} records</span>
        )}
      </div>
      {page !== 'merchant' && (
        <Tabs.Root value={filter} onValueChange={set}>
          <Tabs.List aria-label="Payment status">
            {[
              'All',
              'Paid',
              'Recovered',
              'Refunded',
              'Past due',
              'Canceled',
            ].map((f) => (
              <Tabs.Tab key={f} value={f}>
                {f}
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </Tabs.Root>
      )}
      <div className="line labels">
        <span>Member</span>
        <span>{type}</span>
        <span>Status</span>
        <span>Amount</span>
      </div>
      {shown.slice(0, page === 'merchant' ? 5 : shown.length).map((r) => (
        <a
          className="line"
          key={r.id}
          href="#receipt"
          onClick={() => select(r.id)}
        >
          <span>
            {r.name}
            <small>{r.date} Dec</small>
          </span>
          <span>
            {type === 'Plan'
              ? plans[r.plan]
              : type === 'Invoice'
                ? r.id
                : r.id.replace('inv', 'cus')}
          </span>
          <span data-paid={r.paid}>{status(r)}</span>
          <b>{prices[r.plan]} ETB</b>
        </a>
      ))}
      {!shown.length && <p>No matching records in this sample.</p>}
    </section>
  );
}
function Refund({ record, confirm }) {
  const [review, setReview] = useState(false);
  if (!record.paid) return null;
  if (record.refunded)
    return (
      <p role="status">
        Full refund simulated · Net 0.00 ETB. Membership remains active.
      </p>
    );
  if (!review)
    return (
      <Button variant="secondary" onClick={() => setReview(true)}>
        Simulate refund
      </Button>
    );
  return (
    <div className="stack">
      <b>
        Refund {money(prices[record.plan])} to {record.name}?
      </b>
      <p>
        This returns the full sample payment and keeps the subscription active.
        No real money moves.
      </p>
      <div className="row">
        <Button onClick={confirm}>Confirm simulated refund</Button>
        <Button variant="secondary" onClick={() => setReview(false)}>
          Keep payment
        </Button>
      </div>
    </div>
  );
}
export function Dashboard({ page, demo, update, session, setSession }) {
  const { stage, attempt } = demo;
  const { step, created, selected } = session;
  const patch = (change) => setSession((s) => ({ ...s, ...change }));
  if (page === link.slice(1)) return <Checkout demo={demo} update={update} />;
  const paid = stage === 3,
    day = [30, 31, 34, 41][attempt];
  const charges =
    stage < 2
      ? history
      : [
          {
            name: 'Hana S.',
            plan: 0,
            id: 'inv_0500',
            date: 16,
            retries: attempt,
            paid,
          },
          ...history,
        ];
  const rows = charges.map((r) => ({
    ...r,
    refunded:
      r.paid && (r.id === 'inv_0500' ? demo.refunded : session.refunds[r.id]),
  }));
  const refunds = rows.filter((r) => r.refunded);
  const sum = (list) =>
    list.reduce((s, r) => s + (r.paid && !r.refunded ? prices[r.plan] : 0), 0);
  const series = Array.from({ length: 7 }, (_, i) => ({
    date: 10 + i + ' Dec',
    ETB: sum(rows.filter((r) => r.date === 10 + i)),
  }));
  const record = rows.find((r) => r.id === selected);
  const overview = page === 'merchant';
  return (
    <main className="wrap desk">
      <aside>
        <small>ABEBA STUDIO</small>
        <nav aria-label="Workspace">
          {Object.entries(pages).map(([id, label]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={page === id ? 'page' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </aside>
      <div className="work stack">
        <div className="split">
          <div>
            <small>SANDBOX · FICTIONAL DATA</small>
            <h1 tabIndex="-1">{pages[page] || 'Invoice details'}</h1>
          </div>
          {overview && (
            <a className="btn" href="#setup">
              {step === 3 ? 'Review setup' : 'Guided setup'}
            </a>
          )}
        </div>
        {overview && (
          <>
            <section className="box stack">
              <div className="split">
                <h3>Collections</h3>
                <span>10–16 Dec · Sample week</span>
              </div>
              <div className="numbers">
                {[
                  ['Net collected', money(sum(rows))],
                  ['Recovered', money(sum(rows.filter((r) => r.retries)))],
                  [
                    'Past due',
                    rows.filter((r) => !r.paid && r.retries < 4).length,
                  ],
                ].map(([name, n]) => (
                  <div key={name}>
                    <span>{name}</span>
                    <strong>{n}</strong>
                  </div>
                ))}
              </div>
              <div style={{ height: 164 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={series}>
                    <CartesianGrid vertical={false} stroke="#e6ece7" />
                    <XAxis
                      dataKey="date"
                      axisLine={false}
                      tickLine={false}
                      fontSize={11}
                    />
                    <Tooltip cursor={{ fill: '#edf4ef' }} />
                    <Bar
                      dataKey="ETB"
                      fill="#13735a"
                      radius={[5, 5, 0, 0]}
                      maxBarSize={56}
                      isAnimationActive={false}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <small>
                Recovered payments are included in net collections. Refunds
                reduce the original payment day.
              </small>
              {refunds.length > 0 && (
                <b>
                  Refunded ·{' '}
                  {money(refunds.reduce((a, r) => a + prices[r.plan], 0))}
                </b>
              )}
            </section>
            <section className="box dark stack">
              <div className="split">
                <h3>Hana’s renewal</h3>
                <b>{money(paid && !demo.refunded ? 500 : 0)}</b>
              </div>
              <span>
                {demo.refunded
                  ? 'Refunded · Membership active'
                  : paid
                    ? 'Day ' + day + ' · invoice.paid'
                    : attempt === 4
                      ? 'Canceled after four attempts'
                      : stage === 2
                        ? 'Past due · Retry on day ' + day
                        : stage === 1
                          ? 'Approved · Renewal on day 30'
                          : 'Awaiting approval · 500 ETB monthly'}
              </span>
              <div className="split">
                {paid || attempt === 4 ? (
                  <Button
                    variant="secondary"
                    onClick={() => {
                      update({ stage: 0, attempt: 0 });
                      go('demo');
                    }}
                  >
                    Run another simulation
                  </Button>
                ) : (
                  <a href="#demo">
                    {stage ? 'Continue simulation' : 'Start simulation'}
                  </a>
                )}
                {paid && (
                  <a
                    href="#receipt"
                    onClick={() => patch({ selected: 'inv_0500' })}
                  >
                    View invoice
                  </a>
                )}
                <a href="#docs">See API examples →</a>
              </div>
            </section>
          </>
        )}
        {['merchant', 'transactions', 'subscriptions', 'customers'].includes(
          page,
        ) && (
          <Ledger
            key={page}
            rows={rows}
            page={page}
            select={(selected) => patch({ selected })}
          />
        )}
        {page === 'setup' && (
          <Setup step={step} setStep={(step) => patch({ step })} />
        )}
        {page === 'links' && (
          <Links
            created={created}
            setCreated={() => patch({ created: true })}
          />
        )}
        {page === 'receipt' && (
          <section className="box stack">
            {record ? (
              <>
                <h2>{record.name}</h2>
                <b>
                  {record.id} · {plans[record.plan]} monthly
                </b>
                <p>
                  {record.date} Dec · Telebirr · {record.retries} failed
                  attempts
                </p>
                <h3>
                  {money(prices[record.plan])} ·{' '}
                  {record.refunded
                    ? 'Refunded'
                    : record.paid
                      ? 'Paid'
                      : record.retries === 4
                        ? 'Unpaid · canceled'
                        : 'Past due'}
                </h3>
                <p>
                  {record.paid
                    ? 'One successful charge'
                    : 'No successful charges'}
                </p>
                <Refund
                  key={record.id}
                  record={record}
                  confirm={() => {
                    if (record.id === 'inv_0500')
                      update({ ...demo, refunded: true });
                    else
                      patch({
                        refunds: { ...session.refunds, [record.id]: true },
                      });
                  }}
                />
              </>
            ) : (
              <p>Select a transaction to see its invoice.</p>
            )}
            <a href="#transactions">All transactions →</a>
          </section>
        )}
        {page === 'developers' && (
          <section className="box stack">
            <h2>API keys</h2>
            <code>demo_only_••••042 · Disabled</code>
            <p>Example only. No credentials are issued.</p>
            <h3>Sample webhook events</h3>
            {refunds.map((r) => (
              <code key={'refund-' + r.id}>{r.id} · payment.refunded</code>
            ))}
            {rows.slice(0, 6).map((r) => (
              <code key={r.id}>
                {r.id} · {r.paid ? 'invoice.paid' : 'invoice.payment_failed'}
              </code>
            ))}
            <a href="#docs">Open API guide →</a>
          </section>
        )}
      </div>
    </main>
  );
}
