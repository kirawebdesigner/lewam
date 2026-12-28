# LEWAM Merchant Portal — Implementation Plan

## Master Plan V2.0 · Merchant review · 2026-12-29

Planning only. The billing repository's `docs/ImplementationPlan.md` governs both tracks. Its `docs/PROVIDER_HANDOVER.md` lists the independent evidence requirements. The entries below are historical.

1. S1–S2 — reuse the approved dashboard, checkout and branding. Bind one persisted merchant link to a fictional customer decision on a second device. Require the same subscription after reload and restart. Handle expired links and duplicate submissions without creating another subscription.
2. S3–S4 — display first-attempt success, failure, recovery, cancellation and unresolved states from stored records. Verify two paid invoices totaling ETB 1,000, three reset rehearsals and an offline fallback. Never display a pending order as paid.
3. S5 — keep the refund example offline until a linked, persistent simulated adjustment passes replay and totals tests. Keep all simulations clearly labeled.
4. R1–R4 — contribute redacted screenshots keyed to C1–C6. Browser results support the demonstration only. No provider badges or claims of verified transfers, refunds or settlement.

## V2.0 review boundary · 2026-12-28

Preserve the offline file and brand assets. Exercise the existing portal against disposable local data alongside the offline desktop and mobile checks. Stop after the baseline and provider review. The companion billing repository holds the evidence in `docs/PHASE_1_BASELINE.md` and `docs/PROVIDER_READINESS.md`.

After separate approval, prioritize a persistent two-device checkout with both first-attempt renewal and recovery. Rehearse with the offline fallback. Leave optional admin, advanced reporting, a universal customer portal and extra developer tooling for later.

## Planned expansion · 2026-12-17

Extend the UI-first roadmap in the following order. Keep all new flows in the sandbox until release checks pass.

1. Prototype the owner link builder, developer checkout example, customer checkout and self-service screens, admin review queue and finance views. Walk through all four roles on mobile and desktop.
2. Connect no-code links and API checkout to the same consent flow. Verify expired links, changed prices, duplicate callbacks and cross-merchant access denial.
3. Add customer phone verification, receipts and cancellation. Test session expiry and cancellation racing a renewal.
4. Build staff authentication, document review, resubmission, approval and suspension. Verify role limits, audit history and denied live access when any approval is missing.
5. Validate the proposed 1% model, fee basis, rounding, taxes, refund policy and provider terms before enabling charges. Prototype the ledger, monthly statements and revenue dashboard with synthetic data. Reconcile two month-end runs to the same totals.
6. Test manual settlement first. Add optional automated collection only after separate merchant consent and provider approval. Verify revocation, failed collection, late reversals and prevention of fees on LEWAM invoices. Keep production migration and deployment separate.

## Sandbox billing · 2026-12-17

Local billing walkthrough passed with a restricted PostgreSQL user and an injected webhook receiver. Local sweep, controlled TLS signature checks and regression suite passed. Validate deployed worker operations separately.

## Local renewal scheduler · 2026-12-17

Set MERCHANT_RENEWAL_INTERVAL_MS=60000 with MERCHANT_PORTAL_LOCAL=true and PSP_MOCK=true to poll each minute. Default 0 disables this separate PostgreSQL timer. Each sweep handles up to 100 eligible subscriptions per merchant. Pending provider outcomes still require confirmation. Webhook dispatch stays manual. TLS tests route only test traffic to a loopback receiver.

## Local dashboard integration



## UI preview · 2026-12-16

Local UI milestone implemented in portal-react. Build and Chromium walkthroughs passed. Remaining checks include integrated permissions, real session expiry, keyboard and screen reader review, then authenticated billing data and deployment routing.

## Merchant release plan

**First milestone — complete the entire UI before new backend integration.**

1. Define shared typography, spacing, colors and component states. Reuse the existing registry components and licensed sources.
2. Design the landing page, interactive demo, developer guide, phone signup, login, verification and onboarding.
3. Design overview, customers, plans, subscriptions, payments, recovery, invoices, keys, events, team, settings and internal merchant review.
4. Walk through each screen on desktop and phone. Include empty, loading, error, permission denied and populated states where relevant. Use labeled synthetic data for unfinished actions and keep live payments disabled.
5. Review navigation, keyboard use, direct links and every visible control. Record screen data requirements before backend integration.

After UI review, connect session-backed records and repeat the walkthrough with two isolated accounts. Verify the built site before retiring older previews. Preserve docs/index.html while the /docs/ rewrite depends on it.

## Prior baseline and reference

1. [x] Confirm current static-site constraints and use the MIT-licensed Untitled UI React components for an isolated owner-workspace preview.
2. [x] Build a responsive sample-data dashboard preview; preserve the static site and clearly disclose unavailable account and payment features.
3. [x] Add working preview navigation, sample detail dialogs with masked Telebirr phone numbers, a collections period filter, and API-key guidance matching the live staging docs.
4. [ ] Decide how the React app will be built and routed by the existing static FTP deployment before production integration.
5. [/] Implement verified accounts, merchant tenancy, hashed sandbox key lifecycle, and authorization in the billing backend (local-only OTP/session/key routes pass Postgres integration checks; SMS and billing integration remain).
6. [/] Connect portal setup and integration screens to the secured merchant API (local signup and key lifecycle connect through the Vite dev proxy; billing API and webhook flows remain).
7. [ ] Verify tenant isolation, key lifecycle, keyboard/mobile behavior, API integration, and production deployment configuration.
8. [ ] Enable live access only after provider, merchant, and operational approvals.

## Meeting demo · 2026-12-17

The meeting preview covers the merchant and member journey with fictional records. Production checkout and live verification remain separate tasks.

## Offline refund demonstration

Local full-refund simulation complete. Hosted demo rollout and provider refund eligibility remain separate.
