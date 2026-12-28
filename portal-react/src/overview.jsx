import {
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { ArrowRight } from '@untitledui/icons';
import { money } from './money';

import { MerchantOverview } from './merchant-overview';
export default function Overview({ a, page }) {
  if (a.path)
    return (
      <MerchantOverview key={a.path} path={a.path} page={page} Chart={Chart} />
    );
  return <PreviewOverview a={a} />;
}
function PreviewOverview({ a }) {
  const paid = a.subs.filter((s) => s.paid);
  const due = a.subs.filter((s) => s.failed && !s.paid && !s.canceled);
  let total = 0;
  const data = [
    { label: 'Start', collected: 0 },
    ...paid.map((s) => ({ label: s.id, collected: (total += s.amount) / 100 })),
  ];
  return (
    <div className="stack">
      <section className="box stack">
        <div className="split">
          <div>
            <p>Collected · Sandbox</p>
            <h2>{money(total)}</h2>
          </div>
          <a
            className="btn secondary"
            href={a.subs.length ? '#invoices' : '#setup'}
          >
            {a.subs.length ? 'View invoices' : 'Continue setup'} <ArrowRight />
          </a>
        </div>
        {paid.length ? (
          <Chart data={data} />
        ) : (
          <p>Your chart will appear after your first simulated payment.</p>
        )}
        <div className="split">
          <a href="#subscriptions">Subscriptions · {a.subs.length}</a>
          <a href="#customers">Customers · {a.customers.length}</a>
          <a href="#recovery">Past due · {due.length}</a>
        </div>
      </section>
      <section className="box stack">
        <div className="split">
          <h2>Latest subscriptions</h2>
          <a className="link" href="#subscriptions">
            Manage →
          </a>
        </div>
        {!a.subs.length && (
          <p>
            Create a plan and add your first customer to start tracking
            renewals.
          </p>
        )}
        {a.subs
          .slice(-5)
          .reverse()
          .map((s) => (
            <a
              className="split record"
              key={s.id}
              href={
                due.includes(s)
                  ? '#recovery'
                  : s.paid
                    ? '#invoices'
                    : '#payments'
              }
            >
              <span>
                {a.customers[s.customer].name}
                <small>
                  {a.plans[s.plan].name} · {s.id}
                </small>
              </span>
              <span>{money(s.amount)}</span>
              <span>
                {s.paid
                  ? 'Paid'
                  : s.canceled
                    ? 'Canceled'
                    : s.failed
                      ? 'Past due'
                      : 'Upcoming'}
              </span>
            </a>
          ))}
      </section>
    </div>
  );
}

function Chart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data} margin={{ left: 12, right: 38 }}>
        <CartesianGrid vertical={false} stroke="#dae5df" />
        <XAxis dataKey="label" fontSize={12} tickLine={false} />
        <Tooltip formatter={(value) => money(Math.round(value * 100))} />
        <Area
          dataKey="collected"
          stroke="#08614c"
          fill="#d7efe1"
          dot={data.length === 1}
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
