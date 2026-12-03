// UI strings and URLs for both languages. Italian is the main site at `/`, English lives under `/en/`.
export type Lang = 'it' | 'en';
export const langs: Lang[] = ['it', 'en'];

export const QUOTE_URL =
  'https://www.mamainsurance.it/?utm_source=mama_tools&utm_medium=mamawiki&utm_campaign=albert_bdd';

export const categories = [
  { key: 'acqua-e-muffa', it: 'Acqua e muffa', en: 'Water and mould', enSlug: 'water-and-mould',
    leadIt: 'Perdite, macchie, muffa. Cosa fare subito e cosa fare dopo.', leadEn: 'Leaks, stains, mould. What to do now and what to do next.' },
  { key: 'impianti-e-elettricita', it: 'Impianti ed elettricità', en: 'Wiring and systems', enSlug: 'wiring-and-systems',
    leadIt: 'Caldaia, salvavita, contatori. Cosa puoi fare da solo e cosa no.', leadEn: 'Boiler, breaker, meters. What you can do yourself and what you can’t.' },
  { key: 'trasloco-e-nuova-casa', it: 'Trasloco e nuova casa', en: 'Moving and new home', enSlug: 'moving-and-new-home',
    leadIt: 'Contratti, utenze, scatoloni. Una cosa alla volta.', leadEn: 'Contracts, utilities, boxes. One thing at a time.' },
  { key: 'sicurezza-casa', it: 'Sicurezza casa', en: 'Home security', enSlug: 'home-security',
    leadIt: 'Porte, allarmi e cosa fare dopo un furto.', leadEn: 'Doors, alarms and what to do after a burglary.' },
  { key: 'condominio', it: 'Condominio', en: 'Building and neighbours', enSlug: 'building-and-neighbours',
    leadIt: 'Spese, vicini, danni. Chi paga cosa.', leadEn: 'Fees, neighbours, damage. Who pays for what.' },
  { key: 'pulizie', it: 'Pulizie', en: 'Cleaning', enSlug: 'cleaning',
    leadIt: 'Le pulizie che evitano i danni.', leadEn: 'The cleaning that prevents damage.' },
  { key: 'risparmio-energia', it: 'Risparmio energia', en: 'Saving energy', enSlug: 'saving-energy',
    leadIt: 'Bollette più leggere, senza lavori.', leadEn: 'Lower bills, no building work.' },
  { key: 'prepararsi-a-eventi-naturali', it: 'Eventi naturali', en: 'Natural events', enSlug: 'natural-events',
    leadIt: 'Alluvioni e terremoti: come prepararsi prima.', leadEn: 'Floods and earthquakes: how to get ready.' },
] as const;
export type CategoryKey = (typeof categories)[number]['key'];

// Home chips and the search empty state: top 6 guides by D2 monthly volume (translationOf keys).
// autolettura gas 50k, trasloco 27k, voltura luce 22k, muffa 22k, porta blindata 18k, lavatrice 15k.
export const popularGuides = ['autolettura-gas', 'organizzare-trasloco', 'voltura-luce', 'muffa-bagno', 'sicurezza-porta', 'lavatrice-non-scarica'];

export const routes = {
  it: { home: '/', category: (c: CategoryKey) => `/categoria/${c}/`, guide: (s: string) => `/guida/${s}/`,
    disclaimer: '/avvertenze/', privacy: '/privacy-e-cookie/' },
  en: { home: '/en/', category: (c: CategoryKey) => `/en/category/${categories.find((x) => x.key === c)?.enSlug}/`,
    guide: (s: string) => `/en/guide/${s}/`, disclaimer: '/en/disclaimer/', privacy: '/en/privacy/' },
};

