import type { ToolCopy } from '@/content/pages/tools/types'

export const diskAnalyzerCopy: ToolCopy = {
  metaTitle: 'Analiza diska za Mac: šta zauzima prostor | MacDiskCleaner',
  metaDescription: 'Besplatna analiza diska za Mac: pogledajte šta zauzima prostor na šarenoj mapi foldera, brzo pronađite velike fajlove i bezbedno ih uklonite.',
  keywords: [
    'analiza diska mac',
    'analiza prostora na disku mac',
    'šta zauzima prostor na macu',
    'provera prostora na macu',
    'prostor na disku mac',
    'kako videti memoriju na macu',
    'mapa diska mac',
    'disk analyzer mac',
    'program za analizu diska mac',
  ],
  breadcrumb: 'Analiza prostora na disku',
  h1: 'Tačno vidite šta',
  h1Accent: 'zauzima prostor na Macu.',
  lead: 'MacDiskCleaner prikazuje disk kao šarene blokove, velike koliko i prostor koji zauzimaju. Za nekoliko sekundi pronađite najveće foldere, uđite u njih i uklonite nepotrebno direktno s mape.',
  heroPoints: ['Besplatno skeniranje', 'Vizuelna mapa foldera', 'Brisanje s mape', 'Apple Silicon i Intel'],
  imageAlt: 'Analiza diska u MacDiskCleaneru prikazuje prostor na Macu po kategorijama',
  whatIsTitle: 'Šta je alat za analizu diska na Macu?',
  whatIsText: 'Alat za analizu diska (ili prostora) skenira disk i pokazuje koliko prostora zauzima svaki folder i fajl, pa odmah vidite šta puni Mac. Za razliku od ekrana Storage u System Settings, prikazuje stvarne foldere, uključujući skriveni keš i velike stavke u System Data, a ne samo opšte kategorije.',
  featuresTitle: 'Sve što treba da razumete svoj disk',
  featuresLead: 'Od opšteg pregleda do jednog fajla koji jede 40 GB.',
  features: [
    {
      title: 'Mapa Space Lens',
      text: 'Svaki folder je blok velik koliko i prostor koji zauzima. Kliknite da uđete, a još jedan klik vodi nazad.',
    },
    {
      title: 'Prostor po kategorijama',
      text: 'Aplikacije, dokumenti, fotografije, razvojni fajlovi, keš i System Data, svako sa stvarnom veličinom.',
    },
    {
      title: 'Pronalaženje velikih fajlova',
      text: 'Fajlovi veći od 100 MB, 500 MB, 1 GB ili 5 GB, od najvećeg.',
    },
    {
      title: 'Pretraga običnim rečima',
      text: 'Ukucajte „video snimci veći od 1 GB, stariji od 6 meseci” i odmah dobijete odgovarajuće fajlove.',
    },
    {
      title: 'Uklanjanje s mape',
      text: 'Desnim klikom na blok prikažite ga u Finderu ili ga posle potvrde premestite u korpu.',
    },
    {
      title: 'Aktivnost diska uživo',
      text: 'U praćenju uživo pratite brzinu čitanja i pisanja i promene slobodnog prostora.',
    },
  ],
  stepsTitle: 'Saznajte šta koristi disk u tri koraka',
  steps: [
    {
      title: 'Skenirajte',
      text: 'Otvorite MacDiskCleaner i skenirajte disk za pokretanje ili bilo koji folder.',
    },
    {
      title: 'Istražite',
      text: 'Pogledajte najveće blokove u Space Lensu ili poređajte spisak po veličini da vidite kuda prostor odlazi.',
    },
    {
      title: 'Oslobodite prostor',
      text: 'Premestite nepotrebno u korpu. Sve možete da vratite dok je ne ispraznite.',
    },
  ],
  compareTitle: 'MacDiskCleaner i drugi alati za analizu diska',
  compareLead: 'Kako se sa analizom diska snalaze aplikacije koje ljudi najčešće porede.',
  rows: [
    {
      label: 'Cena',
      values: [
        'Besplatna verzija + Pro za $12.99 jednokratno',
        'Pretplata (od oko $39.95 godišnje)',
        'Besplatno',
        '$9.99 jednokratno',
      ],
    },
    { label: 'Vizuelna mapa foldera', values: [true, true, false, true] },
    { label: 'Brisanje s mape', values: [true, true, false, true] },
    { label: 'Pronalaženje velikih i starih fajlova', values: [true, true, false, 'Ručno, preko mape'] },
    { label: 'Pronalaženje duplikata fajlova', values: [true, true, false, false] },
    { label: 'Čišćenje nepotrebnih fajlova i keša', values: [true, true, true, false] },
  ],
  faq: [
    {
      q: 'Kako da vidim šta zauzima prostor na Macu?',
      a: 'Otvorite Apple meni → System Settings → General → Storage za pregled po kategorijama. Za prikaz po folderima koristite alat za analizu poput MacDiskCleanera: prikazuje svaki folder po veličini, pa odmah vidite najveće i otvarate ih da pronađete fajlove.',
    },
    {
      q: 'Koji je najbolji alat za analizu prostora na disku za Mac?',
      a: 'Onaj koji prikazuje stvarne foldere i omogućava bezbedno delovanje. MacDiskCleaner spaja vizuelnu mapu s čišćenjem velikih fajlova, duplikata i nepotrebnih fajlova: skeniranje je besplatno, a neograničeno čišćenje košta $12.99 jednokratno. DaisyDisk je poznat alat samo s mapom, a CleanMyMac nudi sličnu mapu u pretplati.',
    },
    {
      q: 'Postoji li besplatan alat za analizu diska za Mac?',
      a: 'Da. MacDiskCleaner se besplatno preuzima i skenira bez vremenskog ograničenja, a mapa, pretraga i spisak velikih fajlova su takođe besplatni. Uz to besplatno možete da očistite do ukupno 2 GB.',
    },
    {
      q: 'Zašto je System Data na mom Macu tako velik?',
      a: 'System Data obuhvata keš, logove, lokalne snimke stanja Time Machinea, rezervne kopije iPhonea i prateće fajlove. Alat za analizu pokazuje koji su od tih foldera veliki. Naš vodič o brisanju System Data objašnjava koje delove je bezbedno ukloniti.',
    },
    {
      q: 'Da li alat za analizu diska sam briše fajlove?',
      a: 'Ne. MacDiskCleaner nikad ništa ne uklanja sam. Vi birate šta da uklonite, a stavke prvo idu u korpu odakle možete da ih vratite.',
    },
    {
      q: 'Da li radi na eksternim diskovima?',
      a: 'Da. Možete da skenirate svaki folder ili povezan disk koji macOS dozvoljava aplikaciji da čita. Za potpune rezultate u ličnom folderu dozvolite Full Disk Access kad aplikacija zatraži.',
    },
  ],
  related: [
    { href: '/mac-storage-cleaner', label: 'Čišćenje prostora na Macu' },
    { href: '/large-file-finder-mac', label: 'Pronađite velike fajlove na Macu' },
    { href: '/clear-system-data-mac', label: 'Kako obrisati System Data na Macu' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Macu ponestaje prostora? Kako to rešiti' },
    { href: '/mac-optimizer', label: 'Optimizacija prostora na Macu' },
  ],
  ctaTitle: 'Pogledajte šta puni vaš Mac',
  ctaText: 'Besplatno preuzmite, skenirajte disk i vidite svaki folder po veličini. Bez naloga.',
}
