import { Billing } from './billing';
import React, { useEffect, useState } from 'react';
import { Collapsible } from '@base-ui/react/collapsible';
import { money } from './money';
const Overview = React.lazy(() => import('./overview'));
import {
  Home01,
  Repeat01,
  Users01,
  CreditCard01,
  File02,
  Activity,
  Package,
  Key01,
  Settings01,
  Building01,
  Check,
  ArrowRight,
  Code01,
} from '@untitledui/icons';
import { Button } from './components/ui/button';
import { Brand } from './public';
import {
  Account,
  Field,
  Keys,
  Profile,
  local,
  session,
  request,
} from './account';
export { Account };
const pages = {
  setup: ['Get started', Check],
  overview: ['Overview', Home01],
  customers: ['Customers', Users01],
  plans: ['Plans', Package],
  subscriptions: ['Subscriptions', Repeat01],
  payments: ['Payments', CreditCard01],
  recovery: ['Recovery', Activity],
  invoices: ['Invoices', File02],
  'api-keys': ['API keys', Key01],
  events: ['Webhooks', Code01],
  team: ['Team', Building01],
  settings: ['Settings', Settings01],
};
const steps = [
  ['settings', 'Submit business details'],
  ['plans', 'Create a monthly plan'],
  ['customers', 'Add a customer'],
  ['subscriptions', 'Start a subscription'],
  ['api-keys', 'Create a sandbox key'],
  ['payments', 'Simulate a renewal'],
];
function Setup({ a }) {
  const done = [
    a.profile,
    a.plans.length,
    a.customers.length,
    a.subs.length,
    a.keys.some((k) => !k.revoked_at),
    a.subs.some((s) => s.paid),
  ];
  return (
    <section className="box stack">
      <div className="split">
        <h2>Set up billing</h2>
        <b>{done.filter(Boolean).length} of 6</b>
      </div>
      <progress max="6" value={done.filter(Boolean).length} />
      {steps.map(([url, t], i) => (
        <a key={url} className="split task" href={'#' + url}>
          <span>{done[i] ? '✓' : i + 1}</span>
          {t}
          <ArrowRight />
        </a>
      ))}
      <div className="split">
        <a href="#demo" className="link">
          Explore demo
        </a>
        <a href="#overview">View overview →</a>
      </div>
    </section>
  );
}
function Collection({ a, page, save, run, write }) {
  const team = page === 'team',
    plan = page === 'plans';
  const [error, set] = useState('');
  function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const { name, value } = Object.fromEntries(new FormData(form));
    const detail = plan ? Math.round(Number(value) * 100) : value;
    if (run) {
      const data = plan
        ? { name: name.trim(), amount: detail }
        : { name: name.trim(), phone: detail };
      run(async (post) => {
        await post('/' + page, data);
        form.reset();
      });
      return;
    }
    if (
      !name.trim() ||
      a[page].some((r) => (plan ? r.name === name.trim() : r.detail === detail))
    )
      return set(
        'Enter a name and a unique ' + (plan ? 'plan name.' : 'phone number.'),
      );
    save({ [page]: [...a[page], { name: name.trim(), detail }] });
    form.reset();
    set('');
  }
  return (
    <section className="box stack">
      {write !== false && (
        <form className="stack" onSubmit={submit}>
          <Field
            label={plan ? 'Plan name' : 'Name'}
            name="name"
            maxLength={64}
          />
          {plan ? (
            <Field
              type="number"
              label="Monthly amount in ETB"
              min=".01"
              max="1000000"
              step=".01"
              name="value"
            />
          ) : (
            <Field
              type="tel"
              label="Sample phone (+251)"
              name="value"
              placeholder="+251900000000"
              pattern="[+]251[79][0-9]{8}"
            />
          )}
          {team && (
            <small>
              Preview a staff invitation. No messages or account permissions are
              issued.
            </small>
          )}
          <Button type="submit">
            {team
              ? 'Preview invitation'
              : plan
                ? 'Create plan'
                : 'Add customer'}
          </Button>
          {error && <span role="alert">{error}</span>}
        </form>
      )}
      {team && (
        <div className="split">
          {a.name}
          <b>{a.role || 'Owner'}</b>
        </div>
      )}
      {a[page].map((r, i) => (
        <div className="split" key={i}>
          <span>{r.name}</span>
          <b>{plan ? money(r.detail) : '••• ' + (r.detail || '').slice(-4)}</b>
          {team && (
            <Button
              variant="secondary"
              onClick={() => save({ team: a.team.filter((x) => x !== r) })}
            >
              Withdraw
            </Button>
          )}
        </div>
      ))}
      {!team && a[page].length > 0 && (
        <a
          className="link"
          href={
            !a.customers.length
              ? '#customers'
              : !a.plans.length
                ? '#plans'
                : '#subscriptions'
          }
        >
          Continue <ArrowRight />
        </a>
      )}
    </section>
  );
}
function Subscriptions({ a, save, run }) {
  const [customer, choose] = useState(0),
    [plan, pick] = useState(0);
  if (!a.plans.length || !a.customers.length)
    return (
      <a className="btn" href={a.plans.length ? '#customers' : '#plans'}>
        {a.plans.length ? 'Add a customer' : 'Create a plan'}
      </a>
    );
  const duplicate = a.subs.some((s) =>
    run
      ? s.customer_id === a.customers[customer].id &&
        s.prices?.includes(a.plans[plan].id) &&
        s.status !== 'canceled'
      : s.customer === customer && s.plan === plan && !s.canceled,
  );
  function create() {
    if (run)
      return run(async (post) => {
        const id = a.customers[customer].id;
        const method = await post('/payment-methods', {
          customer: id,
          provider: 'telebirr',
        });
        return post('/subscriptions', {
          customer: id,
          default_payment_method: method.id,
          items: [{ price: a.plans[plan].id }],
        });
      });
    const id = 'inv_' + String(a.subs.length + 1).padStart(4, '0');
    save({
      subs: [
        ...a.subs,
        { customer, plan, id, amount: a.plans[plan].detail, failed: 0 },
      ],
    });
  }
  return (
    <section className="box stack">
      {[
        ['Customer', a.customers, customer, choose],
        ['Plan', a.plans, plan, pick],
      ].map(([title, list, index, pick]) => (
        <div key={title}>
          <h3>{title}</h3>
          <div className="row">
            {list.map((r, i) => (
              <Button
                key={i}
                aria-pressed={index === i}
                variant={index === i ? 'primary' : 'secondary'}
                onClick={() => pick(i)}
              >
                {r.name} ·{' '}
                {title === 'Plan'
                  ? money(r.detail)
                  : (r.detail || '').slice(-4)}
              </Button>
            ))}
          </div>
        </div>
      ))}
      <Button disabled={duplicate} onClick={create}>
        {duplicate ? 'Already subscribed' : 'Simulate consent and subscribe'}
      </Button>
      {a.subs.length > 0 && (
        <a href="#payments" className="link">
          Simulate a payment →
        </a>
      )}
    </section>
  );
}
function Records({ a, save, page }) {
  const [query, filter] = useState(''),
    [detail, open] = useState('');
  const rows = a.subs.filter((s) =>
    page === 'recovery'
      ? s.failed && !s.paid && !s.canceled
      : page === 'events'
        ? s.paid || s.failed
        : true,
  );
  function change(s, patch) {
    save({
      subs: a.subs.map((row) => (row === s ? { ...row, ...patch } : row)),
    });
  }
  return (
    <section className="box stack">
      {rows.length ? (
        <Field
          type="search"
          required={false}
          label="Find by customer or invoice"
          value={query}
          onChange={(e) => filter(e.target.value)}
        />
      ) : (
        <p>
          No {pages[page][0].toLowerCase()} records yet.{' '}
          <a
            className="link"
            href={
              page === 'subscriptions'
                ? '#setup'
                : page === 'recovery' || page === 'events'
                  ? '#payments'
                  : '#subscriptions'
            }
          >
            Continue setup →
          </a>
        </p>
      )}
      {rows
        .filter((s) =>
          (a.customers[s.customer].name + ' ' + s.id)
            .toLowerCase()
            .includes(query.toLowerCase()),
        )
        .map((s) => {
          const status = s.paid
            ? 'Paid'
            : s.canceled
              ? 'Canceled'
              : s.failed
                ? 'Past due'
                : 'Upcoming';
          const due = !s.paid && !s.canceled;
          return (
            <article key={s.id} className="stack record">
              <div className="split">
                <b>
                  {a.customers[s.customer].name}
                  <small>
                    {s.id} · {a.plans[s.plan].name}
                  </small>
                </b>
                <b>{money(s.amount)}</b>
                <span>{status}</span>
              </div>
              {s.failed > 0 && (
                <small>
                  {s.failed} failed attempts ·{' '}
                  {s.canceled
                    ? 'max_retries_exceeded'
                    : s.paid
                      ? 'Recovered'
                      : 'Next retry in ' + [0, 1, 3, 7][s.failed] + ' days'}
                </small>
              )}
              {page === 'events' && (
                <code>
                  {s.paid ? 'invoice.paid' : 'invoice.payment_failed'} · Preview
                  only · No delivery
                </code>
              )}
              {page === 'invoices' && (
                <>
                  <Button
                    variant="secondary"
                    onClick={() => open(detail === s.id ? '' : s.id)}
                  >
                    {detail === s.id ? 'Close' : 'View invoice'}
                  </Button>
                  {detail === s.id && (
                    <div className="stack">
                      <h3>
                        {a.name} · {s.id}
                      </h3>
                      <span>
                        Monthly · Telebirr · •••{' '}
                        {a.customers[s.customer].detail.slice(-4)}
                      </span>
                      <b>Balance due · {money(s.paid ? 0 : s.amount)}</b>
                      <Button onClick={() => window.print()}>
                        Print invoice
                      </Button>
                    </div>
                  )}
                </>
              )}
              {due && ['payments', 'recovery'].includes(page) && (
                <div className="row">
                  <Button onClick={() => change(s, { paid: true })}>
                    {s.failed ? 'Top up and retry' : 'Collect at day 30'}
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() =>
                      change(s, {
                        failed: s.failed + 1,
                        canceled: s.failed === 3,
                      })
                    }
                  >
                    Simulate empty wallet
                  </Button>
                </div>
              )}
              {!a.path && page !== 'invoices' && (
                <a className="link" href="#invoices">
                  View invoices →
                </a>
              )}
            </article>
          );
        })}
    </section>
  );
}
function Endpoint({ a, save }) {
  return (
    <form
      className="box stack"
      onSubmit={(e) => {
        e.preventDefault();
        save({ endpoint: e.currentTarget.elements.namedItem('url').value });
      }}
    >
      <Field
        name="url"
        label="Sample HTTPS endpoint"
        type="url"
        pattern="https://.+"
        placeholder="https://example.com/hooks"
        defaultValue={a.endpoint}
      />
      <Button type="submit">Save preview endpoint</Button>
      {a.endpoint && <span role="status">{a.endpoint} · No requests sent</span>}
    </form>
  );
}
function Navigation({ page }) {
  const media = window.matchMedia('(max-width:960px)');
  const [mobile, setMobile] = useState(media.matches);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const resize = (e) => setMobile(e.matches);
    media.addEventListener('change', resize);
    return () => media.removeEventListener('change', resize);
  }, []);
  return (
    <aside>
      <Collapsible.Root open={!mobile || open} onOpenChange={setOpen}>
        <div className="split">
          <Brand />
          {mobile && (
            <Collapsible.Trigger className="secondary">
              {open ? 'Close menu' : 'Menu'}
            </Collapsible.Trigger>
          )}
        </div>
        <Collapsible.Panel>
          <nav>
            {Object.entries(pages).map(([key, [name, Icon]]) => (
              <a
                href={'#' + key}
                key={key}
                onClick={() => setOpen(false)}
                aria-current={page === key ? 'page' : undefined}
              >
                <Icon />
                {name}
              </a>
            ))}
          </nav>
        </Collapsible.Panel>
      </Collapsible.Root>
    </aside>
  );
}
export function Workspace({ account: a, setAccount, page }) {
  const [error, set] = useState('');
  useEffect(() => {
    if (!local || a) return;
    let current = true;
    request('/session')
      .then(session)
      .then((value) => {
        if (current) setAccount(value);
      })
      .catch(() => {
        if (current) location.hash = 'login';
      });
    return () => {
      current = false;
    };
  }, [a]);
  if (!pages[page])
    return (
      <main className="auth">
        <h1>Page unavailable</h1>
        <a href="#home">Go home</a>
      </main>
    );
  if (!a)
    return local ? (
      <main className="auth" role="status">
        Checking session…
      </main>
    ) : (
      <Account page="signup" setAccount={setAccount} returnTo={page} />
    );
  const props = {
    a,
    page,
    save: (patch) => setAccount((old) => (old ? { ...old, ...patch } : null)),
  };
  async function logout() {
    try {
      if (a.path) await request('/auth/logout', null, 'POST');
      setAccount(null);
      location.hash = 'home';
    } catch (err) {
      set(err.message);
    }
  }
  return (
    <div className="shell">
      <Navigation page={page} />
      <main data-page={page} className="work">
        <div className="split">
          <b>{a.name}</b>
          <a href="#docs">Docs</a>
          <Button variant="secondary" onClick={logout}>
            Sign out
          </Button>
        </div>
        <p className="notice">
          {a.path
            ? 'Local API · Saved sandbox data. Payments and consent are simulated. Team invitations are previews.'
            : 'UI preview · Sample data only. Refreshing clears this workspace.'}{' '}
          Live payments disabled.
        </p>
        {error && <p role="alert">{error}</p>}
        <h1 tabIndex="-1">{pages[page][0]}</h1>
        <div key={page} className="stack">
          {a.path &&
            [
              'setup',
              'plans',
              'customers',
              'subscriptions',
              'payments',
              'recovery',
              'events',
            ].includes(page) && (
              <Billing
                {...props}
                Setup={Setup}
                Collection={Collection}
                Subscriptions={Subscriptions}
              />
            )}
          {!a.path && page === 'setup' && <Setup {...props} />}
          {(page === 'overview' || (a.path && page === 'invoices')) && (
            <React.Suspense fallback={<p>Loading overview…</p>}>
              <Overview {...props} />
            </React.Suspense>
          )}
          {page === 'settings' && <Profile {...props} />}
          {page === 'api-keys' && <Keys {...props} />}
          {(page === 'team' ||
            (!a.path && ['customers', 'plans'].includes(page))) && (
            <Collection {...props} />
          )}
          {!a.path && page === 'subscriptions' && <Subscriptions {...props} />}
          {!a.path && page === 'events' && <Endpoint {...props} />}
          {[
            'subscriptions',
            'payments',
            'invoices',
            'recovery',
            'events',
          ].includes(page) &&
            !a.path && <Records {...props} />}
        </div>
      </main>
    </div>
  );
}
export function Review() {
  const [status, set] = useState('Pending');
  return (
    <main className="auth">
      <Brand />
      <div className="box stack">
        <div className="eyebrow">OPERATOR UI · SAMPLE ONLY</div>
        <h1 tabIndex="-1">Business review</h1>
        <h3>Abeba Studio</h3>
        <p>Education · Addis Ababa · Merchant authorization missing</p>
        <b role="status">{status}</b>
        <Button
          onClick={() => set('Changes requested · Awaiting authorization')}
        >
          Request missing details
        </Button>
        <Button
          variant="secondary"
          onClick={() => set('Escalated for manual review')}
        >
          Escalate
        </Button>
        <a href="#home">Exit preview</a>
      </div>
    </main>
  );
}

