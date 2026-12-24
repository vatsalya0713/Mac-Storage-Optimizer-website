import type { ComparisonCopy } from '@/content/pages/vs'

export const vsCleanMyMac: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner e CleanMyMac (2026): $12.99 una volta o abbonamento',
  metaDescription: 'MacDiskCleaner e CleanMyMac a confronto, con OnyX come riferimento: abbonamento o prezzo unico, versioni gratuite, funzioni, strumenti anti-malware e sicurezza.',
  breadcrumb: 'vs. CleanMyMac',
  h1: 'MacDiskCleaner e CleanMyMac a confronto',
  lead: 'Due note app di pulizia Mac con modelli di prezzo molto diversi: un abbonamento annuale e $12.99 una volta sola, più la gratuita OnyX come riferimento. Ecco un confronto onesto per scegliere quella giusta.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX'],
  rows: [
    {
      label: 'Prezzo',
      values: [
        'Versione gratuita + Pro a $12.99 una volta',
        'Abbonamento (da circa $39.95 all’anno) o una licenza unica più cara',
        'Gratis',
      ],
    },
    {
      label: 'Opzione gratuita',
      values: [
        'Gratis per sempre: scansione completa + 2 GB di pulizia',
        'Prova di 7 giorni, poi piano a pagamento',
        'Completamente gratuita',
      ],
    },
    { label: 'Pulizia di file inutili e cache', values: [true, true, true] },
    { label: 'Ricerca dei duplicati', values: [true, true, false] },
    { label: 'Ricerca di file grandi e vecchi', values: [true, true, false] },
    { label: 'Disinstallazione delle app (rimuove i residui)', values: ['Pro', true, false] },
    { label: 'Pulizia per sviluppatori (Xcode, node_modules…)', values: [true, 'In parte', false] },
    { label: 'Scansione dei malware', values: [false, true, false] },
    { label: 'Script avanzati di manutenzione del sistema', values: [false, 'Alcuni', true] },
    { label: 'Interfaccia guidata, adatta a chi inizia', values: [true, true, false] },
    { label: 'Sposta prima i file nel Cestino', values: [true, true, 'Dipende dall’operazione'] },
  ],
  tableNote: 'I prezzi dei concorrenti sono prezzi di listino indicativi e variano per area e promozione. Controlla il sito di ciascun produttore per quelli attuali.',
  differencesTitle: 'Le differenze principali',
  differences: [
    {
      title: 'Modello di prezzo',
      text: 'CleanMyMac si vende soprattutto in abbonamento annuale; la licenza unica copre solo la versione principale attuale. OnyX è gratuita. MacDiskCleaner ha una versione gratuita che non scade mai e un solo passaggio a Pro da $12.99 con aggiornamenti a vita.',
    },
    {
      title: 'Ambito',
      text: 'CleanMyMac è la suite più ampia: pulizia, scansione dei malware, strumenti per le prestazioni e aggiornamento delle app. MacDiskCleaner si concentra sullo spazio: file inutili, duplicati, file grandi e vecchi, cache di sviluppo, disinstallazione e privacy. OnyX è una raccolta di strumenti di manutenzione per utenti esperti.',
    },
    {
      title: 'Facilità d’uso',
      text: 'CleanMyMac e MacDiskCleaner ti guidano e mostrano che cos’è ogni elemento prima di rimuoverlo. OnyX offre operazioni di sistema potenti con poche spiegazioni, quindi è adatta a chi sa già che cosa fanno.',
    },
  ],
  verdictTitle: 'Quale scegliere?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Ideale se vuoi un’app dedicata alla pulizia dello spazio senza abbonamento: una versione gratuita davvero utile, poi $12.99 una volta.',
    },
    {
      name: 'CleanMyMac',
      text: 'Ideale se vuoi il set di funzioni più ampio, compresa la scansione dei malware, e non ti pesa un canone annuale.',
    },
    {
      name: 'OnyX',
      text: 'Ideale per utenti esperti che vogliono strumenti di manutenzione gratuiti e manuali e non hanno bisogno di cercare duplicati o file grandi.',
    },
  ],
  faq: [
    {
      q: 'CleanMyMac è meglio di OnyX?',
      a: 'Fanno cose diverse. CleanMyMac è una suite guidata a pagamento con scansione dei malware; OnyX è un’utility di manutenzione gratuita per utenti avanzati. Se ti serve soprattutto recuperare spazio, un’app mirata come MacDiskCleaner lo fa per $12.99 una volta sola.',
    },
    {
      q: 'Esiste un’alternativa gratuita a CleanMyMac?',
      a: 'Sì. OnyX è del tutto gratuita ma tecnica. MacDiskCleaner ha una versione gratuita senza limiti di tempo: scansiona tutto e pulisci fino a 2 GB, poi passa a Pro una volta per $12.99 se ti serve altro.',
    },
    {
      q: 'CleanMyMac è in abbonamento?',
      a: 'Per lo più sì. MacPaw vende CleanMyMac in abbonamento annuale e offre anche una licenza unica con aggiornamenti solo per la versione principale attuale.',
    },
    {
      q: 'Posso usare insieme MacDiskCleaner e OnyX?',
      a: 'Sì. Puoi usare OnyX per la manutenzione occasionale e MacDiskCleaner per trovare e rimuovere in sicurezza i file che occupano davvero spazio.',
    },
  ],
  ctaTitle: 'Prova MacDiskCleaner prima di decidere',
  ctaText: 'Download gratuito, nessun account. Scopri che cosa trova sul tuo Mac.',
  related: [
    { href: '/vs/onyx', label: 'MacDiskCleaner e OnyX nel dettaglio' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner e DaisyDisk a confronto' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Le migliori app gratuite di pulizia Mac' },
  ],
}