export const ui = {
  it: {
    titleA: 'Casa in ordine', titleB: 'senza pensieri',
    lead: 'Guide semplici per i problemi di casa. Gratis, passo dopo passo.',
    searchLabel: 'Cerca una guida', searchPh: 'Cosa è successo? Es. muffa', searchBtn: 'Cerca',
    searchNone: 'Nessuna guida trovata. Prova con una parola più semplice.',
    searchNoneFor: (q: string) => `Nessuna guida per «${q}».`, searchTry: 'Prova con una di queste:',
    searchClear: 'Cancella la ricerca', searchCount: (n: number) => (n === 1 ? '1 guida' : `${n} guide`),
    mostSearchedList: 'Le più cercate',
    popular: ['Muffa in bagno'],
    miaHi: 'Ciao, sono Mia.', miaSub: 'Ti accompagno passo passo. Alla fine ti chiedo solo se ha funzionato.',
    startA: 'Da dove', startB: 'cominciamo?',
    guides: (n: number) => (n === 1 ? '1 guida' : `${n} guide`), soon: 'In arrivo',
    tabsAll: 'Tutte', tabsEasy: 'Facili', mostSearched: 'La più cercata',
    difficulty: 'Difficoltà', time: 'Tempo', cost: 'Costo', easy: 'Facile', medium: 'Media', hard: 'Difficile',
    need: 'Cosa ti serve', tipTitle: 'Il consiglio di Mia', warn: 'Attenzione', pro: 'Quando chiamare un professionista',
    resolved: 'Hai risolto?', yes: 'Sì', no: 'No',
    okA: 'Ottimo lavoro.', okB: 'Ora pensa al resto',
    ctaBold: 'Calcola il tuo prezzo', ctaSmall: 'in 1 minuto, su mamainsurance.it',
    optional: 'Facoltativo. La guida resta gratis comunque.',
    yesMia: 'Che soddisfazione. Grazie di avermelo detto: mi aiuta a migliorare le guide.',
    noMia: 'Capita. Se il problema torna, spesso la causa è sotto la superficie.',
    fbTitle: 'Cosa non ha funzionato?', fbHint: 'Scegli tutto quello che vale.',
    fb: ['Il problema è tornato', 'Troppo difficile', 'Mi manca un attrezzo', 'Altro'],
    fbSaved: 'Salvato. Grazie, ci aiuta a migliorare la guida.', fbOtherPh: 'Raccontaci in breve', fbSend: 'Invia', fbSent: 'Inviato. Grazie.',
    softA: 'Per la prossima volta',
    related: 'Guide vicine', tryAlso: 'Prova anche',
    consentTitle: 'Consigli di stagione', consentText: 'Una mail al mese da Mama: cosa controllare in casa prima di pioggia e freddo.',
    consentEmail: 'La tua email', consentCheck: 'Sì, voglio ricevere comunicazioni di marketing da Mama Insurance. Posso annullare quando voglio.',
    consentBtn: 'Iscrivimi', consentDone: 'Fatto. Ti scriviamo una volta al mese.', consentNeedCheck: 'Spunta la casella per iscriverti.',
    disclaimer: 'Guida a scopo informativo. Non sostituisce il parere di un tecnico.', disclaimerLink: 'Leggi le avvertenze',
    reviewed: 'Revisionata il', footer: 'è un progetto gratuito di Mama Insurance (Tomorrow Labs S.r.l.).',
    privacy: 'Privacy e cookie', disclaimerPage: 'Avvertenze', home: 'Home', langName: 'Italiano',
  },
  en: {
    titleA: 'A tidy home', titleB: 'without the worry',
    lead: 'Simple guides for problems around the house. Free, step by step.',
    searchLabel: 'Search for a guide', searchPh: 'What happened? E.g. mould', searchBtn: 'Search',
    searchNone: 'No guide found. Try a simpler word.',
    searchNoneFor: (q: string) => `No guide for “${q}”.`, searchTry: 'Try one of these:',
    searchClear: 'Clear search', searchCount: (n: number) => (n === 1 ? '1 guide' : `${n} guides`),
    mostSearchedList: 'Most searched',
    popular: ['Bathroom mould'],
    miaHi: 'Hi, I’m Mia.', miaSub: 'I’ll walk you through it. At the end I’ll just ask if it worked.',
    startA: 'Where do we', startB: 'start?',
    guides: (n: number) => (n === 1 ? '1 guide' : `${n} guides`), soon: 'Coming soon',
    tabsAll: 'All', tabsEasy: 'Easy', mostSearched: 'Most searched',
    difficulty: 'Difficulty', time: 'Time', cost: 'Cost', easy: 'Easy', medium: 'Medium', hard: 'Hard',
    need: 'What you need', tipTitle: 'Mia’s tip', warn: 'Watch out', pro: 'When to call a professional',
    resolved: 'Did it work?', yes: 'Yes', no: 'No',
    okA: 'Nice work.', okB: 'Now think about the rest',
    ctaBold: 'Get your price', ctaSmall: 'in 1 minute, on mamainsurance.it (in Italian)',
    optional: 'Optional. The guide stays free either way.',
    yesMia: 'That feels good. Thanks for telling me: it helps me improve the guides.',
    noMia: 'It happens. If the problem keeps coming back, the cause is often under the surface.',
    fbTitle: 'What didn’t work?', fbHint: 'Pick all that apply.',
    fb: ['The problem came back', 'Too hard', 'I’m missing a tool', 'Something else'],
    fbSaved: 'Saved. Thanks, this helps us improve the guide.', fbOtherPh: 'Tell us briefly', fbSend: 'Send', fbSent: 'Sent. Thank you.',
    softA: 'For next time',
    related: 'Related guides', tryAlso: 'Try these',
    consentTitle: 'Seasonal tips', consentText: 'One email a month from Mama: what to check at home before rain and cold.',
    consentEmail: 'Your email', consentCheck: 'Yes, I want marketing emails from Mama Insurance. I can unsubscribe any time.',
    consentBtn: 'Sign me up', consentDone: 'Done. We’ll write once a month.', consentNeedCheck: 'Tick the box to sign up.',
    disclaimer: 'For information only. It doesn’t replace advice from a professional.', disclaimerLink: 'Read the disclaimer',
    reviewed: 'Reviewed on', footer: 'is a free project by Mama Insurance (Tomorrow Labs S.r.l.).',
    privacy: 'Privacy and cookies', disclaimerPage: 'Disclaimer', home: 'Home', langName: 'English',
  },
} as const;
