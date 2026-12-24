import type { Localized } from '@/lib/localized'
import type { ToolCopy } from './types'
import * as ja from '@/content/pages/i18n/ja/large-file-finder'
import * as it from '@/content/pages/i18n/it/large-file-finder'
import * as ptBr from '@/content/pages/i18n/pt-br/large-file-finder'
import * as ko from '@/content/pages/i18n/ko/large-file-finder'
import * as zhHant from '@/content/pages/i18n/zh-hant/large-file-finder'
import * as tr from '@/content/pages/i18n/tr/large-file-finder'
import * as nl from '@/content/pages/i18n/nl/large-file-finder'
import * as kaCopy from '@/content/pages/i18n/ka/large-file-finder'
import * as caCopy from '@/content/pages/i18n/ca/large-file-finder'
import * as msCopy from '@/content/pages/i18n/ms/large-file-finder'
import * as srCopy from '@/content/pages/i18n/sr/large-file-finder'
import * as hrCopy from '@/content/pages/i18n/hr/large-file-finder'
import * as ruCopy from '@/content/pages/i18n/ru/large-file-finder'
import * as roCopy from '@/content/pages/i18n/ro/large-file-finder'
import * as heCopy from '@/content/pages/i18n/he/large-file-finder'
import * as thCopy from '@/content/pages/i18n/th/large-file-finder'
import * as idCopy from '@/content/pages/i18n/id/large-file-finder'
import * as svCopy from '@/content/pages/i18n/sv/large-file-finder'
import * as plCopy from '@/content/pages/i18n/pl/large-file-finder'
import * as arCopy from '@/content/pages/i18n/ar/large-file-finder'
import * as zhHansCopy from '@/content/pages/i18n/zh-hans/large-file-finder'

