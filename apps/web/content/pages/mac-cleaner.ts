import type { Localized } from '@/lib/localized'
import type { FaqItem } from '@/components/site/FaqSection'
import type { Cell } from '@/content/pages/vs'
import * as ja from '@/content/pages/i18n/ja/mac-cleaner'
import * as it from '@/content/pages/i18n/it/mac-cleaner'
import * as ptBr from '@/content/pages/i18n/pt-br/mac-cleaner'
import * as ko from '@/content/pages/i18n/ko/mac-cleaner'
import * as zhHant from '@/content/pages/i18n/zh-hant/mac-cleaner'
import * as tr from '@/content/pages/i18n/tr/mac-cleaner'
import * as nl from '@/content/pages/i18n/nl/mac-cleaner'
import * as kaCopy from '@/content/pages/i18n/ka/mac-cleaner'
import * as caCopy from '@/content/pages/i18n/ca/mac-cleaner'
import * as msCopy from '@/content/pages/i18n/ms/mac-cleaner'
import * as srCopy from '@/content/pages/i18n/sr/mac-cleaner'
import * as hrCopy from '@/content/pages/i18n/hr/mac-cleaner'
import * as ruCopy from '@/content/pages/i18n/ru/mac-cleaner'
import * as roCopy from '@/content/pages/i18n/ro/mac-cleaner'
import * as heCopy from '@/content/pages/i18n/he/mac-cleaner'
import * as thCopy from '@/content/pages/i18n/th/mac-cleaner'
import * as idCopy from '@/content/pages/i18n/id/mac-cleaner'
import * as svCopy from '@/content/pages/i18n/sv/mac-cleaner'
import * as plCopy from '@/content/pages/i18n/pl/mac-cleaner'
import * as arCopy from '@/content/pages/i18n/ar/mac-cleaner'
import * as zhHansCopy from '@/content/pages/i18n/zh-hans/mac-cleaner'

// Landing page for the generic "Mac cleaner" / "best Mac cleaner" intent.
// "Free Mac cleaner" has its own page (/free-mac-cleaner) and the ranked
// list of apps lives in the blog (/blog/best-mac-storage-cleaner-apps-2026),
// so this page links to both instead of repeating them.
//
// Competitor cells reuse the facts already published on the /vs/* pages,
// which were checked against each vendor's public pages in October 2026.

export type MacCleanerCopy = {
  metaTitle: string
  metaDescription: string
  keywords: string[]
  breadcrumb: string
  h1: string
  h1Accent: string
  lead: string
  heroPoints: string[]
  heroImageAlt: string
  whatIsTitle: string
  whatIsText: string
  cleansTitle: string
  cleansLead: string
  cleans: { title: string; text: string; pro?: boolean }[]
  bestTitle: string
  bestLead: string
  criteria: { title: string; text: string }[]
  compareTitle: string
  compareLead: string
  columns: string[]
  rows: { label: string; values: Cell[] }[]
  tableNote: string
  compareLinks: { href: string; label: string }[]
  freeTitle: string
  freeFeatures: string[]
  freeLink: string
  proTitle: string
  proFeatures: string[]
  proLink: string
  howTitle: string
  steps: { title: string; text: string }[]
  duplicatesImageAlt: string
  cleanupImageAlt: string
  safetyTitle: string
  safetyText: string
  safetyLink: string
  faq: FaqItem[]
  guides: { href: string; label: string }[]
  ctaTitle: string
  ctaText: string
}

const COLUMNS = ['MacDiskCleaner', 'CleanMyMac', 'OnyX', 'DaisyDisk']

