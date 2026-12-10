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

---

# Databázové změny (SQL) z redesignu

## 10. 12. 2026 (5) — test pro uchazeče na /careers (spuštěno)

alter table public.job_roles add column if not exists questions jsonb;
alter table public.applications
  add column if not exists answers jsonb,
  add column if not exists test_meta jsonb,
  add column if not exists role_id uuid references public.job_roles(id) on delete set null;

## 10. 12. 2026 (4) — pozice na /careers a články na /blog se spravují v adminu

Web teď čte pozice z `job_roles` a články z nové tabulky `articles` (obnova do 60 s). Dokud jsou
tabulky prázdné, ukazuje původní obsah z kódu. V adminu: Web a kariéra → „Načíst pozice z webu“
a „Načíst články z webu“ obsah jednou zkopíruje do databáze, pak jde upravovat.

### Supabase SQL Editor — spustit jednorázově

alter table job_roles add column if not exists title_en text;
alter table job_roles add column if not exists stack_en text;
alter table job_roles add column if not exists active boolean not null default true;
alter table job_roles add column if not exists sort_order integer;
alter table job_roles enable row level security;
drop policy if exists public_read_job_roles on job_roles;
create policy public_read_job_roles on job_roles for select using (true);
drop policy if exists staff_write_job_roles on job_roles;
create policy staff_write_job_roles on job_roles for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('super_admin','admin','editor')))
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('super_admin','admin','editor')));

create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  slug text not null unique,
  title text not null,
  description text,
  sector text,
  published date,
  read_minutes integer,
  related_label text,
  related_href text,
  body jsonb not null default '[]'::jsonb,
  status text not null default 'draft' check (status in ('draft','published'))
);
alter table articles enable row level security;
drop policy if exists public_read_published_articles on articles;
create policy public_read_published_articles on articles for select using (status = 'published');
drop policy if exists staff_all_articles on articles;
create policy staff_all_articles on articles for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('super_admin','admin','editor')))
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('super_admin','admin','editor')));

notify pgrst, 'reload schema';

## 🆕 10. 12. 2026 (3) — OPRAVA: nekonečná smyčka v oprávněních + soukromá CEO čísla + nové sloupce

Politika `engineer_read_project_clients` z bodu (2) se odkazovala na `projects`, zatímco politika
`client_read_own_projects` se odkazuje na `clients`. Postgres pak u `clients`, `projects` a všeho,
co na ně navazuje (faktury, milníky, zprávy…), hlásí „infinite recursion detected in policy“ a
admin ani portál z prohlížeče tyto tabulky nenačtou. Oprava: kontrolu „je to můj projekt“ dělá
funkce `security definer`, která RLS neprochází, takže smyčka nevznikne.

Dál: CEO nástroje (cashflow, runway, cíle, kandidáti…) ležely v `site_settings`, kterou může číst
kdokoli bez přihlášení. Přesouvají se do tabulky `ceo_tools`, kterou čte jen CEO/admin.
A přidávají se sloupce pro měsíční paušál klienta a měsíční náklad člověka (výpočet zisku a MRR).

### Supabase SQL Editor — spustit jednorázově (celý blok najednou)

create or replace function public.is_engineer_of_project(pid uuid) returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from projects p where p.id = pid and p.engineer_id = auth.uid());
$$;
create or replace function public.is_engineer_of_client(cid uuid) returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from projects p where p.client_id = cid and p.engineer_id = auth.uid());
$$;
drop policy if exists engineer_read_project_clients on clients;
create policy engineer_read_project_clients on clients for select using (public.is_engineer_of_client(id));
drop policy if exists engineer_own_milestones on milestones;
create policy engineer_own_milestones on milestones for select using (public.is_engineer_of_project(project_id));
drop policy if exists engineer_read_weekly_updates on weekly_updates;
create policy engineer_read_weekly_updates on weekly_updates for select using (public.is_engineer_of_project(project_id));
drop policy if exists engineer_write_weekly_updates on weekly_updates;
create policy engineer_write_weekly_updates on weekly_updates for insert
  with check (created_by = auth.uid() and public.is_engineer_of_project(project_id));

alter table clients add column if not exists monthly_retainer numeric;
alter table team_members add column if not exists monthly_salary numeric;
alter table team_members add column if not exists phone text;

create table if not exists ceo_tools (id text primary key, data jsonb not null default '{}'::jsonb, updated_at timestamptz not null default now());
alter table ceo_tools enable row level security;
drop policy if exists ceo_tools_admin_only on ceo_tools;
create policy ceo_tools_admin_only on ceo_tools for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('super_admin','admin'))
         or lower(auth.jwt() ->> 'email') = 'petr@aerisq.cz')
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('super_admin','admin'))
         or lower(auth.jwt() ->> 'email') = 'petr@aerisq.cz');
insert into ceo_tools (id, data)
  select 'main', coalesce(settings -> 'ceo_tools', '{}'::jsonb) from site_settings where id = 'main'
  on conflict (id) do update set data = excluded.data, updated_at = now();
update site_settings set settings = settings - 'ceo_tools' where id = 'main';

-- Super admin (CEO) smí být jen petr@aerisq.cz. Ostatní dosavadní super admini se mění na admin.
alter table team_members drop constraint if exists team_members_role_check;
alter table team_members add constraint team_members_role_check
  check (string_to_array(replace(role, ' ', ''), ',') <@ array['super_admin','admin','editor','sales','developer','product_manager','viewer']) not valid;
