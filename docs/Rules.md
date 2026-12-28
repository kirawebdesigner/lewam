# LEWAM Merchant Portal — Coding Guardrails

## Planned expansion · 2026-12-17

- Treat public payment links as checkout entry points only. Never accept a client-supplied price or merchant identity as authority. Never collect a Telebirr PIN.
- Keep customer, merchant, developer and platform staff permissions separate. Enforce them on the server. No self-approval or browser-only activation. Require staff MFA and audit privileged actions.
- Restrict uploads by type and size, scan them before review and keep documents private. Exclude raw documents, secrets and verification codes from logs.
- Keep customer funds directed to merchants. Never deduct platform fees from customer transfers under this proposal. Keep fee collection disabled until pricing and authorization are approved.
- Count each confirmed eligible payment once. Exclude failed, pending, duplicate, sandbox and platform-fee payments from real fees. Record refunds and reversals as linked adjustments. Never silently rewrite issued statements.
- A customer mandate cannot pay a merchant’s LEWAM bill. Require a separate revocable merchant authorization. Never retry an uncertain collection before reconciliation.

## UI preview · 2026-12-16

Keep the default built preview disconnected. Never treat a preview OTP, review decision or key as authorization. Test with synthetic inputs and retain the current static site until a release is approved.

## Merchant release plan

Review existing packages and local registry components before adding UI. Keep custom LEWAM styling consistent. Preserve upstream licences. Check links, assets and deployment references before removing any preview. Never send local demo input to a hosted API. Use synthetic data for browser checks.

## Prior baseline and reference

- Preserve the static-site deployment contract unless a documented backend integration requires a change.
- Keep merchant identity and authorization server-side; frontend hiding is not access control.
- Do not expose credentials in source, logs, screenshots, or browser storage.
- Never show a live-enabled state unless the backend confirms it.
- Clearly label synthetic demo data and preview-only interactions.
- Preserve billing invariants from the backend: synchronous SQLite transaction blocks, Telebirr RSA-PSS signing, server-derived dunning state, and `/tmp` production write paths.
- Use semantic HTML, visible keyboard focus, reduced-motion support, and safe text rendering for API values.
- Do not report successful behavior or accessibility verification without observing it.

## Meeting demo · 2026-12-17

Keep the public preview independent from credentials, real phone numbers, database clients, live calls and production APIs.

## Offline refund demonstration

Only paid, unrefunded sample invoices offer a refund. Preserve the original charge. Never send a provider request from the walkthrough.