export const macCleanerCopy: Localized<MacCleanerCopy> = {
  en: {
    metaTitle: 'Mac Cleaner App — Free Up Space Safely on macOS | MacDiskCleaner',
    metaDescription:
      'A Mac cleaner that shows what it removes: junk, caches, duplicates, large files and app leftovers. Free to scan, $12.99 once, no subscription.',
    keywords: [
      'mac cleaner',
      'mac cleaner app',
      'best mac cleaner',
      'best cleaner for mac',
      'mac cleaner software',
      'cleaner for mac',
      'mac cleaner download',
      'safe mac cleaner',
      'macbook cleaner',
      'mac junk cleaner',
    ],
    breadcrumb: 'Mac Cleaner',
    h1: 'The Mac cleaner that',
    h1Accent: 'shows you what it removes.',
    lead: 'MacDiskCleaner finds the junk files, caches, duplicates, large files and app leftovers filling up your Mac — and lets you review every item before it goes to the Trash.',
    heroPoints: ['Free to scan', 'No subscription', 'Trash-first cleanup', 'Apple Silicon & Intel'],
    heroImageAlt: 'MacDiskCleaner Mac cleaner app showing storage use and space that can be cleaned',
    whatIsTitle: 'What is a Mac cleaner?',
    whatIsText:
      'A Mac cleaner is an app that finds files you no longer need — caches, logs, duplicate files, large forgotten files, old downloads and the leftovers of deleted apps — and removes them to free up storage. A good one shows you exactly what it found, moves files to the Trash instead of erasing them, and never touches system files.',
    cleansTitle: 'What MacDiskCleaner cleans',
    cleansLead: 'One scan covers the places where storage actually goes on a Mac.',
    cleans: [
      { title: 'Junk files & caches', text: 'App caches, logs, crash reports and temporary files that build up over months of normal use.' },
      { title: 'Duplicate files', text: 'Exact copies found by comparing file contents, not just names — with the original kept selected for you.' },
      { title: 'Large & old files', text: 'Files over 100 MB and files you haven’t opened in a long time, sorted by size so the big wins come first.' },
      { title: 'Downloads clutter', text: 'Old installers (.dmg, .pkg), archives and forgotten downloads that are safe to review and remove.' },
      { title: 'Developer files', text: 'Xcode DerivedData, simulator caches, node_modules, Cargo, Gradle and package caches — labelled safe or review first.' },
      { title: 'App leftovers', text: 'Uninstall apps together with the support files, caches and preferences they leave behind.', pro: true },
      { title: 'Privacy traces', text: 'Browser history, cache and cookies, and the Quick Look thumbnail cache.', pro: true },
      { title: 'Startup items', text: 'See and remove the apps that launch every time you log in.', pro: true },
      { title: 'Space Lens', text: 'Browse folders by size to see exactly where your storage is going.' },
    ],
    bestTitle: 'How to choose the best Mac cleaner',
    bestLead: 'The best Mac cleaner is the one you can trust with your files. Check for these five things before you install any cleaner.',
    criteria: [
      { title: 'It shows you everything before deleting', text: 'You should see every file, its size and its location — and nothing should be removed automatically.' },
      { title: 'It uses the Trash', text: 'Files should go to the macOS Trash first, so a mistake can be undone with Put Back.' },
      { title: 'It stays away from system files', text: 'System folders, Keychains and Preferences should be blocked, no matter what you click.' },
      { title: 'It works locally', text: 'Your file names and contents should never be uploaded to analyse them.' },
      { title: 'The price is clear', text: 'Look for a free tier that does real work and a price you understand — not a trial that turns into a yearly subscription.' },
    ],
    compareTitle: 'MacDiskCleaner vs other Mac cleaners',
    compareLead: 'An honest look at the cleaners people compare most often.',
    columns: COLUMNS,
    rows: [
      { label: 'Price', values: ['Free tier + $12.99 one-time Pro', 'Subscription (from about $39.95/yr)', 'Free', '$9.99 one-time'] },
      { label: 'Free option', values: ['Full scan + 2 GB cleanup, no time limit', '7-day trial', 'Completely free', 'Trial scans but can’t delete'] },
      { label: 'Junk & cache cleanup', values: [true, true, true, false] },
      { label: 'Duplicate file finder', values: [true, true, false, false] },
      { label: 'Large & old file finder', values: [true, true, false, 'Manually, via the map'] },
      { label: 'App uninstaller (removes leftovers)', values: ['Pro', true, false, false] },
      { label: 'Developer cleanup (Xcode, node_modules…)', values: [true, 'Partly', false, false] },
      { label: 'Malware scanning', values: [false, true, false, false] },
    ],
    tableNote: 'Competitor prices are approximate list prices and vary by region and promotion. Check each vendor’s site for current pricing.',
    compareLinks: [
      { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Best Mac cleaner apps in 2026' },
      { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac' },
      { href: '/vs/onyx', label: 'MacDiskCleaner vs OnyX' },
      { href: '/vs/daisydisk', label: 'MacDiskCleaner vs DaisyDisk' },
    ],
    freeTitle: 'Free, with no time limit',
    freeFeatures: [
      'Scan your whole Mac as often as you like',
      'See every result — nothing hidden or blurred',
      'Clean up to 2 GB in total for free',
      'No account, no trial, no credit card',
    ],
    freeLink: 'Free Mac cleaner: what’s included',
    proTitle: 'Pro — $12.99 once',
    proFeatures: [
      'Unlimited cleanup',
      'App Uninstaller with leftover removal',
      'Privacy Cleaner & Startup Manager',
      'Scheduled scans and lifetime updates',
    ],
    proLink: 'See pricing',
    howTitle: 'Clean your Mac in three steps',
    steps: [
      { title: 'Scan', text: 'Choose a quick or deep scan of your home folder, or pick specific folders.' },
      { title: 'Review', text: 'Results are grouped by type with sizes and locations. Select what you want to remove.' },
      { title: 'Clean', text: 'Selected files move to the Trash, so you can put anything back until you empty it.' },
    ],
    duplicatesImageAlt: 'Duplicate file finder in MacDiskCleaner grouping identical files',
    cleanupImageAlt: 'MacDiskCleaner cleanup screen listing junk files and caches to remove',
    safetyTitle: 'Built so you can trust it with your files',
    safetyText:
      'Every cleanup goes to the Trash first. System folders, Keychains and Preferences are on a hard block list checked before every deletion. Scanning runs entirely on your Mac — file names, paths and contents are never uploaded.',
    safetyLink: 'How MacDiskCleaner keeps your files safe',
    faq: [
      { q: 'What is the best Mac cleaner?', a: 'It depends on what you need. For freeing up storage without a subscription, MacDiskCleaner finds junk, duplicates, large files and developer clutter for a one-time $12.99, with a free tier. CleanMyMac is the broadest all-in-one suite, including malware scanning, but is mainly a yearly subscription. OnyX is free but aimed at technical users, and DaisyDisk ($9.99) is best for exploring disk usage visually.' },
      { q: 'Do I need a Mac cleaner?', a: 'Not for day-to-day use — macOS manages most temporary files itself. A Mac cleaner is useful when your storage is running low or you want to quickly find duplicates, large forgotten files, old downloads and leftovers from deleted apps, which are hard to track down by hand.' },
      { q: 'Is it safe to use a Mac cleaner?', a: 'Yes, if the cleaner shows you what it will remove, moves files to the Trash instead of erasing them, and blocks system files. MacDiskCleaner does all three: you approve every deletion, everything goes to the Trash first, and system folders, Keychains and Preferences can never be removed.' },
      { q: 'Is there a free Mac cleaner?', a: 'Yes. MacDiskCleaner is free to download and scan with no time limit, and you can clean up to 2 GB in total for free. OnyX is also free, though it is a maintenance toolbox rather than a guided cleaner.' },
      { q: 'Does macOS have a built-in Mac cleaner?', a: 'Partly. System Settings → General → Storage offers recommendations such as Store in iCloud, Optimize Storage and Empty Trash Automatically, and lets you review large files in your Documents. It does not find duplicate files across your Mac or clear app caches and developer files.' },
      { q: 'Will a Mac cleaner make my Mac faster?', a: 'It helps most when your startup disk is nearly full, because macOS needs free space for virtual memory, updates and caches. If you already have plenty of free space, cleaning files won’t noticeably speed up your Mac — removing unneeded login items usually helps more.' },
      { q: 'Which Macs does MacDiskCleaner support?', a: 'Any Mac running macOS 12 Monterey or later, on Apple Silicon (M1 and newer) or Intel — MacBook Air, MacBook Pro, iMac, Mac mini, Mac Studio and Mac Pro.' },
      { q: 'Is MacDiskCleaner a subscription?', a: 'No. Pro is a single $12.99 payment with lifetime updates and a 30-day refund. One license activates one Mac, and you can move it to a new Mac.' },
      { q: 'Does MacDiskCleaner remove viruses or malware?', a: 'No. It is a storage cleaner and has no malware scanner. macOS includes its own built-in malware protection (XProtect).' },
    ],
    guides: [
      { href: '/blog/how-to-clean-junk-files-mac', label: 'How to clean junk files on a Mac' },
      { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Mac running out of storage? How to fix it' },
      { href: '/clear-system-data-mac', label: 'How to clear System Data on a Mac' },
      { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Best free Mac cleaners in 2026' },
    ],
    ctaTitle: 'Try the Mac cleaner free',
    ctaText: 'Download, scan and see exactly what can be cleaned — no account needed.',
  },

  es: {
    metaTitle: 'Limpiador de Mac: libera espacio de forma segura | MacDiskCleaner',
    metaDescription:
      'Un limpiador de Mac que te muestra lo que borra: basura, cachés, duplicados y archivos grandes. Análisis gratis, $12.99 una vez, sin suscripción.',
    keywords: [
      'limpiador de mac',
      'limpiador para mac',
      'mejor limpiador para mac',
      'programa para limpiar mac',
      'app para limpiar mac',
      'limpiar mac',
      'mac cleaner',
      'limpiador de mac seguro',
    ],
    breadcrumb: 'Limpiador de Mac',
    h1: 'El limpiador de Mac que',
    h1Accent: 'te enseña lo que borra.',
    lead: 'MacDiskCleaner encuentra los archivos basura, cachés, duplicados, archivos grandes y restos de apps que llenan tu Mac, y te deja revisar cada elemento antes de enviarlo a la Papelera.',
    heroPoints: ['Análisis gratis', 'Sin suscripción', 'Todo va a la Papelera', 'Apple Silicon e Intel'],
    heroImageAlt: 'App limpiador de Mac MacDiskCleaner mostrando el almacenamiento usado y el espacio que se puede liberar',
    whatIsTitle: '¿Qué es un limpiador de Mac?',
    whatIsText:
      'Un limpiador de Mac es una app que encuentra archivos que ya no necesitas —cachés, registros, archivos duplicados, archivos grandes olvidados, descargas antiguas y restos de apps eliminadas— y los quita para liberar almacenamiento. Uno bueno te muestra exactamente lo que ha encontrado, mueve los archivos a la Papelera en lugar de borrarlos y nunca toca los archivos del sistema.',
    cleansTitle: 'Qué limpia MacDiskCleaner',
    cleansLead: 'Un solo análisis revisa los lugares donde de verdad se va el espacio en un Mac.',
    cleans: [
      { title: 'Archivos basura y cachés', text: 'Cachés de apps, registros, informes de fallos y archivos temporales que se acumulan con el uso normal.' },
      { title: 'Archivos duplicados', text: 'Copias exactas detectadas comparando el contenido, no solo el nombre, con el original ya seleccionado para conservar.' },
      { title: 'Archivos grandes y antiguos', text: 'Archivos de más de 100 MB y archivos que no abres desde hace tiempo, ordenados por tamaño.' },
      { title: 'Descargas acumuladas', text: 'Instaladores antiguos (.dmg, .pkg), archivos comprimidos y descargas olvidadas para revisar y eliminar.' },
      { title: 'Archivos de desarrollo', text: 'DerivedData de Xcode, cachés del simulador, node_modules, Cargo, Gradle y cachés de paquetes, marcados como seguros o para revisar.' },
      { title: 'Restos de apps', text: 'Desinstala apps junto con los archivos de soporte, cachés y preferencias que dejan atrás.', pro: true },
      { title: 'Rastros de privacidad', text: 'Historial, caché y cookies del navegador y la caché de miniaturas de Vista Rápida.', pro: true },
      { title: 'Ítems de inicio', text: 'Ve y quita las apps que se abren cada vez que inicias sesión.', pro: true },
      { title: 'Space Lens', text: 'Explora las carpetas por tamaño para ver exactamente dónde se va tu almacenamiento.' },
    ],
    bestTitle: 'Cómo elegir el mejor limpiador para Mac',
    bestLead: 'El mejor limpiador de Mac es aquel al que puedes confiar tus archivos. Comprueba estos cinco puntos antes de instalar cualquiera.',
    criteria: [
      { title: 'Te lo muestra todo antes de borrar', text: 'Debes ver cada archivo, su tamaño y su ubicación, y nada debería eliminarse automáticamente.' },
      { title: 'Usa la Papelera', text: 'Los archivos deben ir primero a la Papelera de macOS, para poder deshacer un error con «Devolver».' },
      { title: 'No toca los archivos del sistema', text: 'Las carpetas del sistema, los llaveros y las preferencias deben estar bloqueados, pulses lo que pulses.' },
      { title: 'Funciona en local', text: 'Los nombres y el contenido de tus archivos nunca deberían subirse para analizarlos.' },
      { title: 'El precio está claro', text: 'Busca un plan gratis que haga algo útil y un precio que entiendas, no una prueba que acaba en una suscripción anual.' },
    ],
    compareTitle: 'MacDiskCleaner frente a otros limpiadores de Mac',
    compareLead: 'Una comparación honesta con los limpiadores que más se comparan.',
    columns: COLUMNS,
    rows: [
      { label: 'Precio', values: ['Plan gratis + Pro por $12.99 (pago único)', 'Suscripción (desde unos $39.95/año)', 'Gratis', '$9.99 (pago único)'] },
      { label: 'Opción gratuita', values: ['Análisis completo + 2 GB de limpieza, sin límite de tiempo', 'Prueba de 7 días', 'Totalmente gratis', 'La prueba analiza pero no borra'] },
      { label: 'Limpieza de basura y cachés', values: [true, true, true, false] },
      { label: 'Buscador de duplicados', values: [true, true, false, false] },
      { label: 'Buscador de archivos grandes y antiguos', values: [true, true, false, 'A mano, con el mapa'] },
      { label: 'Desinstalador (elimina restos)', values: ['Pro', true, false, false] },
      { label: 'Limpieza para desarrolladores (Xcode, node_modules…)', values: [true, 'En parte', false, false] },
      { label: 'Análisis de malware', values: [false, true, false, false] },
    ],
    tableNote: 'Los precios de la competencia son precios de lista aproximados y varían según la región y las promociones. Consulta la web de cada fabricante para ver el precio actual.',
    compareLinks: [
      { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Los mejores limpiadores de Mac en 2026' },
      { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac' },
      { href: '/vs/onyx', label: 'MacDiskCleaner vs OnyX' },
      { href: '/vs/daisydisk', label: 'MacDiskCleaner vs DaisyDisk' },
    ],
    freeTitle: 'Gratis y sin límite de tiempo',
    freeFeatures: [
      'Analiza todo tu Mac tantas veces como quieras',
      'Ve todos los resultados, sin nada oculto',
      'Limpia hasta 2 GB en total gratis',
      'Sin cuenta, sin prueba y sin tarjeta',
    ],
    freeLink: 'Limpiador de Mac gratis: qué incluye',
    proTitle: 'Pro: $12.99 una sola vez',
    proFeatures: [
      'Limpieza ilimitada',
      'Desinstalador que elimina los restos',
      'Limpiador de privacidad y gestor de inicio',
      'Análisis programados y actualizaciones de por vida',
    ],
    proLink: 'Ver precios',
    howTitle: 'Limpia tu Mac en tres pasos',
    steps: [
      { title: 'Analiza', text: 'Elige un análisis rápido o completo de tu carpeta de inicio, o solo las carpetas que quieras.' },
      { title: 'Revisa', text: 'Los resultados se agrupan por tipo, con tamaño y ubicación. Selecciona lo que quieras quitar.' },
      { title: 'Limpia', text: 'Lo seleccionado va a la Papelera, así que puedes recuperarlo hasta que la vacíes.' },
    ],
    duplicatesImageAlt: 'Buscador de archivos duplicados de MacDiskCleaner agrupando archivos idénticos',
    cleanupImageAlt: 'Pantalla de limpieza de MacDiskCleaner con archivos basura y cachés para eliminar',
    safetyTitle: 'Diseñado para que puedas confiarle tus archivos',
    safetyText:
      'Toda limpieza pasa primero por la Papelera. Las carpetas del sistema, los llaveros y las preferencias están en una lista de bloqueo que se comprueba antes de cada borrado. El análisis se hace por completo en tu Mac: nunca se suben nombres, rutas ni contenidos.',
    safetyLink: 'Cómo protege MacDiskCleaner tus archivos',
    faq: [
      { q: '¿Cuál es el mejor limpiador para Mac?', a: 'Depende de lo que necesites. Para liberar espacio sin suscripción, MacDiskCleaner encuentra basura, duplicados, archivos grandes y archivos de desarrollo por un pago único de $12.99, con un plan gratis. CleanMyMac es la suite más completa, con análisis de malware, pero se vende sobre todo como suscripción anual. OnyX es gratis pero pensado para usuarios técnicos, y DaisyDisk ($9.99) es ideal para ver el uso del disco de forma visual.' },
      { q: '¿Necesito un limpiador de Mac?', a: 'No para el uso diario: macOS gestiona solo la mayoría de los archivos temporales. Un limpiador de Mac es útil cuando te queda poco almacenamiento o quieres encontrar rápido duplicados, archivos grandes olvidados, descargas antiguas y restos de apps eliminadas, que son difíciles de localizar a mano.' },
      { q: '¿Es seguro usar un limpiador de Mac?', a: 'Sí, si te muestra lo que va a eliminar, mueve los archivos a la Papelera en lugar de borrarlos y bloquea los archivos del sistema. MacDiskCleaner hace las tres cosas: apruebas cada borrado, todo va primero a la Papelera y las carpetas del sistema, los llaveros y las preferencias nunca se pueden eliminar.' },
      { q: '¿Hay algún limpiador de Mac gratis?', a: 'Sí. MacDiskCleaner se descarga y analiza gratis sin límite de tiempo, y puedes limpiar hasta 2 GB en total gratis. OnyX también es gratis, aunque es una caja de herramientas de mantenimiento más que un limpiador guiado.' },
      { q: '¿macOS tiene un limpiador integrado?', a: 'En parte. Ajustes del Sistema → General → Almacenamiento ofrece recomendaciones como Guardar en iCloud, Optimizar almacenamiento y Vaciar la Papelera automáticamente, y permite revisar archivos grandes en Documentos. No encuentra archivos duplicados en todo el Mac ni limpia cachés de apps o archivos de desarrollo.' },
      { q: '¿Un limpiador hará que mi Mac vaya más rápido?', a: 'Ayuda sobre todo cuando el disco de arranque está casi lleno, porque macOS necesita espacio libre para la memoria virtual, las actualizaciones y las cachés. Si ya tienes espacio de sobra, limpiar archivos no acelerará el Mac de forma notable; quitar ítems de inicio innecesarios suele ayudar más.' },
      { q: '¿Con qué Mac es compatible MacDiskCleaner?', a: 'Con cualquier Mac con macOS 12 Monterey o posterior, con Apple Silicon (M1 y posteriores) o Intel: MacBook Air, MacBook Pro, iMac, Mac mini, Mac Studio y Mac Pro.' },
      { q: '¿MacDiskCleaner es una suscripción?', a: 'No. Pro es un único pago de $12.99 con actualizaciones de por vida y reembolso en 30 días. Una licencia activa un Mac y puedes pasarla a otro Mac nuevo.' },
      { q: '¿MacDiskCleaner elimina virus o malware?', a: 'No. Es un limpiador de almacenamiento y no incluye antimalware. macOS tiene su propia protección integrada contra malware (XProtect).' },
    ],
    guides: [
      { href: '/blog/how-to-clean-junk-files-mac', label: 'Cómo limpiar archivos basura en Mac' },
      { href: '/blog/mac-running-out-of-storage-fix-guide', label: '¿Tu Mac se queda sin espacio? Cómo solucionarlo' },
      { href: '/clear-system-data-mac', label: 'Cómo borrar «Datos del sistema» en Mac' },
      { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Los mejores limpiadores de Mac gratis en 2026' },
    ],
    ctaTitle: 'Prueba el limpiador de Mac gratis',
    ctaText: 'Descarga, analiza y ve exactamente qué se puede limpiar, sin crear cuenta.',
  },

  de: {
    metaTitle: 'Mac Cleaner – Mac bereinigen & Speicher freigeben | MacDiskCleaner',
    metaDescription:
      'Ein Mac Cleaner, der zeigt, was er löscht: Datenmüll, Caches, Duplikate, große Dateien. Gratis scannen, einmalig $12.99, kein Abo.',
    keywords: [
      'mac cleaner',
      'bester mac cleaner',
      'mac bereinigen',
      'mac aufräumen programm',
      'mac reinigungsprogramm',
      'mac cleaner app',
      'mac speicher freigeben',
      'mac cleaner sicher',
    ],
    breadcrumb: 'Mac Cleaner',
    h1: 'Der Mac Cleaner, der',
    h1Accent: 'dir zeigt, was er löscht.',
    lead: 'MacDiskCleaner findet Datenmüll, Caches, Duplikate, große Dateien und App-Reste, die deinen Mac füllen – und du prüfst jedes Element, bevor es in den Papierkorb wandert.',
    heroPoints: ['Kostenlos scannen', 'Kein Abo', 'Alles zuerst in den Papierkorb', 'Apple Silicon & Intel'],
    heroImageAlt: 'Mac Cleaner App MacDiskCleaner mit belegtem Speicher und freigebbarem Platz',
    whatIsTitle: 'Was ist ein Mac Cleaner?',
    whatIsText:
      'Ein Mac Cleaner ist eine App, die Dateien findet, die du nicht mehr brauchst – Caches, Protokolle, doppelte Dateien, vergessene große Dateien, alte Downloads und Reste gelöschter Apps – und sie entfernt, um Speicher freizugeben. Ein guter Mac Cleaner zeigt dir genau, was er gefunden hat, legt Dateien in den Papierkorb statt sie endgültig zu löschen und rührt Systemdateien nie an.',
    cleansTitle: 'Was MacDiskCleaner bereinigt',
    cleansLead: 'Ein Scan prüft genau die Stellen, an denen auf einem Mac der Speicher verloren geht.',
    cleans: [
      { title: 'Datenmüll & Caches', text: 'App-Caches, Protokolle, Absturzberichte und temporäre Dateien, die sich im normalen Alltag ansammeln.' },
      { title: 'Doppelte Dateien', text: 'Exakte Kopien, erkannt über den Dateiinhalt statt nur den Namen – das Original ist bereits zum Behalten markiert.' },
      { title: 'Große & alte Dateien', text: 'Dateien über 100 MB und Dateien, die du lange nicht geöffnet hast, nach Größe sortiert.' },
      { title: 'Downloads-Ballast', text: 'Alte Installer (.dmg, .pkg), Archive und vergessene Downloads zum Prüfen und Entfernen.' },
      { title: 'Entwickler-Dateien', text: 'Xcode DerivedData, Simulator-Caches, node_modules, Cargo, Gradle und Paket-Caches – markiert als sicher oder zuerst prüfen.' },
      { title: 'App-Reste', text: 'Apps samt Support-Dateien, Caches und Einstellungen deinstallieren, die sie zurücklassen.', pro: true },
      { title: 'Datenschutz-Spuren', text: 'Browserverlauf, Cache und Cookies sowie der Vorschaubild-Cache von Quick Look.', pro: true },
      { title: 'Anmeldeobjekte', text: 'Sieh und entferne die Apps, die bei jeder Anmeldung starten.', pro: true },
      { title: 'Space Lens', text: 'Ordner nach Größe durchsuchen und genau sehen, wohin dein Speicher geht.' },
    ],
    bestTitle: 'So findest du den besten Mac Cleaner',
    bestLead: 'Der beste Mac Cleaner ist der, dem du deine Dateien anvertrauen kannst. Prüfe diese fünf Punkte, bevor du einen installierst.',
    criteria: [
      { title: 'Er zeigt alles vor dem Löschen', text: 'Du solltest jede Datei mit Größe und Speicherort sehen – und nichts sollte automatisch entfernt werden.' },
      { title: 'Er nutzt den Papierkorb', text: 'Dateien sollten zuerst im macOS-Papierkorb landen, damit sich ein Fehler mit „Zurücklegen“ rückgängig machen lässt.' },
      { title: 'Er lässt Systemdateien in Ruhe', text: 'Systemordner, Schlüsselbunde und Einstellungen sollten gesperrt sein, egal was du anklickst.' },
      { title: 'Er arbeitet lokal', text: 'Dateinamen und Inhalte sollten zur Analyse nie hochgeladen werden.' },
      { title: 'Der Preis ist klar', text: 'Achte auf eine Gratis-Version, die wirklich etwas tut, und einen verständlichen Preis – keine Testphase, die in ein Jahresabo übergeht.' },
    ],
    compareTitle: 'MacDiskCleaner im Vergleich mit anderen Mac Cleanern',
    compareLead: 'Ein ehrlicher Vergleich mit den Cleanern, die am häufigsten verglichen werden.',
    columns: COLUMNS,
    rows: [
      { label: 'Preis', values: ['Gratis-Version + Pro für einmalig $12.99', 'Abo (ab ca. $39.95/Jahr)', 'Kostenlos', 'Einmalig $9.99'] },
      { label: 'Kostenlose Option', values: ['Kompletter Scan + 2 GB Aufräumen, ohne Zeitlimit', '7 Tage Test', 'Komplett kostenlos', 'Testversion scannt, löscht aber nicht'] },
      { label: 'Datenmüll & Caches entfernen', values: [true, true, true, false] },
      { label: 'Duplikat-Finder', values: [true, true, false, false] },
      { label: 'Große & alte Dateien finden', values: [true, true, false, 'Manuell über die Karte'] },
      { label: 'App-Deinstallation (inkl. Reste)', values: ['Pro', true, false, false] },
      { label: 'Entwickler-Bereinigung (Xcode, node_modules …)', values: [true, 'Teilweise', false, false] },
      { label: 'Malware-Scan', values: [false, true, false, false] },
    ],
    tableNote: 'Die Preise der Mitbewerber sind ungefähre Listenpreise und variieren je nach Region und Aktion. Aktuelle Preise findest du auf der Website des jeweiligen Anbieters.',
    compareLinks: [
      { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Die besten Mac Cleaner 2026' },
      { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs. CleanMyMac' },
      { href: '/vs/onyx', label: 'MacDiskCleaner vs. OnyX' },
      { href: '/vs/daisydisk', label: 'MacDiskCleaner vs. DaisyDisk' },
    ],
    freeTitle: 'Kostenlos und ohne Zeitlimit',
    freeFeatures: [
      'Den ganzen Mac so oft scannen, wie du willst',
      'Alle Ergebnisse sehen – nichts versteckt',
      'Insgesamt bis zu 2 GB gratis aufräumen',
      'Kein Konto, keine Testphase, keine Kreditkarte',
    ],
    freeLink: 'Kostenloser Mac Cleaner: Was enthalten ist',
    proTitle: 'Pro – einmalig $12.99',
    proFeatures: [
      'Unbegrenztes Aufräumen',
      'App-Deinstallation inklusive Reste',
      'Datenschutz-Bereinigung & Anmeldeobjekte',
      'Geplante Scans und lebenslange Updates',
    ],
    proLink: 'Preise ansehen',
    howTitle: 'Mac in drei Schritten bereinigen',
    steps: [
      { title: 'Scannen', text: 'Wähle einen schnellen oder gründlichen Scan deines Benutzerordners oder nur bestimmte Ordner.' },
      { title: 'Prüfen', text: 'Die Ergebnisse sind nach Typ gruppiert, mit Größe und Speicherort. Wähle aus, was weg soll.' },
      { title: 'Bereinigen', text: 'Ausgewählte Dateien kommen in den Papierkorb – du kannst alles zurücklegen, bis du ihn leerst.' },
    ],
    duplicatesImageAlt: 'Duplikat-Finder in MacDiskCleaner mit gruppierten identischen Dateien',
    cleanupImageAlt: 'Bereinigungsansicht von MacDiskCleaner mit Datenmüll und Caches zum Entfernen',
    safetyTitle: 'Gebaut, damit du ihm deine Dateien anvertrauen kannst',
    safetyText:
      'Jede Bereinigung geht zuerst in den Papierkorb. Systemordner, Schlüsselbunde und Einstellungen stehen auf einer Sperrliste, die vor jedem Löschen geprüft wird. Der Scan läuft komplett auf deinem Mac – Dateinamen, Pfade und Inhalte werden nie hochgeladen.',
    safetyLink: 'So schützt MacDiskCleaner deine Dateien',
    faq: [
      { q: 'Welcher Mac Cleaner ist der beste?', a: 'Das hängt davon ab, was du brauchst. Um ohne Abo Speicher freizugeben, findet MacDiskCleaner Datenmüll, Duplikate, große Dateien und Entwickler-Ballast für einmalig $12.99, mit einer Gratis-Version. CleanMyMac ist das umfangreichste Komplettpaket mit Malware-Scan, wird aber hauptsächlich im Jahresabo verkauft. OnyX ist kostenlos, richtet sich aber an technisch versierte Nutzer, und DaisyDisk ($9.99) eignet sich am besten, um die Speichernutzung visuell zu erkunden.' },
      { q: 'Brauche ich einen Mac Cleaner?', a: 'Für den Alltag nicht – macOS verwaltet die meisten temporären Dateien selbst. Ein Mac Cleaner ist nützlich, wenn der Speicher knapp wird oder du schnell Duplikate, vergessene große Dateien, alte Downloads und Reste gelöschter Apps finden willst, die von Hand schwer aufzuspüren sind.' },
      { q: 'Ist ein Mac Cleaner sicher?', a: 'Ja, wenn er dir zeigt, was er entfernt, Dateien in den Papierkorb legt statt sie endgültig zu löschen, und Systemdateien sperrt. MacDiskCleaner macht alle drei Dinge: Du bestätigst jede Löschung, alles geht zuerst in den Papierkorb, und Systemordner, Schlüsselbunde und Einstellungen können nie entfernt werden.' },
      { q: 'Gibt es einen kostenlosen Mac Cleaner?', a: 'Ja. MacDiskCleaner lässt sich kostenlos und ohne Zeitlimit herunterladen und scannen, und du kannst insgesamt bis zu 2 GB gratis aufräumen. OnyX ist ebenfalls kostenlos, ist aber eher ein Wartungswerkzeug als ein geführter Cleaner.' },
      { q: 'Hat macOS einen eingebauten Mac Cleaner?', a: 'Teilweise. Systemeinstellungen → Allgemein → Speicher bietet Empfehlungen wie „In iCloud speichern“, „Speicher optimieren“ und „Papierkorb automatisch leeren“ und zeigt große Dateien in deinen Dokumenten. Doppelte Dateien auf dem ganzen Mac findet es nicht, und App-Caches oder Entwickler-Dateien räumt es nicht auf.' },
      { q: 'Wird mein Mac durch einen Mac Cleaner schneller?', a: 'Am meisten hilft es, wenn das Startvolume fast voll ist, denn macOS braucht freien Platz für virtuellen Speicher, Updates und Caches. Hast du bereits reichlich Platz, macht das Löschen von Dateien den Mac nicht spürbar schneller – unnötige Anmeldeobjekte zu entfernen bringt meist mehr.' },
      { q: 'Welche Macs unterstützt MacDiskCleaner?', a: 'Jeden Mac mit macOS 12 Monterey oder neuer, mit Apple Silicon (M1 und neuer) oder Intel – MacBook Air, MacBook Pro, iMac, Mac mini, Mac Studio und Mac Pro.' },
      { q: 'Ist MacDiskCleaner ein Abo?', a: 'Nein. Pro ist eine einmalige Zahlung von $12.99 mit lebenslangen Updates und 30 Tagen Rückerstattung. Eine Lizenz aktiviert einen Mac, und du kannst sie auf einen neuen Mac übertragen.' },
      { q: 'Entfernt MacDiskCleaner Viren oder Malware?', a: 'Nein. Es ist ein Speicher-Cleaner und hat keinen Malware-Scanner. macOS bringt einen eigenen eingebauten Malware-Schutz mit (XProtect).' },
    ],
    guides: [
      { href: '/blog/how-to-clean-junk-files-mac', label: 'Datenmüll auf dem Mac entfernen' },
      { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Mac-Speicher voll? So behebst du es' },
      { href: '/clear-system-data-mac', label: '„Systemdaten“ auf dem Mac löschen' },
      { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Die besten kostenlosen Mac Cleaner 2026' },
    ],
    ctaTitle: 'Den Mac Cleaner kostenlos testen',
    ctaText: 'Herunterladen, scannen und genau sehen, was sich bereinigen lässt – ohne Konto.',
  },

  fr: {
    metaTitle: 'Nettoyeur Mac : libérez de l’espace sans risque | MacDiskCleaner',
    metaDescription:
      'Un nettoyeur Mac qui montre ce qu’il supprime : fichiers inutiles, caches, doublons, gros fichiers. Analyse gratuite, $12.99 une fois, sans abonnement.',
    keywords: [
      'nettoyeur mac',
      'meilleur nettoyeur mac',
      'logiciel nettoyage mac',
      'application pour nettoyer mac',
      'nettoyer son mac',
      'mac cleaner',
      'nettoyage mac',
      'nettoyeur mac fiable',
    ],
    breadcrumb: 'Nettoyeur Mac',
    h1: 'Le nettoyeur Mac qui',
    h1Accent: 'vous montre ce qu’il supprime.',
    lead: 'MacDiskCleaner trouve les fichiers inutiles, caches, doublons, gros fichiers et restes d’apps qui encombrent votre Mac, et vous laisse vérifier chaque élément avant qu’il parte à la Corbeille.',
    heroPoints: ['Analyse gratuite', 'Sans abonnement', 'Tout passe par la Corbeille', 'Apple Silicon et Intel'],
    heroImageAlt: 'Application de nettoyage Mac MacDiskCleaner affichant le stockage utilisé et l’espace récupérable',
    whatIsTitle: 'Qu’est-ce qu’un nettoyeur Mac ?',
    whatIsText:
      'Un nettoyeur Mac est une application qui repère les fichiers dont vous n’avez plus besoin — caches, journaux, fichiers en double, gros fichiers oubliés, anciens téléchargements et restes d’apps supprimées — et les retire pour libérer du stockage. Un bon nettoyeur vous montre exactement ce qu’il a trouvé, place les fichiers dans la Corbeille au lieu de les effacer et ne touche jamais aux fichiers système.',
    cleansTitle: 'Ce que MacDiskCleaner nettoie',
    cleansLead: 'Une seule analyse passe en revue les endroits où l’espace disparaît vraiment sur un Mac.',
    cleans: [
      { title: 'Fichiers inutiles et caches', text: 'Caches d’apps, journaux, rapports de plantage et fichiers temporaires qui s’accumulent au fil de l’utilisation.' },
      { title: 'Fichiers en double', text: 'Copies exactes repérées en comparant le contenu, pas seulement le nom, avec l’original déjà coché pour être conservé.' },
      { title: 'Gros et anciens fichiers', text: 'Fichiers de plus de 100 Mo et fichiers que vous n’avez pas ouverts depuis longtemps, triés par taille.' },
      { title: 'Téléchargements encombrants', text: 'Anciens installeurs (.dmg, .pkg), archives et téléchargements oubliés à vérifier puis supprimer.' },
      { title: 'Fichiers de développement', text: 'DerivedData de Xcode, caches du simulateur, node_modules, Cargo, Gradle et caches de paquets, marqués sûrs ou à vérifier.' },
      { title: 'Restes d’applications', text: 'Désinstallez les apps avec les fichiers de support, caches et préférences qu’elles laissent derrière elles.', pro: true },
      { title: 'Traces de navigation', text: 'Historique, cache et cookies du navigateur, et cache des vignettes Coup d’œil.', pro: true },
      { title: 'Éléments de connexion', text: 'Voyez et retirez les apps qui se lancent à chaque ouverture de session.', pro: true },
      { title: 'Space Lens', text: 'Parcourez les dossiers par taille pour voir exactement où part votre stockage.' },
    ],
    bestTitle: 'Comment choisir le meilleur nettoyeur Mac',
    bestLead: 'Le meilleur nettoyeur Mac est celui à qui vous pouvez confier vos fichiers. Vérifiez ces cinq points avant d’en installer un.',
    criteria: [
      { title: 'Il montre tout avant de supprimer', text: 'Vous devez voir chaque fichier, sa taille et son emplacement, et rien ne doit être supprimé automatiquement.' },
      { title: 'Il utilise la Corbeille', text: 'Les fichiers doivent d’abord aller dans la Corbeille de macOS, pour pouvoir annuler une erreur avec « Remettre ».' },
      { title: 'Il ne touche pas aux fichiers système', text: 'Les dossiers système, les trousseaux et les préférences doivent être bloqués, quoi que vous cliquiez.' },
      { title: 'Il fonctionne en local', text: 'Les noms et le contenu de vos fichiers ne devraient jamais être envoyés en ligne pour être analysés.' },
      { title: 'Le prix est clair', text: 'Cherchez une version gratuite qui sert vraiment et un prix compréhensible, pas un essai qui se transforme en abonnement annuel.' },
    ],
    compareTitle: 'MacDiskCleaner face aux autres nettoyeurs Mac',
    compareLead: 'Une comparaison honnête avec les nettoyeurs les plus souvent comparés.',
    columns: COLUMNS,
    rows: [
      { label: 'Prix', values: ['Offre gratuite + Pro à $12.99 (paiement unique)', 'Abonnement (à partir d’environ $39.95/an)', 'Gratuit', '$9.99 (paiement unique)'] },
      { label: 'Option gratuite', values: ['Analyse complète + 2 Go de nettoyage, sans limite de durée', 'Essai de 7 jours', 'Entièrement gratuit', 'L’essai analyse mais ne supprime pas'] },
      { label: 'Nettoyage des fichiers inutiles et caches', values: [true, true, true, false] },
      { label: 'Recherche de doublons', values: [true, true, false, false] },
      { label: 'Recherche de gros et anciens fichiers', values: [true, true, false, 'À la main, via la carte'] },
      { label: 'Désinstallateur (supprime les restes)', values: ['Pro', true, false, false] },
      { label: 'Nettoyage développeur (Xcode, node_modules…)', values: [true, 'En partie', false, false] },
      { label: 'Analyse antimalware', values: [false, true, false, false] },
    ],
    tableNote: 'Les prix des concurrents sont des prix catalogue approximatifs qui varient selon la région et les promotions. Consultez le site de chaque éditeur pour le prix actuel.',
    compareLinks: [
      { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Les meilleurs nettoyeurs Mac en 2026' },
      { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac' },
      { href: '/vs/onyx', label: 'MacDiskCleaner vs OnyX' },
      { href: '/vs/daisydisk', label: 'MacDiskCleaner vs DaisyDisk' },
    ],
    freeTitle: 'Gratuit, sans limite de durée',
    freeFeatures: [
      'Analysez tout votre Mac aussi souvent que vous voulez',
      'Voyez tous les résultats, rien n’est masqué',
      'Nettoyez jusqu’à 2 Go au total gratuitement',
      'Sans compte, sans essai, sans carte bancaire',
    ],
    freeLink: 'Nettoyeur Mac gratuit : ce qui est inclus',
    proTitle: 'Pro : $12.99 une seule fois',
    proFeatures: [
      'Nettoyage illimité',
      'Désinstallateur qui supprime les restes',
      'Nettoyeur de confidentialité et éléments de connexion',
      'Analyses programmées et mises à jour à vie',
    ],
    proLink: 'Voir les tarifs',
    howTitle: 'Nettoyez votre Mac en trois étapes',
    steps: [
      { title: 'Analysez', text: 'Choisissez une analyse rapide ou approfondie de votre dossier personnel, ou seulement certains dossiers.' },
      { title: 'Vérifiez', text: 'Les résultats sont regroupés par type, avec taille et emplacement. Sélectionnez ce que vous voulez supprimer.' },
      { title: 'Nettoyez', text: 'Les fichiers choisis vont dans la Corbeille : vous pouvez tout remettre en place tant qu’elle n’est pas vidée.' },
    ],
    duplicatesImageAlt: 'Recherche de doublons de MacDiskCleaner regroupant des fichiers identiques',
    cleanupImageAlt: 'Écran de nettoyage de MacDiskCleaner listant les fichiers inutiles et caches à supprimer',
    safetyTitle: 'Conçu pour que vous puissiez lui confier vos fichiers',
    safetyText:
      'Chaque nettoyage passe d’abord par la Corbeille. Les dossiers système, les trousseaux et les préférences figurent sur une liste de blocage vérifiée avant chaque suppression. L’analyse se fait entièrement sur votre Mac : les noms, chemins et contenus de fichiers ne sont jamais envoyés.',
    safetyLink: 'Comment MacDiskCleaner protège vos fichiers',
    faq: [
      { q: 'Quel est le meilleur nettoyeur Mac ?', a: 'Tout dépend de vos besoins. Pour libérer de l’espace sans abonnement, MacDiskCleaner trouve les fichiers inutiles, doublons, gros fichiers et fichiers de développement pour un paiement unique de $12.99, avec une version gratuite. CleanMyMac est la suite la plus complète, avec analyse antimalware, mais se vend surtout en abonnement annuel. OnyX est gratuit mais destiné aux utilisateurs avertis, et DaisyDisk ($9.99) est idéal pour explorer visuellement l’occupation du disque.' },
      { q: 'Ai-je besoin d’un nettoyeur Mac ?', a: 'Pas au quotidien : macOS gère lui-même la plupart des fichiers temporaires. Un nettoyeur Mac est utile quand le stockage devient insuffisant ou que vous voulez trouver vite les doublons, gros fichiers oubliés, anciens téléchargements et restes d’apps supprimées, difficiles à repérer à la main.' },
      { q: 'Un nettoyeur Mac est-il sans risque ?', a: 'Oui, s’il vous montre ce qu’il va supprimer, place les fichiers dans la Corbeille au lieu de les effacer et bloque les fichiers système. MacDiskCleaner fait les trois : vous validez chaque suppression, tout passe d’abord par la Corbeille, et les dossiers système, trousseaux et préférences ne peuvent jamais être supprimés.' },
      { q: 'Existe-t-il un nettoyeur Mac gratuit ?', a: 'Oui. MacDiskCleaner se télécharge et analyse gratuitement, sans limite de durée, et vous pouvez nettoyer jusqu’à 2 Go au total gratuitement. OnyX est également gratuit, mais c’est une boîte à outils de maintenance plutôt qu’un nettoyeur guidé.' },
      { q: 'macOS a-t-il un nettoyeur intégré ?', a: 'En partie. Réglages Système → Général → Stockage propose des recommandations comme Stocker dans iCloud, Optimiser le stockage et Vider la Corbeille automatiquement, et permet de passer en revue les gros fichiers de vos Documents. Il ne trouve pas les doublons sur tout le Mac et ne nettoie ni les caches d’apps ni les fichiers de développement.' },
      { q: 'Un nettoyeur va-t-il accélérer mon Mac ?', a: 'Il aide surtout quand le disque de démarrage est presque plein, car macOS a besoin d’espace libre pour la mémoire virtuelle, les mises à jour et les caches. Si vous avez déjà beaucoup d’espace, supprimer des fichiers n’accélérera pas sensiblement le Mac ; retirer les éléments de connexion inutiles aide souvent davantage.' },
      { q: 'Quels Mac sont compatibles avec MacDiskCleaner ?', a: 'Tous les Mac sous macOS 12 Monterey ou version ultérieure, avec Apple Silicon (M1 et suivants) ou Intel : MacBook Air, MacBook Pro, iMac, Mac mini, Mac Studio et Mac Pro.' },
      { q: 'MacDiskCleaner est-il un abonnement ?', a: 'Non. Pro est un paiement unique de $12.99 avec mises à jour à vie et remboursement sous 30 jours. Une licence active un Mac, et vous pouvez la transférer sur un nouveau Mac.' },
      { q: 'MacDiskCleaner supprime-t-il les virus ou malwares ?', a: 'Non. C’est un nettoyeur de stockage, sans module antimalware. macOS intègre sa propre protection contre les malwares (XProtect).' },
    ],
    guides: [
      { href: '/blog/how-to-clean-junk-files-mac', label: 'Comment supprimer les fichiers inutiles sur Mac' },
      { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Stockage Mac saturé : comment y remédier' },
      { href: '/clear-system-data-mac', label: 'Comment réduire les « Données système » sur Mac' },
      { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Les meilleurs nettoyeurs Mac gratuits en 2026' },
    ],
    ctaTitle: 'Essayez le nettoyeur Mac gratuitement',
    ctaText: 'Téléchargez, analysez et voyez exactement ce qui peut être nettoyé, sans créer de compte.',
  },
  ja: ja.macCleanerCopy,
  it: it.macCleanerCopy,
  'pt-br': ptBr.macCleanerCopy,
  ko: ko.macCleanerCopy,
  'zh-hant': zhHant.macCleanerCopy,
  tr: tr.macCleanerCopy,
  nl: nl.macCleanerCopy,
  ka: kaCopy.macCleanerCopy,
  ca: caCopy.macCleanerCopy,
  ms: msCopy.macCleanerCopy,
  sr: srCopy.macCleanerCopy,
  hr: hrCopy.macCleanerCopy,
  ru: ruCopy.macCleanerCopy,
  ro: roCopy.macCleanerCopy,
  he: heCopy.macCleanerCopy,
  th: thCopy.macCleanerCopy,
  id: idCopy.macCleanerCopy,
  sv: svCopy.macCleanerCopy,
  pl: plCopy.macCleanerCopy,
  ar: arCopy.macCleanerCopy,
  'zh-hans': zhHansCopy.macCleanerCopy,
}
