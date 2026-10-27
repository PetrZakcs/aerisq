# Setup checklist — po dnešních změnách

## 🆕 27. 10. 2026 — kompletní 4 případové studie + 4 veřejná dema + VIP Demo Presenter

Kompletní sada 4 vertikál (všechny mají detailové case studies i interaktivní dema s ochranou know-how a VIP presenter modem pro hovory s klienty):

- **1. Reality & Developer:**
  - `/case-studies/developer` (`case-studies/developer.html`) — detail studie + akviziční kalkulace + dotazník (Calendly).
  - `/demo/developer` (`demo/developer.html`) — interaktivní demo systému s mobilní aplikací `#app`.
- **2. E-commerce & Logistika:**
  - `/case-studies/ecommerce` (`case-studies/ecommerce.html`) — detail studie katalogové AI pipeline, rampy skladu a nulových poplatků.
  - `/demo/ecommerce` (`demo/ecommerce.html`) — interaktivní e-shop panel s mobilním simulátorem kurýra `#mobile`.
- **3. Strojírenství & Zakázková výroba:**
  - `/case-studies/strojirenstvi` (`case-studies/strojirenstvi.html`) — detail studie vytěžování výkresů a cenotvorby do 15 min.
  - `/demo/strojirenstvi` (`demo/strojirenstvi.html`) — interaktivní schvalovací panel technologa a kalkulace řezných časů.
- **4. Hotelnictví & Resorty:**
  - `/case-studies/resort` (`case-studies/resort.html`) — detail studie autonomního resortu (hotelová pošta, dodáky, směny, gastro & pivovar).
  - `/demo/resort` (`demo/resort.html`) — interaktivní recepční a dispečerský pult resortu.

### 🛡️ Ochrana know-how & VIP Presenter mód (`demo/demo-auth.js`)
- Pro veřejné návštěvníky z webu je citlivé jádro (zápisy do ERP Helios, bankovní refundace v Shoptetu, schvalování faktur na stavbě a hotelové kampaně) zamčeno frosted-glass sklem s CTA na nezávazný audit.
- Na hovorech s klienty stačí stisknout zkratku `Shift+A` nebo se přihlásit do `admin.html`, kde je v horním panelu nová záložka **VIP Demo Presenter** s přímými odkazy do plně odemčené produkce.

### Supabase SQL Editor — spustit jednorázově

```sql
alter table case_studies add column if not exists url text;
alter table demo_leads add column if not exists details text;
```

## 🆕 15. 9. 2026 (2) — blog: vlastní URL pro každý článek, Markdown, SEO tagy per článek

Oprava strukturální díry v blogu (viz dnešní "co bys dovedl k dokonalosti" nález):

1. **Každý článek má teď vlastní URL** — `aerisq.tech/blog/<slug>` místo toho, aby všechny články
   žily na jedné `/blog` stránce. Slug se v adminu vyplní automaticky z názvu (jde přepsat ručně).
   Starší články bez slugu se v seznamu dál zobrazují s plným obsahem (ať nic nezmizí), jen nemají
   tlačítko "Číst dál" — přidej jim slug v adminu, jakmile budeš chtít, ať mají taky vlastní stránku.
2. **Markdown se teď skutečně vykresluje** — `## nadpis`, `### podnadpis`, `**tučně**`, `*kurzíva*`,
   `[odkaz](url)` a odrážky přes `- `. Dřív se to zobrazovalo doslova i s hvězdičkami/mřížkami.
3. **Každý článek má vlastní meta title/description** pro sdílení a Google — ne generické "Blog —
   AerisQ" pro všechny.

**Neřešeno teď** (menší, oddělený úkol): `sitemap.xml` je statický soubor, nepřidává nové články
automaticky — jednotlivé články se stejně dají indexovat přes odkaz z `/blog`, ale pro rychlejší
indexaci by šlo přidat řádek do sitemap.xml ručně po publikaci, nebo to časem předělat na dynamicky
generovaný sitemap (Vercel funkce).

### Supabase SQL Editor — spustit jednorázově

alter table blog_posts add column if not exists slug text;
create unique index if not exists blog_posts_slug_key on blog_posts (slug) where slug is not null;

## 🆕 15. 9. 2026 — GBP v ROI kalkulačce + oprava měny u leadů v adminu

Vedlejší nález při přidávání GBP: admin panel zobrazoval `roi_saved_yearly` u leadů VŽDY jako
"Kč/rok", i když číslo bylo ve skutečnosti v EUR (u anglicky mluvících návštěvníků) — oprava přidává
sloupec `roi_currency`, co si formulář sám pošle, a admin ho teď zobrazuje se správným symbolem
(Kč/€/£). ROI kalkulačka na webu má nově u anglické verze přepínač EUR/GBP (libra použita
konzervativní odhad £22/h back-office nákladů vč. odvodů, stejná logika jako u dříve opravené EUR
sazby).

### Supabase SQL Editor — spustit jednorázově

alter table audit_requests add column if not exists roi_currency text default 'CZK';

## 🆕 12. 9. 2026 (12) — rate limiting na veřejných formulářích, bezpečnostní hlavičky, accessibility

Nález z revize "ve standardech STRV": veřejné, nepřihlášené formuláře (žádost o audit, přihláška
na pozici, žádost o přihlašovací odkaz do portálu) neměly žádnou ochranu proti zahlcení kromě
honeypot pole. Přidán sdílený `api/_lib/rateLimit.js` (max 5 pokusů / 10 minut na IP, u portálového
odkazu navíc zvlášť max 3 / 15 minut na konkrétní e-mail — ochrana proti "e-mail bombing" jedné
oběti z více IP). Nad limit endpoint vrátí 429 (u portálového odkazu podle e-mailu tiše `ok:true`
beze skutečného odeslání, aby endpoint dál nikdy neprozrazoval, jestli daný e-mail je klient).
IP se vždy ukládá jen jako hash (sha256), nikdy natvrdo.

Staré záznamy si čistí sám už existující denní cron (denní přehled) — žádná nová Vercel funkce
navíc.

Zároveň doplněny bezpečnostní HTTP hlavičky (`vercel.json`) a základní accessibility (alt texty,
aria-label na tlačítkách jen s ikonou) — viz commit zprávy pro detaily.

### Supabase SQL Editor — spustit jednorázově

create table if not exists rate_limit_hits (
  id uuid primary key default gen_random_uuid(),
  key_hash text not null,
  action text not null,
  created_at timestamptz not null default now()
);
create index if not exists rate_limit_hits_lookup on rate_limit_hits (key_hash, action, created_at);
alter table rate_limit_hits enable row level security;
-- Deliberately no policies -- only ever written/read by server code using the service_role key
-- (which bypasses RLS entirely), never by the anon key directly. RLS is still enabled so a future
-- accidental anon-key query against this table returns nothing instead of leaking hashes.

## 🆕 12. 9. 2026 (11) — stav faktury zjednodušen na zaplaceno/nezaplaceno

Faktura teď má jen dva stavy: **Nezaplaceno** / **Zaplaceno** (dřív Koncept/Odesláno/Zaplaceno).
Schvalovací stavy ("Ke schválení", "Schváleno", "Potřebuje úpravy") zůstávají tam, kam patří — u
Dokumentů, ne u faktur; ty dva systémy byly už předtím oddělené (`docStatus` vs. `invoiceStatus` v
`shared-constants.js`), jen `invoiceStatus` měl navíc zbytečný "Koncept/Odesláno" rozdíl, co se v
praxi nepoužíval. U existující faktury teď jde přepnout stav tlačítkem přímo v adminu (dřív jedině
smazat a založit znovu).

### Supabase SQL Editor — spustit jednorázově (existující faktury)

update invoices set status = 'unpaid' where status in ('draft', 'sent');

alter table invoices alter column status set default 'unpaid';

## 🆕 12. 9. 2026 (10) — chybějící storage buckety `documents` a `cvs`

**Nález:** nahrání faktury v adminu selhávalo s `Bucket not found` — bucket `documents` v Supabase
Storage nikdy fakticky nevznikl (SETUP.md ho popisoval, ale SQL/dashboard krok se nikdy nespustil).
Při té příležitosti jsem si sám ověřil i bucket `cvs` (životopisy z formuláře Kariéra) a zjistil, že
chybí úplně stejně — nahrávání CV bylo od začátku rozbité, jen si toho zatím nikdo nevšiml.

**Oprava:** oba buckety vytvořeny (`documents` privátní, staff-only upload/delete; `cvs` veřejný,
insert-only pro kohokoliv — uchazeč o práci nemá účet). SQL viz níže.

**Bezpečnostní dovětek:** první verze `documents` policy (`with check (bucket_id = 'documents')`)
kontrolovala jen bucket, ne roli volajícího — anon klíč (veřejný, je v index.html) mohl nahrávat do
privátního bucketu. Odhaleno až přímým otestováním anon klíčem přes curl, ne čtením SQL. Opraveno
na `bucket_id = 'documents' and exists (select 1 from team_members where id = auth.uid() and role
in ('admin','editor'))`. Ověřeno curlem: anon upload teď vrací 403 RLS chybu, `cvs` upload dál
funguje veřejně jak má.

### Supabase SQL Editor — spustit jednorázově

insert into storage.buckets (id, name, public) values ('documents', 'documents', false) on conflict (id) do nothing;

update storage.buckets set file_size_limit = 20971520 where id = 'documents';

drop policy if exists staff_upload_documents on storage.objects;
create policy staff_upload_documents on storage.objects for insert
  with check (
    bucket_id = 'documents'
    and exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor'))
  );

drop policy if exists staff_delete_documents on storage.objects;
create policy staff_delete_documents on storage.objects for delete
  using (
    bucket_id = 'documents'
    and exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor'))
  );

insert into storage.buckets (id, name, public) values ('cvs', 'cvs', true) on conflict (id) do nothing;

update storage.buckets set file_size_limit = 8388608, allowed_mime_types = array['application/pdf']
  where id = 'cvs';

drop policy if exists public_upload_cvs on storage.objects;
create policy public_upload_cvs on storage.objects for insert
  with check (bucket_id = 'cvs');

### Poznámka k procesu

Přímé `delete from storage.objects` v SQL editoru je teď v Supabase zablokované
(`storage.protect_delete()` trigger, "Use the Storage API instead") — smazání jednotlivého souboru
(např. testovacího) se dělá přes Dashboard → Storage → daný bucket → smazat, ne přes SQL.

## 🆕 12. 9. 2026 (9) — archivace fakt odřízne přístup, onboarding checklist, error log, GDPR text

**Nález a oprava:** archivace klienta dřív jen skryla řádek z vašeho seznamu — samotné přihlášení
do portálu (magic link i heslo) fungovalo dál, protože RLS politiky pro čtení kontrolovaly jen
"je to jeho účet", ne "je pořád aktivní". Teď archivace přístup do portálu skutečně zavře (čtení i
psaní — psaní už dřív hlídal `getCallerClient()` v kódu, chybělo to jen u čtení). Je to kdykoliv
vratné — stačí klienta znovu aktivovat. Portál navíc rozlišuje "žádný projekt zatím" (normální stav
u nového klienta) od "přístup pozastaven" (jasnější zpráva pro archivovaného klienta, co se i tak
přihlásí).

**Onboarding checklist** — na "mozkové" stránce klienta v adminu teď vidíte na první pohled, co je
u něj hotové (projekt, tým, branding, Fakturoid, pozvánka, první týdenní update) a co ne. Nic
nového v databázi, jen pohled na data, co už máte.

