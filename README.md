# LEWAM (ልዋም) · Website and merchant portal

Start here on branch `handoff/merchant-review`. This repository contains the public website, an interactive merchant preview and the design assets. The private billing repository contains the meeting brief and verified local test record. A public checkout of this repository alone does not include a running billing service.

## Which screen am I looking at?

| Entry | Purpose |
|---|---|
| `index.html` and `docs.html` | Static website and developer documentation |
| `portal-react/` | Current React portal, landing page and local API views |
| `portal-react/src/investor.jsx` and `showcase.jsx` | Standalone fictional walkthrough, reset on reload |
| `portal-react/brand/` | Approved logos, fonts, photography and color tokens |
| `portal-preview.html` | Earlier static design reference |

## Local preview

Use Node 22.23.3 and npm 10.9.9. In `portal-react`, run `npm ci`, then `npm run dev`. Follow the local URL printed by Vite and open `/portal-react/`. Use fictional data only. Run `npm run build` for the React build. See [preview modes](portal-react/README.md) for the distinction between fixtures and connected records.

Start with the [current roadmap](docs/ImplementationPlan.md) and [tracker](docs/Tracker.md). The [requirements](docs/PRD.md), [flows](docs/AppFlow.md), [design](docs/Design.md), [technical specification](docs/TechSpec.md), [schema](docs/Schema.md) and [rules](docs/Rules.md) include future work.

The next demonstration target is one checkout that persists across two devices. Record first-attempt renewal and recovery separately. A simulated receipt or refund cannot establish provider compatibility. Keep the existing design and offline fallback.

## Release boundary

The workflow on `main` publishes files to the website. Review the deployment file list before any merge. Source, internal notes, dependencies and local configuration do not belong in a web root. Do not enter merchant credentials into this preview.
