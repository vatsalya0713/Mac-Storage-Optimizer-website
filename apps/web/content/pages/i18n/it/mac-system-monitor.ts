import type { ToolCopy } from '@/content/pages/tools/types'

export const macSystemMonitorCopy: ToolCopy = {
  metaTitle: 'Monitor di sistema Mac gratis: CPU e memoria | MacDiskCleaner',
  metaDescription: 'Monitor di sistema gratuito per Mac: CPU, pressione della memoria, disco, rete, stato e temperatura della batteria, app più attive e widget con avvisi intelligenti.',
  keywords: [
    'monitor di sistema mac',
    'monitor cpu mac',
    'monitor sistema barra dei menu mac',
    'alternativa a monitoraggio attività mac',
    'controllare stato batteria mac',
    'temperatura mac monitor',
    'monitor memoria mac',
    'monitor prestazioni mac gratis',
  ],
  breadcrumb: 'Monitor di sistema Mac',
  h1: 'Scopri che cosa fa il Mac,',
  h1Accent: 'a colpo d’occhio.',
  lead: 'Il monitor di MacDiskCleaner mostra in tempo reale CPU, pressione della memoria, disco, rete, stato e temperatura della batteria, ordina le app che consumano di più e ti avvisa dalla barra dei menu prima che il Mac rallenti o si riempia.',
  heroPoints: ['Gratis', 'Widget nella barra dei menu', 'Avvisi intelligenti', 'Apple Silicon e Intel'],
  imageAlt: 'Monitor di MacDiskCleaner con CPU, memoria, disco, rete, batteria e app principali in tempo reale',
  whatIsTitle: 'Perché usare un monitor di sistema sul Mac?',
  whatIsText: 'Monitoraggio Attività mostra ogni processo: è molto da leggere quando vuoi solo sapere perché la ventola è rumorosa o il Mac è lento. Un monitor di sistema riunisce in una schermata i valori che contano – CPU, pressione della memoria, swap, attività del disco, batteria e temperatura –, indica l’app responsabile e ti avvisa quando qualcosa richiede attenzione.',
  featuresTitle: 'Tutto ciò che conta, in una sola schermata',
  featuresLead: 'Valori in tempo reale, le app responsabili e un avviso quando serve.',
  features: [
    {
      title: 'CPU e memoria, in tempo reale',
      text: 'CPU divisa tra utente e sistema, memoria divisa tra app, wired e compressa, più pressione della memoria e swap.',
    },
    {
      title: 'Disco e rete',
      text: 'Lettura e scrittura del disco, download e upload di rete, aggiornati ogni 2 secondi.',
    },
    {
      title: 'Stato della batteria',
      text: 'Carica, stato di ricarica, numero di cicli e stato della batteria in un’unica scheda.',
    },
    {
      title: 'Temperatura',
      text: '“Normal” (normale), “Warm” (tiepido) o “Hot” (caldo) a colpo d’occhio, con un avviso quando il Mac si surriscalda.',
    },
    {
      title: 'App principali',
      text: 'Le app che usano più CPU, memoria o disco. La versione gratuita mostra le prime 3; Pro le mostra tutte e permette di chiuderle.',
      pro: true,
    },
    {
      title: 'Widget nella barra dei menu e avvisi',
      text: 'Spazio libero, CPU, memoria o batteria accanto all’orologio, più avvisi per memoria scarsa, app che occupano la CPU, Mac caldo e disco quasi pieno.',
    },
  ],
  stepsTitle: 'Scopri perché il Mac è lento in tre passaggi',
  steps: [
    { title: 'Apri il monitor', text: 'Oppure fai clic sull’icona nella barra dei menu per la vista rapida.' },
    {
      title: 'Individua la causa',
      text: 'Pressione della memoria alta, CPU occupata o Mac caldo, e l’app responsabile.',
    },
    {
      title: 'Risolvi',
      text: 'Chiudi l’app, libera spazio per lo swap o rimuovi gli elementi login che non ti servono.',
    },
  ],
  compareTitle: 'Monitoraggio del sistema: MacDiskCleaner e le altre app per Mac',
  compareLead: 'Uno sguardo onesto alle app che si confrontano più spesso.',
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
    { label: 'Pressione della memoria in tempo reale', values: [true, true, false, false] },
    { label: 'App che usano più memoria', values: [true, true, false, false] },
    { label: 'Avvisi di memoria scarsa', values: [true, true, false, false] },
    { label: 'Nessun abbonamento', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Esiste un monitor di sistema gratuito per Mac?',
      a: 'Sì. Il monitor di MacDiskCleaner, il widget nella barra dei menu e gli avvisi intelligenti sono gratuiti. Pro ($12.99 una volta) aggiunge 15 minuti di cronologia, tutte le app nell’elenco e la loro chiusura dal monitor.',
    },
    {
      q: 'Come controllo lo stato della batteria sul Mac?',
      a: 'Apri Impostazioni di Sistema ▸ Batteria e fai clic sul pulsante delle informazioni accanto allo stato della batteria, oppure apri il monitor di MacDiskCleaner per vedere insieme carica, cicli e stato.',
    },
    {
      q: 'Come vedo CPU e memoria nella barra dei menu?',
      a: 'Attiva il widget in MacDiskCleaner, in Settings ▸ Alerts & Menu Bar (Impostazioni ▸ Avvisi e barra dei menu), e scegli se mostrare spazio libero, CPU, memoria o batteria accanto all’icona.',
    },
    {
      q: 'Perché il mio Mac si scalda?',
      a: 'Di solito un’app tiene occupata la CPU: un pannello del browser, l’esportazione di un video o un processo bloccato. Il monitor mostra l’app principale; chiuderla o riavviarla di norma raffredda il Mac.',
    },
    {
      q: 'Il monitor rallenta il Mac?',
      a: 'No. Legge i contatori di sistema ogni 2 secondi, usando una minima parte della CPU.',
    },
  ],
  related: [
    { href: '/blog/see-ram-usage-mac-menu-bar', label: 'Vedere l’uso della RAM nella barra dei menu' },
    { href: '/blog/find-app-slowing-down-mac', label: 'Quale app rallenta il mio Mac?' },
    { href: '/blog/what-is-draining-battery-mac', label: 'Che cosa consuma la batteria del MacBook?' },
    { href: '/blog/activity-monitor-alternative-mac', label: 'Alternativa a Monitoraggio Attività' },
    { href: '/blog/mac-menu-bar-system-monitor', label: 'Guida al monitor di sistema nella barra dei menu' },
    { href: '/mac-memory-cleaner', label: 'Pulizia memoria Mac' },
    { href: '/blog/speed-up-mac', label: 'Come velocizzare un Mac lento' },
    { href: '/blog/how-to-free-up-memory-on-mac', label: 'Come liberare memoria sul Mac' },
  ],
  ctaTitle: 'Scopri perché il Mac rallenta',
  ctaText: 'Scarica gratis e attiva il widget nella barra dei menu. Non serve un account.',
}