**Error log** — nová tabulka `server_errors`, do které se zapisují pády API endpointů (dřív jen ve
Vercel logách, kam se nikdo nedívá). Vidíte v adminu na záložce Audit log, druhá sekce dole.

**Privacy Policy** — doplnil jsem sekci 4 (kde se data ukládají) o skutečný seznam dnešních
subdodavatelů (Supabase, Resend, Fakturoid, Trello, Google) místo placeholderů. Pořád je tam
upozornění "review with legal counsel before publishing" — nechte to zkontrolovat, než to berete
jako finální.

### Supabase SQL Editor — spustit jednorázově

drop policy if exists client_read_own_self on clients;
create policy client_read_own_self on clients for select
  using (auth_user_id = auth.uid() and status = 'active');

drop policy if exists client_read_own_projects on projects;
create policy client_read_own_projects on projects for select
  using (client_id in (select id from clients where auth_user_id = auth.uid() and status = 'active'));

drop policy if exists client_read_own_milestones on milestones;
create policy client_read_own_milestones on milestones for select
  using (project_id in (select p.id from projects p join clients c on c.id = p.client_id where c.auth_user_id = auth.uid() and c.status = 'active'));

drop policy if exists client_read_own_invoices on invoices;
create policy client_read_own_invoices on invoices for select
  using (project_id in (select p.id from projects p join clients c on c.id = p.client_id where c.auth_user_id = auth.uid() and c.status = 'active'));

drop policy if exists client_read_own_documents on documents;
create policy client_read_own_documents on documents for select
  using (project_id in (select p.id from projects p join clients c on c.id = p.client_id where c.auth_user_id = auth.uid() and c.status = 'active'));

drop policy if exists client_read_own_messages on messages;
create policy client_read_own_messages on messages for select
  using (project_id in (select p.id from projects p join clients c on c.id = p.client_id where c.auth_user_id = auth.uid() and c.status = 'active'));

drop policy if exists client_read_own_project_team on project_team;
create policy client_read_own_project_team on project_team for select
  using (project_id in (select p.id from projects p join clients c on c.id = p.client_id where c.auth_user_id = auth.uid() and c.status = 'active'));

drop policy if exists client_read_own_project_reports on project_reports;
create policy client_read_own_project_reports on project_reports for select
  using (project_id in (select p.id from projects p join clients c on c.id = p.client_id where c.auth_user_id = auth.uid() and c.status = 'active'));

create table if not exists server_errors (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source text not null,
  message text,
  detail jsonb
);
alter table server_errors enable row level security;

