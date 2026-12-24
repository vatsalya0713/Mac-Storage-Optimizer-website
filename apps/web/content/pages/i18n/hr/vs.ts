import type { ComparisonCopy } from '@/content/pages/vs'

export const vsCleanMyMac: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner i CleanMyMac (2026.): $12.99 jednom ili pretplata',
  metaDescription: 'MacDiskCleaner i CleanMyMac, uz OnyX za usporedbu: pretplata ili jednokratna cijena, besplatne verzije, značajke, zaštita od zlonamjernog softvera i sigurnost.',
  breadcrumb: 'vs. CleanMyMac',
  h1: 'MacDiskCleaner i CleanMyMac',
  lead: 'Dvije popularne aplikacije za čišćenje Maca s vrlo različitim cijenama: godišnja pretplata ili $12.99 jednokratno, uz besplatni OnyX za usporedbu. Evo poštene usporedbe da odaberete pravu.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX'],
  rows: [
    {
      label: 'Cijena',
      values: [
        'Besplatna verzija + Pro za $12.99 jednokratno',
        'Pretplata (od oko $39.95 godišnje) ili skuplja jednokratna licenca',
        'Besplatno',
      ],
    },
    {
      label: 'Besplatna mogućnost',
      values: [
        'Besplatno zauvijek: potpuno skeniranje + 2 GB čišćenja',
        'Probno razdoblje od 7 dana, zatim plaćeni plan',
        'Potpuno besplatno',
      ],
    },
    { label: 'Čišćenje nepotrebnih datoteka i predmemorije', values: [true, true, true] },
    { label: 'Pronalazač duplikata datoteka', values: [true, true, false] },
    { label: 'Pronalazač velikih i starih datoteka', values: [true, true, false] },
    { label: 'Deinstalacija aplikacija (uklanja ostatke)', values: ['Pro', true, false] },
    { label: 'Čišćenje za programere (Xcode, node_modules…)', values: [true, 'Djelomično', false] },
    { label: 'Skeniranje zlonamjernog softvera', values: [false, true, false] },
    { label: 'Napredne skripte za održavanje sustava', values: [false, 'Neke', true] },
    { label: 'Vođeno sučelje prilagođeno početnicima', values: [true, true, false] },
    { label: 'Datoteke najprije premješta u Smeće', values: [true, true, 'Ovisi o zadatku'] },
  ],
  tableNote: 'Cijene konkurencije su okvirne i razlikuju se po regiji i akcijama. Trenutačnu cijenu provjerite na webu svakog proizvođača.',
  differencesTitle: 'Glavne razlike',
  differences: [
    {
      title: 'Model cijene',
      text: 'CleanMyMac se uglavnom prodaje kao godišnja pretplata; jednokratna licenca pokriva samo trenutačnu glavnu inačicu. OnyX je besplatan. MacDiskCleaner ima besplatnu verziju koja ne istječe i jednu nadogradnju Pro za $12.99, s doživotnim ažuriranjima.',
    },
    {
      title: 'Opseg',
      text: 'CleanMyMac je najširi paket: čišćenje, skeniranje zlonamjernog softvera, alati za performanse i ažuriranje aplikacija. MacDiskCleaner je usmjeren na pohranu: nepotrebne datoteke, duplikate, velike i stare datoteke, razvojne predmemorije, deinstalaciju i privatnost. OnyX je alat za održavanje za iskusne korisnike.',
    },
    {
      title: 'Jednostavnost',
      text: 'CleanMyMac i MacDiskCleaner vode vas i pokazuju što je svaka stavka prije uklanjanja. OnyX nudi moćne sistemske operacije uz malo objašnjenja, pa odgovara onima koji već znaju što rade.',
    },
  ],
  verdictTitle: 'Što odabrati?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Dobar izbor ako želite aplikaciju za pohranu bez pretplate: besplatnu verziju koju stvarno možete koristiti, a zatim $12.99 jednokratno.',
    },
    {
      name: 'CleanMyMac',
      text: 'Dobar izbor ako želite najširi skup značajki, uključujući skeniranje zlonamjernog softvera, i ne smeta vam godišnja naknada.',
    },
    {
      name: 'OnyX',
      text: 'Dobar izbor za tehničke korisnike koji žele besplatne ručne alate za održavanje i ne trebaju pronalaženje duplikata i velikih datoteka.',
    },
  ],
  faq: [
    {
      q: 'Je li CleanMyMac bolji od OnyX-a?',
      a: 'Rade različite stvari. CleanMyMac je plaćena vođena aplikacija koja radi sve i skenira zlonamjerni softver; OnyX je besplatan alat za održavanje za napredne korisnike. Ako vam uglavnom treba prostor na disku, za to je dovoljna usmjerena aplikacija poput MacDiskCleanera za $12.99 jednokratno.',
    },
    {
      q: 'Postoji li besplatna alternativa za CleanMyMac?',
      a: 'Da. OnyX je potpuno besplatan, ali tehnički. MacDiskCleaner ima besplatnu verziju bez vremenskog ograničenja: skenirate sve i čistite do 2 GB, a ako trebate više, nadogradite jednom za $12.99.',
    },
    {
      q: 'Je li CleanMyMac pretplata?',
      a: 'Uglavnom da. MacPaw prodaje CleanMyMac kao godišnju pretplatu, a nudi i jednokratnu licencu s ažuriranjima samo za trenutačnu glavnu inačicu.',
    },
    {
      q: 'Mogu li koristiti MacDiskCleaner i OnyX zajedno?',
      a: 'Da. Mnogi koriste OnyX za povremeno održavanje, a MacDiskCleaner za pronalaženje i sigurno uklanjanje datoteka koje stvarno zauzimaju prostor.',
    },
  ],
  ctaTitle: 'Isprobajte MacDiskCleaner prije odluke',
  ctaText: 'Besplatno preuzimanje, bez računa. Točno vidite što pronalazi na vašem Macu.',
  related: [
    { href: '/vs/onyx', label: 'MacDiskCleaner i OnyX detaljno' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner i DaisyDisk' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Najbolje besplatne aplikacije za čišćenje Maca' },
  ],
}

