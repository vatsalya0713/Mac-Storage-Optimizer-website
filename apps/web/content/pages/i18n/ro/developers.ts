import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: 'Curățare Mac pentru dezvoltatori: Xcode, node_modules, cache',
  metaDescription: 'Curăță în siguranță Xcode DerivedData, node_modules, CocoaPods, Cargo, Gradle și cache-ul pachetelor pe Mac. Recunoaște proiectele și nu atinge codul sursă sau .git.',
  breadcrumb: 'Pentru dezvoltatori',
  h1: 'Ia-ți discul înapoi',
  h1Accent: 'de la resturile de build.',
  lead: 'Xcode, Node, Gradle și celelalte umplu pe tăcute Mac-ul cu gigaocteți de fișiere care se pot regenera. Fila Developer (Dezvoltator) le găsește, îți spune care se pot reconstrui fără risc și le mută la Coș, fără să îți atingă codul sursă.',
  findsTitle: 'Ce găsește',
  findsLead: 'Șapte seturi de instrumente, cu toate fișierele pe care uneltele tale le refac singure.',
  colTool: 'Set de instrumente',
  colItems: 'Ce se curăță',
  colRestore: 'Cum revine',
  targets: [
    {
      tool: 'Xcode',
      items: 'DerivedData, Archives, iOS/watchOS DeviceSupport, cache de simulator',
      restore: 'Refăcute la următorul build sau la conectarea unui dispozitiv',
    },
    {
      tool: 'JavaScript / Node',
      items: 'node_modules, cache-ul de build .next, cache npm, Yarn și pnpm',
      restore: 'npm install, yarn sau pnpm install',
    },
    {
      tool: 'Swift',
      items: 'Dosare .build, cache Swift Package Manager, CocoaPods Pods și cache',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'Dosarele target din Cargo și cache-ul registrului', restore: 'cargo build' },
    {
      tool: 'Python',
      items: 'Medii virtuale (.venv, venv) și cache-ul pip',
      restore: 'Se refac cu python -m venv și reinstalarea dependențelor',
    },
    {
      tool: 'Java / Gradle / Android',
      items: 'Rezultatele de build Gradle și cache-ul Gradle',
      restore: 'Următorul build Gradle',
    },
    {
      tool: 'Homebrew și Go',
      items: 'Descărcări Homebrew și cache-ul de build Go',
      restore: 'Se descarcă din nou la nevoie',
    },
  ],
  safetyTitle: 'Construit ca să-ți protejeze munca',
  safety: [
    {
      title: 'Înțelege proiectele, nu ghicește căi',
      text: 'Un dosar node_modules, target sau build apare în listă doar dacă manifestul lui (package.json, Cargo.toml, Podfile, build.gradle…) se află chiar lângă el. Codul sursă și dosarele .git nu sunt luate niciodată în calcul.',
    },
    {
      title: '„Safe to rebuild” (Se poate reconstrui) și „Review first” (Verifică întâi)',
      text: 'Orice proiect la care ai lucrat în ultimele două săptămâni, arhivele Xcode pe care poate le-ai publicat și DerivedData cât timp Xcode e deschis sunt marcate Review first și rămân neselectate.',
    },
    {
      title: 'Întotdeauna întâi la Coș',
      text: 'Totul este mutat la Coș, nu șters definitiv, deci poți pune la loc. Restul îl regenerează automat uneltele tale.',
    },
    {
      title: 'Rapid și local',
      text: 'Scanarea rulează în întregime pe Mac-ul tău. Niciun nume de fișier și nicio cale nu sunt încărcate undeva.',
    },
  ],
  safetyLink: 'Cum îți protejează MacDiskCleaner fișierele',
  guidesTitle: 'Ghiduri de curățare pentru dezvoltatori',
  pricingTitle: 'Scanare gratuită, preț corect',
  pricingPoints: [
    'Scanezi tot, mereu gratuit',
    'Curățarea pentru dezvoltatori este în Pro: $12.99 o singură dată, fără abonament',
    'Orice element eliminat trece întâi prin Coș',
    'Aplicație universală: Apple Silicon și Intel',
  ],
  faq: [
    {
      q: 'Este sigur să șterg node_modules?',
      a: 'Da. node_modules este refăcut complet de npm, Yarn sau pnpm din fișierul lock. MacDiskCleaner îl afișează doar când are un package.json alături, marchează proiectele folosite recent cu Review first și îl mută la Coș ca să îl poți recupera.',
    },
    {
      q: 'Pot șterge Xcode DerivedData?',
      a: 'Da. DerivedData conține produse de build și indexuri pe care Xcode le recreează; primul build după aceea este mai lent. Închide întâi Xcode. MacDiskCleaner te avertizează dacă rulează.',
    },
    {
      q: 'Ar trebui să șterg Archives din Xcode?',
      a: 'Doar pe cele de care nu mai ai nevoie. Arhivele îți trebuie ca să interpretezi rapoartele de blocare pentru versiunile publicate, de aceea MacDiskCleaner le marchează Review first și nu le preselectează niciodată.',
    },
    {
      q: 'Curăță Docker?',
      a: 'Arată cât spațiu ocupă imaginile, containerele și cache-ul de build Docker (doar citire) și comanda cu care îl recuperezi. Nu șterge niciodată singur date Docker, pentru că asta trebuie făcut prin Docker.',
    },
    {
      q: 'Îmi va atinge codul sursă sau istoricul git?',
      a: 'Nu. Vizează doar dosare de dependențe, rezultate de build și cache-uri de unelte, fiecare verificat după manifestul de lângă el. Dosarele .git și fișierele sursă nu sunt luate niciodată în calcul.',
    },
    {
      q: 'Fila Developer este gratuită?',
      a: 'Scanarea este mereu gratuită, deci poți vedea fiecare dosar de cache și de build cu dimensiunea lui. Eliminarea fișierelor de dezvoltare face parte din Pro ($12.99 o singură dată, fără abonament).',
    },
  ],
}
