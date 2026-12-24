import type { ToolCopy } from '@/content/pages/tools/types'

export const duplicateFinderCopy: ToolCopy = {
  metaTitle: 'Trova file duplicati su Mac e rimuovi le copie | MacDiskCleaner',
  metaDescription: 'Trova i file duplicati sul Mac confrontando il contenuto, non solo il nome. Una copia resta sempre, le altre vanno nel Cestino. Scansione gratuita.',
  keywords: [
    'trova file duplicati mac',
    'trovare file doppi mac',
    'eliminare file duplicati mac',
    'cancellare file doppi mac',
    'trova duplicati mac gratis',
    'pulizia duplicati mac',
    'foto e file duplicati mac',
  ],
  breadcrumb: 'Ricerca dei file duplicati',
  h1: 'Trova i file duplicati sul Mac',
  h1Accent: 'e tieni una sola copia.',
  lead: 'MacDiskCleaner confronta il contenuto dei file per trovare copie identiche ovunque sul Mac – download, documenti, foto, video e archivi – e sceglie già la copia migliore da tenere, così rimuovi solo quelle in più.',
  heroPoints: ['Confronto del contenuto', 'Una copia resta sempre', 'Scansione gratuita', 'Prima nel Cestino'],
  imageAlt: 'Ricerca dei duplicati in MacDiskCleaner con i file identici raggruppati e la copia da tenere contrassegnata',
  whatIsTitle: 'Che cos’è un’app per trovare i duplicati?',
  whatIsText: 'È un’app che cerca file con lo stesso identico contenuto, anche se nomi o cartelle sono diversi, e li raggruppa per farti eliminare le copie in più. Confrontando il contenuto, e non solo nome o dimensione, due file diversi non vengono mai trattati come uguali.',
  featuresTitle: 'Duplicati, gestiti con attenzione',
  featuresLead: 'Fatta per proteggere la copia che ti serve davvero.',
  features: [
    {
      title: 'Confronto del contenuto',
      text: 'I file si confrontano tramite un’impronta del contenuto, quindi file diversi con lo stesso nome non vengono mai segnalati.',
    },
    {
      title: 'Tieni la copia giusta',
      text: 'In ogni gruppo una copia è contrassegnata “Keep” (tieni) e non si può selezionare, quindi non puoi eliminarle tutte per sbaglio.',
    },
    {
      title: 'Vedi quanto recuperi',
      text: 'Ogni gruppo mostra quanto spazio liberi togliendo le copie in più, così sai dove conviene.',
    },
    {
      title: 'Qualsiasi tipo di file',
      text: 'Foto, video, musica, PDF, installer e archivi, ovunque nelle cartelle che scansioni.',
    },
    { title: 'Apri o mostra', text: 'Apri qualsiasi copia o mostrala nel Finder prima di decidere.' },
    {
      title: 'Prima il Cestino',
      text: 'Le copie in più vanno nel Cestino e puoi ripristinarle finché non lo svuoti.',
    },
  ],
  stepsTitle: 'Rimuovi i duplicati in tre passaggi',
  steps: [
    { title: 'Scansiona', text: 'Scansiona la cartella Inizio o scegli le cartelle da controllare.' },
    {
      title: 'Controlla i gruppi',
      text: 'Ogni gruppo mostra tutte le copie, la loro posizione e quella che verrà tenuta.',
    },
    { title: 'Rimuovi le copie in più', text: 'Sposta le copie in più nel Cestino e recupera spazio.' },
  ],
  compareTitle: 'MacDiskCleaner e le altre app per i duplicati',
  compareLead: 'Come gestiscono i duplicati le app che si confrontano più spesso.',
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
    { label: 'Ricerca dei duplicati', values: [true, true, false, false] },
    { label: 'Ricerca di file grandi e vecchi', values: [true, true, false, 'A mano, dalla mappa'] },
    { label: 'Pulizia di file inutili e cache', values: [true, true, true, false] },
    { label: 'Pulizia per sviluppatori (Xcode, node_modules…)', values: [true, 'In parte', false, false] },
  ],
  faq: [
    {
      q: 'Come trovo i file duplicati sul Mac?',
      a: 'macOS non ha una ricerca integrata dei file duplicati (Foto unisce solo le foto doppie nella propria libreria). Il modo più rapido è un’app come MacDiskCleaner, che confronta il contenuto dei file nelle cartelle scelte e raggruppa le copie.',
    },
    {
      q: 'È sicuro eliminare i file duplicati?',
      a: 'Sì, purché resti una copia e i file siano davvero identici. MacDiskCleaner raggruppa solo file con lo stesso contenuto, tiene sempre una copia e sposta le altre nel Cestino, così puoi ripristinarle.',
    },
    {
      q: 'Esiste un’app gratuita per trovare i duplicati su Mac?',
      a: 'Sì. MacDiskCleaner trova i duplicati gratis senza limiti di tempo e puoi rimuoverne fino a 2 GB in totale senza pagare. Pro ($12.99 una volta) toglie il limite.',
    },
    {
      q: 'Trova anche le foto doppie?',
      a: 'Trova i file immagine e video identici nelle cartelle. Per le foto dentro l’app Foto usa il suo album dedicato ai duplicati, che le unisce in sicurezza nella libreria.',
    },
    {
      q: 'Quale copia viene tenuta?',
      a: 'MacDiskCleaner suggerisce la copia da tenere, di solito quella nella posizione più sensata, per esempio Documenti anziché Download, e tu scegli quali delle altre rimuovere.',
    },
    {
      q: 'I file con lo stesso nome contano come duplicati?',
      a: 'No. Due file vengono raggruppati solo se il contenuto è identico. I file con lo stesso nome ma contenuto diverso non vengono toccati.',
    },
  ],
  related: [
    { href: '/blog/find-duplicate-files-mac', label: 'Come trovare i file duplicati su un MacBook' },
    { href: '/blog/duplicate-photos-mac', label: 'Come eliminare le foto doppie sul Mac' },
    { href: '/large-file-finder-mac', label: 'Trovare i file grandi sul Mac' },
    { href: '/disk-space-analyzer-mac', label: 'Analisi dello spazio su disco del Mac' },
    { href: '/mac-cleaner', label: 'App di pulizia Mac' },
  ],
  ctaTitle: 'Trova le copie che non ti servono',
  ctaText: 'Scarica gratis, scansiona il Mac e scopri quanto spazio occupano i duplicati.',
}
