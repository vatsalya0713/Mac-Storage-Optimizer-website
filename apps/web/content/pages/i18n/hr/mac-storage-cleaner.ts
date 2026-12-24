import type { ToolCopy } from '@/content/pages/tools/types'

export const macStorageCleanerCopy: ToolCopy = {
  metaTitle: 'Čišćenje pohrane Maca: oslobodite MacBook | MacDiskCleaner',
  metaDescription: 'Besplatno čišćenje pohrane za MacBook Air, MacBook Pro i iMac: pronađite predmemorije, duplikate, velike datoteke i stare kopije te ih sigurno premjestite u Smeće.',
  keywords: [
    'čišćenje pohrane mac',
    'čišćenje pohrane macbook',
    'pohrana na macu puna',
    'oslobađanje prostora macbook besplatno',
    'program za oslobađanje prostora mac',
    'oslobađanje prostora macbook',
    'mac nema dovoljno prostora',
    'čišćenje diska macbook',
    'oslobađanje prostora macbook air',
    'oslobađanje prostora macbook pro',
  ],
  breadcrumb: 'Čišćenje pohrane Maca',
  h1: 'Čišćenje pohrane Maca',
  h1Accent: 'koje najprije sve pokaže.',
  lead: 'MacDiskCleaner skenira MacBook, iMac ili Mac mini i točno pokazuje što puni disk: predmemorije aplikacija, stara preuzimanja, duplikate, zaboravljene sigurnosne kopije iPhonea, privitke Maila i datoteke veće od 1 GB. Vi birate što odlazi, a sve ide u Smeće odakle možete vratiti.',
  heroPoints: ['Besplatno preuzimanje', 'Neograničeno skeniranje', 'Najprije u Smeće, može se poništiti', 'Bez pretplate'],
  imageAlt: 'MacDiskCleaner prikazuje predmemorije, duplikate i velike datoteke koje se mogu očistiti na MacBooku',
  stats: [
    { value: '2 GB', label: 'besplatnog čišćenja, bez vremenskog ograničenja' },
    { value: '$12.99', label: 'Pro uz jedno plaćanje, bez pretplate' },
    { value: 'macOS 12+', label: 'od Montereyja do najnovijeg macOS-a' },
    { value: 'M1+ i Intel', label: 'jedna univerzalna aplikacija' },
  ],
  whatIsTitle: 'Što je aplikacija za čišćenje pohrane Maca?',
  whatIsText: 'To je aplikacija koja na disku Maca pronalazi datoteke koje više ne trebate (predmemorije, zapisnike, stara preuzimanja, duplikate, zaboravljene velike datoteke i stare sigurnosne kopije uređaja) i uklanja ih radi prostora. Sigurna najprije navede svaku stavku, ne dira sistemske datoteke macOS-a i odabrano premješta u Smeće umjesto izravnog brisanja. MacDiskCleaner radi sve to, a skeniranje je uvijek besplatno.',
  featuresTitle: 'Sve što aplikacija za čišćenje MacBooka treba raditi',
  featuresLead: 'Jedno skeniranje, sva mjesta na kojima se skriva zauzeti prostor i ništa bez vašeg odobrenja.',
  features: [
    {
      title: 'Čišćenje nepotrebnih datoteka i predmemorije',
      text: 'Predmemorije aplikacija, zapisnici i privremene datoteke koje se po potrebi ponovno stvaraju, grupirane da vidite što čuva svaka aplikacija.',
    },
    {
      title: 'Pronalazač duplikata datoteka',
      text: 'Uspoređuje sadržaj datoteka, ne samo nazive, i uvijek zadržava jednu kopiju svake datoteke.',
    },
    {
      title: 'Velike i stare datoteke',
      text: 'Datoteke veće od 100 MB, 500 MB, 1 GB ili 5 GB i datoteke koje mjesecima niste otvorili. Uklanjanje velikih datoteka dio je paketa Pro.',
      pro: true,
    },
    { title: 'Karta Space Lens', text: 'Šarena karta mapa, da odmah vidite što zauzima najviše mjesta.' },
    {
      title: 'Sigurnosne kopije iPhonea i privici Maila',
      text: 'Pronalazi stare sigurnosne kopije iPhonea i iPada i spremljene privitke Maila, dva od najvećih skrivenih potrošača prostora na MacBooku.',
    },
    {
      title: 'Auto-Clean (automatsko čišćenje)',
      text: 'Čisti predmemorije, zapisnike i stare privremene datoteke svakih 7 dana ili mjesečno, u Smeće. Besplatna verzija ostaje unutar granice od 2 GB.',
    },
    {
      title: 'Čišćenje za programere',
      text: 'Xcode DerivedData, node_modules i mape izgradnje s oznakom Safe to rebuild (Može se ponovno izgraditi) ili Review first (Najprije provjerite).',
      pro: true,
    },
    {
      title: 'Upozorenje o pohrani',
      text: 'Obavijest kad je pokretački disk gotovo pun, prije nego što se macOS počne žaliti.',
    },
    {
      title: 'Pronađite bilo koju datoteku običnim riječima',
      text: 'Upišite „videozapisi veći od 1 GB, stariji od 6 mjeseci” i dobijete popis. Besplatno.',
    },
  ],
  highlights: {
    title: 'Gdje se skriva pohrana na tipičnom MacBooku',
    lead: 'Veličine se jako razlikuju od Maca do Maca. Ovo su uobičajeni rasponi, a skeniranje pokazuje vaše stvarne brojke.',
    items: [
      {
        title: 'Predmemorije aplikacija',
        size: 'Često 2–10 GB',
        text: 'Preglednici, Spotify, Slack, Adobe aplikacije i igre čuvaju predmemorije koje rastu mjesecima. Sigurno ih je čistiti; aplikacije ponovno stvaraju što im treba.',
      },
      {
        title: 'Mapa Preuzimanja',
        size: 'Često 5–30 GB',
        text: 'Instalacije, ZIP datoteke, videozapisi i PDF-ovi otvoreni jednom i zaboravljeni.',
      },
      {
        title: 'Sigurnosne kopije iPhonea i iPada',
        size: 'Može biti desetke GB',
        text: 'Svaka lokalna sigurnosna kopija starog telefona ostaje na Macu dok je ne izbrišete.',
      },
      {
        title: 'Duplikati datoteka',
        size: 'Često 1–15 GB',
        text: 'Iste fotografije, videozapisi i dokumenti spremljeni dvaput u različitim mapama.',
      },
      {
        title: 'Velike i zaboravljene datoteke',
        size: 'Datoteke veće od 1 GB',
        text: 'Stare snimke zaslona, slike diska i izvozi projekata koje više ne trebate.',
      },
      {
        title: 'Razvojni i AI podaci',
        size: 'Može doseći 20–100 GB',
        text: 'Xcode podaci, node_modules, simulatori i preuzeti AI modeli na Mac računalima za programiranje.',
      },
    ],
  },
  stepsTitle: 'Očistite pohranu Maca u tri koraka',
  steps: [
    {
      title: 'Skenirajte',
      text: 'Otvorite MacDiskCleaner i pritisnite Scan (Skeniraj). Čita disk na vašem Macu i ništa ne šalje.',
    },
    {
      title: 'Pregledajte',
      text: 'Svaka stavka prikazana je s veličinom, mjestom i razlogom zbog kojeg je pronađena. Označite što želite ukloniti.',
    },
    {
      title: 'Očistite',
      text: 'Odabrane datoteke premještaju se u Smeće. Predomislili ste se? Vratite ih iz Smeća.',
    },
  ],
  guide: {
    title: 'Vodič za čišćenje pohrane: sigurno oslobodite prostor na MacBooku',
    lead: 'Većina problema s pohranom na Macu dolazi iz nekoliko mapa. Evo što stvarno zauzima prostor, što je sigurno ukloniti i kako odabrati pouzdanu aplikaciju.',
    sections: [
      {
        h: 'Zašto se pohrana MacBooka tako brzo puni',
        p: [
          'Mnogi modeli MacBook Air i MacBook Pro dolaze s 256 GB ili 512 GB, a macOS i ažuriranja uzmu dobar dio. Ostatak se tiho puni: aplikacije čuvaju predmemorije, Poruke i Mail spremaju svaki privitak, Fotografije čuvaju izvornike, a jedna lokalna kopija iPhonea može biti velika kao sam telefon.',
          'macOS treba slobodan prostor za rad. Koristi disk za swap, ažuriranja i privremene datoteke, pa gotovo pun disk Mac čini sporim, a ne samo tijesnim.',
        ],
      },
      {
        h: 'Što aplikacija za čišćenje treba ukloniti, a što ostaviti',
        p: ['Dobra cilja datoteke koje je sigurno ukloniti ili koje očito ne trebate:'],
        list: [
          'Predmemorije i zapisnike koje aplikacije same ponovno stvaraju',
          'Duplikate iste datoteke, uvijek uz jednu zadržanu kopiju',
          'Stara preuzimanja, instalacije i slike diska',
          'Stare sigurnosne kopije iPhonea i iPada koje više ne trebate',
          'Velike datoteke koje mjesecima niste otvorili, nakon što ih pregledate',
        ],
        after: [
          'Nikad ne bi smjela brisati sistemske datoteke macOS-a, vaše dokumente bez pitanja ni išta unutar medijateke Fotografije. MacDiskCleaner preskače zaštićene sistemske mape i sve što čistite najprije premješta u Smeće.',
        ],
      },
      {
        h: 'Aplikacija za čišćenje ili ugrađene postavke Pohrane',
        p: [
          'macOS ima stranicu Pohrana u Postavkama sustava (Općenito → Pohrana) sa savjetima poput Spremi na iCloud i Automatsko pražnjenje Smeća. To je dobar početak, ali ne pronalazi duplikate, ne prikazuje predmemorije po aplikaciji ni zaboravljene velike datoteke razbacane po mapama. Aplikacija za čišćenje dodaje te pojedinosti, a MacDiskCleaner i objašnjava svaku stavku prije uklanjanja.',
        ],
      },
      {
        h: 'Čišćenje pohrane ili čišćenje memorije?',
        p: [
          'Pohrana je disk na kojem su datoteke. Memorija (RAM) je ono što otvorene aplikacije upravo koriste. Čišćenje pohrane oslobađa prostor na disku; čišćenje memorije pokazuje koje aplikacije troše RAM i pomaže zatvoriti one zahtjevne. MacDiskCleaner radi oboje: čišćenje pohrane opisano ovdje i besplatan nadzor memorije u traci izbornika.',
        ],
      },
      {
        h: 'Kako odabrati sigurnu aplikaciju za čišćenje MacBooka',
        p: ['Prije instalacije provjerite ovo:'],
        list: [
          'Potpisana i ovjerena kod Applea, da je macOS otvara bez upozorenja',
          'Pokazuje svaku datoteku prije uklanjanja, bez skrivanja iza plaćanja',
          'Premješta datoteke u Smeće umjesto izravnog brisanja',
          'Skenira na vašem Macu i ne šalje datoteke ni njihove nazive',
          'Jasna cijena: besplatna verzija ili jedna cijena prikazana unaprijed',
        ],
      },
      {
        h: 'Koliko slobodnog prostora treba MacBook?',
        p: [
          'Držite slobodnim barem 10–15% diska, otprilike 20 GB na MacBooku od 256 GB. Ispod toga ažuriranja macOS-a mogu ne uspjeti, a swap sve usporava. MacDiskCleaner vas može upozoriti kad je disk gotovo pun, a Auto-Clean sprječava gomilanje predmemorije.',
        ],
      },
    ],
    ctaTitle: 'Pogledajte što puni vaš Mac',
    ctaText: 'Skeniranje je besplatno i prikazuje svaku datoteku prije nego što se išta ukloni.',
  },
  compareTitle: 'MacDiskCleaner i druge aplikacije za čišćenje pohrane Maca',
  compareLead: 'Kako stoje aplikacije za čišćenje pohrane koje ljudi najčešće uspoređuju.',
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
    { label: 'Čišćenje nepotrebnih datoteka i predmemorije', values: [true, true, true, false] },
    { label: 'Pronalazač duplikata datoteka', values: [true, true, false, false] },
    { label: 'Pronalazač velikih i starih datoteka', values: [true, true, false, 'Ručno, preko karte'] },
    { label: 'Vizualna karta mapa', values: [true, true, false, true] },
    { label: 'Bez pretplate', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Koja je najbolja aplikacija za čišćenje pohrane Maca?',
      a: 'Najbolja pokazuje svaku datoteku prije uklanjanja, premješta datoteke u Smeće, preskače sistemske datoteke i ima jasnu cijenu. MacDiskCleaner radi sve to, uz besplatnu verziju i Pro za $12.99 jednokratno. CleanMyMac je širi plaćeni paket, DaisyDisk vizualna karta diska, a OnyX besplatan alat za održavanje.',
    },
    {
      q: 'Postoji li besplatno čišćenje pohrane za MacBook?',
      a: 'Da. MacDiskCleaner se besplatno preuzima: skeniranje je neograničeno i besplatno možete očistiti do ukupno 2 GB, bez računa i probnog razdoblja. Pro za $12.99 jednokratno čišćenje čini neograničenim i dodaje uklanjanje velikih datoteka, čišćenje za programere i deinstalaciju aplikacija.',
    },
    {
      q: 'Je li sigurno koristiti aplikaciju za čišćenje pohrane na Macu?',
      a: 'Da, kad aplikacija pokazuje svaku stavku i premješta datoteke u Smeće. MacDiskCleaner nikad ne dira sistemske mape macOS-a, objašnjava zašto je pronašao svaku datoteku, a sve što očistite možete vratiti iz Smeća.',
    },
    {
      q: 'Koliko prostora mogu osloboditi na MacBooku?',
      a: 'Ovisi kako koristite Mac. Mnogi MacBooci oslobode 10–30 GB iz predmemorija, preuzimanja, duplikata i starih kopija iPhonea, a oni za programiranje ili video često puno više. Skeniranje pokazuje točne brojke prije čišćenja.',
    },
    {
      q: 'Radi li na MacBook Airu i MacBook Prou s čipom M1 ili novijim?',
      a: 'Da. MacDiskCleaner je jedna univerzalna aplikacija s izvornim kodom za Apple Silicon i Intel i radi na macOS-u 12 Monterey i novijima, na MacBook Airu, MacBook Prou, iMacu, Mac miniju i Mac Studiju.',
    },
    {
      q: 'Koja je razlika između čišćenja pohrane i čišćenja memorije?',
      a: 'Čišćenje pohrane oslobađa prostor na disku na kojem su datoteke. Čišćenje memorije bavi se RAM-om, memorijom koju koriste otvorene aplikacije. MacDiskCleaner ima oboje: čišćenje pohrane i besplatan nadzor memorije u traci izbornika.',
    },
    {
      q: 'Zašto su Podaci sustava na mom Macu tako veliki?',
      a: 'Podaci sustava uključuju predmemorije, zapisnike, snimke stanja Time Machinea, sigurnosne kopije iPhonea i podatke aplikacija. Aplikacija za čišćenje može ukloniti predmemorije, zapisnike i kopije; snimke stanja same se smanje kad macOS treba prostor. Naš vodič o Podacima sustava objašnjava svaki dio.',
    },
    {
      q: 'Trebam li aplikaciju za čišćenje ako koristim iCloud?',
      a: 'Često da. iCloud neke datoteke može držati samo na internetu, ali predmemorije, preuzimanja, duplikati, kopije iPhonea i podaci aplikacija ostaju na Macu. Aplikacija za čišćenje ih pronalazi; iCloud ne.',
    },
  ],
  related: [
    { href: '/blog/macbook-storage-cleaner', label: 'Čišćenje pohrane MacBooka: vodič korak po korak' },
    { href: '/mac-memory-cleaner', label: 'Čišćenje memorije Maca' },
    { href: '/disk-space-analyzer-mac', label: 'Analiza prostora na disku Maca' },
    { href: '/clear-system-data-mac', label: 'Izbrišite Podatke sustava na Macu' },
    { href: '/large-file-finder-mac', label: 'Pronalazač velikih datoteka za Mac' },
    { href: '/duplicate-file-finder-mac', label: 'Pronalazač duplikata za Mac' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Najbolje aplikacije za čišćenje Maca u 2026.' },
    { href: '/blog/is-256gb-enough-macbook', label: 'Je li 256 GB dovoljno za MacBook?' },
  ],
  ctaTitle: 'Oslobodite prostor na Macu danas',
  ctaText: 'Besplatno preuzmite aplikaciju, skenirajte za nekoliko minuta i pogledajte svaku datoteku prije uklanjanja.',
}
