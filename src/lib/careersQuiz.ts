// Screening test on /careers: 10 questions per position, answered before contact details and CV.
// The admin can override a position's questions (job_roles.questions); otherwise these defaults apply.
// A "choice" option marked ko: true is a knockout answer: the application is still saved, but the admin
// flags it as "nesplňuje podmínky" and sorts it to the bottom. The applicant is not told.

export type QuizKind = "text" | "choice";
export interface QuizOption { cs: string; en?: string; ko?: boolean }
export interface QuizQuestion { cs: string; en?: string; kind: QuizKind; options?: QuizOption[] }

/** One stored answer (applications.answers). Keeps the question text, so later edits do not rewrite history. */
export interface QuizAnswer { q: string; a: string; kind: QuizKind; ko?: boolean; pasted?: number }
/** applications.test_meta */
export interface QuizMeta { seconds: number; pastes: number; noAi: boolean; koCount: number; quizKey: string }

const HOURS: QuizQuestion = {
  cs: "Kolik hodin týdně můžete u nás pracovat?",
  en: "How many hours a week can you work with us?",
  kind: "choice",
  options: [
    { cs: "Méně než 10", en: "Under 10", ko: true },
    { cs: "10–20", en: "10–20" },
    { cs: "20–30", en: "20–30" },
    { cs: "Plný úvazek", en: "Full time" },
  ],
};

const START: QuizQuestion = {
  cs: "Kdy můžete začít?",
  en: "When can you start?",
  kind: "choice",
  options: [
    { cs: "Hned", en: "Right away" },
    { cs: "Do měsíce", en: "Within a month" },
    { cs: "Do 3 měsíců", en: "Within 3 months" },
    { cs: "Později", en: "Later", ko: true },
  ],
};

const t = (cs: string, en: string): QuizQuestion => ({ cs, en, kind: "text" });

