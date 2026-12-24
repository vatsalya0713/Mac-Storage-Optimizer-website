import type { Localized } from '@/lib/localized'
import type { ToolCopy } from './types'
import * as ja from '@/content/pages/i18n/ja/disk-space-analyzer'
import * as it from '@/content/pages/i18n/it/disk-space-analyzer'
import * as ptBr from '@/content/pages/i18n/pt-br/disk-space-analyzer'
import * as ko from '@/content/pages/i18n/ko/disk-space-analyzer'
import * as zhHant from '@/content/pages/i18n/zh-hant/disk-space-analyzer'
import * as tr from '@/content/pages/i18n/tr/disk-space-analyzer'
import * as nl from '@/content/pages/i18n/nl/disk-space-analyzer'
import * as kaCopy from '@/content/pages/i18n/ka/disk-space-analyzer'
import * as caCopy from '@/content/pages/i18n/ca/disk-space-analyzer'
import * as msCopy from '@/content/pages/i18n/ms/disk-space-analyzer'
import * as srCopy from '@/content/pages/i18n/sr/disk-space-analyzer'
import * as hrCopy from '@/content/pages/i18n/hr/disk-space-analyzer'
import * as ruCopy from '@/content/pages/i18n/ru/disk-space-analyzer'
import * as roCopy from '@/content/pages/i18n/ro/disk-space-analyzer'
import * as heCopy from '@/content/pages/i18n/he/disk-space-analyzer'
import * as thCopy from '@/content/pages/i18n/th/disk-space-analyzer'
import * as idCopy from '@/content/pages/i18n/id/disk-space-analyzer'
import * as svCopy from '@/content/pages/i18n/sv/disk-space-analyzer'
import * as plCopy from '@/content/pages/i18n/pl/disk-space-analyzer'
import * as arCopy from '@/content/pages/i18n/ar/disk-space-analyzer'
import * as zhHansCopy from '@/content/pages/i18n/zh-hans/disk-space-analyzer'

