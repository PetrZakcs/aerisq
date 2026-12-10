"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import Link, { useLang } from "@/components/LangLink";
import { LockedTag } from "@/components/ui/LockedTag";
import { isLockedHref } from "@/lib/nav";

export type DemoSector = "surf" | "mfg" | "hosp" | "ecom" | "real";

const SECTOR_ORDER: DemoSector[] = ["hosp", "real", "surf", "ecom"];

interface Field {
  key: string;
  cs: string;
  en: string;
  value: string;
  valueEn?: string;
  /** The one item a person has to confirm before anything is written back. */
  flag?: { cs: string; en: string };
}

interface SectorConfig {
  tab: { cs: string; en: string };
  source: { cs: string; en: string };
  fields: Field[];
  working: { cs: string; en: string };
  result: { cs: string; en: string };
  resultMeta: { cs: string; en: string };
  approved: { cs: string; en: string };
  outcome: { cs: string; en: string };
  demoUrl: string;
  caseUrl: string;
}

const SECTORS: Record<DemoSector, SectorConfig> = {
  surf: {
    tab: { cs: "Renovace & Analýza povrchů", en: "Surface Analysis & Restoration" },
    source: { cs: "ČÚZK & 3D LiDAR · RD Brno (KÚ 412/1)", en: "Cadastre & 3D LiDAR · Brno House (Plot 412/1)" },
    fields: [
      { key: "area2d", cs: "2D průmět z katastru", en: "2D cadastre footprint", value: "184 m² (celý půdorys střechy)", valueEn: "184 m² (full roof footprint)" },
      { key: "pitch", cs: "Sklonitost střechy", en: "Roof pitch angle", value: "35° (sedlová krytina ČÚZK)", valueEn: "35° (pitched roof ČÚZK)" },
      { key: "area3d", cs: "Reálná 3D krytina", en: "True 3D roof area", value: "225 m² (čelní 118 m² + zadní 107 m²)", valueEn: "225 m² (front 118 m² + rear 107 m²)" },
      { key: "mat", cs: "Krytina & Znečištění", en: "Material & Contamination", value: "Betonová taška · mech 40 %", valueEn: "Concrete tile · 40% moss" },
      { key: "fleet", cs: "Alokace techniky", en: "Equipment allocated", value: "Iveco Daily · Servisní mycí souprava", valueEn: "Iveco Daily · Service wash rig", flag: { cs: "Před výjezdem ověřit příjezd a stání techniky", en: "Confirm vehicle access and staging before dispatch" } },
      { key: "route", cs: "Dispečink & Přejezd", en: "Route & Transit saving", value: "Kuřim ➔ Rosice (úspora 190 km)", valueEn: "Kurim ➔ Rosice (saved 190 km)" },
    ],
    working: { cs: "Počítám plochu z leteckého 3D měření", en: "Calculating 3D LiDAR elevation" },
    result: { cs: "3D kalkulace krytiny & Výjezd party #2026-01", en: "3D Roof Area & Crew Dispatch #2026-01" },
    resultMeta: { cs: "Z leteckého 3D měření: čelní strana 118 m² + zadní 107 m² = 225 m² celkem k mytí & nátěru", en: "From 3D LiDAR (DMP 1G): front 118 m² + rear 107 m² = 225 m² total wash & coat" },
    approved: { cs: "Schváleno dispečerem · zálohová faktura v Pohodě a posádka naplánována", en: "Approved by dispatcher · advance invoice in Pohoda and crew routed" },
    outcome: { cs: "Plocha střechy i se sklonem do 10 s, plán part a fakturace bez podseknutých metrů", en: "Target: accurate 3D roof area from LiDAR in 10s, route optimization and zero underestimated square meters" },
    demoUrl: "/demo/cisteni-povrchu.html",
    caseUrl: "/case-studies/renovace-povrchu",
  },
  mfg: {
    tab: { cs: "Strojírenství & Výroba", en: "Machining & Manufacturing" },
    source: { cs: "Výkres Priruba_V4_A3.pdf · 42CrMo4", en: "Drawing Flange_V4_A3.pdf · 42CrMo4" },
    fields: [
      { key: "od", cs: "Vnější průměr", en: "Outer diameter", value: "⌀140 ±0,05 mm", valueEn: "⌀140 ±0.05 mm" },
      { key: "holes", cs: "Upínací otvory", en: "Mounting holes", value: "4× ⌀12 H7" },
      { key: "thick", cs: "Tloušťka příruby", en: "Flange thickness", value: "18 mm" },
      { key: "hub", cs: "Lícovaný náboj", en: "Fitted hub", value: "⌀72 h6" },
      { key: "ra", cs: "Drsnost povrchu", en: "Surface finish", value: "Ra 0,8", valueEn: "Ra 0.8", flag: { cs: "Symbol drsnosti je na výkresu špatně čitelný, technolog ověří", en: "Surface symbol is hard to read on drawing, engineer checks" } },
      { key: "mat", cs: "Materiál & Hutní atest", en: "Material & Spec", value: "42CrMo4 (ČSN 15 142)", valueEn: "42CrMo4 (EN 10083)" },
    ],
    working: { cs: "Čtu výkres", en: "Reading the drawing" },
    result: { cs: "Kalkulace & Nabídka #2026-089", en: "Quote Draft & Costing #2026-089" },
    resultMeta: { cs: "4 operace · 38 min strojního času · CNC soustruh + frézka", en: "4 operations · 38 min machine time · CNC lathe & milling" },
    approved: { cs: "Koncepční návrh · připraveno ke kontrole technologem", en: "Design proposal · ready for engineer review" },
    outcome: { cs: "Koncepční návrh: ukázka, jak by mohla vypadat kalkulace dílu z výkresu do 20 minut", en: "Concept: a proposal of how drawing cost drafts could be reviewed in 20 minutes" },
    demoUrl: "/demo/strojirenstvi",
    caseUrl: "/case-studies/strojirenstvi",
  },
  hosp: {
    tab: { cs: "Hotelnictví & Gastro", en: "Hotels & Restaurants" },
    source: { cs: "Rezervační systém a pokladna · Pokoj #302", en: "Hotel PMS & Dining POS · Room #302" },
    fields: [
      { key: "lang", cs: "Jazyk hosta & Kanál", en: "Guest language & Channel", value: "Němčina · Booking.com (ve 22:47)", valueEn: "German · Booking.com (at 10:47 pm)" },
      { key: "arrival", cs: "Příjezd & Noční přístup", en: "Arrival & Night access", value: "po 22:00 · PIN připraven", valueEn: "after 22:00 · PIN ready" },
      { key: "res", cs: "Rezervace & Termín", en: "Booking & Slot", value: "Deluxe #302 · Út–Čt (všední dny)", valueEn: "Deluxe #302 · Tue–Thu (weekdays)" },
      { key: "ocr", cs: "Dodací list do kuchyně", en: "Kitchen delivery OCR", value: "4 položky do skladu (5 s)", valueEn: "4 items into stock (5s)" },
      { key: "spa", cs: "Wellness & Rezervace stolu", en: "Spa & Dining reservation", value: "zítra 8:30 (+1 800 Kč upsell)", valueEn: "tomorrow 8:30 (+1,800 CZK upsell)", flag: { cs: "Termín v 8:30 potvrzuje recepce", en: "Front desk confirms the 8:30 slot" } },
      { key: "draft", cs: "Odpověď hostovi", en: "Guest reply draft", value: "do 3 s v němčině", valueEn: "under 3 s in German" },
    ],
    working: { cs: "Propojuji PMS, poštu a sklad", en: "Syncing PMS, guest messages and stock" },
    result: { cs: "Odpověď hostovi v němčině · Příjemka do skladu", en: "Reply in German · Stock receipt drafted" },
    resultMeta: { cs: "Z PMS, přístupových kódů, pokladního skladu a kalendáře", en: "From PMS, door PINs, POS inventory and wellness calendar" },
    approved: { cs: "Schváleno recepcí · odesláno hostovi a zaúčtováno do skladu", en: "Approved by front desk · sent to guest and posted to stock" },
    outcome: { cs: "Cíl: návrh odpovědi do 3 s, nabídka na akci hned po poptávce a příjemky do skladu z dodacích listů", en: "Target: 3 s reply draft, event proposal right after the inquiry, delivery notes to stock receipts" },
    demoUrl: "/demo/resort",
    caseUrl: "/case-studies/resort",
  },
  ecom: {
    tab: { cs: "E-Commerce & Logistika", en: "E-Commerce & Logistics" },
    source: { cs: "E-shop & ERP · Objednávka OBJ-88219", en: "E-Shop & ERP · Order ORD-88219" },
    fields: [
      { key: "order", cs: "Objednávka & Zákazník", en: "Order & Customer", value: "OBJ-88219 · Koncový zákazník", valueEn: "ORD-88219 · Retail customer" },
      { key: "item", cs: "Položka vratky", en: "Returned item", value: "Bunda Softshell, vel. M", valueEn: "Softshell jacket, size M" },
      { key: "reason", cs: "Důvod vrácení", en: "Return reason", value: "Nesedí velikost (žádá L)", valueEn: "Wrong size (requests L)" },
      { key: "window", cs: "Zákonná lhůta 14 dnů", en: "14-day statutory window", value: "Den 6 ze 14 · V pořádku", valueEn: "Day 6 of 14 · Valid" },
      { key: "serial", cs: "Sériové číslo & Štítek", en: "Serial number & Label", value: "Ověřeno ve skladu · Balíkobot", valueEn: "Verified in WMS · Carrier label" },
      { key: "credit", cs: "Dobropis / Výměna", en: "Credit note / Exchange", value: "2 490 Kč (výměna za L)", valueEn: "€99 (exchange for L)", flag: { cs: "Zákazník žádá výměnu velikosti, operátor odešle skladové L", en: "Customer requests size exchange, operator dispatches in-stock L" } },
    ],
    working: { cs: "Kontroluji vratku", en: "Checking the return" },
    result: { cs: "Dobropis & Výměna k OBJ-88219", en: "Credit note & Exchange for ORD-88219" },
    resultMeta: { cs: "Předvyplněno v ERP · vygenerován štítek pro Balíkobot", en: "Drafted in ERP · shipping label generated for carrier" },
    approved: { cs: "Schváleno operátorem · dobropis zaúčtován a výměna expedována", en: "Approved by operator · credit posted and exchange dispatched" },
    outcome: { cs: "Cíl: samoobslužná vratka zkontrolovaná a expedice bez ručního přepisování", en: "Target: self-service return verified and dispatch handled without manual retyping" },
    demoUrl: "/demo/ecommerce",
    caseUrl: "/case-studies/ecommerce",
  },
  real: {
    tab: { cs: "Reality & Stavby", en: "Real Estate & Construction" },
    source: { cs: "ČÚZK LV 1842 · Parcela 2217/5", en: "Title 1842 · Parcel 2217/5" },
    fields: [
      { key: "plot", cs: "Parcela & Půdorys", en: "Parcel & Area", value: "2217/5 · 1 240 m²", valueEn: "2217/5 · 1,240 m²" },
      { key: "owners", cs: "Vlastníci", en: "Owners", value: "2 (po 1/2)", valueEn: "2 (1/2 each)" },
      { key: "easement", cs: "Věcné břemeno", en: "Easement", value: "Sítě · pás 6 m", valueEn: "Utilities · 6 m strip", flag: { cs: "Ochranné pásmo sítí 6 m, zohlední projektant", en: "Utilities easement 6 m, engineer verifies" } },
      { key: "buildable", cs: "Zastavitelná plocha", en: "Buildable area", value: "540 m² (předpis 45 %)", valueEn: "540 m² (45% cap)" },
      { key: "clean", cs: "Zástavy & ISIR", en: "Liens & Insolvency", value: "Bez záznamu (čisté)", valueEn: "Clean record" },
      { key: "flood", cs: "Záplavy & Sklon PhasQ", en: "Flood & Slope PhasQ", value: "Zóna 1 (mimo) · sklon 4 %", valueEn: "Zone 1 (none) · 4% slope" },
      { key: "fit", cs: "Inženýrské posouzení", en: "Engineering fit", value: "Vhodný ke stavbě · bez vad", valueEn: "Ready to build · no defects" },
    ],
    working: { cs: "Prověřuji katastr", en: "Checking the land registry" },
    result: { cs: "Akviziční list & Výkaz výměr · 2217/5", en: "Acquisition Memo & Quantities · 2217/5" },
    resultMeta: { cs: "ČÚZK ověřeno · bez zástav · sklon 4 % · model 3D připraven", en: "Land registry verified · clean title · 4% slope · 3D model ready" },
    approved: { cs: "Schváleno akvizičním týmem · uloženo do CRM i stavebního deníku", en: "Approved by acquisitions team · saved to CRM and site log" },
    outcome: { cs: "Cíl: katastr ČÚZK, záplavy, terén i 3D model stavby v jednom přehledu", en: "Target: cadastre, flood risk, terrain and 3D site model in one unified overview" },
    demoUrl: "/demo/developer",
    caseUrl: "/case-studies/developer",
  },
};

