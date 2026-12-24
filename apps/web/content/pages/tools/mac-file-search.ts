import type { Localized } from '@/lib/localized'
import type { ToolCopy } from './types'
import * as ja from '@/content/pages/i18n/ja/mac-file-search'
import * as it from '@/content/pages/i18n/it/mac-file-search'
import * as ptBr from '@/content/pages/i18n/pt-br/mac-file-search'
import * as ko from '@/content/pages/i18n/ko/mac-file-search'
import * as zhHant from '@/content/pages/i18n/zh-hant/mac-file-search'
import * as tr from '@/content/pages/i18n/tr/mac-file-search'
import * as nl from '@/content/pages/i18n/nl/mac-file-search'
import * as kaCopy from '@/content/pages/i18n/ka/mac-file-search'
import * as caCopy from '@/content/pages/i18n/ca/mac-file-search'
import * as msCopy from '@/content/pages/i18n/ms/mac-file-search'
import * as srCopy from '@/content/pages/i18n/sr/mac-file-search'
import * as hrCopy from '@/content/pages/i18n/hr/mac-file-search'
import * as ruCopy from '@/content/pages/i18n/ru/mac-file-search'
import * as roCopy from '@/content/pages/i18n/ro/mac-file-search'
import * as heCopy from '@/content/pages/i18n/he/mac-file-search'
import * as thCopy from '@/content/pages/i18n/th/mac-file-search'
import * as idCopy from '@/content/pages/i18n/id/mac-file-search'
import * as svCopy from '@/content/pages/i18n/sv/mac-file-search'
import * as plCopy from '@/content/pages/i18n/pl/mac-file-search'
import * as arCopy from '@/content/pages/i18n/ar/mac-file-search'
import * as zhHansCopy from '@/content/pages/i18n/zh-hans/mac-file-search'

