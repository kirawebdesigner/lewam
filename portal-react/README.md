# LEWAM local UI

Run npm ci in portal-react. Build with node node_modules/vite/bin/vite.js build and serve with node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 4176. Open http://127.0.0.1:4176/ and choose Get started. Use synthetic information only. The test code is 123456. Refreshing clears all preview data.

The built preview has no backend. Demo, docs and operator fixtures use #demo, #docs and #review. API keys generated here are inert strings. No SMS, invites, payments, webhook requests or approvals are sent. The original static site and its deployment paths are separate.

For existing local portal development only, run node node_modules/vite/bin/vite.js --host 127.0.0.1 and use /portal-react/?api=local#login with a disposable local backend. Session, profile, onboarding, keys, overview and recent invoices use the API. Customers, plans, subscriptions, simulated renewals, recovery and webhook controls persist in local Postgres. Team invitations remain temporary. Dispatch can send events to configured HTTPS endpoints. Use only controlled receivers. Never configure this server with production credentials.

## Checks

Run node ui-check.cjs against the running preview using Playwright Core with Chromium installed. PW_PATH can point to an existing playwright-core installation. UI_URL overrides the loopback preview URL. Set SHOTS to a local folder for screenshots. Checks cover signup, wrong OTP, setup, demo isolation, billing, invitations, keys, events and operator preview at three widths.

## Components

Uses existing registry controls in src/components/ui, Base UI Collapsible, Untitled UI icons, input-otp, Recharts, Manrope and Instrument Serif. The older owner preview and its original attribution files remain available for comparison pending integration review.

The landing page uses Amsalo’s public-domain Simien Mountains photograph from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ethiopia-Djibouti_256.JPG).

Run node dashboard-check.cjs with the same Playwright setup to verify connected dashboard views against intercepted API responses on port 5198. No database required for this check.
