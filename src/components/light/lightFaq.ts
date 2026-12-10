import type { IndustryId } from "./lightPersonalization";

type QA = { q: string; a: string };

/** 3–5 questions per sector, only about that operation. Price answer matches the claims policy. */
export const SECTOR_FAQ: Record<IndustryId, { cs: QA[]; en: QA[] }> = {
  resort: {
    cs: [
      { q: "Musíme měnit rezervační systém?", a: "Ne. Napojíme se na Previo, Mews, HotelTime nebo to, co používáte. Recepce dál pracuje ve svém systému, jen jí přibudou hotové návrhy odpovědí." },
      { q: "Odešle systém hostovi něco sám?", a: "Nikdy. Připraví odpověď v jazyce hosta i s ověřenou dostupností a cenou. Recepční ji zkontroluje a jedním klikem odešle." },
      { q: "Zvládne to němčinu, polštinu a další jazyky?", a: "Ano. Odpovědi připravuje v jazyce, ve kterém host napsal, a recepční vidí vedle i český překlad." },
      { q: "Co když máme hodně svateb a firemních akcí?", a: "Systém funguje jako druhý mozek pro akce. Hovory, e-maily a schůzky ke každé akci propojí do jedné karty: co bylo dohodnuto, co se od minule změnilo a kdo má co zařídit. Kdokoli z týmu ji otevře a ví, co platí. Kalkulaci vždy potvrzuje člověk." },
      { q: "Hodí se to i pro menší hotel nebo penzion?", a: "Ano, právě tam pomáhá nejvíc, protože provoz drží pár lidí. Systém, který ukazujeme, běží v hotelu se zhruba 30 pokoji. U velmi malých penzionů vám na konzultaci na rovinu řekneme, jestli se to vyplatí." },
      { q: "Co s osobními údaji hostů?", a: "Pracujeme jen s daty, která k danému úkolu potřebujeme, a nepoužívají se k trénování cizích AI modelů." },
      { q: "Kolik to stojí?", a: "Úvodní 20 minut je nezávazných. Za 25 000 Kč proběhne 14denní pilot: analýza provozu, roadmapa a první funkční produkt na vašich datech. Vše vám zůstává, a když pokračujete, celou částku odečteme z ceny." },
    ],
    en: [
      { q: "Do we have to change our booking system?", a: "No. We connect to Previo, Mews, HotelTime or whatever you use. The front desk keeps working in its system and simply gets ready-made reply drafts." },
      { q: "Does the system send anything to guests on its own?", a: "Never. It drafts a reply in the guest's language with verified availability and price. Staff check it and send it in one click." },
      { q: "Does it handle German, Polish and other languages?", a: "Yes. Replies are drafted in the guest's language and staff see a Czech translation alongside." },
      { q: "What if we run many weddings and corporate events?", a: "The system works as a second brain for events. It links calls, e-mails and meetings for each event into one card: what was agreed, what changed since last time and who does what. Anyone on the team opens it and knows what stands. A person always confirms the quote." },
      { q: "Does it suit a smaller hotel or guesthouse?", a: "Yes, that is where it helps most, because a few people run everything. The system we show runs at a hotel with about 30 rooms. For very small guesthouses we will tell you honestly in the consultation whether it pays off." },
      { q: "What about guests' personal data?", a: "We work only with the data a task needs, and it is never used to train outside AI models." },
      { q: "How much does it cost?", a: "The first 20 minutes are non-binding. For 25,000 CZK you get the 14-day pilot: an operations analysis, a roadmap and a first working product on your data. Everything stays yours, and if you continue the full amount is credited." },
    ],
  },
  developer: {
    cs: [
      { q: "Odkud berete data o pozemcích?", a: "Z veřejných zdrojů: katastr nemovitostí, insolvenční rejstřík, záplavová území, územní plány a data o sítích. Ke každému výsledku je vidět zdroj." },
      { q: "Nahradí to právní nebo technickou prověrku?", a: "Ne. Za pár minut dá první přehled, které pozemky má smysl řešit dál. Finální posouzení dělají vaši lidé nebo právník." },
      { q: "Jak funguje 3D přehled staveb?", a: "Stavbyvedoucí nafotí stavbu běžným mobilem, bez dronu. Do minuty se v mapě projektů objeví 3D pohled na aktuální stav, takže vedení i investor vidí postup bez cesty na stavbu. Běží na 4 stavbách." },
      { q: "Umí to pracovat s rozpočty z KROSu nebo RTS?", a: "Ano. Systém čte rozpočty a výkazy výměr z KROSu, RTS, PDF i Excelu, porovná nabídky subdodavatelů položku po položce a fakturu přiřadí ke stavbě a etapě. Schvaluje vždy člověk podle svého limitu." },
      { q: "Je to hotové, nebo to teprve vzniká?", a: "Prověrka pozemků a 3D pohled běží u developera, 3D na 4 stavbách. Rozpočty, faktury, stavební deník a prodej jednotek jsou funkční rozšíření, která nasazujeme po částech. Uvádíme jen časy, které systém skutečně měří." },
      { q: "Kolik to stojí?", a: "Úvodní 20 minut je nezávazných. Za 25 000 Kč proběhne 14denní pilot: analýza provozu, roadmapa a první funkční produkt na vašich datech. Vše vám zůstává, a když pokračujete, celou částku odečteme z ceny." },
    ],
    en: [
      { q: "Where does the plot data come from?", a: "Public sources: land registry, insolvency register, flood zones, zoning plans and utility data. Every result shows its source." },
      { q: "Does it replace legal or technical due diligence?", a: "No. In a few minutes it shows which plots are worth pursuing. Final assessment stays with your people or lawyer." },
      { q: "How does the 3D build overview work?", a: "The site manager photographs the site with an ordinary phone, no drone. Within a minute a 3D view of the current state appears on the project map, so management and investors see progress without travelling. Running on 4 sites." },
      { q: "Can it work with budgets from KROS or RTS?", a: "Yes. It reads budgets and bills of quantities from KROS, RTS, PDF and Excel, compares subcontractor quotes line by line and matches each invoice to a site and stage. A person always approves within their limit." },
      { q: "Is it finished or still being built?", a: "Parcel checks and the 3D view run at a developer, 3D on 4 sites. Budgets, invoices, the site diary and unit sales are working extensions we roll out in parts. We only state times the system actually measures." },
      { q: "How much does it cost?", a: "The first 20 minutes are non-binding. For 25,000 CZK you get the 14-day pilot: an operations analysis, a roadmap and a first working product on your data. Everything stays yours, and if you continue the full amount is credited." },
    ],
  },
  makleri: {
    cs: [
      { q: "Jak systém pozná vhodného zájemce?", a: "Zájemce dostane rychlou odpověď s několika otázkami: jak bude financovat, kdy se chce stěhovat a co hledá. Systém odpovědi porovná s nemovitostí a zájemce seřadí se stručným zdůvodněním. Nikoho sám neodmítne, koho pozvat, rozhoduje makléř." },
      { q: "Odkud berete ceny prodejů?", a: "Ze zapsaných kupních cen a cenových map, ne z inzerátů. U odhadu uvidíte, z jakých prodejů v okolí vychází." },
      { q: "Co s osobními údaji zájemců?", a: "Ptáme se jen na to, co k výběru potřebujete, a data zůstávají ve vašem systému." },
      { q: "Běží to už někde?", a: "Ano, systém běží v realitní kanceláři a postupně ho rozšiřujeme. Kolik času by ušetřil vašim makléřům, spočítáme v pilotu na vašich datech." },
      { q: "Kolik to stojí?", a: "Úvodní 20 minut je nezávazných. Za 25 000 Kč proběhne 14denní pilot: analýza provozu, roadmapa a první funkční produkt na vašich datech. Vše vám zůstává, a když pokračujete, celou částku odečteme z ceny." },
    ],
    en: [
      { q: "How does the system know who is a good fit?", a: "Each enquirer gets a quick reply with a few questions: how they will pay, when they want to move and what they are looking for. The system compares the answers with the property and ranks enquirers with a short reason. It never turns anyone away; the agent decides whom to invite." },
      { q: "Where do the sale prices come from?", a: "From recorded sale prices and price maps, not from listings. Each estimate shows which nearby sales it is based on." },
      { q: "What about enquirers' personal data?", a: "We only ask what you need to choose, and the data stays in your system." },
      { q: "Is it running anywhere yet?", a: "Yes, it runs at an estate agency and we keep extending it. How much time it would save your agents, we calculate in the pilot on your data." },
      { q: "How much does it cost?", a: "The first 20 minutes are non-binding. For 25,000 CZK you get the 14-day pilot: an operations analysis, a roadmap and a first working product on your data. Everything stays yours, and if you continue the full amount is credited." },
    ],
  },
  povrchy: {
    cs: [
      { q: "Jak přesná je výměra bez výjezdu?", a: "Plochu a sklon počítáme z 3D výškových dat ČÚZK. Pro nabídku to stačí; před zakázkou ji parta jako vždy ověří na místě." },
      { q: "Počítá cenu podle našeho ceníku?", a: "Ano. Nabídku skládá z vašich cen, materiálů a přirážek. Obchodník ji zkontroluje a pošle zákazníkovi ještě během hovoru." },
      { q: "Jak se plánují trasy part?", a: "Zakázky se seskupí podle okolí, typu práce a dostupné techniky a systém doporučí ubytování. Dispečer plán potvrdí a každá parta má trasu v mobilu." },
      { q: "Běželo to už v ostré sezóně?", a: "Ano. Systém běžel celou sezónu u firmy na renovace střech, fasád a dlažeb, sezóna skončila v listopadu. Přesná čísla, jako úsporu přejezdů a rychlost nabídek, právě vyhodnocujeme a zveřejníme je, až budou ověřená." },
      { q: "Hlídá i lešení a stroje?", a: "Ano. K zakázce přidělí lešení nebo vysokotlaké stroje, pohlídá svoz a hlášení závad. Zálohu i doplatek vystaví podle fáze zakázky." },
      { q: "Kolik to stojí?", a: "Úvodní 20 minut je nezávazných. Za 25 000 Kč proběhne 14denní pilot: analýza provozu, roadmapa a první funkční produkt na vašich datech. Vše vám zůstává, a když pokračujete, celou částku odečteme z ceny." },
    ],
    en: [
      { q: "How accurate is sizing without a site visit?", a: "Area and pitch come from ČÚZK 3D elevation data. That is enough for a quote; the crew still verifies on site before the job." },
      { q: "Does it price from our own price list?", a: "Yes. The quote uses your prices, materials and surcharges. Sales checks it and sends it to the customer while still on the call." },
      { q: "How are crew routes planned?", a: "Jobs are grouped by area, type of work and available equipment, and the system suggests lodging. The dispatcher confirms the plan and each crew gets its route on the phone." },
      { q: "Has it run in a real season?", a: "Yes. It ran all season at a roof, facade and paving restoration company; the season ended in November. We are evaluating the exact numbers, such as transit savings and quote speed, and will publish them once verified." },
      { q: "Does it track scaffolding and machines?", a: "Yes. It assigns scaffolding or pressure washers to the job and tracks pickup and fault reports. Deposit and final invoices follow the job stage." },
      { q: "How much does it cost?", a: "The first 20 minutes are non-binding. For 25,000 CZK you get the 14-day pilot: an operations analysis, a roadmap and a first working product on your data. Everything stays yours, and if you continue the full amount is credited." },
    ],
  },
  ecommerce: {
    cs: [
      { q: "Funguje to se Shoptetem a naším účetnictvím?", a: "Ano. Napojíme se na Shoptet, WooCommerce nebo vlastní řešení a na Pohodu či jiné účetnictví. Nic se nepřepisuje ručně." },
      { q: "Jak probíhá vratka?", a: "Zákazník ji zadá v portálu, systém ověří nákup a lhůtu, vytvoří kód pro dopravce a po příjmu zboží připraví dobropis. Dobropis schvaluje člověk." },
      { q: "Pomůže to i s katalogem?", a: "Ano. Z ceníků a feedů dodavatelů doplní kategorie, parametry a popisy a začistí fotky. Vy schvalujete po dávkách, nic se nepublikuje samo." },
      { q: "Jaké máte výsledky?", a: "V e-shopu jsme postavili a spustili zpracování katalogu, párování plateb a fakturaci a samoobslužné vratky. Výsledky vyhodnotíme po sezóně (Black Friday a Vánoce) a zveřejníme je, až budou ověřené." },
      { q: "Umíte i tisk štítků a expedici?", a: "Napojení na Balíkobot a plánování expedice máme navržené jako další krok. Zatím je to návrh, ne hotová věc, a řekneme vám to na rovinu." },
      { q: "Kolik to stojí?", a: "Úvodní 20 minut je nezávazných. Za 25 000 Kč proběhne 14denní pilot: analýza provozu, roadmapa a první funkční produkt na vašich datech. Vše vám zůstává, a když pokračujete, celou částku odečteme z ceny." },
    ],
    en: [
      { q: "Does it work with Shoptet and our accounting?", a: "Yes. We connect to Shoptet, WooCommerce or a custom store and to Pohoda or other accounting. Nothing is retyped by hand." },
      { q: "How does a return work?", a: "The customer files it in a portal, the system checks the deadline, creates the carrier label and drafts a credit note once goods arrive. A person approves the credit note." },
      { q: "Does it help with the catalogue too?", a: "Yes. It fills categories, attributes and descriptions from supplier price lists and feeds and cleans up photos. You approve in batches; nothing publishes on its own." },
      { q: "What are your results?", a: "At an online store we built and launched catalogue processing, payment matching and invoicing, and self-service returns. Results will be evaluated after the season (Black Friday and Christmas) and published once verified." },
      { q: "Can you do label printing and dispatch?", a: "Connecting Balíkobot and planning dispatch is designed as the next step. For now it is a design, not a finished feature, and we will say so plainly." },
      { q: "How much does it cost?", a: "The first 20 minutes are non-binding. For 25,000 CZK you get the 14-day pilot: an operations analysis, a roadmap and a first working product on your data. Everything stays yours, and if you continue the full amount is credited." },
    ],
  },
  all: { cs: [], en: [] },
};
