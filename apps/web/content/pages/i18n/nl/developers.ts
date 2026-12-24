import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: 'Mac-cleaner voor developers: Xcode DerivedData, node_modules en caches',
  metaDescription: 'Ruim Xcode DerivedData, node_modules, CocoaPods, Cargo, Gradle en pakketcaches veilig op. Herkent projecten en raakt nooit broncode of .git aan.',
  breadcrumb: 'Voor developers',
  h1: 'Verlos je schijf',
  h1Accent: 'van buildrommel.',
  lead: 'Xcode, Node, Gradle en consorten vullen je Mac ongemerkt met gigabytes aan bestanden die opnieuw te maken zijn. Het tabblad Developer (ontwikkeling) vindt ze, vertelt welke veilig opnieuw te maken zijn en verplaatst ze naar de prullenmand, zonder ooit je broncode aan te raken.',
  findsTitle: 'Wat het vindt',
  findsLead: 'Zeven toolchains, allemaal met bestanden die je tools zelf opnieuw maken.',
  colTool: 'Toolchain',
  colItems: 'Wat wordt opgeruimd',
  colRestore: 'Hoe het terugkomt',
  targets: [
    {
      tool: 'Xcode',
      items: 'DerivedData, Archives, DeviceSupport voor iOS/watchOS, simulatorcaches',
      restore: 'Opnieuw gemaakt bij de volgende build of als je het apparaat aansluit',
    },
    {
      tool: 'JavaScript / Node',
      items: 'node_modules, .next-buildcache, caches van npm, Yarn en pnpm',
      restore: 'npm install, yarn of pnpm install',
    },
    {
      tool: 'Swift',
      items: '.build-mappen, cache van Swift Package Manager, Pods en cache van CocoaPods',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'target-mappen van Cargo en de registercache', restore: 'cargo build' },
    {
      tool: 'Python',
      items: 'Virtuele omgevingen (.venv, venv) en de pip-cache',
      restore: 'Maak opnieuw met python -m venv en installeer de requirements opnieuw',
    },
    {
      tool: 'Java / Gradle / Android',
      items: 'Builduitvoer en cache van Gradle',
      restore: 'De volgende Gradle-build',
    },
    {
      tool: 'Homebrew en Go',
      items: 'Downloads van Homebrew en de buildcache van Go',
      restore: 'Opnieuw gedownload wanneer nodig',
    },
  ],
  safetyTitle: 'Gemaakt om je werk te beschermen',
  safety: [
    {
      title: 'Herkent projecten, gokt niet op paden',
      text: 'Een map node_modules, target of build staat alleen in de lijst als het manifest (package.json, Cargo.toml, Podfile, build.gradle…) er direct naast staat. Broncode en .git-mappen komen nooit in aanmerking.',
    },
    {
      title: '“Safe to rebuild” (veilig opnieuw te maken) en “Review first” (eerst bekijken)',
      text: 'Alles van projecten waaraan je de laatste twee weken hebt gewerkt, Xcode-archieven die je misschien hebt uitgebracht en DerivedData terwijl Xcode open is, krijgt het label “Review first” en wordt niet geselecteerd.',
    },
    {
      title: 'Altijd eerst naar de prullenmand',
      text: 'Alles wordt naar de prullenmand verplaatst in plaats van gewist, dus je kunt het terugzetten. De rest maken je tools automatisch opnieuw.',
    },
    {
      title: 'Snel en lokaal',
      text: 'Het scannen gebeurt volledig op je Mac. Er worden geen bestandsnamen of paden geüpload.',
    },
  ],
  safetyLink: 'Hoe MacDiskCleaner je bestanden beschermt',
  guidesTitle: 'Opschoongidsen voor developers',
  pricingTitle: 'Gratis scannen, eerlijke prijs',
  pricingPoints: [
    'Scan alles, altijd gratis',
    'Developerbestanden opruimen zit in Pro: eenmalig $12.99, geen abonnement',
    'Alles wat je verwijdert gaat eerst naar de prullenmand',
    'Universele app: Apple Silicon en Intel',
  ],
  faq: [
    {
      q: 'Is het veilig om node_modules te verwijderen?',
      a: 'Ja. npm, Yarn of pnpm maakt node_modules volledig opnieuw vanuit je lockfile. MacDiskCleaner toont de map alleen als er een package.json naast staat, markeert recente projecten met “Review first” en verplaatst de map naar de prullenmand, zodat je hem kunt terughalen.',
    },
    {
      q: 'Kan ik Xcode DerivedData verwijderen?',
      a: 'Ja. DerivedData bevat buildproducten en indexen die Xcode opnieuw maakt; de eerste build daarna duurt langer. Stop Xcode eerst: MacDiskCleaner waarschuwt je als het open is.',
    },
    {
      q: 'Moet ik Xcode Archives verwijderen?',
      a: 'Alleen archieven die je niet meer nodig hebt. Je hebt ze nodig om crashlogs van uitgebrachte versies te symboliseren, dus MacDiskCleaner geeft ze het label “Review first” en selecteert ze nooit vooraf.',
    },
    {
      q: 'Ruimt het Docker op?',
      a: 'Het toont hoeveel ruimte de images, containers en buildcache van Docker innemen (alleen-lezen) en het commando om die terug te winnen. Docker-data wordt nooit door de app zelf verwijderd, want dat moet via Docker gebeuren.',
    },
    {
      q: 'Raakt het mijn broncode of git-geschiedenis aan?',
      a: 'Nee. Het richt zich alleen op mappen met afhankelijkheden, builduitvoer en caches van tools, telkens gecontroleerd met het manifest ernaast. .git-mappen en bronbestanden komen nooit in aanmerking.',
    },
    {
      q: 'Is het tabblad Developer gratis?',
      a: 'Scannen is altijd gratis, dus je ziet elke cache en buildmap met de grootte. Developerbestanden verwijderen hoort bij Pro (eenmalig $12.99, geen abonnement).',
    },
  ],
}
