import { Tabs } from '@base-ui/react/tabs';
import { Accordion } from '@base-ui/react/accordion';
import { ArrowRight, Code01, Plus } from '@untitledui/icons';
import './landing-details.css';

const cases = [
  [
    'Paid',
    'The renewal goes through.',
    'Abeba Studio sees 500 ETB collected. The invoice is marked paid, and the next billing cycle begins.',
    'invoice.paid',
    'succeeded',
  ],
  [
    'Past due',
    'The wallet is empty.',
    'The invoice stays open. The next attempt is due in one day. Further failures schedule retries after three and seven days.',
    'invoice.payment_failed',
    'failed',
  ],
  [
    'Recovered',
    'The customer tops up.',
    'The next scheduled attempt succeeds. The original invoice is paid once, and the subscription continues.',
    'invoice.paid',
    'succeeded',
  ],
];
const questions = [
  [
    'Can I try this without writing code?',
    'Yes. Open the interactive demo to approve a sample mandate, advance to day 30 and choose a payment outcome. You can reset it at any time.',
  ],
  [
    'Will the demo charge my wallet?',
    'No. The demo uses simulated payments. It never asks for a Telebirr PIN or sends a request to a real wallet.',
  ],
  [
    'What happens after four failed attempts?',
    'The sandbox cancels the subscription after the fourth failure. The invoice stays unpaid. You can also try topping up before the final attempt.',
  ],
  [
    'Can I use the preview keys in my app?',
    'Preview keys are examples only. They cannot authenticate requests. The developer guide shows how to use a private sandbox key from your server.',
  ],
];

export function LandingDetails({ account, showcase = false }) {
  return (
    <>
      <section className="renewals" aria-labelledby="renewal-heading">
        <div className="wrap">
          <div className="eyebrow">SANDBOX · ABEBA STUDIO</div>
          <h2 id="renewal-heading">
            One invoice, <em>both views.</em>
          </h2>
          <p>
            Choose a payment outcome to see what the business and its developer
            receive.
          </p>
          <Tabs.Root defaultValue="Paid">
            <Tabs.List aria-label="Payment outcome">
              {cases.map(([name]) => (
                <Tabs.Tab key={name} value={name}>
                  {name}
                </Tabs.Tab>
              ))}
              <Tabs.Indicator />
            </Tabs.List>
            {cases.map(([name, title, body, event, status]) => (
              <Tabs.Panel key={name} value={name}>
                <div className="merchant-side">
                  <div className="eyebrow">MERCHANT VIEW</div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <div className="split">
                    <b>inv_0500</b>
                    <span>500.00 ETB</span>
                    <strong>{status === 'failed' ? 'Open' : 'Paid'}</strong>
                  </div>
                  <a href="#demo">
                    Run the simulation <ArrowRight />
                  </a>
                </div>
                <div className="developer-side">
                  <div className="eyebrow">
                    <Code01 /> WEBHOOK EXCERPT
                  </div>
                  <pre>
                    <span>{event}</span>
                    {'\n\n' +
                      JSON.stringify(
                        {
                          invoice_id: 'inv_0500',
                          amount: 50000,
                          currency: 'ETB',
                          status,
                        },
                        null,
                        2,
                      )}
                  </pre>
                  <a href="#docs">
                    Explore the API <ArrowRight />
                  </a>
                </div>
              </Tabs.Panel>
            ))}
          </Tabs.Root>
        </div>
      </section>
      <section className="wrap story answers" aria-labelledby="answers-heading">
        <div>
          <div className="eyebrow">BEFORE YOU START</div>
          <h2 id="answers-heading">
            Common
            <br />
            <em>questions.</em>
          </h2>
        </div>
        <Accordion.Root>
          {questions.map(([q, a]) => (
            <Accordion.Item key={q}>
              <Accordion.Header>
                <Accordion.Trigger>
                  {q}
                  <Plus />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel>
                <p>{a}</p>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </section>
      <section className="horizon">
        <h2>
          Try your first <em>renewal.</em>
        </h2>
        <div className="row actions">
          <a
            className="btn"
            href={account ? '#setup' : showcase ? '#merchant' : '#signup'}
          >
            {account
              ? 'Return to setup'
              : showcase
                ? 'View sample merchant'
                : 'Start in the sandbox'}{' '}
            <ArrowRight />
          </a>
          <a className="btn secondary" href="#docs">
            Developer guide <ArrowRight />
          </a>
        </div>
      </section>
    </>
  );
}