export const vsDaisyDisk: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner i DaisyDisk (2026.): karta diska ili čišćenje',
  metaDescription: 'DaisyDisk ($9.99) crta kartu diska, a brišete sami; MacDiskCleaner za vas pronalazi nepotrebne datoteke, duplikate i velike datoteke i ima besplatnu verziju.',
  breadcrumb: 'vs. DaisyDisk',
  h1: 'MacDiskCleaner i DaisyDisk',
  lead: 'DaisyDisk crta lijepu kartu diska, a vi odlučujete što brisati. MacDiskCleaner za vas traži nepotrebne datoteke, duplikate i velike datoteke i ima stvarno besplatnu verziju.',
  columns: ['MacDiskCleaner', 'DaisyDisk'],
  rows: [
    { label: 'Cijena', values: ['Besplatna verzija + Pro za $12.99 jednokratno', '$9.99 jednokratno'] },
    {
      label: 'Besplatna mogućnost',
      values: ['Skeniranje svega + čišćenje do 2 GB', 'Probna verzija skenira, ali ne briše'],
    },
    { label: 'Interaktivna vizualna karta diska', values: [false, true] },
    { label: 'Pregled mapa po veličini', values: ['Space Lens', true] },
    { label: 'Čišćenje nepotrebnih datoteka i predmemorije', values: [true, false] },
    { label: 'Pronalazač duplikata datoteka', values: [true, false] },
    { label: 'Pronalazač velikih i starih datoteka', values: [true, 'Ručno, preko karte'] },
    { label: 'Deinstalacija aplikacija (uklanja ostatke)', values: ['Pro', false] },
    { label: 'Čišćenje za programere (Xcode, node_modules…)', values: [true, false] },
    { label: 'Pregled datoteka prije brisanja', values: [true, true] },
  ],
  tableNote: 'Cijena DaisyDiska je s weba razvojnog programera; jedna licenca pokriva do pet osobnih Mac računala.',
  differencesTitle: 'Glavne razlike',
  differences: [
    {
      title: 'Istraživanje ili pronalaženje',
      text: 'DaisyDisk najbolje pokazuje kamo je otišao prostor: kružna karta vas vodi u svaku mapu. MacDiskCleaner umjesto toga traži određene vrste otpada (duplikate, predmemorije, stara preuzimanja, razvojne podatke) i prikazuje ih u popisima.',
    },
    {
      title: 'Čišćenje',
      text: 'U DaisyDisku sami skupljate stavke i brišete ih. MacDiskCleaner predlaže što je sigurno, rizično označava s Review first (Najprije provjerite) i sve premješta u Smeće.',
    },
    {
      title: 'Besplatno korištenje',
      text: 'Probna verzija DaisyDiska skenira, ali ne briše. Besplatna verzija MacDiskCleanera skenira sve i čisti do ukupno 2 GB, bez vremenskog ograničenja.',
    },
  ],
  deepDive: {
    title: 'DaisyDisk i MacDiskCleaner u praksi',
    sections: [
      {
        h: 'Kako radi DaisyDisk',
        p: [
          'Odaberete disk, DaisyDisk ga skenira i crta kružnu kartu. Svaki prsten je razina mapa, a veličina isječka pokazuje zauzeti prostor, pa prevelika mapa odmah upada u oči. Klikom idete dublje, ono što ne želite povučete u područje za prikupljanje na dnu, a na kraju prikupljeno izbrišete.',
          'To je izvrstan način istraživanja. No sve odluke su vaše: DaisyDisk pokazuje da mapa ima 40 GB, ali ne i je li sigurno ukloniti njezin sadržaj.',
        ],
      },
      {
        h: 'Kako radi MacDiskCleaner',
        p: [
          'MacDiskCleaner kreće od vrsta otpada koje obično pune Mac i traži ih izravno. Duplikati se uspoređuju po sadržaju, pa pronalazi i preimenovane kopije. Velike i stare datoteke, zaboravljena preuzimanja, nepotrebne datoteke i predmemorije te razvojni podaci poput Xcode DerivedData, simulatora i node_modules imaju svaki svoj popis s veličinama i mjestima.',
          'Kad nešto uklonite, najprije ide u Smeće i možete ga vratiti iz Recently Deleted (Nedavno obrisano). Za pregled po mapama Space Lens reda mape po veličini, iako nije kružna karta.',
        ],
      },
      {
        h: 'Slabije strane',
        p: [
          'DaisyDisk ne može reći koje su dvije fotografije iste ili koja će se predmemorija sama ponovno stvoriti, pa morate znati što gledate. MacDiskCleaner nema vizualnu kartu poput DaisyDiska, a besplatno čišćenje prestaje nakon ukupno 2 GB; skeniranje ostaje besplatno.',
        ],
      },
      {
        h: 'Što je s Podacima sustava?',
        p: [
          'Obje aplikacije pokazat će puno Podataka sustava ili „skrivenog” prostora koji ne možete jednostavno otvoriti. Obično su to predmemorije, zapisnici, lokalne snimke stanja Time Machinea i datoteke podrške. Nijednom ne biste trebali naslijepo brisati sistemske mape; naš vodič o brisanju Podataka sustava objašnjava što je sigurno ukloniti i kako.',
        ],
      },
    ],
  },
  verdictTitle: 'Što odabrati?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Dobar izbor ako želite da aplikacija za vas pronađe otpad (duplikate, nepotrebne datoteke, razvojne predmemorije) i sigurno ga ukloni.',
    },
    { name: 'DaisyDisk', text: 'Dobar izbor ako volite vizualno istraživati disk i sve odlučivati ručno.' },
  ],
  faq: [
    {
      q: 'Po čemu je DaisyDisk drugačiji?',
      a: 'Snaga DaisyDiska je interaktivna kružna karta diska: vizualno istražujete mape i ručno brišete. Ne traži automatski duplikate, nepotrebne datoteke ni ostatke aplikacija.',
    },
    {
      q: 'Mogu li koristiti obje?',
      a: 'Naravno. Neki istražuju pohranu DaisyDiskom, a MacDiskCleaner koriste za automatsko otkrivanje duplikata i nepotrebnih datoteka uz sigurno uklanjanje preko Smeća.',
    },
    {
      q: 'Ima li MacDiskCleaner vizualni pregled?',
      a: 'Da: zaslon Storage (Pohrana) prikazuje zauzeće po kategorijama, a Space Lens reda mape po veličini da možete ući u njih. Nije kružna karta kao DaisyDisk.',
    },
    {
      q: 'Je li DaisyDisk besplatan?',
      a: 'DaisyDisk ima besplatnu probnu verziju koja skenira disk, ali za brisanje datoteka treba licenca od $9.99.',
    },
    {
      q: 'Pronalazi li DaisyDisk duplikate?',
      a: 'Ne. DaisyDisk pokazuje koliko zauzimaju mape i datoteke, ali ne uspoređuje njihov sadržaj. Pronalazač duplikata MacDiskCleanera uspoređuje sadržaj, pa hvata i kopije s drugim nazivima.',
    },
    {
      q: 'Što je bolje, DaisyDisk ili MacDiskCleaner?',
      a: 'Ovisi kako volite raditi. Ako želite vizualno istraživati disk i sve sami odlučiti, DaisyDisk je izvrstan. Ako želite da aplikacija za vas pronađe duplikate, nepotrebne datoteke, stara preuzimanja i razvojne podatke, bolje odgovara MacDiskCleaner, a možete ga isprobati besplatno.',
    },
  ],
  ctaTitle: 'Neka MacDiskCleaner pronađe otpad',
  ctaText: 'Besplatno preuzimanje: duplikati, nepotrebne i velike datoteke u jednom skeniranju.',
  related: [
    { href: '/blog/find-delete-large-files-mac', label: 'Kako pronaći velike datoteke na Macu' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Najbolje aplikacije za čišćenje pohrane Maca' },
    { href: '/clear-system-data-mac', label: 'Kako izbrisati Podatke sustava na Macu' },
  ],
}

