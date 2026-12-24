import type { Localized } from '@/lib/localized'
import type { FaqItem } from '@/components/site/FaqSection'
import * as ja from '@/content/pages/i18n/ja/developers'
import * as it from '@/content/pages/i18n/it/developers'
import * as ptBr from '@/content/pages/i18n/pt-br/developers'
import * as ko from '@/content/pages/i18n/ko/developers'
import * as zhHant from '@/content/pages/i18n/zh-hant/developers'
import * as tr from '@/content/pages/i18n/tr/developers'
import * as nl from '@/content/pages/i18n/nl/developers'
import * as kaCopy from '@/content/pages/i18n/ka/developers'
import * as caCopy from '@/content/pages/i18n/ca/developers'
import * as msCopy from '@/content/pages/i18n/ms/developers'
import * as srCopy from '@/content/pages/i18n/sr/developers'
import * as hrCopy from '@/content/pages/i18n/hr/developers'
import * as ruCopy from '@/content/pages/i18n/ru/developers'
import * as roCopy from '@/content/pages/i18n/ro/developers'
import * as heCopy from '@/content/pages/i18n/he/developers'
import * as thCopy from '@/content/pages/i18n/th/developers'
import * as idCopy from '@/content/pages/i18n/id/developers'
import * as svCopy from '@/content/pages/i18n/sv/developers'
import * as plCopy from '@/content/pages/i18n/pl/developers'
import * as arCopy from '@/content/pages/i18n/ar/developers'
import * as zhHansCopy from '@/content/pages/i18n/zh-hans/developers'

export type DevelopersCopy = {
  metaTitle: string
  metaDescription: string
  breadcrumb: string
  h1: string
  h1Accent: string
  lead: string
  findsTitle: string
  findsLead: string
  colTool: string
  colItems: string
  colRestore: string
  targets: { tool: string; items: string; restore: string }[]
  safetyTitle: string
  safety: { title: string; text: string }[]
  safetyLink: string
  pricingTitle: string
  guidesTitle: string
  pricingPoints: string[]
  faq: FaqItem[]
}

