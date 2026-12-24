import type { ToolCopy } from '@/content/pages/tools/types'

export const macSystemMonitorCopy: ToolCopy = {
  metaTitle: 'Monitor del sistema per al Mac: CPU, memòria | MacDiskCleaner',
  metaDescription: 'Monitor gratuït per al Mac: processador, pressió de memòria, disc, xarxa, estat de la bateria i temperatura en directe, amb widget i avisos.',
  keywords: [
    'monitor del sistema mac',
    'veure cpu mac',
    'cpu a la barra de menús mac',
    "alternativa al monitor d'activitat",
    'comprovar estat bateria macbook',
    'temperatura macbook',
    'veure ús de ram mac',
    'monitor mac gratis',
  ],
  breadcrumb: 'Monitor del sistema per al Mac',
  h1: 'Mira què fa el teu Mac,',
  h1Accent: "d'un cop d'ull.",
  lead: "El monitor en directe de MacDiskCleaner mostra el processador, la pressió de memòria, el disc, la xarxa, l'estat de la bateria i la temperatura, ordena les apps que més consumeixen i t'avisa abans que el Mac s'alenteixi o s'ompli, des de la barra de menús.",
  heroPoints: ['Gratuït', 'Widget a la barra de menús', 'Avisos intel·ligents', 'Apple silicon i Intel'],
  imageAlt: 'La pantalla Monitor de MacDiskCleaner amb processador, memòria, disc, xarxa, bateria i les apps que més consumeixen en directe',
  whatIsTitle: 'Per què fer servir un monitor del sistema al Mac?',
  whatIsText: "El Monitor d'Activitat llista tots els processos, massa per llegir quan només vols saber per què el ventilador fa soroll o el Mac va lent. Un monitor del sistema posa les xifres importants en una sola pantalla (processador, pressió de memòria, intercanvi, activitat del disc, bateria i temperatura), diu quina app hi ha al darrere i t'avisa quan cal prestar atenció.",
  featuresTitle: 'Tot el que importa, en una sola pantalla',
  featuresLead: 'Xifres en directe, les apps que hi ha al darrere i avisos quan calen.',
  features: [
    {
      title: 'Processador i memòria, en directe',
      text: "El processador, separat en usuari i sistema; la memòria, en apps, reservada i comprimida, amb la pressió de memòria i l'intercanvi.",
    },
    {
      title: 'Disc i xarxa',
      text: 'Lectura i escriptura del disc, baixada i pujada de la xarxa, actualitzades cada 2 segons.',
    },
    {
      title: 'Estat de la bateria',
      text: 'Nivell i estat de càrrega, nombre de cicles i estat de la bateria en una sola targeta.',
    },
    {
      title: 'Temperatura',
      text: "Normal, calenta o molt calenta d'un cop d'ull, amb un avís quan el Mac s'escalfa.",
    },
    {
      title: 'Les que més consumeixen',
      text: 'Les apps que més processador, memòria o disc fan servir. La versió gratuïta mostra les 3 primeres; Pro les mostra totes i et deixa tancar-les.',
      pro: true,
    },
    {
      title: 'Widget i avisos a la barra de menús',
      text: 'Espai lliure, processador, memòria o bateria al costat del rellotge, i avisos de poca memòria, apps que carreguen el processador, Mac calent i disc gairebé ple.',
    },
  ],
  stepsTitle: 'Descobreix per què el Mac va lent en tres passos',
  steps: [
    { title: 'Obre Monitor', text: 'O fes clic a la icona de la barra de menús per a una vista ràpida.' },
    {
      title: 'Troba la causa',
      text: "Pressió de memòria alta, processador ocupat o Mac calent, i l'app que hi ha al darrere.",
    },
    {
      title: 'Soluciona-ho',
      text: "Tanca l'app, allibera espai al disc per a l'intercanvi o treu ítems d'inici de sessió innecessaris.",
    },
  ],
  compareTitle: 'Monitor del sistema: MacDiskCleaner i altres apps per al Mac',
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
    { label: 'Sense subscripció', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Hi ha un monitor del sistema gratuït per al Mac?',
      a: "Sí. El monitor de MacDiskCleaner, el widget de la barra de menús i els avisos intel·ligents són gratuïts. Pro ($12.99 una vegada) afegeix l'historial de 15 minuts, totes les apps a la llista i l'opció de tancar-les des del monitor.",
    },
    {
      q: "Com comprovo l'estat de la bateria del Mac?",
      a: "Obre Configuració del Sistema ▸ Bateria i fes clic al botó d'informació del costat de l'estat de la bateria, o obre Monitor a MacDiskCleaner per veure alhora el nivell de càrrega, els cicles i l'estat.",
    },
    {
      q: 'Com veig el processador i la memòria a la barra de menús?',
      a: "Activa el widget a Settings ▸ Alerts & Menu Bar (Configuració ▸ Avisos i barra de menús) de MacDiskCleaner i tria l'espai lliure, el processador, la memòria o la bateria al costat de la icona.",
    },
    {
      q: "Per què s'escalfa el meu Mac?",
      a: "Normalment una app té ocupat el processador: una pestanya del navegador, una exportació de vídeo o un ajudant encallat. El monitor mostra l'app més pesada; tancar-la o reiniciar-la sol refredar el Mac.",
    },
    {
      q: 'El monitor alenteix el Mac?',
      a: 'No. Llegeix els comptadors del sistema cada 2 segons, cosa que només fa servir una part molt petita del processador.',
    },
  ],
  related: [
    { href: '/blog/see-ram-usage-mac-menu-bar', label: "Veure l'ús de la RAM a la barra de menús" },
    { href: '/blog/find-app-slowing-down-mac', label: 'Quina app alenteix el meu Mac?' },
    { href: '/blog/what-is-draining-battery-mac', label: 'Què gasta la bateria del MacBook?' },
    { href: '/blog/activity-monitor-alternative-mac', label: "Alternativa al Monitor d'Activitat" },
    { href: '/blog/mac-menu-bar-system-monitor', label: 'Guia del monitor de la barra de menús' },
    { href: '/mac-memory-cleaner', label: 'Neteja de memòria del Mac' },
    { href: '/blog/speed-up-mac', label: 'Com accelerar un Mac lent' },
    { href: '/blog/how-to-free-up-memory-on-mac', label: 'Com alliberar memòria al Mac' },
  ],
  ctaTitle: "Descobreix per què s'alenteix el Mac",
  ctaText: "Descarrega'l gratis i activa el widget de la barra de menús. Sense compte.",
}
