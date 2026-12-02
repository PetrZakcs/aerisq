How to run and deploy the AerisQ platform.

1. Requirements
Node.js 20.9 or newer
Python 3.11 (template checks and i18n scripts)
A Supabase project (Postgres, auth, storage)
Vercel for hosting
2. Install and run
bash
npm ci
npm run dev        # local development
npm run verify     # template checks (also runs in CI)
npm run build      # production build (also runs in CI)
3. Environment variables

Set them in .env.local for local development and in Vercel → Settings → Environment Variables for production. Redeploy after changing them.

Required

Variable	Purpose
NEXT_PUBLIC_SUPABASE_URL, SUPABASE_URL	Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_ANON_KEY	Public anon key (safe in the browser, access is enforced by RLS)
SUPABASE_SERVICE_ROLE_KEY	Server-side only. Never put it in any HTML or client file.

Optional integrations

Variable	Purpose
RESEND_API_KEY, RESEND_FROM_EMAIL, ADMIN_EMAIL	Transactional e-mail and notifications
FAKTUROID_CLIENT_ID, FAKTUROID_CLIENT_SECRET, FAKTUROID_SLUG	Invoices in the client portal
GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY, GOOGLE_DOC_TEMPLATE_ID, GOOGLE_SHEETS_WEBHOOK_URL	Reports in Google Docs, lead export to Sheets
TRELLO_API_KEY, TRELLO_API_TOKEN, MONDAY_API_TOKEN	Project progress in the portal
SLACK_WEBHOOK_URL	Internal notifications
CALENDLY_WEBHOOK_SIGNING_KEY	Bookings from Calendly
CRON_SECRET	Protects scheduled jobs
PORTAL_URL	Base URL of the client portal
NEXT_PUBLIC_META_PIXEL_ID, NEXT_PUBLIC_LINKEDIN_PARTNER_ID, NEXT_PUBLIC_LINKEDIN_CONVERSION_LEAD, NEXT_PUBLIC_LINKEDIN_CONVERSION_BOOKED	Analytics and conversion tracking
4. Supabase
Row-level security must be on for every table. Check it with scripts/verify-rls.sql in the Supabase SQL editor.
Public forms write through the /api/* routes with the service role key, so anonymous clients need no insert policies.
Storage bucket cvs: PDF only, max 8 MB, anonymous insert only.
5. After every deploy
bash
node scripts/smoke-test.js https://www.aerisq.cz
6. Scripts
Path	Contents
scripts/verify-templates.py	Template check (runs in CI)
scripts/verify-rls.sql, scripts/verify-seo-geo.py, scripts/smoke-test.js	RLS, SEO and AI-search checks, smoke test
scripts/*_dict.json, build_*, compile_demo_i18n.py	Pipeline that builds CZ/EN dictionaries for the demos
scripts/site-chrome/ + scripts/sync-site-chrome.js	Shared header, footer and forms synced into the static pages
