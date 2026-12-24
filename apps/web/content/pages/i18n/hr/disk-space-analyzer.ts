import type { ToolCopy } from '@/content/pages/tools/types'

export const diskAnalyzerCopy: ToolCopy = {
  metaTitle: 'Analiza diska za Mac: što zauzima pohranu | MacDiskCleaner',
  metaDescription: 'Besplatna analiza diska za Mac: pogledajte što zauzima prostor na šarenoj karti mapa, brzo pronađite velike datoteke i sigurno ih uklonite.',
  keywords: [
    'analiza diska mac',
    'analiza pohrane mac',
    'što zauzima prostor na macu',
    'provjera prostora na macu',
    'prostor na disku mac',
    'kako vidjeti pohranu na macu',
    'karta diska mac',
    'disk analyzer mac',
    'program za analizu diska mac',
  ],
  breadcrumb: 'Analiza prostora na disku',
  h1: 'Točno vidite što',
  h1Accent: 'zauzima prostor na Macu.',
  lead: 'MacDiskCleaner prikazuje disk kao šarene blokove, velike koliko i prostor koji zauzimaju. Za nekoliko sekundi pronađite najveće mape, uđite u njih i uklonite nepotrebno izravno s karte.',
  heroPoints: ['Besplatno skeniranje', 'Vizualna karta mapa', 'Brisanje s karte', 'Apple Silicon i Intel'],
  imageAlt: 'Analiza diska MacDiskCleanera prikazuje pohranu Maca po kategorijama',
  whatIsTitle: 'Što je alat za analizu diska na Macu?',
  whatIsText: 'Alat za analizu diska (ili pohrane) skenira disk i pokazuje koliko prostora zauzima svaka mapa i datoteka, pa odmah vidite što puni Mac. Za razliku od zaslona Pohrana u Postavkama sustava, prikazuje stvarne mape, uključujući skrivene predmemorije i velike stavke u „Podacima sustava”, a ne samo opće kategorije.',
  featuresTitle: 'Sve što treba da razumijete svoju pohranu',
  featuresLead: 'Od općeg pregleda do jedne datoteke koja jede 40 GB.',
  features: [
    {
      title: 'Karta Space Lens',
      text: 'Svaka mapa je blok velik koliko i prostor koji zauzima. Kliknite za ulazak, a još jedan klik vodi natrag.',
    },
    {
      title: 'Pohrana po kategorijama',
      text: 'Aplikacije, dokumenti, fotografije, razvojne datoteke, predmemorije i Podaci sustava, svaka sa stvarnom veličinom.',
    },
    { title: 'Pronalazač velikih datoteka', text: 'Datoteke veće od 100 MB, 500 MB, 1 GB ili 5 GB, od najveće.' },
    {
      title: 'Pretraživanje običnim riječima',
      text: 'Upišite „videozapisi veći od 1 GB, stariji od 6 mjeseci” i odmah dobijete odgovarajuće datoteke.',
    },
    {
      title: 'Uklanjanje s karte',
      text: 'Desnim klikom na blok prikažite ga u Finderu ili ga nakon potvrde premjestite u Smeće.',
    },
    {
      title: 'Aktivnost diska uživo',
      text: 'U nadzoru uživo pratite brzinu čitanja i pisanja i promjene slobodnog prostora.',
    },
  ],
  stepsTitle: 'Saznajte što koristi disk u tri koraka',
  steps: [
    { title: 'Skenirajte', text: 'Otvorite MacDiskCleaner i skenirajte pokretački disk ili bilo koju mapu.' },
    {
      title: 'Istražite',
      text: 'Pogledajte najveće blokove u Space Lensu ili poredajte popis po veličini da vidite kamo prostor odlazi.',
    },
    {
      title: 'Oslobodite prostor',
      text: 'Premjestite nepotrebno u Smeće. Sve možete vratiti dok ga ne ispraznite.',
    },
  ],
  compareTitle: 'MacDiskCleaner i drugi alati za analizu diska',
  compareLead: 'Kako se s analizom diska nose aplikacije koje ljudi najčešće uspoređuju.',
  rows: [
    {
      label: 'Cijena',
      values: [
        'Besplatna verzija + Pro za $12.99 jednokratno',
        'Pretplata (od oko $39.95 godišnje)',
        'Besplatno',
        '$9.99 jednokratno',
      ],
    },
    { label: 'Vizualna karta mapa', values: [true, true, false, true] },
    { label: 'Brisanje s karte', values: [true, true, false, true] },
    { label: 'Pronalazač velikih i starih datoteka', values: [true, true, false, 'Ručno, preko karte'] },
    { label: 'Pronalazač duplikata datoteka', values: [true, true, false, false] },
    { label: 'Čišćenje nepotrebnih datoteka i predmemorije', values: [true, true, true, false] },
  ],
  faq: [
    {
      q: 'Kako vidjeti što zauzima prostor na Macu?',
      a: 'Otvorite Apple izbornik → Postavke sustava → Općenito → Pohrana za sažetak po kategorijama. Za prikaz po mapama koristite alat za analizu poput MacDiskCleanera: prikazuje svaku mapu po veličini, pa odmah vidite najveće i otvarate ih da pronađete datoteke.',
    },
    {
      q: 'Koji je najbolji alat za analizu prostora na disku za Mac?',
      a: 'Onaj koji prikazuje stvarne mape i omogućuje sigurno djelovanje. MacDiskCleaner spaja vizualnu kartu s čišćenjem velikih datoteka, duplikata i nepotrebnih datoteka: skeniranje je besplatno, a neograničeno čišćenje stoji $12.99 jednokratno. DaisyDisk je poznat alat samo s kartom, a CleanMyMac nudi sličnu kartu u pretplati.',
    },
    {
      q: 'Postoji li besplatan alat za analizu diska za Mac?',
      a: 'Da. MacDiskCleaner se besplatno preuzima i skenira bez vremenskog ograničenja, a karta, pretraživanje i popis velikih datoteka također su besplatni. Uz to besplatno možete očistiti do ukupno 2 GB.',
    },
    {
      q: 'Zašto su Podaci sustava na mom Macu tako veliki?',
      a: 'Podaci sustava uključuju predmemorije, zapisnike, lokalne snimke stanja Time Machinea, sigurnosne kopije iPhonea i datoteke podrške. Alat za analizu pokazuje koje su od tih mapa velike. Naš vodič o brisanju Podataka sustava objašnjava koje je dijelove sigurno ukloniti.',
    },
    {
      q: 'Briše li alat za analizu diska datoteke sam?',
      a: 'Ne. MacDiskCleaner nikad ništa ne uklanja sam. Vi birate što ukloniti, a stavke najprije idu u Smeće odakle ih možete vratiti.',
    },
    {
      q: 'Radi li na vanjskim diskovima?',
      a: 'Da. Možete skenirati svaku mapu ili spojeni disk koji macOS dopušta aplikaciji čitati. Za potpune rezultate u osobnoj mapi dopustite Puni pristup disku kad aplikacija zatraži.',
    },
  ],
  related: [
    { href: '/mac-storage-cleaner', label: 'Čišćenje pohrane Maca' },
    { href: '/large-file-finder-mac', label: 'Pronađite velike datoteke na Macu' },
    { href: '/clear-system-data-mac', label: 'Kako izbrisati Podatke sustava na Macu' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Macu ponestaje pohrane? Kako to riješiti' },
    { href: '/mac-optimizer', label: 'Optimizacija pohrane Maca' },
  ],
  ctaTitle: 'Pogledajte što puni vaš Mac',
  ctaText: 'Besplatno preuzmite, skenirajte disk i vidite svaku mapu po veličini. Bez računa.',
}
