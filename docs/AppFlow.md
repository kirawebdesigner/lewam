# LEWAM Merchant Portal — App Flow

## Planned expansion · 2026-12-17

1. **Owner** → Create a plan → generate a payment link → share it → pause or revoke it. Revoking a link stops new checkouts. Existing subscriptions retain their own cancellation controls.
2. **Developer** → Obtain sandbox access → create a checkout session from the merchant server → redirect the customer → verify the signed event → update access once. A browser redirect alone cannot activate service.
3. **Customer** → Review merchant, amount, frequency and cancellation terms → approve in Telebirr → see pending, confirmed or declined status → receive a receipt after payment. Later, verify phone → view history and next charge → cancel → see the effective date and confirmation.
4. **Merchant review** → Owner submits business evidence → staff verify documents and payment authorization → request changes, reject with reasons or approve → owner can correct and resubmit. Enable live access only after independent provider and operational checks. Suspension blocks live activity and creates an audit entry.
5. **Proposed monthly billing** → Merchant sees accrued fees → receives an itemized invoice → pays manually or through a separately authorized mandate → receives a receipt. Failed collection stays outstanding. Finance reconciles refunds, disputes and credits against the original charge.

## Sandbox billing · 2026-12-17

In local mode create a customer and monthly plan, simulate consent, then use Payments and Recovery. Register an endpoint before renewal and dispatch queued events manually. The built preview remains independent.

## Local dashboard integration

In local API mode, Overview → View invoices opens the latest 25 invoices. Refresh replaces the snapshot. Failed reads show Retry and session expiry returns to login. Preview activity stays separate.

## UI preview · 2026-12-16

Preview paths start at #home, #demo, #docs, #signup or #login. After verification, #setup connects the merchant screens. #review is a separate synthetic operator example. Refresh resets preview state.

## Merchant release plan

Home → Try the demo → /demo → inspect sample invoice. Home → Read API docs → /docs → inspect the corresponding request and webhook. Link the two examples directly. Keep account creation available from either path.

New merchant → verify phone → guided setup. Optional branch → Explore demo → /demo → Return to setup. Preserve checklist progress. Demo actions must never advance setup, create merchant records or affect workspace totals.

Proposed routes — home → create account or sign in → phone code → setup → overview → subscription → invoice. Keep the public simulator at /demo and the guide at /docs. Put business review in Settings and API keys under Developers.

## Prior baseline and reference

## Target merchant journey

1. Read the public value proposition and choose Create account.
2. Verify the owner's phone number with a one-time code and establish a merchant workspace.
3. Complete business profile and webhook setup.
4. Create a sandbox key once, then use the integration guide to send a test request.
5. Review integration events and resolve errors.
6. Request live access; wait for operator/provider approval before live credentials are available.

## Current state

Steps 1–6 are a target journey, not available behavior. The isolated React/Vite workspace preview presents sample collections, renewal totals, and masked customer phone details. Its API keys screen exposes only the shared public sandbox demo key and documented staging request; it does not issue merchant-specific keys or perform billing mutations. The existing public site and simulation remain static.

## Screen structure

Workspace shell → Overview / Subscriptions / Customers / Payments / API keys / Documentation. The first screen summarizes collections, renewal outcomes, and recent customer activity. Useful links open the existing simulation and API guide. On mobile, the component-based sidebar becomes an accessible drawer.

## Meeting demo · 2026-12-17

Guided setup → sample link → monthly consent → simulated empty wallet → recovery → invoice detail. Use the same tab throughout.

## Offline refund demonstration

Open a paid invoice → Simulate refund → Keep payment or Confirm simulated refund → Overview → Transactions → Refunded.
