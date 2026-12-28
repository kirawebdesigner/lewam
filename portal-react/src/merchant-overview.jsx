import { useEffect, useState } from 'react';
import { request } from './account';
import { Button } from './components/ui/button';
import { money } from './money';

const etb = new Intl.NumberFormat('en', { minimumFractionDigits: 2 });
function totalLabel(minor) {
  const value = BigInt(minor);
  return (
    'ETB ' +
    etb
      .format(value / 100n)
      .replace(/00$/, String(value % 100n).padStart(2, '0'))
  );
}

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Addis_Ababa',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

export function MerchantOverview({ path, page, Chart }) {
  const [result, setResult] = useState(null);
  const [revision, refresh] = useState(0);
  useEffect(() => {
    let current = true;
    request(path + '/overview').then(
      (data) => {
        if (current) setResult({ data });
      },
      (error) => {
        if (current) setResult({ error });
      },
    );
    return () => {
      current = false;
    };
  }, [path, revision]);
  if (!result) return <p role="status">Loading merchant records…</p>;
  const reload = () => {
    setResult(null);
    refresh((n) => n + 1);
  };
  if (result.error)
    return (
      <section className="box stack">
        <p role="alert">{result.error.message}</p>
        <Button onClick={reload}>Retry</Button>
      </section>
    );
  const { customers, active, past_due, collected_minor, invoices, daily } =
    result.data;
  const summary = page === 'overview';
  return (
    <>
      <div className="split">
        <span>Merchant records · Addis Ababa time</span>
        <Button variant="secondary" onClick={reload}>
          Refresh
        </Button>
      </div>
      {summary && (
        <section className="box stack">
          <div className="collection-summary">
            <p>Collected · All paid invoices</p>
            <h2>{totalLabel(collected_minor)}</h2>
          </div>
          <div className="merchant-metrics">
            {[
              [active, 'Active subscriptions'],
              [customers, 'Customers'],
              [past_due, 'Past due'],
            ].map(([n, label]) => (
              <div key={label}>
                <small>{label}</small>
                <b>{n}</b>
              </div>
            ))}
          </div>
          {daily.length ? (
            <>
              <small>
                Daily collections · Payment days in the last 30 days
              </small>
              <Chart
                data={daily.map(({ day, amount }) => ({
                  label: day.slice(5),
                  collected: Number(amount) / 100,
                }))}
              />
            </>
          ) : (
            <p>No payments recorded in the last 30 days.</p>
          )}
        </section>
      )}
      <section className="box stack">
        <div className="split">
          <h2>Latest invoices</h2>
          {summary && <a href="#invoices">View invoices →</a>}
        </div>
        {!invoices.length && (
          <p>
            No invoices yet. Records from your merchant API will appear here.
          </p>
        )}
        {invoices.slice(0, summary ? 5 : 25).map((i) => (
          <article className="invoice-line" key={i.id}>
            <span>
              <b>{i.number}</b>
              <small>{dateFormat.format(new Date(i.created_at))}</small>
            </span>
            <span>{money(i.amount_due)}</span>
            <strong data-status={i.status}>{i.status}</strong>
          </article>
        ))}
        {!summary && (
          <small>Up to 25 newest invoices · Amounts show invoice totals.</small>
        )}
      </section>
    </>
  );
}
