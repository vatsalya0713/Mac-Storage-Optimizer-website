import type { ToolCopy } from '@/content/pages/tools/types'

export const macMemoryCleanerCopy: ToolCopy = {
  metaTitle: 'Pulizia memoria Mac (gratis) per MacBook: scopri chi usa la RAM',
  metaDescription: 'Pulizia memoria gratuita per MacBook Air e MacBook Pro: vedi la pressione della memoria, le app che usano più RAM e ricevi un avviso se scarseggia. Senza abbonamento.',
  keywords: [
    'pulizia memoria macbook',
    'pulizia memoria macbook gratis',
    'pulire ram macbook',
    'pulizia memoria macbook air',
    'pulizia memoria macbook pro',
    'pulizia memoria mac',
    'pulizia memoria mac gratis',
    'pulizia memoria mac download',
    'liberare ram mac',
    'pulire ram mac',
    'app pulizia memoria mac',
    'programma pulizia mac',
    'programma pulizia mac gratis',
  ],
  breadcrumb: 'Pulizia memoria Mac',
  h1: 'Una pulizia memoria per Mac',
  h1Accent: 'che ti dice chi usa davvero la RAM.',
  lead: 'MacDiskCleaner mostra la pressione della memoria come la misura macOS, ordina le app che ne usano di più e ti avvisa prima che il Mac rallenti. Chiudi l’app giusta con un clic dalla barra dei menu e tieni abbastanza spazio libero sul disco per lo swap di macOS.',
  heroPoints: [
    'Download gratuito',
    'Pressione della memoria in tempo reale',
    'Avvisi di memoria scarsa',
    'Nessun abbonamento',
  ],
  imageAlt: 'MacDiskCleaner con uso e pressione della memoria e le app che usano più RAM su un Mac',
  whatIsTitle: 'Che cosa fa un’app di pulizia memoria per Mac?',
  whatIsText: 'macOS usa di proposito la RAM libera per tenere i file nella cache e le app veloci: avere poca memoria “libera” è normale. A rallentare il Mac è la pressione della memoria: quando le app chiedono più RAM di quella disponibile, macOS la comprime e la scambia con il disco. Una buona app mostra questa pressione, indica chi la causa e ti permette di chiuderlo. Gli strumenti che “svuotano” la RAM gettano solo cache che macOS ricarica un attimo dopo.',
  featuresTitle: 'Tutto ciò che serve per tenere d’occhio la memoria',
  featuresLead: 'Dati in tempo reale, le app responsabili e un avviso prima che diventi un problema.',
  features: [
    {
      title: 'Pressione della memoria, in tempo reale',
      text: 'Memoria usata, compressa e in swap, con gli stessi livelli verde, giallo e rosso di Monitoraggio Attività.',
    },
    {
      title: 'App che usano più RAM',
      text: 'Vedi, già ordinate, le app e i processi di supporto che usano più memoria in questo momento.',
    },
    {
      title: 'Avviso di memoria scarsa',
      text: 'Una breve notifica quando la memoria scarseggia, così chiudi qualcosa prima che il Mac si blocchi.',
    },
    {
      title: 'Widget nella barra dei menu',
      text: 'Memoria, CPU, batteria e rete a un clic, e se vuoi la percentuale di memoria accanto all’icona.',
    },
    {
      title: 'Chiudi le app pesanti con un clic',
      text: 'Chiudi l’app che usa più memoria direttamente dal pannello della barra dei menu.',
      pro: true,
    },
    {
      title: 'Spazio libero per lo swap',
      text: 'A macOS serve spazio libero sul disco per scambiare la memoria. Elimina file inutili, duplicati e file grandi perché ne abbia sempre.',
    },
  ],
  stepsTitle: 'Libera memoria sul Mac in tre passaggi',
  steps: [
    {
      title: 'Guarda',
      text: 'Apri il monitor o fai clic sull’icona nella barra dei menu per vedere la pressione della memoria e le app che ne usano di più.',
    },
    {
      title: 'Chiudi',
      text: 'Chiudi l’app o i pannelli del browser che usano più memoria. Se c’è lavoro non salvato, ti viene chiesto prima.',
    },
    {
      title: 'Fai spazio',
      text: 'Se lo swap è alto e il disco è quasi pieno, libera spazio perché macOS possa usarlo senza rallentare.',
    },
  ],
  compareTitle: 'Memoria: MacDiskCleaner e le altre app di pulizia Mac',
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
    { label: 'Libera spazio su disco per lo swap', values: [true, true, 'In parte', true] },
    { label: 'Nessun abbonamento', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Esiste un’app gratuita di pulizia memoria per Mac?',
      a: 'Sì. MacDiskCleaner si scarica gratis: il monitor della memoria in tempo reale, il widget nella barra dei menu e gli avvisi di memoria scarsa sono gratuiti. Pro, $12.99 una volta sola, aggiunge la chiusura delle app pesanti dalla barra dei menu, la cronologia completa del monitor e la pulizia illimitata.',
    },
    {
      q: 'Come libero RAM sul Mac?',
      a: 'Chiudi le app che usano più memoria (spesso un browser con molti pannelli), riavvia quelle aperte da giorni e togli gli elementi login che non ti servono. Se la pressione della memoria resta alta ogni giorno, forse al Mac serve più RAM per il tuo lavoro.',
    },
    {
      q: 'Le app che puliscono la RAM del Mac funzionano davvero?',
      a: 'Non come promettono. “Svuotare” la RAM elimina cache che macOS riempie di nuovo in pochi minuti e può rallentare il Mac per un po’. Ciò che aiuta è vedere quale app causa la pressione della memoria e chiuderla.',
    },
    {
      q: 'Perché il Mac dice di avere poca memoria libera?',
      a: 'macOS tiene di proposito la RAM piena di file nella cache, perché la memoria inutilizzata è sprecata. Guarda invece la pressione della memoria: verde va bene, giallo significa che il Mac sta lavorando molto, rosso che le app chiedono più memoria di quella disponibile.',
    },
    {
      q: 'Poco spazio sul disco può rallentare il Mac?',
      a: 'Sì. Quando la memoria non basta, macOS usa il disco di avvio per lo swap. Con poco spazio libero, lo swap rallenta tutto. Tieni libero almeno il 10–15% del disco.',
    },
    {
      q: 'È sicuro scaricare MacDiskCleaner?',
      a: 'Sì. È firmata con un Apple Developer ID e autenticata da Apple, lavora solo sul tuo Mac e sposta nel Cestino ciò che pulisce, così puoi ripristinarlo.',
    },
    {
      q: 'Qual è la migliore app di pulizia memoria per MacBook?',
      a: 'Quella che mostra la pressione della memoria e le app che ne usano di più, invece di svuotare la RAM. MacDiskCleaner lo fa gratis in un widget nella barra dei menu e ti avvisa quando la memoria scarseggia. Pro, $12.99 una volta, aggiunge la chiusura delle app pesanti dalla barra dei menu e una cronologia più lunga.',
    },
    {
      q: 'Un MacBook Air da 8 GB ha bisogno di pulizia della memoria?',
      a: 'Gli è utile un monitor della memoria. Con 8 GB, un browser e qualche app di chat possono riempirla: vedere la pressione della memoria e l’app più pesante aiuta a decidere che cosa chiudere prima che il Mac rallenti.',
    },
  ],
  related: [
    { href: '/blog/macbook-memory-cleaner', label: 'Pulizia memoria per MacBook: guida passo passo' },
    { href: '/mac-storage-cleaner', label: 'Pulizia dello spazio su Mac' },
    { href: '/mac-system-monitor', label: 'Monitor di sistema per Mac' },
    { href: '/blog/how-to-free-up-memory-on-mac', label: 'Come liberare memoria sul Mac' },
    { href: '/blog/mac-memory-pressure-explained', label: 'La pressione della memoria sul Mac, spiegata' },
    { href: '/blog/best-mac-memory-cleaner-free', label: 'Le migliori app gratuite di pulizia memoria per Mac' },
    {
      href: '/blog/run-out-of-application-memory-mac',
      label: '“Il sistema ha esaurito la memoria per le applicazioni”',
    },
    { href: '/blog/speed-up-mac', label: 'Come velocizzare un Mac lento' },
  ],
  ctaTitle: 'Scopri chi usa davvero la memoria del Mac',
  ctaText: 'Scarica gratis, fai clic sull’icona nella barra dei menu e trova l’app che ti rallenta: non serve un account.',
  stats: [
    { value: 'Gratis', label: 'monitor e avvisi della memoria' },
    { value: 'Dal vivo', label: 'pressione della memoria, come in Monitoraggio Attività' },
    { value: '$12.99', label: 'Pro con pagamento unico, senza abbonamento' },
    { value: 'M1+ e Intel', label: 'macOS 12 o successivo' },
  ],
  highlights: {
    title: 'Che cosa usa la memoria su un MacBook',
    lead: 'Valori tipici che vediamo. Il monitor mostra quelli reali del tuo Mac, in tempo reale.',
    items: [
      {
        title: 'Pannelli del browser',
        size: 'Spesso 2–8 GB',
        text: 'Ogni pannello funziona come una piccola app. Video, app web e decine di pannelli aperti si sommano in fretta.',
      },
      {
        title: 'App di chat e riunioni',
        size: 'Spesso 0,5–2 GB ciascuna',
        text: 'Slack, Teams, Discord e Zoom restano aperte tutto il giorno e crescono con il tempo.',
      },
      {
        title: 'App per foto, video e design',
        size: 'Spesso 4–16 GB',
        text: 'Photoshop, Lightroom, Final Cut e Premiere usano tutta la memoria che riescono a ottenere.',
      },
      {
        title: 'Strumenti di sviluppo',
        size: 'Spesso 4–20 GB',
        text: 'Xcode, simulatori, Docker e modelli AI locali sono tra i maggiori consumatori di memoria.',
      },
      {
        title: 'Processi di supporto in background',
        size: 'Spesso 0,5–3 GB',
        text: 'Programmi di aggiornamento, strumenti di sincronizzazione ed elementi login che partono con il Mac e non si chiudono mai.',
      },
      {
        title: 'Un’app che continua a crescere',
        size: 'Variabile',
        text: 'Un’app aperta da giorni che usa sempre più memoria. Di solito basta riavviarla.',
      },
    ],
  },
  guide: {
    title: 'Guida alla pulizia memoria del MacBook: liberare RAM nel modo giusto',
    lead: 'Pulire la memoria di un MacBook non significa far salire il numero della “RAM libera”. Significa trovare l’app che causa la pressione della memoria e dare a macOS spazio per lavorare.',
    sections: [
      {
        h: 'Perché un MacBook resta a corto di memoria',
        p: [
          'I MacBook con Apple Silicon usano la memoria unificata: la stessa RAM serve le app e la grafica. Molti modelli di MacBook Air e MacBook Pro hanno 8 GB, i più recenti partono da 16 GB. Browser, app di chat e strumenti creativi possono usarne da soli la maggior parte.',
          'Su questi MacBook non si può aggiungere RAM in seguito: tenere d’occhio chi la usa è il modo pratico per mantenerli veloci.',
        ],
      },
      {
        h: 'Guarda la pressione della memoria, non quella libera',
        p: [
          'macOS riempie di proposito la RAM inutilizzata con la cache, quindi “quasi nessuna memoria libera” è normale. La vera situazione la dice la pressione della memoria: verde va bene, giallo significa che macOS sta comprimendo la memoria, rosso che le app chiedono più di quella disponibile e il Mac usa il disco per lo swap.',
        ],
      },
      {
        h: 'Che cosa fa una buona app di pulizia memoria per MacBook',
        p: ['Deve spiegare la memoria, non nasconderla:'],
        list: [
          'Mostra in tempo reale pressione, swap e memoria compressa',
          'Elenca le app che usano più memoria in questo momento',
          'Ti avvisa quando la memoria scarseggia',
          'Ti permette di chiudere in sicurezza un’app pesante, chiedendo prima di salvare il lavoro',
          'Non promette mai di “accelerare” il Mac svuotando la RAM',
        ],
        after: [
          'Le app che svuotano la RAM gettano solo cache che macOS ricarica un attimo dopo. MacDiskCleaner mostra la causa e lascia decidere a te che cosa chiudere.',
        ],
      },
      {
        h: 'Liberare RAM su un MacBook senza app',
        p: ['Questi passaggi valgono per ogni Mac:'],
        list: [
          'Chiudi le app che non usi, partendo dalla più pesante in Monitoraggio Attività',
          'Chiudi i pannelli del browser che non ti servono, soprattutto video e app web',
          'Riavvia le app aperte da giorni',
          'Rimuovi gli elementi login superflui in Impostazioni di Sistema → Generali → Elementi login',
          'Riavvia il Mac ogni tanto per ripartire da zero',
        ],
      },
      {
        h: 'Memoria e spazio lavorano insieme',
        p: [
          'Quando la memoria non basta, macOS usa il disco di avvio per lo swap. Se il disco è quasi pieno, lo swap rallenta e tutto il Mac si blocca. Tieni libero almeno il 10–15% del disco: la pulizia dello spazio di MacDiskCleaner trova cache, duplicati e file grandi per fare posto.',
        ],
      },
      {
        h: 'Quando a un MacBook serve davvero più memoria',
        p: [
          'Se la pressione della memoria è gialla o rossa ogni giorno con le sole app abituali, al Mac manca RAM per il tuo lavoro. Chiudere le app aiuta per un po’, ma per video, design o sviluppo impegnativi la soluzione duratura è un MacBook con almeno 16 GB.',
        ],
      },
    ],
    ctaTitle: 'Scopri quale app rallenta il tuo MacBook',
    ctaText: 'Download gratuito. Monitor della memoria, widget nella barra dei menu e avviso di memoria scarsa sono gratuiti.',
  },
}
