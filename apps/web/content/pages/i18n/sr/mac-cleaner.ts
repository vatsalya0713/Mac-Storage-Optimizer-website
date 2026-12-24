import type { MacCleanerCopy } from '@/content/pages/mac-cleaner'

export const macCleanerCopy: MacCleanerCopy = {
  metaTitle: 'Aplikacija za čišćenje Maca: oslobodite prostor | MacDiskCleaner',
  metaDescription: 'Aplikacija za čišćenje Maca koja pokazuje šta uklanja: otpad, keš, duplikate, velike fajlove, ostatke aplikacija. Besplatno skeniranje, Pro $12.99 jednom.',
  keywords: [
    'čišćenje maca',
    'aplikacija za čišćenje maca',
    'najbolja aplikacija za čišćenje maca',
    'program za čišćenje maca',
    'mac cleaner',
    'čišćenje macbooka',
    'mac cleaner preuzimanje',
    'kako očistiti mac',
    'kako očistiti macbook',
    'brisanje nepotrebnih fajlova mac',
  ],
  breadcrumb: 'Čišćenje Maca',
  h1: 'Aplikacija za čišćenje Maca',
  h1Accent: 'koja pokazuje šta uklanja.',
  lead: 'MacDiskCleaner pronalazi nepotrebne fajlove, keš, duplikate, velike fajlove i ostatke aplikacija koji pune Mac i daje vam da pregledate svaku stavku pre nego što ode u korpu.',
  heroPoints: ['Besplatno skeniranje', 'Bez pretplate', 'Prvo u korpu', 'Apple Silicon i Intel'],
  heroImageAlt: 'MacDiskCleaner prikazuje zauzeće diska i prostor koji može da se oslobodi',
  whatIsTitle: 'Šta je aplikacija za čišćenje Maca?',
  whatIsText: 'Aplikacija za čišćenje Maca pronalazi fajlove koji vam više ne trebaju, poput keša, logova, duplikata, zaboravljenih velikih fajlova, starih preuzimanja i ostataka obrisanih aplikacija, i uklanja ih da bi oslobodila prostor. Dobra vam tačno pokazuje šta je pronašla, premešta fajlove u korpu umesto trajnog brisanja i nikad ne dira sistemske fajlove.',
  cleansTitle: 'Šta MacDiskCleaner čisti',
  cleansLead: 'Jedno skeniranje pokriva mesta na koja prostor na Macu stvarno odlazi.',
  cleans: [
    {
      title: 'Nepotrebni fajlovi i keš',
      text: 'Keš aplikacija, logovi, izveštaji o padu i privremeni fajlovi nakupljeni mesecima normalnog korišćenja.',
    },
    {
      title: 'Duplikati fajlova',
      text: 'Tačne kopije pronađene poređenjem sadržaja, a ne samo naziva, uz sačuvan original.',
    },
    {
      title: 'Veliki i stari fajlovi',
      text: 'Fajlovi veći od 100 MB i oni koje dugo niste otvorili, poređani po veličini, da počnete od važnih.',
    },
    {
      title: 'Nered u preuzimanjima',
      text: 'Stare instalacije (.dmg, .pkg), arhive i zaboravljena preuzimanja koje možete da pregledate i bezbedno uklonite.',
    },
    {
      title: 'Razvojni fajlovi',
      text: 'Xcode DerivedData, keš simulatora, node_modules, Cargo, Gradle i keš paketa, s oznakom bezbedno ili prvo proveriti.',
    },
    {
      title: 'Ostaci aplikacija',
      text: 'Deinstalirajte aplikacije zajedno s pratećim fajlovima, kešom i podešavanjima koje ostavljaju.',
      pro: true,
    },
    {
      title: 'Tragovi privatnosti',
      text: 'Istorija pregledanja, keš i kolačići, kao i keš sličica Quick Look pregleda.',
      pro: true,
    },
    {
      title: 'Stavke pokretanja',
      text: 'Pogledajte i uklonite aplikacije koje se pokreću pri svakoj prijavi.',
      pro: true,
    },
    { title: 'Space Lens', text: 'Pregledajte foldere po veličini i tačno vidite kuda prostor odlazi.' },
  ],
  bestTitle: 'Kako izabrati najbolju aplikaciju za čišćenje Maca',
  bestLead: 'Najbolja aplikacija za čišćenje Maca je ona kojoj možete da poverite fajlove. Pre instalacije proverite ovih pet stvari.',
  criteria: [
    {
      title: 'Pokazuje sve pre brisanja',
      text: 'Trebalo bi da vidite svaki fajl, njegovu veličinu i mesto, a ništa ne bi smelo da se ukloni automatski.',
    },
    {
      title: 'Koristi korpu',
      text: 'Fajlovi treba prvo da idu u korpu macOS-a, da greška može da se ispravi komandom Put Back (vrati).',
    },
    {
      title: 'Ne dira sistemske fajlove',
      text: 'Sistemski folderi, privezak ključeva i podešavanja treba da budu blokirani, šta god kliknuli.',
    },
    { title: 'Radi lokalno', text: 'Nazivi i sadržaj fajlova nikad ne bi smeli da se šalju na analizu.' },
    {
      title: 'Jasna cena',
      text: 'Tražite besplatnu verziju koja stvarno radi i razumljivu cenu, a ne probni period koji se pretvara u godišnju pretplatu.',
    },
  ],
  compareTitle: 'MacDiskCleaner i druge aplikacije za čišćenje Maca',
  compareLead: 'Pošten pogled na aplikacije koje ljudi najčešće porede.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX', 'DaisyDisk'],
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
    {
      label: 'Besplatna mogućnost',
      values: [
        'Potpuno skeniranje + 2 GB čišćenja, bez vremenskog ograničenja',
        'Probni period od 7 dana',
        'Potpuno besplatno',
        'Probna verzija skenira, ali ne briše',
      ],
    },
    { label: 'Čišćenje nepotrebnih fajlova i keša', values: [true, true, true, false] },
    { label: 'Pronalaženje duplikata fajlova', values: [true, true, false, false] },
    { label: 'Pronalaženje velikih i starih fajlova', values: [true, true, false, 'Ručno, preko mape'] },
    { label: 'Deinstalacija aplikacija (uklanja ostatke)', values: ['Pro', true, false, false] },
    { label: 'Čišćenje za programere (Xcode, node_modules…)', values: [true, 'Delimično', false, false] },
    { label: 'Skeniranje zlonamernog softvera', values: [false, true, false, false] },
  ],
  tableNote: 'Cene konkurencije su okvirne i razlikuju se po regionu i akcijama. Trenutnu cenu proverite na sajtu svakog proizvođača.',
  compareLinks: [
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Najbolje aplikacije za čišćenje Maca u 2026.' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner i CleanMyMac' },
    { href: '/vs/onyx', label: 'MacDiskCleaner i OnyX' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner i DaisyDisk' },
  ],
  freeTitle: 'Besplatno, bez vremenskog ograničenja',
  freeFeatures: [
    'Skenirajte ceo Mac koliko god puta želite',
    'Vidite svaki rezultat, ništa skriveno ni zamućeno',
    'Besplatno očistite do ukupno 2 GB',
    'Bez naloga, probnog perioda i kreditne kartice',
  ],
  freeLink: 'Besplatno čišćenje Maca: šta je uključeno',
  proTitle: 'Pro — $12.99 jednokratno',
  proFeatures: [
    'Neograničeno čišćenje',
    'Deinstalacija aplikacija s uklanjanjem ostataka',
    'Čišćenje privatnosti i upravljanje pokretanjem',
    'Zakazana skeniranja i doživotna ažuriranja',
  ],
  proLink: 'Pogledajte cene',
  howTitle: 'Očistite Mac u tri koraka',
  steps: [
    { title: 'Skenirajte', text: 'Izaberite brzo ili dubinsko skeniranje ličnog foldera ili određenog foldera.' },
    {
      title: 'Pregledajte',
      text: 'Rezultati su grupisani po vrsti, s veličinama i mestima. Izaberite šta želite da uklonite.',
    },
    {
      title: 'Očistite',
      text: 'Izabrani fajlovi se premeštaju u korpu, pa sve možete da vratite dok je ne ispraznite.',
    },
  ],
  duplicatesImageAlt: 'MacDiskCleaner grupiše iste fajlove u prikazu duplikata',
  cleanupImageAlt: 'Ekran za čišćenje MacDiskCleanera sa spiskom nepotrebnih fajlova i keša',
  safetyTitle: 'Napravljeno da mu poverite fajlove',
  safetyText: 'Svako čišćenje prvo ide kroz korpu. Sistemski folderi, privezak ključeva i podešavanja su na strogom spisku blokiranih mesta koji se proverava pre svakog brisanja. Skeniranje se u potpunosti odvija na vašem Macu; nazivi fajlova, putanje i sadržaj nikad se ne šalju.',
  safetyLink: 'Kako MacDiskCleaner čuva vaše fajlove',
  faq: [
    {
      q: 'Koja je najbolja aplikacija za čišćenje Maca?',
      a: 'Zavisi šta vam treba. Za oslobađanje prostora bez pretplate MacDiskCleaner pronalazi nepotrebne fajlove, duplikate, velike fajlove i razvojni otpad za $12.99 jednokratno, uz besplatnu verziju. CleanMyMac je najširi paket, sa skeniranjem zlonamernog softvera, ali se uglavnom prodaje kao godišnja pretplata. OnyX je besplatan, ali za tehničke korisnike, a DaisyDisk ($9.99) je najbolji za vizuelno istraživanje diska.',
    },
    {
      q: 'Da li mi treba aplikacija za čišćenje Maca?',
      a: 'Ne za svakodnevno korišćenje; macOS sam upravlja većinom privremenih fajlova. Aplikacija je korisna kad ponestane prostora ili kad želite brzo da pronađete duplikate, zaboravljene velike fajlove, stara preuzimanja i ostatke aplikacija koje je teško ručno naći.',
    },
    {
      q: 'Da li je bezbedno koristiti aplikaciju za čišćenje Maca?',
      a: 'Da, ako pokazuje šta uklanja, fajlove premešta u korpu umesto trajnog brisanja i blokira sistemske fajlove. MacDiskCleaner radi sve troje: odobravate svako brisanje, sve prvo ide u korpu, a sistemski folderi, privezak ključeva i podešavanja nikad ne mogu da se uklone.',
    },
    {
      q: 'Postoji li besplatna aplikacija za čišćenje Maca?',
      a: 'Da. MacDiskCleaner se besplatno preuzima i skenira bez vremenskog ograničenja, a ukupno do 2 GB možete da očistite besplatno. I OnyX je besplatan, ali je to alat za održavanje, a ne vođeno čišćenje.',
    },
    {
      q: 'Da li macOS ima ugrađeno čišćenje?',
      a: 'Delimično. System Settings → General → Storage nudi preporuke kao što su Store in iCloud (čuvaj na iCloudu), Optimize Storage (optimizuj prostor) i Empty Trash Automatically (automatski prazni korpu), kao i pregled velikih fajlova pod Documents. Ne pronalazi duplikate na celom Macu niti čisti keš aplikacija i razvojne fajlove.',
    },
    {
      q: 'Da li će Mac biti brži posle čišćenja?',
      a: 'Najviše pomaže kad je disk za pokretanje skoro pun, jer macOS-u treba slobodan prostor za virtuelnu memoriju, ažuriranja i keš. Ako već imate dovoljno prostora, brisanje fajlova neće osetno ubrzati Mac; obično više pomaže uklanjanje nepotrebnih stavki za prijavu.',
    },
    {
      q: 'Koje Mac računare podržava MacDiskCleaner?',
      a: 'Svaki Mac sa macOS-om 12 Monterey ili novijim, na Apple Silicon (M1 i noviji) ili Intel čipu: MacBook Air, MacBook Pro, iMac, Mac mini, Mac Studio i Mac Pro.',
    },
    {
      q: 'Da li je MacDiskCleaner pretplata?',
      a: 'Ne. Pro je jedno plaćanje od $12.99 s doživotnim ažuriranjima i povraćajem novca u roku od 30 dana. Jedna licenca aktivira jedan Mac, a možete da je prenesete na nov.',
    },
    {
      q: 'Da li MacDiskCleaner uklanja viruse ili zlonamerni softver?',
      a: 'Ne. Čisti prostor na disku i nema skener zlonamernog softvera. macOS ima sopstvenu zaštitu od njega (XProtect).',
    },
  ],
  guides: [
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Kako očistiti nepotrebne fajlove na Macu' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Macu ponestaje prostora? Kako to rešiti' },
    { href: '/clear-system-data-mac', label: 'Kako obrisati System Data na Macu' },
    {
      href: '/blog/best-free-mac-cleaner-apps-2026',
      label: 'Najbolje besplatne aplikacije za čišćenje Maca u 2026.',
    },
  ],
  ctaTitle: 'Isprobajte čišćenje Maca besplatno',
  ctaText: 'Preuzmite, skenirajte i tačno vidite šta može da se očisti. Bez naloga.',
}