type On = (key: string) => string;

function SurfaceScene({ on, isEn }: { on: On; isEn: boolean }) {
  return (
    <svg viewBox="0 0 688 384" role="img" aria-label={isEn ? "Photometrically calibrated 3D surface LiDAR roof analysis" : "Fotometricky kalibrovaná 3D LiDAR analýza střechy"}>
      <defs>
        <linearGradient id="roofPlaneLeft" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#10b981" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="roofDormerGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id="canopyGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="photoVignette" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080c0a" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#080c0a" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#080c0a" stopOpacity="0.65" />
        </linearGradient>
      </defs>

      {/* Layer 1: Real Photograph of the roof */}
      <image
        href="/assets/dispatch/roof-brno.jpg"
        x="0"
        y="0"
        width="688"
        height="384"
        preserveAspectRatio="none"
        opacity="0.75"
      />
      <rect width="688" height="384" fill="url(#photoVignette)" />

      {/* Main Pitched Roof Polygon with exact gutter geometry */}
      <polygon
        points="270,223 415,220 433,237 517,236 507,219 582,219 582,237 642,242 495,87 181,36"
        fill="url(#roofPlaneLeft)"
        stroke="#34d399"
        strokeWidth="2.5"
      />

      {/* Ridge Line: apex to ridge-end */}
      <line x1="181" y1="36" x2="495" y2="87" stroke="#ffffff" strokeWidth="3" />
      <circle cx="181" cy="36" r="4" fill="#ffffff" />
      <circle cx="495" cy="87" r="4" fill="#ffffff" />

      {/* Left Verge: apex down to left eave corner */}
      <line x1="181" y1="36" x2="270" y2="223" stroke="#34d399" strokeWidth="2.5" />

      {/* Stepped Front Eaves & Gutters - aligned to physical gutters */}
      <line x1="270" y1="223" x2="415" y2="220" stroke="#34d399" strokeWidth="2.5" />
      <line x1="415" y1="220" x2="433" y2="237" stroke="#34d399" strokeWidth="2.5" />
      <line x1="433" y1="237" x2="517" y2="236" stroke="#34d399" strokeWidth="2.5" />
      <line x1="517" y1="236" x2="507" y2="219" stroke="#34d399" strokeWidth="2.5" />
      <line x1="507" y1="219" x2="582" y2="219" stroke="#34d399" strokeWidth="2.5" />
      <line x1="582" y1="219" x2="582" y2="237" stroke="#34d399" strokeWidth="2.5" />
      <line x1="582" y1="237" x2="642" y2="242" stroke="#34d399" strokeWidth="2.5" />

      {/* Right Verge: ridge-end down to right-eave corner */}
      <line x1="495" y1="87" x2="642" y2="242" stroke="#34d399" strokeWidth="2.5" />
      <circle cx="642" cy="242" r="3.5" fill="#34d399" />

      {/* Entrance Canopy Protrusion */}
      <polygon
        points="416,182 485,185 517,236 433,237"
        fill="url(#canopyGrad)"
        stroke="#38bdf8"
        strokeWidth="1.4"
        strokeDasharray="3 2"
      />
      <text
        x="475"
        y="226"
        textAnchor="middle"
        fill="#38bdf8"
        fontSize="8"
        fontFamily="'Geist Mono', monospace"
        fontWeight="700"
      >
        {isEn ? "Entrance canopy (+3.8 m²)" : "Vstupní stříška (+3,8 m²)"}
      </text>

      {/* Dormer (Vikýř) */}
      <polygon
        points="446,80 457,93 416,140 410,126"
        fill="url(#roofDormerGrad)"
        stroke="#34d399"
        strokeWidth="1.8"
      />
      <polygon
        points="446,80 457,93 496,156 486,142"
        fill="url(#roofDormerGrad)"
        stroke="#34d399"
        strokeWidth="1.8"
      />
      <line x1="446" y1="80" x2="457" y2="93" stroke="#ffffff" strokeWidth="2.5" />
      <circle cx="457" cy="93" r="3.5" fill="#ffffff" />
      <polygon
        points="457,93 416,140 496,156"
        fill="rgba(52,211,153,0.22)"
        stroke="#34d399"
        strokeWidth="1.5"
      />
      {/* Dormer window cutout */}
      <polygon
        points="423,153 465,155 465,189 423,187"
        fill="rgba(0,0,0,0.85)"
        stroke="#38bdf8"
        strokeWidth="1.5"
      />
      <line x1="444" y1="154" x2="444" y2="188" stroke="#38bdf8" strokeWidth="1" />
      <line x1="423" y1="171" x2="465" y2="171" stroke="#38bdf8" strokeWidth="0.8" strokeDasharray="2 1" />

      {/* Velux Skylights */}
      <polygon
        points="380,69 407,75 416,101 388,96"
        fill="rgba(0,0,0,0.85)"
        stroke="#38bdf8"
        strokeWidth="1.4"
      />
      <polygon
        points="492,155 524,163 555,208 523,200"
        fill="rgba(0,0,0,0.85)"
        stroke="#38bdf8"
        strokeWidth="1.4"
      />

      {/* LiDAR Point Cloud: strictly along roof tiles */}
      <g fill="#6ee7b7" opacity="0.9">
        <circle cx="230" cy="47" r="2" />
        <circle cx="285" cy="58" r="2" />
        <circle cx="340" cy="68" r="2" />
        <circle cx="380" cy="77" r="2" />
        <circle cx="480" cy="90" r="2" />
        <circle cx="250" cy="90" r="2" fill="#34d399" />
        <circle cx="300" cy="102" r="2" fill="#34d399" />
        <circle cx="350" cy="115" r="2" fill="#34d399" />
        <circle cx="480" cy="130" r="2" fill="#34d399" />
        <circle cx="270" cy="145" r="2" fill="#34d399" />
        <circle cx="320" cy="158" r="2" fill="#34d399" />
        <circle cx="370" cy="170" r="2" fill="#34d399" />
        <circle cx="560" cy="170" r="2" fill="#34d399" />
        <circle cx="600" cy="195" r="2" fill="#34d399" />
        <circle cx="290" cy="205" r="2" fill="#10b981" />
        <circle cx="340" cy="210" r="2" fill="#10b981" />
        <circle cx="400" cy="214" r="2" fill="#10b981" />
        <circle cx="535" cy="225" r="2" fill="#10b981" />
        <circle cx="585" cy="230" r="2" fill="#10b981" />
        <circle cx="630" cy="238" r="2" fill="#10b981" />
      </g>

      {/* Pitch Angle Arc at left eave */}
      <path d="M 270,223 L 305,223 A 35 35 0 0 0 290,193 Z" fill="rgba(52,211,153,0.4)" stroke="#34d399" strokeWidth="1.5" />
      <g className={on("pitch")}>
        <text x="310" y="209" fill="#34d399" fontSize="12" fontFamily="'Geist Mono', monospace" fontWeight="800">
          ∠ 35° sklon
        </text>
      </g>

      {/* Overhang Callout */}
      <line x1="270" y1="223" x2="245" y2="238" stroke="#34d399" strokeWidth="1.4" strokeDasharray="2 2" />

      {/* Interactive Badges synced to data flow */}
      <g className={on("area2d")}>
        <rect className="sc-tag" x="12" y="12" width="168" height="26" rx="6" />
        <text className="d-txt" x="22" y="29">{isEn ? "2D Map Area: 184 m²" : "2D z mapy: 184 m²"}</text>
      </g>

      <g className={on("area3d")}>
        <rect className="sc-tag sc-tag-ok" x="420" y="12" width="256" height="32" rx="6" />
        <text className="d-txt sc-ok" x="432" y="33" style={{ fontWeight: 750, fontSize: 12 }}>
          {isEn ? "3D Total: 225 m² (Front 118 + Rear 107)" : "3D Celkem: 225 m² (Čelo 118 + Zadní 107)"}
        </text>
      </g>

      <g className={on("mat")}>
        <rect className="sc-tag" x="480" y="48" width="196" height="26" rx="6" />
        <text className="d-txt" x="492" y="65">
          {isEn ? "Concrete tile · 40% moss" : "Betonová taška · mech 40 %"}
        </text>
      </g>

      <g className={on("fleet")}>
        <rect className="sc-tag" x="12" y="344" width="224" height="28" rx="6" />
        <text className="d-txt" x="22" y="362">
          {isEn ? "Crew A · Wash Rig" : "Parta A · Servisní souprava"}
        </text>
      </g>

      <g className={on("route")}>
        <rect className="sc-tag sc-tag-ok" x="382" y="344" width="294" height="28" rx="6" />
        <text className="d-txt sc-ok" x="394" y="362">
          {isEn ? "Route transit: -190 km / saved €150" : "Trasa: -190 km / úspora 3 800 Kč"}
        </text>
      </g>
    </svg>
  );
}

