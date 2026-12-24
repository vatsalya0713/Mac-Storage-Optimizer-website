import type { HelpCopy } from '@/content/pages/help'

export const helpCopy: HelpCopy = {
  metaTitle: 'Aiuto di MacDiskCleaner — Installazione, pulizia, Auto-Clean e licenze',
  metaDescription: 'Come configurare MacDiskCleaner, pulire in sicurezza, usare Auto-Clean, gli avvisi e il widget nella barra dei menu, attivare o spostare la licenza Pro e ricevere assistenza.',
  breadcrumb: 'Aiuto',
  h1: 'MacDiskCleaner',
  h1Accent: 'Centro assistenza',
  lead: 'Risposte rapide per iniziare, pulire in sicurezza, usare Auto-Clean, gestire la licenza Pro e risolvere i problemi comuni.',
  topicsTitle: 'Sfoglia per argomento',
  topics: [
    {
      id: 'start',
      title: 'Primi passi',
      summary: 'Installazione, prima scansione e Accesso completo al disco.',
      items: [
        {
          q: 'Come installo MacDiskCleaner?',
          a: 'Scaricala da macdiskcleaner.com, apri il file e trascina MacDiskCleaner nella cartella Applicazioni. Aprila da lì; se macOS chiede se aprire un’app scaricata da internet, fai clic su Apri.',
        },
        {
          q: 'Come faccio la prima scansione?',
          a: 'Fai clic su “Scan” (scansiona) nella Dashboard e scegli che cosa cercare. La scansione è gratuita e illimitata, e nulla viene rimosso finché non scegli di pulire.',
        },
        {
          q: 'Devo consentire l’Accesso completo al disco?',
          a: 'È facoltativo. Senza, macOS nasconde alcune cartelle (Mail, Messaggi, Safari e alcuni dati delle app) e i risultati sono meno completi. Per consentirlo apri Impostazioni di Sistema → Privacy e sicurezza → Accesso completo al disco, attiva MacDiskCleaner, poi esci dall’app e riaprila.',
        },
      ],
    },
    {
      id: 'cleaning',
      title: 'Pulire in sicurezza',
      summary: 'Che cosa viene rimosso e come annullare.',
      items: [
        {
          q: 'Dove finiscono i file rimossi?',
          a: 'Tutto ciò che MacDiskCleaner rimuove va prima nel Cestino. Apri “Recently Deleted” (eliminati di recente) nella barra laterale per vedere che cosa è stato rimosso e ripristinarlo, finché il Cestino non viene svuotato.',
        },
        {
          q: 'Come svuoto il Cestino?',
          a: 'Apri “Trash” (Cestino) nella barra laterale per vedere quanto spazio occupa e che cosa contiene, poi fai clic su “Empty Trash” (svuota il Cestino) e conferma. Svuotarlo cancella i file per sempre: se potresti rivolere qualcosa, controlla prima “Recently Deleted”.',
        },
        {
          q: 'Posso impedire a MacDiskCleaner di toccare una cartella?',
          a: 'Sì. In Settings (Impostazioni) aggiungi la cartella a “Never touch these folders” (non toccare mai queste cartelle). Non comparirà nei risultati e l’app non potrà mai rimuoverla.',
        },
        {
          q: 'È sicuro svuotare le cache?',
          a: 'Sì. Le app le ricreano quando servono. MacDiskCleaner non tocca mai le cartelle di sistema di macOS; al massimo la prima apertura di un’app dopo la pulizia è un po’ più lenta.',
        },
      ],
    },
    {
      id: 'auto',
      title: 'Auto-Clean, avvisi e barra dei menu',
      summary: 'Pulizia automatica, notifiche e widget.',
      items: [
        {
          q: 'Come funziona Auto-Clean?',
          a: 'Attivalo in Settings → Auto-Clean (Impostazioni → Pulizia automatica) e scegli ogni 7 giorni o ogni mese. Sposta nel Cestino cache delle app, log e vecchi file temporanei della cartella Inizio. Salta le app aperte e tutto ciò che è cambiato nell’ultimo giorno, e non tocca mai documenti, foto o backup. Con il piano gratuito usa la tua quota gratuita; con Pro non ci sono limiti.',
        },
        {
          q: 'Che cosa sono gli avvisi intelligenti?',
          a: 'Brevi notifiche quando il disco di avvio è quasi pieno, la memoria scarseggia, un’app tiene occupata la CPU per minuti o il Mac è troppo caldo. Puoi disattivarli tutti, o solo un tipo, in Settings → Alerts & Menu Bar (Impostazioni → Avvisi e barra dei menu).',
        },
        {
          q: 'Che cosa mostra il widget nella barra dei menu e come lo nascondo?',
          a: 'Fai clic sull’icona per vedere disco, CPU, memoria, batteria, rete e le tre app che consumano di più, più i pulsanti “Clean” (pulisci) e “Scan” (scansiona). In Settings → Menu bar (Impostazioni → Barra dei menu) scegli che cosa appare accanto all’icona (spazio libero, CPU, memoria, batteria o solo icona) o disattiva il widget. Chiudere le app pesanti dal pannello fa parte di Pro.',
        },
        {
          q: 'Che cos’è AI Data (dati AI)?',
          a: 'Trova modelli AI, dataset e cache scaricati da app come Hugging Face, Ollama, LM Studio, Whisper, GPT4All, Jan e DiffusionBee, spesso decine di gigabyte. Ogni scheda spiega come recuperare i modelli, le app aperte vengono saltate e tutto va prima nel Cestino. I modelli di Apple vengono mostrati, ma solo macOS può rimuoverli.',
        },
        {
          q: 'Che differenza c’è tra il monitor gratuito e quello Pro?',
          a: 'Tutti vedono in tempo reale CPU, memoria, disco, rete e batteria, con l’ultimo minuto di cronologia e le prime tre app. Pro aggiunge 5 e 15 minuti di cronologia, tutte le app aperte, l’ordinamento per memoria o disco e la chiusura delle app pesanti.',
        },
      ],
    },
    {
      id: 'pro',
      title: 'Pro e licenze',
      summary: 'Acquistare, attivare e spostare la licenza.',
      items: [
        {
          q: 'Che cosa include il piano gratuito?',
          a: 'La scansione di tutto il Mac, tutte le schermate dei risultati, Auto-Clean, gli avvisi, il widget nella barra dei menu e il monitor in tempo reale, più un massimo di 2 GB di pulizia in totale. Pro costa $12.99 una volta sola, toglie il limite e aggiunge la disinstallazione delle app, la pulizia della privacy, gli elementi di avvio, il monitor completo e le scansioni programmate.',
        },
        {
          q: 'Ho pagato. Come sblocco Pro?',
          a: 'Se hai acquistato dall’app, Pro si sblocca da solo in pochi secondi. La chiave di licenza arriva anche via email: fai clic sull’icona della chiave nella barra laterale (o Settings → License → Enter Key, cioè Impostazioni → Licenza → Inserisci chiave) e incollala.',
        },
        {
          q: 'Come sposto la licenza su un nuovo Mac?',
          a: 'Sul vecchio Mac apri Settings → License → Manage… (Impostazioni → Licenza → Gestisci) e scegli “Deactivate on This Mac” (disattiva su questo Mac). Poi inserisci la stessa chiave sul nuovo. Se il vecchio Mac non c’è più, scrivi all’assistenza e libereremo la chiave.',
        },
        {
          q: 'Posso avere un rimborso?',
          a: 'Sì, entro 30 giorni dall’acquisto. Scrivici dalla pagina Contatti (macdiskcleaner.com/contact) con l’email usata per l’acquisto.',
        },
      ],
    },
    {
      id: 'trouble',
      title: 'Risoluzione dei problemi',
      summary: 'Problemi comuni e soluzioni rapide.',
      items: [
        {
          q: 'La finestra di pagamento non si è aperta.',
          a: 'Verifica di avere l’ultima versione (MacDiskCleaner → Check for Updates…, cioè Cerca aggiornamenti). Nella finestra di pagamento puoi anche fare clic su “Open in Browser” (apri nel browser). Dopo il pagamento Pro si sblocca da solo, oppure puoi inserire la chiave ricevuta via email.',
        },
        {
          q: 'Una cartella risulta vuota o i risultati sembrano pochi.',
          a: 'Probabilmente macOS nasconde le cartelle protette. Consenti l’Accesso completo al disco (vedi Primi passi) e ripeti la scansione.',
        },
        {
          q: 'Come aggiorno l’app?',
          a: 'Scegli MacDiskCleaner → Check for Updates… (Cerca aggiornamenti) nella barra dei menu, oppure attiva il controllo automatico in Settings → Updates (Impostazioni → Aggiornamenti).',
        },
        {
          q: 'L’aggiornamento resta fermo su “Installing”. Cosa posso fare?',
          a: 'Può succedere con le versioni dalla 1.2.0 alla 1.2.2. Premi Opzione-Comando-Esc, scegli MacDiskCleaner e fai clic su Uscita forzata. L’aggiornamento poi si completa da solo.',
        },
        {
          q: 'Come disinstallo MacDiskCleaner?',
          a: 'Esci dall’app e trascinala da Applicazioni al Cestino. Impostazioni e cronologia delle scansioni sono in ~/Library/Application Support/MacStorageOptimizer, se vuoi rimuovere anche quelle.',
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Privacy',
      summary: 'Che cosa resta sul tuo Mac.',
      items: [
        {
          q: 'MacDiskCleaner carica i miei file?',
          a: 'No. Scansione e controllo dei duplicati avvengono sul Mac. Nomi, percorsi e contenuti dei file non vengono mai inviati.',
        },
        {
          q: 'Che cosa invia la statistica d’uso anonima?',
          a: 'Una volta al giorno: un ID di installazione anonimo, le versioni dell’app e di macOS, la lingua dell’app e se usi Gratis o Pro. Si disattiva in Settings → Privacy → “Share anonymous usage count” (condividi statistica d’uso anonima).',
        },
      ],
    },
  ],
  contactTitle: 'Ti serve ancora aiuto?',
  contactText: 'Scrivici: ti risponderà una persona vera, di solito entro un giorno lavorativo.',
  contactButton: 'Contatta l’assistenza',
  guidesLink: 'Leggi le guide sullo spazio',
}