update team_members set role = replace(role, 'super_admin', 'admin')
  where role like '%super_admin%' and lower(coalesce(email, '')) <> 'petr@aerisq.cz';
insert into team_members (id, full_name, email, role)
  select id, 'Petr', email, 'super_admin' from auth.users where lower(email) = 'petr@aerisq.cz'
  on conflict (id) do update set role = 'super_admin', email = excluded.email;
create or replace function public.only_one_super_admin() returns trigger
language plpgsql as $$
begin
  if new.role like '%super_admin%' and lower(coalesce(new.email, '')) <> 'petr@aerisq.cz' then
    raise exception 'Super admin může být jen petr@aerisq.cz';
  end if;
  return new;
end $$;
drop trigger if exists only_one_super_admin on team_members;
create trigger only_one_super_admin before insert or update on team_members
  for each row execute function public.only_one_super_admin();

notify pgrst, 'reload schema';

Ověření (bez přihlášení): `GET /rest/v1/clients?select=id&limit=1` vrátí `[]` (ne chybu 500)
a `GET /rest/v1/site_settings?select=settings` už neobsahuje `ceo_tools`.
Pozor: starý admin (`/admin.html`) dál ukládá CEO nástroje do `site_settings` — finance a plán
upravujte už jen v novém adminu.

## 🆕 10. 12. 2026 (2) — nový admin na /admin + přístup inženýrů k jejich projektům

Nový admin je Next.js stránka `/admin` (kód v `src/components/admin/`, `src/lib/admin/`). Starý admin
zůstává na `/admin.html` (odkaz „Starý admin“ v menu). Přihlášení je společné (stejný klíč
v localStorage), oprávnění dál hlídá RLS. Sekce podle role: CEO/admin (Přehled, Poptávky, Obchod,
Projekty), sales (Dnes, Moje poptávky), developer/product_manager (Moje projekty), viewer (čtení).
Nový stavový postup poptávek: new → contacted → call_booked → sketch_sent → pilot → won / lost
(starý admin je umí zobrazit). Důvod ztráty se zapisuje do poznámky.

Aby inženýr viděl své projekty a mohl psát týdenní reporty, spusťte:

### Supabase SQL Editor — spustit jednorázově

alter table projects add column if not exists engineer_id uuid references team_members(id);
drop policy if exists engineer_own_projects on projects;
create policy engineer_own_projects on projects for select
  using (engineer_id = auth.uid() and exists (select 1 from team_members where id = auth.uid() and role in ('developer','product_manager')));
drop policy if exists engineer_own_milestones on milestones;
create policy engineer_own_milestones on milestones for select
  using (exists (select 1 from projects p where p.id = milestones.project_id and p.engineer_id = auth.uid()));
drop policy if exists engineer_read_weekly_updates on weekly_updates;
create policy engineer_read_weekly_updates on weekly_updates for select
  using (exists (select 1 from projects p where p.id = weekly_updates.project_id and p.engineer_id = auth.uid()));
drop policy if exists engineer_write_weekly_updates on weekly_updates;
create policy engineer_write_weekly_updates on weekly_updates for insert
  with check (created_by = auth.uid() and exists (select 1 from projects p where p.id = weekly_updates.project_id and p.engineer_id = auth.uid()));
drop policy if exists engineer_read_project_clients on clients;
create policy engineer_read_project_clients on clients for select
  using (exists (select 1 from projects p where p.client_id = clients.id and p.engineer_id = auth.uid()));


## 🆕 10. 12. 2026 — jedna schránka na poptávky (web formuláře + audit)

Poptávky z nových formulářů (`/pilot`, stránky oborů, krátký formulář pod ukázkou) se ukládají do
`demo_leads`. Admin je teď zobrazuje ve stejném seznamu jako `audit_requests` a umí u nich stav,
poznámky, přidělení obchodníkovi i převod na klienta. Obchodník vidí jen poptávky přidělené jemu.
Původní politika `staff_all_demo_leads` dovolovala komukoli z týmu (i sales/viewer) číst a mazat
všechny demo leady — nahrazena stejným modelem jako u `audit_requests`.

### Supabase SQL Editor — spustit jednorázově

alter table demo_leads add column if not exists details text;
alter table demo_leads add column if not exists status text not null default 'new';
alter table demo_leads add column if not exists notes text;
alter table demo_leads add column if not exists assigned_to uuid references team_members(id);
alter table demo_leads enable row level security;
drop policy if exists staff_read_demo_leads on demo_leads;
drop policy if exists staff_all_demo_leads on demo_leads;
drop policy if exists staff_full_access_demo_leads on demo_leads;
create policy staff_full_access_demo_leads on demo_leads for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('super_admin','admin','editor')))
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('super_admin','admin','editor')));
drop policy if exists staff_read_only_demo_leads on demo_leads;
create policy staff_read_only_demo_leads on demo_leads for select
  using (exists (select 1 from team_members where id = auth.uid() and role = 'viewer'));
drop policy if exists sales_own_demo_leads on demo_leads;
create policy sales_own_demo_leads on demo_leads for all
  using (assigned_to = auth.uid() and exists (select 1 from team_members where id = auth.uid() and role = 'sales'))
  with check (assigned_to = auth.uid() and exists (select 1 from team_members where id = auth.uid() and role = 'sales'));

Ověření: po spuštění anonymní `GET /rest/v1/demo_leads` musí vrátit prázdné pole (ne řádky).