export const developersCopy: Localized<DevelopersCopy> = {
  en: {
    metaTitle: 'Mac Cleaner for Developers: Xcode DerivedData, node_modules & Caches',
    metaDescription:
      'Safely clear Xcode DerivedData, node_modules, CocoaPods, Cargo, Gradle and package caches on Mac — project-aware, never touching source or .git.',
    breadcrumb: 'For developers',
    h1: 'Take back your disk from',
    h1Accent: 'build junk.',
    lead: 'Xcode, Node, Gradle and friends quietly fill a Mac with gigabytes of regenerable files. The Developer tab finds them, tells you which are safe to rebuild, and moves them to the Trash — without ever touching your source code.',
    findsTitle: 'What it finds',
    findsLead: 'Seven toolchains — every artifact your tools rebuild on their own.',
    colTool: 'Toolchain',
    colItems: 'What gets cleaned',
    colRestore: 'How it comes back',
    targets: [
      { tool: 'Xcode', items: 'DerivedData, Archives, iOS/watchOS DeviceSupport, simulator caches', restore: 'Rebuilt on the next build or device connection' },
      { tool: 'JavaScript / Node', items: 'node_modules, .next build cache, npm, Yarn and pnpm caches', restore: 'npm install, yarn or pnpm install' },
      { tool: 'Swift', items: '.build folders, Swift Package Manager cache, CocoaPods Pods and cache', restore: 'swift build, pod install' },
      { tool: 'Rust', items: 'Cargo target folders and the registry cache', restore: 'cargo build' },
      { tool: 'Python', items: 'Virtual environments (.venv, venv) and the pip cache', restore: 'Recreate with python -m venv, reinstall requirements' },
      { tool: 'Java / Gradle / Android', items: 'Gradle build output and the Gradle cache', restore: 'The next Gradle build' },
      { tool: 'Homebrew & Go', items: 'Homebrew downloads and the Go build cache', restore: 'Fetched again on demand' },
    ],
    safetyTitle: 'Built to protect your work',
    safety: [
      { title: 'Project-aware, not path-guessing', text: 'A node_modules, target or build folder is only listed when its manifest (package.json, Cargo.toml, Podfile, build.gradle…) sits right next to it. Source code and .git folders are never candidates.' },
      { title: '"Safe to rebuild" vs "Review first"', text: 'Anything from a project you touched in the last two weeks, Xcode archives you may have shipped, and DerivedData while Xcode is open are labelled Review first and left unselected.' },
      { title: 'Trash first, always', text: 'Everything is moved to the Trash rather than erased, so you can put it back. Your tools regenerate the rest automatically.' },
      { title: 'Fast and local', text: 'Scanning runs entirely on your Mac. No file names or paths are uploaded anywhere.' },
    ],
    safetyLink: 'How MacDiskCleaner keeps your files safe',
    guidesTitle: 'Developer cleanup guides',
    pricingTitle: 'Free to scan, fair to keep',
    pricingPoints: ['Scan everything — always free', 'Developer cleanup is Pro: $12.99 once, no subscription', 'Every removal goes to the Trash first', 'Universal app: Apple Silicon and Intel'],
    faq: [
      { q: 'Is it safe to delete node_modules?', a: 'Yes. node_modules is fully regenerated by npm, Yarn or pnpm from your lockfile. MacDiskCleaner only lists it when a package.json sits next to it, marks recently used projects as Review first, and moves it to the Trash so it stays recoverable.' },
      { q: 'Can I delete Xcode DerivedData?', a: 'Yes. DerivedData holds build products and indexes that Xcode recreates; the first build afterwards is slower. Quit Xcode first — MacDiskCleaner warns you if it is running.' },
      { q: 'Should I delete Xcode Archives?', a: 'Only ones you no longer need. Archives are what you need to symbolicate crash logs for builds you shipped, so MacDiskCleaner labels them Review first and never pre-selects them.' },
      { q: 'Does it clean Docker?', a: 'It shows how much space Docker images, containers and build cache use (read-only) and the command to reclaim it. It never deletes Docker data itself, because that must go through Docker.' },
      { q: 'Will it touch my source code or git history?', a: 'No. It only targets dependency folders, build output and tool caches, each verified against a sibling manifest file. .git folders and source files are never candidates.' },
      { q: 'Is the Developer tab free?', a: 'Scanning is always free, so you can see every cache and build folder and its size. Removing developer files is part of Pro ($12.99 one-time, no subscription).' },
    ],
  },
  es: {
    metaTitle: 'Limpiador de Mac para desarrolladores: Xcode, node_modules y cachés',
    metaDescription:
      'Borra con seguridad DerivedData de Xcode, node_modules, CocoaPods, Cargo, Gradle y cachés de paquetes, sin tocar tu código ni .git.',
    breadcrumb: 'Para desarrolladores',
    h1: 'Recupera tu disco de la',
    h1Accent: 'basura de compilación.',
    lead: 'Xcode, Node, Gradle y compañía llenan el Mac de gigas de archivos que se pueden regenerar. La pestaña Developer los encuentra, te dice cuáles son seguros de reconstruir y los mueve a la Papelera, sin tocar nunca tu código.',
    findsTitle: 'Qué encuentra',
    findsLead: 'Siete cadenas de herramientas: todo lo que tus herramientas vuelven a generar solas.',
    colTool: 'Herramienta',
    colItems: 'Qué se limpia',
    colRestore: 'Cómo se recupera',
    targets: [
      { tool: 'Xcode', items: 'DerivedData, Archives, DeviceSupport de iOS/watchOS, cachés del simulador', restore: 'Se regenera en la siguiente compilación o al conectar el dispositivo' },
      { tool: 'JavaScript / Node', items: 'node_modules, caché de compilación .next, cachés de npm, Yarn y pnpm', restore: 'npm install, yarn o pnpm install' },
      { tool: 'Swift', items: 'Carpetas .build, caché de Swift Package Manager, Pods y caché de CocoaPods', restore: 'swift build, pod install' },
      { tool: 'Rust', items: 'Carpetas target de Cargo y la caché del registro', restore: 'cargo build' },
      { tool: 'Python', items: 'Entornos virtuales (.venv, venv) y la caché de pip', restore: 'Recréalos con python -m venv y reinstala las dependencias' },
      { tool: 'Java / Gradle / Android', items: 'Salida de compilación y caché de Gradle', restore: 'La siguiente compilación de Gradle' },
      { tool: 'Homebrew y Go', items: 'Descargas de Homebrew y la caché de compilación de Go', restore: 'Se descargan de nuevo cuando hacen falta' },
    ],
    safetyTitle: 'Pensado para proteger tu trabajo',
    safety: [
      { title: 'Entiende tus proyectos', text: 'Una carpeta node_modules, target o build solo aparece si su manifiesto (package.json, Cargo.toml, Podfile, build.gradle…) está justo al lado. El código fuente y las carpetas .git nunca son candidatos.' },
      { title: '«Se puede regenerar» o «Revisar antes»', text: 'Lo de proyectos que tocaste en las últimas dos semanas, los archivos de Xcode que quizá publicaste y DerivedData con Xcode abierto se marcan como «Revisar antes» y no se seleccionan.' },
      { title: 'Siempre a la Papelera primero', text: 'Todo se mueve a la Papelera en lugar de borrarse, así que puedes recuperarlo. Tus herramientas regeneran el resto solas.' },
      { title: 'Rápido y local', text: 'El análisis se hace íntegramente en tu Mac. No se sube ningún nombre de archivo ni ruta.' },
    ],
    safetyLink: 'Cómo protege MacDiskCleaner tus archivos',
    guidesTitle: 'Guías de limpieza para programadores',
    pricingTitle: 'Analizar es gratis, el precio es justo',
    pricingPoints: ['Analiza todo, siempre gratis', 'La limpieza para desarrolladores es Pro: $12.99 una vez, sin suscripción', 'Todo va primero a la Papelera', 'App universal: Apple Silicon e Intel'],
    faq: [
      { q: '¿Es seguro borrar node_modules?', a: 'Sí. npm, Yarn o pnpm regeneran node_modules por completo a partir de tu lockfile. MacDiskCleaner solo lo muestra si hay un package.json al lado, marca los proyectos recientes como «Revisar antes» y lo mueve a la Papelera para que siga siendo recuperable.' },
      { q: '¿Puedo borrar DerivedData de Xcode?', a: 'Sí. DerivedData contiene productos de compilación e índices que Xcode vuelve a crear; la primera compilación posterior será más lenta. Cierra Xcode antes: MacDiskCleaner te avisa si está abierto.' },
      { q: '¿Debo borrar los Archives de Xcode?', a: 'Solo los que ya no necesites. Los Archives sirven para simbolizar los informes de fallos de versiones publicadas, por eso MacDiskCleaner los marca como «Revisar antes» y nunca los preselecciona.' },
      { q: '¿Limpia Docker?', a: 'Muestra cuánto espacio ocupan las imágenes, contenedores y la caché de compilación de Docker (solo lectura) y el comando para liberarlo. Nunca borra datos de Docker por su cuenta, porque eso debe hacerse a través de Docker.' },
      { q: '¿Tocará mi código o mi historial de git?', a: 'No. Solo apunta a carpetas de dependencias, salidas de compilación y cachés de herramientas, verificadas con su manifiesto. Las carpetas .git y los archivos de código nunca son candidatos.' },
      { q: '¿La pestaña Developer es gratis?', a: 'Analizar siempre es gratis: ves cada caché y carpeta de compilación con su tamaño. Borrar archivos de desarrollo forma parte de Pro ($12.99, pago único, sin suscripción).' },
    ],
  },
  de: {
    metaTitle: 'Mac Cleaner für Entwickler: Xcode, node_modules & Caches löschen',
    metaDescription:
      'Xcode DerivedData, node_modules, CocoaPods, Cargo, Gradle und Paket-Caches auf dem Mac sicher löschen – Quellcode und .git bleiben unberührt.',
    breadcrumb: 'Für Entwickler',
    h1: 'Hol dir deinen Speicher vom',
    h1Accent: 'Build-Müll zurück.',
    lead: 'Xcode, Node, Gradle & Co. füllen einen Mac still mit Gigabytes an neu erzeugbaren Dateien. Der Developer-Tab findet sie, sagt dir, was gefahrlos neu gebaut werden kann, und verschiebt es in den Papierkorb – ohne deinen Quellcode je anzurühren.',
    findsTitle: 'Was gefunden wird',
    findsLead: 'Sieben Toolchains – alles, was deine Tools von selbst neu erstellen.',
    colTool: 'Toolchain',
    colItems: 'Was bereinigt wird',
    colRestore: 'Wie es zurückkommt',
    targets: [
      { tool: 'Xcode', items: 'DerivedData, Archives, iOS/watchOS DeviceSupport, Simulator-Caches', restore: 'Beim nächsten Build oder Geräteanschluss neu erstellt' },
      { tool: 'JavaScript / Node', items: 'node_modules, .next-Build-Cache, npm-, Yarn- und pnpm-Caches', restore: 'npm install, yarn oder pnpm install' },
      { tool: 'Swift', items: '.build-Ordner, Swift-Package-Manager-Cache, CocoaPods-Pods und -Cache', restore: 'swift build, pod install' },
      { tool: 'Rust', items: 'Cargo-target-Ordner und der Registry-Cache', restore: 'cargo build' },
      { tool: 'Python', items: 'Virtuelle Umgebungen (.venv, venv) und der pip-Cache', restore: 'Mit python -m venv neu anlegen, Abhängigkeiten neu installieren' },
      { tool: 'Java / Gradle / Android', items: 'Gradle-Build-Ausgabe und Gradle-Cache', restore: 'Der nächste Gradle-Build' },
      { tool: 'Homebrew & Go', items: 'Homebrew-Downloads und der Go-Build-Cache', restore: 'Bei Bedarf neu geladen' },
    ],
    safetyTitle: 'Gebaut, um deine Arbeit zu schützen',
    safety: [
      { title: 'Projektbewusst statt Pfade raten', text: 'Ein node_modules-, target- oder build-Ordner wird nur angezeigt, wenn das zugehörige Manifest (package.json, Cargo.toml, Podfile, build.gradle …) direkt daneben liegt. Quellcode und .git-Ordner sind nie Kandidaten.' },
      { title: '„Sicher neu erstellbar“ vs. „Erst prüfen“', text: 'Alles aus Projekten, an denen du in den letzten zwei Wochen gearbeitet hast, Xcode-Archive, die du vielleicht veröffentlicht hast, und DerivedData bei geöffnetem Xcode werden als „Erst prüfen“ markiert und nicht vorausgewählt.' },
      { title: 'Immer zuerst in den Papierkorb', text: 'Alles wird in den Papierkorb verschoben statt gelöscht – du kannst es also zurücklegen. Den Rest erzeugen deine Tools automatisch neu.' },
      { title: 'Schnell und lokal', text: 'Der Scan läuft komplett auf deinem Mac. Keine Dateinamen oder Pfade werden hochgeladen.' },
    ],
    safetyLink: 'So schützt MacDiskCleaner deine Dateien',
    guidesTitle: 'Bereinigungs-Anleitungen für Entwickler',
    pricingTitle: 'Gratis scannen, fair behalten',
    pricingPoints: ['Alles scannen – immer kostenlos', 'Entwickler-Bereinigung ist Pro: einmalig $12.99, kein Abo', 'Alles landet zuerst im Papierkorb', 'Universelle App: Apple Silicon und Intel'],
    faq: [
      { q: 'Kann ich node_modules gefahrlos löschen?', a: 'Ja. npm, Yarn oder pnpm erzeugen node_modules aus deiner Lockfile vollständig neu. MacDiskCleaner zeigt den Ordner nur an, wenn daneben eine package.json liegt, markiert kürzlich genutzte Projekte als „Erst prüfen“ und verschiebt ihn in den Papierkorb.' },
      { q: 'Darf ich Xcode DerivedData löschen?', a: 'Ja. DerivedData enthält Build-Produkte und Indizes, die Xcode neu erstellt; der erste Build danach dauert länger. Beende Xcode vorher – MacDiskCleaner warnt dich, wenn es läuft.' },
      { q: 'Sollte ich Xcode-Archive löschen?', a: 'Nur die, die du nicht mehr brauchst. Archive benötigst du, um Absturzberichte veröffentlichter Builds zu symbolisieren – deshalb markiert MacDiskCleaner sie als „Erst prüfen“ und wählt sie nie vor.' },
      { q: 'Räumt es Docker auf?', a: 'Es zeigt (nur lesend), wie viel Platz Docker-Images, Container und der Build-Cache belegen, und den Befehl, um ihn freizugeben. Docker-Daten löscht es nie selbst, weil das über Docker laufen muss.' },
      { q: 'Werden Quellcode oder Git-Verlauf angefasst?', a: 'Nein. Ziel sind nur Abhängigkeitsordner, Build-Ausgaben und Tool-Caches, jeweils anhand eines Manifests daneben geprüft. .git-Ordner und Quelldateien sind nie Kandidaten.' },
      { q: 'Ist der Developer-Tab kostenlos?', a: 'Scannen ist immer kostenlos: Du siehst jeden Cache und Build-Ordner mit seiner Größe. Entwicklerdateien zu löschen gehört zu Pro (einmalig $12.99, kein Abo).' },
    ],
  },
  fr: {
    metaTitle: 'Nettoyeur Mac pour développeurs : Xcode, node_modules et caches',
    metaDescription:
      'Supprimez sans risque DerivedData de Xcode, node_modules, CocoaPods, Cargo, Gradle et les caches de paquets, sans toucher au code ni à .git.',
    breadcrumb: 'Pour les développeurs',
    h1: 'Reprenez votre disque aux',
    h1Accent: 'déchets de compilation.',
    lead: 'Xcode, Node, Gradle et consorts remplissent discrètement un Mac de gigaoctets de fichiers régénérables. L’onglet Developer les trouve, indique ceux qui peuvent être reconstruits sans risque et les place dans la Corbeille — sans jamais toucher à votre code source.',
    findsTitle: 'Ce qu’il trouve',
    findsLead: 'Sept chaînes d’outils — tout ce que vos outils recréent d’eux-mêmes.',
    colTool: 'Outils',
    colItems: 'Ce qui est nettoyé',
    colRestore: 'Comment ça revient',
    targets: [
      { tool: 'Xcode', items: 'DerivedData, Archives, DeviceSupport iOS/watchOS, caches du simulateur', restore: 'Recréé à la prochaine compilation ou connexion d’appareil' },
      { tool: 'JavaScript / Node', items: 'node_modules, cache de build .next, caches npm, Yarn et pnpm', restore: 'npm install, yarn ou pnpm install' },
      { tool: 'Swift', items: 'Dossiers .build, cache Swift Package Manager, Pods et cache CocoaPods', restore: 'swift build, pod install' },
      { tool: 'Rust', items: 'Dossiers target de Cargo et cache du registre', restore: 'cargo build' },
      { tool: 'Python', items: 'Environnements virtuels (.venv, venv) et cache pip', restore: 'Recréez-les avec python -m venv, réinstallez les dépendances' },
      { tool: 'Java / Gradle / Android', items: 'Sorties de build et cache Gradle', restore: 'La prochaine compilation Gradle' },
      { tool: 'Homebrew et Go', items: 'Téléchargements Homebrew et cache de build Go', restore: 'Retéléchargés à la demande' },
    ],
    safetyTitle: 'Conçu pour protéger votre travail',
    safety: [
      { title: 'Il comprend vos projets', text: 'Un dossier node_modules, target ou build n’apparaît que si son manifeste (package.json, Cargo.toml, Podfile, build.gradle…) se trouve juste à côté. Le code source et les dossiers .git ne sont jamais proposés.' },
      { title: '« Reconstructible » ou « À vérifier »', text: 'Les éléments de projets modifiés ces deux dernières semaines, les archives Xcode que vous avez peut-être publiées et DerivedData pendant que Xcode est ouvert sont marqués « À vérifier » et non sélectionnés.' },
      { title: 'Toujours la Corbeille d’abord', text: 'Tout est placé dans la Corbeille au lieu d’être effacé : vous pouvez le récupérer. Vos outils régénèrent le reste automatiquement.' },
      { title: 'Rapide et local', text: 'L’analyse se fait entièrement sur votre Mac. Aucun nom de fichier ni chemin n’est envoyé.' },
    ],
    safetyLink: 'Comment MacDiskCleaner protège vos fichiers',
    guidesTitle: 'Guides de nettoyage pour développeurs',
    pricingTitle: 'Analyse gratuite, prix honnête',
    pricingPoints: ['Tout analyser — toujours gratuit', 'Le nettoyage développeur est Pro : $12.99 une fois, sans abonnement', 'Tout passe d’abord par la Corbeille', 'App universelle : Apple Silicon et Intel'],
    faq: [
      { q: 'Peut-on supprimer node_modules sans risque ?', a: 'Oui. npm, Yarn ou pnpm recréent entièrement node_modules à partir du fichier de verrouillage. MacDiskCleaner ne l’affiche que si un package.json est à côté, marque les projets récents « À vérifier » et le place dans la Corbeille pour qu’il reste récupérable.' },
      { q: 'Puis-je supprimer DerivedData de Xcode ?', a: 'Oui. DerivedData contient des produits de compilation et des index que Xcode recrée ; la compilation suivante est plus lente. Quittez Xcode avant — MacDiskCleaner vous prévient s’il est ouvert.' },
      { q: 'Faut-il supprimer les archives Xcode ?', a: 'Seulement celles dont vous n’avez plus besoin. Elles servent à symboliser les rapports de plantage des versions publiées : MacDiskCleaner les marque « À vérifier » et ne les présélectionne jamais.' },
      { q: 'Nettoie-t-il Docker ?', a: 'Il affiche (en lecture seule) l’espace occupé par les images, conteneurs et le cache de build Docker, ainsi que la commande pour le libérer. Il ne supprime jamais lui-même les données Docker, car cela doit passer par Docker.' },
      { q: 'Touchera-t-il à mon code ou à mon historique git ?', a: 'Non. Il ne vise que les dossiers de dépendances, sorties de build et caches d’outils, chacun vérifié grâce au manifeste voisin. Les dossiers .git et les fichiers source ne sont jamais proposés.' },
      { q: 'L’onglet Developer est-il gratuit ?', a: 'L’analyse est toujours gratuite : vous voyez chaque cache et dossier de build avec sa taille. Supprimer les fichiers de développement fait partie de Pro ($12.99 une fois, sans abonnement).' },
    ],
  },
  ja: ja.developersCopy,
  it: it.developersCopy,
  'pt-br': ptBr.developersCopy,
  ko: ko.developersCopy,
  'zh-hant': zhHant.developersCopy,
  tr: tr.developersCopy,
  nl: nl.developersCopy,
  ka: kaCopy.developersCopy,
  ca: caCopy.developersCopy,
  ms: msCopy.developersCopy,
  sr: srCopy.developersCopy,
  hr: hrCopy.developersCopy,
  ru: ruCopy.developersCopy,
  ro: roCopy.developersCopy,
  he: heCopy.developersCopy,
  th: thCopy.developersCopy,
  id: idCopy.developersCopy,
  sv: svCopy.developersCopy,
  pl: plCopy.developersCopy,
  ar: arCopy.developersCopy,
  'zh-hans': zhHansCopy.developersCopy,
}