export const vsOnyx: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner i OnyX (2026.): koja besplatna aplikacija je za vas?',
  metaDescription: 'OnyX i MacDiskCleaner: besplatan alat za održavanje za napredne ili vođeno čišćenje s pronalaženjem duplikata i velikih datoteka i besplatnom verzijom.',
  breadcrumb: 'vs. OnyX',
  h1: 'MacDiskCleaner i OnyX',
  lead: 'OnyX je moćan besplatan alat za održavanje za tehničke korisnike. MacDiskCleaner vodi početnike i pronalazi duplikate i velike datoteke koje OnyX ne traži.',
  columns: ['MacDiskCleaner', 'OnyX'],
  rows: [
    { label: 'Cijena', values: ['Besplatna verzija + Pro za $12.99 jednokratno', 'Besplatno'] },
    { label: 'Čišćenje nepotrebnih datoteka i predmemorije', values: [true, true] },
    { label: 'Pronalazač duplikata datoteka', values: [true, false] },
    { label: 'Pronalazač velikih i starih datoteka', values: [true, false] },
    { label: 'Pregled mapa po veličini', values: ['Space Lens', false] },
    { label: 'Deinstalacija aplikacija (uklanja ostatke)', values: ['Pro', false] },
    { label: 'Čišćenje za programere (Xcode, node_modules…)', values: [true, false] },
    { label: 'Upravitelj stavki pokretanja', values: ['Pro', false] },
    { label: 'Skripte za održavanje, obnova Spotlighta i Launch Servicesa', values: [false, true] },
    { label: 'Skrivene postavke macOS-a', values: [false, true] },
    { label: 'Jedna inačica za svaki noviji macOS', values: [true, 'Zasebna inačica za svaki macOS'] },
    { label: 'Unaprijed pokazuje što će ukloniti', values: [true, 'Djelomično'] },
  ],
  tableNote: 'OnyX razvija Titanium Software i objavljuje zasebnu inačicu za svaki glavni macOS.',
  differencesTitle: 'Glavne razlike',
  differences: [
    {
      title: 'Namjena',
      text: 'OnyX je alat za održavanje: pokreće skripte, obnavlja baze i indekse, čisti predmemorije i otkriva skrivene postavke. MacDiskCleaner odgovara na pitanje „što mi zauzima prostor?” i sigurno ga oslobađa.',
    },
    {
      title: 'Pronalaženje prostora',
      text: 'MacDiskCleaner traži duplikate, velike i stare datoteke, stara preuzimanja, razvojne predmemorije i ostatke aplikacija, uz veličinu svake stavke. OnyX nema pronalazač duplikata ni velikih datoteka.',
    },
    {
      title: 'Kome odgovara',
      text: 'OnyX pretpostavlja da znate što svaka operacija radi. MacDiskCleaner objašnjava svaku stavku, rizično označava s Review first (Najprije provjerite) i sve premješta u Smeće.',
    },
  ],
  deepDive: {
    title: 'OnyX i MacDiskCleaner u praksi',
    sections: [
      {
        h: 'U čemu je OnyX dobar',
        p: [
          'OnyX je najbolji kad sam macOS zapinje. Ako Spotlight više ne pronalazi datoteke, možete mu obnoviti indeks. Ako izbornik „Otvori s” prikazuje dvostruke aplikacije, možete obnoviti bazu Launch Services. Uz to pokreće zadatke održavanja macOS-a, čisti sistemske i korisničke predmemorije i mijenja skrivene postavke Findera, Docka i slika zaslona koje nemaju prekidač u Postavkama sustava.',
          'OnyX se izrađuje za jednu inačicu macOS-a, pa preuzmite onu koja odgovara vašem sustavu. Pri prvom pokretanju nudi provjeru strukture pokretačkog diska, a neke operacije traže administratorsku lozinku ili ponovno pokretanje.',
        ],
      },
      {
        h: 'U čemu je MacDiskCleaner dobar',
        p: [
          'MacDiskCleaner odgovara na drugo pitanje: što puni disk i što mogu sigurno ukloniti? Jedno skeniranje prikazuje zauzeće po kategorijama, a Space Lens (karta diska) reda mape po veličini. Zasebni zasloni pronalaze duplikate (po sadržaju, ne samo po nazivu), velike i stare datoteke, zaboravljena preuzimanja, nepotrebne datoteke i predmemorije te razvojne podatke poput Xcode DerivedData, simulatora i mapa node_modules.',
          'Svaka stavka prikazuje veličinu i mjesto prije uklanjanja, a uklonjene datoteke najprije idu u Smeće, pa ih možete vratiti iz Recently Deleted (Nedavno obrisano) ako se predomislite.',
        ],
      },
      {
        h: 'Napomena o čišćenju predmemorije',
        p: [
          'Obje aplikacije mogu čistiti predmemorije, ali one se ponovno pune dok koristite Mac. Čišćenje nakratko oslobađa prostor i može malo usporiti prvo pokretanje aplikacija. Na većini Mac računala veći dobitak je drugdje: duplikati fotografija i videozapisa, stare instalacije i slike diska, velika preuzimanja i podaci izgradnje. Na to se MacDiskCleaner najviše usmjerava.',
        ],
      },
      {
        h: 'Možete li koristiti obje?',
        p: [
          'Da, ne smetaju jedna drugoj. Razumna rutina je koristiti MacDiskCleaner kad ponestane pohrane, a OnyX čuvati za povremeno održavanje kad se nešto u macOS-u loše ponaša. Samo nemojte istodobno čistiti predmemorije u obje aplikacije.',
        ],
      },
    ],
  },
  verdictTitle: 'Što odabrati?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Dobar izbor ako želite sigurno vratiti prostor na disku, uz vođeno skeniranje i besplatnu verziju koja ne istječe.',
    },
    {
      name: 'OnyX',
      text: 'Dobar izbor ako želite besplatno ručno održavanje i prilagodbu sustava i ne smetaju vam tehničke opcije.',
    },
  ],
  faq: [
    {
      q: 'Je li OnyX siguran?',
      a: 'OnyX je poznat besplatan alat s dugom poviješću. Siguran je kad se pravilno koristi, ali pretpostavlja da razumijete svaku operaciju; nema vođeni prikaz „ovo možete sigurno očistiti”.',
    },
    {
      q: 'Pronalazi li OnyX duplikate ili velike datoteke?',
      a: 'Ne. OnyX je usmjeren na održavanje, čišćenje predmemorije i postavke. Za duplikate i velike datoteke treba vam drugi alat, na primjer MacDiskCleaner.',
    },
    {
      q: 'Je li OnyX besplatan?',
      a: 'Da, OnyX je besplatan. Preuzimajte ga samo od razvojnog programera, Titanium Softwarea, i odaberite inačicu za svoj macOS.',
    },
    {
      q: 'Zašto platiti MacDiskCleaner Pro ako je OnyX besplatan?',
      a: 'Možda i ne morate: besplatna verzija skenira sve i čisti do 2 GB. Pro ($12.99 jednokratno) ukida granicu i dodaje vođenu deinstalaciju, čišćenje privatnosti, upravitelj pokretanja i zakazana skeniranja.',
    },
    {
      q: 'Radi li OnyX na najnovijem macOS-u?',
      a: 'OnyX objavljuje zasebnu inačicu za svaki glavni macOS, a nova može izaći neko vrijeme nakon Appleove objave. Na webu razvojnog programera provjerite koja odgovara vašem Macu. MacDiskCleaner je jedna aplikacija za macOS 12 Monterey i novije.',
    },
    {
      q: 'Mogu li koristiti OnyX i MacDiskCleaner na istom Macu?',
      a: 'Da. Ne sukobljavaju se: MacDiskCleaner pronalazi i uklanja ono što zauzima prostor, a OnyX služi za povremeno održavanje. Ne čistite predmemorije u obje istodobno.',
    },
  ],
  ctaTitle: 'Vidite ono što vam OnyX ne može pokazati',
  ctaText: 'Besplatno preuzimanje: duplikati, velike datoteke i ostaci u jednom skeniranju.',
  related: [
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Najbolje besplatne aplikacije za čišćenje Maca' },
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Kako očistiti nepotrebne datoteke na Macu' },
  ],
}
