import type { HelpCopy } from '@/content/pages/help'

export const helpCopy: HelpCopy = {
  metaTitle: 'Ajuda de MacDiskCleaner: inici, neteja, llicència',
  metaDescription: "Com configurar MacDiskCleaner, netejar amb seguretat, fer servir l'Auto-Clean, els avisos i el widget, activar o traslladar la llicència Pro i rebre ajuda.",
  breadcrumb: 'Ajuda',
  h1: 'MacDiskCleaner',
  h1Accent: "Centre d'ajuda",
  lead: "Respostes breus sobre els primers passos, la neteja segura, l'Auto-Clean, la llicència Pro i problemes habituals.",
  topicsTitle: 'Explora per temes',
  topics: [
    {
      id: 'start',
      title: 'Primers passos',
      summary: 'Instal·lació, primera anàlisi i accés complet al disc.',
      items: [
        {
          q: 'Com instal·lo MacDiskCleaner?',
          a: "Descarrega'l de macdiskcleaner.com, obre l'arxiu descarregat i arrossega MacDiskCleaner a la carpeta Aplicacions. Obre'l des d'allà; si el macOS pregunta si vols obrir una app descarregada d'internet, fes clic a Obre.",
        },
        {
          q: 'Com faig la primera anàlisi?',
          a: "Al tauler, fes clic a Scan (analitza) i tria què vols buscar. L'anàlisi és gratuïta i il·limitada, i no s'elimina res fins que tries netejar-ho.",
        },
        {
          q: "He de permetre l'accés complet al disc?",
          a: "És opcional. Sense aquest permís, el macOS amaga algunes carpetes (Mail, Missatges, Safari i dades de certes apps), de manera que els resultats són menys complets. Per donar-lo, obre Configuració del Sistema → Privacitat i seguretat → Accés complet al disc, activa MacDiskCleaner i després tanca i torna a obrir l'app.",
        },
      ],
    },
    {
      id: 'cleaning',
      title: 'Neteja segura',
      summary: "Què s'elimina i com recuperar-ho.",
      items: [
        {
          q: 'On van els arxius eliminats?',
          a: "Tot el que elimina MacDiskCleaner va primer a la paperera. Obre Recently Deleted (eliminats fa poc) a la barra lateral per veure què s'ha eliminat i recuperar-ho, mentre no buidis la paperera.",
        },
        {
          q: 'Com buido la paperera?',
          a: "Obre Trash (paperera) a la barra lateral per veure'n la mida i el contingut, després fes clic a Empty Trash (buida la paperera) i confirma-ho. En buidar-la, els arxius s'eliminen definitivament, així que mira abans Recently Deleted per si en vols recuperar algun.",
        },
        {
          q: 'Puc impedir que MacDiskCleaner toqui certes carpetes?',
          a: "Sí. A Settings (Configuració), afegeix-les a “Never touch these folders” (no toquis mai aquestes carpetes). Desapareixen dels resultats i l'app no les pot eliminar.",
        },
        {
          q: 'És segur buidar la memòria cau?',
          a: "Sí. Les apps la tornen a crear quan la necessiten. MacDiskCleaner no toca mai les carpetes de sistema del macOS, i com a molt la primera obertura d'una app després de la neteja pot ser una mica més lenta.",
        },
      ],
    },
    {
      id: 'auto',
      title: 'Auto-Clean, avisos i barra de menús',
      summary: 'Neteja automàtica, notificacions i widget.',
      items: [
        {
          q: "Com funciona l'Auto-Clean?",
          a: "Activa'l a Settings → Auto-Clean (Configuració → Neteja automàtica) i tria cada 7 dies o cada mes. Trasllada a la paperera la memòria cau de les apps, els registres i els arxius temporals antics de la teva carpeta d'inici. Se salta les apps obertes i tot el que ha canviat l'últim dia, i no toca mai documents, fotos ni còpies de seguretat. En la versió gratuïta fa servir la teva quota gratuïta; en Pro és il·limitat.",
        },
        {
          q: 'Què són els avisos intel·ligents?',
          a: "Notificacions breus quan el disc d'arrencada és gairebé ple, falta memòria, una app carrega el processador uns minuts o el Mac s'escalfa. Desactiva'ls tots o només un tipus a Settings → Alerts & Menu Bar (Configuració → Avisos i barra de menús).",
        },
        {
          q: "Què mostra el widget de la barra de menús i com l'amago?",
          a: 'Fes clic a la icona per veure el disc, el processador, la memòria, la bateria, la xarxa i les tres apps que més consumeixen, amb els botons Clean (neteja) i Scan (analitza). A Settings → Menu bar (Configuració → Barra de menús) tria què es mostra al costat de la icona (espai lliure, processador, memòria, bateria o només la icona) o desactiva el widget. Tancar apps pesades des del tauler forma part de Pro.',
        },
        {
          q: "Què és AI Data (dades d'IA)?",
          a: "Troba models d'IA, conjunts de dades i memòria cau que han descarregat apps com Hugging Face, Ollama, LM Studio, Whisper, GPT4All, Jan i DiffusionBee, sovint desenes de gigabytes. Cada targeta explica com torna el model, les apps obertes se salten i tot va primer a la paperera. Els models propis d'Apple es llisten, però només els pot eliminar el macOS.",
        },
        {
          q: 'Què diferencia el monitor gratuït del de Pro?',
          a: "Tothom té el processador, la memòria, el disc, la xarxa i la bateria en directe, amb l'historial de l'últim minut i les tres apps que més consumeixen. Pro hi afegeix l'historial de 5 i 15 minuts, totes les apps en marxa, l'ordenació per memòria o disc i l'opció de tancar una app pesada.",
        },
      ],
    },
    {
      id: 'pro',
      title: 'Pro i llicències',
      summary: 'Comprar, activar i traslladar una llicència.',
      items: [
        {
          q: 'Què inclou la versió gratuïta?',
          a: "L'anàlisi de tot el Mac, totes les pantalles de resultats, l'Auto-Clean, els avisos intel·ligents, el widget de la barra de menús i el monitor en directe, amb una neteja de fins a 2 GB en total. Pro costa $12.99 una vegada, treu el límit i afegeix el desinstal·lador d'apps, la neteja de privacitat, el gestor d'inici, el monitor complet i les anàlisis programades.",
        },
        {
          q: 'Ja he pagat. Com desbloquejo Pro?',
          a: "Si has comprat des de l'app, Pro es desbloqueja sol en uns segons. La clau de llicència també arriba per correu: fes clic a la icona de clau de la barra lateral (o Settings → License → Enter Key, és a dir, Configuració → Llicència → Introdueix la clau) i enganxa-la.",
        },
        {
          q: 'Com trasllado la llicència a un Mac nou?',
          a: "Al Mac antic, obre Settings → License → Manage… (Configuració → Llicència → Gestiona) i tria Deactivate on This Mac (desactiva en aquest Mac). Després introdueix la mateixa clau al nou. Si ja no tens l'antic, escriu a l'assistència i alliberarem la clau.",
        },
        {
          q: 'Puc demanar un reemborsament?',
          a: "Sí, durant els 30 dies posteriors a la compra. Envia'ns un missatge des de la pàgina de contacte (macdiskcleaner.com/contact) amb el correu que vas fer servir en comprar.",
        },
      ],
    },
    {
      id: 'trouble',
      title: 'Resolució de problemes',
      summary: 'Problemes habituals i solucions ràpides.',
      items: [
        {
          q: "La finestra de pagament no s'obre.",
          a: "Comprova que tens l'última versió (MacDiskCleaner → Check for Updates…, és a dir, Busca actualitzacions). També pots fer clic a Open in Browser (obre al navegador) a la finestra de pagament. Després de pagar, Pro es desbloqueja automàticament, o introdueix la clau del correu.",
        },
        {
          q: 'Una carpeta sembla buida o hi ha pocs resultats.',
          a: "Potser el macOS amaga carpetes protegides. Permet l'accés complet al disc (mira Primers passos) i torna a analitzar.",
        },
        {
          q: "Com actualitzo l'app?",
          a: 'Tria MacDiskCleaner → Check for Updates… (busca actualitzacions) a la barra de menús, o activa les comprovacions automàtiques a Settings → Updates (Configuració → Actualitzacions).',
        },
        {
          q: "L'actualització s'ha encallat a “Installing”. Què faig?",
          a: "Pot passar a les versions 1.2.0–1.2.2. Prem Opció-Ordre-Esc, tria MacDiskCleaner i fes clic a Força la sortida. L'actualització acaba sola.",
        },
        {
          q: 'Com desinstal·lo MacDiskCleaner?',
          a: "Tanca'l i arrossega'l d'Aplicacions a la paperera. La configuració i l'historial d'anàlisis són a ~/Library/Application Support/MacStorageOptimizer, si també els vols eliminar.",
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Privacitat',
      summary: 'Què es queda al teu Mac.',
      items: [
        {
          q: 'MacDiskCleaner puja els meus arxius?',
          a: "No. L'anàlisi i la comprovació de duplicats es fan al teu Mac. Els noms, les rutes i el contingut dels arxius no es pugen mai.",
        },
        {
          q: "Què envia l'estadística d'ús anònima?",
          a: "Una vegada al dia: un identificador d'instal·lació sense nom, les versions de l'app i del macOS, l'idioma de l'app i si fas servir la versió gratuïta o Pro. Desactiva-ho a Settings → Privacy → “Share anonymous usage count” (Configuració → Privacitat → Comparteix el recompte d'ús anònim).",
        },
      ],
    },
  ],
  contactTitle: 'Encara necessites ajuda?',
  contactText: 'Escriu-nos i et respondrà una persona de debò, normalment en un dia laborable.',
  contactButton: "Contacta amb l'assistència",
  guidesLink: "Llegeix les guies d'emmagatzematge",
}