export const DEFAULT_QUIZZES: Record<string, QuizQuestion[]> = {
  ai: [
    HOURS,
    START,
    {
      cs: "Pracoval/a jste s Pythonem na něčem, co používal i někdo jiný než vy?",
      en: "Have you worked in Python on something that someone other than you used?",
      kind: "choice",
      options: [
        { cs: "Ano, v práci", en: "Yes, at work" },
        { cs: "Ano, vlastní nebo školní projekt s uživateli", en: "Yes, a personal or school project with users" },
        { cs: "Ne", en: "No", ko: true },
      ],
    },
    t("Hotel chce, aby AI připravovala odpovědi hostům z jeho rezervačního systému. Jak zajistíte, že asistent nevymyslí pokoj nebo cenu, které neexistují?", "A hotel wants AI to draft guest replies from its booking system. How do you make sure the assistant never invents a room or a price that does not exist?"),
    t("Máte 2 000 PDF faktur od různých dodavatelů a potřebujete z nich číslo, částku a dodavatele. Popište postup a jak poznáte, že je výsledek dost přesný.", "You have 2,000 PDF invoices from different suppliers and need the number, amount and supplier from each. Describe your approach and how you will know the result is accurate enough."),
    t("Kdy byste RAG nepoužil/a a co byste udělal/a místo toho?", "When would you not use RAG, and what would you do instead?"),
    t("Asistent v provozu začne odpovídat hůř než při testech. Jaké tři věci zkontrolujete jako první?", "A live assistant starts answering worse than in testing. What three things do you check first?"),
    t("Popište věc, kterou jste postavil/a a která běží. Co přesně jste udělal/a vy a co nefungovalo?", "Describe something you built that is running. What exactly did you do, and what did not work?"),
    t("Jak byste majiteli hotelu bez technických znalostí vysvětlil/a, proč AI občas chybuje a jak s tím počítáme?", "How would you explain to a non-technical hotel owner why AI sometimes makes mistakes and how we account for it?"),
    t("Odkaz na kód nebo ukázku, na kterou jste hrdý/á, a jednou větou proč.", "A link to code or a demo you are proud of, and one sentence on why."),
  ],
  bd: [
    HOURS,
    START,
    {
      cs: "Jak se vám telefonuje s lidmi, které neznáte?",
      en: "How do you feel about phoning people you do not know?",
      kind: "choice",
      options: [
        { cs: "Baví mě to", en: "I enjoy it" },
        { cs: "Zvládnu to", en: "I can do it" },
        { cs: "Raději píšu e-maily", en: "I prefer e-mail" },
        { cs: "Telefonovat nechci", en: "I do not want to phone", ko: true },
      ],
    },
    t("Jak byste za jeden den našel/našla 20 hotelů v ČR, kterým by se náš systém mohl hodit? Popište konkrétní postup.", "How would you find, in one day, 20 hotels in Czechia that our system could suit? Describe the exact steps."),
    t("Napište první zprávu (nejvýš 5 vět) majiteli hotelu s 30 pokoji, kterého neznáte.", "Write a first message (5 sentences at most) to the owner of a 30-room hotel you do not know."),
    t("Majitel řekne: „AI nechci, hosté chtějí mluvit s člověkem.“ Co mu odpovíte?", "The owner says: \"I don't want AI, guests want to talk to a person.\" What do you reply?"),
    t("Majitel řekne: „25 000 Kč za pilot je moc.“ Jak budete pokračovat?", "The owner says: \"25,000 CZK for a pilot is too much.\" How do you continue?"),
    t("Popište obchod, který jste dotáhl/a, nebo prodej, který se nepovedl, a co jste se z něj naučil/a.", "Describe a deal you closed, or a sale that failed, and what you learned from it."),
    t("Jak si vedete přehled o lidech, které jste oslovil/a, a kdy jim napíšete znovu?", "How do you keep track of the people you contacted, and when do you follow up?"),
    t("Proč zrovna prodej automatizace malým a středním firmám, a ne něco jiného?", "Why selling automation to small and mid-sized companies, and not something else?"),
  ],
  arch: [
    HOURS,
    {
      cs: "V jaké jste fázi?",
      en: "Where are you now?",
      kind: "choice",
      options: [
        { cs: "Student/ka bakaláře", en: "Bachelor's student" },
        { cs: "Student/ka magistra", en: "Master's student" },
        { cs: "Absolvent/ka", en: "Graduate" },
        { cs: "Praxe 3 a více let", en: "3+ years of practice" },
      ],
    },
    {
      cs: "S jakým CAD programem pracujete nejvíc?",
      en: "Which CAD software do you use most?",
      kind: "choice",
      options: [
        { cs: "AutoCAD", en: "AutoCAD" },
        { cs: "Revit", en: "Revit" },
        { cs: "ArchiCAD", en: "ArchiCAD" },
        { cs: "Jiný", en: "Other" },
        { cs: "Žádný", en: "None", ko: true },
      ],
    },
    t("Developer zvažuje koupi parcely. Které tři věci z katastru nebo územního plánu zkontrolujete jako první a proč?", "A developer is considering buying a plot. Which three things from the land registry or zoning plan do you check first, and why?"),
    t("Ze stavby máme fotky z mobilu a z nich 3D model. Na co byste se v něm díval/a, abyste poznal/a, že stavba nejde podle plánu?", "We have phone photos of a site and a 3D model from them. What would you look at to tell the build is not going to plan?"),
    t("Jak byste ověřil/a, že plocha střechy spočítaná z leteckých dat sedí se skutečností?", "How would you check that a roof area calculated from aerial data matches reality?"),
    t("Co je podle vás nejčastější důvod, proč se stavba prodraží, a jak by šlo zachytit dřív?", "What do you think most often makes a build go over budget, and how could it be caught earlier?"),
    t("Popište projekt (školní nebo pracovní), na kterém jste pracoval/a nejvíc samostatně.", "Describe a project (school or work) where you worked most independently."),
    t("Jakou nejsložitější věc jste dělal/a s daty v Excelu nebo Pythonu?", "What is the most complex thing you have done with data in Excel or Python?"),
    t("Co byste chtěl/a za první tři měsíce u nás udělat nebo se naučit?", "What would you like to build or learn in your first three months with us?"),
  ],
  dev: [
    HOURS,
    START,
    {
      cs: "Kolik let reálně pracujete s TypeScriptem nebo JavaScriptem?",
      en: "How many years have you actually worked with TypeScript or JavaScript?",
      kind: "choice",
      options: [
        { cs: "Méně než rok", en: "Under a year", ko: true },
        { cs: "1–3 roky", en: "1–3 years" },
        { cs: "Víc než 3 roky", en: "Over 3 years" },
      ],
    },
    t("Formulář na webu občas uloží poptávku dvakrát. Jak budete hledat příčinu a jak to opravíte?", "A web form sometimes saves an enquiry twice. How do you find the cause and fix it?"),
    t("Jak byste zajistil/a, že klient v portálu uvidí jen své dokumenty a nikdy cizí?", "How would you make sure a client in the portal only ever sees their own documents?"),
    t("Stránka se v mobilu načítá 6 sekund. Co uděláte jako první?", "A page takes 6 seconds to load on mobile. What do you do first?"),
    t("Popište věc, kterou jste postavil/a a která běží. Co přesně jste udělal/a vy?", "Describe something you built that is running. What exactly did you do?"),
    t("Kdy je lepší napojit se na existující systém klienta, a kdy postavit vlastní?", "When is it better to connect to a client's existing system, and when to build your own?"),
    t("Jak předáváte práci, aby na ni mohl navázat někdo jiný?", "How do you hand over work so someone else can pick it up?"),
    t("Odkaz na kód nebo ukázku, na kterou jste hrdý/á, a jednou větou proč.", "A link to code or a demo you are proud of, and one sentence on why."),
  ],
  other: [
    HOURS,
    START,
    t("Jakou práci u nás byste chtěl/a dělat? Popište ji jednou dvěma větami.", "What work would you like to do with us? Describe it in a sentence or two."),
    t("Co umíte nejlépe a jak to dokážete?", "What are you best at, and how can you show it?"),
    t("Popište věc, kterou jste dotáhl/a do konce, i když to bylo těžké.", "Describe something you finished even though it was hard."),
    t("Která z našich případových studií vás zaujala nejvíc a co byste na ní zlepšil/a?", "Which of our case studies interested you most, and what would you improve?"),
    t("Jak byste vysvětlil/a majiteli malé firmy, co děláme, jednou větou?", "How would you explain what we do to a small business owner in one sentence?"),
    t("Jak se učíte něco nového, co jste nikdy nedělal/a?", "How do you learn something you have never done before?"),
    t("Na čem byste chtěl/a pracovat za rok?", "What would you like to be working on a year from now?"),
    t("Cokoli dalšího, co bychom o vás měli vědět.", "Anything else we should know about you."),
  ],
};

/** Picks the default set from the position title, so positions added in the admin still get a sensible test. */
export function quizKeyFor(title: string): string {
  const s = title.toLowerCase();
  if (/\bai\b|ml|machine|strojov/.test(s)) return "ai";
  if (/business|obchod|sales|prodej/.test(s)) return "bd";
  if (/architekt|stavebn|civil|architect/.test(s)) return "arch";
  if (/full|stack|vývoj|develop|frontend|backend|engineer|inženýr/.test(s)) return "dev";
  return "other";
}

/** Admin-edited questions win when they are a usable list; otherwise the defaults for the position. */
export function quizFor(title: string, custom?: unknown): { key: string; questions: QuizQuestion[] } {
  if (Array.isArray(custom) && custom.length > 0 && custom.every((q) => q && typeof q.cs === "string" && q.cs.trim())) {
    return { key: "custom", questions: custom as QuizQuestion[] };
  }
  const key = quizKeyFor(title);
  return { key, questions: DEFAULT_QUIZZES[key] };
}