export const vsDaisyDisk: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner e DaisyDisk (2026): mappa del disco o pulizia guidata',
  metaDescription: 'DaisyDisk ($9.99) mostra una mappa del disco e tu elimini a mano; MacDiskCleaner trova per te file inutili, duplicati e file grandi, con una versione gratuita.',
  breadcrumb: 'vs. DaisyDisk',
  h1: 'MacDiskCleaner e DaisyDisk a confronto',
  lead: 'DaisyDisk disegna una bella mappa del disco, poi decidi tu che cosa eliminare. MacDiskCleaner cerca per te file inutili, duplicati e file grandi, e ha una versione davvero gratuita.',
  columns: ['MacDiskCleaner', 'DaisyDisk'],
  rows: [
    { label: 'Prezzo', values: ['Versione gratuita + Pro a $12.99 una volta', '$9.99 una volta'] },
    {
      label: 'Opzione gratuita',
      values: ['Scansiona tutto + pulisci fino a 2 GB', 'La prova scansiona ma non elimina'],
    },
    { label: 'Mappa visiva interattiva del disco', values: [false, true] },
    { label: 'Esplorazione delle cartelle per dimensione', values: ['Space Lens', true] },
    { label: 'Pulizia di file inutili e cache', values: [true, false] },
    { label: 'Ricerca dei duplicati', values: [true, false] },
    { label: 'Ricerca di file grandi e vecchi', values: [true, 'A mano, dalla mappa'] },
    { label: 'Disinstallazione delle app (rimuove i residui)', values: ['Pro', false] },
    { label: 'Pulizia per sviluppatori (Xcode, node_modules…)', values: [true, false] },
    { label: 'File controllati prima dell’eliminazione', values: [true, true] },
  ],
  tableNote: 'Prezzo di DaisyDisk dal sito dello sviluppatore; una licenza copre fino a cinque Mac personali.',
  differencesTitle: 'Le differenze principali',
  differences: [
    {
      title: 'Esplorare o trovare',
      text: 'DaisyDisk è il modo migliore per vedere dov’è finito lo spazio: la mappa ad anelli permette di entrare in ogni cartella. MacDiskCleaner cerca invece tipi precisi di spreco – duplicati, cache, vecchi download, dati di sviluppo – e li elenca per te.',
    },
    {
      title: 'Pulizia',
      text: 'Con DaisyDisk raccogli gli elementi e li elimini tu. MacDiskCleaner suggerisce ciò che è sicuro, contrassegna ciò che è a rischio con “Review first” (controlla prima) e sposta tutto nel Cestino.',
    },
    {
      title: 'Uso gratuito',
      text: 'La prova di DaisyDisk scansiona ma non elimina. La versione gratuita di MacDiskCleaner scansiona tutto e pulisce fino a 2 GB in totale, senza limiti di tempo.',
    },
  ],
  deepDive: {
    title: 'DaisyDisk e MacDiskCleaner nella pratica',
    sections: [
      {
        h: 'Come funziona DaisyDisk',
        p: [
          'Scegli un disco, DaisyDisk lo scansiona e disegna una mappa ad anelli. Ogni anello è un livello di cartelle e la dimensione di ogni segmento indica quanto spazio occupa, così una cartella enorme salta subito all’occhio. Fai clic per entrare, trascini ciò che non vuoi nel raccoglitore in basso e alla fine elimini tutto.',
          'È un modo eccellente per esplorare. Le decisioni però spettano a te: DaisyDisk mostra che una cartella pesa 40 GB, non se il contenuto si può rimuovere senza rischi.',
        ],
      },
      {
        h: 'Come funziona MacDiskCleaner',
        p: [
          'MacDiskCleaner parte dai tipi di spreco che di solito riempiono un Mac e li cerca direttamente. I duplicati si confrontano in base al contenuto, quindi trova anche le copie rinominate. File grandi e vecchi, download dimenticati, file inutili e cache, e dati di sviluppo come DerivedData di Xcode, simulatori e node_modules hanno ciascuno il proprio elenco con dimensioni e posizioni.',
          'Quando rimuovi qualcosa va prima nel Cestino e puoi ripristinarlo da “Recently Deleted” (eliminati di recente). Per una vista cartella per cartella, Space Lens elenca le cartelle per dimensione, anche se non è una mappa ad anelli.',
        ],
      },
      {
        h: 'I limiti di ciascuna',
        p: [
          'DaisyDisk non può dirti quali due foto sono identiche o quali cache verranno ricreate, quindi devi sapere che cosa stai guardando. MacDiskCleaner non ha la mappa visiva di DaisyDisk e la versione gratuita si ferma dopo 2 GB di pulizia in totale; la scansione resta gratuita.',
        ],
      },
      {
        h: 'E i Dati di sistema?',
        p: [
          'Entrambe le app mostrano una grossa quantità di Dati di sistema o spazio “nascosto” che non si può semplicemente aprire. Di solito sono cache, log, istantanee locali di Time Machine e file di supporto delle app. Nessuna delle due va usata per eliminare alla cieca cartelle di sistema: la nostra guida ai Dati di sistema spiega che cosa si può rimuovere e come.',
        ],
      },
    ],
  },
  verdictTitle: 'Quale scegliere?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Ideale se vuoi che sia l’app a trovare gli sprechi – duplicati, file inutili, cache di sviluppo – e a rimuoverli in sicurezza.',
    },
    {
      name: 'DaisyDisk',
      text: 'Ideale se ti piace esplorare il disco visivamente e preferisci decidere tutto a mano.',
    },
  ],
  faq: [
    {
      q: 'Che cosa fa di diverso DaisyDisk?',
      a: 'Il punto di forza di DaisyDisk è la mappa interattiva ad anelli del disco: esplori le cartelle visivamente ed elimini a mano. Non cerca da sola duplicati, file inutili o residui delle app.',
    },
    {
      q: 'Posso usarle entrambe?',
      a: 'Certo. Puoi esplorare lo spazio con DaisyDisk e usare MacDiskCleaner per trovare in automatico duplicati e file inutili e rimuoverli in sicurezza passando dal Cestino.',
    },
    {
      q: 'MacDiskCleaner ha una vista grafica dello spazio?',
      a: 'Sì: la vista Storage (spazio) mostra l’uso per categoria e Space Lens elenca le cartelle per dimensione, con la possibilità di entrarci. Non è una mappa ad anelli come quella di DaisyDisk.',
    },
    {
      q: 'DaisyDisk è gratuita?',
      a: 'DaisyDisk ha una prova gratuita che scansiona il disco, ma per eliminare file serve la licenza da $9.99.',
    },
    {
      q: 'DaisyDisk trova i file duplicati?',
      a: 'No. Mostra quanto spazio occupano cartelle e file, ma non ne confronta il contenuto. MacDiskCleaner confronta i contenuti, quindi trova anche le copie con nomi diversi.',
    },
    {
      q: 'È meglio DaisyDisk o MacDiskCleaner?',
      a: 'Dipende da come preferisci lavorare. Se vuoi esplorare il disco visivamente e decidere tutto tu, DaisyDisk è ottima. Se vuoi che l’app trovi per te duplicati, file inutili, vecchi download e dati di sviluppo, MacDiskCleaner è più adatta, e puoi provarla gratis.',
    },
  ],
  ctaTitle: 'Lascia che sia MacDiskCleaner a trovare gli sprechi',
  ctaText: 'Download gratuito: duplicati, file inutili e file grandi in una sola scansione.',
  related: [
    { href: '/blog/find-delete-large-files-mac', label: 'Come trovare i file grandi sul Mac' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    {
      href: '/blog/best-mac-storage-cleaner-apps-2026',
      label: 'Le migliori app per la pulizia dello spazio su Mac',
    },
    { href: '/clear-system-data-mac', label: 'Come eliminare i Dati di sistema sul Mac' },
  ],
}

