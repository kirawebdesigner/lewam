import { useEffect, useState, useRef } from 'react';
import { Button } from './components/ui/button';
import { Field, request } from './account';
import { money } from './money';

const date = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium',
  timeZone: 'Africa/Addis_Ababa',
});

export function Billing({ a, page, Setup, Collection, Subscriptions }) {
  const base = a.path + '/billing';
  const [records, setRecords] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [secret, setSecret] = useState('');
  const [version, reload] = useState(0);
  const pending = useRef(new Map());
  const write = ['admin', 'owner'].includes(a.role);
  const refresh = () => {
    setRecords(null);
    setError('');
    reload((n) => n + 1);
  };
  useEffect(() => {
    let active = true;
    const load =
      page === 'events'
        ? Promise.all([
            request(base + '/webhook-endpoints'),
            request(base + '/webhook-events'),
          ]).then(([endpoints, events]) => ({
            endpoints: endpoints.data,
            events: events.data,
          }))
        : request(base + '/workspace');
    load
      .then((data) => {
        if (active) setRecords(data);
      })
      .catch((e) => {
        if (active) setError(e.message);
      });
    const hide = () => setSecret('');
    window.addEventListener('pagehide', hide);
    return () => {
      active = false;
      window.removeEventListener('pagehide', hide);
    };
  }, [base, page, version]);

  async function run(operation) {
    if (busy || !write) return;
    setBusy(true);
    setError('');
    setMessage('');
    // Keep the same key for an interrupted action, including both consent and subscription writes.
    const used = [];
    async function post(path, data = {}, method = 'POST') {
      const fingerprint = JSON.stringify([path, data]);
      if (!pending.current.has(fingerprint))
        pending.current.set(fingerprint, crypto.randomUUID());
      used.push(fingerprint);
      return request(
        base + path,
        data,
        method,
        pending.current.get(fingerprint),
      );
    }
    try {
      const result = await operation(post);
      used.forEach((key) => pending.current.delete(key));
      if (result?.secret) setSecret(result.secret);
      if (result?.outcome)
        setMessage(result.reason || 'Sandbox payment · ' + result.outcome);
      else if (result?.delivered != null)
        setMessage(
          'Delivered ' + result.delivered + ' · Pending ' + result.pending,
        );
      else setMessage(result?.secret_message || 'Saved in the local sandbox.');
      refresh();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  const linked = { ...a, ...records };
  const rows =
    records?.subs?.filter(
      (s) => page !== 'recovery' || s.status === 'past_due',
    ) || [];
  return (
    <>
      {error && <p role="alert">{error}</p>}
      {message && <span role="status">{message}</span>}
      {secret && (
        <div className="box stack">
          <b>Save this signing secret now. It appears only once.</b>
          <code>{secret}</code>
          <Button onClick={() => setSecret('')}>Hide secret</Button>
        </div>
      )}
      {!records && !error && <p role="status">Loading sandbox data…</p>}
      {page !== 'setup' && (
        <div className="split">
          <small>
            {write ? 'Merchant sandbox' : 'Read only'} ·{' '}
            {page === 'events'
              ? 'Latest 50 events'
              : 'Latest 100 records per list'}
          </small>
          <Button variant="secondary" disabled={busy} onClick={refresh}>
            Refresh
          </Button>
        </div>
      )}
      {error && !records && page === 'setup' && (
        <Button onClick={refresh}>Retry</Button>
      )}
      {records && (
        <fieldset className="stack billing-fields" disabled={busy}>
          {page === 'setup' && <Setup a={linked} />}
          {['plans', 'customers'].includes(page) && (
            <Collection a={linked} page={page} run={run} write={write} />
          )}
          {page === 'subscriptions' && write && (
            <Subscriptions a={linked} run={run} />
          )}
          {['subscriptions', 'payments', 'recovery'].includes(page) && (
            <section className="box stack">
              {!rows.length && (
                <p>
                  {page === 'recovery'
                    ? 'No subscriptions are past due.'
                    : 'No subscriptions yet.'}
                </p>
              )}
              {rows.map((s) => (
                <article key={s.id} className="stack record">
                  <div className="split">
                    <b>
                      {s.name}
                      <small>{s.plans}</small>
                    </b>
                    <b>{money(s.amount)}</b>
                    <span>{s.status.replace('_', ' ')}</span>
                  </div>
                  <small>
                    {s.status === 'canceled'
                      ? 'Canceled'
                      : s.status === 'past_due' && s.retry
                        ? 'Retry · ' + date.format(new Date(s.retry))
                        : (s.cancel_at_period_end ? 'Ends' : 'Cycle ends') +
                          ' · ' +
                          date.format(new Date(s.current_period_end))}
                  </small>
                  {write &&
                    ['active', 'past_due'].includes(s.status) &&
                    (page === 'subscriptions' ? (
                      <Button
                        variant="secondary"
                        onClick={() =>
                          run((post) =>
                            post('/subscriptions/' + s.id + '/cancel', {
                              at_period_end: !s.cancel_at_period_end,
                            }),
                          )
                        }
                      >
                        {s.cancel_at_period_end
                          ? 'Keep subscription'
                          : 'Cancel at period end'}
                      </Button>
                    ) : (
                      <div className="row">
                        <Button
                          onClick={() =>
                            run((post) =>
                              post('/subscriptions/' + s.id + '/simulate', {
                                cycle: s.current_period_end,
                                retry_id: s.retry_id,
                                failed: false,
                              }),
                            )
                          }
                        >
                          {s.cancel_at_period_end
                            ? 'Advance to cancellation'
                            : s.status === 'past_due'
                              ? 'Top up and retry'
                              : 'Simulate next renewal'}
                        </Button>
                        {!s.cancel_at_period_end && (
                          <Button
                            variant="secondary"
                            onClick={() =>
                              run((post) =>
                                post('/subscriptions/' + s.id + '/simulate', {
                                  cycle: s.current_period_end,
                                  retry_id: s.retry_id,
                                  failed: true,
                                }),
                              )
                            }
                          >
                            Simulate empty wallet
                          </Button>
                        )}
                      </div>
                    ))}
                </article>
              ))}
              <a href="#invoices">View invoices →</a>
            </section>
          )}
          {page === 'events' && (
            <Webhooks {...records} run={run} write={write} secret={secret} />
          )}
        </fieldset>
      )}
    </>
  );
}

function Webhooks({ endpoints, events, run, write, secret }) {
  const [confirm, setConfirm] = useState('');
  return (
    <section className="box stack">
      {write && !secret && (
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault();
            const url = e.currentTarget.elements.namedItem('url').value;
            run((post) => post('/webhook-endpoints', { url }));
          }}
        >
          <Field
            type="url"
            name="url"
            pattern="https://.+"
            label="HTTPS receiver"
            placeholder="https://example.com/hooks"
          />
          <Button type="submit">Register endpoint</Button>
        </form>
      )}
      {endpoints.map((ep) => (
        <div key={ep.id} className="split">
          <span>
            {ep.url}
            <small>{ep.active ? 'Active' : 'Disabled'}</small>
          </span>
          {write && ep.active && (
            <Button
              variant="secondary"
              onClick={() =>
                confirm === ep.id
                  ? run((post) =>
                      post('/webhook-endpoints/' + ep.id, null, 'DELETE'),
                    )
                  : setConfirm(ep.id)
              }
            >
              {confirm === ep.id ? 'Confirm disable' : 'Disable'}
            </Button>
          )}
        </div>
      ))}
      <h2>Delivery history</h2>
      {!events.length && (
        <p>Register an endpoint before a renewal to receive events.</p>
      )}
      {events.map((item) => (
        <article className="split record" key={item.id}>
          <b>
            {item.event_type}
            <small>
              {item.status} · {item.attempt_count} attempts
            </small>
          </b>
          {write &&
            item.status === 'failed' &&
            endpoints.some((e) => e.id === item.endpoint_id && e.active) && (
              <Button
                variant="secondary"
                onClick={() =>
                  run((post) => post('/webhook-events/' + item.id + '/replay'))
                }
              >
                Queue retry
              </Button>
            )}
        </article>
      ))}
      {write && events.some((e) => e.status === 'pending') && (
        <>
          <small>
            Dispatch sends due sandbox events to the registered HTTPS receivers.
          </small>
          <Button
            onClick={() => run((post) => post('/webhook-events/dispatch'))}
          >
            Dispatch due events
          </Button>
        </>
      )}
    </section>
  );
}
