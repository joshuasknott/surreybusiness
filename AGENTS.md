# Surrey Business Society working guide

This repository owns the Surrey Business Society public site only. Use npm workspaces and `package-lock.json`; use Node.js 22.23.4 or newer.

## Commands

- `npm ci` installs the lockfile-pinned workspace dependencies.
- `npm run dev:business` starts the Astro site on port 4322.
- `npm run typecheck` runs the project-reference TypeScript check.
- `npm test` runs package and Business unit tests.
- `npm run build` builds the production site.
- `npm run test:e2e` runs the Business browser checks against the local site.

## Boundaries

- `apps/business` owns the website and its server routes.
- `packages/admin`, `packages/assistant` and `packages/ui` are local shared packages required by the site.
- Convex is a shared external backend. Its schema and deployment source are maintained in `surreyai`; do not create a second Business deployment during routine site work.
- Keep secrets in local/provider environment variables. Never commit `.env*` files or credentials.
- For local Astro configuration, copy `.env.example` to `apps/business/.env.local`; do not use a tracked or root `.env` file.
- Do not edit or deploy the AI planner, Neurotech site or other society applications from this repository.

Before publishing, run the build and relevant tests, inspect the generated site at desktop and mobile widths, and confirm the `surrey-business-society` Vercel project uses the repository root, `node scripts/build-vercel.mjs business`, and `.vercel/output` for `surreybusinesssociety.org`.
