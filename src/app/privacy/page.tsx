import Link from "next/link";
import { resolveLang } from "@/lib/i18n";

export const metadata = {
  title: "Zásady ochrany osobních údajů — AerisQ",
  description:
    "Zásady zpracování a ochrany osobních údajů společnosti AerisQ v souladu s GDPR a českým právním řádem.",
};

export default async function PrivacyPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const lang = resolveLang((await searchParams).lang);
  const isEn = lang === "en";

  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "40px 24px 80px", width: "100%" }}>
        <div style={{ marginBottom: 32 }}>
          <Link
            href={isEn ? "/?lang=en" : "/"}
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: 12,
              color: "#34d399",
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
              color: "#71717a",
              letterSpacing: ".06em",
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            {isEn ? "LEGAL · GDPR & DATA GOVERNANCE" : "PRÁVNÍ DOKUMENTACE · GDPR A BEZPEČNOST DAT"}
          </div>
          <h1
            style={{
              fontFamily: "'Geist', sans-serif",
              fontSize: "clamp(28px, 4vw, 42px)",
              fontWeight: 800,
              letterSpacing: "-.03em",
              margin: 0,
              color: "#fafafa",
            }}
          >
            {isEn ? "Privacy Policy & Data Protection" : "Zásady ochrany osobních údajů"}
          </h1>
          <p
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: 12,
              color: "#a1a1aa",
              marginTop: 12,
            }}
          >
            {isEn ? "Last updated: October 2026 · Valid for EU & EEA operations" : "Poslední aktualizace: Říjen 2026 · Platné pro EU a ČR"}
          </p>
        </div>

        <div
          style={{
            background: "rgba(255, 255, 255, 0.02)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: 12,
            padding: "clamp(24px, 4vw, 40px)",
            lineHeight: 1.75,
            fontSize: 15,
            color: "#d4d4d8",
            display: "flex",
            flexDirection: "column",
            gap: 32,
          }}
        >
          {/* Section 1 */}
          <section>
            <h2 style={{ color: "#fafafa", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
              {isEn ? "1. Data Controller" : "1. Správce osobních údajů"}
            </h2>
            <p>
              {isEn ? (
                <>
                  The controller of personal data is <strong>Petr Žák</strong> (operator of the AerisQ technology platform and engineering services,
                  registered sole proprietor / independent contractor, ID: 24016926), operating in the Czech Republic and the European Union (&quot;Controller&quot; or &quot;AerisQ&quot;).
                  Contact for data protection and security queries:{" "}
                  <a href="mailto:petr@aerisq.cz" style={{ color: "#34d399", textDecoration: "none" }}>
                    petr@aerisq.cz
                  </a>.
                </>
              ) : (
                <>
                  Správcem osobních údajů je <strong>Petr Žák</strong> (provozovatel technologické platformy a inženýrských služeb AerisQ,
                  podnikající fyzická osoba zapsaná v živnostenském rejstříku, IČO: 24016926), se sídlem v České republice (&bdquo;Správce&ldquo; nebo &bdquo;AerisQ&ldquo;).
                  Kontaktní e-mail pro záležitosti ochrany osobních údajů a informační bezpečnosti:{" "}
                  <a href="mailto:petr@aerisq.cz" style={{ color: "#34d399", textDecoration: "none" }}>
                    petr@aerisq.cz
                  </a>.
                </>
              )}
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 style={{ color: "#fafafa", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
              {isEn ? "2. Scope of Processed Data" : "2. Rozsah zpracovávaných údajů"}
            </h2>
            <p>
              {isEn
                ? "We process only data strictly necessary for providing our technical engineering services, scoping discovery audits, and fulfilling contractual duties:"
                : "Zpracováváme výhradně údaje nezbytné pro poskytování technických inženýrských služeb, přípravu auditů a plnění smluvních závazků:"}
            </p>
            <ul style={{ paddingLeft: 20, margin: "10px 0" }}>
              <li>
                <strong>{isEn ? "Contact and identification details:" : "Kontaktní a identifikační údaje:"}</strong>{" "}
                {isEn ? "Name, surname, business e-mail, phone number, company name, corporate ID (IČO)." : "Jméno, příjmení, pracovní e-mail, telefon, název společnosti, IČO."}
              </li>
              <li>
                <strong>{isEn ? "Inquiry and operational specifications:" : "Údaje z poptávkového formuláře a auditů:"}</strong>{" "}
                {isEn ? "Company website, description of internal workflows, ERP systems in use, estimated ROI metrics, and project requirements." : "Webová stránka, popis interních procesů, používaný ERP/účetní systém, odhad ROI a rozpočtový rámec."}
              </li>
              <li>
                <strong>{isEn ? "Technical log data:" : "Technická telemetrie:"}</strong>{" "}
                {isEn ? "IP address, browser user-agent, and anonymized access timestamps to ensure network security and prevent abuse." : "IP adresa, typ prohlížeče a časové razítko požadavku výhradně pro zajištění síťové bezpečnosti a rate-limitingu."}
              </li>
            </ul>
          </section>

          {/* Section 3: AI and Zero Retention */}
          <section style={{ background: "rgba(52, 211, 153, 0.04)", border: "1px solid rgba(52, 211, 153, 0.2)", borderRadius: 8, padding: 20 }}>
            <h2 style={{ color: "#34d399", fontSize: 18, fontWeight: 700, margin: "0 0 10px" }}>
              {isEn ? "3. Zero Data Retention & AI Inference Security" : "3. Zásada Zero Data Retention a ochrana AI inferencí"}
            </h2>
            <p style={{ margin: 0 }}>
              {isEn ? (
                <>
                  AerisQ strictly enforces enterprise data sovereignty. <strong>Your operational data, source code, manufacturing drawings, cadastral queries, and internal documents are NEVER used to train public AI models</strong> (neither proprietary models like OpenAI/Anthropic nor open-source foundation weights). For sensitive client environments, we deploy strictly on-premise local models (e.g. Llama 3.3, DeepSeek R1) inside the client&apos;s isolated VPC or bare-metal servers with zero external network egress.
                </>
              ) : (
                <>
                  AerisQ uplatňuje striktní suverenitu klientských dat. <strong>Vaše provozní data, výrobní výkresy, výkazy výměr, katastrální dotazy ani interní smluvní dokumentace NEJSOU NIKDY použity pro trénování veřejných modelů umělé inteligence</strong> (ani komerčních platforem typu OpenAI/Anthropic, ani open-source vah). Pro citlivé provozy nasazujeme lokální on-premise modely (např. Llama 3.3, DeepSeek R1) v izolované klientské síti bez jakéhokoliv odchozího spojení do internetu.
                </>
              )}
            </p>
          </section>

          {/* Section 4 */}
          <section>
            <h2 style={{ color: "#fafafa", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
              {isEn ? "4. Legal Grounds for Processing" : "4. Právní základy zpracování"}
            </h2>
            <ul style={{ paddingLeft: 20, margin: 0 }}>
              <li>
                <strong>{isEn ? "Contract negotiation & performance (Art. 6(1)(b) GDPR):" : "Jednání o smlouvě a plnění zakázky (čl. 6 odst. 1 písm. b) GDPR):"}</strong>{" "}
                {isEn ? "Responding to audit requests, preparing architectural blueprints and project delivery." : "Zpracování poptávky auditu, technické specifikace a realizace vývoje."}
              </li>
              <li>
                <strong>{isEn ? "Legitimate interest (Art. 6(1)(f) GDPR):" : "Oprávněný zájem (čl. 6 odst. 1 písm. f) GDPR):"}</strong>{" "}
                {isEn ? "Network protection, fraud prevention, API rate-limiting, and direct B2B communication." : "Ochrana serverů proti DDoS a zneužití formulářů, auditní logy a nezbytná B2B komunikace."}
              </li>
              <li>
                <strong>{isEn ? "Legal compliance (Art. 6(1)(c) GDPR):" : "Plnění zákonných povinností (čl. 6 odst. 1 písm. c) GDPR):"}</strong>{" "}
                {isEn ? "Tax, accounting, and regulatory compliance under Czech statutory law." : "Uchovávání účetních a daňových dokladů dle platných zákonů ČR."}
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section>
            <h2 style={{ color: "#fafafa", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
              {isEn ? "5. Retention Period" : "5. Doba uchovávání údajů"}
            </h2>
            <p>
              {isEn
                ? "Data submitted through web audit forms is retained for a maximum of 12 months unless a commercial engagement is initiated, in which case project records are archived for the duration of the contract and statutory warranty/tax periods (typically 10 years for accounting records). Technical request logs are purged within 30 days."
                : "Údaje z poptávkových auditních formulářů uchováváme po dobu maximálně 12 měsíců, nedojde-li k navázání spolupráce. Při realizaci zakázky jsou smluvní a daňové doklady uchovávány po dobu stanovenou zákonem o účetnictví a DPH (zpravidla 10 let). Technické provozní logy jsou automaticky promazávány do 30 dnů."}
            </p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 style={{ color: "#fafafa", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
              {isEn ? "6. Data Subject Rights" : "6. Vaše práva podle GDPR"}
            </h2>
            <p>
              {isEn
                ? "Under the GDPR, you have the right to request access to your personal data, rectify inaccuracies, request erasure ('right to be forgotten'), restrict processing, object to processing based on legitimate interests, and data portability. To exercise any of these rights, contact us at petr@aerisq.cz. You also have the right to lodge a complaint with the supervisory authority:"
                : "Podle nařízení GDPR máte právo požadovat přístup ke svým osobním údajům, jejich opravu, výmaz (&bdquo;právo být zapomenut&ldquo;), omezení zpracování, vznést námitku a právo na přenositelnost. Pro uplatnění těchto práv nás kontaktujte na petr@aerisq.cz. Dále máte právo podat stížnost u dozorového úřadu:"}
            </p>
            <p style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13, color: "#a1a1aa", marginTop: 8 }}>
              {isEn
                ? "Office for Personal Data Protection (Úřad pro ochranu osobních údajů — ÚOOÚ)\nPplk. Sochora 27, 170 00 Prague 7, Czech Republic · Website: https://uoou.gov.cz"
                : "Úřad pro ochranu osobních údajů (ÚOOÚ)\nPplk. Sochora 27, 170 00 Praha 7 · Web: https://uoou.gov.cz"}
            </p>
          </section>
        </div>
      </main>
  );
}
