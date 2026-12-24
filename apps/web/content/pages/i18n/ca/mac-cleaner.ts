import type { MacCleanerCopy } from '@/content/pages/mac-cleaner'

export const macCleanerCopy: MacCleanerCopy = {
  metaTitle: 'Netejador per al Mac: allibera espai amb seguretat | MacDiskCleaner',
  metaDescription: "Un netejador per al Mac que mostra què elimina: brossa, memòria cau, duplicats, arxius grans i restes d'apps. Anàlisi gratuïta, Pro $12.99 una vegada.",
  keywords: [
    'netejador mac',
    'app per netejar el mac',
    'millor netejador per a mac',
    'com netejar el mac',
    'mac cleaner',
    'netejar macbook',
    'descarregar mac cleaner',
    'neteja del macbook',
    'netejar emmagatzematge mac',
    'eliminar arxius brossa mac',
  ],
  breadcrumb: 'Netejador per al Mac',
  h1: 'El netejador per al Mac',
  h1Accent: 'que mostra què elimina.',
  lead: "MacDiskCleaner troba la brossa, la memòria cau, els duplicats, els arxius grans i les restes d'apps que omplen el Mac, i et deixa revisar cada ítem abans que vagi a la paperera.",
  heroPoints: ['Anàlisi gratuïta', 'Sense subscripció', 'Primer a la paperera', 'Apple Silicon i Intel'],
  heroImageAlt: "MacDiskCleaner mostra l'ús de l'emmagatzematge i l'espai que es pot alliberar",
  whatIsTitle: 'Què és un netejador per al Mac?',
  whatIsText: "Un netejador per al Mac és una app que troba arxius que ja no necessites, com ara memòria cau, registres, duplicats, arxius grans oblidats, descàrregues antigues i restes d'apps eliminades, i els elimina per alliberar espai. Un de bo mostra exactament què ha trobat, trasllada els arxius a la paperera en lloc d'eliminar-los definitivament i no toca mai els arxius del sistema.",
  cleansTitle: 'Què neteja MacDiskCleaner',
  cleansLead: 'Una sola anàlisi cobreix els llocs on el Mac perd espai de debò.',
  cleans: [
    {
      title: 'Brossa i memòria cau',
      text: "Memòria cau d'apps, registres, informes d'error i arxius temporals que s'acumulen durant mesos d'ús normal.",
    },
    {
      title: 'Arxius duplicats',
      text: "Còpies exactes trobades comparant el contingut, no només el nom, conservant l'original.",
    },
    {
      title: 'Arxius grans i antics',
      text: 'Arxius de més de 100 MB i els que fa temps que no obres, ordenats per mida perquè comencis pels importants.',
    },
    {
      title: 'Descàrregues desordenades',
      text: 'Instal·ladors antics (.dmg, .pkg), arxius comprimits i descàrregues oblidades que pots revisar i eliminar amb seguretat.',
    },
    {
      title: 'Arxius de desenvolupament',
      text: 'Xcode DerivedData, memòria cau dels simuladors, node_modules, Cargo, Gradle i paquets, marcats com a segurs o per revisar.',
    },
    {
      title: "Restes d'apps",
      text: 'Desinstal·la les apps amb els arxius de suport, la memòria cau i les preferències que deixen.',
      pro: true,
    },
    {
      title: 'Rastres de privacitat',
      text: 'Historial de navegació, memòria cau i galetes, i les miniatures de la vista ràpida.',
      pro: true,
    },
    {
      title: "Ítems d'inici",
      text: "Mira i elimina les apps que s'inicien cada vegada que obres la sessió.",
      pro: true,
    },
    { title: 'Space Lens', text: "Explora les carpetes per mida i mira exactament on ha anat l'espai." },
  ],
  bestTitle: 'Com triar el millor netejador per al Mac',
  bestLead: "El millor netejador és aquell a qui pots confiar els teus arxius. Comprova aquestes cinc coses abans d'instal·lar-ne cap.",
  criteria: [
    {
      title: "Ho mostra tot abans d'eliminar",
      text: "Has de veure cada arxiu, la mida i la ubicació, i res no s'ha d'eliminar automàticament.",
    },
    {
      title: 'Fa servir la paperera',
      text: "Els arxius han d'anar primer a la paperera del macOS perquè puguis corregir un error amb Treu de la paperera.",
    },
    {
      title: 'No toca els arxius del sistema',
      text: "Les carpetes del sistema, els clauers i les preferències han d'estar bloquejats, facis clic on facis clic.",
    },
    {
      title: 'Treballa localment',
      text: "Els noms i el contingut dels arxius no s'han de pujar per analitzar-los.",
    },
    {
      title: 'Un preu clar',
      text: "Busca una versió gratuïta que funcioni de debò i un preu fàcil d'entendre, no una prova que es converteix en una subscripció anual.",
    },
  ],
  compareTitle: 'MacDiskCleaner i altres netejadors per al Mac',
  compareLead: 'Una mirada honesta a les apps que més es comparen.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX', 'DaisyDisk'],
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
    {
      label: 'Opció gratuïta',
      values: [
        'Anàlisi completa + 2 GB de neteja, sense límit de temps',
        'Prova de 7 dies',
        'Totalment gratuït',
        'La prova analitza, però no elimina',
      ],
    },
    { label: 'Neteja de brossa i memòria cau', values: [true, true, true, false] },
    { label: "Cercador d'arxius duplicats", values: [true, true, false, false] },
    { label: "Cercador d'arxius grans i antics", values: [true, true, false, 'Manualment, amb el mapa'] },
    { label: "Desinstal·lador d'apps (elimina les restes)", values: ['Pro', true, false, false] },
    { label: 'Neteja per a desenvolupadors (Xcode, node_modules…)', values: [true, 'Parcial', false, false] },
    { label: 'Anàlisi de programari maliciós', values: [false, true, false, false] },
  ],
  tableNote: 'Els preus de la competència són orientatius i varien segons la regió i les promocions. Consulta el preu actual al web de cada fabricant.',
  compareLinks: [
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Les millors apps per netejar el Mac el 2026' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner i CleanMyMac' },
    { href: '/vs/onyx', label: 'MacDiskCleaner i OnyX' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner i DaisyDisk' },
  ],
  freeTitle: 'Gratuït, sense límit de temps',
  freeFeatures: [
    'Analitza tot el Mac tantes vegades com vulguis',
    'Mira tots els resultats, sense res amagat ni difuminat',
    'Neteja gratis fins a 2 GB en total',
    'Sense compte, prova ni targeta de crèdit',
  ],
  freeLink: 'Netejador gratuït per al Mac: què inclou',
  proTitle: 'Pro — $12.99 una vegada',
  proFeatures: [
    'Neteja il·limitada',
    "Desinstal·lador d'apps que elimina les restes",
    "Neteja de privacitat i gestor d'inici",
    'Anàlisis programades i actualitzacions per sempre',
  ],
  proLink: 'Mira els preus',
  howTitle: 'Neteja el Mac en tres passos',
  steps: [
    {
      title: 'Analitza',
      text: "Tria una anàlisi ràpida o a fons de la carpeta d'inici o de carpetes concretes.",
    },
    {
      title: 'Revisa',
      text: "Els resultats s'agrupen per tipus, amb la mida i la ubicació. Tria què vols eliminar.",
    },
    {
      title: 'Neteja',
      text: 'Els arxius triats van a la paperera, així que els pots recuperar fins que la buidis.',
    },
  ],
  duplicatesImageAlt: 'El cercador de duplicats de MacDiskCleaner agrupa arxius iguals',
  cleanupImageAlt: 'La pantalla de neteja de MacDiskCleaner llista brossa i memòria cau',
  safetyTitle: 'Fet perquè hi puguis confiar els teus arxius',
  safetyText: "Cada neteja passa primer per la paperera. Les carpetes del sistema, els clauers i les preferències són en una llista de bloqueig estricta que es comprova abans de cada eliminació. L'anàlisi es fa del tot al teu Mac; els noms, les rutes i el contingut dels arxius no es pugen mai.",
  safetyLink: 'Com MacDiskCleaner protegeix els teus arxius',
  faq: [
    {
      q: 'Quin és el millor netejador per al Mac?',
      a: 'Depèn del que necessites. Per alliberar espai sense subscripció, MacDiskCleaner troba brossa, duplicats, arxius grans i brossa de desenvolupament per $12.99 una vegada, i té una versió gratuïta. CleanMyMac és el paquet més ampli i inclou anàlisi de programari maliciós, però es ven sobretot com a subscripció anual. OnyX és gratuït, però per a usuaris tècnics, i DaisyDisk ($9.99) és el millor per explorar el disc visualment.',
    },
    {
      q: 'Necessito un netejador per al Mac?',
      a: "Per a l'ús diari, no; el macOS gestiona sol la majoria d'arxius temporals. Un netejador és útil quan t'estàs quedant sense espai o quan vols trobar de pressa duplicats, arxius grans oblidats, descàrregues antigues i restes d'apps que costen de trobar a mà.",
    },
    {
      q: 'Són segurs els netejadors per al Mac?',
      a: "Sí, si mostren què s'elimina, traslladen els arxius a la paperera en lloc d'eliminar-los definitivament i bloquegen els arxius del sistema. MacDiskCleaner fa totes tres coses: tu aproves cada eliminació, tot va primer a la paperera, i les carpetes del sistema, els clauers i les preferències no es poden eliminar de cap manera.",
    },
    {
      q: 'Hi ha un netejador gratuït per al Mac?',
      a: 'Sí. MacDiskCleaner es descarrega i analitza gratis, sense límit de temps, i pots netejar gratis fins a 2 GB en total. OnyX també és gratuït, però és una eina de manteniment, no un netejador guiat.',
    },
    {
      q: 'El macOS té un netejador integrat?',
      a: "En part. Configuració del Sistema → General → Emmagatzematge ofereix recomanacions com Desa a l'iCloud, Optimitza l'emmagatzematge i Buida la paperera automàticament, i una revisió d'arxius grans a Documents. No troba duplicats a tot el Mac ni buida la memòria cau de les apps o els arxius de desenvolupament.",
    },
    {
      q: 'El Mac anirà més ràpid després de netejar-lo?',
      a: "Sobretot ajuda quan el disc d'arrencada és gairebé ple, perquè el macOS necessita espai lliure per a la memòria virtual, les actualitzacions i la memòria cau. Si ja tens prou espai, eliminar arxius no accelerarà gaire el Mac; treure ítems d'inici de sessió innecessaris sol ajudar més.",
    },
    {
      q: 'Amb quins Mac és compatible MacDiskCleaner?',
      a: 'Amb tots els Mac amb macOS 12 Monterey o posterior, en Apple Silicon (M1 i posteriors) o Intel: MacBook Air, MacBook Pro, iMac, Mac mini, Mac Studio i Mac Pro.',
    },
    {
      q: 'MacDiskCleaner és una subscripció?',
      a: 'No. Pro és un sol pagament de $12.99, amb actualitzacions per sempre i 30 dies de reemborsament. Una llicència activa un Mac i la pots traslladar a un de nou.',
    },
    {
      q: 'MacDiskCleaner elimina virus o programari maliciós?',
      a: "No. Neteja l'emmagatzematge i no té cap escàner de programari maliciós. El macOS té la seva pròpia protecció (XProtect).",
    },
  ],
  guides: [
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Com eliminar arxius brossa del Mac' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Mac gairebé sense espai? Com solucionar-ho' },
    { href: '/clear-system-data-mac', label: 'Com eliminar les dades del sistema al Mac' },
    {
      href: '/blog/best-free-mac-cleaner-apps-2026',
      label: 'Els millors netejadors gratuïts per al Mac el 2026',
    },
  ],
  ctaTitle: 'Prova el netejador per al Mac gratis',
  ctaText: "Descarrega'l, analitza i mira exactament què es pot netejar. Sense compte.",
}
