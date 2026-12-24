import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: 'Neteja del Mac per a desenvolupadors: Xcode, node_modules',
  metaDescription: 'Neteja amb seguretat Xcode DerivedData, node_modules, CocoaPods, Cargo, Gradle i la memòria cau de paquets al Mac. Reconeix projectes i no toca mai el codi ni .git.',
  breadcrumb: 'Per a desenvolupadors',
  h1: 'Recupera el disc',
  h1Accent: 'de les restes de compilació.',
  lead: "Xcode, Node, Gradle i companyia omplen el Mac en silenci amb gigabytes d'arxius que es poden tornar a crear. La pestanya Developer (desenvolupador) els troba, mostra què es pot recrear amb seguretat i ho trasllada a la paperera, sense tocar mai el codi font.",
  findsTitle: 'Què troba',
  findsLead: "Set conjunts d'eines i tots els arxius que les teves eines poden tornar a crear soles.",
  colTool: "Conjunt d'eines",
  colItems: 'Què es neteja',
  colRestore: 'Com torna',
  targets: [
    {
      tool: 'Xcode',
      items: 'DerivedData, Archives, iOS/watchOS DeviceSupport, memòria cau dels simuladors',
      restore: 'Es torna a crear en la compilació següent o en connectar un dispositiu',
    },
    {
      tool: 'JavaScript / Node',
      items: "node_modules, memòria cau de compilació .next, memòria cau de l'npm, el Yarn i el pnpm",
      restore: 'npm install, yarn o pnpm install',
    },
    {
      tool: 'Swift',
      items: 'Carpetes .build, memòria cau del Swift Package Manager, CocoaPods Pods i la seva memòria cau',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'Carpetes target del Cargo i memòria cau del registry', restore: 'cargo build' },
    {
      tool: 'Python',
      items: 'Entorns virtuals (.venv, venv) i memòria cau del pip',
      restore: "Torna'ls a crear amb python -m venv i reinstal·la les dependències",
    },
    {
      tool: 'Java / Gradle / Android',
      items: 'Resultats de compilació i memòria cau del Gradle',
      restore: 'La compilació següent del Gradle',
    },
    {
      tool: 'Homebrew i Go',
      items: 'Descàrregues del Homebrew i memòria cau de compilació del Go',
      restore: 'Es torna a descarregar quan cal',
    },
  ],
  safetyTitle: 'Fet per protegir la teva feina',
  safety: [
    {
      title: 'Entén els projectes, no endevina rutes',
      text: 'Una carpeta node_modules, target o build només es mostra si al costat hi ha el seu manifest (package.json, Cargo.toml, Podfile, build.gradle…). El codi font i les carpetes .git no es proposen mai.',
    },
    {
      title: '“Safe to rebuild” (es pot recrear) i “Review first” (revisa-ho abans)',
      text: "Tots els projectes en què has treballat les dues últimes setmanes, els arxius de l'Xcode que potser has publicat i DerivedData mentre l'Xcode és obert es marquen com a Review first i no se seleccionen.",
    },
    {
      title: 'Sempre primer a la paperera',
      text: "Tot es trasllada a la paperera, no s'elimina definitivament, així que ho pots recuperar. La resta la tornen a crear automàticament les teves eines.",
    },
    {
      title: 'Ràpid i local',
      text: "L'anàlisi es fa del tot al teu Mac. Els noms i les rutes dels arxius no es pugen mai.",
    },
  ],
  safetyLink: 'Com MacDiskCleaner protegeix els teus arxius',
  guidesTitle: 'Guies de neteja per a desenvolupadors',
  pricingTitle: 'Anàlisi gratuïta, preu honest',
  pricingPoints: [
    'Analitza-ho tot, sempre gratis',
    'La neteja per a desenvolupadors forma part de Pro: $12.99 una vegada, sense subscripció',
    'Cada eliminació passa per la paperera',
    'App universal: Apple Silicon i Intel',
  ],
  faq: [
    {
      q: 'És segur eliminar node_modules?',
      a: "Sí. L'npm, el Yarn o el pnpm tornen a crear tot node_modules a partir de l'arxiu de bloqueig. MacDiskCleaner només el mostra si al costat hi ha package.json, marca els projectes recents com a Review first i el trasllada a la paperera perquè el puguis recuperar.",
    },
    {
      q: 'Puc eliminar Xcode DerivedData?',
      a: "Sí. DerivedData conté resultats de compilació i índexs que l'Xcode torna a crear; la primera compilació posterior és més lenta. Tanca abans l'Xcode. Si està obert, MacDiskCleaner t'avisa.",
    },
    {
      q: "He d'eliminar Xcode Archives?",
      a: "Només els que ja no necessites. Serveixen per llegir els informes d'error de versions publicades, per això MacDiskCleaner els marca com a Review first i no els selecciona mai per endavant.",
    },
    {
      q: 'Neteja el Docker?',
      a: "Mostra quant espai ocupen les imatges, els contenidors i la memòria cau de compilació del Docker (només lectura) i les ordres per alliberar-lo. No elimina mai dades del Docker, perquè això s'ha de fer des del mateix Docker.",
    },
    {
      q: "Toca el codi font o l'historial del git?",
      a: "No. Només treballa amb carpetes de dependències, resultats de compilació i memòria cau d'eines, i comprova cadascuna amb el manifest del costat. Les carpetes .git i els arxius de codi font no es proposen mai.",
    },
    {
      q: 'La pestanya Developer és gratuïta?',
      a: "L'anàlisi sempre és gratuïta, així que veus totes les carpetes de memòria cau i de compilació amb la mida. Eliminar arxius de desenvolupament forma part de Pro ($12.99 una vegada, sense subscripció).",
    },
  ],
}
