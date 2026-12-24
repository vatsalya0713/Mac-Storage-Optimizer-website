import type { ToolCopy } from '@/content/pages/tools/types'

export const macStorageCleanerCopy: ToolCopy = {
  metaTitle: 'Pulizia spazio Mac: libera spazio su qualsiasi MacBook | MacDiskCleaner',
  metaDescription: 'Pulizia dello spazio gratis per MacBook Air, MacBook Pro e iMac: trova cache, duplicati, file grandi e vecchi backup, poi pulisci in sicurezza passando dal Cestino.',
  keywords: [
    'pulizia spazio mac',
    'pulizia spazio macbook',
    'pulizia spazio mac gratis',
    'liberare spazio macbook gratis',
    'app per liberare spazio mac',
    'programma per liberare spazio mac',
    'pulire archiviazione mac',
    'liberare spazio su macbook',
    'liberare spazio macbook air',
    'liberare spazio macbook pro',
  ],
  breadcrumb: 'Pulizia spazio Mac',
  h1: 'La pulizia dello spazio per Mac',
  h1Accent: 'che ti mostra tutto prima di pulire.',
  lead: 'MacDiskCleaner scansiona il tuo MacBook, iMac o Mac mini e mostra esattamente che cosa riempie il disco: cache delle app, vecchi download, duplicati, backup di iPhone dimenticati, allegati di Mail e file oltre 1 GB. Scegli tu che cosa eliminare e tutto va nel Cestino, così puoi ripristinarlo.',
  heroPoints: ['Download gratuito', 'Scansioni illimitate', 'Prima nel Cestino, annullabile', 'Nessun abbonamento'],
  imageAlt: 'MacDiskCleaner con cache, duplicati e file grandi che si possono pulire su un MacBook',
  stats: [
    { value: '2 GB', label: 'di pulizia gratis, senza limiti di tempo' },
    { value: '$12.99', label: 'Pro con pagamento unico, senza abbonamento' },
    { value: 'macOS 12+', label: 'Da Monterey all’ultimo macOS' },
    { value: 'M1+ e Intel', label: 'un’unica app universale' },
  ],
  whatIsTitle: 'Che cos’è un’app di pulizia dello spazio per Mac?',
  whatIsText: 'È un’app che trova sul disco del Mac i file che non ti servono più (cache, log, vecchi download, duplicati, file grandi dimenticati e vecchi backup di dispositivi) e li rimuove per liberare spazio. Una sicura elenca prima ogni elemento, non tocca mai i file di sistema di macOS e sposta ciò che scegli nel Cestino invece di cancellarlo subito. MacDiskCleaner fa tutto questo, e la scansione è sempre gratuita.',
  featuresTitle: 'Tutto ciò che dovrebbe fare una pulizia dello spazio per MacBook',
  featuresLead: 'Una scansione, tutti i punti in cui si nasconde lo spazio, e nulla rimosso senza il tuo consenso.',
  features: [
    {
      title: 'Pulizia di file inutili e cache',
      text: 'Cache delle app, log e file temporanei che si ricreano quando servono, raggruppati per mostrare che cosa conserva ogni app.',
    },
    {
      title: 'Ricerca dei duplicati',
      text: 'Confronta il contenuto dei file, non solo i nomi, e tiene sempre una copia di ognuno.',
    },
    {
      title: 'File grandi e vecchi',
      text: 'File oltre 100 MB, 500 MB, 1 GB o 5 GB e file che non apri da mesi. La rimozione dei file grandi fa parte di Pro.',
      pro: true,
    },
    {
      title: 'Mappa Space Lens',
      text: 'Una mappa a colori delle cartelle per vedere a colpo d’occhio che cosa occupa più spazio.',
    },
    {
      title: 'Backup di iPhone e allegati di Mail',
      text: 'Trova i vecchi backup di iPhone e iPad e gli allegati salvati da Mail, due delle voci nascoste più pesanti su un MacBook.',
    },
    {
      title: 'Auto-Clean (pulizia automatica)',
      text: 'Sposta nel Cestino cache, log e vecchi file temporanei ogni 7 giorni o ogni mese. Con la versione gratuita si resta entro i 2 GB.',
    },
    {
      title: 'Pulizia per sviluppatori',
      text: 'DerivedData di Xcode, node_modules e cartelle di build, indicati come “Safe to rebuild” (ricreabile) o “Review first” (controlla prima).',
      pro: true,
    },
    {
      title: 'Avviso di spazio',
      text: 'Una notifica quando il disco di avvio è quasi pieno, prima che macOS cominci a lamentarsi.',
    },
    {
      title: 'Trova qualsiasi file a parole',
      text: 'Scrivi “video oltre 1 GB più vecchi di 6 mesi” e ottieni l’elenco. Gratis.',
    },
  ],
  highlights: {
    title: 'Dove si nasconde lo spazio su un tipico MacBook',
    lead: 'Le dimensioni variano molto da un Mac all’altro. Questi sono intervalli comuni; la scansione mostra i tuoi valori reali.',
    items: [
      {
        title: 'Cache delle app',
        size: 'Spesso 2–10 GB',
        text: 'Browser, Spotify, Slack, app Adobe e giochi tengono cache che crescono per mesi. Si possono svuotare: le app ricreano ciò che serve.',
      },
      {
        title: 'Cartella Download',
        size: 'Spesso 5–30 GB',
        text: 'Installer, file ZIP, video e PDF aperti una volta e mai spostati.',
      },
      {
        title: 'Backup di iPhone e iPad',
        size: 'Anche decine di GB',
        text: 'Ogni backup locale di un vecchio telefono resta sul Mac finché non lo elimini.',
      },
      {
        title: 'File duplicati',
        size: 'Spesso 1–15 GB',
        text: 'Le stesse foto, gli stessi video e documenti salvati due volte in cartelle diverse.',
      },
      {
        title: 'File grandi e dimenticati',
        size: 'File oltre 1 GB',
        text: 'Vecchie registrazioni dello schermo, immagini disco ed esportazioni di progetti che non ti servono più.',
      },
      {
        title: 'Dati di sviluppo e AI',
        size: 'Possono arrivare a 20–100 GB',
        text: 'Dati di Xcode, node_modules, simulatori e modelli AI scaricati, sui Mac usati per programmare.',
      },
    ],
  },
  stepsTitle: 'Pulisci lo spazio del Mac in tre passaggi',
  steps: [
    {
      title: 'Scansiona',
      text: 'Apri MacDiskCleaner e premi “Scan” (scansiona). Legge il disco sul tuo Mac e non carica nulla.',
    },
    {
      title: 'Controlla',
      text: 'Ogni elemento è elencato con dimensione, posizione e motivo per cui è stato trovato. Spunta ciò che vuoi eliminare.',
    },
    { title: 'Pulisci', text: 'I file selezionati vanno nel Cestino. Hai cambiato idea? Ripristinali da lì.' },
  ],
  guide: {
    title: 'Guida alla pulizia dello spazio: come liberare un MacBook in sicurezza',
    lead: 'La maggior parte dei problemi di spazio sul Mac viene da poche cartelle. Ecco che cosa occupa davvero lo spazio, che cosa si può rimuovere e come scegliere un’app affidabile.',
    sections: [
      {
        h: 'Perché lo spazio del MacBook finisce così in fretta',
        p: [
          'Molti modelli di MacBook Air e MacBook Pro hanno 256 GB o 512 GB, e macOS con i suoi aggiornamenti ne prende una buona parte. Il resto si riempie in silenzio: le app tengono cache, Messaggi e Mail salvano ogni allegato, Foto conserva gli originali e ogni backup locale di iPhone può essere grande quanto il telefono.',
          'A macOS serve spazio libero per funzionare. Usa il disco per swap, aggiornamenti e file temporanei, quindi un disco quasi pieno rende il Mac lento, non solo privo di spazio.',
        ],
      },
      {
        h: 'Che cosa dovrebbe rimuovere un’app di pulizia, e che cosa no',
        p: ['Una buona app punta ai file che si possono rimuovere senza rischi o che chiaramente non ti servono più:'],
        list: [
          'Cache e log che le app ricreano da sole',
          'Copie doppie dello stesso file, tenendone sempre una',
          'Vecchi download, installer e immagini disco',
          'Vecchi backup di iPhone e iPad che non ti servono più',
          'File grandi che non apri da mesi, dopo che li hai controllati',
        ],
        after: [
          'Non dovrebbe mai eliminare i file di sistema di macOS, i tuoi documenti senza chiedere o qualcosa dentro la libreria di Foto. MacDiskCleaner salta le cartelle di sistema protette e sposta prima nel Cestino tutto ciò che pulisci.',
        ],
      },
      {
        h: 'App di pulizia o impostazioni Spazio integrate',
        p: [
          'macOS ha una pagina Spazio in Impostazioni di Sistema (Generali → Spazio) con consigli come l’archiviazione su iCloud e lo svuotamento automatico del Cestino. È un buon inizio, ma non trova i duplicati, non mostra le cache app per app e non elenca i file grandi dimenticati nelle varie cartelle. Un’app di pulizia aggiunge questi dettagli, e MacDiskCleaner spiega anche ogni elemento prima della rimozione.',
        ],
      },
      {
        h: 'Pulizia dello spazio o della memoria?',
        p: [
          'Lo spazio è il disco in cui stanno i file. La memoria (RAM) è ciò che le app aperte usano in questo momento. La pulizia dello spazio libera il disco; quella della memoria mostra quali app usano la RAM e ti aiuta a chiudere le più pesanti. MacDiskCleaner fa entrambe: la pulizia dello spazio descritta qui e una pulizia memoria gratuita nella barra dei menu.',
        ],
      },
      {
        h: 'Come scegliere un’app di pulizia sicura per il MacBook',
        p: ['Prima di installarne una, controlla questi punti:'],
        list: [
          'Firmata e autenticata da Apple, così macOS la apre senza avvisi di sicurezza',
          'Mostra ogni file prima della rimozione, senza nascondere nulla dietro un pagamento',
          'Sposta i file nel Cestino invece di eliminarli subito',
          'Scansiona sul tuo Mac e non carica né file né nomi di file',
          'Un prezzo chiaro: una versione gratuita o un prezzo unico visibile da subito',
        ],
      },
      {
        h: 'Quanto spazio libero dovrebbe avere un MacBook?',
        p: [
          'Tieni libero almeno il 10–15% del disco, circa 20 GB su un MacBook da 256 GB. Sotto questa soglia gli aggiornamenti di macOS possono non riuscire e lo swap rallenta tutto. MacDiskCleaner può avvisarti quando il disco è quasi pieno e Auto-Clean evita che le cache si accumulino di nuovo.',
        ],
      },
    ],
    ctaTitle: 'Scopri che cosa riempie il tuo Mac',
    ctaText: 'La scansione è gratuita e mostra ogni file prima di rimuovere qualcosa.',
  },
  compareTitle: 'MacDiskCleaner e le altre app per liberare spazio su Mac',
  compareLead: 'Le app di pulizia più confrontate, fianco a fianco.',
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
    { label: 'Pulizia di file inutili e cache', values: [true, true, true, false] },
    { label: 'Ricerca dei duplicati', values: [true, true, false, false] },
    { label: 'Ricerca di file grandi e vecchi', values: [true, true, false, 'A mano, dalla mappa'] },
    { label: 'Mappa visiva delle cartelle', values: [true, true, false, true] },
    { label: 'Nessun abbonamento', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Qual è la migliore app per liberare spazio su Mac?',
      a: 'Quella che mostra ogni file prima di rimuoverlo, sposta i file nel Cestino, salta i file di sistema e ha un prezzo chiaro. MacDiskCleaner fa tutto questo con una versione gratuita e Pro a $12.99 una volta. CleanMyMac è una suite a pagamento più ampia, DaisyDisk una mappa visiva del disco e OnyX uno strumento di manutenzione gratuito.',
    },
    {
      q: 'Esiste un’app gratuita per liberare spazio su MacBook?',
      a: 'Sì. MacDiskCleaner si scarica gratis: la scansione è illimitata e puoi pulire fino a 2 GB in totale senza pagare, senza account né periodo di prova. Pro, $12.99 una volta, rende la pulizia illimitata e aggiunge la rimozione dei file grandi, la pulizia per sviluppatori e la disinstallazione delle app.',
    },
    {
      q: 'È sicuro usare un’app di pulizia dello spazio su Mac?',
      a: 'Lo è se mostra ogni elemento e sposta i file nel Cestino. MacDiskCleaner non tocca mai le cartelle di sistema di macOS, spiega perché ha trovato ogni file, e tutto ciò che pulisci si può ripristinare dal Cestino.',
    },
    {
      q: 'Quanto spazio posso liberare sul MacBook?',
      a: 'Dipende da come usi il Mac. Molti MacBook liberano 10–30 GB tra cache, download, duplicati e vecchi backup di iPhone, e quelli usati per programmare o montare video spesso molto di più. La scansione mostra i valori esatti prima della pulizia.',
    },
    {
      q: 'Funziona su MacBook Air e MacBook Pro con M1 o successivo?',
      a: 'Sì. MacDiskCleaner è un’unica app universale con codice nativo per Apple Silicon e Intel e funziona con macOS 12 Monterey o successivo su MacBook Air, MacBook Pro, iMac, Mac mini e Mac Studio.',
    },
    {
      q: 'Che differenza c’è tra pulizia dello spazio e della memoria?',
      a: 'La prima libera spazio sul disco in cui sono salvati i file. La seconda riguarda la RAM, la memoria usata dalle app aperte. MacDiskCleaner ha entrambe: pulizia dello spazio e un monitor gratuito della memoria nella barra dei menu.',
    },
    {
      q: 'Perché i Dati di sistema occupano così tanto sul mio Mac?',
      a: 'Comprendono cache, log, istantanee di Time Machine, backup di iPhone e dati delle app. Un’app di pulizia può eliminare cache, log e backup al loro interno; le istantanee si riducono da sole quando macOS ha bisogno di spazio. La nostra guida ai Dati di sistema spiega ogni parte.',
    },
    {
      q: 'Mi serve un’app di pulizia se uso iCloud?',
      a: 'Spesso sì. iCloud può tenere i file solo online, ma cache, download, duplicati, backup di iPhone e dati delle app restano sul Mac. Un’app di pulizia li trova; iCloud no.',
    },
  ],
  related: [
    { href: '/blog/macbook-storage-cleaner', label: 'Liberare spazio sul MacBook: guida passo passo' },
    { href: '/mac-memory-cleaner', label: 'Pulizia memoria Mac' },
    { href: '/disk-space-analyzer-mac', label: 'Analisi dello spazio su disco del Mac' },
    { href: '/clear-system-data-mac', label: 'Eliminare i Dati di sistema sul Mac' },
    { href: '/large-file-finder-mac', label: 'Ricerca dei file grandi per Mac' },
    { href: '/duplicate-file-finder-mac', label: 'Trova file duplicati per Mac' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Le migliori app di pulizia Mac del 2026' },
    { href: '/blog/is-256gb-enough-macbook', label: '256 GB bastano per un MacBook?' },
  ],
  ctaTitle: 'Libera spazio sul Mac oggi stesso',
  ctaText: 'Scarica gratis l’app di pulizia dello spazio, scansiona in pochi minuti e vedi ogni file prima che venga rimosso qualcosa.',
}
