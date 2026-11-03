import Link from "next/link";
import { resolveLang } from "@/lib/i18n";

export const metadata = {
  title: "Obchodní podmínky — AerisQ",
  description:
    "Všeobecné obchodní podmínky pro poskytování inženýrských služeb, vývoje softwaru a procesních AI auditů AerisQ.",
};

export default async function TermsPage({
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
            {isEn ? "LEGAL · TERMS OF SERVICE" : "PRÁVNÍ DOKUMENTACE · VŠEOBECNÉ OBCHODNÍ PODMÍNKY"}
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
            {isEn ? "Terms of Service & Engineering Agreement" : "Obchodní podmínky inženýrských služeb"}
          </h1>
          <p
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: 12,
              color: "#a1a1aa",
              marginTop: 12,
            }}
          >
            {isEn ? "Version 2.4 · Effective since October 2026 · Czech Commercial Code compliant" : "Verze 2.4 · Účinnost od října 2026 · V souladu se zákonem č. 89/2012 Sb. (občanský zákoník)"}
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
              {isEn ? "1. Introductory Provisions & Provider Identification" : "1. Úvodní ustanovení a identifikace poskytovatele"}
            </h2>
            <p>
              {isEn ? (
                <>
                  These Terms of Service govern the delivery of software development, artificial intelligence systems integration,
                  operational process audits, and technical advisory provided by <strong>AerisQ s.r.o.</strong> (in formation /
                  represented by Ing. Petr Žák, &quot;AerisQ&quot; or &quot;Provider&quot;) to corporate clients (&quot;Client&quot;).
                  AerisQ engages exclusively in B2B engineering services; our offerings are not directed at retail consumers.
                </>
              ) : (
                <>
                  Tyto Všeobecné obchodní podmínky upravují poskytování softwarového vývoje, integrace systémů umělé inteligence,
                  procesních auditů a technických konzultací společností <strong>AerisQ s.r.o.</strong> (v zakládání / zastoupené
                  Ing. Petrem Žákem, &bdquo;AerisQ&ldquo; nebo &bdquo;Poskytovatel&ldquo;) firemním zákazníkům (&bdquo;Objednatel&ldquo;).
                  Všechny smluvní vztahy jsou uzavírány v režimu B2B (mezi podnikateli).
                </>
              )}
            </p>
          </section>

          {/* Section 2: Discovery Audit Credit */}
          <section style={{ background: "rgba(52, 211, 153, 0.04)", border: "1px solid rgba(52, 211, 153, 0.2)", borderRadius: 8, padding: 20 }}>
            <h2 style={{ color: "#34d399", fontSize: 18, fontWeight: 700, margin: "0 0 10px" }}>
              {isEn ? "2. Discovery Audit & 100% Credit Toward Implementation" : "2. Garance kreditu z Discovery Auditu"}
            </h2>
            <p style={{ margin: 0 }}>
              {isEn ? (
                <>
                  Every new client engagement commences with an in-depth Discovery &amp; Process Audit.
                  <strong> 100% of the fee paid for the Discovery Audit is credited in full against the invoice for subsequent production implementation</strong>.
                  The audit delivers an actionable architectural blueprint, exact ROI quantification, data security posture review, and fixed-price phase estimates.
                  If the client decides not to proceed with development, the entire architectural documentation and process analysis remain their unencumbered property.
                </>
              ) : (
                <>
                  Každá nová zakázka standardně začíná hloubkovým Discovery Auditem procesů a dat.
                  <strong> 100 % částky zaplacené za úvodní audit je v plné výši započteno jako kredit na následný ostrý vývoj a nasazení systému</strong>.
                  Výstupem auditu je technická specifikace, kalkulace reálné návratnosti (ROI), analýza napojení na stávající ERP a přesný harmonogram realizace.
                  Pokud se Objednatel rozhodne ve vývoji nepokračovat, kompletní architektonická dokumentace zůstává v jeho vlastnictví.
                </>
              )}
            </p>
          </section>

          {/* Section 3: 100% IP & Code Ownership */}
          <section>
            <h2 style={{ color: "#fafafa", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
              {isEn ? "3. Intellectual Property & 100% Client Code Ownership" : "3. Práva k duševnímu vlastnictví a vlastnictví kódu"}
            </h2>
            <p>
              {isEn ? (
                <>
                  AerisQ strictly rejects vendor lock-in. <strong>Upon full settlement of the agreed milestone invoices, 100% of all bespoke source code, database schemas, custom automation scripts, API integrations, and documentation created for the Client transfer exclusively to the Client</strong>.
                  The Client is entitled to modify, run, host, or hand over the software to internal staff or third-party maintainers without any recurring licensing royalties owed to AerisQ.
                </>
              ) : (
                <>
                  AerisQ striktně odmítá jakýkoliv vendor lock-in. <strong>Okamžikem úplného zaplacení dohodnutých milníkových plateb přechází 100 % veškerého zakázkového zdrojového kódu, databázových schémat, automatizačních skriptů, API konektorů a technické dokumentace do výhradního vlastnictví a dispozičního práva Objednatele</strong>.
                  Objednatel má právo kód libovolně provozovat, rozvíjet, měnit či svěřit vlastnímu IT týmu nebo třetí straně bez jakýchkoliv licenčních poplatků vůči AerisQ.
                </>
              )}
            </p>
          </section>

          {/* Section 4: Strict Confidentiality & NDA */}
          <section>
            <h2 style={{ color: "#fafafa", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
              {isEn ? "4. Non-Disclosure Agreement (NDA) & Trade Secrets" : "4. Mlčenlivost (NDA) a ochrana obchodního tajemství"}
            </h2>
            <p>
              {isEn
                ? "Both parties undertake to protect all confidential technical, financial, and operational information disclosed during negotiation and execution. AerisQ guarantees that CAD drawings, CNC manufacturing tolerances, pricing matrices, acquisition targets, cadastral research, and proprietary databases will never be shared with third parties or used for external benchmarks without prior express written consent."
                : "Obě smluvní strany se zavazují zachovávat přísnou mlčenlivost o všech důvěrných informacích, výrobních postupech, cenových modelech a obchodních datech, se kterými přijdou do styku. AerisQ garantuje, že žádné výkresy, výrobní tolerance, akviziční plány, katastrální rešerše ani zákaznické databáze nebudou zpřístupněny třetím osobám ani využity pro externí účely."}
            </p>
          </section>

          {/* Section 5: Delivery & Milestones */}
          <section>
            <h2 style={{ color: "#fafafa", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
              {isEn ? "5. Delivery Milestones & Acceptance" : "5. Fázování vývoje a předávací řízení"}
            </h2>
            <ul style={{ paddingLeft: 20, margin: "10px 0" }}>
              <li>
                <strong>{isEn ? "Phase 1 — Discovery & System Blueprint:" : "Fáze 1 — Audit a technická specifikace:"}</strong>{" "}
                {isEn ? "Detailed analysis of existing data silos and ERP endpoints, finalized within 2 to 4 weeks." : "Hloubková analýza stávajících datových toků a ERP rozhraní v horizontu 2 až 4 týdnů."}
              </li>
              <li>
                <strong>{isEn ? "Phase 2 — Functional Production Pilot:" : "Fáze 2 — Funkční produkční pilot:"}</strong>{" "}
                {isEn ? "First high-impact module operating live in production within 14 business days from kickoff." : "Nasazení prvního klíčového modulu na reálný provoz do 14 pracovních dnů od schválení zadání."}
              </li>
              <li>
                <strong>{isEn ? "Phase 3 — Full Scale Deployment & Handover:" : "Fáze 3 — Škálování, předání a zaškolení:"}</strong>{" "}
                {isEn ? "Complete system deployment, automated end-to-end testing, disaster recovery protocols, and team onboarding." : "Kompletní nasazení systému, integrační testy, havarijní plány a zaškolení odpovědných pracovníků."}
              </li>
            </ul>
          </section>

          {/* Section 6: Payment & Warranty */}
          <section>
            <h2 style={{ color: "#fafafa", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
              {isEn ? "6. Payment Terms & SLA Support" : "6. Platební podmínky a servisní podpora (SLA)"}
            </h2>
            <p>
              {isEn
                ? "Invoicing takes place based on agreed milestone completions with standard 14-day payment terms. Ongoing production maintenance and SLA coverage (including priority incident response under 4 hours for critical severity) are governed by dedicated Service Level Agreements tailored to the client's uptime requirements."
                : "Fakturace probíhá na základě schválených milníků se standardní splatností 14 dnů. Následný provozní dohled, aktualizace a servisní podpora (SLA) jsou specifikovány v samostatné smlouvě o podpoře s garantovanou reakční dobou do 4 hodin u kritických incidentů."}
            </p>
          </section>

          {/* Section 7 */}
          <section>
            <h2 style={{ color: "#fafafa", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
              {isEn ? "7. Governing Law & Dispute Resolution" : "7. Rozhodné právo a řešení sporů"}
            </h2>
            <p>
              {isEn
                ? "All contractual relations between AerisQ and the Client are governed exclusively by the laws of the Czech Republic. The parties agree to resolve any disagreements primarily through amicable executive negotiation. Should mutual resolution not be reached, the competent courts of Prague, Czech Republic, hold exclusive jurisdiction."
                : "Veškeré smluvní vztahy mezi AerisQ a Objednatelem se řídí právním řádem České republiky, zejména zákonem č. 89/2012 Sb., občanský zákoník. Případné spory budou přednostně řešeny smírným jednáním statutárních zástupců. Nedojde-li k dohodě, je příslušný věcně a místně příslušný soud v Praze."}
            </p>
          </section>
        </div>
      </main>
  );
}
