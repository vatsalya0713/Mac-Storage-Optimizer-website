import type { ToolCopy } from '@/content/pages/tools/types'

export const largeFileFinderCopy: ToolCopy = {
  metaTitle: 'Pronalaženje velikih fajlova na Macu | MacDiskCleaner',
  metaDescription: 'Za nekoliko sekundi pronađite najveće fajlove na Macu: filteri od 100 MB, 500 MB, 1 GB ili 5 GB, stari fajlovi i bezbedno premeštanje u korpu.',
  keywords: [
    'veliki fajlovi mac',
    'pronalaženje velikih fajlova mac',
    'kako pronaći velike fajlove na macu',
    'najveći fajlovi na macu',
    'pretraga fajlova po veličini mac',
    'brisanje velikih fajlova mac',
    'stari fajlovi mac',
  ],
  breadcrumb: 'Pronalaženje velikih fajlova',
  h1: 'Pronađite najveće fajlove',
  h1Accent: 'skrivene na Macu.',
  lead: 'Mac najčešće pune stari snimci, slike diska, arhive i zaboravljena preuzimanja. MacDiskCleaner prikazuje svaki veliki fajl po veličini i fajlove koje mesecima niste otvorili, pa gigabajte oslobađate s nekoliko klikova.',
  heroPoints: ['Besplatno skeniranje', 'Filteri veličine do 5 GB', 'Pronalaženje starih fajlova', 'Uklanjanje preko korpe'],
  imageAlt: 'MacDiskCleaner prikazuje najveće fajlove na Macu po veličini',
  whatIsTitle: 'Šta je program za pronalaženje velikih fajlova?',
  whatIsText: 'Takav program skenira Mac i prikazuje fajlove veće od izabrane veličine, od najvećeg, s njihovim mestom. Pošto nekoliko velikih fajlova često zauzima više od hiljada malih, to je najbrži način oslobađanja prostora.',
  featuresTitle: 'Veliki fajlovi za nekoliko sekundi',
  featuresLead: 'Prvo vidite fajlove koje se isplati ukloniti.',
  features: [
    { title: 'Filteri veličine', text: 'Prikažite fajlove veće od 100 MB, 500 MB, 1 GB ili 5 GB, od najvećeg.' },
    {
      title: 'Stari fajlovi',
      text: 'Fajlovi koje dugo niste otvorili, od 30 dana do 1 godine, po vašem izboru.',
    },
    {
      title: 'Pretraga običnim rečima',
      text: 'Ukucajte „video snimci veći od 2 GB” ili „zip datoteke starije od godinu dana” i odmah dobijete spisak.',
    },
    {
      title: 'Mapa Space Lens',
      text: 'Pogledajte gde su veliki fajlovi u vašim folderima na šarenoj mapi po zauzetom prostoru.',
    },
    {
      title: 'Otvorite ili prikažite',
      text: 'Otvorite fajl ili ga prikažite u Finderu pre odluke o uklanjanju.',
    },
    {
      title: 'Prvo u korpu',
      text: 'Uklonjeni fajlovi idu u korpu, pa sve možete da vratite dok je ne ispraznite.',
    },
  ],
  stepsTitle: 'Pronađite i uklonite velike fajlove u tri koraka',
  steps: [
    { title: 'Skenirajte', text: 'Skenirajte lični folder ili izabran folder.' },
    {
      title: 'Filtrirajte',
      text: 'Izaberite veličinu da prvo vidite najveće fajlove ili pređite na Old Files (stari fajlovi).',
    },
    { title: 'Uklonite', text: 'Premestite nepotrebno u korpu i vratite prostor.' },
  ],
  compareTitle: 'MacDiskCleaner i drugi načini pronalaženja velikih fajlova',
  compareLead: 'Kako velike fajlove pronalaze aplikacije koje ljudi najčešće porede.',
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
    { label: 'Pronalaženje velikih i starih fajlova', values: [true, true, false, 'Ručno, preko mape'] },
    { label: 'Vizuelna mapa foldera', values: [true, true, false, true] },
    { label: 'Pronalaženje duplikata fajlova', values: [true, true, false, false] },
    { label: 'Čišćenje nepotrebnih fajlova i keša', values: [true, true, true, false] },
    {
      label: 'Besplatna mogućnost',
      values: [
        'Potpuno skeniranje + 2 GB čišćenja, bez vremenskog ograničenja',
        'Probni period od 7 dana',
        'Potpuno besplatno',
        'Probna verzija skenira, ali ne briše',
      ],
    },
  ],
  faq: [
    {
      q: 'Kako da pronađem velike fajlove na Macu?',
      a: 'U Finderu pritisnite ⌘F, izaberite Kind → Other… → File Size (vrsta → ostalo → veličina fajla) i podesite „is greater than” (veće od) 1 GB. Velike fajlove možete da pregledate i u System Settings → General → Storage → Documents. MacDiskCleaner prikazuje sve velike fajlove na Macu na jednom mestu, od najvećeg.',
    },
    {
      q: 'Koje velike fajlove mogu bezbedno da obrišem?',
      a: 'Obično su bezbedne stare instalacije (.dmg, .pkg), već raspakovane arhive, preuzeti i odgledani snimci i stare rezervne kopije iPhonea. Izbegavajte fajlove u sistemskim folderima i unutar paketa aplikacija; MacDiskCleaner ih blokira za vas.',
    },
    {
      q: 'Da li je pronalaženje velikih fajlova besplatno?',
      a: 'Da, pronalaženje je besplatno. Skeniranje i prikaz velikih i starih fajlova besplatni su bez vremenskog ograničenja. Premeštanje velikih fajlova u korpu s tog spiska je deo paketa Pro ($12.99 jednokratno); stari fajlovi se ubrajaju u 2 GB besplatnog čišćenja.',
    },
    {
      q: 'Mogu li da opozovem brisanje velikog fajla?',
      a: 'Da. MacDiskCleaner premešta fajlove u korpu. Upotrebite Put Back (vrati) na ekranu Recently Deleted ili Put Back u korpi Findera, dok je ne ispraznite.',
    },
    {
      q: 'Zašto ne vidim neke foldere?',
      a: 'macOS štiti neke foldere dok ne dozvolite Full Disk Access. Dozvolite ga u System Settings → Privacy & Security → Full Disk Access da obuhvatite Desktop, Documents i Downloads.',
    },
  ],
  related: [
    { href: '/blog/find-delete-large-files-mac', label: 'Kako pronaći i obrisati velike fajlove na Macu' },
    { href: '/disk-space-analyzer-mac', label: 'Analiza prostora na disku Maca' },
    { href: '/duplicate-file-finder-mac', label: 'Pronalaženje duplikata na Macu' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Macu ponestaje prostora? Kako to rešiti' },
  ],
  ctaTitle: 'Pronađite svoje najveće fajlove',
  ctaText: 'Besplatno preuzmite i za nekoliko sekundi vidite najveće fajlove na Macu.',
}
