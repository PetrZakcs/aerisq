/** Hero "live" card scenarios per spec. Illustrative data, labelled as such in the UI. */

type L = { cs: string; en: string };

export interface HeroLiveScenario {
  source: L;
  time: string;
  input: L;
  checks: L[];
  output: L;
  action: L;
  done: L;
}

const s = (cs: string, en: string): L => ({ cs, en });

export const HERO_LIVE: Record<string, HeroLiveScenario[]> = {
  reception: [
    {
      source: s("Booking.com · host z Německa", "Booking.com · guest from Germany"),
      time: "22:47",
      input: s("Guten Tag, können wir am Freitag schon gegen 11 Uhr einchecken? Wir reisen mit unserem Hund.", "Guten Tag, können wir am Freitag schon gegen 11 Uhr einchecken? Wir reisen mit unserem Hund."),
      checks: [s("Pokoj 214 je v pátek volný od 10:00", "Room 214 is free from 10:00 on Friday"), s("Pes povolen, 300 Kč / noc podle ceníku", "Dog allowed, 300 CZK / night per price list")],
      output: s("Guten Tag, ein früher Check-in um 11 Uhr ist möglich. Ihr Hund ist willkommen (300 Kč pro Nacht)…", "Guten Tag, ein früher Check-in um 11 Uhr ist möglich. Ihr Hund ist willkommen (300 Kč pro Nacht)…"),
      action: s("Schválit a odeslat", "Approve & send"),
      done: s("Odesláno ráno v 7:02 · recepce jen potvrdila", "Sent at 7:02 · front desk only approved"),
    },
    {
      source: s("E-mail · poptávka", "E-mail · inquiry"),
      time: "23:15",
      input: s("Dobrý den, máte volno 12.–14. 3. pro 2 dospělé a dítě? A je v ceně wellness?", "Hello, do you have 12–14 March for 2 adults and a child? Is the spa included?"),
      checks: [s("Rodinný pokoj volný, 2 noci", "Family room free, 2 nights"), s("Wellness v ceně balíčku Relax", "Spa included in the Relax package")],
      output: s("Dobrý den, termín 12.–14. 3. máme volný v rodinném pokoji. Wellness je součástí balíčku Relax…", "Hello, 12–14 March is available in a family room. The spa is part of the Relax package…"),
      action: s("Schválit a odeslat", "Approve & send"),
      done: s("Odesláno · nabídka platí 48 h", "Sent · offer valid 48 h"),
    },
  ],
  events: [
    {
      source: s("Hovor · Google Meet se snoubenci", "Call · Google Meet with the couple"),
      time: "14:30",
      input: s("Svatba 14. 6., 80 hostů, raut, hudba do 2:00 a 12 pokojů pro rodinu.", "Wedding 14 June, 80 guests, buffet, music until 2 am and 12 rooms for family."),
      checks: [s("Termín volný v kalendáři akcí", "Date free in the event calendar"), s("12 pokojů zablokováno v rezervačním systému", "12 rooms held in the PMS")],
      output: s("Úkoly rozdány: kuchyně (raut 80 os.), údržba (stan a světla), recepce (12 pokojů)", "Tasks assigned: kitchen (buffet for 80), maintenance (tent & lights), front desk (12 rooms)"),
      action: s("Potvrdit úkoly", "Confirm tasks"),
      done: s("3 oddělení mají úkoly · kalkulace ke kontrole", "3 teams have tasks · quote ready to review"),
    },
  ],
  ops: [
    {
      source: s("Sklad kuchyně · inventura", "Kitchen stock · count"),
      time: "06:10",
      input: s("Fotka dodacího listu: smetana 12 l, máslo 8 kg, losos 6 kg", "Photo of delivery note: cream 12 l, butter 8 kg, salmon 6 kg"),
      checks: [s("Příjemka zapsána do Pohody", "Receipt entered in Pohoda"), s("Losos dojde ve čtvrtek podle akcí", "Salmon runs out Thursday given events")],
      output: s("Objednávka pro dodavatele: losos 10 kg na středu", "Supplier order: salmon 10 kg for Wednesday"),
      action: s("Schválit objednávku", "Approve order"),
      done: s("Objednáno · nic se nepřepisovalo ručně", "Ordered · nothing retyped by hand"),
    },
  ],
  parcels: [
    {
      source: s("Prověrka pozemku", "Plot check"),
      time: "09:12",
      input: s("Parcela 1234/5, k. ú. Říčany", "Plot 1234/5, Říčany cadastral area"),
      checks: [s("Katastr: bez zástav a břemen", "Land registry: no liens or easements"), s("Insolvence: čisté", "Insolvency: clear"), s("Záplavy: mimo zónu", "Flood: outside zone")],
      output: s("Územní plán: bydlení. Sítě v ulici: voda, plyn, kanalizace.", "Zoning: residential. Utilities on street: water, gas, sewer."),
      action: s("Uložit prověrku", "Save check"),
      done: s("Hotovo do 2 minut · podklad pro investiční komisi", "Done in under 2 min · ready for the investment board"),
    },
  ],
  site3d: [
    {
      source: s("Fotky ze stavby · mobil stavbyvedoucího", "Site photos · site manager's phone"),
      time: "16:40",
      input: s("42 fotek, bytový dům Na Výsluní", "42 photos, Na Výsluní apartment block"),
      checks: [s("Model ve 3D aktualizován", "3D model updated"), s("Hrubá stavba: 3. NP hotové", "Shell: 3rd floor done")],
      output: s("3D pohled je v mapě projektů, fotky uložené k etapě", "3D view is on the project map, photos filed to the stage"),
      action: s("Poslat vedení", "Send to management"),
      done: s("Přehled všech staveb na jedné obrazovce", "All builds on one screen"),
    },
  ],
  build: [
    {
      source: s("Faktura subdodavatele · fotka z mobilu", "Subcontractor invoice · phone photo"),
      time: "13:20",
      input: s("Faktura 2025-118, elektroinstalace, 184 500 Kč", "Invoice 2025-118, electrical works, 184,500 CZK"),
      checks: [s("Přiřazeno: bytový dům B, etapa hrubá stavba", "Matched: building B, shell stage"), s("Rozpočet etapy čerpán na 82 %", "Stage budget 82% used")],
      output: s("Položka kabelové trasy je o 12 % dražší než v nabídce", "Cable routing is 12% above the quoted price"),
      action: s("Poslat ke schválení", "Send for approval"),
      done: s("Schvaluje stavbyvedoucí podle svého limitu", "Approved by the site manager within their limit"),
    },
  ],
  buyers: [
    {
      source: s("Sreality · nový zájemce", "Portal · new enquirer"),
      time: "19:42",
      input: s("Dobrý den, byt 3+kk v Nuslích je ještě volný? Chtěli bychom se stěhovat v březnu.", "Hello, is the 3-room flat still available? We would like to move in March."),
      checks: [s("Financování: hypotéka schválená bankou", "Financing: mortgage approved by the bank"), s("Rozpočet a dispozice odpovídají", "Budget and layout match")],
      output: s("Vhodný zájemce, pořadí 2 z 14. Navrženo pozvat na prohlídku ve čtvrtek.", "Good fit, ranked 2 of 14. Suggested viewing on Thursday."),
      action: s("Pozvat na prohlídku", "Invite to a viewing"),
      done: s("Rozhodl makléř · zájemce si vybere čas sám", "The agent decided · the enquirer picks a slot"),
    },
  ],
  deed: [
    {
      source: s("Nová zakázka · byt 3+kk", "New listing · 3-room flat"),
      time: "09:30",
      input: s("List vlastnictví 2381, Praha 4 – Nusle", "Title deed 2381, Prague 4 – Nusle"),
      checks: [s("Bez věcných břemen a exekucí", "No easements or enforcement"), s("1 zástava bance, k výmazu při prodeji", "1 bank lien, to be cleared on sale")],
      output: s("Rozpětí ceny podle 6 zapsaných prodejů v okolí", "Price range from 6 recorded sales nearby"),
      action: s("Poslat prodávajícímu", "Send to the seller"),
      done: s("Prověřeno do 60 s · podklad na náběr", "Checked within 60 s · ready for the meeting"),
    },
  ],
  listing: [
    {
      source: s("Nová zakázka · fotky a parametry", "New listing · photos and details"),
      time: "13:10",
      input: s("Byt 3+kk, 74 m², 4. patro, balkon, MHD 3 min", "3-room flat, 74 m², 4th floor, balcony, tram 3 min"),
      checks: [s("Text inzerátu připravený", "Listing copy drafted"), s("Prohlídkový den: čtvrtek 16–19 h", "Viewing day: Thursday 4–7 pm")],
      output: s("Pozvánka pro 5 vhodných zájemců s výběrem času", "Invitation to 5 suitable enquirers to pick a slot"),
      action: s("Schválit a zveřejnit", "Approve and publish"),
      done: s("Makléř upravil a schválil", "Edited and approved by the agent"),
    },
  ],
  brokers: [
    {
      source: s("Nová zakázka · byt 3+kk", "New listing · 3-room flat"),
      time: "10:05",
      input: s("LV 2381, Praha 4 – Nusle", "Title deed 2381, Prague 4 – Nusle"),
      checks: [s("List vlastnictví: bez věcných břemen", "Title: no easements"), s("6 reálných prodejů v okolí", "6 real sales nearby")],
      output: s("Doporučená cena podle prodejů v okolí + 4 vhodní zájemci z databáze", "Suggested price from nearby sales + 4 matching buyers from your list"),
      action: s("Poslat majiteli", "Send to owner"),
      done: s("Prověřeno do 60 s", "Checked in 60 s"),
    },
  ],
  lidar: [
    {
      source: s("Telefonát zákazníka", "Customer call"),
      time: "11:20",
      input: s("Renovace střechy, Benešov, Na Vyhlídce 12", "Roof renovation, Benešov, Na Vyhlídce 12"),
      checks: [s("Plocha střechy změřena z 3D dat", "Roof area measured from 3D data"), s("Sklon a členitost dopočítány", "Pitch and complexity calculated")],
      output: s("Výměra 186 m² a cenová nabídka podle vašeho ceníku", "186 m² and a quote from your price list"),
      action: s("Poslat nabídku", "Send quote"),
      done: s("Cena ještě během hovoru · bez výjezdu", "Price during the call · no site visit"),
    },
  ],
  dispatch: [
    {
      source: s("Plán na zítřek", "Tomorrow's plan"),
      time: "17:00",
      input: s("6 zakázek, 3 party, 2 plošiny", "6 jobs, 3 crews, 2 lifts"),
      checks: [s("Zakázky seskupeny podle okolí", "Jobs grouped by area"), s("Technika rozdělena bez kolize", "Equipment split without clashes")],
      output: s("Parta A: Benešov, Vlašim · Parta B: Kolín · Parta C: Mělník", "Crew A: Benešov, Vlašim · Crew B: Kolín · Crew C: Mělník"),
      action: s("Poslat partám", "Send to crews"),
      done: s("Trasy v mobilu každé party", "Routes on every crew's phone"),
    },
  ],
  jobs: [
    {
      source: s("Potvrzená zakázka · střecha RD", "Confirmed job · family house roof"),
      time: "15:30",
      input: s("Čištění a nátěr střechy 225 m², Kuřim, termín 14.–15. 5.", "Roof cleaning and coating 225 m², Kuřim, 14–15 May"),
      checks: [s("Zálohová faktura odeslána, úhrada hlídaná", "Deposit invoice sent, payment tracked"), s("Lešení a vysokotlaká souprava přiděleny", "Scaffolding and pressure washer assigned")],
      output: s("Svoz lešení naplánován na 16. 5., doplatek po předání", "Scaffolding pickup on 16 May, final bill after handover"),
      action: s("Potvrdit plán zakázky", "Confirm the job plan"),
      done: s("Dispečer potvrdil · parta ví, co veze", "Dispatcher confirmed · the crew knows what to bring"),
    },
  ],
  returns: [
    {
      source: s("Vratka · zákaznický portál", "Return · customer portal"),
      time: "13:48",
      input: s("Objednávka #48213, bunda vel. M, nesedí velikost", "Order #48213, jacket size M, wrong size"),
      checks: [s("Do 14 dnů od doručení", "Within 14 days of delivery"), s("Kód pro dopravce vytvořen", "Carrier code created")],
      output: s("Dobropis připraven v účetnictví, zboží zpět na skladě", "Credit note ready in accounting, item back in stock"),
      action: s("Schválit dobropis", "Approve credit note"),
      done: s("Vyřízeno bez e-mailování", "Done without e-mail back-and-forth"),
    },
  ],
  catalog: [
    {
      source: s("Feed dodavatele", "Supplier feed"),
      time: "08:30",
      input: s("312 nových položek, jen kódy a krátké názvy", "312 new items, only codes and short names"),
      checks: [s("Kategorie přiřazeny", "Categories assigned"), s("Fotky začištěné na bílé pozadí", "Photos cleaned to a white background")],
      output: s("Popisy a parametry připravené ke kontrole", "Copy and attributes ready to review"),
      action: s("Schválit dávku", "Approve batch"),
      done: s("Katalog bez ručního přepisování", "Catalogue without manual retyping"),
    },
  ],
  payments: [
    {
      source: s("Bankovní výpis · ranní import", "Bank statement · morning import"),
      time: "07:30",
      input: s("86 příchozích plateb za včerejšek", "86 incoming payments from yesterday"),
      checks: [s("84 spárováno s objednávkami", "84 matched to orders"), s("Faktury připravené v účetnictví", "Invoices ready in accounting")],
      output: s("2 výjimky: platba bez symbolu, přeplatek 150 Kč", "2 exceptions: no reference, 150 CZK overpayment"),
      action: s("Otevřít výjimky", "Open exceptions"),
      done: s("Účetní řeší jen 2 platby místo 86", "The accountant handles 2 payments, not 86"),
    },
  ],
};

export function heroLiveFor(specId: string): HeroLiveScenario[] {
  return HERO_LIVE[specId] ?? HERO_LIVE.reception;
}