// Targets "find large files mac", "large file finder mac" and "find big
// files on mac".
export const largeFileFinderCopy: Localized<ToolCopy> = {
  en: {
    metaTitle: 'Large File Finder for Mac — Find Big Files Fast | MacDiskCleaner',
    metaDescription:
      'Find the largest files on your Mac in seconds: filter by 100 MB, 500 MB, 1 GB or 5 GB, spot old files you never open, and move them to the Trash safely.',
    keywords: [
      'large file finder mac',
      'find large files mac',
      'find big files on mac',
      'largest files on mac',
      'search files by size mac',
      'delete large files mac',
      'old files mac',
    ],
    breadcrumb: 'Large File Finder',
    h1: 'Find the biggest files',
    h1Accent: 'hiding on your Mac.',
    lead: 'Old videos, disk images, archives and forgotten downloads are usually what fills a Mac. MacDiskCleaner lists every large file by size, and the files you haven’t opened in months, so you can clear gigabytes in a few clicks.',
    heroPoints: ['Free to scan', 'Size filters up to 5 GB', 'Old-file finder', 'Trash-first removal'],
    imageAlt: 'MacDiskCleaner large file finder listing the biggest files on a Mac by size',
    whatIsTitle: 'What is a large file finder?',
    whatIsText:
      'A large file finder scans your Mac and lists the files over a size you choose, biggest first, with their location. Since a handful of big files often takes more space than thousands of small ones, it is the fastest way to free up storage.',
    featuresTitle: 'Big files, found in seconds',
    featuresLead: 'See the files worth removing first.',
    features: [
      { title: 'Size filters', text: 'Show files over 100 MB, 500 MB, 1 GB or 5 GB, biggest first.' },
      { title: 'Old files', text: 'Files you haven’t opened in a long time, from 30 days to 1 year — your choice.' },
      { title: 'Plain-word search', text: 'Type “movies over 2 GB” or “zip files older than a year” and get the list right away.' },
      { title: 'Space Lens map', text: 'See where big files sit inside your folders as a color map sized by space used.' },
      { title: 'Open or reveal', text: 'Open a file or show it in Finder before you decide to remove it.' },
      { title: 'Trash first', text: 'Removed files go to the Trash, so anything can be put back until you empty it.' },
    ],
    stepsTitle: 'Find and remove large files in three steps',
    steps: [
      { title: 'Scan', text: 'Scan your home folder or a folder you choose.' },
      { title: 'Filter', text: 'Pick a size and see the biggest files first, or switch to Old Files.' },
      { title: 'Remove', text: 'Move what you don’t need to the Trash and get the space back.' },
    ],
    compareTitle: 'MacDiskCleaner vs other ways to find large files',
    compareLead: 'How the apps people compare most often find big files.',
    rows: [
      { label: 'Price', values: ['Free tier + $12.99 one-time Pro', 'Subscription (from about $39.95/yr)', 'Free', '$9.99 one-time'] },
      { label: 'Large & old file finder', values: [true, true, false, 'Manually, via the map'] },
      { label: 'Visual map of folders', values: [true, true, false, true] },
      { label: 'Duplicate file finder', values: [true, true, false, false] },
      { label: 'Junk & cache cleanup', values: [true, true, true, false] },
      { label: 'Free option', values: ['Full scan + 2 GB cleanup, no time limit', '7-day trial', 'Completely free', 'Trial scans but can’t delete'] },
    ],
    faq: [
      { q: 'How do I find large files on my Mac?', a: 'In Finder press ⌘F, choose Kind → Other → File Size and set “is greater than” 1 GB. In System Settings → General → Storage → Documents you can also see large files. MacDiskCleaner lists every large file across your Mac in one place, biggest first.' },
      { q: 'What large files are safe to delete?', a: 'Old installers (.dmg, .pkg), archives you already extracted, downloaded videos you have watched and old iPhone backups are usually safe. Avoid files inside system folders and app bundles — MacDiskCleaner blocks those for you.' },
      { q: 'Is the large file finder free?', a: 'Yes, finding them is. Scanning and listing large and old files is free with no time limit. Moving large files to the Trash from the list is part of Pro ($12.99 one-time); old files count toward the free 2 GB cleanup.' },
      { q: 'Can I undo deleting a large file?', a: 'Yes. MacDiskCleaner moves files to the Trash. Use Put Back in the Recently Deleted screen or in the Finder Trash until you empty it.' },
      { q: 'Why don’t I see some folders?', a: 'macOS protects some folders until you allow Full Disk Access. Grant it in System Settings → Privacy & Security → Full Disk Access to include Desktop, Documents and Downloads.' },
    ],
    related: [
      { href: '/blog/find-delete-large-files-mac', label: 'How to find and delete large files on a Mac' },
      { href: '/disk-space-analyzer-mac', label: 'Mac disk space analyzer' },
      { href: '/duplicate-file-finder-mac', label: 'Duplicate file finder for Mac' },
      { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Mac running out of storage? How to fix it' },
    ],
    ctaTitle: 'Find your biggest files',
    ctaText: 'Download free and see the largest files on your Mac in seconds.',
  },

  es: {
    metaTitle: 'Buscador de archivos grandes para Mac | MacDiskCleaner',
    metaDescription:
      'Encuentra los archivos más grandes del Mac en segundos: filtra por 100 MB, 500 MB, 1 GB o 5 GB, localiza los que nunca abres y envíalos a la Papelera con seguridad.',
    keywords: [
      'buscar archivos grandes mac',
      'archivos grandes mac',
      'encontrar archivos pesados mac',
      'archivos más grandes mac',
      'borrar archivos grandes mac',
      'large file finder mac',
    ],
    breadcrumb: 'Archivos grandes',
    h1: 'Encuentra los archivos más grandes',
    h1Accent: 'escondidos en tu Mac.',
    lead: 'Vídeos antiguos, imágenes de disco, comprimidos y descargas olvidadas suelen ser lo que llena un Mac. MacDiskCleaner lista cada archivo grande por tamaño, y los que no abres desde hace meses, para liberar gigas en unos clics.',
    heroPoints: ['Análisis gratis', 'Filtros hasta 5 GB', 'Archivos antiguos', 'Todo va a la Papelera'],
    imageAlt: 'Buscador de archivos grandes de MacDiskCleaner con los archivos más pesados del Mac por tamaño',
    whatIsTitle: '¿Qué es un buscador de archivos grandes?',
    whatIsText:
      'Un buscador de archivos grandes revisa tu Mac y lista los archivos que superan el tamaño que elijas, de mayor a menor y con su ubicación. Como unos pocos archivos grandes suelen ocupar más que miles de pequeños, es la forma más rápida de liberar espacio.',
    featuresTitle: 'Archivos grandes, en segundos',
    featuresLead: 'Mira primero los archivos que merece la pena quitar.',
    features: [
      { title: 'Filtros de tamaño', text: 'Muestra archivos de más de 100 MB, 500 MB, 1 GB o 5 GB, de mayor a menor.' },
      { title: 'Archivos antiguos', text: 'Archivos que no abres hace tiempo, de 30 días a 1 año, como prefieras.' },
      { title: 'Búsqueda con palabras normales', text: 'Escribe «películas de más de 2 GB» o «zip de hace más de un año» y obtén la lista al momento.' },
      { title: 'Mapa Space Lens', text: 'Mira dónde están los archivos grandes dentro de tus carpetas en un mapa de colores.' },
      { title: 'Abre o localiza', text: 'Abre un archivo o muéstralo en Finder antes de decidir si lo quitas.' },
      { title: 'Primero a la Papelera', text: 'Los archivos quitados van a la Papelera y se pueden recuperar hasta vaciarla.' },
    ],
    stepsTitle: 'Encuentra y quita archivos grandes en tres pasos',
    steps: [
      { title: 'Analiza', text: 'Analiza tu carpeta de inicio o la carpeta que elijas.' },
      { title: 'Filtra', text: 'Elige un tamaño y mira primero los más grandes, o pasa a Archivos antiguos.' },
      { title: 'Quita', text: 'Envía a la Papelera lo que no necesitas y recupera el espacio.' },
    ],
    compareTitle: 'MacDiskCleaner frente a otras formas de buscar archivos grandes',
    compareLead: 'Cómo encuentran los archivos grandes las apps que más se comparan.',
    rows: [
      { label: 'Precio', values: ['Plan gratis + Pro por $12.99 (pago único)', 'Suscripción (desde unos $39.95/año)', 'Gratis', '$9.99 (pago único)'] },
      { label: 'Archivos grandes y antiguos', values: [true, true, false, 'A mano, con el mapa'] },
      { label: 'Mapa visual de carpetas', values: [true, true, false, true] },
      { label: 'Buscador de duplicados', values: [true, true, false, false] },
      { label: 'Limpieza de basura y cachés', values: [true, true, true, false] },
      { label: 'Opción gratuita', values: ['Análisis completo + 2 GB de limpieza, sin límite de tiempo', 'Prueba de 7 días', 'Totalmente gratis', 'La prueba analiza pero no borra'] },
    ],
    faq: [
      { q: '¿Cómo encuentro archivos grandes en el Mac?', a: 'En Finder pulsa ⌘F, elige Tipo → Otro → Tamaño del archivo y pon «es mayor que» 1 GB. En Ajustes del Sistema → General → Almacenamiento → Documentos también ves archivos grandes. MacDiskCleaner los lista todos en un solo lugar, de mayor a menor.' },
      { q: '¿Qué archivos grandes se pueden borrar?', a: 'Normalmente instaladores antiguos (.dmg, .pkg), comprimidos ya extraídos, vídeos descargados que ya viste y copias antiguas del iPhone. Evita archivos dentro de carpetas del sistema y de apps; MacDiskCleaner los bloquea por ti.' },
      { q: '¿El buscador de archivos grandes es gratis?', a: 'Sí, encontrarlos lo es. Analizar y listar archivos grandes y antiguos es gratis y sin límite de tiempo. Mover archivos grandes a la Papelera desde la lista forma parte de Pro ($12.99, pago único); los archivos antiguos cuentan para los 2 GB de limpieza gratis.' },
      { q: '¿Puedo deshacer el borrado de un archivo grande?', a: 'Sí. MacDiskCleaner envía los archivos a la Papelera. Usa Devolver en la pantalla Eliminados recientemente o en la Papelera de Finder hasta vaciarla.' },
      { q: '¿Por qué no veo algunas carpetas?', a: 'macOS protege algunas carpetas hasta que concedes Acceso total al disco. Actívalo en Ajustes del Sistema → Privacidad y seguridad → Acceso total al disco para incluir Escritorio, Documentos y Descargas.' },
    ],
    related: [
      { href: '/blog/find-delete-large-files-mac', label: 'Cómo encontrar y borrar archivos grandes en el Mac' },
      { href: '/disk-space-analyzer-mac', label: 'Analizador de disco para Mac' },
      { href: '/duplicate-file-finder-mac', label: 'Buscador de duplicados para Mac' },
      { href: '/blog/mac-running-out-of-storage-fix-guide', label: '¿Mac sin espacio? Cómo solucionarlo' },
    ],
    ctaTitle: 'Encuentra tus archivos más grandes',
    ctaText: 'Descárgalo gratis y mira en segundos los archivos más pesados de tu Mac.',
  },

  de: {
    metaTitle: 'Große Dateien auf dem Mac finden | MacDiskCleaner',
    metaDescription:
      'Die größten Dateien auf dem Mac in Sekunden finden: nach 100 MB, 500 MB, 1 GB oder 5 GB filtern, lange ungenutzte Dateien erkennen und sicher wegräumen.',
    keywords: [
      'große dateien finden mac',
      'große dateien mac',
      'größte dateien mac',
      'dateien nach größe suchen mac',
      'große dateien löschen mac',
      'large file finder mac',
    ],
    breadcrumb: 'Große Dateien finden',
    h1: 'Finde die größten Dateien,',
    h1Accent: 'die sich auf deinem Mac verstecken.',
    lead: 'Alte Videos, Disk-Images, Archive und vergessene Downloads füllen meist den Mac. MacDiskCleaner listet jede große Datei nach Größe – und die, die du seit Monaten nicht geöffnet hast –, damit du mit wenigen Klicks Gigabytes freibekommst.',
    heroPoints: ['Kostenlos scannen', 'Filter bis 5 GB', 'Alte Dateien finden', 'Erst in den Papierkorb'],
    imageAlt: 'Suche nach großen Dateien in MacDiskCleaner mit den größten Dateien des Mac nach Größe',
    whatIsTitle: 'Was ist eine Suche nach großen Dateien?',
    whatIsText:
      'Sie durchsucht deinen Mac und listet alle Dateien über einer gewählten Größe, die größten zuerst, mit ihrem Ort. Weil wenige große Dateien oft mehr Platz belegen als Tausende kleine, ist das der schnellste Weg zu mehr Speicher.',
    featuresTitle: 'Große Dateien in Sekunden gefunden',
    featuresLead: 'Sieh zuerst die Dateien, bei denen sich das Entfernen lohnt.',
    features: [
      { title: 'Größenfilter', text: 'Dateien über 100 MB, 500 MB, 1 GB oder 5 GB, die größten zuerst.' },
      { title: 'Alte Dateien', text: 'Dateien, die du lange nicht geöffnet hast – von 30 Tagen bis 1 Jahr, wie du willst.' },
      { title: 'Suche in normalen Worten', text: 'Tippe „Filme über 2 GB“ oder „ZIP-Dateien älter als ein Jahr“ und erhalte sofort die Liste.' },
      { title: 'Space-Lens-Karte', text: 'Sieh als Farbkarte, wo große Dateien in deinen Ordnern liegen.' },
      { title: 'Öffnen & im Finder zeigen', text: 'Öffne eine Datei oder zeige sie im Finder, bevor du sie entfernst.' },
      { title: 'Erst in den Papierkorb', text: 'Entfernte Dateien landen im Papierkorb und lassen sich bis zum Entleeren zurücklegen.' },
    ],
    stepsTitle: 'Große Dateien in drei Schritten finden und entfernen',
    steps: [
      { title: 'Scannen', text: 'Scanne deinen Benutzerordner oder einen Ordner deiner Wahl.' },
      { title: 'Filtern', text: 'Wähle eine Größe und sieh die größten zuerst – oder wechsle zu „Alte Dateien“.' },
      { title: 'Entfernen', text: 'Lege Unnötiges in den Papierkorb und hol dir den Platz zurück.' },
    ],
    compareTitle: 'MacDiskCleaner im Vergleich: große Dateien finden',
    compareLead: 'Wie die am häufigsten verglichenen Apps große Dateien finden.',
    rows: [
      { label: 'Preis', values: ['Gratis-Version + Pro für einmalig $12.99', 'Abo (ab ca. $39.95/Jahr)', 'Kostenlos', 'Einmalig $9.99'] },
      { label: 'Große & alte Dateien finden', values: [true, true, false, 'Manuell über die Karte'] },
      { label: 'Ordner als Karte', values: [true, true, false, true] },
      { label: 'Duplikate finden', values: [true, true, false, false] },
      { label: 'Junk & Caches entfernen', values: [true, true, true, false] },
      { label: 'Kostenlose Option', values: ['Kompletter Scan + 2 GB Aufräumen, ohne Zeitlimit', '7 Tage Test', 'Komplett kostenlos', 'Testversion scannt, löscht aber nicht'] },
    ],
    faq: [
      { q: 'Wie finde ich große Dateien auf dem Mac?', a: 'Drücke im Finder ⌘F, wähle Art → Andere → Dateigröße und stelle „ist größer als“ 1 GB ein. Auch unter Systemeinstellungen → Allgemein → Speicher → Dokumente siehst du große Dateien. MacDiskCleaner listet alle großen Dateien des Mac an einem Ort, die größten zuerst.' },
      { q: 'Welche großen Dateien kann ich gefahrlos löschen?', a: 'Meist alte Installer (.dmg, .pkg), bereits entpackte Archive, gesehene heruntergeladene Videos und alte iPhone-Backups. Finger weg von Dateien in System- und App-Ordnern – MacDiskCleaner sperrt diese für dich.' },
      { q: 'Ist die Suche nach großen Dateien kostenlos?', a: 'Ja, das Finden schon. Scannen und Auflisten großer und alter Dateien ist ohne Zeitlimit kostenlos. Große Dateien aus der Liste in den Papierkorb zu legen gehört zu Pro (einmalig $12.99); alte Dateien zählen zu den kostenlosen 2 GB.' },
      { q: 'Kann ich das Löschen rückgängig machen?', a: 'Ja. MacDiskCleaner legt Dateien in den Papierkorb. Nutze „Zurücklegen“ unter „Zuletzt gelöscht“ oder im Finder-Papierkorb, bis du ihn leerst.' },
      { q: 'Warum sehe ich manche Ordner nicht?', a: 'macOS schützt manche Ordner, bis du den Festplattenvollzugriff erlaubst. Aktiviere ihn unter Systemeinstellungen → Datenschutz & Sicherheit → Festplattenvollzugriff, um Schreibtisch, Dokumente und Downloads einzubeziehen.' },
    ],
    related: [
      { href: '/blog/find-delete-large-files-mac', label: 'Große Dateien auf dem Mac finden und löschen' },
      { href: '/disk-space-analyzer-mac', label: 'Speicherplatz-Analyse für den Mac' },
      { href: '/duplicate-file-finder-mac', label: 'Duplikate auf dem Mac finden' },
      { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Mac-Speicher voll? So löst du es' },
    ],
    ctaTitle: 'Finde deine größten Dateien',
    ctaText: 'Kostenlos laden und die größten Dateien deines Mac in Sekunden sehen.',
  },

  fr: {
    metaTitle: 'Trouver les gros fichiers sur Mac | MacDiskCleaner',
    metaDescription:
      'Trouvez les plus gros fichiers de votre Mac en quelques secondes : filtrez par 100 Mo, 500 Mo, 1 Go ou 5 Go, repérez les fichiers oubliés et rangez-les.',
    keywords: [
      'trouver gros fichiers mac',
      'gros fichiers mac',
      'fichiers les plus volumineux mac',
      'rechercher fichiers par taille mac',
      'supprimer gros fichiers mac',
      'large file finder mac',
    ],
    breadcrumb: 'Gros fichiers',
    h1: 'Trouvez les plus gros fichiers',
    h1Accent: 'cachés sur votre Mac.',
    lead: 'Vieilles vidéos, images disque, archives et téléchargements oubliés remplissent souvent un Mac. MacDiskCleaner liste chaque gros fichier par taille, ainsi que ceux que vous n’avez pas ouverts depuis des mois, pour libérer des gigaoctets en quelques clics.',
    heroPoints: ['Analyse gratuite', 'Filtres jusqu’à 5 Go', 'Fichiers anciens', 'Passage par la Corbeille'],
    imageAlt: 'Recherche de gros fichiers MacDiskCleaner listant les plus gros fichiers du Mac par taille',
    whatIsTitle: 'Qu’est-ce qu’un outil de recherche de gros fichiers ?',
    whatIsText:
      'Il analyse votre Mac et liste les fichiers au-delà de la taille choisie, du plus gros au plus petit, avec leur emplacement. Comme quelques gros fichiers occupent souvent plus que des milliers de petits, c’est la façon la plus rapide de libérer de l’espace.',
    featuresTitle: 'Les gros fichiers, trouvés en quelques secondes',
    featuresLead: 'Voyez d’abord les fichiers qui valent la peine d’être supprimés.',
    features: [
      { title: 'Filtres de taille', text: 'Fichiers de plus de 100 Mo, 500 Mo, 1 Go ou 5 Go, du plus gros au plus petit.' },
      { title: 'Fichiers anciens', text: 'Fichiers non ouverts depuis longtemps, de 30 jours à 1 an, au choix.' },
      { title: 'Recherche en langage courant', text: 'Tapez « films de plus de 2 Go » ou « zip de plus d’un an » et obtenez la liste aussitôt.' },
      { title: 'Carte Space Lens', text: 'Voyez sur une carte en couleurs où se trouvent les gros fichiers dans vos dossiers.' },
      { title: 'Ouvrir ou afficher', text: 'Ouvrez un fichier ou affichez-le dans le Finder avant de le supprimer.' },
      { title: 'D’abord la Corbeille', text: 'Les fichiers supprimés vont à la Corbeille et peuvent être remis en place tant qu’elle n’est pas vidée.' },
    ],
    stepsTitle: 'Trouvez et supprimez les gros fichiers en trois étapes',
    steps: [
      { title: 'Analysez', text: 'Analysez votre dossier personnel ou le dossier de votre choix.' },
      { title: 'Filtrez', text: 'Choisissez une taille et voyez les plus gros d’abord, ou passez aux Fichiers anciens.' },
      { title: 'Supprimez', text: 'Placez dans la Corbeille ce qui ne sert plus et récupérez l’espace.' },
    ],
    compareTitle: 'MacDiskCleaner face aux autres façons de trouver les gros fichiers',
    compareLead: 'Comment les apps les plus comparées trouvent les gros fichiers.',
    rows: [
      { label: 'Prix', values: ['Offre gratuite + Pro à $12.99 (paiement unique)', 'Abonnement (à partir d’environ $39.95/an)', 'Gratuit', '$9.99 (paiement unique)'] },
      { label: 'Gros fichiers et fichiers anciens', values: [true, true, false, 'À la main, via la carte'] },
      { label: 'Carte visuelle des dossiers', values: [true, true, false, true] },
      { label: 'Recherche de doublons', values: [true, true, false, false] },
      { label: 'Nettoyage des fichiers inutiles et caches', values: [true, true, true, false] },
      { label: 'Option gratuite', values: ['Analyse complète + 2 Go de nettoyage, sans limite de durée', 'Essai de 7 jours', 'Entièrement gratuit', 'L’essai analyse mais ne supprime pas'] },
    ],
    faq: [
      { q: 'Comment trouver les gros fichiers sur mon Mac ?', a: 'Dans le Finder, appuyez sur ⌘F, choisissez Type → Autre → Taille du fichier et réglez « est supérieure à » 1 Go. Réglages Système → Général → Stockage → Documents montre aussi les gros fichiers. MacDiskCleaner les liste tous au même endroit, du plus gros au plus petit.' },
      { q: 'Quels gros fichiers peut-on supprimer sans risque ?', a: 'En général les anciens installeurs (.dmg, .pkg), les archives déjà extraites, les vidéos téléchargées déjà vues et les vieilles sauvegardes d’iPhone. Évitez les fichiers des dossiers système et des apps — MacDiskCleaner les bloque pour vous.' },
      { q: 'La recherche de gros fichiers est-elle gratuite ?', a: 'Oui, pour les trouver. Analyser et lister les fichiers volumineux et anciens est gratuit et sans limite de durée. Mettre les gros fichiers à la Corbeille depuis la liste fait partie de Pro ($12.99 une fois) ; les fichiers anciens comptent dans les 2 Go de nettoyage gratuit.' },
      { q: 'Puis-je annuler la suppression d’un gros fichier ?', a: 'Oui. MacDiskCleaner place les fichiers dans la Corbeille. Utilisez Remettre dans l’écran Supprimés récemment ou dans la Corbeille du Finder tant qu’elle n’est pas vidée.' },
      { q: 'Pourquoi certains dossiers n’apparaissent-ils pas ?', a: 'macOS protège certains dossiers tant que l’accès complet au disque n’est pas autorisé. Activez-le dans Réglages Système → Confidentialité et sécurité → Accès complet au disque pour inclure Bureau, Documents et Téléchargements.' },
    ],
    related: [
      { href: '/blog/find-delete-large-files-mac', label: 'Trouver et supprimer les gros fichiers sur Mac' },
      { href: '/disk-space-analyzer-mac', label: 'Analyseur d’espace disque pour Mac' },
      { href: '/duplicate-file-finder-mac', label: 'Recherche de doublons sur Mac' },
      { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Mac à court d’espace ? Les solutions' },
    ],
    ctaTitle: 'Trouvez vos plus gros fichiers',
    ctaText: 'Téléchargez gratuitement et voyez en quelques secondes les plus gros fichiers de votre Mac.',
  },
  ja: ja.largeFileFinderCopy,
  it: it.largeFileFinderCopy,
  'pt-br': ptBr.largeFileFinderCopy,
  ko: ko.largeFileFinderCopy,
  'zh-hant': zhHant.largeFileFinderCopy,
  tr: tr.largeFileFinderCopy,
  nl: nl.largeFileFinderCopy,
  ka: kaCopy.largeFileFinderCopy,
  ca: caCopy.largeFileFinderCopy,
  ms: msCopy.largeFileFinderCopy,
  sr: srCopy.largeFileFinderCopy,
  hr: hrCopy.largeFileFinderCopy,
  ru: ruCopy.largeFileFinderCopy,
  ro: roCopy.largeFileFinderCopy,
  he: heCopy.largeFileFinderCopy,
  th: thCopy.largeFileFinderCopy,
  id: idCopy.largeFileFinderCopy,
  sv: svCopy.largeFileFinderCopy,
  pl: plCopy.largeFileFinderCopy,
  ar: arCopy.largeFileFinderCopy,
  'zh-hans': zhHansCopy.largeFileFinderCopy,
}