export const vsOnyx: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner e OnyX (2026): quale app gratuita fa per te?',
  metaDescription: 'OnyX e MacDiskCleaner: strumenti di manutenzione gratuiti per utenti esperti o pulizia guidata con ricerca di duplicati e file grandi e una versione gratuita.',
  breadcrumb: 'vs. OnyX',
  h1: 'MacDiskCleaner e OnyX a confronto',
  lead: 'OnyX è un’utility di manutenzione gratuita e potente per utenti esperti. MacDiskCleaner è guidata, adatta a chi inizia, e trova i duplicati e i file grandi che OnyX non cerca.',
  columns: ['MacDiskCleaner', 'OnyX'],
  rows: [
    { label: 'Prezzo', values: ['Versione gratuita + Pro a $12.99 una volta', 'Gratis'] },
    { label: 'Pulizia di file inutili e cache', values: [true, true] },
    { label: 'Ricerca dei duplicati', values: [true, false] },
    { label: 'Ricerca di file grandi e vecchi', values: [true, false] },
    { label: 'Esplorazione delle cartelle per dimensione', values: ['Space Lens', false] },
    { label: 'Disinstallazione delle app (rimuove i residui)', values: ['Pro', false] },
    { label: 'Pulizia per sviluppatori (Xcode, node_modules…)', values: [true, false] },
    { label: 'Gestione degli elementi di avvio', values: ['Pro', false] },
    { label: 'Script di manutenzione, ricostruzione di Spotlight/Launch Services', values: [false, true] },
    { label: 'Impostazioni nascoste di macOS', values: [false, true] },
    { label: 'Una sola app per tutti i macOS recenti', values: [true, 'Una versione diversa per ogni macOS'] },
    { label: 'Mostra prima che cosa verrà rimosso', values: [true, 'In parte'] },
  ],
  tableNote: 'OnyX è sviluppata da Titanium Software, che pubblica una versione specifica per ogni versione principale di macOS.',
  differencesTitle: 'Le differenze principali',
  differences: [
    {
      title: 'Scopo',
      text: 'OnyX è una raccolta di strumenti di manutenzione: esegue script, ricostruisce database e indici, svuota le cache e dà accesso a impostazioni nascoste. MacDiskCleaner è fatta per rispondere a “che cosa occupa il mio spazio?” e rimuoverlo in sicurezza.',
    },
    {
      title: 'Trovare spazio',
      text: 'MacDiskCleaner cerca duplicati, file grandi e vecchi, vecchi download, cache di sviluppo e residui delle app, con la dimensione di ciascuno. OnyX non ha una ricerca di duplicati o file grandi.',
    },
    {
      title: 'A chi è adatta',
      text: 'OnyX presuppone che tu sappia che cosa fa ogni operazione. MacDiskCleaner spiega ogni elemento, contrassegna ciò che è a rischio con “Review first” (controlla prima) e sposta tutto nel Cestino.',
    },
  ],
  deepDive: {
    title: 'OnyX e MacDiskCleaner nella pratica',
    sections: [
      {
        h: 'In che cosa eccelle OnyX',
        p: [
          'OnyX dà il meglio quando è macOS a comportarsi male. Se Spotlight non trova più i file, puoi ricostruirne l’indice. Se il menu “Apri con” mostra app doppie, puoi ricostruire il database di Launch Services. Può anche eseguire operazioni di manutenzione di macOS, svuotare le cache di sistema e utente e cambiare impostazioni nascoste di Finder, Dock e istantanee schermo che non hanno un interruttore in Impostazioni di Sistema.',
          'OnyX è creata per una versione di macOS alla volta: scarica quella adatta al tuo sistema. Al primo avvio propone di verificare la struttura del disco di avvio, e alcune operazioni richiedono la password di amministratore o un riavvio.',
        ],
      },
      {
        h: 'In che cosa eccelle MacDiskCleaner',
        p: [
          'MacDiskCleaner risponde a un’altra domanda: che cosa riempie il disco e che cosa posso rimuovere senza rischi? Una scansione mostra l’uso per categoria e Space Lens elenca le cartelle per dimensione. Viste separate trovano i duplicati (confrontati per contenuto, non solo per nome), i file grandi e vecchi, i download dimenticati, i file inutili e le cache, e i dati di sviluppo come DerivedData di Xcode, simulatori e cartelle node_modules.',
          'Ogni elemento mostra dimensione e posizione prima della rimozione e i file rimossi vanno prima nel Cestino: se cambi idea, li ripristini da “Recently Deleted” (eliminati di recente).',
        ],
      },
      {
        h: 'Una nota sulla pulizia delle cache',
        p: [
          'Entrambe le app possono svuotare le cache, ma le cache si riformano usando il Mac. Svuotarle libera spazio per un po’ e può rendere leggermente più lento il primo avvio delle app. Sulla maggior parte dei Mac i guadagni maggiori sono altrove: foto e video doppi, vecchi installer e immagini disco, download pesanti e dati di build. È lì che MacDiskCleaner si concentra di più.',
        ],
      },
      {
        h: 'Si possono usare entrambe?',
        p: [
          'Sì, non sono in conflitto. Una buona abitudine è usare MacDiskCleaner quando lo spazio scarseggia e tenere OnyX per la manutenzione occasionale, quando qualcosa in macOS smette di funzionare bene. Evita solo di pulire le cache con entrambe nello stesso momento.',
        ],
      },
    ],
  },
  verdictTitle: 'Quale scegliere?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Ideale se vuoi recuperare spazio in sicurezza, con una scansione guidata e una versione gratuita che non scade mai.',
    },
    {
      name: 'OnyX',
      text: 'Ideale se vuoi manutenzione e personalizzazione del sistema gratuite e manuali e ti trovi bene con le opzioni tecniche.',
    },
  ],
  faq: [
    {
      q: 'OnyX è sicura?',
      a: 'OnyX è un’utility gratuita nota da molti anni. È sicura se usata come previsto, ma presuppone che tu capisca ogni operazione: non c’è una vista guidata che dica “questo si può pulire”.',
    },
    {
      q: 'OnyX trova duplicati o file grandi?',
      a: 'No. OnyX si concentra su manutenzione, pulizia delle cache e impostazioni. Per trovare duplicati e file grandi serve uno strumento a parte come MacDiskCleaner.',
    },
    {
      q: 'OnyX è gratuita?',
      a: 'Sì, OnyX è gratuita. Scaricala solo dallo sviluppatore, Titanium Software, e scegli la versione adatta al tuo macOS.',
    },
    {
      q: 'Perché pagare MacDiskCleaner Pro se OnyX è gratuita?',
      a: 'Potrebbe non servirti: la versione gratuita scansiona tutto e pulisce fino a 2 GB. Pro ($12.99 una volta) toglie il limite e aggiunge la disinstallazione guidata delle app, la pulizia della privacy, gli elementi di avvio e le scansioni programmate.',
    },
    {
      q: 'OnyX funziona sull’ultima versione di macOS?',
      a: 'OnyX pubblica una versione separata per ogni macOS principale, che può arrivare qualche tempo dopo l’uscita del nuovo sistema. Controlla sul sito dello sviluppatore quella adatta al tuo Mac. MacDiskCleaner è un’unica app per macOS 12 Monterey e successivi.',
    },
    {
      q: 'Posso usare OnyX e MacDiskCleaner sullo stesso Mac?',
      a: 'Sì, non sono in conflitto: usa MacDiskCleaner per trovare e rimuovere ciò che occupa spazio e OnyX per la manutenzione occasionale. Evita di pulire le cache con entrambe nello stesso momento.',
    },
  ],
  ctaTitle: 'Scopri ciò che OnyX non può mostrarti',
  ctaText: 'Download gratuito: trova duplicati, file grandi e residui in una sola scansione.',
  related: [
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Le migliori app gratuite di pulizia Mac' },
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Come eliminare i file inutili dal Mac' },
  ],
}
