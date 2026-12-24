import type { Localized } from '@/lib/localized'
import type { ToolCopy } from './types'
import * as ja from '@/content/pages/i18n/ja/duplicate-finder'
import * as it from '@/content/pages/i18n/it/duplicate-finder'
import * as ptBr from '@/content/pages/i18n/pt-br/duplicate-finder'
import * as ko from '@/content/pages/i18n/ko/duplicate-finder'
import * as zhHant from '@/content/pages/i18n/zh-hant/duplicate-finder'
import * as tr from '@/content/pages/i18n/tr/duplicate-finder'
import * as nl from '@/content/pages/i18n/nl/duplicate-finder'
import * as kaCopy from '@/content/pages/i18n/ka/duplicate-finder'
import * as caCopy from '@/content/pages/i18n/ca/duplicate-finder'
import * as msCopy from '@/content/pages/i18n/ms/duplicate-finder'
import * as srCopy from '@/content/pages/i18n/sr/duplicate-finder'
import * as hrCopy from '@/content/pages/i18n/hr/duplicate-finder'
import * as ruCopy from '@/content/pages/i18n/ru/duplicate-finder'
import * as roCopy from '@/content/pages/i18n/ro/duplicate-finder'
import * as heCopy from '@/content/pages/i18n/he/duplicate-finder'
import * as thCopy from '@/content/pages/i18n/th/duplicate-finder'
import * as idCopy from '@/content/pages/i18n/id/duplicate-finder'
import * as svCopy from '@/content/pages/i18n/sv/duplicate-finder'
import * as plCopy from '@/content/pages/i18n/pl/duplicate-finder'
import * as arCopy from '@/content/pages/i18n/ar/duplicate-finder'
import * as zhHansCopy from '@/content/pages/i18n/zh-hans/duplicate-finder'

