# LEWAM Merchant Portal — Data Schema

## Planned expansion · 2026-12-17

Future PostgreSQL model only. No migration is implied. Use text primary keys, tenant-scoped foreign keys, UTC timestamps and integer ETB minor units. Keep sandbox and live records separate.

- `payment_links` references a merchant and price version, with unique token digest, status and optional expiry. One link can create many `checkout_sessions`. API sessions may omit the link. Each session stores the agreed terms and resulting customer, mandate and subscription references.
- `customer_sessions` binds a token digest to a verified customer, merchant, expiry and revocation time. Store verification evidence separately from merchant staff sessions.
- Extend onboarding with private `review_documents` and append-only `review_decisions` referencing the submission, staff actor, outcome, reason and time. Keep platform staff roles distinct from merchant memberships.
- Proposed `fee_entries` store merchant, source charge, entry kind, signed amount, policy version, rate in basis points and timestamp. Enforce one original fee per eligible charge and one adjustment per provider event. Link credits to the original entry.
- `merchant_statements` are unique per merchant, billing period and currency. Statement lines reference each ledger entry at most once. Store separate merchant billing mandates and collection attempts with unique idempotency keys. Derive revenue reports from reconciled entries and payments.

## Sandbox billing · 2026-12-17

The workspace reads existing customer, price, subscription and dunning records. Retry IDs guard against stale actions. Match the subscription timestamp to invoice precision in milliseconds. No schema migration required.

## Local dashboard integration

Overview uses existing customers, subscriptions and invoices. Lifetime collections sum amount_paid on paid invoices once, excluding failed attempts. No schema change.

## UI preview · 2026-12-16

The UI milestone changes no database tables. Preview amounts use integer santim. Demo and workspace use separate in-memory records. Neither is a source of billing truth.

## Merchant release plan

Proposed view data includes masked customer phone, plan, amount in ETB minor units, cycle dates, last payment attempt, invoice status, next retry and event delivery status. Derive these from the authenticated workspace. Keep empty, unavailable and pending states distinct.

## Prior baseline and reference

Account and merchant tables are owned by the billing backend, not this static-site repository. The local PostgreSQL prototype includes merchant/user/membership/session/OTP/API-key/onboarding tables plus 14 tenant-keyed billing tables. SQLite remains the active application database; no production migration has happened.

The local auth routes use phone OTP challenges with HMAC hashes, opaque session-token hashes, hashed random sandbox API keys, and merchant membership roles. The portal still has no production account integration. Schema design and migration belong to `etb-billing-sandbox/docs/Schema.md`; this file records the frontend dependency, not a competing schema.

## Meeting demo · 2026-12-17

The showcase holds 18 fixture records and at most one current renewal in memory. No database schema changes. Fixture amounts use whole birr only.

## Offline refund demonstration

Refund flags live only in memory. Fixture flags are keyed by invoice ID. Resetting the renewal clears its own flag. Reload clears all flags.
