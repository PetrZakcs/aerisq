import type { DemoSector } from "@/components/SectorDemo";

export type IndustryId = "all" | "resort" | "developer" | "makleri" | "povrchy" | "ecommerce";
export type DaySectorId = "resort" | "developer" | "makleri" | "povrchy" | "ecommerce";
export type AuditSectorKey = "mfg" | "hospitality" | "ecommerce" | "realestate" | "brokers" | "surface" | "general";

export interface SpecOption {
  id: string;
  label: { cs: string; en: string };
  shortDesc: { cs: string; en: string };
  heroTitle: { cs: [string, string, string]; en: [string, string, string] }; // [beforeEm, em, afterEm]
  heroLead: { cs: string; en: string };
  heroChecks: { cs: string[]; en: string[] };
  badgeRight: { cs: string; en: string };
}

export interface PainCardData {
  title: { cs: string; en: string };
  text: { cs: string; en: string };
  widget:
    | { kind: "flow"; left: string[]; right: string[] }
    | { kind: "inbox"; items: { title: string; badge: string; ok?: boolean }[] }
    | { kind: "status"; head: string; progress: string; rows: { label: string; state: string; ok?: boolean }[] };
}

export interface ProjectRowData {
  id: IndustryId;
  who: { cs: string; en: string };
  sector: { cs: string; en: string };
  what: { cs: string; en: string };
  fact: { cs: string; en: string };
  href: string;
}

export interface IndustryProfile {
  id: IndustryId;
  navLabel: { cs: string; en: string };
  modalTitle: { cs: string; en: string };
  modalDesc: { cs: string; en: string };
  modalTag: { cs: string; en: string };
  integrationsLead: { cs: string; en: string };
  priorityChips: string[];
  projectsHeading: { cs: [string, string, string]; en: [string, string, string] };
  primaryCaseHref: string;
  primaryCaseLabel: { cs: string; en: string };
  demoSector: DemoSector;
  daySector: DaySectorId;
  auditSector: AuditSectorKey;
  specs: SpecOption[];
  pains: PainCardData[];
  painsEn: PainCardData[];
}

export const ALL_PROJECT_ROWS: ProjectRowData[] = [
  {
    id: "resort",
    who: { cs: "Butikový hotel, cca 30 pokojů", en: "Boutique hotel, about 30 rooms" },
    sector: { cs: "Hotelnictví & Gastro", en: "Hotels & Restaurants" },
    what: {
      cs: "Rychlé odpovědi hostům v 5 jazycích, akce a svatby z hovorů v úkolech, hlídaný majetek, sklad i směny.",
      en: "5-language guest replies, call-to-task wedding planning, borrowing control, kitchen stock and shift scheduling.",
    },
    fact: { cs: "Odpověď hostovi do 3 vteřin", en: "Guest reply draft within 3 s" },
    href: "/case-studies/resort",
  },
  {
    id: "developer",
    who: { cs: "Developer & Stavby", en: "Property developer" },
    sector: { cs: "Developeři & výstavba", en: "Developers & construction" },
    what: {
      cs: "Prověření parcel z katastru, insolvencí, záplav, územního plánu a sítí, plus přehled rozpracovaných staveb ve 3D z fotek.",
      en: "Plot checks covering land registry, insolvencies, floods, zoning and utilities, plus live 3D builds from mobile photos.",
    },
    fact: { cs: "Prověrka do 2 min · 4 stavby ve 3D", en: "Plot check under 2 min · 4 builds in 3D" },
    href: "/case-studies/developer",
  },
  {
    id: "makleri",
    who: { cs: "Realitní kanceláře & makléři", en: "Real estate brokers" },
    sector: { cs: "Reality & Makléři", en: "Real Estate & Brokerage" },
    what: {
      cs: "Prověrka listu vlastnictví, odhad ceny ze skutečných prodejů a zájemci seřazení podle vhodnosti.",
      en: "Title deed checks, prices from real sales and enquirers ranked by fit.",
    },
    fact: { cs: "Ukázka · zájemci podle vhodnosti", en: "Showcase · enquirers ranked by fit" },
    href: "/case-studies/makleri",
  },
  {
    id: "povrchy",
    who: { cs: "Renovace střech, fasád a dlažeb", en: "Roof, facade & paving restoration" },
    sector: { cs: "Terénní služby", en: "Field services" },
    what: {
      cs: "Přesná 3D výměra střech bez výjezdu, cenová nabídka ještě během hovoru a plán tras pro montážní party.",
      en: "Accurate 3D roof sizing before leaving the office, immediate pricing over the phone and grouped crew routes.",
    },
    fact: { cs: "V provozu celou sezónu · výměra do 10 s", en: "Live all season · area within 10 s" },
    href: "/case-studies/renovace-povrchu",
  },
  {
    id: "ecommerce",
    who: { cs: "E-shop & Sklad", en: "Online store & Warehouse" },
    sector: { cs: "E-commerce & Logistika", en: "E-commerce & Logistics" },
    what: {
      cs: "Samoobslužné vratky s dobropisem v účetnictví, párování plateb a fakturace a zpracování katalogu.",
      en: "Self-service returns with credit notes in accounting, payment matching and invoicing, and catalogue processing.",
    },
    fact: { cs: "Spuštěno · výsledky po sezóně", en: "Launched · results after the season" },
    href: "/case-studies/ecommerce",
  },
];