// Targets "duplicate file finder mac", "find duplicate files mac" and
// "remove duplicate files mac".
export const duplicateFinderCopy: Localized<ToolCopy> = {
  en: {
    metaTitle: 'Duplicate File Finder for Mac — Find & Remove Copies | MacDiskCleaner',
    metaDescription:
      'Find duplicate files on your Mac by comparing their contents, not just names. One copy is always kept; the rest go to the Trash. Free to scan.',
    keywords: [
      'duplicate file finder mac',
      'find duplicate files mac',
      'remove duplicate files mac',
      'delete duplicate files mac',
      'duplicate finder mac free',
      'duplicate cleaner mac',
      'mac duplicate photos and files',
    ],
    breadcrumb: 'Duplicate File Finder',
    h1: 'Find duplicate files on your Mac',
    h1Accent: 'and keep just one copy.',
    lead: 'MacDiskCleaner compares file contents to find exact copies anywhere on your Mac — downloads, documents, photos, videos and archives — and keeps the best copy selected so you only remove the extras.',
    heroPoints: ['Content-based matching', 'One copy always kept', 'Free to scan', 'Trash-first removal'],
    imageAlt: 'MacDiskCleaner duplicate file finder grouping identical files with the copy to keep marked',
    whatIsTitle: 'What is a duplicate file finder?',
    whatIsText:
      'A duplicate file finder looks for files with exactly the same contents, even when their names or folders differ, and groups them so you can delete the extra copies. Matching by contents — not by name or size alone — means two different files are never treated as the same.',
    featuresTitle: 'Duplicates, handled carefully',
    featuresLead: 'Built to protect the copy you actually need.',
    features: [
      { title: 'Content matching', text: 'Files are compared by a fingerprint of their contents, so look-alikes with the same name are never flagged.' },
      { title: 'Keep the right copy', text: 'In every group one copy is marked Keep and can’t be selected, so you can’t delete all of them by accident.' },
      { title: 'See what you get back', text: 'Every group shows how much space removing the extra copies frees, so you know where it pays off.' },
      { title: 'Any file type', text: 'Photos, videos, music, PDFs, installers and archives — anywhere in the folders you scan.' },
      { title: 'Open or reveal', text: 'Open any copy or show it in Finder before you decide.' },
      { title: 'Trash first', text: 'Extra copies go to the Trash, so anything can be put back until you empty it.' },
    ],
    stepsTitle: 'Remove duplicate files in three steps',
    steps: [
      { title: 'Scan', text: 'Scan your home folder or choose the folders to check.' },
      { title: 'Review groups', text: 'Each group shows every copy, its location and the one that will be kept.' },
      { title: 'Remove extras', text: 'Move the extra copies to the Trash and get the space back.' },
    ],
    compareTitle: 'MacDiskCleaner vs other duplicate finders',
    compareLead: 'How the apps people compare most often handle duplicates.',
    rows: [
      { label: 'Price', values: ['Free tier + $12.99 one-time Pro', 'Subscription (from about $39.95/yr)', 'Free', '$9.99 one-time'] },
      { label: 'Free option', values: ['Full scan + 2 GB cleanup, no time limit', '7-day trial', 'Completely free', 'Trial scans but can’t delete'] },
      { label: 'Duplicate file finder', values: [true, true, false, false] },
      { label: 'Large & old file finder', values: [true, true, false, 'Manually, via the map'] },
      { label: 'Junk & cache cleanup', values: [true, true, true, false] },
      { label: 'Developer cleanup (Xcode, node_modules…)', values: [true, 'Partly', false, false] },
    ],
    faq: [
      { q: 'How do I find duplicate files on a Mac?', a: 'macOS has no built-in duplicate finder for files (Photos only merges duplicate photos inside its library). The quickest way is a duplicate file finder such as MacDiskCleaner, which compares file contents across the folders you choose and groups the copies.' },
      { q: 'Is it safe to delete duplicate files?', a: 'Yes, as long as one copy is kept and the files really are identical. MacDiskCleaner only groups files with the same contents, always keeps one copy, and moves the rest to the Trash so you can put them back.' },
      { q: 'Is there a free duplicate file finder for Mac?', a: 'Yes. MacDiskCleaner finds duplicates for free with no time limit, and you can remove up to 2 GB in total for free. Pro ($12.99 one-time) removes that limit.' },
      { q: 'Does it find duplicate photos?', a: 'It finds exact duplicate image and video files in your folders. For photos stored inside the Photos app, use Photos’ own Duplicates album, which merges them safely inside the library.' },
      { q: 'Which copy is kept?', a: 'MacDiskCleaner suggests the copy to keep — usually the one in the most sensible location, such as Documents rather than Downloads — and you choose which of the other copies to remove.' },
      { q: 'Do files with the same name count as duplicates?', a: 'No. Two files are only grouped if their contents are identical. Same-named files with different contents are left alone.' },
    ],
    related: [
      { href: '/blog/find-duplicate-files-mac', label: 'How to find duplicate files on a MacBook' },
      { href: '/blog/duplicate-photos-mac', label: 'How to remove duplicate photos on a Mac' },
      { href: '/large-file-finder-mac', label: 'Find large files on a Mac' },
      { href: '/disk-space-analyzer-mac', label: 'Mac disk space analyzer' },
      { href: '/mac-cleaner', label: 'Mac cleaner app' },
    ],
    ctaTitle: 'Find the copies you don’t need',
    ctaText: 'Download free, scan your Mac and see how much space duplicates take.',
  },

  es: {
    metaTitle: 'Buscador de duplicados para Mac: borra copias | MacDiskCleaner',
    metaDescription:
      'Encuentra archivos duplicados en tu Mac comparando su contenido, no solo el nombre. Siempre se conserva una copia; el resto va a la Papelera. Análisis gratis.',
    keywords: [
      'buscar archivos duplicados mac',
      'eliminar archivos duplicados mac',
      'buscador de duplicados mac',
      'borrar duplicados mac',
      'duplicados mac gratis',
      'duplicate file finder mac',
    ],
    breadcrumb: 'Buscador de duplicados',
    h1: 'Encuentra archivos duplicados en tu Mac',
    h1Accent: 'y quédate con una copia.',
    lead: 'MacDiskCleaner compara el contenido de los archivos para encontrar copias exactas en todo el Mac —descargas, documentos, fotos, vídeos y archivos comprimidos— y deja marcada la mejor copia para que solo quites las sobrantes.',
    heroPoints: ['Compara el contenido', 'Siempre se conserva una copia', 'Análisis gratis', 'Todo va a la Papelera'],
    imageAlt: 'Buscador de duplicados de MacDiskCleaner agrupando archivos idénticos con la copia a conservar marcada',
    whatIsTitle: '¿Qué es un buscador de archivos duplicados?',
    whatIsText:
      'Un buscador de duplicados busca archivos con exactamente el mismo contenido, aunque tengan otro nombre o estén en otra carpeta, y los agrupa para que borres las copias sobrantes. Comparar el contenido —no solo el nombre o el tamaño— evita que dos archivos distintos se traten como iguales.',
    featuresTitle: 'Duplicados, con cuidado',
    featuresLead: 'Pensado para proteger la copia que necesitas.',
    features: [
      { title: 'Comparación por contenido', text: 'Los archivos se comparan por una huella de su contenido, así que los que solo se parecen nunca se marcan.' },
      { title: 'Conserva la copia correcta', text: 'En cada grupo una copia se marca como Conservar y no se puede seleccionar, para que no borres todas sin querer.' },
      { title: 'Mira lo que recuperas', text: 'Cada grupo muestra cuánto espacio liberas al quitar las copias sobrantes.' },
      { title: 'Cualquier tipo de archivo', text: 'Fotos, vídeos, música, PDF, instaladores y comprimidos, en las carpetas que analices.' },
      { title: 'Abre o localiza', text: 'Abre cualquier copia o muéstrala en Finder antes de decidir.' },
      { title: 'Primero a la Papelera', text: 'Las copias sobrantes van a la Papelera y puedes recuperarlas hasta vaciarla.' },
    ],
    stepsTitle: 'Elimina duplicados en tres pasos',
    steps: [
      { title: 'Analiza', text: 'Analiza tu carpeta de inicio o elige las carpetas que quieres revisar.' },
      { title: 'Revisa los grupos', text: 'Cada grupo muestra todas las copias, su ubicación y la que se conservará.' },
      { title: 'Quita las sobrantes', text: 'Envía las copias sobrantes a la Papelera y recupera el espacio.' },
    ],
    compareTitle: 'MacDiskCleaner frente a otros buscadores de duplicados',
    compareLead: 'Cómo gestionan los duplicados las apps que más se comparan.',
    rows: [
      { label: 'Precio', values: ['Plan gratis + Pro por $12.99 (pago único)', 'Suscripción (desde unos $39.95/año)', 'Gratis', '$9.99 (pago único)'] },
      { label: 'Opción gratuita', values: ['Análisis completo + 2 GB de limpieza, sin límite de tiempo', 'Prueba de 7 días', 'Totalmente gratis', 'La prueba analiza pero no borra'] },
      { label: 'Buscador de duplicados', values: [true, true, false, false] },
      { label: 'Archivos grandes y antiguos', values: [true, true, false, 'A mano, con el mapa'] },
      { label: 'Limpieza de basura y cachés', values: [true, true, true, false] },
      { label: 'Limpieza de desarrollo (Xcode, node_modules…)', values: [true, 'En parte', false, false] },
    ],
    faq: [
      { q: '¿Cómo busco archivos duplicados en el Mac?', a: 'macOS no tiene un buscador de archivos duplicados (Fotos solo combina fotos duplicadas dentro de su biblioteca). Lo más rápido es un buscador como MacDiskCleaner, que compara el contenido en las carpetas que elijas y agrupa las copias.' },
      { q: '¿Es seguro borrar archivos duplicados?', a: 'Sí, siempre que se conserve una copia y los archivos sean idénticos. MacDiskCleaner solo agrupa archivos con el mismo contenido, siempre conserva uno y envía el resto a la Papelera para que puedas recuperarlos.' },
      { q: '¿Hay un buscador de duplicados gratis para Mac?', a: 'Sí. MacDiskCleaner encuentra duplicados gratis y sin límite de tiempo, y puedes quitar hasta 2 GB en total sin pagar. Pro ($12.99, pago único) quita ese límite.' },
      { q: '¿Encuentra fotos duplicadas?', a: 'Encuentra archivos de imagen y vídeo idénticos en tus carpetas. Para las fotos guardadas dentro de la app Fotos, usa su álbum Duplicados, que las combina con seguridad dentro de la biblioteca.' },
      { q: '¿Qué copia se conserva?', a: 'MacDiskCleaner sugiere la copia a conservar —normalmente la de la ubicación más lógica, como Documentos en lugar de Descargas— y tú eliges cuáles de las demás copias quitar.' },
      { q: '¿Los archivos con el mismo nombre cuentan como duplicados?', a: 'No. Solo se agrupan si su contenido es idéntico. Los archivos con el mismo nombre pero distinto contenido no se tocan.' },
    ],
    related: [
      { href: '/blog/find-duplicate-files-mac', label: 'Cómo encontrar archivos duplicados en un MacBook' },
      { href: '/blog/duplicate-photos-mac', label: 'Cómo eliminar fotos duplicadas en el Mac' },
      { href: '/large-file-finder-mac', label: 'Encontrar archivos grandes en el Mac' },
      { href: '/disk-space-analyzer-mac', label: 'Analizador de disco para Mac' },
      { href: '/mac-cleaner', label: 'App limpiador de Mac' },
    ],
    ctaTitle: 'Encuentra las copias que sobran',
    ctaText: 'Descárgalo gratis, analiza tu Mac y mira cuánto ocupan los duplicados.',
  },

  de: {
    metaTitle: 'Duplikate auf dem Mac finden und entfernen | MacDiskCleaner',
    metaDescription:
      'Doppelte Dateien auf dem Mac nach Inhalt finden, nicht nur nach Namen. Eine Kopie bleibt immer erhalten, der Rest kommt in den Papierkorb. Kostenlos scannen.',
    keywords: [
      'doppelte dateien finden mac',
      'duplikate finden mac',
      'doppelte dateien löschen mac',
      'duplikate entfernen mac',
      'duplicate finder mac kostenlos',
      'duplicate file finder mac',
    ],
    breadcrumb: 'Duplikate finden',
    h1: 'Doppelte Dateien auf dem Mac finden',
    h1Accent: 'und nur eine Kopie behalten.',
    lead: 'MacDiskCleaner vergleicht Dateiinhalte und findet exakte Kopien überall auf dem Mac – Downloads, Dokumente, Fotos, Videos und Archive – und markiert die beste Kopie, damit du nur die überzähligen entfernst.',
    heroPoints: ['Vergleich nach Inhalt', 'Eine Kopie bleibt immer', 'Kostenlos scannen', 'Erst in den Papierkorb'],
    imageAlt: 'Duplikat-Suche in MacDiskCleaner mit gruppierten identischen Dateien und markierter Kopie zum Behalten',
    whatIsTitle: 'Was ist ein Duplikat-Finder?',
    whatIsText:
      'Ein Duplikat-Finder sucht Dateien mit exakt gleichem Inhalt – auch wenn Name oder Ordner verschieden sind – und gruppiert sie, damit du die überzähligen Kopien löschen kannst. Der Vergleich nach Inhalt statt nur nach Name oder Größe sorgt dafür, dass zwei verschiedene Dateien nie als gleich gelten.',
    featuresTitle: 'Duplikate – sorgfältig behandelt',
    featuresLead: 'Gebaut, um die Kopie zu schützen, die du brauchst.',
    features: [
      { title: 'Vergleich nach Inhalt', text: 'Dateien werden über einen Fingerabdruck ihres Inhalts verglichen – ähnliche Dateien mit gleichem Namen werden nie markiert.' },
      { title: 'Die richtige Kopie behalten', text: 'In jeder Gruppe ist eine Kopie als „Behalten“ markiert und nicht auswählbar – so löschst du nie versehentlich alle.' },
      { title: 'Sieh, was frei wird', text: 'Jede Gruppe zeigt, wie viel Platz das Entfernen der überzähligen Kopien bringt.' },
      { title: 'Jeder Dateityp', text: 'Fotos, Videos, Musik, PDFs, Installer und Archive – in allen gescannten Ordnern.' },
      { title: 'Öffnen & im Finder zeigen', text: 'Öffne jede Kopie oder zeige sie im Finder, bevor du entscheidest.' },
      { title: 'Erst in den Papierkorb', text: 'Überzählige Kopien landen im Papierkorb und lassen sich bis zum Entleeren zurücklegen.' },
    ],
    stepsTitle: 'Duplikate in drei Schritten entfernen',
    steps: [
      { title: 'Scannen', text: 'Scanne deinen Benutzerordner oder wähle die Ordner, die geprüft werden sollen.' },
      { title: 'Gruppen prüfen', text: 'Jede Gruppe zeigt alle Kopien, ihren Ort und die Kopie, die bleibt.' },
      { title: 'Überzählige entfernen', text: 'Lege die zusätzlichen Kopien in den Papierkorb und hol dir den Platz zurück.' },
    ],
    compareTitle: 'MacDiskCleaner im Vergleich mit anderen Duplikat-Findern',
    compareLead: 'Wie die am häufigsten verglichenen Apps mit Duplikaten umgehen.',
    rows: [
      { label: 'Preis', values: ['Gratis-Version + Pro für einmalig $12.99', 'Abo (ab ca. $39.95/Jahr)', 'Kostenlos', 'Einmalig $9.99'] },
      { label: 'Kostenlose Option', values: ['Kompletter Scan + 2 GB Aufräumen, ohne Zeitlimit', '7 Tage Test', 'Komplett kostenlos', 'Testversion scannt, löscht aber nicht'] },
      { label: 'Duplikate finden', values: [true, true, false, false] },
      { label: 'Große & alte Dateien finden', values: [true, true, false, 'Manuell über die Karte'] },
      { label: 'Junk & Caches entfernen', values: [true, true, true, false] },
      { label: 'Entwickler-Aufräumen (Xcode, node_modules…)', values: [true, 'Teilweise', false, false] },
    ],
    faq: [
      { q: 'Wie finde ich doppelte Dateien auf dem Mac?', a: 'macOS hat keine eingebaute Duplikat-Suche für Dateien (Fotos führt nur doppelte Fotos in der eigenen Mediathek zusammen). Am schnellsten geht es mit einem Duplikat-Finder wie MacDiskCleaner, der Inhalte in den gewählten Ordnern vergleicht und die Kopien gruppiert.' },
      { q: 'Kann ich doppelte Dateien gefahrlos löschen?', a: 'Ja, solange eine Kopie bleibt und die Dateien wirklich identisch sind. MacDiskCleaner gruppiert nur Dateien mit gleichem Inhalt, behält immer eine Kopie und legt den Rest in den Papierkorb, damit du ihn zurücklegen kannst.' },
      { q: 'Gibt es einen kostenlosen Duplikat-Finder für den Mac?', a: 'Ja. MacDiskCleaner findet Duplikate kostenlos und ohne Zeitlimit, und du kannst insgesamt bis zu 2 GB gratis entfernen. Pro (einmalig $12.99) hebt diese Grenze auf.' },
      { q: 'Findet es doppelte Fotos?', a: 'Es findet identische Bild- und Videodateien in deinen Ordnern. Für Fotos in der Fotos-App nutze deren Album „Duplikate“, das sie sicher in der Mediathek zusammenführt.' },
      { q: 'Welche Kopie bleibt erhalten?', a: 'MacDiskCleaner schlägt die Kopie zum Behalten vor – meist die am sinnvollsten abgelegte, etwa in Dokumente statt in Downloads – und du wählst, welche der anderen Kopien weg sollen.' },
      { q: 'Gelten Dateien mit gleichem Namen als Duplikate?', a: 'Nein. Gruppiert wird nur bei identischem Inhalt. Gleichnamige Dateien mit anderem Inhalt bleiben unberührt.' },
    ],
    related: [
      { href: '/blog/find-duplicate-files-mac', label: 'Doppelte Dateien auf dem MacBook finden' },
      { href: '/blog/duplicate-photos-mac', label: 'Doppelte Fotos auf dem Mac entfernen' },
      { href: '/large-file-finder-mac', label: 'Große Dateien auf dem Mac finden' },
      { href: '/disk-space-analyzer-mac', label: 'Speicherplatz-Analyse für den Mac' },
      { href: '/mac-cleaner', label: 'Mac-Cleaner-App' },
    ],
    ctaTitle: 'Finde die Kopien, die du nicht brauchst',
    ctaText: 'Kostenlos laden, Mac scannen und sehen, wie viel Platz Duplikate belegen.',
  },

  fr: {
    metaTitle: 'Doublons sur Mac : trouvez et supprimez les copies | MacDiskCleaner',
    metaDescription:
      'Trouvez les fichiers en double sur votre Mac en comparant leur contenu, pas leur nom. Une copie est toujours gardée, le reste va à la Corbeille. Analyse gratuite.',
    keywords: [
      'trouver fichiers en double mac',
      'supprimer doublons mac',
      'recherche de doublons mac',
      'fichiers en double mac',
      'doublons mac gratuit',
      'duplicate file finder mac',
    ],
    breadcrumb: 'Recherche de doublons',
    h1: 'Trouvez les fichiers en double sur votre Mac',
    h1Accent: 'et gardez une seule copie.',
    lead: 'MacDiskCleaner compare le contenu des fichiers pour trouver les copies exactes partout sur votre Mac — téléchargements, documents, photos, vidéos et archives — et garde la meilleure copie sélectionnée pour ne retirer que les surplus.',
    heroPoints: ['Comparaison du contenu', 'Une copie toujours gardée', 'Analyse gratuite', 'Passage par la Corbeille'],
    imageAlt: 'Recherche de doublons MacDiskCleaner regroupant des fichiers identiques avec la copie à garder indiquée',
    whatIsTitle: 'Qu’est-ce qu’un outil de recherche de doublons ?',
    whatIsText:
      'Un outil de recherche de doublons trouve les fichiers au contenu strictement identique, même si leur nom ou leur dossier diffère, et les regroupe pour supprimer les copies en trop. Comparer le contenu — et pas seulement le nom ou la taille — garantit que deux fichiers différents ne sont jamais confondus.',
    featuresTitle: 'Des doublons traités avec soin',
    featuresLead: 'Conçu pour protéger la copie dont vous avez besoin.',
    features: [
      { title: 'Comparaison du contenu', text: 'Les fichiers sont comparés via une empreinte de leur contenu : les fichiers simplement ressemblants ne sont jamais signalés.' },
      { title: 'La bonne copie gardée', text: 'Dans chaque groupe, une copie est marquée Garder et ne peut pas être sélectionnée : impossible de tout supprimer par erreur.' },
      { title: 'Voyez ce que vous récupérez', text: 'Chaque groupe indique l’espace libéré en retirant les copies en trop.' },
      { title: 'Tous types de fichiers', text: 'Photos, vidéos, musique, PDF, installeurs et archives, dans les dossiers analysés.' },
      { title: 'Ouvrir ou afficher', text: 'Ouvrez n’importe quelle copie ou affichez-la dans le Finder avant de décider.' },
      { title: 'D’abord la Corbeille', text: 'Les copies en trop vont à la Corbeille et peuvent être remises en place tant qu’elle n’est pas vidée.' },
    ],
    stepsTitle: 'Supprimez les doublons en trois étapes',
    steps: [
      { title: 'Analysez', text: 'Analysez votre dossier personnel ou choisissez les dossiers à vérifier.' },
      { title: 'Vérifiez les groupes', text: 'Chaque groupe affiche toutes les copies, leur emplacement et celle qui sera gardée.' },
      { title: 'Retirez les surplus', text: 'Placez les copies en trop dans la Corbeille et récupérez l’espace.' },
    ],
    compareTitle: 'MacDiskCleaner face aux autres outils de doublons',
    compareLead: 'Comment les apps les plus comparées gèrent les doublons.',
    rows: [
      { label: 'Prix', values: ['Offre gratuite + Pro à $12.99 (paiement unique)', 'Abonnement (à partir d’environ $39.95/an)', 'Gratuit', '$9.99 (paiement unique)'] },
      { label: 'Option gratuite', values: ['Analyse complète + 2 Go de nettoyage, sans limite de durée', 'Essai de 7 jours', 'Entièrement gratuit', 'L’essai analyse mais ne supprime pas'] },
      { label: 'Recherche de doublons', values: [true, true, false, false] },
      { label: 'Gros fichiers et fichiers anciens', values: [true, true, false, 'À la main, via la carte'] },
      { label: 'Nettoyage des fichiers inutiles et caches', values: [true, true, true, false] },
      { label: 'Nettoyage dev (Xcode, node_modules…)', values: [true, 'En partie', false, false] },
    ],
    faq: [
      { q: 'Comment trouver les fichiers en double sur Mac ?', a: 'macOS n’a pas d’outil intégré pour les fichiers en double (Photos ne fusionne que les photos en double de sa photothèque). Le plus rapide est un outil comme MacDiskCleaner, qui compare le contenu dans les dossiers choisis et regroupe les copies.' },
      { q: 'Peut-on supprimer les doublons sans risque ?', a: 'Oui, si une copie est gardée et que les fichiers sont vraiment identiques. MacDiskCleaner ne regroupe que des fichiers au contenu identique, garde toujours une copie et place le reste dans la Corbeille pour pouvoir le remettre en place.' },
      { q: 'Existe-t-il un outil de doublons gratuit pour Mac ?', a: 'Oui. MacDiskCleaner trouve les doublons gratuitement et sans limite de durée, et vous pouvez supprimer jusqu’à 2 Go au total sans payer. Pro ($12.99, paiement unique) lève cette limite.' },
      { q: 'Trouve-t-il les photos en double ?', a: 'Il trouve les fichiers image et vidéo identiques dans vos dossiers. Pour les photos de l’app Photos, utilisez son album Doublons, qui les fusionne en toute sécurité dans la photothèque.' },
      { q: 'Quelle copie est gardée ?', a: 'MacDiskCleaner propose la copie à garder — en général celle au meilleur emplacement, par exemple Documents plutôt que Téléchargements — et vous choisissez lesquelles des autres copies retirer.' },
      { q: 'Les fichiers portant le même nom sont-ils des doublons ?', a: 'Non. Ils ne sont regroupés que si leur contenu est identique. Les fichiers de même nom au contenu différent ne sont pas touchés.' },
    ],
    related: [
      { href: '/blog/find-duplicate-files-mac', label: 'Trouver les fichiers en double sur MacBook' },
      { href: '/blog/duplicate-photos-mac', label: 'Supprimer les photos en double sur Mac' },
      { href: '/large-file-finder-mac', label: 'Trouver les gros fichiers sur Mac' },
      { href: '/disk-space-analyzer-mac', label: 'Analyseur d’espace disque pour Mac' },
      { href: '/mac-cleaner', label: 'App de nettoyage pour Mac' },
    ],
    ctaTitle: 'Trouvez les copies inutiles',
    ctaText: 'Téléchargez gratuitement, analysez votre Mac et voyez la place occupée par les doublons.',
  },
  ja: ja.duplicateFinderCopy,
  it: it.duplicateFinderCopy,
  'pt-br': ptBr.duplicateFinderCopy,
  ko: ko.duplicateFinderCopy,
  'zh-hant': zhHant.duplicateFinderCopy,
  tr: tr.duplicateFinderCopy,
  nl: nl.duplicateFinderCopy,
  ka: kaCopy.duplicateFinderCopy,
  ca: caCopy.duplicateFinderCopy,
  ms: msCopy.duplicateFinderCopy,
  sr: srCopy.duplicateFinderCopy,
  hr: hrCopy.duplicateFinderCopy,
  ru: ruCopy.duplicateFinderCopy,
  ro: roCopy.duplicateFinderCopy,
  he: heCopy.duplicateFinderCopy,
  th: thCopy.duplicateFinderCopy,
  id: idCopy.duplicateFinderCopy,
  sv: svCopy.duplicateFinderCopy,
  pl: plCopy.duplicateFinderCopy,
  ar: arCopy.duplicateFinderCopy,
  'zh-hans': zhHansCopy.duplicateFinderCopy,
}
