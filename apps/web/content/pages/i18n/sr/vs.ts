import type { ComparisonCopy } from '@/content/pages/vs'

export const vsCleanMyMac: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner i CleanMyMac (2026.): $12.99 jednom ili pretplata',
  metaDescription: 'MacDiskCleaner i CleanMyMac, uz OnyX za poređenje: pretplata ili jednokratna cena, besplatne verzije, funkcije, zaštita od zlonamernog softvera i bezbednost.',
  breadcrumb: 'vs. CleanMyMac',
  h1: 'MacDiskCleaner i CleanMyMac',
  lead: 'Dve popularne aplikacije za čišćenje Maca s veoma različitim cenama: godišnja pretplata ili $12.99 jednokratno, uz besplatni OnyX za poređenje. Evo poštenog poređenja da izaberete pravu.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX'],
  rows: [
    {
      label: 'Cena',
      values: [
        'Besplatna verzija + Pro za $12.99 jednokratno',
        'Pretplata (od oko $39.95 godišnje) ili skuplja jednokratna licenca',
        'Besplatno',
      ],
    },
    {
      label: 'Besplatna mogućnost',
      values: [
        'Besplatno zauvek: potpuno skeniranje + 2 GB čišćenja',
        'Probni period od 7 dana, zatim plaćeni plan',
        'Potpuno besplatno',
      ],
    },
    { label: 'Čišćenje nepotrebnih fajlova i keša', values: [true, true, true] },
    { label: 'Pronalaženje duplikata fajlova', values: [true, true, false] },
    { label: 'Pronalaženje velikih i starih fajlova', values: [true, true, false] },
    { label: 'Deinstalacija aplikacija (uklanja ostatke)', values: ['Pro', true, false] },
    { label: 'Čišćenje za programere (Xcode, node_modules…)', values: [true, 'Delimično', false] },
    { label: 'Skeniranje zlonamernog softvera', values: [false, true, false] },
    { label: 'Napredne skripte za održavanje sistema', values: [false, 'Neke', true] },
    { label: 'Vođeni izgled prilagođen početnicima', values: [true, true, false] },
    { label: 'Fajlove prvo premešta u korpu', values: [true, true, 'Zavisi od zadatka'] },
  ],
  tableNote: 'Cene konkurencije su okvirne i razlikuju se po regionu i akcijama. Trenutnu cenu proverite na sajtu svakog proizvođača.',
  differencesTitle: 'Glavne razlike',
  differences: [
    {
      title: 'Model cene',
      text: 'CleanMyMac se uglavnom prodaje kao godišnja pretplata; jednokratna licenca pokriva samo trenutnu glavnu verziju. OnyX je besplatan. MacDiskCleaner ima besplatnu verziju koja ne ističe i jednu nadogradnju Pro za $12.99, s doživotnim ažuriranjima.',
    },
    {
      title: 'Obim',
      text: 'CleanMyMac je najširi paket: čišćenje, skeniranje zlonamernog softvera, alati za performanse i ažuriranje aplikacija. MacDiskCleaner je usmeren na prostor na disku: nepotrebne fajlove, duplikate, velike i stare fajlove, razvojni keš, deinstalaciju i privatnost. OnyX je alat za održavanje za iskusne korisnike.',
    },
    {
      title: 'Jednostavnost',
      text: 'CleanMyMac i MacDiskCleaner vas vode i pokazuju šta je svaka stavka pre uklanjanja. OnyX nudi moćne sistemske operacije uz malo objašnjenja, pa odgovara onima koji već znaju šta rade.',
    },
  ],
  verdictTitle: 'Šta izabrati?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Dobar izbor ako želite aplikaciju za prostor na disku bez pretplate: besplatnu verziju koju stvarno možete da koristite, a zatim $12.99 jednokratno.',
    },
    {
      name: 'CleanMyMac',
      text: 'Dobar izbor ako želite najširi skup funkcija, uključujući skeniranje zlonamernog softvera, i ne smeta vam godišnja naknada.',
    },
    {
      name: 'OnyX',
      text: 'Dobar izbor za tehničke korisnike koji žele besplatne ručne alate za održavanje i ne treba im pronalaženje duplikata i velikih fajlova.',
    },
  ],
  faq: [
    {
      q: 'Da li je CleanMyMac bolji od OnyX-a?',
      a: 'Rade različite stvari. CleanMyMac je plaćena vođena aplikacija koja radi sve i skenira zlonamerni softver; OnyX je besplatan alat za održavanje za napredne korisnike. Ako vam uglavnom treba prostor na disku, za to je dovoljna usmerena aplikacija poput MacDiskCleanera za $12.99 jednokratno.',
    },
    {
      q: 'Postoji li besplatna alternativa za CleanMyMac?',
      a: 'Da. OnyX je potpuno besplatan, ali tehnički. MacDiskCleaner ima besplatnu verziju bez vremenskog ograničenja: skenirate sve i čistite do 2 GB, a ako vam treba više, nadogradite jednom za $12.99.',
    },
    {
      q: 'Da li je CleanMyMac pretplata?',
      a: 'Uglavnom da. MacPaw prodaje CleanMyMac kao godišnju pretplatu, a nudi i jednokratnu licencu sa ažuriranjima samo za trenutnu glavnu verziju.',
    },
    {
      q: 'Mogu li da koristim MacDiskCleaner i OnyX zajedno?',
      a: 'Da. Mnogi koriste OnyX za povremeno održavanje, a MacDiskCleaner za pronalaženje i bezbedno uklanjanje fajlova koji stvarno zauzimaju prostor.',
    },
  ],
  ctaTitle: 'Isprobajte MacDiskCleaner pre odluke',
  ctaText: 'Besplatno preuzimanje, bez naloga. Tačno vidite šta pronalazi na vašem Macu.',
  related: [
    { href: '/vs/onyx', label: 'MacDiskCleaner i OnyX detaljno' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner i DaisyDisk' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Najbolje besplatne aplikacije za čišćenje Maca' },
  ],
}

