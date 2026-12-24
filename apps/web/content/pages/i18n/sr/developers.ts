import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: 'Čišćenje Maca za programere: Xcode, node_modules, keš',
  metaDescription: 'Bezbedno očistite Xcode DerivedData, node_modules, CocoaPods, Cargo, Gradle i keš paketa na Macu. Prepoznaje projekte i ne dira izvorni kod ni .git.',
  breadcrumb: 'Za programere',
  h1: 'Vratite svoj disk',
  h1Accent: 'od ostataka izgradnje.',
  lead: 'Xcode, Node, Gradle i ostali tiho pune Mac gigabajtima fajlova koji mogu ponovo da se naprave. Kartica Developer (programer) ih pronalazi, pokazuje šta je bezbedno ponovo izgraditi i premešta u korpu, a da nikad ne dira izvorni kod.',
  findsTitle: 'Šta pronalazi',
  findsLead: 'Sedam skupova alata i svi fajlovi koje vaši alati sami ponovo prave.',
  colTool: 'Skup alata',
  colItems: 'Šta se čisti',
  colRestore: 'Kako se vraća',
  targets: [
    {
      tool: 'Xcode',
      items: 'DerivedData, Archives, iOS/watchOS DeviceSupport, keš simulatora',
      restore: 'Ponovo nastaje pri sledećoj izgradnji ili povezivanju uređaja',
    },
    {
      tool: 'JavaScript / Node',
      items: 'node_modules, keš izgradnje .next, keš npm-a, Yarna i pnpm-a',
      restore: 'npm install, yarn ili pnpm install',
    },
    {
      tool: 'Swift',
      items: 'Folderi .build, keš Swift Package Managera, CocoaPods Pods i keš',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'Cargo folderi target i keš registra', restore: 'cargo build' },
    {
      tool: 'Python',
      items: 'Virtuelna okruženja (.venv, venv) i keš pipa',
      restore: 'Ponovo napravite s python -m venv i ponovo instalirajte zavisnosti',
    },
    {
      tool: 'Java / Gradle / Android',
      items: 'Rezultati Gradle izgradnje i Gradle keš',
      restore: 'Sledeća Gradle izgradnja',
    },
    {
      tool: 'Homebrew i Go',
      items: 'Homebrew preuzimanja i keš Go izgradnje',
      restore: 'Ponovo se preuzima po potrebi',
    },
  ],
  safetyTitle: 'Napravljeno da zaštiti vaš rad',
  safety: [
    {
      title: 'Razume projekte, ne pogađa putanje',
      text: 'Folder node_modules, target ili build prikazuje se samo ako je njegov manifest (package.json, Cargo.toml, Podfile, build.gradle…) odmah pored njega. Izvorni kod i folderi .git nikad se ne uzimaju u obzir.',
    },
    {
      title: '„Safe to rebuild” (može ponovo da se izgradi) i „Review first” (prvo proverite)',
      text: 'Svaki projekat na kom ste radili u poslednje dve nedelje, Xcode arhive koje ste možda objavili i DerivedData dok je Xcode otvoren nose oznaku Review first i nisu izabrani.',
    },
    {
      title: 'Uvek prvo u korpu',
      text: 'Sve se premešta u korpu, ne briše se trajno, pa možete da vratite. Ostalo vaši alati automatski ponovo prave.',
    },
    {
      title: 'Brzo i lokalno',
      text: 'Skeniranje se u potpunosti odvija na vašem Macu. Nazivi fajlova i putanje nikad se ne šalju.',
    },
  ],
  safetyLink: 'Kako MacDiskCleaner čuva vaše fajlove',
  guidesTitle: 'Vodiči za čišćenje za programere',
  pricingTitle: 'Besplatno skeniranje, poštena cena',
  pricingPoints: [
    'Skenirajte sve, uvek besplatno',
    'Čišćenje za programere je deo paketa Pro: $12.99 jednokratno, bez pretplate',
    'Svako uklanjanje ide kroz korpu',
    'Univerzalna aplikacija: Apple Silicon i Intel',
  ],
  faq: [
    {
      q: 'Da li je bezbedno obrisati node_modules?',
      a: 'Da. npm, Yarn ili pnpm u potpunosti ponovo prave node_modules iz lock fajla. MacDiskCleaner ga prikazuje samo kad je pored njega package.json, nedavno korišćene projekte označava sa Review first i premešta ga u korpu da biste mogli da ga vratite.',
    },
    {
      q: 'Mogu li da obrišem Xcode DerivedData?',
      a: 'Da. DerivedData sadrži rezultate izgradnje i indekse koje Xcode ponovo pravi; prva izgradnja posle toga je sporija. Prvo zatvorite Xcode. Ako radi, MacDiskCleaner će vas upozoriti.',
    },
    {
      q: 'Da li da obrišem Xcode Archives?',
      a: 'Samo one koje vam više ne trebaju. Arhive su potrebne za tumačenje izveštaja o padu objavljenih verzija, zato ih MacDiskCleaner označava sa Review first i nikad ih unapred ne bira.',
    },
    {
      q: 'Da li čisti Docker?',
      a: 'Pokazuje koliko prostora zauzimaju Docker slike, kontejneri i keš izgradnje (samo čitanje) i komandu kojom možete da ga oslobodite. Docker podatke nikad ne briše sam, jer to treba raditi kroz Docker.',
    },
    {
      q: 'Da li će dirati moj izvorni kod ili git istoriju?',
      a: 'Ne. Bavi se samo folderima zavisnosti, rezultatima izgradnje i kešom alata, a svaki proverava prema manifestu pored njega. Folderi .git i izvorni fajlovi nikad se ne uzimaju u obzir.',
    },
    {
      q: 'Da li je kartica Developer besplatna?',
      a: 'Skeniranje je uvek besplatno, pa vidite svaki folder keša i izgradnje s veličinom. Uklanjanje razvojnih fajlova je deo paketa Pro ($12.99 jednokratno, bez pretplate).',
    },
  ],
}
