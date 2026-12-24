import type { ToolCopy } from '@/content/pages/tools/types'

export const macMemoryCleanerCopy: ToolCopy = {
  metaTitle: 'Čišćenje memorije Maca i MacBooka, besplatno: šta troši RAM',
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
  h1Accent: 'koje pokazuje šta troši RAM.',
  lead: 'MacDiskCleaner prikazuje pritisak na memoriju onako kako ga meri macOS, ređa aplikacije koje troše najviše memorije i upozorava vas pre nego što Mac počne da puzi. Zatvorite pravu aplikaciju jednim klikom iz trake menija i održavajte dovoljno prostora na disku za swap.',
  heroPoints: ['Besplatno preuzimanje', 'Pritisak na memoriju uživo', 'Upozorenja o maloj memoriji', 'Bez pretplate'],
  imageAlt: 'MacDiskCleaner prikazuje zauzetu memoriju, pritisak na memoriju i aplikacije koje troše najviše RAM-a na Macu',
  whatIsTitle: 'Šta radi čišćenje memorije na Macu?',
  whatIsText: 'macOS namerno koristi slobodan RAM za keš fajlova i brze aplikacije, pa je Mac s malo „slobodne” memorije normalan. Mac usporava pritisak na memoriju: kad aplikacije traže više RAM-a nego što ga ima, macOS sažima memoriju i prebacuje je na disk. Dobar alat pokazuje taj pritisak, imenuje aplikaciju koja ga pravi i omogućava vam da je zatvorite. Aplikacije koje „prazne” RAM samo bacaju keš koji macOS odmah ponovo učita.',
  featuresTitle: 'Sve što treba da memorija ostane pod kontrolom',
  featuresLead: 'Brojke uživo, aplikacije iza njih i upozorenje na vreme.',
  features: [
    {
      title: 'Pritisak na memoriju, uživo',
      text: 'Zauzeta, sažeta i na disk prebačena memorija, s istim zelenim, žutim i crvenim nivoima kao u aplikaciji Activity Monitor.',
    },
    {
      title: 'Aplikacije koje troše najviše RAM-a',
      text: 'Pogledajte koje aplikacije i pomoćni procesi trenutno drže najviše memorije, već poređano.',
    },
    {
      title: 'Upozorenje o maloj memoriji',
      text: 'Kratko obaveštenje kad memorije ponestaje, da zatvorite nešto pre nego što se Mac zamrzne.',
    },
    {
      title: 'Vidžet u traci menija',
      text: 'Memorija, procesor, baterija i mreža na jedan klik, a po želji i procenat memorije pored ikone.',
    },
    {
      title: 'Zatvaranje zahtevnih aplikacija jednim klikom',
      text: 'Zatvorite aplikaciju koja troši najviše memorije direktno iz panela u traci menija.',
      pro: true,
    },
    {
      title: 'Slobodan prostor na disku za swap',
      text: 'macOS-u treba slobodan prostor na disku za swap memoriju. Čistite nepotrebne fajlove, duplikate i velike fajlove da ga uvek ima.',
    },
  ],
  stepsTitle: 'Oslobodite memoriju Maca u tri koraka',
  steps: [
    {
      title: 'Pogledajte',
      text: 'Otvorite praćenje ili kliknite na ikonu u traci menija da vidite pritisak na memoriju i aplikacije koje najviše troše.',
    },
    {
      title: 'Zatvorite',
      text: 'Zatvorite aplikaciju ili kartice pregledača koje drže najviše memorije. Ako imate nesačuvan rad, prvo ćete dobiti pitanje.',
    },
    {
      title: 'Napravite mesta',
      text: 'Ako je swap velik, a disk skoro pun, oslobodite prostor da macOS može da ga koristi bez usporavanja.',
    },
  ],
  compareTitle: 'MacDiskCleaner i druge aplikacije za memoriju Maca',
  compareLead: 'Pošten pogled na aplikacije koje ljudi najčešće porede.',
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
    { label: 'Pritisak na memoriju uživo', values: [true, true, false, false] },
    { label: 'Aplikacije koje troše najviše memorije', values: [true, true, false, false] },
    { label: 'Upozorenja o maloj memoriji', values: [true, true, false, false] },
    { label: 'Oslobađa prostor na disku za swap', values: [true, true, 'Delimično', true] },
    { label: 'Bez pretplate', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Postoji li besplatno čišćenje memorije za Mac?',
      a: 'Da. MacDiskCleaner se besplatno preuzima, a praćenje memorije uživo, vidžet u traci menija i upozorenja o maloj memoriji su besplatni. Pro za $12.99 jednokratno dodaje zatvaranje zahtevnih aplikacija iz trake menija, punu istoriju i neograničeno čišćenje.',
    },
    {
      q: 'Kako da oslobodim RAM na Macu?',
      a: 'Zatvorite aplikacije koje troše najviše memorije (često je to pregledač s mnogo kartica), ponovo pokrenite one otvorene danima i uklonite nepotrebne stavke za prijavu. Ako je pritisak na memoriju visok svaki dan, možda Macu jednostavno treba više RAM-a za vaš posao.',
    },
    {
      q: 'Da li aplikacije za čišćenje RAM-a na Macu rade?',
      a: 'Ne onako kako obećavaju. „Pražnjenje” RAM-a briše keš koji macOS za nekoliko minuta opet napuni i može malo da uspori Mac. Pomaže da vidite koja aplikacija pravi pritisak na memoriju i da je zatvorite.',
    },
    {
      q: 'Zašto Mac kaže da je ostalo malo slobodne memorije?',
      a: 'macOS namerno drži RAM punim keširanih fajlova, jer je neiskorišćena memorija bačena. Radije gledajte pritisak na memoriju: zeleno je u redu, žuto znači da sistem naporno radi, a crveno da aplikacije traže više nego što ima.',
    },
    {
      q: 'Može li malo prostora na disku da uspori Mac?',
      a: 'Da. Kad memorije ponestane, macOS koristi disk za pokretanje kao swap. Uz malo slobodnog prostora sve se usporava. Držite slobodnim bar 10–15% diska.',
    },
    {
      q: 'Da li je bezbedno preuzeti MacDiskCleaner?',
      a: 'Da. Apple ju je potpisao i overio, radi samo na vašem Macu i sve što čisti premešta u korpu, odakle možete da vratite.',
    },
    {
      q: 'Koje je najbolje čišćenje memorije za MacBook?',
      a: 'Ono koje pokazuje pritisak na memoriju i aplikacije koje najviše troše, umesto da prazni RAM. MacDiskCleaner to radi besplatno u vidžetu trake menija i upozorava vas kad memorije ponestaje. Pro za $12.99 jednokratno dodaje zatvaranje zahtevnih aplikacija iz trake menija i dužu istoriju.',
    },
    {
      q: 'Da li MacBook Airu s 8 GB treba čišćenje memorije?',
      a: 'Dobro će mu doći praćenje memorije. Uz 8 GB pregledač i nekoliko aplikacija za razgovor mogu da napune memoriju, pa vam pritisak na memoriju i aplikacija koja najviše troši pomažu da odlučite šta da zatvorite pre nego što se Mac uspori.',
    },
  ],
  related: [
    { href: '/blog/macbook-memory-cleaner', label: 'Čišćenje memorije MacBooka: vodič korak po korak' },
    { href: '/mac-storage-cleaner', label: 'Čišćenje prostora na Macu' },
    { href: '/mac-system-monitor', label: 'Praćenje sistema na Macu' },
    { href: '/blog/how-to-free-up-memory-on-mac', label: 'Kako osloboditi memoriju na Macu' },
    { href: '/blog/mac-memory-pressure-explained', label: 'Pritisak na memoriju na Macu: objašnjenje' },
    { href: '/blog/best-mac-memory-cleaner-free', label: 'Najbolji besplatni alati za memoriju Maca' },
    {
      href: '/blog/run-out-of-application-memory-mac',
      label: '„Your system has run out of application memory” (nema više memorije za aplikacije)',
    },
    { href: '/blog/speed-up-mac', label: 'Kako ubrzati spor Mac' },
  ],
  ctaTitle: 'Pogledajte šta stvarno troši memoriju Maca',
  ctaText: 'Besplatno preuzmite, kliknite na ikonu u traci menija i pronađite aplikaciju koja vas usporava. Bez naloga.',
  stats: [
    { value: 'Besplatno', label: 'praćenje memorije i upozorenja' },
    { value: 'Uživo', label: 'pritisak na memoriju, kao u Activity Monitoru' },
    { value: '$12.99', label: 'Pro uz jedno plaćanje, bez pretplate' },
    { value: 'M1+ i Intel', label: 'macOS 12 i noviji' },
  ],
  highlights: {
    title: 'Šta troši memoriju na MacBooku',
    lead: 'Uobičajene količine koje viđamo. Praćenje pokazuje stvarne brojke vašeg Maca, uživo.',
    items: [
      {
        title: 'Kartice pregledača',
        size: 'Često 2–8 GB',
        text: 'Svaka kartica radi kao mala aplikacija. Video, veb aplikacije i desetine otvorenih kartica brzo se saberu.',
      },
      {
        title: 'Aplikacije za razgovor i sastanke',
        size: 'Često 0,5–2 GB svaka',
        text: 'Slack, Teams, Discord i Zoom su otvoreni ceo dan i s vremenom rastu.',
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
        text: 'Programi za ažuriranje, sinhronizaciju i stavke za prijavu koji se pokreću s Macom i nikad se ne zatvaraju.',
      },
      {
        title: 'Aplikacija koja stalno raste',
        size: 'Različito',
        text: 'Aplikacija otvorena danima koja troši sve više memorije. Obično pomogne ponovno pokretanje.',
      },
    ],
  },
  guide: {
    title: 'Vodič za memoriju MacBooka: kako pravilno osloboditi RAM',
    lead: 'Čišćenje memorije MacBooka ne znači povećati brojku „slobodnog RAM-a”. Znači pronaći aplikaciju koja pravi pritisak na memoriju i dati macOS-u prostora za rad.',
    sections: [
      {
        h: 'Zašto MacBooku ponestaje memorije',
        p: [
          'MacBook sa Apple siliconom koristi zajedničku memoriju: isti RAM služi aplikacijama i grafici. Mnogi modeli MacBook Air i MacBook Pro imaju 8 GB, a noviji kreću od 16 GB. Pregledači, aplikacije za razgovor i kreativni programi sami mogu da potroše većinu.',
          'Na tim MacBook računarima RAM ne može da se doda naknadno, pa je praćenje potrošnje praktičan način da MacBook ostane brz.',
        ],
      },
      {
        h: 'Gledajte pritisak na memoriju, a ne slobodnu memoriju',
        p: [
          'macOS namerno puni slobodan RAM kešom, pa je „skoro da nema slobodne memorije” normalno. Istinu govori pritisak na memoriju: zeleno je u redu, žuto znači da macOS sažima memoriju, a crveno da aplikacije traže više nego što ima i Mac koristi disk.',
        ],
      },
      {
        h: 'Šta radi dobar alat za memoriju MacBooka',
        p: ['Treba da objasni memoriju, a ne da je skriva:'],
        list: [
          'Prikaže pritisak na memoriju, swap i sažetu memoriju uživo',
          'Navede aplikacije koje trenutno troše najviše memorije',
          'Upozori vas kad memorije ponestaje',
          'Omogući bezbedno zatvaranje zahtevne aplikacije uz podsetnik da prvo sačuvate rad',
          'Nikad ne tvrdi da „ubrzava” pražnjenjem RAM-a',
        ],
        after: [
          'Aplikacije koje prazne RAM samo bacaju keš koji macOS odmah ponovo učita. MacDiskCleaner pokazuje uzrok, a vi odlučujete šta da zatvorite.',
        ],
      },
      {
        h: 'Oslobodite RAM na MacBooku bez aplikacije',
        p: ['Ovi koraci rade na svakom Macu:'],
        list: [
          'Zatvorite aplikacije koje ne koristite, počevši od najveće u Activity Monitoru',
          'Zatvorite nepotrebne kartice pregledača, naročito video i veb aplikacije',
          'Ponovo pokrenite aplikacije otvorene danima',
          'Uklonite nepotrebne stavke za prijavu u System Settings → General → Login Items',
          'Povremeno ponovo pokrenite Mac da se sve isprazni',
        ],
      },
      {
        h: 'Memorija i disk rade zajedno',
        p: [
          'Kad memorije ponestane, macOS koristi disk za pokretanje kao swap. Ako je disk skoro pun, to postaje sporo i ceo Mac zapinje. Držite slobodnim bar 10–15% diska; čišćenje u MacDiskCleaneru pronalazi keš, duplikate i velike fajlove da napravi mesta.',
        ],
      },
      {
        h: 'Kad MacBooku stvarno treba više memorije',
        p: [
          'Ako je pritisak na memoriju svaki dan žut ili crven samo uz vaše uobičajene aplikacije, Mac nema dovoljno RAM-a za vaš posao. Zatvaranje aplikacija pomaže nakratko, ali za zahtevan video, dizajn ili razvoj trajno rešenje je MacBook sa 16 GB ili više.',
        ],
      },
    ],
    ctaTitle: 'Pogledajte koja aplikacija usporava MacBook',
    ctaText: 'Besplatno preuzimanje. Praćenje memorije, vidžet u traci menija i upozorenje o maloj memoriji su besplatni.',
  },
}
