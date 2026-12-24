import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: 'Čišćenje Maca za programere: Xcode, node_modules, predmemorije',
  metaDescription: 'Sigurno očistite Xcode DerivedData, node_modules, CocoaPods, Cargo, Gradle i predmemorije paketa na Macu. Prepoznaje projekte i ne dira izvorni kod ni .git.',
  breadcrumb: 'Za programere',
  h1: 'Vratite svoj disk',
  h1Accent: 'od ostataka izgradnje.',
  lead: 'Xcode, Node, Gradle i ostali tiho pune Mac gigabajtima datoteka koje se mogu ponovno stvoriti. Kartica Developer (Programer) ih pronalazi, pokazuje što je sigurno ponovno izgraditi i premješta u Smeće, a da nikad ne dira izvorni kod.',
  findsTitle: 'Što pronalazi',
  findsLead: 'Sedam skupova alata i sve datoteke koje vaši alati sami ponovno stvaraju.',
  colTool: 'Skup alata',
  colItems: 'Što se čisti',
  colRestore: 'Kako se vraća',
  targets: [
    {
      tool: 'Xcode',
      items: 'DerivedData, Archives, iOS/watchOS DeviceSupport, predmemorije simulatora',
      restore: 'Ponovno nastaje pri sljedećoj izgradnji ili spajanju uređaja',
    },
    {
      tool: 'JavaScript / Node',
      items: 'node_modules, predmemorije izgradnje .next, predmemorije npm-a, Yarna i pnpm-a',
      restore: 'npm install, yarn ili pnpm install',
    },
    {
      tool: 'Swift',
      items: 'Mape .build, predmemorije Swift Package Managera, CocoaPods Pods i predmemorija',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'Cargo mape target i predmemorija registra', restore: 'cargo build' },
    {
      tool: 'Python',
      items: 'Virtualna okruženja (.venv, venv) i predmemorija pipa',
      restore: 'Ponovno stvorite s python -m venv i ponovno instalirajte ovisnosti',
    },
    {
      tool: 'Java / Gradle / Android',
      items: 'Rezultati Gradle izgradnje i Gradle predmemorije',
      restore: 'Sljedeća Gradle izgradnja',
    },
    {
      tool: 'Homebrew i Go',
      items: 'Homebrew preuzimanja i predmemorija Go izgradnje',
      restore: 'Ponovno se preuzima po potrebi',
    },
  ],
  safetyTitle: 'Izrađeno da zaštiti vaš rad',
  safety: [
    {
      title: 'Razumije projekte, ne pogađa putanje',
      text: 'Mapa node_modules, target ili build prikazuje se samo ako je njezin manifest (package.json, Cargo.toml, Podfile, build.gradle…) odmah pokraj nje. Izvorni kod i mape .git nikad se ne razmatraju.',
    },
    {
      title: '„Safe to rebuild” (Može se ponovno izgraditi) i „Review first” (Najprije provjerite)',
      text: 'Svaki projekt na kojem ste radili u zadnja dva tjedna, Xcode arhive koje ste možda objavili i DerivedData dok je Xcode otvoren nose oznaku Review first i nisu odabrani.',
    },
    {
      title: 'Uvijek najprije u Smeće',
      text: 'Sve se premješta u Smeće, ne briše se trajno, pa možete vratiti. Ostalo vaši alati automatski ponovno stvaraju.',
    },
    {
      title: 'Brzo i lokalno',
      text: 'Skeniranje se u potpunosti odvija na vašem Macu. Nazivi datoteka i putanje nikad se ne šalju.',
    },
  ],
  safetyLink: 'Kako MacDiskCleaner čuva vaše datoteke',
  guidesTitle: 'Vodiči za čišćenje za programere',
  pricingTitle: 'Besplatno skeniranje, poštena cijena',
  pricingPoints: [
    'Skenirajte sve, uvijek besplatno',
    'Čišćenje za programere dio je paketa Pro: $12.99 jednokratno, bez pretplate',
    'Svako uklanjanje ide kroz Smeće',
    'Univerzalna aplikacija: Apple Silicon i Intel',
  ],
  faq: [
    {
      q: 'Je li sigurno izbrisati node_modules?',
      a: 'Da. npm, Yarn ili pnpm u potpunosti ponovno stvaraju node_modules iz lock datoteke. MacDiskCleaner ga prikazuje samo kad je pokraj njega package.json, nedavno korištene projekte označava s Review first i premješta ga u Smeće kako biste ga mogli vratiti.',
    },
    {
      q: 'Mogu li izbrisati Xcode DerivedData?',
      a: 'Da. DerivedData sadrži rezultate izgradnje i indekse koje Xcode ponovno stvara; prva izgradnja nakon toga je sporija. Najprije zatvorite Xcode. Ako radi, MacDiskCleaner će vas upozoriti.',
    },
    {
      q: 'Trebam li izbrisati Xcode Archives?',
      a: 'Samo one koje više ne trebate. Arhive su potrebne za tumačenje izvješća o rušenju objavljenih inačica, zato ih MacDiskCleaner označava s Review first i nikad ih unaprijed ne odabire.',
    },
    {
      q: 'Čisti li Docker?',
      a: 'Pokazuje koliko prostora zauzimaju Docker slike, spremnici i predmemorija izgradnje (samo čitanje) i naredbu kojom ga možete osloboditi. Docker podatke nikad ne briše sam, jer to treba raditi kroz Docker.',
    },
    {
      q: 'Hoće li dirati moj izvorni kod ili git povijest?',
      a: 'Ne. Bavi se samo mapama ovisnosti, rezultatima izgradnje i predmemorijama alata, a svaku provjerava prema manifestu pokraj nje. Mape .git i izvorne datoteke nikad se ne razmatraju.',
    },
    {
      q: 'Je li kartica Developer besplatna?',
      a: 'Skeniranje je uvijek besplatno, pa vidite svaku mapu predmemorije i izgradnje s veličinom. Uklanjanje razvojnih datoteka dio je paketa Pro ($12.99 jednokratno, bez pretplate).',
    },
  ],
}
