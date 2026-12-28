# LEWAM Merchant Portal — Technical Specification

## Planned expansion · 2026-12-17

Proposed routes are contracts for future work. Keep the existing local sandbox behavior until each route passes its access and isolation tests.

- Merchant session routes under `/v1/portal/merchants/:merchantId` manage payment links, review submissions, fee statements and billing authorization. Owners grant team permissions. Developer keys stay scoped to the merchant and environment.
- Server integrations create checkout sessions via `POST /v1/merchant/checkout-sessions` with an idempotency key. Public links resolve an opaque token to an active plan on the server. Both paths use one checkout service. Recheck the plan version before consent and confirm outcomes through verified provider events.
- Customer routes under `/v1/customer` require a separate verified customer session for subscriptions, receipts and cancellation. Scope every read and write to that customer and merchant. A public link grants no account access.
- Isolate `/v1/admin` behind staff authentication, MFA and role checks. Restrict document access to authorized reviewers using short-lived access to private storage. Record review reasons, evidence references and staff actions. Recheck provider approval and suspension on live requests.
- A proposed worker records one fee per eligible confirmed charge, posts linked adjustments and closes one statement per merchant, period and currency. Reuse the billing engine for separately authorized collection only. Exclude LEWAM invoices from fee accrual. Reconcile unknown outcomes before retrying.

## Sandbox billing · 2026-12-17

Local mock mode adds session-backed /v1/portal/merchants/:merchantId/billing routes. Active members can read workspace data. Owners and admins can write. The simulator uses the server-selected due date and rejects stale cycle or retry identifiers.

## Local renewal scheduler · 2026-12-17

Set MERCHANT_RENEWAL_INTERVAL_MS=60000 with MERCHANT_PORTAL_LOCAL=true and PSP_MOCK=true to poll each minute. Default 0 disables this separate PostgreSQL timer. Each sweep handles up to 100 eligible subscriptions per merchant. Pending provider outcomes still require confirmation. Webhook dispatch stays manual. TLS tests route only test traffic to a loopback receiver.

## Local dashboard integration

Development-only GET /v1/portal/merchants/:merchantId/overview requires a session and active membership. It returns customer, active subscription and past-due counts, lifetime paid ETB minor units, payment-day totals for 30 days in Addis Ababa time, and the latest 25 invoices. Responses are private and uncached.

## UI preview · 2026-12-16

The Vite build runs offline from payment services. Default preview uses React memory and hash routes. Development-only ?api=local allows account, profile, onboarding, overview, invoice and key requests via a loopback proxy. The original static deployment stays separate.

## Merchant release plan

Plan a built portal artifact with same-origin API routing. Separate demo traffic from merchant requests. The browser uses an authenticated session for dashboard reads. Keep integration keys on the merchant server after their one-time reveal. Clear secrets on dismissal, revocation, navigation and sign-out. Publish only reviewed assets over encrypted transport.

## Prior baseline and reference

## Current frontend

Production site: static HTML, CSS, and JavaScript deployed by DirectAdmin FTP. The `portal-react/` directory is a Vite/React owner-workspace preview. It connects to local-only Postgres portal signup, session, profile, onboarding and sandbox API-key routes; billing dashboards still show labeled sample data. The separate Node.js/Express backend production runtime remains the single-merchant SQLite app.

## UI foundation

The existing static demo keeps its local Tabler Core v1.7.0 Bootstrap 5 assets. The isolated owner-portal preview uses selected MIT-licensed Untitled UI React components (navigation items, buttons, and badges) with React Aria and Tailwind CSS v4. Source and license notice are included under `portal-react/`. Component Gallery is a pattern reference, not a runtime dependency. The paid Untitled UI PRO dashboard examples are not included.

## Local merchant API prototype

Local-only backend routes support phone OTP signup/login, database-backed sessions, membership-checked profiles, hashed sandbox key lifecycle and onboarding. Merchant-key routes also support tenant-scoped catalog, simulated payment methods/subscriptions, renewal/dunning, invoice reads, Telebirr Notify reconciliation, encrypted webhook endpoints and a signed/replayable local event outbox. The preview connects auth, key, profile and onboarding forms; dashboard figures remain sample data. Base UI Button and Input source is installed locally and customized with LEWAM tokens. Vite proxies `/v1/portal` and `/v1/merchant` to `LEWAM_LOCAL_API` (default `http://127.0.0.1:4000`). That proxy is development-only and absent from the static production build. Routes mount only with `MERCHANT_PORTAL_LOCAL=true`, outside production, against guarded loopback `LEWAM_PG_LOCAL_URL`. A development OTP is returned only with `MERCHANT_PORTAL_DEV_OTP=true`; hosted SMS is not configured. Merchant API keys are not accepted by the current SQLite production app. Live provider approval, native callback signatures, production webhook worker and Postgres cutover remain future gates.

## Security gates

Never put secrets in static assets or local storage. Show newly issued merchant and webhook secrets only once; store merchant API-key hashes and encrypt webhook secrets at rest. Keep live access disabled pending authorization and provider readiness. Clearly label sample dashboard data and mock billing outcomes.

### Standalone investor walkthrough

From portal-react run `node build-investor.mjs` then `node check-investor.mjs` with Chrome and PW_PATH pointing to Playwright Core. The sibling backend workspace receives LEWAM-Investor.html. The separate public build uses src/investor.jsx, the public components, fonts, brand files and the Wikimedia photograph referenced in brand/README.md. It has no portal proxy or backend. State resets on refresh. Keep this entry separate from authenticated routes.

## Meeting demo · 2026-12-17

The investor entry loads showcase.jsx and Recharts. Run check-investor.mjs offline by default or set LEWAM_HOSTED_TEST=1 for the public rehearsal.

## Offline refund demonstration

Net collected and recovered exclude refunded rows. The chart adjusts the original sample day. payment.refunded is an illustrative event only.
