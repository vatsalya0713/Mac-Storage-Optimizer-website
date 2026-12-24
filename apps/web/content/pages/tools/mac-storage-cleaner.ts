import type { Localized } from '@/lib/localized'
import type { ToolCopy } from './types'
import * as ja from '@/content/pages/i18n/ja/mac-storage-cleaner'
import * as it from '@/content/pages/i18n/it/mac-storage-cleaner'
import * as ptBr from '@/content/pages/i18n/pt-br/mac-storage-cleaner'
import * as ko from '@/content/pages/i18n/ko/mac-storage-cleaner'
import * as zhHant from '@/content/pages/i18n/zh-hant/mac-storage-cleaner'
import * as tr from '@/content/pages/i18n/tr/mac-storage-cleaner'
import * as nl from '@/content/pages/i18n/nl/mac-storage-cleaner'
import * as kaCopy from '@/content/pages/i18n/ka/mac-storage-cleaner'
import * as caCopy from '@/content/pages/i18n/ca/mac-storage-cleaner'
import * as msCopy from '@/content/pages/i18n/ms/mac-storage-cleaner'
import * as srCopy from '@/content/pages/i18n/sr/mac-storage-cleaner'
import * as hrCopy from '@/content/pages/i18n/hr/mac-storage-cleaner'
import * as ruCopy from '@/content/pages/i18n/ru/mac-storage-cleaner'
import * as roCopy from '@/content/pages/i18n/ro/mac-storage-cleaner'
import * as heCopy from '@/content/pages/i18n/he/mac-storage-cleaner'
import * as thCopy from '@/content/pages/i18n/th/mac-storage-cleaner'
import * as idCopy from '@/content/pages/i18n/id/mac-storage-cleaner'
import * as svCopy from '@/content/pages/i18n/sv/mac-storage-cleaner'
import * as plCopy from '@/content/pages/i18n/pl/mac-storage-cleaner'
import * as arCopy from '@/content/pages/i18n/ar/mac-storage-cleaner'
import * as zhHansCopy from '@/content/pages/i18n/zh-hans/mac-storage-cleaner'

