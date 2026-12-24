import type { DownloadsCopy } from '@/content/pages/downloads'

export const downloadsCopy: DownloadsCopy = {
  metaTitle: 'Scarica MacDiskCleaner per Mac — Gratis, Apple Silicon e Intel',
  metaDescription: 'Scarica gratis l’ultima versione di MacDiskCleaner per Mac Apple Silicon e Intel con macOS 12 o successivo. Nessun account, checksum SHA-256 verificabile.',
  breadcrumb: 'Scarica',
  h1: 'Un solo download.',
  h1Accent: 'Per ogni Mac.',
  lead: 'MacDiskCleaner è un’unica app universale, compilata in modo nativo per Apple Silicon e Intel. Nessuna versione da scegliere: è veloce su qualsiasi Mac tu abbia.',
  versionLine: 'Versione {version} · {size} MB · pubblicata il {date}',
  whatsNew: 'Novità',
  verify: 'Verifica il checksum',
  recommended: 'CONSIGLIATO · FIRMATA E AUTENTICATA DA APPLE',
  dmgTitle: 'Scarica e installa in 3 passaggi',
  dmgText: 'Firmata con un Apple Developer ID e autenticata da Apple. Apri il download, trascina MacDiskCleaner in Applicazioni e aprila: non servono né Terminale né password di amministratore.',
  dmgButton: 'Scarica MacDiskCleaner',
  steps: [
    {
      title: 'Scarica',
      text: 'Fai clic sul pulsante qui sopra. Il file universale pesa circa 8 MB e funziona su Apple Silicon e Intel.',
    },
    {
      title: 'Trascina in Applicazioni',
      text: 'Apri il file scaricato e trascina MacDiskCleaner sulla cartella Applicazioni.',
    },
    {
      title: 'Aprila',
      text: 'Avviala da Applicazioni o dal Launchpad. macOS può chiedere una volta conferma per un’app scaricata da internet: fai clic su Apri.',
    },
  ],
  trust: '<b>Autenticata da Apple.</b> Ogni versione viene controllata dal servizio di autenticazione di Apple prima della pubblicazione. Gli aggiornamenti si installano dall’app e vengono verificati con un checksum pubblicato.',
  terminalTitle: 'Preferisci il Terminale?',
  terminalText: 'Una riga scarica l’ultima versione, controlla il checksum SHA-256 pubblicato, la installa in Applicazioni e la apre. Comodo per configurare più Mac.',
  terminalHint: 'Apri Terminale (Applicazioni → Utility), incolla e premi Invio.',
  viewScript: 'Vedi lo script',
  reqTitle: 'Requisiti di sistema',
  requirements: [
    'macOS 12 Monterey o successivo',
    'Processore Apple Silicon (M1 o successivo) o Intel',
    'Circa 50 MB di spazio libero su disco',
    'Nessun account né registrazione',
  ],
  afterTitle: 'Dopo l’installazione: la prima scansione',
  afterSteps: [
    {
      title: 'Consenti l’Accesso completo al disco (facoltativo)',
      text: 'macOS nasconde alcune cartelle, come Safari, Mail e alcuni dati delle app, finché non consenti l’accesso. L’app mostra un avviso con il pulsante “Open Settings” (apri impostazioni). Non viene caricato nulla e puoi saltare questo passaggio.',
    },
    {
      title: 'Avvia una scansione',
      text: 'Le viste Dashboard e Storage (spazio) mostrano che cosa occupa il disco, per categoria. Space Lens elenca le cartelle per dimensione, così vedi dove è finito lo spazio.',
    },
    {
      title: 'Controlla i risultati',
      text: 'Guarda duplicati, file grandi e vecchi, vecchi download, file inutili e dati di sviluppo. Ogni elemento mostra dimensione e posizione: decidi tu cosa eliminare.',
    },
    {
      title: 'Pulisci in sicurezza',
      text: 'I file rimossi vanno prima nel Cestino. Hai cambiato idea? Ripristinali da “Recently Deleted” (eliminati di recente). La versione gratuita pulisce fino a 2 GB in totale.',
    },
  ],
  faq: [
    {
      q: 'Il download è gratuito?',
      a: 'Sì. Il download è gratuito e la versione gratuita non scade mai: scansiona tutto e pulisci fino a 2 GB in totale senza pagare. Pro è un’aggiunta facoltativa da $12.99, una volta sola.',
    },
    {
      q: 'Quale versione mi serve per un Mac serie M o Intel?',
      a: 'Ce n’è una sola. L’app è universale e contiene codice nativo per Apple Silicon e Intel, quindi lo stesso download funziona in modo nativo su entrambi.',
    },
    {
      q: 'macOS mostrerà un avviso all’apertura?',
      a: 'MacDiskCleaner è firmata con un Apple Developer ID e autenticata da Apple, quindi non vedrai gli avvisi “sviluppatore non identificato” o “impossibile verificare”. Alla prima apertura macOS chiede conferma per un’app scaricata da internet: è normale per le app fuori dall’App Store. Fai clic su Apri.',
    },
    {
      q: 'Come aggiorno MacDiskCleaner?',
      a: 'L’app cerca gli aggiornamenti da sola e li installa con un clic, quindi non devi più scaricarla dal sito.',
    },
    {
      q: 'Come la disinstallo?',
      a: 'Esci dall’app e trascina MacDiskCleaner da Applicazioni al Cestino. Le impostazioni sono in ~/Library/Application Support/MacStorageOptimizer e si rimuovono allo stesso modo.',
    },
    {
      q: 'È sicuro scaricare MacDiskCleaner?',
      a: 'Sì. Ogni versione è firmata con un Apple Developer ID e autenticata da Apple, e il checksum SHA-256 è pubblicato nella pagina Sicurezza. Il download contiene solo l’app: niente pubblicità, niente software aggiuntivo, nessun account.',
    },
    {
      q: 'Serve l’Accesso completo al disco?',
      a: 'No, è facoltativo. Senza, l’app scansiona comunque le tue cartelle utente, ma macOS nasconde alcune posizioni come i dati di Safari e Mail. Puoi consentirlo in seguito dall’avviso nell’app o in Impostazioni di Sistema › Privacy e sicurezza › Accesso completo al disco.',
    },
    {
      q: 'Posso installarla su più Mac?',
      a: 'Sì. La versione gratuita si può installare su quanti Mac vuoi. Una licenza Pro ($12.99) si attiva su un Mac, il piano Famiglia ($24.99) su un massimo di cinque.',
    },
  ],
}