export const vsDaisyDisk: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner i DaisyDisk (2026.): mapa diska ili čišćenje',
  metaDescription: 'DaisyDisk ($9.99) crta mapu diska, a brišete sami; MacDiskCleaner za vas pronalazi nepotrebne fajlove, duplikate i velike fajlove i ima besplatnu verziju.',
  breadcrumb: 'vs. DaisyDisk',
  h1: 'MacDiskCleaner i DaisyDisk',
  lead: 'DaisyDisk crta lepu mapu diska, a vi odlučujete šta da brišete. MacDiskCleaner za vas traži nepotrebne fajlove, duplikate i velike fajlove i ima stvarno besplatnu verziju.',
  columns: ['MacDiskCleaner', 'DaisyDisk'],
  rows: [
    { label: 'Cena', values: ['Besplatna verzija + Pro za $12.99 jednokratno', '$9.99 jednokratno'] },
    {
      label: 'Besplatna mogućnost',
      values: ['Skeniranje svega + čišćenje do 2 GB', 'Probna verzija skenira, ali ne briše'],
    },
    { label: 'Interaktivna vizuelna mapa diska', values: [false, true] },
    { label: 'Pregled foldera po veličini', values: ['Space Lens', true] },
    { label: 'Čišćenje nepotrebnih fajlova i keša', values: [true, false] },
    { label: 'Pronalaženje duplikata fajlova', values: [true, false] },
    { label: 'Pronalaženje velikih i starih fajlova', values: [true, 'Ručno, preko mape'] },
    { label: 'Deinstalacija aplikacija (uklanja ostatke)', values: ['Pro', false] },
    { label: 'Čišćenje za programere (Xcode, node_modules…)', values: [true, false] },
    { label: 'Pregled fajlova pre brisanja', values: [true, true] },
  ],
  tableNote: 'Cena DaisyDiska je sa sajta programera; jedna licenca pokriva do pet ličnih Mac računara.',
  differencesTitle: 'Glavne razlike',
  differences: [
    {
      title: 'Istraživanje ili pronalaženje',
      text: 'DaisyDisk najbolje pokazuje kuda je prostor otišao: kružna mapa vas vodi u svaki folder. MacDiskCleaner umesto toga traži određene vrste otpada (duplikate, keš, stara preuzimanja, razvojne podatke) i prikazuje ih u spiskovima.',
    },
    {
      title: 'Čišćenje',
      text: 'U DaisyDisku sami skupljate stavke i brišete ih. MacDiskCleaner predlaže šta je bezbedno, rizično označava sa Review first (prvo proverite) i sve premešta u korpu.',
    },
    {
      title: 'Besplatno korišćenje',
      text: 'Probna verzija DaisyDiska skenira, ali ne briše. Besplatna verzija MacDiskCleanera skenira sve i čisti do ukupno 2 GB, bez vremenskog ograničenja.',
    },
  ],
  deepDive: {
    title: 'DaisyDisk i MacDiskCleaner u praksi',
    sections: [
      {
        h: 'Kako radi DaisyDisk',
        p: [
          'Izaberete disk, DaisyDisk ga skenira i crta kružnu mapu. Svaki prsten je nivo foldera, a veličina isečka pokazuje zauzet prostor, pa prevelik folder odmah upada u oči. Klikom idete dublje, ono što ne želite prevučete u oblast za prikupljanje na dnu, a na kraju prikupljeno obrišete.',
          'To je odličan način istraživanja. Ali sve odluke su vaše: DaisyDisk pokazuje da folder ima 40 GB, ali ne i da li je bezbedno ukloniti njegov sadržaj.',
        ],
      },
      {
        h: 'Kako radi MacDiskCleaner',
        p: [
          'MacDiskCleaner kreće od vrsta otpada koje obično pune Mac i traži ih direktno. Duplikati se porede po sadržaju, pa pronalazi i preimenovane kopije. Veliki i stari fajlovi, zaboravljena preuzimanja, nepotrebni fajlovi i keš, kao i razvojni podaci poput Xcode DerivedData, simulatora i node_modules, imaju svaki svoj spisak s veličinama i mestima.',
          'Kad nešto uklonite, prvo ide u korpu i možete da ga vratite iz Recently Deleted (nedavno obrisano). Za pregled po folderima Space Lens ređa foldere po veličini, iako nije kružna mapa.',
        ],
      },
      {
        h: 'Slabije strane',
        p: [
          'DaisyDisk ne može da kaže koje su dve fotografije iste ili koji će se keš sam ponovo napraviti, pa morate da znate šta gledate. MacDiskCleaner nema vizuelnu mapu poput DaisyDiska, a besplatno čišćenje prestaje posle ukupno 2 GB; skeniranje ostaje besplatno.',
        ],
      },
      {
        h: 'Šta je sa System Data?',
        p: [
          'Obe aplikacije pokazaće mnogo System Data (sistemskih podataka) ili „skrivenog” prostora koji ne možete jednostavno da otvorite. Obično su to keš, logovi, lokalni snimci stanja Time Machinea i prateći fajlovi. Nijednom ne bi trebalo naslepo brisati sistemske foldere; naš vodič o brisanju System Data objašnjava šta je bezbedno ukloniti i kako.',
        ],
      },
    ],
  },
  verdictTitle: 'Šta izabrati?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Dobar izbor ako želite da aplikacija za vas pronađe otpad (duplikate, nepotrebne fajlove, razvojni keš) i bezbedno ga ukloni.',
    },
    { name: 'DaisyDisk', text: 'Dobar izbor ako volite vizuelno da istražujete disk i sve odlučujete ručno.' },
  ],
  faq: [
    {
      q: 'Po čemu je DaisyDisk drugačiji?',
      a: 'Snaga DaisyDiska je interaktivna kružna mapa diska: vizuelno istražujete foldere i ručno brišete. Ne traži automatski duplikate, nepotrebne fajlove ni ostatke aplikacija.',
    },
    {
      q: 'Mogu li da koristim obe?',
      a: 'Naravno. Neki istražuju prostor DaisyDiskom, a MacDiskCleaner koriste za automatsko otkrivanje duplikata i nepotrebnih fajlova uz bezbedno uklanjanje preko korpe.',
    },
    {
      q: 'Da li MacDiskCleaner ima vizuelni pregled?',
      a: 'Da: ekran Storage (prostor) prikazuje zauzeće po kategorijama, a Space Lens ređa foldere po veličini da možete da uđete u njih. Nije kružna mapa kao DaisyDisk.',
    },
    {
      q: 'Da li je DaisyDisk besplatan?',
      a: 'DaisyDisk ima besplatnu probnu verziju koja skenira disk, ali za brisanje fajlova treba licenca od $9.99.',
    },
    {
      q: 'Da li DaisyDisk pronalazi duplikate?',
      a: 'Ne. DaisyDisk pokazuje koliko zauzimaju folderi i fajlovi, ali ne poredi njihov sadržaj. MacDiskCleaner poredi sadržaj, pa hvata i kopije s drugim nazivima.',
    },
    {
      q: 'Šta je bolje, DaisyDisk ili MacDiskCleaner?',
      a: 'Zavisi kako volite da radite. Ako želite vizuelno da istražujete disk i sve sami odlučite, DaisyDisk je odličan. Ako želite da aplikacija za vas pronađe duplikate, nepotrebne fajlove, stara preuzimanja i razvojne podatke, bolje odgovara MacDiskCleaner, a možete da ga isprobate besplatno.',
    },
  ],
  ctaTitle: 'Neka MacDiskCleaner pronađe otpad',
  ctaText: 'Besplatno preuzimanje: duplikati, nepotrebni i veliki fajlovi u jednom skeniranju.',
  related: [
    { href: '/blog/find-delete-large-files-mac', label: 'Kako pronaći velike fajlove na Macu' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    {
      href: '/blog/best-mac-storage-cleaner-apps-2026',
      label: 'Najbolje aplikacije za čišćenje prostora na Macu',
    },
    { href: '/clear-system-data-mac', label: 'Kako obrisati System Data na Macu' },
  ],
}

