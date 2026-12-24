import type { MacCleanerCopy } from '@/content/pages/mac-cleaner'

export const macCleanerCopy: MacCleanerCopy = {
  metaTitle: 'Aplikacija za čišćenje Maca: oslobodite prostor | MacDiskCleaner',
  metaDescription: 'Aplikacija za čišćenje Maca koja pokazuje što uklanja: otpad, predmemorije, duplikate, velike datoteke, ostatke aplikacija. Besplatno skeniranje, Pro $12.99 jednom.',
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
    'brisanje nepotrebnih datoteka mac',
  ],
  breadcrumb: 'Čišćenje Maca',
  h1: 'Aplikacija za čišćenje Maca',
  h1Accent: 'koja pokazuje što uklanja.',
  lead: 'MacDiskCleaner pronalazi nepotrebne datoteke, predmemorije, duplikate, velike datoteke i ostatke aplikacija koji pune Mac i daje vam da pregledate svaku stavku prije nego što ode u Smeće.',
  heroPoints: ['Besplatno skeniranje', 'Bez pretplate', 'Najprije u Smeće', 'Apple Silicon i Intel'],
  heroImageAlt: 'MacDiskCleaner prikazuje zauzeće pohrane i prostor koji se može osloboditi',
  whatIsTitle: 'Što je aplikacija za čišćenje Maca?',
  whatIsText: 'Aplikacija za čišćenje Maca pronalazi datoteke koje više ne trebate, poput predmemorija, zapisnika, duplikata, zaboravljenih velikih datoteka, starih preuzimanja i ostataka izbrisanih aplikacija, i uklanja ih kako bi oslobodila pohranu. Dobra vam točno pokazuje što je pronašla, premješta datoteke u Smeće umjesto trajnog brisanja i nikad ne dira sistemske datoteke.',
  cleansTitle: 'Što MacDiskCleaner čisti',
  cleansLead: 'Jedno skeniranje pokriva mjesta na koja pohrana na Macu stvarno odlazi.',
  cleans: [
    {
      title: 'Nepotrebne datoteke i predmemorije',
      text: 'Predmemorije aplikacija, zapisnici, izvješća o rušenju i privremene datoteke nakupljene mjesecima normalnog korištenja.',
    },
    {
      title: 'Duplikati datoteka',
      text: 'Točne kopije pronađene usporedbom sadržaja, a ne samo naziva, uz sačuvan izvornik.',
    },
    {
      title: 'Velike i stare datoteke',
      text: 'Datoteke veće od 100 MB i one koje dugo niste otvorili, poredane po veličini, da počnete s važnima.',
    },
    {
      title: 'Nered u Preuzimanjima',
      text: 'Stare instalacije (.dmg, .pkg), arhive i zaboravljena preuzimanja koje možete pregledati i sigurno ukloniti.',
    },
    {
      title: 'Razvojne datoteke',
      text: 'Xcode DerivedData, predmemorije simulatora, node_modules, Cargo, Gradle i predmemorije paketa, s oznakom sigurno ili najprije provjeriti.',
    },
    {
      title: 'Ostaci aplikacija',
      text: 'Deinstalirajte aplikacije zajedno s datotekama podrške, predmemorijama i postavkama koje ostavljaju.',
      pro: true,
    },
    {
      title: 'Tragovi privatnosti',
      text: 'Povijest pregledavanja, predmemorija i kolačići te predmemorija sličica Brzog pregleda.',
      pro: true,
    },
    {
      title: 'Stavke pokretanja',
      text: 'Pogledajte i uklonite aplikacije koje se pokreću pri svakoj prijavi.',
      pro: true,
    },
    { title: 'Space Lens', text: 'Pregledajte mape po veličini i točno vidite kamo pohrana odlazi.' },
  ],
  bestTitle: 'Kako odabrati najbolju aplikaciju za čišćenje Maca',
  bestLead: 'Najbolja aplikacija za čišćenje Maca je ona kojoj možete povjeriti datoteke. Prije instalacije provjerite ovih pet stvari.',
  criteria: [
    {
      title: 'Pokazuje sve prije brisanja',
      text: 'Trebali biste vidjeti svaku datoteku, njezinu veličinu i mjesto, a ništa se ne bi smjelo ukloniti automatski.',
    },
    {
      title: 'Koristi Smeće',
      text: 'Datoteke trebaju najprije ići u macOS Smeće, da se pogreška može ispraviti naredbom Vrati.',
    },
    {
      title: 'Ne dira sistemske datoteke',
      text: 'Sistemske mape, privjesak ključeva i postavke trebaju biti blokirani, što god kliknuli.',
    },
    { title: 'Radi lokalno', text: 'Nazivi i sadržaj datoteka nikad se ne bi smjeli slati na analizu.' },
    {
      title: 'Jasna cijena',
      text: 'Tražite besplatnu verziju koja stvarno radi i razumljivu cijenu, a ne probno razdoblje koje se pretvara u godišnju pretplatu.',
    },
  ],
  compareTitle: 'MacDiskCleaner i druge aplikacije za čišćenje Maca',
  compareLead: 'Pošten pogled na aplikacije koje ljudi najčešće uspoređuju.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX', 'DaisyDisk'],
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
    {
      label: 'Besplatna mogućnost',
      values: [
        'Potpuno skeniranje + 2 GB čišćenja, bez vremenskog ograničenja',
        'Probno razdoblje od 7 dana',
        'Potpuno besplatno',
        'Probna verzija skenira, ali ne briše',
      ],
    },
    { label: 'Čišćenje nepotrebnih datoteka i predmemorije', values: [true, true, true, false] },
    { label: 'Pronalazač duplikata datoteka', values: [true, true, false, false] },
    { label: 'Pronalazač velikih i starih datoteka', values: [true, true, false, 'Ručno, preko karte'] },
    { label: 'Deinstalacija aplikacija (uklanja ostatke)', values: ['Pro', true, false, false] },
    { label: 'Čišćenje za programere (Xcode, node_modules…)', values: [true, 'Djelomično', false, false] },
    { label: 'Skeniranje zlonamjernog softvera', values: [false, true, false, false] },
  ],
  tableNote: 'Cijene konkurencije su okvirne i razlikuju se po regiji i akcijama. Trenutačnu cijenu provjerite na webu svakog proizvođača.',
  compareLinks: [
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Najbolje aplikacije za čišćenje Maca u 2026.' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner i CleanMyMac' },
    { href: '/vs/onyx', label: 'MacDiskCleaner i OnyX' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner i DaisyDisk' },
  ],
  freeTitle: 'Besplatno, bez vremenskog ograničenja',
  freeFeatures: [
    'Skenirajte cijeli Mac koliko god puta želite',
    'Vidite svaki rezultat, ništa skriveno ni zamućeno',
    'Besplatno očistite do ukupno 2 GB',
    'Bez računa, probnog razdoblja i kreditne kartice',
  ],
  freeLink: 'Besplatno čišćenje Maca: što je uključeno',
  proTitle: 'Pro — $12.99 jednokratno',
  proFeatures: [
    'Neograničeno čišćenje',
    'Deinstalacija aplikacija s uklanjanjem ostataka',
    'Čišćenje privatnosti i upravitelj pokretanja',
    'Zakazana skeniranja i doživotna ažuriranja',
  ],
  proLink: 'Pogledajte cijene',
  howTitle: 'Očistite Mac u tri koraka',
  steps: [
    { title: 'Skenirajte', text: 'Odaberite brzo ili dubinsko skeniranje osobne mape ili određene mape.' },
    {
      title: 'Pregledajte',
      text: 'Rezultati su grupirani po vrsti, s veličinama i mjestima. Odaberite što želite ukloniti.',
    },
    {
      title: 'Očistite',
      text: 'Odabrane datoteke premještaju se u Smeće, pa sve možete vratiti dok ga ne ispraznite.',
    },
  ],
  duplicatesImageAlt: 'Pronalazač duplikata MacDiskCleanera grupira iste datoteke',
  cleanupImageAlt: 'Zaslon za čišćenje MacDiskCleanera s popisom nepotrebnih datoteka i predmemorija',
  safetyTitle: 'Izrađeno da mu možete povjeriti datoteke',
  safetyText: 'Svako čišćenje najprije ide kroz Smeće. Sistemske mape, privjesak ključeva i postavke na strogom su popisu blokiranih mjesta koji se provjerava prije svakog brisanja. Skeniranje se u potpunosti odvija na vašem Macu; nazivi datoteka, putanje i sadržaj nikad se ne šalju.',
  safetyLink: 'Kako MacDiskCleaner čuva vaše datoteke',
  faq: [
    {
      q: 'Koja je najbolja aplikacija za čišćenje Maca?',
      a: 'Ovisi što trebate. Za oslobađanje pohrane bez pretplate MacDiskCleaner pronalazi nepotrebne datoteke, duplikate, velike datoteke i razvojni otpad za $12.99 jednokratno, uz besplatnu verziju. CleanMyMac je najširi paket, sa skeniranjem zlonamjernog softvera, ali se uglavnom prodaje kao godišnja pretplata. OnyX je besplatan, ali za tehničke korisnike, a DaisyDisk ($9.99) najbolji je za vizualno istraživanje diska.',
    },
    {
      q: 'Trebam li aplikaciju za čišćenje Maca?',
      a: 'Ne za svakodnevno korištenje; macOS sam upravlja većinom privremenih datoteka. Aplikacija je korisna kad ponestane pohrane ili kad želite brzo pronaći duplikate, zaboravljene velike datoteke, stara preuzimanja i ostatke aplikacija koje je teško ručno naći.',
    },
    {
      q: 'Je li sigurno koristiti aplikaciju za čišćenje Maca?',
      a: 'Da, ako pokazuje što uklanja, datoteke premješta u Smeće umjesto trajnog brisanja i blokira sistemske datoteke. MacDiskCleaner radi sve troje: odobravate svako brisanje, sve najprije ide u Smeće, a sistemske mape, privjesak ključeva i postavke nikad se ne mogu ukloniti.',
    },
    {
      q: 'Postoji li besplatna aplikacija za čišćenje Maca?',
      a: 'Da. MacDiskCleaner se besplatno preuzima i skenira bez vremenskog ograničenja, a ukupno do 2 GB možete očistiti besplatno. I OnyX je besplatan, ali je to alat za održavanje, a ne vođeno čišćenje.',
    },
    {
      q: 'Ima li macOS ugrađeno čišćenje?',
      a: 'Djelomično. Postavke sustava → Općenito → Pohrana nude preporuke kao što su Spremi na iCloud, Optimiziraj memoriju i Automatsko pražnjenje Smeća te pregled velikih datoteka pod Dokumenti. Ne pronalaze duplikate na cijelom Macu niti čiste predmemorije aplikacija i razvojne datoteke.',
    },
    {
      q: 'Hoće li Mac biti brži nakon čišćenja?',
      a: 'Najviše pomaže kad je pokretački disk gotovo pun, jer macOS treba slobodan prostor za virtualnu memoriju, ažuriranja i predmemorije. Ako već imate dovoljno prostora, brisanje datoteka neće osjetno ubrzati Mac; obično više pomaže uklanjanje nepotrebnih stavki za prijavu.',
    },
    {
      q: 'Koja Mac računala podržava MacDiskCleaner?',
      a: 'Svaki Mac s macOS-om 12 Monterey ili novijim, na Apple Siliconu (M1 i noviji) ili Intelu: MacBook Air, MacBook Pro, iMac, Mac mini, Mac Studio i Mac Pro.',
    },
    {
      q: 'Je li MacDiskCleaner pretplata?',
      a: 'Ne. Pro je jedno plaćanje od $12.99 s doživotnim ažuriranjima i povratom novca u roku od 30 dana. Jedna licenca aktivira jedan Mac, a možete je prenijeti na novi.',
    },
    {
      q: 'Uklanja li MacDiskCleaner viruse ili zlonamjerni softver?',
      a: 'Ne. Čisti pohranu i nema skener zlonamjernog softvera. macOS ima vlastitu zaštitu od njega (XProtect).',
    },
  ],
  guides: [
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Kako očistiti nepotrebne datoteke na Macu' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Macu ponestaje pohrane? Kako to riješiti' },
    { href: '/clear-system-data-mac', label: 'Kako izbrisati Podatke sustava na Macu' },
    {
      href: '/blog/best-free-mac-cleaner-apps-2026',
      label: 'Najbolje besplatne aplikacije za čišćenje Maca u 2026.',
    },
  ],
  ctaTitle: 'Isprobajte čišćenje Maca besplatno',
  ctaText: 'Preuzmite, skenirajte i točno vidite što se može očistiti. Bez računa.',
}