function DrawingScene({ on, isEn }: { on: On; isEn: boolean }) {
  return (
    <svg viewBox="0 0 560 430" role="img" aria-label={isEn ? "Flange drawing with extracted dimensions" : "Výkres příruby s vytěženými kótami"}>
      <rect className="d-hl" x="6" y="6" width="548" height="418" />
      <path className="d-hl" d="M336 384H554M336 384V424M436 384V424M500 384V424" />
      <text className="sc-tb" x="344" y="400">{isEn ? "FLANGE V4" : "PŘÍRUBA V4"}</text>
      <text className="sc-tb" x="344" y="415">A3 · 1:2</text>
      <text className="sc-tb" x="506" y="400">{isEn ? "SHEET" : "LIST"}</text>
      <text className="sc-tb" x="506" y="415">1/1</text>
      <g className={on("mat")}>
        <text className="d-txt sc-tb-value" x="442" y="409">42CrMo4</text>
      </g>
      <line className="d-ctr" x1="40" y1="205" x2="340" y2="205" />
      <line className="d-ctr" x1="190" y1="55" x2="190" y2="355" />
      <circle className="d-ln" cx="190" cy="205" r="120" />
      <circle className="d-ln" cx="190" cy="205" r="46" />
      <circle className="d-hl" cx="190" cy="205" r="58" />
      <circle className="d-ctr" cx="190" cy="205" r="88" />
      <circle className="d-ln" cx="190" cy="117" r="10" />
      <circle className="d-ln" cx="190" cy="293" r="10" />
      <circle className="d-ln" cx="102" cy="205" r="10" />
      <circle className="d-ln" cx="278" cy="205" r="10" />
      <line className="d-ctr" x1="372" y1="205" x2="530" y2="205" />
      <rect className="d-ln" x="392" y="85" width="34" height="240" />
      <rect className="d-ln" x="426" y="147" width="66" height="116" />
      <path className="d-hl" d="M392 159h100M392 251h100M392 107h34M392 127h34M392 283h34M392 303h34" />
      <g className={on("od")}>
        <path className="d-dim" d="M70 205V372M310 205V372M70 364H310M70 364l9-3v6zM310 364l-9-3v6z" />
        <text className="d-txt" x="148" y="357">⌀140 ±0,05</text>
      </g>
      <g className={on("holes")}>
        <path className="d-dim" d="M226 172 262 82H344" />
        <text className="d-txt" x="268" y="76">4× ⌀12 H7</text>
      </g>
      <g className={on("thick")}>
        <path className="d-dim" d="M392 78V40M426 78V40M380 48h58M392 48l-9-3v6zM426 48l9-3v6z" />
        <text className="d-txt" x="442" y="53">18</text>
      </g>
      <g className={on("hub")}>
        <path className="d-dim" d="M492 205h34M509 147v116M509 147l-3 9h6zM509 263l-3-9h6z" />
        <text className="d-txt" x="462" y="284">⌀72 h6</text>
      </g>
      <g className={on("ra")}>
        <path className="d-dim" d="M403 325v24l12-10" />
        <text className="d-txt" x="420" y="358">Ra 0,8</text>
      </g>
    </svg>
  );
}

