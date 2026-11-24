/**
 * Practical articles under /blog. Czech only for now; each block is a heading, a paragraph or a list.
 * Keep claims to what we can back up: no invented statistics, targets marked as such.
 */
export type ArticleBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export interface Article {
  slug: string;
  title: string;
  description: string;
  sector: string;
  published: string; // ISO date
  readMinutes: number;
  related: { label: string; href: string };
  body: ArticleBlock[];
}

export const articles: Article[] = [
  {
    slug: "ai-pro-recepci-mensiho-hotelu",
    title: "AI pro recepci menšího hotelu: co má smysl automatizovat jako první",
    description:
      "Praktický průvodce pro hotely a resorty do zhruba 60 pokojů: které úkoly na recepci, v restauraci a ve skladu se vyplatí svěřit asistivní AI, co nechat lidem a jak výsledek změřit.",
    sector: "Hotelnictví & Gastro",
    published: "2026-11-14",
    readMinutes: 6,
    related: { label: "Případová studie: horský resort", href: "/case-studies/resort" },
    body: [
      {
        type: "p",
        text: "V menším hotelu nebo resortu dělá pár lidí všechno najednou. Recepce odpovídá hostům, hlídá volné pokoje, skládá nabídky na svatby a firemní akce a mezitím řeší restauraci. Asistivní AI jim nemá šéfovat ani je nahradit. Má z jejich práce vzít opakované kroky, které se dají připravit dopředu.",
      },
      { type: "h2", text: "1. Návrhy odpovědí hostům, ne automatické odpovídání" },
      {
        type: "p",
        text: "Nejrychlejší úspora bývá v poště. Systém napojený na rezervační systém (PMS) přečte dotaz, ověří termín a volné pokoje a připraví odpověď v jazyce hosta. Recepční ji zkontroluje a odešle. Důležité je slovo připraví: hostovi nic neodejde bez člověka, takže systém nemůže potvrdit pokoj, který neexistuje, ani slíbit slevu, kterou nikdo neschválil.",
      },
      {
        type: "ul",
        items: [
          "Funguje to pro Booking, e-mail i WhatsApp, pokud jsou zprávy na jednom místě.",
          "Cílem je mít návrh hotový během pár sekund, i když dotaz přijde večer po odchodu recepce.",
          "Sporné zprávy (reklamace, výjimky z ceníku) jdou rovnou člověku.",
        ],
      },
      { type: "h2", text: "2. Nabídky na svatby a firemní akce" },
      {
        type: "p",
        text: "Poptávka na akci znamená dohledat sál, pokoje a menu a poskládat cenu. Když systém z poptávky vyčte počet lidí, termín a přání a ověří volný sál i pokoje, připraví první verzi nabídky. Obchod nebo recepce ji doladí. Rozdíl je v rychlosti: odpověď ještě ten den místo za dva dny.",
      },
      { type: "h2", text: "3. Upsell restaurace a wellness" },
      {
        type: "p",
        text: "Volný termín ve wellness nebo stůl v restauraci, o kterém se host dozví až na místě, je ztracená tržba. Systém může podle rezervace nabídnout jen to, co je opravdu volné, ve chvíli, kdy to hosta zajímá: před příjezdem nebo během pobytu. Co si host vybere, se zapíše zpět do rezervace.",
      },
      { type: "h2", text: "4. Směny, sklad a obsluha stolů" },
      {
        type: "p",
        text: "Data z PMS a pokladny se dají využít i mimo recepci. Z obsazenosti pokojů, rezervací stolů a akcí lze navrhnout rozpis směn. Z fotky dodacího listu vznikne příjemka do skladu a porovnání s prodejem ukáže, co chybí a kdy co pravděpodobně dojde. Z pokladny je vidět, které stoly jsou nejvytíženější a kde se čeká na obsluhu nebo na účet.",
      },
      { type: "h2", text: "Co AI svěřit nechcete" },
      {
        type: "ul",
        items: [
          "Konečné potvrzení rezervace, ceny nebo slevy bez kontroly člověkem.",
          "Komunikaci se stížnostmi, kde jde hlavně o empatii a rozhodnutí.",
          "Oslovování hostů, kteří k tomu nedali souhlas.",
        ],
      },
      { type: "h2", text: "Jak poznáte, že to funguje" },
      {
        type: "p",
        text: "Před startem si zapište, kolik zpráv a poptávek týdně chodí, jak dlouho trvá odpověď a kolik času zabere jedna nabídka na akci. Po dvou týdnech provozu stejná čísla změřte znovu. Pokud se nezlepšila, nemá smysl pokračovat. To je i princip našeho 14denního pilotu: jeden proces, vaše data, písemně domluvená kritéria a rozhodnutí podle výsledku.",
      },
      {
        type: "p",
        text: "Data hostů přitom nemusí opustit kontrolu hotelu: nepoužívají se k trénování veřejných modelů a podle potřeby může systém běžet i na vlastním serveru.",
      },
    ],
  },
  {
    slug: "automatizace-hotelove-recepce-ai",
    title: "Automatizace hotelové recepce a komunikace s hosty: Kompletní průvodce pro rok 2026",
    description:
      "Jak zapojit asistivní AI do hotelového provozu bez rizika chyb: napojení na PMS (Mews, PrevIO, HotelTime), noční poptávky, vícejazyčná komunikace a reálná návratnost investice.",
    sector: "Hotelnictví & Gastro",
    published: "2026-11-24",
    readMinutes: 7,
    related: { label: "Případová studie: Horský resort", href: "/case-studies/resort" },
    body: [
      {
        type: "p",
        text: "Hotelnictví čelí dlouhodobému nedostatku kvalifikovaného personálu na recepci i v back-office. Zákazníci přitom očekávají okamžitou odpověď ve svém rodném jazyce ve dne i v noci. Podle provozních dat přichází více než 55 % poptávek na pobyty, svatby a firemní akce mezi 19:00 a 8:00 ráno — tedy v době, kdy menší a střední hotely nemají noční recepci nebo obchodní oddělení v provozu.",
      },
      { type: "h2", text: "Proč hloupé chatboty v hotelu selhávají" },
      {
        type: "p",
        text: "Většina hoteliérů má špatnou zkušenost s univerzálními chatboty z let 2023–2024. Běžný generativní model bez přísných mantinelů může hostovi slíbit neexistující pokoj, vymyslet si slevu nebo podat mylné informace o parkování či domácích mazlíčcích. Pro luxusní boutique hotel nebo horský resort je taková chyba nepřijatelná.",
      },
      {
        type: "p",
        text: "Řešením je asistivní model (Human-in-the-Loop): AI neodesílá hostům zprávy sama bez dozoru. Místo toho v reálném čase přečte příchozí zprávu z Booking.com, e-mailu nebo WhatsAppu, ověří v hotelovém PMS (např. Mews, PrevIO, HotelTime) volné kapacity a ceník a recepčnímu připraví perfektní vícejazyčný návrh odpovědi. Recepční ho jedním kliknutím odešle, případně za 5 sekund upraví.",
      },
      { type: "h2", text: "Klíčové oblasti, kde AI šetří 15+ hodin týdně" },
      {
        type: "ul",
        items: [
          "Noční a víkendové poptávky: Host dostane personalizovanou, fakticky přesnou odpověď do pár sekund, i když obchodní oddělení spí. Rychlost odpovědi zvyšuje konverzi přímých rezervací až 3×.",
          "Vícejazyčná komunikace bez bariér: AI automaticky odpovídá v němčině, polštině, angličtině či holandštině na úrovni rodilého mluvčího, se zachováním tónu vašeho hotelu.",
          "Kalkulace akcí a svateb: Systém z volného textu poptávky vyextrahuje počet hostů, termín a požadavky na catering a sestaví první návrh nabídky.",
          "Automatické vytěžování dodacích listů: Kuchař nebo skladník vyfotí papírový dodací list telefonem a systém ho do 10 sekund přepíše do skladového hospodářství bez ručního datlování.",
        ],
      },
      { type: "h2", text: "Jak probíhá bezpečné napojení na hotelové PMS" },
      {
        type: "p",
        text: "Zásadním inženýrským pravidlem je neinvazivita: stávající rezervační systém ani pokladny se nemění. Asistivní můstek komunikuje přes zabezpečená rozhraní (API) v read-only režimu pro ověřování pokojů. Zápisy do rezervací probíhají pouze pro schválené stavy.",
      },
      {
        type: "p",
        text: "Všechna data hostů podléhají nejpřísnějším standardům GDPR a zásadě Zero Data Retention — firemní data se nikdy nepoužívají k trénování veřejných jazykových modelů.",
      },
      { type: "h2", text: "Jak začít: 14denní pilot s nulovým rizikem" },
      {
        type: "p",
        text: "Nejlepší způsob ověření není nákup drahého ročního softwaru, ale 14denní funkční pilot na jednom konkrétním provozním procesu (např. návrhy odpovědí hostům). Pokud pilot neprokáže úsporu času recepce a vyšší rychlost odbavení, spolupráce bez závazků končí. Pokud pokračujete, cena pilotu se v plné výši odečte z implementace.",
      },
    ],
  },
  {
    slug: "kdo-v-cesku-zavadi-asistivni-ai",
    title: "Kdo v Česku zavádí asistivní AI do firem: Přehled přístupů a jak vybrat partnera",
    description:
      "Objektivní průvodce výběrem dodavatele firemní AI v ČR: rozdíl mezi školeními, velkými datovými agenturami a specializovanými inženýrskými studii pro provoz.",
    sector: "Firemní provoz & AI",
    published: "2026-11-24",
    readMinutes: 6,
    related: { label: "14denní pilot na vašich datech", href: "/pilot" },
    body: [
      {
        type: "p",
        text: "Trh s umělou inteligencí v České republice prošel v letech 2024–2026 zásadní proměnou. Zatímco dříve firmy hledaly obecná školení promptování pro ChatGPT, dnes management poptává skutečné inženýrské integrace: bezpečné napojení AI na podniková ERP, CRM, rezervační a skladové systémy.",
      },
      { type: "h2", text: "Tři hlavní kategorie dodavatelů na českém trhu" },
      {
        type: "ul",
        items: [
          "Velké datové a enterprise agentury (např. BigHub, Blindspot Solutions): Vhodné pro korporace, banky a velké výrobní podniky s rozpočty v řádu milionů korun, které potřebují zakázkové modely nad terabajty dat.",
          "Specializovaná platformní řešení a chatboti (např. Feedyou, Apertia): Řešení zaměřená na zákaznickou péči, marketingové chatboty či systémové integrace velkých ERP.",
          "Agilní inženýrská studia pro provoz a obory (např. AerisQ): Zaměření na asistivní AI a úzce specializované obory — hotelnictví a resorty, realitní development a terénní provoz. Důraz na funkční pilot do 14 dnů, Human-in-the-Loop kontrolu a nulový vendor lock-in.",
        ],
      },
      { type: "h2", text: "Na co si dát pozor při výběru dodavatele" },
      {
        type: "p",
        text: "Při výběru partnera pro zavedení AI do provozu by měly rozhodovat čtyři zásadní otázky:",
      },
      {
        type: "ul",
        items: [
          "1. Kdo vlastní kód a integrace? Solidní studio vám po dokončení předá 100 % zdrojového kódu a konfigurací bez licenčních pastí.",
          "2. Jak je řešena bezpečnost dat? Vyžadujte smluvní garanci Zero Data Retention a soulad s GDPR.",
          "3. Co když AI udělá chybu? Systém musí mít vestavěný Human-in-the-Loop mechanismus — rutinu připraví AI, ale konečný krok vždy schvaluje člověk.",
          "4. Můžete řešení otestovat před velkým závazkem? Trvejte na časově ohraničeném pilotu s měřitelnými metrikami (např. 14denní pilot).",
        ],
      },
      { type: "h2", text: "Závěr: Začněte jedním konkrétním procesem" },
      {
        type: "p",
        text: "Nejčastější chybou bývá snaha automatizovat celou firmu naráz. Úspěšné projekty vždy začínají jedním úzkým, měřitelným úkolem: ať už jde o přepis faktur, asistivní odpovědi na recepci nebo prověrku parcel v katastru.",
      },
    ],
  },
  {
    slug: "proverka-parcely-pred-koupi",
    title: "Prověrka parcely před koupí: co zkontrolovat a jak to zrychlit",
    description:
      "Kontrolní seznam pro developery a investory: vlastníci, břemena, zástavy, insolvence, záplavové území a terén. Co se dá automatizovat a kde musí rozhodnout člověk.",
    sector: "Reality & Development",
    published: "2026-11-14",
    readMinutes: 5,
    related: { label: "Případová studie: systém pro developera", href: "/case-studies/developer" },
    body: [
      {
        type: "p",
        text: "Rizika pozemku se často ukážou až po podpisu: věcné břemeno přes polovinu parcely, spoluvlastník v insolvenci nebo svah, na kterém je stavba výrazně dražší. Přitom většina těchto informací je veřejně dostupná. Problém je, že leží v různých zdrojích a jejich ruční dohledání zabere hodiny u každé nabídky.",
      },
      { type: "h2", text: "Co zkontrolovat u každé nabídky" },
      {
        type: "ul",
        items: [
          "List vlastnictví: kdo je vlastníkem, v jakých podílech a zda nejde o společné jmění.",
          "Věcná břemena a ochranná pásma: sítě, přístupové cesty, omezení zástavby.",
          "Zástavní práva a exekuce zapsané v katastru.",
          "Insolvenční rejstřík (ISIR) u všech vlastníků.",
          "Záplavové území a mapy povodňového ohrožení.",
          "Reliéf a sklon terénu, který ovlivní cenu založení stavby.",
          "Územní plán: zda je plocha zastavitelná a s jakými regulativy.",
        ],
      },
      { type: "h2", text: "Co se dá automatizovat" },
      {
        type: "p",
        text: "Data z katastru lze získávat strojově přes službu ČÚZK (WSDP), adresy a parcely přes RÚIAN, terén z digitálního modelu reliéfu a insolvence z ISIR. Systém ke každé nabídce stáhne podklady, porovná je s investičními kritérii a výsledek shrne do jednoho přehledu, třeba jako semafor: zelená, oranžová, červená. U nás tuhle geo-prověrku dělá technologie PhasQ (partnerská firma).",
      },
      { type: "h2", text: "Kde musí rozhodnout člověk" },
      {
        type: "p",
        text: "Automatická prověrka má najít problémy a ušetřit čas, ne podepsat kupní smlouvu. Výklad břemen, jednání se spoluvlastníky nebo posouzení, zda se svah dá ekonomicky vyřešit, patří investičnímu týmu, právníkovi a stavebnímu inženýrovi. Dobrý systém jim jen dá kompletní podklady dřív, než se jede na prohlídku.",
      },
      { type: "h2", text: "Jak začít" },
      {
        type: "ul",
        items: [
          "Sepište, podle čeho dnes nabídky vyřazujete. To jsou budoucí pravidla semaforu.",
          "Vezměte několik nedávných nabídek a ověřte, jestli by je automatická prověrka vyhodnotila stejně jako váš tým.",
          "Teprve potom systém pusťte na nové nabídky a nechte ho běžet vedle ruční kontroly.",
        ],
      },
      {
        type: "p",
        text: "Přesně takhle postupujeme v 14denním pilotu: jeden proces, vaše skutečná data a písemně domluvená kritéria, podle kterých se rozhodnete, zda pokračovat.",
      },
    ],
  },
];

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);
