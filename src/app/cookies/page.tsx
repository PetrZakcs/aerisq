import type { Metadata } from "next";
import Link from "next/link";
import { resolveLang } from "@/lib/i18n";
import CookieSettingsTrigger from "@/components/ui/CookieSettingsTrigger";
import { LightPage } from "@/components/light/LightChrome";

export const metadata: Metadata = {
  title: "Zásady používání souborů cookies — AerisQ",
  description:
    "Podrobný přehled souborů cookies využívaných na webu AerisQ, jejich účel, doba uložení a možnosti správy souhlasu v souladu s GDPR a českou legislativou.",
  alternates: {
    canonical: "https://aerisq.cz/cookies",
    languages: {
      cs: "https://aerisq.cz/cookies",
      en: "https://aerisq.cz/cookies?lang=en",
    },
  },
  openGraph: {
    title: "Zásady používání souborů cookies — AerisQ",
    description: "Podrobný přehled souborů cookies využívaných na webu AerisQ, jejich účel, doba uložení a možnosti správy souhlasu v souladu s GDPR a českou legislativou.",
    url: "https://aerisq.cz/cookies",
    siteName: "AerisQ",
    type: "website",
    images: [{ url: "https://aerisq.cz/og-image.png", width: 1200, height: 630, alt: "Zásady používání souborů cookies — AerisQ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zásady používání souborů cookies — AerisQ",
    description: "Podrobný přehled souborů cookies využívaných na webu AerisQ, jejich účel, doba uložení a možnosti správy souhlasu v souladu s GDPR a českou legislativou.",
    images: ["https://aerisq.cz/og-image.png"],
  },
};

export default async function CookiesPage({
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
          {isEn ? "LEGAL · COOKIE POLICY & TELEMETRY" : "PRÁVNÍ DOKUMENTACE · ZÁSADY SOUBORŮ COOKIES"}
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
          {isEn ? "Cookie Policy & Telemetry" : "Zásady používání souborů cookies"}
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
        {/* Interactive Consent Trigger Banner */}
        <div
          style={{
            background: "rgba(4, 120, 87, 0.06)",
            border: "1px solid rgba(4, 120, 87, 0.25)",
            borderRadius: 10,
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 18,
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: "1 1 340px" }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#0c0c0d", marginBottom: 4 }}>
              {isEn ? "Current Cookie Consent Settings" : "Vaše aktuální nastavení souhlasu"}
            </div>
            <div style={{ fontSize: 13, color: "#4b4b55", lineHeight: 1.55 }}>
              {isEn
                ? "You can change or revoke your cookie choices at any time directly in our interactive panel."
                : "Své preference můžete kdykoliv zkontrolovat, upravit nebo odvolat přímo v interaktivním dialogu."}
            </div>
          </div>
          <CookieSettingsTrigger
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: 12.5,
              fontWeight: 700,
              color: "#ffffff",
              background: "#047857",
              border: "1px solid #047857",
              borderRadius: 8,
              padding: "10px 18px",
              cursor: "pointer",
              boxShadow: "0 0 16px rgba(4, 120, 87, 0.2)",
            }}
          >
            {isEn ? "Open Cookie Settings ↗" : "Změnit nastavení cookies ↗"}
          </CookieSettingsTrigger>
        </div>

        {/* Section 1 */}
        <section>
          <h2 style={{ color: "#0c0c0d", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
            {isEn ? "1. What Are Cookies" : "1. Co jsou soubory cookies"}
          </h2>
          <p>
            {isEn ? (
              <>
                Cookies are small text files placed on your computer, smartphone, or tablet when you browse websites.
                They allow the site to remember your actions and preferences (such as your chosen language, layout
                preferences, and active sessions) over a period of time, ensuring optimal browsing ergonomics and
                security without repeatedly asking for your settings on every page visit.
              </>
            ) : (
              <>
                Cookies jsou malé textové soubory, které se ukládají do vašeho počítače, telefonu nebo jiného zařízení
                při návštěvě webových stránek. Umožňují webu zapamatovat si informace o vaší návštěvě — například
                zvolený jazyk rozhraní, nastavení soukromí a technické stavové informace —, což usnadňuje a zabezpečuje
                vaše další prohlížení webu.
              </>
            )}
          </p>
        </section>

        {/* Section 2 */}
        <section>
          <h2 style={{ color: "#0c0c0d", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
            {isEn ? "2. Categories of Cookies We Use" : "2. Kategorie souborů cookies na webu AerisQ"}
          </h2>
          <p>
            {isEn
              ? "We classify cookies into three distinct functional categories in accordance with EU regulations:"
              : "Na webu aerisq.cz rozdělujeme soubory cookies do tří transparentních kategorií v souladu s legislativou EU:"}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 12 }}>
            <div style={{ background: "rgba(12, 12, 13, 0.03)", padding: 18, borderRadius: 8, border: "1px solid rgba(12, 12, 13, 0.08)" }}>
              <div style={{ color: "#047857", fontWeight: 700, fontSize: 15, marginBottom: 4 }}>
                {isEn ? "A) Essential (Technical) Cookies — Always Active" : "A) Nezbytné (technické) cookies — Vždy aktivní"}
              </div>
              <p style={{ margin: 0, fontSize: 13.5, color: "#4b4b55", lineHeight: 1.6 }}>
                {isEn
                  ? "Crucial for fundamental security and usability. They enable page navigation, protect web endpoints against DDoS abuse, preserve your language choice (CS/EN), and remember your cookie consent preferences. These cookies cannot be deactivated as the website cannot operate without them."
                  : "Nezbytné pro základní bezpečnost a provoz webu. Umožňují spolehlivou navigaci, chrání formuláře před zneužitím, uchovávají volbu jazyka (CS/EN) a zaznamenávají stav vašeho souhlasu s cookies. Tyto cookies nelze vypnout, protože bez nich by web nemohl správně fungovat."}
              </p>
            </div>

            <div style={{ background: "rgba(12, 12, 13, 0.03)", padding: 18, borderRadius: 8, border: "1px solid rgba(12, 12, 13, 0.08)" }}>
              <div style={{ color: "#0c0c0d", fontWeight: 700, fontSize: 15, marginBottom: 4 }}>
                {isEn ? "B) Analytics & Telemetry Cookies — Optional" : "B) Analytické cookies & telemetrie — Volitelné"}
              </div>
              <p style={{ margin: 0, fontSize: 13.5, color: "#4b4b55", lineHeight: 1.6 }}>
                {isEn
                  ? "Help us measure traffic volume, session duration, and page responsiveness in an aggregated, pseudonymous manner (Vercel Web Analytics, Google Analytics 4). They allow us to optimize server rendering speed, fix layout issues, and improve technical documentation. They are stored only if you grant explicit consent."
                  : "Pomáhají nám agregovaně a pseudonymizovaně měřit návštěvnost, dobu zobrazení a odezvu stránek (Vercel Web Analytics, Google Analytics 4). Slouží k technické optimalizaci rychlosti načítání a ergonomie rozhraní. Tyto cookies jsou ukládány výhradně na základě vašeho výslovného souhlasu."}
              </p>
            </div>

            <div style={{ background: "rgba(12, 12, 13, 0.03)", padding: 18, borderRadius: 8, border: "1px solid rgba(12, 12, 13, 0.08)" }}>
              <div style={{ color: "#0c0c0d", fontWeight: 700, fontSize: 15, marginBottom: 4 }}>
                {isEn ? "C) Marketing Cookies — Optional" : "C) Marketingové cookies — Volitelné"}
              </div>
              <p style={{ margin: 0, fontSize: 13.5, color: "#4b4b55", lineHeight: 1.6 }}>
                {isEn
                  ? "Used to gauge the effectiveness of educational content and campaigns. AerisQ currently runs zero external advertising retargeting pixels (e.g. Meta Pixel, TikTok). Any future marketing integrations remain strictly opt-in."
                  : "Slouží k vyhodnocení dosahu a efektivity odborných článků a ukázkových řešení. Na webu aerisq.cz v současné době neprovozujeme žádné sledovací reklamní sítě třetích stran (Meta Pixel apod.). Tyto cookies jsou ukládány pouze s vaším souhlasem."}
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Exact Table of Cookies */}
        <section>
          <h2 style={{ color: "#0c0c0d", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
            {isEn ? "3. Exact List of Cookies Used on aerisq.cz" : "3. Konkrétní přehled souborů cookies na webu"}
          </h2>
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: 13,
                fontFamily: "'Geist', sans-serif",
                marginTop: 8,
              }}
            >
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(12, 12, 13, 0.15)", textAlign: "left" }}>
                  <th style={{ padding: "10px 12px", color: "#0c0c0d", fontFamily: "'Geist Mono', monospace" }}>{isEn ? "Name" : "Název"}</th>
                  <th style={{ padding: "10px 12px", color: "#0c0c0d" }}>{isEn ? "Category" : "Kategorie"}</th>
                  <th style={{ padding: "10px 12px", color: "#0c0c0d" }}>{isEn ? "Provider" : "Poskytovatel"}</th>
                  <th style={{ padding: "10px 12px", color: "#0c0c0d" }}>{isEn ? "Duration" : "Expirace"}</th>
                  <th style={{ padding: "10px 12px", color: "#0c0c0d" }}>{isEn ? "Purpose" : "Účel"}</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(12, 12, 13, 0.06)" }}>
                  <td style={{ padding: "10px 12px", fontFamily: "'Geist Mono', monospace", color: "#047857" }}>aerisq_cookie_consent</td>
                  <td style={{ padding: "10px 12px" }}>{isEn ? "Essential" : "Nezbytné"}</td>
                  <td style={{ padding: "10px 12px" }}>AerisQ (1st party)</td>
                  <td style={{ padding: "10px 12px" }}>{isEn ? "12 months" : "12 měsíců"}</td>
                  <td style={{ padding: "10px 12px" }}>{isEn ? "Saves your cookie consent choices" : "Uchovává stav vašeho souhlasu s cookies"}</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(12, 12, 13, 0.06)" }}>
                  <td style={{ padding: "10px 12px", fontFamily: "'Geist Mono', monospace", color: "#047857" }}>aerisq_lang</td>
                  <td style={{ padding: "10px 12px" }}>{isEn ? "Essential" : "Nezbytné"}</td>
                  <td style={{ padding: "10px 12px" }}>AerisQ (1st party)</td>
                  <td style={{ padding: "10px 12px" }}>{isEn ? "12 months" : "12 měsíců"}</td>
                  <td style={{ padding: "10px 12px" }}>{isEn ? "Remembers language preference (CS/EN)" : "Pamatuje si zvolený jazyk rozhraní (CS/EN)"}</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(12, 12, 13, 0.06)" }}>
                  <td style={{ padding: "10px 12px", fontFamily: "'Geist Mono', monospace", color: "#4b4b55" }}>_ga, _ga_*</td>
                  <td style={{ padding: "10px 12px" }}>{isEn ? "Analytics" : "Analytické"}</td>
                  <td style={{ padding: "10px 12px" }}>Google Analytics</td>
                  <td style={{ padding: "10px 12px" }}>{isEn ? "24h – 2 years" : "24 h – 2 roky"}</td>
                  <td style={{ padding: "10px 12px" }}>{isEn ? "Pseudonymous traffic volume measurement (opt-in only)" : "Pseudonymizované měření návštěvnosti (pouze při souhlasu)"}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 4 */}
        <section>
          <h2 style={{ color: "#0c0c0d", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
            {isEn ? "4. Legal Grounds for Processing" : "4. Právní základy zpracování"}
          </h2>
          <ul style={{ paddingLeft: 20, margin: 0 }}>
            <li>
              <strong>{isEn ? "Technical cookies:" : "Technické cookies:"}</strong>{" "}
              {isEn
                ? "Processed pursuant to legitimate interest (Art. 6(1)(f) GDPR) and § 89(3) of Czech Act No. 127/2005 Coll. (Electronic Communications Act) for secure and functional web transmission."
                : "Ukládány na základě oprávněného zájmu správce (čl. 6 odst. 1 písm. f) GDPR) a § 89 odst. 3 zákona č. 127/2005 Sb., o elektronických komunikacích, pro zajištění funkčního a bezpečného přenosu."}
            </li>
            <li>
              <strong>{isEn ? "Analytics and marketing cookies:" : "Analytické a marketingové cookies:"}</strong>{" "}
              {isEn
                ? "Processed exclusively on the basis of your explicit, voluntary consent (Art. 6(1)(a) GDPR), which you may withdraw at any moment."
                : "Ukládány výhradně na základě vašeho dobrovolného a informovaného souhlasu (čl. 6 odst. 1 písm. a) GDPR), který můžete kdykoliv odvolat."}
            </li>
          </ul>
        </section>

        {/* Section 5 */}
        <section>
          <h2 style={{ color: "#0c0c0d", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
            {isEn ? "5. How to Manage Cookies in Your Browser" : "5. Správa souborů cookies ve vašem prohlížeči"}
          </h2>
          <p>
            {isEn ? (
              <>
                Aside from our on-site settings panel, you can control or delete cookies directly in your browser settings.
                You can configure your browser to block third-party cookies or notify you whenever a cookie is created.
                Detailed guides for common browsers:
              </>
            ) : (
              <>
                Kromě nastavení na našem webu můžete ukládání cookies spravovat také přímo ve svém internetovém prohlížeči.
                Většina prohlížečů umožňuje blokovat cookies třetích stran, automaticky mazat cookies při zavření okna
                nebo nastavit individuální výjimky. Návody pro nejrozšířenější prohlížeče:
              </>
            )}
          </p>
          <ul style={{ paddingLeft: 20, margin: "10px 0" }}>
            <li>Google Chrome: Nastavení → Ochrana soukromí a zabezpečení → Soubory cookie</li>
            <li>Mozilla Firefox: Možnosti → Soukromí a zabezpečení → Cookies a data stránek</li>
            <li>Apple Safari: Předvolby → Soukromí → Blokovat všechny cookies</li>
            <li>Microsoft Edge: Nastavení → Oprávnění pro soubory cookie a data webu</li>
          </ul>
          <p style={{ fontSize: 13, color: "#4b4b55", marginTop: 8 }}>
            {isEn
              ? "Note: Disabling technical cookies entirely in your browser may degrade site layout or prevent forms from submitting properly."
              : "Upozornění: Úplné zablokování technických cookies v prohlížeči může způsobit nestabilitu formulářů nebo nesprávné zobrazení rozhraní."}
          </p>
        </section>

        {/* Section 6 */}
        <section>
          <h2 style={{ color: "#0c0c0d", fontSize: 19, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-.01em" }}>
            {isEn ? "6. Data Controller Contact" : "6. Kontakt na správce"}
          </h2>
          <p>
            {isEn ? (
              <>
                Controller: <strong>Petr Žák</strong>, ID (IČO): 24016926, registered sole proprietor in the Czech Republic.
                <br />
                For any questions regarding cookie handling or privacy, email:{" "}
                <a href="mailto:petr@aerisq.cz" style={{ color: "#047857", textDecoration: "none" }}>
                  petr@aerisq.cz
                </a>.
              </>
            ) : (
              <>
                Správce: <strong>Petr Žák</strong>, IČO: 24016926, podnikající fyzická osoba se sídlem v Praze, Česká republika.
                <br />
                S dotazy k používání cookies a ochraně soukromí se obraťte na:{" "}
                <a href="mailto:petr@aerisq.cz" style={{ color: "#047857", textDecoration: "none" }}>
                  petr@aerisq.cz
                </a>.
              </>
            )}
          </p>
        </section>
      </div>
    </main>
    </LightPage>
  );
}

