import type { SecurityCopy } from '@/content/pages/security'

export const securityCopy: SecurityCopy = {
  metaTitle: 'MacDiskCleaner è sicura? Come protegge i tuoi file e la privacy',
  metaDescription: 'MacDiskCleaner sposta tutto nel Cestino, blocca i percorsi di sistema protetti, scansiona in locale senza caricare nulla e pubblica un checksum per ogni versione.',
  breadcrumb: 'Sicurezza e privacy',
  h1: 'Fatta per',
  h1Accent: 'meritare fiducia.',
  lead: 'Un’app di pulizia serve solo se puoi affidarle i tuoi file. Ecco esattamente come MacDiskCleaner li protegge.',
  promises: [
    {
      title: 'Tutto va prima nel Cestino',
      text: 'Nessun file viene cancellato subito. La pulizia usa il Cestino di macOS, quindi puoi ripristinare ciò che rimuovi finché non lo svuoti.',
    },
    {
      title: 'I percorsi protetti sono intoccabili',
      text: 'Cartelle di sistema, portachiavi, preferenze e database della privacy sono in un elenco di blocco fisso. Ogni eliminazione viene confrontata con l’elenco subito prima di avvenire, da qualunque schermata tu l’abbia avviata.',
    },
    {
      title: 'Approvi tu ogni eliminazione',
      text: 'Nulla viene rimosso senza che tu lo veda. Progetti recenti, archivi Xcode ed elementi simili sono contrassegnati “Review first” (controlla prima) e non vengono selezionati.',
    },
    {
      title: 'La scansione resta sul tuo Mac',
      text: 'Nomi, percorsi e contenuti dei file vengono analizzati in locale e mai caricati. Le uniche connessioni sono l’attivazione della licenza, il pagamento, il controllo degli aggiornamenti e, nel piano gratuito, il totale dello spazio pulito (un numero, senza dettagli sui file).',
    },
    {
      title: 'Scegli tu che cosa scansionare',
      text: 'Seleziona tutta la cartella Inizio o solo le cartelle che vuoi. I risultati restano solo sul tuo Mac e si possono cancellare in qualsiasi momento.',
    },
    {
      title: 'Aggiornamenti verificati',
      text: 'Ogni versione pubblica un checksum SHA-256. L’aggiornamento integrato rifiuta di installare un download che non corrisponde.',
    },
  ],
  sizeTitle: 'Perché il download è di soli {size} MB?',
  sizeText: 'Perché è davvero nativa. MacDiskCleaner è scritta in Swift e SwiftUI, i linguaggi di Apple per macOS, e usa direttamente le API integrate per i file e il Cestino. Non contiene un motore di browser né un runtime: un download piccolo è proprio ciò che ci si aspetta da un’utility Mac nativa e mirata.',
  verifyTitle: 'Verifica il download',
  verifyText: 'Versione {version}. Confronta questo checksum con il tuo file usando il comando di Terminale qui sotto.',
  notarizedNote: 'MacDiskCleaner viene distribuita direttamente da questo sito, firmata con un Apple Developer ID e autenticata da Apple: ogni versione viene controllata dal servizio di autenticazione di Apple prima della pubblicazione, quindi macOS la riconosce come proveniente da uno sviluppatore identificato. Gli aggiornamenti si installano dall’app e ogni download viene confrontato con il suo checksum SHA-256.',
  faq: [
    {
      q: 'MacDiskCleaner può eliminare file di sistema?',
      a: 'No. Cartelle di sistema, portachiavi, preferenze e database della privacy sono in un elenco di blocco controllato subito prima di ogni eliminazione, quindi non possono mai essere rimossi, nemmeno per errore.',
    },
    {
      q: 'Posso annullare una pulizia?',
      a: 'Sì. Tutto viene spostato nel Cestino: aprilo e usa Ripristina, finché non lo svuoti.',
    },
    {
      q: 'Serve l’Accesso completo al disco?',
      a: 'È facoltativo. Senza, la scansione salta le cartelle protette da macOS (come i dati di Mail e Safari). Con l’accesso, vede anche quelle. Puoi concederlo o revocarlo in qualsiasi momento in Impostazioni di Sistema → Privacy e sicurezza → Accesso completo al disco.',
    },
    {
      q: 'Quali dati escono dal mio Mac?',
      a: 'Solo la chiave di licenza e un ID hardware cifrato con hash durante l’attivazione, la quantità totale di spazio pulito nel piano gratuito (un solo numero), la pagina di pagamento quando acquisti e un controllo della versione per gli aggiornamenti. Nomi, percorsi e contenuti dei file non vengono mai inviati.',
    },
  ],
}
