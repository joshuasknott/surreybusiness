# ![Surrey Business — University of Surrey · Business Society](.github/readme-cover.svg)

Find events, meet other founders and explore career workshops at [surreybusinesssociety.org](https://surreybusinesssociety.org). The University of Surrey Business Society site runs on Astro with server rendering on Vercel.

[Repository layout](#repository-layout) · [Local development](#local-development) · [Configuration](#configuration) · [Checks and build](#checks-and-build)

## Repository layout

```text
apps/business/       Astro website and server routes
packages/admin/      Society metadata, contact handling and Convex client
packages/assistant/  Public assistant request handling
packages/ui/         Shared public layout and UI components
scripts/             Vercel build preparation
```

The Business site consumes public committee data and public assistant context from the shared Surrey societies Convex deployment. That backend is owned and released from [joshuasknott/surreyai](https://github.com/joshuasknott/surreyai) during the repository migration. This repository does not contain the Convex schema or deployment credentials.

## Local development

Use Node.js 22.23.4 or newer.

```sh
npm ci
cp .env.example apps/business/.env.local
npm run dev:business
```

Open the URL printed by Astro, normally `http://localhost:4322`.

On Windows PowerShell, use `Copy-Item .env.example apps/business/.env.local` for the second command. Astro reads the app-local file while the workspace is running; keep it untracked.

## Configuration

Set `CONVEX_URL` to the shared Convex deployment. `GEMINI_API_KEY` enables the public assistant; without it the assistant uses its safe fallback responses. The contact endpoint needs `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` only when server-side contact delivery is enabled.

Never commit `.env`, provider keys, Clerk credentials, Resend keys or other secrets. Public browser variables must not contain secrets.

## Checks and build

```sh
npm run typecheck
npm test
npm run build
npm run test:e2e
```

The Vercel Build Output API bundle can be prepared locally with `npm run build:vercel`. The existing Vercel project is `surrey-business-society`; its project root is the repository root, its build command is `node scripts/build-vercel.mjs business`, and its output directory is `.vercel/output`. Keep these settings for the public `surreybusinesssociety.org` deployment.

## Contributing

Keep society information accurate, preserve the visual identity and test both desktop and mobile layouts. Changes to shared assistant or Convex contracts should be coordinated with `surreyai` before release. Do not add private committee data or credentials to this public repository.