drop policy if exists staff_full_access_server_errors on server_errors;
create policy staff_full_access_server_errors on server_errors for select
  using (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

drop policy if exists staff_read_only_server_errors on server_errors;
create policy staff_read_only_server_errors on server_errors for select
  using (exists (select 1 from team_members where id = auth.uid() and role = 'viewer'));

Žádná `insert`/`update`/`delete` politika pro `authenticated` u `server_errors` záměrně neexistuje
— zápisy jdou vždy přes service_role klíč ze serveru, stejně jako u `audit_log`.

### Ověření

`scripts/verify-rls.sql` by mělo ukázat, že `client_read_own_*` politiky teď obsahují `status =
'active'` (zkontrolujte sloupec `qual`, ne jen že politika existuje), a přibude
`staff_full_access_server_errors` + `staff_read_only_server_errors`.

## 🆕 12. 9. 2026 (8) — White-label portál, Loom video v týdenním update, Live Project Pulse

- **White-label** — v adminu u vybraného klienta ("Mozek" sekce) jde nastavit barvu a URL loga.
  Klient pak v portálu vidí svoje barvy na tlačítkách/aktivní záložce a logo vedle "AerisQ" v
  hlavičce. Záměrně **ne** na stavových barvách (schváleno/čeká/faktura po splatnosti, tečky
  časové osy) — ty zůstávají AerisQ zelená/žlutá/červená, ať nesou svůj význam bez ohledu na barvu
  klienta.
- **Loom video** — nepovinné pole u týdenního update, klient ho uvidí jako vložené video přímo v
  kartě "Tento týden".
- **Live Project Pulse** — malý pulzující widget vpravo nahoře u projektu, ukazuje další
  nadcházející milník. Záměrně nepíšu vymyšlené "vše běží podle plánu" — jen reálná data, co už
  sledujeme.

### Supabase SQL Editor — spustit jednorázově

alter table clients add column if not exists brand_color text;
alter table clients add column if not exists logo_url text;
alter table weekly_updates add column if not exists loom_video_url text;

Žádné nové RLS politiky nejsou potřeba — všechny tři sloupce spadají pod existující `select *`
politiky (klient i staff je uvidí tam, kde už dnes vidí zbytek řádku).

## 🆕 12. 9. 2026 (7) — sjednocená kontrola oprávnění + dva ověřovací skripty (bez SQL)

Reakce na externí code review: nejakčnější dva body byly duplicitní bezpečnostní kontrola napříč
soubory a nulová automatizovaná kontrola. Oboje vyřešeno beze změny architektury:

- `getCallerStaff()` (v `api/_lib/portalAuth.js`) je teď jediné místo, které rozhoduje "je volající
  skutečně náš zaměstnanec s danou rolí" — `portal-document-url.js`, `admin-create-user.js` i
  `invite-client.js` používají tuhle jednu implementaci místo tří samostatných.
- `scripts/smoke-test.js` — spustit po každém nasazení: `node scripts/smoke-test.js`. Ověří, že
  klíčové stránky odpovídají a že žádný staff-only endpoint nejde zavolat bez přihlášení.
- `scripts/verify-templates.py` — spustit před každým commitem, co se týká `admin.html`/
  `clients.html`/`portal.html`: `python3 scripts/verify-templates.py`. Ověří balanc
  `<sc-if>`/`<sc-for>` a že jsou soubory-dvojčata pořád bajtově identická.

Žádný build ani testovací framework — obě jsou obyčejný Node/Python skript, ať to sedí k
"no-build" povaze projektu.

## 🆕 12. 9. 2026 (6) — Trello místo monday.com (zdarma), reporty přes Google Docs, viditelnější faktury

Tři věci:

1. **Trello nahradilo monday.com** — stejná funkce (živý "roadmap" v portálu i adminu), jen zdarma.
   `MONDAY_API_TOKEN` už nikde nepoužíváme (soubor `api/_lib/monday.js` zůstal v repozitáři nedotčený,
   ale nic ho nevolá).
2. **Reporty přes Google Docs** — v adminu u projektu (sekce "REPORTY") tlačítko "+ Vytvořit"
   založí nový Google Doc (ze šablony, pokud ji nastavíte, jinak prázdný), automaticky ho nasdílí
   ("kdokoliv s odkazem může komentovat") a odkaz uloží. Klient ho vidí v portálu jako kartu
   "Reporty" s odkazem "Otevřít →".
3. **Faktury viditelnější** — v Documents tabu přibyla kategorie "Faktura" (pro nahrání PDF), a
   sekce pro ruční záznam faktury (částka/splatnost) v detailu projektu je teď orámovaná a
   nadepsaná, ne schovaná v obyčejném řádku.

### Supabase SQL Editor — spustit jednorázově

alter table projects rename column monday_board_id to trello_board_id;

create table if not exists project_reports (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  title text not null,
  google_doc_id text not null,
  google_doc_url text not null,
  created_by uuid references team_members(id),
  created_at timestamptz not null default now()
);
alter table project_reports enable row level security;

drop policy if exists staff_full_access_project_reports on project_reports;
create policy staff_full_access_project_reports on project_reports for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')))
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

drop policy if exists client_read_own_project_reports on project_reports;
create policy client_read_own_project_reports on project_reports for select
  using (project_id in (select p.id from projects p join clients c on c.id = p.client_id where c.auth_user_id = auth.uid()));

drop policy if exists staff_read_only_project_reports on project_reports;
create policy staff_read_only_project_reports on project_reports for select
  using (exists (select 1 from team_members where id = auth.uid() and role = 'viewer'));

### Vercel — Trello (2 nové proměnné)

1. Otevřete https://trello.com/power-ups/admin (přihlášeni jako vy) — nebo jednodušeji
   https://trello.com/app-key — zkopírujte pole **Key**.
2. Na téže stránce je odkaz **"Token"** (nebo "manually generate a Token") — klikněte, odsouhlaste
   přístup, zkopírujte vygenerovaný **Token**.
3. Vercel → Environment Variables:
   - `TRELLO_API_KEY` = ten Key
   - `TRELLO_API_TOKEN` = ten Token
4. U každého projektu v adminu pak do pole "TRELLO BOARD ID" vložte ID z URL nástěnky —
   `trello.com/b/`**`TOTO`**`/nazev-nastenky`.

### Vercel — Google Docs (service account, 10 minut jednorázově)

1. https://console.cloud.google.com → vyberte/založte projekt.
2. **APIs & Services → Library** → najděte a zapněte **Google Docs API** a **Google Drive API**
   (zvlášť, obě).
3. **APIs & Services → Credentials → Create Credentials → Service Account** — pojmenujte
   (např. "aerisq-reports"), Create and Continue → Done (role nejsou potřeba).
4. Klikněte na nově vzniklý service account → záložka **Keys → Add Key → Create new key → JSON** —
   stáhne se soubor.
5. Otevřete stažený JSON soubor, najdete v něm:
   - `"client_email"` → Vercel env `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `"private_key"` → Vercel env `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` — vložte **celou hodnotu
     přesně tak, jak je** (včetně `-----BEGIN PRIVATE KEY-----`, `\n` a `-----END PRIVATE KEY-----`).
6. **Volitelné**, ale doporučené: vytvořte si v Google Docs šablonu reportu (logo, styl, nadpisy),
   sdílejte ji s e-mailem service accountu (z `client_email` výše) jako **Editor**, zkopírujte její
   ID z URL (`docs.google.com/document/d/`**`TOTO`**`/edit`) → Vercel env `GOOGLE_DOC_TEMPLATE_ID`.
   Bez tohohle kroku se každý nový report založí jako prázdný dokument.
7. Redeploy po přidání proměnných.

### Ověření

`scripts/verify-rls.sql` by mělo ukázat `staff_full_access_project_reports`,
`client_read_own_project_reports` a `staff_read_only_project_reports`.

## 🆕 12. 9. 2026 (5) — heslo jako záložní přihlášení pro klienty (bez SQL)

Když magic-link e-mail nedorazí (SMTP problém, rate limit...), klient dřív neměl žádnou jinou
cestu dovnitř. Teď:

- **V adminu** u karty klienta je odkaz "Nastavit heslo (když nejde e-mail)" — rozbalí pole na
  heslo, po uložení může klient rovnou použít přihlášení heslem. Funguje i pro klienta, co ještě
  nemá vůbec založený portálový účet (založí ho zároveň).
- **V portálu** na přihlašovací obrazovce je odkaz "Mám heslo — přihlásit se jím", přepne na
  klasický formulář e-mail + heslo.
- **V "Můj účet"** si klient může heslo sám nastavit/změnit (jakmile se jednou dostane dovnitř,
  ať už odkazem nebo heslem od vás).

Magic-link zůstává výchozí a doporučenou cestou — heslo je jen záložní plán, ne náhrada. Žádná SQL
migrace není potřeba — jde čistě o Supabase Auth (klient může mít heslo i OTP schopnost současně,
nejsou vzájemně vylučující).

## 🆕 12. 9. 2026 (4) — viewer read-only UI, volitelné 2FA, client health odznaky, leady jako přehled podle stavu

Žádné nové SQL — vše čistě v kódu, nasazeno rovnou.

- **Viewer** teď v UI nevidí aktivní tlačítka/pole mimo "Můj účet" (dřív fungovala jen RLS, tlačítka
  ale vypadala klikatelně a při kliknutí jen tiše selhala).
- **2FA (TOTP)** — dobrovolné zapnutí v "Můj účet" (QR kód, Google Authenticator/Authy). Nikde nic
  2FA nevyžaduje ani nevynucuje — vědomě, viz Fáze 1 plánu z 11. 9.
- **Client health odznaky** na kartě klienta: 💸 faktura po splatnosti, 🕸 bez kontaktu 30+ dní.
- **Leady**: nad detailním seznamem přibyl přehled podle stavu (5 sloupců) s zjednodušenými
  kartičkami — přesun mezi sloupci přes stejný `<select>`, co je i v detailu.

## 🆕 12. 9. 2026 (3) — trvalé přihlášení klienta, "Můj účet" pro všechny role, bohatší e-maily

**Klient se už nemusí pokaždé přihlašovat přes nový odkaz z mailu.** Portál dřív ukládal jen
`access_token` (platnost ~1 hodina) — po vypršení nezbylo než čekat na další magic link. Teď se
ukládá i `refresh_token` a session se automaticky obnovuje na pozadí (stejný mechanismus, co dnes
používá admin.html) — přihlášení tak vydrží, dokud se klient sám neodhlásí.

**"Můj účet"** — nová sekce pro úplně všechny role:
- Staff (admin/editor/viewer/obchodník): jméno, telefon, změna hesla — nová záložka "Můj účet" v
  plném adminu, kompaktní verze i v úzkém pohledu pro obchodníky.
- Klient: jméno, telefon (bez hesla — přihlášení je pořád jen přes magic link) — tlačítko "Můj
  účet" v horní liště portálu.

Jméno/telefon jde přes nový `POST /api/portal-document-url?kind=update-my-profile` — píše
výhradně do **vlastního** řádku volajícího a jen do těch dvou sloupců (nikdy `role`, `email` atd.),
ať je to staff nebo klient. Změna hesla jde přímo na Supabase Auth (`PUT /auth/v1/user` s vlastním
tokenem) — Supabase sám zaručuje, že tímhle způsobem lze měnit jen svoje vlastní heslo.

**Bohatší e-maily** — notifikace o zprávě/faktuře/dokumentu/milníku/týdenním update teď v těle
mailu obsahují skutečný obsah (text zprávy, částku faktury, shrnutí týdne...), ne jen obecné "něco
se změnilo". Denní přehled navíc hlásí i projekty, kde týdenní update chybí 7+ dní.

**Audit log** teď zaznamenává i přidání/odebrání člověka z týmu projektu a založení/smazání
týdenního update (dřív jen mazání leadů/klientů/projektů/faktur/dokumentů).

**Ochrana nahrávání fotek** — bucket `team-photos` má teď server-side limit (3 MB, jen obrázkové
formáty) vynucený přímo Supabase Storage, ne jen našim kódem v prohlížeči (ten se dá obejít).

### Supabase SQL Editor — spustit jednorázově

alter table team_members add column if not exists phone text;
alter table clients add column if not exists phone text;

update storage.buckets set file_size_limit = 3145728, allowed_mime_types = array['image/png','image/jpeg','image/webp','image/gif']
  where id = 'team-photos';

Žádné nové RLS politiky nejsou potřeba — `phone` spadá pod existující `select *`-styl politiky
(self_read_team_members, client_read_own_self), zápis jde vždy přes výše popsaný endpoint.

## 🆕 12. 9. 2026 (1) — KRITICKÉ: opravena díra umožňující cizímu účtu založit si admin přístup

Při dnešní kontrole práv jsem našel vážnou chybu: **`api/admin-create-user.js` a
`api/invite-client.js` kontrolovaly jen "je to platně přihlášený Supabase účet"**, ne "je to
skutečně náš zaměstnanec". Prakticky to znamenalo, že kdokoliv s platným přihlášením — klidně i
přihlášený klient v portálu — mohl zavolat `/api/admin-create-user` přímo (ne přes tlačítko v
adminu, ale jako syrový HTTP požadavek) a **založit si vlastní účet s rolí `admin`**, tedy plný
přístup ke všem datům. Stejná chyba byla i u čtyř "staff" větví v `api/portal-document-url.js`
(signed URL k libovolnému dokumentu, cizí faktury, cizí monday.com progres, notifikace/audit log) —
tam šlo číst cizí data, ne rovnou přebrat účet, ale pořád to byl obchvat RLS.

**Opraveno beze zbytku** — kód je už nasazený (viz commit), žádná databázová migrace není potřeba,
je to čistě aplikační oprava:
- `admin-create-user.js` — teď smí zakládat nové účty jen role `admin`.
- `invite-client.js` — teď jen role `admin`/`editor`.
- `portal-document-url.js` — všechny "staff" větve teď ověřují skutečnou roli v `team_members`
  (`admin`/`editor`), ne jen platné přihlášení.

**Doporučení**: pokud jste za dnešek/včerejšek s někým sdílel přístupový token nebo testoval
cokoliv přes cizí prohlížeč/zařízení, dnešní commit to uzavírá, ale nemám žádný způsob, jak zjistit
zpětně, jestli tuhle díru někdo skutečně využil — v `audit_log` bohužel nejsou zaznamenané pokusy o
neautorizovaný přístup, jen úspěšné akce. Pokud chcete jistotu, doporučuju zkontrolovat
`team_members` v Supabase (Table Editor), jestli tam není nějaký `role='admin'` řádek, který jste
sám nezaložil.

## 🆕 12. 9. 2026 (2) — role `viewer` dostala skutečné (read-only) oprávnění

`viewer` role dosud v RLS politikách nebyla zmíněná vůbec — `staff_full_access_*` politiky
kontrolují `role in ('admin','editor')`, takže "Viewer (Pouze čtení)" účet po přihlášení viděl
prázdný admin panel na každé záložce. Teď má vlastní read-only politiku na stejných tabulkách.

### Supabase SQL Editor — spustit jednorázově

drop policy if exists staff_read_only_audit_requests on audit_requests;
create policy staff_read_only_audit_requests on audit_requests for select
  using (exists (select 1 from team_members where id = auth.uid() and role = 'viewer'));

drop policy if exists staff_read_only_applications on applications;
create policy staff_read_only_applications on applications for select
  using (exists (select 1 from team_members where id = auth.uid() and role = 'viewer'));

drop policy if exists staff_read_only_newsletter_subscribers on newsletter_subscribers;
create policy staff_read_only_newsletter_subscribers on newsletter_subscribers for select
  using (exists (select 1 from team_members where id = auth.uid() and role = 'viewer'));

drop policy if exists staff_read_only_bookings on bookings;
create policy staff_read_only_bookings on bookings for select
  using (exists (select 1 from team_members where id = auth.uid() and role = 'viewer'));

drop policy if exists staff_read_only_clients on clients;
create policy staff_read_only_clients on clients for select
  using (exists (select 1 from team_members where id = auth.uid() and role = 'viewer'));

drop policy if exists staff_read_only_projects on projects;
create policy staff_read_only_projects on projects for select
  using (exists (select 1 from team_members where id = auth.uid() and role = 'viewer'));

drop policy if exists staff_read_only_milestones on milestones;
create policy staff_read_only_milestones on milestones for select
  using (exists (select 1 from team_members where id = auth.uid() and role = 'viewer'));

drop policy if exists staff_read_only_invoices on invoices;
create policy staff_read_only_invoices on invoices for select
  using (exists (select 1 from team_members where id = auth.uid() and role = 'viewer'));

drop policy if exists staff_read_only_documents on documents;
create policy staff_read_only_documents on documents for select
  using (exists (select 1 from team_members where id = auth.uid() and role = 'viewer'));

drop policy if exists staff_read_only_messages on messages;
create policy staff_read_only_messages on messages for select
  using (exists (select 1 from team_members where id = auth.uid() and role = 'viewer'));

drop policy if exists staff_read_only_site_settings on site_settings;
create policy staff_read_only_site_settings on site_settings for select
  using (exists (select 1 from team_members where id = auth.uid() and role = 'viewer'));

drop policy if exists staff_read_only_rep_rewards on rep_rewards;
create policy staff_read_only_rep_rewards on rep_rewards for select
  using (exists (select 1 from team_members where id = auth.uid() and role = 'viewer'));

drop policy if exists staff_read_only_project_team on project_team;
create policy staff_read_only_project_team on project_team for select
  using (exists (select 1 from team_members where id = auth.uid() and role = 'viewer'));

drop policy if exists staff_read_only_weekly_updates on weekly_updates;
create policy staff_read_only_weekly_updates on weekly_updates for select
  using (exists (select 1 from team_members where id = auth.uid() and role = 'viewer'));

A `audit_log` (má dnes jen jednu select politiku pro admin/editor — rozšířit o viewer):

drop policy if exists staff_full_access_audit_log on audit_log;
create policy staff_full_access_audit_log on audit_log for select
  using (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor','viewer')));

**Poznámka k `weekly_updates`:** viewer touhle politikou uvidí i `internal_todo` — to je v pořádku,
je to pořád jen váš zaměstnanec (i když s nižším oprávněním), ne klient. Bezpečnostní hranice z
Fáze 3 (žádná RLS politika pro klienty) zůstává nedotčená.

**Známé omezení, co jsem teď nedodělal:** tlačítka Smazat/Přidat/Uložit se viewerovi v UI pořád
zobrazují (jen mu při kliknutí RLS write zamítne a ukáže se chybová hláška) — plné schování
tlačítek podle role v celém adminu je vizuální dolaďování navíc, řekněte, jestli to chcete taky.

### Ověření

`scripts/verify-rls.sql` — přidejte `staff_read_only_%` do hledaného vzoru, nebo spusťte ručně:
`select tablename, policyname from pg_policies where policyname like 'staff_read_only_%';`

## 🆕 11. 9. 2026 (11) — denní e-mailový přehled ("co potřebuje pozornost")

Jednou denně (Vercel Cron, `vercel.json` → `crons`) přijde na váš e-mail souhrn: kolik projektů
čeká na vaši odpověď, kolik faktur je po splatnosti, kolik leadů je 5+ dní beze změny. Pokud není
co hlásit, mail se vůbec nepošle (žádný prázdný šum). Čas spuštění je 7:00 UTC (≈ 9:00 SEČ/SELČ),
s přesností ±59 minut (Hobby plán).

### Vercel — dvě nové environment variables

| Klíč | Hodnota | Poznámka |
|---|---|---|
| `CRON_SECRET` | náhodný řetězec 16+ znaků | Vercel ho sám posílá jako `Authorization: Bearer <hodnota>` při spuštění cronu — endpoint bez shody odmítne cokoliv jiného. Vygenerujte třeba přes 1Password/`openssl rand -hex 16`. |
| `ADMIN_EMAIL` | váš e-mail | Volitelné — bez něj se použije e-mail prvního `role='admin'` řádku v `team_members`. |

Po přidání proměnných je potřeba **redeploy** (Deployments → poslední nasazení → Redeploy).

### Ověření

V Supabase SQL Editoru zkontrolujte, že tabulky `messages`, `invoices`, `audit_requests` mají
alespoň nějaká data, pak si endpoint vyzkoušejte ručně: `curl -H "Authorization: Bearer <CRON_SECRET>" https://aerisq.tech/api/portal-document-url?kind=daily-digest` — mělo by vrátit `{"ok":true,...}` a
pokud je co hlásit, dorazí e-mail. Bez správné hlavičky endpoint vrátí 401 — to je záměr, cron je
jediný, kdo ho smí spustit.

## 🆕 11. 9. 2026 (10) — vizuální roadmapa, týdenní update (shrnutí + úkoly + call), "co je na nás"

V detailu projektu v adminu jde teď zapsat týdenní update — shrnutí týdne, co je na klientovi, co
je na nás (interní). Klient v portálu vidí jen první dva (shrnutí + "na vás") jako kartu "Tento
týden" spolu s tlačítkem "Domluvit call" (vede na stejný Calendly odkaz co web). Nahoře v adminu na
záložce Clients & Projects je navíc souhrn "Co je na nás tento týden" napříč všemi projekty. Milníky
v portálu jsou teď vizuální timeline (zelená = hotovo, žlutá pulzující = aktuální ~2 týdny, šedá =
plánované) místo plochého seznamu — čistě vizuální změna, žádná nová data.

**Bezpečnostní detail:** `internal_todo` (interní poznámky pro tým) klient nikdy nevidí — ne jen
proto, že to UI neukazuje, ale protože pro `weekly_updates` **neexistuje žádná RLS politika pro
klienty vůbec**. Klient k datům přistupuje výhradně přes nový endpoint
`GET /api/portal-document-url?kind=weekly-update`, který natvrdo vybírá jen 3 sloupce
(`week_start, summary, client_todo`) — `internal_todo` se přes tenhle endpoint nedá získat, ani
kdyby si klient endpoint zavolal ručně se svým tokenem.

### Supabase SQL Editor — spustit jednorázově

create table if not exists weekly_updates (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  week_start date not null,
  summary text,
  client_todo text,
  internal_todo text,
  created_by uuid references team_members(id),
  created_at timestamptz not null default now()
);
alter table weekly_updates enable row level security;

drop policy if exists staff_full_access_weekly_updates on weekly_updates;
create policy staff_full_access_weekly_updates on weekly_updates for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')))
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

### Ověření

Spusťte `scripts/verify-rls.sql` — mělo by přibýt jen `staff_full_access_weekly_updates`. Žádný
`client_read_own_weekly_updates` řádek tam být nemá — to je záměr, viz bezpečnostní detail výše.

## 🆕 11. 9. 2026 (9) — tým na projektu (fotky + role) a uvítací obrazovka pro klienta

U každého projektu jde teď v adminu (Clients & Projects → rozklikněte projekt → "Tým na
projektu") přidat kdokoliv, kdo se na něm podílí — jméno, role (volný text, takže klidně "Product
Manager", "Developer", cokoliv), volitelně fotka. Klient to uvidí jako kartu "Váš tým" v portálu,
a při úplně prvním přihlášení (jednou za prohlížeč) i na uvítací obrazovce spolu s vysvětlením fází
projektu.

### Supabase SQL Editor — spustit jednorázově

create table if not exists project_team (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  name text not null,
  role_label text not null,
  photo_path text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
alter table project_team enable row level security;

drop policy if exists staff_full_access_project_team on project_team;
create policy staff_full_access_project_team on project_team for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')))
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

drop policy if exists client_read_own_project_team on project_team;
create policy client_read_own_project_team on project_team for select
  using (project_id in (select p.id from projects p join clients c on c.id = p.client_id where c.auth_user_id = auth.uid()));

insert into storage.buckets (id, name, public) values ('team-photos', 'team-photos', true) on conflict (id) do nothing;

drop policy if exists staff_upload_team_photos on storage.objects;
create policy staff_upload_team_photos on storage.objects for insert
  with check (bucket_id = 'team-photos' and exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

drop policy if exists staff_delete_team_photos on storage.objects;
create policy staff_delete_team_photos on storage.objects for delete
  using (bucket_id = 'team-photos' and exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

drop policy if exists public_read_team_photos on storage.objects;
create policy public_read_team_photos on storage.objects for select
  using (bucket_id = 'team-photos');

Bucket je **veřejný** (na rozdíl od `documents`) — jde jen o jméno, roli a fotku, nic citlivého, a
díky tomu se dá zobrazit rovnou přes `<img src>` bez podepisování URL. Nahrávat/mazat smí jen
staff (admin/editor), číst kdokoliv se zná URL — což je v pořádku, jsou to jen headshoty.

### Ověření

Spusťte `scripts/verify-rls.sql` — mělo by přibýt `staff_full_access_project_team` a
`client_read_own_project_team`.

## 🆕 11. 9. 2026 (8) — audit log, RLS ověřovací skript, sdílené popisky, staging workflow

Bezpečnostní/údržbový balík, žádná nová klientská funkce:

**Audit log.** Nová tabulka `audit_log` zaznamenává citlivé akce — mazání leadu/přihlášky/klienta/
projektu/faktury/dokumentu, přidání faktury, a klientem nastavený stav dokumentu. Vidíte to v
adminu na nové záložce **Audit log** (jen admin/editor — RLS, ne jen UI). Zápisy jdou přes server
(`api/_lib/auditLog.js`), nikdy přímo z prohlížeče, takže je nejde obejít.

**RLS ověřovací skript.** Dnešní ruční kontrolní SQL dotaz je teď trvale v repozitáři jako
`scripts/verify-rls.sql` — spusťte ho v Supabase SQL Editoru po každé migraci, co se týká RLS
(nová tabulka, nová role, nový sloupec). Druhá část skriptu navíc kontroluje, že má RLS **vůbec
zapnuté** každá tabulka — přesně tenhle typ mezery byl příčinou dřívějšího `team_members` bugu.

**Sdílené popisky.** Nový `shared-constants.js` (načtený `<script src>` v `admin.html`,
`clients.html`, `portal.html`) — texty jako "Ke schválení"/"Schváleno" nebo "Nabídka"/"Smlouva" teď
existují jen na jednom místě. Mimochodem tím opravilo skutečnou drobnou nesrovnalost — admin dřív
zobrazoval "Obecný dokument", klientský portál jen "Dokument", pro tu samou kategorii.

**Staging workflow (proces, ne kód).** Od teď nasazuju nové změny nejdřív na tuhle branch (Vercel
už automaticky vytváří preview URL nezávisle na `aerisq.tech`), ověřím tam, a teprve pak to jde na
produkční doménu. Dnešní půlhodinový lov `redirect_to` bugu byl přesně ten typ chyby, co by tenhle
krok odhalil za minutu, ne za hodinu.

### Supabase SQL Editor — spustit jednorázově

create table if not exists audit_log (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  actor_id uuid,
  actor_type text not null check (actor_type in ('staff','client')),
  action text not null,
  table_name text not null,
  record_id text,
  detail jsonb
);
alter table audit_log enable row level security;

drop policy if exists staff_full_access_audit_log on audit_log;
create policy staff_full_access_audit_log on audit_log for select
  using (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

Žádná `insert`/`update`/`delete` politika pro `authenticated` záměrně neexistuje — zápisy jdou vždy
přes service_role klíč ze serveru (`api/_lib/auditLog.js`), nikdy přímo z prohlížeče, takže je
nejde obejít ani si audit log sám smazat.

### Ověření

Spusťte `scripts/verify-rls.sql` a zkontrolujte, že se `staff_full_access_audit_log` objevila.

## 🆕 11. 9. 2026 (7) — klient může schvalovat dokumenty, dotazovat se na faktury

Klient v portálu u každého dokumentu nastaví stav (*Ke schválení / Schváleno / Potřebuje úpravy*)
a napíše poznámku — vy to uvidíte jako barevný štítek + poznámku v adminu na záložce Documents, a
pokud máte nastavený `SLACK_WEBHOOK_URL`, přijde i ping do Slacku. Stav faktur klient **neupravuje
přímo** (zůstává autoritativní — živá data z Fakturoidu nebo ručně zadaná ve vás) — místo toho má
u každé faktury tlačítko „❓ Dotaz", co jen přednastaví zprávu v existujícím vlákně zpráv (žádný
nový mechanismus, znovupoužívá `portal-send-message.js` a tedy i Slack notifikaci, co už existuje).

### Supabase SQL Editor — spustit jednorázově

alter table documents add column if not exists status text not null default 'pending_review'
  check (status in ('pending_review','approved','changes_requested'));
alter table documents add column if not exists client_note text;

Žádné nové RLS politiky nejsou potřeba — zápis jde přes `/api/portal-document-url?kind=set-document-status`
(service-role, ověřuje vlastnictví projektu na serveru), ne přímý PATCH z portálu, takže klient
nemůže sáhnout na žádný jiný sloupec dokumentu (title, category, storage_path zůstávají jen vaše).

## 🆕 11. 9. 2026 (6) — notifikace: e-mail klientovi při nové zprávě/faktuře/dokumentu/milníku, „čeká na odpověď" v adminu

Dvě věci:

1. **Klient dostane e-mail**, kdykoliv mu tým přidá zprávu, fakturu, dokument nebo milník — posílá
   se přes Resend (stejný klíč jako u magic-linku, ale Resend teď voláme přímo z vlastního API, ne
   přes Supabase SMTP). Odkaz v mailu vede na `/clients`.
2. **V adminu se objeví žlutý odznak** „💬 čeká na odpověď" u klienta i u konkrétního projektu,
   kdykoliv poslední zprávu v tom vlákně napsal klient a tým na ni ještě neodpověděl — plus počet
   v záhlaví záložky „Clients & Projects". Žádná nová tabulka, počítá se to jen z existujících zpráv.

### Vercel — jedna nová environment variable

Bez tohohle se e-maily o změnách tiše neodešlou (žádná chyba se neukáže, jen se nic nestane —
`sendEmail()` v `api/_lib/resend.js` to schválně nechává být best-effort, ať se kvůli chybějícímu
klíči nerozbije samotné přidání faktury/zprávy).

| Klíč | Hodnota | Poznámka |
|---|---|---|
| `RESEND_API_KEY` | (stejný klíč, co jste zadal do Supabase SMTP Settings) | Settings → Environment Variables → Add. Po uložení je potřeba **redeploy** (Deployments → poslední nasazení → Redeploy), jinak se nová hodnota do běžících funkcí nepropíše. |

### Co dělá nový endpoint

`POST /api/portal-document-url?kind=notify-client` (jen pro přihlášené staff) — body
`{ projectId, event }`, kde `event` je `message` / `invoice` / `document` / `milestone`. Volá se
automaticky z `admin.html` po úspěšném přidání zprávy/faktury/dokumentu/milníku (fire-and-forget,
nic neblokuje a chybu neukazuje adminovi — write do Supabase už proběhl, e-mail je jen navíc).

## 🆕 11. 9. 2026 (5) — poznámky k obchodníkům, objem zakázek, a „mozek" klientské stránky

Tři rozšíření na dnešní práci:

- **Obchodníci** (admin): karta obchodníka teď ukazuje **objem zakázek** (počítá se automaticky ze
  skutečných faktur jeho klientů, ne ručně zadávaná částka — nemůže se to rozejít s realitou) a má
  pole na **volné poznámky k obchodníkovi**.
- **Detail klienta** (admin, po rozkliknutí — viz předchozí commit): nové pole **„Spolupráce od"**
  (datum) a **„Historie a poznámky"** (volný text pro vás/kolegy, odděleně od zpráv, co vidí i
  klient v portálu).
- **Živý roadmap z monday.com přímo v adminu**, ne jen v klientském portálu — pokud má projekt
  vyplněné Board ID, uvidíte stejná živá data i tady.

### Supabase SQL Editor — spustit jednorázově

```sql
alter table clients add column if not exists collaboration_start_date date;
alter table clients add column if not exists notes text;
alter table team_members add column if not exists notes text;
```

Bezpečné spustit i opakovaně. Žádná nová RLS politika není potřeba — nové sloupce spadají pod
existující politiky na `clients`/`team_members`.

## 🆕 11. 9. 2026 (4) — opraveno: nový obchodník vznikne v Supabase, ale není vidět v adminu

Chyběl mi kus RLS na `team_members` — přidal jsem politiku „vidím sám sebe" (`self_read_team_members`),
ale nikdy politiku „admin/editor vidí všechny", na rozdíl od ostatních tabulek. Řádek v Supabase
vznikne správně, ale admin si ho nesmí přečíst zpátky.

Tahle politika je na `team_members` citlivější než na ostatních tabulkách — kontrola role vyžaduje
dotaz do stejné tabulky `team_members`, což by při naivním zápisu (stejný vzor jako všude jinde)
mohlo skončit chybou „infinite recursion detected in policy". Řeší se to `security definer` funkcí,
která běží s vyššími právy a RLS uvnitř sebe obchází:

```sql
create or replace function is_staff()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from team_members where id = auth.uid() and role in ('admin', 'editor')
  );
$$;

drop policy if exists staff_full_access_team_members on team_members;
create policy staff_full_access_team_members on team_members for all
  using (is_staff())
  with check (is_staff());
```

**Ověření:** po spuštění obnovte (F5) admin a zkontrolujte Team & Permissions — nově vytvořený
obchodník by se teď měl objevit v seznamu.

## 🆕 11. 9. 2026 (3) — role „Obchodník" v adminu (vlastní leady/klienti/odměny)

Nová role `sales` v Team & Permissions. Kdo se pod ní přihlásí, uvidí místo plného adminu jen svoje
leady, svoje klienty (s možností přidat vlastní) a svoje odměny — žádné jiné záložky. Admin/editor
navíc dostávají novou záložku **Obchodníci** (přiřazování, zápis odměn, přehled po jednotlivci i
souhrnně). Kód je hotový a nasazený, ale **bez SQL kroku níže role `sales` nefunguje bezpečně** —
bez přepsaných RLS politik by obchodník sice v UI viděl jen svoje, ale přes syrové REST volání se
stejným tokenem by pořád dosáhl na data všech klientů.

### 0. Pokud „Vytvořit účet uživatele" s rolí Obchodník nic neudělá

`team_members.role` má skoro jistě `CHECK` omezení povolující jen `admin`/`editor`/`viewer` (typické
pro sloupec vytvořený přes Supabase Table Editor s předvyplněnými hodnotami) — nová role `sales` by
ho porušila. Spusťte nejdřív tohle (dynamicky najde a nahradí existující omezení, ať nemusíte znát
jeho přesný název):

```sql
do $$
declare
  r record;
begin
  for r in
    select c.conname
    from pg_constraint c
    join pg_class t on t.oid = c.conrelid
    where t.relname = 'team_members'
      and c.contype = 'c'
      and pg_get_constraintdef(c.oid) ilike '%role%'
  loop
    execute format('alter table team_members drop constraint %I', r.conname);
  end loop;
end $$;

alter table team_members add constraint team_members_role_check
  check (role in ('admin', 'editor', 'viewer', 'sales'));
```

### Supabase SQL Editor — spustit jednorázově

**Důležité:** psal jsem jen politiky, které jsem sám v téhle session zaváděl (seznam níže). Pokud
existují další `staff_full_access_*`-styl politiky mimo tenhle seznam (typicky na `blog_posts`,
`case_studies`, `job_roles`, nebo existující politika na `team_members`, kterou jsem nepsal já),
potřebují stejný upgrade na `role in ('admin','editor')` — zkontrolujte prosím ověřovacím dotazem
na konci a případné další mi pošlete, doplním.

```sql
-- === Nové sloupce a tabulka ===
alter table audit_requests add column if not exists assigned_to uuid references team_members(id);
alter table clients add column if not exists assigned_to uuid references team_members(id);

create table if not exists rep_rewards (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  team_member_id uuid not null references team_members(id) on delete cascade,
  amount numeric not null,
  currency text not null default 'CZK',
  note text
);
alter table rep_rewards enable row level security;

-- === team_members: obchodník musí vidět aspoň svůj vlastní řádek (jinak nejde poznat, kdo je
-- přihlášený — viz loadAll v admin.html) ===
drop policy if exists self_read_team_members on team_members;
create policy self_read_team_members on team_members for select
  using (id = auth.uid());

-- === Zpřísnění existujících staff_full_access_* politik na admin/editor (ne libovolný
-- team_members řádek) — bezpečné spustit i opakovaně ===
drop policy if exists staff_full_access_audit_requests on audit_requests;
create policy staff_full_access_audit_requests on audit_requests for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')))
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

drop policy if exists staff_full_access_applications on applications;
create policy staff_full_access_applications on applications for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')))
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

drop policy if exists staff_full_access_newsletter_subscribers on newsletter_subscribers;
create policy staff_full_access_newsletter_subscribers on newsletter_subscribers for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')))
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

drop policy if exists staff_full_access_bookings on bookings;
create policy staff_full_access_bookings on bookings for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')))
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

drop policy if exists staff_full_access_clients on clients;
create policy staff_full_access_clients on clients for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')))
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

drop policy if exists staff_full_access_projects on projects;
create policy staff_full_access_projects on projects for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')))
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

drop policy if exists staff_full_access_milestones on milestones;
create policy staff_full_access_milestones on milestones for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')))
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

drop policy if exists staff_full_access_invoices on invoices;
create policy staff_full_access_invoices on invoices for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')))
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

drop policy if exists staff_full_access_documents on documents;
create policy staff_full_access_documents on documents for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')))
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

drop policy if exists staff_full_access_messages on messages;
create policy staff_full_access_messages on messages for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')))
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

drop policy if exists staff_full_access_site_settings on site_settings;
create policy staff_full_access_site_settings on site_settings for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')))
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

drop policy if exists staff_full_access_rep_rewards on rep_rewards;
create policy staff_full_access_rep_rewards on rep_rewards for all
  using (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')))
  with check (exists (select 1 from team_members where id = auth.uid() and role in ('admin','editor')));

-- === Nové, řádkově omezené politiky pro roli sales ===
drop policy if exists sales_own_leads on audit_requests;
create policy sales_own_leads on audit_requests for all
  using (assigned_to = auth.uid() and exists (select 1 from team_members where id = auth.uid() and role = 'sales'))
  with check (assigned_to = auth.uid() and exists (select 1 from team_members where id = auth.uid() and role = 'sales'));

drop policy if exists sales_own_clients on clients;
create policy sales_own_clients on clients for all
  using (assigned_to = auth.uid() and exists (select 1 from team_members where id = auth.uid() and role = 'sales'))
  with check (assigned_to = auth.uid() and exists (select 1 from team_members where id = auth.uid() and role = 'sales'));

drop policy if exists sales_own_rewards on rep_rewards;
create policy sales_own_rewards on rep_rewards for select
  using (team_member_id = auth.uid());
-- rep_rewards insert/update/delete zůstává jen pro admin/editor (staff_full_access_rep_rewards výše)
-- — obchodník si nemůže sám zapsat vlastní odměnu.
```

### Ověření

```sql
select tablename, policyname from pg_policies
where policyname like 'staff_full_access_%' or policyname like 'sales_%' or policyname like 'self_read_%'
order by tablename, policyname;
```

Zkontrolujte, že tenhle výpis sedí s tím, co je výše, a že žádná jiná `staff_full_access_*`-styl
politika (na tabulce, kterou jsem výše nezmínil) nezůstala se starou, širší podmínkou.

**Manuální test:** založte testovacího `team_members` s `role='sales'` (Team & Permissions →
vytvořit uživatele → role „Obchodník"), přihlaste se jako on → mělo by se objevit jen „Moje leady /
Moji klienti / Moje odměny", žádný tab bar. Přidejte si vlastní testovací lead — měl by se rovnou
objevit s vaším jménem jako obchodníkem. Jako admin pak ověřte, že se stejný lead objeví v
Leads i v novém výběru „Obchodník" u záložky Obchodníci.

## 🆕 11. 9. 2026 (2) — živá data v portálu: Fakturoid (faktury) a monday.com (pokrok)

Portál teď umí zobrazit klientovi živé faktury z Fakturoidu a živý pokrok z monday.com — kód je
hotový a nasazený, ale **bez kroků níže se nic nezobrazí** (žádná chyba, sekce se v portálu prostě
nezobrazí, dokud pro daného klienta/projekt nebude nastavené párování).

### 1. Supabase SQL Editor — spustit jednorázově

```sql
alter table clients add column if not exists fakturoid_subject_id integer;
alter table projects add column if not exists monday_board_id text;
```

Bezpečné spustit i opakovaně. Žádná nová RLS politika není potřeba — oba sloupce spadají pod
stávající `staff_full_access_*`/`client_read_own_*` politiky na `clients`/`projects`.

### 2. Vercel — nové environment variables

| Klíč | Kde ho vzít | Poznámka |
|---|---|---|
| `FAKTUROID_SLUG` | Vaše přihlašovací URL do Fakturoidu — `https://app.fakturoid.cz/<slug>/...` | Např. pro `app.fakturoid.cz/aerisq/...` je slug `aerisq`. |
| `FAKTUROID_CLIENT_ID` | Fakturoid → Nastavení → Uživatelský účet → OAuth aplikace (Client Credentials Flow) | Založte novou OAuth aplikaci, pokud tam ještě žádná není. |
| `FAKTUROID_CLIENT_SECRET` | Stejné místo jako výše | **TAJNÉ** — jen do Vercel env vars, nikam jinam. |
| `MONDAY_API_TOKEN` | monday.com → avatar vlevo dole → Administrace → API | Osobní token, sdílený pro celý účet — vidí ho jen server, nikdy prohlížeč. |

Po přidání proměnných je potřeba **redeploy** (Vercel je nenačte do běžících instancí automaticky).

### 3. Párování klient ↔ Fakturoid subjekt, projekt ↔ monday.com tabule

V adminu (`/admin`):
- **Clients** → u klienta vyplňte pole **„Fakturoid subject ID"** (číslo — najdete ho v URL subjektu
  ve Fakturoidu, `.../subjects/<id>`, nebo přes API `GET /accounts/{slug}/subjects.json`) → Uložit.
- **Projects** → u projektu vyplňte pole **„monday.com Board ID"** (najdete ho v URL tabule,
  `monday.com/boards/<id>`) → Uložit.

**Jak ověřit, že to funguje:** přihlaste se do portálu jako ten klient (nebo v adminu použijte
stejný endpoint s `?clientId=`) — pokud párování sedí, objeví se nová sekce POKROK a/nebo FAKTURY
nad stávajícími ručně vedenými sekcemi. Bez párování portál vypadá úplně stejně jako dřív.

## 🆕 9. 9. 2026 — opraveno: admin tiše ignoroval selhané zápisy (vytvoření klienta, CMS uložení, …)

Nahlášený problém: „nefunguje propis z webu a na web, nefunguje vytvoření nového klienta". Skutečná
příčina: **`admin.html` u téměř každého zápisu do Supabase (`createClient`, `saveCmsChanges`,
`createProject`, `addMilestone`, mazání čehokoliv, …) nikdy nekontroloval, jestli se to opravdu
povedlo.** `fetch()` se zavolal, formulář se vždycky vyčistil a tvářil se jako úspěch — i kdyby
Supabase odpověděl 401/403 kvůli chybějící RLS politice. Typický projev: kliknete Add, políčka se
vyprázdní, ale po refreshi tam nový klient není — beze stopy, bez chyby.

**Opraveno v kódu:** přidán sdílený `mutate()` helper, který kontroluje `res.ok` a při chybě ukáže
červený banner nahoře v adminu s HTTP stavem a tělem chyby (a `saveCmsChanges` teď `cmsSaved`
nastaví jen když se opravdu uložilo). Přepojeno všech ~25 přímých zápisů do Supabase v `admin.html`.
Tohle samo o sobě `createClient`/CMS uložení nezprovozní, pokud RLS opravdu blokuje — ale teď to
aspoň **uvidíte**, místo tichého selhání.

**Podezření na skutečnou příčinu:** web se 3. 9. 2026 přepojil na správný Supabase projekt
(`kwgpwbpgpxztcndhvixe` — viz commit „Point at the correct Supabase project"), ale RLS politiky pro
`clients`/`projects`/`milestones`/`invoices`/`documents`/`messages`/`site_settings` z historie tohoto
souboru se psaly a spouštěly ještě na **starém, chybném projektu** (`multgoxlzarxexeeapuo`). Ověřte
v Supabase SQL Editoru (na správném projektu!) — čistě čtecí dotaz, nic nerozbije:

```sql
select tablename, policyname
from pg_policies
where tablename in ('clients','projects','milestones','invoices','documents','messages','site_settings')
order by tablename, policyname;
```

Pokud u `site_settings` nevidíte žádný řádek (skoro jistě — v repozitáři pro ni nikdy žádný
`create policy` nebyl) nebo u ostatních tabulek chybí `staff_full_access_*`, spusťte (bezpečné i
opakovaně — nejdřív se pokusí starou politiku smazat, pak založí novou):

```sql
alter table site_settings enable row level security;
drop policy if exists staff_full_access_site_settings on site_settings;
create policy staff_full_access_site_settings on site_settings for all
  using (exists (select 1 from team_members where id = auth.uid()))
  with check (exists (select 1 from team_members where id = auth.uid()));

drop policy if exists staff_full_access_clients on clients;
create policy staff_full_access_clients on clients for all
  using (exists (select 1 from team_members where id = auth.uid()))
  with check (exists (select 1 from team_members where id = auth.uid()));
drop policy if exists staff_full_access_projects on projects;
create policy staff_full_access_projects on projects for all
  using (exists (select 1 from team_members where id = auth.uid()))
  with check (exists (select 1 from team_members where id = auth.uid()));
drop policy if exists staff_full_access_milestones on milestones;
create policy staff_full_access_milestones on milestones for all
  using (exists (select 1 from team_members where id = auth.uid()))
  with check (exists (select 1 from team_members where id = auth.uid()));
drop policy if exists staff_full_access_invoices on invoices;
create policy staff_full_access_invoices on invoices for all
  using (exists (select 1 from team_members where id = auth.uid()))
  with check (exists (select 1 from team_members where id = auth.uid()));
drop policy if exists staff_full_access_documents on documents;
create policy staff_full_access_documents on documents for all
  using (exists (select 1 from team_members where id = auth.uid()))
  with check (exists (select 1 from team_members where id = auth.uid()));
drop policy if exists staff_full_access_messages on messages;
create policy staff_full_access_messages on messages for all
  using (exists (select 1 from team_members where id = auth.uid()))
  with check (exists (select 1 from team_members where id = auth.uid()));

drop policy if exists client_read_own_self on clients;
create policy client_read_own_self on clients for select
  using (auth_user_id = auth.uid());
drop policy if exists client_read_own_projects on projects;
create policy client_read_own_projects on projects for select
  using (client_id in (select id from clients where auth_user_id = auth.uid()));
drop policy if exists client_read_own_milestones on milestones;
create policy client_read_own_milestones on milestones for select
  using (project_id in (select p.id from projects p join clients c on c.id = p.client_id where c.auth_user_id = auth.uid()));
drop policy if exists client_read_own_invoices on invoices;
create policy client_read_own_invoices on invoices for select
  using (project_id in (select p.id from projects p join clients c on c.id = p.client_id where c.auth_user_id = auth.uid()));
drop policy if exists client_read_own_documents on documents;
create policy client_read_own_documents on documents for select
  using (project_id in (select p.id from projects p join clients c on c.id = p.client_id where c.auth_user_id = auth.uid()));
drop policy if exists client_read_own_messages on messages;
create policy client_read_own_messages on messages for select
  using (project_id in (select p.id from projects p join clients c on c.id = p.client_id where c.auth_user_id = auth.uid()));
```

**Jak ověřit, že je to fakt spravené:** v adminu zkuste znovu založit testovacího klienta a uložit
libovolnou CMS změnu. Buď to teď projde (a nový klient/CMS text se po refreshi/reloadu webu objeví
skutečně), nebo pořád ne — ale teď se vám nahoře v adminu ukáže červený banner s přesnou HTTP chybou
místo tichého nic. Pošlete mi obsah toho banneru, pokud se objeví — bude v něm přesně napsáno, co
Supabase odmítl a proč.

## 🆕 3. 9. 2026 (2) — rezervace z Calendly viditelné v adminu, s poznámkami

Tlačítka „Rezervovat hovor" na nabídkových a oborových stránkách otevírají Calendly rovnou. Aby se
dokončená rezervace (a ze které stránky/služby přišla) propsala i do administrace, potřeba jediný
krok mimo repozitář — Calendly ani Vercel dashboard, ke kterým nemám přístup, se **nemusí** vůbec
řešit, funguje to zdarma na jakémkoliv Calendly tarifu:

### Supabase SQL Editor — nová tabulka `bookings`

```sql
create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  invitee_name text,
  invitee_email text,
  service text,                    -- 'hospitality' | 'realestate' | 'offering_ai' | 'offering_mvp' | 'offering_enterprise' | 'offering_training' | 'audit_wizard'
  calendly_event_uri text,
  calendly_invitee_uri text,
  notes text
);

alter table bookings enable row level security;

create policy staff_full_access_bookings on bookings for all
  using (exists (select 1 from team_members where id = auth.uid()))
  with check (exists (select 1 from team_members where id = auth.uid()));
```

To je celé. `api/calendly-webhook.js` se volá přímo z webu, jakmile Calendly (na jakémkoliv tarifu,
včetně Free) pošle zpátky zprávu, že návštěvník dokončil rezervaci — nepotřebuje žádný klíč ani
nastavení na Calendly straně (viz kód: bez `Calendly-Webhook-Signature` hlavičky se chová jako tenhle
free-tier zápis, s ní jako plnohodnotný webhook níže — obojí sdílí jeden soubor kvůli limitu 12
serverless funkcí na Vercel Hobby tarifu). Neumí ale zjistit jméno/e-mail (to Calendly touhle cestou
neposílá), takže se v adminu u takové rezervace zobrazí jen „Dokončeno na Calendly (bez detailu)" —
jméno a e-mail uvidíte v samotném Calendly/e-mailové notifikaci.

**Jak ověřit, že to funguje:** zarezervujte si sami testovací hovor přes některé z tlačítek
„Rezervovat hovor" na webu (dotáhněte to skutečně do konce, ne jen otevřete Calendly) → mělo by se
to objevit v adminu pod Leads → „REZERVACE HOVORŮ Z CALENDLY" během pár vteřin, se správně
přiřazenou službou.

### Volitelné, jen pokud budete mít Calendly na placeném tarifu: webhook s plným jménem/e-mailem

`api/calendly-webhook.js` je hotový a čeká — dá vám navíc jméno a e-mail rezervace přímo v adminu
(zapisuje do stejné tabulky `bookings`, jen s vyplněnými `invitee_name`/`invitee_email`), ale
Calendly webhooky nenabízí na Free tarifu. Pokud byste na placený tarif někdy přešli:

1. Calendly → Integrations → **Webhooks** → **Create Webhook Subscription**.
2. **URL**: `https://www.aerisq.tech/api/calendly-webhook`
3. **Events**: zaškrtněte jen **invitee.created**.
4. **Scope**: podle toho, jestli je to jeden uživatelský účet, nebo organizace.
5. Po vytvoření vám Calendly ukáže **signing secret** — zkopírujte ho.
6. Vercel → Project Settings → Environment Variables → pro Production přidat
   `CALENDLY_WEBHOOK_SIGNING_KEY = <signing secret z kroku 5>` → redeploy.

Bez tohohle kroku `api/calendly-webhook.js` prostě nikdy nikdo nezavolá — nijak neškodí, jen leží
připravený.

## 🆕 3. 9. 2026 — opraveno: poptávky a přihlášky se nepropisovaly

Nahlášený problém: poptávky z auditního formuláře a přihlášky uchazečů se neobjevovaly v adminu.
Příčina měla (nejspíš) dvě vrstvy — první je jistá a opravená v kódu, druhá je potřeba ověřit ručně
v Supabase (nemám tam přístup):

**1. Potvrzený bug ve frontendu (opraveno).** `handleSubmit` (audit) a `submitApplication`
(přihláška) v `index.html` nastavovaly `submitted`/`appSubmitted` na `true` **předtím**, než vůbec
doběhlo `await postToApi(...)`, a výsledek volání se nikde nekontroloval. Návštěvník tak vždycky
viděl "děkujeme" obrazovku, i kdyby `/api/submit-audit` nebo `/api/submit-application` spadly na
500 (např. kvůli chybějící `SUPABASE_SERVICE_ROLE_KEY` na Vercelu) — lead se ztratil tiše, beze
stopy. Teď se čeká na skutečnou odpověď; při chybě zůstane formulář otevřený s chybovou hláškou a
možností to zkusit znovu (audit navíc rovnou nabídne Calendly widget jako zálohu, přihláška e-mail
na `petr@aerisq.tech`).

**2. Nepotvrzené, ale pravděpodobné: chybějící SELECT policy pro tým.** Admin čte `audit_requests`
a `applications` přes `fetchTable`, který **tiše polyká chyby** (`if (!res.ok) return []`) — takže
i kdyby vám RLS blokovalo čtení, admin by prostě jen tiše ukázal prázdný seznam, přesně jak popisujete.
Insert teď jde přes `service_role` klíč (obchází RLS), ale to neznamená, že přihlášený admin má
právo si ta samá data přečíst zpátky přes anon klíč + JWT — v repozitáři není žádný `create policy`
pro SELECT na těchto třech tabulkách pro tým (na rozdíl od portálových tabulek níže, které mají
`staff_full_access_*`). Pro jistotu spusťte v Supabase SQL editoru (bezpečné spustit i opakovaně,
`alter table … enable row level security` nic nerozbije; jen `create policy` řádek smažte, pokud
ohlásí "already exists", a zbytek spusťte znovu):

```sql
alter table audit_requests enable row level security;
alter table applications enable row level security;
alter table newsletter_subscribers enable row level security;

create policy staff_full_access_audit_requests on audit_requests for all
  using (exists (select 1 from team_members where id = auth.uid()))
  with check (exists (select 1 from team_members where id = auth.uid()));
create policy staff_full_access_applications on applications for all
  using (exists (select 1 from team_members where id = auth.uid()))
  with check (exists (select 1 from team_members where id = auth.uid()));
create policy staff_full_access_newsletter_subscribers on newsletter_subscribers for all
  using (exists (select 1 from team_members where id = auth.uid()))
  with check (exists (select 1 from team_members where id = auth.uid()));
```

**Jak rychle ověřit, co se opravdu děje:** v Supabase dashboardu → Table Editor → `audit_requests`.
Pokud tam řádky ze starších poptávek **jsou** (jen v adminu chyběly), je to čistě bod 2 — SQL výše to
spraví. Pokud tam **nejsou vůbec žádné**, insert samotný selhává — zkontrolujte ve Vercel dashboardu
→ Project Settings → Environment Variables, že `SUPABASE_SERVICE_ROLE_KEY` je nastavený (a že je to
opravdu `service_role` klíč, ne `anon`), a případně → Deployments → přejít na poslední produkční
deployment → záložka Functions/Logs u `/api/submit-audit`, jestli tam nepadá chyba.

## 🆕 31. 8. 2026 — klientský portál (portal.aerisq.tech)

Nový klientský portál — magic-link přihlášení, přehled projektu (nabídka/fáze/milníky/faktury/
dokumenty), zprávy s jednosměrnou Slack notifikací. Kód je hotový a nasazený v repozitáři, ale
**bez kroků níže portál nepůjde reálně použít** — bez SQL migrace klientům chybí sloupce k
přihlášení, bez domény v Vercelu `portal.aerisq.tech` nikam nevede, bez `SLACK_WEBHOOK_URL` prostě
jen tiše nepřijdou notifikace (odeslání zprávy samo o sobě neselže).

### 1. Supabase SQL Editor — spustit jednorázově

**Update:** ukázalo se, že `clients`/`projects`/`milestones`/`invoices`/`documents` v Supabase
vůbec neexistovaly — proto Clients/Projects/Documents záložky v adminu vždycky tiše ukazovaly
prázdné seznamy (`fetchTable` chybu polyká a vrací `[]`). Skript níže je teď kompletní: založí
celé CRM schéma (ne jen sloupce navíc pro portál) a rovnou i RLS pro tým, ne jen pro klienty —
jakmile se na tabulce zapne RLS a nemá žádnou policy, i admin z ní přestane cokoliv vidět. Bezpečné
spustit celé najednou i opakovaně (`if not exists` všude, `create policy` bez `if not exists` —
pokud SQL Editor ohlásí `policy already exists` u konkrétního řádku, ten řádek jen smažte a zbytek
spusťte znovu).

```sql
-- === Základní CRM schéma (dosud neexistovalo) ===
create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  company text,
  email text not null,
  auth_user_id uuid unique references auth.users(id),  -- napojení na portálový magic-link účet
  status text not null default 'active'                -- 'active' | 'archived'
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  client_id uuid not null references clients(id) on delete cascade,
  phase integer not null default 1,
  target_date date,
  phase_0_visible boolean not null default false,  -- klient smí vidět projekt už jako nabídku, před fází 1
  offer_summary text
);

create table if not exists milestones (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  project_id uuid not null references projects(id) on delete cascade,
  title text not null,
  due_date date
);

create table if not exists invoices (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  project_id uuid not null references projects(id) on delete cascade,
  amount numeric not null,
  currency text not null default 'EUR',
  status text not null default 'draft',  -- 'draft' | 'sent' | 'paid'
  due_date date
);

create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  project_id uuid not null references projects(id) on delete cascade,
  title text not null,
  file_url text,               -- starý sloupec, nepovinný, nový kód ho už nepoužívá
  category text not null default 'general',  -- 'offer' | 'contract' | 'deliverable' | 'general'
  storage_path text             -- cesta v privátním Storage bucketu 'documents', podepisuje ji portal-document-url.js
);

-- Zprávy klient <-> tým (jednosměrně zrcadlené do Slacku při vzniku zprávy od klienta)
create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  project_id uuid not null references projects(id) on delete cascade,
  sender text not null check (sender in ('client', 'team')),
  body text not null
);

-- Bezpečnostní síť: kdyby náhodou chyběl i team_members (admin.html na něj spoléhá už dnes, takže
-- pokud existuje, tenhle řádek nic neudělá — sloupce musí sedět s tím, co admin.html čte/píše).
create table if not exists team_members (
  id uuid primary key references auth.users(id),
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  role text not null default 'admin'
);

-- Kdyby některá z tabulek nahoře už dřív existovala v neúplné podobě, doplní jen chybějící sloupce:
alter table clients add column if not exists auth_user_id uuid unique references auth.users(id);
alter table clients add column if not exists status text not null default 'active';
alter table projects add column if not exists phase_0_visible boolean not null default false;
alter table projects add column if not exists offer_summary text;
alter table documents add column if not exists category text not null default 'general';
alter table documents add column if not exists storage_path text;
alter table documents alter column file_url drop not null;

-- === RLS ===
alter table clients enable row level security;
alter table projects enable row level security;
alter table milestones enable row level security;
alter table invoices enable row level security;
alter table documents enable row level security;
alter table messages enable row level security;

-- Tým: kdokoliv s řádkem v team_members smí číst/psát celé CRM schéma — stejná důvěra, jakou
-- admin.html dnes dává "je to prostě přihlášený Supabase uživatel" (viz poznámka o team_members
-- RLS v sekci 3 níže, o roli 'admin' konkrétně).
create policy staff_full_access_clients on clients for all
  using (exists (select 1 from team_members where id = auth.uid()))
  with check (exists (select 1 from team_members where id = auth.uid()));
create policy staff_full_access_projects on projects for all
  using (exists (select 1 from team_members where id = auth.uid()))
  with check (exists (select 1 from team_members where id = auth.uid()));
create policy staff_full_access_milestones on milestones for all
  using (exists (select 1 from team_members where id = auth.uid()))
  with check (exists (select 1 from team_members where id = auth.uid()));
create policy staff_full_access_invoices on invoices for all
  using (exists (select 1 from team_members where id = auth.uid()))
  with check (exists (select 1 from team_members where id = auth.uid()));
create policy staff_full_access_documents on documents for all
  using (exists (select 1 from team_members where id = auth.uid()))
  with check (exists (select 1 from team_members where id = auth.uid()));
create policy staff_full_access_messages on messages for all
  using (exists (select 1 from team_members where id = auth.uid()))
  with check (exists (select 1 from team_members where id = auth.uid()));

-- Klient: jen čtení, jen svá vlastní data (přes clients.auth_user_id = auth.uid()).
create policy client_read_own_self on clients for select
  using (auth_user_id = auth.uid());
create policy client_read_own_projects on projects for select
  using (client_id in (select id from clients where auth_user_id = auth.uid()));
create policy client_read_own_milestones on milestones for select
  using (project_id in (select p.id from projects p join clients c on c.id = p.client_id where c.auth_user_id = auth.uid()));
create policy client_read_own_invoices on invoices for select
  using (project_id in (select p.id from projects p join clients c on c.id = p.client_id where c.auth_user_id = auth.uid()));
create policy client_read_own_documents on documents for select
  using (project_id in (select p.id from projects p join clients c on c.id = p.client_id where c.auth_user_id = auth.uid()));
create policy client_read_own_messages on messages for select
  using (project_id in (select p.id from projects p join clients c on c.id = p.client_id where c.auth_user_id = auth.uid()));
-- Klient nikdy nepíše do messages přímo (žádná INSERT policy pro klienty) — jde to výhradně přes
-- /api/portal-send-message.js (service_role), protože ten endpoint zároveň volá Slack webhook.
```

Pozn.: `team_members` RLS se tímto skriptem záměrně nedotýkám (jen ho z ostatních politik čtu) —
pokud už dnes existuje s vlastní RLS a Team & Permissions v adminu vám normálně funguje, nechte ho
být. Kdyby SQL Editor nahlásil chybu i na `team_members` (tzn. že ani ten dosud neexistoval),
napište mi a doladím schéma podle toho, co se v Supabase skutečně vytvořilo.

Bez tohoto kroku: portál se přihlásí, ale `clients`/`projects` dotazy vrátí prázdno (RLS default je
"nic", dokud není explicitní policy) a `/api/invite-client` selže na chybějící sloupec.

### 2. Vercel — doména portálu

**Settings → Domains** → přidat `portal.aerisq.tech`. Vercel zobrazí CNAME cíl — ten nastavte u
registrátora domény pro subdoménu `portal`. Routing (`vercel.json`) na to už reaguje: request s
hlavičkou `Host: portal.aerisq.tech` se přepíše na `/portal.html`, nezávisle na `/admin` a hlavním
catch-all pravidle pro `aerisq.tech`. Ověřte po nasazení `vercel dev` nebo přímo produkci — stejná
opatrnost jako u routing bugu z 21. 8.

### 3. Supabase Storage — bucket `documents` na privátní

Dokumenty teď portál i admin čtou přes krátkodobě podepsané URL (`/api/portal-document-url`), ne
přes přímý veřejný odkaz. V Supabase dashboardu → Storage → bucket `documents` **vypněte "Public
bucket"**, pokud je zapnuté. Nové nahrané soubory (přes upravený `uploadDocument` v `admin.html`)
už ukládají `storage_path` místo starého `file_url`; staré řádky (pokud nějaké existují) zůstanou
bez podepsaného odkazu funkční — `storage_path` je `null`, dokument v portálu/adminu jen nepůjde
otevřít, dokud ho někdo znovu nenahraje.

### 4. Vercel — nová env proměnná

| Klíč | Kde ho vzít | Poznámka |
|---|---|---|
| `SLACK_WEBHOOK_URL` | Slack → Apps → Incoming Webhooks, vytvořit webhook pro kanál, kam mají chodit zprávy z portálu | Volitelné — bez něj zprávy z portálu fungují dál, jen bez Slack notifikace (viz `portal-send-message.js`, fail-soft). |
| `PORTAL_URL` | `https://portal.aerisq.tech/` | Volitelné, jinak se použije tento default přímo v kódu (`portal-request-link.js`, `invite-client.js`). |

Po přidání proměnné je potřeba redeploy (stejně jako u ostatních `/api/*` proměnných výše).

### 5. Co portál (vědomě) neumí v této verzi

- Odpovědi ze Slacku se nepropisují zpět do portálu — komunikace je jednosměrná (portál → Slack),
  odpovídá se v `admin.html` → karta projektu → Messages.
- Statistiky (`admin.html` → Stats) jsou jen pro tým, klient je nevidí.
- `messages` nemá anonymní/authenticated INSERT policy záměrně — klientský zápis jde vždy přes
  `/api/portal-send-message.js`, aby šlo současně ověřit vlastnictví projektu a spustit Slack
  notifikaci na jednom místě.

## 🆕 21. 8. 2026 — konverzní blueprint: interní audit formulář znovu zapojen + demo pro hotelnictví

**Fáze 0 (routing, žádný manuální krok):** Hlavní CTA („Nasadit AI systém", „Postavit MVP", audit
tlačítka, ROI kalkulačka) už neotevírají Calendly rovnou v novém okně — vedou do stávajícího
3-krokového audit formuláře; Calendly se zobrazí inline až po odeslání, předvyplněné jménem a
e-mailem. ROI čísla a `utm_source/medium/campaign` se teď propisují do uloženého leadu (zapsáno do
pole `problem`, žádný nový sloupec v Supabase potřeba). Nic z tohohle nevyžaduje zásah mimo kód.

**Fáze 1 (nové demo, vyžaduje jeden SQL krok):** Na stránce Hotelnictví a gastro
(`/obory/hotelnictvi-gastro`) přibyla interaktivní sekce „vyzkoušej si agenta" — návštěvník zadá
název svého podniku, vybere jednu ze 4 situací (pozdní check-in, špatná recenze, storno, technický
problém) a uvidí naskriptovanou (ne živě volanou LLM) odpověď agenta, personalizovanou svým jménem.
Používá dvě nové tabulky a jednu Postgres funkci — **spusťte v Supabase dashboardu → SQL Editor**:

```sql
create table if not exists demo_stats (
  sector text primary key,
  completions integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists demo_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text,
  email text,
  phone text,
  company text,
  sector text,
  scenario text,
  lang text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  ecom_platform text,
  calendly_booked boolean default false,
  calendly_booked_at timestamptz
);

-- Pokud již tabulku demo_leads máte vytvořenou, přidejte nové sloupce:
alter table demo_leads add column if not exists ecom_platform text;
alter table demo_leads add column if not exists calendly_booked boolean default false;
alter table demo_leads add column if not exists calendly_booked_at timestamptz;
alter table demo_leads alter column email drop not null;
alter table demo_leads alter column name drop not null;

-- Atomic increment (avoids losing counts to a read-then-write race under ad traffic).
create or replace function increment_demo_stat(p_sector text)
returns integer
language plpgsql
security definer
as $$
declare
  new_count integer;
begin
  insert into demo_stats (sector, completions, updated_at)
  values (p_sector, 1, now())
  on conflict (sector) do update
    set completions = demo_stats.completions + 1, updated_at = now()
  returning completions into new_count;
  return new_count;
end;
$$;

alter table demo_stats enable row level security;
alter table demo_leads enable row level security;

-- Staff RLS politiky pro zobrazení a správu demo leads v Admin panelu:
drop policy if exists staff_read_demo_leads on demo_leads;
create policy staff_read_demo_leads on demo_leads for select using (
  exists (select 1 from team_members where email = auth.email())
);

drop policy if exists staff_all_demo_leads on demo_leads;
create policy staff_all_demo_leads on demo_leads for all using (
  exists (select 1 from team_members where email = auth.email())
);
```

Bez tohoto kroku demo dál funguje (formulář se odešle, Calendly se zobrazí), jen živý čítač
zůstane na 0 a `/api/submit-demo-lead` bude vracet chybu 500, dokud tabulka `demo_leads` neexistuje.

## 🔴 Nejdůležitější nález dneška: `/careers`, `/blog`, `/case-studies` vracely 404 v produkci

Otestoval jsem živý web (`aerisq.tech` → přesměruje na `www.aerisq.tech`) a **čisté URL vracely 404** —
nesouviselo to s ničím z dnešní práce, byl to existující bug ve `vercel.json`. Negative-lookahead
regex `"/((?!admin|api|assets|_vercel).*)$"` se u Vercel rewrites nechová jako běžný JS regex a
nikdy nic nematchoval — proto fungoval jen `/admin` (explicitní pravidlo) a `/` (už je to index.html).
Nahradil jsem to standardním, doloženým vzorcem (`/(.*)` → `/index.html`), který funguje díky tomu,
že Vercel u `rewrites` configu vždy nejdřív zkontroluje, jestli requestu neodpovídá reálný soubor
nebo `/api` funkce, a teprve pak aplikuje rewrite. Ověřeno lokálně přes `vercel dev`:
`/careers`, `/blog`, `/case-studies` → 200, `/admin` → 200, `/api/*` → funguje, statické soubory
(`favicon.png`, `sitemap.xml`, `/vendor/*`) → nejsou rewritem zastíněné. **Po nasazení prosím
znovu ručně ověřte `www.aerisq.tech/careers` v prohlížeči** — lokální test není stoprocentní náhrada
produkčního Vercel edge.

Kód je hotový a nasazený do repozitáře. Tohle jsou kroky, které musíte udělat **vy** mimo kód (env proměnné, Cloudflare účet, Supabase dashboard) — bez nich poběží web dál (nic se nerozbilo), ale nové bezpečnostní vrstvy nebudou aktivní.

## 1. Vercel — environment variables

V nastavení Vercel projektu → **Settings → Environment Variables** přidejte:

| Klíč | Kde ho vzít | Poznámka |
|---|---|---|
| `SUPABASE_URL` | Supabase dashboard → Project Settings → API | `https://multgoxlzarxexeeapuo.supabase.co` |
| `SUPABASE_ANON_KEY` | Supabase dashboard → Project Settings → API | stejný jako v kódu dnes (veřejný, není to tajemství) |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase dashboard → Project Settings → API → `service_role` | **TAJNÉ.** Nikdy ho nedávejte do žádného `.html` souboru ani mi ho neposílejte do chatu. Jen vložte do Vercel env vars. |

Bez `SUPABASE_SERVICE_ROLE_KEY` nové `/api/*` endpointy vrátí chybu.

Po přidání proměnných je potřeba **redeploy** (Vercel je nenačte do běžících instancí automaticky).

## 2. ~~Cloudflare Turnstile~~ — odstraněno na žádost majitele webu

Turnstile (widget i server-side ověření v `/api/*`) byl z webu kompletně odstraněný — viditelný testovací
banner byl matoucí a bez nastaveného `TURNSTILE_SECRET_KEY` beztak nic reálně neověřoval. Formuláře (Audit,
Newsletter, Kariéra) teď mají jen honeypot pole (`website_hp` / `auditHp` / `appHp` / `newsletterHp`) —
skryté pole, které vyplní jen bot. Pokud budete chtít bot ochranu zpátky, `api/_lib/turnstile.js` bylo
smazané, ale vzorec (widget + `verifyTurnstile()` volání před insertem) je zachovaný v gitové historii.

## 3. Supabase — Row Level Security checklist

Tohle bych rád zkontroloval, ale nemám přístup do vašeho Supabase dashboardu. Prosím ověřte:

- **`audit_requests`, `newsletter_subscribers`, `applications`, `team_members`, `blog_posts`, `case_studies`, `job_roles`, `clients`, `projects`, `milestones`, `invoices`, `documents`, `site_settings`** — všechny by měly mít RLS **zapnuté** (Supabase to defaultně nabízí při vytvoření tabulky, ale dá se to i vypnout).
- Insert do `audit_requests` / `newsletter_subscribers` / `applications` teď jde přes nové `/api/*` endpointy se `service_role` klíčem — to obchází RLS úplně (to je zamýšlené, protože ověření/validace teď dělá server). **Klidně proto můžete anonymní INSERT policy na těchto třech tabulkách úplně zrušit** — veřejný formulář na ně už nepíše přímo.
- **`team_members`** — nový endpoint `/api/admin-create-user` zatím kontroluje jen to, že volající má platný přihlašovací token (je to nějaký přihlášený uživatel), ne že má roli `admin`. Doporučuju přidat RLS politiku na `team_members`, která dovolí INSERT/UPDATE/DELETE jen řádkům, kde `auth.uid()` odpovídá existujícímu členu s `role = 'admin'`. Bez toho může teoreticky založit nového admina kdokoliv, kdo se dokáže přihlásit (např. editor/viewer účet).
- **Storage bucket `cvs`** — soubor životopisu se pořád nahrává přímo z prohlížeče (anon key), ne přes server (Vercel serverless funkce mají tvrdý limit 4.5 MB na request, base64 PDF by se tam nevešel spolehlivě). V Supabase dashboardu → Storage → `cvs` bucket nastavte:
  - **Allowed MIME types**: `application/pdf`
  - **Max file size**: 8 MB
  - Bucket by měl dovolovat jen INSERT anonymnímu klíči, ne READ/LIST/DELETE (kromě `public` cesty pro čtení, pokud ji používáte).

## 4a. Bugy, které odhalil dnešní test (`vercel dev` + headless Chromium)

Reálně jsem spustil web a proklikal ho (ne jen si přečetl kód) — díky tomu se ukázaly 3 chyby,
které jsem taky rovnou opravil:

1. **`vercel.json` routing** — viz sekce výše, nejzávažnější nález.
2. **`<helmet>` blok nepodporuje `{{ }}` binding.** support.js mountuje `<title>`/`<meta>`/`<link>`
   tagy z `<helmet>` jen jednou, staticky — první verze dynamických meta tagů proto na stránce
   doslova zobrazovala text `{{ metaTitle }}` místo skutečného titulku. Opraveno: `<helmet>` teď má
   rozumné statické výchozí hodnoty (pro roboty bez JS) a `renderVals()` je navíc přepisuje
   imperativně přes `document.title =` / `setAttribute()` — stejný fungující princip, jaký jsem
   použil pro `document.documentElement.lang`.
3. **Cloudflare Turnstile widget dostával doslovný text `{{ turnstileSiteKey }}` jako sitekey** —
   race condition: Turnstile's implicit auto-render naskenoval DOM dřív, než template engine stihl
   dosadit hodnotu. Přepnuto na `?render=explicit` + vlastní `window.turnstile.render(...)` volané
   ve stejném imperativním bloku jako meta tagy — ověřeno screenshotem, widget teď reálně naběhne
   ("Success!" s testovacím klíčem).

Mimochodem se při opravě #2 chytla i skutečná TDZ (temporal dead zone) JS chyba — `ogImageUrl`
použité o řádek dřív, než bylo `const`-em deklarované — která by shodila `renderVals()` na každém
renderu. I to je teď opravené a ověřené (`console --errors` čisté na home/careers/admin).

## 4. Co jsem změnil (shrnutí pro changelog)

- Sitemap opraven na aktuální čisté URL + přidán hreflang cs/en.
- `<html lang>` je teď dynamický podle jazyka (default `cs`, `?lang=en` pro angličtinu — opraven i bug, kdy reload anglické verze spadl zpět na češtinu).
- Title/description/canonical/og:*/twitter:* jsou teď per-page a per-jazyk (dřív byly statické a stejné na všech podstránkách).
- pdf.js aktualizován z 3.11.174 (stará, CVE-2024-4367) na 6.2.108, vendorováno lokálně (`/vendor/pdfjs/`) místo CDN — žádná externí závislost navíc.
- `prefers-reduced-motion` respektováno.
- Google Fonts ořezány o nepoužívaný řez 300.
- CV upload: client-side kontrola typu (PDF) a velikosti (max 8 MB) s chybovou hláškou.
- `node_modules` odtracknuto z gitu, přidán `.gitignore`.
- ARIA atributy na jazykovém přepínači, tabech kódu a ROI slidérech.
- Nová `/api/*` vrstva (Vercel serverless): `submit-audit`, `submit-application`, `subscribe-newsletter`, `admin-create-user` — server-side validace, honeypot pole, Turnstile ověření, a `service_role` klíč zůstává mimo prohlížeč.
- Opravený bug: zakládání nového admin uživatele dřív nikam neposílalo heslo (uživatel se pak nikdy nemohl přihlásit) — teď reálně vytváří Supabase Auth účet.

## 5. Co jsem NEudělal (vědomě, mimo rozsah dneška)

- **Privacy Policy** má pořád placeholder text (`[DATABASE PROVIDER, e.g. Supabase...]`) — potřebuju od vás konkrétní fakta (název firmy, adresa, kontakt na zpracování údajů), abych to mohl dopsat správně.
- **Self-hosting Google Fonts** — funkční, ale nechal jsem na později, ať se dnešní dávka nerozroste ještě víc.
- **Reálné rate-limiting** (přes IP/čas) na `/api/*` endpointech — bez Vercel KV/Upstash Redis nejde spolehlivě udělat ve stateless serverless funkci. Honeypot je teď jediná obrana proti spamu (Turnstile byl odstraněn, viz sekce 2); rate-limit můžeme přidat, pokud se ukáže potřeba.
- **Vlastní Open Graph obrázek** (1200×630) — teď se pro `og:image`/`twitter:image` používá `favicon.png`, což není ideální poměr stran pro social share karty.
