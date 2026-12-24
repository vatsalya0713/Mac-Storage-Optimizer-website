import type { ToolCopy } from '@/content/pages/tools/types'

export const macStorageCleanerCopy: ToolCopy = {
  metaTitle: 'Čišćenje prostora na Macu: oslobodite MacBook | MacDiskCleaner',
  metaDescription: 'Besplatno čišćenje prostora za MacBook Air, MacBook Pro i iMac: pronađite keš, duplikate, velike fajlove i stare kopije i bezbedno ih premestite u korpu.',
  keywords: [
    'čišćenje diska mac',
    'čišćenje diska macbook',
    'disk na macu pun',
    'oslobađanje prostora macbook besplatno',
    'program za oslobađanje prostora mac',
    'oslobađanje prostora macbook',
    'mac nema dovoljno prostora',
    'čišćenje macbook diska',
    'oslobađanje prostora macbook air',
    'oslobađanje prostora macbook pro',
  ],
  breadcrumb: 'Čišćenje prostora na Macu',
  h1: 'Čišćenje prostora na Macu',
  h1Accent: 'koje prvo sve pokaže.',
  lead: 'MacDiskCleaner skenira MacBook, iMac ili Mac mini i tačno pokazuje šta puni disk: keš aplikacija, stara preuzimanja, duplikate, zaboravljene rezervne kopije iPhonea, priloge iz Maila i fajlove veće od 1 GB. Vi birate šta odlazi, a sve ide u korpu odakle možete da vratite.',
  heroPoints: ['Besplatno preuzimanje', 'Neograničeno skeniranje', 'Prvo u korpu, može da se opozove', 'Bez pretplate'],
  imageAlt: 'MacDiskCleaner prikazuje keš, duplikate i velike fajlove koji mogu da se očiste na MacBooku',
  stats: [
    { value: '2 GB', label: 'besplatnog čišćenja, bez vremenskog ograničenja' },
    { value: '$12.99', label: 'Pro uz jedno plaćanje, bez pretplate' },
    { value: 'macOS 12+', label: 'od Montereyja do najnovijeg macOS-a' },
    { value: 'M1+ i Intel', label: 'jedna univerzalna aplikacija' },
  ],
  whatIsTitle: 'Šta je aplikacija za čišćenje prostora na Macu?',
  whatIsText: 'To je aplikacija koja na disku Maca pronalazi fajlove koji vam više ne trebaju (keš, logove, stara preuzimanja, duplikate, zaboravljene velike fajlove i stare rezervne kopije uređaja) i uklanja ih radi prostora. Bezbedna prvo navede svaku stavku, ne dira sistemske fajlove macOS-a i izabrano premešta u korpu umesto direktnog brisanja. MacDiskCleaner radi sve to, a skeniranje je uvek besplatno.',
  featuresTitle: 'Sve što aplikacija za čišćenje MacBooka treba da radi',
  featuresLead: 'Jedno skeniranje, sva mesta na kojima se krije zauzet prostor i ništa bez vašeg odobrenja.',
  features: [
    {
      title: 'Čišćenje nepotrebnih fajlova i keša',
      text: 'Keš aplikacija, logovi i privremeni fajlovi koji se po potrebi ponovo prave, grupisani da vidite šta čuva svaka aplikacija.',
    },
    {
      title: 'Pronalaženje duplikata fajlova',
      text: 'Poredi sadržaj fajlova, ne samo nazive, i uvek zadržava jednu kopiju svakog fajla.',
    },
    {
      title: 'Veliki i stari fajlovi',
      text: 'Fajlovi veći od 100 MB, 500 MB, 1 GB ili 5 GB i fajlovi koje mesecima niste otvorili. Uklanjanje velikih fajlova je deo paketa Pro.',
      pro: true,
    },
    { title: 'Mapa Space Lens', text: 'Šarena mapa foldera, da odmah vidite šta zauzima najviše mesta.' },
    {
      title: 'Rezervne kopije iPhonea i prilozi iz Maila',
      text: 'Pronalazi stare rezervne kopije iPhonea i iPada i sačuvane priloge iz Maila, dva od najvećih skrivenih potrošača prostora na MacBooku.',
    },
    {
      title: 'Auto-Clean (automatsko čišćenje)',
      text: 'Čisti keš, logove i stare privremene fajlove na 7 dana ili mesečno, u korpu. Besplatna verzija ostaje u granici od 2 GB.',
    },
    {
      title: 'Čišćenje za programere',
      text: 'Xcode DerivedData, node_modules i folderi izgradnje s oznakom Safe to rebuild (može ponovo da se izgradi) ili Review first (prvo proverite).',
      pro: true,
    },
    {
      title: 'Upozorenje o prostoru',
      text: 'Obaveštenje kad je disk za pokretanje skoro pun, pre nego što macOS počne da se žali.',
    },
    {
      title: 'Pronađite bilo koji fajl običnim rečima',
      text: 'Ukucajte „video snimci veći od 1 GB, stariji od 6 meseci” i dobijete spisak. Besplatno.',
    },
  ],
  highlights: {
    title: 'Gde se krije prostor na tipičnom MacBooku',
    lead: 'Veličine se mnogo razlikuju od Maca do Maca. Ovo su uobičajeni rasponi, a skeniranje pokazuje vaše stvarne brojke.',
    items: [
      {
        title: 'Keš aplikacija',
        size: 'Često 2–10 GB',
        text: 'Pregledači, Spotify, Slack, Adobe aplikacije i igre čuvaju keš koji raste mesecima. Bezbedno ga je čistiti; aplikacije ponovo prave šta im treba.',
      },
      {
        title: 'Folder Downloads (preuzimanja)',
        size: 'Često 5–30 GB',
        text: 'Instalacije, ZIP fajlovi, snimci i PDF-ovi otvoreni jednom i zaboravljeni.',
      },
      {
        title: 'Rezervne kopije iPhonea i iPada',
        size: 'Može da bude desetine GB',
        text: 'Svaka lokalna rezervna kopija starog telefona ostaje na Macu dok je ne obrišete.',
      },
      {
        title: 'Duplikati fajlova',
        size: 'Često 1–15 GB',
        text: 'Iste fotografije, snimci i dokumenti sačuvani dvaput u različitim folderima.',
      },
      {
        title: 'Veliki i zaboravljeni fajlovi',
        size: 'Fajlovi veći od 1 GB',
        text: 'Stari snimci ekrana, slike diska i izvozi projekata koji vam više ne trebaju.',
      },
      {
        title: 'Razvojni i AI podaci',
        size: 'Može da dostigne 20–100 GB',
        text: 'Xcode podaci, node_modules, simulatori i preuzeti AI modeli na Mac računarima za programiranje.',
      },
    ],
  },
  stepsTitle: 'Očistite prostor na Macu u tri koraka',
  steps: [
    {
      title: 'Skenirajte',
      text: 'Otvorite MacDiskCleaner i pritisnite Scan (skeniraj). Čita disk na vašem Macu i ništa ne šalje.',
    },
    {
      title: 'Pregledajte',
      text: 'Svaka stavka je prikazana s veličinom, mestom i razlogom zbog kog je pronađena. Označite šta želite da uklonite.',
    },
    {
      title: 'Očistite',
      text: 'Izabrani fajlovi se premeštaju u korpu. Predomislili ste se? Vratite ih iz korpe.',
    },
  ],
  guide: {
    title: 'Vodič za čišćenje: bezbedno oslobodite prostor na MacBooku',
    lead: 'Većina problema s prostorom na Macu dolazi iz nekoliko foldera. Evo šta stvarno zauzima prostor, šta je bezbedno ukloniti i kako izabrati pouzdanu aplikaciju.',
    sections: [
      {
        h: 'Zašto se disk MacBooka tako brzo puni',
        p: [
          'Mnogi modeli MacBook Air i MacBook Pro dolaze s 256 GB ili 512 GB, a macOS i ažuriranja uzmu dobar deo. Ostatak se tiho puni: aplikacije čuvaju keš, Messages i Mail čuvaju svaki prilog, Photos čuva originale, a jedna lokalna kopija iPhonea može da bude velika kao sam telefon.',
          'macOS-u treba slobodan prostor za rad. Koristi disk za swap, ažuriranja i privremene fajlove, pa skoro pun disk Mac čini sporim, a ne samo tesnim.',
        ],
      },
      {
        h: 'Šta aplikacija za čišćenje treba da ukloni, a šta da ostavi',
        p: ['Dobra cilja fajlove koje je bezbedno ukloniti ili koji vam očigledno ne trebaju:'],
        list: [
          'Keš i logove koje aplikacije same ponovo prave',
          'Duplikate istog fajla, uvek uz jednu zadržanu kopiju',
          'Stara preuzimanja, instalacije i slike diska',
          'Stare rezervne kopije iPhonea i iPada koje vam više ne trebaju',
          'Velike fajlove koje mesecima niste otvorili, pošto ih pregledate',
        ],
        after: [
          'Nikad ne bi smela da briše sistemske fajlove macOS-a, vaše dokumente bez pitanja ni išta unutar biblioteke Photos. MacDiskCleaner preskače zaštićene sistemske foldere i sve što čistite prvo premešta u korpu.',
        ],
      },
      {
        h: 'Aplikacija za čišćenje ili ugrađeni Storage',
        p: [
          'macOS ima stranicu Storage u System Settings (General → Storage) sa savetima poput Store in iCloud i Empty Trash Automatically. To je dobar početak, ali ne pronalazi duplikate, ne prikazuje keš po aplikaciji ni zaboravljene velike fajlove razbacane po folderima. Aplikacija za čišćenje dodaje te detalje, a MacDiskCleaner i objašnjava svaku stavku pre uklanjanja.',
        ],
      },
      {
        h: 'Čišćenje diska ili čišćenje memorije?',
        p: [
          'Disk je mesto na kom su fajlovi. Memorija (RAM) je ono što otvorene aplikacije upravo koriste. Čišćenje diska oslobađa prostor; čišćenje memorije pokazuje koje aplikacije troše RAM i pomaže da zatvorite one zahtevne. MacDiskCleaner radi oba: čišćenje opisano ovde i besplatno praćenje memorije u traci menija.',
        ],
      },
      {
        h: 'Kako izabrati bezbednu aplikaciju za čišćenje MacBooka',
        p: ['Pre instalacije proverite ovo:'],
        list: [
          'Potpisana i overena kod Applea, da je macOS otvara bez upozorenja',
          'Pokazuje svaki fajl pre uklanjanja, bez skrivanja iza plaćanja',
          'Premešta fajlove u korpu umesto direktnog brisanja',
          'Skenira na vašem Macu i ne šalje fajlove ni njihove nazive',
          'Jasna cena: besplatna verzija ili jedna cena prikazana unapred',
        ],
      },
      {
        h: 'Koliko slobodnog prostora treba MacBooku?',
        p: [
          'Držite slobodnim bar 10–15% diska, otprilike 20 GB na MacBooku od 256 GB. Ispod toga ažuriranja macOS-a mogu da ne uspeju, a swap sve usporava. MacDiskCleaner može da vas upozori kad je disk skoro pun, a Auto-Clean sprečava gomilanje keša.',
        ],
      },
    ],
    ctaTitle: 'Pogledajte šta puni vaš Mac',
    ctaText: 'Skeniranje je besplatno i prikazuje svaki fajl pre nego što se išta ukloni.',
  },
  compareTitle: 'MacDiskCleaner i druge aplikacije za čišćenje prostora na Macu',
  compareLead: 'Kako stoje aplikacije za čišćenje prostora koje ljudi najčešće porede.',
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
    { label: 'Čišćenje nepotrebnih fajlova i keša', values: [true, true, true, false] },
    { label: 'Pronalaženje duplikata fajlova', values: [true, true, false, false] },
    { label: 'Pronalaženje velikih i starih fajlova', values: [true, true, false, 'Ručno, preko mape'] },
    { label: 'Vizuelna mapa foldera', values: [true, true, false, true] },
    { label: 'Bez pretplate', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Koja je najbolja aplikacija za čišćenje prostora na Macu?',
      a: 'Najbolja pokazuje svaki fajl pre uklanjanja, premešta fajlove u korpu, preskače sistemske fajlove i ima jasnu cenu. MacDiskCleaner radi sve to, uz besplatnu verziju i Pro za $12.99 jednokratno. CleanMyMac je širi plaćeni paket, DaisyDisk vizuelna mapa diska, a OnyX besplatan alat za održavanje.',
    },
    {
      q: 'Postoji li besplatno čišćenje prostora za MacBook?',
      a: 'Da. MacDiskCleaner se besplatno preuzima: skeniranje je neograničeno i besplatno možete da očistite do ukupno 2 GB, bez naloga i probnog perioda. Pro za $12.99 jednokratno čini čišćenje neograničenim i dodaje uklanjanje velikih fajlova, čišćenje za programere i deinstalaciju aplikacija.',
    },
    {
      q: 'Da li je bezbedno koristiti aplikaciju za čišćenje prostora na Macu?',
      a: 'Da, kad aplikacija pokazuje svaku stavku i premešta fajlove u korpu. MacDiskCleaner nikad ne dira sistemske foldere macOS-a, objašnjava zašto je pronašao svaki fajl, a sve što očistite možete da vratite iz korpe.',
    },
    {
      q: 'Koliko prostora mogu da oslobodim na MacBooku?',
      a: 'Zavisi kako koristite Mac. Na mnogim MacBook računarima oslobodi se 10–30 GB iz keša, preuzimanja, duplikata i starih kopija iPhonea, a na onima za programiranje ili video često mnogo više. Skeniranje pokazuje tačne brojke pre čišćenja.',
    },
    {
      q: 'Da li radi na MacBook Airu i MacBook Prou sa čipom M1 ili novijim?',
      a: 'Da. MacDiskCleaner je jedna univerzalna aplikacija sa izvornim kodom za Apple Silicon i Intel i radi na macOS-u 12 Monterey i novijim, na MacBook Airu, MacBook Prou, iMacu, Mac miniju i Mac Studiju.',
    },
    {
      q: 'Koja je razlika između čišćenja diska i čišćenja memorije?',
      a: 'Čišćenje diska oslobađa prostor na kom su fajlovi. Čišćenje memorije bavi se RAM-om, memorijom koju koriste otvorene aplikacije. MacDiskCleaner ima oba: čišćenje diska i besplatno praćenje memorije u traci menija.',
    },
    {
      q: 'Zašto je System Data na mom Macu tako velik?',
      a: 'System Data obuhvata keš, logove, snimke stanja Time Machinea, rezervne kopije iPhonea i podatke aplikacija. Aplikacija za čišćenje može da ukloni keš, logove i kopije; snimci stanja se sami smanje kad macOS-u treba prostor. Naš vodič o System Data objašnjava svaki deo.',
    },
    {
      q: 'Da li mi treba aplikacija za čišćenje ako koristim iCloud?',
      a: 'Često da. iCloud neke fajlove može da drži samo na internetu, ali keš, preuzimanja, duplikati, kopije iPhonea i podaci aplikacija ostaju na Macu. Aplikacija za čišćenje ih pronalazi; iCloud ne.',
    },
  ],
  related: [
    { href: '/blog/macbook-storage-cleaner', label: 'Čišćenje prostora na MacBooku: vodič korak po korak' },
    { href: '/mac-memory-cleaner', label: 'Čišćenje memorije Maca' },
    { href: '/disk-space-analyzer-mac', label: 'Analiza prostora na disku Maca' },
    { href: '/clear-system-data-mac', label: 'Obrišite System Data na Macu' },
    { href: '/large-file-finder-mac', label: 'Pronalaženje velikih fajlova na Macu' },
    { href: '/duplicate-file-finder-mac', label: 'Pronalaženje duplikata na Macu' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Najbolje aplikacije za čišćenje Maca u 2026.' },
    { href: '/blog/is-256gb-enough-macbook', label: 'Da li je 256 GB dovoljno za MacBook?' },
  ],
  ctaTitle: 'Oslobodite prostor na Macu danas',
  ctaText: 'Besplatno preuzmite aplikaciju, skenirajte za nekoliko minuta i pogledajte svaki fajl pre uklanjanja.',
}