// Targets "mac file search", "find files on mac", "search files by size mac",
// "find lost files mac" and "spotlight alternative" searches. Describes the
// app's Search screen as it ships: plain-word queries over Spotlight's index
// (names, tags, comments, download source, text inside documents), one-click
// kind filters, Home/This Mac scope, sort, quick-access cards, Reveal in
// Finder and Move to Trash.
export const macFileSearchCopy: Localized<ToolCopy> = {
  en: {
    metaTitle: 'Mac File Search — Find Any File in Plain Words (Free) | MacDiskCleaner',
    metaDescription:
      'Find any file on your Mac by describing it: “videos over 1 GB older than 6 months”, “pdfs from gmail”. Searches names, tags, sources and text inside files. Free.',
    keywords: ['find pdf files mac', 'find zip files mac', 'find downloaded files mac', 
      'mac file search',
      'find files on mac',
      'search files mac',
      'find lost files mac',
      'search files by size mac',
      'spotlight alternative mac',
      'find large files mac search',
      'mac search app free',
    ],
    breadcrumb: 'Mac File Search',
    h1: 'Find any file on your Mac',
    h1Accent: 'by describing it.',
    lead: 'Type what you remember — the kind of file, how big, how old, a word inside it or where it came from — and MacDiskCleaner finds it in seconds. Reveal it in Finder or move it to the Trash right from the results.',
    heroPoints: ['Free', 'Plain-word search', 'Searches inside documents', 'Apple silicon & Intel'],
    imageAlt: 'MacDiskCleaner Search screen with a plain-word search box, kind filters and quick-access cards',
    whatIsTitle: 'What makes it different from Spotlight?',
    whatIsText:
      'Spotlight is great when you know a file’s name. When you only remember something about it, you end up building Finder rules by hand. MacDiskCleaner turns everyday phrases into those rules for you — size, age, kind, source — and adds one-click filters and shortcuts for the files people look for most: big videos, old installers, archives, screenshots and forgotten files.',
    featuresTitle: 'Search the way you think',
    featuresLead: 'Describe the file, narrow it down, act on it.',
    features: [
      { title: 'Plain-word queries', text: '“zips bigger than 500 MB”, “dmgs older than a month”, “files over 1 GB not changed in 2 years” — just type it.' },
      { title: 'Looks inside files', text: 'Finds a word inside PDFs and documents, plus Finder tags, comments and the website or app a download came from.' },
      { title: 'One-click filters', text: 'Files, Folders, Documents, Images, Videos, Audio, Archives, Applications and Installers.' },
      { title: 'Quick access', text: 'Video files over 1 GB, old installers, archives, large images, every screenshot and forgotten files.' },
      { title: 'Sort and scope', text: 'Search your Home folder or the whole Mac, sorted by largest, newest, oldest or name.' },
      { title: 'Act on results', text: 'Reveal in Finder or Move to Trash, one file or many. Everything goes to the Trash first and can be put back.' },
      { title: 'Works in 25 languages', text: 'Type in your own language: “PDFs von Gmail”, “captures d’écran de l’année dernière” or “gmailからのpdf” work too. Screen recordings are found by their macOS name in every language.' },
    ],
    stepsTitle: 'Find a lost file in three steps',
    steps: [
      { title: 'Describe it', text: 'Type what you remember, or pick a quick-access card.' },
      { title: 'Narrow it', text: 'Click a kind filter, switch between Home and This Mac, sort by size or date.' },
      { title: 'Use it', text: 'Open it in Finder, or select the ones you don’t need and move them to the Trash.' },
    ],
    compareTitle: 'Finding files: MacDiskCleaner vs other Mac apps',
    compareLead: 'What each app helps you find, at a glance.',
    rows: [
      { label: 'Price', values: ['Free tier + $12.99 one-time Pro', 'Subscription (from about $39.95/yr)', 'Free', '$9.99 one-time'] },
      { label: 'Large & old file finder', values: [true, true, false, 'Manually, via the map'] },
      { label: 'Visual map of folders', values: [true, true, false, true] },
      { label: 'Duplicate file finder', values: [true, true, false, false] },
      { label: 'No subscription', values: [true, false, true, true] },
    ],
    faq: [
      { q: 'How do I search for a file on my Mac?', a: 'Press ⌘ Space for Spotlight and type part of the name. For anything you can’t name, open Search in MacDiskCleaner and describe it, for example “pdfs from gmail” or “videos over 1 GB”.' },
      { q: 'Can it find text inside documents?', a: 'Yes. Search uses your Mac’s Spotlight index, which includes the text inside PDFs, Pages, Word and other documents, plus Finder tags and comments.' },
      { q: 'Why doesn’t a file show up?', a: 'Spotlight skips hidden folders and parts of Library, and needs Full Disk Access to include Desktop, Documents and Downloads. Space Lens in MacDiskCleaner reads the disk directly and shows those folders too.' },
      { q: 'Is the search free?', a: 'Yes, Search is free. Moving results to the Trash counts toward the 2 GB free cleanup; Pro ($12.99 once) removes the limit.' },
      { q: 'Does it upload my files anywhere?', a: 'No. Search runs on your Mac only. MacDiskCleaner never uploads file names, paths or contents.' },
      { q: 'Can I search in languages other than English?', a: 'Yes. Search understands sizes, ages, kinds and sources in all 25 languages of the app, for example “vídeos de más de 1 GB”, “PDFs von Gmail” or “zip de plus de 500 Mo”.' },
      { q: 'Can it find files I downloaded from Gmail or WhatsApp?', a: 'Yes. macOS remembers where every download came from, and Search uses it: type “pdfs from gmail”, “from whatsapp” or “zips from github”, even if you moved or renamed the file.' },
    ],
    related: [
      { href: '/blog/find-pdf-files-mac', label: 'Find PDF files on a Mac' },
      { href: '/blog/find-zip-files-mac', label: 'Find ZIP, RAR and 7z files' },
      { href: '/blog/find-word-excel-files-mac', label: 'Find Word, Excel and PowerPoint files' },
      { href: '/blog/search-text-inside-files-mac', label: 'Search text inside files' },
      { href: '/blog/find-downloaded-files-mac', label: 'Find downloads by source (Gmail, WhatsApp)' },
      { href: '/blog/find-screenshots-mac', label: 'Find every screenshot' },
      { href: '/blog/find-files-on-mac', label: 'How to find any file on a Mac' },
      { href: '/large-file-finder-mac', label: 'Large file finder for Mac' },
    ],
    ctaTitle: 'Stop digging through folders',
    ctaText: 'Download free, open Search and type what you remember. No account needed.',
  },

  es: {
    metaTitle: 'Buscar archivos en Mac con palabras normales (gratis) | MacDiskCleaner',
    metaDescription:
      'Encuentra cualquier archivo en tu Mac describiéndolo: «vídeos de más de 1 GB», «pdfs descargados de gmail». Busca en nombres, etiquetas, origen y texto. Gratis.',
    keywords: ['buscar pdf mac', 'encontrar archivos zip mac', 'encontrar archivos descargados mac', 'buscar archivos mac', 'encontrar archivos en mac', 'búsqueda de archivos mac', 'encontrar archivos perdidos mac', 'buscar archivos por tamaño mac', 'alternativa a spotlight mac'],
    breadcrumb: 'Buscar archivos en Mac',
    h1: 'Encuentra cualquier archivo en tu Mac',
    h1Accent: 'describiéndolo.',
    lead: 'Escribe lo que recuerdes —el tipo, el tamaño, la antigüedad, una palabra de su contenido o de dónde vino— y MacDiskCleaner lo encuentra en segundos. Muéstralo en el Finder o muévelo a la Papelera desde los resultados.',
    heroPoints: ['Gratis', 'Búsqueda en palabras normales', 'Busca dentro de documentos', 'Apple silicon e Intel'],
    imageAlt: 'Pantalla Buscar de MacDiskCleaner con búsqueda en palabras normales, filtros y acceso rápido',
    whatIsTitle: '¿En qué se diferencia de Spotlight?',
    whatIsText:
      'Spotlight es ideal si sabes el nombre. Si solo recuerdas algo del archivo, acabas creando reglas del Finder a mano. MacDiskCleaner convierte frases normales en esas reglas —tamaño, antigüedad, tipo, origen— y añade filtros de un clic y accesos rápidos para lo que más se busca: vídeos grandes, instaladores antiguos, archivos comprimidos, capturas y archivos olvidados.',
    featuresTitle: 'Busca como piensas',
    featuresLead: 'Describe el archivo, acota y actúa.',
    features: [
      { title: 'Consultas en palabras normales', text: '«zips de más de 500 MB», «dmgs de hace más de un mes»: solo escríbelo.' },
      { title: 'Mira dentro de los archivos', text: 'Encuentra palabras dentro de PDF y documentos, además de etiquetas, comentarios y la web o app de origen de una descarga.' },
      { title: 'Filtros de un clic', text: 'Archivos, Carpetas, Documentos, Imágenes, Vídeos, Audio, Archivos comprimidos, Aplicaciones e Instaladores.' },
      { title: 'Acceso rápido', text: 'Vídeos de más de 1 GB, instaladores antiguos, archivos comprimidos, imágenes grandes, capturas y archivos olvidados.' },
      { title: 'Ordena y elige dónde', text: 'Busca en tu carpeta de inicio o en todo el Mac, por tamaño, más nuevos, más antiguos o nombre.' },
      { title: 'Actúa sobre los resultados', text: 'Mostrar en el Finder o Mover a la Papelera, uno o varios. Todo va primero a la Papelera.' },
      { title: 'Funciona en 25 idiomas', text: 'Escribe en español o en cualquiera de los 25 idiomas de la app: «pdfs descargados de gmail» o «capturas de pantalla del año pasado» funcionan. Las grabaciones de pantalla se encuentran por su nombre de macOS en cualquier idioma.' },
    ],
    stepsTitle: 'Encuentra un archivo perdido en tres pasos',
    steps: [
      { title: 'Descríbelo', text: 'Escribe lo que recuerdes o elige una tarjeta de acceso rápido.' },
      { title: 'Acota', text: 'Elige un filtro, cambia entre Inicio y Este Mac, ordena por tamaño o fecha.' },
      { title: 'Úsalo', text: 'Ábrelo en el Finder o selecciona lo que no necesitas y muévelo a la Papelera.' },
    ],
    compareTitle: 'Encontrar archivos: MacDiskCleaner frente a otras apps',
    compareLead: 'Lo que cada app te ayuda a encontrar.',
    rows: [
      { label: 'Precio', values: ['Plan gratis + Pro por $12.99 (pago único)', 'Suscripción (desde unos $39.95/año)', 'Gratis', '$9.99 pago único'] },
      { label: 'Buscador de archivos grandes y antiguos', values: [true, true, false, 'A mano, con el mapa'] },
      { label: 'Mapa visual de carpetas', values: [true, true, false, true] },
      { label: 'Buscador de duplicados', values: [true, true, false, false] },
      { label: 'Sin suscripción', values: [true, false, true, true] },
    ],
    faq: [
      { q: '¿Cómo busco un archivo en mi Mac?', a: 'Pulsa ⌘ Espacio para Spotlight y escribe parte del nombre. Si no sabes el nombre, abre Buscar en MacDiskCleaner y descríbelo, por ejemplo «pdfs from gmail».' },
      { q: '¿Encuentra texto dentro de documentos?', a: 'Sí. Usa el índice de Spotlight, que incluye el texto de PDF, Pages, Word y otros documentos, además de etiquetas y comentarios.' },
      { q: '¿Por qué no aparece un archivo?', a: 'Spotlight se salta carpetas ocultas y partes de la Biblioteca, y necesita Acceso total al disco para incluir Escritorio, Documentos y Descargas. Space Lens lee el disco directamente.' },
      { q: '¿La búsqueda es gratis?', a: 'Sí. Mover resultados a la Papelera cuenta para los 2 GB de limpieza gratis; Pro ($12.99 una vez) quita el límite.' },
      { q: '¿Sube mis archivos a algún sitio?', a: 'No. Todo ocurre en tu Mac. MacDiskCleaner nunca sube nombres, rutas ni contenido.' },
      { q: '¿Puedo buscar en español?', a: 'Sí. Buscar entiende tamaños, fechas, tipos y orígenes en español y en los 25 idiomas de la app, por ejemplo «vídeos de más de 1 GB más antiguos que 6 meses» o «pdfs descargados de gmail».' },
      { q: '¿Encuentra archivos descargados de Gmail o WhatsApp?', a: 'Sí. macOS recuerda de dónde viene cada descarga y Buscar lo usa: escribe «pdfs descargados de gmail», «descargados de whatsapp» o «zip descargados de github», aunque hayas movido o renombrado el archivo.' },
    ],
    related: [
      { href: '/blog/find-pdf-files-mac', label: 'Encontrar archivos PDF en el Mac' },
      { href: '/blog/find-zip-files-mac', label: 'Encontrar archivos ZIP, RAR y 7z' },
      { href: '/blog/find-word-excel-files-mac', label: 'Encontrar archivos de Word, Excel y PowerPoint' },
      { href: '/blog/search-text-inside-files-mac', label: 'Buscar texto dentro de archivos' },
      { href: '/blog/find-downloaded-files-mac', label: 'Encontrar descargas por origen (Gmail, WhatsApp)' },
      { href: '/blog/find-screenshots-mac', label: 'Encontrar todas las capturas' },
      { href: '/blog/find-files-on-mac', label: 'Cómo encontrar cualquier archivo en un Mac' },
      { href: '/large-file-finder-mac', label: 'Buscador de archivos grandes' },
    ],
    ctaTitle: 'Deja de rebuscar entre carpetas',
    ctaText: 'Descarga gratis, abre Buscar y escribe lo que recuerdes. Sin cuenta.',
  },

  de: {
    metaTitle: 'Mac-Dateisuche: jede Datei per Beschreibung finden | MacDiskCleaner',
    metaDescription:
      'Finde jede Datei auf dem Mac, indem du sie beschreibst: „Videos größer als 1 GB“, „PDFs von Gmail“. Durchsucht Namen, Tags, Herkunft und Text in Dateien. Gratis.',
    keywords: ['pdf dateien finden mac', 'zip dateien finden mac', 'heruntergeladene dateien finden mac', 'mac dateisuche', 'dateien suchen mac', 'datei finden mac', 'verlorene dateien mac finden', 'dateien nach größe suchen mac', 'spotlight alternative mac'],
    breadcrumb: 'Mac Dateisuche',
    h1: 'Jede Datei auf dem Mac finden',
    h1Accent: 'indem du sie beschreibst.',
    lead: 'Tippe, woran du dich erinnerst – Art, Größe, Alter, ein Wort im Inhalt oder die Herkunft – und MacDiskCleaner findet die Datei in Sekunden. Direkt aus den Treffern im Finder zeigen oder in den Papierkorb legen.',
    heroPoints: ['Kostenlos', 'Suche in normalen Worten', 'Durchsucht Dokumente', 'Apple Silicon & Intel'],
    imageAlt: 'Suchen-Bildschirm von MacDiskCleaner mit Suchfeld, Filtern und Schnellzugriff',
    whatIsTitle: 'Was ist anders als bei Spotlight?',
    whatIsText:
      'Spotlight ist super, wenn du den Namen kennst. Weißt du nur etwas über die Datei, baust du Finder-Regeln von Hand. MacDiskCleaner macht aus normalen Sätzen genau diese Regeln – Größe, Alter, Art, Herkunft – und bietet Ein-Klick-Filter und Abkürzungen für das, was man am häufigsten sucht: große Videos, alte Installer, Archive, Bildschirmfotos und vergessene Dateien.',
    featuresTitle: 'Suchen, wie du denkst',
    featuresLead: 'Datei beschreiben, eingrenzen, handeln.',
    features: [
      { title: 'Suche in normalen Worten', text: '„zips bigger than 500 MB“, „dmgs older than a month“ – einfach eintippen.' },
      { title: 'Schaut in Dateien hinein', text: 'Findet Wörter in PDFs und Dokumenten, dazu Finder-Tags, Kommentare und die Website oder App, von der ein Download stammt.' },
      { title: 'Ein-Klick-Filter', text: 'Dateien, Ordner, Dokumente, Bilder, Videos, Audio, Archive, Programme und Installer.' },
      { title: 'Schnellzugriff', text: 'Videos über 1 GB, alte Installer, Archive, große Bilder, alle Bildschirmfotos und vergessene Dateien.' },
      { title: 'Sortieren und Bereich', text: 'Im Benutzerordner oder auf dem ganzen Mac suchen, nach Größe, neueste, älteste oder Name.' },
      { title: 'Mit Treffern arbeiten', text: 'Im Finder zeigen oder In den Papierkorb – eine Datei oder viele. Alles geht zuerst in den Papierkorb.' },
      { title: 'Funktioniert in 25 Sprachen', text: 'Tippe auf Deutsch oder in einer der 25 Sprachen der App: „PDFs von Gmail“ oder „Bildschirmfotos letztes Jahr“ klappen. Bildschirmaufnahmen werden an ihrem macOS-Namen in jeder Sprache erkannt.' },
    ],
    stepsTitle: 'Eine verlorene Datei in drei Schritten finden',
    steps: [
      { title: 'Beschreiben', text: 'Tippe, woran du dich erinnerst, oder wähle eine Schnellzugriff-Karte.' },
      { title: 'Eingrenzen', text: 'Filter wählen, zwischen Benutzerordner und Dieser Mac wechseln, nach Größe oder Datum sortieren.' },
      { title: 'Nutzen', text: 'Im Finder öffnen oder Unnötiges auswählen und in den Papierkorb legen.' },
    ],
    compareTitle: 'Dateien finden: MacDiskCleaner und andere Mac-Apps',
    compareLead: 'Was jede App dir finden hilft.',
    rows: [
      { label: 'Preis', values: ['Gratis-Version + Pro für $12.99 (einmalig)', 'Abo (ab ca. $39.95/Jahr)', 'Kostenlos', '$9.99 einmalig'] },
      { label: 'Große & alte Dateien finden', values: [true, true, false, 'Manuell, über die Karte'] },
      { label: 'Visuelle Ordnerkarte', values: [true, true, false, true] },
      { label: 'Duplikatsuche', values: [true, true, false, false] },
      { label: 'Kein Abo', values: [true, false, true, true] },
    ],
    faq: [
      { q: 'Wie suche ich eine Datei auf dem Mac?', a: 'Drücke ⌘ Leertaste für Spotlight und tippe einen Teil des Namens. Kennst du den Namen nicht, öffne Suchen in MacDiskCleaner und beschreibe sie, etwa „pdfs from gmail“.' },
      { q: 'Findet sie Text in Dokumenten?', a: 'Ja. Die Suche nutzt den Spotlight-Index mit dem Text von PDFs, Pages-, Word- und anderen Dokumenten sowie Tags und Kommentaren.' },
      { q: 'Warum erscheint eine Datei nicht?', a: 'Spotlight überspringt versteckte Ordner und Teile der Library und braucht Festplattenvollzugriff für Schreibtisch, Dokumente und Downloads. Space Lens liest das Volume direkt.' },
      { q: 'Ist die Suche kostenlos?', a: 'Ja. In den Papierkorb legen zählt zu den 2 GB kostenloser Bereinigung; Pro (einmalig $12.99) hebt die Grenze auf.' },
      { q: 'Werden Dateien hochgeladen?', a: 'Nein. Alles läuft auf deinem Mac. MacDiskCleaner lädt nie Dateinamen, Pfade oder Inhalte hoch.' },
      { q: 'Kann ich auf Deutsch suchen?', a: 'Ja. Die Suche versteht Größen, Alter, Arten und Quellen auf Deutsch und in allen 25 Sprachen der App, etwa „Videos größer als 1 GB älter als 6 Monate“ oder „PDFs von Gmail“.' },
      { q: 'Findet es Downloads von Gmail oder WhatsApp?', a: 'Ja. macOS merkt sich, woher jeder Download stammt, und die Suche nutzt das: Tippe „PDFs von Gmail“, „von WhatsApp“ oder „ZIPs von GitHub“ – auch wenn du die Datei verschoben oder umbenannt hast.' },
    ],
    related: [
      { href: '/blog/find-pdf-files-mac', label: 'PDF-Dateien auf dem Mac finden' },
      { href: '/blog/find-zip-files-mac', label: 'ZIP-, RAR- und 7z-Dateien finden' },
      { href: '/blog/find-word-excel-files-mac', label: 'Word-, Excel- und PowerPoint-Dateien finden' },
      { href: '/blog/search-text-inside-files-mac', label: 'Nach Text in Dateien suchen' },
      { href: '/blog/find-downloaded-files-mac', label: 'Downloads nach Quelle finden (Gmail, WhatsApp)' },
      { href: '/blog/find-screenshots-mac', label: 'Alle Bildschirmfotos finden' },
      { href: '/blog/find-files-on-mac', label: 'Jede Datei auf dem Mac finden' },
      { href: '/large-file-finder-mac', label: 'Große Dateien finden' },
    ],
    ctaTitle: 'Schluss mit dem Ordner-Wühlen',
    ctaText: 'Kostenlos laden, Suchen öffnen und eintippen, woran du dich erinnerst. Ohne Konto.',
  },

  fr: {
    metaTitle: 'Recherche de fichiers sur Mac en mots simples | MacDiskCleaner',
    metaDescription:
      'Trouvez n’importe quel fichier sur Mac en le décrivant : « vidéos de plus de 1 Go », « pdf venant de gmail ». Cherche noms, tags, provenance et texte. Gratuit.',
    keywords: ['trouver pdf mac', 'trouver fichiers zip mac', 'retrouver fichiers téléchargés mac', 'recherche fichier mac', 'trouver un fichier sur mac', 'rechercher fichiers mac', 'retrouver fichiers perdus mac', 'rechercher fichiers par taille mac', 'alternative spotlight mac'],
    breadcrumb: 'Recherche de fichiers Mac',
    h1: 'Trouvez n’importe quel fichier sur votre Mac',
    h1Accent: 'en le décrivant.',
    lead: 'Tapez ce dont vous vous souvenez — type, taille, âge, un mot du contenu ou la provenance — et MacDiskCleaner le trouve en quelques secondes. Affichez-le dans le Finder ou placez-le dans la Corbeille depuis les résultats.',
    heroPoints: ['Gratuit', 'Recherche en mots simples', 'Cherche dans les documents', 'Apple silicon et Intel'],
    imageAlt: 'Écran Rechercher de MacDiskCleaner avec champ de recherche, filtres et accès rapide',
    whatIsTitle: 'Quelle différence avec Spotlight ?',
    whatIsText:
      'Spotlight est parfait quand vous connaissez le nom. Si vous ne vous souvenez que d’un détail, il faut créer des règles du Finder à la main. MacDiskCleaner transforme des phrases simples en ces règles — taille, âge, type, provenance — et ajoute des filtres en un clic et des raccourcis pour ce qu’on cherche le plus : grosses vidéos, anciens installeurs, archives, captures d’écran et fichiers oubliés.',
    featuresTitle: 'Cherchez comme vous pensez',
    featuresLead: 'Décrivez le fichier, affinez, agissez.',
    features: [
      { title: 'Requêtes en mots simples', text: '« zips bigger than 500 MB », « dmgs older than a month » : tapez-le, c’est tout.' },
      { title: 'Regarde dans les fichiers', text: 'Trouve des mots dans les PDF et documents, ainsi que les tags, commentaires et le site ou l’app d’où vient un téléchargement.' },
      { title: 'Filtres en un clic', text: 'Fichiers, Dossiers, Documents, Images, Vidéos, Audio, Archives, Applications et Installeurs.' },
      { title: 'Accès rapide', text: 'Vidéos de plus de 1 Go, anciens installeurs, archives, grandes images, captures et fichiers oubliés.' },
      { title: 'Tri et étendue', text: 'Cherchez dans Départ ou sur tout le Mac, par taille, plus récents, plus anciens ou nom.' },
      { title: 'Agir sur les résultats', text: 'Afficher dans le Finder ou Placer dans la Corbeille, un ou plusieurs. Tout passe d’abord par la Corbeille.' },
      { title: 'Fonctionne en 25 langues', text: 'Tapez en français ou dans l’une des 25 langues de l’app : « pdf venant de gmail » ou « captures d’écran de l’année dernière » fonctionnent. Les enregistrements d’écran sont reconnus par leur nom macOS dans chaque langue.' },
    ],
    stepsTitle: 'Retrouver un fichier perdu en trois étapes',
    steps: [
      { title: 'Décrivez-le', text: 'Tapez ce dont vous vous souvenez ou choisissez une carte d’accès rapide.' },
      { title: 'Affinez', text: 'Choisissez un filtre, passez de Départ à Ce Mac, triez par taille ou date.' },
      { title: 'Utilisez-le', text: 'Ouvrez-le dans le Finder ou sélectionnez l’inutile et placez-le dans la Corbeille.' },
    ],
    compareTitle: 'Trouver des fichiers : MacDiskCleaner et les autres apps Mac',
    compareLead: 'Ce que chaque app vous aide à trouver.',
    rows: [
      { label: 'Prix', values: ['Version gratuite + Pro à $12.99 (une fois)', 'Abonnement (dès environ $39.95/an)', 'Gratuit', '$9.99 une fois'] },
      { label: 'Gros fichiers et anciens fichiers', values: [true, true, false, 'À la main, via la carte'] },
      { label: 'Carte visuelle des dossiers', values: [true, true, false, true] },
      { label: 'Recherche de doublons', values: [true, true, false, false] },
      { label: 'Sans abonnement', values: [true, false, true, true] },
    ],
    faq: [
      { q: 'Comment rechercher un fichier sur mon Mac ?', a: 'Appuyez sur ⌘ Espace pour Spotlight et tapez une partie du nom. Sans le nom, ouvrez Rechercher dans MacDiskCleaner et décrivez-le, par exemple « pdfs from gmail ».' },
      { q: 'Trouve-t-elle du texte dans les documents ?', a: 'Oui. Elle utilise l’index Spotlight, qui comprend le texte des PDF, Pages, Word et autres documents, ainsi que les tags et commentaires.' },
      { q: 'Pourquoi un fichier n’apparaît-il pas ?', a: 'Spotlight ignore les dossiers cachés et une partie de la Bibliothèque, et a besoin de l’accès complet au disque pour Bureau, Documents et Téléchargements. Space Lens lit le disque directement.' },
      { q: 'La recherche est-elle gratuite ?', a: 'Oui. Placer des résultats dans la Corbeille compte dans les 2 Go de nettoyage gratuit ; Pro ($12.99 une fois) supprime la limite.' },
      { q: 'Mes fichiers sont-ils envoyés quelque part ?', a: 'Non. Tout se passe sur votre Mac. MacDiskCleaner n’envoie jamais noms, chemins ou contenus.' },
      { q: 'Puis-je chercher en français ?', a: 'Oui. Rechercher comprend tailles, dates, types et provenances en français et dans les 25 langues de l’app, par exemple « vidéos de plus de 1 Go plus anciennes que 6 mois » ou « pdf venant de gmail ».' },
      { q: 'Retrouve-t-il les fichiers téléchargés depuis Gmail ou WhatsApp ?', a: 'Oui. macOS retient la provenance de chaque téléchargement, et Rechercher s’en sert : tapez « pdf depuis gmail », « depuis whatsapp » ou « zip venant de github », même si le fichier a été déplacé ou renommé.' },
    ],
    related: [
      { href: '/blog/find-pdf-files-mac', label: 'Trouver des fichiers PDF sur Mac' },
      { href: '/blog/find-zip-files-mac', label: 'Trouver les fichiers ZIP, RAR et 7z' },
      { href: '/blog/find-word-excel-files-mac', label: 'Trouver des fichiers Word, Excel et PowerPoint' },
      { href: '/blog/search-text-inside-files-mac', label: 'Rechercher du texte dans les fichiers' },
      { href: '/blog/find-downloaded-files-mac', label: 'Retrouver ses téléchargements par provenance' },
      { href: '/blog/find-screenshots-mac', label: 'Retrouver toutes les captures d’écran' },
      { href: '/blog/find-files-on-mac', label: 'Trouver n’importe quel fichier sur Mac' },
      { href: '/large-file-finder-mac', label: 'Trouver les gros fichiers' },
    ],
    ctaTitle: 'Arrêtez de fouiller dans les dossiers',
    ctaText: 'Téléchargez gratuitement, ouvrez Rechercher et tapez ce dont vous vous souvenez. Sans compte.',
  },
  ja: ja.macFileSearchCopy,
  it: it.macFileSearchCopy,
  'pt-br': ptBr.macFileSearchCopy,
  ko: ko.macFileSearchCopy,
  'zh-hant': zhHant.macFileSearchCopy,
  tr: tr.macFileSearchCopy,
  nl: nl.macFileSearchCopy,
  ka: kaCopy.macFileSearchCopy,
  ca: caCopy.macFileSearchCopy,
  ms: msCopy.macFileSearchCopy,
  sr: srCopy.macFileSearchCopy,
  hr: hrCopy.macFileSearchCopy,
  ru: ruCopy.macFileSearchCopy,
  ro: roCopy.macFileSearchCopy,
  he: heCopy.macFileSearchCopy,
  th: thCopy.macFileSearchCopy,
  id: idCopy.macFileSearchCopy,
  sv: svCopy.macFileSearchCopy,
  pl: plCopy.macFileSearchCopy,
  ar: arCopy.macFileSearchCopy,
  'zh-hans': zhHansCopy.macFileSearchCopy,
}
