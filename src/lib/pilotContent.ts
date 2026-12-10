import type { Lang } from "@/lib/i18n";
import type { PgDetailContent } from "@/lib/pageContent";

/** /pilot in the shared service template: plain words, the same pilot as on the sector pages. */
export const pilotContent: Record<Lang, PgDetailContent> = {
  cs: {
    eyebrow: "Pro hotely, developery, řemeslné firmy a e-shopy",
    title: "Za 14 dní víte, co se u vás vyplatí, a máte první hotový nástroj",
    heroSub:
      "Váš tým každý den ručně odpovídá, přepisuje a počítá. Za 14 pracovních dnů projdeme provoz, sepíšeme roadmapu a postavíme první nástroj nad vašimi daty. Za 25 000 Kč, které při pokračování odečteme z dalšího vývoje.",
    heroCtaLabel: "Domluvit 20 minut",
    heroSubLink: { label: "Vyzkoušet ukázku ↓", href: "#ukazka" },
    strip: [
      { k: "time", pre: "Od prvního dne do vyhodnocení.", bold: "14 pracovních dnů" },
      { k: "price", pre: "Při pokračování je odečteme z ceny dalšího vývoje.", bold: "25 000 Kč" },
      { k: "systems", pre: "Napojíme se na to, co už používáte. Nic neměníte.", bold: "Vaše systémy zůstávají" },
    ],
    audience: {
      eyebrow: "Pro koho to je",
      title: "Upřímně předem",
      fitTitle: "Dává smysl, když",
      fitItems: [
        "Váš tým tráví hodiny týdně opakovanou prací u počítače",
        "Máte data v systémech, které už používáte (rezervace, účetnictví, sklad, e-shop)",
        "Chcete vidět výsledek do pár týdnů, ne za půl roku",
        "Rozhodujete o tom sami, nebo máte rozhodovatele u hovoru",
      ],
      notFitTitle: "Nedává smysl, když",
      notFitItems: [
        "Hledáte hotovou krabicovou aplikaci za pár stovek měsíčně",
        "Chcete AI „na všechno“ bez konkrétního problému",
        "Nemáte, kdo by výstupy první dva týdny kontroloval",
        "Potřebujete jen web nebo marketing",
      ],
    },
    approachEyebrow: "Co dostanete",
    approachTitle: "Tři věci, které vám po pilotu zůstanou",
    approachSub: "I když dál nepokračujete.",
    pillars: [
      {
        tag: "Analýza",
        title: "Kde vám dnes mizí čas",
        desc: "Projdeme s vámi provoz, programy, které používáte, a čísla, která máte.",
        items: ["Mapa ruční práce, která se opakuje", "Odhad času, který jde ušetřit", "Co automatizovat nevyplatí"],
      },
      {
        tag: "Roadmapa",
        title: "Co postavit a v jakém pořadí",
        desc: "Plán, podle kterého se můžete rozhodnout, jestli a jak pokračovat.",
        items: ["Části seřazené podle přínosu", "Náročnost a orientační cena každé části", "Jak se napojí na vaše systémy"],
      },
      {
        tag: "První produkt",
        title: "Funkční nástroj na vašich datech",
        desc: "Ne prezentace, ale věc, kterou váš tým začne používat.",
        items: ["Vyzkoušený na skutečných případech", "Každý výstup před odesláním schvaluje člověk", "Kód i data jsou vaše"],
      },
    ],
    processEyebrow: "Průběh",
    processTitle: "Jak 14 dní proběhne",
    process: [
      { phase: "1", time: "Dny 1–3", title: "Analýza a napojení", desc: "Projdeme provoz s vašimi lidmi a bezpečně se napojíme na systémy, které už máte.", pill: "" },
      { phase: "2", time: "Dny 4–9", title: "Nastavení na vašich datech", desc: "Nástroj vyladíme na 50–100 vašich skutečných případech a připravíme schvalování jedním klikem.", pill: "" },
      { phase: "3", time: "Dny 10–13", title: "Zkušební provoz vedle týmu", desc: "Nástroj zpracovává skutečné případy souběžně s vaším týmem. Nic neodchází bez schválení.", pill: "Bez rizika pro provoz" },
      { phase: "4", time: "Den 14", title: "Vyhodnocení a roadmapa", desc: "Ukážeme výsledky a předáme roadmapu. Rozhodnete se, jestli pokračovat.", pill: "" },
    ],
    deliverablesEyebrow: "Na čem se můžete spolehnout",
    deliverablesTitle: "Pravidla, která platí vždy",
    deliverables: [
      { title: "Kód a data jsou vaše", desc: "Po zaplacení vám patří kód i dokumentace. Žádné licence za uživatele." },
      { title: "Nic neměníte", desc: "Rezervační systém, účetnictví i sklad zůstávají. Napojíme se na ně." },
      { title: "Rozhoduje člověk", desc: "Nástroj připraví podklad, váš člověk ho jedním klikem schválí." },
      { title: "NDA předem", desc: "Mlčenlivost podepisujeme dřív, než nám pošlete jakákoli data." },
    ],
    faq: [
      { q: "Co se stane po 20minutovém hovoru?", a: "Když uvidíme, že to dává smysl, pošleme vám náčrt řešení pro váš provoz: co postavit, s čím se propojí a co by to ušetřilo. Nic za něj neplatíte a k ničemu vás nezavazuje. Pilot začíná, až když se rozhodnete." },
      { q: "Co když AI udělá chybu?", a: "Nic neodchází bez schválení vaším člověkem. Nástroj připraví podklad, člověk ho zkontroluje a jedním klikem potvrdí nebo opraví. Ve zkušebním provozu běží vedle týmu, takže chyby vidíte dřív, než něco způsobí." },
      { q: "Co se dá za 14 dní opravdu postavit?", a: "Jeden konkrétní nástroj na vašich datech, například odpovědi hostům, prověrku parcel nebo kontrolu vratek. Funkční software, ne prezentace." },
      { q: "Co když po pilotu nepokračujeme?", a: "Nic dalšího neplatíte. Roadmapa i hotový nástroj vám zůstávají." },
      { q: "Musíme měnit systémy, které používáme?", a: "Ne. Napojujeme se na to, co už máte: rezervační systém, účetnictví, sklad nebo e-shop." },
      { q: "Jak jsou chráněna naše data?", a: "Podepisujeme NDA, data používáme jen pro váš projekt a nástroje nastavujeme tak, aby je poskytovatelé neukládali." },
    ],
  },
  en: {
    eyebrow: "For hotels, developers, trade businesses and online stores",
    title: "In 14 days you know what pays off for you, and you have a first working tool",
    heroSub:
      "Your team answers, retypes and calculates by hand every day. In 14 business days we walk through your operations, write a roadmap and build a first tool on your data. For 25,000 CZK, credited against further work if you continue.",
    heroCtaLabel: "Book 20 minutes",
    heroSubLink: { label: "Try the demo ↓", href: "#ukazka" },
    strip: [
      { k: "time", pre: "From day one to the review.", bold: "14 business days" },
      { k: "price", pre: "Credited against further work if you continue.", bold: "25,000 CZK" },
      { k: "systems", pre: "We connect to what you already use. Nothing changes.", bold: "Your systems stay" },
    ],
    audience: {
      eyebrow: "Who it is for",
      title: "Honestly, up front",
      fitTitle: "It makes sense when",
      fitItems: [
        "Your team spends hours a week on repetitive computer work",
        "Your data sits in systems you already use (bookings, accounting, stock, online store)",
        "You want to see a result within weeks, not in half a year",
        "You decide yourself, or the decision-maker joins the call",
      ],
      notFitTitle: "It doesn't make sense when",
      notFitItems: [
        "You are looking for an off-the-shelf app for a few euros a month",
        "You want AI “for everything” without a specific problem",
        "Nobody can check the outputs during the first two weeks",
        "You only need a website or marketing",
      ],
    },
    approachEyebrow: "What you get",
    approachTitle: "Three things that stay with you after the pilot",
    approachSub: "Even if you don't continue.",
    pillars: [
      {
        tag: "Analysis",
        title: "Where your time goes today",
        desc: "We walk through your operations, the software you use and the numbers you have.",
        items: ["A map of repetitive manual work", "An estimate of the time to save", "What is not worth automating"],
      },
      {
        tag: "Roadmap",
        title: "What to build, and in which order",
        desc: "A plan you can use to decide whether and how to continue.",
        items: ["Parts ranked by benefit", "Effort and a rough price for each part", "How it connects to your systems"],
      },
      {
        tag: "First product",
        title: "A working tool on your data",
        desc: "Not a presentation, but something your team starts using.",
        items: ["Tested on real cases", "A person approves every output before it goes out", "Code and data are yours"],
      },
    ],
    processEyebrow: "How it runs",
    processTitle: "How the 14 days go",
    process: [
      { phase: "1", time: "Days 1–3", title: "Analysis and connection", desc: "We walk through operations with your people and connect securely to the systems you already have.", pill: "" },
      { phase: "2", time: "Days 4–9", title: "Set up on your data", desc: "We tune the tool on 50–100 of your real cases and set up one-click approval.", pill: "" },
      { phase: "3", time: "Days 10–13", title: "Trial run next to your team", desc: "The tool handles real cases alongside your team. Nothing goes out without approval.", pill: "No risk to operations" },
      { phase: "4", time: "Day 14", title: "Review and roadmap", desc: "We show the results and hand over the roadmap. You decide whether to continue.", pill: "" },
    ],
    deliverablesEyebrow: "What you can rely on",
    deliverablesTitle: "Rules that always apply",
    deliverables: [
      { title: "Code and data are yours", desc: "Once paid, the code and documentation belong to you. No per-user licences." },
      { title: "Nothing changes", desc: "Booking system, accounting and stock stay as they are. We connect to them." },
      { title: "A person decides", desc: "The tool drafts, your person approves in one click." },
      { title: "NDA first", desc: "We sign confidentiality before you send us any data." },
    ],
    faq: [
      { q: "What happens after the 20-minute call?", a: "If it makes sense, we send you a sketch of the solution for your operations: what to build, what it connects to and what it would save. You pay nothing for it and it commits you to nothing. The pilot starts only when you decide." },
      { q: "What if the AI makes a mistake?", a: "Nothing goes out without approval by your person. The tool drafts, a person checks and confirms or corrects it in one click. In the trial run it works next to your team, so you see mistakes before they cause anything." },
      { q: "What can really be built in 14 days?", a: "One specific tool on your data, such as guest replies, plot checks or return checks. Working software, not a presentation." },
      { q: "What if we don't continue after the pilot?", a: "You pay nothing more. The roadmap and the finished tool stay with you." },
      { q: "Do we have to change the systems we use?", a: "No. We connect to what you already have: booking system, accounting, warehouse or online store." },
      { q: "How is our data protected?", a: "We sign an NDA, use data only for your project and configure tools so providers don't store it." },
    ],
  },
};
