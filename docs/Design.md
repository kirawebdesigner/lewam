# LEWAM Merchant Portal — Design

## Planned expansion · 2026-12-17

Preserve the existing landing page and brand. Add these screens using the shared components and accessible keyboard and mobile layouts.

- **Owner** — Payment links with copy, preview, pause and revoke actions. Verification with upload progress, review history and reasons for resubmission. Billing with a fee breakdown, downloadable statement and separate automatic payment consent.
- **Customer** — Mobile checkout with merchant name, ETB amount, frequency, next date and clear consent. Separate pending, failed and paid screens. Put receipts and cancellation beside the subscription details.
- **Developer** — Show a checkout request, matching signed event and delivery history. Keep sandbox examples clearly labeled.
- **Staff** — Separate admin navigation for review queue, merchant details, risk, support, operations, audit and finance. Require a reason and confirmation for sensitive decisions. Distinguish payment volume from LEWAM revenue. Show refunds, credits, paid and overdue balances separately.

Provide loading, empty, error, denied and expired-session states. Never display a proposed rate as an active charge.

## Local dashboard integration

Connected overview separates lifetime collections from the chart of payment days in the last 30 days. Invoice rows show the invoice total and written payment status.

## UI preview · 2026-12-16

The portal-react/brand folder holds the shared mark, wordmarks, favicon, color tokens, licensed web fonts and Simien image. Below the phone, use Base UI tabs for renewal outcomes and an accordion for common questions. Keep the final signup action connected to the current session.

The current UI uses Manrope, Instrument Serif italic, #FAFBF7 canvas, #102F28 text, #075944 actions and a 10px control radius. The landing page pairs a Simien Mountains photograph with a phone showing a sample paid invoice and its webhook. The phone straightens on desktop scroll and stays still on mobile or with reduced motion. Below 961px a Base UI collapsible menu replaces the sidebar.

## Merchant release plan

**Homepage** — Pair “Try the demo” and “Read API docs” with equal visual weight under one headline. Show the same simulated 500 ETB renewal as a paid invoice and a matching webhook event. On narrow screens keep both actions together above the example.

**Selected direction — premium fintech, inspired by Stripe and Linear.** Use warm white surfaces, deep green actions, clear typography and subtle motion throughout the site, docs and workspace. Keep LEWAM · ልዋም visible and format ETB amounts consistently. The public page should explain one renewal at a glance. The dashboard should make amounts, status and the next action easy to scan.

**First visit** — After phone verification, show a guided setup checklist with one prominent next action and a secondary “Explore demo” link. Label sample data clearly and provide a visible “Return to setup” action.

Use compact tables on desktop and readable summaries with details on phones.

Reuse the installed Base UI and Untitled UI components. Review package.json and pick-ui-library before adding registry source. Use Sonner for notifications, Vaul for drawers, cmdk for command search and NumberFlow for changing amounts only where needed.

## Prior baseline and reference

## Design read

Stripe-level clarity for Ethiopian recurring billing, with a distinct LEWAM idea: the customer's monthly mandate lifecycle is the primary visual. The screen answers how one approval becomes a renewal and what happens after a failed debit.

## System

- Use Untitled UI's open-source app-navigation primitives, buttons, and badges as the base components. The PRO dashboard page templates are not copied. The Component Gallery informs navigation and interaction patterns; it is a reference catalog, not a component package.
- Use Uiverse Galaxy's MIT-licensed CTA motion as a restrained trailing-arrow hover, adapted to LEWAM green, existing Untitled UI buttons, keyboard focus, and reduced-motion preferences. See `portal-react/README.md` and `portal-react/licenses/UIVERSE-GALAXY-MIT-LICENSE.txt` for attribution.
- The owner overview foregrounds LEWAM's mandate lifecycle: one Telebirr approval, the scheduled debit, then recovery at +1, +3, and +7 days. Collections and renewal data follow.
- Use a near-white ground, white working surfaces, ink text, restrained borders, and LEWAM green on payment data and the primary action. Keep metric and table hierarchies readable at desktop and phone widths.
- The isolated React/Vite preview uses clearly labeled synthetic billing and masked phone data; it has no connection to business accounts or live payments. The API keys screen documents the public sandbox-only `sk_test_demo_01` credential from the live LEWAM staging guide; it does not create or store merchant-specific keys.
- Use React Aria dialogs for modal focus management, native labeled period selection, explicit sample-data notices, and actionable destinations for every control.
- Meet keyboard, focus, reduced-motion, responsive reflow, and WCAG 2.2 AA contrast requirements before production; a visual skill check is not a full accessibility certification.

## Meeting demo · 2026-12-17

The sample dashboard uses the existing Manrope and green theme. Compact rows place identifiers below member names on phones.

## Offline refund demonstration

Use the existing secondary action for review. Show member and full amount before confirmation, then announce the net result inline.
