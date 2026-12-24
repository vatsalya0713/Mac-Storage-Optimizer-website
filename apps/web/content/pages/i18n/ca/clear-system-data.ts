import type { ClearSystemDataCopy } from '@/content/pages/clear-system-data'

export const clearSystemDataCopy: ClearSystemDataCopy = {
  metaTitle: 'Com eliminar les dades del sistema al Mac (segur, 2026)',
  metaDescription: "Què són realment les “Dades del sistema” al Mac i com reduir-les amb seguretat: instantànies, memòria cau, registres, còpies de l'iPhone, Xcode, amb ordres.",
  breadcrumb: 'Eliminar les dades del sistema',
  h1: 'Neteja les “Dades del sistema” del Mac',
  h1Accent: 'de manera segura.',
  lead: "Les dades del sistema solen ser la part més gran i menys explicada de l'emmagatzematge del Mac. Aquí tens què contenen realment i com reduir-les sense espatllar res.",
  quickTitle: 'Resposta ràpida',
  quick: "No pots eliminar les “Dades del sistema” com un sol ítem, però sí reduir-les: elimina les instantànies locals antigues del Time Machine, buida la memòria cau i els registres de les apps a ~/Library, elimina còpies antigues de l'iPhone i l'iPad, neteja l'Xcode i altres dades de desenvolupament i reinicia el Mac perquè desapareguin els arxius temporals d'intercanvi. Comprova el resultat a Configuració del Sistema → General → Emmagatzematge.",
  insideTitle: 'Què contenen normalment les dades del sistema',
  inside: [
    { name: 'Instantànies locals del Time Machine', where: 'Les gestiona el macOS; les pots llistar amb tmutil' },
    { name: 'Memòria cau de les apps', where: '~/Library/Caches' },
    { name: 'Registres i informes de diagnòstic', where: '~/Library/Logs' },
    {
      name: "Còpies de seguretat de l'iPhone i l'iPad",
      where: '~/Library/Application Support/MobileSync/Backup',
    },
    { name: 'Xcode, simuladors i altres dades de desenvolupament', where: '~/Library/Developer' },
    { name: "Restes d'apps eliminades", where: '~/Library/Application Support, ~/Library/Containers' },
    {
      name: "Arxius d'intercanvi i temporals",
      where: 'Els crea el macOS mentre funciona; desapareixen en reiniciar',
    },
  ],
  manualTitle: 'Pas a pas: redueix les dades del sistema manualment',
  manualLead: "Segueix l'ordre de dalt a baix; els primers passos solen alliberar més espai. Tanca una app abans de buidar-ne la memòria cau.",
  manual: [
    {
      title: '1. Mira què indica el macOS',
      text: 'Obre Configuració del Sistema → General → Emmagatzematge i espera que la barra acabi de calcular. Apunta la mida de les dades del sistema per poder comparar el resultat.',
    },
    {
      title: '2. Elimina les instantànies locals antigues del Time Machine',
      text: 'Si fas servir el Time Machine, el macOS desa instantànies locals al disc i les compta com a dades del sistema. Llista-les i elimina les que no necessites segons la data del nom (el macOS també les elimina sol quan falta espai).',
      code: "tmutil listlocalsnapshots /\nsudo tmutil deletelocalsnapshots 2026-10-01-120000",
    },
    {
      title: '3. Buida la memòria cau de les apps',
      text: 'Al Finder, tria Ves → Ves a la carpeta…, escriu ~/Library/Caches i trasllada a la paperera les carpetes de les apps que fas servir molt (navegadors, Spotify, Slack, Adobe…). Les apps tornen a crear el que necessiten.',
    },
    {
      title: '4. Elimina els registres antics',
      text: 'Obre ~/Library/Logs i elimina les carpetes de registres antigues i DiagnosticReports. Només són útils mentre resols un problema.',
    },
    {
      title: "5. Elimina les còpies antigues de l'iPhone i l'iPad",
      text: "Connecta l'iPhone o l'iPad, selecciona'l a la barra lateral del Finder, fes clic a l'opció de gestionar les còpies de seguretat i elimina les que no necessites. Sense el dispositiu, obre ~/Library/Application Support/MobileSync/Backup i trasllada les carpetes antigues a la paperera. Una còpia completa pot ocupar desenes de gigabytes.",
    },
    {
      title: "6. Neteja les dades de l'Xcode i dels simuladors (desenvolupadors)",
      text: "DerivedData i els simuladors antics es poden eliminar amb seguretat; l'Xcode torna a crear el que necessita.",
      code: "rm -rf ~/Library/Developer/Xcode/DerivedData\nxcrun simctl delete unavailable",
    },
    {
      title: "7. Elimina les restes d'apps eliminades",
      text: "A ~/Library/Application Support i ~/Library/Containers, busca carpetes amb noms d'apps que ja no tens i trasllada-les a la paperera.",
    },
    {
      title: '8. Buida la paperera i reinicia el Mac',
      text: "No s'allibera espai fins que buides la paperera. En reiniciar, també s'eliminen els arxius d'intercanvi i temporals. Torna a mirar Emmagatzematge; la xifra pot trigar uns minuts a actualitzar-se.",
    },
  ],
  avoidTitle: 'No eliminis això',
  avoid: [
    'Res de les carpetes /System, /Library/Apple i /private; el macOS les protegeix per alguna raó.',
    'Els clauers (~/Library/Keychains) i les preferències (~/Library/Preferences).',
    "Els contenidors d'apps que encara fas servir; hi ha els documents i la configuració d'aquelles apps.",
  ],
  fastTitle: 'Més ràpid: deixa que MacDiskCleaner ho analitzi',
  fast: [
    {
      title: 'Mira què hi ha realment',
      text: "Una sola anàlisi llista la memòria cau, els registres, les dades de desenvolupament i les restes d'apps que formen les dades del sistema, amb les mides.",
    },
    {
      title: "Tria què se'n va",
      text: 'Els ítems segurs ja estan seleccionats; tot el que val la pena mirar abans està marcat com a Review first (revisa-ho abans) i no es selecciona.',
    },
    {
      title: 'Neteja amb seguretat',
      text: 'Tot va primer a la paperera i les rutes protegides del sistema estan bloquejades, així que no pot desaparèixer res important.',
    },
  ],
  guideLink: "Per què les dades del sistema són tan grans (més de 100 GB)? Llegeix l'explicació completa",
  faq: [
    {
      q: 'Què són realment les “Dades del sistema” al Mac?',
      a: "Són la categoria d'Emmagatzematge per a tot el que no són Aplicacions, Documents, Fotos, iCloud Drive ni cap altra categoria amb nom: memòria cau, registres, instantànies locals del Time Machine, còpies de dispositius, dades de desenvolupament, arxius de suport i temporals.",
    },
    {
      q: 'Puc eliminar les dades del sistema al Mac?',
      a: "No com un sol ítem, però les pots reduir amb seguretat eliminant-ne el contingut: instantànies antigues, memòria cau, registres, còpies de dispositius, dades de desenvolupament i restes d'apps. No eliminis mai arxius de /System ni els clauers.",
    },
    {
      q: 'Per què les dades del sistema ocupen més de 100 GB?',
      a: "Normalment per una o dues causes: instantànies del Time Machine que encara no s'han eliminat, diverses còpies antigues de l'iPhone i l'iPad o dades de l'Xcode i dels simuladors. Comprova primer aquestes tres coses.",
    },
    {
      q: 'Reiniciar redueix les dades del sistema?',
      a: "Sí, una mica: elimina els arxius d'intercanvi i part dels temporals, i dona al macOS l'oportunitat d'eliminar instantànies que no calen. No elimina la memòria cau, les còpies ni les dades de desenvolupament.",
    },
    {
      q: 'És segur eliminar ~/Library/Caches?',
      a: "Buidar les carpetes de memòria cau d'apps concretes és segur; es tornen a crear, tot i que l'app pot anar més lenta la primera vegada. Tanca abans l'app i trasllada les carpetes a la paperera en lloc d'eliminar-les definitivament.",
    },
    {
      q: 'Per què les dades del sistema tornen a créixer?',
      a: "La memòria cau, els registres i les instantànies s'acumulen mentre fas servir el Mac. És normal; una neteja cada mes o cada dos mesos ho manté sota control, i MacDiskCleaner Pro pot fer anàlisis programades.",
    },
  ],
  ctaTitle: 'Mira què hi ha realment a les teves dades del sistema',
}
