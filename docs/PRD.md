# LEWAM Merchant Portal — PRD

## Planned expansion · 2026-12-17

Support two ways to sell a subscription. A business owner can share a no-code payment link for a plan. A developer can create the same checkout through an authenticated API and receive signed events. Both paths must show the same price, billing interval, merchant and cancellation terms.

Customers can verify their phone, review upcoming renewals, retrieve receipts and cancel without a merchant account. Owners manage links, team access, verification documents and their own LEWAM invoices. Developers can test integrations without approving merchants or authorizing fees.

LEWAM staff need a protected admin dashboard for application review, merchant suspension, payment investigations, webhook failures, support, staff permissions, audit history, system health and backup status. Finance staff need a revenue dashboard separating merchant payment volume, fees accrued, credits, invoiced fees, cash collected and outstanding balances.

**Pricing proposal pending validation.** Charge merchants 1% of confirmed successful subscription payments, billed monthly in arrears. A 500 ETB payment would accrue 5 ETB. Customer funds go directly to the merchant. LEWAM invoices the merchant separately. Automation requires separate merchant authorization and provider support. No fee is enabled by this plan.

## UI preview · 2026-12-16

The local prototype covers phone signup through an invoice, API keys and simulated recovery. Operator review and team invitations are demonstrations only.

## Merchant release plan

Give business owners and developers equal priority on the homepage. Visitors can try a renewal or read its API documentation without signing in.

Plan one experience for business owners and developers. A first-time owner should understand the sandbox, register by phone and see their own first invoice. Developers should find the matching API request and event. Keep live activation behind review.

## Prior baseline and reference

## Problem and audience

Ethiopian businesses need a clear way to understand recurring billing setup and integrate with LEWAM. The audience is merchant owners and developers who may not have payment-integration experience.

## Product goal

Give each merchant a trustworthy owner workspace for business onboarding, sandbox API access, integration health, subscriptions, invoices, and eventual live-access review.

## Scope

- Current repository: static public site and billing demonstration.
- Portal preview: visual workspace with clearly labeled sample data, masked Telebirr phone details, and the public sandbox demo credential copied from the live developer guide. It must state that merchant accounts, per-merchant keys, and live payments are not active.
- Production MVP, not yet implemented: verified merchant accounts, tenant-isolated sandbox keys, integration setup, webhook health, and operator-reviewed live access.

## Out of scope until backend gates pass

Real sign-up, key creation, merchant data, live credentials, and payment initiation. Do not simulate these as successful operations in the UI.

## Meeting demo · 2026-12-17

The meeting preview lets an owner explain recovery using one invoice, including how recovered revenue contributes to the weekly total.

## Offline refund demonstration

A presenter can reverse a fictional payment without canceling membership. Partial refunds are outside this walkthrough.
