import type { ToolCopy } from '@/content/pages/tools/types'

export const macUninstallerCopy: ToolCopy = {
  metaTitle: 'Desinstal·la apps del Mac amb les restes | MacDiskCleaner',
  metaDescription: "Desinstal·la apps del Mac del tot: MacDiskCleaner troba la memòria cau, les preferències, els contenidors i els arxius de suport que queden i els elimina amb l'app.",
  keywords: [
    'desinstal·lar apps mac',
    'eliminar apps mac',
    'com desinstal·lar una app al mac',
    'com eliminar una app al macbook',
    'desinstal·lar programes mac',
    'app uninstaller mac',
    "eliminar restes d'apps mac",
  ],
  breadcrumb: 'Desinstal·lador per al Mac',
  h1: 'Desinstal·la apps del Mac',
  h1Accent: 'i tot el que deixen.',
  lead: "Quan arrossegues una app a la paperera, la memòria cau, les preferències i els arxius de suport es queden al Mac. MacDiskCleaner troba aquestes restes, les mostra una per una amb la mida i les elimina juntament amb l'app.",
  heroPoints: [
    'Troba els arxius que queden',
    'Mostra abans cada arxiu',
    'Eliminació amb la paperera',
    'Apple Silicon i Intel',
  ],
  imageAlt: "El desinstal·lador de MacDiskCleaner amb una app, la versió, l'última obertura i els arxius que queden agrupats a Application Support, Caches, Preferences i Logs",
  whatIsTitle: "Què és un desinstal·lador d'apps per al Mac?",
  whatIsText: "Elimina una app juntament amb els arxius que ha creat fora del seu paquet: a Application Support, Caches, Preferences, Containers, Group Containers i Logs. Arrossegar-la a la paperera només elimina l'app, i les restes poden sumar gigabytes amb el temps.",
  featuresTitle: 'Desinstal·lació neta, arxiu per arxiu',
  featuresLead: "Mira quant ocupa realment una app abans d'eliminar-la.",
  features: [
    {
      title: "Mida completa de l'app",
      text: "Cada app mostra el total d'“app + dades”, així que saps quant espai recuperes de debò.",
    },
    {
      title: 'Cercador de restes',
      text: "Arxius d'Application Support, Caches, Preferences, Containers, Group Containers i Logs, relacionats pel nom de l'app i l'identificador del paquet.",
    },
    {
      title: "Tria què se'n va",
      text: "Les restes s'agrupen per tipus, amb la ubicació i la mida. Desmarca el que vulguis conservar o elimina només les restes per restablir una app.",
    },
    {
      title: 'Troba apps que no fas servir',
      text: 'Filtra per Unused (sense usar, no obertes en 90 dies) o Large (grans, 1 GB o més), ordena per nom o mida i mira quan es van obrir per última vegada.',
    },
    {
      title: 'Primer a la paperera',
      text: "L'app i els seus arxius van a la paperera, així que els pots recuperar fins que la buidis.",
    },
    {
      title: "Les apps d'Apple, protegides",
      text: "Les apps d'Apple integrades no són a la llista, així que no les pots eliminar per accident. Cada arxiu passa la mateixa comprovació de seguretat que a la resta de l'app.",
    },
  ],
  stepsTitle: 'Desinstal·la una app del tot en tres passos',
  steps: [
    {
      title: "Tria l'app",
      text: 'Obre Uninstaller (desinstal·lador) i tria una app. Fes servir Unused, Large o el camp de cerca per trobar les que val la pena eliminar.',
    },
    {
      title: 'Revisa les restes',
      text: "Mira la versió, la ubicació, l'última obertura i cada arxiu de suport, memòria cau i preferències, agrupats per tipus.",
    },
    {
      title: 'Desinstal·la',
      text: "Fes clic a Uninstall… (desinstal·la) i confirma-ho. L'app i els arxius triats van junts a la paperera.",
    },
  ],
  compareTitle: 'MacDiskCleaner i altres maneres de desinstal·lar',
  compareLead: 'Com eliminen apps les eines que més es comparen.',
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
    { label: "Desinstal·lador d'apps (elimina les restes)", values: ['Pro', true, false, false] },
    { label: "Mostra cada resta abans d'eliminar-la", values: [true, true, false, false] },
    { label: 'Neteja de brossa i memòria cau', values: [true, true, true, false] },
    { label: "Cercador d'arxius duplicats", values: [true, true, false, false] },
    { label: 'Anàlisi de programari maliciós', values: [false, true, false, false] },
  ],
  faq: [
    {
      q: 'Com desinstal·lo una app del Mac del tot?',
      a: "Tanca l'app, arrossega-la d'Aplicacions a la paperera i després elimina les restes de ~/Library: Application Support, Caches, Preferences, Containers, Group Containers i Logs. MacDiskCleaner troba aquests arxius i els elimina amb l'app en un sol pas.",
    },
    {
      q: 'Arrossegar una app a la paperera la desinstal·la?',
      a: "S'elimina l'app, però no els arxius que ha creat a la carpeta Biblioteca. La memòria cau, les preferències i els arxius de suport es queden al Mac fins que els elimines.",
    },
    {
      q: 'El desinstal·lador és gratuït?',
      a: 'Desinstal·lar apps forma part de Pro ($12.99 una vegada). En la versió gratuïta, el tauler igualment mostra quantes apps tens i quant ocupen amb les seves dades.',
    },
    {
      q: "Puc desinstal·lar les apps d'Apple integrades?",
      a: 'No. Les apps que formen part del macOS, com el Safari, estan protegides pel sistema i MacDiskCleaner no les elimina.',
    },
    {
      q: 'Quines apps troba?',
      a: "Les de la carpeta Aplicacions i les de la teva carpeta d'aplicacions personal, incloses les que són una carpeta més endins. Les d'Apple se salten, i MacDiskCleaner no es pot desinstal·lar a si mateix mentre està obert.",
    },
    {
      q: 'Puc restablir una app sense desinstal·lar-la?',
      a: "Sí. Desmarca l'app, deixa marcades les restes i fes clic a Remove Selected… (elimina la selecció). L'app es queda instal·lada i la pròxima vegada comença com si fos nova.",
    },
    {
      q: 'I si elimino alguna cosa per error?',
      a: "Tot va primer a la paperera. Obre-la al Finder, selecciona l'ítem i tria Treu de la paperera.",
    },
    {
      q: 'És segur eliminar els arxius que queden?',
      a: "Si ja has eliminat l'app, sí; són la seva memòria cau, les preferències i les dades. Si potser la tornaràs a instal·lar i en vols conservar la configuració, desmarca les carpetes Preferences i Application Support abans de desinstal·lar-la.",
    },
  ],
  related: [
    { href: '/blog/how-to-delete-files-mac-wont-delete', label: 'Arxius que no es poden eliminar al Mac' },
    { href: '/blog/how-to-uninstall-apps-on-mac', label: 'Com desinstal·lar apps al Mac' },
    { href: '/mac-cleaner', label: 'App de neteja per al Mac' },
    { href: '/mac-optimizer', label: "Optimitzador d'emmagatzematge del Mac" },
  ],
  ctaTitle: 'Elimina una app del tot',
  ctaText: "Descarrega'l gratis i mira l'espai real que ocupa cada app amb les seves restes.",
}
