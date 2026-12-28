# LEWAM Merchant Portal — Tracker

## V2.0 · 2026-12-29 · Pending review

- [x] Align the [frontend plan](ImplementationPlan.md) with the separate provider review milestone.
- [ ] S1–S4 — two-device checkout, persisted states, reload, restart, recovery and rehearsals.
- [ ] S5 — keep refunds illustrative until persistent adjustment evidence exists.
- [ ] R4 — provide redacted UI evidence with explicit simulation labels. No provider outcome is verified.

## Merchant review · 2026-12-28

- [x] Phase 0 — preserve frontend sources, brand assets and the separate offline investor file in verified local checkpoints.
- [x] Phase 1 — verify the saved walkthrough at 1366 and 375 pixels. The connected browser separately verified a first-attempt renewal and a recovered second invoice after reload. See the billing repository's `docs/PHASE_1_BASELINE.md`.
- [ ] Await review before Phase 2. A shared two-device checkout remains unverified. The offline refund is illustrative. No live payment capability is claimed.

## Investor walkthrough · 2026-12-17

- [x] Published a [sample-only walkthrough](https://lewam-sandbox-okbj01.v2.appdeploy.ai/) separately from production. Verified the hosted recovery path in Chrome. Offline desktop and mobile checks covered success, recovery, cancellation, reset and guide navigation.
- [x] Restricted preview origin translation and added origin checks for phone challenges. Disposable PostgreSQL tests passed for isolation, key and session lifecycle and rollback. No production changes.
- [ ] Before live use, confirm credential rotation, test restore in isolation and obtain provider approval. The walkthrough does not establish production security.

## Planned expansion · 2026-12-17

- [ ] LINK-01 — Build owner-created payment links and developer checkout sessions with the same pricing and consent checks.
- [ ] CUSTOMER-01 — Verify phone-based self-service, payment history, receipts, renewal dates and cancellation.
- [ ] ADMIN-01 — Build the protected administrator dashboard, staff roles, MFA, audit trail, support and operational monitoring.
- [ ] REVIEW-01 — Add private document review, change requests, resubmission, rejection, approval and suspension. Test live-access gates.
- [ ] PRICE-01 — Validate the proposed 1% success fee, rounding, refunds, taxes, provider support and merchant terms. No active rate yet.
- [ ] FEES-01 — Test the fee ledger, monthly invoices, credits and outstanding balances with synthetic transactions.
- [ ] FINANCE-01 — Reconcile the admin revenue dashboard against statements and collections.
- [ ] COLLECTION-01 — Test manual payment and separately authorized automatic monthly collection, including failed and revoked mandates.
- [ ] QA-01 — Demonstrate all four roles end to end and verify tenant isolation, duplicate handling and rollback before release.

## Sandbox billing · 2026-12-17

- [x] Restricted PostgreSQL role and Chromium verified signup, customers, plans, subscription, decline, top-up, one paid invoice, two captured events, reload, cancellation and logout. Three PostgreSQL tests passed including stale retry and read-only checks.
- [x] Opt-in local merchant scheduler and signed TLS receiver checks. Node 22.23.3 passed 90 backend tests, 5 tooling tests, e2e and contract export. No external delivery tested.
- [ ] Team invitations remain a preview. Verify pending Telebirr settlement and deployment worker operations before rollout.

## Local dashboard integration

- [x] Connect local merchant overview and recent invoices. PostgreSQL tests passed on disposable databases. Chromium fixture checks passed at 1280 and 390 px including retry and expired sessions.


## UI preview · 2026-12-16

- [x] Package the brand kit and extend the local homepage. Check three invoice states and four FAQ disclosures at 1440, 390 and 320 px.

- [x] Build local React preview and run Chromium flows at 1440, 390 and 320 px including incorrect OTP, demo isolation, invoicing, retry recovery, keys and review fixtures.

## Merchant release plan

- [x] Give owners and developers equal priority on the homepage.
- [x] Verify both public paths without login on desktop and mobile. Match the sample invoice ID, amount and status across the demo and docs.

- [x] Choose the first milestone — complete all UI screens before new backend integration.
- [x] Select the premium fintech direction inspired by Stripe and Linear.
- [x] Choose guided setup after phone verification with an optional separate demo.
- [x] Test leaving and returning from the demo on phone and desktop. Confirm unchanged setup progress and merchant totals.
- [/] Define desktop and mobile screen states.
- [x] Replace the demo-first homepage in the local preview with clear account, demo and docs paths.
- [ ] Review the full workspace and operator screens with clearly labeled fixtures.
- [ ] After UI review, connect dashboard screens to merchant records and remove sample totals from private views.
- [ ] Verify key handling, onboarding, payment recovery, docs links and accessible navigation on both screen sizes.
- [ ] Review legacy preview dependencies and test the release artifact before cleanup.

## Prior baseline and reference

Local profile and onboarding forms connect to Postgres. Dashboard billing figures still use sample data. Hosted SMS and production routing remain open.

- [x] Inspect the static frontend and its FTP deployment workflow.
- [x] Use MIT-licensed Untitled UI React navigation, button, and badge components in an isolated Vite preview.
- [x] Build a responsive sample-data workspace view and label unavailable account/API/live-payment features.
- [x] Make overview, subscriptions, customers, payments, and API-key navigation work; add period filtering, sample detail dialogs, and modal dismissal.
- [x] Mirror the live staging guide's public demo key, API base, and subscription request; label the credential as shared and test-only.
- [x] Replace sample customer emails with masked Telebirr phone numbers and use the same field in customer detail.
- [x] Connect local profile editing and business onboarding form/status to the guarded Postgres portal API; use local Base UI input/button components.
- [/] Verify all portal controls and responsive views in the browser after the latest changes.
- [ ] Plan static FTP routing/build output before exposing the React app on the production domain.
- [x] Implement backend merchant accounts, profile/onboarding APIs, and data isolation for the local portal (disposable Postgres integration checks pass).
- [/] Connect onboarding and developer keys to local APIs (profile, onboarding and key lifecycle connected; webhook status and billing API remain).
- [ ] Complete production and accessibility verification.
- [ ] Deploy only after explicit release authorization and required configuration checks.

Blockers: SMS delivery is not configured, and current billing endpoints still use SQLite/global keys. Local portal routes are gated from production; do not expose signup or describe issued local sandbox keys as able to call billing endpoints. Production onboarding review still needs operator tooling and provider approval.

Note: Untitled UI PRO dashboard examples require a separate commercial license and are not included. The preview uses components from the public MIT-licensed repository.
Note: Uiverse Galaxy's MIT-licensed trailing-arrow interaction is adapted for the primary sandbox action; attribution and license are in `portal-react/README.md` and `portal-react/licenses/`.

## Meeting demo · 2026-12-17

- [x] Rehearsed sample onboarding, reusable link preview, checkout consent, weekly analytics, invoice records, recovery and cancellation offline at 1366 and 375 pixels.

## Offline refund demonstration

- [x] Offline full-refund review, confirmation, duplicate prevention, refund filter, sample event and restored net collections verified with Chrome at 1366 and 375 px. Hosted walkthrough unchanged.
