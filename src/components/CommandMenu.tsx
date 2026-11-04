"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/components/LangLink";

interface CommandItem {
  id: string;
  category: string;
  title: string;
  subtitle?: string;
  href: string;
  tag?: string;
  isExternal?: boolean;
}

export default function CommandMenu({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const lang = useLang();
  const isCs = lang === "cs";

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const items: CommandItem[] = [
    // Actions & Audit
    {
      id: "audit",
      category: isCs ? "Doporučené akce" : "Quick Actions",
      title: isCs ? "Rezervovat 20min technický audit" : "Book 20-Min Technical Audit",
      subtitle: isCs ? "Nezávazná analýza 1 vašeho provozního procesu" : "Non-binding review of 1 specific process",
      href: isCs ? "/#audit" : "/en#audit",
      tag: "AUDIT",
    },
    {
      id: "roi",
      category: isCs ? "Doporučené akce" : "Quick Actions",
      title: isCs ? "Prediktivní ROI kalkulačka" : "Predictive ROI Calculator",
      subtitle: isCs ? "Interaktivní výpočet úspory nákladů a hodin" : "Interactive calculation of hours and labor savings",
      href: isCs ? "/#kalkulacka" : "/en#kalkulacka",
      tag: "ROI",
    },

    // 2D Interactive Demos
    {
      id: "demo-mfg",
      category: isCs ? "Interaktivní 2D dema" : "Interactive 2D Demos",
      title: isCs ? "Strojírenství & CNC: Kalkulace a výkresy" : "Machining & CNC: Quoting & Drawing Parser",
      subtitle: isCs ? "Vytěžování rozměrů z PDF výkresů a schvalovací panel" : "PDF blueprint extraction and technologist approval",
      href: isCs ? "/demo/strojirenstvi" : "/demo/strojirenstvi?lang=en",
      tag: "2D DEMO",
    },
    {
      id: "demo-ecom",
      category: isCs ? "Interaktivní 2D dema" : "Interactive 2D Demos",
      title: isCs ? "E-commerce & Sklad: Balíkobot a expedice" : "E-Commerce: Courier Dispatch & Returns",
      subtitle: isCs ? "Wave picking, ZPL tisk štítků a automatické vratky" : "Wave picking, 1.2s Zebra label print and returns",
      href: isCs ? "/demo/ecommerce" : "/demo/ecommerce?lang=en",
      tag: "2D DEMO",
    },
    {
      id: "demo-resort",
      category: isCs ? "Interaktivní 2D dema" : "Interactive 2D Demos",
      title: isCs ? "Resort & Hotelnictví: AI concierge & Gastro" : "Hospitality & Resort: Multilingual Concierge",
      subtitle: isCs ? "24/7 pošta pro hosty ve 30+ jazycích a OCR dodáků" : "24/7 guest communication and mobile delivery OCR",
      href: isCs ? "/demo/resort" : "/demo/resort?lang=en",
      tag: "2D DEMO",
    },
    {
      id: "demo-dev",
      category: isCs ? "Interaktivní 2D dema" : "Interactive 2D Demos",
      title: isCs ? "Reality & Development: Akvizice & Katastr" : "Real Estate: Land Registry Screening",
      subtitle: isCs ? "Due-diligence ČÚZK, vlastnická struktura a yield" : "Cadastral due diligence, easements and NOI yield",
      href: isCs ? "/demo/developer" : "/demo/developer?lang=en",
      tag: "2D DEMO",
    },

    // 3D Digital Twins (WebGL)
    {
      id: "twin-mfg",
      category: isCs ? "3D digitální dvojčata (WebGL)" : "3D Digital Twins (WebGL)",
      title: isCs ? "3D digitální dvojče CNC dílny" : "3D Digital Twin: CNC Machine Shop",
      subtitle: isCs ? "Plnohodnotná 3D simulace strojírny v reálném čase" : "Full real-time 3D machine shop simulation",
      href: "/demo/strojirenstvi-3d.html",
      tag: "3D WEBGL",
    },
    {
      id: "twin-ecom",
      category: isCs ? "3D digitální dvojčata (WebGL)" : "3D Digital Twins (WebGL)",
      title: isCs ? "3D digitální dvojče fulfillment skladu" : "3D Digital Twin: Fulfillment Warehouse",
      subtitle: isCs ? "Simulace AMR robotů, balicích pásů a expedice" : "Simulation of AMR robots, conveyors and dispatch",
      href: "/demo/ecommerce-3d.html",
      tag: "3D WEBGL",
    },

    // Sector Pages
    {
      id: "sec-mfg",
      category: isCs ? "Sektory & Odvětví" : "Industry Sectors",
      title: isCs ? "Strojírenství & Výroba" : "Mechanical & Manufacturing",
      subtitle: isCs ? "Podstránka s případovou studií a architekturou" : "Sector overview with case study and architecture",
      href: isCs ? "/obory/strojirenstvi-vyroba" : "/industries/manufacturing",
    },
    {
      id: "sec-ecom",
      category: isCs ? "Sektory & Odvětví" : "Industry Sectors",
      title: isCs ? "E-commerce & Logistika" : "E-Commerce & Logistics",
      subtitle: isCs ? "Propojení e-shopu s ERP a dopravci" : "Syncing e-commerce store with ERP and couriers",
      href: isCs ? "/obory/ecommerce-logistika" : "/industries/ecommerce",
    },
    {
      id: "sec-hosp",
      category: isCs ? "Sektory & Odvětví" : "Industry Sectors",
      title: isCs ? "Hotelnictví & Restaurace" : "Hotels & Restaurants",
      subtitle: isCs ? "Integrace PMS, rezervačních systémů a personální směny" : "PMS integration, booking engines and shift scheduling",
      href: isCs ? "/obory/hotelnictvi-restaurace" : "/industries/hospitality",
    },
    {
      id: "sec-real",
      category: isCs ? "Sektory & Odvětví" : "Industry Sectors",
      title: isCs ? "Reality & Development" : "Real Estate & Development",
      subtitle: isCs ? "Akviziční pipeline a správa staveb" : "Acquisition pipeline and construction oversight",
      href: isCs ? "/obory/reality-development" : "/industries/realestate",
    },
    {
      id: "sec-const",
      category: isCs ? "Sektory & Odvětví" : "Industry Sectors",
      title: isCs ? "Realizace & Stavby" : "Construction & Delivery",
      subtitle: isCs ? "Výkazy výměr, stavební deník a vícepráce" : "BOQ parsing, voice site logs and change orders",
      href: isCs ? "/obory/realizace-stavby" : "/industries/construction",
    },

    // Core Offerings
    {
      id: "off-ai",
      category: isCs ? "Služby" : "Services",
      title: isCs ? "AI Integrace & Lokální modely" : "AI Integration & Local Models",
      subtitle: isCs ? "Privátní RAG pipeline a asistivní AI agenti" : "Private RAG pipelines and assistive AI agents",
      href: isCs ? "/nabidka/ai-integrace" : "/services/ai",
    },
    {
      id: "off-mvp",
      category: isCs ? "Služby" : "Services",
      title: isCs ? "Rychlé prototypování (MVP)" : "Rapid Prototyping (MVP)",
      subtitle: isCs ? "Funkční verze v produkci do 14 dnů" : "Working production prototype in 14 days",
      href: isCs ? "/nabidka/rychle-prototypovani" : "/services/mvp",
    },
    {
      id: "off-ent",
      category: isCs ? "Služby" : "Services",
      title: isCs ? "Enterprise Software & Tech dluh" : "Enterprise Software & Tech Debt",
      subtitle: isCs ? "Refaktoring systémů a zero-trust architektura" : "Legacy refactoring and zero-trust architecture",
      href: isCs ? "/nabidka/enterprise-software" : "/services/enterprise",
    },
    {
      id: "off-train",
      category: isCs ? "Služby" : "Services",
      title: isCs ? "Exekutivní přednášky & Trénink týmů" : "Executive Keynotes & Team Training",
      subtitle: isCs ? "Praktické workshopy pro management a zaškolení obsluhy" : "Practical leadership workshops and operator training",
      href: isCs ? "/nabidka/trenink-a-prednasky" : "/services/training",
    },
    {
      id: "off-onprem",
      category: isCs ? "Služby" : "Services",
      title: isCs ? "On-Premise AI & Bezpečnost" : "On-Premise AI & Data Sovereignty",
      subtitle: isCs ? "Lokální běh modelů bez přístupu k internetu" : "Air-gapped private model deployment on your hardware",
      href: isCs ? "/nabidka/on-premise-ai" : "/services/onprem",
    },

    // Case Studies & Careers
    {
      id: "cs-all",
      category: isCs ? "Další stránky" : "Other Pages",
      title: isCs ? "Všechny případové studie" : "All Case Studies",
      subtitle: isCs ? "Přehled nasazených řešení a výsledků" : "Overview of production deployments and KPIs",
      href: isCs ? "/case-studies" : "/case-studies?lang=en",
    },
    {
      id: "careers",
      category: isCs ? "Další stránky" : "Other Pages",
      title: isCs ? "Kariéra v AerisQ" : "Careers at AerisQ",
      subtitle: isCs ? "Hledáme technické architekty a AI inženýry" : "We are hiring technical architects and engineers",
      href: isCs ? "/careers" : "/careers?lang=en",
    },
    {
      id: "legal-terms",
      category: isCs ? "Právní dokumentace" : "Legal Documentation",
      title: isCs ? "Obchodní podmínky (VOP)" : "Terms of Service",
      subtitle: isCs ? "Práva k duševnímu vlastnictví, pilot a podmínky garance" : "IP ownership, pilot structure and guarantee conditions",
      href: isCs ? "/terms" : "/terms?lang=en",
    },
    {
      id: "legal-privacy",
      category: isCs ? "Právní dokumentace" : "Legal Documentation",
      title: isCs ? "Zásady ochrany osobních údajů" : "Privacy Policy",
      subtitle: isCs ? "GDPR, Zero Data Retention a ochrana klientských dat" : "GDPR compliance, Zero Data Retention and IP sovereignty",
      href: isCs ? "/privacy" : "/privacy?lang=en",
    },
    {
      id: "legal-cookies",
      category: isCs ? "Právní dokumentace" : "Legal Documentation",
      title: isCs ? "Zásady souborů cookies" : "Cookie Policy",
      subtitle: isCs ? "Přehled technických a analytických cookies a správa souhlasu" : "Overview of technical and analytics cookies and consent",
      href: isCs ? "/cookies" : "/cookies?lang=en",
    },
  ];

  const filtered = query.trim()
    ? items.filter((item) => {
        const q = query.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          (item.subtitle && item.subtitle.toLowerCase().includes(q)) ||
          item.category.toLowerCase().includes(q) ||
          (item.tag && item.tag.toLowerCase().includes(q))
        );
      })
    : items;

  const handleSelect = useCallback(
    (item: CommandItem) => {
      onOpenChange(false);
      setQuery("");
      if (item.href.startsWith("http") || item.href.endsWith(".html")) {
        window.location.href = item.href;
      } else {
        router.push(item.href);
      }
    },
    [onOpenChange, router]
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        onOpenChange(!open);
        return;
      }

      if (!open) return;

      if (e.key === "Escape") {
        e.preventDefault();
        onOpenChange(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % (filtered.length || 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          handleSelect(filtered[selectedIndex]);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange, filtered, selectedIndex, handleSelect]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isCs ? "Příkazová paleta" : "Command Menu"}
      onClick={() => onOpenChange(false)}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(0, 0, 0, 0.75)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "clamp(48px, 10vh, 120px) 16px 24px",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(640px, 100%)",
          background: "linear-gradient(180deg, rgba(18, 20, 26, 0.96) 0%, rgba(10, 12, 14, 0.98) 100%)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          borderRadius: 16,
          boxShadow: "0 30px 80px -10px rgba(0, 0, 0, 0.9), 0 0 40px rgba(52, 211, 153, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          maxHeight: "min(560px, 80vh)",
          animation: "tabMorphFade 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        }}
      >
        {/* Search Input Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "16px 20px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
            background: "rgba(0, 0, 0, 0.3)",
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#34d399"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ flexShrink: 0 }}
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isCs
                ? "Hledat audit, 2D demo, 3D dvojče, obor, ROI..."
                : "Search audit, 2D demo, 3D twin, sector, ROI..."
            }
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: "#fafafa",
              fontFamily: "'Geist', sans-serif",
              fontSize: 15,
              fontWeight: 500,
            }}
          />
          <kbd
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: 10.5,
              color: "#71717a",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              borderRadius: 4,
              padding: "2px 6px",
              background: "rgba(255, 255, 255, 0.03)",
            }}
          >
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div
          ref={listRef}
          className="hide-scrollbar"
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "8px",
          }}
        >
          {filtered.length === 0 ? (
            <div
              style={{
                padding: "36px 20px",
                textAlign: "center",
                color: "#71717a",
                fontFamily: "'Geist', sans-serif",
                fontSize: 13.5,
              }}
            >
              {isCs ? "Žádný výsledek pro váš dotaz." : "No matching results found."}
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    borderRadius: 8,
                    cursor: "pointer",
                    background: isSelected ? "rgba(52, 211, 153, 0.12)" : "transparent",
                    border: isSelected ? "1px solid rgba(52, 211, 153, 0.28)" : "1px solid transparent",
                    transition: "all 0.12s ease",
                    gap: 12,
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                      <span
                        style={{
                          fontFamily: "'Geist', sans-serif",
                          fontSize: 14,
                          fontWeight: 600,
                          color: isSelected ? "#ffffff" : "#e4e4e7",
                        }}
                      >
                        {item.title}
                      </span>
                      {item.tag && (
                        <span
                          style={{
                            fontFamily: "'Geist Mono', monospace",
                            fontSize: 9.5,
                            padding: "1px 6px",
                            borderRadius: 3,
                            background: isSelected ? "#34d399" : "rgba(52, 211, 153, 0.14)",
                            color: isSelected ? "#04140d" : "#34d399",
                            fontWeight: 700,
                            letterSpacing: ".04em",
                          }}
                        >
                          {item.tag}
                        </span>
                      )}
                    </div>
                    {item.subtitle && (
                      <div
                        style={{
                          fontFamily: "'Geist', sans-serif",
                          fontSize: 12,
                          color: isSelected ? "#a1a1aa" : "#71717a",
                          lineHeight: 1.4,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {item.subtitle}
                      </div>
                    )}
                  </div>

                  <span
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 10,
                      color: isSelected ? "#34d399" : "#52525b",
                      flexShrink: 0,
                    }}
                  >
                    {item.category} →
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Footer shortcuts hint */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "9px 16px",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            background: "rgba(0, 0, 0, 0.4)",
            fontFamily: "'Geist Mono', monospace",
            fontSize: 10.5,
            color: "#71717a",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span>
              <kbd style={{ border: "1px solid rgba(255,255,255,.15)", borderRadius: 3, padding: "1px 4px", color: "#a1a1aa", marginRight: 4 }}>↑↓</kbd>
              {isCs ? "navigace" : "navigate"}
            </span>
            <span>
              <kbd style={{ border: "1px solid rgba(255,255,255,.15)", borderRadius: 3, padding: "1px 4px", color: "#a1a1aa", marginRight: 4 }}>↵</kbd>
              {isCs ? "otevřít" : "open"}
            </span>
          </div>
          <span>AerisQ Quick Palette</span>
        </div>
      </div>
    </div>
  );
}