function InboxScene({ on, isEn }: { on: On; isEn: boolean }) {
  const slots = [
    { time: "7:30", free: false },
    { time: "8:00", free: false },
    { time: "8:30", free: true },
    { time: "9:00", free: false },
  ];
  return (
    <div className="sc-inbox">
      <div className="sc-guest">
        <span className="sc-avatar" aria-hidden="true">KW</span>
        <div>
          <b>Klaus Weber</b>
          <span>Booking.com · {isEn ? "today 18:42" : "dnes 18:42"}</span>
        </div>
        <span className={`sc-chip ${on("lang")}`}>DE</span>
      </div>
      <div className="sc-bubble">
        <p lang="de">
          Guten Abend, wir kommen erst <mark className={on("arrival")}>nach 22 Uhr</mark> an. Wie kommen wir ins Zimmer? Und ist das{" "}
          <mark className={on("spa")}>Spa</mark> morgen früh noch frei?
        </p>
        <p className={`sc-gloss ${on("lang")}`}>
          {isEn
            ? "We won't arrive until after 10 pm. How do we get to the room? And is the spa free tomorrow morning?"
            : "Přijedeme až po 22. hodině. Jak se dostaneme na pokoj? A je zítra ráno volné wellness?"}
        </p>
      </div>
      <div className="sc-sources">
        <div className="sc-src">
          <span className="sc-src-label">PMS</span>
          <div className={on("res")}>
            <b>Deluxe #302</b>
            <span>{isEn ? "2 nights · arrives today" : "2 noci · příjezd dnes"}</span>
          </div>
        </div>
        <div className="sc-src">
          <span className="sc-src-label">{isEn ? "Door access" : "Přístupy"}</span>
          <div className={on("access")}>
            <b>{isEn ? "Night PIN" : "Noční PIN"}</b>
            <span>{isEn ? "Sent before arrival" : "Odejde před příjezdem"}</span>
          </div>
        </div>
        <div className="sc-src">
          <span className="sc-src-label">{isEn ? "Spa" : "Wellness"}</span>
          <div className={`sc-slots ${on("spa")}`}>
            {slots.map((slot) => (
              <span key={slot.time} className={slot.free ? "is-free" : ""}>
                {slot.time}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="sc-reply">
        <span className="sc-reply-label">{isEn ? "Reply draft in German" : "Návrh odpovědi v němčině"}</span>
        <div className={on("draft")}>
          <p lang="de">
            Guten Abend, kein Problem. Ihren <mark className={on("access")}>Türcode</mark> senden wir Ihnen vor der Anreise. Für das Spa halten wir morgen um 8:30 einen Platz frei.
          </p>
          <p className="sc-gloss sc-gloss-reply">
            {isEn
              ? "No problem. We'll send your door code before arrival and hold a spa spot at 8:30."
              : "Žádný problém. Kód ke dveřím pošleme před příjezdem, ve wellness držíme místo v 8:30."}
          </p>
        </div>
      </div>
    </div>
  );
}

function ReturnScene({ on, isEn }: { on: On; isEn: boolean }) {
  const checks = [
    { key: "order", cs: "Objednávka nalezena", en: "Order found", source: "e-shop" },
    { key: "window", cs: "Vratka je ve lhůtě, den 6 ze 14", en: "Within the window, day 6 of 14", source: "e-shop" },
    { key: "serial", cs: "Sériové číslo odpovídá", en: "Serial number matches", source: "sklad" },
    { key: "credit", cs: "Dobropis předvyplněn", en: "Credit note drafted", source: "ERP" },
  ];
  return (
    <div className="sc-return">
      <div className={`sc-product ${on("item")}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/ecommerce/jacket-studio.jpg" alt="" width={112} height={112} loading="lazy" />
        <div>
          <b>{isEn ? "Softshell jacket" : "Softshellová bunda"}</b>
          <span>{isEn ? "Size M · 1 pc · ORD-88219" : "Velikost M · 1 ks · OBJ-88219"}</span>
          <span className={`sc-reason ${on("reason")}`}>{isEn ? "“Too small, please exchange”" : "„Malá, prosím o výměnu“"}</span>
        </div>
      </div>
      <ul className="sc-checks">
        {checks.map((check) => (
          <li key={check.key} className={on(check.key)}>
            <span className="sc-tick" aria-hidden="true">✓</span>
            <span className="sc-check-label">{isEn ? check.en : check.cs}</span>
            <span className="sc-source">{check.source}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ParcelScene({ on, isEn }: { on: On; isEn: boolean }) {
  const plot = "M110 110 360 75 400 320 145 345Z";
  return (
    <svg viewBox="0 0 480 430" role="img" aria-label={isEn ? "Map of the checked plot with the utilities strip, buildable area and terrain" : "Mapa prověřené parcely s pásem sítí, zastavitelnou plochou a terénem"}>
      <defs>
        <pattern id="sc-furrows" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
          <line x1="0" y1="4" x2="9" y2="4" className="sc-furrow" />
        </pattern>
        <clipPath id="sc-plot-clip">
          <path d={plot} />
        </clipPath>
      </defs>
      {/* The map runs past the viewBox on purpose, so it fills wide panes and crops on phones */}
      <path className="sc-road" d="M-260 420C-100 404 160 398 320 420 400 428 560 396 760 404" />
      <path className="sc-road-mid" d="M-260 420C-100 404 160 398 320 420 400 428 560 396 760 404" />
      <path className="d-hl" d="M-260 150 0 130M-120 0-90 140M-60 145-48 402M-260 300-60 280M480 95 760 118M600 0 590 108M580 104 572 398M480 310 760 330" />
      <path className="sc-furrow-area" d="M-260 300-60 280-48 402-260 416ZM580 104 760 118 760 330 576 317Z" />
      <rect className="sc-house" x="-190" y="60" width="62" height="38" transform="rotate(-5 -159 79)" />
      <rect className="sc-house" x="-170" y="196" width="48" height="36" transform="rotate(-5 -146 214)" />
      <rect className="sc-house" x="640" y="34" width="64" height="40" transform="rotate(5 672 54)" />
      <circle className="sc-tree" cx="-30" cy="60" r="7" />
      <circle className="sc-tree" cx="-12" cy="84" r="5" />
      <circle className="sc-tree" cx="520" cy="360" r="7" />
      <circle className="sc-tree" cx="546" cy="344" r="5" />
      <text className="sc-nb" x="-172" y="118">2215/4</text>
      <text className="sc-nb" x="-210" y="356">2219/3</text>
      <text className="sc-nb" x="640" y="230">2222</text>
      <text className="sc-nb" x="496" y="50">2217/7</text>
      <text className="sc-nb" x="16" y="426">{isEn ? "Field road" : "Polní cesta"}</text>
      <path className="d-hl" d="M0 130 110 110M235 92 225 0M360 75 480 95M400 320 480 310M145 345 0 360M145 345 135 396M400 320 410 392" />
      <rect className="sc-house" x="24" y="165" width="50" height="34" transform="rotate(-6 49 182)" />
      <rect className="sc-house" x="418" y="178" width="46" height="36" transform="rotate(5 441 196)" />
      <rect className="sc-house" x="245" y="18" width="56" height="28" transform="rotate(-6 273 32)" />
      <circle className="sc-tree" cx="438" cy="282" r="6" />
      <circle className="sc-tree" cx="456" cy="266" r="5" />
      <circle className="sc-tree" cx="52" cy="290" r="6" />
      <circle className="sc-tree" cx="74" cy="306" r="5" />
      <text className="sc-nb" x="24" y="222">2218/1</text>
      <text className="sc-nb" x="415" y="234">2217/6</text>
      <text className="sc-nb" x="245" y="62">2216/2</text>
      <text className="sc-nb" x="24" y="344">2219</text>
      <path className="sc-field" d={plot} />
      <g className={on("plot")}>
        <path className="sc-plot" d={plot} />
        <text className="d-txt sc-big" x="205" y="244">2217/5</text>
        <text className="sc-area" x="205" y="264">1 240 m²</text>
      </g>
      <g className={on("buildable")}>
        <path className="sc-buildable" d="M150 208 370 176 383 300 160 322Z" />
        <text className="d-txt" x="172" y="303">{isEn ? "Buildable 540 m²" : "Zastavitelné 540 m²"}</text>
      </g>
      <g className={on("easement")}>
        <path className="sc-zone" d="M116 150 366.500 115 373 157 122 192Z" />
        <path className="d-dim sc-dash" d="M119 171 388 133" />
        <text className="d-txt" x="392" y="138">{isEn ? "Easement" : "Břemeno"}</text>
        <text className="sc-nb" x="392" y="156">{isEn ? "6 m strip" : "pás 6 m"}</text>
      </g>
      <g className={on("owners")}>
        <path className="d-dim" d="M270 333V368H462" />
        <text className="d-txt" x="276" y="361">{isEn ? "2 owners · 1/2 each" : "2 vlastníci · po 1/2"}</text>
      </g>
      <path className="d-hl" d="M16 382h70M16 378v8M86 378v8" />
      <text className="sc-nb" x="92" y="386">10 m</text>
      <g className={on("clean")}>
        <rect className="sc-tag" x="10" y="14" width="172" height="28" rx="6" />
        <text className="d-txt" x="22" y="33">{isEn ? "Liens: none" : "Zástavy: žádné"}</text>
        <rect className="sc-tag" x="10" y="48" width="172" height="28" rx="6" />
        <text className="d-txt" x="22" y="67">ISIR: {isEn ? "no record" : "bez záznamu"}</text>
      </g>
      <g className={on("flood")}>
        {/* Terrain contours, kept inside the plot so they read as its relief */}
        <path className="sc-contour" clipPath="url(#sc-plot-clip)" d="M80 150C190 128 300 116 430 96M90 230C200 206 320 192 440 172M100 300C220 284 330 268 450 250" />
        <rect className="sc-tag" x="306" y="14" width="166" height="52" rx="6" />
        <text className="d-txt" x="318" y="33">{isEn ? "PhasQ · flood: no" : "PhasQ · záplavy: ne"}</text>
        <text className="d-txt" x="318" y="56">{isEn ? "Terrain slope: 4%" : "Sklon terénu: 4 %"}</text>
      </g>
      <g className={on("fit")}>
        <rect className="sc-tag sc-tag-ok" x="306" y="72" width="166" height="28" rx="6" />
        <text className="d-txt sc-ok" x="318" y="91">{isEn ? "✓ Suitable to build" : "✓ Vhodný ke stavbě"}</text>
      </g>
    </svg>
  );
}

const SCENES: Record<DemoSector, (props: { on: On; isEn: boolean }) => ReactNode> = {
  surf: SurfaceScene,
  mfg: DrawingScene,
  hosp: InboxScene,
  ecom: ReturnScene,
  real: ParcelScene,
};

const STEP_MS = 680;
const APPROVAL_PAUSE_MS = 2200;
const HOLD_BEFORE_NEXT_MS = 3400;
const HOLD_LOOP_MS = 5200;

/**
 * Self-playing product demo: source, what was read, the item a person has to confirm, approval.
 * Without `sector` it rotates through all fields and lets the visitor pick theirs; with `sector`
 * (sector and ad landing pages) it stays on that field.
 */
export default function SectorDemo({
  sector: fixedSector,
  syncSector,
  showTabs = true,
}: {
  sector?: DemoSector;
  syncSector?: DemoSector;
  showTabs?: boolean;
}) {
  const isEn = useLang() === "en";
  const [sector, setSector] = useState<DemoSector>(fixedSector ?? syncSector ?? "hosp");
  const [autoRotate, setAutoRotate] = useState(!fixedSector && !syncSector);
  const config = SECTORS[sector];
  const total = config.fields.length;
  const approvedStep = total + 1;
  // Starts complete so the server-rendered and no-JS state shows the finished result.
  const [step, setStep] = useState(approvedStep);
  const [hot, setHot] = useState<string | null>(null);
  const [inView, setInView] = useState(false);
  const [pointerInside, setPointerInside] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const hasPlayed = useRef(false);

  const done = step >= total;
  const approved = step >= approvedStep;

  useEffect(() => {
    if (!syncSector || fixedSector) return;
    setSector(syncSector);
    setAutoRotate(false);
    setHot(null);
    setStep(SECTORS[syncSector].fields.length + 1);
  }, [syncSector, fixedSector]);

  useEffect(() => {
    if (!rootRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || hot) return;
    const firstRun = !hasPlayed.current;
    // Whoever is reading the finished result keeps it on screen until the pointer leaves.
    if (approved && !firstRun && pointerInside) return;
    let delay = STEP_MS;
    if (step === total) delay = APPROVAL_PAUSE_MS;
    if (approved) delay = firstRun ? 400 : autoRotate ? HOLD_BEFORE_NEXT_MS : HOLD_LOOP_MS;
    const timer = window.setTimeout(() => {
      hasPlayed.current = true;
      if (!approved) {
        setStep(step + 1);
      } else {
        if (!firstRun && autoRotate) {
          setSector((current) => SECTOR_ORDER[(SECTOR_ORDER.indexOf(current) + 1) % SECTOR_ORDER.length]);
        }
        setStep(0);
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [inView, hot, step, total, approved, autoRotate, pointerInside]);

  // On phones the tabs scroll sideways, keep the current one visible while the demo rotates.
  useEffect(() => {
    const tabs = tabsRef.current;
    const active = tabs?.querySelector<HTMLElement>(".is-active");
    if (tabs && active) tabs.scrollTo({ left: active.offsetLeft - tabs.offsetLeft - 8, behavior: "smooth" });
  }, [sector]);

  const pick = (next: DemoSector) => {
    setAutoRotate(false);
    setSector(next);
    setHot(null);
    hasPlayed.current = true;
    setStep(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? SECTORS[next].fields.length + 1 : 0);
  };

  const latestKey = !done ? config.fields[step - 1]?.key : undefined;
  const flagged = config.fields.find((field) => field.flag);
  const indexOf = (key: string) => config.fields.findIndex((field) => field.key === key);
  const on: On = (key) => {
    const classes = ["d-g"];
    if (step > indexOf(key) || hot === key) classes.push("is-on");
    if (hot === key) classes.push("is-hot");
    if (latestKey === key) classes.push("is-new");
    if (flagged?.key === key && !approved) classes.push("is-flag");
    return classes.join(" ");
  };
  const Scene = SCENES[sector];
  const showScan = !done && (sector === "surf" || sector === "mfg" || sector === "real");
  const withLang = (url: string) => (isEn ? `${url}?lang=en` : url);
  const text = (value: { cs: string; en: string }) => (isEn ? value.en : value.cs);
  // Cursor spotlight, same as the panel on the live site; CSS variables avoid re-rendering the demo.
  const trackCursor = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={rootRef}
      className="sd"
      data-sector={sector}
      onMouseMove={trackCursor}
      onPointerEnter={(e) => e.pointerType === "mouse" && setPointerInside(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPointerInside(false)}
    >
      <div className="sd-window">
        <div className="sd-bar">
          {showTabs && !fixedSector ? (
            <div ref={tabsRef} className="sd-tabs hide-scrollbar" role="tablist" aria-label={isEn ? "Pick your sector" : "Vyberte svůj obor"}>
              {SECTOR_ORDER.map((key) => {
                const active = key === sector;
                return (
                  <button key={key} type="button" role="tab" aria-selected={active} className={active ? "is-active" : ""} onClick={() => pick(key)}>
                    <span>{text(SECTORS[key].tab)}</span>
                    {active && <span className="sd-tab-bar" style={{ transform: `scaleX(${Math.min(step / total, 1)})` }} aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="sd-bar-title">{text(config.tab)}</span>
          )}
        </div>
        <div className="sd-body">
          <div className="sd-source">
            <div className="sd-pane-head">
              <span className="sd-file">{text(config.source)}</span>{" "}
              <span className="sd-sample">
                {sector === "ecom"
                  ? isEn
                    ? "Launched · results after the season"
                    : "Spuštěno · výsledky po sezóně"
                  : isEn
                    ? "Live"
                    : "V provozu"}
              </span>
            </div>
            <div className="sd-scene" key={sector}>
              {showScan && <span className="sd-scan" aria-hidden="true" style={{ top: `${6 + (step / total) * 88}%` }} />}
              <Scene on={on} isEn={isEn} />
            </div>
          </div>
          <div className="sd-fields">
            <div className="sd-pane-head" role="status">
              <span className={done ? "sd-working is-done" : "sd-working"}>
                <span className="sd-dot" aria-hidden="true" />
                {done ? (isEn ? "Read" : "Přečteno") : text(config.working)}
              </span>{" "}
              <span>
                {Math.min(step, total)}/{total}
              </span>
            </div>
            <ul key={sector}>
              {config.fields.map((field, index) => {
                const shown = step > index || hot === field.key;
                const needsCheck = Boolean(field.flag) && shown && !approved;
                return (
                  <li key={field.key}>
                    <button
                      type="button"
                      className={[hot === field.key && "is-hot", latestKey === field.key && "is-new"].filter(Boolean).join(" ")}
                      onMouseEnter={() => setHot(field.key)}
                      onMouseLeave={() => setHot(null)}
                      onFocus={() => setHot(field.key)}
                      onBlur={() => setHot(null)}
                    >
                      <span>{text(field)}</span>
                      {shown ? <b className={needsCheck ? "is-flag" : ""}>{isEn ? field.valueEn ?? field.value : field.value}</b> : <i aria-hidden="true" />}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className={`sd-result${done ? " is-ready" : ""}${approved ? " is-approved" : ""}`}>
              <b>{text(config.result)}</b>
              <span className="sd-result-meta">{text(config.resultMeta)}</span>
              {approved ? (
                <p className="sd-result-note is-done">
                  <span aria-hidden="true">✓</span> {text(config.approved)}
                </p>
              ) : (
                <>
                  <p className="sd-result-note">
                    {done && flagged?.flag ? text(flagged.flag) : isEn ? "Waiting for the read to finish" : "Čeká na dokončení čtení"}
                  </p>
                  <button type="button" className="sd-approve" disabled={!done} onClick={() => setStep(approvedStep)}>
                    {isEn ? "Approve" : "Schválit"}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="sd-foot">
          <p className="sd-outcome">{text(config.outcome)}</p>
          <div className="sd-actions">
            {isLockedHref(config.caseUrl) ? (
              <LockedTag isEn={isEn} />
            ) : (
              <Link href={withLang(config.caseUrl)} className="sd-link is-accent">
                {isEn ? "See the case study →" : "Detail řešení →"}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