// Targets "mac storage cleaner" and "macbook storage cleaner" (plus "free",
// "app" and "download" variants). Facts match the app: scanning is free and
// unlimited, free cleanup is 2 GB in total, removing large files and developer
// folders (Xcode DerivedData, node_modules) is Pro, everything goes to the Trash.
// The blog post /blog/macbook-storage-cleaner covers the MacBook-specific angle.
export const macStorageCleanerCopy: Localized<ToolCopy> = {
  en: {
    metaTitle: 'Mac Storage Cleaner: Free Up Space on Any MacBook | MacDiskCleaner',
    metaDescription:
      'A free Mac storage cleaner for MacBook Air, MacBook Pro and iMac: find caches, duplicates, big files and old backups, then clean safely to the Trash.',
    keywords: [
      'mac storage cleaner',
      'macbook storage cleaner',
      'mac storage cleaner free',
      'macbook storage cleaner free',
      'mac storage cleaner app',
      'storage cleaner for mac',
      'clean mac storage',
      'free up storage on macbook',
      'macbook air storage cleaner',
      'macbook pro storage cleaner',
    ],
    breadcrumb: 'Mac Storage Cleaner',
    h1: 'The Mac storage cleaner',
    h1Accent: 'that shows you everything before it cleans.',
    lead: 'MacDiskCleaner scans your MacBook, iMac or Mac mini and shows exactly what fills the disk: app caches, old downloads, duplicate files, forgotten iPhone backups, Mail attachments and files over 1 GB. You pick what goes, and every item moves to the Trash so you can put it back.',
    heroPoints: ['Free download', 'Unlimited scans', 'Trash-first, undoable', 'No subscription'],
    imageAlt: 'MacDiskCleaner Mac storage cleaner showing caches, duplicates and large files that can be cleaned on a MacBook',
    stats: [
      { value: '2 GB', label: 'free cleanup, no time limit' },
      { value: '$12.99', label: 'one-time Pro, no subscription' },
      { value: 'macOS 12+', label: 'Monterey to the latest macOS' },
      { value: 'M1+ & Intel', label: 'one universal app' },
    ],
    whatIsTitle: 'What is a Mac storage cleaner?',
    whatIsText:
      'A Mac storage cleaner is an app that finds files you no longer need on your Mac’s disk (caches, logs, old downloads, duplicates, large forgotten files and old device backups) and removes them to free up space. A safe one lists every item first, never touches macOS system files and moves what you choose to the Trash instead of deleting it outright. MacDiskCleaner does all of this, and the scan is always free.',
    featuresTitle: 'Everything a MacBook storage cleaner should do',
    featuresLead: 'One scan, every place where space hides, and nothing removed without your OK.',
    features: [
      { title: 'Junk and cache cleanup', text: 'App caches, logs and temporary files that rebuild themselves when needed, grouped so you can see what each app keeps.' },
      { title: 'Duplicate file finder', text: 'Compares file contents, not just names, and always keeps one copy of every file.' },
      { title: 'Large and old files', text: 'Files over 100 MB, 500 MB, 1 GB or 5 GB, and files you haven’t opened in months. Removing large files is Pro.', pro: true },
      { title: 'Space Lens map', text: 'A color map of your folders so you can see at a glance what takes the most room.' },
      { title: 'iPhone backups and Mail attachments', text: 'Finds old iPhone and iPad backups and attachments Mail saved, two of the biggest hidden space users on a MacBook.' },
      { title: 'Auto-Clean', text: 'Clears caches, logs and old temporary files every 7 days or every month, to the Trash. Free users stay within 2 GB.' },
      { title: 'Developer cleanup', text: 'Xcode DerivedData, node_modules and build folders, labelled Safe to rebuild or Review first.', pro: true },
      { title: 'Storage alert', text: 'A notification when your startup disk is almost full, before macOS starts to complain.' },
      { title: 'Find any file in plain words', text: 'Type “videos over 1 GB older than 6 months” and get the list. Free.' },
    ],
    highlights: {
      title: 'Where storage hides on a typical MacBook',
      lead: 'Sizes vary a lot from Mac to Mac. These are common ranges we see, and the scan shows your real numbers.',
      items: [
        { title: 'App caches', size: 'Often 2–10 GB', text: 'Browsers, Spotify, Slack, Adobe apps and games keep caches that grow for months. They are safe to clear; apps rebuild what they need.' },
        { title: 'Downloads folder', size: 'Often 5–30 GB', text: 'Installers, ZIP files, videos and PDFs you opened once and never moved.' },
        { title: 'iPhone and iPad backups', size: 'Can be tens of GB', text: 'Every local backup of an old phone stays on the Mac until you delete it.' },
        { title: 'Duplicate files', size: 'Often 1–15 GB', text: 'The same photos, videos and documents saved twice in different folders.' },
        { title: 'Large and forgotten files', size: 'Files over 1 GB', text: 'Old screen recordings, disk images and project exports you no longer need.' },
        { title: 'Developer and AI data', size: 'Can reach 20–100 GB', text: 'Xcode data, node_modules, simulators and downloaded AI models on Macs used for coding.' },
      ],
    },
    stepsTitle: 'Clean your Mac’s storage in three steps',
    steps: [
      { title: 'Scan', text: 'Open MacDiskCleaner and press Scan. It reads your disk on your Mac and uploads nothing.' },
      { title: 'Review', text: 'Every item is listed with its size, location and why it was found. Tick what you want gone.' },
      { title: 'Clean', text: 'Selected files move to the Trash. Changed your mind? Put them back from the Trash.' },
    ],
    guide: {
      title: 'Mac storage cleaner guide: how to free up space on a MacBook safely',
      lead: 'Most Mac storage problems come from a handful of folders. Here is what really uses the space, what is safe to remove and how to pick a cleaner you can trust.',
      sections: [
        {
          h: 'Why MacBook storage fills up so fast',
          p: [
            'Many MacBook Air and MacBook Pro models ship with 256 GB or 512 GB, and macOS itself plus its updates take a good share of that. The rest fills quietly: apps keep caches, Messages and Mail store every attachment, Photos keeps originals, and each local iPhone backup can be as big as the phone itself.',
            'macOS needs free space to work. It uses the disk for memory swap, updates and temporary files, so a nearly full disk makes a Mac slow, not just short of room.',
          ],
        },
        {
          h: 'What a Mac storage cleaner should remove, and what it should leave alone',
          p: ['A good cleaner targets files that are safe to remove or that you clearly don’t need any more:'],
          list: [
            'Caches and logs that apps rebuild by themselves',
            'Duplicate copies of the same file, always keeping one',
            'Old downloads, installers and disk images',
            'Old iPhone and iPad backups you no longer need',
            'Large files you haven’t opened in months, after you review them',
          ],
          after: ['It should never delete macOS system files, your documents without asking, or anything inside your Photos library. MacDiskCleaner skips protected system folders and moves everything you clean to the Trash first.'],
        },
        {
          h: 'Mac storage cleaner vs the built-in Storage settings',
          p: [
            'macOS has a Storage page in System Settings (General → Storage) with tips like Store in iCloud and Empty Trash Automatically. It is a good start, but it does not find duplicates, show app caches per app, or list the forgotten large files spread across your folders. A storage cleaner adds that detail, and MacDiskCleaner also explains each item before you remove it.',
          ],
        },
        {
          h: 'Storage cleaner or memory cleaner?',
          p: [
            'Storage is the disk where your files live. Memory (RAM) is what open apps use right now. A storage cleaner frees disk space; a memory cleaner shows which apps use RAM and helps you quit the heavy ones. MacDiskCleaner does both: the storage cleaner described here and a free Mac memory cleaner in the menu bar.',
          ],
        },
        {
          h: 'How to choose a safe storage cleaner for your MacBook',
          p: ['Before you install any cleaner, check these points:'],
          list: [
            'Signed and notarized by Apple, so macOS opens it without warnings',
            'Shows every file before removal, with nothing hidden behind a paywall',
            'Moves files to the Trash instead of deleting them straight away',
            'Scans on your Mac and uploads none of your files or file names',
            'A clear price: a free tier or a one-time price you can see up front',
          ],
        },
        {
          h: 'How much free space should a MacBook keep?',
          p: [
            'Keep at least 10–15% of the disk free, or about 20 GB on a 256 GB MacBook. Below that, macOS updates can fail and swapping slows everything down. MacDiskCleaner can warn you when the disk is almost full, and Auto-Clean keeps caches from piling up again.',
          ],
        },
      ],
      ctaTitle: 'Find out what is filling your Mac',
      ctaText: 'The scan is free and shows every file before anything is removed.',
    },
    compareTitle: 'MacDiskCleaner vs other Mac storage cleaners',
    compareLead: 'How the storage cleaners people compare most often stack up.',
    rows: [
      { label: 'Price', values: ['Free tier + $12.99 one-time Pro', 'Subscription (from about $39.95/yr)', 'Free', '$9.99 one-time'] },
      { label: 'Junk & cache cleanup', values: [true, true, true, false] },
      { label: 'Duplicate file finder', values: [true, true, false, false] },
      { label: 'Large & old file finder', values: [true, true, false, 'Manually, via the map'] },
      { label: 'Visual map of folders', values: [true, true, false, true] },
      { label: 'No subscription', values: [true, false, true, true] },
    ],
    faq: [
      { q: 'What is the best storage cleaner for Mac?', a: 'The best one shows every file before removing it, moves files to the Trash, skips system files and has a clear price. MacDiskCleaner does all of that with a free tier and a one-time $12.99 Pro. CleanMyMac is a broader paid suite, DaisyDisk is a visual disk map, and OnyX is a free maintenance tool.' },
      { q: 'Is there a free storage cleaner for MacBook?', a: 'Yes. MacDiskCleaner is free to download: scanning is unlimited and you can clean up to 2 GB in total for free, with no account or trial. Pro, $12.99 once, makes cleanup unlimited and adds removing large files, developer cleanup and the App Uninstaller.' },
      { q: 'Is it safe to use a storage cleaner on a Mac?', a: 'It is when the app shows you each item and moves files to the Trash. MacDiskCleaner never touches macOS system folders, explains why each file was found, and everything you clean can be put back from the Trash.' },
      { q: 'How much space can I free up on my MacBook?', a: 'It depends on how you use the Mac. Many MacBooks free 10–30 GB from caches, downloads, duplicates and old iPhone backups, and Macs used for coding or video often free much more. The scan shows your exact numbers before you clean.' },
      { q: 'Does it work on MacBook Air and MacBook Pro with M1 or later?', a: 'Yes. MacDiskCleaner is one universal app with native code for Apple Silicon and Intel, and runs on macOS 12 Monterey or later, on MacBook Air, MacBook Pro, iMac, Mac mini and Mac Studio.' },
      { q: 'What is the difference between a storage cleaner and a memory cleaner?', a: 'A storage cleaner frees space on the disk where files are saved. A memory cleaner deals with RAM, the memory open apps use. MacDiskCleaner has both: storage cleanup plus a free memory monitor in the menu bar.' },
      { q: 'Why is System Data so big on my Mac?', a: 'System Data includes caches, logs, Time Machine snapshots, iPhone backups and app data. A storage cleaner can clear the caches, logs and backups inside it; snapshots shrink on their own when macOS needs space. Our System Data guide explains each part.' },
      { q: 'Do I need a storage cleaner if I use iCloud?', a: 'Often yes. iCloud can keep files online only, but caches, downloads, duplicates, iPhone backups and app data still stay on the Mac. A cleaner finds those; iCloud does not.' },
    ],
    related: [
      { href: '/blog/macbook-storage-cleaner', label: 'MacBook storage cleaner: a step-by-step guide' },
      { href: '/mac-memory-cleaner', label: 'Mac memory cleaner' },
      { href: '/disk-space-analyzer-mac', label: 'Mac disk space analyzer' },
      { href: '/clear-system-data-mac', label: 'Clear System Data on Mac' },
      { href: '/large-file-finder-mac', label: 'Large file finder for Mac' },
      { href: '/duplicate-file-finder-mac', label: 'Duplicate file finder for Mac' },
      { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Best Mac cleaner apps in 2026' },
      { href: '/blog/is-256gb-enough-macbook', label: 'Is 256 GB enough for a MacBook?' },
    ],
    ctaTitle: 'Free up space on your Mac today',
    ctaText: 'Download the free Mac storage cleaner, scan in minutes and see every file before anything is removed.',
  },

  es: {
    metaTitle: 'Limpiador de almacenamiento para Mac y MacBook | MacDiskCleaner',
    metaDescription:
      'Limpiador de almacenamiento gratis para MacBook Air, MacBook Pro e iMac: encuentra cachés, duplicados, archivos grandes y copias antiguas, y limpia con seguridad.',
    keywords: [
      'limpiador de almacenamiento mac',
      'limpiador de almacenamiento macbook',
      'mac storage cleaner',
      'macbook storage cleaner',
      'liberar espacio macbook',
      'limpiar almacenamiento mac',
      'limpiador mac gratis',
      'liberar almacenamiento mac',
    ],
    breadcrumb: 'Limpiador de almacenamiento para Mac',
    h1: 'El limpiador de almacenamiento para Mac',
    h1Accent: 'que te enseña todo antes de limpiar.',
    lead: 'MacDiskCleaner analiza tu MacBook, iMac o Mac mini y muestra qué llena el disco: cachés de apps, descargas antiguas, archivos duplicados, copias olvidadas del iPhone, adjuntos de Mail y archivos de más de 1 GB. Tú eliges qué se va, y todo pasa a la Papelera para que puedas recuperarlo.',
    heroPoints: ['Descarga gratis', 'Análisis ilimitados', 'Primero a la Papelera', 'Sin suscripción'],
    imageAlt: 'Limpiador de almacenamiento MacDiskCleaner mostrando cachés, duplicados y archivos grandes que se pueden limpiar en un MacBook',
    stats: [
      { value: '2 GB', label: 'de limpieza gratis, sin plazo' },
      { value: '$12.99', label: 'Pro en un solo pago, sin suscripción' },
      { value: 'macOS 12+', label: 'de Monterey al macOS más reciente' },
      { value: 'M1+ e Intel', label: 'una sola app universal' },
    ],
    whatIsTitle: '¿Qué es un limpiador de almacenamiento para Mac?',
    whatIsText:
      'Un limpiador de almacenamiento para Mac es una app que encuentra en el disco los archivos que ya no necesitas (cachés, registros, descargas antiguas, duplicados, archivos grandes olvidados y copias antiguas de dispositivos) y los quita para liberar espacio. Uno seguro te muestra cada elemento antes, nunca toca los archivos del sistema y mueve lo que elijas a la Papelera en lugar de borrarlo. MacDiskCleaner hace todo esto, y el análisis siempre es gratis.',
    featuresTitle: 'Todo lo que debe hacer un limpiador para MacBook',
    featuresLead: 'Un análisis, todos los lugares donde se esconde el espacio y nada se borra sin tu permiso.',
    features: [
      { title: 'Limpieza de basura y cachés', text: 'Cachés de apps, registros y archivos temporales que se regeneran cuando hace falta, agrupados por app.' },
      { title: 'Buscador de duplicados', text: 'Compara el contenido de los archivos, no solo el nombre, y siempre conserva una copia.' },
      { title: 'Archivos grandes y antiguos', text: 'Archivos de más de 100 MB, 500 MB, 1 GB o 5 GB y los que no abres desde hace meses. Quitar los archivos grandes es Pro.', pro: true },
      { title: 'Mapa Space Lens', text: 'Un mapa de colores de tus carpetas para ver de un vistazo qué ocupa más.' },
      { title: 'Copias del iPhone y adjuntos de Mail', text: 'Encuentra copias antiguas de iPhone y iPad y los adjuntos que guardó Mail, dos grandes consumidores ocultos de espacio.' },
      { title: 'Limpieza automática', text: 'Vacía cachés, registros y temporales antiguos cada 7 días o cada mes, a la Papelera. En el plan gratis, dentro de los 2 GB.' },
      { title: 'Limpieza para desarrolladores', text: 'DerivedData de Xcode, node_modules y carpetas de compilación, marcadas como seguras o para revisar.', pro: true },
      { title: 'Aviso de almacenamiento', text: 'Una notificación cuando el disco de arranque está casi lleno, antes de que macOS se queje.' },
      { title: 'Busca archivos con palabras normales', text: 'Escribe «vídeos de más de 1 GB» y obtén la lista. Gratis.' },
    ],
    highlights: {
      title: 'Dónde se esconde el espacio en un MacBook típico',
      lead: 'Los tamaños cambian mucho de un Mac a otro. Estos son rangos habituales; el análisis muestra tus números reales.',
      items: [
        { title: 'Cachés de apps', size: 'Suelen ser 2–10 GB', text: 'Navegadores, Spotify, Slack, apps de Adobe y juegos guardan cachés que crecen durante meses. Se pueden vaciar; las apps regeneran lo que necesitan.' },
        { title: 'Carpeta Descargas', size: 'Suelen ser 5–30 GB', text: 'Instaladores, ZIP, vídeos y PDF que abriste una vez y nunca moviste.' },
        { title: 'Copias de iPhone y iPad', size: 'Pueden ser decenas de GB', text: 'Cada copia local de un teléfono antiguo se queda en el Mac hasta que la borras.' },
        { title: 'Archivos duplicados', size: 'Suelen ser 1–15 GB', text: 'Las mismas fotos, vídeos y documentos guardados dos veces en carpetas distintas.' },
        { title: 'Archivos grandes y olvidados', size: 'Archivos de más de 1 GB', text: 'Grabaciones de pantalla, imágenes de disco y exportaciones que ya no usas.' },
        { title: 'Datos de desarrollo e IA', size: 'Pueden llegar a 20–100 GB', text: 'Datos de Xcode, node_modules, simuladores y modelos de IA descargados en Macs que se usan para programar.' },
      ],
    },
    stepsTitle: 'Limpia el almacenamiento del Mac en tres pasos',
    steps: [
      { title: 'Analiza', text: 'Abre MacDiskCleaner y pulsa Analizar. Lee el disco en tu Mac y no sube nada.' },
      { title: 'Revisa', text: 'Cada elemento aparece con su tamaño, ubicación y motivo. Marca lo que quieras quitar.' },
      { title: 'Limpia', text: 'Los archivos elegidos van a la Papelera. ¿Te arrepientes? Recupéralos desde la Papelera.' },
    ],
    guide: {
      title: 'Guía: cómo liberar espacio en un MacBook con seguridad',
      lead: 'La mayoría de los problemas de almacenamiento del Mac vienen de unas pocas carpetas. Esto es lo que ocupa espacio de verdad, qué se puede quitar y cómo elegir un limpiador fiable.',
      sections: [
        {
          h: 'Por qué el almacenamiento del MacBook se llena tan rápido',
          p: [
            'Muchos MacBook Air y MacBook Pro vienen con 256 GB o 512 GB, y macOS con sus actualizaciones ocupa buena parte. El resto se llena poco a poco: las apps guardan cachés, Mensajes y Mail conservan cada adjunto, Fotos guarda los originales y cada copia local del iPhone puede ocupar tanto como el propio teléfono.',
            'macOS necesita espacio libre para funcionar. Usa el disco para el intercambio de memoria, las actualizaciones y los archivos temporales, así que un disco casi lleno hace que el Mac vaya lento.',
          ],
        },
        {
          h: 'Qué debe quitar un limpiador de almacenamiento y qué no',
          p: ['Un buen limpiador se centra en archivos seguros de quitar o que claramente ya no necesitas:'],
          list: [
            'Cachés y registros que las apps regeneran solas',
            'Copias duplicadas del mismo archivo, conservando siempre una',
            'Descargas, instaladores e imágenes de disco antiguos',
            'Copias antiguas de iPhone y iPad que ya no necesitas',
            'Archivos grandes que no abres desde hace meses, tras revisarlos',
          ],
          after: ['Nunca debe borrar archivos del sistema, tus documentos sin preguntar ni nada de tu fototeca. MacDiskCleaner omite las carpetas protegidas del sistema y mueve todo lo que limpias a la Papelera.'],
        },
        {
          h: 'Limpiador de almacenamiento frente a los ajustes de macOS',
          p: [
            'macOS tiene una página de Almacenamiento en Ajustes del Sistema (General → Almacenamiento) con consejos como Guardar en iCloud o Vaciar la Papelera automáticamente. Es un buen comienzo, pero no encuentra duplicados, no muestra las cachés de cada app ni lista los archivos grandes olvidados en tus carpetas. Un limpiador añade ese detalle, y MacDiskCleaner explica cada elemento antes de quitarlo.',
          ],
        },
        {
          h: '¿Limpiador de almacenamiento o de memoria?',
          p: [
            'El almacenamiento es el disco donde están tus archivos. La memoria (RAM) es lo que usan las apps abiertas ahora. Un limpiador de almacenamiento libera espacio en disco; uno de memoria muestra qué apps usan la RAM y te ayuda a cerrar las más pesadas. MacDiskCleaner hace las dos cosas.',
          ],
        },
        {
          h: 'Cómo elegir un limpiador seguro para tu MacBook',
          p: ['Antes de instalar cualquier limpiador, comprueba esto:'],
          list: [
            'Firmado y notarizado por Apple, para que macOS lo abra sin avisos',
            'Muestra cada archivo antes de quitarlo, sin esconder resultados tras un pago',
            'Mueve los archivos a la Papelera en lugar de borrarlos al instante',
            'Analiza en tu Mac y no sube tus archivos ni sus nombres',
            'Un precio claro: plan gratis o pago único que ves desde el principio',
          ],
        },
        {
          h: '¿Cuánto espacio libre debe tener un MacBook?',
          p: [
            'Deja libre al menos un 10–15 % del disco, unos 20 GB en un MacBook de 256 GB. Por debajo, las actualizaciones pueden fallar y el intercambio de memoria lo ralentiza todo. MacDiskCleaner puede avisarte cuando el disco está casi lleno, y la limpieza automática evita que las cachés vuelvan a acumularse.',
          ],
        },
      ],
      ctaTitle: 'Descubre qué llena tu Mac',
      ctaText: 'El análisis es gratis y muestra cada archivo antes de quitar nada.',
    },
    compareTitle: 'MacDiskCleaner frente a otros limpiadores para Mac',
    compareLead: 'Cómo se comparan los limpiadores de almacenamiento más buscados.',
    rows: [
      { label: 'Precio', values: ['Plan gratis + Pro por $12.99 (pago único)', 'Suscripción (desde unos $39.95/año)', 'Gratis', '$9.99 (pago único)'] },
      { label: 'Limpieza de basura y cachés', values: [true, true, true, false] },
      { label: 'Buscador de duplicados', values: [true, true, false, false] },
      { label: 'Archivos grandes y antiguos', values: [true, true, false, 'A mano, desde el mapa'] },
      { label: 'Mapa visual de carpetas', values: [true, true, false, true] },
      { label: 'Sin suscripción', values: [true, false, true, true] },
    ],
    faq: [
      { q: '¿Cuál es el mejor limpiador de almacenamiento para Mac?', a: 'El que muestra cada archivo antes de quitarlo, lo mueve a la Papelera, respeta el sistema y tiene un precio claro. MacDiskCleaner cumple todo eso con un plan gratis y Pro por $12.99 en un solo pago. CleanMyMac es una suite de pago más amplia, DaisyDisk es un mapa visual del disco y OnyX es una herramienta gratuita de mantenimiento.' },
      { q: '¿Hay un limpiador de almacenamiento gratis para MacBook?', a: 'Sí. MacDiskCleaner se descarga gratis: los análisis son ilimitados y puedes limpiar hasta 2 GB en total sin pagar, sin cuenta ni prueba. Pro, $12.99 una vez, hace la limpieza ilimitada y añade quitar archivos grandes, la limpieza para desarrolladores y el desinstalador.' },
      { q: '¿Es seguro usar un limpiador de almacenamiento en Mac?', a: 'Sí, si la app te enseña cada elemento y mueve los archivos a la Papelera. MacDiskCleaner nunca toca las carpetas del sistema, explica por qué encontró cada archivo y todo lo que limpias se puede recuperar.' },
      { q: '¿Cuánto espacio puedo liberar en mi MacBook?', a: 'Depende del uso. Muchos MacBook liberan 10–30 GB entre cachés, descargas, duplicados y copias antiguas del iPhone, y los Mac usados para programar o editar vídeo suelen liberar mucho más. El análisis te da tus cifras exactas.' },
      { q: '¿Funciona en MacBook Air y MacBook Pro con M1 o posterior?', a: 'Sí. MacDiskCleaner es una app universal con código nativo para Apple Silicon e Intel y funciona en macOS 12 Monterey o posterior, en MacBook Air, MacBook Pro, iMac, Mac mini y Mac Studio.' },
      { q: '¿Qué diferencia hay entre un limpiador de almacenamiento y uno de memoria?', a: 'El de almacenamiento libera espacio en el disco donde se guardan los archivos. El de memoria trata la RAM que usan las apps abiertas. MacDiskCleaner incluye los dos: limpieza de almacenamiento y un monitor de memoria gratis en la barra de menús.' },
      { q: '¿Por qué Datos del sistema ocupa tanto en mi Mac?', a: 'Incluye cachés, registros, instantáneas de Time Machine, copias del iPhone y datos de apps. Un limpiador puede vaciar las cachés, registros y copias; las instantáneas se reducen solas cuando macOS necesita espacio.' },
      { q: '¿Necesito un limpiador si uso iCloud?', a: 'Normalmente sí. iCloud puede dejar archivos solo en la nube, pero las cachés, descargas, duplicados, copias del iPhone y datos de apps siguen en el Mac. Un limpiador los encuentra; iCloud no.' },
    ],
    related: [
      { href: '/blog/macbook-storage-cleaner', label: 'Limpiador de almacenamiento para MacBook: guía paso a paso' },
      { href: '/mac-memory-cleaner', label: 'Limpiador de memoria para Mac' },
      { href: '/disk-space-analyzer-mac', label: 'Analizador de espacio en disco para Mac' },
      { href: '/clear-system-data-mac', label: 'Borrar Datos del sistema en Mac' },
      { href: '/large-file-finder-mac', label: 'Buscador de archivos grandes para Mac' },
      { href: '/duplicate-file-finder-mac', label: 'Buscador de duplicados para Mac' },
      { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Los mejores limpiadores para Mac en 2026' },
      { href: '/blog/is-256gb-enough-macbook', label: '¿Bastan 256 GB en un MacBook?' },
    ],
    ctaTitle: 'Libera espacio en tu Mac hoy',
    ctaText: 'Descarga gratis el limpiador de almacenamiento, analiza en minutos y revisa cada archivo antes de quitar nada.',
  },

  de: {
    metaTitle: 'Mac Speicher-Cleaner: Platz auf jedem MacBook schaffen',
    metaDescription:
      'Kostenloser Speicher-Cleaner für MacBook Air, MacBook Pro und iMac: findet Caches, Duplikate, große Dateien und alte Backups und räumt sicher in den Papierkorb.',
    keywords: [
      'mac speicher cleaner',
      'macbook speicher cleaner',
      'mac storage cleaner',
      'macbook storage cleaner',
      'mac speicher freigeben',
      'macbook speicherplatz freigeben',
      'mac speicher aufräumen',
      'mac cleaner kostenlos',
    ],
    breadcrumb: 'Mac Speicher-Cleaner',
    h1: 'Der Mac Speicher-Cleaner,',
    h1Accent: 'der dir alles zeigt, bevor er aufräumt.',
    lead: 'MacDiskCleaner durchsucht dein MacBook, deinen iMac oder Mac mini und zeigt genau, was die Festplatte füllt: App-Caches, alte Downloads, doppelte Dateien, vergessene iPhone-Backups, Mail-Anhänge und Dateien über 1 GB. Du entscheidest, was weg soll, und alles landet im Papierkorb, sodass du es zurückholen kannst.',
    heroPoints: ['Kostenloser Download', 'Unbegrenzt scannen', 'Erst in den Papierkorb', 'Kein Abo'],
    imageAlt: 'MacDiskCleaner Speicher-Cleaner zeigt Caches, Duplikate und große Dateien, die auf einem MacBook entfernt werden können',
    stats: [
      { value: '2 GB', label: 'gratis aufräumen, ohne Zeitlimit' },
      { value: '$12.99', label: 'Pro einmalig, kein Abo' },
      { value: 'macOS 12+', label: 'von Monterey bis zum neuesten macOS' },
      { value: 'M1+ & Intel', label: 'eine universelle App' },
    ],
    whatIsTitle: 'Was ist ein Speicher-Cleaner für den Mac?',
    whatIsText:
      'Ein Speicher-Cleaner für den Mac ist eine App, die Dateien auf der Festplatte findet, die du nicht mehr brauchst (Caches, Protokolle, alte Downloads, Duplikate, große vergessene Dateien und alte Geräte-Backups), und sie entfernt, um Platz zu schaffen. Ein sicherer Cleaner zeigt jedes Element vorher, rührt keine Systemdateien an und legt Ausgewähltes in den Papierkorb, statt es sofort zu löschen. MacDiskCleaner macht genau das, und der Scan ist immer kostenlos.',
    featuresTitle: 'Alles, was ein MacBook Speicher-Cleaner können sollte',
    featuresLead: 'Ein Scan, alle Orte, an denen sich Platz versteckt, und nichts wird ohne dein OK entfernt.',
    features: [
      { title: 'Datenmüll und Caches', text: 'App-Caches, Protokolle und temporäre Dateien, die bei Bedarf neu entstehen, nach App gruppiert.' },
      { title: 'Duplikate finden', text: 'Vergleicht den Inhalt der Dateien, nicht nur den Namen, und behält immer eine Kopie.' },
      { title: 'Große und alte Dateien', text: 'Dateien über 100 MB, 500 MB, 1 GB oder 5 GB und Dateien, die du seit Monaten nicht geöffnet hast. Große Dateien entfernen ist Pro.', pro: true },
      { title: 'Space-Lens-Karte', text: 'Eine farbige Karte deiner Ordner, damit du auf einen Blick siehst, was am meisten Platz belegt.' },
      { title: 'iPhone-Backups und Mail-Anhänge', text: 'Findet alte iPhone- und iPad-Backups und von Mail gesicherte Anhänge, zwei große versteckte Platzfresser.' },
      { title: 'Auto-Clean', text: 'Leert Caches, Protokolle und alte temporäre Dateien alle 7 Tage oder monatlich in den Papierkorb. Gratis innerhalb von 2 GB.' },
      { title: 'Aufräumen für Entwickler', text: 'Xcode DerivedData, node_modules und Build-Ordner, markiert als sicher neu erstellbar oder zu prüfen.', pro: true },
      { title: 'Speicher-Hinweis', text: 'Eine Mitteilung, wenn das Startvolume fast voll ist, bevor macOS sich meldet.' },
      { title: 'Dateien per Beschreibung finden', text: 'Tippe „Videos größer als 1 GB“ und erhalte die Liste. Gratis.' },
    ],
    highlights: {
      title: 'Wo sich Speicher auf einem typischen MacBook versteckt',
      lead: 'Die Größen sind von Mac zu Mac sehr verschieden. Das sind übliche Bereiche; der Scan zeigt deine echten Zahlen.',
      items: [
        { title: 'App-Caches', size: 'Oft 2–10 GB', text: 'Browser, Spotify, Slack, Adobe-Apps und Spiele legen Caches an, die monatelang wachsen. Sie können weg; Apps erstellen neu, was sie brauchen.' },
        { title: 'Downloads-Ordner', size: 'Oft 5–30 GB', text: 'Installer, ZIP-Dateien, Videos und PDFs, die du einmal geöffnet und nie verschoben hast.' },
        { title: 'iPhone- und iPad-Backups', size: 'Oft Dutzende GB', text: 'Jedes lokale Backup eines alten Telefons bleibt auf dem Mac, bis du es löschst.' },
        { title: 'Doppelte Dateien', size: 'Oft 1–15 GB', text: 'Dieselben Fotos, Videos und Dokumente doppelt in verschiedenen Ordnern.' },
        { title: 'Große, vergessene Dateien', size: 'Dateien über 1 GB', text: 'Alte Bildschirmaufnahmen, Disk-Images und Projekt-Exporte, die du nicht mehr brauchst.' },
        { title: 'Entwickler- und KI-Daten', size: 'Bis zu 20–100 GB', text: 'Xcode-Daten, node_modules, Simulatoren und geladene KI-Modelle auf Macs zum Programmieren.' },
      ],
    },
    stepsTitle: 'Mac-Speicher in drei Schritten aufräumen',
    steps: [
      { title: 'Scannen', text: 'MacDiskCleaner öffnen und auf Scannen klicken. Die Festplatte wird auf deinem Mac gelesen, nichts wird hochgeladen.' },
      { title: 'Prüfen', text: 'Jedes Element steht mit Größe, Ort und Grund in der Liste. Haken setzen bei allem, was weg soll.' },
      { title: 'Aufräumen', text: 'Ausgewählte Dateien landen im Papierkorb. Doch anders entschieden? Einfach zurücklegen.' },
    ],
    guide: {
      title: 'Ratgeber: Speicherplatz auf dem MacBook sicher freigeben',
      lead: 'Die meisten Speicherprobleme auf dem Mac kommen aus wenigen Ordnern. Hier steht, was wirklich Platz belegt, was weg darf und woran du einen vertrauenswürdigen Cleaner erkennst.',
      sections: [
        {
          h: 'Warum der MacBook-Speicher so schnell voll ist',
          p: [
            'Viele MacBook Air und MacBook Pro haben 256 GB oder 512 GB, und macOS samt Updates belegt davon einen guten Teil. Der Rest füllt sich leise: Apps legen Caches an, Nachrichten und Mail behalten jeden Anhang, Fotos speichert Originale, und jedes lokale iPhone-Backup kann so groß sein wie das Telefon selbst.',
            'macOS braucht freien Platz. Es nutzt die Festplatte für Auslagerung, Updates und temporäre Dateien, deshalb macht eine fast volle Festplatte den Mac langsam.',
          ],
        },
        {
          h: 'Was ein Speicher-Cleaner entfernen sollte und was nicht',
          p: ['Ein guter Cleaner kümmert sich um Dateien, die sicher weg dürfen oder die du eindeutig nicht mehr brauchst:'],
          list: [
            'Caches und Protokolle, die Apps selbst neu erstellen',
            'Doppelte Kopien derselben Datei, wobei immer eine bleibt',
            'Alte Downloads, Installer und Disk-Images',
            'Alte iPhone- und iPad-Backups, die du nicht mehr brauchst',
            'Große Dateien, die du seit Monaten nicht geöffnet hast, nach deiner Prüfung',
          ],
          after: ['Er sollte nie Systemdateien, deine Dokumente ohne Nachfrage oder etwas in deiner Fotos-Mediathek löschen. MacDiskCleaner überspringt geschützte Systemordner und legt alles, was du aufräumst, zuerst in den Papierkorb.'],
        },
        {
          h: 'Speicher-Cleaner oder die eingebauten Speicher-Einstellungen?',
          p: [
            'macOS hat in den Systemeinstellungen eine Speicher-Seite (Allgemein → Speicher) mit Tipps wie In iCloud speichern und Papierkorb automatisch leeren. Das ist ein guter Anfang, findet aber keine Duplikate, zeigt keine Caches pro App und listet keine vergessenen großen Dateien in deinen Ordnern. Ein Speicher-Cleaner ergänzt diese Details, und MacDiskCleaner erklärt jedes Element, bevor du es entfernst.',
          ],
        },
        {
          h: 'Speicher-Cleaner oder Memory Cleaner?',
          p: [
            'Speicher ist die Festplatte mit deinen Dateien. Arbeitsspeicher (RAM) nutzen geöffnete Apps gerade jetzt. Ein Speicher-Cleaner schafft Platz auf der Festplatte; ein Memory Cleaner zeigt, welche Apps RAM belegen, und hilft, schwere Apps zu beenden. MacDiskCleaner kann beides.',
          ],
        },
        {
          h: 'So wählst du einen sicheren Speicher-Cleaner für dein MacBook',
          p: ['Bevor du einen Cleaner installierst, prüfe diese Punkte:'],
          list: [
            'Von Apple signiert und notarisiert, damit macOS ihn ohne Warnung öffnet',
            'Zeigt jede Datei vor dem Entfernen, ohne Ergebnisse hinter einer Bezahlschranke',
            'Legt Dateien in den Papierkorb, statt sie sofort zu löschen',
            'Scannt auf deinem Mac und lädt keine Dateien oder Dateinamen hoch',
            'Ein klarer Preis: Gratis-Version oder ein einmaliger Preis, den du vorher siehst',
          ],
        },
        {
          h: 'Wie viel Platz sollte auf einem MacBook frei bleiben?',
          p: [
            'Halte mindestens 10–15 % der Festplatte frei, also etwa 20 GB bei einem MacBook mit 256 GB. Darunter können Updates scheitern, und die Auslagerung bremst alles aus. MacDiskCleaner warnt dich, wenn die Festplatte fast voll ist, und Auto-Clean verhindert, dass sich Caches wieder anhäufen.',
          ],
        },
      ],
      ctaTitle: 'Finde heraus, was deinen Mac füllt',
      ctaText: 'Der Scan ist kostenlos und zeigt jede Datei, bevor etwas entfernt wird.',
    },
    compareTitle: 'MacDiskCleaner im Vergleich mit anderen Mac Cleanern',
    compareLead: 'So schneiden die am häufigsten verglichenen Speicher-Cleaner ab.',
    rows: [
      { label: 'Preis', values: ['Gratis-Version + Pro einmalig $12.99', 'Abo (ab etwa $39.95/Jahr)', 'Kostenlos', '$9.99 einmalig'] },
      { label: 'Datenmüll & Caches', values: [true, true, true, false] },
      { label: 'Duplikate finden', values: [true, true, false, false] },
      { label: 'Große & alte Dateien', values: [true, true, false, 'Manuell über die Karte'] },
      { label: 'Visuelle Ordnerkarte', values: [true, true, false, true] },
      { label: 'Kein Abo', values: [true, false, true, true] },
    ],
    faq: [
      { q: 'Welcher Speicher-Cleaner ist der beste für den Mac?', a: 'Der beste zeigt jede Datei vor dem Entfernen, legt sie in den Papierkorb, lässt Systemdateien in Ruhe und hat einen klaren Preis. MacDiskCleaner erfüllt das mit einer Gratis-Version und Pro für einmalig $12.99. CleanMyMac ist eine breitere Bezahl-Suite, DaisyDisk eine visuelle Festplattenkarte und OnyX ein kostenloses Wartungstool.' },
      { q: 'Gibt es einen kostenlosen Speicher-Cleaner für das MacBook?', a: 'Ja. MacDiskCleaner ist kostenlos: unbegrenzt scannen und insgesamt bis zu 2 GB gratis aufräumen, ohne Konto oder Testphase. Pro für einmalig $12.99 macht das Aufräumen unbegrenzt und ergänzt das Entfernen großer Dateien, das Aufräumen für Entwickler und die Deinstallation.' },
      { q: 'Ist ein Speicher-Cleaner auf dem Mac sicher?', a: 'Ja, wenn die App jedes Element zeigt und Dateien in den Papierkorb legt. MacDiskCleaner rührt keine Systemordner an, erklärt, warum jede Datei gefunden wurde, und alles lässt sich aus dem Papierkorb zurückholen.' },
      { q: 'Wie viel Platz kann ich auf meinem MacBook freigeben?', a: 'Das hängt von der Nutzung ab. Viele MacBooks gewinnen 10–30 GB aus Caches, Downloads, Duplikaten und alten iPhone-Backups, Macs zum Programmieren oder für Video oft deutlich mehr. Der Scan zeigt deine genauen Zahlen.' },
      { q: 'Läuft er auf MacBook Air und MacBook Pro mit M1 oder neuer?', a: 'Ja. MacDiskCleaner ist eine universelle App mit nativem Code für Apple Silicon und Intel und läuft ab macOS 12 Monterey auf MacBook Air, MacBook Pro, iMac, Mac mini und Mac Studio.' },
      { q: 'Was ist der Unterschied zwischen Speicher-Cleaner und Memory Cleaner?', a: 'Ein Speicher-Cleaner schafft Platz auf der Festplatte, auf der Dateien liegen. Ein Memory Cleaner kümmert sich um den Arbeitsspeicher (RAM) geöffneter Apps. MacDiskCleaner hat beides: Speicher aufräumen und einen kostenlosen RAM-Monitor in der Menüleiste.' },
      { q: 'Warum sind die Systemdaten auf meinem Mac so groß?', a: 'Dazu gehören Caches, Protokolle, Time-Machine-Snapshots, iPhone-Backups und App-Daten. Ein Speicher-Cleaner kann Caches, Protokolle und Backups davon leeren; Snapshots schrumpfen von selbst, wenn macOS Platz braucht.' },
      { q: 'Brauche ich einen Speicher-Cleaner, wenn ich iCloud nutze?', a: 'Meistens ja. iCloud kann Dateien nur online halten, aber Caches, Downloads, Duplikate, iPhone-Backups und App-Daten bleiben auf dem Mac. Ein Cleaner findet sie, iCloud nicht.' },
    ],
    related: [
      { href: '/blog/macbook-storage-cleaner', label: 'MacBook Speicher-Cleaner: Schritt-für-Schritt-Anleitung' },
      { href: '/mac-memory-cleaner', label: 'Memory Cleaner für den Mac' },
      { href: '/disk-space-analyzer-mac', label: 'Speicherplatz-Analyse für den Mac' },
      { href: '/clear-system-data-mac', label: 'Systemdaten auf dem Mac löschen' },
      { href: '/large-file-finder-mac', label: 'Große Dateien auf dem Mac finden' },
      { href: '/duplicate-file-finder-mac', label: 'Duplikate auf dem Mac finden' },
      { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Die besten Mac Cleaner 2026' },
      { href: '/blog/is-256gb-enough-macbook', label: 'Reichen 256 GB für ein MacBook?' },
    ],
    ctaTitle: 'Schaffe heute Platz auf deinem Mac',
    ctaText: 'Lade den kostenlosen Speicher-Cleaner, scanne in Minuten und prüfe jede Datei, bevor etwas entfernt wird.',
  },

  fr: {
    metaTitle: 'Nettoyeur de stockage Mac : libérez de l’espace sur MacBook',
    metaDescription:
      'Nettoyeur de stockage gratuit pour MacBook Air, MacBook Pro et iMac : trouvez caches, doublons, gros fichiers et vieilles sauvegardes, puis nettoyez sans risque.',
    keywords: [
      'nettoyeur stockage mac',
      'nettoyeur stockage macbook',
      'mac storage cleaner',
      'macbook storage cleaner',
      'libérer de l’espace macbook',
      'nettoyer stockage mac',
      'nettoyeur mac gratuit',
      'libérer stockage mac',
    ],
    breadcrumb: 'Nettoyeur de stockage Mac',
    h1: 'Le nettoyeur de stockage Mac',
    h1Accent: 'qui vous montre tout avant de nettoyer.',
    lead: 'MacDiskCleaner analyse votre MacBook, iMac ou Mac mini et montre ce qui remplit le disque : caches d’apps, vieux téléchargements, fichiers en double, sauvegardes d’iPhone oubliées, pièces jointes de Mail et fichiers de plus de 1 Go. Vous choisissez ce qui part, et tout va dans la Corbeille pour pouvoir le récupérer.',
    heroPoints: ['Téléchargement gratuit', 'Analyses illimitées', 'D’abord à la Corbeille', 'Sans abonnement'],
    imageAlt: 'Le nettoyeur de stockage MacDiskCleaner affichant caches, doublons et gros fichiers à nettoyer sur un MacBook',
    stats: [
      { value: '2 Go', label: 'de nettoyage gratuit, sans limite de durée' },
      { value: '$12.99', label: 'Pro en un seul paiement, sans abonnement' },
      { value: 'macOS 12+', label: 'de Monterey au dernier macOS' },
      { value: 'M1+ et Intel', label: 'une seule app universelle' },
    ],
    whatIsTitle: 'Qu’est-ce qu’un nettoyeur de stockage pour Mac ?',
    whatIsText:
      'Un nettoyeur de stockage pour Mac est une app qui trouve sur le disque les fichiers dont vous n’avez plus besoin (caches, journaux, vieux téléchargements, doublons, gros fichiers oubliés et anciennes sauvegardes d’appareils) et les retire pour libérer de l’espace. Un nettoyeur sûr montre chaque élément avant, ne touche jamais aux fichiers système et place ce que vous choisissez dans la Corbeille au lieu de le supprimer. MacDiskCleaner fait tout cela, et l’analyse est toujours gratuite.',
    featuresTitle: 'Tout ce qu’un nettoyeur pour MacBook doit faire',
    featuresLead: 'Une analyse, tous les endroits où l’espace se cache, et rien n’est retiré sans votre accord.',
    features: [
      { title: 'Fichiers inutiles et caches', text: 'Caches d’apps, journaux et fichiers temporaires recréés au besoin, regroupés par app.' },
      { title: 'Recherche de doublons', text: 'Compare le contenu des fichiers, pas seulement leur nom, et garde toujours une copie.' },
      { title: 'Gros fichiers et fichiers anciens', text: 'Fichiers de plus de 100 Mo, 500 Mo, 1 Go ou 5 Go, et ceux que vous n’ouvrez plus depuis des mois. Retirer les gros fichiers est Pro.', pro: true },
      { title: 'Carte Space Lens', text: 'Une carte en couleurs de vos dossiers pour voir d’un coup d’œil ce qui prend le plus de place.' },
      { title: 'Sauvegardes d’iPhone et pièces jointes Mail', text: 'Trouve les anciennes sauvegardes d’iPhone et d’iPad et les pièces jointes enregistrées par Mail, deux gros consommateurs cachés.' },
      { title: 'Nettoyage auto', text: 'Vide caches, journaux et vieux fichiers temporaires tous les 7 jours ou chaque mois, vers la Corbeille. En gratuit, dans la limite de 2 Go.' },
      { title: 'Nettoyage pour développeurs', text: 'DerivedData de Xcode, node_modules et dossiers de build, marqués sûrs à recréer ou à vérifier.', pro: true },
      { title: 'Alerte de stockage', text: 'Une notification quand le disque de démarrage est presque plein, avant que macOS ne s’en plaigne.' },
      { title: 'Trouvez un fichier en le décrivant', text: 'Tapez « vidéos de plus de 1 Go » et obtenez la liste. Gratuit.' },
    ],
    highlights: {
      title: 'Où se cache l’espace sur un MacBook typique',
      lead: 'Les tailles varient beaucoup d’un Mac à l’autre. Voici des fourchettes courantes ; l’analyse affiche vos vrais chiffres.',
      items: [
        { title: 'Caches d’apps', size: 'Souvent 2–10 Go', text: 'Navigateurs, Spotify, Slack, apps Adobe et jeux gardent des caches qui grossissent pendant des mois. On peut les vider ; les apps recréent ce qu’il faut.' },
        { title: 'Dossier Téléchargements', size: 'Souvent 5–30 Go', text: 'Installateurs, ZIP, vidéos et PDF ouverts une fois et jamais rangés.' },
        { title: 'Sauvegardes d’iPhone et d’iPad', size: 'Parfois des dizaines de Go', text: 'Chaque sauvegarde locale d’un ancien téléphone reste sur le Mac tant que vous ne la supprimez pas.' },
        { title: 'Fichiers en double', size: 'Souvent 1–15 Go', text: 'Les mêmes photos, vidéos et documents enregistrés deux fois dans des dossiers différents.' },
        { title: 'Gros fichiers oubliés', size: 'Fichiers de plus de 1 Go', text: 'Anciens enregistrements d’écran, images disque et exports de projets devenus inutiles.' },
        { title: 'Données de développement et d’IA', size: 'Jusqu’à 20–100 Go', text: 'Données Xcode, node_modules, simulateurs et modèles d’IA téléchargés sur les Mac qui servent à coder.' },
      ],
    },
    stepsTitle: 'Nettoyez le stockage de votre Mac en trois étapes',
    steps: [
      { title: 'Analysez', text: 'Ouvrez MacDiskCleaner et cliquez sur Analyser. Le disque est lu sur votre Mac, rien n’est envoyé.' },
      { title: 'Vérifiez', text: 'Chaque élément s’affiche avec sa taille, son emplacement et la raison. Cochez ce qui doit partir.' },
      { title: 'Nettoyez', text: 'Les fichiers choisis vont dans la Corbeille. Un regret ? Remettez-les depuis la Corbeille.' },
    ],
    guide: {
      title: 'Guide : libérer de l’espace sur un MacBook sans risque',
      lead: 'La plupart des problèmes de stockage sur Mac viennent de quelques dossiers. Voici ce qui prend vraiment de la place, ce qu’on peut retirer et comment choisir un nettoyeur fiable.',
      sections: [
        {
          h: 'Pourquoi le stockage d’un MacBook se remplit si vite',
          p: [
            'Beaucoup de MacBook Air et MacBook Pro ont 256 Go ou 512 Go, et macOS avec ses mises à jour en occupe une bonne part. Le reste se remplit en silence : les apps gardent des caches, Messages et Mail conservent chaque pièce jointe, Photos garde les originaux et chaque sauvegarde locale d’iPhone peut être aussi grosse que le téléphone.',
            'macOS a besoin d’espace libre. Il utilise le disque pour la mémoire virtuelle, les mises à jour et les fichiers temporaires : un disque presque plein ralentit donc le Mac.',
          ],
        },
        {
          h: 'Ce qu’un nettoyeur de stockage doit retirer, et ce qu’il doit laisser',
          p: ['Un bon nettoyeur cible les fichiers sûrs à retirer ou dont vous n’avez clairement plus besoin :'],
          list: [
            'Caches et journaux que les apps recréent d’elles-mêmes',
            'Copies en double du même fichier, en gardant toujours une copie',
            'Vieux téléchargements, installateurs et images disque',
            'Anciennes sauvegardes d’iPhone et d’iPad devenues inutiles',
            'Gros fichiers non ouverts depuis des mois, après votre vérification',
          ],
          after: ['Il ne doit jamais supprimer de fichiers système, vos documents sans demander, ni rien dans votre photothèque. MacDiskCleaner ignore les dossiers système protégés et place tout ce que vous nettoyez dans la Corbeille.'],
        },
        {
          h: 'Nettoyeur de stockage ou réglages Stockage de macOS ?',
          p: [
            'macOS propose une page Stockage dans Réglages Système (Général → Stockage) avec des conseils comme Stocker dans iCloud ou Vider la Corbeille automatiquement. C’est un bon début, mais elle ne trouve pas les doublons, ne montre pas les caches de chaque app et ne liste pas les gros fichiers oubliés dans vos dossiers. Un nettoyeur ajoute ce détail, et MacDiskCleaner explique chaque élément avant de le retirer.',
          ],
        },
        {
          h: 'Nettoyeur de stockage ou de mémoire ?',
          p: [
            'Le stockage, c’est le disque où vivent vos fichiers. La mémoire (RAM), c’est ce qu’utilisent les apps ouvertes en ce moment. Un nettoyeur de stockage libère de l’espace disque ; un nettoyeur de mémoire montre quelles apps utilisent la RAM et aide à quitter les plus lourdes. MacDiskCleaner fait les deux.',
          ],
        },
        {
          h: 'Comment choisir un nettoyeur sûr pour votre MacBook',
          p: ['Avant d’installer un nettoyeur, vérifiez ces points :'],
          list: [
            'Signé et notarisé par Apple, pour que macOS l’ouvre sans avertissement',
            'Montre chaque fichier avant de le retirer, sans résultats cachés derrière un paiement',
            'Place les fichiers dans la Corbeille au lieu de les supprimer aussitôt',
            'Analyse sur votre Mac et n’envoie ni vos fichiers ni leurs noms',
            'Un prix clair : offre gratuite ou paiement unique affiché dès le départ',
          ],
        },
        {
          h: 'Combien d’espace libre garder sur un MacBook ?',
          p: [
            'Gardez au moins 10–15 % du disque libre, soit environ 20 Go sur un MacBook de 256 Go. En dessous, les mises à jour peuvent échouer et la mémoire virtuelle ralentit tout. MacDiskCleaner peut vous prévenir quand le disque est presque plein, et le nettoyage auto empêche les caches de s’accumuler à nouveau.',
          ],
        },
      ],
      ctaTitle: 'Découvrez ce qui remplit votre Mac',
      ctaText: 'L’analyse est gratuite et montre chaque fichier avant que quoi que ce soit ne soit retiré.',
    },
    compareTitle: 'MacDiskCleaner face aux autres nettoyeurs Mac',
    compareLead: 'Comment se situent les nettoyeurs de stockage les plus comparés.',
    rows: [
      { label: 'Prix', values: ['Offre gratuite + Pro à $12.99 (paiement unique)', 'Abonnement (à partir d’environ $39.95/an)', 'Gratuit', '$9.99 (paiement unique)'] },
      { label: 'Fichiers inutiles et caches', values: [true, true, true, false] },
      { label: 'Recherche de doublons', values: [true, true, false, false] },
      { label: 'Gros fichiers et fichiers anciens', values: [true, true, false, 'À la main, via la carte'] },
      { label: 'Carte visuelle des dossiers', values: [true, true, false, true] },
      { label: 'Sans abonnement', values: [true, false, true, true] },
    ],
    faq: [
      { q: 'Quel est le meilleur nettoyeur de stockage pour Mac ?', a: 'Celui qui montre chaque fichier avant de le retirer, le place dans la Corbeille, respecte le système et affiche un prix clair. MacDiskCleaner coche tout cela avec une offre gratuite et un Pro à $12.99 en un seul paiement. CleanMyMac est une suite payante plus large, DaisyDisk une carte visuelle du disque et OnyX un outil de maintenance gratuit.' },
      { q: 'Existe-t-il un nettoyeur de stockage gratuit pour MacBook ?', a: 'Oui. MacDiskCleaner se télécharge gratuitement : analyses illimitées et jusqu’à 2 Go de nettoyage au total sans payer, sans compte ni essai. Le Pro, $12.99 une fois, rend le nettoyage illimité et ajoute le retrait des gros fichiers, le nettoyage pour développeurs et le désinstalleur.' },
      { q: 'Est-il sûr d’utiliser un nettoyeur de stockage sur Mac ?', a: 'Oui, si l’app montre chaque élément et place les fichiers dans la Corbeille. MacDiskCleaner ne touche jamais aux dossiers système, explique pourquoi chaque fichier a été trouvé et tout ce que vous nettoyez peut être récupéré.' },
      { q: 'Combien d’espace puis-je libérer sur mon MacBook ?', a: 'Cela dépend de l’usage. Beaucoup de MacBook libèrent 10–30 Go entre caches, téléchargements, doublons et anciennes sauvegardes d’iPhone, et les Mac qui servent à coder ou à monter des vidéos libèrent souvent bien plus. L’analyse donne vos chiffres exacts.' },
      { q: 'Fonctionne-t-il sur MacBook Air et MacBook Pro M1 ou plus récents ?', a: 'Oui. MacDiskCleaner est une app universelle avec du code natif pour Apple Silicon et Intel, sous macOS 12 Monterey ou plus récent, sur MacBook Air, MacBook Pro, iMac, Mac mini et Mac Studio.' },
      { q: 'Quelle différence entre un nettoyeur de stockage et un nettoyeur de mémoire ?', a: 'Le nettoyeur de stockage libère de la place sur le disque où sont enregistrés les fichiers. Le nettoyeur de mémoire s’occupe de la RAM utilisée par les apps ouvertes. MacDiskCleaner fait les deux : nettoyage du stockage et moniteur de mémoire gratuit dans la barre des menus.' },
      { q: 'Pourquoi les Données système sont-elles si lourdes sur mon Mac ?', a: 'Elles comprennent caches, journaux, instantanés Time Machine, sauvegardes d’iPhone et données d’apps. Un nettoyeur peut vider les caches, journaux et sauvegardes ; les instantanés diminuent d’eux-mêmes quand macOS a besoin de place.' },
      { q: 'Ai-je besoin d’un nettoyeur si j’utilise iCloud ?', a: 'Souvent oui. iCloud peut garder des fichiers seulement en ligne, mais caches, téléchargements, doublons, sauvegardes d’iPhone et données d’apps restent sur le Mac. Un nettoyeur les trouve, pas iCloud.' },
    ],
    related: [
      { href: '/blog/macbook-storage-cleaner', label: 'Nettoyeur de stockage MacBook : guide pas à pas' },
      { href: '/mac-memory-cleaner', label: 'Nettoyeur de mémoire Mac' },
      { href: '/disk-space-analyzer-mac', label: 'Analyseur d’espace disque pour Mac' },
      { href: '/clear-system-data-mac', label: 'Supprimer les Données système sur Mac' },
      { href: '/large-file-finder-mac', label: 'Trouver les gros fichiers sur Mac' },
      { href: '/duplicate-file-finder-mac', label: 'Trouver les doublons sur Mac' },
      { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Meilleurs nettoyeurs Mac en 2026' },
      { href: '/blog/is-256gb-enough-macbook', label: '256 Go suffisent-ils pour un MacBook ?' },
    ],
    ctaTitle: 'Libérez de l’espace sur votre Mac aujourd’hui',
    ctaText: 'Téléchargez gratuitement le nettoyeur de stockage, analysez en quelques minutes et vérifiez chaque fichier avant tout retrait.',
  },
  ja: ja.macStorageCleanerCopy,
  it: it.macStorageCleanerCopy,
  'pt-br': ptBr.macStorageCleanerCopy,
  ko: ko.macStorageCleanerCopy,
  'zh-hant': zhHant.macStorageCleanerCopy,
  tr: tr.macStorageCleanerCopy,
  nl: nl.macStorageCleanerCopy,
  ka: kaCopy.macStorageCleanerCopy,
  ca: caCopy.macStorageCleanerCopy,
  ms: msCopy.macStorageCleanerCopy,
  sr: srCopy.macStorageCleanerCopy,
  hr: hrCopy.macStorageCleanerCopy,
  ru: ruCopy.macStorageCleanerCopy,
  ro: roCopy.macStorageCleanerCopy,
  he: heCopy.macStorageCleanerCopy,
  th: thCopy.macStorageCleanerCopy,
  id: idCopy.macStorageCleanerCopy,
  sv: svCopy.macStorageCleanerCopy,
  pl: plCopy.macStorageCleanerCopy,
  ar: arCopy.macStorageCleanerCopy,
  'zh-hans': zhHansCopy.macStorageCleanerCopy,
}
