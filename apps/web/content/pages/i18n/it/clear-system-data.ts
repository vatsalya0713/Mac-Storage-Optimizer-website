import type { ClearSystemDataCopy } from '@/content/pages/clear-system-data'

export const clearSystemDataCopy: ClearSystemDataCopy = {
  metaTitle: 'Come eliminare i Dati di sistema sul Mac in sicurezza (2026)',
  metaDescription: 'Che cosa contengono davvero i “Dati di sistema” del Mac e come ridurli senza rischi: istantanee, cache, log, backup di iPhone e Xcode, con i comandi esatti.',
  breadcrumb: 'Eliminare i Dati di sistema',
  h1: 'Riduci i “Dati di sistema” del Mac',
  h1Accent: 'in modo sicuro.',
  lead: 'Dati di sistema è spesso la voce più grande, e meno spiegata, nella vista dello spazio del Mac. Ecco che cosa contiene davvero e come ridurla senza rompere nulla.',
  quickTitle: 'Risposta rapida',
  quick: 'Non puoi eliminare i “Dati di sistema” in blocco, ma puoi ridurli: rimuovi le vecchie istantanee locali di Time Machine, svuota cache e log delle app in ~/Library, elimina i vecchi backup di iPhone e iPad, pulisci Xcode e gli altri dati di sviluppo, poi riavvia per eliminare i file di swap temporanei. Controlla il risultato in Impostazioni di Sistema → Generali → Spazio.',
  insideTitle: 'Che cosa contengono di solito i Dati di sistema',
  inside: [
    { name: 'Istantanee locali di Time Machine', where: 'Gestite da macOS; si elencano con tmutil' },
    { name: 'Cache delle app', where: '~/Library/Caches' },
    { name: 'Log e resoconti di diagnostica', where: '~/Library/Logs' },
    { name: 'Backup di iPhone e iPad', where: '~/Library/Application Support/MobileSync/Backup' },
    { name: 'Xcode, simulatori e altri dati di sviluppo', where: '~/Library/Developer' },
    { name: 'Residui di app eliminate', where: '~/Library/Application Support, ~/Library/Containers' },
    { name: 'Swap e file temporanei', where: 'Creati da macOS durante l’uso; eliminati al riavvio' },
  ],
  manualTitle: 'Passo passo: ridurre i Dati di sistema a mano',
  manualLead: 'Procedi dall’alto verso il basso: i primi passaggi di solito liberano più spazio. Chiudi le app prima di svuotarne la cache.',
  manual: [
    {
      title: '1. Guarda che cosa riporta macOS',
      text: 'Apri Impostazioni di Sistema → Generali → Spazio e attendi che la barra finisca il calcolo. Annota la dimensione dei Dati di sistema per poter confrontare il risultato.',
    },
    {
      title: '2. Rimuovi le vecchie istantanee locali di Time Machine',
      text: 'Se usi Time Machine, macOS conserva istantanee locali sul disco e le conta nei Dati di sistema. Elencale, poi elimina quelle che non servono usando la data contenuta nel nome (macOS le rimuove anche da solo quando lo spazio scarseggia).',
      code: "tmutil listlocalsnapshots /\nsudo tmutil deletelocalsnapshots 2026-10-01-120000",
    },
    {
      title: '3. Svuota le cache delle app',
      text: 'Nel Finder scegli Vai → Vai alla cartella…, inserisci ~/Library/Caches e sposta nel Cestino le cartelle delle app che usi molto (browser, Spotify, Slack, Adobe…). Le app ricreano ciò che serve.',
    },
    {
      title: '4. Elimina i vecchi log',
      text: 'Vai in ~/Library/Logs e rimuovi le vecchie cartelle di log e DiagnosticReports. Servono solo per risolvere problemi.',
    },
    {
      title: '5. Elimina i vecchi backup di iPhone e iPad',
      text: 'Collega l’iPhone o l’iPad, selezionalo nella barra laterale del Finder, fai clic su “Gestisci backup” ed elimina quelli che non ti servono più. Senza il dispositivo, apri ~/Library/Application Support/MobileSync/Backup e sposta le vecchie cartelle nel Cestino. Un backup completo può occupare decine di gigabyte.',
    },
    {
      title: '6. Pulisci i dati di Xcode e dei simulatori (sviluppatori)',
      text: 'DerivedData e i vecchi simulatori si possono rimuovere senza rischi: Xcode ricrea ciò che serve.',
      code: "rm -rf ~/Library/Developer/Xcode/DerivedData\nxcrun simctl delete unavailable",
    },
    {
      title: '7. Rimuovi i residui delle app eliminate',
      text: 'Cerca in ~/Library/Application Support e ~/Library/Containers le cartelle con il nome di app che non hai più e spostale nel Cestino.',
    },
    {
      title: '8. Svuota il Cestino e riavvia',
      text: 'Non si libera nulla finché non svuoti il Cestino. Il riavvio elimina poi swap e file temporanei. Ricontrolla Spazio: il valore dei Dati di sistema può impiegare qualche minuto ad aggiornarsi.',
    },
  ],
  avoidTitle: 'Non eliminare questi elementi',
  avoid: [
    'Tutto ciò che si trova in /System, /Library/Apple o /private: macOS li protegge per un motivo.',
    'I portachiavi (~/Library/Keychains) e le preferenze (~/Library/Preferences).',
    'I Containers delle app che usi ancora: contengono documenti e impostazioni.',
  ],
  fastTitle: 'Il modo più veloce: lascia fare a MacDiskCleaner',
  fast: [
    {
      title: 'Vedi la composizione reale',
      text: 'Una scansione elenca cache, log, dati di sviluppo e residui delle app che formano i Dati di sistema, con le dimensioni.',
    },
    {
      title: 'Scegli cosa eliminare',
      text: 'Gli elementi sicuri sono indicati; quelli da verificare sono contrassegnati “Review first” (controlla prima) e non vengono selezionati.',
    },
    {
      title: 'Pulisci in sicurezza',
      text: 'Tutto va prima nel Cestino e i percorsi di sistema protetti sono bloccati, così non perdi nulla di importante.',
    },
  ],
  guideLink: 'Perché i Dati di sistema sono così grandi (oltre 100 GB)? Leggi la spiegazione completa',
  faq: [
    {
      q: 'Che cosa sono esattamente i “Dati di sistema” sul Mac?',
      a: 'È la categoria generica di Spazio per tutto ciò che non rientra in Applicazioni, Documenti, Foto, iCloud Drive o un’altra categoria con un nome: cache, log, istantanee locali di Time Machine, backup dei dispositivi, dati di sviluppo, file di supporto delle app e file temporanei.',
    },
    {
      q: 'Posso eliminare i Dati di sistema sul Mac?',
      a: 'Non in blocco, ma puoi ridurli in sicurezza rimuovendo ciò di cui sono fatti: vecchie istantanee locali, cache, log, backup dei dispositivi, dati di sviluppo e residui delle app. Non eliminare mai i file in /System né i portachiavi.',
    },
    {
      q: 'Perché i miei Dati di sistema superano i 100 GB?',
      a: 'Di solito i colpevoli sono uno o due: istantanee locali di Time Machine non eliminate, diversi vecchi backup di iPhone o iPad, oppure i dati di Xcode e dei simulatori. Controlla prima questi tre.',
    },
    {
      q: 'Riavviare riduce i Dati di sistema?',
      a: 'Sì, un po’: il riavvio elimina lo swap e alcuni file temporanei e permette a macOS di cancellare le istantanee che non servono più. Non rimuove cache, backup o dati di sviluppo.',
    },
    {
      q: 'È sicuro eliminare ~/Library/Caches?',
      a: 'Svuotare le cartelle di cache delle singole app è sicuro: vengono ricreate da sole, anche se la prima apertura può essere più lenta. Chiudi prima l’app e sposta le cartelle nel Cestino invece di cancellarle subito.',
    },
    {
      q: 'Perché i Dati di sistema continuano a crescere?',
      a: 'Cache, log e istantanee si riformano usando il Mac. È normale: una pulizia ogni mese o due basta a tenerli sotto controllo, e MacDiskCleaner Pro può eseguire scansioni programmate.',
    },
  ],
  ctaTitle: 'Scopri che cosa c’è davvero nei tuoi Dati di sistema',
}
