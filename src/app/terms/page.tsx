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
                  feasibility audits, pilot deployments, and technical advisory provided by <strong>Petr Žák</strong> (operator of the
                  AerisQ technology platform and engineering services, registered sole proprietor / independent contractor, ID: 24016926, based in the
                  Czech Republic, email: <a href="mailto:petr@aerisq.cz" style={{ color: "#34d399", textDecoration: "none" }}>petr@aerisq.cz</a>,
                  hereinafter &quot;AerisQ&quot; or &quot;Provider&quot;) to corporate clients (&quot;Client&quot;).
                  AerisQ engages exclusively in B2B engineering services; our offerings are not directed at retail consumers.
                </>
              ) : (
                <>
                  Tyto Všeobecné obchodní podmínky upravují poskytování softwarového vývoje, integrace systémů umělé inteligence,
                  posouzení proveditelnosti, pilotních implementací a technických konzultací poskytovaných <strong>Petrem Žákem</strong> (provozovatel
                  technologické platformy a inženýrských služeb AerisQ, podnikající fyzická osoba zapsaná v živnostenském rejstříku, IČO: 24016926, se sídlem v České republice,
                  kontaktní e-mail: <a href="mailto:petr@aerisq.cz" style={{ color: "#34d399", textDecoration: "none" }}>petr@aerisq.cz</a>,
                  dále jen &bdquo;AerisQ&ldquo; nebo &bdquo;Poskytovatel&ldquo;) firemním zákazníkům (&bdquo;Objednatel&ldquo;).
                  Všechny smluvní vztahy jsou uzavírány výhradně v režimu B2B (mezi podnikateli).
                </>
              )}
            </p>
          </section>

          {/* Section 2: Feasibility, Pilot & Guarantee */}
          <section style={{ background: "rgba(52, 211, 153, 0.04)", border: "1px solid rgba(52, 211, 153, 0.2)", borderRadius: 8, padding: 22 }}>
            <h2 style={{ color: "#34d399", fontSize: 18, fontWeight: 700, margin: "0 0 10px" }}>
              {isEn ? "2. Feasibility Scoping, 14-Day Pilot Structure & Satisfaction Guarantee" : "2. Posouzení proveditelnosti, struktura 14denního pilotu a podmínky garance"}
            </h2>
            <div style={{ margin: 0, lineHeight: 1.6, display: "flex", flexDirection: "column", gap: 12 }}>
              {isEn ? (
                <>
                  <p style={{ margin: 0 }}>
                    Initial technical consultation and basic feasibility review (checking ERP endpoints and workflow bottlenecks) are provided <strong>free of charge and without obligation</strong>.
                    Upon mutual agreement, the engagement proceeds to a structured 14-day production pilot consisting of two distinct pricing components:
                  </p>
                  <ul style={{ paddingLeft: 20, margin: 0 }}>
                    <li>
                      <strong>Infrastructure &amp; Setup Fee:</strong> Covers direct technical expenditure for configuring isolated environments, secure API bridges, and repository provisioning. This fee is fixed, non-refundable, and payable prior to project kickoff.
                    </li>
                    <li>
                      <strong>Implementation Success Fee:</strong> Subject to our <strong>100% satisfaction guarantee</strong>. If the delivered pilot fails to demonstrate the agreed acceptance criteria within the 14-day evaluation window, the Client is not billed this fee.
                    </li>
                  </ul>
                  <p style={{ margin: 0 }}>
                    <strong>Mandatory Conditions for Guarantee Validity:</strong>
                    <br />
                    1. <em>Signed Acceptance Criteria:</em> Acceptance benchmarks (e.g., specific processing time compression or data extraction precision) must be strictly quantifiable and signed in writing by both parties prior to kickoff.
                    <br />
                    2. <em>Timely Data &amp; Credentials:</em> The Client undertakes to provide test files, schema documentation, and read-only / staging API credentials within 3 business days of kickoff.
                    <br />
                    3. <em>Designated Validator:</em> The Client appoints a dedicated specialist (production engineer, tech lead, or operations manager) available for iterative feedback. Lack of timely client cooperation voids the satisfaction guarantee.
                  </p>
                </>
              ) : (
                <>
                  <p style={{ margin: 0 }}>
                    Úvodní 20minutová technická konzultace a základní posouzení proveditelnosti (prověření rozhraní ERP, struktury dat a úzkých hrdel) probíhá <strong>zcela bezplatně a nezávazně</strong>.
                    Při oboustranné shodě následuje 14denní funkční pilotní projekt rozdělený do dvou transparentních složek:
                  </p>
                  <ul style={{ paddingLeft: 20, margin: 0 }}>
                    <li>
                      <strong>Poplatek za přípravu infrastruktury (Setup Fee):</strong> Pokrývá přímé technické náklady na konfiguraci izolovaného běhového prostředí, zabezpečených API můstků a inicializaci repozitáře. Tento poplatek je fixní, nevratný a splatný před zahájením prací.
                    </li>
                    <li>
                      <strong>Implementační poplatek za pilotní řešení (Success Fee):</strong> Podléhá naší <strong>100% garanci spokojenosti</strong>. Pokud pilot ve 14denní lhůtě neprokáže sjednaná akceptační kritéria, tato částka se Objednateli neúčtuje.
                    </li>
                  </ul>
                  <p style={{ margin: 0 }}>
                    <strong>Podmínky platnosti garance spokojenosti:</strong>
                    <br />
                    1. <em>Písemná akceptační kritéria:</em> Cílová kritéria (např. konkrétní zkrácení doby odbavení nebo parametry vytěžení) musí být exaktně měřitelná a oboustranně písemně odsouhlasena před zahájením prací.
                    <br />
                    2. <em>Včasné dodání dat a přístupů:</em> Objednatel se zavazuje dodat testovací data, vzorky dokumentů a přístupy do testovacího či read-only rozhraní ERP nejpozději do 3 pracovních dnů od kickoffu.
                    <br />
                    3. <em>Určení odpovědné osoby pro validaci:</em> Objednatel určí konkrétního odborného pracovníka (technologa, vedoucího IT či provozu) pro průběžnou kontrolu výstupů. Neposkytnutí potřebné součinnosti ze strany Objednatele vylučuje uplatnění garance.
                  </p>
                </>
              )}
            </div>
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
                <strong>{isEn ? "Phase 1 — Feasibility Scoping & Acceptance Criteria (1–3 days):" : "Fáze 1 — Posouzení proveditelnosti a zadání (1–3 dny):"}</strong>{" "}
                {isEn ? "Free technical consultation, NDA execution, read-only ERP access validation, and definition of measurable acceptance criteria for the pilot." : "Bezplatná úvodní konzultace, podpis NDA, prověření read-only či testovacího přístupu do ERP a stanovení písemných akceptačních kritérií pilotu."}
              </li>
              <li>
                <strong>{isEn ? "Phase 2 — Functional 14-Day Production Pilot (up to 14 business days):" : "Fáze 2 — Funkční produkční pilot (do 14 pracovních dnů):"}</strong>{" "}
                {isEn ? "Deployment of the first assistive agent operating live over real data with human-in-the-loop validation, backed by our 100% satisfaction guarantee." : "Nasazení prvního asistivního agenta do ostrého provozu (v asistivním režimu s lidským schválením) za fixní cenu s garancí splnění dohodnutých kritérií."}
              </li>
              <li>
                <strong>{isEn ? "Phase 3 — Full Scale Deployment, Code Handover & SLA:" : "Fáze 3 — Škálování, předání kódu a servisní podpora:"}</strong>{" "}
                {isEn ? "Full operational deployment, 100% source code transfer, end-to-end integration testing, team onboarding, and dedicated SLA coverage." : "Kompletní nasazení systému, předání 100 % zdrojového kódu a dokumentace, zaškolení pracovníků a volitelná servisní smlouva (SLA)."}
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
