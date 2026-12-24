import type { ToolCopy } from '@/content/pages/tools/types'

export const largeFileFinderCopy: ToolCopy = {
  metaTitle: 'Trova i file grandi su Mac in pochi secondi | MacDiskCleaner',
  metaDescription: 'Trova i file più grandi del Mac in pochi secondi: filtra per 100 MB, 500 MB, 1 GB o 5 GB, individua i vecchi file che non apri mai e spostali nel Cestino in sicurezza.',
  keywords: [
    'trovare file grandi mac',
    'cercare file grandi mac',
    'trovare file pesanti mac',
    'file più grandi mac',
    'cercare file per dimensione mac',
    'eliminare file grandi mac',
    'file vecchi mac',
  ],
  breadcrumb: 'Ricerca dei file grandi',
  h1: 'Trova i file più grandi',
  h1Accent: 'nascosti nel tuo Mac.',
  lead: 'Di solito a riempire un Mac sono vecchi video, immagini disco, archivi e download dimenticati. MacDiskCleaner elenca ogni file grande per dimensione, e i file che non apri da mesi, così liberi gigabyte in pochi clic.',
  heroPoints: ['Scansione gratuita', 'Filtri fino a 5 GB', 'Ricerca dei file vecchi', 'Prima nel Cestino'],
  imageAlt: 'Ricerca dei file grandi in MacDiskCleaner con i file più pesanti del Mac ordinati per dimensione',
  whatIsTitle: 'Che cos’è un’app per trovare i file grandi?',
  whatIsText: 'È un’app che scansiona il Mac ed elenca i file oltre una dimensione scelta, dal più pesante, con la loro posizione. Pochi file enormi occupano spesso più spazio di migliaia di file piccoli, quindi è il modo più rapido per liberare spazio.',
  featuresTitle: 'File grandi, trovati in pochi secondi',
  featuresLead: 'Vedi prima i file che vale la pena rimuovere.',
  features: [
    { title: 'Filtri per dimensione', text: 'Mostra i file oltre 100 MB, 500 MB, 1 GB o 5 GB, dal più pesante.' },
    { title: 'File vecchi', text: 'File che non apri da molto tempo, da 30 giorni a 1 anno: scegli tu.' },
    {
      title: 'Ricerca a parole',
      text: 'Scrivi “video oltre 2 GB” o “zip più vecchi di un anno” e ottieni subito l’elenco.',
    },
    {
      title: 'Mappa Space Lens',
      text: 'Guarda dove si trovano i file grandi nelle tue cartelle con una mappa a colori basata sullo spazio usato.',
    },
    { title: 'Apri o mostra', text: 'Apri un file o mostralo nel Finder prima di decidere se rimuoverlo.' },
    {
      title: 'Prima il Cestino',
      text: 'I file rimossi vanno nel Cestino e puoi ripristinarli finché non lo svuoti.',
    },
  ],
  stepsTitle: 'Trova e rimuovi i file grandi in tre passaggi',
  steps: [
    { title: 'Scansiona', text: 'Scansiona la cartella Inizio o una cartella a scelta.' },
    {
      title: 'Filtra',
      text: 'Scegli una dimensione e vedi prima i file più pesanti, o passa a “Old Files” (file vecchi).',
    },
    { title: 'Rimuovi', text: 'Sposta nel Cestino ciò che non ti serve e recupera spazio.' },
  ],
  compareTitle: 'MacDiskCleaner e gli altri modi per trovare i file grandi',
  compareLead: 'Come trovano i file pesanti le app che si confrontano più spesso.',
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
    { label: 'Ricerca di file grandi e vecchi', values: [true, true, false, 'A mano, dalla mappa'] },
    { label: 'Mappa visiva delle cartelle', values: [true, true, false, true] },
    { label: 'Ricerca dei duplicati', values: [true, true, false, false] },
    { label: 'Pulizia di file inutili e cache', values: [true, true, true, false] },
    {
      label: 'Opzione gratuita',
      values: [
        'Scansione completa + 2 GB di pulizia, senza scadenza',
        'Prova di 7 giorni',
        'Completamente gratuita',
        'La prova scansiona ma non elimina',
      ],
    },
  ],
  faq: [
    {
      q: 'Come trovo i file grandi sul Mac?',
      a: 'Nel Finder premi ⌘F, scegli Tipo → Altro → Dimensione file e imposta un valore maggiore di 1 GB. Anche in Impostazioni di Sistema → Generali → Spazio → Documenti puoi vedere i file grandi. MacDiskCleaner elenca in un solo posto tutti i file grandi del Mac, dal più pesante.',
    },
    {
      q: 'Quali file grandi si possono eliminare senza rischi?',
      a: 'Vecchi installer (.dmg, .pkg), archivi già estratti, video scaricati e già visti e vecchi backup di iPhone di solito si possono eliminare. Evita i file nelle cartelle di sistema e all’interno delle app: MacDiskCleaner li blocca per te.',
    },
    {
      q: 'La ricerca dei file grandi è gratuita?',
      a: 'Sì, trovarli lo è. Scansione ed elenco dei file grandi e vecchi sono gratuiti senza limiti di tempo. Spostare i file grandi nel Cestino dall’elenco fa parte di Pro ($12.99 una volta); i file vecchi rientrano nei 2 GB di pulizia gratuita.',
    },
    {
      q: 'Posso annullare l’eliminazione di un file grande?',
      a: 'Sì. MacDiskCleaner sposta i file nel Cestino. Puoi ripristinarli dalla schermata “Recently Deleted” (eliminati di recente) o dal Cestino del Finder finché non lo svuoti.',
    },
    {
      q: 'Perché non vedo alcune cartelle?',
      a: 'macOS protegge alcune cartelle finché non consenti l’Accesso completo al disco. Concedilo in Impostazioni di Sistema → Privacy e sicurezza → Accesso completo al disco per includere Scrivania, Documenti e Download.',
    },
  ],
  related: [
    { href: '/blog/find-delete-large-files-mac', label: 'Come trovare ed eliminare i file grandi sul Mac' },
    { href: '/disk-space-analyzer-mac', label: 'Analisi dello spazio su disco del Mac' },
    { href: '/duplicate-file-finder-mac', label: 'Trova file duplicati per Mac' },
    {
      href: '/blog/mac-running-out-of-storage-fix-guide',
      label: 'Spazio quasi esaurito sul Mac? Come risolvere',
    },
  ],
  ctaTitle: 'Trova i tuoi file più grandi',
  ctaText: 'Scarica gratis e scopri in pochi secondi i file più grandi del Mac.',
}
