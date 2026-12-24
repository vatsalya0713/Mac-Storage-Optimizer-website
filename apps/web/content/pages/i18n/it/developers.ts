import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: 'Pulizia Mac per sviluppatori: Xcode DerivedData, node_modules e cache',
  metaDescription: 'Elimina in sicurezza DerivedData di Xcode, node_modules, CocoaPods, Cargo, Gradle e cache dei pacchetti sul Mac. Riconosce i progetti e non tocca mai sorgenti o .git.',
  breadcrumb: 'Per sviluppatori',
  h1: 'Riprenditi il disco',
  h1Accent: 'dai residui di build.',
  lead: 'Xcode, Node, Gradle e simili riempiono in silenzio il Mac con gigabyte di file rigenerabili. La scheda Developer (sviluppo) li trova, ti dice quali si possono ricreare senza rischi e li sposta nel Cestino, senza mai toccare il codice sorgente.',
  findsTitle: 'Che cosa trova',
  findsLead: 'Sette toolchain: tutti file che i tuoi strumenti ricreano da soli.',
  colTool: 'Toolchain',
  colItems: 'Che cosa viene pulito',
  colRestore: 'Come si ricrea',
  targets: [
    {
      tool: 'Xcode',
      items: 'DerivedData, Archives, DeviceSupport di iOS/watchOS, cache dei simulatori',
      restore: 'Ricreati alla build successiva o collegando il dispositivo',
    },
    {
      tool: 'JavaScript / Node',
      items: 'node_modules, cache di build .next, cache di npm, Yarn e pnpm',
      restore: 'npm install, yarn o pnpm install',
    },
    {
      tool: 'Swift',
      items: 'Cartelle .build, cache di Swift Package Manager, Pods e cache di CocoaPods',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'Cartelle target di Cargo e cache del registro', restore: 'cargo build' },
    {
      tool: 'Python',
      items: 'Ambienti virtuali (.venv, venv) e cache di pip',
      restore: 'Ricreali con python -m venv e reinstalla i requirements',
    },
    {
      tool: 'Java / Gradle / Android',
      items: 'Output di build e cache di Gradle',
      restore: 'La prossima build di Gradle',
    },
    {
      tool: 'Homebrew e Go',
      items: 'Download di Homebrew e cache di build di Go',
      restore: 'Riscaricati quando servono',
    },
  ],
  safetyTitle: 'Pensata per proteggere il tuo lavoro',
  safety: [
    {
      title: 'Riconosce i progetti, non indovina i percorsi',
      text: 'Una cartella node_modules, target o build compare solo se il suo manifest (package.json, Cargo.toml, Podfile, build.gradle…) si trova proprio accanto. Codice sorgente e cartelle .git non vengono mai proposti.',
    },
    {
      title: '“Safe to rebuild” (ricreabile) e “Review first” (controlla prima)',
      text: 'Tutto ciò che riguarda progetti toccati nelle ultime due settimane, archivi Xcode che potresti aver distribuito e DerivedData mentre Xcode è aperto è contrassegnato “Review first” e non selezionato.',
    },
    {
      title: 'Sempre prima nel Cestino',
      text: 'Tutto viene spostato nel Cestino, non cancellato, quindi puoi ripristinarlo. Il resto viene rigenerato dai tuoi strumenti.',
    },
    {
      title: 'Veloce e locale',
      text: 'La scansione avviene interamente sul tuo Mac. Nomi e percorsi dei file non vengono caricati da nessuna parte.',
    },
  ],
  safetyLink: 'Come MacDiskCleaner protegge i tuoi file',
  guidesTitle: 'Guide alla pulizia per sviluppatori',
  pricingTitle: 'Scansione gratuita, prezzo onesto',
  pricingPoints: [
    'Scansiona tutto, sempre gratis',
    'La pulizia dei dati di sviluppo è Pro: $12.99 una volta, senza abbonamento',
    'Ogni rimozione passa prima dal Cestino',
    'App universale: Apple Silicon e Intel',
  ],
  faq: [
    {
      q: 'È sicuro eliminare node_modules?',
      a: 'Sì. npm, Yarn o pnpm ricreano node_modules per intero dal lockfile. MacDiskCleaner lo mostra solo se accanto c’è un package.json, contrassegna i progetti recenti con “Review first” e lo sposta nel Cestino, quindi resta recuperabile.',
    },
    {
      q: 'Posso eliminare DerivedData di Xcode?',
      a: 'Sì. DerivedData contiene prodotti di build e indici che Xcode ricrea; la prima build successiva è più lenta. Chiudi prima Xcode: se è aperto, MacDiskCleaner ti avvisa.',
    },
    {
      q: 'Devo eliminare gli Archives di Xcode?',
      a: 'Solo quelli che non ti servono più. Gli Archives servono a simbolizzare i log di crash delle build distribuite, perciò MacDiskCleaner li contrassegna con “Review first” e non li seleziona mai in anticipo.',
    },
    {
      q: 'Pulisce Docker?',
      a: 'Mostra quanto spazio usano immagini, container e cache di build di Docker (sola lettura) e il comando per recuperarlo. Non elimina mai i dati di Docker, perché bisogna farlo da Docker.',
    },
    {
      q: 'Tocca il mio codice o la cronologia git?',
      a: 'No. Agisce solo su cartelle di dipendenze, output di build e cache degli strumenti, ciascuna verificata con il manifest accanto. Cartelle .git e file sorgente non vengono mai proposti.',
    },
    {
      q: 'La scheda Developer è gratuita?',
      a: 'La scansione è sempre gratuita, quindi vedi ogni cache e cartella di build con la sua dimensione. Rimuovere i file di sviluppo fa parte di Pro ($12.99 una volta, senza abbonamento).',
    },
  ],
}
