import type { Metadata } from "next";
import Link from "next/link";
import { resolveLang } from "@/lib/i18n";
import CookieSettingsTrigger from "@/components/ui/CookieSettingsTrigger";
import { LightPage } from "@/components/light/LightChrome";

export const metadata: Metadata = {
  title: "Zásady ochrany osobních údajů — AerisQ",
  description:
    "Zásady zpracování a ochrany osobních údajů AerisQ v souladu s nařízením GDPR a platnými právními předpisy ČR.",
  alternates: {
    canonical: "https://aerisq.cz/privacy",
    languages: {
      cs: "https://aerisq.cz/privacy",
      en: "https://aerisq.cz/privacy?lang=en",
    },
  },
  openGraph: {
    title: "Zásady ochrany osobních údajů — AerisQ",
    description: "Zásady zpracování a ochrany osobních údajů AerisQ v souladu s nařízením GDPR a platnými právními předpisy ČR.",
    url: "https://aerisq.cz/privacy",
    siteName: "AerisQ",
    type: "website",
    images: [{ url: "https://aerisq.cz/og-image.png", width: 1200, height: 630, alt: "Zásady ochrany osobních údajů — AerisQ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zásady ochrany osobních údajů — AerisQ",
    description: "Zásady zpracování a ochrany osobních údajů AerisQ v souladu s nařízením GDPR a platnými právními předpisy ČR.",
    images: ["https://aerisq.cz/og-image.png"],
  },
};

export default async function PrivacyPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const lang = resolveLang((await searchParams).lang);
  const isEn = lang === "en";

  return (
    <LightPage lang={lang}>
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "40px 24px 80px", width: "100%", boxSizing: "border-box" }}>
      <div style={{ marginBottom: 32 }}>
        <Link
          href={isEn ? "/?lang=en" : "/"}
          style={{
            fontFamily: "'Geist Mono', monospace",
            fontSize: 12,
            color: "#047857",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            marginBottom: 16,
          }}
        >
          ← {isEn ? "Back to Homepage" : "Zpět na hlavní stranu"}
        </Link>
        <div
          style={{
            fontFamily: "'Geist Mono', monospace",
            fontSize: 12,
            color: "#74747f",
            letterSpacing: ".06em",
            textTransform: "uppercase",
            marginBottom: 8,
          }}
        >
          {isEn ? "LEGAL · GDPR & DATA PRIVACY" : "PRÁVNÍ DOKUMENTACE · GDPR A OCHRANA SOUKROMÍ"}
        </div>
        <h1
          style={{
            fontFamily: "'Geist', sans-serif",
            fontSize: "clamp(28px, 4vw, 42px)",
            fontWeight: 800,
            letterSpacing: "-.03em",
            margin: 0,
            color: "#0c0c0d",
          }}
        >
          {isEn ? "Privacy Policy & Data Processing" : "Zásady zpracování osobních údajů"}
        </h1>
        <p
          style={{
            fontFamily: "'Geist Mono', monospace",
            fontSize: 12,
            color: "#4b4b55",
            marginTop: 12,
          }}
        >
          {isEn
            ? "Last updated: November 2026 · Valid for EU & EEA operations"
            : "Poslední aktualizace: Listopad 2026 · Platné pro EU a ČR"}
        </p>
      </div>

      <div
        style={{
          background: "rgba(12, 12, 13, 0.02)",
          border: "1px solid rgba(12, 12, 13, 0.08)",
          borderRadius: 12,
          padding: "clamp(24px, 4vw, 40px)",
          lineHeight: 1.75,
          fontSize: 15,
          color: "#4b4b55",
          display: "flex",
          flexDirection: "column",
          gap: 32,
        }}
      >
        {/* Section 1 */}
        <section>
          <h2 style={{ color: "#0c0c0d", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
            {isEn ? "1. Data Controller" : "1. Správce osobních údajů"}
          </h2>
          <p>
            {isEn ? (
              <>
                The controller of personal data on the aerisq.cz website is <strong>Petr Žák</strong>, ID (IČO): 24016926,
                operating under the Czech Trade Licensing Act (&quot;Controller&quot; or &quot;AerisQ&quot;).
                <br />
                Direct contact for privacy inquiries:{" "}
                <a href="mailto:petr@aerisq.cz" style={{ color: "#047857", textDecoration: "none" }}>
                  petr@aerisq.cz
                </a>.
              </>
            ) : (
              <>
                Správcem osobních údajů prostřednictvím webového portálu aerisq.cz je <strong>Petr Žák</strong>,
                IČO: 24016926, fyzická osoba podnikající dle živnostenského zákona
                (dále jen „správce“ nebo „AerisQ“).
                <br />
                Přímý kontakt pro záležitosti ochrany osobních údajů:{" "}
                <a href="mailto:petr@aerisq.cz" style={{ color: "#047857", textDecoration: "none" }}>
                  petr@aerisq.cz
                </a>.
              </>
            )}
          </p>
        </section>

        {/* Section 2 */}
        <section>
          <h2 style={{ color: "#0c0c0d", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
            {isEn ? "2. Scope of Processed Data" : "2. Rozsah zpracovávaných údajů"}
          </h2>
          <p>
            {isEn
              ? "We process personal data provided directly by you when submitting an inquiry or requesting a feasibility review:"
              : "Správce zpracovává osobní údaje, které mu poskytnete v rámci poptávkového formuláře nebo jednání o spolupráci:"}
          </p>
          <ul style={{ paddingLeft: 20, margin: "10px 0" }}>
            <li>
              <strong>{isEn ? "Identification and contact details:" : "Identifikační a kontaktní údaje:"}</strong>{" "}
              {isEn ? "Name, surname, business e-mail, phone number, company name, corporate ID (IČO)." : "Jméno a příjmení, pracovní e-mail, telefon, název společnosti, IČO."}
            </li>
            <li>
              <strong>{isEn ? "Project and operational details:" : "Údaje o poptávce a provozu:"}</strong>{" "}
              {isEn ? "Company website, description of operational bottlenecks, software stack, and project requirements." : "Webová stránka, popis procesů k automatizaci, používané systémy a rozpočtový rámec."}
            </li>
            <li>
              <strong>{isEn ? "Job applicant data (Careers):" : "Údaje uchazečů o spolupráci (Kariéra):"}</strong>{" "}
              {isEn ? "Curriculum Vitae (CV), portfolio/code links (LinkedIn, GitHub), compensation expectations, and professional background submitted via the career form." : "Životopis (CV), profesní odkazy (LinkedIn, GitHub), platová očekávání a zpráva uchazeče odeslané prostřednictvím formuláře kariéry."}
            </li>
            <li>
              <strong>{isEn ? "Technical log data:" : "Technické provozní údaje:"}</strong>{" "}
              {isEn ? "IP address, approximate location derived from it (city, region, country), browser type, and request timestamps. Used for server security and rate-limiting; for submitted forms, the IP address and approximate location are also attached to the inquiry so we can assess it." : "IP adresa, z ní odvozená přibližná lokalita (město, region, země), typ prohlížeče a časové razítko požadavku. Slouží k zajištění síťové bezpečnosti a ochraně před zneužitím; u odeslaných formulářů připojujeme IP adresu a přibližnou lokalitu k poptávce pro její posouzení."}
            </li>
          </ul>
        </section>

        {/* Section 3 */}
        <section>
          <h2 style={{ color: "#0c0c0d", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
            {isEn ? "3. Purposes and Legal Grounds" : "3. Účel a právní důvody zpracování"}
          </h2>
          <ul style={{ paddingLeft: 20, margin: 0 }}>
            <li>
              <strong>{isEn ? "Contract negotiation & performance (Art. 6(1)(b) GDPR):" : "Jednání o smlouvě a plnění zakázky (čl. 6 odst. 1 písm. b) GDPR):"}</strong>{" "}
              {isEn ? "Handling your inquiry, preparing feasibility analyses, and delivering agreed engineering services." : "Zpracování poptávky, příprava technického posouzení proveditelnosti a realizace pilotních projektů."}
            </li>
            <li>
              <strong>{isEn ? "Recruitment & hiring (Art. 6(1)(b) & (a) GDPR):" : "Výběrová řízení a nábor (čl. 6 odst. 1 písm. b) a a) GDPR):"}</strong>{" "}
              {isEn ? "Evaluating applications, reviewing portfolios, and conducting interview communication. Extended retention in talent database is based solely on voluntary consent." : "Posouzení vhodnosti uchazeče o otevřené pozice, vedení výběrového řízení a komunikace. Delší uchování v databázi talentů pro budoucí příležitosti probíhá výhradně se souhlasem uchazeče."}
            </li>
            <li>
              <strong>{isEn ? "Legitimate interest (Art. 6(1)(f) GDPR):" : "Oprávněný zájem správce (čl. 6 odst. 1 písm. f) GDPR):"}</strong>{" "}
              {isEn ? "Protecting web infrastructure against abuse, managing B2B communications, assessing inquiries (including the IP address and approximate location of the submitter), and basic service telemetry." : "Zajištění stability a bezpečnosti webových serverů, ochrana před zneužitím, posouzení poptávek (včetně IP adresy a přibližné lokality odesílatele) a běžná B2B komunikace."}
            </li>
            <li>
              <strong>{isEn ? "Legal compliance (Art. 6(1)(c) GDPR):" : "Plnění právních povinností (čl. 6 odst. 1 písm. c) GDPR):"}</strong>{" "}
              {isEn ? "Statutory accounting and tax compliance under Czech law." : "Uchovávání účetních a daňových záznamů dle platné legislativy ČR."}
            </li>
          </ul>
        </section>

        {/* Section 4: Data Recipients & Transfers */}
        <section>
          <h2 style={{ color: "#0c0c0d", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
            {isEn ? "4. Data Recipients & International Transfers (Art. 13 GDPR)" : "4. Příjemci osobních údajů a předávání do třetích zemí"}
          </h2>
          <p>
            {isEn
              ? "To ensure technical infrastructure, security, and communication, the Controller engages certified sub-processors:"
              : "Správce pro zajištění běhu webu, bezpečnosti a komunikace využívá prověřené zpracovatele:"}
          </p>
          <ul style={{ paddingLeft: 20, margin: "10px 0" }}>
            <li>
              <strong>Vercel Inc.</strong> (USA / EU) — {isEn ? "Hosting platform, Edge computing, web delivery, and, with your consent, aggregated traffic measurement without cookies (Vercel Web Analytics)." : "Platforma pro hosting webové aplikace, Edge compute, doručování obsahu a se souhlasem souhrnné měření návštěvnosti bez cookies (Vercel Web Analytics)."}
            </li>
            <li>
              <strong>Supabase Inc.</strong> (AWS Frankfurt, EU) — {isEn ? "Relational database, secure authentication, and storage (EU Frankfurt region)." : "Databázové úložiště, správa autentizace a zabezpečené úložiště dat v regionu Frankfurt (Německo)."}
            </li>
            <li>
              <strong>Google Ireland Ltd. / Google LLC</strong> (EU / USA) — {isEn ? "Google Analytics 4 for aggregated, pseudonymous usage measurement." : "Měření návštěvnosti a agregované telemetrie (Google Analytics 4)."}
            </li>
            <li>
              <strong>Resend, Inc.</strong> (USA) — {isEn ? "Delivery of transactional and notification e-mails." : "Doručování transakčních a notifikačních e-mailů."}
            </li>
            <li>
              <strong>Google Ireland Ltd. / Google LLC</strong> (EU / USA) — {isEn ? "Google Sheets for internal lead records." : "Google Sheets pro interní evidenci poptávek."}
            </li>
            <li>
              <strong>Calendly LLC</strong> (USA) — {isEn ? "Consultation scheduling." : "Nástroj pro online rezervaci termínů technických konzultací a auditů."}
            </li>
            <li>
              <strong>{isEn ? "Enterprise AI Providers (solely per client agreement & specification):" : "Poskytovatelé cloudových AI modelů (výhradně dle konkrétního zadání klienta):"}</strong>{" "}
              {isEn ? "OpenAI LLC, Anthropic PBC, or Microsoft Azure EU. We use commercial/enterprise API endpoints where vendors contractually guarantee that client data is not used for model training. Based on client requirements, we configure zero data retention policies or deploy self-hosted open-weight models (e.g. Llama) directly on the client's isolated on-premise infrastructure with zero external data transfer." : "OpenAI LLC, Anthropic PBC nebo Microsoft Azure EU. Využíváme komerční business API rozhraní, u kterých poskytovatelé smluvně garantují vyloučení klientských dat z trénování modelů. Dle bezpečnostních požadavků klienta nastavujeme Zero Data Retention pravidla nebo nasazujeme lokální open-weight modely (např. Llama) přímo na privátní on-premise infrastruktuře klienta s nulovým přenosem dat ven."}
            </li>
          </ul>
          <p style={{ fontSize: 13.5, color: "#4b4b55", marginTop: 8 }}>
            {isEn
              ? "For data transfers to sub-processors based in the United States, compliance is ensured pursuant to the EU-U.S. Data Privacy Framework (DPF) adequacy decision and European Commission Standard Contractual Clauses (SCCs)."
              : "Předávání osobních údajů zpracovatelům v USA je právně podloženo certifikací v rámci EU-U.S. Data Privacy Framework (DPF) nebo Standardními smluvními doložkami Evropské komise (SCC), které zaručují odpovídající úroveň ochrany."}
          </p>
        </section>

        {/* Section 5: Zero Retention */}
        <section style={{ background: "rgba(4, 120, 87, 0.04)", border: "1px solid rgba(4, 120, 87, 0.2)", borderRadius: 8, padding: 20 }}>
          <h2 style={{ color: "#047857", fontSize: 18, fontWeight: 700, margin: "0 0 10px" }}>
            {isEn ? "5. Zero Data Retention & AI Inference Security" : "5. Zásada Zero Data Retention a ochrana firemních dat"}
          </h2>
          <p style={{ margin: 0 }}>
            {isEn ? (
              <>
                AerisQ operates under strict data sovereignty principles. <strong>Your operational data, blueprints, engineering drawings, accounting documents, and internal inquiries are NEVER used to train public or third-party AI models</strong>. For sensitive deployments, we run self-hosted open-weight models on the client&apos;s isolated infrastructure with zero external data transfer.
              </>
            ) : (
              <>
                AerisQ dodržuje přísná pravidla ochrany klientských dat. <strong>Vaše provozní data, technické výkresy, výkazy výměr, účetní doklady ani interní dotazy nejsou NIKDY použity k trénování veřejných modelů umělé inteligence</strong> (ani komerčních platforem, ani otevřených modelů). U citlivých provozů nasazujeme modely na privátním hardwaru v izolované síti bez připojení k internetu.
              </>
            )}
          </p>
        </section>

        {/* Section 6 */}
        <section>
          <h2 style={{ color: "#0c0c0d", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
            {isEn ? "6. Data Retention Period" : "6. Doba uchovávání údajů"}
          </h2>
          <p>
            {isEn
              ? "Personal data from inquiries is retained for the duration of negotiations or for a maximum of 12 months if no engagement is initiated. Job applicant CVs are stored for the duration of the hiring process (up to 6 months after conclusion), unless explicit consent for extended retention is given. In the event of contract execution, billing and project records are retained for the statutory period required by accounting and tax laws (typically 10 years). Technical access logs are purged within 30 days."
              : "Osobní údaje z poptávkových formulářů uchováváme po dobu jednání o zakázce, nejdéle však 12 měsíců, nedojde-li k uzavření smlouvy. Životopisy uchazečů o zaměstnání uchováváme po dobu výběrového řízení (nejdéle 6 měsíců od jeho skončení), pokud uchazeč neudělil souhlas s delším zařazením do databáze. V případě realizace zakázky jsou smluvní a daňové doklady uchovávány po dobu stanovenou právními předpisy (zpravidla 10 let). Technické provozní logy jsou automaticky mazány do 30 dnů."}
          </p>
        </section>

        {/* Section 7 */}
        <section>
          <h2 style={{ color: "#0c0c0d", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
            {isEn ? "7. Your Rights Under GDPR" : "7. Vaše práva podle GDPR"}
          </h2>
          <p>
            {isEn
              ? "In connection with personal data processing, you have the following rights:"
              : "V souvislosti se zpracováním osobních údajů máte následující práva:"}
          </p>
          <ul style={{ paddingLeft: 20, margin: "10px 0" }}>
            <li>
              <strong>{isEn ? "Right of access:" : "Právo na přístup k osobním údajům:"}</strong>{" "}
              {isEn
                ? "The right to obtain confirmation on whether your data is being processed, and to receive information pursuant to Art. 15 GDPR."
                : "Právo získat od správce potvrzení, zda jsou vaše osobní údaje zpracovávány, a na poskytnutí informací dle čl. 15 GDPR."}
            </li>
            <li>
              <strong>{isEn ? "Right to rectification:" : "Právo na opravu:"}</strong>{" "}
              {isEn
                ? "The right to have inaccurate personal data rectified and incomplete data completed without undue delay."
                : "Právo na to, aby správce bez zbytečného odkladu opravil nepřesné osobní údaje a doplnil neúplné údaje."}
            </li>
            <li>
              <strong>{isEn ? "Right to erasure:" : "Právo na výmaz:"}</strong>{" "}
              {isEn
                ? "The right to have personal data erased without undue delay if it is no longer required for the purpose or was processed unlawfully."
                : "Právo na to, aby správce bez zbytečného odkladu vymazal osobní údaje, pokud již nejsou potřebné pro stanovený účel nebo byly zpracovány protiprávně."}
            </li>
            <li>
              <strong>{isEn ? "Right to restriction of processing:" : "Právo na omezení zpracování:"}</strong>{" "}
              {isEn
                ? "The right to restrict data processing under conditions defined in Art. 18 GDPR."
                : "Právo na omezení zpracování v případech vymezených v čl. 18 GDPR."}
            </li>
            <li>
              <strong>{isEn ? "Right to data portability:" : "Právo na přenositelnost údajů:"}</strong>{" "}
              {isEn
                ? "The right to receive your personal data in a structured, commonly used, and machine-readable format."
                : "Právo získat osobní údaje ve strukturovaném, běžně používaném a strojově čitelném formátu."}
            </li>
            <li>
              <strong>{isEn ? "Right to object:" : "Právo vznést námitku:"}</strong>{" "}
              {isEn
                ? "The right to object at any time to processing based on legitimate interests."
                : "Právo kdykoli vznést námitku proti zpracování založenému na oprávněném zájmu správce."}
            </li>
          </ul>
          <p style={{ marginTop: 12 }}>
            {isEn ? (
              <>
                To exercise any of these rights, contact the Controller at{" "}
                <a href="mailto:petr@aerisq.cz" style={{ color: "#047857", textDecoration: "none" }}>
                  petr@aerisq.cz
                </a>.
              </>
            ) : (
              <>
                Pro uplatnění kteréhokoliv z výše uvedených práv se obraťte na správce prostřednictvím e-mailu{" "}
                <a href="mailto:petr@aerisq.cz" style={{ color: "#047857", textDecoration: "none" }}>
                  petr@aerisq.cz
                </a>.
              </>
            )}
          </p>
        </section>

        {/* Section 8: Cookies */}
        <section>
          <h2 style={{ color: "#0c0c0d", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
            {isEn ? "8. Cookies & Web Telemetry" : "8. Soubory cookies a telemetrie"}
          </h2>
          <p>
            {isEn ? (
              <>
                Our website uses essential technical cookies for reliable operation and optional analytics cookies to measure visits in an aggregated and pseudonymous manner (Google Analytics 4).
                You can review, modify, or revoke your consent at any time via{" "}
                <CookieSettingsTrigger style={{ color: "#047857", textDecoration: "underline", textUnderlineOffset: 3 }}>
                  Cookie Settings
                </CookieSettingsTrigger>{" "}
                or read our comprehensive{" "}
                <Link href={isEn ? "/cookies?lang=en" : "/cookies"} style={{ color: "#047857", textDecoration: "underline", textUnderlineOffset: 3 }}>
                  Cookie Policy
                </Link>.
              </>
            ) : (
              <>
                Web aerisq.cz využívá nezbytné technické cookies pro spolehlivé fungování rozhraní a volitelné analytické cookies pro agregované a pseudonymizované měření návštěvnosti (Google Analytics 4).
                Svůj souhlas můžete kdykoliv změnit či odvolat v{" "}
                <CookieSettingsTrigger style={{ color: "#047857", textDecoration: "underline", textUnderlineOffset: 3 }}>
                  Nastavení cookies
                </CookieSettingsTrigger>{" "}
                nebo si přečíst podrobné informace v samostatných{" "}
                <Link href={isEn ? "/cookies?lang=en" : "/cookies"} style={{ color: "#047857", textDecoration: "underline", textUnderlineOffset: 3 }}>
                  Zásadách souborů cookies
                </Link>.
              </>
            )}
          </p>
        </section>
      </div>
    </main>
    </LightPage>
  );
}
