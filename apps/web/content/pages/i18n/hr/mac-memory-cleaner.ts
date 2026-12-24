import type { ToolCopy } from '@/content/pages/tools/types'

export const macMemoryCleanerCopy: ToolCopy = {
  metaTitle: 'Čišćenje memorije Maca i MacBooka, besplatno: što troši RAM',
  metaDescription: 'Besplatno čišćenje memorije za MacBook Air i Pro: pratite pritisak na memoriju, pronađite aplikacije koje troše RAM i primajte upozorenja. Bez pretplate.',
  keywords: [
    'čišćenje memorije macbook',
    'kako očistiti memoriju na macbooku',
    'čišćenje ram memorije mac',
    'čišćenje memorije macbook air',
    'čišćenje memorije macbook pro',
    'čišćenje memorije mac',
    'čišćenje memorije mac besplatno',
    'program za čišćenje memorije mac',
    'osloboditi ram mac',
    'očistiti ram mac',
    'oslobađanje memorije mac',
    'mac cleaner',
    'program za čišćenje maca besplatno',
  ],
  breadcrumb: 'Čišćenje memorije Maca',
  h1: 'Čišćenje memorije Maca',
  h1Accent: 'koje pokazuje što troši RAM.',
  lead: 'MacDiskCleaner prikazuje pritisak na memoriju onako kako ga mjeri macOS, reda aplikacije koje troše najviše memorije i upozorava vas prije nego što Mac počne puzati. Zatvorite pravu aplikaciju jednim klikom iz trake izbornika i održavajte dovoljno prostora na disku za swap.',
  heroPoints: ['Besplatno preuzimanje', 'Pritisak na memoriju uživo', 'Upozorenja o maloj memoriji', 'Bez pretplate'],
  imageAlt: 'MacDiskCleaner prikazuje zauzetu memoriju, pritisak na memoriju i aplikacije koje troše najviše RAM-a na Macu',
  whatIsTitle: 'Što radi čišćenje memorije na Macu?',
  whatIsText: 'macOS namjerno koristi slobodan RAM za predmemoriju datoteka i brze aplikacije, pa je Mac s malo „slobodne” memorije normalan. Mac usporava pritisak na memoriju: kad aplikacije traže više RAM-a nego što ga ima, macOS sažima memoriju i prebacuje je na disk. Dobar alat pokazuje taj pritisak, imenuje aplikaciju koja ga stvara i omogućuje vam da je zatvorite. Aplikacije koje „prazne” RAM samo bacaju predmemoriju koju macOS odmah ponovno učita.',
  featuresTitle: 'Sve što treba da memorija ostane pod kontrolom',
  featuresLead: 'Brojke uživo, aplikacije iza njih i upozorenje na vrijeme.',
  features: [
    {
      title: 'Pritisak na memoriju, uživo',
      text: 'Zauzeta, sažeta i na disk prebačena memorija, s istim zelenim, žutim i crvenim razinama kao u Praćenju aktivnosti.',
    },
    {
      title: 'Aplikacije koje troše najviše RAM-a',
      text: 'Pogledajte koje aplikacije i pomoćni procesi trenutačno drže najviše memorije, već poredano.',
    },
    {
      title: 'Upozorenje o maloj memoriji',
      text: 'Kratka obavijest kad memorije ponestaje, da zatvorite nešto prije nego što se Mac zamrzne.',
    },
    {
      title: 'Widget u traci izbornika',
      text: 'Memorija, procesor, baterija i mreža na jedan klik, a po želji i postotak memorije pokraj ikone.',
    },
    {
      title: 'Zatvaranje zahtjevnih aplikacija jednim klikom',
      text: 'Zatvorite aplikaciju koja troši najviše memorije izravno iz ploče u traci izbornika.',
      pro: true,
    },
    {
      title: 'Slobodan prostor na disku za swap',
      text: 'macOS treba slobodan prostor na disku za swap memoriju. Čistite nepotrebne datoteke, duplikate i velike datoteke da ga uvijek ima.',
    },
  ],
  stepsTitle: 'Oslobodite memoriju Maca u tri koraka',
  steps: [
    {
      title: 'Pogledajte',
      text: 'Otvorite nadzor ili kliknite ikonu u traci izbornika da vidite pritisak na memoriju i aplikacije koje najviše troše.',
    },
    {
      title: 'Zatvorite',
      text: 'Zatvorite aplikaciju ili kartice preglednika koje drže najviše memorije. Ako imate nespremljen rad, najprije ćete dobiti upit.',
    },
    {
      title: 'Napravite mjesta',
      text: 'Ako je swap velik, a disk gotovo pun, oslobodite prostor da ga macOS može koristiti bez usporavanja.',
    },
  ],
  compareTitle: 'MacDiskCleaner i druge aplikacije za memoriju Maca',
  compareLead: 'Pošten pogled na aplikacije koje ljudi najčešće uspoređuju.',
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
    { label: 'Pritisak na memoriju uživo', values: [true, true, false, false] },
    { label: 'Aplikacije koje troše najviše memorije', values: [true, true, false, false] },
    { label: 'Upozorenja o maloj memoriji', values: [true, true, false, false] },
    { label: 'Oslobađa prostor na disku za swap', values: [true, true, 'Djelomično', true] },
    { label: 'Bez pretplate', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Postoji li besplatno čišćenje memorije za Mac?',
      a: 'Da. MacDiskCleaner se besplatno preuzima, a nadzor memorije uživo, widget u traci izbornika i upozorenja o maloj memoriji su besplatni. Pro za $12.99 jednokratno dodaje zatvaranje zahtjevnih aplikacija iz trake izbornika, punu povijest i neograničeno čišćenje.',
    },
    {
      q: 'Kako osloboditi RAM na Macu?',
      a: 'Zatvorite aplikacije koje troše najviše memorije (često je to preglednik s mnogo kartica), ponovno pokrenite one otvorene danima i uklonite nepotrebne stavke za prijavu. Ako je pritisak na memoriju visok svaki dan, možda Mac jednostavno treba više RAM-a za vaš posao.',
    },
    {
      q: 'Rade li aplikacije za čišćenje RAM-a na Macu?',
      a: 'Ne onako kako obećavaju. „Pražnjenje” RAM-a briše predmemoriju koju macOS za nekoliko minuta opet napuni i može malo usporiti Mac. Pomaže vidjeti koja aplikacija stvara pritisak na memoriju i zatvoriti je.',
    },
    {
      q: 'Zašto Mac kaže da je ostalo malo slobodne memorije?',
      a: 'macOS namjerno drži RAM punim predmemoriranih datoteka, jer je neiskorištena memorija bačena. Radije gledajte pritisak na memoriju: zeleno je u redu, žuto znači da sustav naporno radi, a crveno da aplikacije traže više nego što ima.',
    },
    {
      q: 'Može li malo prostora na disku usporiti Mac?',
      a: 'Da. Kad memorije ponestane, macOS koristi pokretački disk kao swap. Uz malo slobodnog prostora sve se usporava. Držite slobodnim barem 10–15% diska.',
    },
    {
      q: 'Je li sigurno preuzeti MacDiskCleaner?',
      a: 'Da. Apple ju je potpisao i ovjerio, radi samo na vašem Macu i sve što čisti premješta u Smeće, odakle možete vratiti.',
    },
    {
      q: 'Koje je najbolje čišćenje memorije za MacBook?',
      a: 'Ono koje pokazuje pritisak na memoriju i aplikacije koje najviše troše, umjesto da prazni RAM. MacDiskCleaner to radi besplatno u widgetu trake izbornika i upozorava vas kad memorije ponestaje. Pro za $12.99 jednokratno dodaje zatvaranje zahtjevnih aplikacija iz trake izbornika i dulju povijest.',
    },
    {
      q: 'Treba li MacBook Air s 8 GB čišćenje memorije?',
      a: 'Dobro će mu doći nadzor memorije. Uz 8 GB preglednik i nekoliko aplikacija za razgovor mogu napuniti memoriju, pa vam pritisak na memoriju i aplikacija koja najviše troši pomažu odlučiti što zatvoriti prije nego što se Mac uspori.',
    },
  ],
  related: [
    { href: '/blog/macbook-memory-cleaner', label: 'Čišćenje memorije MacBooka: vodič korak po korak' },
    { href: '/mac-storage-cleaner', label: 'Čišćenje pohrane Maca' },
    { href: '/mac-system-monitor', label: 'Nadzor sustava Maca' },
    { href: '/blog/how-to-free-up-memory-on-mac', label: 'Kako osloboditi memoriju na Macu' },
    { href: '/blog/mac-memory-pressure-explained', label: 'Pritisak na memoriju na Macu: objašnjenje' },
    { href: '/blog/best-mac-memory-cleaner-free', label: 'Najbolji besplatni alati za memoriju Maca' },
    { href: '/blog/run-out-of-application-memory-mac', label: '„Sustavu je ponestalo memorije za aplikacije”' },
    { href: '/blog/speed-up-mac', label: 'Kako ubrzati spori Mac' },
  ],
  ctaTitle: 'Pogledajte što stvarno troši memoriju Maca',
  ctaText: 'Besplatno preuzmite, kliknite ikonu u traci izbornika i pronađite aplikaciju koja vas usporava. Bez računa.',
  stats: [
    { value: 'Besplatno', label: 'nadzor memorije i upozorenja' },
    { value: 'Uživo', label: 'pritisak na memoriju, kao u Praćenju aktivnosti' },
    { value: '$12.99', label: 'Pro uz jedno plaćanje, bez pretplate' },
    { value: 'M1+ i Intel', label: 'macOS 12 i noviji' },
  ],
  highlights: {
    title: 'Što troši memoriju na MacBooku',
    lead: 'Uobičajene količine koje viđamo. Nadzor pokazuje stvarne brojke vašeg Maca, uživo.',
    items: [
      {
        title: 'Kartice preglednika',
        size: 'Često 2–8 GB',
        text: 'Svaka kartica radi kao mala aplikacija. Video, web-aplikacije i deseci otvorenih kartica brzo se zbroje.',
      },
      {
        title: 'Aplikacije za razgovor i sastanke',
        size: 'Često 0,5–2 GB svaka',
        text: 'Slack, Teams, Discord i Zoom otvoreni su cijeli dan i s vremenom rastu.',
      },
      {
        title: 'Aplikacije za fotografije, video i dizajn',
        size: 'Često 4–16 GB',
        text: 'Photoshop, Lightroom, Final Cut i Premiere uzimaju koliko god memorije dobiju.',
      },
      {
        title: 'Razvojni alati',
        size: 'Često 4–20 GB',
        text: 'Xcode, simulatori, Docker i lokalni AI modeli među najvećim su potrošačima memorije.',
      },
      {
        title: 'Pozadinski pomoćnici',
        size: 'Često 0,5–3 GB',
        text: 'Programi za ažuriranje, sinkronizaciju i stavke za prijavu koji se pokreću s Macom i nikad se ne zatvaraju.',
      },
      {
        title: 'Aplikacija koja stalno raste',
        size: 'Različito',
        text: 'Aplikacija otvorena danima koja troši sve više memorije. Obično pomogne ponovno pokretanje.',
      },
    ],
  },
  guide: {
    title: 'Vodič za memoriju MacBooka: kako ispravno osloboditi RAM',
    lead: 'Čišćenje memorije MacBooka ne znači povećati brojku „slobodnog RAM-a”. Znači pronaći aplikaciju koja stvara pritisak na memoriju i dati macOS-u prostora za rad.',
    sections: [
      {
        h: 'Zašto MacBooku ponestaje memorije',
        p: [
          'MacBook s Apple siliconom koristi zajedničku memoriju: isti RAM služi aplikacijama i grafici. Mnogi modeli MacBook Air i MacBook Pro imaju 8 GB, a noviji kreću od 16 GB. Preglednici, aplikacije za razgovor i kreativni programi sami mogu potrošiti većinu.',
          'Na tim MacBookima RAM se ne može dodati naknadno, pa je praćenje potrošnje praktičan način da MacBook ostane brz.',
        ],
      },
      {
        h: 'Gledajte pritisak na memoriju, a ne slobodnu memoriju',
        p: [
          'macOS namjerno puni slobodan RAM predmemorijom, pa je „gotovo nema slobodne memorije” normalno. Istinu govori pritisak na memoriju: zeleno je u redu, žuto znači da macOS sažima memoriju, a crveno da aplikacije traže više nego što ima i Mac koristi disk.',
        ],
      },
      {
        h: 'Što radi dobar alat za memoriju MacBooka',
        p: ['Treba objasniti memoriju, a ne skrivati je:'],
        list: [
          'Prikazati pritisak na memoriju, swap i sažetu memoriju uživo',
          'Navesti aplikacije koje trenutačno troše najviše memorije',
          'Upozoriti vas kad memorije ponestaje',
          'Omogućiti sigurno zatvaranje zahtjevne aplikacije uz podsjetnik da najprije spremite',
          'Nikad ne tvrditi da „ubrzava” pražnjenjem RAM-a',
        ],
        after: [
          'Aplikacije koje prazne RAM samo bacaju predmemoriju koju macOS odmah ponovno učita. MacDiskCleaner pokazuje uzrok, a vi odlučujete što zatvoriti.',
        ],
      },
      {
        h: 'Oslobodite RAM na MacBooku bez aplikacije',
        p: ['Ovi koraci rade na svakom Macu:'],
        list: [
          'Zatvorite aplikacije koje ne koristite, počevši od najveće u Praćenju aktivnosti',
          'Zatvorite nepotrebne kartice preglednika, osobito video i web-aplikacije',
          'Ponovno pokrenite aplikacije otvorene danima',
          'Uklonite nepotrebne stavke za prijavu u Postavke sustava → Općenito → Stavke za prijavu',
          'Povremeno ponovno pokrenite Mac da se sve isprazni',
        ],
      },
      {
        h: 'Memorija i pohrana rade zajedno',
        p: [
          'Kad memorije ponestane, macOS koristi pokretački disk kao swap. Ako je disk gotovo pun, to postaje sporo i cijeli Mac zapinje. Držite slobodnim barem 10–15% diska; čišćenje pohrane MacDiskCleanera pronalazi predmemorije, duplikate i velike datoteke da napravi mjesta.',
        ],
      },
      {
        h: 'Kad MacBook stvarno treba više memorije',
        p: [
          'Ako je pritisak na memoriju svaki dan žut ili crven samo uz vaše uobičajene aplikacije, Mac nema dovoljno RAM-a za vaš posao. Zatvaranje aplikacija pomaže nakratko, ali za zahtjevan video, dizajn ili razvoj trajno rješenje je MacBook sa 16 GB ili više.',
        ],
      },
    ],
    ctaTitle: 'Pogledajte koja aplikacija usporava MacBook',
    ctaText: 'Besplatno preuzimanje. Nadzor memorije, widget u traci izbornika i upozorenje o maloj memoriji su besplatni.',
  },
}
