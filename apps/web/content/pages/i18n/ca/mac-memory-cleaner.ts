import type { ToolCopy } from '@/content/pages/tools/types'

export const macMemoryCleanerCopy: ToolCopy = {
  metaTitle: 'Neteja de memòria per a Mac i MacBook gratis: què usa la RAM',
  metaDescription: 'Neteja de memòria gratuïta per a MacBook Air i Pro: mira la pressió de memòria, troba les apps que fan servir la RAM i rep avisos. Sense subscripció.',
  keywords: [
    'netejar memòria macbook',
    'com netejar la memòria del macbook',
    'netejar ram mac',
    'netejar memòria macbook air',
    'netejar memòria macbook pro',
    'neteja de memòria mac',
    'neteja de memòria mac gratis',
    'app per netejar ram mac',
    'alliberar ram mac',
    'alliberar memòria mac',
    'ram plena mac',
    'mac cleaner',
    'netejador mac gratis',
  ],
  breadcrumb: 'Neteja de memòria del Mac',
  h1: 'Neteja de memòria per al Mac',
  h1Accent: 'que mostra què usa la RAM.',
  lead: "MacDiskCleaner mostra la pressió de memòria tal com la mesura el macOS, llista les apps que més memòria fan servir i t'avisa abans que el Mac s'alenteixi del tot. Tanca l'app adequada amb un clic des de la barra de menús i mantén prou espai al disc per a la memòria d'intercanvi.",
  heroPoints: ['Descàrrega gratuïta', 'Pressió de memòria en directe', 'Avís de poca memòria', 'Sense subscripció'],
  imageAlt: 'MacDiskCleaner mostra la memòria usada, la pressió de memòria i les apps que més RAM fan servir al Mac',
  whatIsTitle: 'Què fa una neteja de memòria per al Mac?',
  whatIsText: 'El macOS fa servir expressament la RAM lliure per desar arxius en memòria cau i accelerar les apps, així que un Mac amb poca memòria “lliure” és normal. El que alenteix el Mac és la pressió de memòria: quan les apps demanen més RAM de la que hi ha, el macOS comprimeix la memòria i la passa al disc. Una bona eina mostra aquesta pressió, diu quines apps la causen i et deixa tancar-les. Les apps que “buiden” la RAM només eliminen una memòria cau que el macOS torna a carregar de seguida.',
  featuresTitle: 'Tot el que necessites per controlar la memòria',
  featuresLead: 'Dades en directe, les apps que hi ha al darrere i un avís just a temps.',
  features: [
    {
      title: 'Pressió de memòria, en directe',
      text: "Memòria usada, comprimida i passada al disc, amb els mateixos nivells verd, groc i vermell que el Monitor d'Activitat.",
    },
    {
      title: 'Les apps que més RAM fan servir',
      text: 'Mira quines apps i quins ajudants ocupen més memòria ara mateix, ja ordenats.',
    },
    {
      title: 'Avís de poca memòria',
      text: "Una notificació breu quan s'acaba la memòria, perquè puguis tancar alguna cosa abans que el Mac s'encalli.",
    },
    {
      title: 'Widget a la barra de menús',
      text: 'Memòria, processador, bateria i xarxa a un clic, amb el percentatge de memòria al costat de la icona si vols.',
    },
    {
      title: 'Tanca una app pesada amb un clic',
      text: "Tanca l'app que més memòria fa servir des del tauler de la barra de menús.",
      pro: true,
    },
    {
      title: "Espai lliure per a l'intercanvi",
      text: "El macOS necessita espai lliure al disc per a la memòria d'intercanvi. Neteja brossa, duplicats i arxius grans perquè sempre n'hi hagi.",
    },
  ],
  stepsTitle: 'Allibera memòria al Mac en tres passos',
  steps: [
    {
      title: 'Mira',
      text: 'Obre el monitor o fes clic a la icona de la barra de menús per veure la pressió de memòria i les apps que més en fan servir.',
    },
    {
      title: 'Tanca',
      text: "Tanca l'app o les pestanyes del navegador que més memòria ocupen. Si hi ha feina sense desar, se't preguntarà abans.",
    },
    {
      title: 'Fes espai',
      text: "Si l'intercanvi és gran i el disc és gairebé ple, allibera espai perquè el macOS el pugui fer servir sense alentir-se.",
    },
  ],
  compareTitle: 'MacDiskCleaner i altres apps de memòria per al Mac',
  compareLead: 'Una mirada honesta a les apps que més es comparen.',
  rows: [
    {
      label: 'Preu',
      values: [
        'Versió gratuïta + Pro $12.99 una vegada',
        "Subscripció (des d'uns $39.95 l'any)",
        'Gratuït',
        '$9.99 una vegada',
      ],
    },
    { label: 'Pressió de memòria en directe', values: [true, true, false, false] },
    { label: 'Apps que més memòria fan servir', values: [true, true, false, false] },
    { label: 'Avís de poca memòria', values: [true, true, false, false] },
    { label: "Allibera espai al disc per a l'intercanvi", values: [true, true, 'Parcial', true] },
    { label: 'Sense subscripció', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Hi ha una neteja de memòria gratuïta per al Mac?',
      a: "Sí. MacDiskCleaner es descarrega gratis, i són gratuïts el monitor de memòria en directe, el widget de la barra de menús i els avisos de poca memòria. Pro, $12.99 una vegada, afegeix l'opció de tancar apps pesades des de la barra de menús, l'historial complet i la neteja il·limitada.",
    },
    {
      q: 'Com allibero RAM al Mac?',
      a: "Tanca les apps que més memòria fan servir (sovint un navegador amb moltes pestanyes), reinicia les que fa dies que són obertes i treu els ítems d'inici de sessió que no necessites. Si la pressió de memòria és alta cada dia, potser el Mac necessita més RAM per a la teva feina.",
    },
    {
      q: 'Funcionen les apps que netegen la RAM al Mac?',
      a: 'No tal com prometen. “Buidar” la RAM elimina una memòria cau que el macOS torna a omplir en minuts, i pot alentir una mica el Mac. El que ajuda és veure quina app causa la pressió de memòria i tancar-la.',
    },
    {
      q: 'Per què el Mac mostra tan poca memòria lliure?',
      a: 'El macOS omple expressament la RAM amb arxius en memòria cau, perquè la memòria sense usar es desaprofita. Mira la pressió de memòria: verd vol dir bé, groc que el sistema va carregat, vermell que les apps demanen més del que hi ha.',
    },
    {
      q: 'Tenir poc espai al disc pot alentir el Mac?',
      a: "Sí. Quan s'acaba la memòria, el macOS fa servir el disc d'arrencada com a intercanvi. Amb poc espai lliure, tot s'alenteix. Mantén lliure almenys un 10–15% del disc.",
    },
    {
      q: 'És segur descarregar MacDiskCleaner?',
      a: 'Sí. Està signat i certificat per Apple, funciona només al teu Mac i trasllada a la paperera tot el que neteja, així que ho pots recuperar.',
    },
    {
      q: 'Quina és la millor neteja de memòria per al MacBook?',
      a: "La que mostra la pressió de memòria i les apps que més en fan servir, no la que buida la RAM. MacDiskCleaner ho fa gratis al widget de la barra de menús i t'avisa quan s'acaba la memòria. Pro, $12.99 una vegada, afegeix l'opció de tancar apps pesades des de la barra de menús i un historial més llarg.",
    },
    {
      q: 'Un MacBook Air de 8 GB necessita una neteja de memòria?',
      a: "Un monitor de memòria ajuda. Amb 8 GB, un navegador i un parell d'apps de xat poden omplir la memòria, així que veure la pressió de memòria i les apps que més en fan servir t'ajuda a decidir què tancar abans que el Mac s'alenteixi.",
    },
  ],
  related: [
    { href: '/blog/macbook-memory-cleaner', label: 'Neteja de memòria del MacBook: guia pas a pas' },
    { href: '/mac-storage-cleaner', label: "Neteja d'emmagatzematge del Mac" },
    { href: '/mac-system-monitor', label: 'Monitor del sistema per al Mac' },
    { href: '/blog/how-to-free-up-memory-on-mac', label: 'Com alliberar memòria al Mac' },
    { href: '/blog/mac-memory-pressure-explained', label: 'Pressió de memòria al Mac: explicació' },
    { href: '/blog/best-mac-memory-cleaner-free', label: 'Les millors eines de memòria gratuïtes per al Mac' },
    {
      href: '/blog/run-out-of-application-memory-mac',
      label: "“El sistema s'ha quedat sense memòria per a les apps”",
    },
    { href: '/blog/speed-up-mac', label: 'Com accelerar un Mac lent' },
  ],
  ctaTitle: 'Mira què fa servir realment la memòria del Mac',
  ctaText: "Descarrega'l gratis, fes clic a la icona de la barra de menús i troba l'app que t'alenteix. Sense compte.",
  stats: [
    { value: 'Gratuït', label: 'monitor i avisos de memòria' },
    { value: 'En directe', label: "pressió de memòria, com al Monitor d'Activitat" },
    { value: '$12.99', label: 'Pro amb un sol pagament, sense subscripció' },
    { value: 'M1+ i Intel', label: 'macOS 12 i posteriors' },
  ],
  highlights: {
    title: 'Què fa servir la memòria del MacBook',
    lead: 'Quantitats habituals que veiem. El monitor mostra les xifres reals del teu Mac, en directe.',
    items: [
      {
        title: 'Pestanyes del navegador',
        size: 'Sovint 2–8 GB',
        text: 'Cada pestanya funciona com una petita app. Els vídeos, les apps web i desenes de pestanyes obertes sumen de pressa.',
      },
      {
        title: 'Apps de xat i reunions',
        size: 'Sovint 0,5–2 GB cadascuna',
        text: 'Slack, Teams, Discord i Zoom són obertes tot el dia i creixen amb el temps.',
      },
      {
        title: 'Apps de foto, vídeo i disseny',
        size: 'Sovint 4–16 GB',
        text: 'Photoshop, Lightroom, Final Cut i Premiere fan servir tanta memòria com els donis.',
      },
      {
        title: 'Eines de desenvolupament',
        size: 'Sovint 4–20 GB',
        text: "Xcode, els simuladors, Docker i els models d'IA locals són dels que més memòria consumeixen.",
      },
      {
        title: 'Ajudants en segon pla',
        size: 'Sovint 0,5–3 GB',
        text: "Actualitzadors, sincronització i ítems d'inici de sessió que s'inicien amb el Mac i no es tanquen mai.",
      },
      {
        title: 'Una app que no para de créixer',
        size: 'Variable',
        text: 'Una app que fa dies que és oberta i ocupa cada cop més memòria. Reiniciar-la sol ajudar.',
      },
    ],
  },
  guide: {
    title: 'Guia de memòria del MacBook: com alliberar RAM de debò',
    lead: "Netejar la memòria del MacBook no vol dir fer pujar la xifra de “RAM lliure”. Vol dir trobar l'app que causa la pressió de memòria i donar al macOS espai per treballar.",
    sections: [
      {
        h: 'Per què el MacBook es queda sense memòria',
        p: [
          'Els MacBook amb Apple silicon fan servir memòria unificada: la mateixa RAM serveix per a les apps i els gràfics. Molts MacBook Air i MacBook Pro tenen 8 GB, i els més nous comencen amb 16 GB. Un navegador, una app de xat i un programa creatiu en poden gastar la major part.',
          "La RAM d'aquests MacBook no es pot ampliar després, així que vigilar-ne l'ús és la manera pràctica de mantenir-los ràpids.",
        ],
      },
      {
        h: 'Mira la pressió de memòria, no la memòria lliure',
        p: [
          'El macOS omple expressament la RAM lliure amb memòria cau, així que “gairebé sense memòria lliure” és normal. La pressió de memòria mostra la realitat: verd vol dir bé, groc que el macOS comprimeix memòria, vermell que les apps demanen més del que hi ha i el Mac fa servir el disc.',
        ],
      },
      {
        h: 'Què fa una bona eina de memòria per al MacBook',
        p: ["Ha d'explicar la memòria, no amagar-la:"],
        list: [
          "Mostra en directe la pressió de memòria, l'intercanvi i la memòria comprimida",
          'Llista les apps que ara fan servir més memòria',
          "Avisa quan s'acaba la memòria",
          'Permet tancar apps pesades amb seguretat, recordant-te que desis abans',
          'No promet mai “accelerar” buidant la RAM',
        ],
        after: [
          'Les apps que buiden la RAM només eliminen una memòria cau que el macOS torna a carregar de seguida. MacDiskCleaner et mostra la causa i tu decideixes què tanques.',
        ],
      },
      {
        h: 'Allibera RAM al MacBook sense cap app',
        p: ['Aquests passos funcionen en qualsevol Mac:'],
        list: [
          "Tanca les apps que no fas servir, començant per les més grans del Monitor d'Activitat",
          'Tanca les pestanyes del navegador que no necessites, sobretot vídeos i apps web',
          'Reinicia les apps que fa dies que són obertes',
          "Treu els ítems d'inici de sessió que no necessites a Configuració del Sistema → General → Ítems d'inici de sessió",
          'Reinicia el Mac de tant en tant perquè es buidi tot',
        ],
      },
      {
        h: "La memòria i l'emmagatzematge van junts",
        p: [
          "Quan s'acaba la memòria, el macOS fa servir el disc d'arrencada com a intercanvi. Si el disc és gairebé ple, això va lent i tot el Mac s'encalla. Mantén lliure almenys un 10–15% del disc; la neteja d'emmagatzematge de MacDiskCleaner troba memòria cau, duplicats i arxius grans per fer lloc.",
        ],
      },
      {
        h: 'Quan el MacBook necessita més memòria de debò',
        p: [
          'Si la pressió de memòria és groga o vermella cada dia només amb les apps habituals, el Mac té massa poca RAM per a la teva feina. Tancar apps ajuda en el moment, però per a vídeo, disseny o desenvolupament exigents la solució duradora és un MacBook amb 16 GB o més.',
        ],
      },
    ],
    ctaTitle: 'Mira quina app alenteix el teu MacBook',
    ctaText: 'Descàrrega gratuïta. El monitor de memòria, el widget de la barra de menús i els avisos de poca memòria són gratuïts.',
  },
}