export const vsOnyx: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner i OnyX (2026.): koja besplatna aplikacija je za vas?',
  metaDescription: 'OnyX i MacDiskCleaner: besplatan alat za održavanje za napredne ili vođeno čišćenje s pronalaženjem duplikata i velikih fajlova i besplatnom verzijom.',
  breadcrumb: 'vs. OnyX',
  h1: 'MacDiskCleaner i OnyX',
  lead: 'OnyX je moćan besplatan alat za održavanje za tehničke korisnike. MacDiskCleaner vodi početnike i pronalazi duplikate i velike fajlove koje OnyX ne traži.',
  columns: ['MacDiskCleaner', 'OnyX'],
  rows: [
    { label: 'Cena', values: ['Besplatna verzija + Pro za $12.99 jednokratno', 'Besplatno'] },
    { label: 'Čišćenje nepotrebnih fajlova i keša', values: [true, true] },
    { label: 'Pronalaženje duplikata fajlova', values: [true, false] },
    { label: 'Pronalaženje velikih i starih fajlova', values: [true, false] },
    { label: 'Pregled foldera po veličini', values: ['Space Lens', false] },
    { label: 'Deinstalacija aplikacija (uklanja ostatke)', values: ['Pro', false] },
    { label: 'Čišćenje za programere (Xcode, node_modules…)', values: [true, false] },
    { label: 'Upravljanje stavkama pokretanja', values: ['Pro', false] },
    { label: 'Skripte za održavanje, obnova Spotlighta i Launch Servicesa', values: [false, true] },
    { label: 'Skrivena podešavanja macOS-a', values: [false, true] },
    { label: 'Jedna verzija za svaki noviji macOS', values: [true, 'Zasebna verzija za svaki macOS'] },
    { label: 'Unapred pokazuje šta će ukloniti', values: [true, 'Delimično'] },
  ],
  tableNote: 'OnyX razvija Titanium Software i objavljuje zasebnu verziju za svaki glavni macOS.',
  differencesTitle: 'Glavne razlike',
  differences: [
    {
      title: 'Namena',
      text: 'OnyX je alat za održavanje: pokreće skripte, obnavlja baze i indekse, čisti keš i otkriva skrivena podešavanja. MacDiskCleaner odgovara na pitanje „šta mi zauzima prostor?” i bezbedno ga oslobađa.',
    },
    {
      title: 'Pronalaženje prostora',
      text: 'MacDiskCleaner traži duplikate, velike i stare fajlove, stara preuzimanja, razvojni keš i ostatke aplikacija, uz veličinu svake stavke. OnyX ne pronalazi duplikate ni velike fajlove.',
    },
    {
      title: 'Kome odgovara',
      text: 'OnyX pretpostavlja da znate šta svaka operacija radi. MacDiskCleaner objašnjava svaku stavku, rizično označava sa Review first (prvo proverite) i sve premešta u korpu.',
    },
  ],
  deepDive: {
    title: 'OnyX i MacDiskCleaner u praksi',
    sections: [
      {
        h: 'U čemu je OnyX dobar',
        p: [
          'OnyX je najbolji kad sam macOS zapinje. Ako Spotlight više ne pronalazi fajlove, možete da mu obnovite indeks. Ako meni „Open With” (otvori pomoću) prikazuje duple aplikacije, možete da obnovite bazu Launch Services. Uz to pokreće zadatke održavanja macOS-a, čisti sistemski i korisnički keš i menja skrivena podešavanja Findera, Docka i snimaka ekrana koja nemaju prekidač u System Settings.',
          'OnyX se pravi za jednu verziju macOS-a, pa preuzmite onu koja odgovara vašem sistemu. Pri prvom pokretanju nudi proveru strukture diska za pokretanje, a neke operacije traže administratorsku lozinku ili ponovno pokretanje.',
        ],
      },
      {
        h: 'U čemu je MacDiskCleaner dobar',
        p: [
          'MacDiskCleaner odgovara na drugo pitanje: šta puni disk i šta mogu bezbedno da uklonim? Jedno skeniranje prikazuje zauzeće po kategorijama, a Space Lens (mapa diska) ređa foldere po veličini. Zasebni ekrani pronalaze duplikate (po sadržaju, ne samo po nazivu), velike i stare fajlove, zaboravljena preuzimanja, nepotrebne fajlove i keš, kao i razvojne podatke poput Xcode DerivedData, simulatora i foldera node_modules.',
          'Svaka stavka prikazuje veličinu i mesto pre uklanjanja, a uklonjeni fajlovi prvo idu u korpu, pa možete da ih vratite iz Recently Deleted (nedavno obrisano) ako se predomislite.',
        ],
      },
      {
        h: 'Napomena o čišćenju keša',
        p: [
          'Obe aplikacije mogu da čiste keš, ali on se ponovo puni dok koristite Mac. Čišćenje nakratko oslobađa prostor i može malo da uspori prvo pokretanje aplikacija. Na većini Mac računara veći dobitak je drugde: duplikati fotografija i snimaka, stare instalacije i slike diska, velika preuzimanja i podaci izgradnje. Na to se MacDiskCleaner najviše usmerava.',
        ],
      },
      {
        h: 'Možete li da koristite obe?',
        p: [
          'Da, ne smetaju jedna drugoj. Razumna rutina je koristiti MacDiskCleaner kad ponestane prostora, a OnyX čuvati za povremeno održavanje kad se nešto u macOS-u loše ponaša. Samo nemojte istovremeno da čistite keš u obe aplikacije.',
        ],
      },
    ],
  },
  verdictTitle: 'Šta izabrati?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Dobar izbor ako želite bezbedno da vratite prostor na disku, uz vođeno skeniranje i besplatnu verziju koja ne ističe.',
    },
    {
      name: 'OnyX',
      text: 'Dobar izbor ako želite besplatno ručno održavanje i prilagođavanje sistema i ne smetaju vam tehničke opcije.',
    },
  ],
  faq: [
    {
      q: 'Da li je OnyX bezbedan?',
      a: 'OnyX je poznat besplatan alat s dugom istorijom. Bezbedan je kad se pravilno koristi, ali pretpostavlja da razumete svaku operaciju; nema vođeni prikaz „ovo možete bezbedno da očistite”.',
    },
    {
      q: 'Da li OnyX pronalazi duplikate ili velike fajlove?',
      a: 'Ne. OnyX je usmeren na održavanje, čišćenje keša i podešavanja. Za duplikate i velike fajlove treba vam drugi alat, na primer MacDiskCleaner.',
    },
    {
      q: 'Da li je OnyX besplatan?',
      a: 'Da, OnyX je besplatan. Preuzimajte ga samo od programera, Titanium Softwarea, i izaberite verziju za svoj macOS.',
    },
    {
      q: 'Zašto platiti MacDiskCleaner Pro ako je OnyX besplatan?',
      a: 'Možda i ne morate: besplatna verzija skenira sve i čisti do 2 GB. Pro ($12.99 jednokratno) ukida granicu i dodaje vođenu deinstalaciju, čišćenje privatnosti, upravljanje pokretanjem i zakazana skeniranja.',
    },
    {
      q: 'Da li OnyX radi na najnovijem macOS-u?',
      a: 'OnyX objavljuje zasebnu verziju za svaki glavni macOS, a nova može da izađe neko vreme posle Appleove objave. Na sajtu programera proverite koja odgovara vašem Macu. MacDiskCleaner je jedna aplikacija za macOS 12 Monterey i novije.',
    },
    {
      q: 'Mogu li da koristim OnyX i MacDiskCleaner na istom Macu?',
      a: 'Da. Ne sukobljavaju se: MacDiskCleaner pronalazi i uklanja ono što zauzima prostor, a OnyX služi za povremeno održavanje. Ne čistite keš u obe istovremeno.',
    },
  ],
  ctaTitle: 'Vidite ono što OnyX ne može da vam pokaže',
  ctaText: 'Besplatno preuzimanje: duplikati, veliki fajlovi i ostaci u jednom skeniranju.',
  related: [
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Najbolje besplatne aplikacije za čišćenje Maca' },
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Kako očistiti nepotrebne fajlove na Macu' },
  ],
}
