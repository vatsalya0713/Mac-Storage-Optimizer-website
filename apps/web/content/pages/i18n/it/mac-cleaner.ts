import type { MacCleanerCopy } from '@/content/pages/mac-cleaner'

export const macCleanerCopy: MacCleanerCopy = {
  metaTitle: 'App di pulizia Mac — Libera spazio in sicurezza | MacDiskCleaner',
  metaDescription: 'L’app di pulizia Mac che mostra che cosa elimina: file inutili, cache, duplicati, file grandi e residui delle app. Scansione gratis, $12.99 una volta, senza abbonamento.',
  keywords: [
    'pulizia mac',
    'app pulizia mac',
    'migliore app pulizia mac',
    'miglior programma per pulire mac',
    'programma pulizia mac',
    'pulire mac',
    'pulizia mac download',
    'pulizia mac sicura',
    'pulizia macbook',
    'eliminare file inutili mac',
  ],
  breadcrumb: 'Pulizia Mac',
  h1: 'L’app di pulizia Mac che',
  h1Accent: 'ti mostra che cosa elimina.',
  lead: 'MacDiskCleaner trova file inutili, cache, duplicati, file grandi e residui delle app che riempiono il Mac, e ti lascia controllare ogni elemento prima che finisca nel Cestino.',
  heroPoints: ['Scansione gratuita', 'Nessun abbonamento', 'Prima nel Cestino', 'Apple Silicon e Intel'],
  heroImageAlt: 'App di pulizia MacDiskCleaner con lo spazio usato e quello che si può liberare',
  whatIsTitle: 'Che cos’è un’app di pulizia per Mac?',
  whatIsText: 'È un’app che trova i file che non ti servono più – cache, log, duplicati, file grandi dimenticati, vecchi download e residui di app eliminate – e li rimuove per liberare spazio. Una buona app ti mostra esattamente che cosa ha trovato, sposta i file nel Cestino invece di cancellarli e non tocca mai i file di sistema.',
  cleansTitle: 'Che cosa pulisce MacDiskCleaner',
  cleansLead: 'Una scansione copre i punti in cui lo spazio del Mac finisce davvero.',
  cleans: [
    {
      title: 'File inutili e cache',
      text: 'Cache delle app, log, resoconti di crash e file temporanei accumulati in mesi di uso normale.',
    },
    {
      title: 'File duplicati',
      text: 'Copie identiche trovate confrontando il contenuto, non solo i nomi, con l’originale già scelto da conservare.',
    },
    {
      title: 'File grandi e vecchi',
      text: 'File oltre 100 MB e file che non apri da molto tempo, ordinati per dimensione: prima i più pesanti.',
    },
    {
      title: 'Download accumulati',
      text: 'Vecchi installer (.dmg, .pkg), archivi e download dimenticati, da controllare ed eliminare senza rischi.',
    },
    {
      title: 'File di sviluppo',
      text: 'DerivedData di Xcode, cache dei simulatori, node_modules, Cargo, Gradle e cache dei pacchetti, indicati come sicuri o da controllare prima.',
    },
    {
      title: 'Residui delle app',
      text: 'Disinstalla le app insieme ai file di supporto, alle cache e alle preferenze che lasciano.',
      pro: true,
    },
    {
      title: 'Tracce di privacy',
      text: 'Cronologia, cache e cookie del browser, e cache delle miniature di Visualizzazione rapida.',
      pro: true,
    },
    { title: 'Elementi di avvio', text: 'Vedi e rimuovi le app che si aprono a ogni login.', pro: true },
    { title: 'Space Lens', text: 'Esplora le cartelle per dimensione e scopri dove va a finire lo spazio.' },
  ],
  bestTitle: 'Come scegliere la migliore app di pulizia Mac',
  bestLead: 'La migliore app di pulizia Mac è quella a cui puoi affidare i tuoi file. Prima di installarne una, controlla questi cinque punti.',
  criteria: [
    {
      title: 'Ti mostra tutto prima di eliminare',
      text: 'Devi vedere ogni file, la sua dimensione e la sua posizione, e nulla deve essere rimosso in automatico.',
    },
    {
      title: 'Usa il Cestino',
      text: 'I file devono passare prima dal Cestino di macOS, così puoi rimediare a un errore con Ripristina.',
    },
    {
      title: 'Sta lontana dai file di sistema',
      text: 'Cartelle di sistema, portachiavi e preferenze devono essere bloccati, qualunque cosa tu scelga.',
    },
    {
      title: 'Lavora in locale',
      text: 'Nomi e contenuti dei file non devono mai essere caricati per l’analisi.',
    },
    {
      title: 'Il prezzo è chiaro',
      text: 'Cerca una versione gratuita che serva davvero e un prezzo comprensibile, non una prova che diventa un abbonamento annuale.',
    },
  ],
  compareTitle: 'MacDiskCleaner e le altre app di pulizia Mac',
  compareLead: 'Uno sguardo onesto alle app che si confrontano più spesso.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX', 'DaisyDisk'],
  rows: [
    {
      label: 'Prezzo',
      values: [
        'Versione gratuita + Pro a $12.99 una volta',
        'Abbonamento (da circa $39.95 all’anno)',
        'Gratis',
        '$9.99 una volta',
      ],
    },
    {
      label: 'Opzione gratuita',
      values: [
        'Scansione completa + 2 GB di pulizia, senza scadenza',
        'Prova di 7 giorni',
        'Completamente gratuita',
        'La prova scansiona ma non elimina',
      ],
    },
    { label: 'Pulizia di file inutili e cache', values: [true, true, true, false] },
    { label: 'Ricerca dei duplicati', values: [true, true, false, false] },
    { label: 'Ricerca di file grandi e vecchi', values: [true, true, false, 'A mano, dalla mappa'] },
    { label: 'Disinstallazione delle app (rimuove i residui)', values: ['Pro', true, false, false] },
    { label: 'Pulizia per sviluppatori (Xcode, node_modules…)', values: [true, 'In parte', false, false] },
    { label: 'Scansione dei malware', values: [false, true, false, false] },
  ],
  tableNote: 'I prezzi dei concorrenti sono prezzi di listino indicativi e variano per area e promozione. Controlla il sito di ciascun produttore per quelli attuali.',
  compareLinks: [
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Le migliori app di pulizia Mac del 2026' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner e CleanMyMac a confronto' },
    { href: '/vs/onyx', label: 'MacDiskCleaner e OnyX a confronto' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner e DaisyDisk a confronto' },
  ],
  freeTitle: 'Gratis, senza scadenza',
  freeFeatures: [
    'Scansiona tutto il Mac quante volte vuoi',
    'Vedi ogni risultato: nulla di nascosto o sfocato',
    'Pulisci fino a 2 GB in totale gratis',
    'Nessun account, prova o carta di credito',
  ],
  freeLink: 'Pulizia Mac gratis: che cosa include',
  proTitle: 'Pro — $12.99 una volta',
  proFeatures: [
    'Pulizia illimitata',
    'Disinstallazione delle app con rimozione dei residui',
    'Pulizia della privacy ed elementi di avvio',
    'Scansioni programmate e aggiornamenti a vita',
  ],
  proLink: 'Vedi i prezzi',
  howTitle: 'Pulisci il Mac in tre passaggi',
  steps: [
    {
      title: 'Scansiona',
      text: 'Scegli una scansione rapida o approfondita della cartella Inizio, oppure seleziona cartelle specifiche.',
    },
    {
      title: 'Controlla',
      text: 'I risultati sono raggruppati per tipo, con dimensioni e posizioni. Seleziona ciò che vuoi rimuovere.',
    },
    {
      title: 'Pulisci',
      text: 'I file selezionati vanno nel Cestino, quindi puoi ripristinare tutto finché non lo svuoti.',
    },
  ],
  duplicatesImageAlt: 'Ricerca dei duplicati in MacDiskCleaner con i file identici raggruppati',
  cleanupImageAlt: 'Schermata di pulizia di MacDiskCleaner con file inutili e cache da rimuovere',
  safetyTitle: 'Fatta per poterle affidare i tuoi file',
  safetyText: 'Ogni pulizia passa prima dal Cestino. Cartelle di sistema, portachiavi e preferenze sono in un elenco di blocco fisso, controllato prima di ogni eliminazione. La scansione avviene interamente sul tuo Mac: nomi, percorsi e contenuti dei file non vengono mai caricati.',
  safetyLink: 'Come MacDiskCleaner protegge i tuoi file',
  faq: [
    {
      q: 'Qual è la migliore app di pulizia Mac?',
      a: 'Dipende da ciò che ti serve. Per liberare spazio senza abbonamento, MacDiskCleaner trova file inutili, duplicati, file grandi e dati di sviluppo a $12.99 una volta sola, con una versione gratuita. CleanMyMac è la suite più ampia, con scansione dei malware, ma si vende soprattutto in abbonamento annuale. OnyX è gratuita ma pensata per utenti esperti, e DaisyDisk ($9.99) è l’ideale per esplorare visivamente l’uso del disco.',
    },
    {
      q: 'Mi serve un’app di pulizia Mac?',
      a: 'Non per l’uso quotidiano: macOS gestisce da solo la maggior parte dei file temporanei. È utile quando lo spazio scarseggia o vuoi trovare in fretta duplicati, file grandi dimenticati, vecchi download e residui di app eliminate, difficili da scovare a mano.',
    },
    {
      q: 'È sicuro usare un’app di pulizia Mac?',
      a: 'Sì, se mostra che cosa rimuoverà, sposta i file nel Cestino invece di cancellarli e blocca i file di sistema. MacDiskCleaner fa tutte e tre le cose: approvi tu ogni eliminazione, tutto va prima nel Cestino, e cartelle di sistema, portachiavi e preferenze non possono mai essere rimossi.',
    },
    {
      q: 'Esiste un’app di pulizia Mac gratuita?',
      a: 'Sì. MacDiskCleaner si scarica e scansiona gratis senza limiti di tempo e puoi pulire fino a 2 GB in totale gratuitamente. Anche OnyX è gratuita, ma è una raccolta di strumenti di manutenzione più che una pulizia guidata.',
    },
    {
      q: 'macOS ha un’app di pulizia integrata?',
      a: 'In parte. Impostazioni di Sistema → Generali → Spazio offre consigli come l’archiviazione su iCloud, l’ottimizzazione dello spazio e lo svuotamento automatico del Cestino, e permette di controllare i file grandi in Documenti. Non trova i duplicati in tutto il Mac e non elimina le cache delle app né i file di sviluppo.',
    },
    {
      q: 'Un’app di pulizia rende il Mac più veloce?',
      a: 'Aiuta soprattutto quando il disco di avvio è quasi pieno, perché a macOS serve spazio libero per memoria virtuale, aggiornamenti e cache. Se hai già molto spazio, eliminare file non velocizza il Mac in modo evidente: di solito aiuta di più togliere gli elementi login superflui.',
    },
    {
      q: 'Quali Mac supporta MacDiskCleaner?',
      a: 'Tutti i Mac con macOS 12 Monterey o successivo, Apple Silicon (M1 e successivi) o Intel: MacBook Air, MacBook Pro, iMac, Mac mini, Mac Studio e Mac Pro.',
    },
    {
      q: 'MacDiskCleaner è in abbonamento?',
      a: 'No. Pro è un pagamento unico di $12.99 con aggiornamenti a vita e rimborso entro 30 giorni. Una licenza attiva un Mac e puoi trasferirla su un Mac nuovo.',
    },
    {
      q: 'MacDiskCleaner rimuove virus o malware?',
      a: 'No. È un’app per la pulizia dello spazio e non ha una scansione dei malware. macOS include la propria protezione integrata (XProtect).',
    },
  ],
  guides: [
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Come eliminare i file inutili dal Mac' },
    {
      href: '/blog/mac-running-out-of-storage-fix-guide',
      label: 'Spazio quasi esaurito sul Mac? Come risolvere',
    },
    { href: '/clear-system-data-mac', label: 'Come eliminare i Dati di sistema sul Mac' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Le migliori app gratuite di pulizia Mac nel 2026' },
  ],
  ctaTitle: 'Prova gratis l’app di pulizia Mac',
  ctaText: 'Scarica, scansiona e scopri esattamente che cosa si può pulire: non serve un account.',
}
