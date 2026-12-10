# AerisQ Studio

Web platform of **AerisQ**, a Prague studio that builds AI agents and automations for real operations: hotels and resorts, real estate developers, e-commerce and manufacturing.

Live: [aerisq.cz](https://www.aerisq.cz)

## What's inside

| Part | What it does |
|---|---|
| **Website** (`src/app`) | Next.js App Router site: industries, case studies, pilot offer, blog with per-article SEO, careers. CZ / EN. |
| **Interactive demos** (`public/demo`) | Four industry demos (developer, resort, e-commerce, manufacturing) that show how the agents work on realistic, **fictional** data. |
| **Admin** (`public/admin.html`) | Internal panel: leads, clients, projects, milestones, invoices, documents, weekly updates. Role-based access and an audit log of every change. |
| **Client portal** (`public/portal.html`) | Clients see their project status, documents and weekly updates. |
| **API routes** (`src/app/api`) | Audit requests, demo leads, newsletter, job applications, VIP demo links. |
| **Integrations** | Fakturoid (invoicing), Google Docs and Sheets, Resend (e-mail), Slack, Trello, Monday, Calendly webhooks, scheduled jobs. |
| **i18n pipeline** (`scripts`) | Python scripts that extract UI strings from the demos, build translation dictionaries and check coverage. |

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind 4 · Supabase (Postgres, auth, row-level security) · Vercel · Three.js / model-viewer for 3D demos · Python for build and verification scripts.

## Quality checks

Every push to `main` runs CI (`.github/workflows/ci.yml`):

- `npm run verify` checks HTML templates and keeps the shared site chrome in sync,
- `npm run build` builds the Next.js app.

Extra scripts: `scripts/verify-rls.sql` (row-level security), `scripts/verify-seo-geo.py` (SEO and AI-search visibility), `scripts/smoke-test.js`.

## Security notes

- The Supabase keys in the frontend are **public anon keys** by design. Access to data is enforced by row-level security on the database, not by hiding the key.
- The "VIP" mode in the public demos is a **presentation convenience only**. It unlocks extra UI during client calls and is not an access control. The demos contain no real client data.

## Run locally

```bash
npm ci
npm run dev
```

Create `.env.local` with at least `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Integrations (Fakturoid, Resend, Google, Slack…) need their own keys and are optional for local development.

Full setup, environment variables and Supabase notes are in [`SETUP.md`](SETUP.md).

## Status

In active use. All client work runs under NDA, so case studies and demos are anonymised and use fictional data.

---

Built by [Petr Žák](https://github.com/PetrZakcs), founder of AerisQ.