// Targets "mac disk analyzer", "mac storage analyzer", "disk space analyzer
// mac" and "what is taking up space on my mac".
export const diskAnalyzerCopy: Localized<ToolCopy> = {
  en: {
    metaTitle: 'Mac Disk & Storage Analyzer — See What’s Taking Space | MacDiskCleaner',
    metaDescription:
      'Free Mac disk analyzer: see what is taking up space on your Mac as a color map of folders, find large files fast and remove them safely.',
    keywords: [
      'mac disk analyzer',
      'mac analyzer',
      'mac storage analyzer',
      'disk space analyzer mac',
      'disk usage mac',
      'what is taking up space on my mac',
      'mac storage map',
      'disk analyzer for mac',
      'storage analyzer mac free',
    ],
    breadcrumb: 'Disk Space Analyzer',
    h1: 'See exactly what is',
    h1Accent: 'taking up space on your Mac.',
    lead: 'MacDiskCleaner maps your disk as colored blocks sized by the space they use. Spot the biggest folders in seconds, drill in, and remove what you don’t need — straight from the map.',
    heroPoints: ['Free to scan', 'Visual folder map', 'Delete from the map', 'Apple Silicon & Intel'],
    imageAlt: 'MacDiskCleaner disk space analyzer showing Mac storage use by category',
    whatIsTitle: 'What is a Mac disk analyzer?',
    whatIsText:
      'A Mac disk analyzer (or storage analyzer) scans your drive and shows how much space each folder and file uses, so you can see at a glance what is filling your Mac. Unlike the Storage screen in System Settings, it shows real folders — including hidden caches and the big “System Data” items — not just broad categories.',
    featuresTitle: 'Everything you need to understand your storage',
    featuresLead: 'From a one-glance overview to the single file that is eating 40 GB.',
    features: [
      { title: 'Space Lens map', text: 'Every folder is a block sized by the space it uses. Click to zoom in, go back with one click.' },
      { title: 'Storage by category', text: 'Apps, documents, photos, developer files, caches and System Data, each with its real size.' },
      { title: 'Large file finder', text: 'Files over 100 MB, 500 MB, 1 GB or 5 GB, sorted by size, biggest first.' },
      { title: 'Plain-word search', text: 'Type “videos over 1 GB older than 6 months” and get the matching files in a moment.' },
      { title: 'Remove from the map', text: 'Right-click any block to reveal it in Finder or move it to the Trash after a check.' },
      { title: 'Live disk activity', text: 'See read and write speed and free space change in real time in the Monitor.' },
    ],
    stepsTitle: 'Find what is using your disk in three steps',
    steps: [
      { title: 'Scan', text: 'Open MacDiskCleaner and scan your startup disk or any folder you choose.' },
      { title: 'Explore', text: 'Look at the biggest blocks in Space Lens or sort the list by size to see where space goes.' },
      { title: 'Free up space', text: 'Move what you don’t need to the Trash. Anything can be put back until you empty it.' },
    ],
    compareTitle: 'MacDiskCleaner vs other disk analyzers',
    compareLead: 'How the apps people compare most often handle disk analysis.',
    rows: [
      { label: 'Price', values: ['Free tier + $12.99 one-time Pro', 'Subscription (from about $39.95/yr)', 'Free', '$9.99 one-time'] },
      { label: 'Visual map of folders', values: [true, true, false, true] },
      { label: 'Delete from the map', values: [true, true, false, true] },
      { label: 'Large & old file finder', values: [true, true, false, 'Manually, via the map'] },
      { label: 'Duplicate file finder', values: [true, true, false, false] },
      { label: 'Junk & cache cleanup', values: [true, true, true, false] },
    ],
    faq: [
      { q: 'How do I see what is taking up space on my Mac?', a: 'Open Apple menu → System Settings → General → Storage for a summary by category. For a folder-by-folder view, use a disk analyzer such as MacDiskCleaner: it maps every folder by size so you can see the biggest ones at once and open them to find the files inside.' },
      { q: 'What is the best disk space analyzer for Mac?', a: 'Pick one that shows real folders and lets you act on them safely. MacDiskCleaner combines a visual map with large-file, duplicate and junk cleanup, free to scan and $12.99 once for unlimited cleanup. DaisyDisk is a well-known map-only analyzer, and CleanMyMac includes a similar map in its subscription.' },
      { q: 'Is there a free disk analyzer for Mac?', a: 'Yes. MacDiskCleaner is free to download and scan with no time limit, and the map, search and large-file list are all free. You can also clean up to 2 GB in total for free.' },
      { q: 'Why is System Data so large on my Mac?', a: 'System Data includes caches, logs, local Time Machine snapshots, iPhone backups and app support files. A disk analyzer shows which of these folders are big. Our guide on clearing System Data explains which parts are safe to remove.' },
      { q: 'Does a disk analyzer delete files by itself?', a: 'No. MacDiskCleaner never removes anything on its own. You choose what to remove, and it goes to the Trash first so you can put it back.' },
      { q: 'Does it work on external drives?', a: 'Yes. You can scan any folder or connected drive that macOS lets the app read. For full results on your home folder, allow Full Disk Access when asked.' },
    ],
    related: [
      { href: '/mac-storage-cleaner', label: 'Mac storage cleaner' },
      { href: '/large-file-finder-mac', label: 'Find large files on a Mac' },
      { href: '/clear-system-data-mac', label: 'How to clear System Data on a Mac' },
      { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Mac running out of storage? How to fix it' },
      { href: '/mac-optimizer', label: 'Mac storage optimizer' },
    ],
    ctaTitle: 'See what is filling your Mac',
    ctaText: 'Download free, scan your disk and see every folder by size — no account needed.',
  },

  es: {
    metaTitle: 'Analizador de disco para Mac: mira qué ocupa espacio | MacDiskCleaner',
    metaDescription:
      'Analizador de disco gratis para Mac: mira qué ocupa espacio en tu Mac en un mapa de carpetas, encuentra archivos grandes y bórralos con seguridad.',
    keywords: [
      'analizador de disco mac',
      'analizador de almacenamiento mac',
      'qué ocupa espacio en mi mac',
      'uso de disco mac',
      'ver espacio en disco mac',
      'mac disk analyzer',
      'analizador de espacio mac gratis',
    ],
    breadcrumb: 'Analizador de disco',
    h1: 'Mira exactamente qué',
    h1Accent: 'ocupa espacio en tu Mac.',
    lead: 'MacDiskCleaner dibuja tu disco como bloques de colores según el espacio que usan. Encuentra las carpetas más grandes en segundos, entra en ellas y elimina lo que no necesitas desde el propio mapa.',
    heroPoints: ['Análisis gratis', 'Mapa visual de carpetas', 'Borra desde el mapa', 'Apple Silicon e Intel'],
    imageAlt: 'Analizador de disco de MacDiskCleaner mostrando el uso del almacenamiento del Mac por categoría',
    whatIsTitle: '¿Qué es un analizador de disco para Mac?',
    whatIsText:
      'Un analizador de disco (o de almacenamiento) revisa tu unidad y muestra cuánto espacio usa cada carpeta y archivo, para que veas de un vistazo qué llena tu Mac. A diferencia de la pantalla Almacenamiento de Ajustes del Sistema, muestra carpetas reales —incluidas cachés ocultas y lo que pesa en «Datos del sistema»—, no solo categorías generales.',
    featuresTitle: 'Todo lo necesario para entender tu almacenamiento',
    featuresLead: 'Desde un resumen de un vistazo hasta el archivo que ocupa 40 GB.',
    features: [
      { title: 'Mapa Space Lens', text: 'Cada carpeta es un bloque del tamaño del espacio que usa. Haz clic para entrar y vuelve con un clic.' },
      { title: 'Almacenamiento por categoría', text: 'Apps, documentos, fotos, archivos de desarrollo, cachés y Datos del sistema, cada uno con su tamaño real.' },
      { title: 'Buscador de archivos grandes', text: 'Archivos de más de 100 MB, 500 MB, 1 GB o 5 GB, ordenados de mayor a menor.' },
      { title: 'Búsqueda con palabras normales', text: 'Escribe «vídeos de más de 1 GB de hace más de 6 meses» y obtén los archivos al momento.' },
      { title: 'Borra desde el mapa', text: 'Haz clic derecho en un bloque para verlo en Finder o enviarlo a la Papelera tras una comprobación.' },
      { title: 'Actividad del disco en directo', text: 'Mira la velocidad de lectura y escritura y el espacio libre en tiempo real en el Monitor.' },
    ],
    stepsTitle: 'Descubre qué usa tu disco en tres pasos',
    steps: [
      { title: 'Analiza', text: 'Abre MacDiskCleaner y analiza tu disco de arranque o la carpeta que elijas.' },
      { title: 'Explora', text: 'Mira los bloques más grandes en Space Lens u ordena la lista por tamaño.' },
      { title: 'Libera espacio', text: 'Envía a la Papelera lo que no necesitas. Puedes recuperarlo hasta que la vacíes.' },
    ],
    compareTitle: 'MacDiskCleaner frente a otros analizadores de disco',
    compareLead: 'Cómo analizan el disco las apps que más se comparan.',
    rows: [
      { label: 'Precio', values: ['Plan gratis + Pro por $12.99 (pago único)', 'Suscripción (desde unos $39.95/año)', 'Gratis', '$9.99 (pago único)'] },
      { label: 'Mapa visual de carpetas', values: [true, true, false, true] },
      { label: 'Borrar desde el mapa', values: [true, true, false, true] },
      { label: 'Archivos grandes y antiguos', values: [true, true, false, 'A mano, con el mapa'] },
      { label: 'Buscador de duplicados', values: [true, true, false, false] },
      { label: 'Limpieza de basura y cachés', values: [true, true, true, false] },
    ],
    faq: [
      { q: '¿Cómo veo qué ocupa espacio en mi Mac?', a: 'Abre menú Apple → Ajustes del Sistema → General → Almacenamiento para ver un resumen por categorías. Para verlo carpeta por carpeta, usa un analizador de disco como MacDiskCleaner: dibuja cada carpeta según su tamaño para que veas las más grandes y entres a ver sus archivos.' },
      { q: '¿Cuál es el mejor analizador de disco para Mac?', a: 'Elige uno que muestre carpetas reales y te deje actuar con seguridad. MacDiskCleaner une un mapa visual con limpieza de archivos grandes, duplicados y basura; el análisis es gratis y la limpieza ilimitada cuesta $12.99 una vez. DaisyDisk es un analizador conocido solo de mapa, y CleanMyMac incluye un mapa parecido en su suscripción.' },
      { q: '¿Hay un analizador de disco gratis para Mac?', a: 'Sí. MacDiskCleaner se descarga y analiza gratis sin límite de tiempo, y el mapa, la búsqueda y la lista de archivos grandes son gratis. También puedes limpiar hasta 2 GB en total sin pagar.' },
      { q: '¿Por qué «Datos del sistema» ocupa tanto?', a: 'Incluye cachés, registros, instantáneas locales de Time Machine, copias de iPhone y archivos de soporte de apps. Un analizador muestra cuáles de esas carpetas son grandes, y nuestra guía para borrar Datos del sistema explica qué se puede quitar.' },
      { q: '¿El analizador borra archivos por su cuenta?', a: 'No. MacDiskCleaner nunca elimina nada solo. Tú eliges qué quitar y va primero a la Papelera, para que puedas recuperarlo.' },
      { q: '¿Funciona con discos externos?', a: 'Sí. Puedes analizar cualquier carpeta o disco conectado que macOS deje leer a la app. Para ver todo tu carpeta de inicio, concede Acceso total al disco cuando te lo pida.' },
    ],
    related: [
      { href: '/mac-storage-cleaner', label: 'Limpiador de almacenamiento para Mac' },
      { href: '/large-file-finder-mac', label: 'Encontrar archivos grandes en el Mac' },
      { href: '/clear-system-data-mac', label: 'Cómo borrar Datos del sistema en el Mac' },
      { href: '/blog/mac-running-out-of-storage-fix-guide', label: '¿Mac sin espacio? Cómo solucionarlo' },
      { href: '/mac-optimizer', label: 'Optimizador de almacenamiento para Mac' },
    ],
    ctaTitle: 'Mira qué llena tu Mac',
    ctaText: 'Descárgalo gratis, analiza tu disco y ve cada carpeta por tamaño, sin crear cuenta.',
  },

  de: {
    metaTitle: 'Speicherplatz-Analyse für den Mac: Was belegt Platz? | MacDiskCleaner',
    metaDescription:
      'Kostenlose Festplatten-Analyse für den Mac: Sieh als Farbkarte, was Speicher belegt, finde große Dateien schnell und entferne sie sicher.',
    keywords: [
      'mac speicherplatz analyse',
      'festplatte analysieren mac',
      'was belegt speicher mac',
      'speicher analysieren mac',
      'mac disk analyzer',
      'speicherbelegung mac',
      'mac speicher analyse tool kostenlos',
    ],
    breadcrumb: 'Speicherplatz-Analyse',
    h1: 'Sieh genau, was',
    h1Accent: 'auf deinem Mac Platz belegt.',
    lead: 'MacDiskCleaner zeigt deine Festplatte als farbige Blöcke, so groß wie der Platz, den sie belegen. Finde die größten Ordner in Sekunden, klick dich hinein und entferne, was du nicht brauchst – direkt aus der Karte.',
    heroPoints: ['Kostenlos scannen', 'Ordner als Karte', 'Direkt aus der Karte löschen', 'Apple Silicon & Intel'],
    imageAlt: 'Speicherplatz-Analyse in MacDiskCleaner mit der Speichernutzung des Mac nach Kategorie',
    whatIsTitle: 'Was ist ein Festplatten-Analyzer für den Mac?',
    whatIsText:
      'Ein Festplatten- oder Speicher-Analyzer durchsucht dein Laufwerk und zeigt, wie viel Platz jeder Ordner und jede Datei belegt – so siehst du auf einen Blick, was deinen Mac füllt. Anders als die Speicher-Ansicht in den Systemeinstellungen zeigt er echte Ordner, auch versteckte Caches und die großen Teile von „Systemdaten“, nicht nur grobe Kategorien.',
    featuresTitle: 'Alles, um deinen Speicher zu verstehen',
    featuresLead: 'Vom Überblick auf einen Blick bis zur einzelnen Datei mit 40 GB.',
    features: [
      { title: 'Space-Lens-Karte', text: 'Jeder Ordner ist ein Block in der Größe seines Speicherbedarfs. Klick hinein, mit einem Klick zurück.' },
      { title: 'Speicher nach Kategorie', text: 'Apps, Dokumente, Fotos, Entwicklerdateien, Caches und Systemdaten – jeweils mit echter Größe.' },
      { title: 'Große Dateien finden', text: 'Dateien über 100 MB, 500 MB, 1 GB oder 5 GB, die größten zuerst.' },
      { title: 'Suche in normalen Worten', text: 'Tippe „Videos über 1 GB älter als 6 Monate“ und erhalte sofort die passenden Dateien.' },
      { title: 'Aus der Karte entfernen', text: 'Rechtsklick auf einen Block, um ihn im Finder zu zeigen oder nach einer Prüfung in den Papierkorb zu legen.' },
      { title: 'Festplatten-Aktivität live', text: 'Lese- und Schreibtempo und freien Platz in Echtzeit im Monitor sehen.' },
    ],
    stepsTitle: 'In drei Schritten sehen, was Platz belegt',
    steps: [
      { title: 'Scannen', text: 'Öffne MacDiskCleaner und scanne dein Startvolume oder einen beliebigen Ordner.' },
      { title: 'Erkunden', text: 'Sieh dir die größten Blöcke in Space Lens an oder sortiere die Liste nach Größe.' },
      { title: 'Platz schaffen', text: 'Lege Unnötiges in den Papierkorb. Bis zum Entleeren lässt sich alles zurücklegen.' },
    ],
    compareTitle: 'MacDiskCleaner im Vergleich mit anderen Analyse-Tools',
    compareLead: 'Wie die am häufigsten verglichenen Apps den Speicher analysieren.',
    rows: [
      { label: 'Preis', values: ['Gratis-Version + Pro für einmalig $12.99', 'Abo (ab ca. $39.95/Jahr)', 'Kostenlos', 'Einmalig $9.99'] },
      { label: 'Ordner als Karte', values: [true, true, false, true] },
      { label: 'Aus der Karte löschen', values: [true, true, false, true] },
      { label: 'Große & alte Dateien finden', values: [true, true, false, 'Manuell über die Karte'] },
      { label: 'Duplikate finden', values: [true, true, false, false] },
      { label: 'Junk & Caches entfernen', values: [true, true, true, false] },
    ],
    faq: [
      { q: 'Wie sehe ich, was auf meinem Mac Speicher belegt?', a: 'Öffne Apple-Menü → Systemeinstellungen → Allgemein → Speicher für eine Übersicht nach Kategorien. Für eine Ansicht Ordner für Ordner nutze einen Analyzer wie MacDiskCleaner: Er zeigt jeden Ordner nach Größe, sodass du die größten sofort siehst und die Dateien darin findest.' },
      { q: 'Was ist der beste Festplatten-Analyzer für den Mac?', a: 'Nimm einen, der echte Ordner zeigt und sicheres Aufräumen erlaubt. MacDiskCleaner kombiniert eine Karte mit dem Aufräumen großer Dateien, Duplikate und Junk – kostenlos scannen, einmalig $12.99 für unbegrenztes Aufräumen. DaisyDisk ist ein bekannter reiner Karten-Analyzer, und CleanMyMac enthält eine ähnliche Karte im Abo.' },
      { q: 'Gibt es einen kostenlosen Festplatten-Analyzer für den Mac?', a: 'Ja. MacDiskCleaner lässt sich ohne Zeitlimit kostenlos laden und scannen; Karte, Suche und die Liste großer Dateien sind gratis. Außerdem kannst du insgesamt bis zu 2 GB kostenlos aufräumen.' },
      { q: 'Warum sind die Systemdaten so groß?', a: 'Dazu gehören Caches, Protokolle, lokale Time-Machine-Snapshots, iPhone-Backups und App-Supportdateien. Ein Analyzer zeigt, welche dieser Ordner groß sind; unser Ratgeber zu Systemdaten erklärt, was sich entfernen lässt.' },
      { q: 'Löscht der Analyzer selbst Dateien?', a: 'Nein. MacDiskCleaner entfernt nie etwas von selbst. Du entscheidest, und alles landet zuerst im Papierkorb, damit du es zurücklegen kannst.' },
      { q: 'Funktioniert es mit externen Laufwerken?', a: 'Ja. Du kannst jeden Ordner und jedes angeschlossene Laufwerk scannen, das macOS die App lesen lässt. Für vollständige Ergebnisse im Benutzerordner erlaube den Festplattenvollzugriff, wenn danach gefragt wird.' },
    ],
    related: [
      { href: '/mac-storage-cleaner', label: 'Mac Speicher-Cleaner' },
      { href: '/large-file-finder-mac', label: 'Große Dateien auf dem Mac finden' },
      { href: '/clear-system-data-mac', label: 'Systemdaten auf dem Mac löschen' },
      { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Mac-Speicher voll? So löst du es' },
      { href: '/mac-optimizer', label: 'Speicher-Optimierer für den Mac' },
    ],
    ctaTitle: 'Sieh, was deinen Mac füllt',
    ctaText: 'Kostenlos laden, Festplatte scannen und jeden Ordner nach Größe sehen – ohne Konto.',
  },

  fr: {
    metaTitle: 'Analyseur d’espace disque Mac : ce qui prend la place | MacDiskCleaner',
    metaDescription:
      'Analyseur de disque gratuit pour Mac : voyez ce qui prend de la place sous forme de carte, trouvez vite les gros fichiers et supprimez-les en sécurité.',
    keywords: [
      'analyseur de disque mac',
      'analyseur espace disque mac',
      'qu’est-ce qui prend de la place sur mon mac',
      'utilisation du disque mac',
      'analyser stockage mac',
      'mac disk analyzer',
      'analyseur stockage mac gratuit',
    ],
    breadcrumb: 'Analyseur de disque',
    h1: 'Voyez exactement ce qui',
    h1Accent: 'prend de la place sur votre Mac.',
    lead: 'MacDiskCleaner affiche votre disque en blocs de couleur proportionnels à l’espace utilisé. Repérez les plus gros dossiers en quelques secondes, entrez dedans et supprimez ce qui ne sert plus, directement depuis la carte.',
    heroPoints: ['Analyse gratuite', 'Carte des dossiers', 'Supprimez depuis la carte', 'Apple Silicon et Intel'],
    imageAlt: 'Analyseur de disque MacDiskCleaner montrant l’utilisation du stockage du Mac par catégorie',
    whatIsTitle: 'Qu’est-ce qu’un analyseur de disque pour Mac ?',
    whatIsText:
      'Un analyseur de disque (ou de stockage) parcourt votre disque et montre l’espace occupé par chaque dossier et fichier, pour voir d’un coup d’œil ce qui remplit votre Mac. Contrairement à l’écran Stockage des Réglages Système, il affiche les vrais dossiers — y compris les caches cachés et les gros éléments des « Données système » — et pas seulement des catégories.',
    featuresTitle: 'Tout pour comprendre votre stockage',
    featuresLead: 'De la vue d’ensemble au fichier unique qui occupe 40 Go.',
    features: [
      { title: 'Carte Space Lens', text: 'Chaque dossier est un bloc à la taille de l’espace qu’il occupe. Cliquez pour entrer, revenez d’un clic.' },
      { title: 'Stockage par catégorie', text: 'Apps, documents, photos, fichiers de développement, caches et Données système, chacun avec sa vraie taille.' },
      { title: 'Recherche de gros fichiers', text: 'Fichiers de plus de 100 Mo, 500 Mo, 1 Go ou 5 Go, du plus gros au plus petit.' },
      { title: 'Recherche en langage courant', text: 'Tapez « vidéos de plus de 1 Go datant de plus de 6 mois » et obtenez les fichiers aussitôt.' },
      { title: 'Supprimer depuis la carte', text: 'Clic droit sur un bloc pour l’afficher dans le Finder ou le placer dans la Corbeille après vérification.' },
      { title: 'Activité du disque en direct', text: 'Vitesse de lecture et d’écriture et espace libre en temps réel dans le Moniteur.' },
    ],
    stepsTitle: 'Trouvez ce qui occupe votre disque en trois étapes',
    steps: [
      { title: 'Analysez', text: 'Ouvrez MacDiskCleaner et analysez votre disque de démarrage ou le dossier de votre choix.' },
      { title: 'Explorez', text: 'Regardez les plus gros blocs dans Space Lens ou triez la liste par taille.' },
      { title: 'Libérez de l’espace', text: 'Placez dans la Corbeille ce qui ne sert plus. Tout peut être remis en place tant qu’elle n’est pas vidée.' },
    ],
    compareTitle: 'MacDiskCleaner face aux autres analyseurs de disque',
    compareLead: 'Comment les apps les plus comparées analysent le disque.',
    rows: [
      { label: 'Prix', values: ['Offre gratuite + Pro à $12.99 (paiement unique)', 'Abonnement (à partir d’environ $39.95/an)', 'Gratuit', '$9.99 (paiement unique)'] },
      { label: 'Carte visuelle des dossiers', values: [true, true, false, true] },
      { label: 'Suppression depuis la carte', values: [true, true, false, true] },
      { label: 'Gros fichiers et fichiers anciens', values: [true, true, false, 'À la main, via la carte'] },
      { label: 'Recherche de doublons', values: [true, true, false, false] },
      { label: 'Nettoyage des fichiers inutiles et caches', values: [true, true, true, false] },
    ],
    faq: [
      { q: 'Comment voir ce qui prend de la place sur mon Mac ?', a: 'Ouvrez menu Pomme → Réglages Système → Général → Stockage pour un résumé par catégorie. Pour une vue dossier par dossier, utilisez un analyseur comme MacDiskCleaner : il affiche chaque dossier selon sa taille pour repérer tout de suite les plus gros et trouver les fichiers qu’ils contiennent.' },
      { q: 'Quel est le meilleur analyseur d’espace disque pour Mac ?', a: 'Choisissez-en un qui montre les vrais dossiers et permet d’agir en sécurité. MacDiskCleaner associe une carte visuelle au nettoyage des gros fichiers, doublons et fichiers inutiles : analyse gratuite, $12.99 une fois pour un nettoyage illimité. DaisyDisk est un analyseur connu centré sur la carte, et CleanMyMac inclut une carte similaire dans son abonnement.' },
      { q: 'Existe-t-il un analyseur de disque gratuit pour Mac ?', a: 'Oui. MacDiskCleaner se télécharge et analyse gratuitement sans limite de durée ; la carte, la recherche et la liste des gros fichiers sont gratuites. Vous pouvez aussi nettoyer jusqu’à 2 Go au total sans payer.' },
      { q: 'Pourquoi les Données système sont-elles si volumineuses ?', a: 'Elles regroupent caches, journaux, instantanés locaux Time Machine, sauvegardes d’iPhone et fichiers de support des apps. Un analyseur montre lesquels de ces dossiers sont gros, et notre guide sur les Données système explique ce qui peut être supprimé.' },
      { q: 'L’analyseur supprime-t-il des fichiers tout seul ?', a: 'Non. MacDiskCleaner ne supprime jamais rien de lui-même. Vous choisissez, et tout passe d’abord par la Corbeille pour pouvoir être remis en place.' },
      { q: 'Fonctionne-t-il avec les disques externes ?', a: 'Oui. Vous pouvez analyser tout dossier ou disque connecté que macOS autorise l’app à lire. Pour des résultats complets dans votre dossier personnel, autorisez l’accès complet au disque lorsqu’il est demandé.' },
    ],
    related: [
      { href: '/mac-storage-cleaner', label: 'Nettoyeur de stockage Mac' },
      { href: '/large-file-finder-mac', label: 'Trouver les gros fichiers sur Mac' },
      { href: '/clear-system-data-mac', label: 'Supprimer les Données système sur Mac' },
      { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Mac à court d’espace ? Les solutions' },
      { href: '/mac-optimizer', label: 'Optimiseur de stockage pour Mac' },
    ],
    ctaTitle: 'Voyez ce qui remplit votre Mac',
    ctaText: 'Téléchargez gratuitement, analysez votre disque et voyez chaque dossier par taille, sans compte.',
  },
  ja: ja.diskAnalyzerCopy,
  it: it.diskAnalyzerCopy,
  'pt-br': ptBr.diskAnalyzerCopy,
  ko: ko.diskAnalyzerCopy,
  'zh-hant': zhHant.diskAnalyzerCopy,
  tr: tr.diskAnalyzerCopy,
  nl: nl.diskAnalyzerCopy,
  ka: kaCopy.diskAnalyzerCopy,
  ca: caCopy.diskAnalyzerCopy,
  ms: msCopy.diskAnalyzerCopy,
  sr: srCopy.diskAnalyzerCopy,
  hr: hrCopy.diskAnalyzerCopy,
  ru: ruCopy.diskAnalyzerCopy,
  ro: roCopy.diskAnalyzerCopy,
  he: heCopy.diskAnalyzerCopy,
  th: thCopy.diskAnalyzerCopy,
  id: idCopy.diskAnalyzerCopy,
  sv: svCopy.diskAnalyzerCopy,
  pl: plCopy.diskAnalyzerCopy,
  ar: arCopy.diskAnalyzerCopy,
  'zh-hans': zhHansCopy.diskAnalyzerCopy,
}
