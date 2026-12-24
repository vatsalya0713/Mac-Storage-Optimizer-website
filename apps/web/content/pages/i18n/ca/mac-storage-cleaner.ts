import type { ToolCopy } from '@/content/pages/tools/types'

export const macStorageCleanerCopy: ToolCopy = {
  metaTitle: "Neteja d'emmagatzematge del Mac i MacBook | MacDiskCleaner",
  metaDescription: 'Neteja gratuïta per a MacBook Air, MacBook Pro i iMac: troba memòria cau, duplicats, arxius grans i còpies antigues i trasllada-ho a la paperera.',
  keywords: [
    'neteja emmagatzematge mac',
    'neteja emmagatzematge macbook',
    'emmagatzematge mac ple',
    'alliberar espai macbook gratis',
    'app per alliberar espai mac',
    'alliberar espai macbook',
    'macbook sense espai',
    'neteja de disc macbook',
    'alliberar espai macbook air',
    'alliberar espai macbook pro',
  ],
  breadcrumb: "Neteja d'emmagatzematge del Mac",
  h1: "Una neteja d'emmagatzematge",
  h1Accent: 'que ho mostra tot abans.',
  lead: "MacDiskCleaner analitza el MacBook, l'iMac o el Mac mini i mostra exactament què omple el disc: memòria cau d'apps, descàrregues antigues, duplicats, còpies oblidades de l'iPhone, adjunts del Mail i arxius de més d'1 GB. Tu tries què se'n va, i tot va a la paperera perquè ho puguis recuperar.",
  heroPoints: ['Descàrrega gratuïta', 'Anàlisis il·limitades', 'Primer a la paperera, es pot desfer', 'Sense subscripció'],
  imageAlt: 'MacDiskCleaner mostra la memòria cau, els duplicats i els arxius grans que es poden netejar al MacBook',
  stats: [
    { value: '2 GB', label: 'de neteja gratuïta, sense límit de temps' },
    { value: '$12.99', label: 'Pro amb un sol pagament, sense subscripció' },
    { value: 'macOS 12+', label: "de Monterey a l'últim macOS" },
    { value: 'M1+ i Intel', label: 'una sola app universal' },
  ],
  whatIsTitle: "Què és una neteja d'emmagatzematge per al Mac?",
  whatIsText: "És una app que troba al disc del Mac arxius que ja no necessites (memòria cau, registres, descàrregues antigues, duplicats, arxius grans oblidats i còpies antigues de dispositius) i els elimina per recuperar espai. Una de segura llista abans cada ítem, no toca els arxius de sistema del macOS i trasllada el que tries a la paperera en lloc d'eliminar-ho de cop. MacDiskCleaner fa tot això, i l'anàlisi sempre és gratuïta.",
  featuresTitle: 'Tot el que ha de fer un netejador per al MacBook',
  featuresLead: "Una sola anàlisi, tots els llocs on s'amaga l'espai, i res no passa sense que ho aprovis.",
  features: [
    {
      title: 'Neteja de brossa i memòria cau',
      text: "Memòria cau d'apps, registres i arxius temporals que es tornen a crear quan cal, agrupats perquè vegis què desa cada app.",
    },
    {
      title: "Cercador d'arxius duplicats",
      text: 'Compara el contingut dels arxius, no només els noms, i sempre conserva una còpia de cadascun.',
    },
    {
      title: 'Arxius grans i antics',
      text: 'Arxius de més de 100 MB, 500 MB, 1 GB o 5 GB i arxius que no has obert en mesos. Eliminar els arxius grans forma part de Pro.',
      pro: true,
    },
    {
      title: 'Mapa Space Lens',
      text: 'Un mapa de carpetes de colors, perquè vegis de seguida què ocupa més espai.',
    },
    {
      title: "Còpies de l'iPhone i adjunts del Mail",
      text: "Troba còpies antigues de l'iPhone i l'iPad i els adjunts desats del Mail, dos dels consumidors d'espai amagats més grans del MacBook.",
    },
    {
      title: 'Auto-Clean (neteja automàtica)',
      text: 'Neteja memòria cau, registres i arxius temporals antics cada 7 dies o cada mes, a la paperera. En la versió gratuïta es manté dins dels 2 GB.',
    },
    {
      title: 'Neteja per a desenvolupadors',
      text: 'Xcode DerivedData, node_modules i carpetes de compilació marcats com a Safe to rebuild (es pot recrear) o Review first (revisa-ho abans).',
      pro: true,
    },
    {
      title: "Avisos d'emmagatzematge",
      text: "Una notificació quan el disc d'arrencada és gairebé ple, abans que el macOS comenci a queixar-se.",
    },
    {
      title: 'Troba qualsevol arxiu amb paraules normals',
      text: "Escriu “vídeos de més d’1 GB i de més de 6 mesos” i obtén la llista. Gratis.",
    },
  ],
  highlights: {
    title: "On s'amaga l'espai en un MacBook típic",
    lead: "Les mides varien molt d'un Mac a un altre. Són intervals habituals, i l'anàlisi mostra les teves xifres reals.",
    items: [
      {
        title: 'Memòria cau de les apps',
        size: 'Sovint 2–10 GB',
        text: "Els navegadors, Spotify, Slack, les apps d'Adobe i els jocs desen una memòria cau que creix durant mesos. Es pot buidar amb seguretat; les apps tornen a crear el que necessiten.",
      },
      {
        title: 'La carpeta Descàrregues',
        size: 'Sovint 5–30 GB',
        text: 'Instal·ladors, ZIP, vídeos i PDF que vas obrir una vegada i vas oblidar.',
      },
      {
        title: "Còpies de seguretat de l'iPhone i l'iPad",
        size: 'Poden arribar a desenes de GB',
        text: "Cada còpia local d'un telèfon antic es queda al Mac fins que l'elimines.",
      },
      {
        title: 'Arxius duplicats',
        size: 'Sovint 1–15 GB',
        text: 'Les mateixes fotos, vídeos i documents desats dues vegades en carpetes diferents.',
      },
      {
        title: 'Arxius grans i oblidats',
        size: "Arxius de més d'1 GB",
        text: 'Gravacions de pantalla antigues, imatges de disc i exportacions de projectes que ja no necessites.',
      },
      {
        title: "Dades de desenvolupament i d'IA",
        size: 'Poden arribar a 20–100 GB',
        text: "Dades de l'Xcode, node_modules, simuladors i models d'IA descarregats en Mac de programació.",
      },
    ],
  },
  stepsTitle: "Neteja l'emmagatzematge del Mac en tres passos",
  steps: [
    {
      title: 'Analitza',
      text: 'Obre MacDiskCleaner i prem Scan (analitza). Llegeix el disc al teu Mac i no puja res.',
    },
    {
      title: 'Revisa',
      text: "Cada ítem es llista amb la mida, la ubicació i el motiu pel qual s'ha trobat. Marca el que ha de marxar.",
    },
    {
      title: 'Neteja',
      text: "Els arxius triats van a la paperera. Has canviat d'idea? Torna'ls al seu lloc des de la paperera.",
    },
  ],
  guide: {
    title: 'Guia de neteja: allibera espai al MacBook amb seguretat',
    lead: "La majoria de problemes d'espai del Mac venen d'unes quantes carpetes. Aquí tens què ocupa realment, què es pot eliminar amb seguretat i com triar un netejador de confiança.",
    sections: [
      {
        h: "Per què s'omple tan de pressa el MacBook",
        p: [
          "Molts MacBook Air i MacBook Pro venen amb 256 GB o 512 GB, i el macOS i les actualitzacions en gasten una bona part. La resta s'omple en silenci: les apps desen memòria cau, Missatges i Mail desen cada adjunt, Fotos desa els originals i una còpia local de l'iPhone pot ser tan gran com el mateix telèfon.",
          "El macOS necessita espai lliure per funcionar. Fa servir el disc per a l'intercanvi, les actualitzacions i els arxius temporals, així que un disc gairebé ple fa el Mac lent, no només estret.",
        ],
      },
      {
        h: "Què ha d'eliminar un netejador i què ha de deixar",
        p: ['Un bon netejador se centra en arxius que es poden eliminar amb seguretat o que clarament no calen:'],
        list: [
          'Memòria cau i registres que les apps tornen a crear',
          'Duplicats del mateix arxiu, conservant-ne sempre una còpia',
          'Descàrregues, instal·ladors i imatges de disc antics',
          "Còpies antigues de l'iPhone i l'iPad que ja no necessites",
          'Arxius grans que no has obert en mesos, després de revisar-los',
        ],
        after: [
          "No ha d'eliminar arxius de sistema del macOS, ni els teus documents sense preguntar, ni res de dins la fototeca de Fotos. MacDiskCleaner se salta les carpetes protegides del sistema i trasllada primer a la paperera tot el que neteja.",
        ],
      },
      {
        h: 'App de neteja o la pantalla Emmagatzematge integrada',
        p: [
          "El macOS té una pàgina Emmagatzematge a Configuració del Sistema (General → Emmagatzematge) amb recomanacions com Desa a l'iCloud i Buida la paperera automàticament. És un bon començament, però no troba duplicats ni mostra la memòria cau de cada app o els arxius grans oblidats escampats per les carpetes. Una app de neteja hi afegeix aquest detall, i MacDiskCleaner a més explica cada ítem abans d'eliminar-lo.",
        ],
      },
      {
        h: "Netejar l'emmagatzematge o la memòria?",
        p: [
          "L'emmagatzematge és el disc on són els teus arxius. La memòria (RAM) és el que fan servir ara mateix les apps obertes. La neteja d'emmagatzematge allibera espai al disc; la de memòria mostra quines apps fan servir la RAM i t'ajuda a tancar les pesades. MacDiskCleaner fa totes dues coses: la neteja d'emmagatzematge aquí i un monitor de memòria gratuït a la barra de menús.",
        ],
      },
      {
        h: 'Com triar un netejador segur per al MacBook',
        p: ["Comprova això abans d'instal·lar-ne cap:"],
        list: [
          "Signat i certificat per Apple, perquè el macOS l'obri sense avisos",
          "Mostra cada arxiu abans d'eliminar-lo, sense amagar res darrere del pagament",
          "Trasllada els arxius a la paperera en lloc d'eliminar-los de cop",
          'Analitza al teu Mac i no puja els arxius ni els seus noms',
          'Preu clar: una versió gratuïta o un sol preu que veus des del principi',
        ],
      },
      {
        h: 'Quant espai lliure necessita un MacBook?',
        p: [
          "Mantén lliure almenys un 10–15% del disc, uns 20 GB en un MacBook de 256 GB. Per sota, les actualitzacions del macOS poden fallar i l'intercanvi ho alenteix tot. MacDiskCleaner et pot avisar quan el disc és gairebé ple, i l'Auto-Clean evita que s'acumuli memòria cau.",
        ],
      },
    ],
    ctaTitle: 'Mira què omple el teu Mac',
    ctaText: "L'anàlisi és gratuïta i mostra cada arxiu abans d'eliminar res.",
  },
  compareTitle: "MacDiskCleaner i altres netejadors d'emmagatzematge",
  compareLead: "Com queden els netejadors d'emmagatzematge que més es comparen.",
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
    { label: 'Neteja de brossa i memòria cau', values: [true, true, true, false] },
    { label: "Cercador d'arxius duplicats", values: [true, true, false, false] },
    { label: "Cercador d'arxius grans i antics", values: [true, true, false, 'Manualment, amb el mapa'] },
    { label: 'Mapa visual de carpetes', values: [true, true, false, true] },
    { label: 'Sense subscripció', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: "Quina és la millor neteja d'emmagatzematge per al Mac?",
      a: "La millor mostra cada arxiu abans d'eliminar-lo, trasllada els arxius a la paperera, se salta els del sistema i té un preu clar. MacDiskCleaner fa tot això, amb una versió gratuïta i Pro per $12.99 una vegada. CleanMyMac és un paquet de pagament més ampli, DaisyDisk un mapa visual del disc i OnyX una eina gratuïta de manteniment.",
    },
    {
      q: 'Hi ha una neteja gratuïta per al MacBook?',
      a: "Sí. MacDiskCleaner es descarrega gratis: l'anàlisi és il·limitada i pots netejar gratis fins a 2 GB en total, sense compte ni prova. Pro, $12.99 una vegada, fa la neteja il·limitada i afegeix l'eliminació d'arxius grans, la neteja per a desenvolupadors i el desinstal·lador d'apps.",
    },
    {
      q: "És segur fer servir una neteja d'emmagatzematge al Mac?",
      a: "Sí, si l'app mostra cada ítem i trasllada els arxius a la paperera. MacDiskCleaner no toca mai les carpetes de sistema del macOS, explica per què ha trobat cada arxiu i pots recuperar de la paperera tot el que neteges.",
    },
    {
      q: 'Quant espai puc alliberar al MacBook?',
      a: "Depèn de com el facis servir. Molts MacBook alliberen 10–30 GB de memòria cau, descàrregues, duplicats i còpies antigues de l'iPhone, i els de programació o vídeo sovint molt més. L'anàlisi mostra la xifra exacta abans de netejar.",
    },
    {
      q: 'Funciona en MacBook Air i MacBook Pro amb M1 o posterior?',
      a: 'Sí. MacDiskCleaner és una sola app universal amb codi natiu per a Apple Silicon i Intel, i funciona amb macOS 12 Monterey i posteriors en MacBook Air, MacBook Pro, iMac, Mac mini i Mac Studio.',
    },
    {
      q: "Quina diferència hi ha entre netejar l'emmagatzematge i la memòria?",
      a: "La neteja d'emmagatzematge allibera espai al disc, on són els teus arxius. La de memòria té a veure amb la RAM, la memòria que fan servir les apps obertes. MacDiskCleaner té totes dues: neteja d'emmagatzematge i un monitor de memòria gratuït a la barra de menús.",
    },
    {
      q: 'Per què les dades del sistema del meu Mac són tan grans?',
      a: "Les dades del sistema inclouen memòria cau, registres, instantànies del Time Machine, còpies de l'iPhone i dades d'apps. Un netejador pot eliminar la memòria cau, els registres i les còpies; les instantànies es redueixen soles quan el macOS necessita espai. La nostra guia de les dades del sistema n'explica cada part.",
    },
    {
      q: "Necessito un netejador si faig servir l'iCloud?",
      a: "Sovint sí. L'iCloud pot desar alguns arxius només a internet, però la memòria cau, les descàrregues, els duplicats, les còpies de l'iPhone i les dades d'apps es queden al Mac. El netejador les troba; l'iCloud no.",
    },
  ],
  related: [
    { href: '/blog/macbook-storage-cleaner', label: "Neteja d'emmagatzematge del MacBook: guia pas a pas" },
    { href: '/mac-memory-cleaner', label: 'Neteja de memòria del Mac' },
    { href: '/disk-space-analyzer-mac', label: "Analitzador d'espai del disc per al Mac" },
    { href: '/clear-system-data-mac', label: 'Eliminar les dades del sistema al Mac' },
    { href: '/large-file-finder-mac', label: "Cercador d'arxius grans per al Mac" },
    { href: '/duplicate-file-finder-mac', label: 'Cercador de duplicats per al Mac' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Les millors apps per netejar el Mac el 2026' },
    { href: '/blog/is-256gb-enough-macbook', label: "N'hi ha prou amb 256 GB per a un MacBook?" },
  ],
  ctaTitle: 'Allibera espai al Mac avui mateix',
  ctaText: "Descarrega'l gratis, analitza en pocs minuts i mira cada arxiu abans d'eliminar res.",
}