export const INDUSTRY_PROFILES: Record<IndustryId, IndustryProfile> = {
  all: {
    id: "all",
    navLabel: { cs: "Všechny obory", en: "All sectors" },
    modalTitle: { cs: "Obecný přehled", en: "General overview" },
    modalDesc: {
      cs: "Přehled řešení, která v českých firmách šetří čas každý den.",
      en: "Overview of working solutions saving teams hours every day.",
    },
    modalTag: { cs: "Přehled", en: "Overview" },
    integrationsLead: {
      cs: "Napojíme se na programy, ve kterých už vaše firma pracuje",
      en: "We plug into the software your company already runs",
    },
    priorityChips: ["Hotelová recepce", "Restaurace a pokladna", "Účetnictví a faktury", "Katastr a registry", "Pohoda", "Previo"],
    projectsHeading: {
      cs: ["Co už ", "funguje", " v českých firmách"],
      en: ["What already ", "works", " in daily business"],
    },
    primaryCaseHref: "#projekty",
    primaryCaseLabel: { cs: "Projít ukázky", en: "See the cases" },
    demoSector: "hosp",
    daySector: "resort",
    auditSector: "hospitality",
    specs: [
      {
        id: "overview",
        label: { cs: "Kompletní přehled", en: "Full overview" },
        shortDesc: { cs: "Všechny automatizace a příklady z provozu", en: "All deployments and use cases" },
        heroTitle: {
          cs: ["Zbavte svůj tým ručního přepisování, které vás ", "brzdí", "."],
          en: ["Free your team from manual admin that ", "slows", " your business down."],
        },
        heroLead: {
          cs: "Napojíme se na recepci, účetnictví i katastr, které už používáte. Systém připraví odpovědi, nabídky i podklady a váš člověk je jedním klikem potvrdí. První funkční pomocník běží za 14 dnů.",
          en: "We connect to the front desk, accounting and registry tools you already run. Replies, quotes and paperwork are prepared for 1-click staff confirmation — working live in 14 days.",
        },
        heroChecks: {
          cs: ["Žádná výměna vašich programů", "Systém je po předání váš bez pronájmu za uživatele", "Citlivá firemní data zůstávají pod vaší kontrolou"],
          en: ["No replacement of your current tools", "Yours to keep with zero per-seat lock-in", "Company data stays strictly under your control"],
        },
        badgeRight: { cs: "14denní pilot za 25 000 Kč · při pokračování plně odečteme", en: "14-day pilot 25,000 CZK · 100% credited if you continue" },
      },
    ],
    pains: [
      {
        title: { cs: "Ruční přepisování mezi programy", en: "Copying data by hand between tools" },
        text: {
          cs: "Lidé přepisují údaje z e-mailů, faktur a dodacích listů ručně do účetnictví, skladu nebo rezervací.",
          en: "Staff manually copy order, invoice and delivery details across email, accounting and stock.",
        },
        widget: { kind: "flow", left: ["faktura.pdf", "poptavka.eml", "dodaci-list.jpg"], right: ["Recepce", "Účetnictví", "Sklad"] },
      },
      {
        title: { cs: "Poptávky čekají do druhého dne", en: "Inquiries wait until tomorrow" },
        text: {
          cs: "Odpověď hostovi nebo cenová nabídka odejde pozdě večer nebo druhý den a zákazník mezitím nakoupí jinde.",
          en: "A guest reply or price quote goes out the next day, after the customer has moved elsewhere.",
        },
        widget: {
          kind: "inbox",
          items: [
            { title: "Poptávka svatby, 80 hostů", badge: "čeká 19 h" },
            { title: "Volno 13.–15. 11.?", badge: "čeká 6 h" },
            { title: "Pozdní příjezd hosta", badge: "návrh připraven", ok: true },
          ],
        },
      },
      {
        title: { cs: "Rozházená data bez rychlého přehledu", en: "Plenty of data, no quick overview" },
        text: {
          cs: "Rezervace, pokladna a sklad spolu nemluví. Vedení pak plánuje směny a nákupy podle pocitu.",
          en: "Bookings, registers and inventory live apart, forcing management to plan shifts and stock by guesswork.",
        },
        widget: {
          kind: "status",
          head: "Propojení provozu",
          progress: "1 / 3",
          rows: [
            { label: "Rezervace", state: "propojeno", ok: true },
            { label: "Pokladna", state: "ručně" },
            { label: "Sklad", state: "v Excelu" },
          ],
        },
      },
    ],
    painsEn: [
      {
        title: { cs: "Copying data by hand between tools", en: "Copying data by hand between tools" },
        text: {
          cs: "Staff manually copy order, invoice and delivery details across email, accounting and stock.",
          en: "Staff manually copy order, invoice and delivery details across email, accounting and stock.",
        },
        widget: { kind: "flow", left: ["invoice.pdf", "inquiry.eml", "delivery-note.jpg"], right: ["Front Desk", "Accounting", "Stock"] },
      },
      {
        title: { cs: "Inquiries wait until tomorrow", en: "Inquiries wait until tomorrow" },
        text: {
          cs: "A guest reply or price quote goes out the next day, after the customer has moved elsewhere.",
          en: "A guest reply or price quote goes out the next day, after the customer has moved elsewhere.",
        },
        widget: {
          kind: "inbox",
          items: [
            { title: "Wedding inquiry, 80 guests", badge: "waiting 19 h" },
            { title: "Free on 13–15 Nov?", badge: "waiting 6 h" },
            { title: "Late arrival", badge: "draft ready", ok: true },
          ],
        },
      },
      {
        title: { cs: "Plenty of data, no quick overview", en: "Plenty of data, no quick overview" },
        text: {
          cs: "Bookings, registers and inventory live apart, forcing management to plan shifts and stock by guesswork.",
          en: "Bookings, registers and inventory live apart, forcing management to plan shifts and stock by guesswork.",
        },
        widget: {
          kind: "status",
          head: "Connected operations",
          progress: "1 / 3",
          rows: [
            { label: "Bookings", state: "connected", ok: true },
            { label: "Register", state: "manual" },
            { label: "Stock", state: "in Excel" },
          ],
        },
      },
    ],
  },

  resort: {
    id: "resort",
    navLabel: { cs: "Hotely & resorty", en: "Hotels & resorts" },
    modalTitle: { cs: "Hotelnictví, Resorty & Gastro", en: "Hotels, Resorts & Dining" },
    modalDesc: {
      cs: "Rychlé odpovědi hostům, hlídané svatby a akce, přehled majetku i skladu.",
      en: "Fast guest replies, tracked events & weddings, asset control and kitchen stock.",
    },
    modalTag: { cs: "V provozu · 30 pokojů", en: "Live · 30 rooms" },
    integrationsLead: {
      cs: "Napojíme se na hotelovou recepci, pokladnu i poštu, kterou už používáte",
      en: "Works directly over your existing booking desk, register and inbox",
    },
    priorityChips: ["Hotelová recepce", "Restaurace a pokladna", "Sklad a zásoby", "E-mail a WhatsApp", "Previo", "Mews", "HotelTime"],
    projectsHeading: {
      cs: ["Nasazeno v provozu ", "hotelu s restaurací", ""],
      en: ["Running live in a ", "hotel with a restaurant", ""],
    },
    primaryCaseHref: "/case-studies/resort",
    primaryCaseLabel: { cs: "Detail řešení pro hotel", en: "Explore the hotel case study" },
    demoSector: "hosp",
    daySector: "resort",
    auditSector: "hospitality",
    specs: [
      {
        id: "reception",
        label: { cs: "Recepce & dotazy hostů", en: "Front desk & guest replies" },
        shortDesc: { cs: "Odpověď hostovi v 5 jazycích do 3 vteřin i mimo směnu", en: "5-language guest reply drafts within 3 seconds" },
        heroTitle: {
          cs: ["Žádný dotaz hosta ", "nečeká", " do rána."],
          en: ["No guest inquiry ", "waits", " until morning."],
        },
        heroLead: {
          cs: "Booking, e-mail i WhatsApp na jednom místě. Odpověď s cenou i kódem ke dveřím recepční jen potvrdí jedním klikem.",
          en: "Booking, email and WhatsApp in one view. Pricing, door PINs and spa offers are prepared for 1-click front-desk sign-off.",
        },
        heroChecks: {
          cs: ["Čeština, němčina, angličtina, polština i italština", "Napojeno na Previo, Mews nebo HotelTime", "Nic neodejde bez potvrzení recepce"],
          en: ["Czech, German, English, Polish & Italian", "Works over Previo, Mews or HotelTime", "Nothing sends without front-desk approval"],
        },
        badgeRight: { cs: "Ověřeno v provozu butikového hotelu", en: "Proven in a boutique hotel's daily operation" },
      },
      {
        id: "events",
        label: { cs: "Svatby, akce & správa majetku", en: "Weddings, events & asset control" },
        shortDesc: { cs: "Druhý mozek pro akce: co bylo domluveno a kdo co zařizuje, plus přehled majetku", en: "A second brain for events: what was agreed and who does what, plus an equipment log" },
        heroTitle: {
          cs: ["Svatby a akce nestojí na ", "jednom člověku", "."],
          en: ["Weddings & events never depend on ", "one person", "."],
        },
        heroLead: {
          cs: "Druhý mozek pro akce: hovory, e-maily a schůzky propojené v jedné kartě akce, kde každý vidí, co bylo dohodnuto a co má udělat. K tomu přehled, kdo si co půjčil.",
          en: "A second brain for events: calls, e-mails and meetings linked in one event card where everyone sees what was agreed and what to do. Plus a log of who borrowed what.",
        },
        heroChecks: {
          cs: ["Hovory, e-maily a schůzky v jedné kartě akce", "Úkoly pro recepci, kuchyň i údržbu s termíny", "První kalkulace sálu, pokojů a cateringu hned po poptávce"],
          en: ["Calls, e-mails and meetings in one event card", "Tasks with deadlines for front desk, kitchen and maintenance", "A first hall, room and catering quote right after the enquiry"],
        },
        badgeRight: { cs: "Konec zapomenutých domluv a ztraceného vybavení", en: "Zero dropped promises or lost equipment" },
      },
      {
        id: "ops",
        label: { cs: "Kuchyně, směny & sklad", en: "Kitchen, shifts & stock" },
        shortDesc: { cs: "Dodací list z fotky za 5 s, včasné nákupy a směny podle rezervací", en: "5 s photo stock intake, smart purchasing & booking-matched shifts" },
        heroTitle: {
          cs: ["Kuchyně a směny podle ", "reálných rezervací", "."],
          en: ["Kitchen & shifts matched to ", "real bookings", "."],
        },
        heroLead: {
          cs: "Dodací list stačí vyfotit a za 5 s je ve skladu. Vedení vidí, co dojde do víkendu i kolik lidí dát na směnu.",
          en: "Snap paper delivery notes straight into stock in 5 seconds, predict weekend shortages and plan exact shift staffing.",
        },
        heroChecks: {
          cs: ["Konec přepisování dodacích listů po zavíračce", "Nákupy surovin včas a bez plýtvání", "Jedna večerní stránka pro majitele místo pěti tabulek"],
          en: ["No late-night invoice typing in the kitchen", "Right-sized ingredient orders before weekends", "One evening page for the owner instead of five sheets"],
        },
        badgeRight: { cs: "Propojení recepce, restaurace a skladu", en: "Reception, restaurant & stock aligned" },
      },
    ],
    pains: [
      {
        title: { cs: "Zahraniční a noční dotazy čekají do rána", en: "Foreign & evening inquiries wait overnight" },
        text: {
          cs: "Dotaz v němčině nebo angličtině leží v poště přes noc a host mezitím objedná pobyt jinde.",
          en: "German or English questions wait in the inbox overnight while guests book elsewhere.",
        },
        widget: {
          kind: "inbox",
          items: [
            { title: "DE: Pokoj + Wellness", badge: "čeká 9 h" },
            { title: "Firemní akce, 35 osob", badge: "bez nabídky" },
            { title: "Noční příjezd #302", badge: "odpověď za 3 s", ok: true },
          ],
        },
      },
      {
        title: { cs: "Plán akce a inventář jen v hlavě jednoho člověka", en: "Event plans trapped in one person's head" },
        text: {
          cs: "Změny menu a počtu hostů zůstávají v poznámkách z telefonu. Když ten člověk nemá směnu, nikdo neví, co platí ani kdo má co zařídit.",
          en: "Menu and headcount changes stay in phone notes. When that person is off shift, nobody knows what stands or who does what.",
        },
        widget: {
          kind: "status",
          head: "Karta akce: svatba",
          progress: "3 úkoly",
          rows: [
            { label: "Hovor: změna menu", state: "kuchyň ví", ok: true },
            { label: "Počet hostů 55 → 62", state: "recepce" },
            { label: "Záloha v Pohodě", state: "čeká" },
          ],
        },
      },
      {
        title: { cs: "Přepisování dodáků a odhadování směn", en: "Manual delivery notes & roster guesswork" },
        text: {
          cs: "Kuchař po směně přepisuje papírové dodací listy do skladu a směny na víkend se lepí odhadem.",
          en: "Kitchen staff retype supplier slips late at night and weekend shifts ignore real bookings.",
        },
        widget: { kind: "flow", left: ["dodak-foto.jpg", "booking.eml", "stoly-trzby"], right: ["Sklad", "Recepce", "Směny"] },
      },
    ],
    painsEn: [
      {
        title: { cs: "Foreign & evening inquiries wait overnight", en: "Foreign & evening inquiries wait overnight" },
        text: {
          cs: "German or English questions wait in the inbox overnight while guests book elsewhere.",
          en: "German or English questions wait in the inbox overnight while guests book elsewhere.",
        },
        widget: {
          kind: "inbox",
          items: [
            { title: "DE: Room + Spa", badge: "waiting 9 h" },
            { title: "Company event, 35 guests", badge: "unquoted" },
            { title: "Night code #302", badge: "draft in 3 s", ok: true },
          ],
        },
      },
      {
        title: { cs: "Event plans trapped in one person's head", en: "Event plans trapped in one person's head" },
        text: {
          cs: "Menu and headcount changes stay in phone notes. When that person is off shift, nobody knows what stands or who does what.",
          en: "Menu and headcount changes stay in phone notes. When that person is off shift, nobody knows what stands or who does what.",
        },
        widget: {
          kind: "status",
          head: "Event card: wedding",
          progress: "3 tasks",
          rows: [
            { label: "Call: menu change", state: "kitchen knows", ok: true },
            { label: "Guests 55 → 62", state: "front desk" },
            { label: "Advance invoice", state: "pending" },
          ],
        },
      },
      {
        title: { cs: "Manual delivery notes & roster guesswork", en: "Manual delivery notes & roster guesswork" },
        text: {
          cs: "Kitchen staff retype supplier slips late at night and weekend shifts ignore real bookings.",
          en: "Kitchen staff retype supplier slips late at night and weekend shifts ignore real bookings.",
        },
        widget: { kind: "flow", left: ["note-photo.jpg", "booking.eml", "table-orders"], right: ["Stock", "Front Desk", "Shifts"] },
      },
    ],
  },

  developer: {
    id: "developer",
    navLabel: { cs: "Developeři & výstavba", en: "Developers & construction" },
    modalTitle: { cs: "Developeři & výstavba", en: "Developers & construction" },
    modalDesc: {
      cs: "Prověřený pozemek do 2 min, stavby ve 3D a rozpočty pod kontrolou.",
      en: "Plot check in 2 min, sites in 3D and budgets under control.",
    },
    modalTag: { cs: "Částečně v provozu · 4 stavby", en: "Partly live · 4 sites" },
    integrationsLead: {
      cs: "Propojíme katastr, rejstříky a mapy s vašimi rozpočty, fakturami a stavebním deníkem",
      en: "Connecting the land registry, registers and maps with your budgets, invoices and site diary",
    },
    priorityChips: ["Katastr a rejstříky", "Rozpočty KROS a RTS", "Faktury a účetnictví", "Stavební deník", "Helios", "Pohoda"],
    projectsHeading: {
      cs: ["Částečně nasazeno ", "u developera", ""],
      en: ["Partly live ", "at a developer", ""],
    },
    primaryCaseHref: "/case-studies/developer",
    primaryCaseLabel: { cs: "Detail řešení pro developera", en: "Explore the developer case study" },
    demoSector: "real",
    daySector: "developer",
    auditSector: "realestate",
    specs: [
      {
        id: "parcels",
        label: { cs: "Prověrka parcel před koupí", en: "Parcel checks before buying" },
        shortDesc: { cs: "Majitelé, exekuce, záplavy, sítě i územní plán hotové do 2 minut", en: "Owners, insolvencies, floods, utilities & zoning checked under 2 min" },
        heroTitle: {
          cs: ["Prověřený pozemek do ", "2 minut", "."],
          en: ["Plot checked in under ", "2 minutes", "."],
        },
        heroLead: {
          cs: "Zadáte parcelu a do 2 minut vidíte sedm okruhů rizik: vlastníky a zástavy, insolvence, záplavy, svah, územní plán, sítě i bezpečnost lokality.",
          en: "Enter a parcel and within 2 minutes see seven risk areas: owners and liens, insolvency, floods, slope, zoning, utilities and location safety.",
        },
        heroChecks: {
          cs: ["Vlastníci, zástavy, břemena a exekuce", "Záplavy, svah, územní plán a sítě", "Akviziční list se semaforem rizik"],
          en: ["Owners, liens, easements and enforcement", "Floods, slope, zoning and utilities", "Acquisition memo with a risk traffic light"],
        },
        badgeRight: { cs: "Místo 2–4 hodin ručního hledání do 2 minut", en: "Under 2 minutes instead of 2–4 hours by hand" },
      },
      {
        id: "site3d",
        label: { cs: "Stav stavby ve 3D z kanceláře", en: "Live 3D build tracking" },
        shortDesc: { cs: "Fotky z mobilu proměněné ve 3D pohled aktuální lokality do minuty", en: "Phone photos rendered as a 3D site view in 1 min (4 active builds)" },
        heroTitle: {
          cs: ["Stavby ve ", "3D do minuty", " z kanceláře."],
          en: ["Builds in ", "3D in a minute", " from the office."],
        },
        heroLead: {
          cs: "Stavbyvedoucí nafotí stavbu mobilem a do minuty vidíte aktuální 3D model lokality. Už běží na 4 stavbách.",
          en: "Mobile photos turn into an up-to-date 3D site view within a minute — already live on 4 active builds.",
        },
        heroChecks: {
          cs: ["V provozu na 4 stavbách", "Stačí běžné fotky z telefonu, bez dronu", "Skutečný stav stavby bez dohadů v chatu"],
          en: ["Live across 4 active construction sites", "Normal phone photos, zero drone required", "Real site progress without chasing chat photos"],
        },
        badgeRight: { cs: "Používá se na 4 aktivních stavbách", en: "Live across 4 active builds" },
      },
      {
        id: "build",
        label: { cs: "Rozpočty, faktury & stavební deník", en: "Budgets, invoices & site diary" },
        shortDesc: { cs: "Nabídky subdodavatelů položku po položce, faktury ke stavbě a deník hlasem", en: "Subcontractor quotes line by line, invoices to the site and a voice diary" },
        heroTitle: {
          cs: ["Rozpočet stavby ", "pod kontrolou", " bez přepisování."],
          en: ["Site budgets ", "under control", " without retyping."],
        },
        heroLead: {
          cs: "Systém přečte rozpočty z KROSu, RTS i Excelu, porovná nabídky subdodavatelů, přiřadí fakturu ke stavbě a etapě a stavbyvedoucí nadiktuje deník přímo na stavbě.",
          en: "The system reads budgets from KROS, RTS and Excel, compares subcontractor quotes, matches each invoice to a site and stage, and the site manager dictates the diary on site.",
        },
        heroChecks: {
          cs: ["Chybějící práce a cenové odchylky označené", "Faktura z fotky ke stavbě, etapě a rozpočtu", "Hlídání povolení, kolaudací a lhůt"],
          en: ["Missing work and price gaps flagged", "Invoice from a photo matched to site, stage and budget", "Permits, approvals and deadlines tracked"],
        },
        badgeRight: { cs: "Rozšíření systému, který developer používá", en: "An extension of the system the developer uses" },
      },
    ],
    pains: [
      {
        title: { cs: "2–4 hodiny ručního hledání u každé parcely", en: "2–4 hours of manual searching per parcel" },
        text: {
          cs: "Katastr, insolvence, záplavy, terén, územní plán a sítě se dohledávají ručně v různých mapách a rejstřících.",
          en: "The cadastre, insolvencies, floods, terrain, zoning and utilities are checked by hand across different maps and registers.",
        },
        widget: { kind: "flow", left: ["parcela-2215", "katastr-lv", "insolvence"], right: ["Záplavy & sítě", "Posouzení", "Investice"] },
      },
      {
        title: { cs: "Problémy zjištěné až po podpisu smlouvy", en: "Hidden risks found after signing" },
        text: {
          cs: "Věcná břemena, ochranná pásma sítí nebo nevhodný svah v běžném inzerátu nenajdete.",
          en: "Easements, utility buffers or steep slope risks rarely show up in real estate ads.",
        },
        widget: {
          kind: "inbox",
          items: [
            { title: "Parcela 412/8 · břemeno sítě", badge: "riziko!" },
            { title: "Záplavová zóna", badge: "prověřit" },
            { title: "Čistý list vlastnictví", badge: "v pořádku", ok: true },
          ],
        },
      },
      {
        title: { cs: "Stav stavby rozházený ve fotkách po chatu", en: "Build progress lost in WhatsApp threads" },
        text: {
          cs: "Fotky od stavbyvedoucích zapadnou v chatu, rozpočty se kontrolují ručně a bez cesty na stavbu nevidíte celek.",
          en: "Mobile photos scatter across chat groups and leadership lacks an accurate overview.",
        },
        widget: {
          kind: "status",
          head: "4 rozpracované stavby",
          progress: "3D přehled",
          rows: [
            { label: "Lokalita A · Hrubá stavba", state: "3D za 52 s", ok: true },
            { label: "Lokalita B · Základy", state: "aktuální", ok: true },
            { label: "Nové fotky ze stavby", state: "nahrává se" },
          ],
        },
      },
    ],
    painsEn: [
      {
        title: { cs: "2–4 hours of manual searching per parcel", en: "2–4 hours of manual searching per parcel" },
        text: {
          cs: "The cadastre, insolvencies, floods, terrain, zoning and utilities are checked by hand across different maps and registers.",
          en: "The cadastre, insolvencies, floods, terrain, zoning and utilities are checked by hand across different maps and registers.",
        },
        widget: { kind: "flow", left: ["parcel-2215", "title-deed", "insolvency"], right: ["Floods & lines", "Deal Memo", "Team"] },
      },
      {
        title: { cs: "Hidden risks found after signing", en: "Hidden risks found after signing" },
        text: {
          cs: "Easements, utility buffers or steep slope risks rarely show up in real estate ads.",
          en: "Easements, utility buffers or steep slope risks rarely show up in real estate ads.",
        },
        widget: {
          kind: "inbox",
          items: [
            { title: "Parcel 412/8 · utility easement", badge: "risk!" },
            { title: "Flood zone overlap", badge: "check" },
            { title: "Clean title deed", badge: "verified", ok: true },
          ],
        },
      },
      {
        title: { cs: "Build progress lost in WhatsApp threads", en: "Build progress lost in WhatsApp threads" },
        text: {
          cs: "Mobile photos scatter across chat groups and leadership lacks an accurate overview.",
          en: "Mobile photos scatter across chat groups and leadership lacks an accurate overview.",
        },
        widget: {
          kind: "status",
          head: "4 active sites",
          progress: "3D live",
          rows: [
            { label: "Site A · Framing", state: "3D in 52 s", ok: true },
            { label: "Site B · Foundations", state: "up to date", ok: true },
            { label: "New site photos", state: "processing" },
          ],
        },
      },
    ],
  },

  makleri: {
    id: "makleri",
    navLabel: { cs: "Realitní kanceláře", en: "Estate agencies" },
    modalTitle: { cs: "Realitní kanceláře & makléři", en: "Estate agencies & agents" },
    modalDesc: {
      cs: "Prověrka nemovitosti, odhad ceny ze skutečných prodejů a zájemci seřazení podle vhodnosti.",
      en: "Property checks, prices from real sales and enquirers ranked by fit.",
    },
    modalTag: { cs: "V provozu · rozšiřujeme", en: "Live · being extended" },
    integrationsLead: {
      cs: "Propojíme katastr, ceny ze skutečných prodejů a realitní portály s vaším systémem pro klienty",
      en: "Connecting the land registry, real sale prices and property portals with your client system",
    },
    priorityChips: ["Katastr", "Sreality", "Bezrealitky", "iDnes Reality", "Systém pro klienty", "E-mail"],
    projectsHeading: {
      cs: ["V provozu ", "v realitní kanceláři", ""],
      en: ["Live ", "at an estate agency", ""],
    },
    primaryCaseHref: "/case-studies/makleri",
    primaryCaseLabel: { cs: "Detail řešení pro makléře", en: "Explore the estate agency case study" },
    demoSector: "real",
    daySector: "makleri",
    auditSector: "brokers",
    specs: [
      {
        id: "buyers",
        label: { cs: "Výběr vhodných zájemců", en: "Picking the right enquirers" },
        shortDesc: { cs: "Každý zájemce vyhodnocený: financování, shoda s nemovitostí a vážnost zájmu", en: "Every enquirer assessed: financing, fit with the property and seriousness" },
        heroTitle: {
          cs: ["Víte, komu volat ", "jako prvnímu", "."],
          en: ["Know whom to call ", "first", "."],
        },
        heroLead: {
          cs: "Po zveřejnění inzerátu dostane každý zájemce rychlou odpověď s pár otázkami. Systém vyhodnotí financování, shodu s rozpočtem a dispozicí, termín stěhování i vážnost zájmu a zájemce seřadí se zdůvodněním.",
          en: "Once the listing is live, every enquirer gets a quick reply with a few questions. The system assesses financing, fit with budget and layout, moving date and seriousness, and ranks enquirers with a reason.",
        },
        heroChecks: {
          cs: ["Hotovost, schválená hypotéka, nebo zatím nic", "U pronájmu příjem, počet osob a zvířata", "Koho pozvat, rozhoduje makléř"],
          en: ["Cash, approved mortgage or nothing yet", "For rentals: income, household and pets", "The agent decides whom to invite"],
        },
        badgeRight: { cs: "Méně prohlídek s lidmi, kteří nekoupí", en: "Fewer viewings with people who will not buy" },
      },
      {
        id: "deed",
        label: { cs: "Prověrka nemovitosti & odhad ceny", en: "Property check & price estimate" },
        shortDesc: { cs: "List vlastnictví do 60 s a cena ze skutečných prodejů v okolí", en: "Title deed in 60 s and a price from real sales nearby" },
        heroTitle: {
          cs: ["Na náběr ", "připravený", " za minutu."],
          en: ["Ready for the listing meeting ", "in a minute", "."],
        },
        heroLead: {
          cs: "Systém stáhne list vlastnictví a ukáže vlastníky, zástavy, břemena i exekuce. K tomu rozpětí ceny podle zapsaných prodejů podobných nemovitostí v okolí, ne podle inzerátů.",
          en: "The system pulls the title deed and shows owners, liens, easements and enforcement. Plus a price range from recorded sales of similar properties nearby, not from listings.",
        },
        heroChecks: {
          cs: ["Vlastníci, zástavy, břemena a exekuce", "Cena ze skutečných prodejů, ne z inzerátů", "Podklad pro prodávajícího, který obstojí"],
          en: ["Owners, liens, easements and enforcement", "Prices from real sales, not listings", "A pack for the seller that holds up"],
        },
        badgeRight: { cs: "Náběr bez právních překvapení", en: "Listings without legal surprises" },
      },
      {
        id: "listing",
        label: { cs: "Inzerát, prohlídky & rezervace", en: "Listing, viewings & reservation" },
        shortDesc: { cs: "Text inzerátu ke schválení, prohlídkový den a předvyplněná smlouva", en: "Listing copy for approval, a viewing day and a pre-filled agreement" },
        heroTitle: {
          cs: ["Prohlídky bez ", "telefonování", " tam a zpět."],
          en: ["Viewings without ", "phone tag", "."],
        },
        heroLead: {
          cs: "Z parametrů a fotek vznikne text inzerátu, který makléř upraví. Vhodní zájemci si sami vyberou čas na prohlídkovém dnu a po dohodě je rezervační smlouva předvyplněná ke kontrole advokátem.",
          en: "Details and photos become listing copy the agent edits. Suitable enquirers pick a viewing slot themselves, and once agreed the reservation agreement is pre-filled for a lawyer to check.",
        },
        heroChecks: {
          cs: ["Text inzerátu schvaluje makléř", "Zájemci si vyberou čas sami", "Rezervační smlouva ke kontrole advokátem"],
          en: ["The agent approves the listing copy", "Enquirers book a slot themselves", "Reservation agreement checked by a lawyer"],
        },
        badgeRight: { cs: "Méně administrativy po zveřejnění", en: "Less admin after the listing goes live" },
      },
    ],
    pains: [
      {
        title: { cs: "Desítky dotazů a nevíte, kdo to myslí vážně", en: "Dozens of enquiries and no idea who is serious" },
        text: {
          cs: "Po zveřejnění přijdou desítky zpráv z portálů a e-mailu. Bez informace o financování obvoláváte všechny stejně.",
          en: "Once a listing is live, dozens of messages arrive from portals and e-mail. With no idea about financing, you call everyone the same way.",
        },
        widget: {
          kind: "inbox",
          items: [
            { title: "Sreality: 3+kk Nusle", badge: "bez odpovědi" },
            { title: "E-mail: hypotéka?", badge: "neověřeno" },
            { title: "Zájemce s hotovostí", badge: "volat první", ok: true },
          ],
        },
      },
      {
        title: { cs: "Cena podle inzerátů, ne podle prodejů", en: "Prices from listings, not from sales" },
        text: {
          cs: "Prodávající přijde s cenou z inzerátů, které bývají vyšší než skutečné prodeje. Podložit to čísly zabere hodiny.",
          en: "Sellers arrive with prices from listings, which tend to be higher than real sales. Backing it with numbers takes hours.",
        },
        widget: {
          kind: "status",
          head: "Odhad ceny",
          progress: "6 prodejů",
          rows: [
            { label: "Inzeráty v okolí", state: "vyšší" },
            { label: "Zapsané prodeje", state: "podklad", ok: true },
            { label: "Rozpětí ceny", state: "ke schválení" },
          ],
        },
      },
      {
        title: { cs: "Ruční čtení listu vlastnictví a přepisování", en: "Reading title deeds and retyping by hand" },
        text: {
          cs: "Před každým náběrem ruční hledání zástav a břemen a po dohodě přepisování údajů do rezervační smlouvy.",
          en: "Before every listing meeting, liens and easements are searched by hand, and after a deal the details are retyped into the agreement.",
        },
        widget: { kind: "flow", left: ["lv-2381.pdf", "sreality.eml", "fotky.zip"], right: ["Prověrka", "Inzerát", "Smlouva"] },
      },
    ],
    painsEn: [
      {
        title: { cs: "Dozens of enquiries and no idea who is serious", en: "Dozens of enquiries and no idea who is serious" },
        text: {
          cs: "Once a listing is live, dozens of messages arrive from portals and e-mail. With no idea about financing, you call everyone the same way.",
          en: "Once a listing is live, dozens of messages arrive from portals and e-mail. With no idea about financing, you call everyone the same way.",
        },
        widget: {
          kind: "inbox",
          items: [
            { title: "Portal: 3-room flat", badge: "no reply" },
            { title: "E-mail: mortgage?", badge: "unchecked" },
            { title: "Cash buyer", badge: "call first", ok: true },
          ],
        },
      },
      {
        title: { cs: "Prices from listings, not from sales", en: "Prices from listings, not from sales" },
        text: {
          cs: "Sellers arrive with prices from listings, which tend to be higher than real sales. Backing it with numbers takes hours.",
          en: "Sellers arrive with prices from listings, which tend to be higher than real sales. Backing it with numbers takes hours.",
        },
        widget: {
          kind: "status",
          head: "Price estimate",
          progress: "6 sales",
          rows: [
            { label: "Listings nearby", state: "higher" },
            { label: "Recorded sales", state: "basis", ok: true },
            { label: "Price range", state: "to approve" },
          ],
        },
      },
      {
        title: { cs: "Reading title deeds and retyping by hand", en: "Reading title deeds and retyping by hand" },
        text: {
          cs: "Before every listing meeting, liens and easements are searched by hand, and after a deal the details are retyped into the agreement.",
          en: "Before every listing meeting, liens and easements are searched by hand, and after a deal the details are retyped into the agreement.",
        },
        widget: { kind: "flow", left: ["deed-2381.pdf", "portal.eml", "photos.zip"], right: ["Check", "Listing", "Agreement"] },
      },
    ],
  },

  povrchy: {
    id: "povrchy",
    navLabel: { cs: "Renovace střech & fasád", en: "Roof & facade restoration" },
    modalTitle: { cs: "Renovace střech, fasád & dlažeb", en: "Roof, facade & paving restoration" },
    modalDesc: {
      cs: "Výměra střechy z 3D dat za 10 s, týdenní plán part a zakázka od zálohy po doplatek.",
      en: "Roof area from 3D data in 10 s, a weekly crew plan and every job from deposit to final bill.",
    },
    modalTag: { cs: "V provozu · sezónu vyhodnocujeme", en: "Live · evaluating the season" },
    integrationsLead: {
      cs: "Propojíme katastr a 3D mapy s vaším ceníkem, rozpisem part a fakturací",
      en: "Connecting the land registry and 3D maps with your price list, crew schedule and invoicing",
    },
    priorityChips: ["Katastr a 3D mapy", "Váš ceník", "Rozpis part", "Fakturace", "Poptávky z webu a telefonu", "Pohoda"],
    projectsHeading: {
      cs: ["Celou sezónu v provozu u ", "firmy na renovace", ""],
      en: ["Live all season at a ", "restoration company", ""],
    },
    primaryCaseHref: "/case-studies/renovace-povrchu",
    primaryCaseLabel: { cs: "Detail řešení pro renovace", en: "Explore the restoration case study" },
    demoSector: "surf",
    daySector: "povrchy",
    auditSector: "surface",
    specs: [
      {
        id: "lidar",
        label: { cs: "Přesná výměra střechy za 10 s", en: "Exact roof sizing in 10 s" },
        shortDesc: { cs: "Skutečná 3D plocha střechy i se sklonem a přesahy bez měření na místě", en: "True 3D pitched roof area & overhangs calculated remotely in 10 s" },
        heroTitle: {
          cs: ["Přesná cena střechy ještě ", "po telefonu", "."],
          en: ["Exact roof quote while ", "on the phone", "."],
        },
        heroLead: {
          cs: "Systém najde dům v katastru a z leteckého 3D měření spočítá skutečnou plochu střechy i se sklonem a přesahy. Do 10 s, bez výjezdu jen kvůli měření.",
          en: "The system finds the house in the land registry and works out the true roof area from aerial 3D data, pitch and overhangs included. Within 10 s, with no trip just to measure.",
        },
        heroChecks: {
          cs: ["Plocha i se sklonem a okapovými přesahy", "Nabídka podle vašeho ceníku, kontroluje obchodník", "Na místě ji parta jako vždy ověří"],
          en: ["Area with pitch and eave overhangs", "A quote from your price list, checked by sales", "The crew still verifies on site as usual"],
        },
        badgeRight: { cs: "Běželo celou sezónu u firmy na renovace", en: "Ran all season at a restoration company" },
      },
      {
        id: "dispatch",
        label: { cs: "Týdenní plán part & ubytování", en: "Weekly crew plan & lodging" },
        shortDesc: { cs: "Zakázky seskupené po krajích, stejné práce za sebou a ubytování pro partu", en: "Jobs grouped by region, similar work back to back and lodging for the crew" },
        heroTitle: {
          cs: ["Plán part bez prázdných ", "přejezdů", "."],
          en: ["Crew routes with zero ", "empty miles", "."],
        },
        heroLead: {
          cs: "Plán rozvrhne výjezdy part po celé ČR na týden: stejné typy prací za sebou, bez prázdných přejezdů a s doporučeným ubytováním. Dispečer plán jen potvrdí.",
          en: "The plan lays out crew trips across the country for the week: similar work back to back, no empty runs and suggested lodging. The dispatcher only confirms.",
        },
        heroChecks: {
          cs: ["Střechy a dlažby seskupené zvlášť", "Ubytování pro partu poblíž zakázek", "Příjezd pro techniku ověřený před výjezdem"],
          en: ["Roofs and paving grouped separately", "Lodging for the crew near the jobs", "Truck access checked before the trip"],
        },
        badgeRight: { cs: "Týdenní plán part po celé ČR", en: "A weekly crew plan across the country" },
      },
      {
        id: "jobs",
        label: { cs: "Zakázka od zálohy po doplatek", en: "A job from deposit to final bill" },
        shortDesc: { cs: "Záloha po potvrzení, lešení a stroje k zakázce, doplatek po předání", en: "Deposit on confirmation, scaffolding and machines per job, final bill after handover" },
        heroTitle: {
          cs: ["Zakázka hlídaná ", "od zálohy po doplatek", "."],
          en: ["Every job tracked ", "from deposit to final bill", "."],
        },
        heroLead: {
          cs: "Po potvrzení odejde zálohová faktura a systém hlídá úhradu. Přidělí lešení nebo vysokotlaké stroje a pohlídá jejich svoz, po předání vystaví doplatek a později zákazníkovi nabídne impregnaci.",
          en: "Once confirmed, the deposit invoice goes out and payment is tracked. Scaffolding or pressure washers are assigned and collected on time, the final bill follows handover and the customer later gets an impregnation offer.",
        },
        heroChecks: {
          cs: ["Zálohová faktura a hlídání úhrady", "Lešení a stroje přidělené k zakázce", "Doplatek po předání a nabídka impregnace"],
          en: ["Deposit invoice and payment tracking", "Scaffolding and machines assigned per job", "Final bill after handover and an impregnation offer"],
        },
        badgeRight: { cs: "Nic nezapadne mezi obchodem a partou", en: "Nothing falls between sales and the crew" },
      },
    ],
    pains: [
      {
        title: { cs: "Podstřelené metry z běžných 2D map", en: "2D maps undercount real roof area" },
        text: {
          cs: "Rozdíl mezi 2D půdorysem 184 m² a šikmou střechou 225 m² znamená desítky metrů práce zdarma.",
          en: "The gap between a 184 m² flat footprint and a 225 m² pitched roof hits your profit directly.",
        },
        widget: { kind: "flow", left: ["půdorys 184 m²", "laserové 3D", "sklon 35°"], right: ["225 m²", "Nabídka", "Pohoda"] },
      },
      {
        title: { cs: "Zbytečné výjezdy jen kvůli změření", en: "Unpaid trips just to measure" },
        text: {
          cs: "Než technik dojede dům změřit a připraví rozpočet, zákazník podepíše u rychlejší konkurence.",
          en: "By the time a rep drives out to measure and draft a quote, the customer signs elsewhere.",
        },
        widget: {
          kind: "inbox",
          items: [
            { title: "RD Brno · betonová taška", badge: "10 s výměra", ok: true },
            { title: "Vjezd pro dodávku 3,2 m", badge: "ověřit" },
            { title: "Trasa Kuřim → Rosice", badge: "sloučeno", ok: true },
          ],
        },
      },
      {
        title: { cs: "Neefektivní přejezdy napříč kraji", en: "Wasted transit across regions" },
        text: {
          cs: "Bez chytrého seskupení zakázek jezdí party přes půl okresu na jednotlivé domy.",
          en: "Without regional clustering, crews spend hours driving between isolated single houses.",
        },
        widget: {
          kind: "status",
          head: "Plán part · Čt",
          progress: "3 trasy",
          rows: [
            { label: "Jihomoravský okruh (3 RD)", state: "naplánováno", ok: true },
            { label: "Technika: tlaková souprava", state: "připraveno", ok: true },
            { label: "Zálohová faktura", state: "ke schválení" },
          ],
        },
      },
    ],
    painsEn: [
      {
        title: { cs: "2D maps undercount real roof area", en: "2D maps undercount real roof area" },
        text: {
          cs: "The gap between a 184 m² flat footprint and a 225 m² pitched roof hits your profit directly.",
          en: "The gap between a 184 m² flat footprint and a 225 m² pitched roof hits your profit directly.",
        },
        widget: { kind: "flow", left: ["2D footprint 184 m²", "3D elevation", "35° pitch"], right: ["225 m² true", "Quote", "Pohoda"] },
      },
      {
        title: { cs: "Unpaid trips just to measure", en: "Unpaid trips just to measure" },
        text: {
          cs: "By the time a rep drives out to measure and draft a quote, the customer signs elsewhere.",
          en: "By the time a rep drives out to measure and draft a quote, the customer signs elsewhere.",
        },
        widget: {
          kind: "inbox",
          items: [
            { title: "Brno House · Concrete tile", badge: "10 s size", ok: true },
            { title: "3.2 m truck access", badge: "verify" },
            { title: "Route Kurim → Rosice", badge: "batched", ok: true },
          ],
        },
      },
      {
        title: { cs: "Wasted transit across regions", en: "Wasted transit across regions" },
        text: {
          cs: "Without regional clustering, crews spend hours driving between isolated single houses.",
          en: "Without regional clustering, crews spend hours driving between isolated single houses.",
        },
        widget: {
          kind: "status",
          head: "Crew schedule · Thu",
          progress: "3 routes",
          rows: [
            { label: "South Moravia loop (3 jobs)", state: "scheduled", ok: true },
            { label: "Rig: Pressure wash set", state: "ready", ok: true },
            { label: "Advance invoice", state: "to approve" },
          ],
        },
      },
    ],
  },

  ecommerce: {
    id: "ecommerce",
    navLabel: { cs: "E-shopy & sklady", en: "Online stores & stock" },
    modalTitle: { cs: "E-shopy & sklady", en: "Online stores & warehouses" },
    modalDesc: {
      cs: "Vratky bez e-mailování, popisy a fotky produktů ke schválení a platby spárované s objednávkami.",
      en: "Returns without e-mail back-and-forth, product copy and photos for approval, and payments matched to orders.",
    },
    modalTag: { cs: "Spuštěno · výsledky po sezóně", en: "Launched · results after the season" },
    integrationsLead: {
      cs: "Propojíme e-shop, banku a účetnictví bez ručního přepisování",
      en: "Connecting your store, bank and accounting without retyping",
    },
    priorityChips: ["E-shop a objednávky", "Banka a platby", "Účetnictví a faktury", "Ceníky dodavatelů", "Dopravci", "Pohoda"],
    projectsHeading: {
      cs: ["Spuštěno v ", "e-shopu", ""],
      en: ["Launched at an ", "online store", ""],
    },
    primaryCaseHref: "/case-studies/ecommerce",
    primaryCaseLabel: { cs: "Detail řešení pro e-shop", en: "Explore the online store case study" },
    demoSector: "ecom",
    daySector: "ecommerce",
    auditSector: "ecommerce",
    specs: [
      {
        id: "returns",
        label: { cs: "Samoobslužné vratky & dobropisy", en: "Self-service returns & credit notes" },
        shortDesc: { cs: "Zákazník zadá vratku online, dobropis čeká ke schválení v účetnictví", en: "Customers file returns online; the credit note waits for approval in accounting" },
        heroTitle: {
          cs: ["Vratky bez ", "e-mailování", " tam a zpět."],
          en: ["Returns without ", "e-mail ping-pong", "."],
        },
        heroLead: {
          cs: "Zákazník zadá číslo objednávky a důvod vratky online. Systém ověří nákup a lhůtu, vytvoří kód pro dopravce a po příjmu zboží připraví dobropis, který účetní schválí jedním klikem.",
          en: "The customer enters the order number and reason online. The system checks the purchase and deadline, creates a carrier code and, once the goods arrive, drafts a credit note accounting approves in one click.",
        },
        heroChecks: {
          cs: ["Ověření nákupu a 14denní lhůty", "Kód pro dopravce bez e-mailů", "Dobropis schvaluje člověk"],
          en: ["Purchase and 14-day deadline checked", "Carrier code without e-mails", "A person approves the credit note"],
        },
        badgeRight: { cs: "Spuštěno · výsledky vyhodnotíme po sezóně", en: "Launched · results evaluated after the season" },
      },
      {
        id: "catalog",
        label: { cs: "Katalog: popisy & fotky", en: "Catalogue: copy & photos" },
        shortDesc: { cs: "Texty a čisté fotky z ceníků dodavatelů, schválené po dávkách", en: "Copy and clean photos from supplier price lists, approved in batches" },
        heroTitle: {
          cs: ["Novinky na e-shopu bez ", "nočního psaní", "."],
          en: ["New products online without ", "late-night typing", "."],
        },
        heroLead: {
          cs: "Z ceníků a podkladů dodavatelů systém připraví české popisy, parametry a začištěné fotky. Manažer je projde po dávkách a schválí, nic se nepublikuje samo.",
          en: "From supplier price lists and files the system drafts Czech descriptions, attributes and cleaned-up photos. A manager reviews and approves them in batches; nothing publishes on its own.",
        },
        heroChecks: {
          cs: ["Popisy a parametry z ceníků dodavatelů", "Začištěné produktové fotky", "Schvalování po dávkách"],
          en: ["Copy and attributes from supplier lists", "Cleaned-up product photos", "Approval in batches"],
        },
        badgeRight: { cs: "Stovky novinek bez ručního přepisování", en: "Hundreds of new items without retyping" },
      },
      {
        id: "payments",
        label: { cs: "Platby & fakturace", en: "Payments & invoicing" },
        shortDesc: { cs: "Platby z banky spárované s objednávkami a faktury bez přepisování", en: "Bank payments matched to orders and invoices without retyping" },
        heroTitle: {
          cs: ["Platby spárované ", "bez tabulek", "."],
          en: ["Payments matched ", "without spreadsheets", "."],
        },
        heroLead: {
          cs: "Systém spáruje platby z bankovních výpisů s objednávkami a připraví faktury v účetnictví. Co nesedí, dostane účetní jako výjimku na jednom místě.",
          en: "The system matches bank payments to orders and prepares invoices in accounting. Anything that does not fit lands with the accountant as an exception in one place.",
        },
        heroChecks: {
          cs: ["Párování plateb z výpisů", "Faktury bez ručního přepisování", "Výjimky řeší člověk"],
          en: ["Payments matched from statements", "Invoices without retyping", "A person handles exceptions"],
        },
        badgeRight: { cs: "Účtárna řeší jen výjimky", en: "Accounting handles only exceptions" },
      },
    ],
    pains: [
      {
        title: { cs: "Desítky zpráv kolem jedné vratky", en: "Dozens of emails per return" },
        text: {
          cs: "Hledání čísla objednávky, ruční hlídání 14denní lhůty, posílání štítku a přepis dobropisu do účetnictví.",
          en: "Looking up orders, checking return windows, issuing labels and typing credit notes manually.",
        },
        widget: { kind: "flow", left: ["vratka-klienta", "dopravce", "banka"], right: ["Dobropis", "Sklad", "E-shop"] },
      },
      {
        title: { cs: "Ruční párování plateb v účtárně", en: "Matching payments by hand" },
        text: {
          cs: "Účetní páruje platby z výpisů s objednávkami ručně a v sezóně se to hromadí rychleji, než stíhá.",
          en: "The accountant matches bank payments to orders by hand, and in peak season it piles up faster than they can keep up.",
        },
        widget: {
          kind: "inbox",
          items: [
            { title: "Platba 2 490 Kč · obj. 48219", badge: "spárováno", ok: true },
            { title: "Platba bez variabilního symbolu", badge: "výjimka" },
            { title: "Faktura 2025-311", badge: "připravena", ok: true },
          ],
        },
      },
      {
        title: { cs: "Ruční úpravy stovek položek od dodavatelů", en: "Manual cleanup of supplier catalogues" },
        text: {
          cs: "Dodavatelské tabulky přicházejí v různém formátu a bez kontroly je nelze rovnou pustit na e-shop.",
          en: "Supplier spreadsheets arrive messy and still need clean human-checked descriptions before going live.",
        },
        widget: {
          kind: "status",
          head: "Chod e-shopu",
          progress: "spuštěno",
          rows: [
            { label: "Párování plateb z banky", state: "běží", ok: true },
            { label: "Portál pro vratky zákazníků", state: "běží", ok: true },
            { label: "Souhrn po sezóně", state: "sbírá se" },
          ],
        },
      },
    ],
    painsEn: [
      {
        title: { cs: "Dozens of emails per return", en: "Dozens of emails per return" },
        text: {
          cs: "Looking up orders, checking return windows, issuing labels and typing credit notes manually.",
          en: "Looking up orders, checking return windows, issuing labels and typing credit notes manually.",
        },
        widget: { kind: "flow", left: ["return-request", "carrier", "bank"], right: ["Credit Note", "Stock", "Store"] },
      },
      {
        title: { cs: "Matching payments by hand", en: "Matching payments by hand" },
        text: {
          cs: "The accountant matches bank payments to orders by hand, and in peak season it piles up faster than they can keep up.",
          en: "The accountant matches bank payments to orders by hand, and in peak season it piles up faster than they can keep up.",
        },
        widget: {
          kind: "inbox",
          items: [
            { title: "Payment 2,490 CZK · order 48219", badge: "matched", ok: true },
            { title: "Payment without reference", badge: "exception" },
            { title: "Invoice 2025-311", badge: "ready", ok: true },
          ],
        },
      },
      {
        title: { cs: "Manual cleanup of supplier catalogues", en: "Manual cleanup of supplier catalogues" },
        text: {
          cs: "Supplier spreadsheets arrive messy and still need clean human-checked descriptions before going live.",
          en: "Supplier spreadsheets arrive messy and still need clean human-checked descriptions before going live.",
        },
        widget: {
          kind: "status",
          head: "Store operations",
          progress: "launched",
          rows: [
            { label: "Bank payment matching", state: "running", ok: true },
            { label: "Customer returns portal", state: "running", ok: true },
            { label: "Post-season summary", state: "collecting" },
          ],
        },
      },
    ],
  },
};

export const INDUSTRY_ORDER: IndustryId[] = ["all", "resort", "developer", "makleri", "povrchy", "ecommerce"];

export function parseIndustryId(raw: string | string[] | undefined | null): IndustryId | null {
  const val = Array.isArray(raw) ? raw[0] : raw;
  if (!val) return null;
  const k = val.toLowerCase();
  if (k === "resort" || k === "hotel" || k === "hosp") return "resort";
  if (k === "makleri" || k === "realitky" || k === "brokers") return "makleri";
  if (k === "developer" || k === "reality" || k === "real") return "developer";
  if (k === "povrchy" || k === "surf" || k === "renovace") return "povrchy";
  if (k === "ecommerce" || k === "eshop" || k === "ecom") return "ecommerce";
  if (k === "all" || k === "vse") return "all";
  return null;
}
