import type { ToolCopy } from '@/content/pages/tools/types'

export const macUninstallerCopy: ToolCopy = {
  metaTitle: 'Disinstallare app su Mac con tutti i file residui | MacDiskCleaner',
  metaDescription: 'Disinstalla le app del Mac per intero: MacDiskCleaner trova cache, preferenze, contenitori e file di supporto che un’app lascia e li rimuove insieme a lei.',
  keywords: [
    'disinstallare programmi mac',
    'disinstallare app mac completamente',
    'programma per disinstallare app mac',
    'rimuovere residui app mac',
    "come disinstallare completamente un'app su mac",
    'eliminare application support mac',
    'rimuovere app mac',
  ],
  breadcrumb: 'Disinstallazione app per Mac',
  h1: 'Disinstalla le app del Mac',
  h1Accent: 'e tutto ciò che si lasciano dietro.',
  lead: 'Trascinando un’app nel Cestino, cache, preferenze e file di supporto restano sul Mac. MacDiskCleaner trova questi residui, mostra ciascuno con la dimensione e li rimuove insieme all’app.',
  heroPoints: ['Trova i file residui', 'Mostra prima ogni file', 'Prima nel Cestino', 'Apple Silicon e Intel'],
  imageAlt: 'Disinstallazione in MacDiskCleaner con versione dell’app, data dell’ultima apertura e file residui divisi in Application Support, Caches, Preferences e Logs',
  whatIsTitle: 'Che cos’è un’app per disinstallare su Mac?',
  whatIsText: 'È un’app che rimuove un programma insieme ai file creati fuori dal suo pacchetto: in Application Support, Caches, Preferences, Containers, Group Containers e Logs. Trascinare un’app nel Cestino rimuove solo l’app, quindi con il tempo questi residui possono arrivare a gigabyte.',
  featuresTitle: 'Una disinstallazione pulita, file per file',
  featuresLead: 'Scopri quanto occupa davvero un’app prima di rimuoverla.',
  features: [
    {
      title: 'Dimensione completa dell’app',
      text: 'Ogni app mostra il totale “app + dati”, così sai quanto spazio recuperi davvero.',
    },
    {
      title: 'Ricerca dei residui',
      text: 'File in Application Support, Caches, Preferences, Containers, Group Containers e Logs, associati tramite il nome dell’app e l’identificatore del pacchetto.',
    },
    {
      title: 'Scegli cosa eliminare',
      text: 'I residui sono raggruppati per tipo, con posizione e dimensione. Deseleziona ciò che vuoi tenere, o rimuovi solo i residui per reimpostare un’app.',
    },
    {
      title: 'Trova le app che non usi',
      text: 'Filtra per “Unused” (non aperte da 90 giorni) o “Large” (1 GB o più), ordina per nome o dimensione e guarda quando ogni app è stata aperta l’ultima volta.',
    },
    {
      title: 'Prima il Cestino',
      text: 'L’app e i suoi file vanno nel Cestino e puoi ripristinarli finché non lo svuoti.',
    },
    {
      title: 'App Apple protette',
      text: 'Le app integrate di Apple non sono in elenco, quindi non si possono rimuovere per errore. Ogni file passa inoltre lo stesso controllo di sicurezza del resto dell’app.',
    },
  ],
  stepsTitle: 'Disinstalla un’app per intero in tre passaggi',
  steps: [
    {
      title: 'Scegli l’app',
      text: 'Apri “Uninstaller” (disinstallazione) e scegli un’app. Usa “Unused”, “Large” o il campo di ricerca per trovare quelle da rimuovere.',
    },
    {
      title: 'Controlla i residui',
      text: 'Vedi versione, posizione, data dell’ultima apertura e ogni file di supporto, cache e preferenza, raggruppati per tipo.',
    },
    {
      title: 'Disinstalla',
      text: 'Fai clic su “Uninstall…” (disinstalla) e conferma. L’app e i file selezionati vanno insieme nel Cestino.',
    },
  ],
  compareTitle: 'MacDiskCleaner e gli altri modi per disinstallare',
  compareLead: 'Come gestiscono la disinstallazione le app che si confrontano più spesso.',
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
    { label: 'Disinstallazione delle app (rimuove i residui)', values: ['Pro', true, false, false] },
    { label: 'Mostra ogni residuo prima della rimozione', values: [true, true, false, false] },
    { label: 'Pulizia di file inutili e cache', values: [true, true, true, false] },
    { label: 'Ricerca dei duplicati', values: [true, true, false, false] },
    { label: 'Scansione dei malware', values: [false, true, false, false] },
  ],
  faq: [
    {
      q: 'Come disinstallo completamente un’app sul Mac?',
      a: 'Esci dall’app, trascinala da Applicazioni al Cestino, poi rimuovi i residui da ~/Library: Application Support, Caches, Preferences, Containers, Group Containers e Logs. La disinstallazione di MacDiskCleaner trova questi file per te e li rimuove con l’app in un solo passaggio.',
    },
    {
      q: 'Trascinare un’app nel Cestino la disinstalla?',
      a: 'Rimuove l’app, ma non i file che ha creato nella cartella Libreria. Cache, preferenze e file di supporto restano sul Mac finché non li elimini.',
    },
    {
      q: 'La disinstallazione è gratuita?',
      a: 'Fa parte di Pro ($12.99 una volta). Nella versione gratuita la Dashboard mostra comunque quante app hai e quanto spazio occupano con i loro dati.',
    },
    {
      q: 'Posso disinstallare le app integrate di Apple?',
      a: 'No. Le app che fanno parte di macOS, come Safari, sono protette dal sistema e MacDiskCleaner non le rimuove.',
    },
    {
      q: 'Quali app trova?',
      a: 'Le app nella cartella Applicazioni e nella tua cartella Applicazioni personale, comprese quelle in una sottocartella di primo livello. Le app di Apple vengono saltate e MacDiskCleaner non può disinstallare se stessa mentre è aperta.',
    },
    {
      q: 'Posso reimpostare un’app senza disinstallarla?',
      a: 'Sì. Deseleziona l’app e lascia selezionati i residui, poi fai clic su “Remove Selected…” (rimuovi selezionati). L’app resta installata e riparte da zero, come alla prima apertura.',
    },
    {
      q: 'E se rimuovo qualcosa per errore?',
      a: 'Tutto va prima nel Cestino. Apri il Cestino nel Finder, seleziona gli elementi e scegli Ripristina.',
    },
    {
      q: 'I file residui si possono eliminare senza rischi?',
      a: 'Per un’app che hai rimosso, sì: sono le sue cache, impostazioni e i suoi dati. Se pensi di reinstallarla e vuoi conservare le impostazioni, deseleziona le cartelle Preferences e Application Support prima di disinstallare.',
    },
  ],
  related: [
    { href: '/blog/how-to-delete-files-mac-wont-delete', label: 'File che non si eliminano sul Mac' },
    { href: '/blog/how-to-uninstall-apps-on-mac', label: 'Come disinstallare le app sul Mac' },
    { href: '/mac-cleaner', label: 'App di pulizia Mac' },
    { href: '/mac-optimizer', label: 'Ottimizzare lo spazio del Mac' },
  ],
  ctaTitle: 'Rimuovi le app nel modo completo',
  ctaText: 'Scarica gratis e scopri quanto spazio occupano davvero ogni app e i suoi residui.',
}
