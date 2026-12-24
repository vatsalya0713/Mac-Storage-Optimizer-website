import type { ToolCopy } from '@/content/pages/tools/types'

export const diskAnalyzerCopy: ToolCopy = {
  metaTitle: 'Analisi disco Mac: scopri cosa occupa spazio | MacDiskCleaner',
  metaDescription: 'Analisi gratuita del disco del Mac: scopri che cosa occupa spazio con una mappa a colori delle cartelle, trova in fretta i file grandi e rimuovili in sicurezza.',
  keywords: [
    'analisi disco mac',
    'analizzare spazio mac',
    'analisi spazio archiviazione mac',
    'analizzare spazio su disco mac',
    'utilizzo disco mac',
    'cosa occupa spazio sul mac',
    'mappa spazio disco mac',
    'programma analisi disco mac',
    'analisi spazio mac gratis',
  ],
  breadcrumb: 'Analisi dello spazio su disco',
  h1: 'Scopri esattamente che cosa',
  h1Accent: 'occupa spazio sul tuo Mac.',
  lead: 'MacDiskCleaner disegna il disco come blocchi colorati, grandi quanto lo spazio che usano. Individua le cartelle più pesanti in pochi secondi, entraci e rimuovi ciò che non ti serve direttamente dalla mappa.',
  heroPoints: ['Scansione gratuita', 'Mappa visiva delle cartelle', 'Elimina dalla mappa', 'Apple Silicon e Intel'],
  imageAlt: 'Analisi del disco in MacDiskCleaner con l’uso dello spazio del Mac per categoria',
  whatIsTitle: 'Che cos’è un’app di analisi del disco per Mac?',
  whatIsText: 'È un’app che scansiona il disco e mostra quanto spazio usa ogni cartella e ogni file, così vedi subito che cosa riempie il Mac. A differenza della schermata Spazio in Impostazioni di Sistema, mostra cartelle reali, comprese le cache nascoste e le grandi voci dei “Dati di sistema”, non solo categorie generiche.',
  featuresTitle: 'Tutto ciò che serve per capire il tuo spazio',
  featuresLead: 'Dalla panoramica a colpo d’occhio al singolo file che si mangia 40 GB.',
  features: [
    {
      title: 'Mappa Space Lens',
      text: 'Ogni cartella è un blocco grande quanto lo spazio che usa. Fai clic per ingrandire e torna indietro con un clic.',
    },
    {
      title: 'Spazio per categoria',
      text: 'App, documenti, foto, file di sviluppo, cache e Dati di sistema, ciascuno con la dimensione reale.',
    },
    { title: 'Ricerca dei file grandi', text: 'File oltre 100 MB, 500 MB, 1 GB o 5 GB, dal più pesante.' },
    {
      title: 'Ricerca a parole',
      text: 'Scrivi “video oltre 1 GB più vecchi di 6 mesi” e ottieni subito i file corrispondenti.',
    },
    {
      title: 'Rimuovi dalla mappa',
      text: 'Fai clic destro su un blocco per mostrarlo nel Finder o spostarlo nel Cestino dopo una conferma.',
    },
    {
      title: 'Attività del disco in tempo reale',
      text: 'Guarda la velocità di lettura e scrittura e lo spazio libero cambiare in tempo reale nel monitor.',
    },
  ],
  stepsTitle: 'Scopri che cosa usa il disco in tre passaggi',
  steps: [
    { title: 'Scansiona', text: 'Apri MacDiskCleaner e scansiona il disco di avvio o una cartella a scelta.' },
    {
      title: 'Esplora',
      text: 'Guarda i blocchi più grandi in Space Lens o ordina l’elenco per dimensione per vedere dove va lo spazio.',
    },
    {
      title: 'Libera spazio',
      text: 'Sposta nel Cestino ciò che non ti serve. Puoi ripristinare tutto finché non lo svuoti.',
    },
  ],
  compareTitle: 'MacDiskCleaner e le altre app di analisi del disco',
  compareLead: 'Come analizzano il disco le app che si confrontano più spesso.',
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
    { label: 'Mappa visiva delle cartelle', values: [true, true, false, true] },
    { label: 'Elimina dalla mappa', values: [true, true, false, true] },
    { label: 'Ricerca di file grandi e vecchi', values: [true, true, false, 'A mano, dalla mappa'] },
    { label: 'Ricerca dei duplicati', values: [true, true, false, false] },
    { label: 'Pulizia di file inutili e cache', values: [true, true, true, false] },
  ],
  faq: [
    {
      q: 'Come vedo che cosa occupa spazio sul Mac?',
      a: 'Apri il menu Apple → Impostazioni di Sistema → Generali → Spazio per un riepilogo per categoria. Per una vista cartella per cartella usa un’app di analisi come MacDiskCleaner: disegna ogni cartella in base alla dimensione, così vedi subito le più grandi e puoi aprirle per trovare i file che contengono.',
    },
    {
      q: 'Qual è la migliore app di analisi del disco per Mac?',
      a: 'Scegline una che mostri cartelle reali e ti permetta di intervenire in sicurezza. MacDiskCleaner unisce una mappa visiva alla pulizia di file grandi, duplicati e file inutili: scansione gratuita e pulizia illimitata a $12.99 una volta. DaisyDisk è una nota app basata solo sulla mappa e CleanMyMac include una mappa simile nel suo abbonamento.',
    },
    {
      q: 'Esiste un’app gratuita di analisi del disco per Mac?',
      a: 'Sì. MacDiskCleaner si scarica e scansiona gratis senza limiti di tempo, e la mappa, la ricerca e l’elenco dei file grandi sono gratuiti. Puoi anche pulire fino a 2 GB in totale senza pagare.',
    },
    {
      q: 'Perché i Dati di sistema sono così grandi sul mio Mac?',
      a: 'Comprendono cache, log, istantanee locali di Time Machine, backup di iPhone e file di supporto delle app. Un’app di analisi mostra quali di queste cartelle sono grandi. La nostra guida ai Dati di sistema spiega quali parti si possono rimuovere.',
    },
    {
      q: 'Un’app di analisi elimina file da sola?',
      a: 'No. MacDiskCleaner non rimuove mai nulla di propria iniziativa. Scegli tu che cosa togliere e tutto va prima nel Cestino, così puoi ripristinarlo.',
    },
    {
      q: 'Funziona con i dischi esterni?',
      a: 'Sì. Puoi scansionare qualsiasi cartella o disco collegato che macOS permette all’app di leggere. Per risultati completi sulla cartella Inizio, consenti l’Accesso completo al disco quando ti viene chiesto.',
    },
  ],
  related: [
    { href: '/mac-storage-cleaner', label: 'Pulizia dello spazio su Mac' },
    { href: '/large-file-finder-mac', label: 'Trovare i file grandi sul Mac' },
    { href: '/clear-system-data-mac', label: 'Come eliminare i Dati di sistema sul Mac' },
    {
      href: '/blog/mac-running-out-of-storage-fix-guide',
      label: 'Spazio quasi esaurito sul Mac? Come risolvere',
    },
    { href: '/mac-optimizer', label: 'Ottimizzare lo spazio del Mac' },
  ],
  ctaTitle: 'Scopri che cosa riempie il tuo Mac',
  ctaText: 'Scarica gratis, scansiona il disco e vedi ogni cartella per dimensione: non serve un account.',
}
